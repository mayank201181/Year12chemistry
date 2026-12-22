import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: SL Calorimetry, Bond Enthalpies, Hess's Law & Fuels (10 Qs)
  // ===========================================================================
  {
    id: "r1-energetics-spontaneity-p3",
    title: "Written Set 3 · Calorimetry, Hess's Law & Fuels (SL & HL)",
    level: "SL",
    questions: [
      {
        id: "r1-energetics-spontaneity-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "enthalpy-calorimetry",
        strategy: "System–surroundings heat flow and enthalpy stability",
        marks: 5,
        question:
          "Distinguish between **exothermic** and **endothermic** chemical reactions in terms of: (a) direction of heat transfer between system and surroundings, (b) sign of `ΔH` and thermometer reading, and (c) relative energetic stability and bond strength of reactants versus products.",
        hints: [
          "Track heat flow between the chemical bonds (system) and the solvent/thermometer (surroundings).",
          "Lower enthalpy on an energy-level diagram corresponds to stronger overall bonds and greater stability.",
        ],
        modelAnswer:
          "(a) In an exothermic reaction, thermal energy flows out of the chemical system into the surroundings; in an endothermic reaction, thermal energy is absorbed from the surroundings into the system.\n" +
          "(b) Exothermic reactions have a negative enthalpy change (ΔH < 0) and cause the surroundings temperature to rise, whereas endothermic reactions have a positive enthalpy change (ΔH > 0) and cause the surroundings temperature to fall.\n" +
          "(c) In exothermic reactions, products sit lower in enthalpy, possess stronger overall bonds, and are more energetically stable than reactants; in endothermic reactions, products sit higher in enthalpy, have weaker overall bonds, and are less energetically stable than reactants.",
        markScheme: [{"point":"Contrasts direction of heat transfer: exothermic releases heat from system to surroundings; endothermic absorbs heat from surroundings into system.","keywords":["flows out","to the surroundings","into the surroundings","to surroundings","from the surroundings","from surroundings","gives out","give out","releases heat","release heat","takes in","take in","absorbs heat","absorb heat"]},{"point":"Sign of ΔH: negative (ΔH < 0) for exothermic, positive (ΔH > 0) for endothermic.","keywords":["negative","positive","δh < 0","δh > 0"]},{"point":"Thermometer reading: rises for exothermic, falls for endothermic.","keywords":["to rise","to fall","rises","falls","goes up","goes down","increases","decreases","hotter","colder","warmer","cooler"]},{"point":"Stability: products are lower in enthalpy and more stable than reactants if exothermic; higher and less stable if endothermic.","keywords":["more stable","less stable","more energetically stable","lower in enthalpy","lower enthalpy","higher enthalpy","lower in energy","higher in energy"]},{"point":"Bond strength: bonds are stronger overall in the products if exothermic, and weaker overall in the products if endothermic.","keywords":["stronger","weaker"]}],
        commonError:
          "Writing that an exothermic reaction has a positive ΔH because the thermometer temperature rises — the thermometer sits in the surroundings, so ΔH always has the opposite sign to ΔT.",
      },
      {
        id: "r1-energetics-spontaneity-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Define",
        guideRef: "enthalpy-calorimetry",
        strategy: "Standard conditions and IB standard enthalpy definitions",
        marks: 4,
        question:
          "State the **standard conditions** represented by the Plimsoll symbol (`⊖`) in IB Chemistry, and define both **standard enthalpy of formation (`ΔH_f⊖`)** and **standard enthalpy of combustion (`ΔH_c⊖`)**, including the value of `ΔH_f⊖` for any element in its standard state.",
        hints: [
          "Recall the exact IB values for standard temperature (in K), standard pressure (in kPa), and solution concentration.",
          "Both standard enthalpy definitions MUST specify 'per 1 mole' and 'under standard conditions'!",
        ],
        modelAnswer:
          "1. Standard conditions (⊖): 298 K (25 °C), 100 kPa, 1.00 mol dm⁻³ for aqueous solutions, with all substances in their standard physical states.\n" +
          "2. Standard enthalpy of formation (ΔH_f⊖): the enthalpy change when 1 mole of a compound is formed from its constituent elements in their standard states under standard conditions; ΔH_f⊖ of any element in its standard state is strictly 0 kJ mol⁻¹.\n" +
          "3. Standard enthalpy of combustion (ΔH_c⊖): the enthalpy change when 1 mole of a substance is burned completely in excess oxygen under standard conditions.",
        markScheme: [{"point":"States standard conditions accurately: 298 K (25 °C), 100 kPa, and 1.00 mol dm⁻³ for solutions.","keywords":["298 k","100 kpa","1.00 mol"]},{"point":"Defines ΔH_f⊖: enthalpy change when 1 mole of a compound is formed from its elements in their standard states under standard conditions.","keywords":["1 mole of a compound","1 mol of a compound","one mole of a compound","1 mole of the compound","1 mol of the compound","one mole of the compound","constituent elements","from its elements","from the elements"]},{"point":"States that ΔH_f⊖ of an element in its standard state is 0 kJ mol⁻¹.","keywords":["0 kj","zero","is 0","= 0"]},{"point":"Defines ΔH_c⊖: enthalpy change when 1 mole of a substance is burned completely in excess oxygen under standard conditions.","keywords":["burned completely","burnt completely","burns completely","completely burned","completely burnt","completely combusted","complete combustion","excess oxygen","1 mole of a substance","1 mol of a substance","one mole of a substance"]}],
        commonError:
          "Omitting '1 mole' or 'excess oxygen' in definitions, or quoting gas STP (273 K) instead of thermochemical standard temperature (298 K).",
      },
      {
        id: "r1-energetics-spontaneity-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enthalpy-calorimetry",
        strategy: "Coffee-cup neutralisation calorimetry with limiting reactant",
        marks: 4,
        question:
          "A student mixes **75.0 cm³** of `0.800 mol dm⁻³` `HNO₃(aq)` with **75.0 cm³** of `1.00 mol dm⁻³` `NaOH(aq)` in an insulated polystyrene cup. Both solutions start at **20.6 °C** and reach a maximum of **26.0 °C**. Assuming density = `1.00 g cm⁻³` and `c = 4.18 J g⁻¹ K⁻¹`, calculate the experimental molar enthalpy of neutralisation `ΔH_neut` in `kJ mol⁻¹`, showing all steps.",
        hints: [
          "Add BOTH solution volumes (75.0 + 75.0 = 150.0 g) to obtain the mass m undergoing ΔT.",
          "Calculate moles of BOTH HNO₃ and NaOH to identify the limiting reactant before evaluating ΔH = −q / n (with q in kJ).",
        ],
        modelAnswer:
          "1. Total solution mass: m = 75.0 + 75.0 = 150.0 g; temperature rise: ΔT = 26.0 − 20.6 = +5.4 K.\n" +
          "2. Heat absorbed by the aqueous solution: q = m c ΔT = 150.0 × 4.18 × 5.4 = 3385.8 J = 3.3858 kJ (3.39 kJ).\n" +
          "3. Limiting reactant: n(HNO₃) = 0.0750 × 0.800 = 0.0600 mol; n(NaOH) = 0.0750 × 1.00 = 0.0750 mol. Therefore HNO₃ is limiting and n(H₂O formed) = 0.0600 mol.\n" +
          "4. Since the temperature rose, neutralisation is exothermic: ΔH_neut = −3.3858 / 0.0600 = −56.43 ≈ −56.4 kJ mol⁻¹ (or −56 kJ mol⁻¹ to 2 s.f.).",
        markScheme: [
          {
            point: "Uses total mixed solution mass m = 150.0 g and ΔT = 5.4 K.",
            keywords: ["150.0 g", "150 g", "5.4"],
          },
          {
            point: "Calculates heat transferred q = 3385.8 J = 3.39 kJ (3.386 kJ).",
            keywords: ["3385", "3.385", "3.39"],
          },
          {
            point: "Identifies HNO₃ as limiting reactant with n(H₂O) = 0.0600 mol.",
            keywords: ["0.0600", "0.060", "limiting"],
          },
          {
            point: "Computes ΔH_neut = −56.4 kJ mol⁻¹ (or −56 kJ mol⁻¹) with explicit negative sign.",
            keywords: ["-56.4", "-56"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid calorimetry steps." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes q or moles correctly but uses 75 g instead of 150 g, divides by excess NaOH, or drops the minus sign.", indicators: ["Single-volume or excess-reactant error."] },
          { band: "3–4", marks: [3, 4], descriptor: "Uses total 150.0 g mass, converts q to kJ, identifies limiting HNO₃ (0.0600 mol), and quotes ΔH_neut = −56.4 kJ mol⁻¹ with correct sign.", indicators: ["All four numerical and sign steps accurate."] },
        ],
        commonError:
          "Using 75.0 g instead of the combined 150.0 g solution mass, or dividing q by the excess 0.0750 mol of NaOH instead of the limiting 0.0600 mol of HNO₃.",
      },
      {
        id: "r1-energetics-spontaneity-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "enthalpy-calorimetry",
        strategy: "Cooling-curve extrapolation and calorimetry assumptions",
        marks: 4,
        question:
          "In a displacement calorimetry experiment, excess magnesium powder is added to aqueous copper(II) sulfate inside a polystyrene cup and temperatures are logged every 30 s before and after mixing. Explain: (a) why the highest recorded thermometer reading underestimates the true `ΔT`, (b) how **cooling-curve back-extrapolation** corrects this error, and (c) why the mass of solid magnesium is omitted from `m` in `q = mcΔT`.",
        hints: [
          "Think about heat leaking into the room during the finite time needed for the reaction to finish.",
          "Describe plotting the linear post-peak cooling line and extending it back to t_mix.",
          "Compare the small mass and low specific heat capacity of magnesium metal with the aqueous solution.",
        ],
        modelAnswer:
          "(a) Because the displacement reaction takes finite time to reach completion, thermal energy leaks continuously to the surrounding air and cup while the temperature is still rising; therefore the peak thermometer reading is lower than the theoretical temperature that would be reached with instantaneous reaction.\n" +
          "(b) Plotting temperature against time produces a steady pre-mixing baseline and a linear post-peak cooling region. Extrapolating this linear cooling line backwards to the exact time of mixing (t_mix) yields the corrected theoretical maximum temperature (T_max), compensating for heat lost during the reaction and giving a larger, more accurate ΔT.\n" +
          "(c) In q = mcΔT, m represents the aqueous solution whose specific heat capacity is approximated as water (4.18 J g⁻¹ K⁻¹). The mass of solid magnesium is tiny compared with the solution and metals have a much lower specific heat capacity than water, so heat absorbed by the solid is negligible.",
        markScheme: [
          {
            point: "Reaction takes finite time while heat leaks to the surroundings, depressing the observed peak temperature.",
            keywords: ["finite time", "leaks", "lower than"],
          },
          {
            point: "Extrapolate the linear cooling section backwards to the exact time of mixing (t_mix) to obtain T_max.",
            keywords: ["linear cooling", "backwards", "t_mix", "exact time of mixing"],
          },
          {
            point: "States that extrapolation compensates for heat lost during the reaction, giving a larger/more accurate ΔT.",
            keywords: ["compensat", "larger", "accurate"],
          },
          {
            point: "Explains solid magnesium is omitted because its mass is tiny and/or metals have much lower specific heat capacity than aqueous water, so its heat absorption is negligible.",
            keywords: ["negligible", "lower specific heat", "4.18"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No creditworthy experimental reasoning." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions heat loss or drawing a line back without linking to finite reaction time or solid heat capacity.", indicators: ["Vague mention of heat loss only."] },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly explains heat loss during finite mixing time, linear back-extrapolation to t_mix for T_max, and negligible heat capacity of solid Mg relative to aqueous solution.", indicators: ["All three parts explicitly justified."] },
        ],
        commonError:
          "Extrapolating the cooling curve back to t = 0 min instead of the exact time of mixing (t_mix), or adding the mass of solid metal to the mass of water in q = mcΔT.",
      },
      {
        id: "r1-energetics-spontaneity-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enthalpy-calorimetry",
        strategy: "Spirit-burner combustion calorimetry and percentage error",
        marks: 4,
        question:
          "A spirit burner containing **butan-1-ol** (`C₄H₉OH`, `M = 74.12 g mol⁻¹`) heats **300.0 g** of water from **21.2 °C** to **46.2 °C** while the burner's mass decreases by **1.25 g**. Given `c = 4.18 J g⁻¹ K⁻¹`, calculate (a) the experimental enthalpy of combustion `ΔH_c` of butan-1-ol in `kJ mol⁻¹`, and (b) the percentage error relative to the IB Data Booklet value of `−2676 kJ mol⁻¹`.",
        hints: [
          "Put ONLY the 300.0 g of water into q = mcΔT, convert q to kJ, and use the 1.25 g mass loss solely to find moles burnt.",
          "Percentage error = |experimental − literature| / |literature| × 100%.",
        ],
        modelAnswer:
          "1. Temperature rise: ΔT = 46.2 − 21.2 = 25.0 K. Heat absorbed by water: q = 300.0 × 4.18 × 25.0 = 31 350 J = 31.35 kJ.\n" +
          "2. Moles of butan-1-ol burnt: n = 1.25 / 74.12 = 0.016865 mol (0.0169 mol).\n" +
          "3. Experimental enthalpy of combustion (exothermic ⇒ negative sign): ΔH_c = −31.35 / 0.016865 = −1858.9 ≈ −1860 kJ mol⁻¹ (3 s.f.).\n" +
          "4. Percentage error: |−1859 − (−2676)| / 2676 × 100% = (817 / 2676) × 100% = 30.5% (using −1860 also gives 816 / 2676 = 30.5%).",
        markScheme: [
          {
            point: "Calculates heat absorbed by water: q = 300.0 × 4.18 × 25.0 = 31 350 J = 31.35 kJ.",
            keywords: ["31.35", "31 350", "31350"],
          },
          {
            point: "Calculates moles of butan-1-ol burnt: n = 1.25 / 74.12 = 0.01686 mol (0.0169 mol).",
            keywords: ["0.01686", "0.0169", "0.01687"],
          },
          {
            point: "Determines experimental ΔH_c = −1860 kJ mol⁻¹ (−1859 kJ mol⁻¹) with negative sign.",
            keywords: ["-1860", "-1859", "-1858"],
          },
          {
            point: "Calculates percentage error = 30.5% (accept 30.5–30.6%).",
            keywords: ["30.5%", "30.5", "30.6"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid calorimetry calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes q or n correctly, but swaps fuel mass into mcΔT, omits minus sign, or miscalculates % error.", indicators: ["Partial calculation only."] },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately computes q = 31.35 kJ, n = 0.01686 mol, ΔH_c = −1860 kJ mol⁻¹, and percentage error = 30.5%.", indicators: ["All four steps cleanly shown with units and signs."] },
        ],
        commonError:
          "Substituting the 1.25 g of fuel instead of 300.0 g of water into q = mcΔT, or dividing the discrepancy by the experimental value instead of the literature Data Booklet value when computing percentage error.",
      },
      {
        id: "r1-energetics-spontaneity-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Methanol combustion bond enthalpies and phase-state limitation",
        marks: 4,
        question:
          "Estimate `ΔH` (in `kJ mol⁻¹`) for the gaseous combustion of methanol, `CH₃OH(g) + 1.5O₂(g) → CO₂(g) + 2H₂O(g)`, using these average bond enthalpies (`kJ mol⁻¹`): `C−H = 414`, `C−O = 358`, `O−H = 463`, `O=O = 498`, `C=O = 804`. Then state **one** physical reason why your answer is less exothermic than the IB Data Booklet standard enthalpy of combustion of liquid methanol (`−726 kJ mol⁻¹`).",
        hints: [
          "Draw displayed methanol (H₃C−O−H): 3 C−H, 1 C−O, and 1 O−H, plus 1.5 O=O bonds broken.",
          "Products have 1 CO₂ (= 2 C=O bonds) and 2 H₂O (= 4 O−H bonds) formed; use Σ(broken) − Σ(formed).",
          "Compare the physical states of water and methanol at 298 K versus the gaseous state assumed by bond enthalpies.",
        ],
        modelAnswer:
          "1. Bonds broken (reactants): 3(C−H) + 1(C−O) + 1(O−H) + 1.5(O=O) = 3(414) + 358 + 463 + 1.5(498) = 1242 + 358 + 463 + 747 = 2810 kJ mol⁻¹.\n" +
          "2. Bonds formed (products): 2(C=O) + 4(O−H) = 2(804) + 4(463) = 1608 + 1852 = 3460 kJ mol⁻¹.\n" +
          "3. Enthalpy change: ΔH = Σ(bonds broken) − Σ(bonds formed) = 2810 − 3460 = −650 kJ mol⁻¹.\n" +
          "4. Discrepancy reason: Bond enthalpies strictly apply to gaseous species (forming H₂O(g)), whereas standard combustion at 298 K forms liquid H₂O(l); condensing 2 mol of steam releases extra exothermic enthalpy that outweighs vaporising 1 mol of liquid methanol (and Data Booklet values are mean averages across many compounds).",
        markScheme: [
          {
            point: "Correct sum of bonds broken = 2810 kJ mol⁻¹ (or net broken omitting 1 O−H = 2347 kJ mol⁻¹).",
            keywords: ["2810", "2347"],
          },
          {
            point: "Correct sum of bonds formed = 3460 kJ mol⁻¹ (or net formed = 2997 kJ mol⁻¹).",
            keywords: ["3460", "2997"],
          },
          {
            point: "Computes ΔH = 2810 − 3460 = −650 kJ mol⁻¹ with correct exothermic sign.",
            keywords: ["-650"],
          },
          {
            point: "Explains discrepancy via non-gaseous liquid states (condensation of H₂O(g) → H₂O(l) releases extra heat) OR average bond enthalpy approximation.",
            keywords: ["condens", "gaseous species", "mean average"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid bond counting or explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "Counts some bonds accurately or gives a valid limitation without completing −650 kJ mol⁻¹.", indicators: ["Bond-count error (e.g. 1 C=O) or reversed sign."] },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately computes broken (2810), formed (3460), ΔH = −650 kJ mol⁻¹, and states the phase-state condensation or average-bond limitation.", indicators: ["Both quantitative and qualitative parts right."] },
        ],
        commonError:
          "Counting only one C=O bond in CO₂ (O=C=O has two), forgetting the O−H bond inside CH₃OH, or subtracting bonds broken from bonds formed (+650 instead of −650).",
      },
      {
        id: "r1-energetics-spontaneity-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Three-equation algebraic Hess's Law for steam methane reforming",
        marks: 4,
        question:
          "Use Hess's Law and the three thermochemical equations below to calculate `ΔH` (in `kJ mol⁻¹`) for steam methane reforming, `CH₄(g) + H₂O(g) → CO(g) + 3H₂(g)`:\n\n" +
          "1. `CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)`   `ΔH₁ = −802 kJ`\n" +
          "2. `2CO(g) + O₂(g) → 2CO₂(g)`   `ΔH₂ = −566 kJ`\n" +
          "3. `2H₂(g) + O₂(g) → 2H₂O(g)`   `ΔH₃ = −484 kJ`",
        hints: [
          "Keep equation (1) forward for 1 mol CH₄(g), reverse and halve equation (2) to put 1 mol CO(g) on the right, and reverse and multiply equation (3) by 1.5 to put 3 mol H₂(g) on the right.",
          "Verify that 2O₂(g), CO₂(g), and 2H₂O(g) cancel completely when summing the three adjusted equations.",
        ],
        modelAnswer:
          "1. Keep equation (1) unchanged: CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g), ΔH = −802 kJ.\n" +
          "2. Reverse and multiply equation (2) by ½: CO₂(g) → CO(g) + ½O₂(g), ΔH = −½(−566) = +283 kJ.\n" +
          "3. Reverse and multiply equation (3) by 1.5 (3/2): 3H₂O(g) → 3H₂(g) + 1.5O₂(g), ΔH = −1.5(−484) = +726 kJ.\n" +
          "4. Summing cancels 2O₂(g), CO₂(g), and 2H₂O(g) to leave CH₄(g) + H₂O(g) → CO(g) + 3H₂(g) with ΔH = −802 + 283 + 726 = +207 kJ mol⁻¹ (endothermic).",
        markScheme: [
          {
            point: "Keeps equation (1) forward with ΔH = −802 kJ.",
            keywords: ["-802", "unchanged"],
          },
          {
            point: "Reverses and halves equation (2) to obtain ΔH = +283 kJ.",
            keywords: ["+283", "283"],
          },
          {
            point: "Reverses and multiplies equation (3) by 1.5 (3/2) to obtain ΔH = +726 kJ.",
            keywords: ["+726", "726"],
          },
          {
            point: "Sums the manipulated ΔH values to obtain ΔH = +207 kJ mol⁻¹.",
            keywords: ["+207", "207"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid Hess manipulation." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly manipulates one or two equations but misses a stoichiometric factor or sign reversal.", indicators: ["Forgets to halve eq (2) or scale eq (3) by 1.5."] },
          { band: "3–4", marks: [3, 4], descriptor: "Correctly scales and reverses equations (2) and (3) (+283 and +726), cancels intermediates, and computes +207 kJ mol⁻¹.", indicators: ["Clean step-by-step Hess algebra with exact final sign."] },
        ],
        commonError:
          "Forgetting to flip the sign when reversing an equation, or multiplying equation (3) by 3 instead of 1.5 because the target equation contains 3H₂(g) (while equation (3) already starts with 2H₂(g)).",
      },
      {
        id: "r1-energetics-spontaneity-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Hess combustion cycle and arrow-direction justification",
        marks: 3,
        question:
          "Calculate `ΔH⊖` (in `kJ mol⁻¹`) for the industrial synthesis of ethanoic acid, `CH₃OH(l) + CO(g) → CH₃COOH(l)`, given standard enthalpies of combustion `ΔH_c⊖` (`kJ mol⁻¹`): `CH₃OH(l) = −726`, `CO(g) = −283`, `CH₃COOH(l) = −874`. Briefly explain why combustion cycles subtract products from reactants rather than reactants from products.",
        hints: [
          "Sketch the combustion cycle with CO₂(g) + H₂O(l) at the bottom and draw arrows pointing DOWN from both reactants and products.",
          "To go from reactants to products via the combustion products box, travel WITH ΣΔH_c⊖(reactants) and AGAINST ΣΔH_c⊖(products).",
        ],
        modelAnswer:
          "1. Using Hess's Law with combustion data: ΔH⊖ = ΣΔH_c⊖(reactants) − ΣΔH_c⊖(products) = [−726 + (−283)] − (−874).\n" +
          "2. Evaluating: ΣΔH_c⊖(reactants) = −1009 kJ mol⁻¹, so ΔH⊖ = −1009 + 874 = −135 kJ mol⁻¹.\n" +
          "3. Cycle direction: Both reactants and products burn downwards to the same common combustion products (2CO₂(g) + 2H₂O(l)). Moving from reactants to products via that intermediate goes in the same direction as the reactant combustion arrows (+ΣΔH_c⊖(reactants)) and against the product combustion arrow (−ΣΔH_c⊖(products)).",
        markScheme: [
          {
            point: "Applies ΔH⊖ = ΣΔH_c⊖(reactants) − ΣΔH_c⊖(products) with ΣΔH_c⊖(reactants) = −1009 kJ mol⁻¹.",
            keywords: ["-1009", "reactants) - "],
          },
          {
            point: "Calculates exact final enthalpy change ΔH⊖ = −135 kJ mol⁻¹.",
            keywords: ["-135"],
          },
          {
            point: "Explains that combustion arrows point down to common CO₂ + H₂O, so the indirect route follows reactant arrows and opposes product arrows.",
            keywords: ["downwards", "against the product", "common combustion"],
          },
        ],
        commonError:
          "Applying the formation formula Σ(products) − Σ(reactants) to combustion data, which flips the answer to +135 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Quantitative specific energy and energy density fuel selection",
        marks: 6,
        question:
          "A hiker compares liquefied **propane** (`C₃H₈(l)`, `M = 44.11 g mol⁻¹`, `ΔH_c⊖ = −2219 kJ mol⁻¹`, density `0.493 g cm⁻³`) and liquid **methanol** (`CH₃OH(l)`, `M = 32.05 g mol⁻¹`, `ΔH_c⊖ = −726 kJ mol⁻¹`, density `0.792 g cm⁻³`) for a lightweight camping stove. Calculate: (a) the **specific energy** (`kJ g⁻¹`) of each fuel, (b) the **energy density** (`kJ cm⁻³`) of each fuel, and (c) recommend with justification which fuel minimises **both** carried fuel mass and fuel volume (noting one practical storage trade-off).",
        hints: [
          "Specific energy = |ΔH_c⊖| / M (in kJ g⁻¹); energy density = specific energy × density ρ (in kJ cm⁻³).",
          "Compare both numbers side-by-side — even though propane has lower liquid density, its far higher specific energy still wins on volume!",
          "Mention pressurised metal canisters needed for liquefied propane versus simple unpressurised plastic bottles for methanol.",
        ],
        modelAnswer:
          "(a) Specific energies (|ΔH_c⊖| / M):\n" +
          "• Propane: 2219 / 44.11 = 50.3 kJ g⁻¹.\n" +
          "• Methanol: 726 / 32.05 = 22.7 kJ g⁻¹.\n" +
          "(b) Energy densities (specific energy × density):\n" +
          "• Propane: 50.31 × 0.493 = 24.8 kJ cm⁻³.\n" +
          "• Methanol: 22.65 × 0.792 = 17.9 kJ cm⁻³.\n" +
          "(c) Recommendation: Propane minimises BOTH carried fuel mass (more than twice the energy per gram: 50.3 vs 22.7 kJ g⁻¹) and fuel volume (38% more energy per cm³: 24.8 vs 17.9 kJ cm⁻³). However, propane is a gas at room pressure and requires a heavier pressurised steel canister, whereas liquid methanol can be carried in a light unpressurised bottle.",
        markScheme: [{"point":"Calculates propane specific energy = 50.3 kJ g⁻¹.","keywords":["50.3"]},{"point":"Calculates methanol specific energy = 22.7 kJ g⁻¹.","keywords":["22.7"]},{"point":"Calculates propane energy density = 24.8 kJ cm⁻³.","keywords":["24.8"]},{"point":"Calculates methanol energy density = 17.9 kJ cm⁻³ (accept 18.0, from the rounded 22.7).","keywords":["17.9","18.0"]},{"point":"Recommends propane because it gives more energy per gram AND more energy per cm³ than methanol.","keywords":["more than twice","more energy per","recommend propane","propane is best","propane is better","propane is the best","propane is the better","choose propane","take propane","use propane","propane minimises","propane because","propane since","higher specific energy"]},{"point":"Notes one storage trade-off, e.g. propane needs a heavier pressurised canister, while methanol travels in an unpressurised bottle.","keywords":["pressurised","pressurized","under pressure","canister","cylinder","strong container","gas at room"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid fuel energy calculations." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes specific energies or energy densities for one fuel only, or divides by density.", indicators: ["Incomplete or inverted density formula."] },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately calculates all four values (50.3, 22.7, 24.8, 17.9) or three values plus justified recommendation.", indicators: ["Minor arithmetic slip or missing practical canister trade-off."] },
          { band: "5–6", marks: [5,6], descriptor: "All four fuel metrics accurate to 3 s.f. with clear recommendation justifying both mass and volume superiority of propane plus pressurised storage trade-off.", indicators: ["Complete quantitative comparison and practical engineering insight."] },
        ],
        commonError:
          "Dividing specific energy by density instead of multiplying (which reverses the unit cancellation kJ g⁻¹ × g cm⁻³ = kJ cm⁻³), or assuming higher density automatically means higher energy density.",
      },
      {
        id: "r1-energetics-spontaneity-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Quantitative carbon intensity and sustainability evaluation of fuels",
        marks: 6,
        question:
          "A national energy planner is evaluating replacing coal-fired power stations (`C(s)`, `ΔH_c⊖ = −394 kJ mol⁻¹`) with either **natural gas (`CH₄(g)`, `ΔH_c⊖ = −891 kJ mol⁻¹`)** or **biodiesel** transesterified from plant oils. Evaluate all three fuels by comparing: (a) moles of `CO₂` emitted per `1000 kJ` (`1 MJ`) of heat released for coal versus methane and the structural reason for the gap, (b) fossil versus renewable carbon-cycle impact, (c) risks of incomplete combustion, and (d) sustainability trade-offs of biodiesel.",
        hints: [
          "Compute n(CO₂) per 1000 kJ: coal produces 1000 / 394 = 2.54 mol CO₂ MJ⁻¹, while methane produces 1000 / 891 = 1.12 mol CO₂ MJ⁻¹.",
          "Connect methane's lower CO₂ intensity to its 4 : 1 H : C ratio forming 2 mol H₂O per mol CO₂.",
          "Contrast ancient sequestered fossil carbon with biodiesel's recent photosynthetic CO₂ uptake, land-use / food-vs-fuel competition, and fertiliser energy.",
        ],
        modelAnswer:
          "(a) CO₂ per MJ: Burning 1 mol of C(s) produces 1 mol CO₂ and 394 kJ, emitting 1000 / 394 = 2.54 mol CO₂ per MJ (112 g CO₂ MJ⁻¹). Burning 1 mol of CH₄(g) produces 1 mol CO₂ and 891 kJ, emitting only 1000 / 891 = 1.12 mol CO₂ per MJ (49.4 g CO₂ MJ⁻¹) — less than half as much. Methane's high 4 : 1 H : C ratio means a large share of exothermic energy comes from forming 2 mol H₂O without emitting extra carbon.\n" +
          "(b) Carbon cycle: Both coal and natural gas are non-renewable fossil fuels that release ancient sequestered carbon, raising net atmospheric CO₂. Biodiesel is a renewable biofuel whose combustion returns CO₂ recently absorbed by crops during photosynthesis, bringing it closer to carbon neutrality.\n" +
          "(c) Incomplete combustion: Limited oxygen in any of these fuels produces toxic carbon monoxide (CO, which binds far more strongly than O₂ to haemoglobin) and particulate carbon soot (causing respiratory harm and haze) while lowering energy output.\n" +
          "(d) Biodiesel trade-offs: Large-scale biodiesel competes with food crops for arable land and water, risks deforestation, and still incurs lifecycle fossil emissions from fertilisers, harvesting, and transesterification.\n" +
          "(e) Overall judgement: Natural gas offers an immediate >50% reduction in CO₂ per MJ over coal as a transition fuel, while sustainably sourced biodiesel (e.g. from waste cooking oils rather than food crops) reduces net fossil carbon without worsening land-use conflict.",
        markScheme: [
          {
            point: "Quantifies coal carbon intensity: 2.54 mol CO₂ per 1000 kJ / MJ (or 0.00254 mol kJ⁻¹ / 112 g MJ⁻¹).",
            keywords: ["2.54", "0.00254", "112 g"],
          },
          {
            point: "Quantifies methane carbon intensity: 1.12 mol CO₂ per 1000 kJ / MJ (or 0.00112 mol kJ⁻¹ / 49.4 g MJ⁻¹), less than half coal.",
            keywords: ["1.12", "0.00112", "49.4"],
          },
          {
            point: "Explains methane's advantage via its higher H : C ratio forming 2 mol H₂O per mol CO₂.",
            keywords: ["h : c","forming 2 mol h","more hydrogen","hydrogen to carbon","hydrogen-to-carbon"],
          },
          {
            point: "Contrasts non-renewable ancient sequestered carbon (coal/methane) with recent photosynthetic CO₂ uptake in renewable biodiesel.",
            keywords: ["sequestered","photosynthesis","carbon neutral","taken in by","absorbed by","plants absorb","plants took","when they grew","when it grew","locked away"],
          },
          {
            point: "Identifies incomplete combustion hazards (toxic CO binding haemoglobin and/or soot particulates causing respiratory issues).",
            keywords: ["haemoglobin", "hemoglobin", "respiratory", "soot"],
          },
          {
            point: "Evaluates biodiesel sustainability limits (arable land / food-vs-fuel competition, fertiliser/processing energy).",
            keywords: ["arable land", "food", "fertiliser", "fertilizer", "waste"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No creditworthy quantitative or environmental evaluation." },
          { band: "1–2", marks: [1, 2], descriptor: "States general claims (e.g. coal pollutes more, biodiesel is renewable) without calculating CO₂ per MJ or analysing trade-offs.", indicators: ["Purely qualitative remarks only."] },
          { band: "3–4", marks: [3, 4], descriptor: "Calculates CO₂ per MJ accurately for coal and methane (2.54 vs 1.12 mol MJ⁻¹) and discusses at least two of H:C ratio, carbon cycle, incomplete combustion, or land-use limits.", indicators: ["Accurate calculations plus partial sustainability evaluation."] },
          { band: "5–6", marks: [5, 6], descriptor: "Complete quantitative CO₂-per-MJ comparison linked to H:C ratio, clear fossil vs photosynthetic carbon-cycle analysis, incomplete combustion risks, and biodiesel land-use/fertiliser trade-offs.", indicators: ["All six analytical dimensions integrated seamlessly."] },
        ],
        commonError:
          "Comparing only ΔH_c⊖ per mole without dividing by kJ released, or declaring biodiesel completely zero-emission while ignoring fertiliser, land-use, and transesterification energy costs.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: HL Born–Haber Cycles, Entropy & Gibbs Free Energy (10 Qs)
  // ===========================================================================
  {
    id: "r1-energetics-spontaneity-p4",
    title: "Written Set 4 · Born–Haber Cycles, Entropy & Gibbs Free Energy (HL)",
    level: "HL",
    questions: [
      {
        id: "r1-energetics-spontaneity-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "born-haber-solution-hl",
        strategy: "Electrostatic signs of EA₁ vs EA₂ and oxide stability",
        marks: 3,
        question:
          "For oxygen, the first electron affinity `O(g) + e⁻ → O⁻(g)` is exothermic (`−141 kJ mol⁻¹`), whereas the second electron affinity `O⁻(g) + e⁻ → O²⁻(g)` is strongly endothermic (`+753 kJ mol⁻¹`). Explain the sign of **each** electron affinity in terms of electrostatic forces, and explain why the formation of solid `MgO(s)` is still strongly exothermic overall (`ΔH_f⊖ = −602 kJ mol⁻¹`).",
        hints: [
          "Compare attracting an electron toward a neutral atom's positive nucleus versus pushing an electron onto a negatively charged O⁻ ion.",
          "Think about the size of ΔH_lat⊖ for doubly charged Mg²⁺ and O²⁻ ions!",
        ],
        modelAnswer:
          "1. First electron affinity (exothermic): The incoming negatively charged electron experiences net electrostatic attraction to the positive nucleus of the neutral oxygen atom, releasing energy (−141 kJ mol⁻¹).\n" +
          "2. Second electron affinity (endothermic): Adding a second electron to an already negatively charged O⁻(g) ion requires energy input (+753 kJ mol⁻¹) to overcome electrostatic repulsion between like negative charges.\n" +
          "3. Overall exothermicity of MgO(s): When gaseous Mg²⁺(g) and O²⁻(g) ions assemble into the solid crystal, the enormous electrostatic attraction between 2+ and 2− ions releases a huge lattice energy (−ΔH_lat⊖ ≈ −3791 kJ mol⁻¹), which far outweighs all endothermic atomisation, ionisation, and EA₂ steps combined.",
        markScheme: [
          {
            point: "Explains EA₁ is exothermic because the incoming electron is attracted to the positive nucleus of neutral O(g).",
            keywords: ["attracted", "attraction", "positive nucleus"],
          },
          {
            point: "Explains EA₂ is endothermic because energy is required to overcome electrostatic repulsion between negative O⁻ and the incoming electron.",
            keywords: ["repulsion", "like negative", "overcome"],
          },
          {
            point: "Links overall exothermic ΔH_f⊖(MgO) to the massive lattice energy released (−ΔH_lat⊖) by 2+/2− ions outweighing the endothermic steps.",
            keywords: ["lattice", "outweighs", "3791"],
          },
        ],
        commonError:
          "Stating that all electron affinities are exothermic, or forgetting that lattice formation (−ΔH_lat⊖) is the dominant exothermic step paying for IE₁, IE₂, and EA₂.",
      },
      {
        id: "r1-energetics-spontaneity-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Qualitative ΔS⊖ prediction from Δn_gas and phase changes",
        marks: 3,
        question:
          "Predict and justify the sign of the standard entropy change (`ΔS⊖`) for each process below without consulting entropy tables:\n\n" +
          "(a) `2NO₂(g) → N₂O₄(g)`\n" +
          "(b) `MgCO₃(s) → MgO(s) + CO₂(g)`\n" +
          "(c) `I₂(s) → I₂(g)`",
        hints: [
          "Count Δn_gas = n_gas(products) − n_gas(reactants) for every process.",
          "Relate gas-mole changes and solid-to-gas sublimation to dispersal of matter/energy and accessible microstates.",
        ],
        modelAnswer:
          "(a) ΔS⊖ < 0 (negative): Two moles of gas combine into one mole of gas (Δn_gas = −1), reducing particle freedom and the number of accessible microstates.\n" +
          "(b) ΔS⊖ > 0 (positive): One mole of ordered solid decomposes to release one mole of gas alongside a solid (Δn_gas = +1), greatly increasing disorder and dispersal of matter.\n" +
          "(c) ΔS⊖ > 0 (positive): Sublimation converts a rigid crystalline solid directly into freely moving gaseous molecules (S(gas) ≫ S(solid)), dramatically increasing entropy.",
        markScheme: [
          {
            point: "Predicts ΔS⊖ < 0 (negative) for (a) because moles of gas decrease from 2 to 1 (Δn_gas = −1).",
            keywords: ["negative", "2 to 1", "two moles of gas", "-1"],
          },
          {
            point: "Predicts ΔS⊖ > 0 (positive) for (b) because 1 mole of gas (CO₂) is produced from a solid (Δn_gas = +1).",
            keywords: ["+1", "ordered solid", "dispersal"],
          },
          {
            point: "Predicts ΔS⊖ > 0 (positive) for (c) because sublimation transforms rigid solid into gas (S(gas) ≫ S(solid)).",
            keywords: ["sublimation", "freely moving", "crystalline solid"],
          },
        ],
        commonError:
          "Predicting ΔS⊖ ≈ 0 for 2NO₂(g) → N₂O₄(g) because both sides are gases, overlooking the reduction from 2 moles of gas particles to 1 mole.",
      },
      {
        id: "r1-energetics-spontaneity-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "born-haber-solution-hl",
        strategy: "Group 2 oxide Born–Haber using E(O=O) halving",
        marks: 4,
        question:
          "Construct the Born–Haber Hess expression and calculate the standard enthalpy of formation `ΔH_f⊖` (in `kJ mol⁻¹`) of **barium oxide**, `BaO(s)`, using the IB endothermic lattice enthalpy convention and these data (`kJ mol⁻¹`): `ΔH_at⊖(Ba) = +180`, `IE₁(Ba) = +503`, `IE₂(Ba) = +965`, `E(O=O) = +498`, `EA₁(O) = −141`, `EA₂(O) = +753`, `ΔH_lat⊖(BaO) = +3054`.",
        hints: [
          "Write the formation equation first: Ba(s) + ½O₂(g) → BaO(s) — notice only ½ mole of O=O bonds is broken!",
          "Sum all atomic steps to Ba²⁺(g) + O²⁻(g), then subtract ΔH_lat⊖(BaO) = +3054 kJ mol⁻¹.",
        ],
        modelAnswer:
          "1. Formation equation: Ba(s) + ½O₂(g) → BaO(s). Born–Haber expression: ΔH_f⊖(BaO) = ΔH_at⊖(Ba) + IE₁(Ba) + IE₂(Ba) + ½E(O=O) + EA₁(O) + EA₂(O) − ΔH_lat⊖(BaO).\n" +
          "2. Atomising ½ mol O₂(g) to 1 mol O(g): ½ × E(O=O) = ½ × (+498) = +249 kJ mol⁻¹.\n" +
          "3. Sum of gaseous-ion formation steps: 180 + 503 + 965 + 249 + (−141) + 753 = +2509 kJ mol⁻¹.\n" +
          "4. Subtracting the IB endothermic lattice enthalpy: ΔH_f⊖(BaO) = +2509 − 3054 = −545 kJ mol⁻¹.",
        markScheme: [
          {
            point: "Correct Born–Haber cycle equation subtracting ΔH_lat⊖(BaO) and halving E(O=O).",
            keywords: ["1/2", "½", "ba(s)", "- δh_lat"],
          },
          {
            point: "Halves E(O=O) correctly: ½ × 498 = +249 kJ mol⁻¹.",
            keywords: ["249"],
          },
          {
            point: "Computes gaseous-ion step sum = +2509 kJ mol⁻¹.",
            keywords: ["2509"],
          },
          {
            point: "Subtracts +3054 kJ mol⁻¹ to obtain ΔH_f⊖(BaO) = −545 kJ mol⁻¹.",
            keywords: ["-545"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid Born–Haber setup." },
          { band: "1–2", marks: [1, 2], descriptor: "Writes partial sum but uses full +498 instead of +249, omits IE₂, or flips ΔH_lat⊖ sign.", indicators: ["Classic E(O=O) factor-of-2 or lattice sign mistake."] },
          { band: "3–4", marks: [3, 4], descriptor: "Halves E(O=O) to +249, sums gaseous ions to +2509, subtracts +3054, and obtains −545 kJ mol⁻¹.", indicators: ["Exact stoichiometry, signs, and arithmetic."] },
        ],
        commonError:
          "Using the full O=O bond enthalpy (+498 kJ mol⁻¹) instead of halving it to +249 kJ mol⁻¹ for ½O₂(g) → O(g), which shifts ΔH_f⊖ by +249 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "born-haber-solution-hl",
        strategy: "Rearranging a liquid-bromine Born–Haber cycle for IE₁",
        marks: 4,
        question:
          "Use a Born–Haber cycle for **rubidium bromide**, `RbBr(s)`, to calculate the **first ionisation energy of rubidium**, `IE₁(Rb)` (in `kJ mol⁻¹`), given (`kJ mol⁻¹`): `ΔH_f⊖(RbBr) = −395`, `ΔH_at⊖(Rb) = +81`, `ΔH_vap⊖(Br₂) = +31`, `E(Br−Br) = +193`, `EA₁(Br) = −325`, `ΔH_lat⊖(RbBr) = +668` (IB endothermic convention).",
        hints: [
          "Write the formation equation: Rb(s) + ½Br₂(l) → RbBr(s) — BOTH ΔH_vap⊖(Br₂) and E(Br−Br) apply to 1 mol Br₂, so halve both!",
          "Rearrange ΔH_f⊖ = ΔH_at(Rb) + IE₁(Rb) + ½ΔH_vap(Br₂) + ½E(Br−Br) + EA₁(Br) − ΔH_lat⊖(RbBr) for IE₁(Rb).",
        ],
        modelAnswer:
          "1. Formation equation: Rb(s) + ½Br₂(l) → RbBr(s). Converting ½ mol liquid Br₂(l) into 1 mol gaseous Br(g) requires ½ΔH_vap⊖(Br₂) + ½E(Br−Br) = ½(31) + ½(193) = 15.5 + 96.5 = +112 kJ mol⁻¹.\n" +
          "2. Born–Haber Hess equation: ΔH_f⊖(RbBr) = ΔH_at⊖(Rb) + IE₁(Rb) + 112 + EA₁(Br) − ΔH_lat⊖(RbBr).\n" +
          "3. Substituting known values: −395 = 81 + IE₁(Rb) + 112 + (−325) − 668 = IE₁(Rb) − 800.\n" +
          "4. Solving for IE₁(Rb): IE₁(Rb) = −395 + 800 = +405 kJ mol⁻¹ (endothermic, as expected for ionisation).",
        markScheme: [
          {
            point: "Halves BOTH ΔH_vap⊖(Br₂) and E(Br−Br) to obtain +112 kJ mol⁻¹ for ½Br₂(l) → Br(g).",
            keywords: ["112", "15.5", "96.5"],
          },
          {
            point: "Sets up the correct Born–Haber cycle equation subtracting ΔH_lat⊖(RbBr) = +668.",
            keywords: ["rb(s)", "- 668", "- δh_lat"],
          },
          {
            point: "Combines known terms accurately to obtain −395 = IE₁(Rb) − 800 (or equivalent rearrangement).",
            keywords: ["800", "-395"],
          },
          {
            point: "Solves correctly to obtain IE₁(Rb) = +405 kJ mol⁻¹.",
            keywords: ["405"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid Born–Haber rearrangement." },
          { band: "1–2", marks: [1, 2], descriptor: "Sets up partial equation but forgets to halve ΔH_vap(Br₂) or E(Br−Br), or flips lattice sign.", indicators: ["Br₂ stoichiometry or sign error."] },
          { band: "3–4", marks: [3, 4], descriptor: "Correctly obtains +112 kJ mol⁻¹ for ½Br₂(l) → Br(g), rearranges accurately, and calculates +405 kJ mol⁻¹.", indicators: ["Clean full derivation with exact positive IE₁."] },
        ],
        commonError:
          "Forgetting to halve ΔH_vap⊖(Br₂) and E(Br−Br) when forming only 1 mole of Br(g) atoms from ½Br₂(l), which gives +293 kJ mol⁻¹ instead of +405 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "born-haber-solution-hl",
        strategy: "Coulomb's law lattice trends and covalent polarisation",
        marks: 4,
        question:
          "Compare the lattice enthalpies of **LiF** (`+1049 kJ mol⁻¹`), **NaF** (`+930 kJ mol⁻¹`), and **MgF₂** (`+2961 kJ mol⁻¹`) using ionic charge and ionic radius. Then explain why the experimental Born–Haber `ΔH_lat⊖` of **AgCl** (`+916 kJ mol⁻¹`) exceeds its theoretical purely ionic value (`+833 kJ mol⁻¹`) by `+83 kJ mol⁻¹`, whereas **NaCl** agrees closely.",
        hints: [
          "Apply Coulomb's law ΔH_lat ∝ (q₊ × q₋) / (r₊ + r₋): compare LiF vs NaF (radius only) and NaF vs MgF₂ (charge AND radius).",
          "Link the +83 kJ mol⁻¹ excess in AgCl to cation polarising power distorting the Cl⁻ electron cloud (covalent character).",
        ],
        modelAnswer:
          "1. LiF vs NaF: Both contain 1+ and 1− ions with the same F⁻ anion, but Li⁺ has a smaller ionic radius than Na⁺, giving a shorter inter-ionic distance (r₊ + r₋) and stronger electrostatic attraction, so ΔH_lat⊖(LiF) > ΔH_lat⊖(NaF).\n" +
          "2. MgF₂ vs NaF/LiF: Mg²⁺ carries twice the ionic charge (+2 vs +1) AND has a smaller ionic radius than Na⁺, greatly increasing the Coulombic charge product (q₊ × q₋) and electrostatic attraction, making ΔH_lat⊖(MgF₂) roughly three times larger.\n" +
          "3. AgCl discrepancy: Because Ag⁺ (non-noble-gas d-subshell) has much higher polarising power than Na⁺, it distorts the electron cloud of the Cl⁻ anion, introducing significant covalent character that adds extra bond strength above the purely ionic point-charge model (+916 > +833 kJ mol⁻¹).\n" +
          "4. NaCl agreement: Na⁺ has low polarising power (+1 noble-gas core), so bonding in NaCl is almost purely ionic and matches theoretical electrostatic predictions closely.",
        markScheme: [
          {
            point: "Explains LiF > NaF via smaller Li⁺ ionic radius giving shorter inter-ionic distance (same 1+/1− charges).",
            keywords: ["smaller ionic radius", "inter-ionic distance", "li+"],
          },
          {
            point: "Explains MgF₂ ≫ NaF/LiF via higher Mg²⁺ charge (+2 vs +1) and smaller radius giving stronger electrostatic attraction.",
            keywords: ["twice the ionic charge", "charge product", "mg2+"],
          },
          {
            point: "Explains AgCl experimental > theoretical via Ag⁺ polarising the Cl⁻ electron cloud, introducing covalent character / extra bond strength.",
            keywords: ["polarising power", "distorts", "covalent character"],
          },
          {
            point: "Contrasts NaCl as almost purely ionic because Na⁺ has low polarising power.",
            keywords: ["purely ionic", "low polarising", "noble-gas"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No relevant ionic lattice or polarisation explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "Addresses either the fluoride radius/charge trend OR AgCl covalent character, but not both thoroughly.", indicators: ["Omits Coulombic radius/charge distinction or Ag⁺ polarisation."] },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately compares LiF, NaF, and MgF₂ via radius and charge, and contrasts covalent polarisation in AgCl against nearly pure ionic bonding in NaCl.", indicators: ["All four analytical points clearly connected."] },
        ],
        commonError:
          "Stating that the theoretical model is wrong for AgCl due to 'experimental error' rather than genuine covalent character caused by cation polarisation of the anion.",
      },
      {
        id: "r1-energetics-spontaneity-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "born-haber-solution-hl",
        strategy: "Comparing ΔH_sol⊖ of LiCl vs KCl via lattice–hydration balance",
        marks: 4,
        question:
          "Lithium chloride (`LiCl`) has `ΔH_lat⊖ = +864 kJ mol⁻¹`, `ΔH_hyd⊖(Li⁺) = −538 kJ mol⁻¹`, and `ΔH_hyd⊖(Cl⁻) = −359 kJ mol⁻¹`, whereas potassium chloride (`KCl`) has `ΔH_lat⊖ = +720 kJ mol⁻¹` and `ΔH_hyd⊖(K⁺) = −340 kJ mol⁻¹`.\n\n" +
          "(a) Calculate `ΔH_sol⊖` for **both** `LiCl(s)` and `KCl(s)`.\n" +
          "(b) Explain why `LiCl` dissolves exothermically while `KCl` dissolves endothermically, relating cation size to both `ΔH_lat⊖` and `ΔH_hyd⊖`.",
        hints: [
          "Apply ΔH_sol⊖ = ΔH_lat⊖ + ΔH_hyd⊖(M⁺) + ΔH_hyd⊖(Cl⁻) to both salts.",
          "Compare how much ΔH_lat⊖ increases (+144 kJ mol⁻¹) versus how much |ΔH_hyd⊖(M⁺)| increases (+198 kJ mol⁻¹) moving from K⁺ to smaller Li⁺!",
        ],
        modelAnswer:
          "(a) Calculations using ΔH_sol⊖ = ΔH_lat⊖ + ΣΔH_hyd⊖:\n" +
          "• LiCl(s): ΔH_sol⊖ = +864 + (−538) + (−359) = 864 − 897 = −33 kJ mol⁻¹ (exothermic).\n" +
          "• KCl(s): ΔH_sol⊖ = +720 + (−340) + (−359) = 720 − 699 = +21 kJ mol⁻¹ (endothermic).\n" +
          "(b) Explanation: Moving from K⁺ to the much smaller Li⁺ ion increases charge density, which raises BOTH the endothermic lattice enthalpy (by +144 kJ mol⁻¹) AND the magnitude of exothermic ion–dipole hydration enthalpy (by +198 kJ mol⁻¹). Because the extra hydration energy released around tiny Li⁺ outweighs the extra energy needed to break the LiCl lattice, ΣΔH_hyd⊖ surpasses ΔH_lat⊖ for LiCl (giving ΔH_sol⊖ < 0), whereas ΔH_lat⊖ exceeds |ΣΔH_hyd⊖| for KCl (giving ΔH_sol⊖ > 0).",
        markScheme: [
          {
            point: "Calculates ΔH_sol⊖(LiCl) = −33 kJ mol⁻¹.",
            keywords: ["-33"],
          },
          {
            point: "Calculates ΔH_sol⊖(KCl) = +21 kJ mol⁻¹.",
            keywords: ["+21", "21 kj"],
          },
          {
            point: "Notes smaller Li⁺ has higher charge density, increasing BOTH ΔH_lat⊖ and |ΔH_hyd⊖| (stronger ion–dipole attractions).",
            keywords: ["charge density", "ion-dipole", "ion–dipole"],
          },
          {
            point: "Explains the sign flip: the increase in exothermic hydration (+198 kJ mol⁻¹) outweighs the increase in lattice enthalpy (+144 kJ mol⁻¹) for LiCl.",
            keywords: ["198", "144", "outweighs", "surpasses"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid solution-cycle calculation or explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "Calculates −33 and +21 kJ mol⁻¹ without analysing the competing lattice and hydration trends.", indicators: ["Numerical answers only."] },
          { band: "3–4", marks: [3, 4], descriptor: "Calculates both values accurately and clearly compares how smaller Li⁺ boosts |ΔH_hyd⊖| more steeply than ΔH_lat⊖.", indicators: ["Connects charge density quantitatively to the net sign reversal."] },
        ],
        commonError:
          "Claiming LiCl dissolves exothermically because 'LiCl has a weaker lattice than KCl' — in fact LiCl has a STRONGER lattice (+864 vs +720), which is overcome by its even stronger hydration enthalpy.",
      },
      {
        id: "r1-energetics-spontaneity-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Computing ΔS⊖, ΔG⊖ at 298 K, and crossover temperature",
        marks: 5,
        question:
          "For the thermal decomposition of magnesium carbonate, `MgCO₃(s) → MgO(s) + CO₂(g)`, `ΔH⊖ = +117 kJ mol⁻¹`, and standard molar entropies `S⊖` (`J K⁻¹ mol⁻¹`) are: `MgCO₃(s) = 66`, `MgO(s) = 27`, `CO₂(g) = 214`.\n\n" +
          "(a) Calculate `ΔS⊖` in `J K⁻¹ mol⁻¹`.\n" +
          "(b) Calculate `ΔG⊖` at `298 K` (in `kJ mol⁻¹`) and state whether decomposition is spontaneous at `298 K`.\n" +
          "(c) Calculate the minimum temperature (in both **K** and **°C**) above which decomposition becomes spontaneous.",
        hints: [
          "Compute ΔS⊖ = (27 + 214) − 66 in J K⁻¹ mol⁻¹, then divide by 1000 before using ΔG = ΔH − TΔS.",
          "Set ΔG = 0 to find T* = ΔH / (ΔS / 1000) in K, and subtract 273 to convert to °C.",
        ],
        modelAnswer:
          "(a) ΔS⊖ = ΣS⊖(products) − ΣS⊖(reactants) = (27 + 214) − 66 = 241 − 66 = +175 J K⁻¹ mol⁻¹ (+0.175 kJ K⁻¹ mol⁻¹).\n" +
          "(b) At 298 K: ΔG⊖ = ΔH⊖ − TΔS⊖ = +117 − (298 × 0.175) = 117 − 52.15 = +64.85 ≈ +64.9 kJ mol⁻¹. Because ΔG⊖ > 0, the decomposition is non-spontaneous at 298 K.\n" +
          "(c) At crossover equilibrium (ΔG = 0): T* = ΔH / ΔS = 117 / 0.175 = 668.6 ≈ 669 K (or 669 − 273 = 396 °C). Decomposition becomes spontaneous above 669 K (396 °C).",
        markScheme: [{"point":"Calculates ΔS⊖ = +175 J K⁻¹ mol⁻¹ (+0.175 kJ K⁻¹ mol⁻¹).","keywords":["175","0.175"]},{"point":"Calculates ΔG⊖(298 K) = +64.9 kJ mol⁻¹ (+64.85 kJ mol⁻¹) using converted kJ units.","keywords":["64.9","64.85"]},{"point":"Concludes reaction is non-spontaneous at 298 K because ΔG⊖ > 0.","keywords":["non-spontaneous","δg⊖ > 0","not spontaneous"]},{"point":"Calculates the minimum temperature T* = 669 K (accept 668–670 K).","keywords":["669","668","668.6","668.57","670"]},{"point":"Converts the temperature to 396 °C (accept 395–397 °C).","keywords":["396","395","395.6","395.57","397"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid entropy or Gibbs calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes ΔS⊖ = +175 correctly but fails to divide by 1000 when calculating ΔG⊖ or T*.", indicators: ["J vs kJ unit-mismatch error."] },
          { band: "3–5", marks: [3,5], descriptor: "Accurately calculates ΔS⊖ (+175), ΔG⊖ (+64.9, non-spontaneous), and crossover temperature in both K (669 K) and °C (396 °C).", indicators: ["Full unit consistency across all parts."] },
        ],
        commonError:
          "Substituting ΔS⊖ = 175 J K⁻¹ mol⁻¹ directly without dividing by 1000 (giving ΔG⊖ = −52 033 kJ mol⁻¹ or T* = 0.669 K), or forgetting to subtract 273 when quoting °C.",
      },
      {
        id: "r1-energetics-spontaneity-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Extracting ΔH⊖ and ΔS⊖ from a linear ΔG vs T graph",
        marks: 5,
        question:
          "A straight-line graph of `ΔG` (`kJ mol⁻¹`, y-axis) against Kelvin temperature `T` (`K`, x-axis) for the hydrogenation of ethyne, `C₂H₂(g) + H₂(g) → C₂H₄(g)`, has a **y-intercept of `−174 kJ mol⁻¹`** and crosses the horizontal axis (`ΔG = 0`) at **`T = 1500 K`**.\n\n" +
          "(a) Deduce `ΔH⊖` (in `kJ mol⁻¹`) and `ΔS⊖` (in `J K⁻¹ mol⁻¹`), showing how each parameter is read from the linear equation.\n" +
          "(b) State the temperature range where the reaction is spontaneous and explain why the sign of `ΔS⊖` matches the chemical equation.",
        hints: [
          "Match ΔG = ΔH − TΔS to y = c + m x: y-intercept c = ΔH⊖ and gradient m = −ΔS⊖!",
          "Watch the sign of the gradient: moving from (0, −174) up to (1500, 0) is a POSITIVE slope (+0.116 kJ K⁻¹ mol⁻¹), so ΔS⊖ is NEGATIVE!",
        ],
        modelAnswer:
          "(a) Comparing ΔG = ΔH⊖ − TΔS⊖ with y = c + mx:\n" +
          "• The y-intercept at T = 0 K gives ΔH⊖ = −174 kJ mol⁻¹.\n" +
          "• The gradient from (0, −174) to (1500, 0) is m = (0 − (−174)) / (1500 − 0) = +0.116 kJ K⁻¹ mol⁻¹. Since gradient = −ΔS⊖, ΔS⊖ = −0.116 kJ K⁻¹ mol⁻¹ = −116 J K⁻¹ mol⁻¹.\n" +
          "(b) Because the line sits below the horizontal axis (ΔG < 0) to the left of the intercept, the reaction is spontaneous at LOW temperatures: T < 1500 K. This negative ΔS⊖ (−116 J K⁻¹ mol⁻¹) matches the equation because 2 moles of gas combine into 1 mole of gas (Δn_gas = −1), decreasing disorder.",
        markScheme: [{"point":"Identifies y-intercept = ΔH⊖ = −174 kJ mol⁻¹.","keywords":["y-intercept","-174"]},{"point":"Shows how ΔS⊖ is found: gradient = −ΔS⊖ = +0.116 kJ K⁻¹ mol⁻¹ (or, where the line crosses ΔG = 0, ΔS⊖ = ΔH⊖ / T = −174 / 1500).","keywords":["0.116","gradient","174/1500"]},{"point":"Converts to ΔS⊖ = −116 J K⁻¹ mol⁻¹ with correct negative sign and J units.","keywords":["-116"]},{"point":"States that the reaction is spontaneous below 1500 K (at low temperatures).","keywords":["below 1500","< 1500","less than 1500","lower than 1500","under 1500","up to 1500","low temperature"]},{"point":"Links ΔS⊖ < 0 to 2 mol of gas forming 1 mol of gas (Δn_gas = −1).","keywords":["2 moles of gas","1 mole of gas","two moles of gas","one mole of gas","2 mol of gas","1 mol of gas","2 mol gas","1 mol gas","fewer moles","fewer gas","less gas"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid graphical thermodynamic analysis." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies ΔH⊖ = −174 or T < 1500 K, but takes gradient = +ΔS⊖ or leaves ΔS in kJ.", indicators: ["Sign error on gradient = −ΔS⊖."] },
          { band: "3–5", marks: [3,5], descriptor: "Accurately extracts ΔH⊖ = −174 kJ mol⁻¹ and ΔS⊖ = −116 J K⁻¹ mol⁻¹, states T < 1500 K, and connects to 2 → 1 mol gas.", indicators: ["Complete graphical and chemical consistency."] },
        ],
        commonError:
          "Reading the upward positive gradient (+0.116 kJ K⁻¹ mol⁻¹) as ΔS⊖ = +116 J K⁻¹ mol⁻¹ instead of remembering that gradient = −ΔS⊖, or omitting the ×1000 conversion to J K⁻¹ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Integrated Hess, ΔS⊖, ΔG⊖ crossover, and kinetic compromise",
        marks: 7,
        question:
          "Consider the industrial synthesis of gaseous methanol: `CO(g) + 2H₂(g) ⇌ CH₃OH(g)`.\n\n" +
          "Data at 298 K: `ΔH_f⊖` (`kJ mol⁻¹`): `CO(g) = −111`, `CH₃OH(g) = −201`; `S⊖` (`J K⁻¹ mol⁻¹`): `CO(g) = 198`, `H₂(g) = 131`, `CH₃OH(g) = 240`.\n\n" +
          "(a) Calculate `ΔH⊖` and `ΔS⊖` for the reaction.\n" +
          "(b) Calculate `ΔG⊖` at `298 K` and the **maximum temperature** (in `K`) at which the standard forward reaction remains spontaneous.\n" +
          "(c) Explain why industrial plants do NOT operate at `298 K` despite `ΔG⊖ < 0`, and state the role of a catalyst on `E_a` and `ΔG⊖`.",
        hints: [
          "Remember ΔH_f⊖[H₂(g)] = 0 kJ mol⁻¹, whereas S⊖[H₂(g)] = 131 J K⁻¹ mol⁻¹ is NOT zero (and must be multiplied by 2!).",
          "Watch the double negative when evaluating ΔG⊖ = −90 − (298 × −0.220) and T* = (−90) / (−0.220).",
          "Connect room-temperature non-reaction to high activation energy (kinetic stability) and clarify what a catalyst changes versus leaves invariant.",
        ],
        modelAnswer:
          "(a) Enthalpy and entropy:\n" +
          "• ΔH⊖ = ΔH_f⊖(CH₃OH) − [ΔH_f⊖(CO) + 2(0)] = −201 − (−111) = −90 kJ mol⁻¹.\n" +
          "• ΔS⊖ = 240 − [198 + 2(131)] = 240 − 460 = −220 J K⁻¹ mol⁻¹ (−0.220 kJ K⁻¹ mol⁻¹).\n" +
          "(b) Gibbs free energy and crossover temperature:\n" +
          "• At 298 K: ΔG⊖ = −90 − (298 × −0.220) = −90 + 65.56 = −24.4 kJ mol⁻¹ (spontaneous).\n" +
          "• Maximum spontaneous temperature (ΔG = 0): T* = (−90) / (−0.220) = 409 K (136 °C).\n" +
          "(c) Kinetics vs thermodynamics: Even though ΔG⊖ = −24.4 kJ mol⁻¹ at 298 K makes methanol synthesis thermodynamically feasible, breaking the strong C≡O and H−H bonds imposes a high activation energy, rendering the mixture kinetically stable with an impractically slow rate at 298 K. Industrial plants use elevated temperature plus a catalyst that lowers activation energy via an alternative pathway (increasing rate) while leaving ΔG⊖ completely unchanged.",
        markScheme: [{"point":"Calculates ΔH⊖ = −90 kJ mol⁻¹ (recognising ΔH_f⊖(H₂) = 0).","keywords":["-90"]},{"point":"Calculates ΔS⊖ = −220 J K⁻¹ mol⁻¹ (−0.220 kJ K⁻¹ mol⁻¹, including 2 × 131 for H₂).","keywords":["-220","-0.22"]},{"point":"Calculates ΔG⊖(298 K) = −24.4 kJ mol⁻¹ (accept −24.4 to −24.5).","keywords":["-24.4","-24.5"]},{"point":"Calculates maximum spontaneous temperature T* = 409 K.","keywords":["409"]},{"point":"Explains the negligible rate at 298 K by a high activation energy (the mixture is kinetically stable).","keywords":["kinetically stable","high activation energy","large activation energy","activation energy is high","activation energy is large","activation energy is too high","high e_a","large e_a","too slow","very slow","too low"]},{"point":"States that a catalyst lowers E_a (it provides an alternative pathway).","keywords":["lowers activation energy","lowers the activation energy","lower activation energy","reduces the activation energy","reduces activation energy","decreases the activation energy","lowers e_a","reduces e_a","decreases e_a","lower e_a","alternative pathway","alternative route","different pathway"]},{"point":"States that a catalyst leaves ΔG⊖ unchanged.","keywords":["unchanged","does not change","doesn't change","does not affect","doesn't affect","not affected","no effect","no change","stays the same","remains the same"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid thermodynamic or kinetic work." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds ΔH⊖ or ΔS⊖ accurately, but makes unit/sign errors in ΔG⊖ or T* and omits kinetics.", indicators: ["Partial calculation only."] },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately computes ΔH⊖, ΔS⊖, ΔG⊖ (−24.4), and T* (409 K) with incomplete catalyst/kinetics explanation, or minor slip in one number.", indicators: ["Strong quantitative work with partial kinetic discussion."] },
          { band: "5–7", marks: [5,7], descriptor: "All four numerical answers exact (−90, −220, −24.4, 409 K) plus clear distinction between kinetic stability (high E_a) and thermodynamic feasibility, and invariance of ΔG⊖ under catalysis.", indicators: ["Seamless quantitative + conceptual HL mastery."] },
        ],
        commonError:
          "Setting S⊖[H₂(g)] = 0 J K⁻¹ mol⁻¹ (confusing absolute entropy with ΔH_f⊖), or forgetting the double negative in −298 × (−0.220) to get −155.6 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Capstone synthesis of hydration, entropy, and Gibbs temperature regimes",
        marks: 8,
        question:
          "Anhydrous **magnesium sulfate** (`MgSO₄(s)`, `ΔH_sol⊖ = −91 kJ mol⁻¹`) is used in instant hot packs, whereas **ammonium chloride** (`NH₄Cl(s)`, `ΔH_sol⊖ = +15 kJ mol⁻¹`) is used in instant cold packs. Both salts dissolve spontaneously in water at `298 K`.\n\n" +
          "Evaluate the full thermodynamics of both dissolution processes by analysing:\n" +
          "(a) the solution cycle `ΔH_sol⊖ = ΔH_lat⊖ + ΣΔH_hyd⊖` and why `Mg²⁺` makes `MgSO₄` strongly exothermic whereas `NH₄Cl` is endothermic,\n" +
          "(b) why `ΔS_sol⊖` is positive for `NH₄Cl` yet **negative** for `MgSO₄`,\n" +
          "(c) how `ΔG_sol⊖ = ΔH_sol⊖ − TΔS_sol⊖` explains spontaneity for **both** salts at `298 K`, and\n" +
          "(d) how raising the temperature of the water alters the thermodynamic spontaneity (`ΔG_sol`) of each salt.",
        hints: [
          "Compare the charge density of small, doubly charged Mg²⁺ with larger singly charged NH₄⁺ — link this to BOTH huge exothermic ΔH_hyd⊖ AND rigid hydration-shell ordering (ΔS_sol⊖ < 0)!",
          "Map MgSO₄ onto the (−ΔH, −ΔS) regime (enthalpy-driven, less spontaneous at high T) and NH₄Cl onto the (+ΔH, +ΔS) regime (entropy-driven, more spontaneous at high T).",
        ],
        modelAnswer:
          "(a) Enthalpy of solution cycle: ΔH_sol⊖ = ΔH_lat⊖ + ΣΔH_hyd⊖ balances endothermic lattice dissociation (+ΔH_lat⊖) against exothermic hydration of gaseous ions (ΣΔH_hyd⊖). Small, doubly charged Mg²⁺ has very high charge density, creating intense ion–dipole attractions with water so |ΣΔH_hyd⊖| exceeds ΔH_lat⊖(MgSO₄) by 91 kJ mol⁻¹ (exothermic hot pack). Larger, singly charged NH₄⁺ and Cl⁻ have lower charge density, so hydration releases less energy than lattice dissociation costs (+15 kJ mol⁻¹, endothermic cold pack).\n" +
          "(b) Entropy of solution: Breaking the NH₄Cl crystal into freely moving aqueous ions increases disorder substantially (ΔS_sol⊖ > 0). In MgSO₄, although the crystal breaks apart, small doubly charged Mg²⁺ (and SO₄²⁻) locks surrounding water molecules so tightly into rigid hydration shells that the solvent's entropy loss outweighs crystal breakdown, giving ΔS_sol⊖ < 0.\n" +
          "(c) Spontaneity at 298 K: For MgSO₄ (ΔH < 0, ΔS < 0), dissolution is enthalpy-driven: the large negative −91 kJ mol⁻¹ outweighs the unfavourable positive −TΔS term so ΔG_sol⊖ < 0. For NH₄Cl (ΔH > 0, ΔS > 0), dissolution is entropy-driven: the favourable positive TΔS term exceeds +15 kJ mol⁻¹, making ΔG_sol⊖ = ΔH − TΔS < 0.\n" +
          "(d) Effect of raising temperature: For MgSO₄ (ΔS < 0), increasing T enlarges the positive −TΔS term, making ΔG_sol less negative (less thermodynamically spontaneous at higher T). For NH₄Cl (ΔS > 0), increasing T enlarges the negative −TΔS term, making ΔG_sol more negative (more spontaneous at higher T).",
        markScheme: [{"point":"MgSO₄: small, doubly charged Mg²⁺ has a high charge density, so hydration releases more energy than the lattice needs (|ΣΔH_hyd⊖| > ΔH_lat⊖): exothermic.","keywords":["high charge density","higher charge density","ion-dipole","more than the lattice","exceeds the lattice"]},{"point":"NH₄Cl: larger, singly charged ions have a lower charge density, so hydration releases less energy than the lattice needs: endothermic.","keywords":["low charge density","lower charge density","smaller charge density","releases less energy","gives out less energy","less energy than","less than the lattice"]},{"point":"Explains ΔS_sol⊖ > 0 for NH₄Cl from crystal breakdown into mobile aqueous ions increasing disorder.","keywords":["freely moving","free to move","mobile","increases disorder","disorder increases","more disorder"]},{"point":"Explains ΔS_sol⊖ < 0 for MgSO₄ because small Mg²⁺ orders surrounding water tightly into rigid hydration shells.","keywords":["hydration shell","rigid","solvent","orders the water","orders water","ordered arrangement","more ordered","hold the water","holds the water"]},{"point":"Identifies MgSO₄ as enthalpy-driven (large negative ΔH outweighs positive −TΔS ⇒ ΔG < 0).","keywords":["enthalpy-driven","enthalpy driven","outweighs","bigger than tδs","larger than tδs","greater than tδs","exceeds tδs"]},{"point":"Identifies NH₄Cl as entropy-driven (TΔS exceeds +15 kJ mol⁻¹ ⇒ ΔG < 0).","keywords":["entropy-driven","entropy driven","exceeds +15","tδs is bigger","tδs is larger","tδs is greater","tδs is more than","tδs outweighs","tδs exceeds"]},{"point":"Higher T makes MgSO₄ less spontaneous: its positive −TΔS term grows, so ΔG_sol is less negative.","keywords":["less negative","less thermodynamically","less spontaneous","less favourable"]},{"point":"Higher T makes NH₄Cl more spontaneous: its −TΔS term becomes more negative, so ΔG_sol is more negative.","keywords":["more negative","more spontaneous","more favourable"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid thermodynamic integration." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies exothermic vs endothermic dissolution or states ΔG < 0 without explaining hydration-shell entropy or temperature effects.", indicators: ["Superficial hot/cold pack description only."] },
          { band: "3–5", marks: [3,5], descriptor: "Explains both solution cycles and enthalpy- vs entropy-driven spontaneity at 298 K, with partial analysis of hydration-shell ordering or temperature trends.", indicators: ["Misses negative ΔS_sol mechanism for Mg²⁺ OR temperature effect on ΔG."] },
          { band: "6–8", marks: [6,8], descriptor: "Cohesive HL synthesis linking Mg²⁺ charge density to both exothermic hydration and hydration-shell ordering (ΔS < 0), contrasting enthalpy-driven MgSO₄ against entropy-driven NH₄Cl, and accurately predicting opposite temperature effects on ΔG_sol.", indicators: ["All four parts rigorously integrated with exact thermodynamic signs."] },
        ],
        commonError:
          "Assuming every salt has ΔS_sol⊖ > 0 and therefore becomes more spontaneous at higher temperature — small, multiply charged cations like Mg²⁺ order water shells so tightly that ΔS_sol⊖ is negative and heating actually opposes dissolution.",
      },
    ],
  },
];
