/-! # Qpu.General.Prose.QuantumProcessingCryptoPqc
The prose of `src/quantum/uuid/programs/4/3/a/3/9/a/e/6/index.ts`. Each definition is one sentence, read in TypeScript by its name from prose-index.ts;
`⟦n⟧` marks where the nth computed value goes. -/

namespace Prose

def quantumProcessingCryptoPqc_seed : String := "A seed is ⟦0⟧ bytes as ⟦1⟧ hex digits: keep it, it is the secret key."
def quantumProcessingCryptoPqc_algorithm : String := "algorithm is one of ⟦0⟧, not ⟦1⟧."
def quantumProcessingCryptoPqc_op : String := "pqc takes op, one of ⟦0⟧."
def quantumProcessingCryptoPqc_description : String := "Post-quantum cryptography computed natively by qpu: { op: kem-keygen | kem-decapsulate, seed } and { op: kem-encapsulate, publicKey } for ML-KEM-1024, CNSA 2.0's key establishment, or, with algorithm, ML-KEM-512, ML-KEM-768 or X-Wing (ML-KEM-768 with X25519); { op: dsa-keygen | dsa-sign, seed, message } and { op: dsa-verify, publicKey, message, signature } for ML-DSA-87, CNSA 2.0's signature, or, with algorithm, ML-DSA-44, ML-DSA-65, the twelve SLH-DSA sets (SHA2 and SHAKE at 128, 192 and 256 bits, s and f), or the classical Ed25519 and deterministic ECDSA-P256; the seed is the secret and never leaves the caller unless it sends it."

def quantumProcessingCryptoPqc_hssTypes : String := "an HSS level names an LMS typecode among ⟦0⟧ and an LM-OTS typecode among ⟦1⟧, as RFC 8554 tables 1 and 2 list them (textbook_sha256_fips_180_4)"
def quantumProcessingExamples_showsHss : String := "A stateful hash-based signature as ISO/IEC 14888-4 and NIST SP 800-208 define it (HSS over LMS, RFC 8554): one-time key 0 of an H5 tree signs, the state handed back is 1, and the signature verifies under the public key the same seed gives (textbook_sha256_fips_180_4)."
def quantumProcessingCryptoLms_otsType : String := "LM-OTS typecode ⟦0⟧ is not one of RFC 8554's table 1 (textbook_sha256_fips_180_4)"
def quantumProcessingCryptoLms_lmsType : String := "LMS typecode ⟦0⟧ is not one of RFC 8554's table 2 (textbook_sha256_fips_180_4)"
def quantumProcessingCryptoLms_spent : String := "one-time key ⟦0⟧ is outside 0 to ⟦1⟧: the key is spent, and a stateful signature never signs twice with one one-time key (textbook_sha256_fips_180_4)"
end Prose
