/-! # Qpu.General.Prose.ScriptsSite
The prose of `src/scripts/site.ts`. Each definition is one sentence, read in TypeScript by its name from prose-index.ts;
`⟦n⟧` marks where the nth computed value goes. -/

namespace Prose

def scriptsSite_s2 : String := "description: \"The QPU pages and MCP catalogue, written by Lean and served beside /api/mcp\""

def scriptsSite_proofs1 : String := "The theorems below are stated in Lean 4 and were accepted by its kernel, each with the axioms it rests on; the page carries them as schema.org microdata an MCP client reads."

def scriptsSite_cnsa3Draft : String := "⟦0⟧/⟦1⟧ coin patches (⟦2⟧/⟦3⟧ CNSA 2.0 hazards · ⟦4⟧b Grover · ⟦5⟧q coins; Nist.cnsa3_patches_all_cnsa2_spec_hazards)"

def scriptsSite_cnsa3Audit : String := "⟦0⟧/⟦1⟧ patches verified · ⟦2⟧ residual CNSA 2.0 vulns · disclosure ⟦3⟧ (Nist.cnsa3_verified_clean_of_cnsa2_vulns)"

def scriptsSite_nistVectors : String := "⟦0⟧ pinned files · ⟦1⟧/⟦2⟧ hashes · ⟦3⟧ HMAC · ⟦4⟧ cross-mode · ⟦5⟧ legacy Lean tcIds (Nist.nist_acvp_approved_hashes_complete)"

def scriptsSite_fips140_3 : String := "⟦0⟧/⟦1⟧ ISO 19790 areas · ⟦2⟧ CAST/KAT · ⟦3⟧ PCT · SP 800-90A/B DRBG & RCT/APT · SP 800-208 NV counter · labReady=⟦4⟧ · cmvpValidated=⟦5⟧ (Nist.fips140_3_security_areas_complete)"

def scriptsSite_labTools : String := "⟦0⟧/⟦1⟧ lab disciplines · ⟦2⟧ Antigravity suites · ⟦3⟧ products mapped · allProductsServeLabTools=⟦4⟧ (Nist.lab_disciplines_complete)"

end Prose
