/-! # Qpu.General.Prose.QuantumProcessingHashes
The prose of `src/quantum/uuid/programs/9/e/8/6/7/0/6/8/index.ts`, the native hashes and AES-GCM, and of its ACVP lanes. Each definition is one
sentence, read in TypeScript by its name from prose-index.ts; `⟦n⟧` marks where the nth computed value goes. -/

namespace Prose

def quantumProcessingHashes_unhex : String := "a hex string has an even number of hex digits, each 0-9 or a-f; this one does not (textbook_hash_bits)"
def quantumProcessingHashes_streamDone : String := "a SHA-512 stream is finished once digested: it takes no more bytes and gives no second digest (textbook_hash_bits)"
def quantumProcessingHashes_bitLength : String := "a bit length is a whole number no larger than eight bits for each byte of the message (textbook_aead_sizes)"
def quantumProcessingHashes_aesKey : String := "an AES key is 16, 24 or 32 bytes (AES-128, AES-192, AES-256), not ⟦0⟧ (textbook_aead_sizes)"
def quantumProcessingHashes_gcmIv : String := "a GCM IV is at least one byte (textbook_aead_sizes)"
def quantumProcessingHashes_gcmTag : String := "a GCM tag is 16, 15, 14, 13, 12, 8 or 4 bytes, as NIST SP 800-38D admits, not ⟦0⟧ (textbook_aead_sizes)"
def quantumProcessingHashes_ldt : String := "⟦0⟧ LDT tcId ⟦1⟧: ⟦2⟧ GiB streams to the ACVP digest (textbook_aead_sizes)"

end Prose
