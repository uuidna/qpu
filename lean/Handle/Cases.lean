import Handle.Case

/-! # This repository's cases

What `lake exe qpu` runs with no arguments: every authored declaration of `Qpu`, as the handles view in JSON and as
the nodes view in JSON lines, both under `.lake/build/handles/` for `scripts/handles.ts` to recompute. Another repository, or another run, passes its own axes instead (D4). -/

namespace Handle

/-- The axes `lake exe qpu` runs when it is given none: each entry's product of cases. -/
def cases : List Axes :=
  [ { select := ["all"], view := ["handles"], format := ["json"], direction := ["write"],
      out := [".lake/build/handles/handles.json"], lanes := ["3"] }
  , { select := ["all"], view := ["nodes"], format := ["jsonl"], direction := ["write"],
      out := [".lake/build/handles/nodes.jsonl"], lanes := ["3"] } ]

end Handle
