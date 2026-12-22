import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER M1: SL Core — Calorimetry, Bond Enthalpies, Hess's Law & Fuels (15 Qs)
  // answerIndex spread: [4, 4, 4, 3]
  // ===========================================================================
  {
    id: "r1-energetics-spontaneity-m1",
    title: "MCQ Set 1 · Calorimetry, Hess's Law & Fuels (SL & HL)",
    level: "SL",
    questions: [
      {
        id: "r1-energetics-spontaneity-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "enthalpy-calorimetry",
        strategy: "Enthalpy profile stability",
        question:
          "Which statement correctly describes an **exothermic** chemical reaction?",
        options: [
          "Products have higher enthalpy and weaker bonds than reactants, so ΔH is positive.",
          "Heat is absorbed from the surroundings so the solution temperature drops and ΔH is negative.",
          "Products have lower enthalpy and stronger bonds than reactants, so ΔH is negative.",
          "Heat is released to the surroundings so the solution temperature rises and ΔH is positive.",
        ],
        answerIndex: 2,
        hints: [
          "Exothermic means heat exits the chemical system into the surroundings.",
          "Lower enthalpy corresponds to stronger overall bonds and greater energetic stability.",
        ],
        explanation:
          "In an exothermic reaction, heat flows from the system into the surroundings, so the enthalpy of the products is lower than that of the reactants (ΔH < 0) and the products have stronger overall bonds. Confusing the temperature rise of the surroundings with a positive ΔH is a classic trap.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enthalpy-calorimetry",
        strategy: "Calorimetry q = mcΔT",
        question:
          "A copper can contains **100.0 g** of water initially at **20.0 °C**. After heating, the temperature reaches **35.0 °C**. Given `c = 4.18 J g⁻¹ K⁻¹`, how much thermal energy (in kJ) was absorbed by the water?",
        options: [
          "6.27 kJ",
          "14.6 kJ",
          "62.7 kJ",
          "0.627 kJ",
        ],
        answerIndex: 0,
        hints: [
          "First find ΔT = T_final − T_initial.",
          "Use q = mcΔT in Joules, then divide by 1000 to convert to kJ.",
        ],
        explanation:
          "ΔT = 35.0 − 20.0 = 15.0 K. Thus q = 100.0 × 4.18 × 15.0 = 6270 J = 6.27 kJ. Using 35.0 °C instead of ΔT gives the tempting distractor 14.6 kJ, while dividing by 100 instead of 1000 gives 62.7 kJ.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enthalpy-calorimetry",
        strategy: "Coffee-cup neutralisation calorimetry",
        question:
          "**50.0 cm³** of **1.00 mol dm⁻³** HCl(aq) is mixed with **50.0 cm³** of **1.00 mol dm⁻³** NaOH(aq) in an insulated polystyrene cup. The temperature rises by **6.7 °C**. Assuming density = `1.00 g cm⁻³` and `c = 4.18 J g⁻¹ K⁻¹`, what is the experimental enthalpy of neutralisation?",
        options: [
          "−28.0 kJ mol⁻¹",
          "+56.0 kJ mol⁻¹",
          "−112 kJ mol⁻¹",
          "−56.0 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "What is the TOTAL mass of aqueous solution warming up?",
          "Calculate n(H₂O) from 0.0500 dm³ × 1.00 mol dm⁻³, then apply ΔH = −q / n (with q in kJ).",
        ],
        explanation:
          "Total solution mass is m = 50.0 + 50.0 = 100.0 g. Heat absorbed q = 100.0 × 4.18 × 6.7 = 2800.6 J = 2.8006 kJ. Moles of water formed n = 0.0500 × 1.00 = 0.0500 mol. Since temperature rose, ΔH = −2.8006 / 0.0500 = −56.0 kJ mol⁻¹. Using only 50.0 g gives −28.0 kJ mol⁻¹, and forgetting the exothermic minus sign gives +56.0 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "enthalpy-calorimetry",
        strategy: "Systematic error analysis",
        question:
          "A student burns propan-1-ol in a spirit burner under a beaker of water and obtains `ΔH_c = −1290 kJ mol⁻¹`, whereas the IB Data Booklet value is `−2021 kJ mol⁻¹`. Which combination best explains this discrepancy?",
        options: [
          "Heat absorbed from the room air and excess oxygen causing faster combustion.",
          "Heat lost to the surroundings and incomplete combustion producing soot and CO.",
          "Using too much water in the beaker and reading the thermometer too quickly.",
          "Water evaporating from the beaker before heating and using a wider wick.",
        ],
        answerIndex: 1,
        hints: [
          "Why is the measured magnitude |ΔH_c| SMALLER than the true value?",
          "Think about where heat goes instead of into the water, and what black soot on the bottom of the beaker signifies.",
        ],
        explanation:
          "Heat escaping to the air and beaker plus incomplete combustion (which releases less energy per mole than complete combustion to CO₂ and H₂O) both reduce ΔT, making the measured enthalpy of combustion significantly less exothermic than the literature value.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "enthalpy-calorimetry",
        strategy: "Cooling-curve extrapolation",
        question:
          "In a coffee-cup calorimetry experiment for an exothermic displacement reaction, a student records temperature every 30 s and extrapolates the linear cooling section back to the exact time of mixing (`t_mix`). Compared with simply using the highest recorded thermometer reading, extrapolation produces:",
        options: [
          "a larger ΔT and a more exothermic (more negative) value of ΔH.",
          "a larger ΔT and a less exothermic (less negative) value of ΔH.",
          "a smaller ΔT and a more exothermic (more negative) value of ΔH.",
          "a smaller ΔT and a less exothermic (less negative) value of ΔH.",
        ],
        answerIndex: 0,
        hints: [
          "During the time the reaction takes to finish, heat is already leaking out to the room.",
          "Extending the cooling line backwards to t_mix estimates what T would have been if all heat were released instantaneously.",
        ],
        explanation:
          "Back-extrapolating the cooling curve to t_mix compensates for heat lost to the surroundings while the reaction proceeds, yielding a higher T_max (larger ΔT) and therefore a larger magnitude, more negative (more exothermic) ΔH.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "enthalpy-calorimetry",
        strategy: "Standard enthalpy of formation definition",
        question:
          "Which thermochemical equation correctly represents the **standard enthalpy of formation**, `ΔH_f⊖`, of liquid methanol, `CH₃OH(l)`?",
        options: [
          "2C(s, graphite) + 4H₂(g) + O₂(g) → 2CH₃OH(l)",
          "C(g) + 4H(g) + O(g) → CH₃OH(l)",
          "C(s, graphite) + 2H₂(g) + ½O₂(g) → CH₃OH(l)",
          "CO(g) + 2H₂(g) → CH₃OH(l)",
        ],
        answerIndex: 2,
        hints: [
          "Check TWO rules for ΔH_f⊖: exactly 1 mole of product formed, and reactants must be ELEMENTS in their standard states at 298 K.",
          "Fractional coefficients on the reactant side are completely allowed — and often required!",
        ],
        explanation:
          "Standard enthalpy of formation is defined for forming exactly 1 mole of the compound from its constituent elements in their standard states at 298 K and 100 kPa: C(s, graphite), H₂(g), and O₂(g). Forming 2 moles doubles ΔH, using gaseous atoms ignores atomisation, and CO(g) is a compound rather than an element.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Average bond enthalpies",
        question:
          "Estimate `ΔH` for `CH₄(g) + Cl₂(g) → CH₃Cl(g) + HCl(g)` using these average bond enthalpies (kJ mol⁻¹): `C−H = 414`, `Cl−Cl = 242`, `C−Cl = 324`, `H−Cl = 431`.",
        options: [
          "+99 kJ mol⁻¹",
          "−99 kJ mol⁻¹",
          "−341 kJ mol⁻¹",
          "+341 kJ mol⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Three C−H bonds remain intact; only one C−H bond and one Cl−Cl bond are broken.",
          "Use ΔH = Σ(bonds broken) − Σ(bonds formed).",
        ],
        explanation:
          "Net bonds broken: 1(C−H) + 1(Cl−Cl) = 414 + 242 = 656 kJ mol⁻¹. Net bonds formed: 1(C−Cl) + 1(H−Cl) = 324 + 431 = 755 kJ mol⁻¹. Therefore ΔH = 656 − 755 = −99 kJ mol⁻¹. Reversing the subtraction gives +99 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Bond counting in combustion",
        question:
          "Estimate `ΔH` for the gaseous combustion of methane, `CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)`, given average bond enthalpies (kJ mol⁻¹): `C−H = 414`, `O=O = 498`, `C=O = 804`, `O−H = 463`.",
        options: [
          "+808 kJ mol⁻¹",
          "−4 kJ mol⁻¹",
          "−345 kJ mol⁻¹",
          "−808 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Count EVERY bond carefully: CO₂ (`O=C=O`) has TWO C=O bonds, and 2 H₂O (`H−O−H`) have FOUR O−H bonds.",
          "Compute [4(C−H) + 2(O=O)] − [2(C=O) + 4(O−H)].",
        ],
        explanation:
          "Bonds broken = 4(414) + 2(498) = 1656 + 996 = 2652 kJ mol⁻¹. Bonds formed = 2(804) + 4(463) = 1608 + 1852 = 3460 kJ mol⁻¹. ΔH = 2652 − 3460 = −808 kJ mol⁻¹. Counting only 1 C=O bond in CO₂ yields the −4 kJ mol⁻¹ error.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Limitations of average bond enthalpies",
        question:
          "The bond-enthalpy calculation for methane combustion gives `−808 kJ mol⁻¹`, whereas the IB Data Booklet standard enthalpy of combustion `ΔH_c⊖(CH₄)` is `−891 kJ mol⁻¹`. What is the main physical reason the Data Booklet value is noticeably **more exothermic**?",
        options: [
          "Average bond enthalpies overestimate the C=O bond strength in carbon dioxide.",
          "Methane is a liquid under standard conditions, requiring extra vaporisation energy.",
          "Standard combustion forms liquid H₂O(l), releasing extra enthalpy of condensation.",
          "Breaking O=O bonds in oxygen is exothermic under standard conditions.",
        ],
        answerIndex: 2,
        hints: [
          "What is the physical state of H₂O at 298 K in standard combustion ΔH_c⊖?",
          "Does converting 2 mol H₂O(g) → 2 mol H₂O(l) absorb or release heat?",
        ],
        explanation:
          "Bond enthalpies apply strictly to gaseous species and calculate ΔH for forming H₂O(g). Under standard conditions (298 K), water is a liquid, and condensing 2 mol H₂O(g) → 2 mol H₂O(l) releases ~88 kJ of additional exothermic enthalpy (more than accounting for the 83 kJ mol⁻¹ gap).",
      },
      {
        id: "r1-energetics-spontaneity-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Algebraic Hess's Law",
        question:
          "Given the two thermochemical equations:\n\n1. `N₂(g) + O₂(g) → 2NO(g)`   `ΔH = +180 kJ`\n2. `2NO(g) + O₂(g) → 2NO₂(g)`   `ΔH = −114 kJ`\n\nWhat is `ΔH` for `½N₂(g) + O₂(g) → NO₂(g)`?",
        options: [
          "+33 kJ mol⁻¹",
          "+66 kJ mol⁻¹",
          "+147 kJ mol⁻¹",
          "−33 kJ mol⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Add equations (1) and (2) directly so that 2NO(g) cancels out.",
          "Compare the coefficients of the summed equation with the target equation for 1 mol NO₂(g).",
        ],
        explanation:
          "Adding (1) and (2) cancels 2NO(g) to give N₂(g) + 2O₂(g) → 2NO₂(g) with ΔH = +180 + (−114) = +66 kJ. Dividing the whole equation by 2 for 1 mol NO₂(g) gives ΔH = +33 kJ mol⁻¹. Forgetting to divide by 2 gives +66 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Hess's Law with ΔH_f⊖",
        question:
          "Calculate `ΔH⊖` for the reduction of iron(III) oxide in a blast furnace: `Fe₂O₃(s) + 3CO(g) → 2Fe(s) + 3CO₂(g)`, given `ΔH_f⊖` (kJ mol⁻¹): `Fe₂O₃(s) = −824`, `CO(g) = −111`, `CO₂(g) = −394`.",
        options: [
          "+25 kJ mol⁻¹",
          "−25 kJ mol⁻¹",
          "−541 kJ mol⁻¹",
          "−2339 kJ mol⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Remember ΔH_f⊖[Fe(s)] = 0 kJ mol⁻¹ because iron is an element in its standard state.",
          "Use ΔH_r = ΣΔH_f⊖(products) − ΣΔH_f⊖(reactants), paying careful attention to stoichiometric coefficients of 3.",
        ],
        explanation:
          "ΣΔH_f⊖(products) = 2(0) + 3(−394) = −1182 kJ mol⁻¹. ΣΔH_f⊖(reactants) = −824 + 3(−111) = −1157 kJ mol⁻¹. Therefore ΔH⊖ = −1182 − (−1157) = −25 kJ mol⁻¹. Reversing products and reactants gives +25 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Hess's Law with ΔH_c⊖",
        question:
          "Calculate `ΔH⊖` for the hydrogenation of ethene, `C₂H₄(g) + H₂(g) → C₂H₆(g)`, given standard enthalpies of combustion `ΔH_c⊖` (kJ mol⁻¹): `C₂H₄(g) = −1411`, `H₂(g) = −286`, `C₂H₆(g) = −1561`.",
        options: [
          "+136 kJ mol⁻¹",
          "−3258 kJ mol⁻¹",
          "−436 kJ mol⁻¹",
          "−136 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Combustion arrows point DOWN to CO₂ + H₂O, so the order is Reactants minus Products.",
          "Evaluate (−1411 + (−286)) − (−1561).",
        ],
        explanation:
          "For combustion cycles, ΔH_r = ΣΔH_c⊖(reactants) − ΣΔH_c⊖(products) = [−1411 + (−286)] − (−1561) = −1697 + 1561 = −136 kJ mol⁻¹. Using products minus reactants mistakenly gives +136 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Specific energy of fuels",
        question:
          "Methanol (`CH₃OH`, `M = 32.0 g mol⁻¹`) has a standard enthalpy of combustion of `−726 kJ mol⁻¹`. What is the **specific energy** of methanol?",
        options: [
          "22.7 kJ g⁻¹",
          "44.1 kJ g⁻¹",
          "23.2 MJ g⁻¹",
          "0.0441 kJ g⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Specific energy is energy released per unit MASS (kJ g⁻¹).",
          "Divide |ΔH_c⊖| by the molar mass M.",
        ],
        explanation:
          "Specific energy = |ΔH_c⊖| / M = 726 / 32.0 = 22.69 ≈ 22.7 kJ g⁻¹. Inverting the ratio gives 0.0441 g kJ⁻¹, and multiplying by M gives 23 232 kJ mol⁻² g.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Specific energy vs energy density",
        question:
          "How do gaseous hydrogen (`H₂`) and liquid octane (`C₈H₁₈`) compare as transport fuels at room temperature and pressure?",
        options: [
          "Hydrogen has both a higher specific energy and a higher volumetric energy density than octane.",
          "Octane has both a higher specific energy and a higher volumetric energy density than hydrogen.",
          "Hydrogen has a higher specific energy (per kg), while octane has a higher energy density (per dm³).",
          "Octane has a higher specific energy (per kg), while hydrogen has a higher energy density (per dm³).",
        ],
        answerIndex: 2,
        hints: [
          "Think about molar mass: H₂ has M = 2.02 g mol⁻¹, making energy per gram huge!",
          "Now think about volume: H₂ is a very low-density gas, whereas octane is a dense liquid.",
        ],
        explanation:
          "Because of its tiny molar mass, hydrogen releases ~142 kJ g⁻¹ (~3× octane's ~48 kJ g⁻¹), giving superior specific energy. However, because H₂ is a low-density gas, liquid octane packs far more energy per litre (higher volumetric energy density).",
      },
      {
        id: "r1-energetics-spontaneity-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Fuel-cell half-equations",
        question:
          "In a proton-exchange membrane (**acidic**) hydrogen–oxygen fuel cell, which half-equation occurs at the **cathode**?",
        options: [
          "H₂(g) → 2H⁺(aq) + 2e⁻",
          "O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l)",
          "O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)",
          "2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻",
        ],
        answerIndex: 1,
        hints: [
          "Reduction ALWAYS occurs at the cathode (Red Cat).",
          "The electrolyte is ACIDIC (H⁺ ions), not alkaline (OH⁻ ions).",
        ],
        explanation:
          "At the cathode, oxygen is reduced by gaining electrons and reacting with H⁺ ions migrating across the acidic membrane: O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l). H₂ → 2H⁺ + 2e⁻ is anode oxidation, and the OH⁻ equation applies to an alkaline fuel cell.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "enthalpy-calorimetry",
        strategy: "Standard thermochemical conditions",
        question:
          "Which set of conditions corresponds to the **standard conditions** denoted by the Plimsoll symbol (`⊖`) in IB Chemistry thermochemistry?",
        options: [
          "273 K, 100 kPa, and 1.00 mol dm⁻³ for all aqueous solutions",
          "298 K, 101.3 kPa, and 0.100 mol dm⁻³ for all aqueous solutions",
          "273 K, 101.3 kPa, and 1.00 mol dm⁻³ for all aqueous solutions",
          "298 K, 100 kPa, and 1.00 mol dm⁻³ for all aqueous solutions",
        ],
        answerIndex: 3,
        hints: [
          "Standard thermochemical temperature is room temperature (25 °C), not the freezing point of water.",
          "IB Chemistry uses 100 kPa (1 bar) and 1.00 mol dm⁻³ for aqueous solutions.",
        ],
        explanation:
          "Standard conditions (`⊖`) in IB Chemistry are 298 K (25 °C), 100 kPa, and 1.00 mol dm⁻³ for solutions, with every substance in its standard physical state. Confusing thermochemical standard conditions with gas STP (273 K) is a frequent student trap.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "enthalpy-calorimetry",
        strategy: "Zero ΔH_f⊖ for standard-state elements",
        question:
          "Which substance has a standard enthalpy of formation, `ΔH_f⊖`, equal to **0 kJ mol⁻¹** at 298 K and 100 kPa?",
        options: [
          "Br₂(l)",
          "Br₂(g)",
          "C(s, diamond)",
          "O(g)",
        ],
        answerIndex: 0,
        hints: [
          "ΔH_f⊖ is zero ONLY for an element in its most stable physical state and allotrope at 298 K and 100 kPa.",
          "Recall which halogen is a liquid at room temperature and which carbon allotrope is the standard reference.",
        ],
        explanation:
          "Bromine exists as liquid diatomic Br₂(l) under standard conditions, so its ΔH_f⊖ is strictly 0 kJ mol⁻¹. Selecting Br₂(g), C(s, diamond), or monatomic O(g) falls into the trap of ignoring standard physical state, most stable allotrope (graphite), or diatomic molecular form (O₂(g)).",
      },
      {
        id: "r1-energetics-spontaneity-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enthalpy-calorimetry",
        strategy: "Predicting ΔT from ΔH_neut",
        question:
          "A student mixes **100.0 cm³** of `0.500 mol dm⁻³` `HNO₃(aq)` with **100.0 cm³** of `0.500 mol dm⁻³` `KOH(aq)` in an insulated cup. Given `ΔH_neut = −57.3 kJ mol⁻¹`, `c = 4.18 J g⁻¹ K⁻¹`, and density `1.00 g cm⁻³`, what temperature rise `ΔT` is expected?",
        options: [
          "1.71 °C",
          "6.85 °C",
          "3.43 °C",
          "13.7 °C",
        ],
        answerIndex: 2,
        hints: [
          "Find moles of water formed: n = 0.1000 dm³ × 0.500 mol dm⁻³, then compute heat released q = n × |ΔH_neut| in Joules.",
          "Divide q (in J) by the TOTAL mixed solution mass (200.0 g) multiplied by 4.18 J g⁻¹ K⁻¹.",
        ],
        explanation:
          "Moles of water formed n = 0.1000 × 0.500 = 0.0500 mol, releasing q = 0.0500 × 57 300 = 2865 J. Total solution mass is 100.0 + 100.0 = 200.0 g, so ΔT = 2865 / (200.0 × 4.18) = 3.43 °C. Forgetting to add both volumes and using 100.0 g gives the tempting trap 6.85 °C.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Average bond enthalpies in decomposition",
        question:
          "Estimate `ΔH` for the gaseous decomposition of hydrazine, `H₂N−NH₂(g) → N₂(g) + 2H₂(g)`, using these average bond enthalpies (`kJ mol⁻¹`): `N−N = 158`, `N−H = 391`, `N≡N = 945`, `H−H = 436`.",
        options: [
          "+95 kJ mol⁻¹",
          "+341 kJ mol⁻¹",
          "−877 kJ mol⁻¹",
          "−95 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Count all bonds in H₂N−NH₂: 1 N−N bond and 4 N−H bonds.",
          "Count all bonds formed in N₂ + 2H₂: 1 N≡N bond and 2 H−H bonds, then use Σ(broken) − Σ(formed).",
        ],
        explanation:
          "Bonds broken = 158 + 4(391) = 1722 kJ mol⁻¹. Bonds formed = 945 + 2(436) = 1817 kJ mol⁻¹. Thus ΔH = 1722 − 1817 = −95 kJ mol⁻¹. Reversing the subtraction gives +95 kJ mol⁻¹, while forgetting the coefficient 2 on H₂ wrongly gives +341 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m1-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Biofuel lifecycle carbon balance",
        question:
          "Why is bioethanol fermented from sugarcane considered closer to **carbon neutral** than petrol, yet rarely 100% carbon neutral in practice?",
        options: [
          "Bioethanol undergoes incomplete combustion producing soot instead of CO₂, while petrol forms only CO₂.",
          "Growing crops absorbs atmospheric CO₂ via photosynthesis, but farming, fertiliser production, and distillation consume fossil energy.",
          "Bioethanol releases zero CO₂ when burned inside an engine, whereas distribution tankers still emit greenhouse gases.",
          "Bioethanol has a much higher specific energy than petrol, so far less fuel mass is burnt per kilometre driven.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the carbon source of bioethanol (recent atmospheric CO₂) with fossil petrol (ancient sequestered carbon).",
          "Consider the energy inputs needed to grow, fertilise, harvest, and distil bioethanol.",
        ],
        explanation:
          "Combusting bioethanol returns CO₂ that sugarcane recently absorbed during photosynthesis, bringing it closer to carbon neutrality; however, fossil energy used in farming, fertiliser manufacture, and distillation leaves net emissions. Claiming bioethanol emits zero CO₂ on combustion is a common misconception.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M2: Mixed SL & HL — Calorimetry/Hess Mastery, Born–Haber & Entropy (15 Qs)
  // answerIndex spread: [4, 4, 3, 4]
  // ===========================================================================
  {
    id: "r1-energetics-spontaneity-m2",
    title: "MCQ Set 2 · Cycles, Born–Haber & Entropy (SL & HL)",
    level: "HL",
    questions: [
      {
        id: "r1-energetics-spontaneity-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enthalpy-calorimetry",
        strategy: "Limiting reagent in calorimetry",
        question:
          "Excess zinc powder (`2.00 g`) is added to **50.0 cm³** of **0.400 mol dm⁻³** `CuSO₄(aq)` in an insulated cup: `Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)`. The temperature rises by **20.0 °C**. Using `c = 4.18 J g⁻¹ K⁻¹` and density `1.00 g cm⁻³`, what is `ΔH`?",
        options: [
          "−137 kJ mol⁻¹",
          "−209 kJ mol⁻¹",
          "+209 kJ mol⁻¹",
          "−418 kJ mol⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Zinc is in EXCESS — so which substance determines n?",
          "Compute q = 50.0 × 4.18 × 20.0 (in kJ) and divide by n(CuSO₄) = 0.0500 × 0.400.",
        ],
        explanation:
          "n(CuSO₄) = 0.0500 × 0.400 = 0.0200 mol (limiting). Heat absorbed by the 50.0 g aqueous solution: q = 50.0 × 4.18 × 20.0 = 4180 J = 4.18 kJ. Exothermic rise gives ΔH = −4.18 / 0.0200 = −209 kJ mol⁻¹. Dividing by moles of excess Zn (0.0306 mol) wrongly gives −137 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "enthalpy-calorimetry",
        strategy: "Proportional scaling in calorimetry",
        question:
          "A student mixes **25 cm³** of `1.0 mol dm⁻³` HCl with **25 cm³** of `1.0 mol dm⁻³` NaOH and measures a temperature rise `ΔT` and molar enthalpy `ΔH_neut`. The experiment is repeated using **50 cm³** of `1.0 mol dm⁻³` HCl and **50 cm³** of `1.0 mol dm⁻³` NaOH. Assuming zero heat loss, how do `ΔT` and `ΔH_neut` change?",
        options: [
          "Both ΔT and ΔH_neut double.",
          "ΔT doubles, while ΔH_neut remains unchanged.",
          "ΔT remains unchanged, while ΔH_neut doubles.",
          "Both ΔT and ΔH_neut remain unchanged.",
        ],
        answerIndex: 3,
        hints: [
          "Doubling both volumes doubles the moles reacting (and thus doubles q), AND also doubles the mass of water being heated (m).",
          "Check ΔT = q / (mc) when both q and m double!",
        ],
        explanation:
          "Doubling both reactant volumes doubles both the heat released q and the total solution mass m. Therefore ΔT = q/(mc) stays identical, and ΔH_neut = −q/n (an intensive molar quantity) is also unchanged.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Reverse bond enthalpy algebra",
        question:
          "For `N₂(g) + 3H₂(g) → 2NH₃(g)`, `ΔH = −93 kJ mol⁻¹`. Given bond enthalpies `N≡N = 945 kJ mol⁻¹` and `H−H = 436 kJ mol⁻¹`, what is the average `N−H` bond enthalpy?",
        options: [
          "391 kJ mol⁻¹",
          "360 kJ mol⁻¹",
          "782 kJ mol⁻¹",
          "1173 kJ mol⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "How many N−H bonds are formed in 2NH₃(g)? Six!",
          "Set −93 = [945 + 3(436)] − 6·E(N−H) and solve carefully for E(N−H).",
        ],
        explanation:
          "Bonds broken = 945 + 3(436) = 2253 kJ mol⁻¹. Setting −93 = 2253 − 6·E(N−H) gives 6·E(N−H) = 2253 + 93 = 2346, so E(N−H) = 2346 / 6 = 391 kJ mol⁻¹. Subtracting 93 instead of adding gives 360 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Finding ΔH_f⊖ from ΔH_c⊖",
        question:
          "Calculate `ΔH_f⊖` of propane, `3C(s) + 4H₂(g) → C₃H₈(g)`, given `ΔH_c⊖` (kJ mol⁻¹): `C(s) = −394`, `H₂(g) = −286`, `C₃H₈(g) = −2219`.",
        options: [
          "+107 kJ mol⁻¹",
          "−1539 kJ mol⁻¹",
          "−107 kJ mol⁻¹",
          "−4545 kJ mol⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "Use the combustion cycle: ΔH_r = ΣΔH_c⊖(reactants) − ΣΔH_c⊖(products).",
          "Compute [3(−394) + 4(−286)] − (−2219).",
        ],
        explanation:
          "ΣΔH_c⊖(reactants) = 3(−394) + 4(−286) = −1182 − 1144 = −2326 kJ mol⁻¹. Subtracting ΔH_c⊖(C₃H₈) gives ΔH_f⊖ = −2326 − (−2219) = −107 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Fuel H : C ratio and CO₂ intensity",
        question:
          "Why does burning natural gas (mainly `CH₄`) emit **less CO₂ per kilojoule of energy released** than burning coal (mostly carbon)?",
        options: [
          "Natural gas burns by incomplete combustion, converting less carbon to CO₂.",
          "Coal has a higher specific energy than methane, requiring more oxygen per mole.",
          "Methane has weaker C=O bonds in its products than coal combustion produces.",
          "Methane has a higher H : C ratio, so a large share of energy comes from forming H₂O.",
        ],
        answerIndex: 3,
        hints: [
          "Compare the products of burning C(s) vs CH₄(g).",
          "Forming 2 moles of H₂O per mole of CO₂ releases substantial heat without adding extra carbon.",
        ],
        explanation:
          "Because CH₄ has a 4 : 1 H : C ratio, burning it forms 2 mol H₂O for every 1 mol CO₂, supplying a large share of exothermic bond formation from O−H bonds without emitting additional CO₂.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Volumetric energy density",
        question:
          "Liquid ethanol (`C₂H₅OH`, `M = 46.1 g mol⁻¹`, density `ρ = 0.789 g cm⁻³`) has `ΔH_c⊖ = −1367 kJ mol⁻¹`. What is the **energy density** of ethanol in `kJ cm⁻³`?",
        options: [
          "29.7 kJ cm⁻³",
          "23.4 kJ cm⁻³",
          "37.6 kJ cm⁻³",
          "1079 kJ cm⁻³",
        ],
        answerIndex: 1,
        hints: [
          "First find specific energy = |ΔH_c⊖| / M (in kJ g⁻¹).",
          "Multiply specific energy (kJ g⁻¹) by density (g cm⁻³) so grams cancel cleanly to give kJ cm⁻³.",
        ],
        explanation:
          "Specific energy = 1367 / 46.1 = 29.65 kJ g⁻¹. Multiplying by density 0.789 g cm⁻³ gives energy density = 29.65 × 0.789 = 23.4 kJ cm⁻³. Dividing by density wrongly gives 37.6 kJ cm⁻³.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "born-haber-solution-hl",
        strategy: "IB lattice enthalpy definition",
        question:
          "Which equation correctly represents the **lattice enthalpy**, `ΔH_lat⊖`, of magnesium chloride according to the **IB Chemistry Data Booklet convention**?",
        options: [
          "MgCl₂(s) → Mg²⁺(g) + 2Cl⁻(g)",
          "Mg²⁺(g) + 2Cl⁻(g) → MgCl₂(s)",
          "MgCl₂(s) → Mg(s) + Cl₂(g)",
          "MgCl₂(s) → Mg²⁺(aq) + 2Cl⁻(aq)",
        ],
        answerIndex: 0,
        hints: [
          "In IB Chemistry, lattice enthalpy is always ENDOTHERMIC (+): separating 1 mole of solid crystal into gaseous ions.",
          "Check both the direction of the arrow and the `(g)` state symbols on the ions.",
        ],
        explanation:
          "The IB Data Booklet defines lattice enthalpy as the endothermic dissociation of 1 mole of solid ionic compound into its isolated gaseous ions: MgCl₂(s) → Mg²⁺(g) + 2Cl⁻(g), ΔH_lat⊖ > 0. Separating into aqueous ions is enthalpy of solution, not lattice enthalpy.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "born-haber-solution-hl",
        strategy: "Signs of Born–Haber steps",
        question:
          "Which step in the Born–Haber cycle for magnesium oxide (`MgO`) is **exothermic** (`ΔH < 0`)?",
        options: [
          "Mg(s) → Mg(g)",
          "O⁻(g) + e⁻ → O²⁻(g)",
          "O(g) + e⁻ → O⁻(g)",
          "Mg⁺(g) → Mg²⁺(g) + e⁻",
        ],
        answerIndex: 2,
        hints: [
          "Atomisation and ionisation energies always require energy input (+).",
          "Compare adding an electron to a neutral O atom versus forcing a second electron onto a negatively charged O⁻ ion.",
        ],
        explanation:
          "The first electron affinity of oxygen, O(g) + e⁻ → O⁻(g) (−141 kJ mol⁻¹), is exothermic because the incoming electron is attracted to the oxygen nucleus. By contrast, the second electron affinity O⁻(g) + e⁻ → O²⁻(g) is endothermic (+753 kJ mol⁻¹) due to electron–electron repulsion.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "born-haber-solution-hl",
        strategy: "Coulomb's law for lattice enthalpy",
        question:
          "Which sequence arranges the ionic compounds in order of **increasing** lattice enthalpy (`ΔH_lat⊖`, smallest to largest)?",
        options: [
          "KBr < NaCl < MgO",
          "MgO < NaCl < KBr",
          "NaCl < KBr < MgO",
          "KBr < MgO < NaCl",
        ],
        answerIndex: 0,
        hints: [
          "Lattice enthalpy increases with ionic charge product (q₊ × q₋) and decreases as ionic radii increase.",
          "Compare K⁺/Br⁻ (larger 1+/1− ions), Na⁺/Cl⁻ (smaller 1+/1− ions), and Mg²⁺/O²⁻ (small 2+/2− ions).",
        ],
        explanation:
          "K⁺ and Br⁻ are larger than Na⁺ and Cl⁻, so KBr (+691 kJ mol⁻¹) has a smaller ΔH_lat⊖ than NaCl (+790 kJ mol⁻¹). MgO has doubly charged, small Mg²⁺ and O²⁻ ions, giving an enormous lattice enthalpy (+3791 kJ mol⁻¹).",
      },
      {
        id: "r1-energetics-spontaneity-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "born-haber-solution-hl",
        strategy: "Charge density & hydration enthalpy",
        question:
          "The standard enthalpy of hydration of `Mg²⁺(g)` (`−1963 kJ mol⁻¹`) is much more exothermic than that of `Na⁺(g)` (`−424 kJ mol⁻¹`). Why?",
        options: [
          "Mg²⁺ has a larger ionic radius, allowing more water molecules to fit around it.",
          "Mg²⁺ forms covalent bonds with water molecules whereas Na⁺ forms hydrogen bonds.",
          "Mg²⁺ has a lower charge density, reducing repulsion between surrounding water dipoles.",
          "Mg²⁺ has a higher charge and smaller ionic radius, creating stronger ion–dipole attractions.",
        ],
        answerIndex: 3,
        hints: [
          "Mg²⁺ and Na⁺ are isoelectronic, yet Mg²⁺ has 12 protons versus 11 for Na⁺.",
          "How do higher charge (+2 vs +1) and smaller radius affect electrostatic ion–dipole attraction to δ⁻ oxygen atoms of water?",
        ],
        explanation:
          "Mg²⁺ has twice the positive charge and a smaller ionic radius than Na⁺, giving it a much higher charge density and far stronger electrostatic ion–dipole attractions with the δ⁻ oxygen lone pairs of water molecules.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "born-haber-solution-hl",
        strategy: "MX Born–Haber calculation",
        question:
          "Calculate the lattice enthalpy `ΔH_lat⊖` (IB endothermic dissociation convention) of `KF(s)` using these data (kJ mol⁻¹): `ΔH_f⊖(KF) = −569`, `ΔH_at⊖(K) = +89`, `IE₁(K) = +419`, `ΔH_at⊖(½F₂) = +79`, `EA₁(F) = −328`.",
        options: [
          "+310 kJ mol⁻¹",
          "+828 kJ mol⁻¹",
          "+1484 kJ mol⁻¹",
          "−828 kJ mol⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Write the Hess equation: ΔH_f⊖ = ΔH_at(K) + IE₁(K) + ΔH_at(F) + EA₁(F) − ΔH_lat⊖.",
          "Rearrange: ΔH_lat⊖ = (89 + 419 + 79 − 328) − (−569).",
        ],
        explanation:
          "Sum of atomic steps = 89 + 419 + 79 + (−328) = +259 kJ mol⁻¹. Since ΔH_f⊖ = +259 − ΔH_lat⊖, we get ΔH_lat⊖ = +259 − (−569) = +828 kJ mol⁻¹. Adding +328 instead of −328 produces +1484 kJ mol⁻¹, and flipping the sign of ΔH_f⊖ gives −310 / +310 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "born-haber-solution-hl",
        strategy: "Enthalpy of solution cycle",
        question:
          "Given `ΔH_lat⊖(NaI) = +700 kJ mol⁻¹`, `ΔH_hyd⊖(Na⁺) = −424 kJ mol⁻¹`, and `ΔH_hyd⊖(I⁻) = −293 kJ mol⁻¹`, what is the standard enthalpy of solution `ΔH_sol⊖` of sodium iodide?",
        options: [
          "−17 kJ mol⁻¹",
          "+17 kJ mol⁻¹",
          "+1417 kJ mol⁻¹",
          "−1417 kJ mol⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Use ΔH_sol⊖ = ΔH_lat⊖ + ΣΔH_hyd⊖ (IB endothermic ΔH_lat⊖ > 0).",
          "Sum +700 + (−424) + (−293).",
        ],
        explanation:
          "Breaking the NaI lattice absorbs +700 kJ mol⁻¹, while hydrating Na⁺ and I⁻ releases −424 + (−293) = −717 kJ mol⁻¹. Thus ΔH_sol⊖ = +700 − 717 = −17 kJ mol⁻¹ (slightly exothermic).",
      },
      {
        id: "r1-energetics-spontaneity-m2-q13",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Predicting ΔS from Δn_gas",
        question:
          "Which reaction is predicted to have a **negative** standard entropy change (`ΔS⊖ < 0`)?",
        options: [
          "CaCO₃(s) → CaO(s) + CO₂(g)",
          "2H₂O₂(l) → 2H₂O(l) + O₂(g)",
          "C(s) + H₂O(g) → CO(g) + H₂(g)",
          "2SO₂(g) + O₂(g) → 2SO₃(g)",
        ],
        answerIndex: 3,
        hints: [
          "Count the change in moles of GAS (Δn_gas = n_gas(products) − n_gas(reactants)) for each reaction.",
          "A decrease in moles of gas corresponds to fewer microstates and ΔS⊖ < 0.",
        ],
        explanation:
          "In 2SO₂(g) + O₂(g) → 2SO₃(g), 3 moles of gas combine into 2 moles of gas (Δn_gas = −1), decreasing disorder so ΔS⊖ < 0. The other three reactions all have Δn_gas = +1 and therefore ΔS⊖ > 0.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Absolute molar entropy trends",
        question:
          "Which list orders the substances in **increasing** standard molar entropy (`S⊖`) at 298 K?",
        options: [
          "H₂O(l) < C(s, diamond) < CH₄(g) < C₃H₈(g)",
          "C(s, diamond) < H₂O(l) < CH₄(g) < C₃H₈(g)",
          "C(s, diamond) < H₂O(l) < C₃H₈(g) < CH₄(g)",
          "C₃H₈(g) < CH₄(g) < H₂O(l) < C(s, diamond)",
        ],
        answerIndex: 1,
        hints: [
          "Physical state comes first: solid < liquid < gas.",
          "Between two gases, a larger, more complex molecule has more vibrational/rotational states and thus higher S⊖.",
        ],
        explanation:
          "Rigid covalent network diamond (2.4 J K⁻¹ mol⁻¹) has the lowest entropy, followed by liquid water (70 J K⁻¹ mol⁻¹), then gaseous methane (186 J K⁻¹ mol⁻¹), and larger gaseous propane (270 J K⁻¹ mol⁻¹) has the highest.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Computing ΔS⊖ = ΣS⊖(P) − ΣS⊖(R)",
        question:
          "Calculate `ΔS⊖` for `2H₂(g) + O₂(g) → 2H₂O(l)` at 298 K given standard molar entropies `S⊖` (`J K⁻¹ mol⁻¹`): `H₂(g) = 131`, `O₂(g) = 205`, `H₂O(l) = 70`.",
        options: [
          "+327 J K⁻¹ mol⁻¹",
          "−266 J K⁻¹ mol⁻¹",
          "−327 J K⁻¹ mol⁻¹",
          "−196 J K⁻¹ mol⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "Remember that elements like H₂(g) and O₂(g) do NOT have S⊖ = 0!",
          "Use ΔS⊖ = 2·S⊖(H₂O) − [2·S⊖(H₂) + S⊖(O₂)].",
        ],
        explanation:
          "ΔS⊖ = 2(70) − [2(131) + 205] = 140 − (262 + 205) = 140 − 467 = −327 J K⁻¹ mol⁻¹. Three moles of gas condensing into liquid water causes a large negative entropy change.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Hess's Law allotrope conversion",
        question:
          "Given the standard enthalpies of combustion `C(s, graphite) + O₂(g) → CO₂(g)` (`ΔH = −394 kJ mol⁻¹`) and `C(s, diamond) + O₂(g) → CO₂(g)` (`ΔH = −396 kJ mol⁻¹`), what is `ΔH` for `C(s, graphite) → C(s, diamond)` and which allotrope is more energetically stable?",
        options: [
          "−2 kJ mol⁻¹; diamond is more energetically stable than graphite.",
          "+2 kJ mol⁻¹; diamond is more energetically stable than graphite.",
          "+2 kJ mol⁻¹; graphite is more energetically stable than diamond.",
          "−2 kJ mol⁻¹; graphite is more energetically stable than diamond.",
        ],
        answerIndex: 2,
        hints: [
          "Use the combustion cycle: ΔH_r = ΔH_c⊖(reactant) − ΔH_c⊖(product) = (−394) − (−396).",
          "Lower enthalpy corresponds to greater energetic stability.",
        ],
        explanation:
          "Using ΔH_r = ΔH_c⊖(graphite) − ΔH_c⊖(diamond) = −394 − (−396) = +2 kJ mol⁻¹. Because the conversion is endothermic, graphite lies lower in enthalpy than diamond and is more energetically stable. Using products minus reactants gives the −2 kJ mol⁻¹ trap.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "born-haber-solution-hl",
        strategy: "Liquid-state halogen atomisation in Born–Haber",
        question:
          "In a Born–Haber cycle for magnesium bromide, `MgBr₂(s)`, bromine starts as liquid `Br₂(l)` under standard conditions. Which expression gives the enthalpy change for `Br₂(l) → 2Br(g)`?",
        options: [
          "ΔH_vap⊖(Br₂) + E(Br−Br)",
          "ΔH_vap⊖(Br₂) + 2 × E(Br−Br)",
          "½ΔH_vap⊖(Br₂) + E(Br−Br)",
          "E(Br−Br) − ΔH_vap⊖(Br₂)",
        ],
        answerIndex: 0,
        hints: [
          "First vaporise 1 mole of liquid Br₂(l) into 1 mole of gaseous Br₂(g).",
          "Next break 1 mole of Br−Br bonds in Br₂(g) — notice that already produces 2 moles of Br(g) atoms!",
        ],
        explanation:
          "Converting 1 mol Br₂(l) to 2 mol Br(g) requires vaporising 1 mol of liquid bromine (+ΔH_vap⊖(Br₂)) followed by breaking 1 mol of gaseous Br−Br bonds (+E(Br−Br)). Multiplying E(Br−Br) by 2 is the classic double-counting error since breaking one Br−Br bond already yields two Br atoms.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "born-haber-solution-hl",
        strategy: "Enthalpy of solution balance",
        question:
          "Calculate the standard enthalpy of solution `ΔH_sol⊖` of lithium fluoride, `LiF(s)`, given `ΔH_lat⊖(LiF) = +1049 kJ mol⁻¹` (IB endothermic convention), `ΔH_hyd⊖(Li⁺) = −538 kJ mol⁻¹`, and `ΔH_hyd⊖(F⁻) = −506 kJ mol⁻¹`.",
        options: [
          "−5 kJ mol⁻¹",
          "+511 kJ mol⁻¹",
          "+2093 kJ mol⁻¹",
          "+5 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Apply ΔH_sol⊖ = ΔH_lat⊖ + ΔH_hyd⊖(Li⁺) + ΔH_hyd⊖(F⁻).",
          "Sum +1049 + (−538) + (−506) carefully, paying attention to the final sign.",
        ],
        explanation:
          "ΔH_sol⊖ = +1049 + (−538) + (−506) = 1049 − 1044 = +5 kJ mol⁻¹ (slightly endothermic). Taking ΔH_lat⊖ away from the size of ΣΔH_hyd⊖ (1044 − 1049) wrongly gives −5 kJ mol⁻¹, while summing magnitudes ignores the exothermic negative sign of hydration and gives +2093 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Absolute molar entropy properties",
        question:
          "Which statement about **standard molar entropy**, `S⊖`, at 298 K is **correct**?",
        options: [
          "S⊖ equals 0 J K⁻¹ mol⁻¹ for every pure element in its standard state at 298 K.",
          "S⊖ is reported in kJ K⁻¹ mol⁻¹ so it matches the energy units of ΔH⊖ directly.",
          "S⊖ is positive for all elements and compounds at 298 K, reaching zero only for a perfect crystal at 0 K.",
          "S⊖ decreases when a crystalline solid melts into a liquid because intermolecular attractions weaken.",
        ],
        answerIndex: 2,
        hints: [
          "Do not confuse absolute entropy S⊖ with ΔH_f⊖ or ΔG_f⊖!",
          "At 298 K, particles in every element and compound possess thermal motion and accessible microstates.",
        ],
        explanation:
          "Unlike ΔH_f⊖ and ΔG_f⊖, absolute entropy S⊖ is strictly positive for all elements and compounds at 298 K (and measured in J K⁻¹ mol⁻¹), reaching zero only for a perfect crystal at 0 K. Assuming S⊖ = 0 for elements in their standard states is a classic HL exam trap.",
      },
      {
        id: "r1-energetics-spontaneity-m2-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Stoichiometric ΔS⊖ calculation",
        question:
          "Calculate `ΔS⊖` for `2NaHCO₃(s) → Na₂CO₃(s) + H₂O(g) + CO₂(g)` given `S⊖` (`J K⁻¹ mol⁻¹`): `NaHCO₃(s) = 102`, `Na₂CO₃(s) = 135`, `H₂O(g) = 189`, `CO₂(g) = 214`.",
        options: [
          "+436 J K⁻¹ mol⁻¹",
          "+334 J K⁻¹ mol⁻¹",
          "−334 J K⁻¹ mol⁻¹",
          "+199 J K⁻¹ mol⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Use ΔS⊖ = ΣS⊖(products) − ΣS⊖(reactants), remembering the coefficient of 2 on NaHCO₃(s).",
          "Include solid substances too — solids still have positive S⊖ values at 298 K!",
        ],
        explanation:
          "ΣS⊖(products) = 135 + 189 + 214 = 538 J K⁻¹ mol⁻¹ and ΣS⊖(reactants) = 2(102) = 204 J K⁻¹ mol⁻¹, giving ΔS⊖ = 538 − 204 = +334 J K⁻¹ mol⁻¹. Forgetting the coefficient 2 on NaHCO₃ yields +436 J K⁻¹ mol⁻¹, while omitting solid Na₂CO₃ wrongly yields +199 J K⁻¹ mol⁻¹.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M3: HL Mastery — Born–Haber Stoichiometry, Polarization & Gibbs (15 Qs)
  // answerIndex spread: [3, 4, 4, 4]
  // ===========================================================================
  {
    id: "r1-energetics-spontaneity-m3",
    title: "MCQ Set 3 · Born–Haber Mastery, Entropy & Gibbs (HL)",
    level: "HL",
    questions: [
      {
        id: "r1-energetics-spontaneity-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "born-haber-solution-hl",
        strategy: "MX₂ Born–Haber stoichiometry",
        question:
          "Calculate `ΔH_lat⊖` (IB endothermic dissociation convention) of `CaCl₂(s)` given (kJ mol⁻¹): `ΔH_f⊖(CaCl₂) = −796`, `ΔH_at⊖(Ca) = +178`, `IE₁(Ca) = +590`, `IE₂(Ca) = +1145`, `E(Cl−Cl) = +242`, `EA₁(Cl) = −349`.",
        options: [
          "+2602 kJ mol⁻¹",
          "+2495 kJ mol⁻¹",
          "+661 kJ mol⁻¹",
          "+2253 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Breaking 1 mol of Cl−Cl bonds in Cl₂(g) already makes 2 mol of Cl(g) atoms — do NOT double E(Cl−Cl)!",
          "Do multiply EA₁(Cl) by 2 because 2 mol of Cl⁻(g) ions are formed.",
        ],
        explanation:
          "Gaseous-ion sum = 178 + 590 + 1145 + 242 + 2(−349) = 2155 − 698 = +1457 kJ mol⁻¹. Then ΔH_lat⊖ = +1457 − (−796) = +2253 kJ mol⁻¹. Forgetting to double EA₁(Cl) gives +2602 kJ mol⁻¹, and mistakenly doubling E(Cl−Cl) gives +2495 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "born-haber-solution-hl",
        strategy: "Experimental vs theoretical lattice enthalpy",
        question:
          "For silver iodide (`AgI`), the experimental Born–Haber lattice enthalpy is `+889 kJ mol⁻¹`, while the theoretical value calculated from the purely ionic model is `+808 kJ mol⁻¹`. What does this `+81 kJ mol⁻¹` difference demonstrate?",
        options: [
          "The bonding in AgI is weaker than predicted because Ag⁺ and I⁻ ions are too far apart.",
          "Ag⁺ polarises the large I⁻ electron cloud, introducing significant covalent character.",
          "I⁻ polarises the small Ag⁺ electron cloud, reducing the electrostatic lattice attraction.",
          "The theoretical ionic model ignores the exothermic hydration enthalpy of Ag⁺ and I⁻.",
        ],
        answerIndex: 1,
        hints: [
          "The experimental lattice is STRONGER (+889 > +808) than pure electrostatic point charges predict.",
          "Which ion polarises which? Cations distort the diffuse electron clouds of large anions.",
        ],
        explanation:
          "When experimental ΔH_lat⊖ substantially exceeds the theoretical pure-ionic value, the extra lattice strength arises from covalent character caused by the polarising cation (Ag⁺) distorting the large, easily polarised electron cloud of the anion (I⁻).",
      },
      {
        id: "r1-energetics-spontaneity-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "born-haber-solution-hl",
        strategy: "Rearranging MX₂ solution cycle",
        question:
          "Calcium fluoride (`CaF₂`) has `ΔH_lat⊖ = +2651 kJ mol⁻¹`, `ΔH_sol⊖ = +13 kJ mol⁻¹`, and `ΔH_hyd⊖(Ca²⁺) = −1616 kJ mol⁻¹`. What is `ΔH_hyd⊖(F⁻)`?",
        options: [
          "−1022 kJ mol⁻¹",
          "−524 kJ mol⁻¹",
          "−511 kJ mol⁻¹",
          "+511 kJ mol⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "Write the full solution equation including stoichiometry: ΔH_sol⊖ = ΔH_lat⊖ + ΔH_hyd⊖(Ca²⁺) + 2·ΔH_hyd⊖(F⁻).",
          "Solve 13 = 2651 − 1616 + 2·ΔH_hyd⊖(F⁻) and remember to divide by 2 at the end!",
        ],
        explanation:
          "Substituting into ΔH_sol⊖ = ΔH_lat⊖ + ΔH_hyd⊖(Ca²⁺) + 2·ΔH_hyd⊖(F⁻) gives 13 = 1035 + 2·ΔH_hyd⊖(F⁻), so 2·ΔH_hyd⊖(F⁻) = −1022 and ΔH_hyd⊖(F⁻) = −511 kJ mol⁻¹. Forgetting the factor of 2 gives −1022 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "born-haber-solution-hl",
        strategy: "Pure ionic agreement",
        question:
          "Why does the experimental Born–Haber lattice enthalpy of `NaF` (`+930 kJ mol⁻¹`) agree closely with its theoretical ionic value (`+915 kJ mol⁻¹`), unlike `AgI`?",
        options: [
          "Na⁺ has low polarising power and F⁻ is small and tightly held, giving almost pure ionic bonding.",
          "Na⁺ and F⁻ have identical ionic radii, cancelling all covalent orbital overlap in the crystal.",
          "Fluorine has a smaller electronegativity than iodine, preventing distortion of the anion cloud.",
          "NaF has a smaller lattice enthalpy than AgI, so percentage errors are naturally reduced.",
        ],
        answerIndex: 0,
        hints: [
          "Covalent character requires a strongly polarising cation AND a large, easily distorted anion.",
          "Check the polarising power of a 1+ noble-gas-core cation (Na⁺) and the polarisability of the tiny F⁻ ion.",
        ],
        explanation:
          "Na⁺ has only a +1 charge with a noble-gas core (low polarising power), and F⁻ is very small with tightly held valence electrons (very low polarisability). Consequently, NaF has negligible covalent character and fits the purely ionic point-charge model closely.",
      },
      {
        id: "r1-energetics-spontaneity-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "born-haber-solution-hl",
        strategy: "M₂X Born–Haber stoichiometry",
        question:
          "Which expression gives `ΔH_lat⊖` (IB endothermic dissociation convention) of sodium oxide, `Na₂O(s)`, using standard atomisation enthalpies `ΔH_at⊖(Na)` and `ΔH_at⊖(½O₂)`?",
        options: [
          "ΔH_at⊖(Na) + IE₁(Na) + ΔH_at⊖(½O₂) + EA₁(O) + EA₂(O) − ΔH_f⊖(Na₂O)",
          "2ΔH_at⊖(Na) + 2IE₁(Na) + 2ΔH_at⊖(½O₂) + EA₁(O) + EA₂(O) − ΔH_f⊖(Na₂O)",
          "2ΔH_at⊖(Na) + 2IE₁(Na) + ΔH_at⊖(½O₂) + EA₁(O) + EA₂(O) − ΔH_f⊖(Na₂O)",
          "2ΔH_at⊖(Na) + 2IE₁(Na) + ΔH_at⊖(½O₂) + EA₁(O) + EA₂(O) + ΔH_f⊖(Na₂O)",
        ],
        answerIndex: 2,
        hints: [
          "Write the formation equation first: 2Na(s) + ½O₂(g) → Na₂O(s).",
          "Count how many moles of Na⁺(g) (2) and O²⁻(g) (1) are formed, and check the sign of ΔH_f⊖ when solving for ΔH_lat⊖.",
        ],
        explanation:
          "Forming 2Na⁺(g) + O²⁻(g) from 2Na(s) + ½O₂(g) takes 2ΔH_at⊖(Na) + 2IE₁(Na) + 1ΔH_at⊖(½O₂) + EA₁(O) + EA₂(O). Since ΔH_f⊖ = (gaseous ion sum) − ΔH_lat⊖, rearranging subtracts ΔH_f⊖(Na₂O).",
      },
      {
        id: "r1-energetics-spontaneity-m3-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Gibbs unit conversion J → kJ",
        question:
          "A reaction has `ΔH⊖ = −120 kJ mol⁻¹` and `ΔS⊖ = −200 J K⁻¹ mol⁻¹`. What is `ΔG⊖` at **298 K**?",
        options: [
          "−179.6 kJ mol⁻¹",
          "+59 480 kJ mol⁻¹",
          "−60.4 J mol⁻¹",
          "−60.4 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Convert ΔS⊖ from J K⁻¹ mol⁻¹ to kJ K⁻¹ mol⁻¹ by dividing by 1000: −0.200 kJ K⁻¹ mol⁻¹.",
          "Watch the double negative in ΔG⊖ = −120 − 298(−0.200)!",
        ],
        explanation:
          "Converting ΔS⊖ = −0.200 kJ K⁻¹ mol⁻¹ gives ΔG⊖ = −120 − (298 × −0.200) = −120 + 59.6 = −60.4 kJ mol⁻¹. Missing the double negative yields −179.6 kJ mol⁻¹, and forgetting ÷ 1000 yields +59 480 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Celsius-to-Kelvin and ΔG sign",
        question:
          "For a reaction with `ΔH⊖ = +95.0 kJ mol⁻¹` and `ΔS⊖ = +250 J K⁻¹ mol⁻¹`, calculate `ΔG` at **127 °C** (assuming `ΔH` and `ΔS` are constant with temperature) and state whether it is spontaneous.",
        options: [
          "+63.3 kJ mol⁻¹, non-spontaneous",
          "−5.0 kJ mol⁻¹, spontaneous",
          "+5.0 kJ mol⁻¹, non-spontaneous",
          "−195 kJ mol⁻¹, spontaneous",
        ],
        answerIndex: 1,
        hints: [
          "Always convert °C to Kelvin first: T = 127 + 273 = 400 K.",
          "Convert ΔS = +0.250 kJ K⁻¹ mol⁻¹, then compute 95.0 − 400(0.250).",
        ],
        explanation:
          "T = 127 + 273 = 400 K and ΔS = +0.250 kJ K⁻¹ mol⁻¹. Hence ΔG = +95.0 − (400 × 0.250) = 95.0 − 100.0 = −5.0 kJ mol⁻¹. Because ΔG < 0, the reaction is spontaneous at 127 °C. Using T = 127 without adding 273 gives +63.3 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Crossover temperature T = ΔH/ΔS",
        question:
          "The reaction of carbon with steam, `C(s) + H₂O(g) → CO(g) + H₂(g)`, has `ΔH⊖ = +131 kJ mol⁻¹` and `ΔS⊖ = +134 J K⁻¹ mol⁻¹`. Above what minimum temperature (in K) does this reaction become spontaneous?",
        options: [
          "978 K",
          "0.978 K",
          "1023 K",
          "705 K",
        ],
        answerIndex: 0,
        hints: [
          "Set ΔG = ΔH − TΔS = 0 to solve for T = ΔH / ΔS.",
          "Ensure both ΔH and ΔS use the same energy unit: 131 kJ mol⁻¹ / 0.134 kJ K⁻¹ mol⁻¹.",
        ],
        explanation:
          "At the crossover temperature, ΔG = 0 ⇒ T = ΔH / ΔS = 131 / 0.134 = 977.6 ≈ 978 K. Forgetting to convert J to kJ produces 0.978 K, and inverting the ratio (134 / 131 = 1.023) then multiplying by 1000 gives 1023 K.",
      },
      {
        id: "r1-energetics-spontaneity-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Four Gibbs spontaneity regimes",
        question:
          "A chemical reaction is exothermic (`ΔH⊖ < 0`) and causes a decrease in entropy (`ΔS⊖ < 0`). Under what temperature conditions is the reaction thermodynamically spontaneous?",
        options: [
          "At all temperatures, because ΔH⊖ is negative.",
          "Never spontaneous at any temperature, because ΔS⊖ is negative.",
          "Only at high temperatures, when |TΔS⊖| exceeds |ΔH⊖|.",
          "Only at low temperatures, when |ΔH⊖| exceeds |TΔS⊖|.",
        ],
        answerIndex: 3,
        hints: [
          "Check the sign of −TΔS⊖ when ΔS⊖ < 0: a minus times a minus is POSITIVE!",
          "For ΔG = (negative) + (positive) to stay negative, does T need to be small or large?",
        ],
        explanation:
          "With ΔH⊖ < 0 and ΔS⊖ < 0, the −TΔS⊖ term is positive and grows linearly with T. Thus ΔG⊖ < 0 only at low temperatures (below T = ΔH⊖/ΔS⊖) where the negative enthalpy term outweighs the unfavourable positive −TΔS⊖ term.",
      },
      {
        id: "r1-energetics-spontaneity-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Reading ΔH and ΔS from ΔG vs T graph",
        question:
          "The graph below plots `ΔG` (`kJ mol⁻¹`) against temperature `T` (`K`) for a reversible reaction. What are `ΔH⊖` and `ΔS⊖` for this reaction?",
        diagram:
          `<svg viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linear graph of delta G versus temperature T starting at plus 80 kJ per mole at 0 K and crossing zero at 500 K" style="width:100%;max-width:420px;height:auto;display:block;margin:0 auto">` +
          `<rect x="0" y="0" width="420" height="210" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>` +
          `<line x1="68" y1="186" x2="68" y2="20" stroke="#334155" stroke-width="1.8"/>` +
          `<line x1="68" y1="116" x2="388" y2="116" stroke="#334155" stroke-width="1.8"/>` +
          `<text x="20" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 20 106)">ΔG (kJ mol⁻¹)</text>` +
          `<text x="382" y="135" text-anchor="end" font-size="11" font-weight="700" fill="#334155">T (K)</text>` +
          `<line x1="63" y1="44" x2="73" y2="44" stroke="#334155" stroke-width="1.5"/>` +
          `<text x="58" y="48" text-anchor="end" font-size="10.5" font-weight="700" fill="#0f172a">+80</text>` +
          `<text x="58" y="120" text-anchor="end" font-size="10.5" fill="#475569">0</text>` +
          `<line x1="268" y1="111" x2="268" y2="121" stroke="#334155" stroke-width="1.5"/>` +
          `<text x="268" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">500</text>` +
          `<line x1="68" y1="44" x2="368" y2="152" stroke="#2563eb" stroke-width="2.8"/>` +
          `<circle cx="68" cy="44" r="4" fill="#2563eb"/>` +
          `<circle cx="268" cy="116" r="4" fill="#dc2626"/>` +
          `<text x="355" y="170" text-anchor="end" font-size="10.5" font-weight="700" fill="#047857">Spontaneous (ΔG &lt; 0)</text>` +
          `</svg>`,
        options: [
          "ΔH⊖ = +80 kJ mol⁻¹ and ΔS⊖ = −160 J K⁻¹ mol⁻¹",
          "ΔH⊖ = −80 kJ mol⁻¹ and ΔS⊖ = +160 J K⁻¹ mol⁻¹",
          "ΔH⊖ = +80 kJ mol⁻¹ and ΔS⊖ = +160 J K⁻¹ mol⁻¹",
          "ΔH⊖ = +80 kJ mol⁻¹ and ΔS⊖ = +0.160 J K⁻¹ mol⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "Compare ΔG = ΔH − TΔS to y = c + m x: what do the y-intercept and gradient equal?",
          "Gradient = (0 − 80) / (500 − 0) = −0.160 kJ K⁻¹ mol⁻¹ = −ΔS⊖! Convert kJ to J and flip the sign!",
        ],
        explanation:
          "From ΔG = ΔH − TΔS, the y-intercept at T = 0 K gives ΔH⊖ = +80 kJ mol⁻¹. The gradient equals −ΔS⊖ = (0 − 80)/(500 − 0) = −0.160 kJ K⁻¹ mol⁻¹, so ΔS⊖ = +0.160 kJ K⁻¹ mol⁻¹ = +160 J K⁻¹ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Hess's Law with ΔG_f⊖",
        question:
          "Calculate `ΔG⊖` at 298 K for `2NO(g) + O₂(g) → 2NO₂(g)`, given `ΔG_f⊖` (`kJ mol⁻¹`): `NO(g) = +87`, `NO₂(g) = +51`.",
        options: [
          "−36 kJ mol⁻¹",
          "−72 kJ mol⁻¹",
          "+72 kJ mol⁻¹",
          "+276 kJ mol⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "ΔG_f⊖[O₂(g)] = 0 kJ mol⁻¹ for an element in its standard state.",
          "Apply ΔG⊖ = ΣΔG_f⊖(products) − ΣΔG_f⊖(reactants) including the coefficients of 2.",
        ],
        explanation:
          "ΔG⊖ = 2(+51) − [2(+87) + 0] = 102 − 174 = −72 kJ mol⁻¹. Omitting the stoichiometric factor of 2 gives −36 kJ mol⁻¹, and reversing products and reactants gives +72 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Entropy-driven endothermic dissolution",
        question:
          "Ammonium nitrate (`NH₄NO₃`) dissolves spontaneously in water at 298 K even though `ΔH_sol⊖ = +25.7 kJ mol⁻¹`. Which statement best explains this observation?",
        options: [
          "Hydration of NH₄⁺ and NO₃⁻ releases more heat than the lattice enthalpy absorbs.",
          "Dissolving decreases the entropy of the system so that −TΔS⊖ becomes negative.",
          "The positive entropy change of dissolving makes TΔS⊖ larger than ΔH_sol⊖, giving ΔG⊖ < 0.",
          "A low activation energy allows the endothermic reaction to bypass thermodynamic spontaneity.",
        ],
        answerIndex: 2,
        hints: [
          "If ΔH_sol⊖ > 0, what must the sign and magnitude of TΔS⊖ be for ΔG = ΔH − TΔS to be negative?",
          "Breaking an ordered ionic crystal into mobile hydrated ions greatly increases disorder (ΔS > 0).",
        ],
        explanation:
          "Dissolving solid NH₄NO₃ into aqueous ions increases disorder substantially (ΔS_sol⊖ > 0). At 298 K, TΔS_sol⊖ exceeds +25.7 kJ mol⁻¹, making ΔG_sol⊖ = ΔH_sol⊖ − TΔS_sol⊖ < 0 (spontaneous).",
      },
      {
        id: "r1-energetics-spontaneity-m3-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Thermodynamic feasibility vs kinetic stability",
        question:
          "A sealed flask of `H₂(g)` and `O₂(g)` at 298 K shows no detectable formation of water over many years, even though `ΔG⊖ = −237 kJ mol⁻¹` for `H₂(g) + ½O₂(g) → H₂O(l)`. Why?",
        options: [
          "The reaction is thermodynamically spontaneous but kinetically stable due to a high activation energy.",
          "The reaction is thermodynamically non-spontaneous at 298 K because ΔS⊖ is negative.",
          "The equilibrium constant K is very small at 298 K despite the negative ΔG⊖ value.",
          "The strong O−H bonds in product water prevent reactant molecules from colliding effectively.",
        ],
        answerIndex: 0,
        hints: [
          "Does ΔG⊖ tell you anything about how FAST a reaction occurs?",
          "Breaking strong H−H and O=O bonds requires a large initial energy barrier.",
        ],
        explanation:
          "A negative ΔG⊖ proves thermodynamic feasibility, not speed. Because the H−H and O=O bonds are very strong, the reaction has a high activation energy (E_a) and is kinetically stable until a spark or platinum catalyst provides a pathway.",
      },
      {
        id: "r1-energetics-spontaneity-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Solving ΔG = ΔH − TΔS for ΔS",
        question:
          "At **300 K**, a reaction has `ΔH⊖ = −45.0 kJ mol⁻¹` and `ΔG⊖ = −12.0 kJ mol⁻¹`. What is `ΔS⊖` in `J K⁻¹ mol⁻¹`?",
        options: [
          "+110 J K⁻¹ mol⁻¹",
          "−0.110 J K⁻¹ mol⁻¹",
          "−190 J K⁻¹ mol⁻¹",
          "−110 J K⁻¹ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Rearrange ΔG = ΔH − TΔS to TΔS = ΔH − ΔG.",
          "Compute ΔS = (−45.0 − (−12.0)) / 300 in kJ K⁻¹ mol⁻¹, then multiply by 1000 to convert to J K⁻¹ mol⁻¹.",
        ],
        explanation:
          "TΔS = ΔH − ΔG = −45.0 − (−12.0) = −33.0 kJ mol⁻¹. Dividing by 300 K gives ΔS = −0.110 kJ K⁻¹ mol⁻¹ = −110 J K⁻¹ mol⁻¹. Getting the sign backwards gives +110 J K⁻¹ mol⁻¹, and adding −45 and −12 gives −190 J K⁻¹ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m3-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Always-spontaneous reactions",
        question:
          "Which reaction is thermodynamically spontaneous at **all** temperatures?",
        options: [
          "CaCO₃(s) → CaO(s) + CO₂(g)   (ΔH⊖ = +178 kJ mol⁻¹)",
          "2H₂O₂(l) → 2H₂O(l) + O₂(g)   (ΔH⊖ = −196 kJ mol⁻¹)",
          "N₂(g) + 3H₂(g) → 2NH₃(g)   (ΔH⊖ = −92 kJ mol⁻¹)",
          "3O₂(g) → 2O₃(g)   (ΔH⊖ = +285 kJ mol⁻¹)",
        ],
        answerIndex: 1,
        hints: [
          "For ΔG = ΔH − TΔS to be negative at ALL temperatures, we need ΔH < 0 AND ΔS > 0.",
          "Check Δn_gas for each exothermic reaction.",
        ],
        explanation:
          "Decomposing liquid H₂O₂ is exothermic (ΔH⊖ < 0) AND produces 1 mole of O₂ gas from liquids (ΔS⊖ > 0), so both terms make ΔG = ΔH − TΔS negative at every temperature. Haber synthesis has ΔS < 0 (low T only), CaCO₃ decomposition has ΔH > 0 (high T only), and ozone formation has ΔH > 0, ΔS < 0 (never spontaneous).",
      },
      {
        id: "r1-energetics-spontaneity-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "born-haber-solution-hl",
        strategy: "M₂X Born–Haber calculation",
        question:
          "Calculate `ΔH_f⊖` of potassium oxide, `K₂O(s)`, using (`kJ mol⁻¹`): `ΔH_at⊖(K) = +89`, `IE₁(K) = +419`, `ΔH_at⊖(½O₂) = +249`, `EA₁(O) = −141`, `EA₂(O) = +753`, and `ΔH_lat⊖(K₂O) = +2238` (IB endothermic convention).",
        options: [
          "−361 kJ mol⁻¹",
          "−869 kJ mol⁻¹",
          "+361 kJ mol⁻¹",
          "−1867 kJ mol⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Write the formation equation 2K(s) + ½O₂(g) → K₂O(s) and double both ΔH_at⊖(K) and IE₁(K).",
          "Sum 2(89) + 2(419) + 249 + (−141) + 753, then subtract ΔH_lat⊖(K₂O) = +2238.",
        ],
        explanation:
          "Forming 2K⁺(g) + O²⁻(g) requires 2(89) + 2(419) + 249 − 141 + 753 = +1877 kJ mol⁻¹. Subtracting the IB endothermic lattice enthalpy gives ΔH_f⊖ = 1877 − 2238 = −361 kJ mol⁻¹. Forgetting to double the potassium steps gives −869 kJ mol⁻¹, and making EA₂(O) negative yields −1867 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "born-haber-solution-hl",
        strategy: "Covalent character across ionic halides",
        question:
          "For which pair of solid halides is the percentage difference between the experimental Born–Haber `ΔH_lat⊖` and the theoretical purely ionic `ΔH_lat⊖` **largest**?",
        options: [
          "NaF and KF",
          "KCl and RbCl",
          "MgI₂ and AgI",
          "NaCl and LiF",
        ],
        answerIndex: 2,
        hints: [
          "Large discrepancies arise when covalent character adds extra lattice strength beyond pure point-charge attraction.",
          "Look for cations with high charge density (2+) or d-subshell polarising power paired with the largest, most polarisable halide anion.",
        ],
        explanation:
          "Mg²⁺ has high charge density and Ag⁺ has a non-noble-gas d-subshell with strong polarising power; both strongly distort the large, diffuse electron cloud of I⁻, creating substantial covalent character in MgI₂ and AgI. Alkali fluorides and chlorides like NaF, KF, KCl, and RbCl fit the purely ionic model closely.",
      },
      {
        id: "r1-energetics-spontaneity-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Hydration-shell ordering and negative ΔS_sol",
        question:
          "Dissolving solid `MgCl₂(s)` in water produces a **negative** entropy of solution (`ΔS_sol⊖ < 0`), whereas dissolving `NaCl(s)` has `ΔS_sol⊖ > 0`. What best explains why `ΔS_sol⊖(MgCl₂)` is negative?",
        options: [
          "MgCl₂(s) dissolves endothermically, so the surrounding water molecules lose kinetic energy and slow down.",
          "MgCl₂(s) releases fewer aqueous ions per mole of crystal dissolved than NaCl(s) releases.",
          "Chloride ions form permanent covalent bonds with water molecules whenever Mg²⁺ ions are present.",
          "Small, doubly charged Mg²⁺ ions order surrounding water molecules so tightly into hydration shells that solvent disorder decreases.",
        ],
        answerIndex: 3,
        hints: [
          "Dissolving has two competing entropy effects: breaking the ionic crystal (+ΔS) and structuring water around the ions (−ΔS).",
          "Compare the charge density of small Mg²⁺ versus larger Na⁺.",
        ],
        explanation:
          "Although breaking the MgCl₂ crystal increases ion disorder, the tiny, high-charge-density Mg²⁺ ion binds surrounding polar water molecules so rigidly into ordered hydration shells that the solvent's entropy loss outweighs the crystal breakdown, giving ΔS_sol⊖ < 0. Assuming dissolving a solid always has ΔS > 0 is a common HL trap.",
      },
      {
        id: "r1-energetics-spontaneity-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Finding ΔG from equilibrium crossover temperature",
        question:
          "A reversible endothermic reaction has `ΔH⊖ = +62.0 kJ mol⁻¹` and reaches dynamic equilibrium (`ΔG = 0`) at **500 K**. Assuming `ΔH` and `ΔS` are constant with temperature, what is `ΔG` at **650 K**?",
        options: [
          "−18.6 kJ mol⁻¹",
          "+18.6 kJ mol⁻¹",
          "−80.6 kJ mol⁻¹",
          "+142.6 kJ mol⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "At equilibrium (500 K), ΔG = 0 gives ΔS = ΔH / T = 62.0 / 500 kJ K⁻¹ mol⁻¹.",
          "Substitute ΔH = +62.0 kJ mol⁻¹ and your value of ΔS into ΔG = ΔH − TΔS at T = 650 K.",
        ],
        explanation:
          "From ΔG = 0 at 500 K, ΔS = 62.0 / 500 = +0.124 kJ K⁻¹ mol⁻¹. At 650 K, ΔG = +62.0 − (650 × 0.124) = 62.0 − 80.6 = −18.6 kJ mol⁻¹. Adding TΔS instead of subtracting yields +142.6 kJ mol⁻¹, and forgetting ΔH gives −80.6 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m3-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Deriving ΔG < 0 from the Second Law",
        question:
          "At constant temperature and pressure, the Second Law of Thermodynamics states that a spontaneous process satisfies `ΔS_universe = ΔS_system + ΔS_surroundings > 0`. How does `ΔG_system < 0` follow from this?",
        options: [
          "Because ΔS_surroundings = +ΔH_system / T, multiplying ΔS_universe > 0 by +T yields ΔH_system + TΔS_system < 0.",
          "Because ΔS_surroundings = −ΔH_system / T, multiplying ΔS_universe > 0 by −T yields ΔH_system − TΔS_system < 0.",
          "Because ΔS_surroundings equals zero at constant pressure, ΔG_system < 0 depends solely on ΔS_system being positive.",
          "Because ΔS_system = −ΔH_system / T at constant pressure, every exothermic reaction automatically satisfies ΔS_universe > 0.",
        ],
        answerIndex: 1,
        hints: [
          "At constant pressure, heat entering the surroundings is q_surroundings = −ΔH_system, so ΔS_surroundings = −ΔH_system / T.",
          "Remember that multiplying an inequality (> 0) by a NEGATIVE number (−T) reverses the inequality sign to (< 0)!",
        ],
        explanation:
          "Since q_surroundings = −ΔH_system at constant P, ΔS_surroundings = −ΔH_system / T. Substituting into ΔS_system − ΔH_system / T > 0 and multiplying through by −T reverses the inequality to ΔH_system − TΔS_system = ΔG_system < 0. Forgetting the minus sign in ΔS_surroundings leads to the ΔH + TΔS trap.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M4: SL Calorimetry, Enthalpy Profiles & Experimental Design (20 Qs)
  // answerIndex spread: [5, 5, 5, 5]
  // ===========================================================================
  {
    id: "r1-energetics-spontaneity-m4",
    title: "MCQ Set 4 · Calorimetry, Enthalpy Profiles & Experimental Design (SL & HL)",
    level: "SL",
    questions: [
      {
        id: "r1-energetics-spontaneity-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "enthalpy-calorimetry",
        strategy: "System vs surroundings in endothermic dissolution",
        question:
          "When solid potassium chloride dissolves in water inside a polystyrene cup, the thermometer reading drops from `22.5 °C` to `18.9 °C`. Which statement correctly describes the heat transfer and sign of `ΔH_sol`?",
        options: [
          "Heat transfers from the dissolving KCl system into the water surroundings, so ΔH_sol is negative.",
          "Heat transfers from the water surroundings into the dissolving KCl system, so ΔH_sol is positive.",
          "Heat transfers from the water surroundings into the dissolving KCl system, so ΔH_sol is negative.",
          "Heat transfers from the dissolving KCl system into the water surroundings, so ΔH_sol is positive.",
        ],
        answerIndex: 1,
        hints: [
          "The thermometer measures the temperature of the aqueous surroundings, not the solute's bonds.",
          "If the water cools down, heat left the water and entered the chemical system.",
        ],
        explanation:
          "A temperature drop means the aqueous surroundings lost thermal energy to the dissolving KCl system, so the system gained enthalpy (endothermic, ΔH_sol > 0). Assuming a negative ΔT means a negative ΔH is one of the most common calorimetry sign traps.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "enthalpy-calorimetry",
        strategy: "Standard enthalpy of combustion definition",
        question:
          "Under standard conditions (`298 K`, `100 kPa`), which balanced equation defines the **standard enthalpy of combustion**, `ΔH_c⊖`, of gaseous butane (`C₄H₁₀(g)`)?",
        options: [
          "C₄H₁₀(g) + 6.5O₂(g) → 4CO₂(g) + 5H₂O(g)",
          "2C₄H₁₀(g) + 13O₂(g) → 8CO₂(g) + 10H₂O(l)",
          "C₄H₁₀(g) + 4.5O₂(g) → 4CO(g) + 5H₂O(l)",
          "C₄H₁₀(g) + 6.5O₂(g) → 4CO₂(g) + 5H₂O(l)",
        ],
        answerIndex: 3,
        hints: [
          "ΔH_c⊖ requires complete combustion of exactly 1 mole of fuel in excess oxygen — fractional O₂ coefficients are allowed!",
          "Check the standard physical state of water at 298 K and 100 kPa!",
        ],
        explanation:
          "Standard enthalpy of combustion is defined for completely burning 1 mole of butane in excess oxygen with all products in their standard states at 298 K: CO₂(g) and liquid H₂O(l), requiring 6.5 mol O₂(g). Forming gaseous H₂O(g) violates standard conditions, while doubling to 2C₄H₁₀(g) gives 2 × ΔH_c⊖.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "enthalpy-calorimetry",
        strategy: "Standard enthalpy of neutralisation per mole of water",
        question:
          "Which thermochemical equation represents the **standard enthalpy of neutralisation**, `ΔH_neut⊖`, of aqueous sulfuric acid by aqueous sodium hydroxide?",
        options: [
          "½H₂SO₄(aq) + NaOH(aq) → ½Na₂SO₄(aq) + H₂O(l)",
          "H₂SO₄(aq) + 2NaOH(aq) → Na₂SO₄(aq) + 2H₂O(l)",
          "½H₂SO₄(aq) + NaOH(s) → ½Na₂SO₄(aq) + H₂O(l)",
          "H₂SO₄(l) + NaOH(aq) → NaHSO₄(aq) + H₂O(l)",
        ],
        answerIndex: 0,
        hints: [
          "ΔH_neut⊖ is strictly defined per ONE mole of water formed, NOT per mole of diprotic acid!",
          "Both the acid and the base should be aqueous solutions under standard conditions (1.00 mol dm⁻³).",
        ],
        explanation:
          "IB defines ΔH_neut⊖ as the enthalpy change when exactly 1 mole of H₂O(l) forms from an aqueous acid and base: ½H₂SO₄(aq) + NaOH(aq) → ½Na₂SO₄(aq) + H₂O(l). Writing the whole-number equation with 2H₂O(l) gives 2 × ΔH_neut⊖, and using solid NaOH(s) mixes in enthalpy of solution.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enthalpy-calorimetry",
        strategy: "Thermal energy q = mcΔT in kJ",
        question:
          "A student heats **125.0 g** of water with a butane burner and observes the temperature rise from **18.4 °C** to **42.4 °C**. Given `c = 4.18 J g⁻¹ K⁻¹`, how much thermal energy (in kJ) was absorbed by the water?",
        options: [
          "22.2 kJ",
          "125 kJ",
          "12.5 kJ",
          "9.61 kJ",
        ],
        answerIndex: 2,
        hints: [
          "Compute ΔT = T_final − T_initial first.",
          "Calculate q = 125.0 × 4.18 × ΔT in Joules, then divide by 1000 for kJ.",
        ],
        explanation:
          "ΔT = 42.4 − 18.4 = 24.0 K, so q = 125.0 × 4.18 × 24.0 = 12 540 J = 12.5 kJ (3 s.f.). Substituting T_final = 42.4 °C directly into q = mcT gives the tempting distractor 22.2 kJ, and dividing by 100 instead of 1000 gives 125 kJ.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enthalpy-calorimetry",
        strategy: "Spirit-burner combustion calorimetry",
        question:
          "Burning **0.480 g** of methanol (`CH₃OH`, `M = 32.05 g mol⁻¹`) heats **150.0 g** of water by **14.0 °C** (`c = 4.18 J g⁻¹ K⁻¹`). What is the experimental enthalpy of combustion of methanol?",
        options: [
          "−586 kJ mol⁻¹",
          "+586 kJ mol⁻¹",
          "−1.88 kJ mol⁻¹",
          "−58.6 kJ mol⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Plug ONLY the mass of water (150.0 g) into q = mcΔT, and convert q from J to kJ.",
          "Find moles of methanol burnt (n = 0.480 / 32.05) and evaluate ΔH_c = −q / n.",
        ],
        explanation:
          "Heat absorbed by water is q = 150.0 × 4.18 × 14.0 = 8778 J = 8.778 kJ. Moles of methanol burnt n = 0.480 / 32.05 = 0.01498 mol, giving ΔH_c = −8.778 / 0.01498 = −586 kJ mol⁻¹. Plugging the 0.480 g fuel mass into mcΔT gives the classic trap −1.88 kJ mol⁻¹, and omitting the minus sign gives +586 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enthalpy-calorimetry",
        strategy: "Unequal-volume neutralisation with limiting reactant",
        question:
          "In a calorimetry trial using unequal volumes, **40.0 cm³** of `1.50 mol dm⁻³` `HBr(aq)` reacts with **60.0 cm³** of `0.800 mol dm⁻³` `KOH(aq)`, raising the solution temperature by **6.3 °C** (`c = 4.18 J g⁻¹ K⁻¹`, density `1.00 g cm⁻³`). What is the experimental `ΔH_neut`?",
        options: [
          "−43.9 kJ mol⁻¹",
          "+54.9 kJ mol⁻¹",
          "−32.9 kJ mol⁻¹",
          "−54.9 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Add both solution volumes to get total mass m = 40.0 + 60.0 = 100.0 g.",
          "Calculate BOTH n(HBr) and n(KOH) to identify which reagent is limiting before computing ΔH = −q / n.",
        ],
        explanation:
          "Total mass m = 100.0 g, so q = 100.0 × 4.18 × 6.3 = 2633.4 J = 2.6334 kJ. Comparing moles: n(HBr) = 0.0600 mol and n(KOH) = 0.0480 mol, so KOH is limiting and n(H₂O) = 0.0480 mol. Thus ΔH_neut = −2.6334 / 0.0480 = −54.9 kJ mol⁻¹. Dividing by the excess HBr moles (0.0600 mol) wrongly gives −43.9 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enthalpy-calorimetry",
        strategy: "Endothermic dissolution calorimetry",
        question:
          "Dissolving **5.35 g** of ammonium chloride (`NH₄Cl`, `M = 53.49 g mol⁻¹`) in **100.0 g** of water lowers the temperature from **22.0 °C** to **18.5 °C**. Assuming solution mass = `100.0 g` and `c = 4.18 J g⁻¹ K⁻¹`, what is `ΔH_sol`?",
        options: [
          "−14.6 kJ mol⁻¹",
          "+14.6 kJ mol⁻¹",
          "+1.46 kJ mol⁻¹",
          "+77.3 kJ mol⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Find ΔT = 18.5 − 22.0 = −3.5 K — cooling means endothermic (positive ΔH).",
          "Calculate q in kJ and divide by n(NH₄Cl) = 5.35 / 53.49 ≈ 0.100 mol.",
        ],
        explanation:
          "q = 100.0 × 4.18 × (−3.5) = −1463 J = −1.463 kJ. Moles of NH₄Cl dissolved n = 5.35 / 53.49 = 0.1000 mol. Therefore ΔH_sol = −(−1.463) / 0.1000 = +14.6 kJ mol⁻¹. Keeping the minus sign from ΔT yields the wrong answer −14.6 kJ mol⁻¹, and forgetting to divide by 0.100 mol gives +1.46 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "enthalpy-calorimetry",
        strategy: "Directional effect of wick evaporation",
        question:
          "After extinguishing a volatile ethanol spirit burner in a calorimetry experiment, a student leaves the burner uncapped for several minutes before re-weighing it. How does this error affect the calculated magnitude `|ΔH_c|`?",
        options: [
          "Evaporated ethanol releases extra heat into the water, making |ΔH_c| artificially too large.",
          "Evaporation reduces the measured mass loss, lowering n and making |ΔH_c| artificially too large.",
          "Evaporation increases the measured mass loss without heating the water, inflating n and making |ΔH_c| too small.",
          "Evaporation cancels heat loss to the surrounding air, leaving |ΔH_c| unaffected.",
        ],
        answerIndex: 2,
        hints: [
          "Does evaporating ethanol from an unlit wick transfer heat to the water beaker?",
          "If the final burner mass is lower than it should be, is the calculated mass burnt (m_initial − m_final) too big or too small?",
        ],
        explanation:
          "Unburnt ethanol evaporating from the wick decreases the final burner mass, making the recorded mass loss (and therefore n) artificially too large without contributing any heat q to the water. Dividing q by an inflated n makes |ΔH_c| smaller (less exothermic). Thinking evaporation decreases mass loss reverses the direction.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "enthalpy-calorimetry",
        strategy: "Cooling/warming-curve extrapolation for endothermic process",
        question:
          "During an **endothermic** salt dissolution in a coffee-cup calorimeter, a student records temperature every 30 s and extrapolates the post-minimum linear warming section back to the time of mixing (`t_mix`). Compared with using the lowest measured thermometer reading, extrapolation produces:",
        options: [
          "a higher minimum temperature, a smaller |ΔT|, and a less endothermic value of ΔH.",
          "a lower minimum temperature, a larger |ΔT|, and a more exothermic value of ΔH.",
          "a higher minimum temperature, a larger |ΔT|, and a more endothermic value of ΔH.",
          "a lower minimum temperature, a larger |ΔT|, and a more endothermic value of ΔH.",
        ],
        answerIndex: 3,
        hints: [
          "While the cold solution forms over finite time, heat leaks IN from the warmer room.",
          "Extending the linear warming-back line backwards to t_mix estimates how cold the cup would have become without room heat leaking in.",
        ],
        explanation:
          "For an endothermic process, heat leaking in from the warmer room prevents the thermometer from reaching the true minimum temperature. Back-extrapolating the warming line to t_mix yields a lower theoretical T_min, a larger |ΔT|, and therefore a more positive (more endothermic) ΔH. Applying exothermic peak reasoning in reverse is a common trap.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "enthalpy-calorimetry",
        strategy: "Diprotic vs monoprotic neutralisation scaling",
        question:
          "In Experiment 1, **50.0 cm³** of `1.00 mol dm⁻³` `H₂SO₄(aq)` reacts completely with **100.0 cm³** of `1.00 mol dm⁻³` `NaOH(aq)`. In Experiment 2, **50.0 cm³** of `1.00 mol dm⁻³` `HCl(aq)` reacts with **50.0 cm³** of `1.00 mol dm⁻³` `NaOH(aq)`. Assuming ideal calorimetry, how do `ΔT` and `ΔH_neut` (per mole of water formed) compare?",
        options: [
          "ΔT is larger in Experiment 1, while ΔH_neut per mole of H₂O is essentially the same.",
          "ΔT is identical in both experiments, while ΔH_neut is twice as exothermic in Experiment 1.",
          "Both ΔT and ΔH_neut are twice as large in Experiment 1 because sulfuric acid is diprotic.",
          "ΔT is smaller in Experiment 1 because the 150 cm³ total volume dilutes the heat released.",
        ],
        answerIndex: 0,
        hints: [
          "Compare n(H₂O) / m_total for both experiments: Experiment 1 forms 0.100 mol H₂O in 150 g, whereas Experiment 2 forms 0.0500 mol H₂O in 100 g!",
          "Both reactions are strong acid + strong base, so what is ΔH per mole of H₂O formed?",
        ],
        explanation:
          "Experiment 1 forms 0.100 mol H₂O in 150.0 g of solution (ratio 0.667 mmol g⁻¹), whereas Experiment 2 forms 0.0500 mol H₂O in 100.0 g (0.500 mmol g⁻¹), so ΔT is 4/3 times larger in Experiment 1. Because both are strong acid + strong base, ΔH_neut per mole of H₂O formed stays ~−57.3 kJ mol⁻¹. Assuming ΔT doubles ignores the 50% larger solution mass.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enthalpy-calorimetry",
        strategy: "Enthalpy profile forward ΔH and reverse E_a",
        question:
          "An enthalpy-level diagram for the reversible reaction `A + B ⇌ C` places reactants at `120 kJ mol⁻¹`, the transition state at `290 kJ mol⁻¹`, and products at `75 kJ mol⁻¹`. What are `ΔH` for the forward reaction and the activation energy of the **reverse** reaction (`E_a,rev`)?",
        options: [
          "ΔH = +45 kJ mol⁻¹ and E_a,rev = 170 kJ mol⁻¹",
          "ΔH = −45 kJ mol⁻¹ and E_a,rev = 170 kJ mol⁻¹",
          "ΔH = −45 kJ mol⁻¹ and E_a,rev = 215 kJ mol⁻¹",
          "ΔH = +45 kJ mol⁻¹ and E_a,rev = 215 kJ mol⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "Forward ΔH = H(products) − H(reactants).",
          "The reverse reaction starts at the PRODUCTS shelf (75 kJ mol⁻¹) and must climb all the way to the transition state (290 kJ mol⁻¹).",
        ],
        explanation:
          "Forward ΔH = 75 − 120 = −45 kJ mol⁻¹ (exothermic). For the reverse reaction, molecules climb from the product level (75) to the transition state (290), so E_a,rev = 290 − 75 = 215 kJ mol⁻¹. Quoting 170 kJ mol⁻¹ gives the forward activation energy instead of the reverse barrier.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "enthalpy-calorimetry",
        strategy: "Weak acid vs strong acid ΔH_neut⊖",
        question:
          "The standard enthalpy of neutralisation of propanoic acid (`CH₃CH₂COOH(aq)`) with `NaOH(aq)` is `−55.6 kJ mol⁻¹`, whereas `HNO₃(aq)` with `NaOH(aq)` is `−57.3 kJ mol⁻¹`. What explains this difference?",
        options: [
          "Propanoic acid neutralises incompletely with NaOH, forming less than one mole of water.",
          "Propanoic acid is a weak acid, so endothermic energy is absorbed to dissociate its unionised O−H bonds.",
          "Propanoic acid has a larger molar mass than nitric acid, increasing the heat capacity of the solution.",
          "Nitrate ions release extra hydration enthalpy when neutralised by hydroxide ions.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the extent of ionisation of strong HNO₃ versus weak propanoic acid in water before NaOH is added.",
          "Does breaking the covalent O−H bond in unionised CH₃CH₂COOH absorb or release energy?",
        ],
        explanation:
          "Strong HNO₃ is already completely ionised, so neutralisation is purely H⁺(aq) + OH⁻(aq) → H₂O(l). Weak propanoic acid is mostly unionised molecules, so extra endothermic energy (~+1.7 kJ mol⁻¹) is absorbed to break O−H bonds and ionise it, making ΔH_neut less exothermic. Claiming NaOH fails to neutralise weak acids completely is a common misconception.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enthalpy-calorimetry",
        strategy: "Predicting final temperature from ΔH_sol⊖",
        question:
          "A student dissolves **0.0250 mol** of solid `NaOH` in **100.0 g** of water initially at **21.0 °C**. Given `ΔH_sol⊖(NaOH) = −44.5 kJ mol⁻¹` and `c = 4.18 J g⁻¹ K⁻¹`, what is the final solution temperature (assuming solution mass = `100.0 g` and zero heat loss)?",
        options: [
          "18.3 °C",
          "2.66 °C",
          "31.6 °C",
          "23.7 °C",
        ],
        answerIndex: 3,
        hints: [
          "Find heat released: q = n × |ΔH_sol⊖| in Joules, then compute ΔT = q / (mc).",
          "Because ΔH_sol⊖ is negative (exothermic), ADD ΔT to the initial 21.0 °C!",
        ],
        explanation:
          "Heat released to the water is q = 0.0250 × 44 500 = 1112.5 J, giving ΔT = 1112.5 / (100.0 × 4.18) = 2.66 °C. Since dissolving NaOH is exothermic (ΔH < 0), the water warms to 21.0 + 2.66 = 23.7 °C. Subtracting 2.66 °C because of the minus sign in ΔH yields the trap 18.3 °C, and stopping at ΔT gives 2.66 °C.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enthalpy-calorimetry",
        strategy: "Limiting metal reagent in displacement calorimetry",
        question:
          "**0.560 g** of iron powder (`M = 55.85 g mol⁻¹`) is added to **50.0 cm³** of `0.500 mol dm⁻³` `CuSO₄(aq)` in an insulated cup (`Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)`). The temperature rises by **7.2 °C** (`c = 4.18 J g⁻¹ K⁻¹`, density `1.00 g cm⁻³`). What is the experimental `ΔH`?",
        options: [
          "−150 kJ mol⁻¹",
          "−60.2 kJ mol⁻¹",
          "+150 kJ mol⁻¹",
          "−300 kJ mol⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Calculate BOTH n(Fe) = 0.560 / 55.85 and n(CuSO₄) = 0.0500 × 0.500 to identify the limiting reactant!",
          "Compute q = 50.0 × 4.18 × 7.2 in kJ, then apply ΔH = −q / n_limiting.",
        ],
        explanation:
          "n(Fe) = 0.560 / 55.85 = 0.01003 mol while n(CuSO₄) = 0.0250 mol, so Fe is limiting. Heat absorbed by the 50.0 g solution is q = 50.0 × 4.18 × 7.2 = 1504.8 J = 1.5048 kJ, giving ΔH = −1.5048 / 0.01003 = −150 kJ mol⁻¹. Dividing by the excess CuSO₄ moles (0.0250 mol) gives the trap −60.2 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enthalpy-calorimetry",
        strategy: "Calibrated bomb calorimeter calculation",
        question:
          "A calibrated bomb calorimeter has a total heat capacity (water plus vessel) of **4.80 kJ K⁻¹**. Complete combustion of **0.600 g** of benzoic acid (`C₆H₅COOH`, `M = 122.1 g mol⁻¹`) raises its temperature by **3.30 °C**. What is the molar enthalpy of combustion of benzoic acid?",
        options: [
          "+3220 kJ mol⁻¹",
          "−977 kJ mol⁻¹",
          "−3220 kJ mol⁻¹",
          "−26.4 kJ mol⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "When total heat capacity C_total is given in kJ K⁻¹, heat transferred is simply q = C_total × ΔT (already in kJ!).",
          "Calculate n = 0.600 / 122.1 mol and apply ΔH_c = −q / n.",
        ],
        explanation:
          "Heat absorbed by the calorimeter is q = 4.80 × 3.30 = 15.84 kJ. Moles of benzoic acid burnt n = 0.600 / 122.1 = 0.004914 mol, so ΔH_c = −15.84 / 0.004914 = −3223 ≈ −3220 kJ mol⁻¹. Dividing q by 0.600 g instead of moles gives the specific energy trap −26.4 kJ g⁻¹, and omitting ΔT gives −977 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "enthalpy-calorimetry",
        strategy: "Why ΔH equals heat at constant pressure",
        question:
          "Why does the heat transferred (`q_p`) during a benchtop reaction in an open beaker equal the **enthalpy change (`ΔH`)** rather than simply the internal energy change (`ΔU`)?",
        options: [
          "Open beakers prevent any gases from escaping, keeping the volume constant throughout the reaction.",
          "Enthalpy (H = U + pV) incorporates pressure–volume work at constant pressure, so q_p equals ΔH directly.",
          "Enthalpy ignores bond energies and measures only the kinetic energy of the thermometer bulb.",
          "At constant atmospheric pressure, all chemical reactions perform zero expansion work on the surroundings.",
        ],
        answerIndex: 1,
        hints: [
          "Recall the definition H = U + pV in the guide's 'Why it works' note.",
          "In an open flask, pressure stays constant while expanding gases do pΔV work against the atmosphere.",
        ],
        explanation:
          "Enthalpy (H = U + pV) is defined as a state function specifically so that at constant atmospheric pressure, heat transferred q_p equals ΔH = ΔU + pΔV even when gases expand and do pressure–volume work. Assuming open flasks have constant volume or zero expansion work is a classic conceptual error.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "enthalpy-calorimetry",
        strategy: "Reducing percentage uncertainty in ΔT",
        question:
          "Using the same digital thermometer (`±0.1 °C`), a student neutralises `50.0 cm³` acid with `50.0 cm³` alkali in Trial A (`0.50 mol dm⁻³`, `ΔT = 3.4 °C`) and Trial B (`2.00 mol dm⁻³`, `ΔT = 13.6 °C`). How does the percentage uncertainty in `ΔT` compare?",
        options: [
          "Trial B has one-quarter the percentage uncertainty in ΔT because ΔT is four times larger while absolute uncertainty stays ±0.2 °C.",
          "Trial B has four times the percentage uncertainty in ΔT because higher concentrations cause four times greater thermometer drift.",
          "Both trials have identical percentage uncertainty in ΔT because the same digital thermometer is used.",
          "Trial B has half the percentage uncertainty in ΔT because only the final temperature reading carries uncertainty.",
        ],
        answerIndex: 0,
        hints: [
          "Since ΔT = T_final − T_initial, the absolute uncertainty in ΔT is fixed at ±(0.1 + 0.1) = ±0.2 °C in both trials.",
          "Divide the same ±0.2 °C by 3.4 °C versus 13.6 °C.",
        ],
        explanation:
          "The absolute uncertainty in ΔT stays constant at ±0.2 °C in both trials, so quadrupling ΔT from 3.4 °C to 13.6 °C reduces percentage uncertainty by a factor of four (from 5.9% to 1.5%). Thinking percentage uncertainty stays identical simply because the same thermometer is used is a classic IB Paper 1B trap.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q18",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Why bond breaking is always endothermic",
        question:
          "A student argues that burning methane releases energy because 'breaking C−H bonds releases stored chemical energy'. Why is this statement scientifically incorrect?",
        options: [
          "Breaking C−H bonds releases energy only when oxygen is absent from the reaction vessel.",
          "Breaking covalent bonds has ΔH = 0; only intermolecular forces absorb or release heat.",
          "C−H bonds are ionic rather than covalent, so they require hydration instead of combustion.",
          "Breaking any chemical bond is always endothermic; exothermic heat comes from forming stronger new bonds.",
        ],
        answerIndex: 3,
        hints: [
          "Bonded atoms are held together by electrostatic attraction — does pulling them apart cost or release energy?",
          "Compare the energy input needed to break reactant bonds with the energy released when product bonds form.",
        ],
        explanation:
          "Breaking any chemical bond ALWAYS absorbs energy (endothermic) to overcome electrostatic attractions between atoms. Combustion is exothermic only because forming strong C=O and O−H bonds releases far more energy than breaking the C−H and O=O bonds cost. Believing bonds 'release energy when snapped' is a pervasive misconception.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enthalpy-calorimetry",
        strategy: "ΔH per mole of diprotic acid vs per mole of water",
        question:
          "When **50.0 cm³** of `2.00 mol dm⁻³` `NaOH(aq)` is mixed with **50.0 cm³** of `1.00 mol dm⁻³` `H₂SO₄(aq)`, the temperature rises by **13.4 °C** (`c = 4.18 J g⁻¹ K⁻¹`, density `1.00 g cm⁻³`). What is the enthalpy change **per mole of `H₂SO₄` reacted**?",
        options: [
          "−56.0 kJ mol⁻¹",
          "−112 kJ mol⁻¹",
          "+112 kJ mol⁻¹",
          "−224 kJ mol⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Write the balanced equation: H₂SO₄(aq) + 2NaOH(aq) → Na₂SO₄(aq) + 2H₂O(l) and check n(H₂SO₄) = 0.0500 mol.",
          "Notice the question asks per mole of H₂SO₄ reacted (0.0500 mol), NOT per mole of H₂O formed (0.100 mol)!",
        ],
        explanation:
          "Total mass m = 100.0 g gives q = 100.0 × 4.18 × 13.4 = 5601.2 J = 5.6012 kJ. Since n(H₂SO₄) = 0.0500 mol reacts completely with 0.100 mol NaOH, ΔH per mole of H₂SO₄ is −5.6012 / 0.0500 = −112 kJ mol⁻¹. Dividing by 0.100 mol H₂O gives −56.0 kJ mol⁻¹, which is ΔH_neut per mole of water rather than per mole of acid.",
      },
      {
        id: "r1-energetics-spontaneity-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "enthalpy-calorimetry",
        strategy: "Quantitative cooling-curve back-extrapolation",
        question:
          "A calorimetry cooling curve for an exothermic reaction has a steady initial baseline of **20.5 °C**, mixing at **t = 3.0 min**, and a linear post-peak cooling line through **(5.0 min, 27.9 °C)** and **(9.0 min, 26.3 °C)**. What is the back-extrapolated temperature rise `ΔT`?",
        options: [
          "7.4 °C",
          "6.6 °C",
          "8.2 °C",
          "28.7 °C",
        ],
        answerIndex: 2,
        hints: [
          "Find the cooling rate between 5.0 min and 9.0 min: (26.3 − 27.9) / (9.0 − 5.0) = −0.40 °C min⁻¹.",
          "Extrapolate 2.0 min backwards from 5.0 min to t = 3.0 min to find T_max, then subtract the 20.5 °C baseline.",
        ],
        explanation:
          "The linear cooling gradient is −1.6 / 4.0 = −0.40 °C min⁻¹. Stepping 2.0 min backwards from t = 5.0 min (T = 27.9 °C, decreasing linearly) to t = 3.0 min gives T_max = 27.9 + 0.8 = 28.7 °C, so ΔT = 28.7 − 20.5 = 8.2 °C. Forgetting to subtract the baseline gives 28.7 °C, and skipping extrapolation gives 7.4 °C.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M5: SL Bond Enthalpies, Hess's Law & Energy from Fuels (20 Qs)
  // answerIndex spread: [5, 5, 5, 5]
  // ===========================================================================
  {
    id: "r1-energetics-spontaneity-m5",
    title: "MCQ Set 5 · Bond Enthalpies, Hess's Law & Fuels (SL & HL)",
    level: "SL",
    questions: [
      {
        id: "r1-energetics-spontaneity-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Definition of covalent bond enthalpy",
        question:
          "Which thermochemical equation correctly represents the **bond enthalpy** of the `F−F` covalent bond?",
        options: [
          "½F₂(g) → F(g)",
          "F₂(g) → F⁺(g) + F⁻(g)",
          "F₂(g) → 2F(g)",
          "2F(g) → F₂(g)",
        ],
        answerIndex: 2,
        hints: [
          "Bond enthalpy breaks 1 mole of covalent bonds homolytically in the gaseous state.",
          "Check how many gaseous F atoms form when 1 mole of F−F bonds breaks.",
        ],
        explanation:
          "Bond enthalpy is defined as the endothermic enthalpy change when 1 mole of covalent bonds is broken homolytically into gaseous atoms: F₂(g) → 2F(g). Writing ½F₂(g) → F(g) represents enthalpy of atomisation (half as large), and F⁺ + F⁻ represents heterolytic cleavage.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Exact vs average bond enthalpies",
        question:
          "Which bond enthalpy in the IB Chemistry Data Booklet is an **exact** value rather than an average across many different molecular environments?",
        options: [
          "I−I in I₂(g)",
          "C−H in alkanes",
          "O−H in alcohols and water",
          "C=O in aldehydes and ketones",
        ],
        answerIndex: 0,
        hints: [
          "Which bond occurs in only ONE unique diatomic molecule?",
          "Polyatomic bonds like C−H or O−H vary slightly depending on neighbouring atoms.",
        ],
        explanation:
          "Because I−I occurs solely in the diatomic molecule I₂(g), its Data Booklet value is an exact bond dissociation enthalpy rather than an average. By contrast, C−H, O−H, and C=O appear in thousands of different molecular environments, so Data Booklet tables list mean values.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Alkene bromination bond enthalpy",
        question:
          "Estimate `ΔH` for the gaseous addition `C₂H₄(g) + Br₂(g) → C₂H₄Br₂(g)` using average bond enthalpies (`kJ mol⁻¹`): `C=C = 614`, `Br−Br = 193`, `C−C = 346`, `C−Br = 285`.",
        options: [
          "+109 kJ mol⁻¹",
          "+176 kJ mol⁻¹",
          "−723 kJ mol⁻¹",
          "−109 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "The four C−H bonds remain intact; net bonds broken are 1 C=C and 1 Br−Br.",
          "Net bonds formed are 1 C−C and 2 C−Br; apply ΔH = Σ(broken) − Σ(formed).",
        ],
        explanation:
          "Net bonds broken = 614 + 193 = 807 kJ mol⁻¹. Net bonds formed = 346 + 2(285) = 916 kJ mol⁻¹. Thus ΔH = 807 − 916 = −109 kJ mol⁻¹. Reversing the subtraction gives +109 kJ mol⁻¹, while counting only one C−Br bond wrongly yields +176 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Methanol synthesis bond enthalpy",
        question:
          "Estimate `ΔH` for the gaseous synthesis of methanol, `CO(g) + 2H₂(g) → CH₃OH(g)`, given average bond enthalpies (`kJ mol⁻¹`): `C≡O = 1077`, `H−H = 436`, `C−H = 414`, `C−O = 358`, `O−H = 463`.",
        options: [
          "+114 kJ mol⁻¹",
          "−114 kJ mol⁻¹",
          "−550 kJ mol⁻¹",
          "+300 kJ mol⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Count bonds broken: 1 C≡O and 2 H−H.",
          "Draw CH₃OH (`H₃C−O−H`) carefully: 3 C−H, 1 C−O, and 1 O−H.",
        ],
        explanation:
          "Bonds broken = 1077 + 2(436) = 1949 kJ mol⁻¹. Bonds formed = 3(414) + 358 + 463 = 2063 kJ mol⁻¹. Therefore ΔH = 1949 − 2063 = −114 kJ mol⁻¹. Counting only one H−H bond yields the −550 kJ mol⁻¹ trap, and reversing the order gives +114 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Solving for an unknown bond enthalpy",
        question:
          "For `CH₄(g) + F₂(g) → CH₃F(g) + HF(g)`, `ΔH = −479 kJ mol⁻¹`. Given average bond enthalpies (`kJ mol⁻¹`): `C−H = 414`, `F−F = 159`, `H−F = 567`, what is the average `C−F` bond enthalpy?",
        options: [
          "326 kJ mol⁻¹",
          "661 kJ mol⁻¹",
          "1052 kJ mol⁻¹",
          "485 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Cancel the three unchanged C−H bonds: broken = 1(C−H) + 1(F−F) = 573 kJ mol⁻¹.",
          "Set −479 = 573 − [E(C−F) + 567] and solve for E(C−F).",
        ],
        explanation:
          "Net bonds broken = 414 + 159 = 573 kJ mol⁻¹. Substituting into ΔH = Σ(broken) − Σ(formed) gives −479 = 573 − [E(C−F) + 567], so E(C−F) + 567 = 1052 and E(C−F) = 485 kJ mol⁻¹. Forgetting to subtract H−F (567) yields the trap 1052 kJ mol⁻¹, and omitting F−F yields 326 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Algebraic Hess's Law for Contact process",
        question:
          "Given the two thermochemical equations:\n\n1. `S(s) + O₂(g) → SO₂(g)`   `ΔH₁ = −297 kJ`\n2. `2S(s) + 3O₂(g) → 2SO₃(g)`   `ΔH₂ = −792 kJ`\n\nWhat is `ΔH` for `2SO₂(g) + O₂(g) → 2SO₃(g)`?",
        options: [
          "−198 kJ",
          "−495 kJ",
          "+198 kJ",
          "−1386 kJ",
        ],
        answerIndex: 0,
        hints: [
          "2SO₂(g) must appear on the REACTANT side, so reverse equation (1) AND multiply it by 2.",
          "Add the modified equation (1) to equation (2) so 2S(s) cancels.",
        ],
        explanation:
          "Reversing and doubling equation (1) gives 2SO₂(g) → 2S(s) + 2O₂(g) with ΔH = +594 kJ. Adding equation (2) cancels 2S(s) and 2O₂(g) to leave 2SO₂(g) + O₂(g) → 2SO₃(g) with ΔH = +594 − 792 = −198 kJ. Forgetting to double equation (1) gives −495 kJ, and forgetting to reverse it gives −1386 kJ.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Hess's Law with ΔH_f⊖ for thermite reaction",
        question:
          "Calculate `ΔH⊖` for the thermite reaction `2Al(s) + Fe₂O₃(s) → Al₂O₃(s) + 2Fe(s)`, given `ΔH_f⊖` (`kJ mol⁻¹`): `Fe₂O₃(s) = −824`, `Al₂O₃(s) = −1676`.",
        options: [
          "+852 kJ mol⁻¹",
          "−2500 kJ mol⁻¹",
          "−852 kJ mol⁻¹",
          "−426 kJ mol⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "Both Al(s) and Fe(s) are elements in their standard states, so their ΔH_f⊖ values equal 0 kJ mol⁻¹.",
          "Apply ΔH⊖ = ΣΔH_f⊖(products) − ΣΔH_f⊖(reactants), watching the double negative!",
        ],
        explanation:
          "ΔH⊖ = ΔH_f⊖(Al₂O₃) − ΔH_f⊖(Fe₂O₃) = −1676 − (−824) = −1676 + 824 = −852 kJ mol⁻¹. Subtracting 824 instead of adding gives the sign trap −2500 kJ mol⁻¹, and reversing products minus reactants gives +852 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Endothermic ΔH_f⊖ from combustion data",
        question:
          "Calculate `ΔH_f⊖` of gaseous ethyne, `2C(s) + H₂(g) → C₂H₂(g)`, given standard enthalpies of combustion `ΔH_c⊖` (`kJ mol⁻¹`): `C(s) = −394`, `H₂(g) = −286`, `C₂H₂(g) = −1300`.",
        options: [
          "−226 kJ mol⁻¹",
          "+226 kJ mol⁻¹",
          "−2374 kJ mol⁻¹",
          "+620 kJ mol⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Combustion cycles use ΣΔH_c⊖(reactants) − ΣΔH_c⊖(products).",
          "Compute [2(−394) + (−286)] − (−1300) — don't be surprised if ΔH_f⊖ is positive!",
        ],
        explanation:
          "ΣΔH_c⊖(reactants) = 2(−394) + (−286) = −1074 kJ mol⁻¹. Subtracting ΔH_c⊖(C₂H₂) gives ΔH_f⊖ = −1074 − (−1300) = +226 kJ mol⁻¹ (endothermic formation). Using products minus reactants gives the −226 kJ mol⁻¹ trap, and omitting the factor of 2 on carbon gives +620 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Reverse Hess's Law solving for unknown ΔH_f⊖",
        question:
          "For the catalytic converter reaction `2NO(g) + 2CO(g) → N₂(g) + 2CO₂(g)`, `ΔH⊖ = −746 kJ mol⁻¹`. Given `ΔH_f⊖[CO(g)] = −111 kJ mol⁻¹` and `ΔH_f⊖[CO₂(g)] = −394 kJ mol⁻¹`, what is `ΔH_f⊖[NO(g)]`?",
        options: [
          "+90 kJ mol⁻¹",
          "+180 kJ mol⁻¹",
          "−90 kJ mol⁻¹",
          "−132 kJ mol⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Note ΔH_f⊖[N₂(g)] = 0 and write −746 = 2(−394) − [2·ΔH_f⊖(NO) + 2(−111)].",
          "Solve carefully for 2·ΔH_f⊖(NO), then divide by 2!",
        ],
        explanation:
          "Expanding −746 = −788 − 2·ΔH_f⊖(NO) + 222 gives −746 = −566 − 2·ΔH_f⊖(NO), so 2·ΔH_f⊖(NO) = +180 and ΔH_f⊖(NO) = +90 kJ mol⁻¹. Forgetting to divide by the stoichiometric coefficient 2 yields +180 kJ mol⁻¹, and flipping the final sign gives −90 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Combustion cycle with non-combustible H₂O(l)",
        question:
          "Calculate `ΔH⊖` for the dehydration of ethanol, `C₂H₅OH(l) → C₂H₄(g) + H₂O(l)`, given `ΔH_c⊖` (`kJ mol⁻¹`): `C₂H₅OH(l) = −1367` and `C₂H₄(g) = −1411`.",
        options: [
          "−44 kJ mol⁻¹",
          "−2778 kJ mol⁻¹",
          "+330 kJ mol⁻¹",
          "+44 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Water is ALREADY a product of complete combustion, so ΔH_c⊖[H₂O(l)] = 0 kJ mol⁻¹!",
          "Use ΔH_r = ΣΔH_c⊖(reactants) − ΣΔH_c⊖(products).",
        ],
        explanation:
          "Because H₂O(l) cannot combust further (ΔH_c⊖ = 0), ΔH⊖ = ΔH_c⊖(C₂H₅OH) − ΔH_c⊖(C₂H₄) = −1367 − (−1411) = +44 kJ mol⁻¹. Reversing to products minus reactants yields the trap −44 kJ mol⁻¹, and mistakenly substituting ΔH_c⊖(H₂) = −286 for water yields +330 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Phase-state gap in hydrogen combustion",
        question:
          "Estimating `2H₂(g) + O₂(g) → 2H₂O(l)` from Data Booklet bond enthalpies gives `−482 kJ mol⁻¹`, whereas the experimental standard enthalpy change is `−572 kJ mol⁻¹`. What is the main reason for this `90 kJ mol⁻¹` difference?",
        options: [
          "The H−H and O=O values in the Data Booklet are rough averages rather than exact values.",
          "Bond enthalpies model forming gaseous H₂O(g) and omit the exothermic condensation of 2 mol H₂O(g) to H₂O(l).",
          "Liquid water has weaker O−H covalent bonds than steam, reducing the bond-forming energy released.",
          "Oxygen reacts only partially at 298 K, so standard calorimetry overestimates the heat released.",
        ],
        answerIndex: 1,
        hints: [
          "Check the state symbol of 2H₂O(l) at 298 K versus the state assumed by bond enthalpies.",
          "How much energy is released when 2 moles of steam condense to liquid water (~44 kJ mol⁻¹ per mole)?",
        ],
        explanation:
          "Bond enthalpies apply strictly to gaseous species and calculate ΔH for forming 2H₂O(g). Under standard conditions at 298 K, condensing 2 mol H₂O(g) → 2 mol H₂O(l) releases ~88 kJ of additional exothermic enthalpy. Claiming H−H and O=O are inaccurate averages misses that diatomic bond enthalpies are exact.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Computing both specific energy and energy density",
        question:
          "Liquid octane (`C₈H₁₈`, `M = 114.2 g mol⁻¹`, density `ρ = 0.703 g cm⁻³`) has `ΔH_c⊖ = −5470 kJ mol⁻¹`. What are its **specific energy** (`kJ g⁻¹`) and **energy density** (`kJ cm⁻³`)?",
        options: [
          "Specific energy = 33.7 kJ g⁻¹; energy density = 47.9 kJ cm⁻³",
          "Specific energy = 47.9 kJ g⁻¹; energy density = 68.1 kJ cm⁻³",
          "Specific energy = 47.9 kJ g⁻¹; energy density = 33.7 kJ cm⁻³",
          "Specific energy = 68.1 kJ g⁻¹; energy density = 47.9 kJ cm⁻³",
        ],
        answerIndex: 2,
        hints: [
          "Specific energy = |ΔH_c⊖| / M = 5470 / 114.2 (in kJ g⁻¹).",
          "Energy density = Specific energy × density ρ so grams cancel cleanly (kJ g⁻¹ × g cm⁻³ = kJ cm⁻³).",
        ],
        explanation:
          "Specific energy = 5470 / 114.2 = 47.9 kJ g⁻¹, and energy density = 47.9 × 0.703 = 33.7 kJ cm⁻³. Dividing by density instead of multiplying gives the common distractor 68.1 kJ cm⁻³, and swapping the two definitions reverses 47.9 and 33.7.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Ranking carbon intensity by H : C ratio",
        question:
          "Which sequence ranks **methane (`CH₄`)**, **octane (`C₈H₁₈`)**, and **coal (`C(s)`)** in order of **increasing mass of CO₂ emitted per kilojoule of thermal energy released** (lowest CO₂ per kJ first)?",
        options: [
          "CH₄ < C₈H₁₈ < C(s)",
          "C(s) < C₈H₁₈ < CH₄",
          "C₈H₁₈ < CH₄ < C(s)",
          "CH₄ < C(s) < C₈H₁₈",
        ],
        answerIndex: 0,
        hints: [
          "Compare the H : C atomic ratio of each fuel: CH₄ (4 : 1), C₈H₁₈ (2.25 : 1), C(s) (0 : 1).",
          "Higher H : C ratio means more exothermic heat comes from forming H₂O rather than CO₂!",
        ],
        explanation:
          "As the H : C ratio decreases from CH₄ (4 : 1) to C₈H₁₈ (2.25 : 1) to coal C(s) (0 : 1), a smaller fraction of combustion heat comes from forming H₂O and a larger mass of CO₂ is emitted per kJ released. Ranking C(s) lowest confuses fewer atoms in the formula with lower CO₂ per kJ.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Anode oxidation and proton transport in PEM fuel cells",
        question:
          "In an **acidic PEM** hydrogen–oxygen fuel cell, what reaction occurs at the **anode**, and which species migrates through the polymer electrolyte membrane from anode to cathode?",
        options: [
          "O₂(g) is reduced to H₂O(l), and OH⁻ ions migrate across the membrane to the cathode.",
          "H₂(g) is reduced to H⁻(aq), and electrons migrate through the polymer membrane to the cathode.",
          "H₂O(l) is oxidised to O₂(g), and H⁺ ions migrate across the membrane to the anode.",
          "H₂(g) is oxidised to H⁺(aq) and electrons, and H⁺ ions migrate across the membrane to the cathode.",
        ],
        answerIndex: 3,
        hints: [
          "Oxidation always occurs at the anode (An Ox): H₂(g) → 2H⁺(aq) + 2e⁻.",
          "Electrons travel through the external circuit to do electrical work, while protons cross the proton-exchange membrane.",
        ],
        explanation:
          "At the acidic PEM anode, hydrogen is oxidised via H₂(g) → 2H⁺(aq) + 2e⁻; electrons flow through the external wire while H⁺ ions cross the proton-exchange membrane to react with O₂ at the cathode. Thinking electrons flow through the membrane or OH⁻ migrates in an acidic PEM cell are classic distractors.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Fuel cell vs internal combustion efficiency",
        question:
          "Why does a hydrogen–oxygen fuel cell achieve significantly higher energy efficiency (~50–60%) than an internal combustion engine (~25–30%)?",
        options: [
          "A fuel cell burns hydrogen at a higher flame temperature so more heat converts into kinetic energy.",
          "A fuel cell converts chemical energy directly into electrical energy, avoiding large thermal waste-heat losses.",
          "A fuel cell releases a more exothermic ΔH_c⊖ per mole of H₂ than burning H₂ in a combustion cylinder.",
          "A fuel cell operates without needing oxygen, eliminating heat lost to warming nitrogen in air.",
        ],
        answerIndex: 1,
        hints: [
          "Does the enthalpy change ΔH of 2H₂ + O₂ → 2H₂O depend on the route taken? (Hess's Law!)",
          "Contrast direct electrochemical conversion with burning fuel into thermal energy first.",
        ],
        explanation:
          "A fuel cell converts chemical energy directly into electrical energy via redox half-reactions, bypassing the large waste-heat losses inherent in combustion heat engines. Claiming a fuel cell has a larger |ΔH| violates Hess's Law because initial reactants and final product (H₂O) are identical.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Balancing incomplete combustion to soot",
        question:
          "Which balanced equation represents **incomplete combustion** of propane (`C₃H₈`) in limited oxygen producing carbon soot (`C(s)`) and liquid water?",
        options: [
          "C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(l)",
          "C₃H₈(g) + 3.5O₂(g) → 3CO(g) + 4H₂O(l)",
          "C₃H₈(g) + 2O₂(g) → 3C(s) + 4H₂O(l)",
          "C₃H₈(g) + 4O₂(g) → 3C(s) + 4H₂O(l)",
        ],
        answerIndex: 2,
        hints: [
          "Look for solid carbon soot C(s) on the product side, not CO₂(g) or CO(g).",
          "Balance oxygen atoms carefully: 4H₂O contains 4 oxygen atoms, requiring how many O₂ molecules?",
        ],
        explanation:
          "Forming 3C(s) and 4H₂O(l) from C₃H₈(g) requires 4 oxygen atoms, i.e. 2O₂(g): C₃H₈(g) + 2O₂(g) → 3C(s) + 4H₂O(l). Using 4O₂(g) leaves 8 oxygen atoms on the left versus 4 on the right, while 5O₂ and 3.5O₂ form CO₂ and CO respectively.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Three-equation algebraic Hess's Law",
        question:
          "Given:\n\n1. `C(s) + O₂(g) → CO₂(g)`   `ΔH₁ = −394 kJ`\n2. `2H₂(g) + O₂(g) → 2H₂O(l)`   `ΔH₂ = −572 kJ`\n3. `CH₃COOH(l) + 2O₂(g) → 2CO₂(g) + 2H₂O(l)`   `ΔH₃ = −874 kJ`\n\nWhat is `ΔH_f⊖` of liquid ethanoic acid, `2C(s) + 2H₂(g) + O₂(g) → CH₃COOH(l)`?",
        options: [
          "−1058 kJ mol⁻¹",
          "+486 kJ mol⁻¹",
          "−92 kJ mol⁻¹",
          "−486 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Check coefficients: equation (2) ALREADY has 2H₂(g), so do NOT double ΔH₂!",
          "Combine 2 × (1) + 1 × (2) − (3) and check that 2CO₂, 2H₂O, and 2O₂ cancel cleanly.",
        ],
        explanation:
          "Combining 2 × (1) + (2) − (3) yields 2C(s) + 2H₂(g) + O₂(g) → CH₃COOH(l) with ΔH_f⊖ = 2(−394) + (−572) − (−874) = −788 − 572 + 874 = −486 kJ mol⁻¹. Mistakenly doubling equation (2) because the target has 2H₂(g) gives the trap −1058 kJ mol⁻¹, and forgetting to double equation (1) gives −92 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Multi-bond combustion counting in propane",
        question:
          "Estimate `ΔH` for gaseous propane combustion, `C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(g)`, using average bond enthalpies (`kJ mol⁻¹`): `C−C = 346`, `C−H = 414`, `O=O = 498`, `C=O = 804`, `O−H = 463`.",
        options: [
          "−2034 kJ mol⁻¹",
          "+2034 kJ mol⁻¹",
          "−1688 kJ mol⁻¹",
          "+378 kJ mol⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Sketch propane `CH₃−CH₂−CH₃`: 2 C−C bonds (NOT 3!) and 8 C−H bonds, plus 5 O=O bonds.",
          "Products contain 3 CO₂ (= 6 C=O bonds) and 4 H₂O (= 8 O−H bonds).",
        ],
        explanation:
          "Bonds broken = 2(346) + 8(414) + 5(498) = 692 + 3312 + 2490 = 6494 kJ mol⁻¹. Bonds formed = 6(804) + 8(463) = 4824 + 3704 = 8528 kJ mol⁻¹. Thus ΔH = 6494 − 8528 = −2034 kJ mol⁻¹. Counting 3 C−C bonds in a 3-carbon chain yields −1688 kJ mol⁻¹, and counting only 3 C=O bonds gives +378 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Adjusting ΔH_c⊖ for H₂O(g) vs H₂O(l)",
        question:
          "Given `ΔH_c⊖[C₂H₆(g)] = −1560 kJ mol⁻¹` (forming liquid `H₂O(l)`) and `ΔH_vap⊖[H₂O(l)] = +44 kJ mol⁻¹`, what is `ΔH` for `C₂H₆(g) + 3.5O₂(g) → 2CO₂(g) + 3H₂O(g)`?",
        options: [
          "−1692 kJ mol⁻¹",
          "−1516 kJ mol⁻¹",
          "−1428 kJ mol⁻¹",
          "−1604 kJ mol⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "Start from C₂H₆(g) + 3.5O₂(g) → 2CO₂(g) + 3H₂O(l) (−1560 kJ mol⁻¹) and add 3H₂O(l) → 3H₂O(g).",
          "Vaporising 3 moles of water is endothermic (+3 × 44 = +132 kJ), making the net reaction LESS exothermic.",
        ],
        explanation:
          "Adding 3H₂O(l) → 3H₂O(g) (ΔH = +3 × 44 = +132 kJ) to standard ethane combustion (−1560 kJ) gives ΔH = −1560 + 132 = −1428 kJ mol⁻¹. Subtracting 132 kJ gives the trap −1692 kJ mol⁻¹ (wrong vaporisation direction), and forgetting the coefficient 3 gives −1516 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m5-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "hess-bond-enthalpies-fuels",
        strategy: "Applying specific energy vs energy density to engineering",
        question:
          "Why is **energy density** (`kJ dm⁻³`) typically more critical than **specific energy** (`kJ g⁻¹`) for compact passenger vehicles, whereas **specific energy** dominates for aircraft and rockets?",
        options: [
          "Compact cars burn solid fuels with fixed mass, whereas rockets burn high-density compressed liquids.",
          "Passenger cars face tight fuel-tank volume limits, whereas aircraft and rockets are severely constrained by fuel mass for lift.",
          "Energy density measures kJ per mole of CO₂ emitted, whereas specific energy measures engine speed.",
          "Passenger cars require endothermic fuels to prevent overheating, whereas aircraft require exothermic fuels.",
        ],
        answerIndex: 1,
        hints: [
          "Match each quantity to its denominator: specific energy = energy / MASS; energy density = energy / VOLUME.",
          "Think about what limits a rocket launch (weight) versus fitting a fuel tank inside a small car chassis (volume).",
        ],
        explanation:
          "Specific energy (kJ g⁻¹) measures energy per unit mass, which is paramount for aviation and rocketry where extra weight directly penalises lift and payload. Energy density (kJ dm⁻³) measures energy per unit volume, which governs how much driving range fits inside a compact car fuel tank. Mixing up mass and volume denominators is the standard error.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M6: HL Born–Haber Cycles, Solution Energetics & Spontaneity (20 Qs)
  // answerIndex spread: [5, 5, 5, 5]
  // ===========================================================================
  {
    id: "r1-energetics-spontaneity-m6",
    title: "MCQ Set 6 · Born–Haber Cycles, Hydration & Spontaneity (HL)",
    level: "HL",
    questions: [
      {
        id: "r1-energetics-spontaneity-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "born-haber-solution-hl",
        strategy: "Definition of standard enthalpy of hydration",
        question:
          "Which thermochemical equation correctly represents the **standard enthalpy of hydration**, `ΔH_hyd⊖`, of the sulfate ion, `SO₄²⁻`?",
        options: [
          "SO₄²⁻(g) → SO₄²⁻(aq)",
          "SO₄²⁻(aq) → SO₄²⁻(g)",
          "Na₂SO₄(s) → 2Na⁺(aq) + SO₄²⁻(aq)",
          "S(s) + 2O₂(g) + 2e⁻ → SO₄²⁻(aq)",
        ],
        answerIndex: 0,
        hints: [
          "Hydration begins with 1 mole of isolated GASEOUS ions and surrounds them with water to form aqueous ions.",
          "Is hydration exothermic (g → aq) or endothermic (aq → g)?",
        ],
        explanation:
          "Standard enthalpy of hydration is the exothermic enthalpy change when 1 mole of gaseous ions dissolves in excess water to form an infinitely dilute aqueous solution: SO₄²⁻(g) → SO₄²⁻(aq). Starting from solid Na₂SO₄(s) represents enthalpy of solution rather than hydration.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "born-haber-solution-hl",
        strategy: "Hydration enthalpy trend down Group 17",
        question:
          "Which sequence orders the gaseous halide ions from **least exothermic** to **most exothermic** enthalpy of hydration (`ΔH_hyd⊖`, smallest `|ΔH_hyd⊖|` to largest)?",
        options: [
          "F⁻ < Cl⁻ < Br⁻ < I⁻",
          "Cl⁻ < F⁻ < Br⁻ < I⁻",
          "I⁻ < Br⁻ < Cl⁻ < F⁻",
          "I⁻ < Cl⁻ < Br⁻ < F⁻",
        ],
        answerIndex: 2,
        hints: [
          "All four halide ions share the same −1 charge — so what controls charge density?",
          "Smaller ionic radius allows water's δ⁺ hydrogens to approach closer, releasing more energy on hydration.",
        ],
        explanation:
          "All halide ions carry a −1 charge, so charge density increases as ionic radius decreases up Group 17 from I⁻ to F⁻. Stronger ion–dipole attractions make hydration progressively more exothermic: I⁻ (−293) < Br⁻ (−328) < Cl⁻ (−359) < F⁻ (−506 kJ mol⁻¹). Reversing the order confuses larger surface area with stronger electrostatic attraction.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "born-haber-solution-hl",
        strategy: "Ionic radius control of lattice enthalpy at fixed charge",
        question:
          "Both `MgO` and `CaS` consist of `2+` and `2−` ions, yet `ΔH_lat⊖(MgO)` (`+3791 kJ mol⁻¹`) is substantially larger than `ΔH_lat⊖(CaS)` (`+3013 kJ mol⁻¹`). Why?",
        options: [
          "MgO has a greater product of ionic charges (q₊ × q₋) than CaS.",
          "Mg²⁺ and O²⁻ have smaller ionic radii than Ca²⁺ and S²⁻, giving a shorter inter-ionic distance and stronger electrostatic attraction.",
          "Sulfur has a more endothermic second electron affinity than oxygen, weakening the CaS lattice.",
          "Ca²⁺ and S²⁻ have higher electronegativity difference than Mg²⁺ and O²⁻, reducing ionic character.",
        ],
        answerIndex: 1,
        hints: [
          "Recall Coulomb's law for lattice enthalpy: ΔH_lat ∝ (q₊ × q₋) / (r₊ + r₋).",
          "Since q₊ × q₋ = 4 for both salts, compare the denominator (r₊ + r₋) of MgO versus CaS.",
        ],
        explanation:
          "Because both compounds contain 2+ and 2− ions, the charge product is identical; however, Mg²⁺ and O²⁻ have smaller ionic radii than Ca²⁺ and S²⁻, so (r₊ + r₋) is smaller in MgO and Coulombic attraction is much stronger. Blaming electron affinity confuses atomic formation steps with lattice separation energy.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "born-haber-solution-hl",
        strategy: "Solving a Born–Haber cycle for EA₁",
        question:
          "Calculate the **first electron affinity of bromine**, `EA₁(Br)`, using a Born–Haber cycle for `NaBr(s)` given (`kJ mol⁻¹`): `ΔH_f⊖(NaBr) = −361`, `ΔH_at⊖(Na) = +108`, `IE₁(Na) = +496`, `ΔH_at⊖(½Br₂) = +112`, and `ΔH_lat⊖(NaBr) = +752` (IB endothermic convention).",
        options: [
          "+325 kJ mol⁻¹",
          "−213 kJ mol⁻¹",
          "+397 kJ mol⁻¹",
          "−325 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Write the cycle: ΔH_f⊖ = ΔH_at(Na) + IE₁(Na) + ΔH_at(½Br₂) + EA₁(Br) − ΔH_lat⊖(NaBr).",
          "Substitute −361 = 108 + 496 + 112 + EA₁(Br) − 752 and solve for EA₁(Br).",
        ],
        explanation:
          "Simplifying −361 = (108 + 496 + 112 − 752) + EA₁(Br) gives −361 = −36 + EA₁(Br), so EA₁(Br) = −325 kJ mol⁻¹. Omitting ΔH_at(½Br₂) = +112 gives −213 kJ mol⁻¹, and using +361 instead of −361 for ΔH_f⊖ gives +397 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "born-haber-solution-hl",
        strategy: "MX₂ Born–Haber using ΔH_at⊖(½Cl₂) instead of E(Cl−Cl)",
        question:
          "Calculate `ΔH_lat⊖` (IB endothermic convention) of strontium chloride, `SrCl₂(s)`, given (`kJ mol⁻¹`): `ΔH_f⊖(SrCl₂) = −829`, `ΔH_at⊖(Sr) = +164`, `IE₁(Sr) = +550`, `IE₂(Sr) = +1064`, `ΔH_at⊖(½Cl₂) = +121`, `EA₁(Cl) = −349`.",
        options: [
          "+2030 kJ mol⁻¹",
          "+2500 kJ mol⁻¹",
          "+2151 kJ mol⁻¹",
          "+493 kJ mol⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "Look closely at the chlorine atomisation datum: ΔH_at⊖(½Cl₂) produces only ONE Cl(g) atom, so you MUST multiply it by 2!",
          "Also multiply EA₁(Cl) by 2, then compute ΔH_lat⊖ = (gaseous-ion sum) − ΔH_f⊖.",
        ],
        explanation:
          "Gaseous-ion sum = 164 + 550 + 1064 + 2(121) + 2(−349) = 1778 + 242 − 698 = +1322 kJ mol⁻¹. Thus ΔH_lat⊖ = 1322 − (−829) = +2151 kJ mol⁻¹. Forgetting to double ΔH_at⊖(½Cl₂) gives +2030 kJ mol⁻¹, forgetting to double EA₁(Cl) gives +2500 kJ mol⁻¹, and adding −829 gives +493 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "born-haber-solution-hl",
        strategy: "MX₂ enthalpy of solution stoichiometry",
        question:
          "Barium hydroxide, `Ba(OH)₂(s)`, has `ΔH_lat⊖ = +2276 kJ mol⁻¹` (IB endothermic convention), `ΔH_hyd⊖(Ba²⁺) = −1361 kJ mol⁻¹`, and `ΔH_hyd⊖(OH⁻) = −460 kJ mol⁻¹`. What is `ΔH_sol⊖` of `Ba(OH)₂(s)`?",
        options: [
          "−5 kJ mol⁻¹",
          "+455 kJ mol⁻¹",
          "+5 kJ mol⁻¹",
          "−455 kJ mol⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "One mole of Ba(OH)₂(s) dissolves into 1 mol Ba²⁺(aq) and 2 mol OH⁻(aq).",
          "Compute ΔH_sol⊖ = +2276 + (−1361) + 2(−460).",
        ],
        explanation:
          "ΔH_sol⊖ = ΔH_lat⊖ + ΔH_hyd⊖(Ba²⁺) + 2·ΔH_hyd⊖(OH⁻) = +2276 − 1361 − 920 = −5 kJ mol⁻¹ (slightly exothermic). Forgetting to multiply ΔH_hyd⊖(OH⁻) by 2 produces the classic stoichiometry error +455 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "born-haber-solution-hl",
        strategy: "Solving M₂X solution cycle for anion hydration",
        question:
          "Sodium sulfide, `Na₂S(s)`, dissolves with `ΔH_sol⊖ = −64 kJ mol⁻¹`. Given `ΔH_lat⊖(Na₂S) = +2203 kJ mol⁻¹` (IB endothermic convention) and `ΔH_hyd⊖(Na⁺) = −424 kJ mol⁻¹`, what is `ΔH_hyd⊖(S²⁻)`?",
        options: [
          "−1843 kJ mol⁻¹",
          "−1291 kJ mol⁻¹",
          "−710 kJ mol⁻¹",
          "−1419 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Write the full equation with stoichiometry: ΔH_sol⊖ = ΔH_lat⊖ + 2·ΔH_hyd⊖(Na⁺) + ΔH_hyd⊖(S²⁻).",
          "Substitute −64 = 2203 + 2(−424) + ΔH_hyd⊖(S²⁻) and solve.",
        ],
        explanation:
          "Substituting gives −64 = 2203 − 848 + ΔH_hyd⊖(S²⁻) = 1355 + ΔH_hyd⊖(S²⁻), so ΔH_hyd⊖(S²⁻) = −64 − 1355 = −1419 kJ mol⁻¹. Omitting the factor of 2 on Na⁺ gives −1843 kJ mol⁻¹, and mistakenly using +64 for ΔH_sol⊖ gives −1291 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "born-haber-solution-hl",
        strategy: "Anion polarisability in MgI₂ vs MgF₂",
        question:
          "The experimental Born–Haber lattice enthalpy of `MgI₂` (`+2327 kJ mol⁻¹`) is nearly 20% higher than its theoretical purely ionic value (`+1944 kJ mol⁻¹`), whereas `MgF₂` agrees within 2% (`+2961` vs `+2913 kJ mol⁻¹`). Why?",
        options: [
          "I⁻ is smaller and more electronegative than F⁻, giving stronger purely electrostatic attraction.",
          "The large, diffuse I⁻ electron cloud is strongly polarised by Mg²⁺ to introduce covalent character, whereas small F⁻ resists polarisation.",
          "MgI₂ contains a higher charge product than MgF₂ because iodine forms multiple covalent bonds.",
          "Fluoride ions polarise Mg²⁺ more effectively than iodide ions, reducing the measured lattice enthalpy.",
        ],
        answerIndex: 1,
        hints: [
          "Both compounds contain the exact same strongly polarising Mg²⁺ cation — focus on the difference between I⁻ and F⁻!",
          "Which anion has outer electrons held loosely far from the nucleus and is therefore easily distorted?",
        ],
        explanation:
          "Small, doubly charged Mg²⁺ has high charge density and strongly polarises the large, diffuse electron cloud of I⁻, adding extra covalent bond strength beyond the pure ionic model. Tiny F⁻ holds its valence electrons tightly and resists distortion, so MgF₂ remains almost purely ionic. Saying F⁻ polarises Mg²⁺ reverses which ion distorts which.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "born-haber-solution-hl",
        strategy: "Arrow directions on a Born–Haber energy ladder",
        question:
          "On a Born–Haber energy-level diagram for `Li₂S(s)` plotted with enthalpy increasing upwards, which step is drawn as a **downward-pointing** arrow?",
        options: [
          "S(g) + e⁻ → S⁻(g)",
          "S⁻(g) + e⁻ → S²⁻(g)",
          "Li₂S(s) → 2Li⁺(g) + S²⁻(g)",
          "2Li(g) → 2Li⁺(g) + 2e⁻",
        ],
        answerIndex: 0,
        hints: [
          "On an enthalpy ladder, downward arrows represent EXOTHERMIC steps (ΔH < 0).",
          "Check the sign of EA₁(S), EA₂(S), IE₁(Li), and the IB dissociation lattice enthalpy of Li₂S(s).",
        ],
        explanation:
          "Adding the first electron to a neutral sulfur atom, S(g) + e⁻ → S⁻(g), is exothermic (EA₁ < 0) and points downwards. By contrast, EA₂(S) is endothermic (repulsion between S⁻ and e⁻), ionisation energy is endothermic, and IB lattice enthalpy (solid → gaseous ions) points upwards.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "born-haber-solution-hl",
        strategy: "Using Born–Haber cycles to explain ionic stoichiometry",
        question:
          "For hypothetical `MgCl(s)` (`Mg⁺Cl⁻`), given (`kJ mol⁻¹`): `ΔH_at⊖(Mg) = +147`, `IE₁(Mg) = +738`, `ΔH_at⊖(½Cl₂) = +121`, `EA₁(Cl) = −349`, and estimated `ΔH_lat⊖(MgCl) = +760`, what is `ΔH_f⊖[MgCl(s)]`, and why does `MgCl₂(s)` (`ΔH_f⊖ = −641 kJ mol⁻¹`) form instead?",
        options: [
          "ΔH_f⊖ = +103 kJ mol⁻¹; MgCl(s) is endothermic so it cannot form from its elements.",
          "ΔH_f⊖ = −103 kJ mol⁻¹; MgCl₂(s) forms because IE₂(Mg) is smaller than IE₁(Mg).",
          "ΔH_f⊖ = −103 kJ mol⁻¹; MgCl₂(s) is far more exothermic because its much larger ΔH_lat⊖ outweighs IE₂(Mg).",
          "ΔH_f⊖ = −657 kJ mol⁻¹; MgCl₂(s) forms solely because Cl₂ cannot react in a 1 : 1 molar ratio.",
        ],
        answerIndex: 2,
        hints: [
          "Calculate ΔH_f⊖(MgCl) = 147 + 738 + 121 − 349 − 760.",
          "Even if MgCl(s) is exothermic, compare −103 kJ mol⁻¹ against −641 kJ mol⁻¹ for MgCl₂(s) and consider what pays for IE₂(Mg).",
        ],
        explanation:
          "ΔH_f⊖(MgCl) = 147 + 738 + 121 − 349 − 760 = −103 kJ mol⁻¹. Although MgCl(s) would be mildly exothermic, MgCl₂(s) (−641 kJ mol⁻¹) is vastly more stable because the huge 2+ lattice enthalpy (+2540 kJ mol⁻¹) far outweighs the cost of IE₂(Mg) (+1451 kJ mol⁻¹). Assuming MgCl(s) must be endothermic is a subtle misconception.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Identifying Δn_gas = 0 near-zero entropy change",
        question:
          "For which chemical process is the standard entropy change `ΔS⊖` predicted to be **closest to zero**?",
        options: [
          "2NH₃(g) → N₂(g) + 3H₂(g)",
          "NH₃(g) + HCl(g) → NH₄Cl(s)",
          "H₂O(l) → H₂O(g)",
          "H₂(g) + I₂(g) → 2HI(g)",
        ],
        answerIndex: 3,
        hints: [
          "Calculate Δn_gas = n_gas(products) − n_gas(reactants) for each process.",
          "When Δn_gas = 0 and molecular complexity is similar on both sides, ΔS⊖ is very small.",
        ],
        explanation:
          "In H₂(g) + I₂(g) → 2HI(g), 2 moles of diatomic gas convert into 2 moles of diatomic gas (Δn_gas = 0), so ΔS⊖ is very small. The other processes have Δn_gas = +2, −2, and +1 respectively, giving large positive or negative entropy changes.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Calculating ΔS⊖ for CO oxidation",
        question:
          "Calculate `ΔS⊖` for `2CO(g) + O₂(g) → 2CO₂(g)` given standard molar entropies `S⊖` (`J K⁻¹ mol⁻¹`): `CO(g) = 198`, `O₂(g) = 205`, `CO₂(g) = 214`.",
        options: [
          "+173 J K⁻¹ mol⁻¹",
          "−173 J K⁻¹ mol⁻¹",
          "−189 J K⁻¹ mol⁻¹",
          "+25 J K⁻¹ mol⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Predict the sign first: 3 mol gas → 2 mol gas means ΔS⊖ MUST be negative!",
          "Compute 2(214) − [2(198) + 205].",
        ],
        explanation:
          "ΔS⊖ = 2(214) − [2(198) + 205] = 428 − 601 = −173 J K⁻¹ mol⁻¹. Forgetting the coefficients of 2 gives −189 J K⁻¹ mol⁻¹, and reversing products minus reactants gives the sign error +173 J K⁻¹ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Entropy-driven endothermic spontaneity at 298 K",
        question:
          "At **298 K**, an endothermic reaction has `ΔH⊖ = +42.0 kJ mol⁻¹` and `ΔS⊖ = +160 J K⁻¹ mol⁻¹`. What is `ΔG⊖` at 298 K, and is the reaction spontaneous?",
        options: [
          "−5.7 kJ mol⁻¹, spontaneous",
          "+89.7 kJ mol⁻¹, non-spontaneous",
          "+5.7 kJ mol⁻¹, non-spontaneous",
          "−47 638 kJ mol⁻¹, spontaneous",
        ],
        answerIndex: 0,
        hints: [
          "Convert ΔS⊖ = +160 J K⁻¹ mol⁻¹ to +0.160 kJ K⁻¹ mol⁻¹ by dividing by 1000.",
          "Compute ΔG⊖ = 42.0 − (298 × 0.160) and check whether the result is < 0 or > 0.",
        ],
        explanation:
          "Converting ΔS⊖ = +0.160 kJ K⁻¹ mol⁻¹ gives ΔG⊖ = +42.0 − (298 × 0.160) = 42.0 − 47.68 = −5.7 kJ mol⁻¹, so the reaction is spontaneous at 298 K. Forgetting to divide by 1000 gives −47 638 kJ mol⁻¹, and adding TΔS gives +89.7 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Crossover temperature converted to °C",
        question:
          "The dehydration of gypsum, `CaSO₄·2H₂O(s) → CaSO₄(s) + 2H₂O(g)`, has `ΔH⊖ = +105 kJ mol⁻¹` and `ΔS⊖ = +290 J K⁻¹ mol⁻¹`. Above what minimum temperature (in **°C**) does this dehydration become spontaneous?",
        options: [
          "362 °C",
          "635 °C",
          "89 °C",
          "0.362 °C",
        ],
        answerIndex: 2,
        hints: [
          "First find the crossover temperature in KELVIN using T = ΔH / (ΔS / 1000) = 105 / 0.290.",
          "Then convert Kelvin to degrees Celsius by subtracting 273!",
        ],
        explanation:
          "Setting ΔG = 0 gives T = 105 / 0.290 = 362 K. Converting to Celsius yields 362 − 273 = 89 °C. Stopping at 362 K without subtracting 273 gives the 362 °C trap, adding 273 gives 635 °C, and forgetting ÷ 1000 gives 0.362 °C.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Hess's Law with ΔG_f⊖ for ethene hydration",
        question:
          "Calculate `ΔG⊖` at 298 K for `C₂H₄(g) + H₂O(g) → C₂H₅OH(g)` given `ΔG_f⊖` (`kJ mol⁻¹`): `C₂H₄(g) = +68`, `H₂O(g) = −229`, `C₂H₅OH(g) = −169`.",
        options: [
          "+8 kJ mol⁻¹",
          "−330 kJ mol⁻¹",
          "−466 kJ mol⁻¹",
          "−8 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Use ΔG⊖ = ΣΔG_f⊖(products) − ΣΔG_f⊖(reactants).",
          "Sum the reactants carefully first: +68 + (−229) = −161 kJ mol⁻¹, then compute −169 − (−161).",
        ],
        explanation:
          "ΣΔG_f⊖(reactants) = +68 + (−229) = −161 kJ mol⁻¹. Therefore ΔG⊖ = −169 − (−161) = −169 + 161 = −8 kJ mol⁻¹. Missing the double negative gives −330 kJ mol⁻¹, and reversing products minus reactants gives +8 kJ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Positive gradient on a ΔG vs T graph means ΔS < 0",
        question:
          "A straight-line plot of `ΔG` (`kJ mol⁻¹`) against Kelvin temperature `T` (`K`) for an exothermic gas synthesis has a **y-intercept of `−92 kJ mol⁻¹`** and crosses `ΔG = 0` at **T = 460 K**. What are the **gradient** of the line and `ΔS⊖`?",
        options: [
          "Gradient = +0.200 kJ K⁻¹ mol⁻¹; ΔS⊖ = +200 J K⁻¹ mol⁻¹",
          "Gradient = +0.200 kJ K⁻¹ mol⁻¹; ΔS⊖ = −200 J K⁻¹ mol⁻¹",
          "Gradient = −0.200 kJ K⁻¹ mol⁻¹; ΔS⊖ = +200 J K⁻¹ mol⁻¹",
          "Gradient = +0.200 kJ K⁻¹ mol⁻¹; ΔS⊖ = −0.200 J K⁻¹ mol⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Compute the rise over run from (0, −92) to (460, 0): the line slopes UPWARDS (+0.200 kJ K⁻¹ mol⁻¹).",
          "In ΔG = ΔH − TΔS, the gradient equals −ΔS⊖ — flip the sign AND convert kJ to J!",
        ],
        explanation:
          "Gradient = (0 − (−92)) / (460 − 0) = +0.200 kJ K⁻¹ mol⁻¹. Because gradient = −ΔS⊖, ΔS⊖ = −0.200 kJ K⁻¹ mol⁻¹ = −200 J K⁻¹ mol⁻¹. Assuming gradient = +ΔS⊖ gives the classic HL sign trap +200 J K⁻¹ mol⁻¹, and forgetting ×1000 gives −0.200 J K⁻¹ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Identifying never-spontaneous (+ΔH, −ΔS) reactions",
        question:
          "Which reaction is **never thermodynamically spontaneous** at any temperature?",
        options: [
          "2N₂O(g) → 2N₂(g) + O₂(g)   (ΔH⊖ = −164 kJ mol⁻¹)",
          "PCl₅(g) → PCl₃(g) + Cl₂(g)   (ΔH⊖ = +88 kJ mol⁻¹)",
          "2C(s) + 2H₂(g) → C₂H₄(g)   (ΔH⊖ = +52 kJ mol⁻¹)",
          "HCl(g) + NH₃(g) → NH₄Cl(s)   (ΔH⊖ = −176 kJ mol⁻¹)",
        ],
        answerIndex: 2,
        hints: [
          "For ΔG = ΔH − TΔS to remain positive at ALL temperatures, we need ΔH⊖ > 0 AND ΔS⊖ < 0.",
          "Check Δn_gas for each endothermic reaction!",
        ],
        explanation:
          "For 2C(s) + 2H₂(g) → C₂H₄(g), ΔH⊖ is positive (+52 kJ mol⁻¹) AND 2 moles of gas decrease to 1 mole of gas (Δn_gas = −1 ⇒ ΔS⊖ < 0), so −TΔS⊖ is also positive and ΔG > 0 at every temperature. PCl₅ dissociation has Δn_gas = +1 (spontaneous at high T), and the exothermic reactions are spontaneous at all T or low T.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Entropy of vaporisation at boiling-point equilibrium",
        question:
          "Liquid bromine boils at **332 K** (`59 °C`) under 100 kPa with `ΔH_vap⊖ = +30.9 kJ mol⁻¹`. Since `Br₂(l) ⇌ Br₂(g)` is at dynamic equilibrium (`ΔG = 0`) at its boiling point, what is `ΔS_vap⊖` of bromine?",
        options: [
          "+93.1 J K⁻¹ mol⁻¹",
          "+524 J K⁻¹ mol⁻¹",
          "+0.0931 J K⁻¹ mol⁻¹",
          "−93.1 J K⁻¹ mol⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Set ΔG = ΔH_vap⊖ − T_b ΔS_vap⊖ = 0 ⇒ ΔS_vap⊖ = ΔH_vap⊖ / T_b.",
          "Convert +30.9 kJ mol⁻¹ to +30 900 J mol⁻¹ and divide by T_b in KELVIN (332 K)!",
        ],
        explanation:
          "At the normal boiling point, ΔG = 0 gives ΔS_vap⊖ = 30 900 J mol⁻¹ / 332 K = +93.1 J K⁻¹ mol⁻¹. Dividing by 59 °C instead of 332 K gives the Celsius trap +524 J K⁻¹ mol⁻¹, and forgetting kJ → J yields +0.0931 J K⁻¹ mol⁻¹.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Breakdown of constant-ΔH/ΔS assumption at phase changes",
        question:
          "Why does extrapolating `ΔG(T) ≈ ΔH⊖(298 K) − TΔS⊖(298 K)` linearly from `298 K` to `450 K` at `100 kPa` become inaccurate for a reaction that produces `H₂O`?",
        options: [
          "Because the activation energy of water formation drops to zero above 373 K.",
          "Because standard entropy values become negative whenever temperature exceeds 373 K.",
          "Because the Second Law of Thermodynamics no longer applies above the boiling point of water.",
          "Because water boils from liquid to gas at 373 K, abruptly changing both ΔH and ΔS of the reaction.",
        ],
        answerIndex: 3,
        hints: [
          "What phase change occurs to liquid H₂O(l) at 373 K under 100 kPa pressure?",
          "Compare H and S of liquid water versus steam.",
        ],
        explanation:
          "Treating ΔH and ΔS as constant with temperature breaks down sharply across a phase change: at 373 K, H₂O(l) vaporises to H₂O(g), abruptly changing both ΔH (by +ΔH_vap) and ΔS (by +ΔS_vap) and kinking the ΔG vs T line. Claiming activation energy or S⊖ becomes negative confuses kinetics and absolute entropy with phase transitions.",
      },
      {
        id: "r1-energetics-spontaneity-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "entropy-gibbs-spontaneity-hl",
        strategy: "Rearranging ΔG = ΔH − TΔS for ΔH",
        question:
          "At **500 K**, a reaction has `ΔG = −15.0 kJ mol⁻¹` and `ΔS = +120 J K⁻¹ mol⁻¹`. What is `ΔH` for this reaction?",
        options: [
          "−75.0 kJ mol⁻¹",
          "+45.0 kJ mol⁻¹",
          "+75.0 kJ mol⁻¹",
          "+59 985 kJ mol⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Rearrange ΔG = ΔH − TΔS to solve for ΔH: ΔH = ΔG + TΔS.",
          "Convert ΔS = +0.120 kJ K⁻¹ mol⁻¹, then compute −15.0 + (500 × 0.120).",
        ],
        explanation:
          "Converting ΔS = +0.120 kJ K⁻¹ mol⁻¹ and rearranging gives ΔH = ΔG + TΔS = −15.0 + (500 × 0.120) = −15.0 + 60.0 = +45.0 kJ mol⁻¹. Subtracting TΔS instead of adding yields −75.0 kJ mol⁻¹, and forgetting ÷ 1000 yields +59 985 kJ mol⁻¹.",
      },
    ],
  },
];
