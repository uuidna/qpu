// Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (https://orcid.org/0009-0000-7312-9778)
// The ACVP large-data tests (LDT) of SHA-384 and SHA-512: 1, 2, 4 and 8 GiB messages, streamed, 30 GiB in all (minutes, not seconds).
// They run in their own lane, `npm run test:ldt`; index.test.ts runs every other case of the same files and checks that these four per file
// complete the count, so no case of the NIST files goes unrun.
import test from 'node:test'
import ACVP from '../../../../../../../../../../../../vectors/nist/acvp.json' with { type: 'json' }
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { hex, sha256, sha384Stream, sha512Stream, unhex, type Sha512Stream } from './index.ts'
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'

type Large = { content: string; contentLength: number; fullLength: number; expansionTechnique: string }
type LdtFile = { testGroups: { testType: string; tests: { tcId: number; md: string; largeMsg?: Large }[] }[] }
const SOURCES: { files: Record<string, { bytes: number; sha256: string }> } = ACVP

for (const [name, stream] of [['SHA2-384-1.0', sha384Stream], ['SHA2-512-1.0', sha512Stream]] as const) {
  const bytes = readFileSync(new URL(`../../../../../../../../../../../../vectors/nist/${name}.json`, import.meta.url))
  const file = JSON.parse(bytes.toString('utf8')) as LdtFile
  for (const t of file.testGroups.filter((g) => g.testType === 'LDT').flatMap((g) => g.tests)) {
    /** ISO/IEC/IEEE 29119-3 test case. Identifier: an ACVP LDT message, its content repeated to fullLength bits, streams to the expected digest. */
    test(proseFill(PROSE.quantumProcessingHashes_ldt, name, t.tcId, t.largeMsg!.fullLength / 8 / 2 ** 30), () => {
      assert.equal(hex(sha256(bytes)), SOURCES.files[name]!.sha256)
      const m = t.largeMsg!
      assert.equal(m.expansionTechnique, 'repeating'); assert.equal(m.contentLength % 8, 0); assert.equal(m.fullLength % m.contentLength, 0)
      const unit = unhex(m.content), chunk = new Uint8Array(unit.length * Math.floor((1 << 20) / unit.length))
      for (let i = 0; i < chunk.length; i += unit.length) chunk.set(unit, i)
      let left = m.fullLength / 8; const s: Sha512Stream = stream()
      while (left > 0) { const n = Math.min(left, chunk.length); s.update(n === chunk.length ? chunk : chunk.subarray(0, n)); left -= n }
      assert.equal(hex(s.digest()), t.md.toLowerCase())
    })
  }
}
