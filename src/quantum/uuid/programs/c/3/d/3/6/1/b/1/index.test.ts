// The release receipt ignores nothing: every copy (the READMEs, the Zenodo record and the receipt the server reads) is the one text above
// its hardware mark and the committed device receipt below it, and that device receipt verifies by its own seal.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { readJson } from '../../../../../../../../0/d/b/3/5/7/8/9/index.ts'
import { RECEIPT, RECEIPT_DEVICE } from '../../../../../../../../2/b/c/0/d/1/3/d/index.ts'
import { deviceVerifies, pageWithDevice } from '../../../../../../../../../../../../scripts/oneText.ts'
import type { Json } from '../../../../../../../6/6/e/6/f/2/6/index.ts'

const device = RECEIPT_DEVICE as Json

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the committed device receipt verifies by its own seal and every copy carries it whole. */
test('the committed device receipt verifies by its own seal and every copy carries it whole', () => {
  const sealed = deviceVerifies(device)
  assert.equal(sealed.holds, true)
  for (const path of ['README.md', 'src/quantum/README.md']) assert.equal(readFileSync(path, 'utf8'), pageWithDevice(device), path)
  const record = readJson<{ notes: string; related_identifiers: { identifier: string }[] }>('.zenodo.json')!
  for (const line of [`receipt ${RECEIPT.uuid}`, `sha256 ${RECEIPT.sha256}`, `hardware ${sealed.uuid}`, `hardware.sha256 ${sealed.sha256}`]) assert.ok(record.notes.split('\n').includes(line), line)
  assert.equal(record.related_identifiers[0]!.identifier, `urn:uuid:${RECEIPT.uuid}`)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a machine without the signer's seed writes the committed device receipt, never an unsigned one of its own. */
test("a machine without the signer's seed writes the committed device receipt, never an unsigned one of its own", () => {
  // the receipt of a machine's own hardware is signed only where the seed is; the runners of cron, factor and research hold none, so the one
  // they wrote was unsigned and the text above it, which reads the device's temperature, no longer agreed with the copies (uuidna/qpu#183)
  const script = readFileSync('scripts/doiRecord.ts', 'utf8')
  assert.match(script, /const carried = check \|\| !seed\n/)
  assert.match(script, /copiesOf\(carried \? committedDevice : hardware\.jsonLd\)/)
  assert.doesNotMatch(script, /copiesOf\(check \? committedDevice/)
})
