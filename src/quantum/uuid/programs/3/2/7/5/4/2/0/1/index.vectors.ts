// Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (https://orcid.org/0009-0000-7312-9778)
// The products lane (npm run test:vectors): each product tested as itself. The attest door plans every NIST file acvp.json pins, this lane
// fetches each and the door admits it (pinnedOnline); each ACVP file becomes products and variants (catalogVectors), one test for each
// product, every variant handed through the slim adapter of its algorithm and mode to the product that answers it, the variants too
// large to run among the others named for the slh and ldt lanes; each other pinned file is a product of its own, handed to its adapter whole.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { isMainThread } from 'node:worker_threads'
import { catalogVectors, type CatalogDoc } from './index.ts'
import { canonicalText, uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { ACVP_TESTED_BY } from '../../../../../../../../sdk/schema/index.ts'
import { acvpTally } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { PIN_PORTS, PORTS, acvpProducts, facesHold, formatSpeedup, laneOf, pinnedOnline, portKey, runWitnessPool, runWitnessed, serveWitnessWorker, testerOf, witnessCall } from '../../../../../../../../d/7/4/9/a/6/e/6/index.vectors.ts'

/** A group's per-key values: never a variant type, since no two groups share one. */
const PER_KEY = ['d', 'qx', 'qy', 'q', 'context', 'publicKey']
const HEAVY_ALGOS = new Set(['ECDSA', 'DetECDSA', 'LMS', 'ML-DSA', 'SLH-DSA', 'EDDSA', 'PBKDF'])

if (!isMainThread) {
  serveWitnessWorker(PORTS)
} else {
  const fetched = await pinnedOnline()
  const { files, catalogue: acvp } = await acvpProducts(fetched)
  const typeName = new Map(acvp.variantTypes.map((t) => [t.id, t.data.name])), optionType = new Map(acvp.variantOptions.map((o) => [o.id, typeName.get(o.data.variantType)!]))
  const sealed = (d: CatalogDoc) => d.id === uuid(`${d.collection};${canonicalText(d.data)}`)
  type Variant = (typeof acvp.variants)[number]

  /** A variant's receipt judged by the catalogue of its product's own files: [verified, unverified] over the product, and the variant's verdict. */
  const judged = (productFiles: string[], v: Variant, receipt: Parameters<typeof catalogVectors>[1] extends ReadonlyMap<string, infer R> | undefined ? R : never) => {
    const own = catalogVectors(Object.fromEntries(productFiles.map((f) => [f, files[f]!])), new Map([[v.data.address, receipt]]))
    return [own.tally.verified, own.tally.unverified, own.variants.find((w) => w.data.address === v.data.address)!.data.verified]
  }
  /** The chain of step receipts over a variant's own path: its address, each of its options, its product; each step links one to the next. */
  const chainOf = (v: Variant) => {
    const path = [v.data.address, ...v.data.options, v.data.product], of = path.length - 1
    return { start: path[0]!, end: path[of]!, steps: path.slice(1).map((to, index) => ({ receipt: uuid(`${path[index]}→${to}`), index, of, from: path[index]!, to })) }
  }

  for (const product of acvp.products) {
    /** ISO/IEC/IEEE 29119-3 test case. Identifier: the product's title. */
    test(product.data.title, async () => {
      const variants = acvp.variants.filter((v) => v.data.product === product.id), types = new Set(product.data.variantTypes.map((id) => typeName.get(id)!))
      const cases = product.data.files.reduce((n, file) => n + acvpTally(files[file]!).tests, 0)
      assert.equal(variants.length, cases)
      assert.deepEqual(PER_KEY.filter((key) => types.has(key)), [])
      assert.equal(new Set(variants.map((v) => v.data.options.join())).size, cases)
      for (const t of ACVP_TESTED_BY.filter((t) => t.algorithm === product.data.algorithm)) assert.ok(variants.some((v) => testerOf(v) === t), t.value)
      const first = variants[0]!, whole = chainOf(first)
      assert.deepEqual([judged(product.data.files, first, first.data.address), judged(product.data.files, first, whole)], [[1, cases - 1, true], [1, cases - 1, true]])
      for (const broken of [
        { ...whole, steps: whole.steps.slice(0, -1) },
        { ...whole, steps: whole.steps.map((s, i) => (i === 1 ? { ...s, from: s.to } : s)) },
        { ...whole, steps: whole.steps.map((s) => ({ ...s, of: s.of + 1 })) },
        { ...whole, start: whole.end },
        { ...whole, end: whole.start },
        { ...whole, steps: [whole.steps[1]!, whole.steps[0]!, ...whole.steps.slice(2)] },
        { ...whole, steps: [] },
      ]) assert.deepEqual(judged(product.data.files, first, broken), [0, cases, false])
      const poolCalls = []
      for (const v of variants) {
        const options = v.data.options.map((o) => optionType.get(o)!), tester = testerOf(v)
        assert.deepEqual([sealed(v), v.data.receipt, v.data.verified, options.at(-1), options.every((o) => types.has(o))], [true, null, false, 'tcId', true], v.data.title)
        assert.deepEqual(v.data.testedBy, tester && { product: product.id, mode: tester.mode }, v.data.title)
        assert.ok(portKey(v) in PORTS, v.data.title)
        facesHold(v)
        if (laneOf(v) === undefined) poolCalls.push(witnessCall(files, v))
      }
      if (HEAVY_ALGOS.has(String(product.data.algorithm))) {
        const res = await runWitnessPool(new URL(import.meta.url), poolCalls)
        console.log(formatSpeedup(String(product.data.algorithm), res))
        assert.deepEqual(res.wrong, [])
        assert.equal(res.ran.length, poolCalls.length)
      } else {
        for (const c of poolCalls) runWitnessed(PORTS, c)
      }
    })
  }

  for (const [pin, port] of Object.entries(PIN_PORTS)) {
    /** ISO/IEC/IEEE 29119-3 test case. Identifier: the pin's name; the file, a product of its own, answered whole by its adapter. */
    test(pin, () => { assert.ok(fetched.has(pin), pin); port(fetched.get(pin)!) })
  }
}
