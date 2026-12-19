// Publish-readiness check: `npm pack --dry-run` for each public package, then make sure
// the tarball holds what package.json points at (exports, main, module, types), plus LICENSE
// (with the upstream author's copyright) and README. Run after `npm run build`.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dirs = ['vue', 'nuxt']
let failed = false
const fail = (m) => { failed = true; console.error(`  FAIL ${m}`) }

const targets = (v, out = []) => {
  if (typeof v === 'string') out.push(v)
  else if (v && typeof v === 'object') for (const x of Object.values(v)) targets(x, out)
  return out
}

for (const d of dirs) {
  const cwd = join(root, d)
  const pkg = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'))
  console.log(`\n${pkg.name}@${pkg.version}`)
  if (pkg.private) fail('package.json still has "private": true')
  const json = execFileSync('npm', ['pack', '--dry-run', '--json'], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  const info = JSON.parse(json)[0]
  const files = new Set(info.files.map((f) => f.path))
  console.log(`  ${info.files.length} files, ${(info.size / 1024).toFixed(1)} kB packed, ${(info.unpackedSize / 1024).toFixed(1)} kB unpacked`)
  for (const f of ['package.json', 'LICENSE', 'README.md']) if (!files.has(f)) fail(`${f} missing from the tarball`)
  const want = [...targets(pkg.exports), pkg.main, pkg.module, pkg.types].filter(Boolean).map((p) => p.replace(/^\.\//, ''))
  for (const t of new Set(want)) if (!files.has(t)) fail(`${t} (named in package.json) is not in the tarball`)
  if (!/Gürşen/.test(readFileSync(join(cwd, 'LICENSE'), 'utf8'))) fail('LICENSE lacks the upstream copyright line')
  if (d === 'vue') {
    const css = readFileSync(join(cwd, 'dist/style.css'), 'utf8')
    if (!css.startsWith('/* @techglint/liquid-glass-vue')) fail('dist/style.css banner is not @techglint/liquid-glass-vue')
  }
}
if (failed) process.exit(1)
console.log('\npack check passed')
