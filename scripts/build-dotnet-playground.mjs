// Builds the C# playground into public/playground/dotnet/, which is not committed.
//   node scripts/build-dotnet-playground.mjs
// Holey comes from NuGet. To use a package that is not published yet, point
// HOLEY_NUGET_SOURCE at a folder that holds Holey.<version>.nupkg.
import { execFileSync } from 'node:child_process'
import { cpSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const out = mkdtempSync(join(tmpdir(), 'holey-playground-'))
const target = join(root, 'public/playground/dotnet')
const sources = process.env.HOLEY_NUGET_SOURCE
  ? ['--source', process.env.HOLEY_NUGET_SOURCE, '--source', 'https://api.nuget.org/v3/index.json']
  : []

try {
  execFileSync('dotnet', ['publish', join(root, 'playground/dotnet'), '-c', 'Release', '-o', out, ...sources], { stdio: 'inherit' })
  rmSync(target, { recursive: true, force: true })
  // GitHub Pages compresses by itself; the precompressed copies would only double the upload.
  cpSync(join(out, 'wwwroot'), target, { recursive: true, filter: (file) => !/\.(br|gz)$/.test(file) })
  console.log(`C# playground built into ${target}`)
} finally {
  rmSync(out, { recursive: true, force: true })
}
