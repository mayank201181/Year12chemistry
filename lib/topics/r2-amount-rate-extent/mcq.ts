import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "r2-amount-rate-extent-m1",
    title: "Paper 1A · Set 1: Stoichiometry & Collision Kinetics (SL)",
    level: "SL",
    questions: [
      {
        id: "r2-amount-rate-extent-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Limiting reactant quotient (n / coeff)",
        question:
          "Aluminium reacts with chlorine gas according to `2Al(s) + 3Cl₂(g) → 2AlCl₃(s)`. If `0.40 mol` of `Al` is mixed with `0.45 mol` of `Cl₂`, what is the maximum amount (in `mol`) of `AlCl₃` that can be formed?",
        options: ["0.40 mol", "0.45 mol", "0.30 mol", "0.23 mol"],
        answerIndex: 2,
        hints: [
          "Divide the moles of each reactant by its stoichiometric coefficient in the balanced equation.",
          "Compare `0.40 / 2` for `Al` against `0.45 / 3` for `Cl₂`; the smaller quotient gives the limiting reactant.",
        ],
        explanation:
          "For `Al`: `0.40 / 2 = 0.20`; for `Cl₂`: `0.45 / 3 = 0.15`. Therefore `Cl₂` is the limiting reactant, so `n(AlCl₃) = (2/3) × 0.45 = 0.30 mol`. Selecting `0.40 mol` wrongly assumes `Al` is limiting simply because `0.40 < 0.45`.",
      },
      {
        id: "r2-amount-rate-extent-m1-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Theoretical and percentage yield",
        question:
          "Thermal decomposition of calcium carbonate follows `CaCO₃(s) → CaO(s) + CO₂(g)`. Heating `25.0 g` of pure `CaCO₃` (`M = 100.09 g mol⁻¹`) produces `11.2 g` of `CaO` (`M = 56.08 g mol⁻¹`). What is the percentage yield of `CaO`?",
        options: ["80.0%", "44.8%", "56.0%", "89.6%"],
        answerIndex: 0,
        hints: [
          "First find the moles of `CaCO₃` decomposed (`n = m / M`).",
          "Because the mole ratio `CaCO₃ : CaO` is `1 : 1`, multiply those moles by `56.08 g mol⁻¹` to get the theoretical mass of `CaO`.",
          "Divide the experimental mass (`11.2 g`) by the theoretical mass and multiply by 100%.",
        ],
        explanation:
          "`n(CaCO₃) = 25.0 / 100.09 = 0.2498 mol`, giving theoretical `m(CaO) = 0.2498 × 56.08 = 14.01 g`. Hence `% yield = (11.2 / 14.01) × 100% = 80.0%`. Dividing `11.2 / 25.0` directly ignores the different molar masses and gives the distractor `44.8%`.",
      },
      {
        id: "r2-amount-rate-extent-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Atom economy from balanced equation",
        question:
          "Hydrogen gas is produced industrially by steam reforming of methane: `CH₄(g) + 2H₂O(g) → CO₂(g) + 4H₂(g)`. Given `M(CH₄) = 16.05 g mol⁻¹`, `M(H₂O) = 18.02 g mol⁻¹`, and `M(H₂) = 2.02 g mol⁻¹`, what is the percentage atom economy for producing `H₂`?",
        options: ["3.88%", "23.7%", "50.3%", "15.5%"],
        answerIndex: 3,
        hints: [
          "Atom economy `= [total molar mass of desired product / total molar mass of all reactants] × 100%`.",
          "Include the stoichiometric coefficients: `4 × M(H₂)` in the numerator and `M(CH₄) + 2 × M(H₂O)` in the denominator.",
        ],
        explanation:
          "Desired product mass is `4 × 2.02 = 8.08 g mol⁻¹`; total reactant mass is `16.05 + 2(18.02) = 52.09 g mol⁻¹`. Thus atom economy `= (8.08 / 52.09) × 100% = 15.5%`. Omitting the coefficient `4` on `H₂` gives the distractor `3.88%`.",
      },
      {
        id: "r2-amount-rate-extent-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "stoichiometry-titrations",
        strategy: "Green chemistry atom economy",
        question: "Which chemical reaction has a theoretical atom economy of 100% for the indicated organic product?",
        options: [
          "CH₄(g) + Cl₂(g) → CH₃Cl(g) + HCl(g) (product: CH₃Cl)",
          "C₂H₄(g) + Br₂(l) → C₂H₄Br₂(l) (product: C₂H₄Br₂)",
          "C₆H₁₂O₆(aq) → 2C₂H₅OH(aq) + 2CO₂(g) (product: C₂H₅OH)",
          "C₂H₅Br(l) + NaOH(aq) → C₂H₅OH(aq) + NaBr(aq) (product: C₂H₅OH)",
        ],
        answerIndex: 1,
        hints: [
          "A 100% atom economy requires that every atom in the reactants ends up in the single desired product.",
          "Look for an addition reaction that produces zero co-products.",
        ],
        explanation:
          "The addition of bromine to ethene (`C₂H₄ + Br₂ → C₂H₄Br₂`) forms only one product, so 100% of reactant atoms are incorporated into the desired molecule. Substitution (`CH₃Cl + HCl`, `C₂H₅OH + NaBr`) and fermentation (`+ 2CO₂`) all generate waste co-products.",
      },
      {
        id: "r2-amount-rate-extent-m1-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Avogadro's law for reacting gases",
        question:
          "Ethane burns completely in oxygen: `2C₂H₆(g) + 7O₂(g) → 4CO₂(g) + 6H₂O(l)`. If `20 cm³` of `C₂H₆(g)` reacts with `100 cm³` of `O₂(g)` and the mixture is cooled to room temperature and pressure (where water is liquid), what is the total volume of gas remaining?",
        options: ["40 cm³", "60 cm³", "70 cm³", "130 cm³"],
        answerIndex: 2,
        hints: [
          "At constant `T` and `p`, gas volume ratios equal mole ratios (`2 : 7 : 4`).",
          "Find which gas is limiting, how much excess `O₂` remains unreacted, and how much `CO₂(g)` is formed.",
          "Remember `H₂O(l)` is a liquid at room temperature, so it contributes negligible gas volume.",
        ],
        explanation:
          "`20 cm³` of `C₂H₆` requires `(7/2) × 20 = 70 cm³` of `O₂`, leaving `100 − 70 = 30 cm³` of excess `O₂(g)`. It produces `(4/2) × 20 = 40 cm³` of `CO₂(g)`, while `H₂O(l)` condenses. Total remaining gas `= 30 + 40 = 70 cm³`. Choosing `40 cm³` forgets the unreacted excess `O₂`.",
      },
      {
        id: "r2-amount-rate-extent-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Volumetric titration stoichiometry",
        question:
          "In an acid–base titration, `25.0 cm³` of `0.160 mol dm⁻³ NaOH(aq)` exactly neutralises `20.0 cm³` of `H₂SO₄(aq)` according to `H₂SO₄(aq) + 2NaOH(aq) → Na₂SO₄(aq) + 2H₂O(l)`. What is the concentration of `H₂SO₄(aq)`?",
        options: ["0.100 mol dm⁻³", "0.200 mol dm⁻³", "0.400 mol dm⁻³", "0.064 mol dm⁻³"],
        answerIndex: 0,
        hints: [
          "Convert `25.0 cm³` to `dm³` and compute `n(NaOH) = c × V`.",
          "Use the `1 : 2` stoichiometric ratio to find `n(H₂SO₄)`, then divide by `0.0200 dm³`.",
        ],
        explanation:
          "`n(NaOH) = 0.160 × 0.0250 = 0.00400 mol`. Because `H₂SO₄` is diprotic (`1 : 2` ratio), `n(H₂SO₄) = 0.00200 mol`, giving `c = 0.00200 / 0.0200 = 0.100 mol dm⁻³`. Choosing `0.200 mol dm⁻³` forgets to divide by 2 for the diprotic stoichiometry.",
      },
      {
        id: "r2-amount-rate-extent-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "stoichiometry-titrations",
        strategy: "Spectator ions and net ionic equations",
        question:
          "When aqueous silver nitrate (`AgNO₃(aq)`) is mixed with aqueous sodium chloride (`NaCl(aq)`), a white precipitate of silver chloride forms. What is the balanced net ionic equation?",
        options: [
          "AgNO₃(aq) + Cl⁻(aq) → AgCl(s) + NO₃⁻(aq)",
          "Ag⁺(aq) + Cl⁻(aq) → AgCl(s)",
          "Na⁺(aq) + NO₃⁻(aq) → NaNO₃(aq)",
          "Ag⁺(aq) + NaCl(aq) → AgCl(s) + Na⁺(aq)",
        ],
        answerIndex: 1,
        hints: [
          "Write all soluble ionic compounds (`AgNO₃`, `NaCl`, `NaNO₃`) as separated aqueous ions, keeping insoluble `AgCl(s)` intact.",
          "Cancel the spectator ions (`Na⁺` and `NO₃⁻`) that appear identically on both sides.",
        ],
        explanation:
          "Splitting strong electrolytes gives `Ag⁺(aq) + NO₃⁻(aq) + Na⁺(aq) + Cl⁻(aq) → AgCl(s) + Na⁺(aq) + NO₃⁻(aq)`. Cancelling spectator ions `Na⁺(aq)` and `NO₃⁻(aq)` leaves `Ag⁺(aq) + Cl⁻(aq) → AgCl(s)`. Soluble salts like `AgNO₃(aq)` and `NaCl(aq)` must be dissociated in ionic equations.",
      },
      {
        id: "r2-amount-rate-extent-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Back-titration subtraction",
        question:
          "A solid sample of a metal carbonate `MCO₃(s)` reacts with an excess `0.0200 mol` of `HCl(aq)` (`MCO₃ + 2HCl → MCl₂ + H₂O + CO₂`). The unreacted excess `HCl` is neutralised by `15.0 cm³` of `0.400 mol dm⁻³ NaOH(aq)`. How many moles of `MCO₃` were in the sample?",
        options: ["0.0140 mol", "0.00600 mol", "0.0100 mol", "0.00700 mol"],
        answerIndex: 3,
        hints: [
          "Calculate `n_excess(HCl) = n(NaOH) = c × V` (remember `15.0 cm³ = 0.0150 dm³`).",
          "Subtract `n_excess(HCl)` from `0.0200 mol` to find `n_reacted(HCl)`, then divide by `2` for the `1 : 2` ratio with `MCO₃`.",
        ],
        explanation:
          "`n_excess(HCl) = 0.400 × 0.0150 = 0.00600 mol`, so `n_reacted(HCl) = 0.0200 − 0.00600 = 0.0140 mol`. Since `1 mol MCO₃` consumes `2 mol HCl`, `n(MCO₃) = 0.0140 / 2 = 0.00700 mol`. Selecting `0.0140 mol` stops before applying the `1 : 2` mole ratio.",
      },
      {
        id: "r2-amount-rate-extent-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "collision-theory-kinetics",
        strategy: "Stoichiometric rate ratios",
        question:
          "In the catalytic oxidation of ammonia, `4NH₃(g) + 5O₂(g) → 4NO(g) + 6H₂O(g)`, oxygen is consumed at an average rate of `0.15 mol dm⁻³ s⁻¹`. What is the average rate of formation of `H₂O(g)` during the same interval?",
        options: ["0.18 mol dm⁻³ s⁻¹", "0.13 mol dm⁻³ s⁻¹", "0.15 mol dm⁻³ s⁻¹", "0.90 mol dm⁻³ s⁻¹"],
        answerIndex: 0,
        hints: [
          "The rates of change of individual species are proportional to their balanced stoichiometric coefficients.",
          "Multiply the rate of `O₂` consumption by the ratio `6 / 5`.",
        ],
        explanation:
          "From `-(1/5)Δ[O₂]/Δt = +(1/6)Δ[H₂O]/Δt`, the rate of formation of `H₂O` is `(6/5) × 0.15 = 0.18 mol dm⁻³ s⁻¹`. Multiplying by `5/6` (`0.13`) inverts the stoichiometric ratio.",
      },
      {
        id: "r2-amount-rate-extent-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "collision-theory-kinetics",
        strategy: "Selecting an experimental rate method",
        question:
          "Why is monitoring mass loss on a `±0.01 g` top-pan balance generally unsuitable for tracking the rate of `Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)`?",
        options: [
          "Hydrogen gas dissolves rapidly in water, preventing any gas from escaping the flask.",
          "Magnesium chloride precipitates out of solution, increasing the total mass on the balance.",
          "Hydrogen gas has a very low molar mass, making the total mass change too small to resolve.",
          "Hydrochloric acid evaporates instantly at room temperature, halting the chemical reaction.",
        ],
        answerIndex: 2,
        hints: [
          "Compare the molar mass of `H₂` (`2.02 g mol⁻¹`) with `CO₂` (`44.01 g mol⁻¹`).",
          "Calculate the mass loss if `0.005 mol` of `H₂` escapes (`0.01 g` total across the whole run!).",
        ],
        explanation:
          "Because `H₂` has a molar mass of only `2.02 g mol⁻¹`, even `100 cm³` of `H₂` weighs less than `0.01 g`, yielding huge percentage uncertainty on a `±0.01 g` balance — a gas syringe is far more accurate. `H₂` is nearly insoluble in water and `MgCl₂` is soluble.",
      },
      {
        id: "r2-amount-rate-extent-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "collision-theory-kinetics",
        strategy: "Collision theory temperature effect",
        question:
          "What is the primary reason why raising the temperature of a reacting mixture by `10 K` often approximately doubles the rate of reaction?",
        options: [
          "The activation energy of the reaction decreases substantially as temperature rises.",
          "A much greater fraction of particles possess kinetic energy greater than or equal to E_a.",
          "The average speed of particles doubles, doubling the total collision frequency.",
          "The steric orientation requirement disappears once molecules gain thermal energy.",
        ],
        answerIndex: 1,
        hints: [
          "Does temperature change `E_a`, or does it change the energy distribution of the particles?",
          "Compare the tiny rise in collision speed (`∝ √T`) with the exponential expansion of the high-energy tail past `E_a`.",
        ],
        explanation:
          "Higher temperature shifts the Maxwell–Boltzmann distribution rightward, dramatically enlarging the fraction of particles with `E ≥ E_a`. Temperature does NOT lower `E_a` (only a catalyst does that), and collision speed grows by only ~1.7% for a `10 K` rise near `300 K`.",
      },
      {
        id: "r2-amount-rate-extent-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "collision-theory-kinetics",
        strategy: "Maxwell–Boltzmann curve transformation",
        question:
          "A fixed sample of gas molecules is heated from `T₁` to a higher temperature `T₂`. How does its Maxwell–Boltzmann kinetic energy distribution change?",
        options: [
          "The peak shifts to higher energy and rises taller, while the total area increases.",
          "The peak shifts to lower energy and drops lower, while the total area stays constant.",
          "The curve shape remains identical, while the vertical E_a marker moves to the left.",
          "The peak shifts to higher energy and drops lower, while the total area stays constant.",
        ],
        answerIndex: 3,
        hints: [
          "What does the total area under a Maxwell–Boltzmann curve represent for a fixed number of moles?",
          "If the curve spreads out to higher energies while keeping the same total area, what must happen to the peak height?",
        ],
        explanation:
          "Total area equals the total number of particles, so it stays constant. As mean kinetic energy rises, the peak shifts right (higher energy) and lowers so that the broadened high-energy tail conserves total area. Shifting `E_a` leftward describes a catalyst, not heating.",
      },
      {
        id: "r2-amount-rate-extent-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "collision-theory-kinetics",
        strategy: "Catalyst effect on energetics and kinetics",
        question:
          "How does adding an effective catalyst affect a reaction's activation energy (`E_a`), enthalpy change (`ΔH`), and Maxwell–Boltzmann energy distribution at constant temperature?",
        options: [
          "Lowers E_a, makes ΔH more negative, and shifts the curve peak to higher energy.",
          "Leaves E_a unchanged, leaves ΔH unchanged, and raises the curve peak higher.",
          "Lowers E_a via a new pathway, leaves ΔH unchanged, and leaves the curve unchanged.",
          "Lowers E_a via a new pathway, lowers ΔH equally, and leaves the curve unchanged.",
        ],
        answerIndex: 2,
        hints: [
          "Remember `ΔH` depends only on the initial reactants and final products (state function).",
          "At fixed temperature, does a catalyst change the kinetic energy distribution of the molecules?",
        ],
        explanation:
          "A catalyst provides an alternative pathway with a lower `E_a` without altering reactant or product enthalpies (`ΔH` unchanged) or particle kinetic energies (Maxwell–Boltzmann curve unchanged; only the vertical `E_a` threshold shifts leftward).",
      },
      {
        id: "r2-amount-rate-extent-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "collision-theory-kinetics",
        strategy: "Comparing volume–time curves",
        question:
          "In Run 1, excess `CaCO₃` chips react with `50.0 cm³` of `1.00 mol dm⁻³ HCl(aq)`. In Run 2 at the same temperature, excess `CaCO₃` chips of identical size react with `25.0 cm³` of `2.00 mol dm⁻³ HCl(aq)`. Compared to Run 1, how does Run 2's `CO₂` volume–time curve behave?",
        options: [
          "Steeper initial gradient and the same final volume of CO₂ gas.",
          "Steeper initial gradient and half the final volume of CO₂ gas.",
          "Same initial gradient and double the final volume of CO₂ gas.",
          "Gentler initial gradient and the same final volume of CO₂ gas.",
        ],
        answerIndex: 0,
        hints: [
          "Compare the initial `[HCl]` in Run 2 vs Run 1 to predict the initial rate (gradient).",
          "Calculate `n(HCl) = c × V` in both runs (`HCl` is the limiting reactant) to compare the final plateau height.",
        ],
        explanation:
          "Both runs contain `0.0500 mol` of limiting `HCl` (`0.050 × 1.00 = 0.025 × 2.00`), so they produce the exact same final volume of `CO₂`. Because Run 2 starts at twice the `[HCl]` (`2.00 mol dm⁻³`), collision frequency is higher and the initial gradient is steeper.",
      },
      {
        id: "r2-amount-rate-extent-m1-q15",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "collision-theory-kinetics",
        strategy: "Reading concentration–time curves",
        question:
          "On a graph of reactant concentration `[R]` (y-axis) plotted against time `t` (x-axis) for a typical reaction going to completion, what does the magnitude of the gradient of the tangent at `t = 30 s` represent?",
        options: [
          "The average rate of reaction over the first 30 seconds.",
          "The instantaneous rate of reaction at exactly t = 30 s.",
          "The activation energy required for collisions at t = 30 s.",
          "The total amount of product formed by t = 30 s.",
        ],
        answerIndex: 1,
        hints: [
          "Recall the calculus/graphical meaning of a tangent line at a single point versus a chord joining `t = 0` to `t = 30 s`.",
        ],
        explanation:
          "The gradient of the tangent at a single instant `t = 30 s` gives `−d[R]/dt`, the instantaneous rate at `30 s`. The average rate over `0` to `30 s` would be the slope of the secant chord joining `(0, [R]₀)` and `(30, [R]₃₀)`.",
      },
      {
        id: "r2-amount-rate-extent-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Working backward from percentage yield",
        question:
          "Aluminium is extracted from molten alumina via `2Al₂O₃(l) → 4Al(l) + 3O₂(g)`. Given `M(Al₂O₃) = 101.96 g mol⁻¹` and `M(Al) = 26.98 g mol⁻¹`, if an industrial cell operates at `80.0%` yield, what minimum mass of pure `Al₂O₃` is needed to obtain `21.58 g` of aluminium?",
        options: ["32.6 g", "40.8 g", "102 g", "51.0 g"],
        answerIndex: 3,
        hints: [
          "Convert the desired experimental mass (`21.58 g`) to moles of `Al`, then divide by `0.800` to obtain the theoretical moles of `Al` required.",
          "Apply the `2 : 4` (`1 : 2`) stoichiometric ratio between `Al₂O₃` and `Al`, then multiply by `101.96 g mol⁻¹`.",
        ],
        explanation:
          "`n(Al)_actual = 21.58 / 26.98 = 0.7999 mol`. Because yield is `80.0%`, theoretical `n(Al) = 0.7999 / 0.800 = 1.000 mol`. From the `2 : 4` ratio, `n(Al₂O₃) = 0.5000 mol`, giving `m(Al₂O₃) = 0.5000 × 101.96 = 51.0 g`. Multiplying by `0.800` instead of dividing gives the trap `32.6 g`, while ignoring the `80.0%` yield gives `40.8 g`.",
      },
      {
        id: "r2-amount-rate-extent-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Volumetric dilution factor before titration",
        question:
          "A `25.0 cm³` sample of commercial vinegar (`CH₃COOH(aq)`) is diluted with distilled water to `250.0 cm³` in a volumetric flask. A `25.0 cm³` aliquot of this diluted vinegar requires `20.00 cm³` of `0.100 mol dm⁻³ NaOH(aq)` for neutralisation (`CH₃COOH + NaOH → CH₃COONa + H₂O`). What is the concentration of `CH₃COOH` in the original undiluted vinegar?",
        options: ["0.800 mol dm⁻³", "0.0800 mol dm⁻³", "1.25 mol dm⁻³", "0.00800 mol dm⁻³"],
        answerIndex: 0,
        hints: [
          "Calculate `n(NaOH) = c × V` (with `V` in `dm³`) to find the moles of `CH₃COOH` in the `25.0 cm³` diluted aliquot.",
          "Find `[CH₃COOH]` in the diluted solution, then multiply by the dilution factor `250.0 / 25.0 = 10`.",
        ],
        explanation:
          "`n(NaOH) = 0.100 × 0.02000 = 0.00200 mol = n(CH₃COOH)` in the `25.0 cm³` diluted aliquot, so `[CH₃COOH]_diluted = 0.00200 / 0.0250 = 0.0800 mol dm⁻³`. Multiplying by the `10`-fold dilution factor (`250.0 / 25.0`) gives `0.800 mol dm⁻³` for the undiluted vinegar. Stopping at `0.0800 mol dm⁻³` forgets the dilution factor.",
      },
      {
        id: "r2-amount-rate-extent-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "collision-theory-kinetics",
        strategy: "Matching rate-monitoring method to ion change",
        question:
          "For which aqueous reaction is monitoring **electrical conductivity** at constant temperature the most suitable experimental method for tracking reaction rate?",
        options: [
          "CH₃CH=CH₂(aq) + Br₂(aq) → CH₃CHBrCH₂Br(aq)",
          "C₆H₁₂O₆(aq) → 2C₂H₅OH(aq) + 2CO₂(g)",
          "BrO₃⁻(aq) + 5Br⁻(aq) + 6H⁺(aq) → 3Br₂(aq) + 3H₂O(l)",
          "2H₂O₂(aq) → 2H₂O(l) + O₂(g)",
        ],
        answerIndex: 2,
        hints: [
          "Electrical conductivity tracks changes in the total concentration or mobility of mobile ions in solution.",
          "Count the aqueous ions on the reactant side versus the product side in each equation.",
        ],
        explanation:
          "In `BrO₃⁻(aq) + 5Br⁻(aq) + 6H⁺(aq) → 3Br₂(aq) + 3H₂O(l)`, twelve moles of aqueous ions (including highly mobile `H⁺`) are consumed to produce neutral covalent molecules, causing a large measurable drop in conductivity. The other reactions involve only uncharged molecular species, so conductivity stays negligible throughout.",
      },
      {
        id: "r2-amount-rate-extent-m1-q19",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "collision-theory-kinetics",
        strategy: "Geometric features of the Maxwell–Boltzmann curve",
        question:
          "Which statement accurately describes the features of a Maxwell–Boltzmann kinetic energy distribution curve for a fixed sample of gas at temperature `T`?",
        options: [
          "The curve begins above the origin and touches the energy axis at a finite maximum energy.",
          "The curve is symmetric about its peak, so mean energy equals most probable energy.",
          "The peak height represents the total number of particles with kinetic energy ≥ E_a.",
          "The curve starts at the origin, has mean energy right of its peak, and is asymptotic at high energy.",
        ],
        answerIndex: 3,
        hints: [
          "Check how many particles have zero kinetic energy and whether there is a strict upper cut-off to kinetic energy.",
        ],
        explanation:
          "A Maxwell–Boltzmann curve starts at `(0, 0)` (no particles have zero energy), is positively skewed so the mean energy lies to the right of the most probable energy peak `E_mp`, and approaches the energy axis asymptotically without touching it. A common mistake is thinking the peak height — rather than the total area — represents particle number.",
      },
      {
        id: "r2-amount-rate-extent-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "collision-theory-kinetics",
        strategy: "Limiting-reactant shift and surface area on rate curves",
        question:
          "In Experiment X, `0.020 mol` of zinc powder reacts with `50.0 cm³` of `1.00 mol dm⁻³ HCl(aq)` (`Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)`). In Experiment Y at the same temperature, `0.020 mol` of zinc granules reacts with `50.0 cm³` of `0.60 mol dm⁻³ HCl(aq)`. How does Experiment Y's `H₂` volume–time curve compare to Experiment X's?",
        options: [
          "Steeper initial gradient and the same final volume of H₂ gas.",
          "Gentler initial gradient and a lower final volume of H₂ gas.",
          "Gentler initial gradient and the same final volume of H₂ gas.",
          "Same initial gradient and a lower final volume of H₂ gas.",
        ],
        answerIndex: 1,
        hints: [
          "Compare both surface area (granules vs powder) and `[HCl]` (`0.60` vs `1.00 mol dm⁻³`) to predict the initial gradient.",
          "Identify the limiting reactant in BOTH experiments (`n(HCl) / 2` vs `n(Zn) / 1`) before predicting the final plateau height!",
        ],
        explanation:
          "In Experiment X, `n(HCl) = 0.050 mol` (`0.050/2 = 0.025 > 0.020`), so `Zn` is limiting and `0.020 mol H₂` forms. In Experiment Y, `n(HCl) = 0.030 mol` (`0.030/2 = 0.015 < 0.020`), so `HCl` becomes limiting and only `0.015 mol H₂` forms (lower plateau). Lower surface area and lower `[HCl]` also give a gentler initial gradient. Predicting the same final volume wrongly assumes `Zn` stays limiting in both runs.",
      },
    ],
  },
  {
    id: "r2-amount-rate-extent-m2",
    title: "Paper 1A · Set 2: Equilibrium, Titrations & Kinetics (SL)",
    level: "SL",
    questions: [
      {
        id: "r2-amount-rate-extent-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Criteria for dynamic equilibrium",
        question: "Which statement is ALWAYS true for a reversible chemical system at dynamic equilibrium in a closed container?",
        options: [
          "The concentrations of reactants and products are numerically equal.",
          "The forward and reverse reaction rates are equal and non-zero.",
          "Both the forward and reverse reactions have completely stopped.",
          "The value of K_c equals 1.0 regardless of the temperature.",
        ],
        answerIndex: 1,
        hints: [
          "Distinguish carefully between 'constant' concentrations and 'equal' concentrations.",
          "What does the word 'dynamic' signify about the microscopic forward and reverse processes?",
        ],
        explanation:
          "At dynamic equilibrium, forward and reverse reactions continue at equal non-zero rates, keeping macroscopic concentrations constant (though usually not equal, and `K_c` can be any positive number depending on the reaction and temperature).",
      },
      {
        id: "r2-amount-rate-extent-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Heterogeneous equilibrium expressions",
        question:
          "Calcium carbonate decomposes reversibly in a sealed kiln: `CaCO₃(s) ⇌ CaO(s) + CO₂(g)`. What is the correct equilibrium constant expression `K_c`?",
        options: [
          "K_c = ([CaO][CO₂]) / [CaCO₃]",
          "K_c = [CaCO₃] / ([CaO][CO₂])",
          "K_c = 1 / [CO₂]",
          "K_c = [CO₂]",
        ],
        answerIndex: 3,
        hints: [
          "Check the physical state symbols `(s)` and `(g)` in the equation.",
          "Pure solids and pure liquids have constant density/concentration and are omitted from `K_c`.",
        ],
        explanation:
          "Both `CaCO₃(s)` and `CaO(s)` are pure solids whose activities are constant and excluded from `K_c`. Only the gaseous product `CO₂(g)` appears, leaving `K_c = [CO₂]`. Writing the solids in gives `([CaO][CO₂]) / [CaCO₃]`, which is wrong.",
      },
      {
        id: "r2-amount-rate-extent-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Algebraic manipulation of K_c",
        question:
          "At a given temperature, `2SO₂(g) + O₂(g) ⇌ 2SO₃(g)` has `K_c = 16`. At the same temperature, what is the value of `K_c'` for `SO₃(g) ⇌ SO₂(g) + ½O₂(g)`?",
        options: ["0.25", "0.0625", "4.0", "0.50"],
        answerIndex: 0,
        hints: [
          "Notice two changes from the original equation: the equation is reversed AND all coefficients are multiplied by `1/2`.",
          "Reversing inverts `K_c` (`1 / 16`); multiplying coefficients by `1/2` takes the square root.",
        ],
        explanation:
          "Reversing the reaction gives `1 / K_c = 1/16`, and halving all stoichiometric coefficients raises the constant to the power `1/2`: `K_c' = (1/16)^(1/2) = 1/4 = 0.25`. Forgetting the square root gives `0.0625`; forgetting to invert gives `4.0`.",
      },
      {
        id: "r2-amount-rate-extent-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Le Chatelier pressure/volume stress",
        question:
          "Consider the gaseous equilibrium `N₂O₄(g) ⇌ 2NO₂(g)` inside a syringe at constant temperature. If the plunger is pushed in to halve the container volume, what happens to the equilibrium position and the value of `K_c`?",
        options: [
          "Shifts right toward NO₂ and K_c increases.",
          "Shifts left toward N₂O₄ and K_c decreases.",
          "Shifts left toward N₂O₄ and K_c stays unchanged.",
          "No shift occurs and K_c stays unchanged.",
        ],
        answerIndex: 2,
        hints: [
          "Halving the volume doubles total pressure; Le Chatelier says the system shifts toward fewer moles of gas.",
          "Compare gaseous moles on the left (`1 mol`) vs right (`2 mol`), and remember which single variable changes `K_c`.",
        ],
        explanation:
          "Increasing pressure favours the side with fewer moles of gas (`1 mol N₂O₄` vs `2 mol NO₂`), so the position shifts left. Because temperature is held constant, `K_c` remains completely unchanged.",
      },
      {
        id: "r2-amount-rate-extent-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Temperature effect on exothermic K_c",
        question:
          "For the exothermic equilibrium `2NO₂(g) ⇌ N₂O₄(g)`, `ΔH⊖ = −57 kJ mol⁻¹`. When the temperature of the sealed vessel is increased, how do the equilibrium position and `K_c` change?",
        options: [
          "Shifts right toward N₂O₄ and K_c increases.",
          "Shifts right toward N₂O₄ and K_c decreases.",
          "Shifts left toward NO₂ and K_c stays constant.",
          "Shifts left toward NO₂ and K_c decreases.",
        ],
        answerIndex: 3,
        hints: [
          "Increasing temperature favours the endothermic direction to absorb the added heat.",
          "Since the forward reaction is exothermic (`ΔH < 0`), the reverse reaction is endothermic — what does that do to `[products] / [reactants]`?",
        ],
        explanation:
          "Heating favours the endothermic reverse reaction (`N₂O₄ → 2NO₂`), shifting equilibrium left. Because `[N₂O₄]` decreases and `[NO₂]` increases, the ratio `K_c = [N₂O₄] / [NO₂]²` decreases.",
      },
      {
        id: "r2-amount-rate-extent-m2-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Catalyst in reversible systems",
        question:
          "Iron powder is added as a catalyst to the Haber equilibrium `N₂(g) + 3H₂(g) ⇌ 2NH₃(g)`. What is the effect of the iron catalyst on the system?",
        options: [
          "Increases only the forward rate, shifting equilibrium toward NH₃.",
          "Increases forward and reverse rates equally, leaving K_c unchanged.",
          "Lowers the enthalpy change ΔH, increasing the equilibrium yield.",
          "Increases the equilibrium constant K_c without altering reaction rates.",
        ],
        answerIndex: 1,
        hints: [
          "A catalyst lowers the transition-state barrier by the exact same energy `ΔE_a` for both the forward and reverse pathways.",
        ],
        explanation:
          "Lowering the activation energy barrier equally for both directions accelerates forward and reverse rates by the same factor. Thus equilibrium is attained faster, while both the equilibrium position and `K_c` remain unaltered.",
      },
      {
        id: "r2-amount-rate-extent-m2-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Interpreting magnitude of K_c",
        question:
          "At `298 K`, a reversible reaction `A(g) + B(g) ⇌ 2C(g)` has `K_c = 4.2 × 10⁻¹²`. What can be validly concluded from this value alone?",
        options: [
          "The forward reaction proceeds at an extremely slow rate at 298 K.",
          "Products C strongly predominate over reactants A and B at equilibrium.",
          "Reactants A and B strongly predominate over product C at equilibrium.",
          "The forward reaction must be strongly exothermic under standard conditions.",
        ],
        answerIndex: 2,
        hints: [
          "Recall that `K_c = [products] / [reactants]` measures equilibrium extent, NOT reaction rate.",
          "If `K_c ≪ 1`, is the numerator or denominator much larger at equilibrium?",
        ],
        explanation:
          "Because `K_c = 4.2 × 10⁻¹² ≪ 1`, the denominator `[A][B]` is vastly larger than `[C]²`, meaning reactants strongly predominate at equilibrium. `K_c` gives no information about reaction rate or the sign of `ΔH`.",
      },
      {
        id: "r2-amount-rate-extent-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Haber process kinetics vs equilibrium compromise",
        question:
          "In the Haber process (`N₂(g) + 3H₂(g) ⇌ 2NH₃(g)`, `ΔH = −92 kJ mol⁻¹`), why is a compromise temperature of about `450 °C` used instead of `100 °C`?",
        options: [
          "At 100 °C the reaction rate is too slow for economical production despite a higher K_c.",
          "At 450 °C the exothermic forward reaction has a larger equilibrium constant K_c.",
          "At 100 °C nitrogen gas condenses to a liquid and stops colliding with hydrogen.",
          "At 450 °C the iron catalyst shifts the equilibrium position further toward ammonia.",
        ],
        answerIndex: 0,
        hints: [
          "Compare equilibrium yield (thermodynamics) with reaction speed (kinetics) at `100 °C` vs `450 °C`.",
          "Think about the huge bond enthalpy of the `N≡N` triple bond and how few molecules have enough energy to cross that activation-energy barrier at a low temperature.",
        ],
        explanation:
          "Although `100 °C` gives a higher equilibrium yield (larger `K_c`) for this exothermic synthesis, the high activation energy of breaking `N≡N` makes the rate unacceptably slow. Running at `450 °C` with an Fe catalyst balances fast rate with reasonable conversion.",
      },
      {
        id: "r2-amount-rate-extent-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Redox titration stoichiometry",
        question:
          "Acidified potassium manganate(VII) oxidises iron(II) ions: `MnO₄⁻(aq) + 5Fe²⁺(aq) + 8H⁺(aq) → Mn²⁺(aq) + 5Fe³⁺(aq) + 4H₂O(l)`. If `20.0 cm³` of `0.0200 mol dm⁻³ KMnO₄(aq)` exactly reacts with `25.0 cm³` of `Fe²⁺(aq)`, what is `[Fe²⁺]`?",
        options: ["0.0160 mol dm⁻³", "0.00320 mol dm⁻³", "0.0400 mol dm⁻³", "0.0800 mol dm⁻³"],
        answerIndex: 3,
        hints: [
          "Compute `n(MnO₄⁻) = 0.0200 × 0.0200 = 4.00 × 10⁻⁴ mol`.",
          "Multiply by `5` (from the `1 : 5` stoichiometry) to get `n(Fe²⁺)`, then divide by `0.0250 dm³`.",
        ],
        explanation:
          "`n(MnO₄⁻) = 0.0200 × 0.0200 = 4.00 × 10⁻⁴ mol`. From the `1 : 5` ratio, `n(Fe²⁺) = 5 × 4.00 × 10⁻⁴ = 2.00 × 10⁻³ mol`. Dividing by `0.0250 dm³` gives `[Fe²⁺] = 0.0800 mol dm⁻³`. Forgetting the factor of 5 yields `0.0160 mol dm⁻³`.",
      },
      {
        id: "r2-amount-rate-extent-m2-q10",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Molar gas volume at IB STP",
        question:
          "Magnesium reacts with excess hydrochloric acid: `Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)`. Using the IB STP molar gas volume (`22.7 dm³ mol⁻¹` at `273 K, 100 kPa`), what volume of `H₂(g)` is produced from `0.0500 mol` of `Mg`?",
        options: ["1.14 dm³", "2.27 dm³", "0.568 dm³", "1.20 dm³"],
        answerIndex: 0,
        hints: [
          "The mole ratio `Mg : H₂` is `1 : 1`, so `n(H₂) = 0.0500 mol`.",
          "Multiply `n(H₂)` by `22.7 dm³ mol⁻¹`.",
        ],
        explanation:
          "`n(H₂) = n(Mg) = 0.0500 mol`, so `V(H₂) = 0.0500 × 22.7 = 1.135 dm³ ≈ 1.14 dm³` to 3 s.f. Using `24.0 dm³ mol⁻¹` (RTP) gives `1.20 dm³`, whereas multiplying by `2` from the `HCl` coefficient wrongly gives `2.27 dm³`.",
      },
      {
        id: "r2-amount-rate-extent-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Calculating unreacted excess reactant",
        question:
          "Hydrogen and oxygen react according to `2H₂(g) + O₂(g) → 2H₂O(l)`. When `5.0 mol` of `H₂` reacts completely with `3.0 mol` of `O₂`, what amount of excess reactant remains unreacted?",
        options: ["2.0 mol of H₂", "1.0 mol of O₂", "0.5 mol of O₂", "0.5 mol of H₂"],
        answerIndex: 2,
        hints: [
          "Compare `5.0 / 2 = 2.5` (`H₂`) against `3.0 / 1 = 3.0` (`O₂`) to identify the limiting reactant.",
          "Calculate how many moles of `O₂` are consumed by `5.0 mol` of `H₂`, then subtract from `3.0 mol`.",
        ],
        explanation:
          "`H₂` is limiting (`5.0/2 = 2.5 < 3.0/1`). Consuming all `5.0 mol` of `H₂` uses `5.0 / 2 = 2.5 mol` of `O₂`, leaving `3.0 − 2.5 = 0.5 mol` of excess `O₂`. Subtracting `5.0 − 3.0 = 2.0` ignores stoichiometry completely.",
      },
      {
        id: "r2-amount-rate-extent-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Selecting concordant titration volumes",
        question:
          "A student records five burette titres during a titration: `24.85 cm³` (rough), `24.20 cm³`, `24.15 cm³`, `24.55 cm³`, and `24.25 cm³`. Using concordant titres within `0.10 cm³`, what mean titre should be used in calculations?",
        options: ["24.40 cm³", "24.20 cm³", "24.29 cm³", "24.35 cm³"],
        answerIndex: 1,
        hints: [
          "Discard the rough trial (`24.85 cm³`) and any outlier that differs by more than `0.10 cm³` from the tightly clustered group.",
          "Average only `24.20`, `24.15`, and `24.25 cm³`.",
        ],
        explanation:
          "The concordant titres within `0.10 cm³` are `24.20`, `24.15`, and `24.25 cm³`; their mean is `(24.20 + 24.15 + 24.25) / 3 = 24.20 cm³`. Including the outlier `24.55 cm³` gives `24.29 cm³`, and including all five gives `24.40 cm³`.",
      },
      {
        id: "r2-amount-rate-extent-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "collision-theory-kinetics",
        strategy: "Clock reaction reciprocal time",
        question:
          "In the sodium thiosulfate–acid clock reaction (`S₂O₃²⁻(aq) + 2H⁺(aq) → S(s) + SO₂(g) + H₂O(l)`), students time how many seconds `t` it takes for a cross beneath the flask to vanish. Why is `1/t` used as a proxy for the initial rate of reaction?",
        options: [
          "Time t is directly proportional to the total activation energy of sulfur precipitation.",
          "The reciprocal 1/t equals the exact instantaneous rate at the end of the reaction.",
          "Doubling the concentration of thiosulfate always halves the final mass of sulfur formed.",
          "Each trial forms the same small fixed amount of sulfur, so average initial rate is proportional to 1/t.",
        ],
        answerIndex: 3,
        hints: [
          "Recall `average rate = Δ[S] / t`.",
          "What is held constant across every trial when the same cross disappears under the same flask?",
        ],
        explanation:
          "Obscuring the cross requires the exact same small fixed amount `Δn(S)` of suspended sulfur in every trial. Since `average rate = Δ[S] / t` and `Δ[S]` is constant, `rate ∝ 1/t`. It approximates the *initial* rate provided `Δn(S)` is a small fraction of total reactant.",
      },
      {
        id: "r2-amount-rate-extent-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "collision-theory-kinetics",
        strategy: "Inert gas at constant volume",
        question:
          "Argon gas (an inert gas) is pumped into a rigid, fixed-volume sealed vessel containing `H₂(g)` and `I₂(g)` reacting at constant temperature (`H₂(g) + I₂(g) → 2HI(g)`). How does the initial rate of reaction change?",
        options: [
          "Increases because the total pressure inside the container rises.",
          "Decreases because argon atoms block collisions between H₂ and I₂.",
          "Remains unchanged because the concentrations of H₂ and I₂ do not change.",
          "Increases because argon lowers the activation energy of the gaseous mixture.",
        ],
        answerIndex: 2,
        hints: [
          "Check whether the volume `V` or the moles of `H₂` and `I₂` changed.",
          "If `[H₂] = n(H₂)/V` and `[I₂] = n(I₂)/V` are unchanged at fixed `T`, how does the frequency of `H₂–I₂` collisions change?",
        ],
        explanation:
          "In a rigid constant-volume vessel, adding inert argon increases total pressure but leaves the molar concentrations (and partial pressures) of `H₂` and `I₂` completely unchanged. Hence the frequency of effective `H₂–I₂` collisions and the reaction rate are unchanged.",
      },
      {
        id: "r2-amount-rate-extent-m2-q15",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "collision-theory-kinetics",
        strategy: "Colorimetry rate monitoring",
        question:
          "Bromine reacts slowly with methanoic acid: `Br₂(aq) + HCOOH(aq) → 2Br⁻(aq) + 2H⁺(aq) + CO₂(g)`. Only `Br₂(aq)` is orange-brown while all other species are colourless. How does a colorimeter track the reaction rate?",
        options: [
          "Absorbance decreases over time in direct proportion to decreasing [Br₂].",
          "Absorbance increases over time as colourless bromide ions accumulate.",
          "Absorbance stays constant because total bromine atom count is conserved.",
          "Absorbance drops linearly to zero immediately when CO₂ gas forms.",
        ],
        answerIndex: 0,
        hints: [
          "Apply the Beer–Lambert law: absorbance `A` is directly proportional to the concentration of the coloured absorbing species.",
        ],
        explanation:
          "By the Beer–Lambert law, absorbance is proportional to `[Br₂(aq)]`. As brown `Br₂` is consumed into colourless `Br⁻`, absorbance falls smoothly over time, allowing `[Br₂]` vs `t` to be plotted directly.",
      },
      {
        id: "r2-amount-rate-extent-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Inert gas injection at constant volume",
        question:
          "Helium gas (an inert gas) is injected at constant temperature into a rigid, fixed-volume sealed cylinder containing the equilibrium `N₂(g) + 3H₂(g) ⇌ 2NH₃(g)`. What happens to the equilibrium position and the value of `K_c`?",
        options: [
          "Shifts right toward NH₃ because total pressure rises, while K_c stays unchanged.",
          "No shift in equilibrium position occurs, and K_c remains completely unchanged.",
          "Shifts right toward NH₃ and K_c increases because fewer moles of gas are favoured.",
          "Shifts left toward N₂ and H₂ because helium dilutes the reacting gas molecules.",
        ],
        answerIndex: 1,
        hints: [
          "Check whether injecting helium into a rigid fixed-volume vessel alters the molar concentrations (`n / V`) or partial pressures of `N₂`, `H₂`, and `NH₃`.",
          "Remember that only temperature changes `K_c`, and Le Chatelier shifts for pressure apply only when reacting gas partial pressures change.",
        ],
        explanation:
          "At constant volume, adding inert helium increases total pressure without changing the concentrations or partial pressures of `N₂`, `H₂`, or `NH₃`. Therefore no net shift occurs and `K_c` stays unchanged. Predicting a rightward shift confuses constant-volume inert-gas addition with compressing the container volume.",
      },
      {
        id: "r2-amount-rate-extent-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Combining equilibrium constants of summed reactions",
        question:
          "At a fixed temperature, two reversible reactions have equilibrium constants:\n(1) `N₂(g) + O₂(g) ⇌ 2NO(g)` with `K₁ = 4.0 × 10⁻⁴`\n(2) `2NO(g) + O₂(g) ⇌ 2NO₂(g)` with `K₂ = 5.0 × 10⁶`\nWhat is the equilibrium constant `K_total` for the combined reaction `N₂(g) + 2O₂(g) ⇌ 2NO₂(g)` at the same temperature?",
        options: ["5.0 × 10⁶", "1.25 × 10¹⁰", "8.0 × 10⁻¹¹", "2.0 × 10³"],
        answerIndex: 3,
        hints: [
          "Notice that adding equation (1) and equation (2) cancels `2NO(g)` to yield the target equation.",
          "When two chemical equilibria are added together, what algebraic operation combines their equilibrium constants `K₁` and `K₂`?",
        ],
        explanation:
          "Adding two equilibria multiplies their equilibrium expressions, so `K_total = K₁ × K₂ = (4.0 × 10⁻⁴) × (5.0 × 10⁶) = 2.0 × 10³`. Adding `K₁ + K₂` (giving `5.0 × 10⁶`) wrongly applies Hess's Law addition for `ΔH` instead of multiplication for `K_c`.",
      },
      {
        id: "r2-amount-rate-extent-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Volume compression when Δn_gas = 0",
        question:
          "Consider the gaseous equilibrium `H₂(g) + I₂(g) ⇌ 2HI(g)` inside a sealed piston at constant temperature. If the piston is pushed in to halve the container volume, what happens to the equilibrium **moles** of `HI(g)` and the equilibrium **concentration** `[HI]`?",
        options: [
          "Moles of HI stay unchanged, while [HI] doubles.",
          "Moles of HI stay unchanged, and [HI] stays unchanged.",
          "Moles of HI increase, and [HI] more than doubles.",
          "Moles of HI decrease, while [HI] stays unchanged.",
        ],
        answerIndex: 0,
        hints: [
          "Count the total moles of gas on each side (`1 + 1 = 2` vs `2`) to decide whether equilibrium shifts.",
          "Even without an equilibrium shift, what happens to `c = n / V` when `V` is halved at fixed `n`?",
        ],
        explanation:
          "Both sides contain `2 mol` of gas (`Δn_gas = 0`), so halving the volume causes no net equilibrium shift and the moles of `HI` remain constant. However, compressing the same moles into half the volume doubles `[HI] = n / V` (and doubles `[H₂]` and `[I₂]` equally, leaving `K_c` satisfied). Assuming `[HI]` stays unchanged confuses constant moles with constant molar concentration.",
      },
      {
        id: "r2-amount-rate-extent-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "stoichiometry-titrations",
        strategy: "Net ionic equation for acid–carbonate reaction",
        question:
          "Aqueous nitric acid (`HNO₃(aq)`) reacts with aqueous sodium carbonate (`Na₂CO₃(aq)`) to produce effervescence of carbon dioxide gas. What is the balanced net ionic equation for this reaction?",
        options: [
          "2HNO₃(aq) + CO₃²⁻(aq) → H₂O(l) + CO₂(g) + 2NO₃⁻(aq)",
          "2H⁺(aq) + CO₃²⁻(aq) → H₂O(l) + CO₂(g)",
          "2H⁺(aq) + Na₂CO₃(aq) → 2Na⁺(aq) + H₂O(l) + CO₂(g)",
          "H⁺(aq) + CO₃²⁻(aq) → HCO₃⁻(aq) + CO₂(g)",
        ],
        answerIndex: 1,
        hints: [
          "Dissociate strong acid `HNO₃(aq)` and soluble salt `Na₂CO₃(aq)` into aqueous ions, while keeping covalent `H₂O(l)` and `CO₂(g)` intact.",
          "Cancel the spectator ions `Na⁺(aq)` and `NO₃⁻(aq)` that appear unchanged on both sides.",
        ],
        explanation:
          "Writing all soluble strong electrolytes as separated ions gives `2H⁺(aq) + 2NO₃⁻(aq) + 2Na⁺(aq) + CO₃²⁻(aq) → 2Na⁺(aq) + 2NO₃⁻(aq) + H₂O(l) + CO₂(g)`. Cancelling spectator ions `Na⁺` and `NO₃⁻` leaves `2H⁺(aq) + CO₃²⁻(aq) → H₂O(l) + CO₂(g)`, conserving both atoms and zero net charge. Leaving `HNO₃` or `Na₂CO₃` undissociated fails to eliminate spectator ions.",
      },
      {
        id: "r2-amount-rate-extent-m2-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "collision-theory-kinetics",
        strategy: "Experimental precautions in mass-loss kinetics",
        question:
          "When tracking the rate of `CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)` by recording mass loss on a top-pan balance, why is a loose cotton-wool plug placed in the neck of the conical flask?",
        options: [
          "To trap carbon dioxide gas inside the flask so total mass stays constant.",
          "To absorb atmospheric water vapour and prevent dilution of the acid.",
          "To allow CO₂ gas to escape while stopping acid spray droplets leaving.",
          "To catalyse the escape of dissolved CO₂ bubbles from the aqueous solution.",
        ],
        answerIndex: 2,
        hints: [
          "Mass-loss monitoring requires ONLY the evolved gas (`CO₂`) to leave the flask.",
          "What else can be flung upward out of the flask during vigorous effervescence?",
        ],
        explanation:
          "A loose cotton-wool plug is porous enough for `CO₂(g)` to escape freely while catching fine droplets of `HCl(aq)` spray ejected by vigorous fizzing; losing acid spray would artificially exaggerate the measured mass loss. Trapping `CO₂` inside the flask would prevent any mass change from being recorded at all.",
      },
    ],
  },
  {
    id: "r2-amount-rate-extent-m3",
    title: "Paper 1A · Set 3: HL Kinetics, Arrhenius, ICE & ΔG⊖–K",
    level: "HL",
    questions: [
      {
        id: "r2-amount-rate-extent-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Initial-rates table deduction",
        question:
          "For the reaction `2A + B → C`, doubling `[A]` at constant `[B]` leaves the initial rate unchanged, whereas tripling `[B]` at constant `[A]` increases the initial rate by a factor of `9`. What is the rate equation?",
        options: [
          "rate = k[A]²[B]",
          "rate = k[A][B]²",
          "rate = k[B]",
          "rate = k[B]²",
        ],
        answerIndex: 3,
        hints: [
          "If doubling `[A]` multiplies rate by `1 = 2⁰`, what is the order in `A`?",
          "If tripling `[B]` multiplies rate by `9 = 3²`, what is the order in `B`?",
        ],
        explanation:
          "Rate is independent of `[A]` (`2⁰ = 1`, zero order in `A`) and scales with `[B]²` (`3² = 9`, second order in `B`). Hence `rate = k[B]²`. Never copy the balanced equation's coefficient `2` onto `[A]`.",
      },
      {
        id: "r2-amount-rate-extent-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Dimensional analysis of rate constant k",
        question:
          "An experimental rate equation is `rate = k[NO]²[O₂]`, where rate has units `mol dm⁻³ s⁻¹` and concentrations are in `mol dm⁻³`. What are the units of the rate constant `k`?",
        options: [
          "dm³ mol⁻¹ s⁻¹",
          "dm⁶ mol⁻² s⁻¹",
          "mol² dm⁻⁶ s⁻¹",
          "mol dm⁻³ s⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Rearrange for `k = rate / ([NO]²[O₂])`.",
          "Divide `mol dm⁻³ s⁻¹` by `(mol dm⁻³)³ = mol³ dm⁻⁹`.",
        ],
        explanation:
          "Overall order is `2 + 1 = 3`. Solving `k = (mol dm⁻³ s⁻¹) / (mol³ dm⁻⁹)` gives `mol⁻² dm⁶ s⁻¹` (`dm⁶ mol⁻² s⁻¹`). `dm³ mol⁻¹ s⁻¹` belongs to overall 2nd order.",
      },
      {
        id: "r2-amount-rate-extent-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Half-life test on concentration–time data",
        question:
          "During the decomposition of reactant `X`, `[X]` is measured at `20 s` intervals: `0.80` (`0 s`), `0.40` (`20 s`), `0.20` (`40 s`), and `0.10 mol dm⁻³` (`60 s`). What is the order of reaction with respect to `X`?",
        options: [
          "Zero order because concentration decreases at regular time intervals.",
          "Second order because the rate drops by a factor of four every 40 s.",
          "First order because the half-life remains constant at 20 s throughout.",
          "Third order because concentration halves three times in 60 seconds.",
        ],
        answerIndex: 2,
        hints: [
          "Measure the time taken for `[X]` to drop from `0.80 → 0.40`, then `0.40 → 0.20`, then `0.20 → 0.10`.",
          "Which single reaction order exhibits a constant half-life `t₁/₂` independent of concentration?",
        ],
        explanation:
          "Every halving (`0.80 → 0.40 → 0.20 → 0.10`) takes exactly `20 s`. A constant half-life (`t₁/₂ = ln 2 / k`) is the unique signature of a **first-order** reaction. Zero-order half-lives shorten as `[X]` drops, while second-order half-lives lengthen.",
      },
      {
        id: "r2-amount-rate-extent-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Scaling factors in a rate law",
        question:
          "A reaction has rate equation `rate = k[X][Y]²`. At constant temperature, `[X]` is halved and `[Y]` is tripled. By what factor does the initial reaction rate change?",
        options: ["4.5", "1.5", "3.0", "9.0"],
        answerIndex: 0,
        hints: [
          "Substitute `[X]_new = 0.5[X]` and `[Y]_new = 3[Y]` into `rate = k[X][Y]²`.",
          "Evaluate `0.5 × 3²`.",
        ],
        explanation:
          "`rate_new / rate_old = (0.5)¹ × (3)² = 0.5 × 9 = 4.5`. Choosing `1.5` forgets to square the scaling factor `3` for second-order reactant `Y`.",
      },
      {
        id: "r2-amount-rate-extent-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Pre-equilibrium mechanism rate law",
        question:
          "Consider the two-step mechanism for `2NO(g) + Br₂(g) → 2NOBr(g)`:\nStep 1 (fast equilibrium): `NO(g) + Br₂(g) ⇌ NOBr₂(g)`\nStep 2 (slow): `NOBr₂(g) + NO(g) → 2NOBr(g)`\nWhich rate equation is consistent with this mechanism?",
        options: [
          "rate = k[NO][Br₂]",
          "rate = k[NO]²[Br₂]",
          "rate = k[NOBr₂][NO]",
          "rate = k[NO]²",
        ],
        answerIndex: 1,
        hints: [
          "Start from the slow rate-determining step (Step 2): `rate = k₂[NOBr₂][NO]`.",
          "Eliminate the intermediate `NOBr₂` using Step 1's equilibrium expression `K₁ = [NOBr₂] / ([NO][Br₂])`.",
        ],
        explanation:
          "From Step 2, `rate = k₂[NOBr₂][NO]`. Substituting `[NOBr₂] = K₁[NO][Br₂]` from the fast Step 1 pre-equilibrium gives `rate = k₂K₁[NO]²[Br₂] = k[NO]²[Br₂]`. Leaving the intermediate `NOBr₂` in the final rate law is invalid because experimental rate laws must be expressed in observable reactants.",
      },
      {
        id: "r2-amount-rate-extent-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Catalyst vs intermediate in elementary steps",
        question:
          "Stratospheric ozone depletion proceeds via:\nStep 1: `Cl•(g) + O₃(g) → ClO•(g) + O₂(g)`\nStep 2: `ClO•(g) + O•(g) → Cl•(g) + O₂(g)`\nWhich row correctly classifies `Cl•` and `ClO•`?",
        options: [
          "Cl• is an intermediate; ClO• is a homogeneous catalyst.",
          "Both Cl• and ClO• are reaction intermediates.",
          "Both Cl• and ClO• are homogeneous catalysts.",
          "Cl• is a homogeneous catalyst; ClO• is an intermediate.",
        ],
        answerIndex: 3,
        hints: [
          "A catalyst enters as a reactant in an earlier step and is regenerated as a product later.",
          "An intermediate is created as a product in an earlier step and consumed as a reactant later.",
        ],
        explanation:
          "`Cl•` is consumed in Step 1 and regenerated unchanged in Step 2, making it a homogeneous catalyst. `ClO•` is formed in Step 1 and destroyed in Step 2, making it a reactive intermediate.",
      },
      {
        id: "r2-amount-rate-extent-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Arrhenius plot gradient to E_a",
        question:
          "A linear Arrhenius plot of `ln k` (y-axis) against `1/T` (x-axis, in `K⁻¹`) has a gradient of `−1.00 × 10⁴ K`. Using `R = 8.31 J K⁻¹ mol⁻¹`, what is the activation energy `E_a`?",
        options: ["1.20 kJ mol⁻¹", "8.31 kJ mol⁻¹", "83.1 kJ mol⁻¹", "831 kJ mol⁻¹"],
        answerIndex: 2,
        hints: [
          "From `ln k = −(E_a / R)(1/T) + ln A`, the gradient equals `−E_a / R`.",
          "Multiply `1.00 × 10⁴ K` by `8.31 J K⁻¹ mol⁻¹`, then divide by `1000` to convert `J` to `kJ`.",
        ],
        explanation:
          "`E_a = −(gradient) × R = 1.00 × 10⁴ × 8.31 = 83,100 J mol⁻¹ = 83.1 kJ mol⁻¹`. Dividing by `R` instead of multiplying gives `1.20 kJ mol⁻¹`.",
      },
      {
        id: "r2-amount-rate-extent-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Physical meaning of Arrhenius factor A",
        question:
          "In the Arrhenius equation `k = A e^(−E_a / RT)`, what does the pre-exponential factor `A` represent physically, and how is it obtained from a graph of `ln k` vs `1/T`?",
        options: [
          "Collision frequency with proper steric orientation; obtained as e^(y-intercept).",
          "Fraction of particles with energy ≥ E_a; obtained as e^(y-intercept).",
          "Activation energy of the catalysed pathway; obtained from the gradient.",
          "Equilibrium constant at standard temperature; obtained from the x-intercept.",
        ],
        answerIndex: 0,
        hints: [
          "Rewrite `k = A e^(−E_a/RT)` as `ln k = −(E_a/R)(1/T) + ln A`.",
          "Remember `e^(−E_a/RT)` is the energy fraction, so `A` accounts for the remaining collision-theory factors.",
        ],
        explanation:
          "The Arrhenius factor `A` reflects the frequency of collisions that have the correct steric orientation. Since the y-intercept of `ln k` vs `1/T` equals `ln A`, `A = e^(y-intercept)`. The energy fraction with `E ≥ E_a` is given by `e^(−E_a/RT)`, not `A`.",
      },
      {
        id: "r2-amount-rate-extent-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Reaction quotient Q vs K_c",
        question:
          "For `PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)`, `K_c = 0.040` at `500 K`. At a certain instant, `[PCl₅] = 0.50`, `[PCl₃] = 0.20`, and `[Cl₂] = 0.20 mol dm⁻³`. What is `Q` and which way will the system shift?",
        options: [
          "Q = 0.080; system shifts right to form more PCl₃ and Cl₂.",
          "Q = 0.080; system shifts left to form more PCl₅.",
          "Q = 0.020; system shifts right to form more PCl₃ and Cl₂.",
          "Q = 0.040; system is already at dynamic equilibrium.",
        ],
        answerIndex: 1,
        hints: [
          "Evaluate `Q = ([PCl₃][Cl₂]) / [PCl₅]` using the instantaneous concentrations.",
          "Compare `Q` with `K_c = 0.040`: if `Q > K_c`, there is too much product relative to equilibrium.",
        ],
        explanation:
          "`Q = (0.20 × 0.20) / 0.50 = 0.040 / 0.50 = 0.080`. Because `Q (0.080) > K_c (0.040)`, product concentrations exceed equilibrium levels, so the system shifts left (reverse) to decrease `Q` until `Q = K_c`.",
      },
      {
        id: "r2-amount-rate-extent-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "ICE table evaluation of K_c",
        question:
          "Initially `0.800 mol` of `HI(g)` is placed in a `2.00 dm³` flask and heated to establish `2HI(g) ⇌ H₂(g) + I₂(g)`. At equilibrium, `0.100 mol` of `I₂(g)` is present. What is the value of `K_c`?",
        options: ["0.111", "0.0156", "0.0278", "0.333"],
        answerIndex: 2,
        hints: [
          "Convert initial and equilibrium moles to concentrations in the `2.00 dm³` vessel: `[HI]₀ = 0.400`, `[I₂]_eq = [H₂]_eq = 0.050 mol dm⁻³`.",
          "From `2 HI → 1 H₂ + 1 I₂`, `[HI]_eq = 0.400 − 2(0.050) = 0.300 mol dm⁻³`.",
          "Evaluate `K_c = ([H₂][I₂]) / [HI]²`.",
        ],
        explanation:
          "Equilibrium concentrations are `[H₂] = [I₂] = 0.050 mol dm⁻³` and `[HI] = 0.400 − 2(0.050) = 0.300 mol dm⁻³`. Thus `K_c = (0.050 × 0.050) / (0.300)² = 0.0025 / 0.0900 = 0.0278`. Mixing moles of `H₂` and `I₂` (`0.100 mol`) with `[HI] = 0.300 mol dm⁻³` gives `0.111`, while forgetting to square `[HI]` gives `0.00833`.",
      },
      {
        id: "r2-amount-rate-extent-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Volume conversion in K_c when Δn_gas ≠ 0",
        question:
          "At equilibrium in a `2.00 dm³` container, `A(g) + B(g) ⇌ C(g)` contains `0.40 mol` of `A`, `0.40 mol` of `B`, and `0.80 mol` of `C`. What is the value of `K_c`?",
        options: ["2.5", "5.0", "20.0", "10.0"],
        answerIndex: 3,
        hints: [
          "Because `Δn_gas = 1 − 2 = −1 ≠ 0`, container volume does NOT cancel in `K_c`!",
          "Divide every mole count by `V = 2.00 dm³` BEFORE substituting into `K_c = [C] / ([A][B])`.",
        ],
        explanation:
          "Converting to `mol dm⁻³` gives `[A] = 0.20`, `[B] = 0.20`, and `[C] = 0.40 mol dm⁻³`. Therefore `K_c = 0.40 / (0.20 × 0.20) = 10.0`. Substituting raw moles directly (`0.80 / 0.16`) gives the classic volume-trap distractor `5.0`.",
      },
      {
        id: "r2-amount-rate-extent-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Small-x ICE approximation",
        question:
          "For `N₂(g) + O₂(g) ⇌ 2NO(g)`, `K_c = 4.0 × 10⁻⁶` at `1800 K`. Starting with `[N₂]₀ = 0.50 mol dm⁻³`, `[O₂]₀ = 0.50 mol dm⁻³`, and `[NO]₀ = 0`, what is the equilibrium concentration `[NO]_eq`?",
        options: [
          "5.0 × 10⁻⁴ mol dm⁻³",
          "1.0 × 10⁻³ mol dm⁻³",
          "2.0 × 10⁻³ mol dm⁻³",
          "2.0 × 10⁻⁶ mol dm⁻³",
        ],
        answerIndex: 1,
        hints: [
          "Write `K_c = (2x)² / (0.50 − x)² = 4.0 × 10⁻⁶`.",
          "Since `K_c ≪ 1`, take the square root (`2x / (0.50 − x) = 2.0 × 10⁻³`) and apply `0.50 − x ≈ 0.50`.",
          "Remember `[NO]_eq = 2x`, NOT `x`!",
        ],
        explanation:
          "Taking the square root gives `2x / (0.50 − x) = √(4.0 × 10⁻⁶) = 2.0 × 10⁻³`. With `0.50 − x ≈ 0.50` (valid since `x/0.50 = 0.1% ≪ 5%`), `[NO]_eq = 2x = 0.50 × 2.0 × 10⁻³ = 1.0 × 10⁻³ mol dm⁻³`. Stopping at `x` gives `5.0 × 10⁻⁴ mol dm⁻³`.",
      },
      {
        id: "r2-amount-rate-extent-m3-q13",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Sign link between ΔG⊖ and K",
        question:
          "At `298 K`, a reversible reaction has `ΔG⊖ = +12.4 kJ mol⁻¹`. Using `ΔG⊖ = −RT ln K`, what can be deduced about the equilibrium constant `K` at `298 K`?",
        options: [
          "0 < K < 1, so reactants are favoured at equilibrium.",
          "K < 0, so the reaction is physically impossible in both directions.",
          "K > 1, so products are favoured at equilibrium.",
          "K = 0, so zero product molecules exist at equilibrium.",
        ],
        answerIndex: 0,
        hints: [
          "If `ΔG⊖ > 0` and `ΔG⊖ = −RT ln K`, what is the sign of `ln K`?",
          "An equilibrium constant `K = e^(−ΔG⊖/RT)` is an exponential — can `K` ever be negative or zero?",
        ],
        explanation:
          "Positive `ΔG⊖` implies `ln K = −ΔG⊖ / RT < 0`, which means `0 < K < 1` (reactants dominate at equilibrium). Because `K = e^(ln K)` is always strictly positive, `K` can never be negative or zero.",
      },
      {
        id: "r2-amount-rate-extent-m3-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Quantitative ΔG⊖ = −RT ln K",
        question:
          "At `298 K`, a weak-acid dissociation equilibrium has `K = 1.00 × 10⁻⁵`. Using `R = 8.31 J K⁻¹ mol⁻¹`, what is the value of `ΔG⊖` in `kJ mol⁻¹`?",
        options: ["−28.5 kJ mol⁻¹", "+12.4 kJ mol⁻¹", "+28.5 kJ mol⁻¹", "+28,500 kJ mol⁻¹"],
        answerIndex: 2,
        hints: [
          "Substitute into `ΔG⊖ = −R T ln K` using the natural logarithm `ln`, NOT base-10 `log₁₀`!",
          "Divide your result in `J mol⁻¹` by `1000` to obtain `kJ mol⁻¹`.",
        ],
        explanation:
          "`ΔG⊖ = −8.31 × 298 × ln(1.00 × 10⁻⁵) = −2476.38 × (−11.5129) = +28,510 J mol⁻¹ = +28.5 kJ mol⁻¹`. Using `log₁₀` instead of `ln` yields `+12.4 kJ mol⁻¹`, and forgetting `÷ 1000` gives `+28,500 kJ mol⁻¹`.",
      },
      {
        id: "r2-amount-rate-extent-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Instantaneous ΔG vs standard ΔG⊖",
        question:
          "Which statement accurately compares the instantaneous Gibbs free-energy change `ΔG` and the standard Gibbs free-energy change `ΔG⊖` for a chemical system that has reached dynamic equilibrium (with `K ≠ 1`)?",
        options: [
          "Both ΔG and ΔG⊖ equal zero whenever the system is at equilibrium.",
          "ΔG equals −RT ln K (non-zero), whereas ΔG⊖ equals zero at equilibrium.",
          "Both ΔG and ΔG⊖ are negative because equilibrium is always spontaneous.",
          "ΔG equals zero at equilibrium, whereas ΔG⊖ equals −RT ln K (non-zero).",
        ],
        answerIndex: 3,
        hints: [
          "Remember `ΔG = ΔG⊖ + RT ln Q`.",
          "At equilibrium `Q = K`, so what happens to `ΔG`, and what must `ΔG⊖` equal if `K ≠ 1`?",
        ],
        explanation:
          "Equilibrium sits at the minimum of the Gibbs free-energy curve, so the instantaneous slope `ΔG = 0`. Meanwhile, `ΔG⊖ = −RT ln K` compares pure reactants to pure products under standard `1 mol dm⁻³` / `100 kPa` conditions and is non-zero whenever `K ≠ 1`.",
      },
      {
        id: "r2-amount-rate-extent-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Concentration independence of rate constant k",
        question:
          "For the second-order reaction `2NO₂(g) → 2NO(g) + O₂(g)` obeying `rate = k[NO₂]²`, the initial concentration `[NO₂]` is doubled while temperature is held constant with no catalyst added. How do the initial rate and the rate constant `k` change?",
        options: [
          "The initial rate quadruples, while the rate constant k remains unchanged.",
          "Both the initial rate and the rate constant k quadruple together.",
          "The initial rate quadruples, while the rate constant k is halved.",
          "The initial rate doubles, while the rate constant k doubles as well.",
        ],
        answerIndex: 0,
        hints: [
          "Substitute `2[NO₂]` into `rate = k[NO₂]²` to find the new initial rate.",
          "Recall which two physical factors — and ONLY those two — can alter the value of `k`.",
        ],
        explanation:
          "Doubling `[NO₂]` increases `[NO₂]²` by `2² = 4`, so the initial rate quadruples. However, the rate constant `k` depends solely on temperature and the presence of a catalyst, so `k` stays unchanged. Claiming `k` also quadruples confuses reaction rate with the proportionality constant `k`.",
      },
      {
        id: "r2-amount-rate-extent-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "First-order half-life from rate constant",
        question:
          "At `318 K`, the first-order decomposition of `N₂O₅(g)` has rate constant `k = 3.47 × 10⁻³ s⁻¹`. Using `t₁/₂ = ln 2 / k`, what is the half-life of `N₂O₅` at `318 K`?",
        options: ["86.8 s", "288 s", "200 s", "400 s"],
        answerIndex: 2,
        hints: [
          "Evaluate the natural logarithm `ln 2 ≈ 0.693` (not base-10 `log₁₀ 2`).",
          "Divide `0.6931` by `3.47 × 10⁻³ s⁻¹`.",
        ],
        explanation:
          "For any first-order reaction, `t₁/₂ = ln 2 / k = 0.6931 / (3.47 × 10⁻³) = 199.8 s ≈ 200 s`. Using base-10 `log₁₀(2) / k` yields the distractor `86.8 s`, while computing `1 / k` omits `ln 2` and gives `288 s`.",
      },
      {
        id: "r2-amount-rate-extent-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Two-temperature Arrhenius equation",
        question:
          "A reaction's rate constant exactly doubles (`k₂ / k₁ = 2.00`) when temperature increases from `300 K` to `310 K`. Using `R = 8.31 J K⁻¹ mol⁻¹`, what is the activation energy `E_a` of the reaction?",
        options: ["23.3 kJ mol⁻¹", "155 kJ mol⁻¹", "5.36 kJ mol⁻¹", "53.6 kJ mol⁻¹"],
        answerIndex: 3,
        hints: [
          "Apply `ln(k₂ / k₁) = (E_a / R)(1/T₁ − 1/T₂)` with `ln(2.00) = 0.6931`.",
          "Compute `1/300 − 1/310 = 1.075 × 10⁻⁴ K⁻¹`, solve for `E_a` in `J mol⁻¹`, then divide by `1000`.",
        ],
        explanation:
          "From `ln(2.00) = (E_a / 8.31)(1/300 − 1/310)`, we get `E_a = (0.6931 × 8.31) / (1.0753 × 10⁻⁴) = 53,568 J mol⁻¹ = 53.6 kJ mol⁻¹`. Using `log₁₀(2)` instead of `ln(2)` produces `23.3 kJ mol⁻¹`, and omitting the natural logarithm (`2.00` instead of `ln 2.00`) gives `155 kJ mol⁻¹`.",
      },
      {
        id: "r2-amount-rate-extent-m3-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Evaluating K from negative ΔG⊖",
        question:
          "At `298 K`, a reversible isomerisation has `ΔG⊖ = −5.70 kJ mol⁻¹`. Using `R = 8.31 J K⁻¹ mol⁻¹`, what is the value of the equilibrium constant `K`?",
        options: ["10.0", "0.100", "2.30", "1.00"],
        answerIndex: 0,
        hints: [
          "Convert `ΔG⊖` from `kJ mol⁻¹` to `J mol⁻¹` (`−5700 J mol⁻¹`) before applying `ln K = −ΔG⊖ / (RT)`.",
          "Exponentiate `e^(ln K)` after calculating `ln K = 5700 / (8.31 × 298)`.",
        ],
        explanation:
          "`ln K = −(−5700) / (8.31 × 298) = 5700 / 2476.38 = 2.302`, so `K = e^(2.302) = 10.0`. Forgetting the `× 1000` conversion from `kJ` to `J` gives `1.00`, stopping at `ln K` gives `2.30`, and dropping the minus sign yields `0.100`.",
      },
      {
        id: "r2-amount-rate-extent-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Validating the 5% small-x approximation rule",
        question:
          "For `A₂(g) ⇌ 2A(g)` starting from `[A₂]₀ = 0.200 mol dm⁻³` and `[A]₀ = 0`, applying the small-`x` approximation (`0.200 − x ≈ 0.200`) gives `x = 0.018 mol dm⁻³`. Which conclusion about this approximation is chemically valid?",
        options: [
          "The approximation is valid because x = 0.018 is much smaller than 1.0.",
          "The approximation is invalid because x / [A₂]₀ is 9.0%, exceeding the 5% threshold.",
          "The approximation is valid because [A] = 2x remains less than [A₂]₀.",
          "The approximation is invalid because small-x approximations never apply to gases.",
        ],
        answerIndex: 1,
        hints: [
          "Compute the relative change `(x / [A₂]₀) × 100%`.",
          "Compare that percentage against the `5%` validity limit for dropping `x` from `c₀ − x`.",
        ],
        explanation:
          "The relative dissociation is `(0.018 / 0.200) × 100% = 9.0%`, which exceeds the `5%` validity threshold (`x / c₀ < 5%`), so the small-`x` approximation is invalid and the exact quadratic equation must be solved. Judging validity merely by whether `x < 1.0` ignores the initial concentration `c₀`.",
      },
    ],
  },
  {
    id: "r2-amount-rate-extent-m4",
    title: "MCQ Paper 4 — Stoichiometry, Solutions & Collision Kinetics (SL)",
    level: "SL",
    questions: [
      {
        id: "r2-amount-rate-extent-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "stoichiometry-titrations",
        strategy: "Conserving atoms and charge in ionic equations",
        question:
          "Which balanced ionic equation conserves both **atoms** and **total electrical charge** for the displacement reaction between aluminium metal and aqueous copper(II) ions?",
        options: [
          "Al(s) + Cu²⁺(aq) → Al³⁺(aq) + Cu(s)",
          "3Al(s) + 2Cu²⁺(aq) → 3Al³⁺(aq) + 2Cu(s)",
          "2Al(s) + 3Cu²⁺(aq) → 2Al³⁺(aq) + 3Cu(s)",
          "2Al(s) + 3Cu²⁺(aq) → Al³⁺(aq) + 3Cu(s)",
        ],
        answerIndex: 2,
        hints: [
          "Sum the total ionic charge on the left-hand side and verify it equals the total ionic charge on the right-hand side.",
        ],
        explanation:
          "In `2Al(s) + 3Cu²⁺(aq) → 2Al³⁺(aq) + 3Cu(s)`, both sides have `2 Al`, `3 Cu`, and a total charge of `+6` (`3 × 2+ = 2 × 3+`). Writing `Al + Cu²⁺ → Al³⁺ + Cu` balances atoms superficially while failing charge conservation (`+2 ≠ +3`).",
      },
      {
        id: "r2-amount-rate-extent-m4-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Limiting reactant from masses (avoiding smaller-mass trap)",
        question:
          "Nitrogen and hydrogen react via `N₂(g) + 3H₂(g) → 2NH₃(g)`. Given `M(N₂) = 28.02 g mol⁻¹`, `M(H₂) = 2.02 g mol⁻¹`, and `M(NH₃) = 17.04 g mol⁻¹`, what maximum mass of `NH₃` can form when `28.02 g` of `N₂` reacts with `10.10 g` of `H₂`?",
        options: ["34.1 g", "56.8 g", "38.1 g", "17.0 g"],
        answerIndex: 0,
        hints: [
          "Convert both masses to moles first: `n(N₂) = 1.000 mol` and `n(H₂) = 5.000 mol`.",
          "Compare `n / coeff` (`1.000 / 1` vs `5.000 / 3`) to identify the limiting reactant — do NOT assume the smaller mass in grams is limiting!",
        ],
        explanation:
          "Even though `H₂` has a smaller mass (`10.10 g < 28.02 g`), `n(H₂) = 5.000 mol` (`n / coeff = 1.667`) whereas `n(N₂) = 1.000 mol` (`n / coeff = 1.000`). Hence `N₂` is limiting, forming `2.000 mol NH₃ = 2.000 × 17.04 = 34.1 g`. Treating `H₂` as limiting because of its smaller gram mass gives the trap `56.8 g`.",
      },
      {
        id: "r2-amount-rate-extent-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Percentage yield from gas volume at IB STP",
        question:
          "Zinc reacts with excess hydrochloric acid: `Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)`. Reacting `3.269 g` of pure `Zn` (`M = 65.38 g mol⁻¹`) yields `0.908 dm³` of `H₂(g)` measured at IB STP (`V_m = 22.7 dm³ mol⁻¹`). What is the percentage yield of `H₂(g)`?",
        options: ["40.0%", "75.7%", "27.8%", "80.0%"],
        answerIndex: 3,
        hints: [
          "Calculate `n(Zn) = 3.269 / 65.38 = 0.05000 mol`, then multiply by `22.7 dm³ mol⁻¹` to obtain the theoretical volume of `H₂`.",
          "Divide the collected volume (`0.908 dm³`) by the theoretical volume and multiply by `100%`.",
        ],
        explanation:
          "`n(Zn) = 0.05000 mol = n(H₂)_theoretical`, so theoretical `V(H₂) = 0.05000 × 22.7 = 1.135 dm³`. Thus `% yield = (0.908 / 1.135) × 100% = 80.0%`. Using the RTP molar volume `24.0 dm³ mol⁻¹` instead of IB STP `22.7 dm³ mol⁻¹` gives the distractor `75.7%`.",
      },
      {
        id: "r2-amount-rate-extent-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Atom economy of a nucleophilic substitution reaction",
        question:
          "Ethanol can be prepared by substitution: `C₂H₅Br(l) + NaOH(aq) → C₂H₅OH(aq) + NaBr(aq)`. Given `M(C₂H₅Br) = 108.97 g mol⁻¹`, `M(NaOH) = 40.00 g mol⁻¹`, and `M(C₂H₅OH) = 46.08 g mol⁻¹`, what is the percentage atom economy for ethanol?",
        options: ["42.3%", "30.9%", "69.1%", "44.8%"],
        answerIndex: 1,
        hints: [
          "Sum the molar masses of ALL reactants (`M(C₂H₅Br) + M(NaOH)`) for the denominator.",
          "Divide `M(C₂H₅OH)` by that total reactant molar mass and multiply by `100%`.",
        ],
        explanation:
          "Total reactant molar mass `= 108.97 + 40.00 = 148.97 g mol⁻¹`, so `% atom economy = (46.08 / 148.97) × 100% = 30.9%`. Omitting `NaOH` from the denominator yields `42.3%`, while calculating the share of waste `NaBr` gives `69.1%`.",
      },
      {
        id: "r2-amount-rate-extent-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "stoichiometry-titrations",
        strategy: "Distinguishing percentage yield from atom economy",
        question:
          "A laboratory esterification has a theoretical atom economy of `83.0%`, yet a student obtains a practical percentage yield of only `62.0%`. Which factor explains why the percentage yield is below `100%`?",
        options: [
          "The reaction reaches reversible equilibrium and some ester is lost during separation.",
          "Water is generated as a stoichiometric co-product in the balanced chemical equation.",
          "The molar mass of the ester is smaller than the sum of reactant molar masses.",
          "Reactant atoms are gradually destroyed whenever the flask is heated under reflux.",
        ],
        answerIndex: 0,
        hints: [
          "Separate factors built into the balanced equation (atom economy) from practical experimental losses and incomplete conversion (percentage yield).",
        ],
        explanation:
          "Practical percentage yields drop below `100%` due to incomplete reversible conversion, side reactions, impure reagents, or mechanical losses during transfer and purification. Forming water as a co-product lowers *atom economy* (to `83.0%`), NOT percentage yield.",
      },
      {
        id: "r2-amount-rate-extent-m4-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Reacting gas volumes when H₂O remains gaseous",
        question:
          "Ethyne burns completely in oxygen at `150 °C` and constant pressure: `2C₂H₂(g) + 5O₂(g) → 4CO₂(g) + 2H₂O(g)`. If `30.0 cm³` of `C₂H₂(g)` reacts with `50.0 cm³` of `O₂(g)` and the temperature remains `150 °C` (so water stays gaseous), what is the total final volume of gas?",
        options: ["50.0 cm³", "60.0 cm³", "70.0 cm³", "80.0 cm³"],
        answerIndex: 2,
        hints: [
          "Use Avogadro's Law (`V ∝ n`) to compare `30.0 / 2` for `C₂H₂` against `50.0 / 5` for `O₂` to find the limiting gas.",
          "Sum ALL three gases present at `150 °C`: unreacted excess `C₂H₂`, formed `CO₂(g)`, AND gaseous `H₂O(g)`!",
        ],
        explanation:
          "`O₂` is limiting (`50.0/5 = 10 < 30.0/2 = 15`). Consuming `50.0 cm³` of `O₂` uses `(2/5) × 50.0 = 20.0 cm³` of `C₂H₂` (leaving `10.0 cm³` excess `C₂H₂`), and produces `40.0 cm³` of `CO₂(g)` plus `20.0 cm³` of `H₂O(g)`. Total gas `= 10.0 + 40.0 + 20.0 = 70.0 cm³`. Omitting `H₂O(g)` gives `50.0 cm³`, and omitting excess `C₂H₂` gives `60.0 cm³`.",
      },
      {
        id: "r2-amount-rate-extent-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Molar mass determination by direct titration",
        question:
          "A `0.530 g` sample of a pure anhydrous Group 1 carbonate `X₂CO₃` is dissolved in water and exactly neutralised by `25.0 cm³` of `0.400 mol dm⁻³ HCl(aq)` (`X₂CO₃ + 2HCl → 2XCl + H₂O + CO₂`). What is the molar mass of `X₂CO₃`?",
        options: ["53.0 g mol⁻¹", "106 g mol⁻¹", "26.5 g mol⁻¹", "212 g mol⁻¹"],
        answerIndex: 1,
        hints: [
          "Find `n(HCl) = 0.400 × (25.0 / 1000)`.",
          "Apply the `1 : 2` ratio to get `n(X₂CO₃)`, then calculate `M = m / n`.",
        ],
        explanation:
          "`n(HCl) = 0.400 × 0.0250 = 0.0100 mol`. From the `1 : 2` stoichiometry, `n(X₂CO₃) = 0.00500 mol`, so `M = 0.530 / 0.00500 = 106 g mol⁻¹` (sodium carbonate, `Na₂CO₃`). Forgetting to divide `n(HCl)` by `2` yields `53.0 g mol⁻¹`, and multiplying by `2` instead gives `26.5 g mol⁻¹`.",
      },
      {
        id: "r2-amount-rate-extent-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Mass-to-gas-volume stoichiometry at IB STP",
        question:
          "Potassium chlorate(V) decomposes on heating: `2KClO₃(s) → 2KCl(s) + 3O₂(g)`. Given `M(KClO₃) = 122.55 g mol⁻¹` and `V_m = 22.7 dm³ mol⁻¹` at IB STP (`273 K, 100 kPa`), what volume of `O₂(g)` forms from `24.51 g` of `KClO₃(s)`?",
        options: ["4.54 dm³", "3.03 dm³", "7.20 dm³", "6.81 dm³"],
        answerIndex: 3,
        hints: [
          "Calculate `n(KClO₃) = 24.51 / 122.55 = 0.2000 mol`.",
          "Multiply by `3 / 2` to obtain `n(O₂)`, then multiply by `22.7 dm³ mol⁻¹`.",
        ],
        explanation:
          "`n(KClO₃) = 24.51 / 122.55 = 0.2000 mol`. Using the `2 : 3` mole ratio, `n(O₂) = (3/2) × 0.2000 = 0.3000 mol`, giving `V(O₂) = 0.3000 × 22.7 = 6.81 dm³`. Ignoring the `3/2` ratio gives `4.54 dm³`, while using `24.0 dm³ mol⁻¹` gives `7.20 dm³`.",
      },
      {
        id: "r2-amount-rate-extent-m4-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Back-titration of an insoluble antacid base",
        question:
          "An antacid tablet containing `Mg(OH)₂` (`M = 58.33 g mol⁻¹`) and inert filler reacts completely with `50.0 cm³` of `0.500 mol dm⁻³ HCl(aq)` (`Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O`). The unreacted excess `HCl` requires `10.00 cm³` of `0.500 mol dm⁻³ NaOH(aq)` for neutralisation. What mass of `Mg(OH)₂` was in the tablet?",
        options: ["0.729 g", "1.17 g", "0.583 g", "0.146 g"],
        answerIndex: 2,
        hints: [
          "Compute `n_total(HCl) = 0.500 × 0.0500` and `n_excess(HCl) = n(NaOH) = 0.500 × 0.01000`.",
          "Subtract to get `n_reacted(HCl)`, divide by `2` for `n(Mg(OH)₂)`, and multiply by `58.33 g mol⁻¹`.",
        ],
        explanation:
          "`n_total(HCl) = 0.0250 mol` and `n_excess(HCl) = 0.00500 mol`, so `n_reacted(HCl) = 0.0200 mol`. Because `1 mol Mg(OH)₂` neutralises `2 mol HCl`, `n(Mg(OH)₂) = 0.0100 mol`, giving `m = 0.0100 × 58.33 = 0.583 g`. Forgetting the `1 : 2` ratio gives `1.17 g`, and failing to subtract excess acid gives `0.729 g`.",
      },
      {
        id: "r2-amount-rate-extent-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Triprotic acid titration volume calculation",
        question:
          "What volume (in `cm³`) of `0.150 mol dm⁻³ NaOH(aq)` is needed to completely neutralise `25.0 cm³` of `0.0800 mol dm⁻³ H₃PO₄(aq)` according to `H₃PO₄(aq) + 3NaOH(aq) → Na₃PO₄(aq) + 3H₂O(l)`?",
        options: ["40.0 cm³", "13.3 cm³", "26.7 cm³", "4.44 cm³"],
        answerIndex: 0,
        hints: [
          "Calculate `n(H₃PO₄) = 0.0800 × 0.0250 dm³`.",
          "Multiply by `3` for the triprotic `1 : 3` stoichiometry, divide by `0.150 mol dm⁻³`, and convert `dm³` back to `cm³`.",
        ],
        explanation:
          "`n(H₃PO₄) = 0.0800 × 0.0250 = 0.00200 mol`, so `n(NaOH) = 3 × 0.00200 = 0.00600 mol`. Therefore `V(NaOH) = 0.00600 / 0.150 = 0.0400 dm³ = 40.0 cm³`. Treating `H₃PO₄` as monoprotic gives `13.3 cm³`, and dividing by `3` instead of multiplying gives `4.44 cm³`.",
      },
      {
        id: "r2-amount-rate-extent-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "stoichiometry-titrations",
        strategy: "Selecting back-titration vs direct titration",
        question:
          "For which analyte is a **back-titration** preferred over a direct titration?",
        options: [
          "An aqueous solution of sodium hydroxide titrated against standard hydrochloric acid.",
          "An aqueous solution of ethanedioate ions titrated against standard manganate(VII).",
          "An aqueous solution of nitric acid titrated against standard potassium hydroxide.",
          "A volatile aqueous ammonia sample or an insoluble calcium carbonate antacid tablet.",
        ],
        answerIndex: 3,
        hints: [
          "Recall the three practical situations that ruin a sharp direct endpoint: insolubility, slow reaction, or volatility.",
        ],
        explanation:
          "Back-titration is required when the analyte is insoluble (like solid `CaCO₃`), reacts too slowly for a sharp direct endpoint, or is volatile (like `NH₃`, which would evaporate during slow direct addition). Soluble strong acids, strong bases, and aqueous ethanedioate give sharp direct endpoints.",
      },
      {
        id: "r2-amount-rate-extent-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Mass of unreacted excess reactant",
        question:
          "Solid sulfur burns in fluorine gas: `S(s) + 3F₂(g) → SF₆(g)`. Given `M(S) = 32.07 g mol⁻¹` and `M(F₂) = 38.00 g mol⁻¹`, if `6.414 g` of `S` is mixed with `11.40 g` of `F₂` and the reaction goes to completion, what mass of excess reactant remains unreacted?",
        options: ["4.99 g of F₂", "3.21 g of S", "3.80 g of F₂", "1.07 g of S"],
        answerIndex: 1,
        hints: [
          "Convert both masses to moles (`n(S) = 0.2000 mol`, `n(F₂) = 0.3000 mol`) and compare `n / coeff`.",
          "Subtract the moles of excess reactant consumed from its initial moles, then convert remaining moles back to grams.",
        ],
        explanation:
          "`n(S) = 0.2000 mol` (`0.2000 / 1 = 0.2000`) and `n(F₂) = 0.3000 mol` (`0.3000 / 3 = 0.1000`), so `F₂` is limiting. Consuming `0.3000 mol F₂` uses `0.3000 / 3 = 0.1000 mol S`, leaving `0.1000 mol S = 0.1000 × 32.07 = 3.21 g of S`. Subtracting raw masses (`11.40 − 6.414`) gives the trap `4.99 g of F₂`.",
      },
      {
        id: "r2-amount-rate-extent-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "collision-theory-kinetics",
        strategy: "Computing instantaneous rate from a tangent line",
        question:
          "On a graph of product concentration `[P]` (`mol dm⁻³`) against time `t` (`s`), the tangent drawn to the curve at `t = 40 s` passes through `(10 s, 0.12 mol dm⁻³)` and `(70 s, 0.48 mol dm⁻³)`. What is the instantaneous rate of formation of `P` at `t = 40 s`?",
        options: [
          "1.2 × 10⁻² mol dm⁻³ s⁻¹",
          "6.0 × 10⁻³ mol dm⁻³ s⁻¹",
          "9.0 × 10⁻³ mol dm⁻³ s⁻¹",
          "1.7 × 10² mol dm⁻³ s⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "The instantaneous rate equals the gradient `Δ[P] / Δt` of the tangent line.",
          "Compute `(0.48 − 0.12) / (70 − 10)` using the two points lying on the tangent.",
        ],
        explanation:
          "`instantaneous rate = gradient = (0.48 − 0.12) / (70 − 10) = 0.36 / 60 = 6.0 × 10⁻³ mol dm⁻³ s⁻¹`. Dividing `0.36` by `40 s` (`9.0 × 10⁻³`) uses the timestamp `t = 40 s` instead of the tangent interval `Δt = 60 s`, and inverting gives `1.7 × 10²`.",
      },
      {
        id: "r2-amount-rate-extent-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "collision-theory-kinetics",
        strategy: "Relative consumption rates from balanced equation",
        question:
          "In the synthesis `N₂(g) + 3H₂(g) → 2NH₃(g)`, hydrogen concentration falls from `0.900 mol dm⁻³` to `0.630 mol dm⁻³` over `45.0 s`. What is the average rate of consumption of `N₂(g)` over the same interval?",
        options: [
          "6.00 × 10⁻³ mol dm⁻³ s⁻¹",
          "1.80 × 10⁻² mol dm⁻³ s⁻¹",
          "4.00 × 10⁻³ mol dm⁻³ s⁻¹",
          "2.00 × 10⁻³ mol dm⁻³ s⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "First find `rate(H₂ consumed) = (0.900 − 0.630) / 45.0`.",
          "Because `3 mol H₂` react per `1 mol N₂`, divide `rate(H₂)` by `3`.",
        ],
        explanation:
          "`rate(H₂) = (0.900 − 0.630) / 45.0 = 6.00 × 10⁻³ mol dm⁻³ s⁻¹`. Using `−Δ[N₂]/Δt = −(1/3)Δ[H₂]/Δt`, `rate(N₂) = 6.00 × 10⁻³ / 3 = 2.00 × 10⁻³ mol dm⁻³ s⁻¹`. Multiplying by `3` (`1.80 × 10⁻²`) inverts the ratio, while `4.00 × 10⁻³` is the rate of `NH₃` formation.",
      },
      {
        id: "r2-amount-rate-extent-m4-q15",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "collision-theory-kinetics",
        strategy: "Surface area effect in collision theory",
        question:
          "Crushing a `2.0 g` marble chip (`CaCO₃`) into fine powder markedly increases its initial rate of reaction with hydrochloric acid at constant temperature. Which collision-theory explanation is correct?",
        options: [
          "More CaCO₃ particles are exposed at the surface, raising the frequency of successful collisions.",
          "Grinding lowers the activation energy of the reaction by creating a catalytic surface.",
          "Powdered particles gain higher average kinetic energy, expanding the Maxwell–Boltzmann tail.",
          "Powdering increases the total moles of CaCO₃ present, doubling the final yield of CO₂.",
        ],
        answerIndex: 0,
        hints: [
          "At constant temperature without a catalyst, neither particle kinetic energy nor `E_a` changes when a solid is ground.",
        ],
        explanation:
          "Breaking a solid into fine powder increases its exposed surface area so more `CaCO₃` particles can collide with `H⁺(aq)` ions per second, raising the frequency of successful collisions. Surface area does NOT alter activation energy, particle kinetic energy, or the total moles of reactant.",
      },
      {
        id: "r2-amount-rate-extent-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "collision-theory-kinetics",
        strategy: "Explaining decreasing slope on product–time graphs",
        question:
          "For an uncatalysed reaction in a closed flask at constant temperature, why does the gradient of a `[product]` versus time curve steadily decrease until it becomes horizontal?",
        options: [
          "The activation energy rises gradually as product molecules accumulate in the vessel.",
          "The average kinetic energy of reactant molecules drops steadily as time passes.",
          "Reactant concentration falls as reactants are consumed, lowering the frequency of effective collisions.",
          "Product molecules chemically reverse the collision geometry required for the forward pathway.",
        ],
        answerIndex: 2,
        hints: [
          "Recall what the gradient of `[product]` vs `t` represents and how reactant concentration changes as the reaction proceeds.",
          "When the limiting reactant runs out completely, what becomes of the collision frequency between reactants?",
        ],
        explanation:
          "As reactants are converted into products, reactant concentrations decline, reducing the number of reactant particles per unit volume and thus the frequency of effective collisions until the limiting reactant is exhausted (zero gradient). Neither `E_a` nor average kinetic energy changes at constant temperature.",
      },
      {
        id: "r2-amount-rate-extent-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "collision-theory-kinetics",
        strategy: "Gas collection systematic error with CO₂",
        question:
          "A student tracks the rate of `CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)` by bubbling the gas through water into an inverted measuring cylinder rather than using a dry gas syringe. What systematic error is most likely?",
        options: [
          "Recorded gas volume is too high because CO₂ expands indefinitely when wet.",
          "Recorded reaction rate increases because water catalyses CO₂ gas release.",
          "Recorded gas volume is unaffected because CO₂ is completely insoluble in water.",
          "Recorded gas volume is too low because CO₂ is slightly soluble in water.",
        ],
        answerIndex: 3,
        hints: [
          "Consider the solubility of carbon dioxide gas in water compared with hydrogen or oxygen.",
          "If some evolved `CO₂` dissolves in the water trough before entering the cylinder, will the measured volume be higher or lower than true?",
        ],
        explanation:
          "Because `CO₂(g)` is slightly soluble in water, part of the evolved gas dissolves rather than displacing water in the measuring cylinder, producing systematically underestimated gas volumes. Using a dry, well-sealed gas syringe eliminates this solubility error.",
      },
      {
        id: "r2-amount-rate-extent-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "collision-theory-kinetics",
        strategy: "Validity condition for clock-reaction initial rates",
        question:
          "In an iodine-clock investigation, why must the fixed amount of thiosulfate added to delay the blue-black starch–`I₂` endpoint represent **less than 10%** consumption of the limiting reactant?",
        options: [
          "Because starch decomposes irreversibly if more than 10% of the reactant reacts.",
          "So reactant concentrations remain nearly constant and 1/t approximates the initial rate.",
          "Because above 10% reaction the activation energy increases and halts the clock.",
          "So that the reaction reaches dynamic equilibrium before the colour change appears.",
        ],
        answerIndex: 1,
        hints: [
          "Recall that `1/t` actually measures an *average* rate from `t = 0` to `t = t_endpoint`.",
          "When is the average rate over `[0, t]` a reliable proxy for the instantaneous *initial* rate at `t = 0`?",
        ],
        explanation:
          "A clock reaction measures the average rate `Δ[P] / t` up to the endpoint. Keeping conversion below `10%` ensures reactant concentrations barely fall during the timed interval, so the average rate closely approximates the true initial rate at `t = 0`. Waiting until equilibrium would yield zero net rate rather than initial rate.",
      },
      {
        id: "r2-amount-rate-extent-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "collision-theory-kinetics",
        strategy: "Temperature sensitivity of high-E_a vs low-E_a reactions",
        question:
          "Reaction P has a high activation energy (`E_a = 120 kJ mol⁻¹`) while Reaction Q has a low activation energy (`E_a = 35 kJ mol⁻¹`). Both are heated from `298 K` to `308 K`. Which reaction shows the larger **fractional increase** in rate, and why?",
        options: [
          "Reaction P, because its higher E_a lies further out in the exponential tail of the Maxwell–Boltzmann curve.",
          "Reaction Q, because a lower E_a allows a larger total number of molecules to react at 298 K.",
          "Both show the exact same fractional increase because ΔT is 10 K for both reactions.",
          "Reaction Q, because heating lowers its small E_a proportionally more than Reaction P's E_a.",
        ],
        answerIndex: 0,
        hints: [
          "Recall from the Boltzmann factor `e^(−E_a / RT)` how sensitive the tail area is when `E_a` sits far out on the energy axis.",
          "Distinguish between having a faster *absolute* rate (lower `E_a`) and experiencing a bigger *percentage/fractional* jump upon heating.",
        ],
        explanation:
          "Because `P(E ≥ E_a) ≈ e^(−E_a / RT)`, a higher `E_a` sits deeper in the steep exponential tail where a `10 K` rightward shift multiplies the reactive fraction by a much larger factor. Although Reaction Q has a larger *absolute* reactive fraction at `298 K`, Reaction P experiences the larger *fractional* speedup.",
      },
      {
        id: "r2-amount-rate-extent-m4-q20",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "collision-theory-kinetics",
        strategy: "Effect of gas compression on energy distribution vs collision rate",
        question:
          "A gaseous reacting mixture is compressed to half its volume inside a cylinder at constant temperature. Which statement correctly describes the change in the kinetic energy distribution and collision frequency?",
        options: [
          "The curve peak shifts to higher energy while the vertical E_a line shifts leftward.",
          "The area under the curve stays constant and the collision frequency is unchanged.",
          "The per-molecule energy distribution is unchanged, while collision frequency per unit volume increases.",
          "The average kinetic energy of gas molecules doubles, causing more energetic collisions.",
        ],
        answerIndex: 2,
        hints: [
          "Remember average kinetic energy depends ONLY on absolute temperature `T`.",
          "Packing the same moles of gas into half the volume doubles particle concentration `n / V`.",
        ],
        explanation:
          "At constant temperature, molecular kinetic energies — and thus the per-molecule Maxwell–Boltzmann distribution — remain completely unchanged. Halving volume doubles the concentration of gas molecules per unit volume, increasing the collision frequency and hence the frequency of effective collisions.",
      },
    ],
  },
  {
    id: "r2-amount-rate-extent-m5",
    title: "MCQ Paper 5 — Dynamic Equilibrium, Kinetics & Stoichiometry (SL)",
    level: "SL",
    questions: [
      {
        id: "r2-amount-rate-extent-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Closed-system condition for dynamic equilibrium",
        question:
          "Calcium carbonate is heated strongly at `900 °C`: `CaCO₃(s) ⇌ CaO(s) + CO₂(g)`. Why does the decomposition go to completion in an open crucible, yet establish dynamic equilibrium in a sealed steel vessel at the same temperature?",
        options: [
          "In an open crucible the activation energy of the reverse reaction becomes infinite.",
          "In an open crucible CO₂ gas escapes continuously, preventing the reverse rate matching the forward rate.",
          "In a sealed vessel solid CaO melts and acts as a catalyst that stops decomposition.",
          "In a sealed vessel the equilibrium constant K_c drops to zero once pressure builds up.",
        ],
        answerIndex: 1,
        hints: [
          "Recall the fundamental boundary condition required for a reversible reaction to achieve dynamic equilibrium.",
        ],
        explanation:
          "Dynamic equilibrium requires a **closed system** so no reactants or products escape. In an open crucible, gaseous `CO₂` continuously escapes into the air, preventing `CaO` and `CO₂` from recombining at a rate equal to decomposition. Claiming the reverse activation energy changes confuses open-system mass loss with kinetics.",
      },
      {
        id: "r2-amount-rate-extent-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Omitting pure liquids from K_c",
        question:
          "Ethanoic acid establishes a reversible equilibrium in dilute aqueous solution: `CH₃COOH(aq) + H₂O(l) ⇌ CH₃COO⁻(aq) + H₃O⁺(aq)`. Which equilibrium constant expression correctly excludes the pure liquid solvent?",
        options: [
          "K_c = ([CH₃COO⁻][H₃O⁺]) / ([CH₃COOH][H₂O])",
          "K_c = [CH₃COOH] / ([CH₃COO⁻][H₃O⁺])",
          "K_c = ([CH₃COO⁻][H₃O⁺][H₂O]) / [CH₃COOH]",
          "K_c = ([CH₃COO⁻][H₃O⁺]) / [CH₃COOH]",
        ],
        answerIndex: 3,
        hints: [
          "Check the physical state of `H₂O(l)` in a dilute aqueous solution.",
          "Remember products belong in the numerator, reactants in the denominator, and pure `(s)` or `(l)` species are omitted.",
        ],
        explanation:
          "Pure liquid water `(l)` has an essentially constant concentration/activity in dilute aqueous solution and is omitted from `K_c`, leaving `K_c = ([CH₃COO⁻][H₃O⁺]) / [CH₃COOH]`. Including `[H₂O]` in the denominator violates the rule for pure liquids, while flipping numerator and denominator gives `1 / K_c`.",
      },
      {
        id: "r2-amount-rate-extent-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Squaring K_c when coefficients are doubled",
        question:
          "At `500 K`, the equilibrium `½N₂(g) + ½O₂(g) ⇌ NO(g)` has `K_c = 2.0 × 10⁻³`. What is the value of `K_c'` for `N₂(g) + O₂(g) ⇌ 2NO(g)` at the same temperature?",
        options: ["4.0 × 10⁻⁶", "4.0 × 10⁻³", "1.0 × 10⁻³", "2.5 × 10⁵"],
        answerIndex: 0,
        hints: [
          "Compare every stoichiometric coefficient in the new equation against the original equation (`× 2`).",
          "Multiplying a balanced equilibrium equation by `n` raises `K_c` to the power `n`, rather than multiplying `K_c` by `n`.",
        ],
        explanation:
          "Doubling every coefficient raises `K_c` to the power `2`: `K_c' = (2.0 × 10⁻³)² = 4.0 × 10⁻⁶`. Multiplying `K_c` linearly by `2` gives the common trap `4.0 × 10⁻³`, while inverting and squaring gives `2.5 × 10⁵`.",
      },
      {
        id: "r2-amount-rate-extent-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Le Chatelier shift upon removing a product",
        question:
          "Aqueous dichromate and chromate ions establish the equilibrium `Cr₂O₇²⁻(aq) [orange] + H₂O(l) ⇌ 2CrO₄²⁻(aq) [yellow] + 2H⁺(aq)`. If aqueous `NaOH(aq)` is added dropwise at constant temperature (neutralising `H⁺(aq)`), how do the solution colour and `K_c` respond?",
        options: [
          "Turns deeper orange (shifts left), and K_c decreases.",
          "Turns brighter yellow (shifts right), and K_c increases.",
          "Turns brighter yellow (shifts right), while K_c stays unchanged.",
          "Remains unchanged in colour, because NaOH does not appear in the equation.",
        ],
        answerIndex: 2,
        hints: [
          "Trace how `OH⁻` from `NaOH` reacts with `H⁺(aq)` on the right-hand side (`H⁺ + OH⁻ → H₂O`).",
          "Removing a product shifts equilibrium right — and does adding a chemical at constant temperature change `K_c`?",
        ],
        explanation:
          "Hydroxide ions neutralise and remove `H⁺(aq)` product, so by Le Chatelier's Principle the equilibrium shifts right to replenish `H⁺`, forming more yellow `CrO₄²⁻(aq)`. Because temperature is constant, `K_c` remains strictly unchanged. Thinking `K_c` increases confuses shifting right with raising `K_c`.",
      },
      {
        id: "r2-amount-rate-extent-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Heating an endothermic equilibrium",
        question:
          "The steam–carbon equilibrium `C(s) + H₂O(g) ⇌ CO(g) + H₂(g)` is endothermic (`ΔH⊖ = +131 kJ mol⁻¹`). If the temperature of the sealed reactor is increased at constant volume, what happens to the equilibrium position and `K_c`?",
        options: [
          "Shifts left toward steam, and K_c decreases.",
          "Shifts right toward CO and H₂, while K_c stays unchanged.",
          "Shifts left toward steam, while K_c stays unchanged.",
          "Shifts right toward CO and H₂, and K_c increases.",
        ],
        answerIndex: 3,
        hints: [
          "Raising temperature favours the endothermic direction to absorb the added thermal energy.",
          "Because the forward reaction is endothermic (`ΔH⊖ > 0`), decide how `[CO][H₂] / [H₂O]` changes.",
        ],
        explanation:
          "Increasing temperature shifts equilibrium in the endothermic forward direction to absorb heat, increasing `[CO]` and `[H₂]` while decreasing `[H₂O]`. Consequently, `K_c = ([CO][H₂]) / [H₂O]` increases. Claiming `K_c` stays unchanged ignores that temperature is the one variable that alters `K_c`.",
      },
      {
        id: "r2-amount-rate-extent-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Adding extra pure solid to a heterogeneous equilibrium",
        question:
          "In a sealed rigid vessel at constant temperature, the heterogeneous equilibrium `C(s) + CO₂(g) ⇌ 2CO(g)` is established with excess solid carbon present. More solid powdered carbon `C(s)` is added without changing the gas volume or temperature. How does the equilibrium concentration of `CO(g)` change?",
        options: [
          "Increases because adding more solid reactant shifts the equilibrium to the right.",
          "Remains unchanged because the activity/concentration of a pure solid is constant.",
          "Increases because powdered carbon acts as a catalyst that raises K_c.",
          "Decreases because extra solid carbon adsorbs CO gas to restore equilibrium.",
        ],
        answerIndex: 1,
        hints: [
          "Write the `K_c` expression for `C(s) + CO₂(g) ⇌ 2CO(g)`.",
          "Does `C(s)` appear anywhere inside `K_c = [CO]² / [CO₂]`?",
        ],
        explanation:
          "Pure solids have constant density/activity and are excluded from `K_c = [CO]² / [CO₂]`. Provided some `C(s)` is already present, adding more solid carbon does not disturb `Q = K_c`, so `[CO]` remains unchanged. Assuming a rightward shift mistakenly treats a pure solid like a dissolved or gaseous reactant.",
      },
      {
        id: "r2-amount-rate-extent-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Inferring sign of ΔH from K_c(T) values",
        question:
          "For a reversible gaseous reaction, experimental data give `K_c = 1.8 × 10⁴` at `300 K` and `K_c = 2.4 × 10¹` at `600 K`. What can be validly deduced about the forward reaction?",
        options: [
          "It is endothermic, because raising temperature increases product concentration.",
          "It forms fewer moles of gas on the product side than on the reactant side.",
          "It is exothermic, because raising temperature lowers K_c by favouring the reverse reaction.",
          "It proceeds more slowly at 600 K because fewer product molecules exist at equilibrium.",
        ],
        answerIndex: 2,
        hints: [
          "Notice that `K_c` drops sharply (from `18,000` down to `24`) as temperature rises from `300 K` to `600 K`.",
          "Which direction is always favoured by heating, and what does that tell you about the forward direction?",
        ],
        explanation:
          "Because `K_c` decreases when temperature increases, heating shifts the equilibrium left toward reactants. Since heating always favours the endothermic direction, the reverse reaction is endothermic and the forward reaction must be **exothermic** (`ΔH < 0`). Saying the reaction slows down at `600 K` confuses smaller equilibrium extent with slower kinetic rate.",
      },
      {
        id: "r2-amount-rate-extent-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Solving for an equilibrium concentration from K_c",
        question:
          "At `400 K`, the equilibrium `CO(g) + Cl₂(g) ⇌ COCl₂(g)` has `K_c = 25.0`. In an equilibrium mixture at `400 K`, `[CO] = 0.20 mol dm⁻³` and `[COCl₂] = 0.80 mol dm⁻³`. What is `[Cl₂]` at equilibrium?",
        options: ["0.16 mol dm⁻³", "6.25 mol dm⁻³", "4.00 mol dm⁻³", "100 mol dm⁻³"],
        answerIndex: 0,
        hints: [
          "Write `K_c = [COCl₂] / ([CO][Cl₂])` and rearrange to isolate `[Cl₂]`.",
          "Evaluate `[Cl₂] = 0.80 / (25.0 × 0.20)`.",
        ],
        explanation:
          "Rearranging `25.0 = 0.80 / (0.20 × [Cl₂])` yields `[Cl₂] = 0.80 / (25.0 × 0.20) = 0.80 / 5.0 = 0.16 mol dm⁻³`. Inverting the expression (`25.0 × 0.20 / 0.80`) gives the distractor `6.25 mol dm⁻³`, while omitting `K_c` (`0.80 / 0.20`) gives `4.00 mol dm⁻³`.",
      },
      {
        id: "r2-amount-rate-extent-m5-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Reading simultaneous concentration jumps on equilibrium graphs",
        question:
          "On a concentration–time graph for `2SO₂(g) + O₂(g) ⇌ 2SO₃(g)` at constant temperature, all three lines are flat until `t₁`, when `[SO₂]`, `[O₂]`, and `[SO₃]` ALL jump vertically upward together, after which `[SO₂]` and `[O₂]` fall while `[SO₃]` continues rising to a new plateau. What disturbance occurred at `t₁`?",
        options: [
          "A solid V₂O₅ catalyst was introduced into the reactor at t₁.",
          "The container volume was suddenly decreased (pressure increased) at t₁.",
          "The temperature of the sealed reactor was suddenly lowered at t₁.",
          "Extra SO₃ gas alone was injected into the rigid vessel at t₁.",
        ],
        answerIndex: 1,
        hints: [
          "Which disturbance causes EVERY gaseous concentration (`n / V`) to jump upward instantaneously at the exact same instant `t₁`?",
          "Check the subsequent relaxation: `2SO₂ + O₂` (`3 mol` gas) decreases while `2SO₃` (`2 mol` gas) increases.",
        ],
        explanation:
          "Compressing the container (decreasing volume `V`) instantaneously increases `c = n / V` for ALL gaseous species simultaneously, producing simultaneous vertical upward spikes. The system then shifts right toward fewer moles of gas (`3 → 2`), lowering `[SO₂]` and `[O₂]` while raising `[SO₃]` further. A temperature change causes smooth curves with no vertical spikes, and injecting `SO₃` spikes only `[SO₃]`.",
      },
      {
        id: "r2-amount-rate-extent-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Industrial pressure compromise in the Contact process",
        question:
          "In the Contact process (`2SO₂(g) + O₂(g) ⇌ 2SO₃(g)`, `ΔH⊖ = −196 kJ mol⁻¹`), higher pressure favours `SO₃`. Yet industrial plants operate near `100–200 kPa` rather than `20 MPa`. What is the main reason?",
        options: [
          "High pressure decomposes the V₂O₅ catalyst and reverses the reaction.",
          "High pressure reduces K_c for exothermic syntheses and lowers equilibrium yield.",
          "Sulfur dioxide solidifies above 200 kPa and stops colliding with oxygen.",
          "Equilibrium conversion already exceeds 98% at low pressure, avoiding costly high-pressure equipment.",
        ],
        answerIndex: 3,
        hints: [
          "Balance the small extra equilibrium gain from high pressure against capital, compression-energy, and safety costs.",
          "Recall that pressure never changes `K_c`.",
        ],
        explanation:
          "At `450 °C` and `100–200 kPa`, conversion of `SO₂` to `SO₃` is already around `98–99%`, so the marginal yield gain from `20 MPa` cannot justify the massive capital and energy costs of thick-walled high-pressure reactors. Claiming high pressure reduces `K_c` violates the rule that only temperature alters `K_c`.",
      },
      {
        id: "r2-amount-rate-extent-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "collision-theory-kinetics",
        strategy: "Distinguishing rate–time vs product–time graphs",
        question:
          "For excess marble chips reacting with hydrochloric acid at constant temperature, how does a plot of **instantaneous reaction rate** (y-axis) against **time** (x-axis) behave from `t = 0` to completion?",
        options: [
          "Starts at a maximum positive value at t = 0 and curves smoothly down to zero.",
          "Starts at zero at t = 0 and rises smoothly to a constant horizontal plateau.",
          "Remains a flat positive horizontal line until all hydrochloric acid reacts.",
          "Starts at a maximum value and drops vertically to a constant non-zero rate.",
        ],
        answerIndex: 0,
        hints: [
          "Check the y-axis carefully: it plots **rate** (the gradient), NOT product volume!",
        ],
        explanation:
          "At `t = 0`, `[HCl]` is highest so the instantaneous rate is at its maximum. As `HCl` is consumed, collision frequency decreases and the rate falls smoothly to zero when the limiting `HCl` runs out. Choosing a curve rising from zero to a plateau mistakes a `[product]`–time graph for a `rate`–time graph.",
      },
      {
        id: "r2-amount-rate-extent-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "collision-theory-kinetics",
        strategy: "Steric orientation requirement in collision theory",
        question:
          "Even when two polyatomic reactant molecules collide with kinetic energy well above the activation energy (`E > E_a`), most such collisions still fail to yield product. What explains this observation?",
        options: [
          "Collisions with kinetic energy above E_a bounce apart before any bonds can form.",
          "The enthalpy change ΔH turns endothermic whenever collision energy is too large.",
          "The colliding molecules lacked the correct steric orientation (collision geometry).",
          "A solid catalyst is strictly required for any collision to form a transition state.",
        ],
        answerIndex: 2,
        hints: [
          "Recall BOTH conditions required by collision theory for a collision to be effective.",
          "If the energetic condition (`E ≥ E_a`) is already satisfied, which second condition can still fail?",
        ],
        explanation:
          "Effective collisions require BOTH `E ≥ E_a` AND appropriate collision geometry (steric orientation) so reactive sites align during impact. Having energy above `E_a` does not cause molecules to bounce apart preferentially or alter `ΔH`.",
      },
      {
        id: "r2-amount-rate-extent-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "collision-theory-kinetics",
        strategy: "Colorimetry filter selection and Beer–Lambert calibration",
        question:
          "A student tracks the reaction of purple `MnO₄⁻(aq)` with colourless acidified ethanedioic acid using a colorimeter. Which procedure gives reliable `[MnO₄⁻]` versus time data?",
        options: [
          "Use a complementary filter strongly absorbed by MnO₄⁻ and calibrate absorbance via the Beer–Lambert law.",
          "Use a purple filter matching the solution and assume absorbance rises as MnO₄⁻ is consumed.",
          "Use any filter without calibration because absorbance always equals concentration numerically.",
          "Heat the cuvette steadily during measurement so absorbance stays proportional to reaction rate.",
        ],
        answerIndex: 0,
        hints: [
          "A coloured solution transmits its own colour and absorbs its **complementary** colour.",
          "Recall how absorbance `A` is converted into molar concentration `c` (`A ∝ c`).",
        ],
        explanation:
          "Purple `MnO₄⁻(aq)` transmits purple light and strongly absorbs its complementary colour (green/yellow-green), maximising sensitivity. A Beer–Lambert calibration curve (`A ∝ c`) of known standard solutions converts absorbance directly to `[MnO₄⁻]`. Selecting a matching purple filter gives weak, insensitive absorbance readings.",
      },
      {
        id: "r2-amount-rate-extent-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "collision-theory-kinetics",
        strategy: "Comparing initial rates using 1/t in clock reactions",
        question:
          "In a thiosulfate–acid clock reaction at `298 K`, Trial 1 (`[S₂O₃²⁻] = 0.050 mol dm⁻³`) takes `75.0 s` for the cross to vanish, whereas Trial 2 (`[S₂O₃²⁻] = 0.150 mol dm⁻³`, same total volume and `[H⁺]`) takes `25.0 s`. Using the `1 / t` proxy, how does Trial 2's initial rate compare to Trial 1's?",
        options: [
          "Trial 2 is 3.0 times slower because its recorded time t is one-third as large.",
          "Trial 2 is 3.0 times faster because 1/t is three times larger than in Trial 1.",
          "Trial 2 is 9.0 times faster because tripling concentration always squares the rate.",
          "Both trials share the same initial rate because the same fixed mass of sulfur forms.",
        ],
        answerIndex: 1,
        hints: [
          "Compute the ratio of the rate proxies `(1 / t₂) / (1 / t₁) = t₁ / t₂`.",
          "A shorter time `t` to form the same fixed amount of sulfur means a FASTER reaction!",
        ],
        explanation:
          "Since `rate ∝ 1 / t`, `rate₂ / rate₁ = (1 / 25.0) / (1 / 75.0) = 75.0 / 25.0 = 3.0`, meaning Trial 2 is `3.0` times faster. Claiming Trial 2 is slower confuses raw time `t` with rate `1 / t`, while assuming a factor of `9.0` falsely assumes every reaction is second order.",
      },
      {
        id: "r2-amount-rate-extent-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "collision-theory-kinetics",
        strategy: "Doubling volume at constant concentration on gas-volume curves",
        question:
          "In Run A, an identical `1.00 g` strip of excess magnesium ribbon reacts with `25.0 cm³` of `1.00 mol dm⁻³ HCl(aq)` at `298 K`. In Run B at `298 K`, an identical `1.00 g` strip of excess magnesium ribbon reacts with `50.0 cm³` of `1.00 mol dm⁻³ HCl(aq)`. How does Run B's `H₂` volume–time curve compare to Run A's?",
        options: [
          "Double the initial gradient and double the final volume of H₂.",
          "Double the initial gradient and the same final volume of H₂.",
          "Half the initial gradient and double the final volume of H₂.",
          "The same initial gradient and double the final volume of H₂.",
        ],
        answerIndex: 3,
        hints: [
          "Compare `[HCl]` (which controls initial collision frequency at the identical Mg ribbon surface) in Run A vs Run B.",
          "Compare total moles `n(HCl) = c × V` (limiting reactant) to find the final volume of `H₂(g)`.",
        ],
        explanation:
          "Both runs start with identical `[HCl] = 1.00 mol dm⁻³` and identical Mg surface area at `298 K`, so their initial collision frequencies and initial gradients are the **same**. However, Run B has twice the volume and thus twice the moles of limiting `HCl` (`0.0500` vs `0.0250 mol`), producing **double** the final volume of `H₂`. Predicting double the initial gradient wrongly treats larger solution volume as higher concentration.",
      },
      {
        id: "r2-amount-rate-extent-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "collision-theory-kinetics",
        strategy: "Catalyst lowering both forward and reverse E_a equally",
        question:
          "An exothermic reversible reaction has `ΔH = −40 kJ mol⁻¹` and an uncatalysed forward activation energy `E_a(fwd) = 110 kJ mol⁻¹`. Adding a catalyst lowers `E_a(fwd)` to `75 kJ mol⁻¹`. What is the **reverse** activation energy `E_a(rev)` of the catalysed pathway?",
        options: ["150 kJ mol⁻¹", "35 kJ mol⁻¹", "115 kJ mol⁻¹", "75 kJ mol⁻¹"],
        answerIndex: 2,
        hints: [
          "For an exothermic reaction (`ΔH < 0`), products sit `40 kJ mol⁻¹` BELOW reactants, so `E_a(rev) = E_a(fwd) + |ΔH|`.",
          "Remember a catalyst lowers the transition-state energy by the exact same amount (`35 kJ mol⁻¹`) for both directions while leaving `ΔH` unchanged.",
        ],
        explanation:
          "Because `ΔH = −40 kJ mol⁻¹` is unchanged by the catalyst, the catalysed reverse barrier is `E_a(rev, cat) = E_a(fwd, cat) − ΔH = 75 − (−40) = 115 kJ mol⁻¹` (equivalently, uncatalysed `E_a(rev) = 150 kJ mol⁻¹` drops by `35 kJ mol⁻¹` to `115 kJ mol⁻¹`). Choosing `150 kJ mol⁻¹` wrongly assumes a catalyst lowers only the forward activation barrier.",
      },
      {
        id: "r2-amount-rate-extent-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "collision-theory-kinetics",
        strategy: "Total area of Maxwell–Boltzmann curve when moles change",
        question:
          "Half of the gas molecules are vented out of a cylinder while the temperature is held strictly constant at `300 K`. How does the Maxwell–Boltzmann distribution curve (number of particles versus kinetic energy) change?",
        options: [
          "The peak shifts to lower energy and drops lower, while total area stays constant.",
          "The peak stays at the same energy but drops to half its height, halving the total area.",
          "The peak shifts to higher energy and halves in height because gas pressure drops.",
          "Both the peak height and the total area remain completely unchanged at constant T.",
        ],
        answerIndex: 1,
        hints: [
          "Remember total area under the curve equals total number of particles, while horizontal peak position `E_mp` depends solely on `T`.",
          "If temperature is constant (`300 K`), does `E_mp` move left or right?",
        ],
        explanation:
          "Because temperature remains constant at `300 K`, the most probable energy `E_mp` does not shift horizontally. Removing half the particles scales the vertical count down by half at every energy, halving both the peak height and the total area under the curve. Shifting the peak leftward mistakes reducing particle count for cooling the gas.",
      },
      {
        id: "r2-amount-rate-extent-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Green-steel atom economy with stoichiometric coefficients",
        question:
          "Direct hydrogen reduction produces green steel via `Fe₂O₃(s) + 3H₂(g) → 2Fe(s) + 3H₂O(g)`. Given `M(Fe₂O₃) = 159.70 g mol⁻¹`, `M(H₂) = 2.02 g mol⁻¹`, and `M(Fe) = 55.85 g mol⁻¹`, what is the percentage atom economy for producing iron?",
        options: ["67.4%", "33.7%", "69.1%", "32.6%"],
        answerIndex: 0,
        hints: [
          "Multiply `M(Fe)` by its balanced coefficient `2` for the numerator, and `M(H₂)` by `3` in the denominator.",
          "Evaluate `[2 × 55.85 / (159.70 + 3 × 2.02)] × 100%`.",
        ],
        explanation:
          "Desired product mass is `2 × 55.85 = 111.70 g mol⁻¹`; total reactant mass is `159.70 + 3(2.02) = 165.76 g mol⁻¹`. Thus `% atom economy = (111.70 / 165.76) × 100% = 67.4%`. Omitting the coefficient `2` on `Fe` gives the distractor `33.7%`, while computing the waste steam fraction gives `32.6%`.",
      },
      {
        id: "r2-amount-rate-extent-m5-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Limiting reactant to gas volume at IB STP",
        question:
          "Ammonia reacts with oxygen according to `4NH₃(g) + 3O₂(g) → 2N₂(g) + 6H₂O(l)`. If `0.200 mol` of `NH₃` is mixed with `0.120 mol` of `O₂` and the reaction goes to completion, what volume of `N₂(g)` forms at IB STP (`V_m = 22.7 dm³ mol⁻¹`)?",
        options: ["2.27 dm³", "2.72 dm³", "1.92 dm³", "1.82 dm³"],
        answerIndex: 3,
        hints: [
          "Compare `n / coeff`: `0.200 / 4` (`NH₃`) vs `0.120 / 3` (`O₂`) to identify the limiting reactant.",
          "Apply the `3 : 2` ratio from limiting `O₂` to `N₂`, then multiply by `22.7 dm³ mol⁻¹`.",
        ],
        explanation:
          "For `NH₃`: `0.200 / 4 = 0.050`; for `O₂`: `0.120 / 3 = 0.040`, so `O₂` is limiting. Therefore `n(N₂) = (2/3) × 0.120 = 0.0800 mol`, giving `V(N₂) = 0.0800 × 22.7 = 1.82 dm³`. Treating `NH₃` as limiting yields `2.27 dm³`, while using `24.0 dm³ mol⁻¹` instead of IB STP gives `1.92 dm³`.",
      },
      {
        id: "r2-amount-rate-extent-m5-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Concordant titre selection combined with molarity calculation",
        question:
          "A `25.0 cm³` pipette aliquot of `NaOH(aq)` is titrated against `0.100 mol dm⁻³ HCl(aq)`. Four burette titres are recorded: `21.05 cm³` (rough), `20.05 cm³`, `19.95 cm³`, and `20.00 cm³`. Using only concordant titres within `0.10 cm³`, what is `[NaOH]`?",
        options: ["0.0811 mol dm⁻³", "0.125 mol dm⁻³", "0.0800 mol dm⁻³", "80.0 mol dm⁻³"],
        answerIndex: 2,
        hints: [
          "Discard the rough titre (`21.05 cm³`) and average only the concordant titres (`20.05`, `19.95`, `20.00 cm³`).",
          "Convert `cm³` to `dm³` (`÷ 1000`), calculate `n(HCl) = n(NaOH)`, and divide by `0.0250 dm³`.",
        ],
        explanation:
          "Averaging the three concordant titres gives `20.00 cm³ = 0.02000 dm³`. Thus `n(HCl) = 0.100 × 0.02000 = 0.00200 mol = n(NaOH)`, and `[NaOH] = 0.00200 / 0.0250 = 0.0800 mol dm⁻³`. Including the rough titre gives `0.0811 mol dm⁻³`, while swapping the pipette and burette volumes gives `0.125 mol dm⁻³`.",
      },
    ],
  },
  {
    id: "r2-amount-rate-extent-m6",
    title: "MCQ Paper 6 — HL Rate Laws, Arrhenius, ICE & Gibbs–Equilibrium",
    level: "HL",
    questions: [
      {
        id: "r2-amount-rate-extent-m6-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Simultaneous ratio deduction from initial-rate data",
        question:
          "Initial-rate trials for `P(aq) + Q(aq) → R(aq)` at `298 K` give:\n" +
          "| Trial | `[P]` / `mol dm⁻³` | `[Q]` / `mol dm⁻³` | Initial rate / `mol dm⁻³ s⁻¹` |\n" +
          "|---|---|---|---|\n" +
          "| 1 | 0.10 | 0.10 | `4.0 × 10⁻⁴` |\n" +
          "| 2 | 0.20 | 0.10 | `8.0 × 10⁻⁴` |\n" +
          "| 3 | 0.30 | 0.20 | `4.8 × 10⁻³` |\n" +
          "What is the experimental rate equation?",
        options: [
          "rate = k[P][Q]",
          "rate = k[P]²[Q]",
          "rate = k[P]²[Q]²",
          "rate = k[P][Q]²",
        ],
        answerIndex: 3,
        hints: [
          "Compare Trials 1 and 2 (`[Q]` constant) to determine the order `m` with respect to `P`.",
          "Next compare Trial 3 to Trial 1: `rate₃ / rate₁ = (0.30 / 0.10)^m × (0.20 / 0.10)^n = 12` and solve for `n`.",
        ],
        explanation:
          "From Trials 1 → 2, doubling `[P]` at fixed `[Q]` doubles the rate, so `m = 1`. From Trials 1 → 3, `[P]` triples (`× 3¹`) and `[Q]` doubles while the rate multiplies by `12`: `3 × 2^n = 12`, giving `2^n = 4` and `n = 2`. Hence `rate = k[P][Q]²`. Forgetting to factor out the `3`-fold rise in `[P]` leads to misjudging the order in `Q`.",
      },
      {
        id: "r2-amount-rate-extent-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Half-life doubling and graphical signature of 2nd order",
        question:
          "During a single-reactant decomposition `A → products`, `[A]` drops from `0.80` to `0.40 mol dm⁻³` in `15 s`, and then from `0.40` to `0.20 mol dm⁻³` over the next `30 s`. What is the reaction order in `A` and the shape of its `rate` vs `[A]` graph?",
        options: [
          "First order; straight line passing through the origin.",
          "Second order; upward-curving parabola passing through the origin.",
          "Zero order; horizontal straight line independent of [A].",
          "Second order; downward straight line with constant negative gradient.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the first half-life (`15 s`) with the second half-life (`30 s`).",
          "Which order has a half-life that doubles each time concentration halves, and how does `rate = k[A]²` plot against `[A]`?",
        ],
        explanation:
          "The successive half-lives double (`15 s → 30 s`) as `[A]` halves, which is the defining signature of a **second-order** reaction (`rate = k[A]²`). Plotting `rate` against `[A]` gives an upward-curving parabola through the origin. A downward straight line describes a zero-order `[A]` vs `t` graph, not a second-order `rate` vs `[A]` graph.",
      },
      {
        id: "r2-amount-rate-extent-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Identifying overall reaction order from units of k",
        question:
          "At `298 K`, a chemical reaction has an experimental rate constant `k = 4.2 × 10⁻³ dm³ mol⁻¹ s⁻¹`. What is the **overall order** of this reaction?",
        options: [
          "Overall second order",
          "Overall first order",
          "Overall third order",
          "Overall zero order",
        ],
        answerIndex: 0,
        hints: [
          "Use the general unit rule for overall order `p`: `mol^(1 − p) dm^(3p − 3) s⁻¹`.",
          "Match `mol^(1 − p) = mol⁻¹` and `dm^(3p − 3) = dm³` to solve for `p`.",
        ],
        explanation:
          "From `k = rate / [conc]^p = (mol dm⁻³ s⁻¹) / (mol^p dm^(−3p)) = mol^(1−p) dm^(3p−3) s⁻¹`, matching `mol⁻¹ dm³ s⁻¹` gives `1 − p = −1`, so `p = 2` (overall second order). First order has units `s⁻¹`, third order has `dm⁶ mol⁻² s⁻¹`, and zero order has `mol dm⁻³ s⁻¹`.",
      },
      {
        id: "r2-amount-rate-extent-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Rate equation and molecularity from a slow first step",
        question:
          "The gas-phase reaction `H₂(g) + 2ICl(g) → I₂(g) + 2HCl(g)` proceeds by:\nStep 1 (slow): `H₂(g) + ICl(g) → HI(g) + HCl(g)`\nStep 2 (fast): `HI(g) + ICl(g) → I₂(g) + HCl(g)`\nWhat are the experimental rate equation and the molecularity of the rate-determining step?",
        options: [
          "rate = k[H₂][ICl]²; termolecular",
          "rate = k[HI][ICl]; bimolecular",
          "rate = k[H₂][ICl]; bimolecular",
          "rate = k[H₂][ICl]; unimolecular",
        ],
        answerIndex: 2,
        hints: [
          "When Step 1 is slow (the RDS), the rate law comes directly from the reactants colliding in Step 1.",
          "Count how many reactant molecules collide in Step 1 to determine its molecularity.",
        ],
        explanation:
          "Slow Step 1 involves a collision between one `H₂` molecule and one `ICl` molecule (two species → **bimolecular**), directly yielding `rate = k[H₂][ICl]`. Writing `k[H₂][ICl]²` wrongly copies the overall stoichiometry instead of the RDS, and writing `k[HI][ICl]` uses the fast Step 2 and an intermediate.",
      },
      {
        id: "r2-amount-rate-extent-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Catalyst participation in the rate-determining step",
        question:
          "Aqueous iodide ions catalyse hydrogen peroxide decomposition (`2H₂O₂(aq) → 2H₂O(l) + O₂(g)`) via:\nStep 1 (slow): `H₂O₂(aq) + I⁻(aq) → H₂O(l) + IO⁻(aq)`\nStep 2 (fast): `H₂O₂(aq) + IO⁻(aq) → H₂O(l) + O₂(g) + I⁻(aq)`\nWhich rate equation and justification match this mechanism?",
        options: [
          "rate = k[H₂O₂]², because catalysts like I⁻ can never appear in a rate law.",
          "rate = k[H₂O₂][I⁻], because catalyst I⁻ participates in the slow rate-determining step.",
          "rate = k[H₂O₂][IO⁻], because IO⁻ is a catalyst regenerated in Step 2.",
          "rate = k[H₂O₂]²[I⁻], because two H₂O₂ molecules appear in the overall equation.",
        ],
        answerIndex: 1,
        hints: [
          "Identify which species is a **catalyst** (consumed in Step 1, regenerated in Step 2) and which is an **intermediate**.",
          "Unlike intermediates, can a catalyst appear in the experimental rate equation if it participates in the slow step?",
        ],
        explanation:
          "`I⁻` is consumed in slow Step 1 and regenerated in fast Step 2, making it a homogeneous catalyst, whereas `IO⁻` is an intermediate. Because Step 1 is the RDS, `rate = k[H₂O₂][I⁻]`: catalysts CAN appear in rate laws even though they cancel from the overall equation. Claiming `rate = k[H₂O₂]²` wrongly assumes catalysts are excluded from rate laws.",
      },
      {
        id: "r2-amount-rate-extent-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Extracting Arrhenius factor A and its units from a linear plot",
        question:
          "A second-order reaction yields the linear Arrhenius equation `ln k = −6500(1/T) + 12.0`, where `k` has units `dm³ mol⁻¹ s⁻¹` and `T` is in Kelvin. What are the value and units of the Arrhenius pre-exponential factor `A`?",
        options: [
          "12.0 dm³ mol⁻¹ s⁻¹",
          "1.00 × 10¹² dm³ mol⁻¹ s⁻¹",
          "1.63 × 10⁵ s⁻¹",
          "1.63 × 10⁵ dm³ mol⁻¹ s⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Match `ln k = −(E_a / R)(1/T) + ln A` to identify `ln A = 12.0`, then compute `A = e^(12.0)`.",
          "Since `e^(−E_a / RT)` is dimensionless, what must the units of `A` match?",
        ],
        explanation:
          "From `ln A = 12.0`, `A = e^(12.0) = 1.63 × 10⁵`. Because the exponential term `e^(−E_a / RT)` is dimensionless, `A` always carries the exact same units as `k` (`dm³ mol⁻¹ s⁻¹` for a second-order reaction). Using `10¹²` confuses natural logarithm `ln` with `log₁₀`, and writing `s⁻¹` assumes first-order units.",
      },
      {
        id: "r2-amount-rate-extent-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Comparing two reactions on a linear Arrhenius graph",
        question:
          "Plotted on the same Arrhenius axes (`ln k` against `1/T`), Reaction X gives a steeper negative gradient than Reaction Y, while both lines cross the y-axis at the exact same intercept. What can be validly concluded?",
        options: [
          "Reaction X has a lower activation energy and the same factor A as Reaction Y.",
          "Reaction X has a larger factor A and the same activation energy as Reaction Y.",
          "Reaction X has a higher activation energy and the same factor A as Reaction Y.",
          "Reaction X is catalysed whereas Reaction Y is uncatalysed at every temperature.",
        ],
        answerIndex: 2,
        hints: [
          "Recall `gradient = −E_a / R` and `y-intercept = ln A`.",
          "If Reaction X's slope is more steeply negative, is `|gradient|` — and therefore `E_a` — larger or smaller?",
        ],
        explanation:
          "Because `gradient = −E_a / R`, a steeper downward line has a larger `|gradient|` and therefore a **higher** activation energy `E_a`. Identical y-intercepts (`ln A`) indicate identical pre-exponential factors `A`. Saying Reaction X is catalysed reverses the slope rule: a catalyst lowers `E_a` and makes the gradient *gentler*.",
      },
      {
        id: "r2-amount-rate-extent-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Direct evaluation of k = A e^(−E_a / RT)",
        question:
          "A first-order reaction has pre-exponential factor `A = 2.00 × 10¹⁰ s⁻¹` and activation energy `E_a = 60.0 kJ mol⁻¹`. Using `R = 8.31 J K⁻¹ mol⁻¹`, what is the rate constant `k` at `300 K`?",
        options: [
          "0.706 s⁻¹",
          "1.95 × 10¹⁰ s⁻¹",
          "5.67 × 10²⁰ s⁻¹",
          "3.53 × 10⁻¹¹ s⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Convert `E_a` to `60,000 J mol⁻¹` first to match `R = 8.31 J K⁻¹ mol⁻¹`!",
          "Evaluate `−E_a / (RT) = −60,000 / (8.31 × 300)`, compute `e^(exponent)`, and multiply by `2.00 × 10¹⁰ s⁻¹`.",
        ],
        explanation:
          "`−E_a / (RT) = −60,000 / (8.31 × 300) = −24.067`, so `e^(−24.067) = 3.529 × 10⁻¹¹` and `k = (2.00 × 10¹⁰)(3.529 × 10⁻¹¹) = 0.706 s⁻¹`. Forgetting to convert `60.0 kJ` to `60,000 J` gives `1.95 × 10¹⁰ s⁻¹`, while stopping at `e^(−E_a/RT)` gives `3.53 × 10⁻¹¹ s⁻¹`.",
      },
      {
        id: "r2-amount-rate-extent-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Catalytic speedup factor from Arrhenius equation",
        question:
          "At `298 K`, a catalyst lowers a reaction's activation energy from `75.0 kJ mol⁻¹` to `55.0 kJ mol⁻¹` without altering `A`. Using `R = 8.31 J K⁻¹ mol⁻¹`, by approximately what factor does the rate constant increase (`k_cat / k_uncat`)?",
        options: ["1.36", "8.08", "1.01", "3.22 × 10³"],
        answerIndex: 3,
        hints: [
          "Divide `k_cat = A e^(−E_a,cat / RT)` by `k_uncat = A e^(−E_a,uncat / RT)` to obtain `k_cat / k_uncat = e^((ΔE_a) / RT)`.",
          "Convert `ΔE_a = 20.0 kJ mol⁻¹` to `20,000 J mol⁻¹`, divide by `8.31 × 298`, and exponentiate!",
        ],
        explanation:
          "`ln(k_cat / k_uncat) = (75,000 − 55,000) / (8.31 × 298) = 20,000 / 2476.38 = 8.076`, so `k_cat / k_uncat = e^(8.076) = 3.22 × 10³`. Dividing `75 / 55` linearly (`1.36`) ignores the exponential Arrhenius dependence, stopping before exponentiating gives `8.08`, and omitting `kJ → J` gives `1.01`.",
      },
      {
        id: "r2-amount-rate-extent-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Validating proposed mechanisms against stoichiometry and rate law",
        question:
          "The reaction `2NO₂(g) + F₂(g) → 2NO₂F(g)` obeys the experimental rate equation `rate = k[NO₂][F₂]`. Which proposed mechanism is consistent with BOTH the overall balanced equation and the experimental rate law?",
        options: [
          "Single elementary step (slow): 2NO₂ + F₂ → 2NO₂F",
          "Step 1 (slow): NO₂ + F₂ → NO₂F + F; Step 2 (fast): NO₂ + F → NO₂F",
          "Step 1 (fast eq): 2NO₂ ⇌ N₂O₄; Step 2 (slow): N₂O₄ + F₂ → 2NO₂F",
          "Step 1 (slow): F₂ → 2F; Step 2 (fast): NO₂ + F → NO₂F",
        ],
        answerIndex: 1,
        hints: [
          "Check two criteria for each mechanism: (1) do the steps sum to `2NO₂ + F₂ → 2NO₂F`? (2) does the RDS rate law match `k[NO₂][F₂]`?",
          "Eliminate any mechanism predicting `[NO₂]²[F₂]` or `[F₂]` alone.",
        ],
        explanation:
          "Slow Step 1 (`NO₂ + F₂ → NO₂F + F`) directly gives `rate = k[NO₂][F₂]`, and adding fast Step 2 (`NO₂ + F → NO₂F`) cancels intermediate `F` to sum exactly to `2NO₂ + F₂ → 2NO₂F`. Both the single-step mechanism and the `N₂O₄` pre-equilibrium predict `k[NO₂]²[F₂]`, while unimolecular `F₂ → 2F` predicts `k[F₂]`.",
      },
      {
        id: "r2-amount-rate-extent-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Evaluating Q < K_c to predict forward shift",
        question:
          "For `N₂(g) + 3H₂(g) ⇌ 2NH₃(g)`, `K_c = 40.0` at `600 K`. At a given instant, `[N₂] = 0.25`, `[H₂] = 0.50`, and `[NH₃] = 0.50 mol dm⁻³`. What is `Q` and which direction will the reaction shift?",
        options: [
          "Q = 8.00; shifts left toward N₂ and H₂.",
          "Q = 4.00; shifts right toward NH₃.",
          "Q = 8.00; shifts right toward NH₃.",
          "Q = 0.125; shifts right toward NH₃.",
        ],
        answerIndex: 2,
        hints: [
          "Evaluate `Q = [NH₃]² / ([N₂][H₂]³)` using the exact stoichiometric exponents `2`, `1`, and `3`.",
          "Compare `Q` with `K_c = 40.0`: if `Q < K_c`, the system needs MORE product to reach equilibrium.",
        ],
        explanation:
          "`Q = 0.50² / (0.25 × 0.50³) = 0.25 / (0.25 × 0.125) = 8.00`. Because `Q (8.00) < K_c (40.0)`, the ratio of products to reactants is too small, so the system shifts **right** toward `NH₃`. Omitting the exponents gives `4.00`, and inverting `Q` gives `0.125`.",
      },
      {
        id: "r2-amount-rate-extent-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "ICE table from percentage dissociation",
        question:
          "Initially `0.500 mol` of `PCl₅(g)` is placed in a `1.00 dm³` flask at `520 K` and dissociates via `PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)`. At equilibrium, `20.0%` of the `PCl₅` has dissociated. What is the value of `K_c`?",
        options: ["0.0250", "0.0200", "0.250", "40.0"],
        answerIndex: 0,
        hints: [
          "Calculate the amount dissociated: `x = 0.200 × 0.500 = 0.100 mol dm⁻³`.",
          "Find `[PCl₅]_eq = 0.500 − 0.100` and `[PCl₃]_eq = [Cl₂]_eq = 0.100`, then evaluate `K_c`.",
        ],
        explanation:
          "At equilibrium, `[PCl₃] = [Cl₂] = 0.200 × 0.500 = 0.100 mol dm⁻³` and `[PCl₅] = 0.500 − 0.100 = 0.400 mol dm⁻³`. Therefore `K_c = (0.100 × 0.100) / 0.400 = 0.0250`. Forgetting to subtract `x` from `[PCl₅]₀` gives the common trap `0.0200`, while inverting `K_c` yields `40.0`.",
      },
      {
        id: "r2-amount-rate-extent-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "ICE table with sub-unit container volume",
        question:
          "At `700 K`, `0.600 mol` of `SO₃(g)` is sealed in a `0.500 dm³` rigid container and establishes `2SO₃(g) ⇌ 2SO₂(g) + O₂(g)`. At equilibrium, `0.200 mol` of `SO₂(g)` is present. What is the value of `K_c`?",
        options: ["0.0250", "0.0500", "0.100", "0.0125"],
        answerIndex: 1,
        hints: [
          "From `2 : 2 : 1` stoichiometry, forming `0.200 mol SO₂` consumes `0.200 mol SO₃` (leaving `0.400 mol`) and forms `0.100 mol O₂`.",
          "Divide EVERY equilibrium mole amount by `V = 0.500 dm³` BEFORE substituting into `K_c = ([SO₂]²[O₂]) / [SO₃]²`!",
        ],
        explanation:
          "Equilibrium moles are `0.400 mol SO₃`, `0.200 mol SO₂`, and `0.100 mol O₂`. Dividing by `0.500 dm³` gives `[SO₃] = 0.800`, `[SO₂] = 0.400`, and `[O₂] = 0.200 mol dm⁻³`, so `K_c = (0.400² × 0.200) / 0.800² = 0.0500`. Substituting raw moles directly without dividing by `0.500 dm³` gives the classic volume-trap distractor `0.0250`.",
      },
      {
        id: "r2-amount-rate-extent-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Solving a square-root ICE table for equilibrium reactant",
        question:
          "For `H₂(g) + CO₂(g) ⇌ H₂O(g) + CO(g)`, `K_c = 4.00` at `1200 K`. Starting with `[H₂]₀ = 0.600 mol dm⁻³`, `[CO₂]₀ = 0.600 mol dm⁻³`, and zero products, what is the equilibrium concentration `[H₂]_eq`?",
        options: ["0.400 mol dm⁻³", "0.120 mol dm⁻³", "0.480 mol dm⁻³", "0.200 mol dm⁻³"],
        answerIndex: 3,
        hints: [
          "Set up `4.00 = x² / (0.600 − x)²`, take the positive square root (`2.00 = x / (0.600 − x)`), and solve for `x`.",
          "Check what the question asks for: `[H₂]_eq = 0.600 − x`, NOT `x`!",
        ],
        explanation:
          "Taking the square root gives `2.00 = x / (0.600 − x)`, so `1.20 − 2.00x = x` and `x = 0.400 mol dm⁻³`. Therefore `[H₂]_eq = 0.600 − 0.400 = 0.200 mol dm⁻³`. Stopping at `x` (`0.400 mol dm⁻³`) reports `[H₂O]_eq` instead of `[H₂]_eq`, while forgetting the square root yields `0.120` or `0.480 mol dm⁻³`.",
      },
      {
        id: "r2-amount-rate-extent-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Small-x ICE dissociation of a single reactant",
        question:
          "For `COCl₂(g) ⇌ CO(g) + Cl₂(g)`, `K_c = 2.0 × 10⁻⁸` at `350 K`. Starting from `[COCl₂]₀ = 0.50 mol dm⁻³` with no `CO` or `Cl₂`, what is `[Cl₂]_eq` using the small-`x` approximation?",
        options: [
          "1.0 × 10⁻⁴ mol dm⁻³",
          "1.0 × 10⁻⁸ mol dm⁻³",
          "2.0 × 10⁻⁴ mol dm⁻³",
          "1.4 × 10⁻⁴ mol dm⁻³",
        ],
        answerIndex: 0,
        hints: [
          "Write `K_c = x² / (0.50 − x) = 2.0 × 10⁻⁸` and apply `0.50 − x ≈ 0.50` (since `K_c ≪ 1`).",
          "Solve `x² = 0.50 × (2.0 × 10⁻⁸)` and take the square root.",
        ],
        explanation:
          "Applying the small-`x` approximation gives `x² / 0.50 = 2.0 × 10⁻⁸`, so `x² = 1.0 × 10⁻⁸` and `[Cl₂]_eq = x = 1.0 × 10⁻⁴ mol dm⁻³` (valid since `x / 0.50 = 0.02% ≪ 5%`). Forgetting to take the square root gives `1.0 × 10⁻⁸`, while taking `√K_c` without multiplying by `0.50` gives `1.4 × 10⁻⁴`.",
      },
      {
        id: "r2-amount-rate-extent-m6-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Equilibrium constant when ΔG⊖ = 0",
        question:
          "At a specific temperature `T`, a reversible chemical reaction has standard Gibbs free-energy change `ΔG⊖ = 0 kJ mol⁻¹`. What is the exact value of the equilibrium constant `K` at temperature `T`?",
        options: [
          "K = 0, because neither forward nor reverse reaction proceeds.",
          "K = −1, because standard free energy changes sign at equilibrium.",
          "K = 1, because ln K = −ΔG⊖ / RT = 0 yields e⁰ = 1.",
          "K → ∞, because zero free energy drives the reaction to completion.",
        ],
        answerIndex: 2,
        hints: [
          "Substitute `ΔG⊖ = 0` into `ΔG⊖ = −RT ln K` and solve for `K = e^(ln K)`.",
        ],
        explanation:
          "Setting `ΔG⊖ = 0` in `ΔG⊖ = −RT ln K` gives `ln K = 0`, so `K = e⁰ = 1` (neither reactants nor products are favoured in standard-state ratio). Claiming `K = 0` forgets that `e⁰ = 1`, not `0`.",
      },
      {
        id: "r2-amount-rate-extent-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Computing ΔG⊖ from K at non-standard temperature",
        question:
          "At `500 K`, a gas-phase synthesis has equilibrium constant `K = 2.00 × 10²`. Using `R = 8.31 J K⁻¹ mol⁻¹`, what is `ΔG⊖` in `kJ mol⁻¹` at `500 K`?",
        options: ["−22.0 kJ mol⁻¹", "+22.0 kJ mol⁻¹", "−13.1 kJ mol⁻¹", "−9.56 kJ mol⁻¹"],
        answerIndex: 0,
        hints: [
          "Substitute `T = 500 K` (NOT `298 K`!) and `R = 8.31 J K⁻¹ mol⁻¹` into `ΔG⊖ = −R T ln K`.",
          "Use the natural logarithm `ln(200) = 5.298`, then divide by `1000` to convert `J` to `kJ`.",
        ],
        explanation:
          "`ΔG⊖ = −8.31 × 500 × ln(200) = −4155 × 5.2983 = −22,015 J mol⁻¹ = −22.0 kJ mol⁻¹`. Accidentally substituting `298 K` instead of `500 K` gives `−13.1 kJ mol⁻¹`, using `log₁₀(200)` gives `−9.56 kJ mol⁻¹`, and dropping the minus sign yields `+22.0 kJ mol⁻¹`.",
      },
      {
        id: "r2-amount-rate-extent-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Solving for K < 1 from positive ΔG⊖",
        question:
          "The gas-phase dissociation `X₂(g) ⇌ 2X(g)` exhibits `ΔG⊖ = +13.4 kJ mol⁻¹` at `350 K`. Taking `R = 8.31 J K⁻¹ mol⁻¹`, calculate `K` for this dissociation.",
        options: ["1.00 × 10²", "−4.61", "0.995", "1.00 × 10⁻²"],
        answerIndex: 3,
        hints: [
          "Convert `ΔG⊖` to `+13,400 J mol⁻¹` and evaluate `ln K = −13,400 / (8.31 × 350)`.",
          "Because `ΔG⊖ > 0`, `ln K` is negative, so `K = e^(ln K)` MUST lie strictly between `0` and `1`.",
        ],
        explanation:
          "`ln K = −13,400 / (8.31 × 350) = −13,400 / 2908.5 = −4.607`, giving `K = e^(−4.607) = 9.98 × 10⁻³ ≈ 1.00 × 10⁻²`. Forgetting the negative sign gives `1.00 × 10²` (`K > 1`), omitting the `kJ → J` factor of `1000` gives `0.995`, and stopping at `ln K` gives an impossible negative constant `−4.61`.",
      },
      {
        id: "r2-amount-rate-extent-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Crossover temperature where K = 1 from ΔH⊖ and ΔS⊖",
        question:
          "For an endothermic decomposition, `ΔH⊖ = +90.0 kJ mol⁻¹` and `ΔS⊖ = +150 J K⁻¹ mol⁻¹` (assumed independent of temperature). At what temperature `T` does the equilibrium constant equal `K = 1.00`?",
        options: ["0.600 K", "600 K", "327 K", "873 K"],
        answerIndex: 1,
        hints: [
          "When `K = 1.00`, `ΔG⊖ = −RT ln(1) = 0`, so `ΔH⊖ − TΔS⊖ = 0`.",
          "Convert `ΔH⊖` to `J mol⁻¹` (`90,000 J mol⁻¹`) before dividing by `ΔS⊖ = 150 J K⁻¹ mol⁻¹`!",
        ],
        explanation:
          "Setting `ΔG⊖ = 0` (since `K = 1.00`) yields `T = ΔH⊖ / ΔS⊖ = 90,000 / 150 = 600 K`. Forgetting to convert `90.0 kJ` to `J` gives the classic unit trap `0.600 K`, while subtracting or adding `273` mistakenly treats `600 K` as Celsius (`327 K` or `873 K`).",
      },
      {
        id: "r2-amount-rate-extent-m6-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Linking Q vs K to instantaneous ΔG sign",
        question:
          "A reacting mixture at constant temperature currently has reaction quotient `Q > K_c`. What are the sign of the instantaneous Gibbs free-energy change `ΔG` (for the forward reaction) and the spontaneous direction of shift?",
        options: [
          "ΔG < 0; the system shifts spontaneously forward (right) toward products.",
          "ΔG = 0; the system has reached the minimum of the Gibbs energy curve.",
          "ΔG > 0; the system shifts spontaneously in reverse (left) toward reactants.",
          "ΔG > 0; the system shifts spontaneously forward (right) until Q exceeds K_c.",
        ],
        answerIndex: 2,
        hints: [
          "Recall `ΔG = ΔG⊖ + RT ln Q = RT ln(Q / K_c)`.",
          "When `Q > K_c`, there is excess product relative to equilibrium — is the forward reaction spontaneous or non-spontaneous?",
        ],
        explanation:
          "Because `Q > K_c`, `ln(Q / K_c) > 0`, making instantaneous `ΔG > 0` for the forward direction (non-spontaneous forward). Thus the reverse reaction is spontaneous (`ΔG_rev < 0`), shifting the mixture left toward reactants until `Q = K_c` and `ΔG = 0` at the Gibbs energy minimum. Selecting `ΔG < 0` confuses `Q > K_c` with `Q < K_c`.",
      },
    ],
  },
];
