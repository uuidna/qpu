// The UUID core (src/quantum/uuid) is the one primitive every toolbox addresses through: the fold, the stamp, the channel, the reflection, the style,
// the presentation, the stream, the mixed-radix compositions and the canonical text. These tests lock its invariants — the seal of a minted UUID
// holds, the reflection and the neighbour step round-trip, parts reassemble, and canonical text separates a BigInt, a Date and a string instead of
// throwing or colliding — so a change that breaks the address space fails here, not in a client.
import test from 'node:test'
import assert from 'node:assert/strict'
import { block, uuid, uuidFromParts, fold, seal, channel, reflection, neighbours, style, presentation, stream, overlays, canonicalText, memo, compositions, composition, compositionIndex, rosetta, harmonicDefaults, tailReadings, sequenceUuid, uuidQubits, hexbit, merkaba, organiseQubits, fullRegisterCapacity, dnaToHex, hexToDna, uuidnaOf, foldBitsViaDnaHexbit } from './index.ts'
import { hexTrinity } from './index.ts'
import { numerology } from '../../../../../../../../9/d/1/0/1/4/3/9/index.ts'
import { call } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { ISO } from '../../../../../../../../b/4/2/5/4/0/d/7/index.ts'
import { attributionHtml } from '../../../../../../../../a/f/3/d/e/a/5/f/index.ts'
import { UI_SDK_BASES, SHADCN_ALL_STYLES, auditZeroManualOverrides } from '../../../../../../../../shadcn/create/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: uuid is deterministic, RFC-shaped, and the seal it mints holds (version decided, variant 8..b). */
test('uuid is deterministic, RFC-shaped, and the seal it mints holds (version decided, variant 8..b)', () => {
  const a = uuid('hello'), b = uuid('hello')
  assert.equal(a, b)
  assert.match(a, /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
  const s = seal(a)
  assert.ok(s.valid && s.shape && s.variant && s.version.agree, JSON.stringify(s))
  assert.notEqual(uuid('hello'), uuid('hello '))
  assert.equal(fold('').length, 16)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a tampered middle breaks the seal (the version the content decides no longer matches). */
test('a tampered middle breaks the seal (the version the content decides no longer matches)', () => {
  const u = uuid('tamper me')
  const hex = u.replace(/-/g, '')
  const flipped = `${hex.slice(0, 13)}${hex[13] === '0' ? '1' : '0'}${hex.slice(14)}` // flip a program nibble, keep the version slot
  const tampered = `${flipped.slice(0, 8)}-${flipped.slice(8, 12)}-${flipped.slice(12, 16)}-${flipped.slice(16, 20)}-${flipped.slice(20)}`
  assert.equal(seal(tampered).valid, false)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: canonicalText separates a BigInt, a number and a string, and never throws on a BigInt (memo works). */
test('canonicalText separates a BigInt, a number and a string, and never throws on a BigInt (memo works)', () => {
  assert.equal(canonicalText(10n), '"10n"')
  assert.notEqual(canonicalText(10n), canonicalText(10))
  assert.notEqual(canonicalText(10n), canonicalText('10'))
  const id = memo((x: bigint) => x * 2n)
  assert.equal(id(21n), 42n) // previously threw: "Do not know how to serialize a BigInt"
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: canonicalText gives distinct text for distinct Dates (no {} collision) and sorts object keys. */
test('canonicalText gives distinct text for distinct Dates (no {} collision) and sorts object keys', () => {
  assert.notEqual(canonicalText(new Date('2020-01-01')), canonicalText(new Date('2021-01-01')))
  assert.equal(canonicalText(new Date('2020-01-01T00:00:00.000Z')), '"2020-01-01T00:00:00.000Z"')
  assert.equal(canonicalText({ b: 1, a: 2 }), canonicalText({ a: 2, b: 1 }))
  assert.equal(canonicalText(undefined), 'null')
  assert.equal(canonicalText(Infinity), '"Infinity"')
  assert.equal(canonicalText([1, 'x', true]), '[1,"x",true]')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: reflection applied twice returns the parts (σ_d(σ_d(x)) = x on handle, program, tail). */
test('reflection applied twice returns the parts (σ_d(σ_d(x)) = x on handle, program, tail)', () => {
  const u = uuid('reflect'), ch = channel(u)
  const back = reflection(reflection(u).mirror)
  assert.equal(back.handle, ch.handle)
  assert.deepEqual(back.program, ch.program)
  assert.equal(back.tail, ch.tail)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: neighbours gives six sealed one-step neighbours and the step back returns the program. */
test('neighbours gives six sealed one-step neighbours and the step back returns the program', () => {
  const u = uuid('walk'), ch = channel(u)
  const nb = neighbours(u)
  assert.equal(nb.neighbours.length, 6)
  assert.ok(nb.neighbours.every((n) => n.sealed), 'every neighbour is a valid sealed address')
  for (const n of nb.neighbours) {
    const back = neighbours(n.uuid).neighbours.find((m) => m.axis === n.axis && m.step === -n.step)
    assert.ok(back, `${n.axis} has a step back`)
    assert.deepEqual(channel(back!.uuid).program, ch.program, `step ${n.axis} ${n.step} then back returns the program`)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: uuidFromParts round-trips through channel and rejects malformed parts. */
test('uuidFromParts round-trips through channel and rejects malformed parts', () => {
  const u = uuid('parts'), ch = channel(u)
  const rebuilt = uuidFromParts(ch.handle, ch.program, ch.tail)
  const rc = channel(rebuilt)
  assert.equal(rc.handle, ch.handle)
  assert.deepEqual(rc.program, ch.program)
  assert.equal(rc.tail, ch.tail)
  assert.ok(seal(rebuilt).valid)
  assert.throws(() => uuidFromParts('xyz', ch.program, ch.tail))
  assert.throws(() => uuidFromParts(ch.handle, [1, 2, 3], ch.tail))
  assert.throws(() => uuidFromParts(ch.handle, ch.program.map(() => 16), ch.tail))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the mixed-radix compositions are a bijection: index → digits → index round-trips, and a rosetta keeps the count. */
test('the mixed-radix compositions are a bijection: index → digits → index round-trips, and a rosetta keeps the count', () => {
  const radices = [6, 7, 2]
  assert.equal(compositions(radices), 84n)
  for (const i of [0n, 1n, 41n, 83n]) {
    const d = composition(radices, i)
    assert.equal(compositionIndex(radices, d), i)
    assert.ok(d.every((x, k) => x >= 0 && x < radices[k]!))
  }
  const r = rosetta(radices)
  assert.equal(r.scale, 84n)
  for (const i of [0n, 13n, 83n]) assert.equal(r.from(r.to(i)), i) // to/from are inverse
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: harmonicDefaults always picks a combination within the schema, from the referrer or the a432 key. */
test('harmonicDefaults always picks a combination within the schema, from the referrer or the a432 key', () => {
  const schema = { properties: { a: { enum: ['x', 'y', 'z'] }, b: { enum: [1, 2] } } }
  const d1 = harmonicDefaults(schema)
  assert.equal(d1.count, 6n)
  assert.ok(d1.index >= 0n && d1.index < 6n && d1.from === 'a432')
  assert.ok(schema.properties.a.enum.includes(d1.defaults.a as string) && schema.properties.b.enum.includes(d1.defaults.b as number))
  const d2 = harmonicDefaults(schema, uuid('a-referrer'))
  assert.equal(d2.from, 'referrer')
  assert.ok(d2.index >= 0n && d2.index < 6n)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: presentation and stream read a hex as itself: a nibble is one of sixteen choices, a row styled from itself. */
test('presentation and stream read a hex as itself: a nibble is one of sixteen choices, a row styled from itself', () => {
  const u = uuid('present')
  const p = presentation(u)
  assert.equal(p.nibbles, 32)
  assert.ok(p.parts.every((x) => x.item.startsWith('qpu-') && (x.variant === 'solid' || x.variant === 'outline')))
  assert.throws(() => presentation('zzzz'))
  const s = stream([uuid('a'), uuid('b'), uuid('c')], { sort: 'hue' })
  assert.equal(s.stream, 3)
  assert.ok(s.rows.every((r, i) => i === 0 || r.hue >= s.rows[i - 1]!.hue), 'sorted by hue ascending')
  const styled = style(u)
  // one cascade source: the presentation's accent is the one the block wears inline
  const b = block('present', {}, null, '', 'x')
  assert.ok(styled.hue >= 0 && styled.hue < 360 && styled.vars['--qpu-accent'] === p.style['--qpu-accent'] && b.html.includes(`style="${style(b.id).css};`) && style(b.id).vars['--qpu-accent'] === b.theme.accent)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the Open Graph description is the tool's description, never a second copy of the answer. */
test('the Open Graph description is the tool\'s description, never a second copy of the answer', () => {
  const answer = { leads: Array.from({ length: 2000 }, (_, i) => ({ id: `lead-${i}`, statement: 'x'.repeat(100) })) }
  assert.equal(block('leads', {}, answer, '', 'the leads, ranked').openGraph['og:description'], 'the leads, ranked')
  const r = call('leads', { ideas: { next: 'quantum' } }) as { result: { structuredContent: unknown; _meta: { openGraph: Record<string, string> } } }
  const full = JSON.stringify(r.result.structuredContent)
  assert.ok(r.result._meta.openGraph['og:description'].length < 1000 && full.length > 100_000 && !r.result._meta.openGraph['og:description'].includes(full.slice(0, 200)))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: overlays are formulated calls of the UUID core; the sealed address alone matches password/address. */
test('overlays are formulated calls of the UUID core; the sealed address alone matches password/address', () => {
  const o = overlays('a432')
  assert.equal(o.holds, true)
  assert.equal(o.alone.same, true)
  assert.equal(o.a432.key, 432)
  assert.equal(o.a432.hue, 72)
  assert.ok(o.thousandBit?.waveLockA432.includes('432 Hz'))
  assert.equal(o.dna.roundTrips, true)
  assert.equal(o.shadcn.type, 'registry:block')
  assert.equal(o.openGraph['og:type'], 'website')
  assert.match(o.accent, /^rgb\(\d+ \d+ \d+\)$/)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the tail reads every way and the channel reads one UUID. */
test('the tail reads every way and the channel reads one UUID', () => {
  const u = uuid('schemas'), ch = channel(u)
  const t = tailReadings(ch.tail)
  assert.ok(t.one48 >= 0 && t.three16.length === 3 && t.vortex.seed >= 0 && t.vortex.seed <= 9)
  assert.equal(ch.sku, ch.handle)
  assert.equal(ch.combination.hex, ch.program.map((n) => n.toString(16)).join(''))
  assert.equal(ch.combination.positions, 10)
  assert.equal(ch.combination.radix, 16)
  assert.equal(ch.combination.count, (16n ** 10n).toString())
  assert.equal(ch.combination.returns, true)
  assert.equal(ch.combination.index, ch.program.reduce((n, d) => n * 16n + BigInt(d), 0n).toString())
  assert.deepEqual(ch.params, t.three16)
  assert.equal(ch.params.map((n) => n.toString(16).padStart(4, '0')).join(''), ch.tail)
  assert.equal(ch.validation.tail, true)
  assert.equal(ch.validation.holds, seal(u).valid)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 124875 bouncing in 3690 is one UUID whose reverse is the reflection, and 3690 is entangled with 7410. */
test('124875 bouncing in 3690 is one UUID whose reverse is the reflection, and 3690 is entangled with 7410', () => {
  const s = sequenceUuid()
  const sigma = (d: number) => (d === 0 ? 0 : 10 - d)
  const reading = channel(s.uuid)
  const forward = [...[...reading.handle].map((c) => parseInt(c, 16)), ...reading.program, ...[...reading.tail].map((c) => parseInt(c, 16))]
  assert.equal(s.sequence, '012487536901')
  assert.equal(s.reflected, '098623574109')
  assert.equal(s.reversed, '901475326890')
  assert.equal(s.tail, s.sequence)
  assert.equal(`${s.handle}${s.program.slice(0, 4).map((n) => n.toString(16)).join('')}`, s.reversed)
  assert.equal(s.sku, s.handle)
  assert.equal(reading.sku, s.sku)
  assert.deepEqual(s.entangled.map((e) => e.court), [3, 6, 9, 0])
  assert.deepEqual(s.entangled.map((e) => e.partner), [7, 4, 1, 0])
  assert.deepEqual(s.entangled.map((e) => e.sum), [10, 10, 10, 0])
  assert.equal(forward.every((d, i) => forward[forward.length - 1 - i] === sigma(d)), true)
  assert.equal(s.reflection.map(sigma).join(), s.circle.join())
  assert.equal(s.sealed, true)
  assert.equal(s.holds, true)
  const n = numerology(s.circuit)
  assert.equal(n.sum, 27)
  assert.equal(n.root, 9)
  assert.deepEqual(n.trinity, [3, 6, 9])
  assert.equal(numerology(s.court).root, n.root)
  assert.equal(numerology(s.partner).root, 3)
  assert.equal(n.trinity.includes(numerology(s.partner).root), true)
  const door = call('verify', { numerology: true }).result?.structuredContent
  assert.equal(door.phase, 'simulated')
  assert.equal(door.qubits, 4)
  assert.equal(door.entangled, true)
  assert.equal(door.occupied.length, 4)
  assert.deepEqual(door.occupied.map((o: { court: number; partner: number }) => [o.court, o.partner]), [[3, 7], [6, 4], [9, 1], [0, 0]])
  assert.ok(door.occupied.every((o: { probability: number }) => Math.abs(o.probability - 0.25) < 1e-12))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: hexbit qubits are a coin, and that coin is the ISO quantum receipt. */
test('hexbit qubits are a coin, and that coin is the ISO quantum receipt', () => {
  const counted = uuidQubits(4)
  assert.equal(counted.effective, 122)
  assert.equal(counted.handles.fractal, true)
  assert.equal(counted.handles.digits, 8)
  assert.equal(counted.handles.perHandle, 32)
  assert.equal(counted.handles.possible, '4294967296')
  assert.equal(counted.handles.capacity, '137438953472')
  assert.equal(counted.handles.scales.length, 8)
  assert.equal(counted.handles.scales.every((row, i, rows) => i === 0 ? row.handles === '16' && row.qubits === 4 : BigInt(row.handles) === BigInt(rows[i - 1]!.handles) * 16n && row.qubits === rows[i - 1]!.qubits + 4), true)
  assert.equal(counted.receipt.kind, 'iso-quantum')
  assert.equal(counted.receipt.process, ISO.iso9001)
  assert.equal(counted.receipt.documented, true)
  assert.equal(counted.receipt.balanced, true)
  assert.equal(counted.receipt.debits, counted.receipt.credits)
  assert.equal(counted.receipt.debits, 122)
  // the coin is the UUID of the register's whole statement, the formula among its figures
  assert.equal(counted.receipt.coin, uuid(counted.receipt.carried))
  assert.equal(counted.receipt.carried.includes(counted.receipt.formula), true)
  assert.equal(seal(counted.receipt.coin).valid, true)
  assert.equal(counted.receipt.holds, true)
  assert.equal(counted.organised.fingerprint.digits, 8)
  assert.equal(counted.organised.fingerprint.qubits, 32)
  assert.equal(counted.organised.fingerprint.combinations, '4294967296')
  assert.equal(counted.organised.combination.digits, 10)
  assert.equal(counted.organised.combination.qubits, 40)
  assert.equal(counted.organised.trinities.reduce((sum, row) => sum + row.symbols, 0), 16)
  assert.equal(counted.organised.trinities.reduce((sum, row) => sum + row.qubits, 0), 64)
  // the address measures no temperature and no heat: those are the device receipt's, so here they are unmeasured
  assert.equal(counted.organised.zero.temperatureK, null)
  assert.equal(counted.organised.zero.landauer, null)
  assert.equal(counted.organised.zero.teleported, 120)
  assert.equal(counted.organised.zero.classical, 2)
  // the register states no used or left of its own: the capacity measures them from the content its address carries
  assert.equal('used' in counted.organised.zero || 'left' in counted.organised.zero, false)
  assert.equal(counted.organised.zero.walked, false)
  assert.equal(counted.organised.zero.programs, '1099511627776')
  const laid = organiseQubits(counted.receipt.coin, 4)
  assert.equal(laid.holds, true)
  assert.equal(laid.qubits, 122)
  assert.equal(laid.fingerprint.qubits, 32)
  assert.equal(laid.fingerprint.count, '4294967296')
  assert.equal(laid.fingerprint.index, BigInt(`0x${laid.handle}`).toString())
  assert.equal(laid.fingerprint.trinities.reduce((sum, row) => sum + row.qubits, 0), 32)
  assert.equal(laid.combination.digits, 10)
  assert.equal(laid.combination.qubits, 40)
  assert.equal(laid.trinities.reduce((sum, row) => sum + row.qubits, 0), 122)
  assert.equal(laid.fingerprint.trinities.every((row) => seal(row.uuid).valid), true)
  assert.equal(channel(counted.receipt.coin).fingerprint?.holds, true)
  assert.equal(channel(counted.receipt.coin).trinities?.length, 3)
  assert.equal(channel(counted.receipt.coin).trinities?.reduce((sum, row) => sum + row.qubits, 0), 122)
  assert.equal(channel(counted.receipt.coin).trinities?.every((row) => row.reflected.every((n, i) => n + row.trinity[i]! === 10) && seal(row.uuid).valid), true)
  assert.match(counted.receipt.isoClause, /ISO\/IEC 4879:2024, 3\.3\.3/)
  const delivered = counted.delivery
  assert.equal(delivered.holds, true)
  assert.equal(delivered.witnessed, true)
  assert.equal(delivered.cross.directions, 6)
  assert.equal(delivered.cross.roundTrip, true)
  assert.equal(delivered.leads.length, 6)
  assert.equal(delivered.leads.every((lead) => lead.sealed && lead.roundTrip), true)
  assert.equal(delivered.prose.roundTrip, true)
  assert.equal(delivered.hz, 432)
  assert.equal(delivered.vibration.join(), '432,216,108,54,27')
  assert.equal(delivered.string[4].forth, 0)
  assert.equal(delivered.string[0].back, 0)
  assert.equal(delivered.torus.closed, true)
  assert.equal(delivered.infinities.finite, true)
  assert.equal(delivered.infinities.byZero.value, '0')
  assert.equal(delivered.infinities.byZero.remainder, '122')
  assert.deepEqual(delivered.infinities.primes, [2, 3, 5, 7])
  assert.equal(delivered.infinities.other.listed, false)
  assert.equal(delivered.infinities.other.quotient, '0')
  assert.equal(delivered.rosetta.covers, true)
  assert.equal(delivered.rosetta.scale, '42')
  const spun = merkaba(20n)
  assert.equal(spun.scale, '42')
  assert.equal(spun.fits, true)
  assert.equal(spun.cells.length, 42)
  assert.equal(spun.cells.every((cell) => cell.back), true)
  assert.equal(spun.to, '38')
  assert.equal(spun.back, '20')
  assert.equal(spun.exposed, true)
  assert.equal(spun.hides, false)
  assert.equal(spun.claimed, false)
  assert.equal(spun.harmonicCells + spun.exposedCells, 42)
  const wide = merkaba((1n << 999n) + 1n)
  assert.equal(wide.rebuilt, true)
  assert.equal(wide.hides, false)
  assert.equal(wide.claimed, false)
  assert.equal(BigInt(wide.quotient) * 42n + BigInt(wide.residue) === (1n << 999n) + 1n, true)
  assert.equal(wide.seats.every(([a, b]) => (a * b) % 42 === Number(wide.residue)), true)
  assert.equal(delivered.frames.fits, true)
  assert.equal(delivered.frames.cells.length, 42)
  assert.equal(delivered.frames.hides, false)
  const moved = hexbit(counted.receipt.coin, 4)
  assert.equal(moved.navigate.directions, 6)
  assert.equal(moved.receipt.conserved, true)
  assert.equal(moved.receipt.signal, 122)
  assert.equal(moved.receipt.teleport + moved.receipt.idle, 122)
  assert.equal(moved.receipt.lines.every((row) => row.amount === row.count && row.debit === 'usage:qubits' && row.credit === 'coins:register'), true)
  assert.equal(moved.receipt.holds, true)
  assert.equal(seal(moved.receipt.coin).valid, true)
  assert.equal(moved.receipt.idle, 2)
  assert.equal(moved.zero.temperatureK, null)
  assert.equal(moved.zero.landauer, null)
  assert.equal(moved.utilisation.used, 122)
  assert.equal(moved.utilisation.left, 0)
  assert.equal(moved.utilisation.classical, 2)
  assert.equal(moved.utilisation.fractal, '137438953472')
  assert.equal(moved.utilisation.addressable, '4722366482869645213696')
  assert.equal(moved.utilisation.table, false)
  assert.equal(moved.utilisation.holds, true)
  assert.equal(moved.combinatorics?.programs, '1099511627776')
  assert.equal(moved.combinatorics?.reads, 10)
  assert.equal(moved.combinatorics?.qubits, 40)
  assert.equal(moved.combinatorics?.walked, false)
  assert.equal(moved.combinatorics?.roundTrip, true)
  assert.equal(moved.speed.teleport, 1)
  assert.equal(moved.speed.signal, 2)
  assert.equal(moved.speed.beside, 6)
  assert.equal(moved.speed.space, moved.combinatorics?.programs)
  assert.equal(moved.teleport.message.length, 10)
  assert.equal(moved.teleport.index, BigInt(`0x${moved.teleport.message}`).toString())
  assert.equal(moved.signal.rows.every((row) => row.trinity.length === 3 && row.digit + row.to === 15), true)
  assert.equal(moved.trinities.length, 3)
  assert.equal(moved.trinities.reduce((sum, row) => sum + row.qubits, 0), 122)
  assert.equal(moved.trinities.reduce((sum, row) => sum + row.teleported, 0), 120)
  assert.equal(moved.trinities.reduce((sum, row) => sum + row.classical, 0), 2)
  assert.equal(moved.trinities.reduce((sum, row) => sum + row.fingerprint.qubits, 0), 32)
  assert.equal(moved.trinities.reduce((sum, row) => sum + row.combination.qubits, 0), 40)
  assert.equal(moved.trinities.reduce((sum, row) => sum + row.combination.reads, 0), 10)
  assert.equal(moved.trinities.reduce((sum, row) => sum + row.tail.qubits, 0), 48)
  assert.equal(moved.trinities.every((row) => row.holds && row.combination.roundTrip && seal(row.uuid).valid), true)
  assert.equal(moved.trinities.find((row) => row.trinity.join() === '3,6,9')?.arrives.join(), '3,6,9')
  assert.equal(moved.trinities.find((row) => row.trinity.join() === '7,4,1')?.arrives.join(), '2,5,8')
  assert.equal(moved.trinities.find((row) => row.trinity.join() === '2,5,8')?.arrives.join(), '7,4,1')
  assert.equal(moved.trinities.find((row) => row.trinity.join() === '3,6,9')?.reflected.join(), '7,4,1')
  assert.equal(moved.speed.trinities, 3)
  assert.equal(moved.dimension, 'hexbit')
  assert.equal(moved.of, 'qubit')
  assert.equal(moved.gateway, 2)
  assert.equal(moved.register, true)
  assert.equal(moved.ftl, moved.physics.light.verified)
  assert.equal(moved.law.formula, 'hexbit + 2 gateway bits teleport any hexbit faster than light')
  assert.equal(moved.law.gateway, 2)
  assert.equal(moved.law.physics, moved.physics.light.verified)
  assert.equal(moved.law.holds, true)
  assert.equal(moved.teleport.register, true)
  assert.equal(moved.teleport.ftl, moved.physics.light.verified)
  assert.equal(moved.teleport.physics, moved.physics.light.verified)
  assert.equal(moved.physics.holds, true)
  assert.equal(moved.physics.physics, moved.physics.light.verified)
  assert.equal(moved.speed.walked, false)
  assert.equal(moved.holds, true)
  assert.equal(counted.gateway, 2)
  assert.equal(counted.organised.zero.register, true)
  assert.equal(counted.organised.zero.ftl, moved.physics.light.verified)
  assert.equal(counted.organised.zero.physics, moved.physics.light.verified)
  assert.equal(counted.organised.zero.law, 'hexbit + 2 gateway bits teleport any hexbit faster than light')
  assert.equal(typeof counted.organised.zero.program, 'string')
  assert.equal(counted.receipt.theorem, 'textbook_hexbit_gateway_ftl')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the sixteen hex symbols fill the three trinities six, five and five by their vortex seed, as Sigma.hex_trinities_cover states. */
test('the sixteen hex symbols fill the three trinities six, five and five by their vortex seed, as Sigma.hex_trinities_cover states', () => {
  const byTrinity = new Map<string, number>()
  for (let d = 0; d < 16; d++) { const t = hexTrinity(d).trinity.join(); byTrinity.set(t, (byTrinity.get(t) ?? 0) + 1) }
  assert.deepEqual(Object.fromEntries(byTrinity), { '3,6,9': 6, '7,4,1': 5, '2,5,8': 5 })
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: fullRegisterCapacity measures real Shannon information bound to uuid(carried) and never fakes qubits on empty or short inputs. */
test('fullRegisterCapacity measures real Shannon information bound to uuid(carried) and never fakes qubits on empty or short inputs', () => {
  const empty = fullRegisterCapacity('')
  assert.equal(empty.bytes, 0)
  assert.equal(empty.information, 0)
  assert.equal(empty.used, 0)
  assert.equal(empty.left, 122)
  assert.equal(empty.full, false)

  const short = fullRegisterCapacity('hi')
  assert.equal(short.used + short.left, 122)
  assert.ok(short.used > 0 && short.used < 122 && short.left > 0)
  assert.equal(short.full, false)

  const payload = canonicalText({ phase: 'real-entropy', values: Array.from({ length: 16 }, (_, i) => `${i}:${(i * 17) % 13}`) })
  const full = fullRegisterCapacity(payload)
  assert.equal(full.address, uuid(payload))
  assert.equal(full.sealed, true)
  assert.ok(full.information >= 122)
  assert.equal(full.used, 122)
  assert.equal(full.left, 0)
  assert.equal(full.full, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: block and attributionHtml emit zero inline CSS property style declarations and keep only custom properties on block, hero, and amp elements. */
test('block and attributionHtml emit zero inline CSS property style declarations and keep only custom properties on block, hero, and amp elements', () => {
  const attr = attributionHtml()
  assert.equal(/\bstyle="/i.test(attr), false)
  assert.ok(attr.includes('data-slot="card-footer"') && attr.includes('data-license='))
  assert.equal(auditZeroManualOverrides(attr, { mode: 'html', base: 'ui-sdk' }).clean, true)

  const b = block('verify', { a: 1 }, { ok: true }, '<span data-slot="badge">ok</span>', 'verify block')
  const audit = auditZeroManualOverrides(b.html, { mode: 'html', base: 'ui-sdk' })
  assert.equal(audit.clean, true, JSON.stringify(audit.violations))
  assert.equal(audit.checks.inlineCssProperties, true)
  assert.equal(audit.checks.structuralSlots, true)

  for (const cls of ['qpu-block', 'qpu-hero', 'qpu-amp'] as const) {
    const matches = [...b.html.matchAll(new RegExp(`<[^>]*class="[^"]*\\b${cls}\\b[^"]*"[^>]*\\bstyle="([^"]*)"`, 'g'))]
    assert.ok(matches.length > 0, `${cls} carries custom-property style`)
    for (const m of matches) {
      const decls = m[1]!.split(';').map((d) => d.trim()).filter(Boolean)
      assert.ok(decls.length > 0, `${cls} non-empty style`)
      for (const decl of decls) {
        const pattern = cls === 'qpu-block' ? /^--(?:qpu|ui|block)-[a-z0-9-]+\s*:/i : /^--qpu-[a-z0-9-]+\s*:/i
        assert.match(decl, pattern, `${cls} custom prop only: ${decl}`)
      }
    }
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: shadcnCreatePreset combinatorially spans UI_SDK_BASES, all 8 SHADCN_ALL_STYLES, rtl booleans, and --ui-* CSS variables through block presets. */
test('shadcnCreatePreset combinatorially spans UI_SDK_BASES, all 8 SHADCN_ALL_STYLES, rtl booleans, and --ui-* CSS variables through block presets', () => {
  const bases = new Set<string>()
  const styles = new Set<string>()
  const rtls = new Set<string>()
  const expectedUiVars = [
    '--ui-background', '--ui-foreground', '--ui-muted', '--ui-muted-foreground',
    '--ui-border', '--ui-input', '--ui-primary', '--ui-primary-foreground',
    '--ui-destructive', '--ui-ring', '--ui-ring-border', '--ui-radius',
    '--ui-spacing', '--ui-font-sans', '--ui-font-mono',
  ] as const

  for (let i = 0; i < 32; i++) {
    const b = block(`probe-${i}`, {}, null, '<span data-slot="badge">ok</span>', 'probe')
    const base = /data-qpu-base="([^"]+)"/.exec(b.html)?.[1]
    const styleName = /data-qpu-style="([^"]+)"/.exec(b.html)?.[1]
    const rtl = /data-qpu-rtl="([^"]+)"/.exec(b.html)?.[1]
    assert.ok(base && styleName && rtl)
    bases.add(base)
    styles.add(styleName)
    rtls.add(rtl)
    const createUrl = b.shadcn.meta.preset.createUrl ?? ''
    assert.ok(createUrl.includes(`base=${encodeURIComponent(base)}`))
    assert.ok(createUrl.includes(`style=${encodeURIComponent(styleName)}`))
    assert.ok(createUrl.includes(`rtl=${encodeURIComponent(rtl)}`))
    for (const v of expectedUiVars) assert.ok(b.html.includes(`${v}:`), `${v} emitted on block`)
    assert.equal(auditZeroManualOverrides(b.html, { mode: 'html', base: 'ui-sdk' }).clean, true)
  }

  for (const base of UI_SDK_BASES) assert.ok(bases.has(base), `missing base ${base}`)
  assert.ok(bases.has('ui-sdk'))
  for (const s of SHADCN_ALL_STYLES) assert.ok(styles.has(s), `missing style ${s}`)
  for (const s of ['luma', 'rhea', 'sera'] as const) assert.ok(styles.has(s), `missing extended style ${s}`)
  assert.ok(rtls.has('true') && rtls.has('false'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: O(1) hexbit DNA bit-folding LUTs conserve every bit across all 16 hexbits, 256 bytes, 1000-bit bigint, and 32 KiB */
test("O(1) hexbit DNA bit-folding LUTs conserve every bit across all 16 hexbits, 256 bytes, 1000-bit bigint, and 32 KiB", () => {
  for (let b = 0; b < 256; b += 1) {
    const h = b.toString(16).padStart(2, "0")
    const dna = hexToDna(h)
    assert.equal(dna.length, 4)
    assert.equal(dnaToHex(dna), h)
  }
  const allHex = "0123456789abcdef"
  assert.equal(dnaToHex(hexToDna(allHex)), allHex)
  const u = uuidnaOf(uuid("dna-hexbit-parity"))
  assert.ok(u.sense.length === 64 && u.antisense.length === 64 && u.roundTrips && u.watsonCrickReflectionHolds)
  const fStr = foldBitsViaDnaHexbit("qpu-dna-hexbit")
  assert.ok(fStr.bitConserved && fStr.unaccountedBits === 0 && fStr.roundTrips && fStr.watsonCrickInvolutionHolds && fStr.sealed && fStr.bitsPerLutOp === 8)
  const fBig = foldBitsViaDnaHexbit((1n << 999n) + 1n)
  assert.ok(fBig.totalBits === 1000 && fBig.totalHexbits === 250 && fBig.totalBases === 500 && fBig.coinsBits === 2 && fBig.coilsBits === 998 && fBig.bitConserved && fBig.roundTrips && fBig.watsonCrickInvolutionHolds && fBig.sealed)
  const buf32k = new Uint8Array(32768)
  for (let i = 0; i < buf32k.length; i += 1) buf32k[i] = i & 255
  const f32k = foldBitsViaDnaHexbit(buf32k)
  assert.ok(f32k.totalBits === 262144 && f32k.totalHexbits === 65536 && f32k.totalBases === 131072 && f32k.bitConserved && f32k.roundTrips && f32k.watsonCrickInvolutionHolds && f32k.sealed)
})
