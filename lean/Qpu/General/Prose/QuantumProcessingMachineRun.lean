/-! # Qpu.General.Prose.QuantumProcessingMachineRun
The prose of `src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts`. Each definition is one sentence, read in TypeScript by its name from prose-index.ts;
`⟦n⟧` marks where the nth computed value goes. -/

namespace Prose

def quantumProcessingMachineRun_accept1 : String := "application/json, text/event-stream"
def quantumProcessingMachineRun_error2 : String := "⟦0⟧ does not answer tools/list as JSON-RPC; no example was replayed"
def quantumProcessingMachineRun_s3 : String := "next: ⟦0⟧ green, ⟦1⟧ red, ⟦2⟧ skipped in ⟦3⟧ s (⟦4⟧ lanes, speedup ⟦5⟧)"
def quantumProcessingMachineRun_s4 : String := "⟦0⟧: step <tool> <json> [--write] | next [--offline] [--fast] [--generators] | hook <pre-commit|commit-msg|pre-push> [git's arguments] | ⟦1⟧"

def quantumProcessingMachineRun_settle : String := "↻ settle ⟦0⟧: ⟦1⟧ step(s) read what a later wave wrote, so each runs again on the tree it left (textbook_hook_steps_monotone)"
def quantumProcessingMachineRun_repair : String := "↻ repair: ⟦0⟧ refused the commit over what the generators write, so they run once and the commit is planned again (textbook_hook_steps_monotone)"
def quantumProcessingMachineRun_fixNone : String := "red, and no failure names a fix: read the failures for how to proceed (textbook_court_audits_repo)"
def quantumProcessingMachineRun_fixStill : String := "still red after ⟦0⟧ fix(es): what stands needs more than a door call (textbook_court_audits_repo)"
def quantumProcessingMachineRun_pushedUnread : String := "hook pre-push: refused: HEAD could not be read into an index of its own, so the commit it pushes cannot be checked out and judged apart from the tree (textbook_court_audits_repo)"
def quantumProcessingMachineRun_uncovered : String := "no pipeline runs it: a gap left undone (textbook_commit_green)"
def quantumProcessingMachineRun_uncoveredSteps : String := "skipped and run by no pipeline: ⟦0⟧ (textbook_commit_green)"
def quantumProcessingMachineRun_greenCovered : String := "⟦0⟧ green, ⟦1⟧ skipped, 0 red; each skipped step run by a pipeline that names it (textbook_commit_green)"
def quantumProcessingMachineRun_greenRead : String := "read from the run whose receipt is kept at ⟦0⟧, of ⟦1⟧ (textbook_commit_green)"
def quantumProcessingMachineRun_spawnTruncated : String := "… ⟦0⟧ character(s) of this output not kept: its head and its newest tail are, so the runner holds what the command said last (textbook_shards_cover)"
def quantumProcessingMachineRun_observability : String := "◎ observability (runs=⟦0⟧, cacheHit=⟦1⟧%, slo=⟦2⟧, improvements=⟦3⟧) (textbook_observed_errors)"
def quantumProcessingMachineRun_analytics : String := "◎ analytics (steps=⟦0⟧, cacheHit=⟦1⟧%, speedup=⟦2⟧x, improvements=⟦3⟧, handle=⟦4⟧) (textbook_eta_from_receipts)"
end Prose
