// Each RSA case is one UUID program. The case builds its integer from the primes it was created with,
// factors that integer, and the factors are those primes. The thousand-bit mint is the example. The
// next step rotates the program one place. The handle and the tail stay. Nothing is written.
import { PROSE, proseFill } from '../5/9/e/4/9/1/a/4/index.ts'
import { birth } from '../1/0/e/5/8/3/1/8/index.ts'
import { next, registerWorkerCacheReleaser, uuid, handleOf } from '../2/7/1/a/7/6/4/9/index.ts'
import { createImpossible, decodeImpossible, orderFinding, seededTrapdoor, shorReduction } from '../b/1/c/2/3/6/2/1/index.ts'
import { createdThousandExit } from '../c/3/c/b/1/a/f/c/index.ts'
import { program } from '../index.ts'
import { placedAndTurned } from '../lean/index.ts'

type Factored = { id: string; theorem: string; via: 'witness' | 'order' | 'reduction'; N: bigint; p: bigint; q: bigint; bits: number; factors: readonly bigint[]; verified: boolean; exit?: ReturnType<typeof createdThousandExit>; expectN?: bigint; kind?: 'demo' | 'key' | 'challenge'; label?: string }

const pair = (p: bigint, q: bigint) => p < q ? [p, q] as const : [q, p] as const

const byWitness = (id: string, theorem: string, made: ReturnType<typeof createImpossible>, exit?: ReturnType<typeof createdThousandExit>): Factored => {
  const decoded = decodeImpossible(made.N, made.witness)
  return { id, theorem, via: 'witness', N: made.N, p: made.p, q: made.q, bits: made.bits, factors: decoded.factors, verified: decoded.decoded && decoded.verified && decoded.searched === 1n, ...(exit ? { exit } : {}) }
}

const byReduction = (id: string, theorem: string, p: bigint, q: bigint, a: bigint, order: bigint | null): Factored => {
  const [lo, hi] = pair(p, q)
  const N = lo * hi
  const found = order === null ? orderFinding(a, N) : null
  const r = order ?? (found?.order !== null && found?.order !== undefined ? BigInt(found.order) : null)
  const red = r === null ? null : shorReduction(N, a, r)
  return { id, theorem, via: order === null ? 'order' : 'reduction', N, p: lo, q: hi, bits: N.toString(2).length, factors: red?.factors ?? [], verified: found?.verified !== false && red?.verified === true && red.nonTrivial === true }
}

// A requested key is minted from its size and seed, never kept as an integer: the relation is textbook_impossible_trapdoor,
// so seededTrapdoor(bits, seed) is the whole case, and any size or seed computes one, like a product variant over the register.
const keys = (sizes: readonly number[], seed: bigint): Factored[] =>
  [...new Set(sizes)].map((b) => ({ ...byWitness('key-' + b, 'textbook_impossible_trapdoor', seededTrapdoor(b, seed)), kind: 'key' as const, label: 'RSA ' + b + '-bit key' }))

type RsaSpec = { sizes?: readonly number[]; seed?: bigint }

const cases = (spec: RsaSpec = {}): Factored[] => {
  const thousand = seededTrapdoor(1000, 1n)
  const beyondP = 9223372036854775421n
  const beyondQ = 9223372036854775783n
  return [
    byWitness('thousand', 'textbook_impossible_trapdoor', thousand, createdThousandExit(thousand)),
    byWitness('kernel', 'textbook_impossible_trapdoor', createImpossible({ p: 5n, q: 13n })),
    byWitness('distant', 'textbook_impossible_trapdoor', createImpossible({ p: 1000003n, q: 1099511627791n })),
    byReduction('sigma', 'textbook_shor_sigma_root', 7n, 13n, 8n, null),
    byReduction('fifteen', 'textbook_shor_fifteen_order', 3n, 5n, 7n, null),
    byReduction('twentyone', 'textbook_shor_reduction', 3n, 7n, 2n, null),
    byReduction('onefortythree', 'textbook_order_finding', 11n, 13n, 7n, null),
    byReduction('reached', 'textbook_order_finding', 65537n, 178481n, 2n, null),
    byReduction('beyond', 'textbook_shor_reduction', beyondP, beyondQ, 2n, 42535295865117306023683814300032439220n),
    ...keys(spec.sizes ?? [], spec.seed ?? 1n),
  ]
}

const place = (row: Factored) => {
  const address = uuid(`rsa\n${row.id}`)
  const handle = handleOf(address)
  const installed = program(handle)
  const object = installed.object
  const born = birth(address)
  const stepped = next(address)
  const moved = birth(stepped.next)
  const { placed, turned } = placedAndTurned({
    object, handle, installed, stepped, moved, born, address,
  })
  const primes = [row.p.toString(), row.q.toString()]
  const factors = row.factors.map((factor) => factor.toString())
  const product = row.p * row.q === row.N && factors.length === 2 && BigInt(factors[0]!) * BigInt(factors[1]!) === row.N
  const same = factors[0] === primes[0] && factors[1] === primes[1]
  const nMatches = row.expectN === undefined || row.expectN === row.N
  const exitAgrees = row.exit === undefined || (row.exit.holds === true && row.exit.bits === 1000 && row.exit.code === 0 && row.exit.exited === false && row.exit.factors[0] === primes[0] && row.exit.factors[1] === primes[1] && row.exit.integer === row.N.toString())
  return {
    id: row.id,
    kind: row.kind ?? 'demo',
    label: row.label ?? row.id,
    theorem: row.theorem,
    via: row.via,
    example: row.id === 'thousand',
    bits: row.bits,
    integer: row.N.toString(),
    expected: row.expectN === undefined ? null : row.expectN.toString(),
    primes,
    factors,
    product,
    same,
    verified: row.verified && product && same && exitAgrees && nMatches,
    address,
    handle,
    path: object.path,
    depth: object.depth,
    program: stepped.program,
    rotated: stepped.rotated,
    next: stepped.next,
    places: stepped.places,
    kept: stepped.kept,
    back: stepped.back,
    around: stepped.around,
    sealed: stepped.sealed,
    aspects: stepped.aspects.length,
    witnessed: stepped.all === true,
    ...(row.exit ? { exit: { id: row.exit.id, code: row.exit.code, holds: row.exit.holds } } : {}),
    holds: placed && turned && product && same && row.verified && exitAgrees && nMatches,
  }
}

let cached: ReturnType<typeof compute> | null = null
registerWorkerCacheReleaser(() => { cached = null })

const compute = (spec: RsaSpec = {}) => {
  const rows = cases(spec).map(place)
  const example = rows.find((row) => row.example)
  const ids = new Set(rows.map((row) => row.id))
  const holds = example?.id === 'thousand' && example.bits === 1000 && example.via === 'witness' && example.holds === true && rows.length > 1 && ids.size === rows.length && rows.every((row) => row.holds && row.depth === 7 && row.handle === handleOf(row.address))
  return {
    phase: 'programs' as const,
    via: 'rsa' as const,
    atOnce: true as const,
    walked: false as const,
    fetched: false as const,
    written: false as const,
    cases: rows.length,
    example: 'thousand' as const,
    rows,
    keys: rows.filter((row) => row.kind === 'key').map((row) => row.id),
    postQuantum: {
      advised: PROSE.quantumUuidProgramsRsaIndex_nsa,
      threat: PROSE.quantumUuidProgramsRsaIndex_threat,
      migrate: PROSE.quantumUuidProgramsRsaIndex_migrate,
      standards: { keyAgreement: 'ML-KEM (FIPS 203)', signatures: 'ML-DSA (FIPS 204)', door: 'pqc' },
      cirg: PROSE.quantumUuidProgramsRsaIndex_cirg,
      source: 'https://www.tenable.com/blog/anthropics-lattice-cryptography-papers-what-they-mean-for-post-quantum-security',
    },
    holds,
    says: holds
      ? proseFill(PROSE.quantumUuidProgramsRsaIndex_s1, rows.length)
      : PROSE.quantumUuidProgramsRsaIndex_s2,
  }
}

/** Every RSA case, each one UUID program. The thousand-bit mint is the example. */
export const rsaPrograms = (spec?: RsaSpec) => spec ? compute(spec) : (cached ??= compute())

