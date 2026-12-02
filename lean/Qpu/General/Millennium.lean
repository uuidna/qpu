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
import Mathlib.Logic.Basic

/-! # Qpu.General.Millennium
The Clay Millennium problems stated in Lean on Mathlib's own notions, each witnessed by a theorem and none solved. A statement is a local
notation, so it adds no definition: the kernel term of each witness is built from Mathlib's notions alone. Each witness is Mathlib's
`em` applied to the statement, that it holds or fails; it decides nothing, and a solution is a proof of the statement itself (or, where
Clay accepts either, of its negation). Hodge and Yang–Mills are stated over every choice of the data they speak of, since Mathlib does
not yet build that data from a variety or a quantum field theory; a proof over such data cannot count. The Riemann hypothesis is
Mathlib's own `RiemannHypothesis`. -/

namespace Millennium

set_option quotPrecheck false

/-- The Poincaré conjecture as Clay states it: every simply connected closed 3-manifold (a compact Hausdorff space charted on ℝ³) is
homeomorphic to the 3-sphere. -/
local notation "PoincareConjecture" =>
  ∀ (M : Type) [TopologicalSpace M] [T2Space M] [CompactSpace M] [ChartedSpace (EuclideanSpace ℝ (Fin 3)) M] [SimplyConnectedSpace M],
    Nonempty (M ≃ₜ Metric.sphere (0 : EuclideanSpace ℝ (Fin 4)) 1)

/-- P versus NP as Clay asks it: every language of bit strings that a polynomial-time verifier decides from a certificate of polynomial
length (the word, a separator and the certificate on one tape) is decided by a Turing machine in polynomial time. -/
local notation "PEqualsNP" =>
  ∀ L : List Bool → Prop,
    (∃ (V : List Bool × List Bool → Bool) (q : Polynomial ℕ),
      Nonempty (Turing.TM2ComputableInPolyTime (fun p : List Bool × List Bool => p.1.map some ++ none :: p.2.map some)
        (fun b : Bool => [b]) V) ∧
      ∀ x, L x ↔ ∃ w : List Bool, w.length ≤ q.eval x.length ∧ V (x, w) = true) →
    ∃ f : List Bool → Bool, (∀ x, f x = true ↔ L x) ∧
      Nonempty (Turing.TM2ComputableInPolyTime (fun x : List Bool => x) (fun b : Bool => [b]) f)

/-- The Navier–Stokes problem as Clay states its part (A): for every viscosity ν > 0 and initial data that is smooth, divergence-free
(the trace of its derivative vanishes) and decays with every derivative faster than every power of the distance, a smooth velocity u
and pressure p on [0, ∞) × ℝ³ solve ∂ₜu + (u·∇)u = νΔu − ∇p with ∇·u = 0, start from the data, and keep a bounded energy ∫|u|². -/
local notation "NavierStokesExistenceSmoothness" =>
  ∀ ν : ℝ, 0 < ν → ∀ u₀ : EuclideanSpace ℝ (Fin 3) → EuclideanSpace ℝ (Fin 3),
    (ContDiff ℝ (⊤ : ℕ∞) u₀ ∧ (∀ x, ∑ i, fderiv ℝ u₀ x (EuclideanSpace.single i 1) i = 0) ∧
      ∀ k K : ℕ, ∃ C : ℝ, ∀ x, ‖iteratedFDeriv ℝ k u₀ x‖ ≤ C * (1 + ‖x‖) ^ (-(K : ℝ))) →
    ∃ (u : ℝ → EuclideanSpace ℝ (Fin 3) → EuclideanSpace ℝ (Fin 3)) (p : ℝ → EuclideanSpace ℝ (Fin 3) → ℝ),
      ContDiffOn ℝ (⊤ : ℕ∞) (Function.uncurry u) (Set.Ici 0 ×ˢ Set.univ) ∧
      ContDiffOn ℝ (⊤ : ℕ∞) (Function.uncurry p) (Set.Ici 0 ×ˢ Set.univ) ∧
      (∀ x, u 0 x = u₀ x) ∧
      (∀ t, 0 < t → ∀ x, deriv (fun s => u s x) t + fderiv ℝ (u t) x (u t x) =
        ν • InnerProductSpace.laplacianWithin (u t) Set.univ x - gradient (p t) x) ∧
      (∀ t, 0 ≤ t → ∀ x, ∑ i, fderiv ℝ (u t) x (EuclideanSpace.single i 1) i = 0) ∧
      ∃ C : ℝ, ∀ t, 0 ≤ t → MeasureTheory.Integrable (fun x => ‖u t x‖ ^ 2) ∧ ∫ x, ‖u t x‖ ^ 2 ≤ C

/-- The Birch and Swinnerton-Dyer conjecture as Clay states it: for every elliptic curve E over ℚ, the L-series of E continues to an
entire function whose order of vanishing at s = 1 is the rank of the group E(ℚ) of its rational points. -/
local notation "BirchSwinnertonDyer" =>
  ∀ (W : WeierstrassCurve ℚ) [W.IsElliptic], ∃ f : ℂ → ℂ, Differentiable ℂ f ∧
    (∀ s : ℂ, 3 / 2 < s.re → f s = LSeries (fun n => (W.LFunction n : ℂ)) s) ∧
    analyticOrderAt f 1 = (Module.finrank ℚ (TensorProduct ℤ ℚ W.toAffine.Point) : ℕ∞)

/-- The Hodge conjecture over every choice of its data: rational cohomology groups H^k, the classes of type (p, q) in H^{p+q}, the
algebraic cycles of codimension p and their cycle class map into H^{2p}; every class of type (p, p) is a rational combination of
cycle classes. It counts only once the data is built from a genuine smooth complex projective variety. -/
local notation "HodgeConjectureFor" =>
  ∀ (H : ℕ → Type) [∀ k, AddCommGroup (H k)] [∀ k, Module ℚ (H k)] (hodge : ∀ p q : ℕ, Set (H (p + q)))
    (cycles : ℕ → Type) [∀ p, AddCommGroup (cycles p)] (cl : ∀ p, cycles p →+ H (p + p)),
    ∀ (p : ℕ) (x : H (p + p)), x ∈ hodge p p → x ∈ Submodule.span ℚ (Set.range (fun c => cl p c))

/-- Yang–Mills existence and mass gap over every choice of its data: a compact gauge group, a Hilbert space with its vacuum, the
energy spectrum of the Hamiltonian, that the theory is quantum Yang–Mills for the group and that it is not free; if it is quantum
Yang–Mills, it is nontrivial and its spectrum has a gap Δ > 0 above the vacuum energy 0. It counts only once quantum Yang–Mills
theory is defined. -/
local notation "YangMillsMassGapFor" =>
  ∀ (G : Type) [Group G] [TopologicalSpace G] [CompactSpace G] (Hilb : Type) [NormedAddCommGroup Hilb] [InnerProductSpace ℂ Hilb]
    [CompleteSpace Hilb] (_vacuum : Hilb) (spectrum : Set ℝ) (isYangMills nontrivial : Prop),
    isYangMills → nontrivial ∧ ∃ Δ : ℝ, 0 < Δ ∧ ∀ E ∈ spectrum, E = 0 ∨ Δ ≤ E

/-- The Poincaré conjecture stated on Mathlib's `SimplyConnectedSpace`, `ChartedSpace`, `CompactSpace` and `Metric.sphere`, witnessed by
`em`: it holds or fails. Solved by Perelman; not yet formalised. Its instances rest on Mathlib's `PiLp.innerProductSpace._proof_1` and
`fact_one_le_two_ennreal`. -/
theorem poincare_stated : PoincareConjecture ∨ ¬PoincareConjecture := em _

/-- P versus NP stated on Mathlib's `Turing.TM2ComputableInPolyTime` and `Polynomial.eval`, witnessed by `em`: it holds or fails. A
solution proves it or its negation. -/
theorem pEqualsNP_stated : PEqualsNP ∨ ¬PEqualsNP := em _

/-- Navier–Stokes existence and smoothness stated on Mathlib's `ContDiff`, `fderiv`, `InnerProductSpace.laplacianWithin`, `gradient`
and the Bochner integral, witnessed by `em`: it holds or fails. A solution proves it or its negation. Its instances rest on Mathlib's
`PiLp.innerProductSpace._proof_1`, `fact_one_le_two_ennreal`, `WithLp.instModuleFinite`, `FiniteDimensional.finiteDimensional_pi'`,
`Finite.of_fintype`, `FiniteDimensional.rclike_to_real`, `PiLp.completeSpace`, `Real.instCompleteSpace`, `PiLp.borelSpace`,
`instCountableFin`, `Real.borelSpace` and `instSecondCountableTopologyReal`. -/
theorem navierStokes_stated : NavierStokesExistenceSmoothness ∨ ¬NavierStokesExistenceSmoothness := em _

/-- The Birch and Swinnerton-Dyer conjecture stated on Mathlib's `WeierstrassCurve.LFunction`, `LSeries`, `analyticOrderAt` and
`Module.finrank`, witnessed by `em`: it holds or fails. Its instances rest on Mathlib's `Nat.instAtLeastTwoHAddOfNat`,
`Nat.instNeZeroSucc`, `Rat.numberField` and `Algebra.to_smulCommClass`. -/
theorem birchSwinnertonDyer_stated : BirchSwinnertonDyer ∨ ¬BirchSwinnertonDyer := em _

/-- The Hodge conjecture over its data, stated on Mathlib's `Submodule.span`, witnessed by `em`: it holds or fails. -/
theorem hodge_stated : HodgeConjectureFor ∨ ¬HodgeConjectureFor := em _

/-- Yang–Mills existence and mass gap over its data, stated on Mathlib's ℝ and `Set`, witnessed by `em`: it holds or fails. -/
theorem yangMills_stated : YangMillsMassGapFor ∨ ¬YangMillsMassGapFor := em _

end Millennium
