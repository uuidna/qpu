/-! # Qpu.General.Prose.QuantumProcessingEcdsa
The prose of `src/quantum/uuid/programs/4/3/a/3/9/a/e/6/index.ts`, ECDSA (FIPS 186-5, SP 800-186, SP 800-106) computed natively. Each definition is one sentence, read in
TypeScript by its name from prose-index.ts; `⟦n⟧` marks where the nth computed value goes. -/

namespace Prose

def quantumProcessingEcdsa_hash : String := "⟦0⟧ is not one of the approved hashes ECDSA signs through (textbook_sha256_fips_180_4, textbook_sha3_fips_202)"
def quantumProcessingEcdsa_scalar : String := "⟦0⟧ must be an integer from 1 to n − 1, n the order of the base point (textbook_now_within_validity)"
def quantumProcessingEcdsa_deterministic : String := "deterministic ECDSA derives k from d and the digest by HMAC_DRBG (RFC 6979), so it takes no k, and ⟦0⟧ has no HMAC to derive it with (textbook_now_within_validity, textbook_sha256_fips_180_4)"
def quantumProcessingEcdsa_randomValue : String := "an SP 800-106 random value is 80 to 1024 bits and no longer than the bytes given, not ⟦0⟧ bits (textbook_now_within_validity, textbook_aead_sizes)"

end Prose
