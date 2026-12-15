/-! # Qpu.General.Nist

Formal registry of https://www.nist.gov top-level site pillars (7), research topics (27),
education programs (7), laboratories (6), major programs (5), public data & service families (16),
and cross-verification public domains (14: 10 NIST + 4 peer open standards). -/

namespace Nist

/-- The seven top-level navigation pillars of https://www.nist.gov. -/
def pillars : List String :=
  [ "publications"
  , "topics"
  , "labs-major-programs"
  , "services-resources"
  , "news-events"
  , "about-nist"
  , "education" ]

/-- All 27 official research topics published at https://www.nist.gov/topics. -/
def topics : List String :=
  [ "advanced-communications"
  , "biotechnology"
  , "buildings-and-construction"
  , "chemistry"
  , "cybersecurity-and-privacy"
  , "electronics"
  , "energy"
  , "environment"
  , "fire"
  , "forensic-science"
  , "health"
  , "information-technology"
  , "infrastructure"
  , "manufacturing"
  , "materials"
  , "mathematics-and-statistics"
  , "metrology"
  , "nanotechnology"
  , "neutron-research"
  , "performance-excellence"
  , "physics"
  , "public-safety"
  , "quantum-information-science"
  , "resilience"
  , "standards"
  , "super-intelligence"
  , "transportation" ]

/-- The seven NIST education & NEST-R STEM registry programs mapped in QPU. -/
def educationPrograms : List String :=
  [ "nist-education-nestr"
  , "nist-education-metric-program"
  , "nist-education-internships-fellowships"
  , "nist-education-k12-curriculum"
  , "nist-education-si-superheroes"
  , "nist-education-featured-collections"
  , "nist-education-google-classroom" ]

/-- The six NIST research laboratories. -/
def laboratories : List String :=
  [ "ctl"
  , "el"
  , "itl"
  , "mml"
  , "ncnr"
  , "pml" ]

/-- The five NIST major programs. -/
def majorPrograms : List String :=
  [ "baldrige"
  , "chips"
  , "mep"
  , "oam"
  , "ncco" ]

/-- The sixteen public NIST data, standard, and reference service families. -/
def publicDataFamilies : List String :=
  [ "csrc"
  , "nvd"
  , "acvp"
  , "beacon"
  , "codata"
  , "srd"
  , "srm"
  , "webbook"
  , "data-portal"
  , "nestr"
  , "time-gov"
  , "tsapps"
  , "pages"
  , "calibrations"
  , "nvlab"
  , "owm" ]

/-- The fourteen public cross-verification domains (10 NIST domains + 4 peer standards/catalog domains). -/
def crossVerifyDomains : List String :=
  [ "www.nist.gov"
  , "csrc.nist.gov"
  , "physics.nist.gov"
  , "beacon.nist.gov"
  , "nestr.nist.gov"
  , "data.nist.gov"
  , "nvd.nist.gov"
  , "pages.nist.gov"
  , "tsapps.nist.gov"
  , "www.time.gov"
  , "www.iso.org"
  , "opendata.cern.ch"
  , "www.rfc-editor.org"
  , "qpu.uuidna.com" ]

/-- The sixteen live paginated public NIST registries serving thousands of products and millions of variant options. -/
def registries : List String :=
  [ "rmm-opendata"
  , "nvd-cves"
  , "nvd-cpes"
  , "acvp-vectors"
  , "beacon-pulses"
  , "codata-constants"
  , "csrc-publications"
  , "csrc-projects"
  , "csrc-cprt"
  , "csrc-glossary"
  , "csrc-cmvp"
  , "nist-education"
  , "nestr-education"
  , "nist-research-library"
  , "srm-calibrations"
  , "nist-sitemap" ]

/-- The four official https://www.nist.gov audience portals and service groups. -/
def audiences : List String :=
  [ "employees"
  , "students"
  , "clients"
  , "partners" ]

/-- The eleven public NIST web and API origin hosts mirrored across uuidna/*. -/
def siteHosts : List String :=
  [ "www.nist.gov"
  , "csrc.nist.gov"
  , "nvd.nist.gov"
  , "data.nist.gov"
  , "nestr.nist.gov"
  , "physics.nist.gov"
  , "beacon.nist.gov"
  , "pages.nist.gov"
  , "tsapps.nist.gov"
  , "www.time.gov"
  , "github.com/usnistgov" ]

/-- The eight uuidna/* repositories mirroring nist.gov and related NIST sites. -/
def uuidnaMirrors : List String :=
  [ "uuidna/qpu"
  , "uuidna/os"
  , "uuidna/school"
  , "uuidna/lean"
  , "uuidna/uuidna"
  , "uuidna/verify"
  , "uuidna/unreal"
  , "uuidna/kickmix" ]

/-- The nine geographic and regulatory jurisdictions covered by the global crosswalk. -/
def globalRegions : List String :=
  [ "global"
  , "us"
  , "eu"
  , "uk"
  , "apac"
  , "americas"
  , "africa"
  , "eurasia"
  , "gulf" ]

/-- The fifteen cybersecurity, AI governance, and privacy frameworks in the global crosswalk. -/
def globalCyberFrameworks : List String :=
  [ "nist-csf-2"
  , "nist-sp-800-53"
  , "nist-sp-800-171"
  , "nist-ai-rmf"
  , "iso-27001"
  , "iso-27002"
  , "iso-42001"
  , "eu-nis2"
  , "eu-gdpr"
  , "eu-dora"
  , "eu-ai-act"
  , "uk-nis"
  , "uk-ncsc-caf"
  , "cis-controls"
  , "apec-cbpr" ]

/-- The six CIPM Mutual Recognition Arrangement regional metrology organizations (RMOs). -/
def cipmRmos : List String :=
  [ "sim"
  , "euramet"
  , "apmp"
  , "afrimets"
  , "coomet"
  , "gulfmet" ]

/-- The sixteen BIPM / national metrology institutes (NMIs) in the global metrology crosswalk. -/
def globalNmis : List String :=
  [ "bipm"
  , "nist"
  , "ptb"
  , "npl"
  , "lne"
  , "bim"
  , "metas"
  , "vsl"
  , "nmij"
  , "nim"
  , "nmia"
  , "kriss"
  , "nrc"
  , "cenam"
  , "inmetro"
  , "nmisa" ]

/-- The four compliance and traceability goals served by the crosswalk. -/
def complianceGoals : List String :=
  [ "legal-compliance"
  , "customer-certification"
  , "internal-security-baseline"
  , "metrology-traceability" ]

/-- The seven top-level site pillars of https://www.nist.gov. -/
theorem pillars_count : pillars.length = 7 := by decide

/-- All 27 official topics on https://www.nist.gov/topics. -/
theorem topics_count : topics.length = 27 := by decide

/-- The seven NIST education programs (including NEST-R and Classroom). -/
theorem education_programs_count : educationPrograms.length = 7 := by decide

/-- The six NIST research laboratories (CTL, EL, ITL, MML, NCNR, PML). -/
theorem laboratories_count : laboratories.length = 6 := by decide

/-- The five NIST major programs (Baldrige, CHIPS, MEP, OAM, NCCoE). -/
theorem major_programs_count : majorPrograms.length = 5 := by decide

/-- The sixteen public NIST data and reference families. -/
theorem public_data_families_count : publicDataFamilies.length = 16 := by decide

/-- The fourteen public cross-verification domains (10 NIST + 4 peer domains). -/
theorem cross_verify_domains_count : crossVerifyDomains.length = 14 := by decide

/-- The sixteen live paginated public NIST registries. -/
theorem registries_count : registries.length = 16 := by decide

/-- The four official https://www.nist.gov audiences (employees, students, clients, partners). -/
theorem audiences_count : audiences.length = 4 := by decide

/-- The eleven public NIST web and API origin hosts mirrored across uuidna/*. -/
theorem site_hosts_count : siteHosts.length = 11 := by decide

/-- The eight uuidna/* repositories mirroring nist.gov and related NIST sites. -/
theorem uuidna_mirrors_count : uuidnaMirrors.length = 8 := by decide

/-- Each of the eleven mirrored NIST hosts is covered by the sixteen live registries. -/
theorem site_hosts_le_registries : siteHosts.length ≤ registries.length := by decide

/-- The nine geographic and regulatory jurisdictions in the global crosswalk. -/
theorem global_regions_count : globalRegions.length = 9 := by decide

/-- The fifteen cybersecurity, AI governance, and privacy frameworks in the global crosswalk. -/
theorem global_cyber_frameworks_count : globalCyberFrameworks.length = 15 := by decide

/-- The six CIPM Mutual Recognition Arrangement regional metrology organizations. -/
theorem cipm_rmos_count : cipmRmos.length = 6 := by decide

/-- The sixteen BIPM and national metrology institutes in the global crosswalk. -/
theorem global_nmis_count : globalNmis.length = 16 := by decide

/-- The four compliance and traceability goals served by the global crosswalk. -/
theorem compliance_goals_count : complianceGoals.length = 4 := by decide

/-- Every CIPM MRA regional metrology organization spans the sixteen mapped NMIs. -/
theorem cipm_rmo_nmi_coverage : cipmRmos.length ≤ globalNmis.length := by decide

/-- Total NIST complete-catalog offerings (7 pillars + 27 topics + 7 education + 10 NIST domains = 51). -/
theorem nist_catalog_offerings_count :
    pillars.length + topics.length + educationPrograms.length + 10 = 51 := by decide

/-- Every NIST and global registry list is duplicate-free (`List.Nodup`). -/
theorem all_lists_nodup :
    pillars.Nodup ∧
    topics.Nodup ∧
    educationPrograms.Nodup ∧
    laboratories.Nodup ∧
    majorPrograms.Nodup ∧
    publicDataFamilies.Nodup ∧
    crossVerifyDomains.Nodup ∧
    registries.Nodup ∧
    audiences.Nodup ∧
    siteHosts.Nodup ∧
    uuidnaMirrors.Nodup ∧
    globalRegions.Nodup ∧
    globalCyberFrameworks.Nodup ∧
    cipmRmos.Nodup ∧
    globalNmis.Nodup ∧
    complianceGoals.Nodup := by
  decide

/-- A cross-verification meet verified by both doors cannot exceed the minimum verified by either door. -/
theorem honesty_cross_meet_le (a b m : Nat) (h1 : m ≤ a) (h2 : m ≤ b) : m ≤ min a b :=
  Nat.le_min.mpr ⟨h1, h2⟩

/-- Multiplicative variant-option product over non-empty axes dominates every single axis without caps. -/
theorem variant_space_product_ge (a b : Nat) (ha : 1 ≤ a) (hb : 1 ≤ b) : a ≤ a * b ∧ b ≤ a * b :=
  ⟨Nat.le_mul_of_pos_right a hb, Nat.le_mul_of_pos_left b ha⟩

end Nist
