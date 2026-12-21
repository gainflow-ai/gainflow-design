import { describe, expect, it } from "vitest"
import {
  CLI_VERSION,
  CliErrorCode,
  DEFAULT_BASE_URL,
  DEFAULT_CDN_URL,
  formatCliError,
  FREE_KEY_HINT,
  FREE_KEY_URL,
  normalizeTargetDomain,
  parseCliArgs,
  resolveApiKey,
} from "./domain.ts"

describe("normalizeTargetDomain", () => {
  it("strips schemes, www., paths, query strings, ports, and lowercases valid public domains", () => {
    const cases: ReadonlyArray<[string, string]> = [
      ["linear.app", "linear.app"],
      ["https://linear.app", "linear.app"],
      ["http://www.stripe.com/docs/api?lang=ts#auth", "stripe.com"],
      ["https://WWW.Vercel.COM:443/templates?next=1", "vercel.com"],
      ["www.example.co.uk/about", "example.co.uk"],
      ["  https://app.gainflow.ai./api-keys  ", "app.gainflow.ai"],
      ["docs.stripe.com:8443/payments", "docs.stripe.com"],
    ]
    for (const [input, expected] of cases) {
      const res = normalizeTargetDomain(input)
      expect(res).toEqual({ ok: true, value: expected })
    }
  })

  it("rejects userinfo, localhost, loopback, RFC1918/IPv4, reserved suffixes, and malformed inputs", () => {
    const rejected: readonly string[] = [
      "",
      "   ",
      "user:pass@example.com",
      "https://user:pass@example.com/path",
      "localhost",
      "http://localhost:3000",
      "api.localhost",
      "127.0.0.1",
      "http://127.0.0.1:8080",
      "::1",
      "http://[::1]:3000",
      "10.0.0.1",
      "192.168.1.1",
      "172.16.0.1",
      "printer.local",
      "metadata.google.internal",
      "my-service.run.app",
      "//example.com",
      "ftp://example.com",
      "file:///etc/passwd",
      "intranet",
      "not a domain",
      "example.com\nnewline",
    ]
    for (const input of rejected) {
      const res = normalizeTargetDomain(input)
      expect(res.ok, `Expected "${input}" to be rejected`).toBe(false)
      if (!res.ok) {
        expect(res.error.code).toBe(CliErrorCode.InvalidTarget)
      }
    }
  })
})

describe("parseCliArgs and resolveApiKey", () => {
  it("parses positional domain with default options", () => {
    const res = parseCliArgs(["https://www.linear.app/features"])
    expect(res).toEqual({
      ok: true,
      value: {
        kind: "fetch",
        domain: "linear.app",
        logo: false,
        kyb: false,
        stdout: false,
        baseUrl: DEFAULT_BASE_URL,
        cdnUrl: DEFAULT_CDN_URL,
      },
    })
  })

  it("parses all supported flags and trims trailing slashes on endpoint URLs", () => {
    const res = parseCliArgs([
      "stripe.com",
      "-k",
      "gf_test_123",
      "-o",
      "docs/DESIGN.md",
      "--logo",
      "--logo-out",
      "assets/stripe.svg",
      "--kyb",
      "--stdout",
      "--base-url",
      "http://127.0.0.1:4010/",
      "--cdn-url",
      "http://127.0.0.1:4020///",
    ])
    expect(res).toEqual({
      ok: true,
      value: {
        kind: "fetch",
        domain: "stripe.com",
        apiKey: "gf_test_123",
        output: "docs/DESIGN.md",
        logo: true,
        logoOut: "assets/stripe.svg",
        kyb: true,
        stdout: true,
        baseUrl: "http://127.0.0.1:4010",
        cdnUrl: "http://127.0.0.1:4020",
      },
    })
  })

  it("sets logo: true implicitly when --logo-out is provided", () => {
    const res = parseCliArgs(["vercel.com", "--logo-out", "./brand/logo.svg"])
    expect(res.ok).toBe(true)
    if (res.ok && res.value.kind === "fetch") {
      expect(res.value.logo).toBe(true)
      expect(res.value.logoOut).toBe("./brand/logo.svg")
    }
  })

  it("handles -h/--help and -v/--version", () => {
    expect(parseCliArgs(["-h"])).toEqual({ ok: true, value: { kind: "help" } })
    expect(parseCliArgs(["--help"])).toEqual({
      ok: true,
      value: { kind: "help" },
    })
    expect(parseCliArgs(["-v"])).toEqual({
      ok: true,
      value: { kind: "version" },
    })
    expect(parseCliArgs(["--version"])).toEqual({
      ok: true,
      value: { kind: "version" },
    })
    expect(CLI_VERSION).toMatch(/^\d+\.\d+\.\d+/)
  })

  it("returns INVALID_ARGS for missing domain, extra positionals, unknown flags, and empty path/invalid endpoint flags", () => {
    const invalidCases: ReadonlyArray<readonly string[]> = [
      [],
      ["linear.app", "stripe.com"],
      ["linear.app", "--unknown-flag"],
      ["linear.app", "-o", ""],
      ["linear.app", "--logo-out", "   "],
      ["linear.app", "--base-url", "ftp://api.gainflow.ai"],
      ["linear.app", "--cdn-url", "https://user:pass@img.gainflow.ai"],
    ]
    for (const args of invalidCases) {
      const res = parseCliArgs(args)
      expect(res.ok).toBe(false)
      if (!res.ok) {
        expect(res.error.code).toBe(CliErrorCode.InvalidArgs)
      }
    }
  })

  it("resolves API key precedence and treats empty GAINFLOW_API_KEY as unset", () => {
    expect(resolveApiKey(undefined, undefined)).toBeUndefined()
    expect(resolveApiKey(undefined, "")).toBeUndefined()
    expect(resolveApiKey(undefined, "   ")).toBeUndefined()
    expect(resolveApiKey(undefined, "  gf_env_123  ")).toBe("gf_env_123")
    expect(resolveApiKey("gf_cli_456", "gf_env_123")).toBe("gf_cli_456")
    expect(resolveApiKey("", "gf_env_123")).toBeUndefined()
  })
})

describe("formatCliError", () => {
  it("appends the free-key hint on AUTH_REQUIRED", () => {
    const authText = formatCliError({
      code: CliErrorCode.AuthRequired,
      status: 401,
      message: "Missing Gainflow API key.",
    })
    expect(authText).toContain(
      "Error [AUTH_REQUIRED]: Missing Gainflow API key."
    )
    expect(authText).toContain(FREE_KEY_URL)
    expect(authText).toContain(`Hint: ${FREE_KEY_HINT}`)
  })

  it("formats retry-after on RATE_LIMIT without free-key hint", () => {
    const limitText = formatCliError({
      code: CliErrorCode.RateLimit,
      status: 429,
      message: "API rate limit exceeded.",
      retryAfterSec: 45,
    })
    expect(limitText).toBe(
      "Error [RATE_LIMIT]: API rate limit exceeded. Retry after 45s."
    )
    expect(limitText).not.toContain(FREE_KEY_URL)
  })

  it("omits the free-key hint on other error codes", () => {
    const otherCodes = [
      CliErrorCode.InvalidArgs,
      CliErrorCode.InvalidTarget,
      CliErrorCode.RateLimit,
      CliErrorCode.NotFound,
      CliErrorCode.NetworkError,
      CliErrorCode.ApiError,
      CliErrorCode.WriteError,
    ] as const
    for (const code of otherCodes) {
      const formatted = formatCliError({ code, message: "Failure" })
      expect(formatted).toBe(`Error [${code}]: Failure`)
      expect(formatted).not.toContain(FREE_KEY_URL)
    }
  })
})
