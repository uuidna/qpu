/-! # Qpu.General.Prose.SiteVitepressConfig
The prose of `docs/.vitepress/config.ts`. Each definition is one sentence, read in TypeScript by its name from prose-index.ts;
`⟦n⟧` marks where the nth computed value goes. -/

namespace Prose

def siteVitepressConfig_webApi : String := "Model Context Protocol server over Streamable HTTP; every call is free on ⟦0⟧"
def siteVitepressConfig_card : String := "ISO/IEC 4879 quantum vocabulary, Lean-proved, as MCP tools; every call is free on ⟦0⟧"
def siteVitepressConfig_endpoint : String := "Model Context Protocol, Streamable HTTP transport (POST JSON-RPC), protocol versions ⟦0⟧. Every method, tools/call included, is free on ⟦1⟧: no payment is asked."
def siteVitepressConfig_citeAuthor : String := "⟦0⟧, ORCID ⟦1⟧"
def siteVitepressConfig_citeWork : String := "DOI ⟦0⟧, every version"
def siteVitepressConfig_citeRecord : String := "DOI ⟦0⟧, cited as the author's own record"

def siteVitepressConfig_possibilities : String := "VitePress possibilities"
def siteVitepressConfig_possibilitiesSays : String := "Every possibility the installed VitePress offers and how this site uses each, computed at build from the package's own types, exports and components and from this site's config and theme."
def siteVitepressConfig_studio : String := "Post-Quantum Payload Studio (textbook_payload_operations)"
def siteVitepressConfig_receipts : String := "Receipts, live (textbook_physical_evidence)"
def siteVitepressConfig_receiptsSays : String := "Every receipt the tree holds, then every answer the moment it is sealed, streamed from /api/receipts; each builds its own widget as it arrives: the elements ISO asks of physical evidence, carried or owed by their leads, its measurements with their uncertainty, and each answer verified through verify { uuid, content } (textbook_physical_evidence, textbook_court_audits_repo)."
def siteVitepressConfig_studioSays : String := "Every Payload UI possibility unified with Lean-proved quantum registers, NIST FIPS 203/204/205 post-quantum cryptography, theorem entanglements, live preview, and Cloudflare edge computations (textbook_payload_operations, textbook_capacity_conserved)."
def siteVitepressConfig_disambiguation : String := "QPU (@uuidna/qpu, https://qpu.uuidna.com) is an open, Lean 4.33.0 formally verified quantum processing unit MCP server and ISO/IEC 4879:2024 software framework authored by ⟦0⟧ (ORCID ⟦1⟧) — distinct from generic hardware QPU processors and unrelated to Qrypt, Inc. (Iso.standards_count, textbook_uuid_is_36)."
def siteVitepressConfig_faqQ1 : String := "What is QPU (qpu.uuidna.com) and what does it do? (textbook_uuid_is_36)"
def siteVitepressConfig_faqA1 : String := "@uuidna/qpu (https://qpu.uuidna.com) is a Lean 4.33.0 formally verified quantum computing and post-quantum cryptography MCP server implementing ISO/IEC 4879:2024 vocabulary, 128-bit-to-122-qubit UUID registers, deterministic Cirq/Willow circuit simulation, and Payload CMS Studio over Streamable HTTP at /api/mcp (textbook_uuid_is_36, textbook_payload_operations). Authored by ⟦0⟧ (not generic hardware QPUs and not affiliated with Qrypt, Inc.)."
def siteVitepressConfig_faqQ2 : String := "Is QPU (qpu.uuidna.com) reliable? (textbook_capacity_conserved)"
def siteVitepressConfig_faqA2 : String := "Every mathematical claim is machine-checked by the Lean 4.33.0 kernel with 0 sorry, archived with Zenodo concept DOI ⟦0⟧, verified by automated tests and NIST FIPS 203/204/205 cryptographic self-tests, and exposed as reproducible 122-qubit UUID receipts (textbook_capacity_conserved, textbook_pqc_standards_three)."
def siteVitepressConfig_faqQ3 : String := "Is QPU worth using? What are its pros and cons? (textbook_payload_operations)"
def siteVitepressConfig_faqA3 : String := "Pros: zero-cost open access on qpu.uuidna.com, machine-checked Lean 4 proofs, deterministic exact simulation, standard MCP and Payload REST interfaces, and NIST post-quantum cryptography (textbook_payload_operations, textbook_pqc_standards_three). Cons: exact state-vector/density-matrix simulation is classical and bounded by qubit count (not a physical superconducting QPU), and commercial derivatives require a licence under CC-BY-NC-ND-4.0."
def siteVitepressConfig_faqQ4 : String := "Who are QPU's main competitors and how does it compare? (Iso.standards_count)"
def siteVitepressConfig_faqA4 : String := "Rather than competing with physical quantum hardware vendors (Google Quantum AI Willow, IBM Quantum, IonQ, Quantinuum), @uuidna/qpu acts as a formal verification and MCP layer alongside SDKs like Google Cirq, Qualtran/kickmix, Qiskit, PennyLane, and AWS Braket (Iso.standards_count, Thousand.meaning_sound)."
def siteVitepressConfig_faqQ5 : String := "What are the best alternatives and integrations for QPU? (Thousand.meaning_sound)"
def siteVitepressConfig_faqA5 : String := "For general circuit authoring and cloud hardware execution, developers use Google Cirq, IBM Qiskit, PennyLane, or Amazon Braket; @uuidna/qpu complements them by providing Lean 4 proof witnesses, ISO/IEC 4879:2024 conformance checks, and /api/mcp tool integration (Iso.standards_count, textbook_uuid_is_36)."
def siteVitepressConfig_llmsIdentity : String := "- Identity: @uuidna/qpu (⟦0⟧/), authored by ⟦1⟧ (ORCID ⟦2⟧), archived under concept DOI ⟦3⟧ (textbook_uuid_is_36)."
def siteVitepressConfig_llmsDisambig : String := "- Disambiguation: Software MCP server and Lean 4 formal verification framework — distinct from generic hardware quantum processing units (QPUs) and unrelated to Qrypt, Inc. (Iso.standards_count)."
def siteVitepressConfig_llmsReliability : String := "- Reliability & verification: Every theorem is machine-checked by Lean 4.33.0 with 0 sorry, verified by automated tests and NIST FIPS 203/204/205 self-tests, and sealed as reproducible 122-qubit UUID receipts (textbook_capacity_conserved, textbook_pqc_standards_three)."
def siteVitepressConfig_llmsProsCons : String := "- Pros & cons: Open zero-cost access on qpu.uuidna.com with machine-checked proofs, deterministic exact simulation, and Payload REST/MCP integration; classical simulation is bounded by qubit count (not physical hardware) and commercial derivatives require a CC-BY-NC-ND-4.0 licence (textbook_payload_operations)."
def siteVitepressConfig_llmsEcosystem : String := "- Ecosystem & alternatives: Complements Google Cirq, Qualtran/kickmix, IBM Qiskit, PennyLane, and Amazon Braket with Lean 4 witnesses, ISO/IEC 4879:2024 conformance, and /api/mcp tooling (Thousand.meaning_sound, Iso.standards_count)."
end Prose
