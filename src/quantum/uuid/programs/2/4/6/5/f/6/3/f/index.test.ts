// ISO/IEC/IEEE 29119-3 test cases for the kernel bindings computed at build time: the committed table is what kernelBindingFor computes
// now, theorem by theorem, so reading it at startup instead of computing it changes nothing a reader sees. When this fails, run
// next step textbook '{"scripts":{"kernelBindings":true}}' --write (or the kernel:gen step of next) and commit the table it writes.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { kernelBindingFor } from './index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { KERNEL_BINDINGS } from '../../../../../../../../f/6/9/8/0/c/0/0/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the committed kernel bindings are exactly the ones kernelBindingFor computes, none missing and none stale. */
test('the committed kernel bindings are exactly the ones kernelBindingFor computes, none missing and none stale', () => {
  const computed = Object.fromEntries(THEOREMS.flatMap((t) => { const v = kernelBindingFor(t.key); return v ? [[t.key, v]] : [] }))
  const stale = Object.keys(KERNEL_BINDINGS).filter((k) => JSON.stringify(KERNEL_BINDINGS[k]) !== JSON.stringify(computed[k]))
  const missing = Object.keys(computed).filter((k) => !(k in KERNEL_BINDINGS))
  // the failure carries its fix: `next fix` (the runner's fix action) makes this door call, which writes the table, and runs the test again
  assert.deepEqual({ stale, missing }, { stale: [], missing: [] }, `the table is stale; fix it (the runner's fix action does): FIX ${JSON.stringify({ tool: 'textbook', arguments: { scripts: { kernelBindings: true } } })}`)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the examples registry reads the kernel bindings and computes none while it loads. */
test('the examples registry reads the kernel bindings and computes none while it loads', async () => {
  // a Worker loads the registry at startup, and Cloudflare refuses a version whose startup passes its CPU limit (error 10021, issue #109):
  // computing kernelBindingFor for every theorem there cost about 400 ms. If this fails, read KERNEL_BINDINGS[t.key] in the registry instead
  // of calling kernelBindingFor, and regenerate the table with the kernel:gen step of next.
  const { readFileSync } = await import('node:fs')
  const registry = readFileSync(new URL('../../../../../../../../9/d/4/f/e/4/4/2/index.ts', import.meta.url), 'utf8')
  assert.equal(/kernelBindingFor\(/.test(registry), false)
  assert.match(registry, /KERNEL_BINDINGS\[t\.key\]/)
})
