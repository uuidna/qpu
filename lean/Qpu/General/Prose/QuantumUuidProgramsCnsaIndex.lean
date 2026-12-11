/-! # Qpu.General.Prose.QuantumUuidProgramsCnsaIndex
The prose of `src/quantum/uuid/programs/cnsa/index.ts`. Each definition is one sentence, read in TypeScript by its name from prose-index.ts;
`⟦n⟧` marks where the nth computed value goes. -/

namespace Prose

def quantumUuidProgramsCnsaIndex_s1 : String := "⟦0⟧ CNSA 2.0 and FIPS compliance suites, each run against its standard and a NIST known-answer vector, verified and content-addressed. Each case is sealed as its own UUID, the whole batch logged in one RFC 6962 Merkle tree and receipted by an ML-DSA-87 signature; verifying one leaf against the tree head beats recomputing it (verify_beats_recompute_by_magnitudes), and every verdict is computed from its proof receipt, nothing ignored (textbook_physical_evidence)."
def quantumUuidProgramsCnsaIndex_s2 : String := "a CNSA 2.0 FIPS suite was not verified against its known-answer vector, or the batch was not receipted and logged (textbook_physical_evidence)"

end Prose
