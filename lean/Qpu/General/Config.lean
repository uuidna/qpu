import Qpu.General.Textbook
import Qpu.General.Lattice

/-! # Qpu.General.Config

The configuration the connector reads, held by Lean.

Each value the connector was configured with by hand is stated here once. A value that follows from a rule is derived
from the rule and proved equal to what was typed before: the primes a hexadecimal digit can hold are computed, not
listed. A value that names a theorem is written as a name the compiler resolves, so the connector cannot be
configured with a theorem the kernel lacks. `tools/Config.lean` writes these values for the code to read. -/

namespace Config

/-- `Nat.Prime p` means that `p` is a prime number, that is, a natural number
at least 2 whose only divisors are `p` and `1`.
The theorem `Nat.prime_def` witnesses this description of a prime number. -/
def isPrime (n : Nat) : Bool := 2 ≤ n && (List.range n).all fun d => d < 2 || n % d != 0

/-- The primes a hexadecimal digit can hold: the primes below sixteen. -/
def nibblePrimes : List Nat := (List.range 16).filter isPrime

/-- The primes below sixteen are these six. -/
theorem nibble_primes : nibblePrimes = [2, 3, 5, 7, 11, 13] := by decide

/-- A formula the connector solves for a variable: its name, the theorem that states it, and its parameters. -/
structure Formula where
  /-- the name the caller asks by -/
  name : String
  /-- the theorem that states the formula -/
  witness : Lean.Name
  /-- the parameters the caller gives -/
  params : List String

/-- The formulas the connector solves. -/
def formulas : List Formula :=
  [ ⟨"order", ``textbook_order_finding, ["N", "a"]⟩
  , ⟨"shor", ``textbook_shor_reduction, ["N", "a", "order"]⟩
  , ⟨"factor", ``textbook_factors_divide, ["integer", "a"]⟩ ]

/-- The Payload plugins the connector expects to find mounted. -/
def officialPlugins : List String :=
  [ "@payloadcms/plugin-ecommerce", "@payloadcms/plugin-mcp", "@payloadcms/plugin-multi-tenant"
  , "@payloadcms/plugin-search", "@payloadcms/plugin-import-export", "@payloadcms/plugin-form-builder"
  , "@payloadcms/plugin-seo", "@payloadcms/plugin-nested-docs", "@payloadcms/plugin-redirects" ]

/-- The tools served first: the register, the decider and the verifier. -/
def clayFirst : List String := ["clay", "match", "verify"]

/-- The most theorems one chat share carries. -/
def chatShare : Nat := 12

/-- The address of the theorem ledger among the connector's resources. -/
def leanResource : String := "lean://qpu/theorems"

-- The domains bound to the Worker, each with its tenant. Wrangler's routes, the hosts the server answers and serves
-- free and the hosts the site names are built from this one list (lean/tools/Config.lean writes them).
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def tenants : List (String × String) := [("qpu.uuidna.com", "uuidna"), ("qpu.psg.bg", "psg")]

-- The smoke after a deploy probes every tenant at every path once: its requests are the tenants times the paths.
theorem deployed_probes_cover (paths : List String) : (tenants ×ˢ paths).length = tenants.length * paths.length :=
  List.length_product tenants paths

/-- The ways an operation is inserted into a circuit, and the one used when none is named. -/
def insertStrategies : List String := ["EARLIEST", "NEW", "INLINE", "NEW_THEN_INLINE"]

/-- The insert strategy used when none is named. -/
def insertDefault : String := "EARLIEST"

/-- The configuration is consistent: nine plugins, each named once; three tools served first; and the default insert strategy is one of the strategies. -/
theorem config_consistent :
    officialPlugins.length = 9 ∧ officialPlugins.eraseDups.length = 9 ∧ clayFirst.length = 3 ∧
    insertStrategies.contains insertDefault = true ∧ formulas.length = 3 := by decide

/-- The coin qubit space: the states of the qubits the coins mint. The coins mint the hexbit, and the hexbit's qubits
span this many states. No computation keeps more remembered results than this at once. -/
def coinQubitSpace : Nat := mint hexbit

/-- The coins are 2, the hexbit they mint is 4 qubits, and those span 16 states. -/
theorem coin_qubit_space : coins = 2 ∧ hexbit = 4 ∧ coinQubitSpace = 16 := ⟨coins_two, rfl, rfl⟩

/-- The PBKDF2 iteration counts Payload can hash a password with (`auth.passwordHashIterations`). -/
def passwordHashChoices : List Nat := [100000, 600000]

/-- The most PBKDF2 iterations the Workers runtime runs in one call. -/
def workerHashLimit : Nat := 100000

/-- The count this installation hashes a password with: the largest Payload offers that the Worker can run. Payload's
    own default, the largest of its choices, is past the Worker's limit, so a password could not be set there. -/
def passwordHashIterations : Nat := (passwordHashChoices.filter (· ≤ workerHashLimit)).foldl max 0

/-- The count is one Payload offers, the Worker runs it, and Payload's default does not fit the Worker. -/
theorem password_hash_fits :
    passwordHashIterations = 100000 ∧ passwordHashChoices.contains passwordHashIterations = true ∧
    passwordHashIterations ≤ workerHashLimit ∧ workerHashLimit < passwordHashChoices.foldl max 0 := by decide

/-- The workflows the repository tool serves: the points at which the tree checks itself. -/
def workflows : List String := ["pre-commit", "commit-msg", "pre-push", "post-commit", "post-push", "prepare-commit-msg", "ci", "pre-deploy", "pre-tool", "session-start", "retire", "catchup"]

/-- The workflows git itself starts. The others are started by CI, by the deploy, by an agent's harness and by the
    runner's retire and catchup. -/
def gitHooks : List String := ["pre-commit", "commit-msg", "pre-push", "post-commit", "post-push", "prepare-commit-msg"]

/-- The workflows that run after the act: they report it and cannot refuse it. -/
def afterHooks : List String := ["post-commit", "post-push"]

-- The workflows the harness of an agent starts, each with the harness event that starts it: the tree's court for a
-- session, before a tool runs.
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def agentEvents : List (String × String) := [("pre-tool", "PreToolUse"), ("session-start", "SessionStart")]

-- The harness tools that write a file. In the tree a file changes only through the machine door's patch, and
-- nothing is written outside a repository.
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def agentWriteTools : List String := ["Edit", "Write", "MultiEdit", "NotebookEdit"]

-- The harness tools that spawn agents. Their energy is measured by time against what landed, and each runs only on
-- the owner's word.
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def agentSpawnTools : List String := ["Agent", "Task", "Workflow"]

-- The harness tool that runs a shell command; the agent hook refuses one that skips or tampers with a gate.
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def agentShellTools : List String := ["Bash"]

-- The rules of an agent hook that ask the owner instead of refusing.
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def agentConfirmRules : List String := ["timed"]

/-- The hook file git reads for a workflow. Git has no hook after a push, so post-push rides `reference-transaction`,
    which git runs once the remote-tracking ref has moved; every other workflow has the hook of its own name. -/
def hookFile (workflow : String) : String := if workflow == "post-push" then "reference-transaction" else workflow

/-- Every git hook is a workflow, every agent hook is a workflow git does not start, and every other workflow is one
    CI, the deploy or the runner's retire or catchup starts. -/
theorem git_hooks_are_workflows :
    (gitHooks.all fun hook => workflows.contains hook) = true ∧ (agentEvents.all fun hook => workflows.contains hook.1 && !gitHooks.contains hook.1) = true ∧ (workflows.filter fun w => !gitHooks.contains w && !(agentEvents.map (·.1)).contains w) = ["ci", "pre-deploy", "retire", "catchup"] := by
  decide

/-- Retiring a workspace never loses work: the test the retire workflow runs, `uncommitted == 0 && onBranch && !pushing`,
    holds exactly when nothing in it is uncommitted, its head is on a branch and no push still runs in it. Proved by
    Bool.and_eq_true, beq_iff_eq, Bool.not_eq_true' and and_assoc. -/
theorem retire_keeps_work (uncommitted : Nat) (onBranch pushing : Bool) :
    (uncommitted == 0 && onBranch && !pushing) = true ↔ uncommitted = 0 ∧ onBranch = true ∧ pushing = false := by
  rw [Bool.and_eq_true, Bool.and_eq_true, beq_iff_eq, Bool.not_eq_true']
  exact and_assoc

/-- A branch caught up with its base is committed only when it is deploy green: the test the catchup workflow runs,
    `handConflicts == 0 && e2e && deploy`, holds exactly when no hand-written conflict is left, the e2e gate decoded and a
    dry-run deploy built. Proved by Bool.and_eq_true, beq_iff_eq and and_assoc. -/
theorem catchup_commits_green (handConflicts : Nat) (e2e deploy : Bool) :
    (handConflicts == 0 && e2e && deploy) = true ↔ handConflicts = 0 ∧ e2e = true ∧ deploy = true := by
  rw [Bool.and_eq_true, Bool.and_eq_true, beq_iff_eq]
  exact and_assoc

/-- Every workflow git starts has its own hook file, and the workflows after the act are among those git starts. -/
theorem hook_files_distinct :
    (gitHooks.map hookFile).eraseDups.length = gitHooks.length ∧ (afterHooks.all fun hook => gitHooks.contains hook) = true := by
  decide

-- The Payload ecommerce collections the catalog seeds in order.
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def catalogCollections : List String := ["variantTypes", "variantOptions", "products", "variants"]

-- dn_type, the first field of a ZFS dnode: the object type, which selects how every other field of that object is
-- read. The published on-disk format gives that field one byte, so 256 object types are addressable; a nibble would
-- hold sixteen, and the enumeration ZFS itself ships passes sixteen entries, so the byte is what is ported. The
-- reserved variant bits of a UUID are two and are not this field, so nothing here touches the 122 free qubits.
def dnodeTypeBits : Nat := 8
-- The object types this tree holds: the readings a theorem product carries. Each type dn_type value is its place in
-- this table counted from one, since zero is the type of an object that declares none at all.
def dnodeObjects : List String := ["example", "witness", "entanglement", "duality", "useCase"]
def dnodeTypes : List (String × Nat) := (List.range dnodeObjects.length).map (fun i => (dnodeObjects.getD i "", i + 1))

-- The variant types every theorem product carries: worked examples, cuboctahedron witnesses, kernel theorem entanglements, prover dualities and the use cases the standards define (Iso.useCases).
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def catalogVariantTypes : List String := dnodeTypes.map Prod.fst
-- The dnode type field decided: the catalogue list is the object table read by name, each value is its place in that
-- table counted from one, and the table fits inside the byte the published format gives dn_type.
theorem dnode_type_is_variant_type :
    catalogVariantTypes = dnodeTypes.map Prod.fst ∧
    dnodeTypes.map Prod.snd = (List.range dnodeObjects.length).map (· + 1) ∧
    dnodeObjects.length < 2 ^ dnodeTypeBits := by decide

-- The ACVP cases a second product tests ("products testing products via product variants"): an algorithm, the field and value
-- that pick its cases (the file's mode or a test-group field), and the mode whose port function checks each such case's own output,
-- as the native ports state them (sigGen by sigVer, encapsulation by decapsulation, encrypt by decrypt). A case not picked here is
-- checked against the ACVP reference output alone.
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def acvpTestedBy : List (String × String × String × String) :=
  [ ("ML-DSA", "mode", "sigGen", "sigVer"), ("SLH-DSA", "mode", "sigGen", "sigVer"), ("EDDSA", "mode", "sigGen", "sigVer")
  , ("ML-KEM", "function", "encapsulation", "decapsulation"), ("ACVP-AES-GCM", "direction", "encrypt", "decrypt")
  , ("ECDSA", "mode", "sigGen", "sigVer"), ("LMS", "mode", "sigGen", "sigVer")
  , ("X-WING", "function", "encapsulation", "decapsulation") ]

-- The two Lean prover duality poles carried as product variants on every theorem product: primal (constructive proof acceptance) and dual (contrapositive refutation rejection).
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def proverDualities : List String := ["primal", "dual"]

-- Every collection the harmonized Payload and VitePress SDK serves through Cloudflare.
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def sdkCollections : List String := ["variantTypes", "variantOptions", "products", "variants", "computations", "standards", "clauses"]

-- Every Payload Global served through standard Payload REST (/api/globals/{slug}), eliminating manual custom routes.
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def sdkGlobals : List String := ["catalog", "payload-ui", "pipeline", "clay-duality", "clay-1000bit", "google", "mcp-tools"]

-- The routes the Cloudflare Worker handles before falling back to static VitePress assets.
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def workerRoutes : List String := ["/", "/mcp", "/api/*", "/.well-known/*"]

-- The headers every answer of the Worker and every static asset leaves with, each as its own specification names it:
-- Content-Security-Policy (W3C CSP Level 3), X-Content-Type-Options (WHATWG Fetch), X-Frame-Options (RFC 7034),
-- Referrer-Policy (W3C Referrer Policy), Permissions-Policy (W3C Permissions Policy). Strict-Transport-Security
-- (RFC 6797) is not in the list: it is enabled on the zone, the tenant's act (quantumProcessingAudit_s27).
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def securityHeaders : List (String × String) :=
  [ ("Content-Security-Policy", "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'")
  , ("X-Content-Type-Options", "nosniff")
  , ("X-Frame-Options", "SAMEORIGIN")
  , ("Referrer-Policy", "strict-origin-when-cross-origin")
  , ("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(), usb=()") ]

-- Every Payload CMS v3 UI possibility surfaced by the Post-Quantum Payload Studio.
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def payloadUiPossibilities : List String :=
  [ "graphics.Logo", "graphics.Icon", "header", "Nav", "beforeNavLinks", "afterNavLinks", "actions"
  , "views.dashboard", "beforeDashboard", "afterDashboard", "views.account", "views.livePreview"
  , "listView", "beforeListTable", "afterListTable", "listSearchableFields", "defaultColumns", "bulkActions", "queryBuilder", "pagination"
  , "editView", "DocumentHeader", "DocumentTabs", "DocumentSidebar", "versionsDiff", "draftsAutosave", "apiInspector"
  , "tabs", "blocks", "collapsible", "row", "group", "array", "relationship", "join", "richText", "code", "json", "ui"
  , "DocumentDrawer", "ListDrawer", "CommandPalette", "Toast", "livePreviewBreakpoints", "multiTenant", "localization", "themeSwitcher" ]

-- The NIST FIPS 203, 204, 205 and X-Wing post-quantum cryptography algorithms computed live by the QPU.
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def pqcAlgorithms : List String :=
  [ "X-Wing", "ML-KEM-512", "ML-KEM-768", "ML-KEM-1024"
  , "ML-DSA-44", "ML-DSA-65", "ML-DSA-87"
  , "SLH-DSA-SHA2-128s", "SLH-DSA-SHA2-128f", "SLH-DSA-SHA2-192s", "SLH-DSA-SHA2-256s"
  , "SLH-DSA-SHA2-192f", "SLH-DSA-SHA2-256f"
  , "SLH-DSA-SHAKE-128s", "SLH-DSA-SHAKE-128f", "SLH-DSA-SHAKE-192s", "SLH-DSA-SHAKE-192f", "SLH-DSA-SHAKE-256s", "SLH-DSA-SHAKE-256f" ]

-- The NSA Commercial National Security Algorithm Suite 2.0: ML-KEM-1024 (FIPS 203) to establish keys, ML-DSA-87
-- (FIPS 204) to sign, LMS and XMSS (NIST SP 800-208) to sign firmware and software, AES-256 to encrypt, and SHA-384 or
-- SHA-512 to hash. An algorithm not in this list is outside the suite.
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def cnsa2Algorithms : List String :=
  ["ML-KEM-1024", "ML-DSA-87", "LMS", "XMSS", "AES-256-GCM", "SHA-384", "SHA-512"]

/-- No algorithm of the CNSA 2.0 suite is listed twice: by `List.nodup_iff_pairwise_ne`, a list has no duplicates when
    every two of its entries, taken in order, differ. -/
theorem cnsa2_algorithms_distinct : cnsa2Algorithms.Nodup :=
  List.nodup_iff_pairwise_ne.mpr (by decide)

end Config
