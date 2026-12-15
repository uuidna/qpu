import Seal.Case

/-! # This repository's cases

What `lake exe qpu` runs with no arguments: every authored declaration of `Qpu`, as the seals view in JSON (RFC 8259) and as
the nodes view in an RFC 7464 JSON text sequence, both under `.lake/build/seals/` for the `seal` door's `kernel` mode to recompute. Another repository, or another run, passes its own axes instead (D4). -/

namespace Seal

/-- The axes `lake exe qpu` runs when it is given none: each entry's product of cases. -/
def cases : List Axes :=
  [ { select := ["all"], view := ["seals"], format := ["json"], direction := ["write"],
      out := [".lake/build/seals/seals.json"], lanes := ["3"] }
  , { select := ["all"], view := ["nodes"], format := ["json-seq"], direction := ["write"],
      out := [".lake/build/seals/nodes.json-seq"], lanes := ["3"] } ]

end Seal
