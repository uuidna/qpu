/-! # Qpu.General.Prose.QuantumProcessingMlDsa
The prose of `src/quantum/uuid/programs/4/3/a/3/9/a/e/6/index.ts`, ML-DSA (FIPS 204) computed natively. Each definition is one sentence, read in
TypeScript by its name from prose-index.ts; `⟦n⟧` marks where the nth computed value goes. -/

namespace Prose

def quantumProcessingMlDsa_length : String := "⟦0⟧ must be ⟦1⟧ bytes (textbook_ml_dsa_fips_204)"
def quantumProcessingMlDsa_context : String := "an ML-DSA context must be at most 255 bytes, not ⟦0⟧ (textbook_ml_dsa_fips_204)"
def quantumProcessingMlDsa_preHash : String := "⟦0⟧ is not one of the twelve pre-hashes HashML-DSA admits (textbook_ml_dsa_fips_204)"
def quantumProcessingMlDsa_deterministic : String := "deterministic signing takes no random: its rnd is 32 zero bytes (textbook_ml_dsa_fips_204)"

end Prose
