// Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (https://orcid.org/0009-0000-7312-9778)
// The physics pins as products of their own: the CODATA table Qpu.Physics.PhysicalConstant slices its rows from, and the Nobel record
// Qpu.Physics.Laureate slices its names from. Each port reads its pin, its rows and its slices from its Lean module's own frontmatter and
// the values from the theorems the kernel decided, and asserts on the pinned bytes: each value Lean carries is the value the table
// states, and each slice sits where Lean says it does.
import assert from 'node:assert/strict'
import type { PinPort } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { MODULE_DOCS, THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { listConstants } from './index.ts'

const CONSTANTS = 'Qpu.Physics.PhysicalConstant', LAUREATE = 'Qpu.Physics.Laureate'
/** A field of a module's frontmatter as its docstring states it, its continued lines joined. */
const field = (module: string, name: string) => {
  const m = new RegExp(`^${name}: (.*(?:\\n {2}.*)*)`, 'm').exec(MODULE_DOCS[module] ?? '')
  assert.ok(m, `${module} states ${name}`)
  return m[1]!.replace(/\s+/g, ' ').trim()
}
/** The pin a module names, by its id in acvp.json. */
const pinOf = (module: string) => field(module, 'pin').split(/[ ,]/)[1]!

/** The CODATA table: each row the module slices is at its line under its quantity, and each value, uncertainty and scale the kernel
 *  decided for a constant is the one the table states for it. */
const codata: PinPort = (bytes) => {
  const text = Buffer.from(bytes).toString('utf8'), lines = text.split('\n'), { constants } = listConstants(text)
  const rows = [...field(CONSTANTS, 'rows').matchAll(/(\d+) ([^,]+)/g)].map((m) => ({ line: Number(m[1]), quantity: m[2]!.trim() }))
  assert.ok(rows.length > 0)
  for (const r of rows) assert.ok(lines[r.line - 1]?.startsWith(r.quantity), `line ${r.line} is ${r.quantity}`)
  // a Lean name is its row's quantity word by word, each word of the quantity a prefix of the name's ("mag." of "magnetic")
  const constantOf = (name: string) => {
    const words = name.split('_'), row = rows.find((r) => { const q = r.quantity.toLowerCase().split(' ').map((w) => w.replace(/\.$/, '')); return q.length === words.length && q.every((w, i) => words[i]!.startsWith(w)) })
    assert.ok(row, `${name} names a row`)
    const c = constants.find((k) => k.quantity === row.quantity)
    assert.ok(c, `${row.quantity} is a constant of the table`)
    return c
  }
  const decided = THEOREMS.filter((t) => t.module === CONSTANTS && t.key.endsWith('_value'))
  assert.equal(decided.length, rows.length)
  for (const t of decided) {
    const [, name, mantissa] = /^PhysicalConstant\.(\w+) = (\d+)/.exec(t.statement)!
    const c = constantOf(name!)
    assert.equal(c.value.mantissa, mantissa, t.key)
    for (const [, of, scale] of t.statement.matchAll(/PhysicalConstant\.scale PhysicalConstant\.(\w+)_row = (\d+)/g)) assert.equal(0 - constantOf(of!).value.exponent, Number(scale), t.key)
    for (const [, of, u] of t.statement.matchAll(/PhysicalConstant\.(\w+)_uncertainty = (\d+)/g)) assert.equal(constantOf(of!).uncertainty?.mantissa ?? '0', u, t.key)
    for (const [, of, u] of t.statement.matchAll(/PhysicalConstant\.uncertainty PhysicalConstant\.(\w+)_row = (\d+)/g)) assert.equal(constantOf(of!).uncertainty?.mantissa ?? '0', u, t.key)
    const fraction = /PhysicalConstant\.fraction_digits PhysicalConstant\.\w+_row = (\d+)/.exec(t.statement), exponent = /PhysicalConstant\.exponent PhysicalConstant\.\w+_row = (\d+)/.exec(t.statement)
    if (fraction && exponent) assert.equal(c.value.exponent, Number(exponent[1]) - Number(fraction[1]), t.key)
  }
}

/** The Nobel record: its prizes, years and laureates as the module says it holds them, each record's span opening on its year, and each
 *  known name the module slices at its byte, naming the laureate it says. */
const nobel: PinPort = (bytes) => {
  const buf = Buffer.from(bytes)
  const { nobelPrizes } = JSON.parse(buf.toString('utf8')) as { nobelPrizes: { awardYear: string; laureates?: { id: string }[] }[] }
  const [, prizes, from, to, laureates] = /(\d+) physics prizes, (\d+) to (\d+), naming (\d+) laureates/.exec(field(LAUREATE, 'holds'))!
  const years = nobelPrizes.map((p) => Number(p.awardYear))
  // a laureate is a person, by the record's id: one named in two records is counted once
  assert.deepEqual([nobelPrizes.length, Math.min(...years), Math.max(...years), new Set(nobelPrizes.flatMap((p) => (p.laureates ?? []).map((l) => l.id))).size], [prizes, from, to, laureates].map(Number))
  const records = [...field(LAUREATE, 'records').matchAll(/(\d{4}) (\d+)\.\.(\d+)/g)]
  assert.ok(records.length > 0)
  for (const [, year, start, end] of records) {
    const opens = `"awardYear":"${year}"`
    assert.ok(buf.subarray(Number(start), Number(start) + opens.length).toString('utf8') === opens && Number(end) <= buf.length, `${year} at ${start}`)
  }
  const slices = [...field(LAUREATE, 'slices').replace(/^`"knownName"` at /, '').matchAll(/(\d+) ([^,]+)/g)]
  assert.ok(slices.length > 0)
  for (const [, offset, name] of slices) {
    const known = /^"knownName":\{"en":"([^"]*)"/.exec(buf.subarray(Number(offset), Number(offset) + 200).toString('utf8'))
    assert.ok(known && known[1]!.endsWith(name!.trim()), `${name!.trim()} at ${offset}`)
  }
}

/** The physics pins, each a product of its own, by the id in acvp.json its Lean module names. */
export const PHYSICS_PIN_PORTS: Readonly<Record<string, PinPort>> = { [pinOf(CONSTANTS)]: codata, [pinOf(LAUREATE)]: nobel }
