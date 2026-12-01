import Mathlib.AlgebraicTopology.FundamentalGroupoid.SimplyConnected
import Mathlib.Geometry.Manifold.ChartedSpace
import Mathlib.Analysis.InnerProductSpace.PiL2
import Mathlib.Computability.TuringMachine.Computable
import Mathlib.Analysis.InnerProductSpace.Laplacian
import Mathlib.Analysis.Calculus.Gradient.Basic
import Mathlib.MeasureTheory.Integral.Bochner.Basic
import Mathlib.MeasureTheory.Measure.Haar.InnerProductSpace
import Mathlib.AlgebraicGeometry.EllipticCurve.LFunction
import Mathlib.Analysis.Analytic.Order
import Mathlib.LinearAlgebra.TensorProduct.Basic
import Mathlib.LinearAlgebra.Dimension.Finrank
import Mathlib.LinearAlgebra.Span.Defs
import Mathlib.Analysis.InnerProductSpace.Basic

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

/-- The Birch and Swinnerton-Dyer conjecture as Clay states it: for every elliptic curve E over ℚ, the L-series of E continues to an
entire function whose order of vanishing at s = 1 is the rank of the group E(ℚ) of its rational points. On Mathlib's
`WeierstrassCurve.LFunction`, `LSeries`, `analyticOrderAt`, the group of points and `Module.finrank`. -/
def BirchSwinnertonDyer : Prop :=
  ∀ (W : WeierstrassCurve ℚ) [W.IsElliptic], ∃ f : ℂ → ℂ, Differentiable ℂ f ∧
    (∀ s : ℂ, 3 / 2 < s.re → f s = LSeries (fun n => (W.LFunction n : ℂ)) s) ∧
    analyticOrderAt f 1 = (Module.finrank ℚ (TensorProduct ℤ ℚ W.toAffine.Point) : ℕ∞)

/-- The data the Hodge conjecture speaks of, as an interface: the rational cohomology groups of a smooth complex projective variety, the
Hodge pieces H^{p,q} of their complexifications, and the cycle class map from its algebraic cycles of codimension p into H^{2p}. Mathlib
does not yet build these objects from a variety; until it does, the conjecture is stated relative to this interface and no proof of it
can count, since nothing ties the interface to a genuine variety. -/
structure HodgeInterface where
  /-- the rational cohomology in degree k -/
  H : ℕ → Type
  [group : ∀ k, AddCommGroup (H k)]
  [rational : ∀ k, Module ℚ (H k)]
  /-- the Hodge piece H^{p,q} of degree p + q, as a ℚ-subspace's complex span is not yet available: the classes of type (p, q) -/
  hodge : ∀ p q : ℕ, Set (H (p + q))
  /-- the algebraic cycles of codimension p -/
  cycles : ℕ → Type
  [cycleGroup : ∀ p, AddCommGroup (cycles p)]
  /-- the cycle class map into H^{2p} = H^{p + p} -/
  cl : ∀ p, cycles p →+ H (p + p)

attribute [instance] HodgeInterface.group HodgeInterface.rational HodgeInterface.cycleGroup

/-- The Hodge conjecture for the data of one variety, an interface predicate: every rational class of type (p, p) is a rational
combination of classes of algebraic cycles. On Mathlib's `Submodule.span`. Not a closed statement: it counts only once the interface is
built from a genuine smooth complex projective variety. -/
def HodgeConjectureFor (I : HodgeInterface) : Prop :=
  ∀ (p : ℕ) (x : I.H (p + p)), x ∈ I.hodge p p → x ∈ Submodule.span ℚ (Set.range (fun c => (I.cl p c : I.H (p + p))))

/-- The data Yang–Mills existence and mass gap speaks of, as an interface: a compact simple gauge group, the Hilbert space of a quantum
field theory on ℝ⁴ satisfying the Wightman axioms for that group, its vacuum and the energy spectrum of its Hamiltonian. Neither Mathlib
nor any paper yet defines quantum Yang–Mills theory rigorously; the correspondence is the field `isYangMills`, which no proof can
supply, so the predicate is stated relative to it and cannot count as solved. -/
structure YangMillsInterface where
  /-- the gauge group -/
  G : Type
  [group : Group G]
  [topology : TopologicalSpace G]
  [compact : CompactSpace G]
  /-- the Hilbert space of states -/
  Hilb : Type
  [normed : NormedAddCommGroup Hilb]
  [inner : InnerProductSpace ℂ Hilb]
  [complete : CompleteSpace Hilb]
  /-- the vacuum -/
  vacuum : Hilb
  /-- the energy spectrum of the Hamiltonian -/
  spectrum : Set ℝ
  /-- that this theory is quantum Yang–Mills theory for G, the part no definition yet captures -/
  isYangMills : Prop
  /-- that the theory is not the free one -/
  nontrivial : Prop

/-- Yang–Mills existence and mass gap for one theory, an interface predicate: if the theory is quantum Yang–Mills for its group, it is
nontrivial and its spectrum has a gap Δ > 0 above the vacuum energy 0. On Mathlib's ℝ and `Set`. Not a closed statement: it counts
only once quantum Yang–Mills theory is defined. -/
def YangMillsMassGapFor (I : YangMillsInterface) : Prop :=
  I.isYangMills → I.nontrivial ∧ ∃ Δ : ℝ, 0 < Δ ∧ ∀ E ∈ I.spectrum, E = 0 ∨ Δ ≤ E

end Millennium
