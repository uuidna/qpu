/-! # Qpu.General.Prose.QuantumProcessingMlKem
The prose of `src/quantum/uuid/programs/4/3/a/3/9/a/e/6/index.ts`, ML-KEM (FIPS 203) computed natively. Each definition is one sentence, read in
TypeScript by its name from prose-index.ts; `⟦n⟧` marks where the nth computed value goes. -/

namespace Prose

def quantumProcessingMlKem_length : String := "⟦0⟧ must be ⟦1⟧ bytes (textbook_pqc_standards_three)"
def quantumProcessingMlKem_modulus : String := "publicKey fails the FIPS 203 modulus check: a coefficient is at or above q = 3329 (textbook_pqc_standards_three)"
def quantumProcessingMlKem_hash : String := "secretKey fails the FIPS 203 hash check: the H(ek) it stores is not the hash of the ek it stores (textbook_pqc_standards_three)"

end Prose
