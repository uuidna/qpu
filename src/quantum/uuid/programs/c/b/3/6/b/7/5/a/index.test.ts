import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { programReceipt, programReceipts } from './index.ts'
import { ISO } from '../../../../../../../../b/4/2/5/4/0/d/7/index.ts'
import { uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a program's receipt carries the program itself, its address and digest, the registered standards it names and the kernel theorems it cites, and names what it lacks. */
test('a program\'s receipt carries the program itself, its address and digest, the registered standards it names and the kernel theorems it cites, and names what it lacks', () => {
  const path = 'src/quantum/uuid/programs/a/1/4/a/4/e/6/1/index.ts', source = readFileSync(path, 'utf8'), r = programReceipt(path, source)
  // its path is not the address Lean's verified algebra derives, so the receipt names that gap and does not hold
  assert.deepEqual([r.handle, r.uuid, r.source === source, r.holds, r.gaps.map((g) => g.element)], ['a/1/4/a/4/e/6/1', uuid(source), true, false, ['address']])
  assert.ok(r.iso.includes(ISO.iso9594_8) && r.theorems.includes('Iso.validity_meet') && r.exports.includes('pathValid'), JSON.stringify({ iso: r.iso, theorems: r.theorems }))
  const bare = programReceipt('src/quantum/uuid/programs/x/index.ts', '// counts the coins\nexport const x = 1')
  assert.deepEqual(bare.gaps.map((g) => [g.element, g.fix.tool]), [['standard', 'match'], ['theorem', 'match'], ['address', 'match']])
  assert.ok(bare.gaps.every((g) => g.standard.startsWith('ISO') && g.says.length > 0) && bare.gaps[1]!.fix.arguments.statement === 'counts the coins')
  const asked = programReceipts(`${path}\nREADME.md`)
  assert.deepEqual(asked, { phase: 'program-receipts-read', readList: [path] })
  const done = programReceipts(`${path}\n`, { [path]: source }) as { files: { path: string; text: string }[]; programs: number; holding: number }
  assert.deepEqual([done.programs, done.holding, done.files.map((f) => f.path)], [1, 0, ['docs/public/receipts/programs/a/1/4/a/4/e/6/1.json', 'docs/public/receipts/programs/index.json']])
  assert.equal(JSON.parse(done.files[0]!.text).uuid, uuid(source))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a generated registry snapshot is content-addressed by its style, closing the address gap at its handle and returning it at another. */
test("a generated registry snapshot is content-addressed by its style, closing the address gap at its handle and returning it at another", () => {
  const path = "src/quantum/uuid/programs/9/e/4/8/f/3/8/0/index.ts", source = readFileSync(path, "utf8"), r = programReceipt(path, source)
  assert.ok(!r.gaps.some((g) => g.element === "address"), JSON.stringify(r.gaps.map((g) => g.element)))
  assert.equal(r.address.content, uuid("shadcn registry aria-rhea"))
  assert.equal(r.address.derived, path)
  const moved = programReceipt("src/quantum/uuid/programs/0/0/0/0/0/0/0/0/index.ts", source)
  assert.equal(moved.address.content, null)
  assert.ok(moved.gaps.some((g) => g.element === "address"))
})
