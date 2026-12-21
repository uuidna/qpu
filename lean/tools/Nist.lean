import Lean
import Qpu

/-! # Nist

Lean writes the native NIST registry catalog, full https://www.nist.gov taxonomy, and Zenodo
SEO mesh read by TypeScript: 16 live paginated public NIST registries (covering thousands of NIST
products and millions of variant options without vendoring datasets), plus all 7 pillars,
27 research topics, 7 education programs, 6 laboratories, 5 major programs, 16 public data/service
families, 14 cross-verification public domains, 4 NIST audiences, 11 NIST site hosts, and 8 uuidna/*
mirror repositories. Every witness theorem is checked against `Qpu.declaredTheorems` in MetaM.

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
  audiences : List String
  uuidnaRepo : String
  siteHost : String
  mirrorPath : String
  witness : Name
  door : String

private def registrySpecs : List RegistrySpec :=
  [ { id := "rmm-opendata", title := "NIST Science Data Portal (RMM)", format := "json", baseUrl := "https://data.nist.gov/rmm/records", pageParam := "page", limitParam := "size", defaultLimit := 100, pagination := "page", productUnit := "dataset", variantAxes := ["registry", "topic", "keyword", "mediaType", "component"], audiences := ["employees", "students", "clients", "partners"], uuidnaRepo := "uuidna/qpu", siteHost := "data.nist.gov", mirrorPath := "/data/rmm", witness := ``Nist.public_data_families_count, door := "attest" }
  , { id := "nvd-cves", title := "NIST NVD Vulnerabilities API v2.0", format := "json", baseUrl := "https://services.nvd.nist.gov/rest/json/cves/2.0", pageParam := "startIndex", limitParam := "resultsPerPage", defaultLimit := 2000, pagination := "offset", productUnit := "cve", variantAxes := ["registry", "severity", "cwe", "cpeCriteria", "reference"], audiences := ["employees", "clients", "partners"], uuidnaRepo := "uuidna/verify", siteHost := "nvd.nist.gov", mirrorPath := "/nvd/cves", witness := ``Nist.public_data_families_count, door := "attest" }
  , { id := "nvd-cpes", title := "NIST NVD CPE Dictionary API v2.0", format := "json", baseUrl := "https://services.nvd.nist.gov/rest/json/cpes/2.0", pageParam := "startIndex", limitParam := "resultsPerPage", defaultLimit := 10000, pagination := "offset", productUnit := "cpe-product", variantAxes := ["registry", "vendor", "version", "update", "edition", "targetSw", "targetHw", "lang"], audiences := ["employees", "clients", "partners"], uuidnaRepo := "uuidna/verify", siteHost := "nvd.nist.gov", mirrorPath := "/nvd/cpes", witness := ``Nist.variant_space_product_ge, door := "attest" }
  , { id := "acvp-vectors", title := "NIST ACVP-Server Cryptographic Vectors", format := "json", baseUrl := "https://api.github.com/repos/usnistgov/ACVP-Server/git/trees/master?recursive=1", pageParam := "page", limitParam := "per_page", defaultLimit := 100, pagination := "manifest", productUnit := "acvp-algorithm", variantAxes := ["registry", "mode", "groupParam", "tcId"], audiences := ["employees", "clients", "partners"], uuidnaRepo := "uuidna/lean", siteHost := "github.com/usnistgov", mirrorPath := "/acvp", witness := ``Nist.public_data_families_count, door := "attest" }
  , { id := "beacon-pulses", title := "NIST Randomness Beacon v2.0", format := "json", baseUrl := "https://beacon.nist.gov/beacon/2.0/chain/{chain}/pulse/{pulse}", pageParam := "pulse", limitParam := "chain", defaultLimit := 100, pagination := "pulse", productUnit := "beacon-chain", variantAxes := ["registry", "chain", "pulseIndex", "version", "period"], audiences := ["employees", "students", "clients", "partners"], uuidnaRepo := "uuidna/uuidna", siteHost := "beacon.nist.gov", mirrorPath := "/beacon", witness := ``Nist.cross_verify_domains_count, door := "attest" }
  , { id := "codata-constants", title := "NIST CODATA Fundamental Physical Constants", format := "text", baseUrl := "https://physics.nist.gov/cuu/Constants/Table/allascii.txt", pageParam := "page", limitParam := "limit", defaultLimit := 500, pagination := "page", productUnit := "physical-constant", variantAxes := ["registry", "unit", "uncertainty", "quantity"], audiences := ["employees", "students", "clients", "partners"], uuidnaRepo := "uuidna/lean", siteHost := "physics.nist.gov", mirrorPath := "/codata", witness := ``Nist.cross_verify_domains_count, door := "verify" }
  , { id := "csrc-publications", title := "NIST CSRC Publications & PQC Standards", format := "json", baseUrl := "https://csrc.nist.gov/publications/search", pageParam := "page", limitParam := "size", defaultLimit := 100, pagination := "page", productUnit := "publication", variantAxes := ["registry", "series", "status", "revision", "format"], audiences := ["employees", "students", "clients", "partners"], uuidnaRepo := "uuidna/qpu", siteHost := "csrc.nist.gov", mirrorPath := "/csrc/publications", witness := ``Nist.pillars_count, door := "attest" }
  , { id := "csrc-projects", title := "NIST CSRC Research Projects & Initiatives", format := "json", baseUrl := "https://csrc.nist.gov/projects", pageParam := "page", limitParam := "size", defaultLimit := 100, pagination := "page", productUnit := "csrc-project", variantAxes := ["registry", "topic", "status", "program"], audiences := ["employees", "students", "clients", "partners"], uuidnaRepo := "uuidna/qpu", siteHost := "csrc.nist.gov", mirrorPath := "/csrc/projects", witness := ``Nist.pillars_count, door := "attest" }
  , { id := "csrc-cprt", title := "NIST CSRC Cybersecurity & Privacy Reference Tool (CPRT)", format := "json", baseUrl := "https://csrc.nist.gov/projects/cprt/catalog", pageParam := "page", limitParam := "size", defaultLimit := 100, pagination := "page", productUnit := "cprt-framework", variantAxes := ["registry", "framework", "elementType", "elementId", "relationship"], audiences := ["employees", "clients", "partners"], uuidnaRepo := "uuidna/qpu", siteHost := "csrc.nist.gov", mirrorPath := "/csrc/cprt", witness := ``Nist.variant_space_product_ge, door := "attest" }
  , { id := "csrc-glossary", title := "NIST CSRC Computer Security Glossary", format := "json", baseUrl := "https://csrc.nist.gov/glossary", pageParam := "page", limitParam := "size", defaultLimit := 100, pagination := "page", productUnit := "glossary-term", variantAxes := ["registry", "term", "source", "category"], audiences := ["employees", "students", "clients", "partners"], uuidnaRepo := "uuidna/qpu", siteHost := "csrc.nist.gov", mirrorPath := "/csrc/glossary", witness := ``Nist.pillars_count, door := "verify" }
  , { id := "csrc-cmvp", title := "NIST CSRC Cryptographic Module Validation Program (CMVP)", format := "json", baseUrl := "https://csrc.nist.gov/projects/cryptographic-module-validation-program/validated-modules/search", pageParam := "page", limitParam := "size", defaultLimit := 100, pagination := "page", productUnit := "cmvp-module", variantAxes := ["registry", "vendor", "standard", "level", "status", "certificate"], audiences := ["employees", "clients", "partners"], uuidnaRepo := "uuidna/verify", siteHost := "csrc.nist.gov", mirrorPath := "/csrc/cmvp", witness := ``Nist.variant_space_product_ge, door := "attest" }
  , { id := "nist-education", title := "NIST STEM Education Portal & Programs", format := "xml", baseUrl := "https://www.nist.gov/education", pageParam := "page", limitParam := "limit", defaultLimit := 100, pagination := "sitemap", productUnit := "education-program", variantAxes := ["registry", "program", "audience", "topic", "format"], audiences := ["students", "employees", "partners"], uuidnaRepo := "uuidna/school", siteHost := "www.nist.gov", mirrorPath := "/education", witness := ``Nist.education_programs_count, door := "verify" }
  , { id := "nestr-education", title := "NIST NEST-R STEM Resource Registry", format := "json", baseUrl := "https://nestr.nist.gov/explore/keyword/", pageParam := "page", limitParam := "limit", defaultLimit := 50, pagination := "page", productUnit := "stem-resource", variantAxes := ["registry", "gradeBand", "topic", "resourceType", "language", "standard"], audiences := ["students", "employees", "partners"], uuidnaRepo := "uuidna/school", siteHost := "nestr.nist.gov", mirrorPath := "/nestr", witness := ``Nist.education_programs_count, door := "verify" }
  , { id := "nist-research-library", title := "NIST Research Library & Digital Archives", format := "json", baseUrl := "https://www.nist.gov/nist-research-library", pageParam := "page", limitParam := "size", defaultLimit := 100, pagination := "page", productUnit := "library-collection", variantAxes := ["registry", "collection", "series", "year", "format"], audiences := ["employees", "students", "clients", "partners"], uuidnaRepo := "uuidna/os", siteHost := "www.nist.gov", mirrorPath := "/nist-research-library", witness := ``Nist.pillars_count, door := "verify" }
  , { id := "srm-calibrations", title := "NIST Standard Reference Materials & Calibrations", format := "xml", baseUrl := "https://www.nist.gov/srm", pageParam := "page", limitParam := "limit", defaultLimit := 100, pagination := "sitemap", productUnit := "srm-or-calibration", variantAxes := ["registry", "category", "lot", "unit", "measurand"], audiences := ["employees", "clients", "partners"], uuidnaRepo := "uuidna/os", siteHost := "www.nist.gov", mirrorPath := "/srm", witness := ``Nist.laboratories_count, door := "verify" }
  , { id := "nist-sitemap", title := "NIST Main Portal Sitemap & Topic Directory", format := "xml", baseUrl := "https://www.nist.gov/sitemap.xml", pageParam := "page", limitParam := "limit", defaultLimit := 1000, pagination := "sitemap", productUnit := "nist-section", variantAxes := ["registry", "pillar", "topic", "section", "lastmod"], audiences := ["employees", "students", "clients", "partners"], uuidnaRepo := "uuidna/os", siteHost := "www.nist.gov", mirrorPath := "/topics", witness := ``Nist.topics_count, door := "verify" } ]

private structure AudienceSpec where
  id : String
  title : String
  pillars : List String
  primaryMirrors : List String
  registries : List String
  rbacGroup : String
  licenseTrack : String
  witness : Name

private def audienceSpecs : List AudienceSpec :=
  [ { id := "employees", title := "NIST Employees & Laboratory Researchers", pillars := ["publications", "topics", "labs-major-programs", "services-resources", "news-events", "about-nist", "education"], primaryMirrors := ["uuidna/qpu", "uuidna/os", "uuidna/lean", "uuidna/verify"], registries := ["rmm-opendata", "nvd-cves", "nvd-cpes", "acvp-vectors", "beacon-pulses", "codata-constants", "csrc-publications", "csrc-projects", "csrc-cprt", "csrc-glossary", "csrc-cmvp", "nist-education", "nestr-education", "nist-research-library", "srm-calibrations", "nist-sitemap"], rbacGroup := "group:nist-employees", licenseTrack := "CC-BY-NC-ND-4.0", witness := ``Nist.laboratories_count }
  , { id := "students", title := "Students, Educators & Fellows", pillars := ["education", "topics", "publications", "news-events"], primaryMirrors := ["uuidna/school", "uuidna/lean", "uuidna/unreal", "uuidna/qpu"], registries := ["nist-education", "nestr-education", "codata-constants", "beacon-pulses", "csrc-publications", "csrc-projects", "csrc-glossary", "rmm-opendata", "nist-research-library", "nist-sitemap"], rbacGroup := "group:nist-students", licenseTrack := "CC-BY-NC-ND-4.0", witness := ``Nist.education_programs_count }
  , { id := "clients", title := "Industry, Government & AI Clients", pillars := ["services-resources", "publications", "topics", "labs-major-programs"], primaryMirrors := ["uuidna/qpu", "uuidna/os", "uuidna/verify", "uuidna/kickmix", "uuidna/uuidna"], registries := ["rmm-opendata", "nvd-cves", "nvd-cpes", "acvp-vectors", "beacon-pulses", "codata-constants", "csrc-publications", "csrc-projects", "csrc-cprt", "csrc-glossary", "csrc-cmvp", "nist-research-library", "srm-calibrations", "nist-sitemap"], rbacGroup := "group:nist-clients", licenseTrack := "CC-BY-NC-ND-4.0", witness := ``Nist.variant_space_product_ge }
  , { id := "partners", title := "Standards, Research & Commercial Partners", pillars := ["labs-major-programs", "services-resources", "publications", "topics", "education", "about-nist"], primaryMirrors := ["uuidna/os", "uuidna/uuidna", "uuidna/kickmix", "uuidna/qpu", "uuidna/school", "uuidna/verify", "uuidna/lean", "uuidna/unreal"], registries := ["rmm-opendata", "nvd-cves", "nvd-cpes", "acvp-vectors", "beacon-pulses", "codata-constants", "csrc-publications", "csrc-projects", "csrc-cprt", "csrc-glossary", "csrc-cmvp", "nist-education", "nestr-education", "nist-research-library", "srm-calibrations", "nist-sitemap"], rbacGroup := "group:nist-partners", licenseTrack := "CC-BY-NC-ND-4.0+partner-commercial", witness := ``Nist.major_programs_count } ]

private structure MirrorSpec where
  repo : String
  pkg : String
  url : String
  role : String
  siteHosts : List String
  pillars : List String
  audiences : List String
  registries : List String
  witness : Name

private def mirrorSpecs : List MirrorSpec :=
  [ { repo := "uuidna/qpu", pkg := "@uuidna/qpu", url := "https://qpu.uuidna.com", role := "lean-mcp-kernel-and-catalog", siteHosts := ["www.nist.gov", "csrc.nist.gov", "nvd.nist.gov", "data.nist.gov", "physics.nist.gov", "beacon.nist.gov", "github.com/usnistgov"], pillars := ["publications", "topics", "labs-major-programs", "services-resources", "news-events", "about-nist", "education"], audiences := ["employees", "students", "clients", "partners"], registries := ["rmm-opendata", "csrc-publications", "csrc-projects", "csrc-cprt", "csrc-glossary"], witness := ``Nist.registries_count }
  , { repo := "uuidna/os", pkg := "@uuidna/os", url := "https://github.com/uuidna/os", role := "payload-cms-ecommerce-multi-site-mirror", siteHosts := ["www.nist.gov", "pages.nist.gov", "tsapps.nist.gov"], pillars := ["publications", "topics", "labs-major-programs", "services-resources", "news-events", "about-nist", "education"], audiences := ["employees", "clients", "partners"], registries := ["nist-research-library", "srm-calibrations", "nist-sitemap"], witness := ``Nist.pillars_count }
  , { repo := "uuidna/school", pkg := "@uuidna/school", url := "https://github.com/uuidna/school", role := "nist-education-nestr-stem-governance", siteHosts := ["www.nist.gov", "nestr.nist.gov"], pillars := ["education", "topics"], audiences := ["students", "employees", "partners"], registries := ["nist-education", "nestr-education"], witness := ``Nist.education_programs_count }
  , { repo := "uuidna/lean", pkg := "@uuidna/lean", url := "https://lean.uuidna.com", role := "formal-theorems-pqc-codata-publisher", siteHosts := ["csrc.nist.gov", "physics.nist.gov", "github.com/usnistgov"], pillars := ["publications", "topics"], audiences := ["employees", "students", "clients", "partners"], registries := ["acvp-vectors", "codata-constants"], witness := ``Nist.cross_verify_domains_count }
  , { repo := "uuidna/uuidna", pkg := "@uuidna/uuidna", url := "https://uuidna.com", role := "content-addressed-identity-merkle-licensing", siteHosts := ["www.nist.gov", "beacon.nist.gov", "www.time.gov"], pillars := ["services-resources", "about-nist"], audiences := ["clients", "partners", "employees"], registries := ["beacon-pulses"], witness := ``Nist.cross_verify_domains_count }
  , { repo := "uuidna/verify", pkg := "@uuidna/verify", url := "https://github.com/uuidna/verify", role := "cross-domain-conformance-nvlap-cmvp-nvd", siteHosts := ["csrc.nist.gov", "nvd.nist.gov", "tsapps.nist.gov", "www.time.gov"], pillars := ["services-resources", "labs-major-programs"], audiences := ["employees", "clients", "partners"], registries := ["nvd-cves", "nvd-cpes", "csrc-cmvp"], witness := ``Nist.public_data_families_count }
  , { repo := "uuidna/unreal", pkg := "@uuidna/unreal", url := "https://github.com/uuidna/unreal", role := "interactive-3d-metrology-stem-simulation", siteHosts := ["physics.nist.gov", "www.nist.gov", "nestr.nist.gov"], pillars := ["education", "topics", "labs-major-programs"], audiences := ["students", "employees", "partners"], registries := ["codata-constants", "nist-education", "nestr-education"], witness := ``Nist.topics_count }
  , { repo := "uuidna/kickmix", pkg := "@uuidna/kickmix", url := "https://github.com/uuidna/kickmix", role := "apache2-passthrough-mcp-partner-adapter", siteHosts := ["csrc.nist.gov", "data.nist.gov", "nvd.nist.gov"], pillars := ["services-resources", "publications"], audiences := ["clients", "partners"], registries := ["rmm-opendata", "csrc-publications", "csrc-cprt", "nvd-cves", "nvd-cpes"], witness := ``Nist.major_programs_count } ]

private structure CyberFrameworkSpec where
  id : String
  title : String
  region : String
  binding : Bool
  nistCounterparts : List String
  goals : List String
  url : String
  audiences : List String
  uuidnaRepo : String
  witness : Name

private def cyberFrameworkSpecs : List CyberFrameworkSpec :=
  [ { id := "nist-csf-2", title := "NIST Cybersecurity Framework (CSF) 2.0", region := "us", binding := false, nistCounterparts := [], goals := ["internal-security-baseline", "customer-certification"], url := "https://csrc.nist.gov/pubs/cswp/29/the-nist-cybersecurity-framework-csf-20/final", audiences := ["employees", "clients", "partners", "students"], uuidnaRepo := "uuidna/qpu", witness := ``Nist.global_cyber_frameworks_count }
  , { id := "nist-sp-800-53", title := "NIST SP 800-53 Rev. 5 Security and Privacy Controls", region := "us", binding := false, nistCounterparts := [], goals := ["internal-security-baseline", "legal-compliance"], url := "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final", audiences := ["employees", "clients", "partners"], uuidnaRepo := "uuidna/qpu", witness := ``Iso.security_controls }
  , { id := "nist-sp-800-171", title := "NIST SP 800-171 Rev. 3 Protecting CUI", region := "us", binding := false, nistCounterparts := [], goals := ["legal-compliance", "customer-certification"], url := "https://csrc.nist.gov/pubs/sp/800/171/r3/final", audiences := ["clients", "partners", "employees"], uuidnaRepo := "uuidna/verify", witness := ``Nist.global_cyber_frameworks_count }
  , { id := "nist-ai-rmf", title := "NIST AI Risk Management Framework (AI RMF 1.0)", region := "us", binding := false, nistCounterparts := [], goals := ["internal-security-baseline"], url := "https://www.nist.gov/itl/ai-risk-management-framework", audiences := ["employees", "clients", "partners", "students"], uuidnaRepo := "uuidna/qpu", witness := ``Nist.global_cyber_frameworks_count }
  , { id := "iso-27001", title := "ISO/IEC 27001:2022 Information Security Management Systems", region := "global", binding := false, nistCounterparts := ["nist-csf-2", "nist-sp-800-53"], goals := ["customer-certification", "internal-security-baseline", "legal-compliance"], url := "https://www.iso.org/standard/27001", audiences := ["clients", "partners", "employees"], uuidnaRepo := "uuidna/verify", witness := ``Iso.security_controls }
  , { id := "iso-27002", title := "ISO/IEC 27002:2022 Information Security Controls", region := "global", binding := false, nistCounterparts := ["nist-sp-800-53", "nist-csf-2"], goals := ["internal-security-baseline", "customer-certification"], url := "https://www.iso.org/standard/75652.html", audiences := ["clients", "partners", "employees"], uuidnaRepo := "uuidna/verify", witness := ``Iso.security_controls }
  , { id := "iso-42001", title := "ISO/IEC 42001:2023 Artificial Intelligence Management System", region := "global", binding := false, nistCounterparts := ["nist-ai-rmf"], goals := ["customer-certification", "internal-security-baseline"], url := "https://www.iso.org/standard/81230.html", audiences := ["clients", "partners", "employees"], uuidnaRepo := "uuidna/qpu", witness := ``Nist.global_cyber_frameworks_count }
  , { id := "eu-nis2", title := "EU NIS2 Directive (EU 2022/2555)", region := "eu", binding := true, nistCounterparts := ["nist-csf-2", "nist-sp-800-53", "iso-27001"], goals := ["legal-compliance"], url := "https://digital-strategy.ec.europa.eu/en/policies/nis2-directive", audiences := ["clients", "partners", "employees"], uuidnaRepo := "uuidna/os", witness := ``Nist.global_cyber_frameworks_count }
  , { id := "eu-gdpr", title := "EU General Data Protection Regulation (GDPR 2016/679)", region := "eu", binding := true, nistCounterparts := ["nist-sp-800-53", "nist-csf-2"], goals := ["legal-compliance"], url := "https://eur-lex.europa.eu/eli/reg/2016/679/oj", audiences := ["clients", "partners", "students", "employees"], uuidnaRepo := "uuidna/school", witness := ``Nist.global_cyber_frameworks_count }
  , { id := "eu-dora", title := "EU Digital Operational Resilience Act (DORA 2022/2554)", region := "eu", binding := true, nistCounterparts := ["nist-csf-2", "nist-sp-800-53", "iso-27001"], goals := ["legal-compliance"], url := "https://eur-lex.europa.eu/eli/reg/2022/2554/oj", audiences := ["clients", "partners"], uuidnaRepo := "uuidna/verify", witness := ``Nist.global_cyber_frameworks_count }
  , { id := "eu-ai-act", title := "EU Artificial Intelligence Act (Regulation 2024/1689)", region := "eu", binding := true, nistCounterparts := ["nist-ai-rmf", "iso-42001"], goals := ["legal-compliance"], url := "https://eur-lex.europa.eu/eli/reg/2024/1689/oj", audiences := ["clients", "partners", "employees", "students"], uuidnaRepo := "uuidna/qpu", witness := ``Nist.global_cyber_frameworks_count }
  , { id := "uk-nis", title := "UK Network and Information Systems Regulations", region := "uk", binding := true, nistCounterparts := ["nist-csf-2", "eu-nis2", "iso-27001"], goals := ["legal-compliance"], url := "https://www.ncsc.gov.uk/collection/caf", audiences := ["clients", "partners"], uuidnaRepo := "uuidna/verify", witness := ``Nist.global_cyber_frameworks_count }
  , { id := "uk-ncsc-caf", title := "UK NCSC Cyber Assessment Framework (CAF)", region := "uk", binding := false, nistCounterparts := ["nist-csf-2", "iso-27001"], goals := ["internal-security-baseline", "legal-compliance"], url := "https://www.ncsc.gov.uk/collection/caf", audiences := ["clients", "partners", "employees"], uuidnaRepo := "uuidna/os", witness := ``Nist.global_cyber_frameworks_count }
  , { id := "cis-controls", title := "CIS Critical Security Controls v8", region := "global", binding := false, nistCounterparts := ["nist-csf-2", "nist-sp-800-53", "iso-27001"], goals := ["internal-security-baseline"], url := "https://www.cisecurity.org/controls", audiences := ["clients", "partners", "employees", "students"], uuidnaRepo := "uuidna/kickmix", witness := ``Nist.global_cyber_frameworks_count }
  , { id := "apec-cbpr", title := "APEC Cross-Border Privacy Rules (CBPR) System", region := "apac", binding := false, nistCounterparts := ["eu-gdpr", "nist-csf-2"], goals := ["customer-certification", "legal-compliance"], url := "https://www.apec.org/", audiences := ["clients", "partners"], uuidnaRepo := "uuidna/os", witness := ``Nist.global_cyber_frameworks_count } ]

private structure RmoSpec where
  id : String
  name : String
  region : String
  url : String
  memberNmis : List String
  witness : Name

private def rmoSpecs : List RmoSpec :=
  [ { id := "sim", name := "Sistema Interamericano de Metrología (SIM)", region := "americas", url := "https://sim-metrologia.org/", memberNmis := ["nist", "nrc", "cenam", "inmetro"], witness := ``Nist.cipm_rmos_count }
  , { id := "euramet", name := "European Association of National Metrology Institutes (EURAMET)", region := "eu", url := "https://www.euramet.org/", memberNmis := ["ptb", "npl", "lne", "bim", "metas", "vsl"], witness := ``Nist.cipm_rmos_count }
  , { id := "apmp", name := "Asia Pacific Metrology Programme (APMP)", region := "apac", url := "https://www.apmpweb.org/", memberNmis := ["nmij", "nim", "nmia", "kriss"], witness := ``Nist.cipm_rmos_count }
  , { id := "afrimets", name := "Intra-Africa Metrology System (AFRIMETS)", region := "africa", url := "https://www.afrimets.org/", memberNmis := ["nmisa"], witness := ``Nist.cipm_rmos_count }
  , { id := "coomet", name := "Euro-Asian Cooperation of National Metrological Institutions (COOMET)", region := "eurasia", url := "https://www.coomet.org/", memberNmis := ["ptb", "bim"], witness := ``Nist.cipm_rmos_count }
  , { id := "gulfmet", name := "GSO Gulf Association for Metrology (GULFMET)", region := "gulf", url := "https://www.gulfmet.org/", memberNmis := ["bipm"], witness := ``Nist.cipm_rmos_count } ]

private structure NmiSpec where
  id : String
  name : String
  country : String
  rmo : String
  region : String
  url : String
  kcdbTraceable : Bool
  uuidnaRepo : String
  witness : Name

private def nmiSpecs : List NmiSpec :=
  [ { id := "bipm", name := "International Bureau of Weights and Measures (BIPM / CIPM MRA KCDB)", country := "International", rmo := "euramet", region := "global", url := "https://www.bipm.org/", kcdbTraceable := true, uuidnaRepo := "uuidna/qpu", witness := ``Nist.cipm_rmo_nmi_coverage }
  , { id := "nist", name := "National Institute of Standards and Technology (NIST)", country := "US", rmo := "sim", region := "us", url := "https://www.nist.gov/", kcdbTraceable := true, uuidnaRepo := "uuidna/qpu", witness := ``Nist.global_nmis_count }
  , { id := "ptb", name := "Physikalisch-Technische Bundesanstalt (PTB)", country := "DE", rmo := "euramet", region := "eu", url := "https://www.ptb.de/", kcdbTraceable := true, uuidnaRepo := "uuidna/verify", witness := ``Iso.gum_rectangular }
  , { id := "npl", name := "National Physical Laboratory (NPL)", country := "GB", rmo := "euramet", region := "uk", url := "https://www.npl.co.uk/", kcdbTraceable := true, uuidnaRepo := "uuidna/verify", witness := ``Iso.gum_rectangular }
  , { id := "lne", name := "Laboratoire national de métrologie et d'essais (LNE)", country := "FR", rmo := "euramet", region := "eu", url := "https://www.lne.fr/", kcdbTraceable := true, uuidnaRepo := "uuidna/os", witness := ``Iso.gum_rectangular }
  , { id := "bim", name := "Bulgarian Institute of Metrology (BIM)", country := "BG", rmo := "euramet", region := "eu", url := "https://www.bim.government.bg/", kcdbTraceable := true, uuidnaRepo := "uuidna/os", witness := ``Iso.gum_rectangular }
  , { id := "metas", name := "Federal Institute of Metrology (METAS)", country := "CH", rmo := "euramet", region := "eu", url := "https://www.metas.ch/", kcdbTraceable := true, uuidnaRepo := "uuidna/lean", witness := ``Iso.gum_rectangular }
  , { id := "vsl", name := "Van Swinden Laboratorium (VSL)", country := "NL", rmo := "euramet", region := "eu", url := "https://www.vsl.nl/", kcdbTraceable := true, uuidnaRepo := "uuidna/lean", witness := ``Iso.gum_rectangular }
  , { id := "nmij", name := "National Metrology Institute of Japan (NMIJ / AIST)", country := "JP", rmo := "apmp", region := "apac", url := "https://unit.aist.go.jp/nmij/english/", kcdbTraceable := true, uuidnaRepo := "uuidna/qpu", witness := ``Nist.global_nmis_count }
  , { id := "nim", name := "National Institute of Metrology (NIM China)", country := "CN", rmo := "apmp", region := "apac", url := "https://en.nim.ac.cn/", kcdbTraceable := true, uuidnaRepo := "uuidna/verify", witness := ``Nist.global_nmis_count }
  , { id := "nmia", name := "National Measurement Institute, Australia (NMIA)", country := "AU", rmo := "apmp", region := "apac", url := "https://www.industry.gov.au/national-measurement-institute", kcdbTraceable := true, uuidnaRepo := "uuidna/os", witness := ``Nist.global_nmis_count }
  , { id := "kriss", name := "Korea Research Institute of Standards and Science (KRISS)", country := "KR", rmo := "apmp", region := "apac", url := "https://www.kriss.re.kr/eng/", kcdbTraceable := true, uuidnaRepo := "uuidna/lean", witness := ``Nist.global_nmis_count }
  , { id := "nrc", name := "National Research Council Canada — Metrology (NRC)", country := "CA", rmo := "sim", region := "americas", url := "https://nrc.canada.ca/", kcdbTraceable := true, uuidnaRepo := "uuidna/school", witness := ``Nist.global_nmis_count }
  , { id := "cenam", name := "Centro Nacional de Metrología (CENAM)", country := "MX", rmo := "sim", region := "americas", url := "https://www.gob.mx/cenam", kcdbTraceable := true, uuidnaRepo := "uuidna/school", witness := ``Nist.global_nmis_count }
  , { id := "inmetro", name := "Instituto Nacional de Metrologia, Qualidade e Tecnologia (INMETRO)", country := "BR", rmo := "sim", region := "americas", url := "https://www.gov.br/inmetro/", kcdbTraceable := true, uuidnaRepo := "uuidna/kickmix", witness := ``Nist.global_nmis_count }
  , { id := "nmisa", name := "National Metrology Institute of South Africa (NMISA)", country := "ZA", rmo := "afrimets", region := "africa", url := "https://www.nmisa.org/", kcdbTraceable := true, uuidnaRepo := "uuidna/uuidna", witness := ``Nist.global_nmis_count } ]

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
    , ``Nist.audiences_count
    , ``Nist.site_hosts_count
    , ``Nist.uuidna_mirrors_count
    , ``Nist.site_hosts_le_registries
    , ``Nist.global_regions_count
    , ``Nist.global_cyber_frameworks_count
    , ``Nist.cipm_rmos_count
    , ``Nist.global_nmis_count
    , ``Nist.compliance_goals_count
    , ``Nist.cipm_rmo_nmi_coverage
    , ``Nist.nist_catalog_offerings_count
    , ``Nist.all_lists_nodup
    , ``Nist.honesty_cross_meet_le
    , ``Nist.variant_space_product_ge
    , ``Nist.cnsa2_self_audit_cases_count
    , ``Nist.cnsa2_self_audit_cases_nodup
    , ``Nist.cnsa2_spec_hazards_count
    , ``Nist.cnsa2_spec_hazards_nodup
    , ``Nist.cnsa2_spec_hazards_subset
    , ``Nist.cnsa2_approved_count
    , ``Nist.cnsa2_approved_nodup
    , ``Nist.cnsa2_fips_203_204_205_bounds
    , ``Nist.cnsa2_symmetric_hash_bounds
    , ``Nist.cnsa2_double_torus_clay_closure
    , ``Nist.cnsa2_is_approved_decide
    , ``Nist.cnsa2_coordinated_disclosure_separates_spec_hazards
    , ``Nist.cnsa3_verified_clean_of_cnsa2_vulns
    , ``Nist.nist_acvp_approved_hashes_complete
    , ``Nist.nist_acvp_cnsa_vectors_complete ] do
    let _ ← witnessed wName

  unless registrySpecs.map (·.id) == registries do
    throwError "registrySpecs ids do not match Nist.registries"
  unless audienceSpecs.map (·.id) == audiences do
    throwError "audienceSpecs ids do not match Nist.audiences"
  unless mirrorSpecs.map (·.repo) == uuidnaMirrors do
    throwError "mirrorSpecs repos do not match Nist.uuidnaMirrors"
  unless cyberFrameworkSpecs.map (·.id) == globalCyberFrameworks do
    throwError "cyberFrameworkSpecs ids do not match Nist.globalCyberFrameworks"
  unless rmoSpecs.map (·.id) == cipmRmos do
    throwError "rmoSpecs ids do not match Nist.cipmRmos"
  unless nmiSpecs.map (·.id) == globalNmis do
    throwError "nmiSpecs ids do not match Nist.globalNmis"

  for r in registrySpecs do
    if r.audiences.isEmpty || !r.audiences.all (· ∈ audiences) then
      throwError "{r.id} has invalid audiences"
    unless r.uuidnaRepo ∈ uuidnaMirrors do
      throwError "{r.id} names unknown uuidnaRepo {r.uuidnaRepo}"
    unless r.siteHost ∈ siteHosts do
      throwError "{r.id} names unknown siteHost {r.siteHost}"
  for s in siteHosts do
    unless mirrorSpecs.any (fun m => s ∈ m.siteHosts) do
      throwError "siteHost {s} is not covered by any uuidna/* mirror"
  for a in audienceSpecs do
    unless a.pillars.all (· ∈ pillars) && a.primaryMirrors.all (· ∈ uuidnaMirrors) && a.registries.all (· ∈ registries) do
      throwError "audienceSpec {a.id} references unknown pillar, mirror, or registry"
  for f in cyberFrameworkSpecs do
    unless f.region ∈ globalRegions && f.goals.all (· ∈ complianceGoals) && f.audiences.all (· ∈ audiences) && f.uuidnaRepo ∈ uuidnaMirrors do
      throwError "cyberFrameworkSpec {f.id} references unknown region, goal, audience, or mirror"
  for m in rmoSpecs do
    unless m.region ∈ globalRegions && m.memberNmis.all (· ∈ globalNmis) do
      throwError "rmoSpec {m.id} references unknown region or NMI"
  for n in nmiSpecs do
    unless n.rmo ∈ cipmRmos && n.region ∈ globalRegions && n.uuidnaRepo ∈ uuidnaMirrors do
      throwError "nmiSpec {n.id} references unknown RMO, region, or mirror"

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
      , ("audiences", Json.arr (r.audiences.map .str).toArray)
      , ("uuidnaRepo", .str r.uuidnaRepo)
      , ("siteHost", .str r.siteHost)
      , ("mirrorPath", .str r.mirrorPath)
      , ("witness", .str wStr)
      , ("module", .str mStr)
      , ("door", .str r.door) ])

  let mut audienceRows : Array Json := #[]
  for a in audienceSpecs do
    let (wStr, mStr, _) ← witnessed a.witness
    audienceRows := audienceRows.push (Json.mkObj
      [ ("id", .str a.id)
      , ("title", .str a.title)
      , ("pillars", Json.arr (a.pillars.map .str).toArray)
      , ("primaryMirrors", Json.arr (a.primaryMirrors.map .str).toArray)
      , ("registries", Json.arr (a.registries.map .str).toArray)
      , ("rbacGroup", .str a.rbacGroup)
      , ("licenseTrack", .str a.licenseTrack)
      , ("witness", .str wStr)
      , ("module", .str mStr) ])

  let mut mirrorRows : Array Json := #[]
  for m in mirrorSpecs do
    let (wStr, mStr, _) ← witnessed m.witness
    mirrorRows := mirrorRows.push (Json.mkObj
      [ ("repo", .str m.repo)
      , ("pkg", .str m.pkg)
      , ("url", .str m.url)
      , ("role", .str m.role)
      , ("siteHosts", Json.arr (m.siteHosts.map .str).toArray)
      , ("pillars", Json.arr (m.pillars.map .str).toArray)
      , ("audiences", Json.arr (m.audiences.map .str).toArray)
      , ("registries", Json.arr (m.registries.map .str).toArray)
      , ("witness", .str wStr)
      , ("module", .str mStr) ])

  let mut frameworkRows : Array Json := #[]
  for f in cyberFrameworkSpecs do
    let (wStr, mStr, _) ← witnessed f.witness
    frameworkRows := frameworkRows.push (Json.mkObj
      [ ("id", .str f.id)
      , ("title", .str f.title)
      , ("region", .str f.region)
      , ("binding", .bool f.binding)
      , ("nistCounterparts", Json.arr (f.nistCounterparts.map .str).toArray)
      , ("goals", Json.arr (f.goals.map .str).toArray)
      , ("url", .str f.url)
      , ("audiences", Json.arr (f.audiences.map .str).toArray)
      , ("uuidnaRepo", .str f.uuidnaRepo)
      , ("witness", .str wStr)
      , ("module", .str mStr) ])

  let mut rmoRows : Array Json := #[]
  for m in rmoSpecs do
    let (wStr, mStr, _) ← witnessed m.witness
    rmoRows := rmoRows.push (Json.mkObj
      [ ("id", .str m.id)
      , ("name", .str m.name)
      , ("region", .str m.region)
      , ("url", .str m.url)
      , ("memberNmis", Json.arr (m.memberNmis.map .str).toArray)
      , ("witness", .str wStr)
      , ("module", .str mStr) ])

  let mut nmiRows : Array Json := #[]
  for n in nmiSpecs do
    let (wStr, mStr, _) ← witnessed n.witness
    nmiRows := nmiRows.push (Json.mkObj
      [ ("id", .str n.id)
      , ("name", .str n.name)
      , ("country", .str n.country)
      , ("rmo", .str n.rmo)
      , ("region", .str n.region)
      , ("url", .str n.url)
      , ("kcdbTraceable", .bool n.kcdbTraceable)
      , ("uuidnaRepo", .str n.uuidnaRepo)
      , ("witness", .str wStr)
      , ("module", .str mStr) ])

  let taxonomy := Json.mkObj
    [ ("pillars", Json.arr (pillars.map .str).toArray)
    , ("topics", Json.arr (topics.map .str).toArray)
    , ("educationPrograms", Json.arr (educationPrograms.map .str).toArray)
    , ("laboratories", Json.arr (laboratories.map .str).toArray)
    , ("majorPrograms", Json.arr (majorPrograms.map .str).toArray)
    , ("publicDataFamilies", Json.arr (publicDataFamilies.map .str).toArray)
    , ("crossVerifyDomains", Json.arr (crossVerifyDomains.map .str).toArray)
    , ("registries", Json.arr (registries.map .str).toArray)
    , ("audiences", Json.arr (audiences.map .str).toArray)
    , ("siteHosts", Json.arr (siteHosts.map .str).toArray)
    , ("uuidnaMirrors", Json.arr (uuidnaMirrors.map .str).toArray)
    , ("globalRegions", Json.arr (globalRegions.map .str).toArray)
    , ("globalCyberFrameworks", Json.arr (globalCyberFrameworks.map .str).toArray)
    , ("cipmRmos", Json.arr (cipmRmos.map .str).toArray)
    , ("globalNmis", Json.arr (globalNmis.map .str).toArray)
    , ("complianceGoals", Json.arr (complianceGoals.map .str).toArray) ]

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
    , "iso-4879-2024", "iso-9834-8", "iso-27001", "iso-27002", "iso-42001"
    , "eu-nis2", "eu-dora", "eu-ai-act", "gdpr", "uk-ncsc-caf", "cis-controls", "apec-cbpr"
    , "bipm", "cipm-mra", "euramet", "apmp", "afrimets", "coomet", "gulfmet", "ptb", "npl"
    , "rfc-9562", "uuid", "sha-3", "sha-384", "merkle-tree"
    , "payloadcms", "cloudflare-workers", "mathlib", "cirq", "quantumlib", "uuidna"
    , "uuidna-os", "uuidna-school", "uuidna-lean" ]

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
    , Json.mkObj [("identifier", .str "https://lean.uuidna.com"), ("relation", .str "isSupplementedBy"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://uuidna.com"), ("relation", .str "isPartOf"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://github.com/uuidna/os"), ("relation", .str "isSupplementedBy"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://github.com/uuidna/school"), ("relation", .str "isSupplementedBy"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://github.com/uuidna/kickmix"), ("relation", .str "isSupplementedBy"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://www.iso.org/standard/27001"), ("relation", .str "references"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://www.iso.org/standard/81230.html"), ("relation", .str "references"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://digital-strategy.ec.europa.eu/en/policies/nis2-directive"), ("relation", .str "references"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://www.bipm.org/"), ("relation", .str "references"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://www.euramet.org/"), ("relation", .str "references"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://www.ptb.de/"), ("relation", .str "references"), ("scheme", .str "url")]
    , Json.mkObj [("identifier", .str "https://www.npl.co.uk/"), ("relation", .str "references"), ("scheme", .str "url")]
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
    , "IETF (2024). RFC 9562: Universally Unique IDentifiers (UUIDs). https://www.rfc-editor.org/rfc/rfc9562"
    , "ISO/IEC (2022). ISO/IEC 27001:2022 Information security, cybersecurity and privacy protection — Information security management systems. https://www.iso.org/standard/27001"
    , "ISO/IEC (2023). ISO/IEC 42001:2023 Information technology — Artificial intelligence — Management system. https://www.iso.org/standard/81230.html"
    , "European Union (2022). Directive (EU) 2022/2555 (NIS2 Directive). https://digital-strategy.ec.europa.eu/en/policies/nis2-directive"
    , "BIPM / CIPM (1999). CIPM Mutual Recognition Arrangement (MRA) & Key Comparison Database (KCDB). https://www.bipm.org/" ]

  let cnsa2Witnesses : List String :=
    [ "Nist.cnsa2_self_audit_cases_count"
    , "Nist.cnsa2_self_audit_cases_nodup"
    , "Nist.cnsa2_spec_hazards_count"
    , "Nist.cnsa2_spec_hazards_nodup"
    , "Nist.cnsa2_spec_hazards_subset"
    , "Nist.cnsa2_approved_count"
    , "Nist.cnsa2_approved_nodup"
    , "Nist.cnsa2_fips_203_204_205_bounds"
    , "Nist.cnsa2_symmetric_hash_bounds"
    , "Nist.cnsa2_double_torus_clay_closure"
    , "Nist.cnsa2_is_approved_decide"
    , "Nist.cnsa2_disclosure_agencies_count"
    , "Nist.cnsa2_disclosure_agencies_nodup"
    , "Nist.cnsa2_disclosure_min_sla_hours"
    , "Nist.cnsa2_disclosure_required_on_spec_hazards"
    , "Nist.cnsa2_disclosure_clear_only_when_zero"
    , "Nist.cnsa2_coordinated_disclosure_separates_spec_hazards" ]
  let cnsa2Bounds := Json.mkObj
    [ ("mlKem1024Pk", .num cnsa2MlKem1024Pk)
    , ("mlKem1024Ct", .num cnsa2MlKem1024Ct)
    , ("mlKem1024Ss", .num cnsa2MlKem1024Ss)
    , ("mlDsa87Pk", .num cnsa2MlDsa87Pk)
    , ("mlDsa87Sig", .num cnsa2MlDsa87Sig)
    , ("contextMax", .num cnsa2ContextMax)
    , ("slhDsa256Pk", .num cnsa2SlhDsa256Pk)
    , ("aes256Key", .num cnsa2Aes256Key)
    , ("aes256Iv", .num cnsa2Aes256Iv)
    , ("aes256Tag", .num cnsa2Aes256Tag)
    , ("aes256GroverBits", .num cnsa2Aes256GroverBits)
    , ("sha384Bytes", .num cnsa2Sha384Bytes)
    , ("sha512Bytes", .num cnsa2Sha512Bytes)
    , ("doubleTorusOctants", .num cnsa2DoubleTorusOctants)
    , ("clayLayers", .num cnsa2ClayLayers)
    , ("minSlaHours", .num cnsa2MinSlaHours)
    , ("disclosureAgenciesCount", .num cnsa2DisclosureAgencies.length) ]
  let cnsa2Spec := Json.mkObj
    [ ("cases", Json.arr (cnsa2SelfAuditCases.map .str).toArray)
    , ("specHazards", Json.arr (cnsa2SpecHazards.map .str).toArray)
    , ("approvedAlgorithms", Json.arr (cnsa2ApprovedAlgorithms.map .str).toArray)
    , ("disclosureAgencies", Json.arr (cnsa2DisclosureAgencies.map (fun p => Json.mkObj [("id", .str p.1), ("slaHours", .num p.2)])).toArray)
    , ("bounds", cnsa2Bounds)
    , ("witnesses", Json.arr (cnsa2Witnesses.map .str).toArray) ]
  let cnsa3Witnesses : List String :=
    [ "Nist.cnsa3_coin_patches_count"
    , "Nist.cnsa3_coin_patches_nodup"
    , "Nist.cnsa3_patches_all_cnsa2_spec_hazards"
    , "Nist.cnsa3_grover_256_restored"
    , "Nist.cnsa3_coin_register_faces"
    , "Nist.cnsa3_double_torus_octant_alignment" ]
  let cnsa3Bounds := Json.mkObj
    [ ("keyBits", .num cnsa3KeyBits)
    , ("groverFloorBits", .num cnsa3GroverFloorBits)
    , ("spongeCapacityBits", .num cnsa3SpongeCapacityBits)
    , ("coinQubits", .num cnsa3CoinQubits)
    , ("coinFaces", .num cnsa3CoinFaces)
    , ("statefulCounters", .num cnsa3StatefulCounters) ]
  let cnsa3Spec := Json.mkObj
    [ ("patches", Json.arr (cnsa3CoinPatches.map (fun p => Json.mkObj [("id", .str p.1), ("patchesCnsa2", .str p.2)])).toArray)
    , ("bounds", cnsa3Bounds)
    , ("witnesses", Json.arr (cnsa3Witnesses.map .str).toArray) ]
  let cnsa3CleanAuditSpec := Json.mkObj
    [ ("residualCnsa2Vulns", .num cnsa3ResidualCnsa2Vulns)
    , ("disclosureStatus", .str "clear")
    , ("witness", .str "Nist.cnsa3_verified_clean_of_cnsa2_vulns") ]
  let nistVectorCoverageSpec := Json.mkObj
    [ ("approvedHashes", .num nistApprovedHashesCount)
    , ("approvedHashesPinned", .num nistApprovedHashesPinned)
    , ("hmacSuitesPinned", .num nistHmacSuitesPinned)
    , ("pinnedFiles", .num nistAcvpPinnedFiles)
    , ("crossModePairs", .num nistAcvpCrossModePairs)
    , ("witnesses", Json.arr (#["Nist.nist_acvp_approved_hashes_complete", "Nist.nist_acvp_cnsa_vectors_complete"].map .str)) ]
  let fipsWitnesses : List String :=
    [ "Nist.fips140_3_security_areas_complete"
    , "Nist.fips140_3_fsm_blocks_crypto_outside_approved"
    , "Nist.fips140_3_cast_and_pct_complete"
    , "Nist.fips140_3_entropy_health_bounds"
    , "Nist.fips140_3_nv_counter_monotone_invariants"
    , "Nist.fips140_3_nv_backends_honest" ]
  let fipsBounds := Json.mkObj
    [ ("rctCutoffH1Alpha20", .num (fips140_3RctCutoff 1 20))
    , ("rctCutoffH8Alpha40", .num (fips140_3RctCutoff 8 40))
    , ("aptWindow", .num fips140_3AptWindow)
    , ("drbgReseedLimit", .num fips140_3DrbgReseedLimit) ]
  let fips140_3Spec := Json.mkObj
    [ ("securityAreas", Json.arr (fips140_3SecurityAreas.map .str).toArray)
    , ("fsmStates", Json.arr (fips140_3FsmStates.map .str).toArray)
    , ("roles", Json.arr (fips140_3Roles.map .str).toArray)
    , ("nvBackends", Json.arr (fips140_3NvBackends.map (fun p => Json.mkObj [("id", .str p.1), ("hardwareCapable", .bool p.2)])).toArray)
    , ("castAlgorithms", Json.arr (fips140_3CastAlgorithms.map .str).toArray)
    , ("pctAlgorithms", Json.arr (fips140_3PctAlgorithms.map .str).toArray)
    , ("bounds", fipsBounds)
    , ("witnesses", Json.arr (fipsWitnesses.map .str).toArray) ]
  let labToolsSpec := Json.mkObj
    [ ("disciplines", Json.arr (labDisciplines.map (fun t => Json.mkObj [("id", .str t.1), ("standard", .str t.2.1), ("primarySuite", .str t.2.2)])).toArray)
    , ("installedPluginSuites", .num installedPluginSuiteCount)
    , ("witnesses", Json.arr (#["Nist.lab_disciplines_complete"].map .str)) ]

  -- Read committed NIST ACVP pins, Lean vector receipts, catalog entries, and port files directly in Lean
  let isHex64 (s : String) : Bool :=
    s.length == 64 && s.toList.all (fun c => ('0' ≤ c && c ≤ '9') || ('a' ≤ c && c ≤ 'f'))
  let acvpRaw ← IO.FS.readFile ("vectors" / "nist" / "acvp.json")
  let acvpJson ← match Json.parse acvpRaw with
    | .ok j => pure j
    | .error err => throwError s!"failed to parse vectors/nist/acvp.json: {err}"
  let acvpCommit := (acvpJson.getObjValAs? String "commit").toOption.getD ""
  let acvpFilesObj ← match acvpJson.getObjVal? "files" with
    | .ok (.obj m) => pure m
    | _ => throwError "vectors/nist/acvp.json missing files object"
  let mut pinnedIds : Array String := #[]
  let mut invalidPins : Array String := #[]
  for (id, val) in acvpFilesObj.toArray do
    pinnedIds := pinnedIds.push id
    let src := (val.getObjValAs? String "source").toOption.getD ""
    let bytes := (val.getObjValAs? Nat "bytes").toOption.getD 0
    let sha := (val.getObjValAs? String "sha256").toOption.getD ""
    let file := (val.getObjValAs? String "file").toOption.getD ""
    unless src.startsWith "https://" && bytes > 0 && isHex64 sha && !file.isEmpty do
      invalidPins := invalidPins.push id
  pinnedIds := pinnedIds.qsort (· < ·)
  invalidPins := invalidPins.qsort (· < ·)

  let extractQuotedAfter (line prefixStr : String) : Option String :=
    let trimmed := line.trimAscii.toString
    if trimmed.startsWith prefixStr then
      let rest := (trimmed.drop prefixStr.length).toString
      let value := (rest.takeWhile (· != '"')).toString
      some value
    else none

  let receiptsRaw ← IO.FS.readFile ("lean" / "vectors" / "receipts.json")
  let mut attestedSources := 0
  let mut okSources := 0
  let mut provedCases := 0
  let mut receiptHandles : Std.HashSet String := {}
  let mut productStats : Std.HashMap String (Nat × Nat) := {}
  let mut curProduct := ""
  let mut curOk := false
  let mut curHasReceipt := false
  let mut inCases := false
  for line in receiptsRaw.splitOn "\n" do
    let tr := line.trimAscii.toString
    if tr.startsWith "\"product\": \"" then
      if let some p := extractQuotedAfter tr "\"product\": \"" then
        curProduct := p
        curOk := false
        curHasReceipt := false
    else if tr == "\"cases\": [" then
      inCases := true
    else if inCases && (tr == "]," || tr == "]") then
      inCases := false
    else if inCases && tr.startsWith "\"" then
      provedCases := provedCases + 1
    else if tr == "\"ok\": true," || tr == "\"ok\": true" then
      curOk := true
    else if tr.startsWith "\"receipt\": \"" then
      if let some recUuid := extractQuotedAfter tr "\"receipt\": \"" then
        attestedSources := attestedSources + 1
        if curOk then okSources := okSources + 1
        if recUuid.length >= 8 then
          receiptHandles := receiptHandles.insert ((recUuid.take 8).toString)
        let (tot, okCnt) := productStats.getD curProduct (0, 0)
        productStats := productStats.insert curProduct (tot + 1, okCnt + (if curOk then 1 else 0))
        curHasReceipt := true

  let attestedProducts : Array String :=
    (productStats.toList.toArray.filter (fun (_, (tot, okCnt)) => tot > 0 && tot == okCnt)).map (·.1)
      |>.qsort (· < ·)
  let unattestedPinnedFiles : Array String :=
    pinnedIds.filter (fun id => !attestedProducts.contains id)

  let catalogRaw ← IO.FS.readFile ("lean" / "vectors" / "receipts" / "catalog.json")
  let mut catalogTcIds := 0
  for line in catalogRaw.splitOn "\n" do
    if line.startsWith " \"" then
      catalogTcIds := catalogTcIds + 1

  let portEntries ← System.FilePath.readDir ("lean" / "vectors" / "port")
  let ports : Array String :=
    (portEntries.filterMap fun e =>
      if e.fileName.endsWith ".lean" then some ((e.fileName.dropEnd 5).toString) else none).qsort (· < ·)

  let portPrefixes : String → List String
    | "AesGcm" => ["ACVP-AES-GCM"]
    | "Ecdsa" => ["ECDSA-", "DetECDSA-"]
    | "Ed25519" => ["EDDSA-"]
    | "Ed448" => ["ED448-"]
    | "Lms" => ["LMS-"]
    | "MlDsa" => ["ML-DSA-"]
    | "MlKem" => ["ML-KEM-"]
    | "Sha512" => ["SHA2-384", "SHA2-512-1"]
    | "XWing" => ["X-WING-", "xwing-"]
    | other => [other]

  let unprovedPorts : Array String :=
    ports.filter fun port =>
      let prefixes := portPrefixes port
      !attestedProducts.any (fun prod => prefixes.any (fun p => prod.startsWith p))

  let allPortPrefixes : List String := ports.toList.flatMap portPrefixes
  let familyOfPin (id : String) : Option String :=
    if id == "CODATA-2022-allascii" || id == "nobel-2.1-physics" || id == "gcmtestvectors" then none
    else if id.startsWith "SLH-DSA-" then some "SLH-DSA"
    else if id.startsWith "HMAC-" then some "HMAC"
    else if id.startsWith "PBKDF-" then some "PBKDF"
    else if id.startsWith "XECDH-" then some "XECDH"
    else if id.startsWith "SHA3-" then some "SHA3"
    else if id.startsWith "SHAKE-" then some "SHAKE"
    else if id.startsWith "SHA2-224" || id.startsWith "SHA2-256" || id.startsWith "SHA2-512-224" || id.startsWith "SHA2-512-256" then some "SHA2-256-family"
    else none
  let mut unportedFamiliesSet : Array String := #[]
  for id in pinnedIds do
    if !allPortPrefixes.any (fun p => id.startsWith p) then
      if let some fam := familyOfPin id then
        unless unportedFamiliesSet.contains fam do
          unportedFamiliesSet := unportedFamiliesSet.push fam
  unportedFamiliesSet := unportedFamiliesSet.qsort (· < ·)

  let acvpLeanReceiptsSpec := Json.mkObj
    [ ("commit", .str acvpCommit)
    , ("pinnedFiles", .num pinnedIds.size)
    , ("invalidPins", Json.arr (invalidPins.map .str))
    , ("attestedSources", .num attestedSources)
    , ("okSources", .num okSources)
    , ("uniqueReceiptHandles", .num receiptHandles.size)
    , ("provedCases", .num provedCases)
    , ("catalogTcIds", .num catalogTcIds)
    , ("attestedProducts", Json.arr (attestedProducts.map .str))
    , ("unattestedPinnedFiles", Json.arr (unattestedPinnedFiles.map .str))
    , ("ports", Json.arr (ports.map .str))
    , ("unprovedPorts", Json.arr (unprovedPorts.map .str))
    , ("unportedAcvpFamilies", Json.arr (unportedFamiliesSet.map .str)) ]

  let text := "\n".intercalate (
    [ "// GENERATED by lake run index from Qpu.General.Nist. Do not edit: Lean is the author and the kernel decides."
    , "/** The sixteen live paginated public NIST registries ported into QPU from Qpu.General.Nist. */"
    , "export const NIST_REGISTRIES: readonly { id: string; title: string; format: 'json' | 'xml' | 'text'; baseUrl: string; pageParam: string; limitParam: string; defaultLimit: number; pagination: 'offset' | 'page' | 'pulse' | 'sitemap' | 'manifest'; productUnit: string; variantAxes: readonly string[]; audiences: readonly string[]; uuidnaRepo: string; siteHost: string; mirrorPath: string; witness: string; module: string; door: string }[] = [" ]
    ++ regRows.toList.map (fun r => s!"  {r.compress},") ++
    [ "]"
    , "/** The four official https://www.nist.gov audience portals formalized in Qpu.General.Nist (employees, students, clients, partners). */"
    , "export const NIST_AUDIENCES: readonly { id: string; title: string; pillars: readonly string[]; primaryMirrors: readonly string[]; registries: readonly string[]; rbacGroup: string; licenseTrack: string; witness: string; module: string }[] = [" ]
    ++ audienceRows.toList.map (fun r => s!"  {r.compress},") ++
    [ "]"
    , "/** The eight uuidna/* repositories mirroring nist.gov and related NIST sites formalized in Qpu.General.Nist. */"
    , "export const NIST_UUIDNA_MIRRORS: readonly { repo: string; pkg: string; url: string; role: string; siteHosts: readonly string[]; pillars: readonly string[]; audiences: readonly string[]; registries: readonly string[]; witness: string; module: string }[] = [" ]
    ++ mirrorRows.toList.map (fun r => s!"  {r.compress},") ++
    [ "]"
    , "/** The fifteen global cybersecurity, AI governance, and privacy frameworks mapped to NIST counterparts in Qpu.General.Nist. */"
    , "export const GLOBAL_CYBER_FRAMEWORKS: readonly { id: string; title: string; region: string; binding: boolean; nistCounterparts: readonly string[]; goals: readonly string[]; url: string; audiences: readonly string[]; uuidnaRepo: string; witness: string; module: string }[] = [" ]
    ++ frameworkRows.toList.map (fun r => s!"  {r.compress},") ++
    [ "]"
    , "/** The six CIPM MRA regional metrology organizations (SIM, EURAMET, APMP, AFRIMETS, COOMET, GULFMET) formalized in Qpu.General.Nist. */"
    , "export const CIPM_RMOS: readonly { id: string; name: string; region: string; url: string; memberNmis: readonly string[]; witness: string; module: string }[] = [" ]
    ++ rmoRows.toList.map (fun r => s!"  {r.compress},") ++
    [ "]"
    , "/** The sixteen BIPM and national metrology institutes (NMIs) formalized in Qpu.General.Nist. */"
    , "export const GLOBAL_NMIS: readonly { id: string; name: string; country: string; rmo: string; region: string; url: string; kcdbTraceable: boolean; uuidnaRepo: string; witness: string; module: string }[] = [" ]
    ++ nmiRows.toList.map (fun r => s!"  {r.compress},") ++
    [ "]"
    , "/** Complete https://www.nist.gov and global standards/metrology taxonomy formalized in Qpu.General.Nist. */"
    , s!"export const NIST_TAXONOMY = {taxonomy.compress} as const"
    , "/** Zenodo SEO keywords derived from Lean's Qpu.General.Nist and Qpu.General.Iso registries. */"
    , s!"export const NIST_SEO_KEYWORDS: readonly string[] = {(Json.arr (keywords.map .str).toArray).compress}"
    , "/** Zenodo alternate_identifiers derived from Lean. */"
    , s!"export const NIST_SEO_ALTERNATE_URLS: readonly \{ identifier: string; scheme: string }[] = {(Json.arr altUrls.toArray).compress}"
    , "/** Zenodo related_identifiers SEO mesh linking QPU MCP, Lean 4, and all NIST pillars and public domains. */"
    , s!"export const NIST_SEO_RELATED_URLS: readonly \{ identifier: string; relation: string; scheme: string; resource_type?: string }[] = {(Json.arr relatedUrls.toArray).compress}"
    , "/** Normative NIST, ISO, and IETF citations in ISO 690 form for Zenodo references. */"
    , s!"export const NIST_SEO_REFERENCES: readonly string[] = {(Json.arr (seoRefs.map .str).toArray).compress}"
    , "/** CNSA 2.0 self-audit specification and bounds proved via decide +kernel in Qpu.General.Nist. */"
    , s!"export const CNSA2_SELF_AUDIT_SPEC = {cnsa2Spec.compress} as const"
    , "/** CNSA 3.0 coin draft patching all CNSA 2.0 hazards proved via decide +kernel in Qpu.General.Nist. */"
    , s!"export const CNSA3_COIN_DRAFT_SPEC = {cnsa3Spec.compress} as const"
    , "/** CNSA 3.0 clean-audit spec proved via decide +kernel in Qpu.General.Nist. */"
    , s!"export const CNSA3_CLEAN_AUDIT_SPEC = {cnsa3CleanAuditSpec.compress} as const"
    , "/** NIST ACVP vector coverage bounds proved via decide +kernel in Qpu.General.Nist. */"
    , s!"export const NIST_VECTOR_COVERAGE_SPEC = {nistVectorCoverageSpec.compress} as const"
    , "/** Real committed NIST ACVP pins and Lean kernel vector receipts read directly from disk at Lean index time. */"
    , s!"export const NIST_ACVP_LEAN_RECEIPTS = {acvpLeanReceiptsSpec.compress} as const"
    , "/** FIPS 140-3 CMVP/CSTL readiness, FSM, entropy health, and SP 800-208 NV counter bounds proved via decide +kernel in Qpu.General.Nist. */"
    , s!"export const FIPS_140_3_SPEC = {fips140_3Spec.compress} as const"
    , "/** Universal lab disciplines and installed Antigravity plugin suite registry proved via decide +kernel in Qpu.General.Nist. */"
    , s!"export const LAB_TOOLS_SPEC = {labToolsSpec.compress} as const"
    , "" ])
  IO.FS.createDirAll (".lake" / "build")
  IO.FS.writeFile nistOut text
  IO.println s!"wrote {regRows.size} live NIST registries and taxonomy to {nistOut}"
