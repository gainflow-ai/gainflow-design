import { type CliError, CliErrorCode, type CliResult } from "./domain.ts"

export interface ParsedBody {
  detail?: string
  title?: string
  design_md?: string
}

export function parseJsonBody(raw: string): ParsedBody | null {
  const trimmed = raw.trim()
  if (!trimmed.startsWith("{")) return null
  try {
    const v: unknown = JSON.parse(trimmed)
    if (typeof v !== "object" || v === null || Array.isArray(v)) return null
    return {
      ...("detail" in v && typeof v.detail === "string"
        ? { detail: v.detail }
        : {}),
      ...("title" in v && typeof v.title === "string"
        ? { title: v.title }
        : {}),
      ...("design_md" in v && typeof v.design_md === "string"
        ? { design_md: v.design_md }
        : {}),
    }
  } catch {
    return null
  }
}

export function parseRetryAfter(raw: string | null): number | undefined {
  if (!raw) return undefined
  const seconds = Number(raw.trim())
  return Number.isInteger(seconds) && seconds > 0 ? seconds : undefined
}

export const httpErr = (
  code: CliErrorCode,
  status: number,
  message: string,
  retryAfterSec?: number
): CliResult<never, CliError> => ({
  ok: false,
  error: {
    code,
    status,
    message,
    ...(retryAfterSec !== undefined ? { retryAfterSec } : {}),
  },
})

export function mapHttpFailure(
  status: number,
  body: ParsedBody | null,
  retryAfterSec?: number
): CliResult<never, CliError> {
  if (status === 429) {
    return httpErr(
      CliErrorCode.RateLimit,
      status,
      body?.detail ?? "API rate limit exceeded.",
      retryAfterSec
    )
  }
  if (status === 401) {
    return httpErr(
      CliErrorCode.AuthRequired,
      status,
      body?.detail ?? "Invalid or expired API key."
    )
  }
  if (status === 404) {
    return httpErr(
      CliErrorCode.NotFound,
      status,
      body?.detail ?? "Brand profile not found for this domain."
    )
  }
  return httpErr(
    CliErrorCode.ApiError,
    status,
    body?.detail ?? body?.title ?? `Request failed with HTTP ${String(status)}.`
  )
}
