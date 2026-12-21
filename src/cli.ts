#!/usr/bin/env node
import { realpathSync } from "node:fs"
import { readFile } from "node:fs/promises"
import { relative } from "node:path"
import { fileURLToPath } from "node:url"
import { fetchBrandLogoSvg, fetchDesignMd } from "./client.ts"
import {
  CLI_VERSION,
  CliErrorCode,
  DEFAULT_BASE_URL,
  DEFAULT_CDN_URL,
  type FetchDesignCommand,
  formatCliError,
  parseCliArgs,
  resolveApiKey,
} from "./domain.ts"
import {
  resolveDesignMdPath,
  resolveLogoPath,
  validateOutputs,
  writeUtf8File,
} from "./files.ts"
import { BRAND_LOOKUP_WITH_KYB_CREDITS } from "./pricing.gen.ts"
import type { SleepFn } from "./retry.ts"

export interface WritableOutput {
  write(chunk: string): unknown
}

export interface RunCliOptions {
  argv?: readonly string[]
  env?: Readonly<Record<string, string | undefined>>
  cwd?: string
  stdout?: WritableOutput
  stderr?: WritableOutput
  fetchFn?: typeof fetch
  /** Waits between retries; replace it in tests. */
  sleep?: SleepFn
}

function displayPath(cwd: string, fullPath: string): string {
  const rel = relative(cwd, fullPath)
  if (!rel) return "."
  return rel.startsWith("..") ? fullPath : `./${rel}`
}

function writeError(stderr: WritableOutput, message: string): void {
  stderr.write(`${message}\n`)
}

async function writeLogoOutput(input: {
  cwd: string
  logoPath: string
  svgContent: string
  noticeStream: WritableOutput
  stderr: WritableOutput
}): Promise<boolean> {
  const { logoPath } = input
  const writeLogoRes = await writeUtf8File(logoPath, input.svgContent)
  if (!writeLogoRes.ok) {
    writeError(input.stderr, formatCliError(writeLogoRes.error))
    return false
  }
  input.noticeStream.write(
    `Wrote logo to ${displayPath(input.cwd, logoPath)}\n`
  )
  return true
}

async function fetchRequestedAssets(input: {
  cmd: FetchDesignCommand
  apiKey: string
  stderr: WritableOutput
  fetchFn?: typeof fetch
  sleep?: SleepFn
}): Promise<{
  design: { markdown: string; cached: boolean }
  svg?: string
} | null> {
  const { cmd, apiKey, stderr, fetchFn, sleep } = input
  const designRes = await fetchDesignMd({
    domain: cmd.domain,
    apiKey,
    includeKyb: cmd.kyb,
    baseUrl: cmd.baseUrl,
    ...(fetchFn ? { fetchFn } : {}),
    ...(sleep ? { sleep } : {}),
  })
  if (!designRes.ok) {
    writeError(stderr, formatCliError(designRes.error))
    return null
  }
  if (!cmd.logo) return { design: designRes.value }

  const logoRes = await fetchBrandLogoSvg({
    domain: cmd.domain,
    cdnUrl: cmd.cdnUrl,
    designMarkdown: designRes.value.markdown,
    ...(fetchFn ? { fetchFn } : {}),
    ...(sleep ? { sleep } : {}),
  })
  if (!logoRes.ok) {
    writeError(stderr, formatCliError(logoRes.error))
    return null
  }
  return { design: designRes.value, svg: logoRes.value }
}

async function executeFetchCommand(input: {
  cmd: FetchDesignCommand
  apiKey: string
  cwd: string
  stdout: WritableOutput
  stderr: WritableOutput
  fetchFn?: typeof fetch
  sleep?: SleepFn
}): Promise<number> {
  const { cmd, cwd, stdout, stderr } = input
  const designPath = await resolveDesignMdPath(cwd, cmd.output)
  const logoPath = cmd.logo
    ? await resolveLogoPath(cwd, designPath, cmd.logoOut)
    : undefined
  const error = await validateOutputs(
    cwd,
    cmd.stdout ? undefined : designPath,
    logoPath
  )
  if (error) {
    writeError(
      stderr,
      formatCliError({ code: CliErrorCode.InvalidArgs, message: error })
    )
    return 2
  }
  const assets = await fetchRequestedAssets(input)
  if (!assets) return 1

  const markdownOut = assets.design.markdown.endsWith("\n")
    ? assets.design.markdown
    : `${assets.design.markdown}\n`

  if (cmd.stdout) {
    stdout.write(markdownOut)
  } else {
    const writeMdRes = await writeUtf8File(designPath, markdownOut)
    if (!writeMdRes.ok) {
      writeError(stderr, formatCliError(writeMdRes.error))
      return 1
    }
    const cacheTag = assets.design.cached ? " (cached)" : ""
    stdout.write(`Wrote ${displayPath(cwd, designPath)}${cacheTag}\n`)
  }

  if (assets.svg !== undefined && logoPath !== undefined) {
    const ok = await writeLogoOutput({
      cwd,
      logoPath,
      svgContent: assets.svg,
      noticeStream: cmd.stdout ? stderr : stdout,
      stderr,
    })
    if (!ok) return 1
  }
  return 0
}

async function printDemo(
  stdout: WritableOutput,
  stderr: WritableOutput
): Promise<number> {
  const file = new URL("../examples/gainflow/DESIGN.md", import.meta.url)
  try {
    stdout.write(await readFile(file, "utf8"))
    return 0
  } catch {
    writeError(
      stderr,
      "Could not read the bundled DESIGN.md. Reinstall gainflow-design and try again."
    )
    return 1
  }
}

export function buildHelpText(): string {
  return `gainflow-design v${CLI_VERSION} - Generate DESIGN.md from any public domain

Usage: gainflow-design <domain-or-url> [options]
       gainflow-design --demo

Options:
      --demo            Print the bundled Gainflow example offline, without a key
  -k, --api-key <key>   Gainflow API key (required, or set GAINFLOW_API_KEY)
  -o, --output <path>   Output file or directory (default: ./DESIGN.md)
      --logo            Download brand SVG logo to logo.svg
      --logo-out <path> Explicit path for SVG logo (implies --logo)
      --kyb             Include MCC/NAICS/PKD/SIC classification (${BRAND_LOOKUP_WITH_KYB_CREDITS} credits a lookup)
      --stdout          Print DESIGN.md to stdout instead of writing a file
      --base-url <url>  API base URL (default: ${DEFAULT_BASE_URL})
      --cdn-url <url>   Logo CDN base URL (default: ${DEFAULT_CDN_URL})
  -h, --help            Show this help message
  -v, --version         Show CLI version`
}

export async function runCli(options: RunCliOptions = {}): Promise<number> {
  const argv = options.argv ?? process.argv.slice(2)
  const env = options.env ?? process.env
  const cwd = options.cwd ?? process.cwd()
  const stdout = options.stdout ?? process.stdout
  const stderr = options.stderr ?? process.stderr

  const parsed = parseCliArgs(argv)
  if (!parsed.ok) {
    writeError(stderr, formatCliError(parsed.error))
    return 2
  }
  if (parsed.value.kind === "help") {
    stdout.write(`${buildHelpText()}\n`)
    return 0
  }
  if (parsed.value.kind === "version") {
    stdout.write(`${CLI_VERSION}\n`)
    return 0
  }

  if (parsed.value.kind === "demo") {
    return printDemo(stdout, stderr)
  }

  const apiKey = resolveApiKey(parsed.value.apiKey, env["GAINFLOW_API_KEY"])
  if (!apiKey) {
    writeError(
      stderr,
      formatCliError({
        code: CliErrorCode.AuthRequired,
        message: "Missing Gainflow API key.",
      })
    )
    return 2
  }

  return executeFetchCommand({
    cmd: parsed.value,
    apiKey,
    cwd,
    stdout,
    stderr,
    ...(options.fetchFn ? { fetchFn: options.fetchFn } : {}),
    ...(options.sleep ? { sleep: options.sleep } : {}),
  })
}

function isMainEntry(): boolean {
  const entry = process.argv[1]
  if (!entry) return false
  try {
    return realpathSync(fileURLToPath(import.meta.url)) === realpathSync(entry)
  } catch {
    return false
  }
}

if (isMainEntry()) {
  const code = await runCli()
  process.exitCode = code
}
