import {
  CLI_VERSION,
  type CliError,
  CliErrorCode,
  type CliResult,
  DEFAULT_CDN_URL,
  type DesignMdResponse,
} from "./domain.ts"
import {
  httpErr,
  mapHttpFailure,
  type ParsedBody,
  parseJsonBody,
  parseRetryAfter,
} from "./http-errors.ts"
import {
  clampRetries,
  defaultSleep,
  networkBackoffMs,
  RETRYABLE_STATUSES,
  retryAfterMs,
  type SleepFn,
  statusBackoffMs,
} from "./retry.ts"

/** Retry settings shared by both calls. */
export interface RetryParams {
  /** Retries on 408, 429, 502, 503, 504 and network errors (default 2, at most 5). */
  maxRetries?: number
  /** Waits between attempts; replace it in tests. */
  sleep?: SleepFn
}

export interface FetchDesignMdParams extends RetryParams {
  domain: string
  apiKey: string
  includeKyb: boolean
  baseUrl: string
  fetchFn?: typeof fetch
  timeoutMs?: number
}

export interface FetchBrandLogoSvgParams extends RetryParams {
  domain: string
  cdnUrl: string
  /** Read the publishable logo token from the same domain's DESIGN.md. */
  designMarkdown?: string
  fetchFn?: typeof fetch
  timeoutMs?: number
}

/** Matches the SDKs: a brand lookup that reads the site live can take most of a minute. */
const DEFAULT_API_TIMEOUT_MS = 65_000
const DEFAULT_CDN_TIMEOUT_MS = 15_000
const USER_AGENT = `gainflow-design/${CLI_VERSION}`

interface GetInput extends RetryParams {
  url: string
  headers: Record<string, string>
  timeoutMs: number
  fetchFn?: typeof fetch
}

type GetResult = CliResult<
  { res: Response; rawText: string; body: ParsedBody | null },
  CliError
>

function networkFailure(err: unknown): GetResult {
  const isTimeout =
    err instanceof Error &&
    (err.name === "TimeoutError" || err.name === "AbortError")
  const message = isTimeout
    ? "Request timed out while contacting Gainflow."
    : "Network error while contacting Gainflow."
  return { ok: false, error: { code: CliErrorCode.NetworkError, message } }
}

async function readResponse(res: Response): Promise<GetResult> {
  const rawText = await res.text()
  const body = parseJsonBody(rawText)
  if (!res.ok) {
    return mapHttpFailure(
      res.status,
      body,
      parseRetryAfter(res.headers.get("retry-after"))
    )
  }
  return { ok: true, value: { res, rawText, body } }
}

async function performGet(input: GetInput): Promise<GetResult> {
  const fetchImpl = input.fetchFn ?? fetch
  const sleep = input.sleep ?? defaultSleep
  const maxRetries = clampRetries(input.maxRetries)
  for (let attempt = 0; ; attempt++) {
    let res: Response
    try {
      res = await fetchImpl(input.url, {
        method: "GET",
        redirect: "error",
        headers: input.headers,
        signal: AbortSignal.timeout(input.timeoutMs),
      })
    } catch (err) {
      if (attempt >= maxRetries) return networkFailure(err)
      await sleep(networkBackoffMs(attempt))
      continue
    }
    if (!RETRYABLE_STATUSES.has(res.status) || attempt >= maxRetries) {
      // A successful lookup may already be charged even if reading its body fails.
      return readResponse(res).catch(networkFailure)
    }
    await res.text().catch(() => "")
    const wait = retryAfterMs(res.headers.get("retry-after"))
    await sleep(wait ?? statusBackoffMs(attempt))
  }
}

function retryOptions(params: RetryParams): RetryParams {
  return {
    ...(params.maxRetries !== undefined
      ? { maxRetries: params.maxRetries }
      : {}),
    ...(params.sleep ? { sleep: params.sleep } : {}),
  }
}

export async function fetchDesignMd(
  params: FetchDesignMdParams
): Promise<CliResult<DesignMdResponse, CliError>> {
  const base = params.baseUrl.replace(/\/+$/, "")
  const include = params.includeKyb ? "styleguide,kyb" : "styleguide"
  const res = await performGet({
    url: `${base}/v1/brands/${encodeURIComponent(params.domain)}?include=${include}&format=design_md`,
    headers: {
      Accept: "text/markdown, application/problem+json, application/json",
      "User-Agent": USER_AGENT,
      Authorization: `Bearer ${params.apiKey}`,
    },
    timeoutMs: params.timeoutMs ?? DEFAULT_API_TIMEOUT_MS,
    ...(params.fetchFn ? { fetchFn: params.fetchFn } : {}),
    ...retryOptions(params),
  })
  if (!res.ok) return res
  const { res: httpRes, rawText, body } = res.value
  const markdown = body?.design_md ?? (body === null ? rawText : "")
  if (
    httpRes.headers.get("content-type")?.toLowerCase().includes("text/html") ||
    /^\s*<(?:!doctype\s+html|html)\b/i.test(markdown)
  ) {
    return httpErr(
      CliErrorCode.ApiError,
      httpRes.status,
      "Expected DESIGN.md but received HTML."
    )
  }
  if (!markdown.trim())
    return httpErr(
      CliErrorCode.ApiError,
      httpRes.status,
      "API returned an empty DESIGN.md response."
    )
  const requestId = httpRes.headers.get("x-request-id") ?? undefined
  return {
    ok: true,
    value: {
      domain: params.domain,
      markdown,
      cached: httpRes.headers.get("x-gainflow-cache") === "HIT",
      ...(requestId ? { requestId } : {}),
    },
  }
}

// Rebuild the request from trusted inputs. Never follow links embedded in a
// website's Markdown or pass a token to a custom CDN.
function logoRequestUrl(params: FetchBrandLogoSvgParams): string {
  const cdn = params.cdnUrl.replace(/\/+$/, "")
  const domain = encodeURIComponent(params.domain)
  const base = `${cdn}/${domain}?format=svg`
  if (cdn !== DEFAULT_CDN_URL || !params.designMarkdown) return base

  const link = /^- \*\*Logo CDN:\*\* `([^`\r\n]+)`\r?$/m.exec(
    params.designMarkdown
  )?.[1]
  if (!link || !URL.canParse(link)) return base
  const url = new URL(link)
  const token = url.searchParams.get("token")
  if (
    url.origin !== DEFAULT_CDN_URL ||
    url.pathname !== `/${domain}` ||
    url.username ||
    url.password ||
    !token ||
    !/^gf_pub_[A-Za-z0-9_-]+$/.test(token)
  )
    return base
  return `${base}&token=${encodeURIComponent(token)}`
}

export async function fetchBrandLogoSvg(
  params: FetchBrandLogoSvgParams
): Promise<CliResult<string, CliError>> {
  const res = await performGet({
    url: logoRequestUrl(params),
    headers: {
      Accept: "image/svg+xml, application/problem+json",
      "User-Agent": USER_AGENT,
    },
    timeoutMs: params.timeoutMs ?? DEFAULT_CDN_TIMEOUT_MS,
    ...(params.fetchFn ? { fetchFn: params.fetchFn } : {}),
    ...retryOptions(params),
  })
  if (!res.ok) return res
  const { res: httpRes, rawText } = res.value
  const root = rawText.trimStart().replace(/^<\?xml\s[^>]*\?>\s*/i, "")
  if (!/^<svg(?:\s|\/?>)/.test(root)) {
    return httpErr(
      CliErrorCode.ApiError,
      httpRes.status,
      "Logo CDN did not return a valid SVG document."
    )
  }
  return { ok: true, value: rawText }
}
