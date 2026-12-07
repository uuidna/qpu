// ISO/IEC/IEEE 29119-3 test cases for the widgets' shared escapes: a table cell, a tag, an entity, a pattern and a host, each read once.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { TABLE_ESCAPES, escapeTable, stripTags, decodeEntities, escapeRegExp, hostIs, urlsIn, trimChar, rowTables, flowWidget } from './index.ts'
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
