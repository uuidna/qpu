/-! # Qpu.General.Prose.QuantumProcessingSlhDsa
The prose of `src/quantum/uuid/programs/4/3/a/3/9/a/e/6/index.ts`, SLH-DSA (FIPS 205) computed natively. Each definition is one sentence, read in
TypeScript by its name from prose-index.ts; `⟦n⟧` marks where the nth computed value goes. -/

namespace Prose

def quantumProcessingSlhDsa_length : String := "⟦0⟧ must be ⟦1⟧ bytes (textbook_pqc_standards_three)"
def quantumProcessingSlhDsa_context : String := "an SLH-DSA context must be at most 255 bytes, not ⟦0⟧ (textbook_pqc_standards_three)"
def quantumProcessingSlhDsa_preHash : String := "⟦0⟧ is not one of the twelve pre-hashes HashSLH-DSA admits (textbook_pqc_standards_three)"
def quantumProcessingSlhDsa_deterministic : String := "deterministic signing takes no random: its opt_rand is PK.seed (textbook_pqc_standards_three)"
def quantumProcessingSlhDsa_acvp : String := "SLH-DSA keygen from SK.seed, SK.prf and PK.seed gives every ACVP key pair, and signs every ACVP sigGen case byte for byte, for all twelve sets (textbook_pqc_standards_three)"

end Prose
