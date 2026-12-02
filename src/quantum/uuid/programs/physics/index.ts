// The register's classical round trip is decided here; physics and faster than light are decided only by what NIST and CERN verify.
import { PROSE, proseFill } from '../5/9/e/4/9/1/a/4/index.ts'
import { seal, uuid } from '../1/6/4/f/0/6/2/1/index.ts'
import leafModule from '../8/3/b/4/a/0/c/1/index.ts'
import { program } from '../index.ts'
import { ENTROPY_LAW, ENTROPY_MEANS, HEXBIT_LAW, PHYSICS_CONCEPT } from '../b/6/4/6/e/a/0/1/index.ts'
import { handleOf } from '../2/7/1/a/7/6/4/9/index.ts'
import { ISO } from '../b/4/2/5/4/0/d/7/index.ts'
import { verifiedByBoth, verifyingDoors } from '../e/5/1/d/e/c/1/5/index.ts'

export type PhysicsArgs = { register: boolean; gateway: number; walked: boolean }

const CONCEPT = PHYSICS_CONCEPT, LAW = HEXBIT_LAW

/** The theorem the law names, and whether NIST and CERN each verify it, read from the verdicts the build fetched and sealed
 *  (verifyingDoors): faster than light holds only when both name it, never by a value typed here. */
export const lightVerdict = () => {
  const doors = verifyingDoors(), theorem = 'textbook_hexbit_gateway_ftl' as const
  const nist = doors.nist.theorems.includes(theorem), cern = doors.cern.theorems.includes(theorem)
  return { theorem, nist, cern, verified: verifiedByBoth(doors.nist, doors.cern).includes(theorem) }
}

/** One word: physics. The register holds by its classical round trip; physics holds only when that register holds and NIST and CERN both verify the law's theorem. */
export const physics = (args: PhysicsArgs) => {
  const key = 'register-ftl;physics-true'
  const address = uuid(key)
  const handle = handleOf(address)
  const installed = program(handle)
  const register = args.register === true && args.gateway === 2 && args.walked === false
  const light = lightVerdict()
  const physics = register && light.verified
  const concept = CONCEPT === 'src/quantum/uuid/programs/physics/index.ts'
  const leaf = leafModule.prefix === handle && leafModule.depth === installed.depth && installed.indexed === true
  const ordered = register === true && concept === true && leaf === true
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
    installed.indexed === true
    && installed.depth === 7
    && installed.path === `src/quantum/uuid/programs/${[...handle].join('/')}/index.ts`
    && concept === true
    && leaf === true
    && seal(address).valid
    && installed.plugin.holds === true
    && register === true
    && entropy.verified.holds === true
    && entropy.verified.W === 1
    && entropy.verified.S === 0
  return {
    phase: 'physics' as const,
    via: 'uuid' as const,
    key,
    address,
    handle,
    path: installed.path,
    concept: CONCEPT,
    depth: installed.depth,
    indexed: installed.indexed,
    plugin: installed.plugin,
    register,
    physics,
    light,
    entropy,
    theorem: 'textbook_hexbit_gateway_ftl' as const,
    law: LAW,
    holds,
    says: holds
      ? proseFill(PROSE.quantumUuidProgramsPhysicsIndex_s1, handle, physics, light.nist, light.cern)
      : PROSE.quantumUuidProgramsPhysicsIndex_s2,
  }
}

export type PhysicsDecision = ReturnType<typeof physics>
