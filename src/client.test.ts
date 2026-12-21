import { describe, expect, it, vi } from "vitest"
import { fetchBrandLogoSvg, fetchDesignMd } from "./client.ts"
import { CliErrorCode, formatCliError, FREE_KEY_URL } from "./domain.ts"

function getHeadersRecord(
  init: RequestInit | undefined
): Record<string, string> {
  const raw = init?.headers
  if (!raw || Array.isArray(raw) || raw instanceof Headers) {
    return {}
  }
  return raw
}

describe("fetchDesignMd", () => {
  it("calls GET /v1/brands/:domain?include=styleguide&format=design_md with Authorization Bearer header", async () => {
    const fetchFn = vi.fn<typeof fetch>().mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          data: { domain: "linear.app" },
          design_md: "# Linear — DESIGN.md\n",
        }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "x-gainflow-cache": "HIT",
            "x-request-id": "req-linear-1",
          },
        }
      )
    )

    const res = await fetchDesignMd({
      domain: "linear.app",
      apiKey: "gf_live_test",
      includeKyb: false,
      baseUrl: "https://api.gainflow.ai/",
      fetchFn,
    })

    expect(res).toEqual({
      ok: true,
      value: {
        domain: "linear.app",
        markdown: "# Linear — DESIGN.md\n",
        cached: true,
        requestId: "req-linear-1",
      },
    })
    expect(fetchFn).toHaveBeenCalledTimes(1)
    const [url, init] = fetchFn.mock.calls[0] ?? []
    expect(url).toBe(
      "https://api.gainflow.ai/v1/brands/linear.app?include=styleguide&format=design_md"
    )
    expect(init?.method).toBe("GET")
    const headers = getHeadersRecord(init)
    expect(headers["Authorization"]).toBe("Bearer gf_live_test")
    expect(headers["User-Agent"]).toMatch(/^gainflow-design\//)
  })

  it("sends Authorization Bearer header and include=styleguide,kyb when authenticated with KYB", async () => {
    const fetchFn = vi.fn<typeof fetch>().mockResolvedValueOnce(
      new Response("# Stripe — DESIGN.md\n", {
        status: 200,
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          "x-gainflow-cache": "MISS",
        },
      })
    )

    const res = await fetchDesignMd({
      domain: "stripe.com",
      apiKey: "gf_live_secret",
      includeKyb: true,
      baseUrl: "https://api.gainflow.ai",
      fetchFn,
    })

    expect(res).toEqual({
      ok: true,
      value: {
        domain: "stripe.com",
        markdown: "# Stripe — DESIGN.md\n",
        cached: false,
      },
    })
    const [url, init] = fetchFn.mock.calls[0] ?? []
    expect(url).toBe(
      "https://api.gainflow.ai/v1/brands/stripe.com?include=styleguide,kyb&format=design_md"
    )
    const headers = getHeadersRecord(init)
    expect(headers["Authorization"]).toBe("Bearer gf_live_secret")
  })

  it("maps 429 to RATE_LIMIT with retryAfterSec", async () => {
    const fetchFn = vi.fn<typeof fetch>().mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          title: "Rate limited",
          detail: "Rate limit exceeded for this API key.",
        }),
        {
          status: 429,
          headers: {
            "Content-Type": "application/problem+json",
            "Retry-After": "60",
          },
        }
      )
    )

    const res = await fetchDesignMd({
      domain: "linear.app",
      apiKey: "gf_live_test",
      includeKyb: false,
      baseUrl: "https://api.gainflow.ai",
      fetchFn,
      maxRetries: 0,
    })

    expect(res).toEqual({
      ok: false,
      error: {
        code: CliErrorCode.RateLimit,
        status: 429,
        message: "Rate limit exceeded for this API key.",
        retryAfterSec: 60,
      },
    })
    if (!res.ok) {
      const formatted = formatCliError(res.error)
      expect(formatted).toContain("Retry after 60s.")
    }
  })

  it("maps 401 to AUTH_REQUIRED with free-key hint", async () => {
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response("", { status: 401 }))

    const authRes = await fetchDesignMd({
      domain: "linear.app",
      apiKey: "gf_bad_key",
      includeKyb: false,
      baseUrl: "https://api.gainflow.ai",
      fetchFn,
    })
    expect(authRes.ok).toBe(false)
    if (!authRes.ok) {
      expect(authRes.error.code).toBe(CliErrorCode.AuthRequired)
      expect(authRes.error.message).toBe("Invalid or expired API key.")
      expect(formatCliError(authRes.error)).toContain(FREE_KEY_URL)
    }
  })

  it("maps 404, 422, 5xx, empty payloads, and non-JSON error bodies safely", async () => {
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ detail: "Domain not found." }), {
          status: 404,
        })
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ title: "Unprocessable target" }), {
          status: 422,
        })
      )
      .mockResolvedValueOnce(
        new Response("<html><body>502 Bad Gateway</body></html>", {
          status: 502,
          headers: { "Content-Type": "text/html" },
        })
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ design_md: "   " }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        })
      )

    const notFound = await fetchDesignMd({
      domain: "missing.example",
      apiKey: "gf_live_test",
      includeKyb: false,
      baseUrl: "https://api.gainflow.ai",
      fetchFn,
    })
    expect(notFound).toEqual({
      ok: false,
      error: {
        code: CliErrorCode.NotFound,
        status: 404,
        message: "Domain not found.",
      },
    })

    const unprocessable = await fetchDesignMd({
      domain: "bad.example",
      apiKey: "gf_live_test",
      includeKyb: false,
      baseUrl: "https://api.gainflow.ai",
      fetchFn,
    })
    expect(unprocessable).toEqual({
      ok: false,
      error: {
        code: CliErrorCode.ApiError,
        status: 422,
        message: "Unprocessable target",
      },
    })

    const badGateway = await fetchDesignMd({
      domain: "down.example",
      apiKey: "gf_live_test",
      includeKyb: false,
      baseUrl: "https://api.gainflow.ai",
      fetchFn,
      maxRetries: 0,
    })
    expect(badGateway).toEqual({
      ok: false,
      error: {
        code: CliErrorCode.ApiError,
        status: 502,
        message: "Request failed with HTTP 502.",
      },
    })

    const emptyBody = await fetchDesignMd({
      domain: "empty.example",
      apiKey: "gf_live_test",
      includeKyb: false,
      baseUrl: "https://api.gainflow.ai",
      fetchFn,
    })
    expect(emptyBody).toEqual({
      ok: false,
      error: {
        code: CliErrorCode.ApiError,
        status: 200,
        message: "API returned an empty DESIGN.md response.",
      },
    })
  })

  it("maps network errors and timeout errors to NETWORK_ERROR", async () => {
    const timeoutErr = new Error("Timed out")
    timeoutErr.name = "TimeoutError"
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockRejectedValueOnce(new Error("ECONNREFUSED"))
      .mockRejectedValueOnce(timeoutErr)

    const netRes = await fetchDesignMd({
      domain: "linear.app",
      apiKey: "gf_live_test",
      includeKyb: false,
      baseUrl: "https://api.gainflow.ai",
      fetchFn,
      maxRetries: 0,
    })
    expect(netRes).toEqual({
      ok: false,
      error: {
        code: CliErrorCode.NetworkError,
        message: "Network error while contacting Gainflow.",
      },
    })

    const timeoutRes = await fetchDesignMd({
      domain: "linear.app",
      apiKey: "gf_live_test",
      includeKyb: false,
      baseUrl: "https://api.gainflow.ai",
      fetchFn,
      maxRetries: 0,
    })
    expect(timeoutRes).toEqual({
      ok: false,
      error: {
        code: CliErrorCode.NetworkError,
        message: "Request timed out while contacting Gainflow.",
      },
    })
  })
})

describe("fetchBrandLogoSvg", () => {
  it("validates 200 image/svg+xml responses and handles non-SVG or error responses", async () => {
    const svgDoc =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"></svg>'
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response(svgDoc, {
          status: 200,
          headers: { "Content-Type": "image/svg+xml; charset=utf-8" },
        })
      )
      .mockResolvedValueOnce(
        new Response("<html>not svg</html>", {
          status: 200,
          headers: { "Content-Type": "text/html" },
        })
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ detail: "Logo unavailable" }), {
          status: 404,
          headers: { "Content-Type": "application/problem+json" },
        })
      )

    const okRes = await fetchBrandLogoSvg({
      domain: "linear.app",
      cdnUrl: "https://img.gainflow.ai/",
      fetchFn,
    })
    expect(okRes).toEqual({ ok: true, value: svgDoc })
    expect(fetchFn.mock.calls[0]?.[0]).toBe(
      "https://img.gainflow.ai/linear.app?format=svg"
    )

    const invalidSvgRes = await fetchBrandLogoSvg({
      domain: "linear.app",
      cdnUrl: "https://img.gainflow.ai",
      fetchFn,
    })
    expect(invalidSvgRes).toEqual({
      ok: false,
      error: {
        code: CliErrorCode.ApiError,
        status: 200,
        message: "Logo CDN did not return a valid SVG document.",
      },
    })

    const notFoundRes = await fetchBrandLogoSvg({
      domain: "missing.example",
      cdnUrl: "https://img.gainflow.ai",
      fetchFn,
    })
    expect(notFoundRes).toEqual({
      ok: false,
      error: {
        code: CliErrorCode.NotFound,
        status: 404,
        message: "Logo unavailable",
      },
    })
  })
})
