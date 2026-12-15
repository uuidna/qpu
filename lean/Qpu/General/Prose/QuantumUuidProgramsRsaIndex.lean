/-! # Qpu.General.Prose.QuantumUuidProgramsRsaIndex
The prose of `src/quantum/uuid/programs/rsa/index.ts`. Each definition is one sentence, read in TypeScript by its name from prose-index.ts;
`⟦n⟧` marks where the nth computed value goes. -/

namespace Prose

def quantumUuidProgramsRsaIndex_s1 : String := "⟦0⟧ RSA programs. The thousand-bit integer is generated with its primes, factored, and the factors are those primes. Each other case is its own program and checks the same way. The next step rotates the program one place. The handle and the tail stay."
def quantumUuidProgramsRsaIndex_s2 : String := "an RSA program did not factor the integer it was created with"

def quantumUuidProgramsRsaIndex_nsa : String := "The NSA on 2026-12-03 advised the owners of National Security Systems and their vendors to immediately accelerate the transition to post-quantum cryptography, because a quantum computer that runs the Shor algorithm breaks RSA, Diffie-Hellman and elliptic-curve cryptography (textbook_shor_reduction)."
def quantumUuidProgramsRsaIndex_threat : String := "Encrypted traffic captured today is kept to be decrypted once that computer exists, the harvest-now-decrypt-later risk, so any key agreement that still rests on RSA or on elliptic curves is already exposed (textbook_shor_reduction)."
def quantumUuidProgramsRsaIndex_migrate : String := "Move key agreement to ML-KEM (FIPS 203) and signatures to ML-DSA (FIPS 204), the NIST post-quantum standards that this unit already computes at its pqc door (textbook_pqc_standards_three)."
def quantumUuidProgramsRsaIndex_cirg : String := "The Cryptography Incident Review Group advises keeping the migration moving, choosing the highest security level each application supports, preferring hybrids built on different mathematical foundations, and designing crypto-agile systems (textbook_pqc_standards_three)."

end Prose
