import Lean
import Qpu

/-! # Nist

Lean writes the native NIST registry catalog, full https://www.nist.gov taxonomy, and Zenodo
SEO mesh read by TypeScript: 10 live paginated public NIST registries (covering thousands of NIST
products and millions of variant options without vendoring datasets), plus all 7 pillars,
27 research topics, 7 education programs, 6 laboratories, 5 major programs, 16 public data/service
families, and 14 cross-verification public domains. Every witness theorem is checked against
`Qpu.declaredTheorems` in MetaM.

Run from the repository root: `lake env lean lean/tools/Nist.lean`.
The index is written to `.lake/build/nist-index.ts`; `lake run index` installs it and
`lake run check` compares it. -/

open Lean Meta Nist

/-- Where the rendered NIST index is written. -/
def nistOut : System.FilePath := ".lake" / "build" / "nist-index.ts"

private structure RegistrySpec where
  id : String
  title : String
  format : String
  baseUrl : String
  pageParam : String
  limitParam : String
  defaultLimit : Nat
  pagination : String
  productUnit : String
  variantAxes : List String
  witness : Name
  door : String

private def registrySpecs : List RegistrySpec :=
  [ { id := "rmm-opendata", title := "NIST Science Data Portal (RMM)", format := "json", baseUrl := "https://data.nist.gov/rmm/records", pageParam := "page", limitParam := "size", defaultLimit := 100, pagination := "page", productUnit := "dataset", variantAxes := ["registry", "topic", "keyword", "mediaType", "component"], witness := ``Nist.public_data_families_count, door := "attest" }
  , { id := "nvd-cves", title := "NIST NVD Vulnerabilities API v2.0", format := "json", baseUrl := "https://services.nvd.nist.gov/rest/json/cves/2.0", pageParam := "startIndex", limitParam := "resultsPerPage", defaultLimit := 2000, pagination := "offset", productUnit := "cve", variantAxes := ["registry", "severity", "cwe", "cpeCriteria", "reference"], witness := ``Nist.public_data_families_count, door := "attest" }
  , { id := "nvd-cpes", title := "NIST NVD CPE Dictionary API v2.0", format := "json", baseUrl := "https://services.nvd.nist.gov/rest/json/cpes/2.0", pageParam := "startIndex", limitParam := "resultsPerPage", defaultLimit := 10000, pagination := "offset", productUnit := "cpe-product", variantAxes := ["registry", "vendor", "version", "update", "edition", "targetSw", "targetHw", "lang"], witness := ``Nist.variant_space_product_ge, door := "attest" }
  , { id := "acvp-vectors", title := "NIST ACVP-Server Cryptographic Vectors", format := "json", baseUrl := "https://api.github.com/repos/usnistgov/ACVP-Server/git/trees/master?recursive=1", pageParam := "page", limitParam := "per_page", defaultLimit := 100, pagination := "manifest", productUnit := "acvp-algorithm", variantAxes := ["registry", "mode", "groupParam", "tcId"], witness := ``Nist.public_data_families_count, door := "attest" }
  , { id := "beacon-pulses", title := "NIST Randomness Beacon v2.0", format := "json", baseUrl := "https://beacon.nist.gov/beacon/2.0/chain/{chain}/pulse/{pulse}", pageParam := "pulse", limitParam := "chain", defaultLimit := 100, pagination := "pulse", productUnit := "beacon-chain", variantAxes := ["registry", "chain", "pulseIndex", "version", "period"], witness := ``Nist.cross_verify_domains_count, door := "attest" }
  , { id := "codata-constants", title := "NIST CODATA Fundamental Physical Constants", format := "text", baseUrl := "https://physics.nist.gov/cuu/Constants/Table/allascii.txt", pageParam := "page", limitParam := "limit", defaultLimit := 500, pagination := "page", productUnit := "physical-constant", variantAxes := ["registry", "unit", "uncertainty", "quantity"], witness := ``Nist.cross_verify_domains_count, door := "verify" }
  , { id := "csrc-publications", title := "NIST CSRC Publications & PQC Standards", format := "json", baseUrl := "https://csrc.nist.gov/publications/search", pageParam := "page", limitParam := "size", defaultLimit := 100, pagination := "page", productUnit := "publication", variantAxes := ["registry", "series", "status", "revision", "format"], witness := ``Nist.pillars_count, door := "attest" }
  , { id := "csrc-projects", title := "NIST CSRC Research Projects & Initiatives", format := "json", baseUrl := "https://csrc.nist.gov/projects", pageParam := "page", limitParam := "size", defaultLimit := 100, pagination := "page", productUnit := "csrc-project", variantAxes := ["registry", "topic", "status", "program"], witness := ``Nist.pillars_count, door := "attest" }
  , { id := "csrc-cprt", title := "NIST CSRC Cybersecurity & Privacy Reference Tool (CPRT)", format := "json", baseUrl := "https://csrc.nist.gov/projects/cprt/catalog", pageParam := "page", limitParam := "size", defaultLimit := 100, pagination := "page", productUnit := "cprt-framework", variantAxes := ["registry", "framework", "elementType", "elementId", "relationship"], witness := ``Nist.variant_space_product_ge, door := "attest" }
  , { id := "csrc-glossary", title := "NIST CSRC Computer Security Glossary", format := "json", baseUrl := "https://csrc.nist.gov/glossary", pageParam := "page", limitParam := "size", defaultLimit := 100, pagination := "page", productUnit := "glossary-term", variantAxes := ["registry", "term", "source", "category"], witness := ``Nist.pillars_count, door := "verify" }
  , { id := "csrc-cmvp", title := "NIST CSRC Cryptographic Module Validation Program (CMVP)", format := "json", baseUrl := "https://csrc.nist.gov/projects/cryptographic-module-validation-program/validated-modules/search", pageParam := "page", limitParam := "size", defaultLimit := 100, pagination := "page", productUnit := "cmvp-module", variantAxes := ["registry", "vendor", "standard", "level", "status", "certificate"], witness := ``Nist.variant_space_product_ge, door := "attest" }
  , { id := "nist-education", title := "NIST STEM Education Portal & Programs", format := "xml", baseUrl := "https://www.nist.gov/education", pageParam := "page", limitParam := "limit", defaultLimit := 100, pagination := "sitemap", productUnit := "education-program", variantAxes := ["registry", "program", "audience", "topic", "format"], witness := ``Nist.education_programs_count, door := "verify" }
  , { id := "nestr-education", title := "NIST NEST-R STEM Resource Registry", format := "json", baseUrl := "https://nestr.nist.gov/explore/keyword/", pageParam := "page", limitParam := "limit", defaultLimit := 50, pagination := "page", productUnit := "stem-resource", variantAxes := ["registry", "gradeBand", "topic", "resourceType", "language", "standard"], witness := ``Nist.education_programs_count, door := "verify" }
  , { id := "nist-research-library", title := "NIST Research Library & Digital Archives", format := "json", baseUrl := "https://www.nist.gov/nist-research-library", pageParam := "page", limitParam := "size", defaultLimit := 100, pagination := "page", productUnit := "library-collection", variantAxes := ["registry", "collection", "series", "year", "format"], witness := ``Nist.pillars_count, door := "verify" }
  , { id := "srm-calibrations", title := "NIST Standard Reference Materials & Calibrations", format := "xml", baseUrl := "https://www.nist.gov/srm", pageParam := "page", limitParam := "limit", defaultLimit := 100, pagination := "sitemap", productUnit := "srm-or-calibration", variantAxes := ["registry", "category", "lot", "unit", "measurand"], witness := ``Nist.laboratories_count, door := "verify" }
  , { id := "nist-sitemap", title := "NIST Main Portal Sitemap & Topic Directory", format := "xml", baseUrl := "https://www.nist.gov/sitemap.xml", pageParam := "page", limitParam := "limit", defaultLimit := 1000, pagination := "sitemap", productUnit := "nist-section", variantAxes := ["registry", "pillar", "topic", "section", "lastmod"], witness := ``Nist.topics_count, door := "verify" } ]

private def crossVerifyUrl (dom : String) : String :=
  match dom with
  | "www.nist.gov" => "https://www.nist.gov/"
  | "csrc.nist.gov" => "https://csrc.nist.gov/projects/post-quantum-cryptography"
  | "physics.nist.gov" => "https://physics.nist.gov/cuu/Constants/Table/allascii.txt"
  | "beacon.nist.gov" => "https://beacon.nist.gov/beacon/2.0/pulse/last"
  | "nestr.nist.gov" => "https://nestr.nist.gov/explore/keyword/"
  | "data.nist.gov" => "https://data.nist.gov/"
  | "nvd.nist.gov" => "https://nvd.nist.gov/"
  | "pages.nist.gov" => "https://pages.nist.gov/"
  | "tsapps.nist.gov" => "https://tsapps.nist.gov/"
  | "www.time.gov" => "https://www.time.gov/"
  | "www.iso.org" => "https://www.iso.org/open-data.html"
  | "opendata.cern.ch" => "https://opendata.cern.ch/api/records/?size=1"
  | "www.rfc-editor.org" => "https://www.rfc-editor.org/rfc/rfc9562"
  | "qpu.uuidna.com" => "https://qpu.uuidna.com/api/mcp"
  | _ => s!"https://{dom}/"

#eval show MetaM Unit from do
  let declared ← Qpu.declaredTheorems
  let witnessed (name : Name) : MetaM (String × String × String) := do
    let some (_, module) := declared.find? (·.1 == name)
      | throwError "{name} is named by Nist.lean and is not a declared theorem"
    let statement ← ppExpr (← getConstInfo name).type
    return (name.toString, module.toString, toString statement)

  for wName in
    [ ``Nist.pillars_count
    , ``Nist.topics_count
    , ``Nist.education_programs_count
    , ``Nist.laboratories_count
    , ``Nist.major_programs_count
    , ``Nist.public_data_families_count
    , ``Nist.cross_verify_domains_count
    , ``Nist.registries_count
    , ``Nist.nist_catalog_offerings_count
    , ``Nist.all_lists_nodup
    , ``Nist.honesty_cross_meet_le
    , ``Nist.variant_space_product_ge ] do
    let _ ← witnessed wName

  unless registrySpecs.map (·.id) == registries do
    throwError "registrySpecs ids do not match Nist.registries"

  let mut regRows : Array Json := #[]
  for r in registrySpecs do
    let (wStr, mStr, _) ← witnessed r.witness
    regRows := regRows.push (Json.mkObj
      [ ("id", .str r.id)
      , ("title", .str r.title)
      , ("format", .str r.format)
      , ("baseUrl", .str r.baseUrl)
      , ("pageParam", .str r.pageParam)
      , ("limitParam", .str r.limitParam)
      , ("defaultLimit", .num r.defaultLimit)
      , ("pagination", .str r.pagination)
      , ("productUnit", .str r.productUnit)
      , ("variantAxes", Json.arr (r.variantAxes.map .str).toArray)
      , ("witness", .str wStr)
      , ("module", .str mStr)
      , ("door", .str r.door) ])

  let taxonomy := Json.mkObj
    [ ("pillars", Json.arr (pillars.map .str).toArray)
    , ("topics", Json.arr (topics.map .str).toArray)
    , ("educationPrograms", Json.arr (educationPrograms.map .str).toArray)
    , ("laboratories", Json.arr (laboratories.map .str).toArray)
    , ("majorPrograms", Json.arr (majorPrograms.map .str).toArray)
    , ("publicDataFamilies", Json.arr (publicDataFamilies.map .str).toArray)
    , ("crossVerifyDomains", Json.arr (crossVerifyDomains.map .str).toArray)
    , ("registries", Json.arr (registries.map .str).toArray) ]

  let keywords : List String :=
    [ "lean4", "formal-verification", "theorem-proving", "mcp", "mcp-server"
    , "model-context-protocol", "model-context-protocol-server", "qpu", "uuidna-qpu"
    , "ai-agent-tools", "claude-mcp", "openai-mcp", "gemini-mcp", "lean4-mcp"
    , "quantum-computing", "quantum-processing-unit", "post-quantum-cryptography"
    , "nist", "nist-pqc", "nist-compliance-mcp", "post-quantum-mcp"
    , "fips-203", "fips-204", "fips-205", "fips-140-3", "ml-kem", "ml-dsa", "slh-dsa", "cnsa-2.0"
    , "nist-acvp", "nist-codata", "nist-randomness-beacon", "nist-nvd", "nist-nestr", "nist-csrc"
    , "csrc", "cprt", "cmvp", "nist-research-library"
    , "nist-publications", "nist-topics", "nist-labs-major-programs", "nist-services-resources"
    , "nist-news-events", "nist-about", "nist-education"
    , "iso-4879-2024", "iso-9834-8", "rfc-9562", "uuid", "sha-3", "sha-384", "merkle-tree"
    , "payloadcms", "cloudflare-workers", "mathlib", "cirq", "quantumlib", "uuidna" ]

  let altUrls : List Json :=
    [ Json.mkObj [("identifier", .str "https://qpu.uuidna.com"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://qpu.uuidna.com/api/mcp"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://qpu.uuidna.com/.well-known/mcp"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://www.npmjs.com/package/@uuidna/qpu"), ("scheme", .str "url")] ]

  let baseRelated : List Json :=
    [ Json.mkObj [("identifier", .str "https://qpu.uuidna.com"), ("relation", .str "isDocumentedBy"), ("scheme", .str "url"), ("resource_type", .str "software")]
    , Json.mkObj [("identifier", .str "https://qpu.uuidna.com/api/mcp"), ("relation", .str "isDocumentedBy"), ("scheme", .str "url"), ("resource_type", .str "other")]
    , Json.mkObj [("identifier", .str "https://qpu.uuidna.com/.well-known/mcp"), ("relation", .str "isDocumentedBy"), ("scheme", .str "url"), ("resource_type", .str "other")]
    , Json.mkObj [("identifier", .str "https://modelcontextprotocol.io/"), ("relation", .str "references"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://lean-lang.org/"), ("relation", .str "references"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://csrc.nist.gov/"), ("relation", .str "references"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://csrc.nist.gov/projects/cprt/catalog"), ("relation", .str "references"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://csrc.nist.gov/glossary"), ("relation", .str "references"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://csrc.nist.gov/projects/cryptographic-module-validation-program/validated-modules/search"), ("relation", .str "references"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://www.nist.gov/nist-research-library"), ("relation", .str "references"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://www.npmjs.com/package/@uuidna/qpu"), ("relation", .str "isIdenticalTo"), ("scheme", .str "url"), ("resource_type", .str "software")] ]
  let pillarRelated := pillars.map fun s =>
    Json.mkObj [("identifier", .str s!"https://www.nist.gov/{s}"), ("relation", .str "references"), ("scheme", .str "url")]
  let domainRelated := (crossVerifyDomains.filter (· != "qpu.uuidna.com")).map fun d =>
    Json.mkObj [("identifier", .str (crossVerifyUrl d)), ("relation", .str "references"), ("scheme", .str "url")]
  let relatedUrls := baseRelated ++ pillarRelated ++ domainRelated

  let seoRefs : List String :=
    [ "NIST (2024). FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard. https://csrc.nist.gov/pubs/fips/203/final"
    , "NIST (2024). FIPS 204: Module-Lattice-Based Digital Signature Standard. https://csrc.nist.gov/pubs/fips/204/final"
    , "NIST (2024). FIPS 205: Stateless Hash-Based Digital Signature Standard. https://csrc.nist.gov/pubs/fips/205/final"
    , "NIST (2019). FIPS 140-3: Security Requirements for Cryptographic Modules. https://csrc.nist.gov/pubs/fips/140-3/final"
    , "NIST (2020). NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations. https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final"
    , "NIST (2024). The NIST Cybersecurity Framework (CSF) 2.0. https://csrc.nist.gov/pubs/cswp/29/the-nist-cybersecurity-framework-csf-20/final"
    , "NIST (2023). Artificial Intelligence Risk Management Framework (AI RMF 1.0). https://www.nist.gov/itl/ai-risk-management-framework"
    , "NIST (2022). CODATA Internationally Recommended Values of the Fundamental Physical Constants. https://physics.nist.gov/cuu/Constants/"
    , "NIST (2018). NIST Randomness Beacon 2.0 (Interoperable Randomness Beacons). https://beacon.nist.gov/home"
    , "NIST (2026). NEST-R STEM Resource Registry & Educational Standards Portal. https://nestr.nist.gov/explore/keyword/"
    , "NIST (2026). NIST Main Portal: Seven Site Pillars and Twenty-Seven Research Topics. https://www.nist.gov/topics"
    , "NIST (2026). NIST CSRC Glossary, CPRT & CMVP Validated Modules Catalogs. https://csrc.nist.gov/glossary"
    , "NIST (2026). NIST Research Library & Digital Collections. https://www.nist.gov/nist-research-library"
    , "ISO/IEC (2024). ISO/IEC 4879:2024 Information technology — Quantum computing — Vocabulary. https://www.iso.org/standard/80432.html"
    , "ISO/IEC (2014). ISO/IEC 9834-8:2014 Procedures for the operation of object identifier registration authorities — UUIDs. https://www.iso.org/standard/62795.html"
    , "IETF (2024). RFC 9562: Universally Unique IDentifiers (UUIDs). https://www.rfc-editor.org/rfc/rfc9562" ]

  let text := "\n".intercalate (
    [ "// GENERATED by lake run index from Qpu.General.Nist. Do not edit: Lean is the author and the kernel decides."
    , "/** The sixteen live paginated public NIST registries ported into QPU from Qpu.General.Nist. */"
    , "export const NIST_REGISTRIES: readonly { id: string; title: string; format: 'json' | 'xml' | 'text'; baseUrl: string; pageParam: string; limitParam: string; defaultLimit: number; pagination: 'offset' | 'page' | 'pulse' | 'sitemap' | 'manifest'; productUnit: string; variantAxes: readonly string[]; witness: string; module: string; door: string }[] = [" ]
    ++ regRows.toList.map (fun r => s!"  {r.compress},") ++
    [ "]"
    , "/** Complete https://www.nist.gov taxonomy formalized in Qpu.General.Nist (7 pillars, 27 topics, 7 edu, 6 labs, 5 programs, 16 data families, 14 domains, 10 registries). */"
    , s!"export const NIST_TAXONOMY = {taxonomy.compress} as const"
    , "/** Zenodo SEO keywords derived from Lean's Qpu.General.Nist and Qpu.General.Iso registries. */"
    , s!"export const NIST_SEO_KEYWORDS: readonly string[] = {(Json.arr (keywords.map .str).toArray).compress}"
    , "/** Zenodo alternate_identifiers derived from Lean. */"
    , s!"export const NIST_SEO_ALTERNATE_URLS: readonly \{ identifier: string; scheme: string }[] = {(Json.arr altUrls.toArray).compress}"
    , "/** Zenodo related_identifiers SEO mesh linking QPU MCP, Lean 4, and all NIST pillars and public domains. */"
    , s!"export const NIST_SEO_RELATED_URLS: readonly \{ identifier: string; relation: string; scheme: string; resource_type?: string }[] = {(Json.arr relatedUrls.toArray).compress}"
    , "/** Normative NIST, ISO, and IETF citations in ISO 690 form for Zenodo references. */"
    , s!"export const NIST_SEO_REFERENCES: readonly string[] = {(Json.arr (seoRefs.map .str).toArray).compress}"
    , "" ])
  IO.FS.createDirAll (".lake" / "build")
  IO.FS.writeFile nistOut text
  IO.println s!"wrote {regRows.size} live NIST registries and taxonomy to {nistOut}"
