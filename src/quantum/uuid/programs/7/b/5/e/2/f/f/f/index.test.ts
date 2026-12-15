// The generated UUID core's header against the Lean it is generated from: a header that says Lean proves a value names the
// theorem the kernel checked, and no generated header leans on native_decide, the compiler-trusted axiom the kernel never checks.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const walk = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith('.ts') && !e.name.endsWith('.test.ts') ? [join(dir, e.name)] : []))
const leanText = (dir: string): string => readdirSync(dir, { withFileTypes: true }).filter((e) => e.name !== '.lake').map((e) => (e.isDirectory() ? leanText(join(dir, e.name)) : e.name.endsWith('.lean') ? readFileSync(join(dir, e.name), 'utf8') : '')).join('\n')

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a generated header that says Lean proves a value names a theorem the kernel decides, and none rests on native_decide. */
test('a generated header that says Lean proves a value names a theorem the kernel decides, and none rests on native_decide', () => {
  const lean = leanText('lean')
  const headers = walk('src').map((f) => [f, readFileSync(f, 'utf8').split('\n', 1)[0]!] as const).filter(([, h]) => h.startsWith('// GENERATED'))
  const proving = headers.filter(([, h]) => / proves /.test(h))
  const named = proving.map(([f, h]) => {
    const name = /\(decide \+kernel: ([\w.]+)\)/.exec(h)?.[1]
    const last = name?.split('.').at(-1)
    return { f, name, held: !!last && new RegExp(`theorem ${last} [^\\n]*:= by decide \\+kernel`).test(lean) }
  })
  assert.deepEqual([proving.length > 0, named.filter((n) => !n.held), headers.filter(([, h]) => /native_decide/.test(h)).map(([f]) => f)], [true, [], []])
})
