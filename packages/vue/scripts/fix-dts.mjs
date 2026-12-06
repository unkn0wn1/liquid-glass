// vue-tsc prints Vue's `LC & GlobalComponents` (and `Directives & GlobalDirectives`) as the bare
// interface inside generated ComponentOptionsBase<...> types. An interface does not satisfy that
// parameter's `Record<string, ...>` constraint, and a consumer with `skipLibCheck: false`
// gets TS2344 errors from our .d.ts files. `{}` is the parameter's own default and is valid.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const types = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist', 'types')
const needles = ['import("vue").GlobalComponents', 'import("vue").GlobalDirectives']
let changed = 0
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p)
    else if (p.endsWith('.d.ts')) {
      const s = readFileSync(p, 'utf8')
      const out = needles.reduce((acc, n) => acc.split(n).join('{}'), s)
      if (out !== s) { writeFileSync(p, out); changed++ }
    }
  }
}
walk(types)
console.log(`fix-dts: patched ${changed} declaration file(s)`)
