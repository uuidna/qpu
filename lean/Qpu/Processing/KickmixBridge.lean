import Mathlib

/-!
# The kickmix bridge, proved

The door reads a kickmix circuit a line at a time. Each instruction it reads has exactly one name, and the door answers how often
each name was read. Those counts are the counts of a list of names, taken over its distinct names, and they add up to the length of
the list: no instruction is counted twice and none is left out.
-/

namespace KickmixBridge

/-- The counts by name add up to the instructions read: over the distinct names of a list, how often each occurs sums to the length
of the list. `List.dedup` keeps each name once, `List.count` counts its occurrences, and Mathlib proves the sum
(`List.sum_map_count_dedup_eq_length`). -/
theorem counts_sum {α : Type*} [DecidableEq α] (names : List α) :
    (names.dedup.map fun name => names.count name).sum = names.length :=
  List.sum_map_count_dedup_eq_length names

end KickmixBridge
