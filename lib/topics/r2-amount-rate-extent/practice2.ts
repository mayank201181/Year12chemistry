import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: SL STOICHIOMETRY, COLLISION KINETICS & EQUILIBRIUM (10 Qs)
  // ===========================================================================
  {
    id: "r2-amount-rate-extent-p3",
    title: "Written Set 3 — SL Stoichiometry, Kinetics & Equilibrium",
    level: "SL",
    questions: [
      {
        id: "r2-amount-rate-extent-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "stoichiometry-titrations",
        strategy: "Contrasting practical yield with green-chemistry atom economy",
        marks: 4,
        question:
          "Distinguish between **percentage yield** and **percentage atom economy**, explain how a synthesis can achieve a near-100% yield yet a low atom economy, and state which general class of organic reaction achieves `100%` atom economy.",
        modelAnswer:
          "Percentage yield measures practical experimental efficiency as the ratio of experimental yield to theoretical yield multiplied by 100%, reflecting losses from incomplete conversion, side reactions, or purification. Atom economy measures theoretical green-chemistry efficiency directly from the balanced equation as the total molar mass of the desired product divided by the total molar mass of all reactants times 100%. Even if every mole of limiting reagent converts completely (100% yield), heavy stoichiometric co-products such as carbon dioxide or halide salts waste reactant mass and depress atom economy. Addition reactions form a single product with zero waste co-products and therefore achieve 100% atom economy.",
        markScheme: [{"point":"Defines percentage yield as practical efficiency: (experimental yield / theoretical yield) × 100%.","keywords":["experimental yield","theoretical yield","practical experimental","actual yield","actual mass","theoretical mass"]},{"point":"Defines atom economy from the balanced equation: (molar mass of desired product / molar mass of all reactants) × 100%.","keywords":["mass of all reactants","mass of all the reactants","mass of the reactants","mass of reactants","mass of the desired","mass of desired","mr of desired","mr of the desired","mr of the reactants","mr of all"]},{"point":"Explains that co-products in the balanced equation carry away reactant mass even when all the limiting reactant is converted, so the atom economy can be low when the yield is near 100%.","keywords":["co-product","by-product","byproduct","by product","waste reactant mass","waste product","unwanted product"]},{"point":"Identifies addition reactions (a single product) as having 100% atom economy.","keywords":["addition reaction","is addition","addition.","single product","one product"]}],
        hints: [
          "Compare the two formulas: one uses lab-measured mass, while the other uses only molar masses from the balanced equation.",
          "Think about a substitution or fermentation reaction that runs to complete conversion yet still makes a heavy by-product.",
        ],
        commonError:
          "Claiming that a high percentage yield automatically guarantees a high atom economy — practical conversion efficiency and stoichiometric waste are independent metrics.",
      },
      {
        id: "r2-amount-rate-extent-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Limiting reactant, percentage yield, and excess mass remaining",
        marks: 4,
        question:
          "The thermite reaction is `Fe₂O₃(s) + 2Al(s) → 2Fe(l) + Al₂O₃(s)`. Given `M(Fe₂O₃) = 159.70 g mol⁻¹`, `M(Al) = 26.98 g mol⁻¹`, and `M(Fe) = 55.85 g mol⁻¹`, a mixture of `31.94 g` of `Fe₂O₃` and `8.094 g` of `Al` produces `13.40 g` of molten iron. Identify the limiting reactant, calculate the theoretical mass of iron, determine the percentage yield, and calculate the mass of unreacted excess reactant remaining.",
        modelAnswer:
          "Converting both masses to moles gives n(Fe₂O₃) = 31.94 / 159.70 = 0.2000 mol and n(Al) = 8.094 / 26.98 = 0.3000 mol. Dividing by stoichiometric coefficients gives 0.2000 / 1 = 0.2000 for iron(III) oxide versus 0.3000 / 2 = 0.1500 for aluminium, so aluminium is limiting. Because the Al : Fe ratio is 2 : 2, theoretical n(Fe) = 0.3000 mol, giving a theoretical mass of 0.3000 × 55.85 = 16.76 g (16.8 g to 3 s.f.). The percentage yield is (13.40 / 16.755) × 100% = 80.0%. Reacting 0.3000 mol Al consumes 0.1500 mol Fe₂O₃, leaving 0.2000 − 0.1500 = 0.0500 mol excess Fe₂O₃, whose mass is 0.0500 × 159.70 = 7.99 g.",
        markScheme: [
          {
            point: "Calculates n(Fe₂O₃) = 0.2000 mol and n(Al) = 0.3000 mol and correctly identifies Al as limiting via n / coeff (0.1500 < 0.2000).",
            keywords: ["0.2000 mol", "0.3000 mol", "0.1500", "aluminium is limiting"],
          },
          {
            point: "Calculates theoretical mass of Fe = 0.3000 × 55.85 = 16.8 g (or 16.76 g).",
            keywords: ["16.76", "16.8 g", "16.755"],
          },
          {
            point: "Calculates percentage yield = (13.40 / 16.755) × 100% = 80.0%.",
            keywords: ["80.0%", "79.8%", "79.9%"],
          },
          {
            point: "Calculates excess unreacted Fe₂O₃ = 0.0500 mol = 7.99 g.",
            keywords: ["0.0500 mol", "7.99 g", "7.985"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid mole calculation or stoichiometric reasoning." },
          { band: "1–2", marks: [1, 2], descriptor: "Converts masses to moles and finds limiting reactant or theoretical mass, with errors in yield or excess mass." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate limiting-reactant identification via n/coeff, theoretical yield (16.8 g), percentage yield (80.0%), and remaining excess mass (7.99 g)." },
        ],
        hints: [
          "Convert both reactant masses to moles first, then compare `n(Fe₂O₃) / 1` against `n(Al) / 2`.",
          "Use the limiting reactant (`Al`) to compute both theoretical `Fe` formed and `Fe₂O₃` consumed (`0.3000 / 2 = 0.1500 mol`).",
        ],
        commonError:
          "Comparing raw moles (`0.2000 < 0.3000`) instead of `n / coeff`, which wrongly identifies `Fe₂O₃` as limiting and overestimates the theoretical iron yield.",
      },
      {
        id: "r2-amount-rate-extent-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "stoichiometry-titrations",
        strategy: "Back-titration identification of an unknown metal carbonate",
        marks: 4,
        question:
          "A `1.973 g` sample of a pure insoluble Group 2 metal carbonate `MCO₃(s)` reacts completely with `50.0 cm³` of `0.500 mol dm⁻³ HCl(aq)` (`MCO₃ + 2HCl → MCl₂ + H₂O + CO₂`). The unreacted excess acid requires `25.00 cm³` of `0.200 mol dm⁻³ NaOH(aq)` for neutralisation. Using `M(C) = 12.01`, `M(O) = 16.00`, and Group 2 atomic masses (`Mg = 24.31`, `Ca = 40.08`, `Sr = 87.62`, `Ba = 137.33`), determine the molar mass of `MCO₃` and identify metal `M`.",
        modelAnswer:
          "Initial acid added is n_total(HCl) = 0.500 × (50.0 / 1000) = 0.0250 mol. The leftover acid neutralised by alkali is n_excess(HCl) = n(NaOH) = 0.200 × (25.00 / 1000) = 0.00500 mol. Subtracting gives n_reacted(HCl) = 0.0250 − 0.00500 = 0.0200 mol. From the 1 : 2 stoichiometry, n(MCO₃) = 0.0200 / 2 = 0.0100 mol, so M(MCO₃) = 1.973 / 0.0100 = 197.3 g mol⁻¹. Subtracting the carbonate ion mass (12.01 + 3 × 16.00 = 60.01 g mol⁻¹) gives A_r(M) = 197.3 − 60.01 = 137.3, identifying metal M as barium.",
        markScheme: [
          {
            point: "Calculates n_total(HCl) = 0.0250 mol and n_excess(HCl) = 0.00500 mol (converting cm³ to dm³).",
            keywords: ["0.0250 mol", "0.00500 mol"],
          },
          {
            point: "Subtracts to obtain n_reacted(HCl) = 0.0200 mol and divides by 2 to obtain n(MCO₃) = 0.0100 mol.",
            keywords: ["0.0200 mol", "0.0100 mol"],
          },
          {
            point: "Calculates molar mass M(MCO₃) = 1.973 / 0.0100 = 197.3 g mol⁻¹.",
            keywords: ["197.3", "197 g"],
          },
          {
            point: "Subtracts M(CO₃²⁻) = 60.01 g mol⁻¹ to find A_r(M) = 137.3 and identifies barium.",
            keywords: ["60.01", "137.3", "barium"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid back-titration calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes initial and excess HCl moles correctly, but misapplies subtraction or 1:2 stoichiometry." },
          { band: "3–4", marks: [3, 4], descriptor: "Complete back-titration working yielding M = 197.3 g mol⁻¹, A_r = 137.3, and correct identification of barium." },
        ],
        hints: [
          "Convert both volumes from `cm³` to `dm³` (`÷ 1000`) to find `n_total(HCl)` and `n_excess(HCl) = n(NaOH)`.",
          "Subtract `n_excess` from `n_total` BEFORE dividing by `2`, then compute `M = m / n` and subtract `M(CO₃) = 60.01`.",
        ],
        commonError:
          "Forgetting to divide `n_reacted(HCl)` by `2` for the `1 : 2` stoichiometry, which halves the computed molar mass (`98.7 g mol⁻¹`) and misidentifies the metal.",
      },
      {
        id: "r2-amount-rate-extent-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stoichiometry-titrations",
        strategy: "Avogadro's Law reacting gas volumes and alkali absorption",
        marks: 5,
        question:
          "Butane undergoes complete combustion: `2C₄H₁₀(g) + 13O₂(g) → 8CO₂(g) + 10H₂O(l)`. A gaseous mixture of `40.0 cm³` of `C₄H₁₀(g)` and `300.0 cm³` of `O₂(g)` is ignited and cooled back to room temperature and pressure (where water condenses to liquid). Identify the limiting gas using Avogadro's Law, calculate the volumes of `CO₂(g)` formed and unreacted excess gas remaining, state the total cooled gas volume, and state the final volume if the cooled gases are bubbled through concentrated `NaOH(aq)` (which absorbs `CO₂`).",
        modelAnswer:
          "By Avogadro's Law at constant temperature and pressure, gas volume ratios equal mole ratios (2 : 13 : 8). Comparing volume divided by coefficient gives 40.0 / 2 = 20.0 for butane and 300.0 / 13 = 23.1 for oxygen, so butane is limiting. Consuming 40.0 cm³ of butane requires (13/2) × 40.0 = 260.0 cm³ of oxygen, leaving 300.0 − 260.0 = 40.0 cm³ of unreacted excess oxygen, and produces (8/2) × 40.0 = 160.0 cm³ of carbon dioxide. Because liquid water has negligible gas volume, the total cooled gas volume is 160.0 + 40.0 = 200.0 cm³. Passing this mixture through concentrated alkali removes all 160.0 cm³ of acidic carbon dioxide, leaving 40.0 cm³ of unreacted oxygen gas.",
        markScheme: [{"point":"Applies Avogadro's Law (volume ratio = mole ratio) and identifies butane as limiting (40.0/2 = 20.0 < 300.0/13 = 23.1).","keywords":["volume ratios equal mole ratios","20.0","23.1","butane is limiting","butane is the limiting","butane limiting","limiting reactant is butane","limiting reagent is butane","limiting gas is butane"]},{"point":"Calculates the O₂ consumed (260.0 cm³) and so the unreacted O₂ remaining (40.0 cm³).","keywords":["260.0","260","40.0 cm³ of unreacted","40 cm³ of unreacted"]},{"point":"Calculates the volume of CO₂ formed: 160.0 cm³.","keywords":["160.0","160"]},{"point":"States the total volume of cooled gas: 160.0 + 40.0 = 200.0 cm³ (the liquid water takes up negligible volume).","keywords":["200.0","200"]},{"point":"States that NaOH(aq) absorbs all the CO₂, leaving 40.0 cm³ of oxygen.","keywords":["leaving 40","leaves 40","removes all","unreacted oxygen gas","only oxygen","only the oxygen","only o₂","oxygen is left","oxygen remains","oxygen left"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid application of Avogadro's Law or gas stoichiometry." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies limiting reactant or calculates CO₂ volume, but omits excess oxygen or alkali absorption step." },
          { band: "3–5", marks: [3,5], descriptor: "Complete gas-volume accounting: butane limiting, 160.0 cm³ CO₂, 40.0 cm³ excess O₂, 200.0 cm³ total cooled gas, and 40.0 cm³ after NaOH absorption." },
        ],
        hints: [
          "At fixed `T` and `p`, treat gas volumes directly like moles and divide each volume by its stoichiometric coefficient.",
          "Remember cooled `H₂O(l)` contributes zero gas volume, while unreacted excess `O₂(g)` remains alongside `CO₂(g)` until `NaOH(aq)` removes `CO₂`.",
        ],
        commonError:
          "Reporting only `160.0 cm³` of `CO₂` as the total cooled gas volume and forgetting to include the `40.0 cm³` of unreacted excess `O₂(g)`.",
      },
      {
        id: "r2-amount-rate-extent-p3-q05",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "collision-theory-kinetics",
        strategy: "Collision theory for concentration and gas pressure",
        marks: 3,
        question:
          "Using collision theory, explain why (a) raising the concentration of aqueous acid accelerates its reaction with zinc metal and (b) compressing a gaseous reacting mixture into a smaller cylinder accelerates a gas-phase reaction, and state what happens to the kinetic energy distribution per molecule in both cases at constant temperature.",
        modelAnswer:
          "Increasing acid concentration packs more hydrogen ions per unit volume of solution, raising the frequency of collisions with the zinc surface and proportionally increasing the frequency of successful collisions per second. Compressing a gas mixture into a smaller volume increases gas pressure and places more reactant molecules per unit volume, likewise raising the frequency of effective collisions. Because temperature is unchanged in both cases, average molecular kinetic energy stays fixed, leaving the per-molecule Maxwell–Boltzmann distribution shape and the fraction of particles with energy equal to or exceeding activation energy unchanged.",
        markScheme: [
          {
            point: "Explains higher concentration puts more reactant particles per unit volume, raising the frequency of successful collisions.",
            keywords: ["per unit volume","in the same volume","frequency of successful collisions","frequency of collisions","more frequent collisions","more frequent successful","more frequently","more often"],
          },
          {
            point: "Explains smaller volume raises gas pressure/particle density, increasing the frequency of effective collisions.",
            keywords: ["gas pressure","effective collisions","more reactant molecules","smaller volume","closer together","less space"],
          },
          {
            point: "States that the kinetic energy distribution per molecule (the Maxwell–Boltzmann curve) is unchanged because the temperature is constant.",
            keywords: ["average molecular kinetic energy","distribution shape","fraction of particles","unchanged","does not change","doesn't change","stays the same","remains the same","no change","not affected"],
          },
        ],
        hints: [
          "Always use the exact IB exam phrasing: 'higher **frequency** of **successful** collisions per unit time', not merely 'more collisions'.",
          "Recall which single variable governs the average kinetic energy of molecules.",
        ],
        commonError:
          "Writing simply 'particles collide more' or 'particles move faster' when concentration/pressure rises — at fixed temperature, particle speed does not change; only collision frequency per unit volume rises.",
      },
      {
        id: "r2-amount-rate-extent-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "collision-theory-kinetics",
        strategy: "Evaluating mass-loss vs gas-syringe rate measurements",
        marks: 4,
        question:
          "A student plans to measure reaction rates using mass loss on a `±0.01 g` top-pan balance for two reactions:\n- Reaction 1: `CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)`\n- Reaction 2: `Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)`\nEvaluate the suitability of this technique for each reaction, state one essential precaution required for Reaction 1, and recommend a superior continuous apparatus for Reaction 2.",
        modelAnswer:
          "Mass-loss monitoring is well suited to Reaction 1 because carbon dioxide is a relatively dense gas (M = 44.01 g mol⁻¹), so escaping gas produces a readily measurable mass decrease far larger than the ±0.01 g balance resolution. An essential precaution for Reaction 1 is inserting a loose cotton-wool plug in the flask neck so carbon dioxide escapes freely while fine acid spray droplets are trapped. In contrast, mass loss is unsuitable for Reaction 2 because hydrogen has an extremely low molar mass (2.02 g mol⁻¹), making the total mass drop tiny with huge percentage uncertainty. A sealed gas syringe is far superior for Reaction 2 because equal moles of hydrogen occupy a large, precisely measurable volume.",
        markScheme: [
          {
            point: "Judges mass loss suitable for Reaction 1 because dense CO₂ (M = 44.01 g mol⁻¹) gives a large, measurable mass drop.",
            keywords: ["dense gas", "44.01", "readily measurable", "well suited"],
          },
          {
            point: "Specifies placing a loose cotton-wool plug in the neck to allow CO₂ out while stopping acid spray loss.",
            keywords: ["cotton-wool", "cotton wool", "acid spray"],
          },
          {
            point: "Judges mass loss unsuitable for Reaction 2 due to the very low molar mass of H₂ (2.02 g mol⁻¹), causing high percentage uncertainty.",
            keywords: ["low molar mass", "2.02", "percentage uncertainty", "unsuitable"],
          },
          {
            point: "Recommends a gas syringe for Reaction 2 because H₂ volume is large and accurately measurable.",
            keywords: ["gas syringe", "measurable volume"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid evaluation of experimental rate methods." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies CO₂ as heavier than H₂ or suggests gas syringe, without molar-mass precision or cotton-wool precaution." },
          { band: "3–4", marks: [3, 4], descriptor: "Balanced evaluation contrasting dense CO₂ vs light H₂ (2.02 g mol⁻¹), cotton-wool spray precaution, and gas-syringe recommendation." },
        ],
        hints: [
          "Compare `M(CO₂) = 44.01 g mol⁻¹` against `M(H₂) = 2.02 g mol⁻¹` relative to a `±0.01 g` balance.",
          "Remember what stops liquid acid droplets escaping during vigorous fizzing, and what apparatus measures gas volume directly.",
        ],
        commonError:
          "Assuming mass loss works equally well for any gas-evolving reaction, or suggesting collecting `CO₂` over water instead of a gas syringe without noting `CO₂` solubility.",
      },
      {
        id: "r2-amount-rate-extent-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "collision-theory-kinetics",
        strategy: "Maxwell–Boltzmann curve features and effect of cooling",
        marks: 6,
        question:
          "State three geometric features that every valid Maxwell–Boltzmann kinetic energy distribution must satisfy, and explain how the curve and the rate of reaction change when a fixed sample of reacting gas is **cooled** from `330 K` to `290 K`.",
        modelAnswer:
          "Every valid Maxwell–Boltzmann curve starts at the origin (0, 0) because zero molecules have zero kinetic energy, displays an asymmetric peak at the most probable energy with the mean energy to its right, and approaches the horizontal energy axis asymptotically at high energy without ever touching it. When the fixed sample is cooled from 330 K to 290 K, average kinetic energy drops so the peak shifts to the left (lower energy) and rises taller in order to conserve total area under the curve (constant particle number). Simultaneously, the high-energy tail shrinks sharply, greatly reducing the proportion of particles possessing energy equal to or greater than E_a (and slightly lowering collision frequency), so the frequency of successful collisions falls and the reaction slows markedly.",
        markScheme: [{"point":"States any two valid features of the curve, e.g. it starts at the origin; it is asymmetric, with the mean energy to the right of the peak; it approaches the energy axis at high energy but never touches it.","keywords":["origin","(0, 0)","asymmetric","not symmetrical","skewed"]},{"point":"States a third valid feature of the curve.","keywords":["asymptot","never touch","not touch","never meet","not meet","never reaches"]},{"point":"On cooling, the peak moves to the left (to lower energy).","keywords":["to the left","moves left","shifts left","lower energy"]},{"point":"On cooling, the peak becomes taller.","keywords":["taller","gets higher","becomes higher","peak is higher","higher peak","peak rises"]},{"point":"The total area under the curve stays the same (same number of particles).","keywords":["total area","same area","area under","constant particle number"]},{"point":"Fewer particles have E ≥ E_a, so successful collisions are less frequent and the reaction is slower.","keywords":["tail shrinks","proportion of particles","frequency of successful collisions","slows","slower","fewer successful","smaller fraction","smaller proportion","fewer particles","fewer molecules","rate decreases","rate falls","rate goes down"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate Maxwell–Boltzmann features or cooling explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "States one or two curve features or notes slower rate on cooling, but draws a shorter cooled peak or omits area conservation." },
          { band: "3–6", marks: [3,6], descriptor: "Accurate three curve features plus complete cooling analysis (leftward taller peak, conserved area, smaller reactive fraction past E_a, slower rate)." },
        ],
        hints: [
          "Recall how a curve starts at `(0, 0)`, behaves at infinite energy, and where `E_mp` lies relative to the mean.",
          "If the curve narrows toward lower energies while keeping the exact same total area, what MUST happen to its peak height?",
        ],
        commonError:
          "Drawing the cooler curve with a *lower* peak than the hotter curve — narrowing a fixed-area distribution forces the cooler peak to rise *higher*, not lower!",
      },
      {
        id: "r2-amount-rate-extent-p3-q08",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Correcting misconceptions about dynamic equilibrium",
        marks: 3,
        question:
          "A student writes: *'Once `N₂O₄(g) ⇌ 2NO₂(g)` reaches equilibrium, the forward reaction stops completely and `[N₂O₄]` must equal `[NO₂]`.'* Identify and correct both misconceptions in this statement, and explain the role of the container boundary in maintaining this state.",
        modelAnswer:
          "First, chemical reactions never halt at dynamic equilibrium: both the forward decomposition and reverse dimerisation continue occurring microscopically at equal, non-zero rates. Second, equilibrium concentrations of reactants and products remain constant over time rather than numerically equal — their relative amounts are fixed by the equilibrium constant K_c at that temperature. Finally, this balance can only persist inside a closed system where no matter can enter or escape, ensuring macroscopic properties such as pressure and brown colour stay steady.",
        markScheme: [
          {
            point: "Corrects 'stops completely': forward and reverse reactions continue microscopically at equal, non-zero rates.",
            keywords: ["continue occurring", "non-zero rates", "equal, non-zero", "never halt"],
          },
          {
            point: "Corrects 'must equal': concentrations remain constant over time, not necessarily equal (ratio governed by K_c).",
            keywords: ["constant over time", "not necessarily equal", "rather than numerically equal", "k_c"],
          },
          {
            point: "Explains the need for a closed system (no matter entering/escaping) so macroscopic properties stay steady.",
            keywords: ["closed system", "macroscopic properties", "no matter"],
          },
        ],
        hints: [
          "Separate what is **equal** (rates) from what is **constant** (concentrations).",
          "What happens if gas can leak out of an open vessel?",
        ],
        commonError:
          "Writing 'concentrations are equal' instead of 'concentrations are constant' — an instant mark loss on IB Paper 2 equilibrium definitions.",
      },
      {
        id: "r2-amount-rate-extent-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Le Chatelier predictions in aqueous complex-ion equilibrium",
        marks: 6,
        question:
          "Aqueous cobalt(II) ions establish the endothermic equilibrium:\n`[Co(H₂O)₆]²⁺(aq) [pink] + 4Cl⁻(aq) ⇌ [CoCl₄]²⁻(aq) [blue] + 6H₂O(l)` (`ΔH⊖ > 0`).\nPredict and justify the observed colour change AND any effect on `K_c` when: (a) concentrated `HCl(aq)` is added at constant temperature; (b) the test tube is chilled in an ice-water bath; and (c) aqueous `AgNO₃(aq)` is added (precipitating insoluble `AgCl(s)`).",
        modelAnswer:
          "(a) Concentrated hydrochloric acid supplies extra chloride reactant ions, so by Le Chatelier's Principle the equilibrium shifts right to partially consume Cl⁻, turning the solution deeper blue while K_c stays unchanged at fixed temperature. (b) Chilling removes thermal energy, favouring the exothermic reverse direction so the position shifts left and the solution turns pink. Because cooling shifts this endothermic forward reaction left, K_c decreases. (c) Silver ions precipitate AgCl(s), lowering [Cl⁻] on the reactant side, which shifts the equilibrium left so the solution turns pink while K_c remains unchanged.",
        markScheme: [{"point":"(a) Extra Cl⁻ shifts the equilibrium right, so the solution turns (deeper) blue.","keywords":["deeper blue","shifts right","to the right","turns blue","goes blue","becomes blue","more blue"]},{"point":"(a) States that K_c is unchanged (the temperature is constant).","keywords":["k_c is unchanged","k_c unchanged","k_c stays","k_c remains","k_c is constant","k_c does not change","k_c doesn't change","k_c is not affected","no effect on k_c","no change in k_c","no change to k_c"]},{"point":"(b) Cooling favours the exothermic reverse reaction, so the equilibrium shifts left and the solution turns pink.","keywords":["exothermic reverse","exothermic direction","reverse reaction is exothermic","backward reaction is exothermic","shifts left","to the left","turns pink","goes pink","becomes pink"]},{"point":"(b) States that K_c decreases (the forward reaction is endothermic).","keywords":["k_c decreases","k_c will decrease","k_c falls","k_c drops","k_c goes down","k_c gets smaller","k_c is smaller","k_c becomes smaller","k_c is lower","lower k_c","smaller k_c"]},{"point":"(c) Ag⁺ removes Cl⁻ as AgCl(s), so the equilibrium shifts left and the solution turns pink.","keywords":["lowering [cl⁻]","lowers [cl⁻]","removes cl","cl⁻ is removed","cl⁻ ions are removed","removes chloride","chloride ions are removed","less cl","fewer cl","precipitate agcl","to make agcl","forms agcl","as a precipitate"]},{"point":"(c) States that K_c is unchanged (the temperature is constant).","keywords":["k_c is unchanged","k_c unchanged","k_c stays","k_c remains","k_c is constant","k_c does not change","k_c doesn't change","k_c is not affected","no effect on k_c","no change in k_c","no change to k_c"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid Le Chatelier or K_c prediction." },
          { band: "1–2", marks: [1, 2], descriptor: "Predicts colours for one or two stresses without justifying exothermic reverse shift or K_c behaviour." },
          { band: "3–6", marks: [3,6], descriptor: "Accurate colour predictions, Le Chatelier justifications (including Cl⁻ removal by Ag⁺), and exact K_c changes across all three stresses." },
        ],
        hints: [
          "Remember that ONLY temperature alters `K_c`; concentration changes (adding `Cl⁻` or removing `Cl⁻` as `AgCl`) leave `K_c` unchanged.",
          "When chilled, which direction releases heat to oppose the cooling?",
        ],
        commonError:
          "Claiming that adding concentrated `HCl` or `AgNO₃` changes `K_c` alongside the colour shift — concentration stresses shift equilibrium position solely to restore the SAME `K_c`.",
      },
      {
        id: "r2-amount-rate-extent-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Industrial kinetics, equilibrium, cost, and green-chemistry evaluation",
        marks: 6,
        question:
          "Industrial methanol is manufactured from synthesis gas via `CO(g) + 2H₂(g) ⇌ CH₃OH(g)` (`ΔH⊖ = −91 kJ mol⁻¹`) at `250 °C` and `5–10 MPa` over a `Cu/ZnO/Al₂O₃` catalyst, with exit cooling to condense liquid methanol and continuous gas recycling. Evaluate these operating conditions in terms of reaction rate, equilibrium yield, economic/safety compromises, and atom economy.",
        modelAnswer:
          "Because the forward synthesis is exothermic, low temperatures maximise equilibrium yield and K_c, yet too low a temperature makes the reaction rate uneconomically slow; 250 °C is therefore a kinetic–thermodynamic compromise that gives adequate speed without severely collapsing yield. Because 3 mol of reactant gas form 1 mol of gaseous methanol, high pressure increases both equilibrium yield (shifting right toward fewer gas moles) and collision frequency (faster rate). However, pressure is capped at 5–10 MPa because extreme pressures demand expensive thick-walled steel reactors, heavy compression energy costs, and heightened safety risks. The Cu/ZnO/Al₂O₃ catalyst provides an alternative pathway with a lower activation energy, accelerating both forward and reverse rates equally so equilibrium is reached rapidly at a moderate 250 °C without altering K_c. Finally, condensing liquid methanol removes product to drive conversion forward while recycling unreacted CO and H₂ achieves high overall utilisation, and since only one product forms, the synthesis boasts 100% theoretical atom economy.",
        markScheme: [{"point":"Explains the 250 °C temperature compromise: exothermic reaction favours low T for high K_c/yield, but higher T is needed for acceptable kinetic speed.","keywords":["compromise","uneconomically slow","adequate speed","too slow"]},{"point":"Explains the benefit of high pressure: 3 mol of gas form 1 mol, so the equilibrium yield is higher (the rate is higher too).","keywords":["3 mol","1 mol","fewer gas","fewer moles","collision frequency"]},{"point":"Justifies capping pressure at 5–10 MPa due to thick-walled reactor capital costs, compressor energy, and safety risks.","keywords":["thick-walled","energy costs","safety risks","expensive"]},{"point":"Explains catalyst lowers activation energy to reach equilibrium rapidly at 250 °C without altering K_c or position.","keywords":["lower activation energy","lowers activation energy","lowers the activation energy","lowers e_a","lower e_a","alternative pathway","alternative route","without altering k_c"]},{"point":"Explains that condensing out the methanol and/or recycling the unreacted CO and H₂ raises the overall conversion.","keywords":["removes product","removes the product","removes methanol","removing the methanol","condensing","takes it out","recycled","recycling unreacted","unreacted gases"]},{"point":"Notes the 100% atom economy (methanol is the only product).","keywords":["100%","only one product","only product","single product","one product"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No relevant equilibrium, kinetic, or economic evaluation." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies Le Chatelier directions for temperature or pressure without explaining compromises or catalyst role." },
          { band: "3–4", marks: [3, 4], descriptor: "Explains temperature and pressure compromises and catalyst accurately, omitting either recycling/condensation or atom economy." },
          { band: "5–6", marks: [5,6], descriptor: "Cohesive industrial evaluation integrating kinetics, Le Chatelier (3→1 mol), engineering cost/safety limits, catalytic lowering of E_a, product condensation/recycling, and 100% atom economy." },
        ],
        hints: [
          "Separate the thermodynamic conflict on temperature from the economic/safety cap on pressure (where yield and rate BOTH want high pressure!).",
          "Address the catalyst, product condensation + gas recycling, and the number of products for atom economy.",
        ],
        commonError:
          "Stating that the `Cu/ZnO/Al₂O₃` catalyst increases equilibrium yield or shifts equilibrium right — a catalyst only accelerates attainment of equilibrium so a gentler temperature can be used.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: HL RATE LAWS, ARRHENIUS, ICE TABLES & GIBBS–EQUILIBRIUM (10 Qs)
  // ===========================================================================
  {
    id: "r2-amount-rate-extent-p4",
    title: "Written Set 4 — HL Kinetics, Arrhenius, ICE & Gibbs–Equilibrium",
    level: "HL",
    questions: [
      {
        id: "r2-amount-rate-extent-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Initial-rates table with a zero-order reactant and acid catalyst",
        marks: 4,
        question:
          "Acid-catalysed iodination of propanone (`CH₃COCH₃(aq) + I₂(aq) → CH₃COCH₂I(aq) + H⁺(aq) + I⁻(aq)`) gives the following initial-rate data at `298 K`:\n" +
          "| Trial | `[CH₃COCH₃]` / `mol dm⁻³` | `[I₂]` / `mol dm⁻³` | `[H⁺]` / `mol dm⁻³` | Initial rate / `mol dm⁻³ s⁻¹` |\n" +
          "|---|---|---|---|---|\n" +
          "| 1 | 0.20 | 0.010 | 0.10 | `8.0 × 10⁻⁶` |\n" +
          "| 2 | 0.40 | 0.010 | 0.10 | `1.6 × 10⁻⁵` |\n" +
          "| 3 | 0.40 | 0.020 | 0.10 | `1.6 × 10⁻⁵` |\n" +
          "| 4 | 0.40 | 0.020 | 0.30 | `4.8 × 10⁻⁵` |\n" +
          "Deduce the order with respect to each species, write the rate equation, calculate `k` with units, and explain what the order in `I₂` reveals about the reaction mechanism.",
        modelAnswer:
          "Comparing Trials 1 and 2, doubling [CH₃COCH₃] at constant [I₂] and [H⁺] doubles the rate, giving first order in propanone. Comparing Trials 2 and 3, doubling [I₂] leaves the rate unaltered, so the reaction is zero order in iodine. Comparing Trials 3 and 4, tripling [H⁺] triples the rate, giving first order in H⁺ (which acts as a homogeneous catalyst). Thus rate = k[CH₃COCH₃][H⁺] (overall second order). Substituting Trial 1 yields k = (8.0 × 10⁻⁶) / (0.20 × 0.10) = 4.0 × 10⁻⁴ dm³ mol⁻¹ s⁻¹. Because I₂ is zero order, iodine does not participate in or before the rate-determining step — it reacts only in a rapid step occurring after the slow step.",
        markScheme: [
          {
            point: "Deduces 1st order in CH₃COCH₃, 0th order in I₂, and 1st order in H⁺ from the controlled trial pairs.",
            keywords: ["first order in propanone", "zero order in iodine", "first order in h⁺"],
          },
          {
            point: "Writes the experimental rate equation: rate = k[CH₃COCH₃][H⁺].",
            keywords: ["k[ch₃coch₃][h⁺]", "k[ch3coch3][h+]"],
          },
          {
            point: "Calculates k = 4.0 × 10⁻⁴ with exact second-order units dm³ mol⁻¹ s⁻¹.",
            keywords: ["4.0 × 10⁻⁴", "4.0e-4", "dm³ mol⁻¹ s⁻¹"],
          },
          {
            point: "Explains zero order in I₂ shows iodine enters only in a fast step AFTER the rate-determining step.",
            keywords: ["after the slow step", "after the rate-determining step", "rapid step"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid order deduction or rate constant calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies some orders correctly, but omits units of k or includes I₂ in the rate law." },
          { band: "3–4", marks: [3, 4], descriptor: "Exact orders (1, 0, 1), rate law, k = 4.0 × 10⁻⁴ dm³ mol⁻¹ s⁻¹, and accurate mechanistic interpretation of zero order in I₂." },
        ],
        hints: [
          "Inspect Trials 1→2, 2→3, and 3→4 one pair at a time where only a single concentration changes.",
          "Remember that zero-order species are omitted from the rate equation (`[I₂]⁰ = 1`) and enter *after* the slow RDS.",
        ],
        commonError:
          "Including `[I₂]` in the rate equation because iodine appears in the balanced equation, or excluding catalyst `[H⁺]` even though it speeds up the RDS.",
      },
      {
        id: "r2-amount-rate-extent-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "First-order half-life test and rate-constant determination",
        marks: 3,
        question:
          "During the thermal decomposition of `N₂O₅(g)` at `325 K`, `[N₂O₅]` is recorded over time: `0.640` (`0 s`), `0.320` (`50 s`), `0.160` (`100 s`), and `0.080 mol dm⁻³` (`150 s`). Prove from these measurements that the reaction is first order, calculate the rate constant `k` (with units) using `t₁/₂ = ln 2 / k`, and determine `[N₂O₅]` remaining at `t = 250 s`.",
        modelAnswer:
          "Every successive halving of concentration (0.640 → 0.320, 0.320 → 0.160, and 0.160 → 0.080 mol dm⁻³) takes the exact same interval of 50 s; a constant half-life independent of concentration proves first-order kinetics. Rearranging gives k = ln 2 / t₁/₂ = 0.6931 / 50 = 1.39 × 10⁻² s⁻¹ (0.0139 s⁻¹). Since 250 s equals five half-lives (250 / 50 = 5), the remaining concentration is 0.640 / 2⁵ = 0.640 / 32 = 0.0200 mol dm⁻³.",
        markScheme: [
          {
            point: "Shows successive halvings each take exactly 50 s (constant half-life), proving first-order kinetics.",
            keywords: ["constant half-life", "successive halving", "proves first-order"],
          },
          {
            point: "Calculates k = ln 2 / 50 = 0.0139 s⁻¹ (1.39 × 10⁻² s⁻¹) with first-order units s⁻¹.",
            keywords: ["0.0139", "1.39 × 10⁻²", "s⁻¹"],
          },
          {
            point: "Computes 250 s = 5 half-lives → [N₂O₅] = 0.640 / 32 = 0.0200 mol dm⁻³.",
            keywords: ["five half-lives", "0.0200"],
          },
        ],
        hints: [
          "Check the time gap between each `50%` drop in concentration (`0.640 → 0.320 → 0.160 → 0.080`).",
          "Count how many `50 s` half-lives fit into `250 s`, then divide `0.640` by `2` that many times.",
        ],
        commonError:
          "Computing `k = 1 / t₁/₂` (`0.020 s⁻¹`) instead of `ln 2 / t₁/₂`, or subtracting concentration linearly instead of halving repeatedly.",
      },
      {
        id: "r2-amount-rate-extent-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Unimolecular RDS mechanism and two-step energy profile",
        marks: 7,
        question:
          "Hydrolysis of 2-bromo-2-methylpropane (`(CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻`) follows a two-step mechanism:\nStep 1 (slow): `(CH₃)₃CBr → (CH₃)₃C⁺ + Br⁻`\nStep 2 (fast): `(CH₃)₃C⁺ + OH⁻ → (CH₃)₃COH`\nVerify the overall equation and identify the intermediate, state the molecularity of each elementary step, deduce the rate law explaining why `[OH⁻]` is absent, and describe the key features of its potential energy profile.",
        modelAnswer:
          "Adding Step 1 and Step 2 cancels the reactive carbocation intermediate (CH₃)₃C⁺ (formed in Step 1 and consumed in Step 2), regenerating the overall equation (CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻. Step 1 involves a single dissociating molecule and is unimolecular, whereas Step 2 involves two colliding species and is bimolecular. Because Step 1 is the slow rate-determining step, rate = k[(CH₃)₃CBr]; hydroxide is zero order and absent from the rate law because it reacts only after the slow bond-breaking step has finished. On a potential energy profile, this two-step pathway displays two energy maxima (transition states) separated by a local energy valley corresponding to the carbocation intermediate, with the first activation barrier much taller than the second because Step 1 is rate-determining.",
        markScheme: [{"point":"Shows that adding the two steps cancels (CH₃)₃C⁺ and gives the overall equation.","keywords":["cancel","regenerating the overall equation","gives the overall equation","give the overall equation"]},{"point":"Identifies (CH₃)₃C⁺ (a carbocation) as the intermediate.","keywords":["carbocation","is the intermediate","is an intermediate","as the intermediate","intermediate is (ch₃)₃c","intermediate: (ch₃)₃c"]},{"point":"Identifies Step 1 as unimolecular and Step 2 as bimolecular.","keywords":["unimolecular","bimolecular"]},{"point":"Deduces rate = k[(CH₃)₃CBr] from the slow Step 1.","keywords":["k[(ch₃)₃cbr]"]},{"point":"Explains why OH⁻ is absent: it reacts only after the slow (rate-determining) step.","keywords":["zero order","after the slow","after the rate","not in the slow step","not involved in the slow","only in the fast step","only in step 2","not in step 1","not involved in step 1"]},{"point":"Energy profile: two peaks (transition states) with a dip between them for the intermediate.","keywords":["two energy maxima","two peaks","two maxima","two humps","two transition states","valley","dip","local minimum"]},{"point":"Energy profile: the first peak has the larger activation energy, because Step 1 is slow.","keywords":["first activation barrier","first barrier","first peak","first hump","first maximum","first activation energy","first e_a","larger activation energy","higher activation energy","bigger activation energy"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid mechanistic or energy-profile analysis." },
          { band: "1–3", marks: [1, 3], descriptor: "Identifies intermediate or rate law, but omits molecularities or energy-profile details." },
          { band: "4–7", marks: [4,7], descriptor: "Complete analysis: carbocation intermediate, unimolecular + bimolecular steps, first-order rate law excluding OH⁻, and two-peak energy profile with taller first barrier." },
        ],
        hints: [
          "Count how many reactant particles appear on the left side of each elementary step to state its molecularity.",
          "Every elementary step has its own transition-state peak, and the slowest step always has the highest activation energy barrier.",
        ],
        commonError:
          "Writing `rate = k[(CH₃)₃CBr][OH⁻]` from the overall stoichiometry, or drawing a single-peak energy profile instead of two peaks with an intermediate valley.",
      },
      {
        id: "r2-amount-rate-extent-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Two-temperature Arrhenius determination of both E_a and A",
        marks: 4,
        question:
          "A first-order decomposition has `k₁ = 2.00 × 10⁻⁴ s⁻¹` at `20 °C` and `k₂ = 1.80 × 10⁻³ s⁻¹` at `50 °C` (taking `0 °C = 273 K` and `R = 8.31 J K⁻¹ mol⁻¹`). Convert both temperatures to Kelvin, calculate the activation energy `E_a` in `kJ mol⁻¹` to 3 significant figures, and determine the Arrhenius pre-exponential factor `A` (with units) to 3 significant figures.",
        modelAnswer:
          "Converting to absolute temperature gives T₁ = 293 K and T₂ = 323 K. Applying ln(k₂ / k₁) = (E_a / R)(1/T₁ − 1/T₂), we compute ln(1.80 × 10⁻³ / 2.00 × 10⁻⁴) = ln(9.00) = 2.1972 and 1/293 − 1/323 = 3.1699 × 10⁻⁴ K⁻¹. Solving gives E_a = (2.1972 × 8.31) / (3.1699 × 10⁻⁴) = 57,600 J mol⁻¹ = 57.6 kJ mol⁻¹. Substituting into ln A = ln k₁ + E_a / (R T₁) yields ln A = ln(2.00 × 10⁻⁴) + 57,600 / (8.31 × 293) = −8.5172 + 23.6567 = 15.1395. Taking the exponential gives A = e^(15.1395) = 3.76 × 10⁶ s⁻¹.",
        markScheme: [
          {
            point: "Converts Celsius accurately to T₁ = 293 K and T₂ = 323 K.",
            keywords: ["293 k", "323 k"],
          },
          {
            point: "Sets up two-temperature Arrhenius with ln(9.00) = 2.197 and 1/293 − 1/323 = 3.17 × 10⁻⁴ K⁻¹.",
            keywords: ["2.197", "3.1699", "3.17"],
          },
          {
            point: "Calculates E_a = 57,600 J mol⁻¹ = 57.6 kJ mol⁻¹ (with J → kJ conversion).",
            keywords: ["57.6 kj", "57,600"],
          },
          {
            point: "Solves ln A = 15.14 to obtain A = 3.76 × 10⁶ s⁻¹ (including correct units s⁻¹).",
            keywords: ["15.139", "15.14", "3.76 × 10⁶", "3.76e6"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid Arrhenius setup or Kelvin conversion." },
          { band: "1–2", marks: [1, 2], descriptor: "Converts to Kelvin and sets up Arrhenius correctly, with arithmetic or J/kJ unit error." },
          { band: "3–4", marks: [3, 4], descriptor: "Exact Kelvin conversion, E_a = 57.6 kJ mol⁻¹, and A = 3.76 × 10⁶ s⁻¹ with proper units." },
        ],
        hints: [
          "Always convert `20 °C → 293 K` and `50 °C → 323 K` first — never substitute Celsius into `1/T`!",
          "To find `A`, rearrange `ln k₁ = −E_a / (R T₁) + ln A` keeping `E_a` in `J mol⁻¹` (`57,600 J mol⁻¹`), then compute `A = e^(ln A)`.",
        ],
        commonError:
          "Plugging `57.6` instead of `57,600 J mol⁻¹` when solving for `ln A`, which underestimates `A` by about ten orders of magnitude.",
      },
      {
        id: "r2-amount-rate-extent-p4-q05",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "rate-laws-mechanisms-arrhenius-hl",
        strategy: "Comparing uncatalysed and catalysed linear Arrhenius equations",
        marks: 5,
        question:
          "Thermal decomposition of `N₂O(g)` produces two linear Arrhenius equations (`ln k` vs `1/T` in `K⁻¹`, `R = 8.31 J K⁻¹ mol⁻¹`):\n- Uncatalysed: `ln k = −28,900(1/T) + 25.0`\n- Gold-catalysed: `ln k = −14,450(1/T) + 18.0`\nCalculate `E_a` (in `kJ mol⁻¹`) for both pathways, state the reduction `ΔE_a`, and explain physically why the catalysed line shows BOTH a gentler negative gradient AND a lower y-intercept.",
        modelAnswer:
          "Since the gradient of ln k against 1/T equals −E_a / R, the uncatalysed activation energy is E_a(uncat) = 28,900 × 8.31 / 1000 = 240 kJ mol⁻¹ (240.2 kJ mol⁻¹). The gold-catalysed activation energy is E_a(cat) = 14,450 × 8.31 / 1000 = 120 kJ mol⁻¹ (120.1 kJ mol⁻¹), representing a reduction ΔE_a of 120 kJ mol⁻¹ (halving the barrier). The gold catalyst provides an alternative surface reaction pathway with half the activation energy, producing a gentler (less steep) negative slope. Meanwhile, the smaller y-intercept (ln A = 18.0 vs 25.0) reflects a smaller pre-exponential factor A because reactant molecules must adsorb onto a limited number of active sites with stricter orientation requirements on the solid gold surface.",
        markScheme: [{"point":"Calculates the uncatalysed E_a = 28,900 × 8.31 / 1000 = 240 kJ mol⁻¹.","keywords":["240.2","240"]},{"point":"Calculates the gold-catalysed E_a = 14,450 × 8.31 / 1000 = 120 kJ mol⁻¹.","keywords":["120.1","120.08","= 120","is 120","120 kj"]},{"point":"States the reduction ΔE_a = 120 kJ mol⁻¹.","keywords":["δe_a of 120","δe_a = 120","halving","halved","reduction is 120","reduction of 120","reduction = 120","reduced by 120","lowered by 120","lower by 120","decrease of 120","difference is 120","240 − 120","240.2 − 120.1"]},{"point":"Links the gentler (less steep) negative slope to the lower activation energy of the alternative catalytic pathway.","keywords":["less steep","alternative surface","half the activation energy","lower e_a","lower activation energy","shallower","flatter"]},{"point":"Links the smaller y-intercept (ln A) to a smaller pre-exponential factor A, e.g. a limited number of surface active sites or a stricter orientation requirement.","keywords":["active sites","orientation","smaller pre-exponential"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid Arrhenius slope calculation or physical interpretation." },
          { band: "1–2", marks: [1, 2], descriptor: "Calculates one or both E_a values without interpreting slope steepness or y-intercept." },
          { band: "3–5", marks: [3,5], descriptor: "Exact E_a values (240 and 120 kJ mol⁻¹), ΔE_a = 120 kJ mol⁻¹, gentler slope linked to lower E_a, and smaller ln A linked to restricted catalyst active sites/steric orientation." },
        ],
        hints: [
          "Match both lines against `ln k = −(E_a / R)(1/T) + ln A` to extract `E_a = −R × gradient` (converting `J` to `kJ`).",
          "Recall what physical factors the Arrhenius factor `A` represents (`collision frequency × steric orientation`).",
        ],
        commonError:
          "Assuming a catalyst must raise the y-intercept `ln A` in order to speed up a reaction — even with a smaller `A` on limited catalyst sites, halving `E_a` increases `e^(−E_a / RT)` by an enormous factor.",
      },
      {
        id: "r2-amount-rate-extent-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Q > K_c reverse-shift ICE table",
        marks: 4,
        question:
          "For `CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g)`, `K_c = 4.00` at `900 K`. A sealed reactor initially contains `[CO]₀ = 0.100`, `[H₂O]₀ = 0.100`, `[CO₂]₀ = 0.500`, and `[H₂]₀ = 0.500 mol dm⁻³`. Calculate the reaction quotient `Q`, deduce the shift direction, and use an ICE table to determine the equilibrium concentrations of all four gases.",
        modelAnswer:
          "Evaluating the reaction quotient gives Q = ([CO₂][H₂]) / ([CO][H₂O]) = (0.500 × 0.500) / (0.100 × 0.100) = 25.0. Because Q (25.0) exceeds K_c (4.00), product concentrations are too high and the system shifts left (reverse) toward CO and H₂O. Setting up the reverse-shift ICE table gives [CO] = [H₂O] = 0.100 + x and [CO₂] = [H₂] = 0.500 − x, so 4.00 = (0.500 − x)² / (0.100 + x)². Taking the positive square root yields 2.00 = (0.500 − x) / (0.100 + x), giving 0.200 + 2.00x = 0.500 − x, so 3.00x = 0.300 and x = 0.100 mol dm⁻³. Thus at equilibrium [CO] = [H₂O] = 0.200 mol dm⁻³ and [CO₂] = [H₂] = 0.400 mol dm⁻³.",
        markScheme: [
          {
            point: "Calculates Q = (0.500 × 0.500) / (0.100 × 0.100) = 25.0.",
            keywords: ["25.0", "q = 25"],
          },
          {
            point: "Compares Q > K_c (25.0 > 4.00) and deduces a net shift to the left (reverse).",
            keywords: ["shifts left", "exceeds k_c", "reverse"],
          },
          {
            point: "Sets up reverse-shift ICE expressions (+x for reactants, −x for products) and solves x = 0.100 mol dm⁻³.",
            keywords: ["0.100 + x", "0.500 - x", "x = 0.100"],
          },
          {
            point: "Obtains final equilibrium concentrations: [CO] = [H₂O] = 0.200 mol dm⁻³ and [CO₂] = [H₂] = 0.400 mol dm⁻³.",
            keywords: ["0.200 mol", "0.400 mol"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid Q evaluation or ICE table." },
          { band: "1–2", marks: [1, 2], descriptor: "Calculates Q = 25.0 and identifies leftward shift, but reverses signs of x in the ICE table." },
          { band: "3–4", marks: [3, 4], descriptor: "Complete Q comparison, correct reverse-shift ICE setup, x = 0.100, and exact equilibrium concentrations (0.200 and 0.400 mol dm⁻³)." },
        ],
        hints: [
          "Compute `Q` FIRST so you know whether products lose `−x` (shift left) or gain `+x` (shift right).",
          "Notice both numerator and denominator are perfect squares, so take the square root of `4.00` (`2.00`) to avoid expanding a quadratic!",
        ],
        commonError:
          "Habitually placing `−x` on reactants and `+x` on products without checking `Q > K_c` first, which yields negative `x` or impossible concentrations.",
      },
      {
        id: "r2-amount-rate-extent-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "ICE table with percentage conversion and non-unit volume",
        marks: 4,
        question:
          "Initially `0.800 mol` of `SO₂(g)` and `0.600 mol` of `O₂(g)` are sealed inside a `4.00 dm³` reactor at `1000 K` to establish `2SO₂(g) + O₂(g) ⇌ 2SO₃(g)`. At equilibrium, `75.0%` of the initial `SO₂` has converted into `SO₃`. Calculate the equilibrium moles of all three gases, convert them into equilibrium molar concentrations, and evaluate `K_c` to 3 significant figures.",
        modelAnswer:
          "The amount of SO₂ converted is 0.750 × 0.800 = 0.600 mol, leaving 0.800 − 0.600 = 0.200 mol SO₂ at equilibrium. Using the 2 : 1 : 2 stoichiometric ratio, 0.300 mol of O₂ reacts (leaving 0.600 − 0.300 = 0.300 mol O₂) and 0.600 mol of SO₃ forms. Dividing every equilibrium mole amount by the reactor volume of 4.00 dm³ gives [SO₂] = 0.0500 mol dm⁻³, [O₂] = 0.0750 mol dm⁻³, and [SO₃] = 0.150 mol dm⁻³. Substituting into K_c = [SO₃]² / ([SO₂]²[O₂]) gives (0.150)² / ((0.0500)² × 0.0750) = 0.0225 / 0.0001875 = 120 (to 3 significant figures).",
        markScheme: [
          {
            point: "Calculates SO₂ reacted = 0.600 mol and equilibrium moles: SO₂ = 0.200 mol, O₂ = 0.300 mol, SO₃ = 0.600 mol.",
            keywords: ["0.200 mol", "0.300 mol", "0.600 mol"],
          },
          {
            point: "Divides equilibrium moles by V = 4.00 dm³ to obtain [SO₂] = 0.0500, [O₂] = 0.0750, and [SO₃] = 0.150 mol dm⁻³.",
            keywords: ["0.0500", "0.0750", "0.150"],
          },
          {
            point: "Writes the exact K_c expression [SO₃]² / ([SO₂]²[O₂]) and substitutes concentrations properly.",
            keywords: ["[so₃]² / ([so₂]²[o₂])", "0.0225", "0.0001875"],
          },
          {
            point: "Evaluates K_c = 120.",
            keywords: ["= 120", "k_c = 120", "120"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid ICE stoichiometry or K_c evaluation." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds equilibrium moles accurately, but substitutes moles directly into K_c without dividing by 4.00 dm³." },
          { band: "3–4", marks: [3, 4], descriptor: "Exact equilibrium moles, concentration conversion (÷ 4.00 dm³), proper squared K_c setup, and K_c = 120." },
        ],
        hints: [
          "Compute `0.750 × 0.800 = 0.600 mol` of `SO₂` reacted, and remember `2 SO₂ : 1 O₂ : 2 SO₃` means only `0.300 mol` of `O₂` reacts.",
          "Because `Δn_gas = 2 − 3 = −1 ≠ 0`, container volume does NOT cancel — you MUST divide every equilibrium mole count by `4.00 dm³`!",
        ],
        commonError:
          "Substituting raw equilibrium moles directly into `K_c` (`0.600² / (0.200² × 0.300) = 30.0`), which is off by a factor of `V = 4.00`!",
      },
      {
        id: "r2-amount-rate-extent-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Small-x cube-root ICE table with 5% validity check",
        marks: 4,
        question:
          "Hydrogen sulfide dissociates slightly at `1050 K`: `2H₂S(g) ⇌ 2H₂(g) + S₂(g)` with `K_c = 5.12 × 10⁻⁷`. Starting with `[H₂S]₀ = 0.250 mol dm⁻³` and zero products, calculate the equilibrium concentrations `[S₂]_eq` and `[H₂]_eq` using the small-`x` approximation, and justify quantitatively whether this approximation is valid.",
        modelAnswer:
          "Setting [S₂]_eq = x gives [H₂]_eq = 2x and [H₂S]_eq = 0.250 − 2x, so K_c = ([H₂]²[S₂]) / [H₂S]² = (2x)²(x) / (0.250 − 2x)² = 4x³ / (0.250 − 2x)². Because K_c is very small (≪ 10⁻⁴), approximating 0.250 − 2x ≈ 0.250 gives 4x³ / 0.0625 = 64x³ = 5.12 × 10⁻⁷, so x³ = 8.00 × 10⁻⁹ and x = [S₂]_eq = 2.00 × 10⁻³ mol dm⁻³. Consequently, [H₂]_eq = 2x = 4.00 × 10⁻³ mol dm⁻³. Checking the 5% validity criterion for [H₂S] gives (2x / 0.250) × 100% = (0.00400 / 0.250) × 100% = 1.60%, which is well below 5%, confirming the approximation is valid (otherwise the full cubic equation would be required).",
        markScheme: [
          {
            point: "Sets up ICE concentrations (0.250 − 2x, 2x, x) and writes K_c = (2x)²(x) / (0.250 − 2x)² = 4x³ / (0.250 − 2x)².",
            keywords: ["0.250 - 2x", "4x³", "64x³"],
          },
          {
            point: "Applies small-x approximation (0.250 − 2x ≈ 0.250) and takes cube root to obtain [S₂]_eq = x = 2.00 × 10⁻³ mol dm⁻³.",
            keywords: ["8.00 × 10⁻⁹", "2.00 × 10⁻³", "0.00200"],
          },
          {
            point: "Computes [H₂]_eq = 2x = 4.00 × 10⁻³ mol dm⁻³.",
            keywords: ["4.00 × 10⁻³", "0.00400"],
          },
          {
            point: "Verifies relative change 2x / 0.250 = 1.60% < 5%, proving the approximation is valid.",
            keywords: ["1.60%", "below 5%", "5% validity"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid ICE setup or small-x algebra." },
          { band: "1–2", marks: [1, 2], descriptor: "Writes K_c expression correctly, but forgets the factor of 4 from (2x)² or omits the 5% check." },
          { band: "3–4", marks: [3, 4], descriptor: "Exact 4x³ setup, [S₂]_eq = 2.00 × 10⁻³ mol dm⁻³, [H₂]_eq = 4.00 × 10⁻³ mol dm⁻³, and quantitative 1.60% < 5% validation." },
        ],
        hints: [
          "Remember `(2x)² × x = 4x³`, NOT `2x³`!",
          "Because `[H₂S]` drops by `2x`, test `(2x / 0.250) × 100%` against `5%` to verify validity.",
        ],
        commonError:
          "Simplifying `(2x)²(x)` to `2x³` instead of `4x³`, or forgetting to multiply `x` by `2` to report `[H₂]_eq`.",
      },
      {
        id: "r2-amount-rate-extent-p4-q09",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Linking ΔH⊖, ΔS⊖, ΔG⊖, and K across temperatures",
        marks: 4,
        question:
          "Consider the dissociation `PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)` with `ΔH⊖ = +87.9 kJ mol⁻¹` and `ΔS⊖ = +170.0 J K⁻¹ mol⁻¹` (assumed independent of temperature; `R = 8.31 J K⁻¹ mol⁻¹`). Calculate `ΔG⊖` (in `kJ mol⁻¹`) and the equilibrium constant `K` at `298 K`, determine the crossover temperature `T` at which `K = 1.00`, and explain why dissociation becomes strongly product-favoured above this temperature.",
        modelAnswer:
          "At 298 K, converting ΔS⊖ to 0.1700 kJ K⁻¹ mol⁻¹ gives ΔG⊖ = 87.9 − (298 × 0.1700) = 87.9 − 50.66 = +37.2 kJ mol⁻¹ (+37,240 J mol⁻¹). From ΔG⊖ = −RT ln K, ln K = −37,240 / (8.31 × 298) = −15.04, yielding K = e^(−15.04) = 2.94 × 10⁻⁷ (≪ 1, so reactants strongly dominate at room temperature). Setting K = 1.00 corresponds to ΔG⊖ = 0, so T = ΔH⊖ / ΔS⊖ = 87,900 / 170.0 = 517 K. Above 517 K, the positive entropy term TΔS⊖ outweighs the positive ΔH⊖ term, making ΔG⊖ negative and K > 1 so dissociation into PCl₃ and Cl₂ is favoured.",
        markScheme: [
          {
            point: "Calculates ΔG⊖(298 K) = 87.9 − 298(0.1700) = +37.2 kJ mol⁻¹ (consistent kJ/J units).",
            keywords: ["+37.2", "37.2 kj", "37,240"],
          },
          {
            point: "Calculates ln K = −15.04 and K(298 K) = 2.94 × 10⁻⁷ (with kJ → J conversion).",
            keywords: ["−15.04", "-15.04", "2.94 × 10⁻⁷", "2.95 × 10⁻⁷"],
          },
          {
            point: "Sets ΔG⊖ = 0 (at K = 1.00) and computes crossover temperature T = 87,900 / 170.0 = 517 K.",
            keywords: ["517 k", "87,900 / 170"],
          },
          {
            point: "Explains above 517 K, TΔS⊖ > ΔH⊖ so ΔG⊖ becomes negative and K > 1 (products favoured).",
            keywords: ["outweighs", "tδs⊖", "negative", "k > 1"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid thermodynamic or equilibrium calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes ΔG⊖ or crossover temperature with a kJ/J unit mismatch or sign error in K." },
          { band: "3–4", marks: [3, 4], descriptor: "Exact ΔG⊖ (+37.2 kJ mol⁻¹), K (2.94 × 10⁻⁷), crossover T (517 K), and clear TΔS⊖ > ΔH⊖ explanation." },
        ],
        hints: [
          "Match energy units everywhere: either convert `ΔS⊖` to `0.1700 kJ K⁻¹ mol⁻¹` in `ΔG⊖ = ΔH⊖ − TΔS⊖`, or convert `ΔH⊖` to `87,900 J mol⁻¹`!",
          "At `K = 1.00`, `ln K = 0` so `ΔG⊖ = 0`, giving `T = ΔH⊖ / ΔS⊖`.",
        ],
        commonError:
          "Subtracting `298 × 170.0` directly from `87.9` without converting `J` to `kJ`, or forgetting `× 1000` when substituting `ΔG⊖` into `−RT ln K`.",
      },
      {
        id: "r2-amount-rate-extent-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "equilibrium-ice-gibbs-hl",
        strategy: "Unified Reactivity 2 synthesis: kinetics, Arrhenius catalysis, equilibrium & ΔG⊖",
        marks: 6,
        question:
          "An industrial team investigates `A(g) + B(g) ⇌ C(g)` (`ΔH⊖ = −65.0 kJ mol⁻¹`). At `400 K`, `K_c = 1.50 × 10⁴`, yet mixing `A` and `B` yields almost zero `C` after 24 hours. Adding a solid catalyst accelerates formation of `C` by a factor of `10⁵`, while raising temperature to `600 K` reduces `K_c` to `22.1`.\n(a) Calculate `ΔG⊖` at `400 K` (`R = 8.31 J K⁻¹ mol⁻¹`) and explain why thermodynamic favourability does not guarantee observable reaction.\n(b) Explain, using the Arrhenius equation, how the catalyst produces a `10⁵` speedup and why it cannot increase the final equilibrium yield.\n(c) Account for the drop in `K_c` at `600 K` and recommend an optimal reactor strategy combining temperature, pressure, and product handling.",
        modelAnswer:
          "(a) At 400 K, ΔG⊖ = −R T ln K = −8.31 × 400 × ln(1.50 × 10⁴) = −3324 × 9.6158 = −31,963 J mol⁻¹ = −32.0 kJ mol⁻¹. Although a large negative ΔG⊖ proves products are strongly favoured thermodynamically at equilibrium, thermodynamics gives no information about reaction rate: a high activation energy barrier keeps the uncatalysed reaction kinetically trapped (negligible rate at 400 K). (b) From k = A e^(−E_a / RT), lowering E_a through an alternative catalytic pathway exponentially enlarges the Boltzmann factor e^(−E_a / RT) — at 400 K a drop of only ΔE_a = RT ln(10⁵) = 3324 × 11.51 = 38,300 J mol⁻¹ (38.3 kJ mol⁻¹) multiplies k by 10⁵. However, a catalyst lowers both forward and reverse activation barriers by the exact same amount without altering ΔG⊖ or K_c, so forward and reverse rates increase equally and the final equilibrium yield stays identical. (c) Because the forward synthesis is exothermic (ΔH⊖ = −65.0 kJ mol⁻¹), raising temperature to 600 K favours the endothermic reverse direction, shifting equilibrium left and lowering K_c from 1.50 × 10⁴ to 22.1. An optimal industrial strategy operates at a moderate temperature near 400 K WITH the solid catalyst (preserving high K_c while achieving rapid rate), applies moderately high pressure (shifting 2 mol gas → 1 mol gas right while balancing reactor cost), and continuously removes product C while recycling unreacted A and B.",
        markScheme: [
          {
            point: "Calculates ΔG⊖(400 K) = −8.31 × 400 × ln(1.50 × 10⁴) = −32.0 kJ mol⁻¹.",
            keywords: ["-32.0","-32 kj","31,963","31963","9.6158"],
          },
          {
            point: "Distinguishes thermodynamic favourability (negative ΔG⊖, large K) from kinetic stability (high E_a makes rate negligible).",
            keywords: ["kinetically trapped","kinetically stable","thermodynamics gives no information","high activation energy","activation energy is high","activation energy is too high","large activation energy","too slow","very slow"],
          },
          {
            point: "Uses Arrhenius k = A e^(−E_a / RT) to explain lowering E_a exponentially enlarges e^(−E_a / RT), multiplying k by 10⁵.",
            keywords: ["boltzmann factor","exponential","e^(−e_a/rt)","lowers e_a","lowering e_a","lowers the activation energy","alternative catalytic pathway"],
          },
          {
            point: "Explains catalyst lowers forward and reverse barriers equally, leaving ΔG⊖, K_c, and final equilibrium yield unchanged.",
            keywords: ["exact same amount","equally","by the same amount","by the same factor","without altering δg⊖"],
          },
          {
            point: "Accounts for lower K_c at 600 K: heating this exothermic synthesis favours the endothermic reverse reaction, shifting left.",
            keywords: ["endothermic reverse","endothermic direction","reverse reaction is endothermic","exothermic","equilibrium left","shifts left","to the left"],
          },
          {
            point: "Recommends integrated reactor strategy: moderate temperature (~400 K) + catalyst, elevated pressure (2 mol → 1 mol gas, cost-balanced), and continuous product removal/recycling.",
            keywords: ["2 mol gas","fewer moles","recycling","continuously removes","moderate temperature","high pressure","higher pressure","remove c","removing c"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid thermodynamic, kinetic, or industrial synthesis." },
          { band: "1–2", marks: [1, 2], descriptor: "Calculates ΔG⊖ partially or notes catalyst speeds reaction, but confuses kinetics with equilibrium yield." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate ΔG⊖ (−32.0 kJ mol⁻¹), kinetic vs thermodynamic contrast, and catalyst invariance of K_c, but lacks Arrhenius exponential link or full industrial strategy." },
          { band: "5–6", marks: [5, 6], descriptor: "Publication-grade Reactivity 2 synthesis uniting ΔG⊖ = −32.0 kJ mol⁻¹, high-E_a kinetic trapping, Arrhenius exponential catalysis with equal forward/reverse acceleration, exothermic K_c drop at 600 K, and holistic reactor optimisation." },
        ],
        hints: [
          "Compute `ΔG⊖ = −RT ln K` at `T = 400 K` (converting `J` to `kJ`), then separate *how far* (`K_c`, `ΔG⊖`) from *how fast* (`E_a`, `k`).",
          "Connect `k = A e^(−E_a / RT)` to the `10⁵` catalytic acceleration, and note that `K_c = k_fwd / k_rev` cannot change if both rates multiply by `10⁵`.",
          "Combine moderate temperature + catalyst + pressure (`2 → 1` mol gas) + product removal/recycling for the optimal plant design.",
        ],
        commonError:
          "Assuming a large negative `ΔG⊖` or large `K_c` implies a fast reaction, or thinking a `10⁵`-fold catalytic speedup raises the equilibrium yield of `C`.",
      },
    ],
  },
];
