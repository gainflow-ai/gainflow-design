import {
  link,
  mkdtemp,
  readFile,
  readdir,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { runCli } from "./cli.ts"
import { fetchBrandLogoSvg, fetchDesignMd } from "./client.ts"
import { CLI_VERSION, DEFAULT_BASE_URL, DEFAULT_CDN_URL } from "./domain.ts"

const domain = "gainflow.ai"
const logo = `${DEFAULT_CDN_URL}/${domain}`
const header = (link: string) => "- **Logo CDN:** `" + link + "`"
const svg = '<svg xmlns="http://www.w3.org/2000/svg"></svg>'

describe("packaged CLI", () => {
  let cwd: string
  beforeEach(async () => {
    cwd = await mkdtemp(join(tmpdir(), "gainflow-release-"))
  })
  afterEach(async () => {
    await rm(cwd, { force: true, recursive: true })
  })

  it("reports the published version", async () => {
    const json = await readFile(
      new URL("../package.json", import.meta.url),
      "utf8"
    )
    expect(JSON.parse(json)).toMatchObject({ version: CLI_VERSION })
  })

  it("prints the bundled example without credentials, requests or file writes", async () => {
    const fetchFn = vi.fn<typeof fetch>()
    const stdout = { write: vi.fn() }
    const code = await runCli({
      argv: ["--demo"],
      env: {},
      cwd,
      fetchFn,
      stdout,
    })
    const example = await readFile(
      new URL("../examples/gainflow/DESIGN.md", import.meta.url),
      "utf8"
    )
    expect(code).toBe(0)
    expect(stdout.write).toHaveBeenCalledWith(example)
    expect(example.startsWith("---\nversion: alpha\n")).toBe(true)
    expect(example).toContain("\n## Colors\n")
    expect(example).toContain("--brand-bg")
    expect(example).not.toMatch(/gf_(?:live|pub)_|[?&]token=/)
    expect(fetchFn).not.toHaveBeenCalled()
    expect(await readdir(cwd)).toEqual([])
  })

  it("rejects ambiguous requests before a billable lookup", async () => {
    for (const argv of [
      ["--demo", domain],
      ["--demo", "--logo"],
      [domain, "--logo-out", "./DESIGN.md"],
    ]) {
      const fetchFn = vi.fn<typeof fetch>()
      const stderr = { write: vi.fn() }
      const code = await runCli({
        argv,
        cwd,
        env: { GAINFLOW_API_KEY: "test" },
        fetchFn,
        stderr,
      })
      expect(code).toBe(2)
      expect(stderr.write).toHaveBeenCalledWith(
        expect.stringContaining("INVALID_ARGS")
      )
      expect(fetchFn).not.toHaveBeenCalled()
    }
  })

  it("rejects links and aliases before making a lookup", async () => {
    const design = join(cwd, "DESIGN.md")
    await writeFile(design, "preserve")
    await link(design, join(cwd, "hard.svg"))
    await symlink(design, join(cwd, "soft.svg"))
    await symlink(cwd, join(cwd, "alias"), "dir")
    const fetchFn = vi.fn<typeof fetch>()
    for (const target of ["hard.svg", "soft.svg", "alias/x.svg", "design.md"]) {
      const code = await runCli({
        argv: [domain, "--logo-out", target],
        cwd,
        env: { GAINFLOW_API_KEY: "test" },
        fetchFn,
        stderr: { write: vi.fn() },
      })
      expect(code).toBe(2)
    }
    expect(fetchFn).not.toHaveBeenCalled()
    expect(await readFile(design, "utf8")).toBe("preserve")
  })

  it("sends the API key only to the API and only the publishable token to the CDN", async () => {
    const md = header(`${logo}?v=123&token=gf_pub_example`)
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(md))
      .mockResolvedValueOnce(new Response(svg))
    const code = await runCli({
      argv: [domain, "--logo"],
      cwd,
      env: { GAINFLOW_API_KEY: "test" },
      fetchFn,
      stdout: { write: vi.fn() },
    })
    expect(code).toBe(0)
    const [url, init] = fetchFn.mock.calls[1] ?? []
    expect(url).toBe(`${logo}?format=svg&token=gf_pub_example`)
    expect(init?.redirect).toBe("error")
    expect(new Headers(init?.headers).has("authorization")).toBe(false)
    expect(await readFile(join(cwd, "logo.svg"), "utf8")).toBe(svg)
  })
})

describe("asset responses", () => {
  it.each([
    [DEFAULT_CDN_URL, `${logo}?token=private`],
    [DEFAULT_CDN_URL, `${DEFAULT_CDN_URL}/other.ai?token=gf_pub_test`],
    [
      DEFAULT_CDN_URL,
      "https://img.gainflow.ai.example.org/gainflow.ai?token=gf_pub_test",
    ],
    [
      DEFAULT_CDN_URL,
      "https://user@img.gainflow.ai/gainflow.ai?token=gf_pub_test",
    ],
    [DEFAULT_CDN_URL, "invalid"],
    ["https://custom.example.org", `${logo}?token=gf_pub_test`],
  ])(
    "ignores untrusted token sources and destinations (%s, %s)",
    async (cdnUrl, link) => {
      const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(new Response(svg))
      await fetchBrandLogoSvg({
        domain,
        cdnUrl,
        designMarkdown: header(link),
        fetchFn,
      })
      expect(fetchFn.mock.calls[0]?.[0]).toBe(`${cdnUrl}/${domain}?format=svg`)
    }
  )

  it("rejects HTML even when the response claims to be an SVG", async () => {
    const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(
      new Response("<html>error</html>", {
        headers: { "Content-Type": "image/svg+xml" },
      })
    )
    const result = await fetchBrandLogoSvg({
      domain,
      cdnUrl: DEFAULT_CDN_URL,
      fetchFn,
    })
    expect(result.ok).toBe(false)
  })

  it("does not save a successful HTML response as a design guide", async () => {
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response("<!DOCTYPE html><html></html>"))
    const result = await fetchDesignMd({
      domain,
      apiKey: "test",
      includeKyb: false,
      baseUrl: DEFAULT_BASE_URL,
      fetchFn,
    })
    expect(result.ok).toBe(false)
  })

  it("returns an error when the response stream fails", async () => {
    const stream = new ReadableStream({
      start(controller) {
        controller.error(new Error("broken stream"))
      },
    })
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response(stream))
    const result = await fetchDesignMd({
      domain,
      apiKey: "test",
      includeKyb: false,
      baseUrl: DEFAULT_BASE_URL,
      fetchFn,
    })
    expect(fetchFn).toHaveBeenCalledTimes(1)
    expect(result).toMatchObject({
      ok: false,
      error: { code: "NETWORK_ERROR" },
    })
  })
})
