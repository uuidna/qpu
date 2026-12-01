import Mathlib.AlgebraicTopology.FundamentalGroupoid.SimplyConnected
import Mathlib.Geometry.Manifold.ChartedSpace
import Mathlib.Analysis.InnerProductSpace.PiL2
import Mathlib.Computability.TuringMachine.Computable
import Mathlib.Analysis.InnerProductSpace.Laplacian
import Mathlib.Analysis.Calculus.Gradient.Basic
import Mathlib.MeasureTheory.Integral.Bochner.Basic
import Mathlib.MeasureTheory.Measure.Haar.InnerProductSpace

/-! # Qpu.General.Millennium
The Clay Millennium problems stated in Lean on Mathlib's own notions: each a statement, none a proof. The release waits until a theorem the
kernel accepts states one of them and Clay's rules verify it; a problem Mathlib cannot yet state is named with what it lacks. -/

namespace Millennium

/-- The Poincaré conjecture as Clay states it: every simply connected closed 3-manifold is homeomorphic to the 3-sphere. A closed
3-manifold is a compact Hausdorff space charted on ℝ³ (so without boundary). On Mathlib's `SimplyConnectedSpace`, `ChartedSpace`,
`CompactSpace` and `Metric.sphere`. -/
def PoincareConjecture : Prop :=
  ∀ (M : Type) [TopologicalSpace M] [T2Space M] [CompactSpace M] [ChartedSpace (EuclideanSpace ℝ (Fin 3)) M] [SimplyConnectedSpace M],
    Nonempty (M ≃ₜ Metric.sphere (0 : EuclideanSpace ℝ (Fin 4)) 1)

/-- A language of bit strings is in P when a Turing machine computes its characteristic function in polynomial time. On Mathlib's
`Turing.TM2ComputableInPolyTime`. -/
def InP (L : List Bool → Prop) : Prop :=
  ∃ f : List Bool → Bool, (∀ x, f x = true ↔ L x) ∧
    Nonempty (Turing.TM2ComputableInPolyTime (fun x : List Bool => x) (fun b : Bool => [b]) f)

/-- A word and its certificate written on one tape: the word's bits, a separator, the certificate's bits. -/
def pairCode (p : List Bool × List Bool) : List (Option Bool) := p.1.map some ++ none :: p.2.map some

/-- A language of bit strings is in NP when a polynomial-time verifier, given a certificate of polynomial length, accepts exactly its
words. On Mathlib's `Turing.TM2ComputableInPolyTime` and `Polynomial.eval`. -/
def InNP (L : List Bool → Prop) : Prop :=
  ∃ (V : List Bool × List Bool → Bool) (q : Polynomial ℕ),
    Nonempty (Turing.TM2ComputableInPolyTime pairCode (fun b : Bool => [b]) V) ∧
      ∀ x, L x ↔ ∃ w : List Bool, w.length ≤ q.eval x.length ∧ V (x, w) = true

/-- P versus NP as Clay asks it: whether every language NP verifies in polynomial time P also decides in polynomial time. A solution is
a proof of this statement or of its negation. -/
def PEqualsNP : Prop := ∀ L : List Bool → Prop, InNP L → InP L

/-- The divergence of a vector field on ℝ³: the trace of its derivative. On Mathlib's `fderiv` and `EuclideanSpace.single`. -/
noncomputable def divergence (v : EuclideanSpace ℝ (Fin 3) → EuclideanSpace ℝ (Fin 3)) (x : EuclideanSpace ℝ (Fin 3)) : ℝ :=
  ∑ i, fderiv ℝ v x (EuclideanSpace.single i 1) i

/-- Initial data as Clay asks it: smooth, divergence-free, and every derivative decaying faster than every power of the distance.
On Mathlib's `ContDiff` and `iteratedFDeriv`. -/
def ClayData (u₀ : EuclideanSpace ℝ (Fin 3) → EuclideanSpace ℝ (Fin 3)) : Prop :=
  ContDiff ℝ (⊤ : ℕ∞) u₀ ∧ (∀ x, divergence u₀ x = 0) ∧
    ∀ k K : ℕ, ∃ C : ℝ, ∀ x, ‖iteratedFDeriv ℝ k u₀ x‖ ≤ C * (1 + ‖x‖) ^ (-(K : ℝ))

/-- The Navier–Stokes problem as Clay states its part (A), existence and smoothness on ℝ³: for every viscosity ν > 0 and Clay initial
data, a smooth velocity u and pressure p on ℝ³ × [0, ∞) solve ∂ₜu + (u·∇)u = νΔu − ∇p with ∇·u = 0, start from the data, and keep a
bounded energy ∫|u|². A solution of the problem is a proof of this statement or of its negation (part C, breakdown). On Mathlib's
`InnerProductSpace.laplacianWithin`, `gradient`, `deriv`, `ContDiffOn` and the Bochner integral. -/
def NavierStokesExistenceSmoothness : Prop :=
  ∀ ν : ℝ, 0 < ν → ∀ u₀, ClayData u₀ →
    ∃ (u : ℝ → EuclideanSpace ℝ (Fin 3) → EuclideanSpace ℝ (Fin 3)) (p : ℝ → EuclideanSpace ℝ (Fin 3) → ℝ),
      ContDiffOn ℝ (⊤ : ℕ∞) (Function.uncurry u) (Set.Ici 0 ×ˢ Set.univ) ∧
      ContDiffOn ℝ (⊤ : ℕ∞) (Function.uncurry p) (Set.Ici 0 ×ˢ Set.univ) ∧
      (∀ x, u 0 x = u₀ x) ∧
      (∀ t, 0 < t → ∀ x, deriv (fun s => u s x) t + fderiv ℝ (u t) x (u t x) =
        ν • InnerProductSpace.laplacianWithin (u t) Set.univ x - gradient (p t) x) ∧
      (∀ t, 0 ≤ t → ∀ x, divergence (u t) x = 0) ∧
      ∃ C : ℝ, ∀ t, 0 ≤ t → MeasureTheory.Integrable (fun x => ‖u t x‖ ^ 2) ∧ ∫ x, ‖u t x‖ ^ 2 ≤ C

end Millennium
