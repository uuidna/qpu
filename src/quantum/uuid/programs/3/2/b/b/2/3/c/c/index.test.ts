// ISO/IEC/IEEE 29119-3 test cases for the widgets' shared escapes: a table cell, a tag, an entity, a pattern and a host, each read once.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { TABLE_ESCAPES, escapeTable, stripTags, decodeEntities, escapeRegExp, hostIs, urlsIn, trimChar, rowTables, flowWidget, circuitWidget, SHADCN_PRIMITIVES, auditStrictShadcnWidgets } from './index.ts'
import { SHADCN_COMPONENTS } from '../../../../../../../../shadcn/index.ts'
import { checkAccessibility } from '../../../../../../../../5/b/3/0/7/9/e/2/index.ts'
/** ISO/IEC/IEEE 29119-3 test case. Identifier: a tool's one widget shows every list its answer carries, names one column and flat records one row each, escaped, and leaves nested lists to their own widgets. */
test("a tool's one widget shows every list its answer carries, names one column and flat records one row each, escaped, and leaves nested lists to their own widgets", () => {
  const sponge = { phase: 'sponge', holds: true, rows: [{ name: 'SHA3-256', rate: 1088, capacity: 512 }, { name: 'SHAKE128', rate: 1344, capacity: 256 }] }
  const [rows] = rowTables(sponge)
  assert.ok(rows && rows.includes('SHA3-256') && rows.includes('1088') && rows.includes('SHAKE128') && rows.includes('capacity'))
  const [gaps] = rowTables({ phase: 'evidence', gaps: ['<b>x</b>', 'y'] })
  assert.ok(gaps && gaps.includes('&lt;b&gt;') && !gaps.includes('<b>x'))
  assert.deepEqual(rowTables({ nested: [{ a: [1] }], empty: [], checks: [{ id: 'c' }] }), [])
  assert.ok(flowWidget(sponge).includes('SHAKE128'))
})
/** ISO/IEC/IEEE 29119-3 test case. Identifier: the shared escapes read every input once and leave nothing that unescapes, opens an element or matches another host. */
test('the shared escapes read every input once and leave nothing that unescapes, opens an element or matches another host', () => {
  // a cell ending in a backslash keeps the bar after it escaped
  assert.equal('a\\|b'.replace(TABLE_ESCAPES, escapeTable), 'a\\\\\\|b')
  // no < survives, nested or unclosed, and a hostile run is read once
  assert.equal(stripTags('<scr<script>ipt>alert(1)'), 'ipt>alert(1)')
  assert.equal(stripTags('<a href="x">link</a> <b'), 'link ')
  assert.ok(!stripTags('<<<<' + '<'.repeat(100_000)).includes('<'))
  // an entity spelled out is decoded once
  assert.equal(decodeEntities('&amp;lt;b&amp;gt; &lt;i&gt; &#39;q&#39; &nbsp;'), "&lt;b&gt; <i> 'q'  ")
  assert.equal(new RegExp(`^${escapeRegExp('a.b$c(d)')}$`).test('a.b$c(d)'), true)
  assert.equal(new RegExp(`^${escapeRegExp('a.b')}$`).test('axb'), false)
  // the host is parsed: a look-alike host or a path naming the host is not it
  assert.deepEqual(['https://orcid.org/0000', 'https://orcid.org.evil.example/x', 'https://evil.example/orcid.org', 'not a url'].map((u) => hostIs(u, 'orcid.org')), [true, false, false, false])
  assert.deepEqual(urlsIn('see https://a.example/x, and (https://b.example/y)'), ['https://a.example/x', 'https://b.example/y'])
  assert.equal(trimChar('..a.b..', '.'), 'a.b')
  assert.equal(trimChar('.'.repeat(100_000), '.'), '')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a widget draws at most two hexbits' worth of basis states, the heaviest first, and counts the rest, so any register renders in bounded size. */
test('a widget draws at most two hexbits\' worth of basis states, the heaviest first, and counts the rest, so any register renders in bounded size', async () => {
  const { circuitWidget } = await import('./index.ts')
  const n = 12, amplitudes = Array.from({ length: 2 ** n }, (_, k) => ({ re: k === 7 ? 0.5 : Math.sqrt(0.75 / (2 ** n - 1)), im: 0 }))
  const html = circuitWidget({ qubits: Array.from({ length: n }, (_, x) => `line:${x}`), amplitudes })
  assert.match(html, /256 of 4096/)
  assert.match(html, /\|000000000111⟩/, 'the heaviest state is drawn')
  const small = circuitWidget({ qubits: ['line:0'], amplitudes: [{ re: Math.SQRT1_2, im: 0 }, { re: Math.SQRT1_2, im: 0 }] })
  assert.match(small, /2 of 2/)
  assert.ok(html.length < 2 ** 20, `${html.length} characters`)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the circuit widget shows a kickmix circuit as its counts, each instruction name with how often it was read, and a register by its name, escaped. */
test('the circuit widget shows a kickmix circuit as its counts, each instruction name with how often it was read, and a register by its name, escaped', () => {
  const html = circuitWidget({ format: 'kickmix', lines: 5, instructions: 4, counts: { CCX: 2, HMR: 1, REGISTER: 1 }, conditioned: 1, qubits: 3, bits: 1, largestQubit: 7, largestBit: 0, largestRegister: 0, registers: [{ id: 0, name: '<b>out</b>', qubits: 3, bits: 0 }] })
  for (const shown of ['Instructions', '>4<', 'Qubits', '>3<', 'Largest qubit', '>7<', 'CCX', '>2<', 'HMR', 'r0', '&lt;b&gt;out&lt;/b&gt;']) assert.ok(html.includes(shown), shown)
  assert.ok(!html.includes('<b>out</b>'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Strict shadcn primitives cover all 65 registry components across all widgets with zero unused primitives and clean accessibility. */
test('Strict shadcn primitives cover all 65 registry components across all widgets with zero unused primitives and clean accessibility', () => {
  assert.equal(Object.keys(SHADCN_PRIMITIVES).length, SHADCN_COMPONENTS.length)
  const audit = auditStrictShadcnWidgets()
  assert.equal(audit.total, 65)
  assert.equal(audit.used, 65)
  assert.deepEqual(audit.unused, [])
  assert.equal(audit.strict, true)
  for (const [name, html] of Object.entries(audit.samples)) {
    assert.equal(/style="[^"]*#[0-9a-f]{3,6}\b/i.test(html), false, `${name} raw hex in style`)
    const misses = checkAccessibility(`<div role="heading" aria-level="2">${name}</div>${html}`)
    assert.deepEqual(misses, [], `${name} a11y`)
  }
})
