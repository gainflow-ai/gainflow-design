import { describe, expect, it, vi } from "vitest"
import { fetchBrandLogoSvg, fetchDesignMd } from "./client.ts"
import { CliErrorCode } from "./domain.ts"
import { clampRetries, retryAfterMs } from "./retry.ts"

const PARAMS = {
  domain: "gainflow.ai",
  apiKey: "gf_live_test",
  includeKyb: false,
  baseUrl: "https://api.gainflow.ai",
}

function designResponse(): Response {
  return new Response(JSON.stringify({ design_md: "# Gainflow\n" }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  })
}

describe("retries, like the gainflow-ai, Python and Go SDKs", () => {
  it("retries 502, 503 and network errors, then returns the answer", async () => {
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response("", { status: 502 }))
      .mockRejectedValueOnce(new Error("ECONNRESET"))
      .mockResolvedValueOnce(designResponse())
    const sleep = vi.fn(async (_ms: number) => {})

    const res = await fetchDesignMd({ ...PARAMS, fetchFn, sleep })

    expect(res.ok).toBe(true)
    expect(fetchFn).toHaveBeenCalledTimes(3)
    expect(sleep.mock.calls.map(([ms]) => ms)).toEqual([300, 500])
  })

  it("waits for Retry-After, capped at 15 seconds", async () => {
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response("", { status: 429, headers: { "Retry-After": "2" } })
      )
      .mockResolvedValueOnce(designResponse())
    const sleep = vi.fn(async (_ms: number) => {})

    await fetchDesignMd({ ...PARAMS, fetchFn, sleep })

    expect(sleep).toHaveBeenCalledWith(2_000)
  })

  it("gives up after maxRetries and reports the last error", async () => {
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockImplementation(async () => new Response("", { status: 503 }))
    const sleep = vi.fn(async (_ms: number) => {})

    const res = await fetchDesignMd({
      ...PARAMS,
      fetchFn,
      sleep,
      maxRetries: 1,
    })

    expect(fetchFn).toHaveBeenCalledTimes(2)
    expect(res).toEqual({
      ok: false,
      error: {
        code: CliErrorCode.ApiError,
        status: 503,
        message: "Request failed with HTTP 503.",
      },
    })
  })

  it("does not retry 401, 404 or 422", async () => {
    for (const status of [401, 404, 422]) {
      const fetchFn = vi
        .fn<typeof fetch>()
        .mockResolvedValueOnce(new Response("", { status }))
      const sleep = vi.fn(async (_ms: number) => {})
      await fetchDesignMd({ ...PARAMS, fetchFn, sleep })
      expect(fetchFn).toHaveBeenCalledTimes(1)
      expect(sleep).not.toHaveBeenCalled()
    }
  })

  it("retries the logo CDN too", async () => {
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response("", { status: 504 }))
      .mockResolvedValueOnce(
        new Response("<svg></svg>", {
          status: 200,
          headers: { "Content-Type": "image/svg+xml" },
        })
      )
    const sleep = vi.fn(async (_ms: number) => {})

    const res = await fetchBrandLogoSvg({
      domain: "gainflow.ai",
      cdnUrl: "https://img.gainflow.ai",
      fetchFn,
      sleep,
    })

    expect(res).toEqual({ ok: true, value: "<svg></svg>" })
  })

  it("waits 65 seconds for the API by default", async () => {
    const timeout = vi.spyOn(AbortSignal, "timeout")
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(designResponse())
    await fetchDesignMd({ ...PARAMS, fetchFn })
    expect(timeout).toHaveBeenCalledWith(65_000)
    timeout.mockRestore()
  })
})

describe("retry settings", () => {
  it("clamps retries to 0..5 with a default of 2", () => {
    expect(clampRetries(undefined)).toBe(2)
    expect(clampRetries(-1)).toBe(0)
    expect(clampRetries(9)).toBe(5)
  })

  it("reads Retry-After as seconds or an HTTP date", () => {
    expect(retryAfterMs("3")).toBe(3_000)
    expect(retryAfterMs("120")).toBe(15_000)
    expect(retryAfterMs(null)).toBeUndefined()
    expect(retryAfterMs("soon")).toBeUndefined()
    const inFiveSec = new Date(Date.now() + 5_000).toUTCString()
    const wait = retryAfterMs(inFiveSec) ?? 0
    expect(wait).toBeGreaterThan(3_000)
    expect(wait).toBeLessThanOrEqual(5_000)
  })
})
