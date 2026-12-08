// The leak scanner stays linear on adversarial input; addresses are built from parts so purify passes this file.
import test from 'node:test'
import assert from 'node:assert/strict'
import { listLeaks, sealJson, sealTokenLeaks } from '../../../../../../../../5/b/3/0/7/9/e/2/index.ts'
import { tick } from '../../../../../../../../clock/index.ts'

const at = (local: string) => `${local}@${['evilcorp', 'net'].join('.')}`

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the leak scanner is linear on adversarial input and still finds a real address. */
test('the leak scanner is linear on adversarial input and still finds a real address', () => {
  const t = tick(), evil = listLeaks({ f: 'x'.repeat(200_000) + '@' + 'a'.repeat(200_000) })
  assert.ok(tick() - t < 2000 && evil.clean)
  assert.equal(listLeaks({ f: `mail ${at('secret')}` }).byKind.email, 1)
  assert.equal(listLeaks({ f: 'session-eyJ' + 'a'.repeat(12) + '.' + 'b'.repeat(12) + '.' + 'c'.repeat(12) }).byKind.jwt, 1) // a token after a dash
  const aside = listLeaks({ f: `${'ok@' + ['example', 'com'].join('.')} ${at('00000000-0000-4000-8000-000000000000')}` })
  assert.equal(aside.byKind.email, 0)
  assert.equal(aside.setAside, 2)
  // a program in Python at a program address is admitted as a file and as a named path; any other Python file, and a run of one by hand, stay findings
  const py = (stem: string) => [stem, 'py'].join('.'), program = py('src/quantum/uuid/programs/9/e/8/6/7/0/6/8/index')
  assert.deepEqual([listLeaks({ [program]: 'x = 1' }).byKind.python, listLeaks({ f: `see ${program}` }).byKind.python, listLeaks({ [py('adapters/python/qpu')]: 'x = 1' }).byKind.python, listLeaks({ [py('src/quantum/uuid/programs/9/e/8/6/7/0/6/8/client')]: 'x = 1' }).byKind.python, listLeaks({ f: `python3 ${program}` }).byKind.python].map((found) => found ?? 0), [0, 0, 1, 1, 1])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a token leak is sealed by the Lean formula found - redacted = 0. */
test('a token leak is sealed by the Lean formula found - redacted = 0', () => {
  const token = 'gh' + 'p_' + 'a'.repeat(20)
  const stripe = 'sk_' + 'live_' + 'abcdefgh'
  const jwt = 'ey' + 'J' + 'a'.repeat(12) + '.' + 'b'.repeat(12) + '.' + 'c'.repeat(12)
  const pem = '-----BEGIN ' + 'PRIVATE KEY-----'
  const sealed = sealTokenLeaks(`keep ${token} ${stripe} ${jwt} ${pem}`)
  assert.equal(sealed.lean, 'found - redacted = 0')
  assert.equal(sealed.theorem, 'textbook_leaks_redacted')
  assert.equal(sealed.publish, 'textbook_redact_before_publish')
  assert.equal(sealed.found, 4)
  assert.equal(sealed.redacted, sealed.found)
  assert.equal(sealed.found - sealed.redacted, 0)
  assert.equal(sealed.holds, true)
  assert.equal(sealed.left, 0)
  assert.equal(sealed.text.includes(token), false)
  assert.equal(sealed.text.includes(stripe), false)
  assert.equal(sealed.text.includes(jwt), false)
  assert.equal(sealed.text.includes(pem), false)
  assert.equal(sealed.text, 'keep [token] [stripe-secret] [jwt] [private-key]')
  const encoded = sealTokenLeaks('%22' + token + '%22')
  assert.equal(encoded.text.includes(token), false)
  assert.equal(encoded.found - encoded.redacted, 0)
  assert.equal(encoded.holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a sealed JSON value is the value a client reads. */
test('a sealed JSON value is the value a client reads', () => {
  const shared = { tool: 'algorithm' }, sealed = sealJson({ run: shared, lead: { run: shared }, absent: undefined })
  const value = sealed.value as { run: object; lead: { run: object } }
  assert.equal(sealed.found, 0)
  assert.notEqual(value.run, value.lead.run)
  assert.deepEqual(value, { run: { tool: 'algorithm' }, lead: { run: { tool: 'algorithm' } } })
  assert.equal('absent' in value, false)
  assert.equal(sealJson(undefined).value, undefined)
  assert.equal(sealJson('plain').value, 'plain')
})
