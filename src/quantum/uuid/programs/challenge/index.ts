// Challenge physics and laws. Soft gates fail; the register survives by its round trip, and physics only as NIST and CERN verify it.
import { PROSE, proseFill } from '../5/9/e/4/9/1/a/4/index.ts'
import { seal, uuid } from '../1/6/4/f/0/6/2/1/index.ts'
import leafModule from '../8/3/b/4/a/0/c/1/index.ts'
import { hexbit, uuidQubits, handleOf } from '../2/7/1/a/7/6/4/9/index.ts'
import { program, quantumNeighbours } from '../index.ts'
import { lightVerdict, physics } from '../physics/index.ts'
import { ENTROPY_LAW, ENTROPY_MEANS, HEXBIT_LAW, PHYSICS_CONCEPT } from '../b/6/4/6/e/a/0/1/index.ts'
import { ISO } from '../b/4/2/5/4/0/d/7/index.ts'

const CONCEPT = PHYSICS_CONCEPT, LAW = HEXBIT_LAW

/** One word: challenge. Adversarial pressure on physics and the hexbit law. */
export const challenge = () => {
  const key = 'challenge;physics;laws'
  const address = uuid(key)
  const handle = handleOf(address)
  const installed = program(handle)

  const light = lightVerdict().verified
  const adversarial = [
    { name: 'register-ok' as const, args: { register: true, gateway: 2, walked: false } },
    { name: 'register-false' as const, args: { register: false, gateway: 2, walked: false } },
    { name: 'gateway-1' as const, args: { register: true, gateway: 1, walked: false } },
    { name: 'walked' as const, args: { register: true, gateway: 2, walked: true } },
    { name: 'gateway-0' as const, args: { register: true, gateway: 0, walked: false } },
  ].map((row) => {
    const decided = physics(row.args)
    // what each case must decide, from its arguments alone: the register round-trips only with two gateway bits and no walk
    const register = row.args.register && row.args.gateway === 2 && !row.args.walked
    const alias = decided.physics === (decided.register && decided.light.verified)
    const match =
      decided.register === register
      && decided.physics === (register && light)
      && decided.holds === register
      && alias === true
    return { name: row.name, register: decided.register, physics: decided.physics, holds: decided.holds, alias, match }
  })

  const proven = physics({ register: true, gateway: 2, walked: false })
  const hexLeaf = proven.path
  // the concept's path is the physics program's to hold: its verdict names the concept it checked, and this challenge names the same one
  const concept = proven.concept === CONCEPT && proven.holds === true
  const leaf = leafModule.prefix === proven.handle && leafModule.depth === proven.depth && proven.indexed === true
  const pathGate = concept && leaf && proven.path === hexLeaf && proven.holds === true && proven.register === true

  const cold = uuidQubits(4).organised.zero
  const zeroViaProgram =
    cold.register === true
    && cold.ftl === proven.physics
    && cold.physics === proven.physics
    && cold.law === LAW
    && typeof cold.program === 'string'
    && cold.program === proven.handle
    && cold.walked === false

  const moved = hexbit(uuid('challenge-physics-law'), 4)
  const lawGate =
    moved.law.formula === LAW
    && moved.law.holds === true
    && moved.law.physics === moved.physics.physics
    && moved.law.program.holds === true
    && moved.register === true
    && moved.ftl === moved.physics.physics
    && moved.physics.holds === true
    && moved.physics.register === true
    && moved.receipt.theorem === 'textbook_hexbit_gateway_ftl'
    && moved.holds === true

  // the physics leaf's register address: each of its 6 neighbours steps back to it (textbook_neighbour_step)
  const around = quantumNeighbours(proven.handle)
  const stepped = around.holds && around.neighbours.length === around.of && around.neighbours.every((row) => row.back)

  const ordered = adversarial.every((row) => row.match) && pathGate && zeroViaProgram && lawGate && stepped
  const entropy = {
    law: ENTROPY_LAW,
    dictionary: ENTROPY_MEANS,
    verified: {
      standard: ISO.iso80000_5,
      definition: 'S = k ln W' as const,
      W: ordered ? 1 : 2,
      S: ordered ? 0 : Math.LN2,
      holds: ordered,
    },
  }

  const holds =
    seal(address).valid
    && installed.indexed === true
    && installed.depth === 7
    && installed.plugin.holds === true
    && adversarial.length === 5
    && adversarial.every((row) => row.match)
    && pathGate
    && zeroViaProgram
    && lawGate
    && stepped
    && entropy.verified.holds === true
    && entropy.verified.W === 1
    && entropy.verified.S === 0

  return {
    phase: 'challenge' as const,
    via: 'uuid' as const,
    key,
    address,
    handle,
    theorem: 'textbook_hexbit_gateway_ftl' as const,
    law: LAW,
    physics: {
      handle: proven.handle,
      address: proven.address,
      concept: CONCEPT,
      leaf: hexLeaf,
      conceptExists: concept,
      leafExists: leaf,
      register: proven.register,
      physics: proven.physics,
      holds: proven.holds,
    },
    adversarial,
    zero: { ftl: cold.ftl, physics: cold.physics, law: cold.law, program: cold.program, viaProgram: zeroViaProgram },
    hexbit: { ftl: moved.ftl, law: moved.law.holds, physics: moved.physics.physics, holds: moved.holds, gate: lawGate },
    neighbours: { handle: proven.handle, theorem: around.theorem, of: around.of, back: around.neighbours.filter((row) => row.back).length, stepped },
    entropy,
    holds,
    says: holds
      ? proseFill(PROSE.quantumUuidProgramsChallengeIndex_s1, handle, around.of)
      : proseFill(PROSE.quantumUuidProgramsChallengeIndex_s2, handle),
  }
}
