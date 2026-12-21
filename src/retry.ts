/**
 * Retries match the gainflow-ai, Python and Go SDKs: 408, 429, 502, 503, 504
 * and network errors, 2 retries by default (at most 5), exponential backoff,
 * and a Retry-After header honored up to 15 seconds.
 */
export const RETRYABLE_STATUSES: ReadonlySet<number> = new Set([
  408, 429, 502, 503, 504,
])
export const DEFAULT_MAX_RETRIES = 2
const MAX_MAX_RETRIES = 5
const MAX_RETRY_AFTER_MS = 15_000
const NETWORK_BACKOFF_MS = 250
const STATUS_BACKOFF_MS = 300

export type SleepFn = (ms: number) => Promise<void>

export const defaultSleep: SleepFn = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms))

export function clampRetries(value: number | undefined): number {
  return Math.max(0, Math.min(value ?? DEFAULT_MAX_RETRIES, MAX_MAX_RETRIES))
}

/** Reads Retry-After as seconds or an HTTP date, capped at 15 seconds. */
export function retryAfterMs(header: string | null): number | undefined {
  if (!header) return undefined
  const seconds = Number(header.trim())
  if (Number.isFinite(seconds) && seconds >= 0) {
    return Math.min(seconds * 1_000, MAX_RETRY_AFTER_MS)
  }
  const dateMs = Date.parse(header)
  if (Number.isNaN(dateMs)) return undefined
  return Math.max(0, Math.min(dateMs - Date.now(), MAX_RETRY_AFTER_MS))
}

export function networkBackoffMs(attempt: number): number {
  return NETWORK_BACKOFF_MS * 2 ** attempt
}

export function statusBackoffMs(attempt: number): number {
  return STATUS_BACKOFF_MS * 2 ** attempt
}
