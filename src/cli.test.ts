import { mkdtemp, readFile, rm } from "node:fs/promises"
import {
  createServer,
  type IncomingMessage,
  type ServerResponse,
} from "node:http"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { runCli, type WritableOutput } from "./cli.ts"
import { CLI_VERSION, FREE_KEY_URL } from "./domain.ts"

interface CaptureStream {
  stream: WritableOutput
  text(): string
}

function createCaptureStream(): CaptureStream {
  const chunks: string[] = []
  return {
    stream: {
      write(chunk: string): boolean {
        chunks.push(chunk)
        return true
      },
    },
    text(): string {
      return chunks.join("")
    },
  }
}

function getAuthHeader(init: RequestInit | undefined): string | undefined {
  const raw = init?.headers
  if (!raw || Array.isArray(raw) || raw instanceof Headers) return undefined
  return raw["Authorization"]
}

const FIXTURE_MARKDOWN: Record<string, { md: string; svg: string }> = {
  "linear.app": {
    md: [
      "# Linear — DESIGN.md",
      "",
      "- **Domain:** linear.app",
      "- **Theme Mode:** Dark-first (`dark_first`)",
      "- **Primary:** `#5e6ad2`",
    ].join("\n"),
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 24"><path d="M0 0h100v24H0z"/></svg>',
  },
  "stripe.com": {
    md: [
      "# Stripe — DESIGN.md",
      "",
      "- **Domain:** stripe.com",
      "- **Theme Mode:** Light-first (`light_first`)",
      "- **Primary:** `#635bff`",
    ].join("\n"),
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 25"><rect width="60" height="25"/></svg>',
  },
  "vercel.com": {
    md: [
      "# Vercel — DESIGN.md",
      "",
      "- **Domain:** vercel.com",
      "- **Theme Mode:** Dark-first (`dark_first`)",
      "- **Primary:** `#ffffff`",
    ].join("\n"),
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 76 65"><path d="M37.5 0L75 65H0z"/></svg>',
  },
}

describe("gainflow-design CLI", () => {
  let workDir = ""

  beforeEach(async () => {
    workDir = await mkdtemp(join(tmpdir(), "gainflow-design-cli-"))
  })

  afterEach(async () => {
    vi.restoreAllMocks()
    if (workDir) {
      await rm(workDir, { recursive: true, force: true })
      workDir = ""
    }
  })

  it("writes DESIGN.md in CWD with GAINFLOW_API_KEY without console.log", async () => {
    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {})
    const stdout = createCaptureStream()
    const stderr = createCaptureStream()
    const fetchFn = vi.fn<typeof fetch>().mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          data: { domain: "linear.app" },
          design_md: FIXTURE_MARKDOWN["linear.app"]?.md,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    )

    const code = await runCli({
      argv: ["https://www.linear.app/features"],
      env: { GAINFLOW_API_KEY: "gf_live_test" },
      cwd: workDir,
      stdout: stdout.stream,
      stderr: stderr.stream,
      fetchFn,
    })

    expect(code).toBe(0)
    expect(stderr.text()).toBe("")
    expect(stdout.text()).toBe("Wrote ./DESIGN.md\n")
    expect(consoleSpy).not.toHaveBeenCalled()

    const written = await readFile(join(workDir, "DESIGN.md"), "utf8")
    expect(written).toBe(`${FIXTURE_MARKDOWN["linear.app"]?.md}\n`)
    const [, init] = fetchFn.mock.calls[0] ?? []
    expect(getAuthHeader(init)).toBe("Bearer gf_live_test")
  })

  it("writes DESIGN.md and logo.svg with --logo", async () => {
    const stdout = createCaptureStream()
    const stderr = createCaptureStream()
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ design_md: FIXTURE_MARKDOWN["stripe.com"]?.md }),
          {
            status: 200,
            headers: {
              "Content-Type": "application/json",
              "x-gainflow-cache": "HIT",
            },
          }
        )
      )
      .mockResolvedValueOnce(
        new Response(FIXTURE_MARKDOWN["stripe.com"]?.svg, {
          status: 200,
          headers: { "Content-Type": "image/svg+xml" },
        })
      )

    const code = await runCli({
      argv: ["stripe.com", "--logo", "-o", "brand/"],
      env: { GAINFLOW_API_KEY: "gf_live_test" },
      cwd: workDir,
      stdout: stdout.stream,
      stderr: stderr.stream,
      fetchFn,
    })

    expect(code).toBe(0)
    expect(stderr.text()).toBe("")
    expect(stdout.text()).toBe(
      "Wrote ./brand/DESIGN.md (cached)\nWrote logo to ./brand/logo.svg\n"
    )
    const md = await readFile(join(workDir, "brand", "DESIGN.md"), "utf8")
    const svg = await readFile(join(workDir, "brand", "logo.svg"), "utf8")
    expect(md).toContain("# Stripe — DESIGN.md")
    expect(svg).toBe(FIXTURE_MARKDOWN["stripe.com"]?.svg)
  })

  it("streams Markdown to stdout, writes SVG to disk, and prints logo status to stderr on --logo --stdout", async () => {
    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {})
    const stdout = createCaptureStream()
    const stderr = createCaptureStream()
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ design_md: FIXTURE_MARKDOWN["vercel.com"]?.md }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        )
      )
      .mockResolvedValueOnce(
        new Response(FIXTURE_MARKDOWN["vercel.com"]?.svg, {
          status: 200,
          headers: { "Content-Type": "image/svg+xml" },
        })
      )

    const code = await runCli({
      argv: ["vercel.com", "--logo", "--stdout"],
      env: { GAINFLOW_API_KEY: "gf_live_test" },
      cwd: workDir,
      stdout: stdout.stream,
      stderr: stderr.stream,
      fetchFn,
    })

    expect(code).toBe(0)
    expect(consoleSpy).not.toHaveBeenCalled()
    expect(stdout.text()).toBe(`${FIXTURE_MARKDOWN["vercel.com"]?.md}\n`)
    expect(stderr.text()).toBe("Wrote logo to ./logo.svg\n")
    const svg = await readFile(join(workDir, "logo.svg"), "utf8")
    expect(svg).toBe(FIXTURE_MARKDOWN["vercel.com"]?.svg)
  })

  it("uses GAINFLOW_API_KEY env var and lets -k override it", async () => {
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockImplementation(
        async () =>
          new Response(
            JSON.stringify({ design_md: FIXTURE_MARKDOWN["linear.app"]?.md }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          )
      )

    const envCode = await runCli({
      argv: ["linear.app", "--kyb", "--stdout"],
      env: { GAINFLOW_API_KEY: "gf_from_env" },
      cwd: workDir,
      stdout: createCaptureStream().stream,
      stderr: createCaptureStream().stream,
      fetchFn,
    })
    expect(envCode).toBe(0)
    const [envUrl, envInit] = fetchFn.mock.calls[0] ?? []
    expect(envUrl).toContain("include=styleguide,kyb&format=design_md")
    expect(getAuthHeader(envInit)).toBe("Bearer gf_from_env")

    const flagCode = await runCli({
      argv: ["linear.app", "-k", "gf_from_flag", "--stdout"],
      env: { GAINFLOW_API_KEY: "gf_from_env" },
      cwd: workDir,
      stdout: createCaptureStream().stream,
      stderr: createCaptureStream().stream,
      fetchFn,
    })
    expect(flagCode).toBe(0)
    const [, flagInit] = fetchFn.mock.calls[1] ?? []
    expect(getAuthHeader(flagInit)).toBe("Bearer gf_from_flag")
  })

  it("exits with code 2 and prints free-key hint on stderr when no API key is provided", async () => {
    const stdout = createCaptureStream()
    const stderr = createCaptureStream()
    const fetchFn = vi.fn<typeof fetch>()

    const code = await runCli({
      argv: ["linear.app"],
      env: { GAINFLOW_API_KEY: "" },
      cwd: workDir,
      stdout: stdout.stream,
      stderr: stderr.stream,
      fetchFn,
    })

    expect(code).toBe(2)
    expect(stdout.text()).toBe("")
    expect(fetchFn).not.toHaveBeenCalled()
    expect(stderr.text()).toContain("Error [AUTH_REQUIRED]:")
    expect(stderr.text()).toContain(FREE_KEY_URL)
  })

  it("exits with code 1 and prints retry-after when API returns 429", async () => {
    const stdout = createCaptureStream()
    const stderr = createCaptureStream()
    const fetchFn = vi.fn<typeof fetch>().mockImplementation(
      async () =>
        new Response(
          JSON.stringify({
            detail: "API rate limit exceeded.",
          }),
          {
            status: 429,
            headers: {
              "Content-Type": "application/problem+json",
              "Retry-After": "30",
            },
          }
        )
    )
    const sleep = vi.fn(async (_ms: number) => {})

    const code = await runCli({
      argv: ["linear.app"],
      env: { GAINFLOW_API_KEY: "gf_live_test" },
      cwd: workDir,
      stdout: stdout.stream,
      stderr: stderr.stream,
      fetchFn,
      sleep,
    })

    expect(code).toBe(1)
    expect(fetchFn).toHaveBeenCalledTimes(3)
    expect(sleep.mock.calls.map(([ms]) => ms)).toEqual([15_000, 15_000])
    expect(stdout.text()).toBe("")
    expect(stderr.text()).toContain("Error [RATE_LIMIT]:")
    expect(stderr.text()).toContain("Retry after 30s.")
  })

  it("exits with code 2 on invalid args or blocked domain", async () => {
    const cases: ReadonlyArray<readonly string[]> = [
      [],
      ["--bad-flag"],
      ["localhost"],
      ["127.0.0.1"],
    ]
    for (const argv of cases) {
      const stdout = createCaptureStream()
      const stderr = createCaptureStream()
      const code = await runCli({
        argv,
        env: { GAINFLOW_API_KEY: "gf_live_test" },
        cwd: workDir,
        stdout: stdout.stream,
        stderr: stderr.stream,
      })
      expect(code).toBe(2)
      expect(stdout.text()).toBe("")
      expect(stderr.text()).toMatch(/^Error \[INVALID_(ARGS|TARGET)\]:/)
    }
  })

  it("handles --help and --version with exit code 0", async () => {
    const helpOut = createCaptureStream()
    const helpCode = await runCli({
      argv: ["--help"],
      stdout: helpOut.stream,
      stderr: createCaptureStream().stream,
    })
    expect(helpCode).toBe(0)
    expect(helpOut.text()).toContain("Usage: gainflow-design <domain-or-url>")

    const verOut = createCaptureStream()
    const verCode = await runCli({
      argv: ["-v"],
      stdout: verOut.stream,
      stderr: createCaptureStream().stream,
    })
    expect(verCode).toBe(0)
    expect(verOut.text()).toBe(`${CLI_VERSION}\n`)
  })

  it("executes end-to-end against a local 127.0.0.1 HTTP server for linear.app, stripe.com, and vercel.com", async () => {
    const observedAuthHeaders: Array<string | undefined> = []
    const server = createServer((req: IncomingMessage, res: ServerResponse) => {
      const reqUrl = new URL(req.url ?? "/", "http://127.0.0.1")
      observedAuthHeaders.push(req.headers.authorization)

      if (reqUrl.pathname.startsWith("/v1/brands/")) {
        const domain = decodeURIComponent(
          reqUrl.pathname.replace("/v1/brands/", "")
        )
        const fixture = FIXTURE_MARKDOWN[domain]
        if (!fixture) {
          res.writeHead(404, { "Content-Type": "application/problem+json" })
          res.end(JSON.stringify({ detail: "Not found" }))
          return
        }
        res.writeHead(200, {
          "Content-Type": "application/json",
          "x-gainflow-cache": "MISS",
        })
        res.end(
          JSON.stringify({
            data: { domain },
            design_md: fixture.md,
          })
        )
        return
      }

      const domain = decodeURIComponent(reqUrl.pathname.replace(/^\//, ""))
      const fixture = FIXTURE_MARKDOWN[domain]
      if (!fixture || reqUrl.searchParams.get("format") !== "svg") {
        res.writeHead(404, { "Content-Type": "application/problem+json" })
        res.end(JSON.stringify({ detail: "Logo not found" }))
        return
      }
      res.writeHead(200, { "Content-Type": "image/svg+xml" })
      res.end(fixture.svg)
    })

    await new Promise<void>((resolve) => {
      server.listen(0, "127.0.0.1", () => resolve())
    })

    try {
      const address = server.address()
      if (!address || typeof address === "string") {
        throw new Error("Expected TCP server address")
      }
      const baseUrl = `http://127.0.0.1:${String(address.port)}`

      for (const domain of [
        "linear.app",
        "stripe.com",
        "vercel.com",
      ] as const) {
        const outDir = join(workDir, domain)
        const stdout = createCaptureStream()
        const stderr = createCaptureStream()

        const code = await runCli({
          argv: [
            domain,
            "-o",
            `${domain}/DESIGN.md`,
            "--logo",
            "--base-url",
            baseUrl,
            "--cdn-url",
            baseUrl,
          ],
          env: { GAINFLOW_API_KEY: "gf_live_e2e" },
          cwd: workDir,
          stdout: stdout.stream,
          stderr: stderr.stream,
        })

        expect(code).toBe(0)
        expect(stderr.text()).toBe("")
        const md = await readFile(join(outDir, "DESIGN.md"), "utf8")
        const svg = await readFile(join(outDir, "logo.svg"), "utf8")
        expect(md).toBe(`${FIXTURE_MARKDOWN[domain]?.md}\n`)
        expect(svg).toBe(FIXTURE_MARKDOWN[domain]?.svg)
      }
      expect(
        observedAuthHeaders.filter((h) => h === "Bearer gf_live_e2e")
      ).toHaveLength(3)
    } finally {
      await new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()))
      })
    }
  })
})
