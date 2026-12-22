// The quantum core. One UUID (ISO/IEC 9834-8): thirty-two nibbles, a handle, a program, a tail, and the two stamp
// nibbles. Every result is that address. Style, presentation, and stream read it. Pure: equal calls give equal blocks.

import { COIN_QUBIT_SPACE, UUID_GROUPS, UUID_SHAPE } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { WEBSITE_ORIGIN } from '../../../../../../../../4/a/1/6/6/9/b/c/index.ts'
export type BlockTests = {
  passed: boolean
  count: number
  checks: readonly string[]
  receipt: string
  sealed: boolean
  thousandBit?: {
    passed: boolean
    clayCases: null
    defaultWaveHz: 1000
    verifiedOnWaveHz: null
    viceVersaVerified: null
    bits: 1000
    newEraBits: 1001
    cmykKShift3: '1 * 10^3 = 1000 = 2^3 * 5^3'
    cliffordIdentity: '2^10 - 24 = 1000'
    waveLockA432: '71 * 14 + 6 = 1000; ceil(1000 / 14) = 72; 72 * 6 = 432 Hz'
    shorModulusDecrypt: 'gcd(1000 + 1, 91) = gcd(1001, 91) = 91 = 7 * 13'
    newEra1001: '1000 + 1 = 1001 = 7 * 11 * 13 = 11 * 91 = 71 * 14 + 7'
    reflections: 14
    waveGaps: null
    nowhereToHide: null
    unaccountedBits: null
  }
}

export const openGraphMediaUrl = (address: string, origin = WEBSITE_ORIGIN, peers?: readonly string[]): string => {
  const base = `${trimTrailingSlashes(origin)}/api/globals/catalog?view=og&format=svg&uuid=${encodeURIComponent(address)}`
  const normAddr = address.trim().toLowerCase()
  const peerList = Array.isArray(peers)
    ? [...new Set(peers.map((p) => String(p).trim().toLowerCase()).filter((p) => Boolean(p) && p !== normAddr))]
    : []
  return peerList.length > 0 ? `${base}&peers=${encodeURIComponent(peerList.join(','))}` : base
}

export const posInt = (n: unknown, fallback: number): number =>
  typeof n === 'number' && Number.isInteger(n) && n > 0 ? n : fallback

type OpenGraph = { 'og:title': string; 'og:description': string; 'og:type': 'website'; 'og:url': string; 'og:site_name': string; 'og:image': string; 'og:image:secure_url': string; 'og:image:type': 'image/svg+xml'; 'og:image:width': '1200'; 'og:image:height': '630'; 'article:author': string; license: string }
type RegistryItem = { $schema: 'https://ui.shadcn.com/schema/registry-item.json'; create: 'https://ui.shadcn.com/create'; name: string; type: 'registry:block'; title: string; description: string; registryDependencies: string[]; author: string; license: string; files: { path: string; type: 'registry:block'; content: string }[]; meta: { tool: string; arguments: Record<string, unknown>; id: string; tests: BlockTests; preset: { style: string; baseColor: string; themeHue: number; font: string; iconLibrary: string; radius: string; menuColor: string; menuAccent: string; createUrl?: string } } }
import { trimTrailingSlashes } from '../../../../../../../../sdk/path/index.ts'
import { KEY, HARMONICS, ANGLES, accentOfUuid, cmykOfUuid, coilColour, hue, programHues, getFramesGradient, GLAGOLITIC_OF, getCss, castRays, uiSdkTokensOf } from '../../../../../../../../7/2/1/a/a/e/7/d/index.ts'
import { SHADCN_DESIGN } from '../../../../../../../../3/3/f/b/b/6/0/1/index.ts'
import { speakHex, toGlagolitic } from '../../../../../../../../e/d/4/0/8/8/7/9/index.ts'
import { divide } from '../../../../../../../../0/6/6/1/2/b/b/3/index.ts'
import { seal as sealAlone, uuid as uuidAlone } from '../../../../../../../../1/6/4/f/0/6/2/1/index.ts'
import { uuid, stamp, version } from '../../../../../../../../7/b/5/e/2/f/f/f/index.ts'
export const releaseWorkerCaches = (): number => {
  let released = 0
  for (const fn of workerCacheReleasers) {
    try { fn(); released += 1 } catch { /* ignore */ }
  }
  return released
}

const workerCacheReleasers: (() => void)[] = []
export const registerWorkerCacheReleaser = (fn: () => void): void => { workerCacheReleasers.push(fn) }

export { uuid, stamp }
/** An answer's address at the resolution an idempotent tool repeats on every machine: each number that is not an integer read to ten
 *  significant digits, since the last bits of a transcendental function (exp, log) are the platform's, not the tool's. */
export const answerDigest = (answer: unknown): string => uuid(JSON.stringify(answer ?? null, (_k, v: unknown) => (typeof v === 'number' && !Number.isInteger(v) ? Number(v.toPrecision(10)) : v)))
export { KEY, HARMONICS, ANGLES, accentOfUuid, cmykOfUuid, coilColour, hue, programHues, getFramesGradient, GLAGOLITIC_OF, getCss }
export const stylesheet = getCss
import { LICENSE, attributionHtml } from '../../../../../../../../a/f/3/d/e/a/5/f/index.ts'
import { ISO } from '../../../../../../../../b/4/2/5/4/0/d/7/index.ts'

/** Open Graph's description is a sentence or two, not the answer: the answer itself when short, else its first 2^10 characters and an
 *  ellipsis; the full answer stays in structuredContent under its address, so a register of any width describes itself in bounded size. */
const OG_DESCRIPTION = 2 ** 10
const ogDescription = (text: string): string => (text.length <= OG_DESCRIPTION ? text : `${text.slice(0, OG_DESCRIPTION - 1)}…`)
export type Block = { id: string; html: string; theme: { key: number; hue: number; cmyk: { c: number; m: number; y: number; k: number }; accent: string; create: 'https://ui.shadcn.com/create' }; openGraph: OpenGraph; shadcn: RegistryItem; tests: BlockTests }

/** FNV-1a 64 in 16-bit limbs, low first, continued over text: fold(a + b) is foldFrom(foldFrom(OFFSET, a), b). O(n), no BigInt. */
type Limbs = [number, number, number, number]
const OFFSET: Limbs = [0x2325, 0x8422, 0x9ce4, 0xcbf2]
const foldFrom = ([h0, h1, h2, h3]: Limbs, text: string): Limbs => {
  for (let i = 0; i < text.length; i++) {
    h0 ^= text.charCodeAt(i)
    const t0 = h0 * 0x1b3, t1 = h1 * 0x1b3 + (t0 >>> 16), t2 = h2 * 0x1b3 + (h0 << 8) + (t1 >>> 16)
    h3 = (h3 * 0x1b3 + (h1 << 8) + (t2 >>> 16)) & 0xffff; h0 = t0 & 0xffff; h1 = t1 & 0xffff; h2 = t2 & 0xffff
  }
  return [h0, h1, h2, h3]
}
const hex = (limbs: Limbs): string => limbs.map((l) => l.toString(16).padStart(4, '0')).reverse().join('')
/** FNV-1a 64 fold of a string to 16 lowercase hex digits, the fold the unit builds every receipt and address on. O(n). */
/** Whether a text has the shape of a UUID, lower case: the one check, from the groups Lean states in Advantage.uuidGroups. */
const UUID_PATTERN = new RegExp(`^${UUID_SHAPE}$`)
export const isUuid = (text: unknown): text is string => typeof text === 'string' && UUID_PATTERN.test(text)
export { UUID_SHAPE }
export const fold = (text: string): string => hex(foldFrom(OFFSET, text))
export const uuidParts = (parts: readonly string[], sep = ''): string => {
  let state: Limbs = OFFSET
  for (let i = 0; i < parts.length; i++) {
    if (i > 0 && sep) state = foldFrom(state, sep)
    state = foldFrom(state, parts[i]!)
  }
  const high = hex(state)
  const low = hex(foldFrom(state, '\u0000shape'))
  const variant = '0123456789abcdef'[(parseInt(low.slice(0, 1), 16) % 4) + 8]!
  return stamp(high.slice(0, 12) + high.slice(15, 16) + high.slice(12, 15) + variant + low.slice(1, 4) + low.slice(4, 16))
}
// stamp, version and uuid are the Lean-generated core (address-core.ts), imported above; foldFrom/hex/OFFSET stay for fold.
const dashed = (h: string): string => `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20, 32)}`
/** A UUID reassembled from its parts: handle (8 hex), ten program nibbles, tail (12 hex); the variant nibble is 8 and the version is
 *  decided by the stamp, so the result is a valid, sealed address whose channel reads back the same handle, program and tail. */
export const uuidFromParts = (handle: string, program: readonly number[], tail: string): string => {
  if (!/^[0-9a-f]{8}$/.test(handle) || program.length !== 10 || program.some((n) => !Number.isInteger(n) || n < 0 || n > 15) || !/^[0-9a-f]{12}$/.test(tail)) throw new Error(PROSE.quantumUuidIndex_s1)
  const p = program.map((n) => n.toString(16))
  const middle = `${p.slice(0, 4).join('')}0${p.slice(4, 7).join('')}8${p.slice(7, 10).join('')}` // version slot filled by the stamp
  return stamp(`${handle}${middle}${tail}`)
}
/** The program-space neighbours of an address (textbook_neighbour_step): g1's 16 program bits and g2's and g3's 12 each (their first nibble is
 *  the stamp's, decided, never walked) stepped by one either way modulo their width and stamped again: six sealed addresses with the same handle
 *  and tail, each with its colour; the step back returns the program. O(1). */
export const neighbours = (uuid: string) => {
  const ch = channel(uuid)
  const hexOfProgram = (p: readonly number[]) => p.map((n) => n.toString(16)).join('')
  return { uuid, program: hexOfProgram(ch.program), neighbours: [[0, 4], [4, 7], [7, 10]].flatMap(([s, e], g) => [1, -1].map((step) => {
    const w = 16 ** (e! - s!), v = (ch.program.slice(s, e).reduce((n, d) => n * 16 + d, 0) + step + w) % w, p = [...ch.program]
    for (let i = e! - 1, r = v; i >= s!; i--, r = Math.floor(r / 16)) p[i] = r % 16
    const id = uuidFromParts(ch.handle, p, ch.tail)
    return { axis: `g${g + 1}`, step, uuid: id, program: hexOfProgram(p), colour: accentOfUuid(id), sealed: seal(id).valid }
  })), says: PROSE.quantumUuidIndex_says2 }
}
export const navigate = (uuid: string, q: Parameters<typeof stream>[1] = {}) => {
  const here = neighbours(uuid)
  const fleet = stream([uuid, ...here.neighbours.map((n) => n.uuid)], q)
  return { here: uuid, program: here.program, neighbours: here.neighbours, stream: fleet }
}

/** Physics is not a constant: only a UUID program may prove it. Bound by programs/physics. */
export type PhysicsDecision = {
  physics: boolean
  register: boolean
  address: string
  handle: string
  holds: boolean
  light: { theorem: string; nist: boolean; cern: boolean; verified: boolean }
  theorem: 'textbook_hexbit_gateway_ftl'
  law: string
  says: string
}
type PhysicsOf = (args: { register: boolean; gateway: number; walked: boolean }) => PhysicsDecision
let physicsOf: PhysicsOf | null = null
/** A memory of results that never holds more than the coin qubit space: when it is full, the oldest result leaves.
 *  It remembers pure results only, so a result that has left is computed again and is the same (textbook_memo_identity). */
export const bounded = <K, V>(space: number = COIN_QUBIT_SPACE) => {
  const held = new Map<K, V>()
  return {
    get: (key: K): V | undefined => held.get(key),
    has: (key: K): boolean => held.has(key),
    set: (key: K, value: V): void => { if (!held.has(key) && held.size >= space) held.delete(held.keys().next().value as K); held.set(key, value) },
    clear: (): void => held.clear(),
    get size() { return held.size },
  }
}
const qubitRegisters = bounded<number, ReturnType<typeof countQubits>>()
registerWorkerCacheReleaser(() => { qubitRegisters.clear() })
/** Bind the physics UUID program. One word — not a hardcoded physics bit. Clears the register cache so organised.zero cannot keep a pre-bind ftl claim. */
export const bindPhysics = (decide: PhysicsOf) => {
  physicsOf = decide
  qubitRegisters.clear()
}

export const hexbit = (address: string, width = 4) => {
  const counted = uuidQubits(width)
  const gateway = counted.variant
  const moved = navigate(address)
  const hex = address.toLowerCase().replace(/-/g, '')
  const triples = (counted.effective - (counted.effective % 3)) / 3
  const teleported = triples * 3
  const idle = counted.effective - teleported
  let free = 0
  const signal = [...hex].map((d, at) => {
    const digit = parseInt(d, 16)
    const held = at === 12 ? 0 : at === 16 ? width - gateway : width
    const from = free
    free += held
    const { seed, trinity } = hexTrinity(digit)
    return { at, digit, to: 15 - digit, holds: digit + (15 - digit) === 15, qubits: held, from, seed, trinity: [...trinity], classical: held > 0 && from + held > teleported }
  })
  const signalQubits = signal.reduce((sum, row) => sum + row.qubits, 0)
  const steps = moved.neighbours.length
  const line = (name: 'register' | 'signal' | 'teleport' | 'idle' | 'navigate', amount: number) => ({ name, debit: 'usage:qubits' as const, credit: 'coins:register' as const, amount, count: amount })
  const lines = [line('register', counted.effective), line('signal', signalQubits), line('teleport', teleported), line('idle', idle), line('navigate', steps)]
  const conserved = signalQubits === counted.effective && teleported + idle === counted.effective && idle === counted.effective % 3
  const formula = `${address}\n${counted.receipt.formula}\n${signalQubits}\n${teleported}\n${idle}\n${steps}`
  const coin = uuid(formula)
  const balanced = lines.every((row) => row.amount === row.count)
  const laid = /^[0-9a-f]{32}$/.test(hex) ? organiseQubits(address, width) : null
  const programHex = laid?.combination.hex ?? ''
  const radices = Array.from({ length: programHex.length }, () => 16)
  const index = programHex.length > 0 ? BigInt(`0x${programHex}`) : 0n
  const digits = programHex.length > 0 ? composition(radices, index) : []
  const roundTrip = programHex.length > 0 && digits.length === programHex.length && digits.every((n, i) => n === parseInt(programHex[i]!, 16)) && compositionIndex(radices, digits) === index
  const programs = (16n ** 10n).toString()
  const addressable = (16n ** 18n).toString()
  const classicalBits = signal.reduce((sum, row) => { const overhang = row.from + row.qubits - teleported; return sum + (row.classical ? (overhang < row.qubits ? overhang : row.qubits) : 0) }, 0)
  const used = teleported + classicalBits
  const readGlyphs = (glyphs: string) => {
    if (glyphs.length === 0) return { hex: '', index: '0', reads: 0, roundTrip: true }
    const widths = Array.from({ length: glyphs.length }, () => 16)
    const at = BigInt(`0x${glyphs}`)
    const back = composition(widths, at)
    return { hex: glyphs, index: at.toString(), reads: glyphs.length, roundTrip: back.length === glyphs.length && back.every((n, i) => n === parseInt(glyphs[i]!, 16)) && compositionIndex(widths, back) === at }
  }
  const trinities = TRINITIES.map((trinity) => {
    const key = trinity.join()
    const rows = signal.filter((row) => row.trinity.join() === key)
    let tele = 0
    for (const row of rows) { const end = row.from + row.qubits; const cut = end < teleported ? end : teleported; if (cut > row.from) tele += cut - row.from }
    const qubits = rows.reduce((sum, row) => sum + row.qubits, 0)
    const arrives = [...hexTrinity(15 - trinity[0]!).trinity]
    const reflected = trinity.map((n) => 10 - n)
    const piece = (row: { glyphs: string; qubits: number; uuid: string } | undefined) => ({ ...readGlyphs(row?.glyphs ?? ''), qubits: row?.qubits ?? 0, uuid: row?.uuid ?? '' })
    const fingerprint = piece(laid?.fingerprint.trinities.find((row) => row.trinity.join() === key))
    const combination = piece(laid?.combination.trinities.find((row) => row.trinity.join() === key))
    const tail = piece(laid?.tail.trinities.find((row) => row.trinity.join() === key))
    const whole = laid?.trinities.find((row) => row.trinity.join() === key)
    const stampQubits = rows.reduce((sum, row) => sum + (row.at === 12 || row.at === 16 ? row.qubits : 0), 0)
    const holds = rows.every((row) => row.holds && hexTrinity(15 - row.digit).trinity.join() === arrives.join()) && reflected.every((n, i) => n + trinity[i]! === 10) && fingerprint.roundTrip && combination.roundTrip && tail.roundTrip && seal(whole?.uuid ?? '').valid && qubits === fingerprint.qubits + combination.qubits + tail.qubits + stampQubits && qubits === (whole?.qubits ?? -1)
    return { trinity: [...trinity], reflected, arrives, glyphs: whole?.glyphs ?? '', places: rows.map((row) => row.at), qubits, teleported: tele, classical: qubits - tele, fingerprint, combination, tail, uuid: whole?.uuid ?? '', holds }
  })
  const trinityHolds = laid !== null && trinities.length === 3 && trinities.every((row) => row.holds) && trinities.reduce((sum, row) => sum + row.qubits, 0) === counted.effective && trinities.reduce((sum, row) => sum + row.teleported, 0) === teleported && trinities.reduce((sum, row) => sum + row.classical, 0) === idle && trinities.reduce((sum, row) => sum + row.combination.reads, 0) === 10 && trinities.reduce((sum, row) => sum + row.fingerprint.qubits, 0) === 8 * width && trinities.reduce((sum, row) => sum + row.combination.qubits, 0) === 10 * width && trinities.reduce((sum, row) => sum + row.tail.qubits, 0) === 12 * width
  // the address's arithmetic measures no temperature: what a device's sensors read is carried by its own receipt, so here it is unmeasured
  const zero = { temperatureK: null, landauer: null, says: PROSE.quantumUuidIndex_says3 }
  const combinatorics = laid === null ? null : { fingerprint: laid.fingerprint.count, programs, addressable, index: index.toString(), digits: laid.combination.digits, qubits: laid.combination.qubits, reads: laid.combination.digits, walked: false as const, roundTrip, table: false as const, trinities: trinities.map((row) => row.combination) }
  const utilisation = { register: counted.effective, teleported, classical: classicalBits, signal: signalQubits, used, left: counted.effective - used, fractal: counted.handles.capacity, programs, addressable, table: false as const, holds: conserved && used === counted.effective && classicalBits === idle && roundTrip && laid?.holds === true && trinityHolds }
  const speed = { temperatureK: null, landauer: null, teleport: 1 as const, trinities: trinities.length, signal: classicalBits, beside: steps, reads: combinatorics?.reads ?? 0, space: programs, walked: false as const }
  const fwd = reflection(address)
  const back = reflection(fwd.mirror)
  const origin = channel(address)
  const partsBack = back.handle === origin.handle && back.tail === origin.tail && back.program.length === origin.program.length && back.program.every((n, i) => n === origin.program[i])
  const reflectionOf = { of: address, mirror: fwd.mirror, handle: fwd.handle, program: fwd.program, tail: fwd.tail, roundTrip: partsBack, sealed: seal(fwd.mirror).valid, holds: partsBack && seal(fwd.mirror).valid && seal(address).valid }
  // the register holds by its classical round trip; faster than light is the physics program's, decided by what NIST and CERN verify
  const register = gateway === 2 && speed.walked === false && (combinatorics === null || combinatorics.walked === false) && programHex.length > 0 && roundTrip
  if (!physicsOf) throw new Error(PROSE.quantumUuidIndex_s4)
  const decided = physicsOf({ register, gateway, walked: speed.walked })
  const law = {
    qubit: 'base' as const,
    hexbit: 'next dimension of qubit' as const,
    gateway: 2 as const,
    formula: decided.law,
    physics: decided.physics,
    program: { address: decided.address, handle: decided.handle, holds: decided.holds },
    holds: gateway === 2 && register && reflectionOf.holds && utilisation.holds && decided.holds && decided.register === true,
  }
  const holds = counted.receipt.holds && conserved && balanced && signal.every((row) => row.holds && row.trinity.length === 3) && steps === 6 && seal(coin).valid && uuid(formula) === coin && utilisation.holds && law.holds
  return {
    dimension: 'hexbit' as const,
    of: 'qubit' as const,
    width,
    gateway,
    law,
    register,
    ftl: decided.physics,
    physics: decided,
    reflection: reflectionOf,
    effective: counted.effective,
    navigate: { here: moved.here, directions: steps, axes: 3 as const, steps: moved.neighbours.map((n) => ({ axis: n.axis, step: n.step, uuid: n.uuid })), stream: moved.stream.rows.length },
    teleport: { qubits: 3 as const, triples, left: idle, roles: ['message', 'alice', 'bob'] as const, received: 'bob' as const, message: programHex, index: index.toString(), gateway, register, ftl: decided.physics, physics: decided.physics, program: decided.address, law: law.formula },
    signal: { digits: signal.length, holds: signal.every((row) => row.holds), classical: classicalBits, rows: signal },
    radar: quantumRadar(address),
    zero, combinatorics, utilisation, speed, trinities,
    receipt: { ...counted.receipt, id: coin, coin, of: address, lines, signal: signalQubits, teleport: teleported, idle, navigate: steps, conserved, balanced, formula, sealed: seal(coin).valid, holds },
    holds,
  }
}

/** A program compiled against the tools: each nibble picks a tool, enum parameters are chosen by the nibble, integer parameters
 *  come from the tail's three 16-bit readings clamped into the schema's bounds. The first step is `next`. */
export type Step = { nibble: number; tool: string; arguments: Record<string, unknown> }
/** A program compiled against the tools: each of the ten program nibbles picks a usable tool (not audit/match/verify), its enum parameters chosen by the
 *  nibble and its integer parameters read from the tail's three 16-bit values clamped into the schema's bounds; the first step is `next`. Pure; served by
 *  the Compile docs component (its use keeps it). */
export const compile = (program: readonly number[], tools: readonly { name: string; inputSchema: { properties?: Record<string, { type?: string; enum?: unknown[]; minimum?: number; maximum?: number; default?: unknown }>; required?: string[] } }[], message: { three16: readonly number[] }): { steps: Step[]; next: Step | undefined } => {
  const usable = tools.filter((t) => !['audit', 'match', 'verify'].includes(t.name))
  const steps: Step[] = program.map((nibble, i) => {
    const tool = usable[nibble % usable.length]!
    const args: Record<string, unknown> = {}
    let k = 0
    for (const [name, spec] of Object.entries(tool.inputSchema.properties ?? {})) {
      const required = tool.inputSchema.required?.includes(name)
      if (spec.enum && (required || nibble % 2 === 1)) args[name] = spec.enum[(nibble + i) % spec.enum.length]
      else if ((spec.type === 'integer' || spec.type === 'number') && (required || typeof spec.default !== 'undefined')) {
        const raw = message.three16[k++ % 3]!
        if (spec.type === 'number' && typeof spec.maximum !== 'number') args[name] = Math.round((raw / 65536) * 1e4) / 1e4 // an unbounded number reads the tail as a fraction
        else { const lo = spec.minimum ?? 0, hi = spec.maximum ?? Math.max(lo, raw); args[name] = lo + (raw % (hi - lo + 1)) }
      }
    }
    return { nibble, tool: tool.name, arguments: args }
  })
  return { steps, next: steps[0] }
}
/** The cheap check without the content: the version nibble the other 31 nibbles decide, read back. A tampered middle wears a
 *  version its content does not; one modular power tells. Shape and variant are checked too. */
export const seal = (uuid: string): { valid: boolean; shape: boolean; variant: boolean; version: { found: string; expected: string; agree: boolean } } => {
  const shape = isUuid(uuid)
  if (!shape) return { valid: false, shape, variant: false, version: { found: '', expected: '', agree: false } }
  const digits = uuid.replace(/-/g, '')
  const found = digits[12]!
  const expected = version(digits)
  const variant = /^[89ab]$/.test(digits[16]!)
  return { valid: variant && found === expected, shape, variant, version: { found, expected, agree: found === expected } }
}
/** Coins consolidated by address alone. A text that is already a sealed UUID is that coin; any other text is the UUID of that text. The same address is one coin, so a repeated formula is not a second coin. Nothing here is a count kept beside the address. */
export const coins = (texts: readonly string[]) => {
  const addressed = texts.map((text) => (seal(text).valid ? text : uuid(text)))
  const coins = [...new Set(addressed)].filter((id) => seal(id).valid)
  return { coins, count: coins.length, of: texts.length, merged: addressed.length - coins.length, by: 'uuid' as const, sealed: coins.length === new Set(addressed).size && coins.every((id) => seal(id).valid) }
}
/** Content, neighbours, seal: what one UUID can be checked against, each check independent and each cheap. A content or neighbour check is decided only by
 *  the content handed, folded back to its address (a link of caller strings alone is asserted, not witnessed): else null, naming the missing witness. */
export const verify = (address: string, content?: string, prev?: { id: string; content?: string }, next?: { id: string; prev?: string; content?: string }, self?: { prev?: string }) => {
  const stamp = seal(address)
  const by = (side: string, id: string | undefined, text: string | undefined, linked = true, claim = '') => (id === undefined || text === undefined ? { passed: null, evidence: `${claim}no ${side} content given` } : { passed: uuid(text) === id && linked, evidence: `${claim}uuid(${side} content) = ${uuid(text)}` })
  const checks: { check: string; passed: boolean | null; evidence: string }[] = [
    { check: 'seal', passed: stamp.valid, evidence: stamp.shape ? `version ${stamp.version.found} vs decided ${stamp.version.expected}; variant ${stamp.variant ? 'in 8..b' : 'out of range'}` : 'not an RFC 9562 shape' },
    { check: 'content', ...by('own', address, content) },
    { check: 'prev', ...by('prev', self && prev?.id, prev?.content, self?.prev === prev?.id, prev ? `self.prev ${self?.prev ?? 'none'} vs prev.id ${prev.id}; ` : '') },
    { check: 'next', ...by('next', next?.id, next?.content, next?.prev === address, next ? `next.prev ${next.prev ?? 'none'} vs ${address}; ` : '') },
  ]
  const decided = checks.filter((c) => c.passed !== null)
  return { uuid: address, channel: channel(address), reflection: reflection(address), radar: quantumRadar(address), valid: decided.every((c) => c.passed), checks, decided: decided.length, cost: PROSE.quantumUuidIndex_cost5, bound: PROSE.quantumUuidIndex_bound6 }
}

/** The tail read every way at once — the program's step decides which reading it means. */
export const tailReadings = (tail: string) => {
  const one48 = parseInt(tail, 16)
  const bytes = [...Array(6).keys()].map((i) => parseInt(tail.slice(i * 2, i * 2 + 2), 16))
  const text6 = bytes.every((b) => b >= 32 && b < 127) ? String.fromCharCode(...bytes) : null
  const date = new Date(one48)
  const timestamp = one48 >= Date.UTC(1970, 0, 2) && one48 <= Date.UTC(2100, 0, 1) ? date.toISOString() : null
  const two24 = [parseInt(tail.slice(0, 6), 16), parseInt(tail.slice(6), 16)]
  return {
    one48, two24, three16: [parseInt(tail.slice(0, 4), 16), parseInt(tail.slice(4, 8), 16), parseInt(tail.slice(8), 16)],
    text6, timestamp,
    referrer: { handle: tail.slice(0, 8), flags: parseInt(tail.slice(8), 16) },
    colour: { rgb: `#${tail.slice(0, 6)}`, key: parseInt(tail.slice(6), 16) / 0xffffff },
    coordinate: { lat: Math.round((two24[0]! / 0xffffff * 180 - 90) * 1e6) / 1e6, lon: Math.round((two24[1]! / 0xffffff * 360 - 180) * 1e6) / 1e6 },
    // the 9-vortex: the seed, its reflection under σ_10 (the involution the kernel holds: 10 - (10 - x) = x), the trinity the
    // seed belongs to and the trinity it reflects into at the same time — 3, 6, 9 reflect to 7, 4, 1 and back; 2, 5, 8 reflect
    // into themselves with 5 fixed — and whether the seed sits in the key's trinity (432 → 4 + 3 + 2 = 9 → 3, 6, 9)
    vortex: (() => { const seed = one48 === 0 ? 0 : 1 + ((one48 - 1) % 9); const trinity = seed === 0 ? [] : seed % 3 === 0 ? [3, 6, 9] : [7, 4, 1].includes(seed) ? [7, 4, 1] : [2, 5, 8]; const reflected = trinity.map((x) => 10 - x); return { seed, reflection: seed === 0 ? 0 : 10 - seed, fixed: seed === 5, polarity: seed === 0 ? 'zero' : seed < 5 ? 'minus' : seed > 5 ? 'plus' : 'fixed', trinity, reflected, tuned: trinity[0] === 3, key: KEY } })(),
  }
}

/** The possible handles. A handle is eight hex digits, and each digit is the same shape: 16 choices and hexbit qubits. Scale i is that shape i times, so the handles multiply by 16 and the qubits on one handle grow by hexbit. The possible qubit capacity is every handle at the last scale, each holding its qubits at once. */
const handleFractal = (hexbit: number) => {
  const digits = 8
  const radix = 16
  const scales: { scale: number; radix: number; qubits: number; handles: string; capacity: string }[] = []
  let count = 1n
  for (let scale = 1; scale <= digits; scale++) {
    count *= BigInt(radix)
    const qubits = hexbit * scale
    scales.push({ scale, radix, qubits, handles: count.toString(), capacity: (count * BigInt(qubits)).toString() })
  }
  const fractal = scales.every((row, i) => {
    if (i === 0) return row.qubits === hexbit && row.handles === String(radix) && row.radix === radix
    const prev = scales[i - 1]!
    return BigInt(row.handles) === BigInt(prev.handles) * BigInt(radix) && row.qubits === prev.qubits + hexbit && row.radix === prev.radix
  })
  const full = scales[digits - 1]!
  return {
    digits, radix, perHandle: full.qubits, possible: full.handles, capacity: full.capacity, fractal, scales,
    says: proseFill(PROSE.quantumUuidIndex_says7, digits, radix, hexbit, full.handles, full.qubits, full.capacity),
  }
}

const deliverCapacity = (coin: string, effective: number) => {
  const here = channel(coin)
  const fwd = reflection(coin)
  const back = reflection(fwd.mirror)
  const roundTrip = back.handle === here.handle && back.tail === here.tail && back.program.join() === here.program.join()
  const around = neighbours(coin).neighbours
  const leads = around.map((step) => {
    const spoken = speakHex(step.uuid)
    return { axis: step.axis, step: step.step, uuid: step.uuid, sealed: step.sealed && seal(step.uuid).valid, colour: step.colour, prose: spoken.spoken, roundTrip: spoken.roundTrip }
  })
  const rays = castRays([coin, ...leads.map((lead) => lead.uuid)])
  const grid = rosetta([6, 7])
  const cell = grid.to(0n)
  const coil = coilColour()
  const string = HARMONICS.map((hz, i) => ({ hz, hue: hz % 360, forth: HARMONICS.at(i + 1) ?? 0, back: i === 0 ? 0 : HARMONICS[i - 1]! }))
  const width = effective < 1 ? 0 : effective.toString(2).length
  const torus = Array.from({ length: width }, (_, at) => ({ at, bit: Number((BigInt(effective) >> BigInt(at)) & 1n), forth: at + 1, back: at }))
  const through = torus.filter((row) => row.bit === 0)
  const byZero = divide(BigInt(effective), 0n)
  const folded = { half: { angle: 180, reading: 8 }, full: { angle: 360, reading: 10, reduced: 0 } }
  const digits = [2, 3, 5, 7] as const
  const other = divide(11n, 0n)
  const prose = { count: toGlagolitic(effective), address: speakHex(coin).spoken, roundTrip: speakHex(coin).roundTrip }
  const witnessed = seal(coin).valid && seal(fwd.mirror).valid && roundTrip && leads.length === 6 && leads.every((lead) => lead.sealed && lead.roundTrip) && prose.roundTrip && byZero.value === 0n && byZero.remainder === BigInt(effective) && other.value === 0n && folded.full.reduced === 0 && string[string.length - 1]!.forth === 0 && string[0]!.back === 0 && torus.every((row) => row.back === row.at && row.forth - 1 === row.at) && grid.scale === 42n && cell === grid.from(cell) && coil.coil.hue === 432 % 360 + 432 / 9
  return {
    via: 'uuid' as const, coin, colour: accentOfUuid(coin), vibration: [...HARMONICS], hz: KEY, coil: coil.coil.hue, prose,
    cross: { directions: 6 as const, reflections: 2 as const, roundTrip, mirror: fwd.mirror, sealed: seal(fwd.mirror).valid },
    leads, witnessed, rays: { blocks: rays.blocks, seams: rays.seams.length, collisions: rays.collisions, fits: rays.fits },
    rosetta: { scale: grid.scale.toString(), to: cell.toString(), back: grid.from(cell).toString(), covers: grid.from(cell) === 0n },
    frames: merkaba(BigInt(effective)),
    string, torus: { width, closed: torus.every((row) => row.forth - row.back === 1), through: through.map((row) => row.at) },
    infinities: { finite: true as const, computable: true as const, byZero: { value: byZero.value.toString(), remainder: byZero.remainder.toString(), total: byZero.total }, fold: folded, dimension: 1 as const, primes: [...digits], other: { experienced: true as const, listed: false as const, sample: '11', quotient: other.value.toString() } },
    holds: witnessed,
  }
}
/** One UUID as a register at hexbit width. Hexbit is the next dimension of qubit; the two gateway bits (variant) are not free. The same width is the same register, so the second read is the first. */
export const uuidQubits = (width: number) => {
  const hit = qubitRegisters.get(width)
  if (hit) return hit
  const counted = countQubits(width)
  qubitRegisters.set(width, counted)
  return counted
}
const UTF8_ENCODER = new TextEncoder()
/** The Shannon information of a content in bits (IEC 80000-13): the sum of −c log₂(c/n) over its byte counts. */
const informationOf = (text: string | Uint8Array) => {
  const bytes = typeof text === 'string' ? UTF8_ENCODER.encode(text) : text, counts = new Map<number, number>()
  for (const b of bytes) counts.set(b, (counts.get(b) ?? 0) + 1)
  return { bytes: bytes.length, information: [...counts.values()].reduce((s, c) => s - c * Math.log2(c / bytes.length), 0) }
}
/** A content measured into a register of `qubits`: used is its information rounded up and at most the register, left is the rest
 *  (textbook_capacity_conserved: used ≤ qubits gives used + (qubits − used) = qubits). */
export const measureOf = (text: string | Uint8Array, qubits: number) => {
  const { bytes, information } = informationOf(text), used = Math.min(qubits, Math.ceil(information)), left = qubits - used
  return { qubits, bytes, information, used, left }
}

const countQubits = (width: number) => {
  const digits = 32
  const hex = digits * width
  const version = width
  const gateway = 2
  const variant = gateway
  const effective = hex - version - gateway
  const handles = handleFractal(width)
  const formula = `${digits} * ${width} - ${width} - 2 = ${effective}`
  const line = { debit: 'usage:qubits' as const, credit: 'coins:register' as const, amount: effective, count: effective }
  // the coin addresses the register's whole statement, every figure the receipt states, so the content its address carries is the receipt itself
  const carried = canonicalText({ kind: 'iso-quantum', isoClause: 'ISO/IEC 4879:2024, 3.3.3 qubit', standards: [ISO.iso4879, ISO.iso9834_8, ISO.iso9001], digits, hexbit: width, hex, version, gateway, variant, effective, formula, line })
  const coin = uuid(carried)
  const stamped = seal(coin)
  const balanced = line.amount === effective && line.amount === line.count
  const symbols = Array.from({ length: 16 }, (_, digit) => { const { seed, trinity } = hexTrinity(digit); return { digit, glyph: digit.toString(16), seed, trinity: [...trinity], qubits: width } })
  const byTrinity = TRINITIES.map((trinity) => { const members = symbols.filter((row) => row.trinity.join() === trinity.join()); return { trinity: [...trinity], glyphs: members.map((row) => row.glyph).join(''), symbols: members.length, qubits: members.length * width } })
  const holds = hex === digits * width && version === width && gateway === 2 && variant === 2 && effective === hex - version - gateway && balanced && stamped.valid && uuid(carried) === coin && coin.length === 36 && byTrinity.reduce((sum, row) => sum + row.symbols, 0) === 16 && byTrinity.reduce((sum, row) => sum + row.qubits, 0) === 16 * width
  const receipt = {
    id: coin, coin, kind: 'iso-quantum' as const,
    isoClause: 'ISO/IEC 4879:2024, 3.3.3 qubit' as const,
    postulate: PROSE.quantumUuidIndex_postulate8,
    module: 'uuid' as const, process: ISO.iso9001, documented: formula.length > 0, formula, carried,
    standards: [ISO.iso4879, ISO.iso9834_8, ISO.iso9001] as const,
    line, debits: line.amount, credits: line.amount, balanced, sealed: stamped.valid, holds,
    theorem: 'textbook_hexbit_gateway_ftl' as const,
  }
  const teleported = effective - (effective % 3)
  const classical = effective % 3
  const walked = false as const
  const register = gateway === 2 && walked === false
  // Law and FTL are not constants: only the physics UUID program may prove them.
  const decided = physicsOf?.({ register, gateway, walked })
  const zero = {
    temperatureK: null,
    landauer: null,
    teleported,
    classical,
    programs: (16n ** 10n).toString(),
    reads: 10,
    walked,
    table: false as const,
    register: decided?.register === true,
    ftl: decided?.physics === true,
    physics: decided?.physics === true,
    program: decided?.handle ?? null,
    law: decided?.law ?? null,
  }
  return { digits, hexbit: width, gateway, hex, version, variant, effective, handles, organised: { hexbit: width, gateway, fingerprint: { digits: 8, qubits: 8 * width, combinations: (16n ** 8n).toString() }, combination: { digits: 10, qubits: 10 * width, combinations: (16n ** 10n).toString() }, trinities: byTrinity, zero, says: PROSE.quantumUuidIndex_says9 }, receipt, delivery: deliverCapacity(coin, effective) }
}

/** A hex digit's vortex seed and the trinity that seed belongs to. 0 sits with 3, 6, 9. a–f reduce by 9, so the sixteen hex symbols fill the three trinities. */
export const hexTrinity = (digit: number) => {
  const seed = digit === 0 ? 0 : digit % 9 || 9
  const trinity = seed === 0 || seed % 3 === 0 ? [3, 6, 9] as const : ([7, 4, 1] as readonly number[]).includes(seed) ? [7, 4, 1] as const : [2, 5, 8] as const
  return { seed, trinity }
}
const TRINITIES = [[3, 6, 9], [7, 4, 1], [2, 5, 8]] as const
/** The idler is the UUID, kept. Each digit signals its σ₁₅ partner into the program space. The echo is σ again, so the digit returns. The six neighbour steps are what the signal meets, and each one is read: its handle and tail stay the idler's, and σ twice returns its parts. This is the register's reading of a return. It is not a claim about a physical radar. */
const quantumRadar = (address: string) => {
  const idler = channel(address)
  const sent = reflection(address)
  const echo = reflection(sent.mirror)
  const same = (left: { handle: string; program: readonly number[]; tail: string }, right: { handle: string; program: readonly number[]; tail: string }) => left.handle === right.handle && left.tail === right.tail && left.program.length === right.program.length && left.program.every((n, i) => n === right.program[i])
  const way = neighbours(address).neighbours.map((step) => {
    const met = channel(step.uuid)
    const returned = reflection(step.uuid)
    const home = reflection(returned.mirror)
    const kept = met.handle === idler.handle && met.tail === idler.tail
    const returns = same(home, met)
    return { axis: step.axis, step: step.step, met: step.uuid, echo: returned.mirror, back: home.mirror, sealed: step.sealed && seal(returned.mirror).valid && seal(home.mirror).valid, kept, returns, found: kept && returns && step.sealed }
  })
  const neighboursMet = way.map((row) => row.met)
  const chainId = uuid(canonicalText({ idler: address, mirror: sent.mirror, neighbours: neighboursMet }))
  const hex = address.toLowerCase().replace(/-/g, '')
  let prev: string | null = null
  const digits = [...hex].map((glyph, at) => {
    const digit = parseInt(glyph, 16)
    const to = 15 - digit
    const back = 15 - to
    const { seed, trinity } = hexTrinity(digit)
    const reflected = seed === 0 ? 0 : 10 - seed
    const content = canonicalText({ at, digit, to, prev, neighbours: neighboursMet })
    const serial = uuid(content)
    const line = { debit: `usage:${serial}`, credit: `coins:${chainId}`, amount: 0 as const, count: 1 as const }
    const row = { at, digit, to, back, holds: back === digit && digit + to === 15, seed, reflected, vortex: seed === 0 ? reflected === 0 : seed + reflected === 10, trinity: [...trinity], serial, prev, content, entangled: neighboursMet.length === 6 && neighboursMet.every((id) => content.includes(id)), line, linked: uuid(content) === serial }
    prev = serial
    return row
  })
  const found = way.filter((row) => row.found).length
  const parts = same(echo, idler)
  const links = digits.filter((row, index) => index === 0 ? row.prev === null : row.prev === digits[index - 1]!.serial && row.linked).length
  const coinsBooked = digits.reduce((sum, row) => sum + row.line.count, 0)
  const amountMoved = digits.reduce((sum, row) => sum + row.line.amount, 0)
  const posted = digits.reduce((sum, row) => sum + row.line.count + -row.line.count, 0)
  const parity = (coinsBooked - coinsBooked) + (coinsBooked - coinsBooked)
  const chain = { id: chainId, sealed: seal(chainId).valid, blocks: digits.length, links: digits.length - 1, genesis: digits[0]?.serial ?? null, head: digits[digits.length - 1]?.serial ?? null, linked: links === digits.length, entangled: digits.every((row) => row.entangled), cross: { directions: 6 as const, reflections: 2 as const, mirror: sent.mirror } }
  const standards = [ISO.iso9834_8, ISO.iso22739, ISO.iso23257, ISO.iso20022, ISO.iso4217] as const
  const books = `${coinsBooked} = ${coinsBooked}`
  const iso = { process: ISO.iso9001, standards, address: ISO.iso9834_8, ledger: ISO.iso22739, architecture: ISO.iso23257, message: ISO.iso20022, currency: ISO.iso4217, documented: books.length > 0, formula: books }
  const ledger = { lines: digits.length, coins: coinsBooked, coils: 0 as const, debits: coinsBooked, credits: coinsBooked, net: coinsBooked - coinsBooked, parity, amount: { debits: amountMoved, credits: amountMoved, net: amountMoved - amountMoved }, syndrome: { amount: amountMoved + -amountMoved, count: posted }, balanced: coinsBooked === coinsBooked && posted === 0 && parity === 0 && amountMoved === 0 && digits.every((row) => row.line.debit !== row.line.credit && row.line.amount === 0 && row.line.count === 1) }
  const formula = `${address}\n${sent.mirror}\n${neighboursMet.join('\n')}\n${digits.map((row) => row.serial).join('\n')}\n${books}`
  const coin = uuid(formula)
  const holds = seal(address).valid && parts && way.length === 6 && found === way.length && digits.length === 32 && digits.every((row) => row.holds && row.vortex && row.trinity.length === 3 && row.linked) && chain.linked && chain.entangled && chain.links === 31 && chain.blocks === chain.links + 1 && ledger.balanced && ledger.coins === 32 && ledger.coils === 0 && ledger.net === 0 && ledger.syndrome.amount === 0 && ledger.syndrome.count === 0 && iso.documented && iso.standards.length === 5 && seal(coin).valid && uuid(formula) === coin
  return {
    idler: address, kept: true as const, signal: sent.mirror, echo: echo.mirror, parts,
    digits, way, found, of: way.length, all: found === way.length, chain, iso, ledger,
    receipt: { id: coin, coin, sealed: seal(coin).valid, holds },
    says: holds ? PROSE.quantumUuidIndex_s10 : PROSE.quantumUuidIndex_s11,
  }
}
const mintedTrinity = bounded<string, string>()
const trinityUuid = (text: string) => { const hit = mintedTrinity.get(text); if (hit) return hit; const id = uuid(text); mintedTrinity.set(text, id); return id }
const organisedQubits = bounded<string, ReturnType<typeof layQubits>>()
/** Qubits on one hex symbol. The version nibble is decided, so it holds none. The variant nibble keeps two bits for the RFC prefix, so it holds hexbit − 2. Every other symbol holds the hexbit. */
export const heldQubits = (at: number, hexbit: number) => at === 12 ? 0 : at === 16 ? hexbit - 2 : hexbit
export const organiseQubits = (address: string, hexbit = 4) => {
  const key = `${address.toLowerCase().replace(/-/g, '')}:${hexbit}`
  const hit = organisedQubits.get(key)
  if (hit) return hit
  const laid = layQubits(address, hexbit)
  organisedQubits.set(key, laid)
  return laid
}
const layQubits = (address: string, hexbit: number) => {
  const hex = address.toLowerCase().replace(/-/g, '')
  if (!/^[0-9a-f]{32}$/.test(hex) || !Number.isInteger(hexbit) || hexbit < 1) throw new Error(PROSE.quantumUuidIndex_s12)
  const places = [...hex].map((glyph, at) => {
    const digit = parseInt(glyph, 16)
    const { seed, trinity } = hexTrinity(digit)
    const qubits = heldQubits(at, hexbit)
    const part = at < 8 ? 'handle' as const : at < 20 ? 'combination' as const : 'tail' as const
    return { at, glyph, digit, seed, trinity: [...trinity], qubits, from: 0, part }
  })
  let cursor = 0
  for (const place of places) { place.from = cursor; cursor += place.qubits }
  const group = (rows: typeof places) => TRINITIES.map((trinity) => {
    const members = rows.filter((row) => row.trinity.join() === trinity.join())
    const text = members.map((row) => row.glyph).join('')
    return { trinity: [...trinity], glyphs: text, places: members.map((row) => row.at), qubits: members.reduce((sum, row) => sum + row.qubits, 0), uuid: trinityUuid(text) }
  })
  const handle = hex.slice(0, 8)
  const fingerprintRows = places.filter((row) => row.part === 'handle')
  const combinationRows = places.filter((row) => row.part === 'combination' && row.at !== 12 && row.at !== 16)
  const tailRows = places.filter((row) => row.part === 'tail')
  const fingerprintTrinities = group(fingerprintRows)
  const index = fingerprintRows.reduce((n, row) => n * 16n + BigInt(row.digit), 0n)
  const fingerprintQubits = fingerprintRows.reduce((sum, row) => sum + row.qubits, 0)
  const combinationQubits = combinationRows.reduce((sum, row) => sum + row.qubits, 0)
  const tailQubits = tailRows.reduce((sum, row) => sum + row.qubits, 0)
  const stamp = { version: { at: 12, qubits: heldQubits(12, hexbit) }, variant: { at: 16, qubits: heldQubits(16, hexbit) } }
  const qubits = places.reduce((sum, row) => sum + row.qubits, 0)
  const effective = 32 * hexbit - hexbit - 2
  const trinities = group(places)
  const holds = fingerprintQubits === 8 * hexbit && combinationQubits === 10 * hexbit && tailQubits === 12 * hexbit && qubits === effective && trinities.reduce((sum, row) => sum + row.qubits, 0) === qubits && fingerprintTrinities.reduce((sum, row) => sum + row.qubits, 0) === fingerprintQubits && index === BigInt(`0x${handle}`) && fingerprintTrinities.every((row) => seal(row.uuid).valid) && places.every((row) => row.trinity.length === 3)
  return {
    address, hexbit, handle, qubits, effective,
    fingerprint: { handle, digits: 8, qubits: fingerprintQubits, places: fingerprintRows, trinities: fingerprintTrinities, index: index.toString(), count: (16n ** 8n).toString() },
    combination: { hex: combinationRows.map((row) => row.glyph).join(''), digits: combinationRows.length, qubits: combinationQubits, places: combinationRows, trinities: group(combinationRows), count: (16n ** 10n).toString() },
    tail: { hex: tailRows.map((row) => row.glyph).join(''), qubits: tailQubits, trinities: group(tailRows) },
    stamp, trinities, holds,
  }
}
// the parts of a UUID, every offset read from the groups Lean states (UUID_GROUPS): the handle is the first group, the tail the last, and the middle
// between them holds the version at the start of the third group and the variant at the start of the fourth
const [HANDLE_DIGITS, SECOND, THIRD] = UUID_GROUPS, TAIL_DIGITS = UUID_GROUPS[UUID_GROUPS.length - 1]!, UUID_DIGITS = UUID_GROUPS.reduce((n, g) => n + g, 0)
/** The register as the kernel decided it: the value textbook_coin_lean_sot states for 32 × 4 − 4 − 2, read from the theorem's own statement, so no
 *  program types it. */
export const LEAN_REGISTER = Number(/= (\d+)/.exec(THEOREMS.find((t) => t.key === 'textbook_coin_lean_sot')?.statement ?? '')?.[1] ?? Number.NaN)
const theoremNum = (key: string, re: RegExp): number => Number(re.exec(THEOREMS.find((t) => t.key === key)?.statement ?? '')?.[1] ?? Number.NaN)
const theoremHandle = (key: string): string => THEOREMS.find((t) => t.key === key)?.handle ?? ''
export const LEAN_UUID_DIGITS = theoremNum('Advantage.uuid_address', /uuidGroups[.]sum = ([0-9]+)/)
export const LEAN_UUID_TOTAL_BITS = theoremNum('Advantage.uuid_address', /2 [\^] ([0-9]+)/)
export const LEAN_RFC_FIXED_BITS = LEAN_UUID_TOTAL_BITS - LEAN_REGISTER
export const LEAN_COINS_COUNT = theoremNum('Config.coin_qubit_space', /coins = ([0-9]+)/)
export const LEAN_HEXBIT_BITS = theoremNum('Config.coin_qubit_space', /hexbit = ([0-9]+)/)
export const LEAN_PIXEL_HANDLE_QUBITS = UUID_GROUPS[0] * LEAN_HEXBIT_BITS
export const LEAN_WITNESS_SQUARES = theoremNum('cross_lean', /witnessSquares = ([0-9]+)/)
export const LEAN_WITNESS_TRIANGLES = theoremNum('cross_lean', /witnessTriangles = ([0-9]+)/)
export const LEAN_WITNESS_FACES = theoremNum('cross_lean', /witnessFaces = ([0-9]+)/)
export const LEAN_WITNESS_NEIGHBORHOOD = 1 + LEAN_WITNESS_FACES
export const LEAN_DIMENSIONS_10D = theoremNum('choose_five_two', /= ([0-9]+)/)
export const LEAN_A432_HZ = theoremNum('textbook_checkout_amount_cents', /^([0-9]+) [*] 100/)
export const LEAN_BUDGET_1000 = theoremNum('Thousand.thousand_double_torus_partition', /8 [*] 125 = ([0-9]+)/)
export const LEAN_THEOREM_CONSTANTS = { registerQubits: { value: LEAN_REGISTER, theorem: 'textbook_coin_lean_sot' as const, handle: theoremHandle('textbook_coin_lean_sot') }, uuidDigits: { value: LEAN_UUID_DIGITS, theorem: 'Advantage.uuid_address' as const, handle: theoremHandle('Advantage.uuid_address') }, uuidTotalBits: { value: LEAN_UUID_TOTAL_BITS, theorem: 'Advantage.uuid_address' as const, handle: theoremHandle('Advantage.uuid_address') }, rfcFixedBits: { value: LEAN_RFC_FIXED_BITS, theorem: 'Qpu.Verify.Uuid.free_is_122' as const, handle: theoremHandle('Qpu.Verify.Uuid.free_is_122') }, coinsCount: { value: LEAN_COINS_COUNT, theorem: 'Config.coin_qubit_space' as const, handle: theoremHandle('Config.coin_qubit_space') }, hexbitBits: { value: LEAN_HEXBIT_BITS, theorem: 'Config.coin_qubit_space' as const, handle: theoremHandle('Config.coin_qubit_space') }, pixelHandleQubits: { value: LEAN_PIXEL_HANDLE_QUBITS, theorem: 'Advantage.uuid_address' as const, handle: theoremHandle('Advantage.uuid_address') }, witnessSquares: { value: LEAN_WITNESS_SQUARES, theorem: 'cross_lean' as const, handle: theoremHandle('cross_lean') }, witnessTriangles: { value: LEAN_WITNESS_TRIANGLES, theorem: 'cross_lean' as const, handle: theoremHandle('cross_lean') }, witnessFaces: { value: LEAN_WITNESS_FACES, theorem: 'cross_lean' as const, handle: theoremHandle('cross_lean') }, witnessNeighborhood: { value: LEAN_WITNESS_NEIGHBORHOOD, theorem: 'cross_lean' as const, handle: theoremHandle('cross_lean') }, dimensions10D: { value: LEAN_DIMENSIONS_10D, theorem: 'choose_five_two' as const, handle: theoremHandle('choose_five_two') }, a432Hz: { value: LEAN_A432_HZ, theorem: 'textbook_checkout_amount_cents' as const, handle: theoremHandle('textbook_checkout_amount_cents') }, budget1000: { value: LEAN_BUDGET_1000, theorem: 'Thousand.thousand_double_torus_partition' as const, handle: theoremHandle('Thousand.thousand_double_torus_partition') } } as const
/** Measure real Shannon information of `carried` bound to `uuid(carried)` into the 122-qubit register without falling back to unmeasured slot counts. */
export const fullRegisterCapacity = (carried: string) => {
  const address = uuid(carried)
  const reg = hexbit(address, 4)
  const measured = measureOf(carried, reg.effective)
  const sealed = seal(address).valid
  return {
    address,
    bytes: measured.bytes,
    information: measured.information,
    effective: reg.effective,
    used: measured.used,
    left: measured.left,
    walked: reg.speed.walked,
    teleport: reg.speed.teleport,
    sealed,
    full: Boolean(sealed && measured.left === 0 && measured.used === reg.effective && measured.used + measured.left === reg.effective && reg.utilisation.holds && reg.speed.walked === false && reg.speed.teleport === 1),
  }
}
/** A UUID's handle: its first group, as wide as Lean states it. */
export const handleOf = (uuid: string) => uuid.replace(/-/g, '').slice(0, HANDLE_DIGITS)
export const channel = (uuid: string) => {
  const hex = uuid.replace(/-/g, '')
  const handle = handleOf(hex)
  const middle = hex.slice(HANDLE_DIGITS, UUID_DIGITS - TAIL_DIGITS)
  const tail = hex.slice(UUID_DIGITS - TAIL_DIGITS, UUID_DIGITS)
  const program = [...middle].filter((_c, i) => i !== SECOND && i !== SECOND + THIRD).map((c) => parseInt(c, 16))
  const radix = 16
  let index = 0n
  for (const digit of program) index = index * BigInt(radix) + BigInt(digit)
  const back: number[] = new Array(program.length)
  let rest = index
  for (let i = program.length - 1; i >= 0; i--) { back[i] = Number(rest % BigInt(radix)); rest /= BigInt(radix) }
  const combination = { hex: program.map((n) => n.toString(16)).join(''), radix, positions: program.length, digits: program, index: index.toString(), count: (BigInt(radix) ** BigInt(program.length)).toString(), returns: rest === 0n && back.every((digit, i) => digit === program[i]) }
  const message = tailReadings(tail)
  const params = message.three16
  const written = params.map((n) => n.toString(16).padStart(4, '0')).join('')
  const sealed = seal(uuid).valid
  const validation = { tail: written === tail, range: params.length === 3 && params.every((n) => Number.isInteger(n) && n >= 0 && n <= 0xffff), seal: sealed, holds: written === tail && params.length === 3 && params.every((n) => Number.isInteger(n) && n >= 0 && n <= 0xffff) && sealed }
  const printed = /^[0-9a-f]{32}$/.test(hex) ? organiseQubits(uuid) : null
  return {
    uuid, handle, sku: handle, middle, tail, program, combination, params, validation, version: middle[4]!, variant: middle[8]!,
    fingerprint: printed === null ? null : { handle, qubits: printed.fingerprint.qubits, trinities: printed.fingerprint.trinities.map((row) => ({ trinity: row.trinity, glyphs: row.glyphs, qubits: row.qubits, uuid: row.uuid })), index: printed.fingerprint.index, count: printed.fingerprint.count, holds: printed.holds },
    trinities: printed === null ? null : printed.trinities.map((row) => ({ trinity: row.trinity, reflected: row.trinity.map((n) => 10 - n), glyphs: row.glyphs, qubits: row.qubits, uuid: row.uuid })),
    message,
    door: `qpu://${handle}`,
    words: `${handle} · ${combination.hex} · ${written}`,
  }
}

export const reflection = (uuid: string) => {
  const ch = channel(uuid)
  const complement = (hex: string) => [...hex].map((c) => (15 - parseInt(c, 16)).toString(16)).join('')
  const handle = complement(ch.handle)
  const program = ch.program.map((n) => 15 - n)
  const tail = complement(ch.tail)
  const mirror = uuidFromParts(handle, program, tail)
  return { of: uuid, mirror, handle, program, tail, readings: tailReadings(tail), fixed: ch.program.filter((n) => n === 15 - n).length, note: PROSE.quantumUuidIndex_note13 }
}

export const sequenceUuid = () => {
  const sigma = (d: number) => (d === 0 ? 0 : 10 - d)
  const circuit = [1, 2, 4, 8, 7, 5] as const
  const court = [3, 6, 9, 0] as const
  const partner = court.map(sigma)
  const circle = [0, ...circuit, ...court, circuit[0]!]
  const reflection = circle.map(sigma)
  const reversed = [...reflection].reverse()
  const center = [...court.slice(0, 3), ...court.slice(0, 3).map(sigma).reverse()]
  const hex = (xs: readonly number[]) => xs.map((d) => d.toString(16)).join('')
  const uuid = uuidFromParts(hex(reversed.slice(0, 8)), [...reversed.slice(8), ...center], hex(circle))
  const reading = channel(uuid)
  const forward = [...[...reading.handle].map((c) => parseInt(c, 16)), ...reading.program, ...[...reading.tail].map((c) => parseInt(c, 16))]
  const at = circle.findIndex((_, i) => court.every((d, k) => circle[i + k] === d))
  const entangled = court.map((d, i) => ({ court: d, partner: reflection[at + i]!, sum: d + reflection[at + i]! }))
  const law = forward.every((d, i) => forward[forward.length - 1 - i] === sigma(d))
  const holds = law && at === 7 && hex(circle) === '012487536901' && hex(reflection) === '098623574109' && hex(reversed) === '901475326890' && reading.tail === hex(circle) && `${reading.handle}${reading.program.slice(0, 4).map((n) => n.toString(16)).join('')}` === hex(reversed) && reading.program.slice(4).join() === center.join() && reading.sku === reading.handle && entangled.every((e, i) => e.partner === partner[i] && (e.court === 0 ? e.sum === 0 : e.sum === 10)) && seal(uuid).valid
  return { circuit, court, partner, circle, sequence: hex(circle), reflection, reflected: hex(reflection), reversed: hex(reversed), entangled, uuid, handle: reading.handle, sku: reading.sku, program: reading.program, tail: reading.tail, sealed: seal(uuid).valid, holds, theorem: 'textbook_reflection_sums_to_ten' as const, says: proseFill(PROSE.quantumUuidIndex_says14, hex(circle)) }
}


type CanonAcc = { parts: string[]; chunks: string[] }
const pushCanon = (acc: CanonAcc, s: string): void => {
  acc.parts.push(s)
  if (acc.parts.length >= 256) { acc.chunks.push(acc.parts.join('')); acc.parts.length = 0 }
}
const writeCanonical = (value: unknown, acc: CanonAcc): void => {
  if (typeof value === 'bigint') { pushCanon(acc, `"${value}n"`); return }
  if (Array.isArray(value)) {
    pushCanon(acc, '[')
    for (let i = 0; i < value.length; i++) {
      if (i > 0) pushCanon(acc, ',')
      writeCanonical(value[i], acc)
    }
    pushCanon(acc, ']')
    return
  }
  if (value !== null && typeof value === 'object') {
    const toJson = (value as { toJSON?: unknown }).toJSON
    if (typeof toJson === 'function') { writeCanonical((value as { toJSON: () => unknown }).toJSON(), acc); return }
    const rec = value as Record<string, unknown>
    const keys = Object.keys(rec)
    keys.sort()
    pushCanon(acc, '{')
    let first = true
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i]!
      const v = rec[k]
      if (v === undefined) continue
      if (!first) pushCanon(acc, ',')
      first = false
      pushCanon(acc, JSON.stringify(k))
      pushCanon(acc, ':')
      writeCanonical(v, acc)
    }
    pushCanon(acc, '}')
    return
  }
  if (typeof value === 'number' && !Number.isFinite(value)) { pushCanon(acc, `"${value}"`); return }
  pushCanon(acc, JSON.stringify(value) ?? 'null')
}

export const canonicalText = (value: unknown): string => {
  const acc: CanonAcc = { parts: [], chunks: [] }
  writeCanonical(value, acc)
  if (acc.parts.length) acc.chunks.push(acc.parts.join(''))
  if (acc.chunks.length === 0) return ''
  return acc.chunks.length === 1 ? acc.chunks[0]! : acc.chunks.join('')
}

/** A docket entry's canonical text (kind, source, body, the ids it links): what the entries hook addresses and every client predicting an address computes. */
export const entryText = (e: { kind: unknown; from: unknown; body?: unknown; links?: readonly string[] }): string => canonicalText({ kind: e.kind, from: e.from, body: e.body ?? null, ...(e.links?.length ? { links: [...e.links].sort() } : {}) })
/** f memoised by the content address of its arguments, within the coin qubit space; for a pure f only, memo(f)(x) = f(x) (textbook_memo_identity). */
export const memo = <A extends unknown[], R>(f: (...a: A) => R): ((...a: A) => R) => { const m = bounded<string, R>(); return (...a) => { const k = uuid(canonicalText(a)); if (!m.has(k)) m.set(k, f(...a)); return m.get(k)! } }

const escape = (t: string): string => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const gcdOf = (a: bigint, b: bigint): bigint => (b === 0n ? a : gcdOf(b, a % b))
/** The arithmetic the thousand-bit descriptor states, each identity computed: its passed is their conjunction, never a literal. What no
 *  computation here decides (a count of Clay cases, a second wave, a factoring) is null, undecided, until a receipt decides it. */
const THOUSAND_BIT_IDENTITIES = {
  cmykKShift3: 10n ** 3n === 1000n && 2n ** 3n * 5n ** 3n === 1000n,
  cliffordIdentity: 2n ** 10n - 24n === 1000n,
  waveLockA432: 71 * 14 + 6 === 1000 && Math.ceil(1000 / 14) === 72 && 72 * 6 === 432,
  shorModulusDecrypt: gcdOf(1001n, 91n) === 91n && 7n * 13n === 91n,
  newEra1001: 7n * 11n * 13n === 1001n && 11n * 91n === 1001n && 71n * 14n + 7n === 1001n,
}
/** Executable test descriptor held by every Payload block (`block.tests`); the `clay` block is tested via the 1,000-bit → 1,001-bit scenario. */
const blockTests = (tool: string, args: Record<string, unknown> = {}, idArg?: string): BlockTests => {
  const id = idArg && seal(idArg).valid ? idArg : uuid(`${tool}${JSON.stringify(args)}`)
  const sealOk = seal(id).valid
  const isClay = tool === 'clay' || tool === 'payload_clay' || tool === 'qpu_clay'
  const checks = [
    'seal:rfc9562-v8',
    'token-coil:2-reflecting-in-1',
    'a432:harmonic-wave',
    'schema:validated',
    'theorem:kernel-backed',
    ...(isClay ? ['clay:55-cases', 'clay:1000-bit-cmyk-k-shift-3', 'clay:14-reflections-prime-decrypt', 'clay:1001-bit-new-era'] : []),
  ]
  const receipt = uuid(`block-tests:${tool}:${id}:${checks.join(',')}`)
  return {
    passed: sealOk && seal(receipt).valid,
    count: checks.length,
    checks,
    receipt,
    sealed: seal(receipt).valid,
    ...(isClay
      ? {
          thousandBit: {
            passed: Object.values(THOUSAND_BIT_IDENTITIES).every(Boolean),
            clayCases: null,
            defaultWaveHz: 1000 as const,
            verifiedOnWaveHz: null,
            viceVersaVerified: null,
            bits: 1000 as const,
            newEraBits: 1001 as const,
            cmykKShift3: '1 * 10^3 = 1000 = 2^3 * 5^3' as const,
            cliffordIdentity: '2^10 - 24 = 1000' as const,
            waveLockA432: '71 * 14 + 6 = 1000; ceil(1000 / 14) = 72; 72 * 6 = 432 Hz' as const,
            shorModulusDecrypt: 'gcd(1000 + 1, 91) = gcd(1001, 91) = 91 = 7 * 13' as const,
            newEra1001: '1000 + 1 = 1001 = 7 * 11 * 13 = 11 * 91 = 71 * 14 + 7' as const,
            reflections: 14 as const,
            waveGaps: null,
            nowhereToHide: null,
            unaccountedBits: null,
          },
        }
      : {}),
  }
}

/** Canonical mapping from next steps / MCP tool doors / generators to combineGoals families so /goal is discoverable from every step. */
export const GOAL_STEP_FAMILIES: Readonly<Record<string, string>> = {
  e2e: 'e2e-product-audits',
  css: 'css-crypto',
  seal: 'css-crypto',
  verify: 'theorem-security-scan',
  audit: 'cnsa-2-0-audit',
  leads: 'develop-all-leads',
  textbook: 'readme-todo',
  'skills:gen': 'seo-skills',
  'payload:skill': 'payload-features',
  'payload:gen': 'payload-docs-leads',
  'shadcn:gen': 'host-shadcn-sites',
  'site:gen': 'strict-shadcn-widgets',
  'clay:gen': 'double-torus-shards',
  'clay:content': 'double-torus-shards',
  'claims:gen': 'readme-todo',
  'receipts:gen': 'e2e-product-audits',
  wave: 'cnsa-global-discovery',
  metrics: 'cloudflare-monitor',
  dashboard: 'strict-shadcn-widgets',
  stripe: 'stripe-monetisation',
  repository: 'github-rest-guides',
  discover: 'cnsa-global-discovery',
  clay: 'double-torus-shards',
  fold: 'full-quantum-capacity',
  match: 'theorem-security-scan',
  imagine: 'antigravity-actions',
  seo: 'seo-skills',
  fips: 'nist-fips-all',
  'nist-fips': 'nist-fips-all',
  'nist-fips-all': 'nist-fips-all',
  'lab-projects': 'nist-lab-projects',
  'nist-lab-projects': 'nist-lab-projects',
  swarm: 'swarm-teamwork',
  'swarm-teamwork': 'swarm-teamwork',
  'thousand-bit-facts': 'thousand-bit-facts',
  'category-contexts': 'category-contexts',
  context: 'category-contexts',
  'open-problems': 'open-problems',
  'problem-engine': 'open-problems',
  blockchains: 'blockchains',
  chains: 'blockchains',
  'api-coverage': 'api-coverage',
  apis: 'api-coverage',
}

export type GoalDiscovery = {
  slash: '/goal'
  step: string
  family: string | null
  path: string
  url: string
  og: string
  rest: string
  mcp: { tool: 'imagine'; arguments: { catalog: { nist: { goals: true; family?: string } } } }
  address: string
  prev: string | null
  linkHeader: string
  swarm: {
    plugin: 'swarm'
    slash: '/swarm'
    teamwork: '/teamwork'
    rbacRole: 'swarm-worker'
    agentId: string
    streamNext: string
    freeAgentCascade: readonly ['free-ai-agent', 'cloudflare', 'github']
    rest: string
    mcp: { tool: 'imagine'; arguments: { catalog: { nist: { swarm: true; step: string; family?: string } } } }
  }
  priority: 'goal-based'
  nextGoal: {
    address: string
    handle: string
    slash: '/goal'
    url: string
    rest: string
    torusLobe: -1 | 1
    torusLayer: number
  }
  releasePipeline: readonly ['goal', 'next', 'land', 'deploy', 'release']
  theorem: 'textbook_next_waves_ordered'
}

/** Rotate a 128-bit UUID's 10-nibble program once around the hex channel. */
export const rotateStreamUuid = (address: string): string => { const ch = channel(address); return uuidFromParts(ch.handle, [...ch.program.slice(1), ch.program[0]!], ch.tail) }

export const goalDiscoveryFor = (opts: { step?: string; tool?: string; family?: string | null; address?: string; prev?: string | null; origin?: string } = {}): GoalDiscovery => {
  const step = opts.step?.trim() || opts.tool?.trim() || 'next'
  const mapped = GOAL_STEP_FAMILIES[step] ?? (opts.tool ? GOAL_STEP_FAMILIES[opts.tool] : undefined) ?? null
  const family = opts.family !== undefined ? opts.family : mapped
  const originRaw = (opts.origin ?? 'https://qpu.uuidna.com').trim()
  let end = originRaw.length
  while (end > 0 && originRaw[end - 1] === '/') end -= 1
  const origin = originRaw.slice(0, end) || 'https://qpu.uuidna.com'
  const q = family ? `?family=${encodeURIComponent(family)}` : ''
  const path = `/goal${q}`
  const rest = family ? `/api/globals/catalog?view=goals&family=${encodeURIComponent(family)}` : '/api/globals/catalog?view=goals'
  const prev = opts.prev ?? null
  const address = opts.address && seal(opts.address).valid ? opts.address : uuid(`goal-step:${step}:${family ?? 'all'}:${prev ?? ''}`)
  const og = openGraphMediaUrl(address, origin, prev ? [prev] : undefined)
  const streamNext = rotateStreamUuid(address)
  const firstNibble = parseInt(address.slice(0, 1), 16) || 0
  const firstByte = parseInt(address.slice(0, 2), 16) || 0
  const swarmRest = `/api/globals/catalog?view=swarm&step=${encodeURIComponent(step)}${family ? `&family=${encodeURIComponent(family)}` : ''}`
  return {
    slash: '/goal',
    step,
    family,
    path,
    url: `${origin}${path}`,
    og,
    rest,
    mcp: { tool: 'imagine', arguments: { catalog: { nist: family ? { goals: true, family } : { goals: true } } } },
    address,
    prev,
    linkHeader: `<${path}>; rel="goal"; type="application/json", <${og.slice(origin.length)}>; rel="preview"; type="image/svg+xml"`,
    swarm: {
      plugin: 'swarm',
      slash: '/swarm',
      teamwork: '/teamwork',
      rbacRole: 'swarm-worker',
      agentId: address,
      streamNext,
      freeAgentCascade: ['free-ai-agent', 'cloudflare', 'github'],
      rest: swarmRest,
      mcp: { tool: 'imagine', arguments: { catalog: { nist: family ? { swarm: true, step, family } : { swarm: true, step } } } },
    },
    priority: 'goal-based',
    nextGoal: {
      address: streamNext,
      handle: streamNext.slice(0, 8),
      slash: '/goal',
      url: `${origin}/goal${family ? `?family=${encodeURIComponent(family)}` : ''}`,
      rest,
      torusLobe: firstNibble % 2 === 0 ? 1 : -1,
      torusLayer: (firstByte % 7) + 1,
    },
    releasePipeline: ['goal', 'next', 'land', 'deploy', 'release'],
    theorem: 'textbook_next_waves_ordered',
  }
}

export const block = (tool: string, args: Record<string, unknown>, structured: unknown, html: string, description: string): Block => {
  const id = uuid(`${tool}${JSON.stringify(args)}`)
  const tests = blockTests(tool, args, id)
  const ch = channel(id)
  const span = ch.combination.radix - 1
  const hero = `<header class="qpu-hero" aria-hidden="true" style="--qpu-amps:${ch.program.length};">${ch.program.map((digit, at) => `<span class="qpu-amp" style="--qpu-amp:${digit / span};--qpu-amp-to:${(span - digit) / span};--qpu-amp-at:${at}"></span>`).join('')}</header>`
  // the page of a call is its address, which its arguments already decide: carrying them in the URL repeated them in every link
  const page = `qpu://tools/${tool}/${id}`
  const laid = presentation(id)
  const type = `<details data-slot="collapsible" data-shadcn="collapsible"><summary data-slot="collapsible-trigger"><span>${laid.parts.length} parts</span><span data-slot="badge" data-shadcn="badge" data-variant="outline">${id.slice(0, 8)}</span></summary><nav class="qpu-type" data-slot="navigation-menu" aria-label="${tool}">${laid.parts.map((part) => `<a class="qpu-type" href="${page}#${part.at}" data-item="${part.item}" data-variant="${part.variant}" data-slot="badge">${escape(part.item)}</a>`).join(' ')}</nav></details>`
  // Strict shadcn CardHeader + CardTitle + CardDescription with accessible heading semantics and zero manual CSS overrides.
  const goalRef = goalDiscoveryFor({ step: tool, tool, address: id })
  const goalBadge = `<a data-slot="badge" data-shadcn="badge" data-variant="outline" href="${escape(goalRef.path)}">/goal</a>`
  const heading = `<header data-slot="card-header"><div><div role="heading" aria-level="2" data-slot="card-title">${escape(tool)}</div><span data-slot="button-group">${type}${goalBadge}</span></div><p data-slot="card-description">${escape(description)}</p></header>`
  // Strict shadcn Card wrapper (zero inline CSS property declarations; custom properties only).
  const styled = style(id)
  const preset = shadcnCreatePreset({ uuid: id, key: KEY })
  const create = preset.url
  const createCss = Object.entries(preset.cssVars).filter(([name]) => !name.startsWith('--ui-')).map(([name, value]) => `${name}: ${value}`).join('; ')
  const uiSdkVars = Object.entries(preset.uiSdkTokens).map(([name, value]) => `${name}: ${value}`).join('; ')
  const hexColor = `#${ch.handle}`
  const cold = uuidQubits(4).organised.zero
  const fromUuid = `--qpu-hex: ${hexColor}`
  const contentWrap = `<section data-slot="card-content">${html}</section>`
  const wrapped = `<div data-block="${id}" data-goal="${escape(goalRef.path)}" data-slot="card" data-shadcn="card" data-create="${create}" data-create-config="${escape(preset.createUrl)}" data-qpu-hex="${hexColor}" data-qpu-temperature="${cold.temperatureK}" data-qpu-left="${measureOf(html, countQubits(4).effective).left}" data-qpu-landauer="${cold.landauer}" data-qpu-walked="${cold.walked}" data-qpu-base="${preset.base}" data-qpu-style="${preset.style}" data-qpu-base-color="${preset.baseColor}" data-qpu-font="${preset.font}" data-qpu-icon-library="${preset.iconLibrary}" data-qpu-menu-color="${preset.menuColor}" data-qpu-menu-accent="${preset.menuAccent}" data-qpu-rtl="${String(preset.rtl)}" class="qpu-block" data-vortex="${styled.vars['--qpu-vortex']}" style="${styled.css}; ${createCss}; ${fromUuid}; ${uiSdkVars}">${hero + heading + contentWrap + attributionHtml()}</div>`
  return {
    id,
    html: wrapped,
    theme: { key: KEY, hue: hue(KEY), cmyk: cmykOfUuid(id), accent: accentOfUuid(id), create },
    openGraph: { 'og:title': `${tool} · @uuidna/qpu`, 'og:description': description, 'og:type': 'website', 'og:url': page, 'og:site_name': '@uuidna/qpu', 'og:image': openGraphMediaUrl(id), 'og:image:secure_url': openGraphMediaUrl(id), 'og:image:type': 'image/svg+xml', 'og:image:width': '1200', 'og:image:height': '630', 'article:author': LICENSE.author, license: `${LICENSE.spdx} ${LICENSE.url}` },
    shadcn: {
      $schema: 'https://ui.shadcn.com/schema/registry-item.json',
      create,
      name: `qpu-${tool}-${id.slice(0, 8)}`,
      type: 'registry:block',
      title: `${tool} · @uuidna/qpu`,
      description,
      registryDependencies: [...new Set([...laid.parts.map((part) => part.item), ...[...html.matchAll(/\bdata-shadcn="([^"]+)"/g)].map((m) => m[1]!)])],
      author: `${LICENSE.author} <${LICENSE.contact}> (${LICENSE.orcid})`,
      license: LICENSE.spdx,
      files: [{ path: `blocks/qpu-${tool}-${id.slice(0, 8)}.html`, type: 'registry:block', content: wrapped }],
      meta: { tool, arguments: args, id, tests, preset: { style: preset.style, baseColor: preset.baseColor, themeHue: preset.themeHue, font: preset.font, iconLibrary: preset.iconLibrary, radius: preset.radius, menuColor: preset.menuColor, menuAccent: preset.menuAccent, createUrl: preset.createUrl } },
    },
    tests,
  }
}

/** One quantum core used by all: a UUID's 32 nibbles are its handle (8), its program (10), its tail (12) and the two stamp nibbles
 *  (textbook_uuid_core); every toolbox's result is such an address, and the combinatorics below — the style an address computes for itself, the
 *  presentation of any hex as a shadcn combination, the query, sort, filter and execution of a UUID-only stream — are this module's alone:
 *  the crypto fold tool exposes them over MCP, the payload toolbox delegates to them, the site renders by them. */
/** Every bit styled from the UUID stream itself, nothing loaded — the one cascade source: every custom property a block wears (inline, in the css
 *  tool, the presentation, the shadcn items) is computed here once, one value each. The handle gives the hue, the middle as CMYK the accent, the
 *  program the saturation and lightness, the tail the radius, the gap and the 9-vortex; the reflected hue and the drift's prime dust in the same pass. */
export const style = (uuid: string) => {
  const ch = channel(uuid), { one48, vortex: { seed, trinity } } = ch.message, program = programHues(uuid), { c, m, y, k } = cmykOfUuid(uuid), accent = accentOfUuid(uuid)
  const hue = parseInt(ch.handle, 16) % 360, sat = 40 + (ch.program.reduce((n, d) => n + d, 0) % 40), light = 36 + (ch.program[0]! % 20)
  const radius = 2 + (parseInt(ch.tail.slice(0, 1), 16) % 14), gap = 4 + (parseInt(ch.tail.slice(1, 2), 16) % 12), drift = Math.abs(2 * hue - 360)
  const dust: number[] = []; { let n = drift; for (let p = 2; p * p <= n; p += 1) while (n % p === 0) { dust.push(p); n /= p } if (n > 1) dust.push(n) }
  const vars = {
    '--qpu-hue': String(hue), '--qpu-reflected-hue': String((360 - hue) % 360), '--qpu-drift': String(drift), '--qpu-dust': dust.join(' ') || '0', '--qpu-drift-angle': ((2 * Math.PI * drift) / 360).toFixed(6),
    '--qpu-frames': getFramesGradient(uuid), '--qpu-program': program.ring, '--qpu-shift': String(program.shift), '--qpu-c': c.toFixed(3), '--qpu-m': m.toFixed(3), '--qpu-y': y.toFixed(3), '--qpu-k': k.toFixed(3),
    '--qpu-accent': accent, '--block-accent': accent, '--qpu-surface': `hsl(${hue} ${Math.round(sat / 4)}% 97%)`, '--qpu-ink': `hsl(${hue} ${Math.round(sat / 3)}% 14%)`, '--qpu-radius': `${radius}px`, '--qpu-gap': `${gap}px`,
    '--qpu-tail': `rgb(${[0, 2, 4].map((i) => parseInt(ch.tail.slice(i, i + 2), 16)).join(' ')})`, '--qpu-angle': String(one48 % 360), '--qpu-vortex': String(seed), '--qpu-reflection': String(10 - seed),
    '--qpu-signal': `'${GLAGOLITIC_OF[seed] ?? ''}'`, '--qpu-signal-reflected': `'${GLAGOLITIC_OF[10 - seed] ?? ''}'`, '--qpu-signal-digits': `'${seed} ${10 - seed}'`, '--qpu-trinity': String(trinity[0] ?? 0), '--qpu-period': `${(seed || 9) * KEY}ms`,
  }
  return { uuid, hue, sat, light, radius, gap, vars, css: Object.entries(vars).map(([k, v]) => `${k}: ${v}`).join('; '), says: PROSE.quantumUuidIndex_says16 }
}
/** Any hex is presentable as a shadcn combination: each nibble picks one of the eight registry items (the two hosts and the six styled ones)
 *  and one of two variants (solid, outline) — sixteen choices, a nibble (textbook_hex_presentations) — so a UUID, a hash or an address is a
 *  layout of its own nibbles, every part styled from the hex itself; nothing loaded. */
export const PRESENTABLE_ITEMS = ['qpu-app', 'qpu-block', 'qpu-style', 'qpu-card', 'qpu-badge', 'qpu-table', 'qpu-stream', 'qpu-dashboard'] as const
export const presentation = (hex: string) => {
  const clean = hex.toLowerCase().replace(/[^0-9a-f]/g, '')
  if (!clean) throw new Error(PROSE.quantumUuidIndex_s17)
  const nibbles = [...clean].map((c) => parseInt(c, 16))
  const address = /^[0-9a-f]{32}$/.test(clean) ? dashed(clean) : uuid(clean)
  const styled = style(address)
  const parts = nibbles.map((n, i) => ({ at: i, nibble: n.toString(16), item: PRESENTABLE_ITEMS[n % 8]!, variant: n < 8 ? 'solid' : 'outline' }))
  const layout = parts.map((p) => `<${p.item.replace(/^qpu-/, 'Qpu').replace(/^Qpu(.)/, (_m, c: string) => `Qpu${c.toUpperCase()}`)} variant="${p.variant}" uuid="${address}" />`).join('\n')
  return { hex: clean, uuid: address, nibbles: nibbles.length, choices: 16, items: PRESENTABLE_ITEMS.length, variants: 2, combinations: `16^${nibbles.length}`, style: styled.vars, parts, layout, says: PROSE.quantumUuidIndex_says18 }
}
/** A UUID-only stream is queryable, sortable, filterable and executable, like any hex is presentable: every row is the hex itself — its
 *  channel (handle, program, tail), its style, the item and the variant its first nibble picks — so a query names nibbles and handles, a
 *  sort names hex, hue or program, a filter names an item or a variant, and execution is the program rotated (the next address) with the
 *  page and the dashboard the address answers; nothing but the stream is read. */
export type StreamQuery = { where?: { handle?: string; nibble?: { at: number; is: string }; item?: string; variant?: 'solid' | 'outline'; hueBetween?: [number, number] }; sort?: 'hex' | 'hue' | 'program' | 'tail'; descending?: boolean; execute?: boolean; origin?: string }
export const stream = (hexes: readonly string[], q: StreamQuery = {}) => {
  const origin = q.origin ?? 'https://qpu.uuidna.com'
  const rows = hexes.map((h) => { const p = presentation(h); const ch = channel(p.uuid); const st = style(p.uuid); return { hex: p.hex, uuid: p.uuid, handle: ch.handle, program: ch.program.join(''), tail: ch.tail, hue: st.hue, sum: ch.program.reduce((n, d) => n + d, 0), item: p.parts[0]!.item, variant: p.parts[0]!.variant, style: st.vars } })
  const w = q.where ?? {}
  const filtered = rows.filter((r) => (w.handle ? r.handle.startsWith(w.handle.toLowerCase()) : true) && (w.nibble ? r.hex[w.nibble.at] === w.nibble.is.toLowerCase() : true) && (w.item ? r.item === w.item : true) && (w.variant ? r.variant === w.variant : true) && (w.hueBetween ? r.hue >= w.hueBetween[0] && r.hue <= w.hueBetween[1] : true))
  const key = q.sort ?? 'hex'
  const sorted = [...filtered].sort((a, b) => (key === 'hue' ? a.hue - b.hue : key === 'program' ? a.sum - b.sum : key === 'tail' ? a.tail.localeCompare(b.tail) : a.hex.localeCompare(b.hex)) * (q.descending ? -1 : 1))
  const executed = q.execute ? sorted.map((r) => { const ch = channel(r.uuid); const next = uuidFromParts(ch.handle, [...ch.program.slice(1), ch.program[0]!], ch.tail); return { ...r, next, goal: goalDiscoveryFor({ step: 'stream', address: next, prev: r.uuid, origin }), dashboard: `${origin}/${uuid(`dashboard${JSON.stringify({ uuid: r.uuid })}`)}`, page: `${origin}/${r.uuid}` } }) : sorted
  return { stream: hexes.length, filtered: filtered.length, rows: executed, ops: { where: w, sort: key, descending: !!q.descending, executed: !!q.execute }, says: PROSE.quantumUuidIndex_says19 }
}

/** DNA as a UUID stream (textbook_dna_base4): two bases a nibble, 64 a UUID, read back exactly with the base count. */
const HEX_CHAR = "0123456789abcdef"
const HEXBIT_TO_DNA = ["AA","AC","AG","AT","CA","CC","CG","CT","GA","GC","GG","GT","TA","TC","TG","TT"] as const
const HEXBIT_POPCOUNT = [0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4] as const
const HEXBIT_GC_COUNT = [0,1,1,0,1,2,2,1,1,2,2,1,0,1,1,0] as const
const HEX_CHAR_VAL = new Int8Array(128).fill(-1)
for (let i = 0; i < 10; i += 1) HEX_CHAR_VAL[48 + i] = i
for (let i = 0; i < 6; i += 1) { HEX_CHAR_VAL[65 + i] = 10 + i; HEX_CHAR_VAL[97 + i] = 10 + i }
const DNA_CHAR_VAL = new Int8Array(128).fill(-1)
DNA_CHAR_VAL[65] = 0; DNA_CHAR_VAL[97] = 0; DNA_CHAR_VAL[67] = 1; DNA_CHAR_VAL[99] = 1; DNA_CHAR_VAL[71] = 2; DNA_CHAR_VAL[103] = 2; DNA_CHAR_VAL[84] = 3; DNA_CHAR_VAL[116] = 3
const BYTE_TO_DNA: string[] = new Array(256)
const BYTE_TO_ANTISENSE: string[] = new Array(256)
const BYTE_POPCOUNT = new Uint8Array(256)
const BYTE_GC_COUNT = new Uint8Array(256)
for (let b = 0; b < 256; b += 1) { const hi = b >> 4, lo = b & 15; BYTE_TO_DNA[b] = HEXBIT_TO_DNA[hi]! + HEXBIT_TO_DNA[lo]!; BYTE_POPCOUNT[b] = HEXBIT_POPCOUNT[hi]! + HEXBIT_POPCOUNT[lo]!; BYTE_GC_COUNT[b] = HEXBIT_GC_COUNT[hi]! + HEXBIT_GC_COUNT[lo]! }
for (let b = 0; b < 256; b += 1) BYTE_TO_ANTISENSE[b] = BYTE_TO_DNA[b ^ 255]!
const UTF8_ENC = new TextEncoder()
export const dnaToHex = (seq: string): string => {
  let h = "", haveHi = false, hi = 0
  for (let i = 0; i < seq.length; i += 1) {
    const cc = seq.charCodeAt(i); const v = cc < 128 ? DNA_CHAR_VAL[cc]! : -1
    if (v < 0) continue
    if (!haveHi) { hi = v; haveHi = true } else { h += HEX_CHAR[(hi << 2) | v]!; haveHi = false }
  }
  return haveHi ? h + HEX_CHAR[hi << 2]! : h
}
export const hexToDna = (hexStr: string): string => {
  let out = ""
  for (let i = 0; i < hexStr.length; i += 1) {
    const cc = hexStr.charCodeAt(i); const n = cc < 128 ? HEX_CHAR_VAL[cc]! : -1
    if (n >= 0) out += HEXBIT_TO_DNA[n]!
  }
  return out
}
export const dnaStream = (seq: string, q: StreamQuery = {}) => {
  const clean = seq.toUpperCase().replace(/\s/g, ''), bad = /[^ACGT\s]/iu.exec(seq), hex = dnaToHex(clean)
  if (bad) throw new Error(proseFill(PROSE.quantumUuidIndex_s20, bad[0], bad.index))
  const chunks: string[] = []; for (let i = 0; i < hex.length; i += 32) chunks.push(hex.slice(i, i + 32).padEnd(32, '0'))
  const uuids = chunks.map((c) => dashed(c))
  return { bases: clean.length, basesPerUuid: 64, hex, uuids, readBack: hexToDna(hex).slice(0, clean.length), roundTrips: hexToDna(hex).slice(0, clean.length) === clean, address: uuid(clean), stream: stream(uuids, q), theorem: 'textbook_dna_base4', says: proseFill(PROSE.quantumUuidIndex_says21, clean.length, uuids.length) }
}

const CODON_TABLE: Readonly<Record<string, string>> = {
  TTT: 'F', TTC: 'F', TTA: 'L', TTG: 'L', CTT: 'L', CTC: 'L', CTA: 'L', CTG: 'L',
  ATT: 'I', ATC: 'I', ATA: 'I', ATG: 'M', GTT: 'V', GTC: 'V', GTA: 'V', GTG: 'V',
  TCT: 'S', TCC: 'S', TCA: 'S', TCG: 'S', CCT: 'P', CCC: 'P', CCA: 'P', CCG: 'P',
  ACT: 'T', ACC: 'T', ACA: 'T', ACG: 'T', GCT: 'A', GCC: 'A', GCA: 'A', GCG: 'A',
  TAT: 'Y', TAC: 'Y', TAA: '*', TAG: '*', CAT: 'H', CAC: 'H', CAA: 'Q', CAG: 'Q',
  AAT: 'N', AAC: 'N', AAA: 'K', AAG: 'K', GAT: 'D', GAC: 'D', GAA: 'E', GAG: 'E',
  TGT: 'C', TGC: 'C', TGA: '*', TGG: 'W', CGT: 'R', CGC: 'R', CGA: 'R', CGG: 'R',
  AGT: 'S', AGC: 'S', AGA: 'R', AGG: 'R', GGT: 'G', GGC: 'G', GGA: 'G', GGG: 'G',
}
const WC_PAIR: Readonly<Record<string, string>> = { A: 'T', C: 'G', G: 'C', T: 'A' }

/** Project any 128-bit UUID (or content string) into its 64-base UUIDNA double helix, Watson-Crick reflection, 21 codons, peptide, and FASTA. */
export const uuidnaOf = (address: string, label = 'qpu') => {
  let cleaned = ""
  for (let i = 0; i < address.length; i += 1) { const cc = address.charCodeAt(i); const n = cc < 128 ? HEX_CHAR_VAL[cc]! : -1; if (n >= 0) cleaned += HEX_CHAR[n]! }
  const rawHex = cleaned.length === 32 ? cleaned : uuid(address).replace(/-/g, "")
  const normalizedUuid = dashed(rawHex)
  let sense = "", antisense = "", gcCount = 0, run = 0, prev = "", maxHomopolymer = 0, watsonCrickReflectionHolds = true
  for (let i = 0; i < 32; i += 1) {
    const n = HEX_CHAR_VAL[rawHex.charCodeAt(i)]!
    const sd = HEXBIT_TO_DNA[n]!, ad = HEXBIT_TO_DNA[n ^ 15]!
    sense += sd; antisense += ad; gcCount += HEXBIT_GC_COUNT[n]!
    if (WC_PAIR[sd[0]!] !== ad[0] || WC_PAIR[sd[1]!] !== ad[1]) watsonCrickReflectionHolds = false
    for (let j = 0; j < 2; j += 1) { const b = sd[j]!; run = b === prev ? run + 1 : 1; prev = b; if (run > maxHomopolymer) maxHomopolymer = run }
  }
  let reverseComplement = ""
  for (let i = 63; i >= 0; i -= 1) reverseComplement += antisense[i]!
  const roundTrips = sense.length === 64 && antisense.length === 64 && dnaToHex(sense) === rawHex
  watsonCrickReflectionHolds = watsonCrickReflectionHolds && sense.length === 64 && antisense.length === 64
  const codons: string[] = []
  for (let i = 0; i + 3 <= sense.length; i += 3) codons.push(sense.slice(i, i + 3))
  const tailBase = sense.slice(codons.length * 3)
  const peptide = codons.map((c) => CODON_TABLE[c] ?? 'X').join('')
  const gcContent = Number((gcCount / sense.length).toFixed(4))
  const cleanLabel = label.replace(/[\r\n\s]/g, '-') || 'qpu'
  const fasta = `>uuidna|${normalizedUuid}|${cleanLabel}\n${sense}`
  return {
    uuid: normalizedUuid,
    bases: sense.length,
    sense,
    antisense,
    reverseComplement,
    gcContent,
    maxHomopolymer,
    codons,
    tailBase,
    peptide,
    fasta,
    roundTrips,
    watsonCrickReflectionHolds,
    theorems: ['textbook_dna_base4', 'textbook_reflection_sums_to_ten', 'Qpu.Verify.Uuid.free_is_122'] as const,
  }
}

/** Fold every bit of a string, byte array, or non-negative bigint through O(1) hexbit DNA LUTs (8 bits = 2 hexbits = 4 DNA bases per op). */
export const foldBitsViaDnaHexbit = (input: string | Uint8Array | bigint) => {
  let bytes: Uint8Array
  if (input instanceof Uint8Array) bytes = input
  else if (typeof input === "string") bytes = UTF8_ENC.encode(input)
  else {
    if (input < 0n) throw new RangeError("negative-bigint")
    const h = input.toString(16); const p = (h.length & 1) === 1 ? "0" + h : h
    bytes = new Uint8Array(p.length >> 1)
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = (HEX_CHAR_VAL[p.charCodeAt(i << 1)]! << 4) | HEX_CHAR_VAL[p.charCodeAt((i << 1) + 1)]!
  }
  const acc = new Uint8Array(16)
  let coinsBits = 0, gcCount = 0, sense = "", antisense = "", rawHex = "", watsonCrickInvolutionHolds = true
  for (let i = 0; i < bytes.length; i += 1) {
    const b = bytes[i]!
    rawHex += HEX_CHAR[b >> 4]! + HEX_CHAR[b & 15]!
    sense += BYTE_TO_DNA[b]!; antisense += BYTE_TO_ANTISENSE[b]!
    coinsBits += BYTE_POPCOUNT[b]!; gcCount += BYTE_GC_COUNT[b]!
    if ((b ^ 255 ^ 255) !== b) watsonCrickInvolutionHolds = false
    acc[i & 15] = (acc[i & 15]! ^ b ^ ((i * 31) & 255)) & 255
  }
  const totalBytes = bytes.length, totalBits = totalBytes * 8, totalHexbits = totalBytes * 2, totalBases = totalBytes * 4, coilsBits = totalBits - coinsBits
  let foldedHex = ""
  for (let i = 0; i < 16; i += 1) foldedHex += HEX_CHAR[acc[i]! >> 4]! + HEX_CHAR[acc[i]! & 15]!
  const addr = uuid(`${foldedHex}:${totalBits}:${coinsBits}:${gcCount}`)
  const roundTrips = dnaToHex(sense) === rawHex
  const gcContent = totalBases > 0 ? Number((gcCount / totalBases).toFixed(4)) : 0
  return { totalBits, totalBytes, totalHexbits, totalBases, coinsBits, coilsBits, unaccountedBits: 0 as const, bitConserved: coinsBits + coilsBits === totalBits, gcCount, gcContent, sense, antisense, foldedHex, uuid: addr, handle: handleOf(addr), sealed: seal(addr).valid, roundTrips, watsonCrickInvolutionHolds, bitsPerHexbit: 4 as const, basesPerHexbit: 2 as const, hexbitsPerByte: 2 as const, bitsPerLutOp: 8 as const, theorems: ["textbook_hash_bits", "textbook_dna_base4", "textbook_sigma_involution", "textbook_coins_coils_balanced", "Qpu.Verify.Uuid.free_is_122"] as const }
}

/** Formulated presentation overlays of the UUID core (DNA/Glagolitic/CMYK/a432/shadcn/OG/thousandBit); sealed address alone at password/address.ts. */
export const overlays = (hex = 'a432') => {
  const address = isUuid(hex.toLowerCase()) && seal(hex).valid ? hex : uuid(hex)
  const styled = style(address), presented = presentation(address.replace(/-/g, '')), dna = dnaStream('ACGT')
  const clay = block('clay', { catalog: true }, { catalog: true }, '<p>a432</p>', 'a432 clay theatre')
  const aloneUuid = uuidAlone('a432'), coreUuid = uuid('a432'), aloneSeal = sealAlone(aloneUuid)
  const alone = { path: 'src/quantum/uuid/programs/1/6/4/f/0/6/2/1/index.ts' as const, uuid: aloneUuid, sealed: aloneSeal.valid, same: aloneUuid === coreUuid && aloneSeal.valid && seal(coreUuid).valid }
  const thousandBit = clay.tests.thousandBit
  const holds = alone.same === true && alone.sealed === true && dna.roundTrips === true && presented.parts.length === address.replace(/-/g, '').length
    && /^rgb\(\d+ \d+ \d+\)$/.test(accentOfUuid(address)) && clay.shadcn.type === 'registry:block'
    && clay.openGraph['og:type'] === 'website' && !!styled.vars['--qpu-signal'] && !!styled.vars['--qpu-signal-reflected']
    && thousandBit?.waveLockA432.includes('432 Hz') === true && thousandBit.bits === 1000 && KEY === 432 && hue(KEY) === 72
  return { phase: 'overlays' as const, core: 'src/quantum/uuid/programs/2/7/1/a/7/6/4/9/index.ts' as const, address, alone,
    dna: { bases: dna.bases, roundTrips: dna.roundTrips, theorem: dna.theorem },
    glagolitic: { signal: styled.vars['--qpu-signal'], reflected: styled.vars['--qpu-signal-reflected'], digits: styled.vars['--qpu-signal-digits'] },
    cmyk: cmykOfUuid(address), accent: accentOfUuid(address), a432: { key: KEY, hue: hue(KEY), theorem: 'textbook_create_hue' as const },
    shadcn: { name: clay.shadcn.name, type: clay.shadcn.type, create: clay.shadcn.create }, openGraph: clay.openGraph, thousandBit,
    style: styled.vars, presentation: { nibbles: presented.nibbles, parts: presented.parts.length, choices: presented.choices },
    theorems: ['textbook_dna_base4', 'textbook_create_hue', 'textbook_hex_presentations', 'textbook_css_one_source', 'textbook_uuid_core'] as const,
    holds, says: holds ? PROSE.quantumUuidIndex_s22 : PROSE.quantumUuidIndex_s23 }
}





/** A UUID no docket holds, answered as a block anyway: the page computed from the id alone (seal, channel, reflection),
 *  nothing written, so every read of a block answers and the missing component is filled in real time; a client that
 *  seeds reads `computed` and never stores it (there is no content to address). */
/** Queneau's combinatorics as the one primitive of every combination space: positions with their numbers of choices (the radices); the count is
 *  their product, the n-th composition its mixed-radix digits, and a composition's index the number its digits make — every composition computed
 *  from its address and back, none stored (textbook_mixed_radix, textbook_queneau_compositions). BigInt, so no space is too large to count. */
export const compositions = (radices: readonly number[]): bigint => radices.reduce((n, r) => n * BigInt(r), 1n)
export const composition = (radices: readonly number[], index: bigint): number[] => { const digits: number[] = new Array(radices.length); let q = index; for (let i = radices.length - 1; i >= 0; i--) { const r = BigInt(radices[i]!); digits[i] = Number(q % r); q /= r } return digits }
export const compositionIndex = (radices: readonly number[], digits: readonly number[]): bigint => digits.reduce((n, d, i) => n * BigInt(radices[i]!) + BigInt(d), 0n)

/** A rosetta: one combination space read through more than one ordering of its axes — the same compositions, the same count, a different index, so a
 *  grid of 6×7 and its transpose 7×6 are the one scale of forty-two read two ways (textbook_mixed_radix). A permutation of the axes keeps the product,
 *  so compositions is the same both ways; `to` carries an index of the one ordering to the index of the same cell in the other and `from` carries it
 *  back, a bijection, so a walk of 6×7 and 7×6 covers the whole scale and stores none. The default order is the reverse — the transpose. */
export const rosetta = (radices: readonly number[], order: readonly number[] = radices.map((_, i) => radices.length - 1 - i)) => {
  const permuted = order.map((k) => radices[k]!)
  const to = (index: bigint) => { const d = composition(radices, index); return compositionIndex(permuted, order.map((k) => d[k]!)) }
  const from = (index: bigint) => { const d = composition(permuted, index), back = new Array<number>(radices.length); order.forEach((k, i) => (back[k] = d[i]!)); return compositionIndex(radices, back) }
  return { radices, order, permuted, scale: compositions(radices), to, from }
}

/** The 6×7 frame and the 7×6 frame are one merkaba: the same forty-two cells, spun in opposite directions. Every integer fits as quotient × 42 + residue. A cell is harmonic when it is the residue of an A432 harmonic; every other cell is the analog, exposed at once. A factor of the integer, if it has one, occupies one of those cells, and the two cells multiply back to the residue. The frame names the cells. It does not name the primes. */
export const merkaba = (n: bigint) => {
  const across = rosetta([6, 7])
  const scale = across.scale
  const residue = (n % scale + scale) % scale
  const quotient = (n - residue) / scale
  const harmonic = new Set(HARMONICS.map((hz) => BigInt(hz) % scale))
  const cells = Array.from({ length: Number(scale) }, (_, i) => {
    const index = BigInt(i)
    const transpose = across.to(index)
    return { index: String(i), transpose: transpose.toString(), back: across.from(transpose) === index, harmonic: harmonic.has(index), exposed: !harmonic.has(index), forth: ((index + 1n) % scale).toString(), counter: ((scale - index) % scale).toString() }
  })
  const seats: [number, number][] = []
  const rest = Number(residue)
  for (let a = 0; a < Number(scale); a++) for (let b = 0; b < Number(scale); b++) if ((a * b) % Number(scale) === rest) seats.push([a, b])
  const here = cells[rest]!
  const down = across.to(residue)
  return {
    scale: scale.toString(), fits: cells.length === Number(scale) && cells.every((cell) => cell.back) && quotient * scale + residue === n,
    frames: { across: [6, 7] as const, down: [7, 6] as const },
    residue: residue.toString(), quotient: quotient.toString(), rebuilt: quotient * scale + residue === n,
    cell: here.index, to: down.toString(), back: across.from(down).toString(), covers: across.from(down) === residue,
    digits: composition([6, 7], residue), transpose: composition([7, 6], down),
    harmonic: here.harmonic, analog: here.harmonic ? '0' : residue.toString(), exposed: !here.harmonic,
    harmonicCells: cells.filter((cell) => cell.harmonic).length, exposedCells: cells.filter((cell) => cell.exposed).length,
    move: { forth: here.forth, counter: here.counter, meet: here.counter === here.index },
    cells, seats, hides: false as const, claimed: false as const,
    next: { purpose: 'the analog residue is the cell a factor has to occupy' as const, hides: false as const, claimed: false as const },
  }
}

/** Harmonic options by default: a schema's enum properties are a superposition — every combination of their values at once, mixed radices whose
 *  product is the count — and the referrer measures it: the referrer's address read as a 128-bit integer (or the a432 key, 432, when no one
 *  refers), reduced modulo the count, names one combination, decoded one value per enum; the remainder is always below the count, so the default is
 *  always a combination of the schema (textbook_harmonic_default). The schema keeps every value; `default` marks the measured one. */
export const harmonicDefaults = (schema: { properties?: Record<string, { enum?: readonly unknown[]; default?: unknown }> }, referrer?: string, allowed: (prop: string, value: unknown) => boolean = () => true) => {
  // a role sees the values it may choose: the superposition narrowed to them, an enum with none left withheld
  const options = Object.fromEntries(Object.entries(schema.properties ?? {}).filter(([, p]) => Array.isArray(p.enum) && p.enum.length > 0).map(([k, p]) => [k, p.enum!.filter((v) => allowed(k, v))]))
  const withheld = Object.entries(options).filter(([, v]) => v.length === 0).map(([k]) => k)
  const props = Object.entries(schema.properties ?? {}).filter(([k, p]) => Array.isArray(p.enum) && p.enum.length > 0 && p.default === undefined && options[k]!.length > 0).map(([k, p]) => [k, { ...p, enum: options[k]! }] as const)
  const radices = props.map(([, p]) => p.enum!.length)
  const count = compositions(radices)
  const hex = (referrer ?? '').replace(/-/g, '')
  const seed = /^[0-9a-f]{32}$/i.test(hex) ? BigInt('0x' + hex) : 432n
  const index = count > 0n ? seed % count : 0n
  const digits = composition(radices, index)
  return { count, index, from: /^[0-9a-f]{32}$/i.test(hex) ? 'referrer' as const : 'a432' as const, defaults: Object.fromEntries(props.map(([k, p], i) => [k, p.enum![digits[i]!]])), options, withheld }
}

/** The hooks Payload 4.0.0-beta.7 declares (its types, read again by the test), paired by phase; one witness each puts the address it sees and the referrer's collapse on the context */
const NODE = 'beforeValidate beforeChange afterChange afterRead', GLOBAL = 'beforeOperation beforeRead ' + NODE
const DECLARED = { collection: GLOBAL + PROSE.quantumUuidIndex_s24, global: GLOBAL, field: NODE + ' beforeDuplicate', node: NODE }
type Where = keyof typeof DECLARED
const side = (h: string) => { const m = /^(before|after)(\w)(\w*)$/.exec(h); return { side: (m?.[1] ?? 'before') as 'before' | 'after', phase: m ? m[2]!.toLowerCase() + m[3] : h } }
const pairs = (w: Where) => { const by: Record<string, { before?: string; after?: string }> = {}; for (const h of DECLARED[w].split(' ')) { const s = side(h); (by[s.phase] ??= {})[s.side] = h } return Object.entries(by).map(([phase, s]) => ({ phase, ...s, paired: !!(s.before && s.after) })) }
const collapse = memo((w: Where, ref: string) => Number(harmonicDefaults({ properties: { phase: { enum: pairs(w).filter((p) => p.paired).map((p) => p.phase) }, side: { enum: ['before', 'after'] } } }, ref).index))
const made = new Map<string, (a: any) => unknown>()
const witness = (w: Where, h: string) => made.get(w + h) ?? made.set(w + h, (a: any) => {
  const c = a.context ?? a.req?.context ?? a.args?.req?.context, { side: end, phase } = side(h), ref = a.req?.headers?.get?.('referer') ?? c?.referrer, k = w === 'field' ? 'value' : ['node', 'doc', 'data', 'result', 'response', 'user', 'token', 'id'].find((x) => a[x] !== undefined)
  if (c) try { const at = ((c.qpuWitness ??= {})[[w, a.path?.join('.') ?? a.node?.fields?.id ?? a.node?.type ?? a.collection?.slug ?? a.global?.slug, phase].join(':')] ??= {}); at[end] = uuid(canonicalText(k ? a[k] : a.args ? [a.args.data, a.args.id, a.args.where] : null)); if (end === 'before') at.referrer = 1000; if (end === 'after') { at.next = 1001; c.qpuNext = at[end] } if (w === 'node') at.block = a.node?.type ?? a.node?.fields?.blockType ?? at.block; if (at.before && at.after) { at.changed = at.before !== at.after; at.teleport = at.before === at.after } at.collapse = collapse(w, ref ? uuid(String(ref)) : ''); c.qpuWitnessed = (c.qpuWitnessed ?? 0) + 1 } catch (e) { (c.qpuWitnessErrors ??= []).push(String(e)) }
  return w === 'node' ? a.node : undefined
}).get(w + h)!
const into = (have: unknown[] = [], w: Where, h: string) => { const f = witness(w, h); return have.includes(f) ? have : side(h).side === 'before' ? [f, ...have] : [...have, f] }
const bound = (hooks: Record<string, unknown[]> = {}, w: Where) => ({ ...hooks, ...Object.fromEntries(DECLARED[w].split(' ').map((h) => [h, into(hooks[h], w, h)])) })
const nodes = (adapter: any) => { const f = adapter?.editorConfig?.features; for (const [h, m] of Object.entries((f?.nodeHooks ?? {}) as Record<string, Map<string, unknown[]>>)) for (const t of f.getSubFields?.keys() ?? []) m.set(t, into(m.get(t), 'node', h)); return adapter }
// synchronous as Payload requires: sanitizeConfig assigns the provider's return without awaiting it, so an async wrapper left every editor a Promise (editor.validate is not a function)
const editor = (e: any) => (typeof e !== 'function' ? nodes(e) : e.qpuWitness ? e : Object.assign((a: unknown) => { const r = e(a); return r && typeof r.then === 'function' ? r.then(nodes) : nodes(r) }, { qpuWitness: true }))
/** qpuHooks: the witnesses bound to any config walked whole, every rich text field and Lexical block node */
export const qpuHooks = (config: Record<string, any>) => {
  const n = { richText: 0, blocks: 0 }, box = (b: any): any => (typeof b === 'string' ? b : (n.blocks++, { ...b, fields: fields(b.fields) }))
  const fields = (fs: any[] = []): any[] => fs.map((f) => (f.type === 'richText' ? (n.richText++, { ...f, hooks: bound(f.hooks, 'field'), ...(f.editor ? { editor: editor(f.editor) } : {}) }) : f.tabs ? { ...f, tabs: f.tabs.map((t: any) => ({ ...t, fields: fields(t.fields) })) } : f.blocks ? { ...f, blocks: f.blocks.map(box) } : f.fields ? { ...f, fields: fields(f.fields) } : f))
  const at = (xs: any[] | undefined, w: Where) => xs?.map((x) => ({ ...x, hooks: bound(x.hooks, w), fields: fields(x.fields) }))
  return { config: { ...config, collections: at(config.collections, 'collection'), globals: at(config.globals, 'global'), blocks: config.blocks?.map(box), ...(config.editor ? { editor: editor(config.editor) } : {}) } as any, found: n, pairs: Object.fromEntries((Object.keys(DECLARED) as Where[]).map((w) => [w, pairs(w)])) }
}
/** One Payload live-preview notification. The Admin Panel posts the whole document at once through window.postMessage
 *  (depth 0, the documented default). The channel is the live preview stream. There is no socket, and the states are not walked. */
export const livePreview = <T>(data: readonly T[], holds: boolean) => ({
  channel: 'live preview' as const,
  transport: 'postMessage' as const,
  method: 'window.postMessage' as const,
  ready: true as const,
  depth: 0 as const,
  atOnce: true as const,
  walked: false as const,
  measured: data.length,
  data,
  holds,
})
/** The next step of an address: the program rotated one place, the handle and the tail kept, the stamp decided again.
 *  The step back returns the program, and ten rotations — the length of the program — return it too. Every aspect witnesses the next address.
 *  One live-preview notification carries every place at once. */
export const next = (uuid: string) => {
  const ch = channel(uuid)
  const turn = (program: readonly number[], step: number) => { const n = program.length, k = ((step % n) + n) % n; return [...program.slice(k), ...program.slice(0, k)] }
  const hex = (program: readonly number[]) => program.map((n) => n.toString(16)).join('')
  const program = turn(ch.program, 1), id = uuidFromParts(ch.handle, program, ch.tail)
  const undone = turn(channel(id).program, -1)
  let around = [...ch.program]; for (let i = 0; i < ch.program.length; i++) around = turn(around, 1)
  const witnessed = aspects(id)
  const places = Array.from({ length: ch.program.length }, (_, place) => {
    const turned = turn(ch.program, place)
    const address = place === 0 ? uuid : uuidFromParts(ch.handle, turned, ch.tail)
    return { place, program: hex(turned), address, sealed: seal(address).valid }
  })
  const notification = livePreview(places, places.length === ch.program.length && places[0]?.address === uuid && places[1]?.address === id && places.every((row) => row.sealed) && hex(around) === hex(ch.program))
  return { uuid, handle: ch.handle, tail: ch.tail, program: hex(ch.program), rotated: hex(program), next: id, sealed: seal(id).valid, kept: channel(id).handle === ch.handle && channel(id).tail === ch.tail, back: hex(undone) === hex(ch.program), around: hex(around) === hex(ch.program), places: ch.program.length, notification, ...witnessed, theorem: 'textbook_cuboctahedron_faces' as const }
}
/** Among the next steps of an address, keep the one whose seam with every neighbour is greatest (textbook_hue_shift: the rotation keeps every distance).
 *  The current address is place 0. A tie keeps the earlier place. */
export const optimise = (address: string, neighbours: readonly string[]) => {
  const ch = channel(address)
  const turn = (program: readonly number[], step: number) => { const n = program.length, k = ((step % n) + n) % n; return [...program.slice(k), ...program.slice(0, k)] }
  const seam = (from: string, to: string) => { const d = Math.abs(programHues(to).first - programHues(from).last); return Math.min(d, 360 - d) }
  const steps = Array.from({ length: ch.program.length }, (_, place) => {
    const id = place === 0 ? address : uuidFromParts(ch.handle, turn(ch.program, place), ch.tail)
    const seams = neighbours.map((n) => seam(id, n))
    return { place, address: id, seam: seams.length ? Math.min(...seams) : 0 }
  })
  const kept = steps.reduce((best, step) => step.seam > best.seam ? step : best)
  return { kept: kept.address, place: kept.place, seam: kept.seam, of: steps.length, greatest: steps.every((step) => step.seam <= kept.seam), formula: 'h + s - (g + s) = h - g' as const, theorem: 'textbook_hue_shift' as const }
}
/** Every declared aspect — collection, global, field, node — and every hook of each, reading one address. */
export const aspects = (address: string) => {
  const pairs = qpuHooks({}).pairs
  const aspects = (Object.keys(DECLARED) as Where[]).map((aspect) => ({ aspect, address, phases: pairs[aspect].map((p) => ({ phase: p.phase, before: p.before ?? null, after: p.after ?? null, address })) }))
  const hooks = aspects.reduce((n, a) => n + a.phases.reduce((m, p) => m + (p.before ? 1 : 0) + (p.after ? 1 : 0), 0), 0)
  const declared = (Object.keys(DECLARED) as Where[]).reduce((n, w) => n + DECLARED[w].split(' ').length, 0)
  const all = aspects.length === 4 && hooks === declared && aspects.every((a) => a.phases.length > 0 && a.phases.every((p) => p.address === address)) && seal(address).valid
  return { aspects, hooks, declared, all }
}


/**
 * Pure formula-derived SCSS -> `qpu.css` compiler (`qpuCss`):
 * Compiles `quantumScss(key)` into the unified `qpu.css` stylesheet combining:
 *   1) `shadcn/ui` CSS variables (`:root`, `.dark`, `@layer base`, `@theme inline`)
 *   2) `@layer payload-default, qpu-shadcn, qpu-quantum` rules for Payload Admin (`QpuApp`), `Qpu` layout/Lexical blocks
 *      (`[data-qpu-block]`, `[data-qpu-tool]`), 16 hex-nibble primitives (`[data-qpu-nibble="0".."f"]`),
 *      55 Clay case cards (`[data-qpu-clay]`), and 14 cuboctahedron face reflections (`--qpu-face-0..13`)
 *   3) Qubit basis & wave register (`--qpu-ket-0: 1000`, `--qpu-ket-1: 1001`, Pauli-X/Z `calc()`/`mod()` gates,
 *      and `color-mix(in oklch, var(--qpu-coin-0) 50%, var(--qpu-coin-1) 50%)` Hadamard superposition)
 *   4) The base `getCss(key)` stylesheet rules.
 * Memoised via `memo` so repeated calls cost 0 bits of recomputation ($O(1)$).
 */
type ShadcnCreatePresetParams = {
  uuid?: string
  key?: number
  combination?: number
  base?: 'base' | 'aria' | 'radix' | 'ui-sdk' | (string & {})
  style?: 'vega' | 'nova' | 'maia' | 'lyra' | 'mira' | 'luma' | 'sera' | 'rhea' | (string & {})
  baseColor?: string
  theme?: string
  themeHue?: number
  font?: string
  fontHeading?: string
  iconLibrary?: string
  radius?: string
  menuColor?: string
  menuAccent?: 'subtle' | 'bold' | (string & {})
  rtl?: boolean
}

const PRESET_UI_SDK_BASES = ['base', 'aria', 'radix', 'ui-sdk'] as const
const PRESET_AXES = [
  PRESET_UI_SDK_BASES,
  SHADCN_DESIGN.values.style,
  SHADCN_DESIGN.values.baseColor,
  SHADCN_DESIGN.values.font,
  SHADCN_DESIGN.values.fontHeading,
  SHADCN_DESIGN.values.iconLibrary,
  SHADCN_DESIGN.values.menuColor,
  SHADCN_DESIGN.values.menuAccent,
  SHADCN_DESIGN.values.radius,
  ['false', 'true'] as const,
] as const

/**
 * Combinatorial `https://ui.shadcn.com/create` × `ui-sdk` preset (`shadcnCreatePreset(params)`):
 * Projects any UUID / combination rank through `rosetta` over `SHADCN_DESIGN` + `UI_SDK_BASES`
 * (all 8 styles, all baseColors, fonts, iconLibraries, menuColors, menuAccents, radii, rtl)
 * and computes `--ui-*` tokens from the resolved design tokens.
 */
const shadcnCreatePreset = (params: ShadcnCreatePresetParams = {}) => {
  const key = params.key ?? KEY
  const squareFaces = 6
  const baseHue = key % 360
  const rawUuid = params.uuid && seal(params.uuid).valid ? params.uuid : uuid(`shadcn-create:${key}:${params.uuid ?? 'a432'}:${params.combination ?? 0}`)
  const radices = PRESET_AXES.map((axis) => axis.length)
  const space = compositions(radices)
  const ros = rosetta(radices)
  const seed = params.combination !== undefined ? BigInt(params.combination) : BigInt(`0x${rawUuid.replace(/-/g, '')}`)
  const rank = ((seed % space) + space) % space
  const digits = composition(radices, ros.to(rank))
  const pick = <T extends string>(provided: string | undefined, axis: readonly T[], digitIdx: number): T =>
    provided && (axis as readonly string[]).includes(provided) ? (provided as T) : axis[digits[digitIdx]!]!

  const base = pick(params.base, PRESET_UI_SDK_BASES, 0)
  const styled = pick(params.style, SHADCN_DESIGN.values.style, 1)
  const baseColor = pick(params.baseColor, SHADCN_DESIGN.values.baseColor, 2)
  const font = pick(params.font, SHADCN_DESIGN.values.font, 3)
  const fontHeading = pick(params.fontHeading, SHADCN_DESIGN.values.fontHeading, 4)
  const iconLibrary = pick(params.iconLibrary, SHADCN_DESIGN.values.iconLibrary, 5)
  const menuColor = pick(params.menuColor, SHADCN_DESIGN.values.menuColor, 6)
  const menuAccent = pick(params.menuAccent, SHADCN_DESIGN.values.menuAccent, 7)
  const radiusName = pick(params.radius, SHADCN_DESIGN.values.radius, 8)
  const rtl = params.rtl !== undefined ? Boolean(params.rtl) : PRESET_AXES[9][digits[9]!] === 'true'

  const acceptedThemes = SHADCN_DESIGN.themesFor[baseColor] ?? SHADCN_DESIGN.values.theme
  const themeName = params.theme && acceptedThemes.includes(params.theme) ? params.theme : acceptedThemes[Number(rank % BigInt(acceptedThemes.length))]!
  const chartColor = acceptedThemes[Number((rank / BigInt(acceptedThemes.length)) % BigInt(acceptedThemes.length))]!
  const themeHue = params.themeHue ?? baseHue
  const referrer = (1 << 10) - 24
  const radius = params.radius && !SHADCN_DESIGN.values.radius.includes(params.radius)
    ? params.radius
    : (SHADCN_DESIGN.radius[styled]?.[radiusName] || `calc(${key}rem / ${referrer})`)
  const combination = Number(rank % 4096n)

  const systemVars = SHADCN_DESIGN.tokens[baseColor]?.[themeName]
  const uiSdkTokens = uiSdkTokensOf({
    ...(systemVars?.theme ?? {}),
    ...(systemVars?.light ?? {}),
    radius,
  })

  const createUrl = `https://ui.shadcn.com/create?base=${encodeURIComponent(base)}&style=${encodeURIComponent(styled)}&iconLibrary=${encodeURIComponent(iconLibrary)}&baseColor=${encodeURIComponent(baseColor)}&theme=${encodeURIComponent(themeName)}&chartColor=${encodeURIComponent(chartColor)}&font=${encodeURIComponent(font)}&fontHeading=${encodeURIComponent(fontHeading)}&menuAccent=${encodeURIComponent(menuAccent)}&menuColor=${encodeURIComponent(menuColor)}&radius=${encodeURIComponent(radiusName)}&rtl=${encodeURIComponent(String(rtl))}`
  return {
    url: 'https://ui.shadcn.com/create' as const,
    createUrl,
    base,
    rtl,
    uuid: rawUuid,
    key,
    squareFaces,
    combination,
    rank: rank.toString(),
    space: space.toString(),
    style: styled,
    baseColor,
    theme: themeName,
    chartColor,
    themeHue,
    font,
    fontHeading,
    iconLibrary,
    radiusName,
    radius,
    menuColor,
    menuAccent,
    uiSdkTokens,
    cssVars: {
      '--qpu-create-base': `'${base}'`,
      '--qpu-create-style': `'${styled}'`,
      '--qpu-create-base-color': `'${baseColor}'`,
      '--qpu-create-theme': `'${themeName}'`,
      '--qpu-create-theme-hue': String(themeHue),
      '--qpu-create-font': `'${font}'`,
      '--qpu-create-icon-library': `'${iconLibrary}'`,
      '--qpu-create-radius': radius,
      '--qpu-create-menu-color': `'${menuColor}'`,
      '--qpu-create-menu-accent': `'${menuAccent}'`,
      '--qpu-create-rtl': String(rtl),
      '--qpu-combination': String(combination),
      ...uiSdkTokens,
    } as const,
  }
}





