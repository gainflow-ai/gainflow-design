import { parseArgs } from "node:util"

export const CLI_VERSION = "0.3.0"
export const DEFAULT_BASE_URL = "https://api.gainflow.ai"
export const DEFAULT_CDN_URL = "https://img.gainflow.ai"
export const FREE_KEY_URL = "https://app.gainflow.ai/api-keys"
export const FREE_KEY_HINT = `Get a free API key with 1,000 credits at ${FREE_KEY_URL}, then run with -k <key> or GAINFLOW_API_KEY=...`

export type CliResult<T, E> = { ok: true; value: T } | { ok: false; error: E }

export const CliErrorCode = {
  InvalidArgs: "INVALID_ARGS",
  InvalidTarget: "INVALID_TARGET",
  AuthRequired: "AUTH_REQUIRED",
  RateLimit: "RATE_LIMIT",
  NotFound: "NOT_FOUND",
  NetworkError: "NETWORK_ERROR",
  ApiError: "API_ERROR",
  WriteError: "WRITE_ERROR",
} as const
export type CliErrorCode = (typeof CliErrorCode)[keyof typeof CliErrorCode]

export interface CliError {
  code: CliErrorCode
  message: string
  status?: number
  retryAfterSec?: number
}

export interface FetchDesignCommand {
  kind: "fetch"
  domain: string
  apiKey?: string
  output?: string
  logo: boolean
  logoOut?: string
  kyb: boolean
  stdout: boolean
  baseUrl: string
  cdnUrl: string
}

export type CliCommand =
  { kind: "help" } | { kind: "version" } | { kind: "demo" } | FetchDesignCommand

export interface DesignMdResponse {
  domain: string
  markdown: string
  cached: boolean
  requestId?: string
}

type RawValues = Record<string, string | boolean | undefined>
const HOSTNAME_RE =
  /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9]{2,59})$/
const IPV4_RE = /^\d{1,3}(?:\.\d{1,3}){3}$/
const BLOCKED_SUFFIXES = [".localhost", ".local", ".internal", ".run.app"]
const CLI_OPTS = {
  "api-key": { type: "string", short: "k" },
  output: { type: "string", short: "o" },
  demo: { type: "boolean" },
  logo: { type: "boolean" },
  "logo-out": { type: "string" },
  kyb: { type: "boolean" },
  stdout: { type: "boolean" },
  "base-url": { type: "string" },
  "cdn-url": { type: "string" },
  help: { type: "boolean", short: "h" },
  version: { type: "boolean", short: "v" },
} as const

function fail(code: CliErrorCode, msg: string): CliResult<never, CliError> {
  return { ok: false, error: { code, message: msg } }
}

function hasControlOrSpace(text: string): boolean {
  return /\s/.test(text) || [...text].some((ch) => ch.charCodeAt(0) < 32)
}

function isBlockedHost(host: string): boolean {
  if (
    !host ||
    host === "localhost" ||
    BLOCKED_SUFFIXES.some((s) => host.endsWith(s))
  ) {
    return true
  }
  return host.includes(":") || IPV4_RE.test(host) || !host.includes(".")
}

function parseHttpUrl(
  raw: string,
  code: CliErrorCode,
  label: string
): CliResult<URL, CliError> {
  let parsed: URL
  try {
    parsed = new URL(raw)
  } catch {
    return fail(code, `${label} is invalid.`)
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return fail(code, `${label} must use http or https.`)
  }
  if (parsed.username || parsed.password) {
    return fail(code, `${label} must not contain userinfo credentials.`)
  }
  return { ok: true, value: parsed }
}

export function resolveApiKey(
  cliKey?: string,
  envKey?: string
): string | undefined {
  const candidate = (cliKey ?? envKey ?? "").trim()
  return candidate.length > 0 ? candidate : undefined
}

export function normalizeTargetDomain(
  raw: string
): CliResult<string, CliError> {
  const trimmed = raw.trim()
  if (!trimmed || hasControlOrSpace(trimmed) || trimmed.startsWith("//")) {
    return fail(
      CliErrorCode.InvalidTarget,
      "Provide a valid public domain or http(s) URL."
    )
  }
  const urlRes = parseHttpUrl(
    trimmed.includes("://") ? trimmed : `https://${trimmed}`,
    CliErrorCode.InvalidTarget,
    "Target"
  )
  if (!urlRes.ok) return urlRes
  const host = urlRes.value.hostname
    .toLowerCase()
    .replace(/^\[|\]$/g, "")
    .replace(/\.+$/, "")
    .replace(/^www\./, "")
  if (isBlockedHost(host) || host.length > 253 || !HOSTNAME_RE.test(host)) {
    return fail(
      CliErrorCode.InvalidTarget,
      "Target must be a valid public domain."
    )
  }
  return { ok: true, value: host }
}

function readEndpoint(
  values: RawValues,
  flag: string,
  fallback: string
): CliResult<string, CliError> {
  const raw = typeof values[flag] === "string" ? values[flag] : fallback
  const urlRes = parseHttpUrl(raw.trim(), CliErrorCode.InvalidArgs, `--${flag}`)
  return urlRes.ok
    ? { ok: true, value: urlRes.value.toString().replace(/\/+$/, "") }
    : urlRes
}

function readPathFlag(
  values: RawValues,
  flag: string
): CliResult<string | undefined, CliError> {
  const raw = values[flag]
  if (raw === undefined) return { ok: true, value: undefined }
  return typeof raw === "string" && raw.trim().length > 0
    ? { ok: true, value: raw }
    : fail(CliErrorCode.InvalidArgs, `--${flag} path cannot be empty.`)
}

function buildFetchCommand(
  positionals: readonly string[],
  values: RawValues
): CliResult<FetchDesignCommand, CliError> {
  if (positionals.length !== 1) {
    const msg =
      positionals.length === 0
        ? "Missing domain or URL. Usage: gainflow-design <domain-or-url> [options]"
        : `Unexpected argument: ${positionals[1]}`
    return fail(CliErrorCode.InvalidArgs, msg)
  }
  const domainRes = normalizeTargetDomain(positionals[0] ?? "")
  if (!domainRes.ok) return domainRes
  const baseRes = readEndpoint(values, "base-url", DEFAULT_BASE_URL)
  if (!baseRes.ok) return baseRes
  const cdnRes = readEndpoint(values, "cdn-url", DEFAULT_CDN_URL)
  if (!cdnRes.ok) return cdnRes
  const outRes = readPathFlag(values, "output")
  if (!outRes.ok) return outRes
  const logoOutRes = readPathFlag(values, "logo-out")
  if (!logoOutRes.ok) return logoOutRes
  const apiKey =
    typeof values["api-key"] === "string" ? values["api-key"] : undefined
  return {
    ok: true,
    value: {
      kind: "fetch",
      domain: domainRes.value,
      ...(apiKey !== undefined ? { apiKey } : {}),
      ...(outRes.value !== undefined ? { output: outRes.value } : {}),
      logo: values["logo"] === true || logoOutRes.value !== undefined,
      ...(logoOutRes.value !== undefined ? { logoOut: logoOutRes.value } : {}),
      kyb: values["kyb"] === true,
      stdout: values["stdout"] === true,
      baseUrl: baseRes.value,
      cdnUrl: cdnRes.value,
    },
  }
}

export function parseCliArgs(
  argv: readonly string[]
): CliResult<CliCommand, CliError> {
  try {
    const parsed = parseArgs({
      args: [...argv],
      strict: true,
      allowPositionals: true,
      options: CLI_OPTS,
    })
    if (parsed.values.help === true)
      return { ok: true, value: { kind: "help" } }
    if (parsed.values.version === true)
      return { ok: true, value: { kind: "version" } }
    if (parsed.values.demo === true) {
      return argv.length === 1
        ? { ok: true, value: { kind: "demo" } }
        : fail(
            CliErrorCode.InvalidArgs,
            "Use --demo on its own to preview the bundled DESIGN.md."
          )
    }
    return buildFetchCommand(parsed.positionals, parsed.values)
  } catch (err) {
    return fail(
      CliErrorCode.InvalidArgs,
      err instanceof Error ? err.message : "Invalid CLI flags."
    )
  }
}

export function formatCliError(err: CliError): string {
  const retry =
    err.retryAfterSec !== undefined
      ? ` Retry after ${String(err.retryAfterSec)}s.`
      : ""
  const base = `Error [${err.code}]: ${err.message}${retry}`
  return err.code === CliErrorCode.AuthRequired
    ? `${base}\nHint: ${FREE_KEY_HINT}`
    : base
}
