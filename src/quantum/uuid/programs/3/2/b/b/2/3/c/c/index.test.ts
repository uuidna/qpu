// ISO/IEC/IEEE 29119-3 test cases for the widgets' shared escapes: a table cell, a tag, an entity, a pattern and a host, each read once.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { TABLE_ESCAPES, escapeTable, stripTags, decodeEntities, escapeRegExp, hostIs, urlsIn, trimChar } from './index.ts'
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
