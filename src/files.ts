import { randomUUID } from "node:crypto"
import { lstat, mkdir, rename, rm, stat, writeFile } from "node:fs/promises"
import { dirname, join, relative, resolve, sep } from "node:path"
import { type CliError, CliErrorCode, type CliResult } from "./domain.ts"

async function isExistingDirectory(targetPath: string): Promise<boolean> {
  try {
    const info = await stat(targetPath)
    return info.isDirectory()
  } catch {
    return false
  }
}

export async function resolveDesignMdPath(
  cwd: string,
  outputOption?: string
): Promise<string> {
  if (!outputOption) return resolve(cwd, "DESIGN.md")
  const candidate = resolve(cwd, outputOption)
  if (
    outputOption.endsWith("/") ||
    outputOption.endsWith(sep) ||
    (await isExistingDirectory(candidate))
  ) {
    return join(candidate, "DESIGN.md")
  }
  return candidate
}

export async function resolveLogoPath(
  cwd: string,
  designMdPath: string,
  logoOutOption?: string
): Promise<string> {
  if (!logoOutOption) {
    return join(dirname(designMdPath), "logo.svg")
  }
  const candidate = resolve(cwd, logoOutOption)
  if (
    logoOutOption.endsWith("/") ||
    logoOutOption.endsWith(sep) ||
    (await isExistingDirectory(candidate))
  ) {
    return join(candidate, "logo.svg")
  }
  return candidate
}

async function inspectPath(path: string) {
  try {
    return await lstat(path, { bigint: true })
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT")
      return undefined
    throw error
  }
}

// Reject links inside the working tree, including a symlinked output directory.
// Stop at cwd so system aliases above it (such as /var on macOS) still work.
async function inspectOutput(cwd: string, path: string) {
  const file = await inspectPath(path)
  if (file && !file.isFile()) throw new Error("Expected a regular file.")
  let parent = dirname(path)
  while (parent !== cwd && dirname(parent) !== parent) {
    const rel = relative(cwd, parent)
    if (rel === ".." || rel.startsWith(`..${sep}`)) break
    const dir = await inspectPath(parent)
    if (dir && !dir.isDirectory()) throw new Error("Expected a directory.")
    parent = dirname(parent)
  }
  return file
}

export async function validateOutputs(
  cwd: string,
  designPath: string | undefined,
  logoPath: string | undefined
): Promise<string | undefined> {
  try {
    const design = designPath ? await inspectOutput(cwd, designPath) : undefined
    const logo = logoPath ? await inspectOutput(cwd, logoPath) : undefined
    if (!designPath || !logoPath) return undefined
    const sameFile =
      design && logo && design.dev === logo.dev && design.ino === logo.ino
    if (
      sameFile ||
      designPath.normalize().toLowerCase() ===
        logoPath.normalize().toLowerCase()
    ) {
      return "Choose different output paths for DESIGN.md and the logo."
    }
    return undefined
  } catch {
    return "Choose writable output paths without symbolic links."
  }
}

export async function writeUtf8File(
  filePath: string,
  content: string
): Promise<CliResult<string, CliError>> {
  const dir = dirname(filePath)
  const temp = join(dir, `.gainflow-${randomUUID()}.tmp`)
  try {
    await mkdir(dir, { recursive: true })
    await writeFile(temp, content, {
      encoding: "utf8",
      flag: "wx",
      mode: 0o600,
    })
    await rename(temp, filePath)
    return { ok: true, value: filePath }
  } catch {
    await rm(temp, { force: true }).catch(() => undefined)
    return {
      ok: false,
      error: {
        code: CliErrorCode.WriteError,
        message: `Failed to write file: ${filePath}`,
      },
    }
  }
}
