import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER M1: Acids, Bases & Redox Core (SL/HL) — answerIndex [2,0,3,1,0,2,1,3,2,0,1,3,0,2,1]
  // ===========================================================================
  {
    id: "r3-1-proton-electron-transfer-m1",
    title: "MCQ Set 1 · Acids, Bases & Redox Core (SL/HL)",
    level: "SL",
    questions: [
      {
        id: "r3-1-proton-electron-transfer-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "Which pair of species constitutes a Brønsted–Lowry conjugate acid–base pair?",
        options: [
          "H₂CO₃ and CO₃²⁻",
          "H₃O⁺ and OH⁻",
          "H₂PO₄⁻ and HPO₄²⁻",
          "NH₄⁺ and NH₂⁻",
        ],
        answerIndex: 2,
        hints: [
          "A conjugate acid–base pair differs by exactly one proton (H⁺) and one unit of charge.",
          "Count how many H⁺ ions separate each pair — several differ by two protons.",
        ],
        explanation:
          "H₂PO₄⁻ loses exactly one H⁺ to form HPO₄²⁻, so they form a conjugate acid–base pair. H₂CO₃/CO₃²⁻, H₃O⁺/OH⁻, and NH₄⁺/NH₂⁻ all differ by two protons rather than one.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "What is the pH of a 0.0050 mol dm⁻³ aqueous solution of the strong base barium hydroxide, Ba(OH)₂(aq), at 298 K (K_w = 1.00 × 10⁻¹⁴)?",
        options: ["12.00", "11.70", "2.00", "2.30"],
        answerIndex: 0,
        hints: [
          "Write the complete dissociation equation for Ba(OH)₂(aq) — how many moles of OH⁻ form per mole of base?",
          "Find [OH⁻] = 2 × 0.0050 mol dm⁻³, then [H⁺] = K_w / [OH⁻], then pH = −log₁₀[H⁺].",
        ],
        explanation:
          "Ba(OH)₂ dissociates completely to give [OH⁻] = 2 × 0.0050 = 0.010 mol dm⁻³. So [H⁺] = K_w / [OH⁻] = 1.00 × 10⁻¹⁴ / 0.010 = 1.0 × 10⁻¹² mol dm⁻³ and pH = 12.00. (HL shortcut: pOH = 2.00, so pH = 14.00 − 2.00 = 12.00.) Forgetting the factor of 2 gives 11.70, while 2.00 is −log₁₀[OH⁻] (the pOH), not the pH.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "Which species is **amphoteric** (reacts with both acids and bases) but is **not amphiprotic** under the Brønsted–Lowry definition?",
        options: [
          "Hydrogencarbonate ion, HCO₃⁻(aq)",
          "Liquid water, H₂O(l)",
          "Dihydrogenphosphate ion, H₂PO₄⁻(aq)",
          "Aluminium oxide, Al₂O₃(s)",
        ],
        answerIndex: 3,
        hints: [
          "An amphiprotic species must be able to BOTH donate a proton (H⁺) and accept a proton.",
          "Check which substance contains no hydrogen atoms to donate as H⁺.",
        ],
        explanation:
          "Al₂O₃ reacts with both acids (forming Al³⁺) and strong bases (forming [Al(OH)₄]⁻), making it amphoteric, but it contains no hydrogen atoms so it cannot donate a proton and is not amphiprotic. HCO₃⁻, H₂O, and H₂PO₄⁻ are all amphiprotic.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "A student has 10.0 cm³ of HCl(aq) at pH 2.00 (298 K). What volume of distilled water must be added to raise its pH to 4.00?",
        options: ["20.0 cm³", "990 cm³", "1000 cm³", "90.0 cm³"],
        answerIndex: 1,
        hints: [
          "How does [H⁺] change when pH rises by 2.00 units from 2.00 to 4.00?",
          "A 100-fold decrease in [H⁺] requires a final total volume of 100 × 10.0 cm³ — remember to subtract the initial 10.0 cm³!",
        ],
        explanation:
          "Raising pH by 2.00 units decreases [H⁺] by a factor of 10² = 100, requiring a final volume of 10.0 × 100 = 1000 cm³. Since 10.0 cm³ of solution is already present, 1000 − 10.0 = 990 cm³ of distilled water must be added (1000 cm³ is the final volume, not the volume added).",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "Equal volumes of 0.10 mol dm⁻³ HCl(aq) and 0.10 mol dm⁻³ CH₃COOH(aq) are compared at 298 K. Which property is **identical** for both solutions?",
        options: [
          "Volume of 0.10 mol dm⁻³ NaOH(aq) required for complete neutralisation",
          "Initial rate of hydrogen evolution upon adding magnesium ribbon",
          "Electrical conductivity measured with inert platinum electrodes",
          "Measured hydrogen ion concentration and solution pH value",
        ],
        answerIndex: 0,
        hints: [
          "Strong and weak acids differ in their degree of dissociation at equilibrium, NOT in their total moles of ionisable protons.",
          "Think about how Le Chatelier's principle acts on CH₃COOH ⇌ H⁺ + CH₃COO⁻ as NaOH consumes H⁺.",
        ],
        explanation:
          "Both solutions contain the exact same moles of monoprotic acid, so both require the identical volume of 0.10 mol dm⁻³ NaOH for complete neutralisation. HCl has higher [H⁺], lower pH, higher electrical conductivity, and faster initial reaction rate with Mg.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "State",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "Why is unpolluted natural rainwater naturally acidic with a pH of approximately 5.6?",
        options: [
          "Atmospheric nitrogen reacts with rain to produce dilute nitric acid",
          "Volcanic sulfur dioxide always dominates global background precipitation",
          "Dissolved atmospheric carbon dioxide forms weak carbonic acid, H₂CO₃",
          "Autoionization of falling rainwater increases dramatically at low altitude",
        ],
        answerIndex: 2,
        hints: [
          "Which naturally abundant acidic oxide is always present in unpolluted air?",
        ],
        explanation:
          "Atmospheric CO₂ dissolves in water (CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻), naturally giving unpolluted rain a pH around 5.6. Acid rain is defined as precipitation with pH < 5.6 caused by stronger acids from SOₓ and NOₓ pollutants.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "What is the oxidation state of chromium in the dichromate ion, Cr₂O₇²⁻, and of oxygen in hydrogen peroxide, H₂O₂, respectively?",
        options: [
          "+3 and −2",
          "+6 and −1",
          "+7 and −1",
          "+6 and −2",
        ],
        answerIndex: 1,
        hints: [
          "In Cr₂O₇²⁻, set 2x + 7(−2) = −2 and solve for x.",
          "Hydrogen peroxide is a peroxide — oxygen does NOT have its usual −2 oxidation state.",
        ],
        explanation:
          "In Cr₂O₇²⁻, 2x − 14 = −2 gives x = +6. In the peroxide H₂O₂, H is +1 so 2(+1) + 2y = 0 gives y = −1. Using −2 for oxygen in peroxides is a classic exam slip.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "Consider the reaction: `Cl₂(aq) + 2Br⁻(aq) → 2Cl⁻(aq) + Br₂(aq)`. Which statement correctly identifies the oxidising agent and what happens to it?",
        options: [
          "Br⁻ is the oxidising agent because it loses electrons to form Br₂",
          "Cl₂ is the reducing agent because its oxidation state falls from 0 to −1",
          "Br⁻ is the oxidising agent because its oxidation state rises from −1 to 0",
          "Cl₂ is the oxidising agent because it gains electrons and is reduced to Cl⁻",
        ],
        answerIndex: 3,
        hints: [
          "Assign oxidation states to Cl and Br on both sides of the equation.",
          "An oxidising agent oxidises another species by taking its electrons — so the oxidising agent itself is reduced.",
        ],
        explanation:
          "Cl₂ drops from oxidation state 0 to −1 in Cl⁻, meaning it gains electrons (is reduced) and acts as the oxidising agent. Br⁻ loses electrons (is oxidised) and is therefore the reducing agent.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "In a working Daniell voltaic cell `Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)` with a `KNO₃(aq)` salt bridge, how do electrons and ions move?",
        options: [
          "Electrons move from Cu to Zn in the wire; NO₃⁻ migrates toward the Cu half-cell",
          "Electrons move from Zn to Cu through the salt bridge; K⁺ stays stationary",
          "Electrons move from Zn to Cu in the wire; NO₃⁻ migrates toward the Zn half-cell",
          "Electrons move from Cu to Zn through the salt bridge; K⁺ migrates to Zn",
        ],
        answerIndex: 2,
        hints: [
          "Zn is more reactive than Cu, so Zn is oxidised at the anode (Zn → Zn²⁺ + 2e⁻).",
          "Electrons travel only through external wires (anode → cathode), while anions migrate through the salt bridge toward the anode to maintain electrical neutrality.",
        ],
        explanation:
          "Zinc is oxidised at the negative anode, sending electrons through the external wire to the positive copper cathode. To balance the newly formed Zn²⁺ ions in the anode half-cell, NO₃⁻ anions migrate from the salt bridge toward the Zn half-cell (and K⁺ toward Cu).",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "*Extension (the Winkler method is not named in the 2025 guide):* a 100.0 cm³ sample of pond water is analysed by the Winkler method. The iodine liberated reacts completely with 10.0 cm³ of 0.00500 mol dm⁻³ Na₂S₂O₃(aq). What is the dissolved O₂ concentration in mg dm⁻³ (M(O₂) = 32.00 g mol⁻¹)?",
        options: ["4.00 mg dm⁻³", "8.00 mg dm⁻³", "16.0 mg dm⁻³", "1.00 mg dm⁻³"],
        answerIndex: 0,
        hints: [
          "First find n(S₂O₃²⁻) = c × V = 0.00500 × 0.0100 mol.",
          "Recall the overall Winkler ratio: 1 mol O₂ : 4 mol S₂O₃²⁻, then divide by 0.1000 dm³ and multiply by 32 000 mg mol⁻¹.",
        ],
        explanation:
          "n(S₂O₃²⁻) = 5.00 × 10⁻⁵ mol. Using the 1 O₂ : 4 S₂O₃²⁻ Winkler stoichiometry gives n(O₂) = 1.25 × 10⁻⁵ mol in 0.1000 dm³, so [O₂] = 1.25 × 10⁻⁴ mol dm⁻³. Multiplying by 32.00 × 1000 gives 4.00 mg dm⁻³. Using a 1:2 or 1:1 ratio produces the distractors 8.00 and 16.0 mg dm⁻³.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "Which statement is true for **both** a voltaic cell and an electrolytic cell?",
        options: [
          "The anode is negatively charged and attracts migrating cations",
          "Oxidation occurs at the anode and electrons leave the anode via the external wire",
          "The overall cell reaction is spontaneous with a negative Gibbs free energy change",
          "A salt bridge is required to separate two different aqueous half-cells",
        ],
        answerIndex: 1,
        hints: [
          "Remember the universal mnemonic An Ox, Red Cat — electrode reactions never swap.",
          "Check which properties flip between spontaneous voltaic cells and externally powered electrolytic cells.",
        ],
        explanation:
          "In every electrochemical cell, oxidation occurs at the anode (releasing electrons into the external wire) and reduction occurs at the cathode. Electrode polarity, spontaneity, and the need for a salt bridge differ between voltaic and electrolytic cells.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "At 298 K (K_w = 1.00 × 10⁻¹⁴), ethanoic acid (CH₃COOH) has pK_a = 4.76. What is the base dissociation constant, K_b, of its conjugate base CH₃COO⁻?",
        options: [
          "1.74 × 10⁻⁵",
          "1.74 × 10⁻⁹",
          "5.75 × 10⁻⁵",
          "5.75 × 10⁻¹⁰",
        ],
        answerIndex: 3,
        hints: [
          "Use the conjugate pair relationship pK_a + pK_b = 14.00 at 298 K.",
          "Calculate pK_b = 14.00 − 4.76 = 9.24, then evaluate K_b = 10^(−9.24).",
        ],
        explanation:
          "For a conjugate acid–base pair at 298 K, pK_b = 14.00 − 4.76 = 9.24, so K_b = 10^(−9.24) = 5.75 × 10⁻¹⁰. Note that 1.74 × 10⁻⁵ is K_a of the acid itself, not K_b of its conjugate base.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "Given standard reduction potentials `Fe²⁺(aq) + 2e⁻ ⇌ Fe(s)` (E⊖ = −0.45 V) and `Ag⁺(aq) + e⁻ ⇌ Ag(s)` (E⊖ = +0.80 V), what is E⊖_cell for the spontaneous voltaic cell `Fe(s) | Fe²⁺(aq) || Ag⁺(aq) | Ag(s)`?",
        options: ["+1.25 V", "+2.05 V", "+0.35 V", "+1.15 V"],
        answerIndex: 0,
        hints: [
          "Identify the cathode (higher E⊖) and anode (lower E⊖).",
          "Use E⊖_cell = E⊖_cathode − E⊖_anode — remember never to multiply E⊖ by stoichiometric coefficients!",
        ],
        explanation:
          "Ag⁺/Ag (+0.80 V) is the cathode and Fe²⁺/Fe (−0.45 V) is the anode, giving E⊖_cell = (+0.80) − (−0.45) = +1.25 V. Multiplying +0.80 V by 2 produces the common trap answer +2.05 V.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "State",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "Which set of conditions correctly defines the Standard Hydrogen Electrode (SHE) at E⊖ = 0.00 V?",
        options: [
          "1.0 mol dm⁻³ H₂SO₄(aq), H₂(g) at 100 kPa, 273 K, platinum electrode",
          "0.5 mol dm⁻³ HCl(aq), H₂(g) at 101 kPa, 298 K, graphite electrode",
          "1.0 mol dm⁻³ H⁺(aq), H₂(g) at 100 kPa, 298 K, platinised platinum electrode",
          "1.0 mol dm⁻³ H⁺(aq), H₂(g) at 100 Pa, 298 K, copper electrode",
        ],
        answerIndex: 2,
        hints: [
          "Check temperature (standard thermodynamic temperature is 298 K, NOT STP 273 K) and pressure (100 kPa).",
          "Check both the H⁺ concentration (1.0 mol dm⁻³) and the inert catalytic electrode material.",
        ],
        explanation:
          "The SHE requires 1.0 mol dm⁻³ H⁺(aq), H₂(g) at 100 kPa, temperature 298 K, and an inert platinised platinum electrode. 1.0 mol dm⁻³ H₂SO₄ would exceed 1.0 mol dm⁻³ H⁺, and 273 K is STP rather than standard state.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "A monoprotic weak acid HA has K_a = 1.0 × 10⁻⁵ at 298 K. What is the pH of a 0.10 mol dm⁻³ aqueous solution of HA?",
        options: ["1.00", "3.00", "5.00", "6.00"],
        answerIndex: 1,
        hints: [
          "Use the weak-acid small-x approximation: [H⁺] ≈ √(K_a × c).",
          "Evaluate √(1.0 × 10⁻⁵ × 0.10) = √(1.0 × 10⁻⁶), then take −log₁₀[H⁺].",
        ],
        explanation:
          "[H⁺] ≈ √(K_a × [HA]) = √(1.0 × 10⁻⁵ × 0.10) = √(1.0 × 10⁻⁶) = 1.0 × 10⁻³ mol dm⁻³, giving pH = −log₁₀(1.0 × 10⁻³) = 3.00. Treating HA as strong gives 1.00, while using pK_a directly gives 5.00.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "In the aqueous equilibrium `NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)`, which statement correctly identifies both Brønsted–Lowry conjugate acid–base pairs?",
        options: [
          "NH₃ / OH⁻ and H₂O / NH₄⁺",
          "NH₃ / H₂O and NH₄⁺ / OH⁻",
          "NH₃ / NH₂⁻ and H₃O⁺ / H₂O",
          "NH₄⁺ / NH₃ and H₂O / OH⁻",
        ],
        answerIndex: 3,
        hints: [
          "Pair each reactant with the product that differs from it by exactly one H⁺ ion.",
        ],
        explanation:
          "NH₃ accepts one H⁺ from H₂O to become its conjugate acid NH₄⁺, while H₂O donates one H⁺ to become its conjugate base OH⁻, giving the two conjugate pairs NH₄⁺/NH₃ and H₂O/OH⁻. Pairing reactant with reactant (NH₃/H₂O) or matching species that do not interconvert by one proton (NH₃/OH⁻) are common errors.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "A `1.0 × 10⁻⁶ mol dm⁻³` solution of `HCl(aq)` at 298 K is diluted by a factor of 1000 to `1.0 × 10⁻⁹ mol dm⁻³`. What is the approximate pH of the diluted solution, and why?",
        options: [
          "Just below 7.00, because water autoionization supplies about 10⁻⁷ mol dm⁻³ of H⁺",
          "Exactly 9.00, because taking −log₁₀(1.0 × 10⁻⁹) turns a very dilute acid alkaline",
          "Exactly 7.00, because diluting any strong acid past 10⁻⁷ mol dm⁻³ halts ionisation",
          "Just above 7.00, because chloride ions hydrolyse water to produce excess hydroxide",
        ],
        answerIndex: 0,
        hints: [
          "Can diluting an acid with neutral pure water ever make the solution alkaline (pH > 7)?",
          "Compare the added acid concentration (10⁻⁹ mol dm⁻³) with the H⁺ already present in pure water at 298 K (10⁻⁷ mol dm⁻³).",
        ],
        explanation:
          "Because water autoionization already provides ~1.0 × 10⁻⁷ mol dm⁻³ of H⁺ at 298 K, adding 1.0 × 10⁻⁹ mol dm⁻³ HCl leaves total [H⁺] slightly above 1.0 × 10⁻⁷ mol dm⁻³, giving pH ≈ 6.998 (just below 7.00). Blindly applying −log₁₀(10⁻⁹) produces the impossible trap answer of pH 9.00 for an acid.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "What is the oxidation state of hydrogen in sodium hydride (`NaH`) and of oxygen in oxygen difluoride (`OF₂`), respectively?",
        options: ["+1 and −2", "+1 and +2", "−1 and +2", "−1 and −1"],
        answerIndex: 2,
        hints: [
          "Sodium is always +1 in compounds; fluorine is the most electronegative element and is ALWAYS −1.",
          "Solve (+1) + x = 0 for NaH and y + 2(−1) = 0 for OF₂.",
        ],
        explanation:
          "In metal hydrides such as NaH, Na is +1 so hydrogen takes the exceptional −1 oxidation state. In OF₂, fluorine is always −1, forcing oxygen to +2 so the neutral molecule sums to zero. Applying the routine +1 for H and −2 for O gives the common distractor +1 and −2.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "Which balanced ionic equation does **not** represent a redox reaction?",
        options: [
          "2H₂O₂(aq) → 2H₂O(l) + O₂(g)",
          "Zn(s) + 2H⁺(aq) → Zn²⁺(aq) + H₂(g)",
          "Cl₂(aq) + 2I⁻(aq) → 2Cl⁻(aq) + I₂(aq)",
          "Cr₂O₇²⁻(aq) + 2OH⁻(aq) → 2CrO₄²⁻(aq) + H₂O(l)",
        ],
        answerIndex: 3,
        hints: [
          "Assign oxidation states to every element on both sides of each equation.",
          "A reaction is NOT redox if zero elements change oxidation state — check chromium in Cr₂O₇²⁻ versus CrO₄²⁻.",
        ],
        explanation:
          "In Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O, chromium remains +6, oxygen remains −2, and hydrogen remains +1 on both sides, so it is an acid–base equilibrium rather than a redox reaction. Students are often fooled by the orange-to-yellow colour change of dichromate/chromate into assuming Cr was reduced, whereas H₂O₂ decomposition, Zn + H⁺, and Cl₂ + I⁻ all involve electron transfer.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "A Standard Hydrogen Electrode (`E⊖ = 0.00 V`) is coupled with a standard `Zn²⁺(aq)/Zn(s)` half-cell (`E⊖ = −0.76 V`) to form a spontaneous voltaic cell. What is `E⊖_cell` and what occurs at the SHE?",
        options: [
          "E⊖_cell = +0.76 V; the SHE acts as the anode where H₂(g) is oxidised to 2H⁺(aq)",
          "E⊖_cell = +0.76 V; the SHE acts as the cathode where 2H⁺(aq) is reduced to H₂(g)",
          "E⊖_cell = −0.76 V; the SHE acts as the cathode where 2H⁺(aq) is reduced to H₂(g)",
          "E⊖_cell = +0.38 V; the SHE acts as the anode where H₂(g) is oxidised to 2H⁺(aq)",
        ],
        answerIndex: 1,
        hints: [
          "The half-cell with the MORE positive E⊖ undergoes reduction (cathode); compare 0.00 V with −0.76 V.",
          "Calculate E⊖_cell = E⊖_cathode − E⊖_anode = 0.00 − (−0.76) V.",
        ],
        explanation:
          "Because 0.00 V is more positive than −0.76 V, the SHE serves as the positive cathode where 2H⁺(aq) + 2e⁻ → H₂(g) occurs, while Zn is oxidised at the anode, giving E⊖_cell = 0.00 − (−0.76) = +0.76 V. Assuming the SHE is always the anode (which happens only when paired with positive E⊖ couples like Cu²⁺/Cu) or reversing the subtraction to get −0.76 V are frequent pitfalls.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q21",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "Which balanced ionic equation correctly represents the reaction between dilute hydrochloric acid and solid calcium carbonate?",
        options: [
          "CaCO₃(s) + 2H⁺(aq) → Ca²⁺(aq) + H₂O(l) + CO₂(g)",
          "CaCO₃(s) + H⁺(aq) → Ca²⁺(aq) + OH⁻(aq) + CO₂(g)",
          "CaCO₃(s) + 2H⁺(aq) → Ca²⁺(aq) + H₂(g) + CO₃²⁻(aq)",
          "CaCO₃(s) + 2HCl(aq) → CaCl₂(s) + H₂O(l) + CO(g)",
        ],
        answerIndex: 0,
        hints: [
          "Acids react with metal carbonates to produce a salt, water, and carbon dioxide gas.",
          "Cancel spectator Cl⁻ ions and check that both atoms and total charge balance on each side.",
        ],
        explanation:
          "An acid reacts with a carbonate to form a salt, water, and carbon dioxide gas: CaCO₃(s) + 2H⁺(aq) → Ca²⁺(aq) + H₂O(l) + CO₂(g), with both atoms and +2 net charge balanced on each side. Forming H₂ gas occurs with reactive metals rather than carbonates, and producing OH⁻ in excess acid is chemically inconsistent.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q22",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "The hydrogencarbonate ion, `HCO₃⁻(aq)`, is amphiprotic. In which equation is `HCO₃⁻(aq)` acting specifically as a Brønsted–Lowry **acid**?",
        options: [
          "HCO₃⁻(aq) + H₃O⁺(aq) → H₂CO₃(aq) + H₂O(l)",
          "HCO₃⁻(aq) + OH⁻(aq) → CO₃²⁻(aq) + H₂O(l)",
          "HCO₃⁻(aq) + HCl(aq) → H₂CO₃(aq) + Cl⁻(aq)",
          "HCO₃⁻(aq) + H₂O(l) ⇌ H₂CO₃(aq) + OH⁻(aq)",
        ],
        answerIndex: 1,
        hints: [
          "A Brønsted–Lowry acid is a proton (H⁺) donor.",
          "Check which reaction turns HCO₃⁻ into its conjugate base CO₃²⁻ rather than its conjugate acid H₂CO₃.",
        ],
        explanation:
          "When HCO₃⁻ reacts with OH⁻, it donates a proton (H⁺) to form CO₃²⁻ and H₂O, acting as a Brønsted–Lowry acid. In all three other equations, HCO₃⁻ accepts a proton to form H₂CO₃, meaning it acts as a Brønsted–Lowry base instead.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "At 298 K, aqueous solution X has `pH = 3.00` and aqueous solution Y has `pH = 6.00`. How does the hydrogen ion concentration `[H⁺]` of solution X compare with that of solution Y?",
        options: [
          "Solution X has twice the [H⁺] of solution Y",
          "Solution X has 100 times the [H⁺] of solution Y",
          "Solution X has 1000 times the [H⁺] of solution Y",
          "Solution X has one-thousandth the [H⁺] of solution Y",
        ],
        answerIndex: 2,
        hints: [
          "Use [H⁺] = 10^(−pH) to compute [H⁺] for each solution.",
          "A decrease of 3 pH units multiplies [H⁺] by 10³.",
        ],
        explanation:
          "Solution X has [H⁺] = 10⁻³ mol dm⁻³ and solution Y has [H⁺] = 10⁻⁶ mol dm⁻³, so [H⁺]_X / [H⁺]_Y = 10⁻³ / 10⁻⁶ = 10³ = 1000. Assuming pH is linear gives the distractor of twice as concentrated, while reversing the sign of the negative logarithm wrongly predicts one-thousandth.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q24",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "When the nitrate ion, `NO₃⁻(aq)`, is reduced to nitrogen monoxide, `NO(g)`, in acidic solution, which balanced half-equation is correct?",
        options: [
          "NO₃⁻(aq) + 2H⁺(aq) + e⁻ → NO(g) + H₂O(l)",
          "NO₃⁻(aq) + 4H⁺(aq) + 5e⁻ → NO(g) + 2H₂O(l)",
          "NO₃⁻(aq) + 4H⁺(aq) → NO(g) + 2H₂O(l) + 3e⁻",
          "NO₃⁻(aq) + 4H⁺(aq) + 3e⁻ → NO(g) + 2H₂O(l)",
        ],
        answerIndex: 3,
        hints: [
          "Balance oxygen atoms with H₂O, then hydrogen atoms with H⁺, then net charge with electrons.",
          "Nitrogen drops from +5 in NO₃⁻ to +2 in NO, so it must gain 3 electrons on the reactant side.",
        ],
        explanation:
          "Balancing O gives 2H₂O on the right, balancing H gives 4H⁺ on the left, and balancing net charge ((−1) + (+4) = +3 on the left vs 0 on the right) requires 3e⁻ on the left: NO₃⁻(aq) + 4H⁺(aq) + 3e⁻ → NO(g) + 2H₂O(l). Placing 3e⁻ on the right represents oxidation rather than reduction and fails to balance charge.",
      },
      {
        id: "r3-1-proton-electron-transfer-m1-q25",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "During the electrolysis of molten magnesium chloride, `MgCl₂(l)`, using inert graphite electrodes, what is produced at each electrode?",
        options: [
          "Molten magnesium at the negative cathode and chlorine gas at the positive anode",
          "Chlorine gas at the negative cathode and molten magnesium at the positive anode",
          "Molten magnesium at the positive cathode and chlorine gas at the negative anode",
          "Hydrogen gas at the negative cathode and oxygen gas at the positive anode",
        ],
        answerIndex: 0,
        hints: [
          "In an electrolytic cell, cations migrate to the negative cathode (reduction) and anions migrate to the positive anode (oxidation).",
          "Molten MgCl₂(l) contains only Mg²⁺ and Cl⁻ ions — no water is present.",
        ],
        explanation:
          "In an electrolytic cell, the cathode is negative and attracts Mg²⁺ ions, which gain electrons to form molten magnesium (Mg²⁺ + 2e⁻ → Mg), while the anode is positive and attracts Cl⁻ ions, which lose electrons to form chlorine gas (2Cl⁻ → Cl₂ + 2e⁻). Labelling the cathode as positive confuses electrolytic polarity with voltaic polarity, and forming H₂ or O₂ is impossible without water.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M2: Buffers, Titrations & Electrode Potentials (SL/HL) — answerIndex [1,3,0,2,3,0,2,1,0,3,2,0,1,3,2]
  // ===========================================================================
  {
    id: "r3-1-proton-electron-transfer-m2",
    title: "MCQ Set 2 · Buffers, Titrations & Electrode Potentials (SL/HL)",
    level: "HL",
    questions: [
      {
        id: "r3-1-proton-electron-transfer-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "A buffer solution at 298 K contains 0.20 mol dm⁻³ ethanoic acid (pK_a = 4.76) and 0.020 mol dm⁻³ sodium ethanoate. What is its pH?",
        options: ["5.76", "3.76", "4.76", "2.76"],
        answerIndex: 1,
        hints: [
          "Apply Henderson–Hasselbalch: pH = pK_a + log₁₀([A⁻]/[HA]).",
          "Notice that [A⁻]/[HA] = 0.020 / 0.20 = 0.10, and log₁₀(0.10) = −1.00.",
        ],
        explanation:
          "pH = 4.76 + log₁₀(0.020 / 0.20) = 4.76 + log₁₀(10⁻¹) = 4.76 − 1.00 = 3.76. Inverting the ratio to [HA]/[A⁻] gives the trap answer 5.76.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "Which 0.10 mol dm⁻³ aqueous salt solution has a pH **greater than 7** at 298 K?",
        options: [
          "Ammonium chloride, NH₄Cl(aq)",
          "Iron(III) chloride, FeCl₃(aq)",
          "Potassium nitrate, KNO₃(aq)",
          "Sodium ethanoate, CH₃COONa(aq)",
        ],
        answerIndex: 3,
        hints: [
          "Identify the parent acid and parent base of each salt.",
          "A basic salt comes from a weak acid + strong base, because its conjugate base anion hydrolyses water to form OH⁻.",
        ],
        explanation:
          "CH₃COONa is formed from weak acid CH₃COOH and strong base NaOH; its anion hydrolyses water (CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻), making pH > 7. NH₄Cl and FeCl₃ are acidic, while KNO₃ is neutral.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "Ammonia has K_b = 1.8 × 10⁻⁵ at 298 K (K_w = 1.00 × 10⁻¹⁴). What is the pH of a 0.10 mol dm⁻³ aqueous ammonia solution?",
        options: ["11.13", "2.87", "9.25", "13.00"],
        answerIndex: 0,
        hints: [
          "First find [OH⁻] ≈ √(K_b × [NH₃]) = √(1.8 × 10⁻⁵ × 0.10).",
          "Compute pOH = −log₁₀[OH⁻] = 2.87, and remember to convert to pH using 14.00 − pOH!",
        ],
        explanation:
          "[OH⁻] ≈ √(1.8 × 10⁻⁶) = 1.34 × 10⁻³ mol dm⁻³, so pOH = −log₁₀(1.34 × 10⁻³) = 2.87 and pH = 14.00 − 2.87 = 11.13. Stopping at 2.87 is the classic pOH-instead-of-pH trap.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "A 25.0 cm³ sample of 0.10 mol dm⁻³ NH₃(aq) is titrated with 0.10 mol dm⁻³ HCl(aq). Which indicator is most suitable to detect the equivalence point?",
        options: [
          "Phenolphthalein (transition range pH 8.0–10.0)",
          "Phenol red (transition range pH 6.8–8.4)",
          "Methyl red (transition range pH 4.4–6.2)",
          "No indicator can detect a strong acid + weak base equivalence point",
        ],
        answerIndex: 2,
        hints: [
          "At equivalence, NH₃ + HCl forms NH₄Cl(aq) — is this salt acidic or basic?",
          "Select the indicator whose colour-change range lies cleanly within the acidic vertical jump around pH 3–7.",
        ],
        explanation:
          "Titrating weak base NH₃ with strong acid HCl yields acidic NH₄Cl at equivalence (pH ≈ 5.3) with a vertical inflection roughly between pH 3 and 7. Methyl red (4.4–6.2) changes sharply inside this vertical jump, whereas phenolphthalein and phenol red change too high.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "How does an acidic buffer containing CH₃COOH(aq) and CH₃COO⁻(aq) resist a pH drop when a small amount of HCl(aq) is added?",
        options: [
          "Added H⁺ shifts CH₃COOH ⇌ H⁺ + CH₃COO⁻ forward to generate more CH₃COO⁻",
          "CH₃COOH molecules accept protons directly to form neutral CH₃COOH₂⁺ salts",
          "Added Cl⁻ ions neutralise OH⁻ ions produced from water autoionization",
          "The conjugate base CH₃COO⁻ reacts with added H⁺ to form un-ionised CH₃COOH",
        ],
        answerIndex: 3,
        hints: [
          "Which component of the buffer is a Brønsted–Lowry base capable of accepting H⁺?",
          "Removing free H⁺ keeps [H⁺] — and thus pH — nearly unchanged.",
        ],
        explanation:
          "The large reservoir of conjugate base CH₃COO⁻ reacts with added H⁺ via CH₃COO⁻(aq) + H⁺(aq) → CH₃COOH(aq), consuming almost all added protons so the ratio [CH₃COO⁻]/[CH₃COOH] and pH change very little.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "50.0 cm³ of 0.20 mol dm⁻³ methanoic acid, HCOOH(aq) (pK_a = 3.75), is mixed with 25.0 cm³ of 0.20 mol dm⁻³ NaOH(aq) at 298 K. What is the pH of the resulting solution?",
        options: ["3.75", "7.00", "2.22", "4.05"],
        answerIndex: 0,
        hints: [
          "Calculate initial moles of HCOOH (0.010 mol) and NaOH (0.0050 mol).",
          "Exactly half of the weak acid has been neutralised into HCOO⁻ — what landmark on a titration curve is this?",
        ],
        explanation:
          "0.0050 mol of NaOH neutralises half of the 0.010 mol HCOOH, leaving 0.0050 mol HCOOH and 0.0050 mol HCOO⁻. Because [HCOO⁻] = [HCOOH] (the half-equivalence point), log₁₀(1) = 0 and pH = pK_a = 3.75.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "Consider the standard reduction potentials: `Zn²⁺/Zn (−0.76 V)`, `Fe²⁺/Fe (−0.45 V)`, `Cu²⁺/Cu (+0.34 V)`, `Ag⁺/Ag (+0.80 V)`. Which species is the **strongest reducing agent**?",
        options: ["Ag⁺(aq)", "Ag(s)", "Zn(s)", "Zn²⁺(aq)"],
        answerIndex: 2,
        hints: [
          "A reducing agent loses electrons (is oxidised) — look at the RIGHT-hand side of reduction half-equations.",
          "The most negative E⊖ value corresponds to the strongest tendency to lose electrons.",
        ],
        explanation:
          "The Zn²⁺/Zn couple has the most negative reduction potential (−0.76 V), meaning its reduced form on the right-hand side, Zn(s), loses electrons most readily and is the strongest reducing agent. Ag⁺(aq) is the strongest oxidising agent.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "Concentrated aqueous sodium chloride (brine) is electrolysed using inert graphite electrodes. What are the main products formed at the **cathode (−)** and **anode (+)**?",
        options: [
          "Sodium metal at the cathode; chlorine gas at the anode",
          "Hydrogen gas at the cathode; chlorine gas at the anode",
          "Hydrogen gas at the cathode; oxygen gas at the anode",
          "Sodium metal at the cathode; oxygen gas at the anode",
        ],
        answerIndex: 1,
        hints: [
          "At the cathode, compare E⊖(Na⁺/Na) = −2.71 V with water reduction (−0.83 V).",
          "At the anode in CONCENTRATED brine, high [Cl⁻] and oxygen overpotential favour Cl⁻ oxidation over water.",
        ],
        explanation:
          "At the cathode, H₂O is far easier to reduce (−0.83 V) than Na⁺ (−2.71 V), yielding H₂(g) and OH⁻(aq). At the anode, high chloride concentration and kinetic overpotential for O₂ cause Cl⁻ to oxidise preferentially to Cl₂(g).",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "For the voltaic cell `Mg(s) + Cu²⁺(aq) → Mg²⁺(aq) + Cu(s)`, E⊖(Mg²⁺/Mg) = −2.37 V, E⊖(Cu²⁺/Cu) = +0.34 V, and F = 96 500 C mol⁻¹. What is ΔG⊖ in kJ mol⁻¹?",
        options: [
          "−523 kJ mol⁻¹",
          "−262 kJ mol⁻¹",
          "+523 kJ mol⁻¹",
          "−392 kJ mol⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "First find E⊖_cell = (+0.34) − (−2.37) = +2.71 V, and note n = 2 mol of electrons transferred.",
          "Substitute into ΔG⊖ = −n F E⊖_cell and divide by 1000 to convert J mol⁻¹ to kJ mol⁻¹.",
        ],
        explanation:
          "E⊖_cell = +0.34 − (−2.37) = +2.71 V and n = 2. Thus ΔG⊖ = −2 × 96 500 × 2.71 = −523 030 J mol⁻¹ = −523 kJ mol⁻¹. Using n = 1 gives −262 kJ mol⁻¹, and subtracting the magnitudes (2.37 − 0.34 = 2.03 V) gives −392 kJ mol⁻¹.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "Aqueous copper(II) sulfate, CuSO₄(aq), is electrolysed using **copper electrodes** rather than inert graphite electrodes. What happens to the anode and the blue colour of the electrolyte?",
        options: [
          "Oxygen gas evolves at the anode and the blue solution fades steadily",
          "Copper deposits on the anode and the blue solution becomes darker",
          "Hydrogen gas evolves at the anode and the solution turns strongly acidic",
          "The copper anode dissolves to Cu²⁺(aq) and the blue colour remains constant",
        ],
        answerIndex: 3,
        hints: [
          "Compare E⊖(Cu²⁺/Cu) = +0.34 V with E⊖(O₂/H₂O) = +1.23 V at the anode.",
          "Because copper is an active electrode, oxidising Cu(s) is much easier than oxidising water!",
        ],
        explanation:
          "At the active copper anode, Cu(s) → Cu²⁺(aq) + 2e⁻ (+0.34 V) occurs preferentially over water oxidation (+1.23 V). Each Cu²⁺ reduced at the cathode is replaced by one Cu²⁺ dissolved from the anode, keeping [Cu²⁺] and the blue colour constant.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "Two electrolytic cells containing `CuSO₄(aq)` and `AgNO₃(aq)` are connected in **series** so identical electric charge passes through both. If 0.20 mol of Cu(s) deposits in the first cell, how many moles of Ag(s) deposit in the second cell?",
        options: ["0.10 mol", "0.20 mol", "0.40 mol", "0.80 mol"],
        answerIndex: 2,
        hints: [
          "Cells in series carry the exact same moles of electrons, n(e⁻).",
          "Since Cu²⁺ + 2e⁻ → Cu requires 2 mol e⁻ per mol Cu, how many moles of electrons passed? Then apply Ag⁺ + e⁻ → Ag.",
        ],
        explanation:
          "Depositing 0.20 mol Cu from Cu²⁺ consumes 2 × 0.20 = 0.40 mol of electrons. In series, the same 0.40 mol of electrons passes through AgNO₃(aq) where Ag⁺ + e⁻ → Ag (z = 1), depositing 0.40 mol of Ag(s).",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "When molten lead(II) bromide, PbBr₂(l), is electrolysed using inert graphite electrodes, which observation occurs at the **positive anode**?",
        options: [
          "Red-brown bromine vapour forms as Br⁻ ions are oxidised",
          "Molten silver-grey lead metal forms as Pb²⁺ ions are reduced",
          "Colourless oxygen gas bubbles off as oxide impurities react",
          "No reaction occurs because molten ionic compounds cannot conduct",
        ],
        answerIndex: 0,
        hints: [
          "Use PANIC for electrolytic cells: Positive is Anode (oxidation), Negative Is Cathode (reduction).",
          "Which ions migrate toward the positive electrode and lose electrons?",
        ],
        explanation:
          "In molten PbBr₂(l), negatively charged Br⁻ ions migrate to the positive anode and undergo oxidation: 2Br⁻(l) → Br₂(g) + 2e⁻, producing pungent red-brown bromine vapour. Lead metal forms at the negative cathode.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "When ethanol is heated under reflux with excess acidified potassium dichromate(VI), K₂Cr₂O₇(aq)/H⁺, what organic product and colour change occur?",
        options: [
          "Ethanal forms; solution changes from green to orange",
          "Ethanoic acid forms; solution changes from orange to green",
          "Propanone forms; solution changes from purple to colourless",
          "Ethane forms; solution changes from orange to blue",
        ],
        answerIndex: 1,
        hints: [
          "Ethanol is a primary alcohol — heating under reflux with excess oxidising agent drives oxidation all the way past the aldehyde stage.",
          "Cr₂O₇²⁻ (Cr +6, orange) is reduced to Cr³⁺ (Cr +3, green).",
        ],
        explanation:
          "Under reflux with excess acidified K₂Cr₂O₇, primary ethanol is fully oxidised to ethanoic acid, while orange Cr₂O₇²⁻ ions are reduced to green Cr³⁺ ions. Distillation (not reflux) would isolate ethanal.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "*Extension (electrolysis sums with charge and mass are not in the 2025 guide):* a steady current of 1.93 A passes through CuSO₄(aq) for 1000 s. What mass of copper deposits at the cathode (M(Cu) = 63.55 g mol⁻¹, F = 96 500 C mol⁻¹)?",
        options: ["1.27 g", "2.54 g", "0.318 g", "0.636 g"],
        answerIndex: 3,
        hints: [
          "Calculate Q = I × t = 1.93 × 1000 C, then n(e⁻) = Q / 96 500.",
          "Remember Cu²⁺ + 2e⁻ → Cu requires z = 2 electrons per copper atom, so n(Cu) = n(e⁻) / 2.",
        ],
        explanation:
          "Q = 1930 C, giving n(e⁻) = 1930 / 96 500 = 0.0200 mol. Dividing by z = 2 gives n(Cu) = 0.0100 mol, so m(Cu) = 0.0100 × 63.55 = 0.6355 g ≈ 0.636 g. Forgetting to divide by z = 2 yields the distractor 1.27 g.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "25.0 cm³ of 0.20 mol dm⁻³ HCl(aq) is mixed with 25.0 cm³ of 0.10 mol dm⁻³ NaOH(aq) at 298 K. What is the pH of the resulting mixture?",
        options: ["1.00", "2.00", "1.30", "1.60"],
        answerIndex: 2,
        hints: [
          "Find initial moles of H⁺ (0.0050 mol) and OH⁻ (0.0025 mol) and subtract to find excess H⁺.",
          "Divide excess n(H⁺) = 0.0025 mol by the TOTAL combined volume of 50.0 cm³ (0.050 dm³) before taking −log₁₀.",
        ],
        explanation:
          "Excess n(H⁺) = 0.0050 − 0.0025 = 0.0025 mol in a total volume of 0.050 dm³, so [H⁺] = 0.0025 / 0.050 = 0.050 mol dm⁻³ and pH = −log₁₀(0.050) = 1.30. Forgetting to double the volume gives the trap value 1.00.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "Four weak acids have these `pK_a` values at 298 K: methanoic acid (`3.75`), benzoic acid (`4.20`), ethanoic acid (`4.76`), and hydrocyanic acid (`9.21`). Which conjugate base is the **strongest** Brønsted–Lowry base?",
        options: [
          "Methanoate ion, HCOO⁻(aq)",
          "Cyanide ion, CN⁻(aq)",
          "Benzoate ion, C₆H₅COO⁻(aq)",
          "Ethanoate ion, CH₃COO⁻(aq)",
        ],
        answerIndex: 1,
        hints: [
          "Recall pK_a + pK_b = 14.00 at 298 K: the weaker an acid (larger pK_a), the stronger its conjugate base (smaller pK_b).",
          "Identify the acid with the highest pK_a value and write its conjugate base.",
        ],
        explanation:
          "Because pK_b = 14.00 − pK_a, the weakest acid (HCN, highest pK_a = 9.21) yields the conjugate base with the smallest pK_b (4.79), making CN⁻ the strongest base. Selecting HCOO⁻ confuses the strongest acid (lowest pK_a = 3.75) with the strongest conjugate base.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "A basic buffer at 298 K contains aqueous ammonia, `NH₃(aq)`, and ammonium chloride, `NH₄Cl(aq)`. How does this buffer resist a sharp pH increase when a small quantity of `NaOH(aq)` is added?",
        options: [
          "Aqueous NH₃ accepts hydroxide ions to form neutral NH₄OH molecules in solution",
          "Chloride ions neutralise added OH⁻ by precipitating insoluble NaCl from solution",
          "Water autoionization shifts left so excess Na⁺ ions react directly with OH⁻ ions",
          "Ammonium ions donate protons to added OH⁻ via NH₄⁺(aq) + OH⁻(aq) → NH₃(aq) + H₂O(l)",
        ],
        answerIndex: 3,
        hints: [
          "Which species in an NH₃ / NH₄⁺ buffer is a Brønsted–Lowry acid capable of neutralising added OH⁻?",
          "Track proton transfer from the conjugate acid reservoir to hydroxide ions.",
        ],
        explanation:
          "In a basic buffer, the conjugate acid reservoir (NH₄⁺) neutralises added hydroxide via NH₄⁺(aq) + OH⁻(aq) → NH₃(aq) + H₂O(l), keeping [OH⁻] and pH nearly constant. Confusing the two reservoirs and claiming NH₃ reacts with OH⁻ ignores that NH₃ neutralises added H⁺ instead.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "A `100 cm³` acidic buffer containing `0.40 mol dm⁻³ CH₃COOH` and `0.40 mol dm⁻³ CH₃COONa` is diluted with `100 cm³` of distilled water at 298 K. How do its pH and buffer capacity change?",
        options: [
          "The pH remains virtually unchanged, while the buffer capacity decreases",
          "The pH rises by 0.30 units, while the buffer capacity remains unchanged",
          "The pH falls by 0.30 units, while the buffer capacity doubles in size",
          "The pH shifts toward 7.00, while the buffer capacity increases sharply",
        ],
        answerIndex: 0,
        hints: [
          "In Henderson–Hasselbalch, pH = pK_a + log₁₀([A⁻]/[HA]): how does doubling the total volume affect the ratio [A⁻]/[HA]?",
          "Think about how halving the concentrations of both reservoirs affects how much strong acid or base the buffer can absorb.",
        ],
        explanation:
          "Diluting both components by the same factor of 2 leaves the ratio [CH₃COO⁻]/[CH₃COOH] = 0.20 / 0.20 = 1 unchanged, so pH stays virtually constant at pK_a. However, because the concentrations of both reservoirs are halved, the buffer capacity decreases. Assuming dilution shifts pH by ±0.30 units treats the buffer like a strong acid or base.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "Dilute aqueous sodium sulfate, `Na₂SO₄(aq)`, is electrolysed using inert platinum electrodes. What gases evolve at the cathode (−) and anode (+), and what is their cathode-to-anode molar volume ratio?",
        options: [
          "Hydrogen at the cathode and sulfur dioxide at the anode in a 1 : 1 ratio",
          "Hydrogen at the cathode and oxygen at the anode in a 2 : 1 ratio",
          "Oxygen at the cathode and hydrogen at the anode in a 2 : 1 ratio",
          "Hydrogen at the cathode and oxygen at the anode in a 1 : 2 ratio",
        ],
        answerIndex: 1,
        hints: [
          "Neither Na⁺ (−2.71 V) nor SO₄²⁻ discharges in water, so water is both reduced at the cathode and oxidised at the anode.",
          "Compare electrons needed per mole of gas: H₂ needs 2 e⁻, whereas O₂ needs 4 e⁻.",
        ],
        explanation:
          "Water is reduced at the cathode (4H₂O + 4e⁻ → 2H₂ + 4OH⁻) and oxidised at the anode (2H₂O → O₂ + 4H⁺ + 4e⁻), so 4 mol of electrons generate 2 mol H₂ at the cathode for every 1 mol O₂ at the anode (a 2 : 1 volume ratio). Swapping the electrodes or reversing the ratio to 1 : 2 are classic electrolysis errors.",
      },
      {
        id: "r3-1-proton-electron-transfer-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "Consider the standard reduction potentials: `Cu²⁺/Cu (+0.34 V)`, `Fe³⁺/Fe²⁺ (+0.77 V)`, `Cl₂/Cl⁻ (+1.36 V)`, and `MnO₄⁻, H⁺/Mn²⁺ (+1.51 V)`. Which species is the **strongest oxidising agent** under standard conditions?",
        options: [
          "Aqueous copper(II) ions, Cu²⁺(aq)",
          "Aqueous manganese(II) ions, Mn²⁺(aq)",
          "Acidified manganate(VII) ions, MnO₄⁻(aq)",
          "Aqueous chloride ions, Cl⁻(aq)",
        ],
        answerIndex: 2,
        hints: [
          "An oxidising agent gains electrons (is reduced) — inspect the LEFT-hand side of reduction half-equations.",
          "The most positive E⊖ value indicates the strongest tendency to gain electrons.",
        ],
        explanation:
          "The MnO₄⁻, H⁺/Mn²⁺ couple has the most positive standard reduction potential (+1.51 V), meaning the oxidised species on the left, acidified MnO₄⁻(aq), has the greatest tendency to accept electrons and is the strongest oxidising agent. Choosing Mn²⁺(aq) confuses the reduced product on the right with the oxidising agent on the left.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M3: Mixed IB Diploma Exam Challenge (SL/HL) — answerIndex [3,1,2,0,1,3,2,0,3,1,2,3,0,1,2]
  // ===========================================================================
  {
    id: "r3-1-proton-electron-transfer-m3",
    title: "MCQ Set 3 · Mixed IB Diploma Exam Challenge (SL/HL)",
    level: "HL",
    questions: [
      {
        id: "r3-1-proton-electron-transfer-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "If the pH of an aqueous solution decreases from 5.0 to 2.0 at 298 K, how does the hydrogen ion concentration `[H⁺]` change?",
        options: [
          "It decreases by a factor of 3",
          "It increases by a factor of 3",
          "It decreases by a factor of 1000",
          "It increases by a factor of 1000",
        ],
        answerIndex: 3,
        hints: [
          "Lower pH means a MORE acidic solution (higher [H⁺]).",
          "Each 1-unit drop in pH multiplies [H⁺] by 10, so a 3-unit drop multiplies it by 10³.",
        ],
        explanation:
          "A drop of 3.0 pH units corresponds to multiplying [H⁺] by 10³ = 1000 (from 10⁻⁵ mol dm⁻³ to 10⁻² mol dm⁻³). Treating the logarithmic pH scale as linear produces the factor-of-3 distractors.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "Why is the enthalpy of neutralisation of weak ethanoic acid with NaOH (−55.2 kJ mol⁻¹) slightly less exothermic than that of strong HCl with NaOH (−57.3 kJ mol⁻¹)?",
        options: [
          "Ethanoic acid reacts incompletely with NaOH leaving unreacted acid behind",
          "Some heat energy is absorbed to dissociate un-ionised CH₃COOH molecules",
          "Sodium ethanoate precipitates out of solution as an endothermic solid",
          "Strong acids release two protons per molecule during aqueous neutralisation",
        ],
        answerIndex: 1,
        hints: [
          "HCl is already 100% ionised before NaOH is added, whereas CH₃COOH is mostly molecular.",
          "Breaking the O−H bond during CH₃COOH dissociation requires energy.",
        ],
        explanation:
          "Neutralisation of strong acids is simply H⁺ + OH⁻ → H₂O (−57.3 kJ mol⁻¹). For weak CH₃COOH, intact acid molecules must also dissociate endothermically as OH⁻ consumes H⁺, reducing the net heat released.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "At 373 K (100 °C), the ionic product of water is K_w = 5.13 × 10⁻¹³. What is the pH of pure water at 373 K, and is it acidic or neutral?",
        options: [
          "pH = 7.00; neutral",
          "pH = 6.14; acidic",
          "pH = 6.14; neutral",
          "pH = 12.29; basic",
        ],
        answerIndex: 2,
        hints: [
          "In pure water, [H⁺] = [OH⁻] = √K_w regardless of temperature.",
          "Compute −log₁₀(√(5.13 × 10⁻¹³)) and recall the strict definition of neutrality.",
        ],
        explanation:
          "[H⁺] = √(5.13 × 10⁻¹³) = 7.16 × 10⁻⁷ mol dm⁻³, giving pH = 6.14. Because [H⁺] still equals [OH⁻], boiling pure water remains strictly neutral despite having pH < 7.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "Which mixture of aqueous solutions produces an effective **acidic buffer**?",
        options: [
          "50 cm³ of 0.20 mol dm⁻³ CH₃COOH + 25 cm³ of 0.20 mol dm⁻³ NaOH",
          "50 cm³ of 0.20 mol dm⁻³ HCl + 50 cm³ of 0.20 mol dm⁻³ NaCl",
          "50 cm³ of 0.20 mol dm⁻³ CH₃COOH + 50 cm³ of 0.20 mol dm⁻³ NaOH",
          "25 cm³ of 0.20 mol dm⁻³ CH₃COOH + 50 cm³ of 0.20 mol dm⁻³ NaOH",
        ],
        answerIndex: 0,
        hints: [
          "An acidic buffer requires substantial reservoirs of BOTH a weak acid (HA) and its conjugate base (A⁻).",
          "When mixing a weak acid with a strong base, which reactant must be in excess?",
        ],
        explanation:
          "Mixing excess weak acid CH₃COOH (0.010 mol) with limiting strong base NaOH (0.0050 mol) yields 0.0050 mol CH₃COOH plus 0.0050 mol CH₃COO⁻ — an optimal buffer! Equal moles hit equivalence (pure salt), excess NaOH leaves strong base, and HCl/NaCl uses a strong acid.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "*Extension (not required by the 2025 guide):* why does an aqueous solution of aluminium chloride, AlCl₃(aq), have a pH around 3 at 298 K?",
        options: [
          "Chloride ions hydrolyse water strongly to release free HCl molecules",
          "High charge density of Al³⁺ polarises coordinated water O−H bonds, releasing H⁺",
          "Al³⁺ ions accept hydroxide ions only in molten states, leaving excess H⁺",
          "AlCl₃ is a strong Brønsted–Lowry acid that donates protons directly from Al",
        ],
        answerIndex: 1,
        hints: [
          "Consider the hydrated complex ion [Al(H₂O)₆]³⁺ formed when AlCl₃ dissolves.",
          "How does a small, 3+ cation pull electron density away from the O−H bonds of its water ligands?",
        ],
        explanation:
          "The small, highly charged Al³⁺ cation strongly polarises the O−H bonds in [Al(H₂O)₆]³⁺, weakening them so a coordinated water molecule donates H⁺: [Al(H₂O)₆]³⁺ ⇌ [Al(H₂O)₅(OH)]²⁺ + H⁺. Cl⁻ is the negligible conjugate base of strong HCl.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "A student needs an ethanoic acid / sodium ethanoate buffer at pH 5.06 (pK_a = 4.76 at 298 K). What molar ratio `[CH₃COO⁻] / [CH₃COOH]` is required?",
        options: ["0.50", "1.30", "10.0", "2.00"],
        answerIndex: 3,
        hints: [
          "Rearrange Henderson–Hasselbalch: log₁₀([A⁻]/[HA]) = pH − pK_a.",
          "Evaluate 10^(5.06 − 4.76) = 10^(0.30).",
        ],
        explanation:
          "log₁₀([CH₃COO⁻]/[CH₃COOH]) = 5.06 − 4.76 = 0.30, so [CH₃COO⁻]/[CH₃COOH] = 10^(0.30) ≈ 2.00 (since log₁₀ 2 = 0.301). A ratio of 0.50 would give pH 4.46.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "On a titration curve of 25.0 cm³ of a weak monoprotic acid HA titrated with NaOH(aq), equivalence occurs at 24.0 cm³ of NaOH. At what added NaOH volume does `pH = pK_a`?",
        options: ["0.0 cm³", "24.0 cm³", "12.0 cm³", "12.5 cm³"],
        answerIndex: 2,
        hints: [
          "pH = pK_a occurs at the half-equivalence point where half the acid has been neutralised.",
          "Be careful — take half of the EQUIVALENCE volume of NaOH, not half of the initial acid volume!",
        ],
        explanation:
          "Half-equivalence is reached at exactly half the equivalence volume of titrant: 24.0 / 2 = 12.0 cm³. Taking half of the 25.0 cm³ analyte volume gives the trap value 12.5 cm³.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "At the equivalence point of titrating 0.100 mol dm⁻³ CH₃COOH with equal-concentration NaOH at 298 K, the flask contains 0.050 mol dm⁻³ CH₃COONa (K_b of CH₃COO⁻ = 5.75 × 10⁻¹⁰, K_w = 1.00 × 10⁻¹⁴). What is the equivalence pH?",
        options: ["8.73", "5.27", "8.88", "7.00"],
        answerIndex: 0,
        hints: [
          "CH₃COO⁻ acts as a weak base: [OH⁻] ≈ √(K_b × [CH₃COO⁻]) where [CH₃COO⁻] = 0.050 mol dm⁻³.",
          "Compute pOH = −log₁₀(5.36 × 10⁻⁶) = 5.27, then subtract from 14.00.",
        ],
        explanation:
          "[OH⁻] = √(5.75 × 10⁻¹⁰ × 0.050) = 5.36 × 10⁻⁶ mol dm⁻³, giving pOH = 5.27 and pH = 14.00 − 5.27 = 8.73. Forgetting dilution to 0.050 mol dm⁻³ gives 8.88, while 5.27 is pOH.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "In the balanced acidic half-equation for the reduction of iodate(V) ions to iodine (`IO₃⁻(aq) → I₂(aq)`), what are the coefficients of `H⁺` and `e⁻` on the left-hand side?",
        options: [
          "6 H⁺ and 5 e⁻",
          "6 H⁺ and 6 e⁻",
          "12 H⁺ and 12 e⁻",
          "12 H⁺ and 10 e⁻",
        ],
        answerIndex: 3,
        hints: [
          "Start by balancing iodine atoms: 2 IO₃⁻ → I₂.",
          "Balance 6 O atoms with 6 H₂O on the right, then balance H with H⁺, then balance total charge with e⁻.",
        ],
        explanation:
          "Balancing atoms gives 2IO₃⁻ + 12H⁺ → I₂ + 6H₂O. The left-hand charge is 2(−1) + 12(+1) = +10 while the right is 0, so 10 e⁻ are required on the left: 2IO₃⁻ + 12H⁺ + 10e⁻ → I₂ + 6H₂O.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "A 25.0 cm³ sample of acidified Fe²⁺(aq) requires 20.0 cm³ of 0.0200 mol dm⁻³ KMnO₄(aq) for complete oxidation (`MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O`). What is `[Fe²⁺]`?",
        options: [
          "0.0160 mol dm⁻³",
          "0.0800 mol dm⁻³",
          "0.00320 mol dm⁻³",
          "0.100 mol dm⁻³",
        ],
        answerIndex: 1,
        hints: [
          "Calculate n(MnO₄⁻) = 0.0200 dm³ × 0.0200 mol dm⁻³ = 4.00 × 10⁻⁴ mol.",
          "Multiply by 5 (from the 1 : 5 mole ratio) to find n(Fe²⁺), then divide by 0.0250 dm³.",
        ],
        explanation:
          "n(MnO₄⁻) = 4.00 × 10⁻⁴ mol, so n(Fe²⁺) = 5 × 4.00 × 10⁻⁴ = 2.00 × 10⁻³ mol. Dividing by 0.0250 dm³ gives [Fe²⁺] = 0.0800 mol dm⁻³. Omitting the 5:1 factor gives 0.0160 mol dm⁻³.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "In a hydrogen–oxygen proton-exchange membrane (PEM) acidic fuel cell, which half-equation occurs at the **anode**?",
        options: [
          "O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l)",
          "2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻",
          "H₂(g) → 2H⁺(aq) + 2e⁻",
          "2H⁺(aq) + 2e⁻ → H₂(g)",
        ],
        answerIndex: 2,
        hints: [
          "Recall An Ox: the anode is always the site of oxidation (electron loss).",
          "In a hydrogen fuel cell, H₂ fuel is oxidised while O₂ is reduced at the cathode.",
        ],
        explanation:
          "At the anode of an acidic PEM fuel cell, hydrogen gas is oxidised: H₂(g) → 2H⁺(aq) + 2e⁻. Protons cross the membrane to the cathode, where oxygen is reduced via O₂ + 4H⁺ + 4e⁻ → 2H₂O.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "Given `I₂/I⁻ (+0.54 V)`, `Fe³⁺/Fe²⁺ (+0.77 V)`, and `Br₂/Br⁻ (+1.09 V)`, which reaction is **spontaneous** under standard conditions?",
        options: [
          "2Fe³⁺(aq) + 2Br⁻(aq) → 2Fe²⁺(aq) + Br₂(aq)",
          "2Fe²⁺(aq) + I₂(aq) → 2Fe³⁺(aq) + 2I⁻(aq)",
          "I₂(aq) + 2Br⁻(aq) → 2I⁻(aq) + Br₂(aq)",
          "2Fe³⁺(aq) + 2I⁻(aq) → 2Fe²⁺(aq) + I₂(aq)",
        ],
        answerIndex: 3,
        hints: [
          "A redox reaction is spontaneous when E⊖_cell = E⊖(reduced) − E⊖(oxidised) > 0.",
          "Check which reaction pairs a species of higher E⊖ being reduced with one of lower E⊖ being oxidised.",
        ],
        explanation:
          "When Fe³⁺ (+0.77 V) is reduced to Fe²⁺ and I⁻ (+0.54 V) is oxidised to I₂, E⊖_cell = (+0.77) − (+0.54) = +0.23 V > 0 (spontaneous!). The other three reactions all have negative E⊖_cell values.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "A redox reaction has a positive standard cell potential (`E⊖_cell = +0.65 V`), yet no visible reaction happens when the reagents are mixed at 298 K. What is the most likely chemical explanation?",
        options: [
          "The reaction has a very high activation energy and is kinetically inhibited",
          "The equilibrium constant K_c must be much smaller than 1 at 298 K",
          "The standard Gibbs free energy change ΔG⊖ must be strongly positive",
          "Electrode potentials only apply to metallic solids and never to ions",
        ],
        answerIndex: 0,
        hints: [
          "E⊖_cell > 0 guarantees thermodynamic feasibility (ΔG⊖ < 0), NOT reaction speed!",
          "Distinguish thermodynamic spontaneity from kinetic rate.",
        ],
        explanation:
          "A positive E⊖_cell guarantees ΔG⊖ < 0 and K_c > 1 (thermodynamically spontaneous), but gives no information about reaction rate. A high activation energy can make a thermodynamically feasible reaction imperceptibly slow.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "During electrolysis of aqueous CuSO₄(aq) with inert platinum electrodes, 0.40 mol of electrons pass through the circuit. What volume of O₂(g) is collected at the anode at STP (molar gas volume = 22.7 dm³ mol⁻¹)?",
        options: ["4.54 dm³", "2.27 dm³", "9.08 dm³", "1.14 dm³"],
        answerIndex: 1,
        hints: [
          "Write the anode oxidation of water: 2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻.",
          "Notice z = 4 moles of electrons per mole of O₂ produced, so n(O₂) = 0.40 / 4.",
        ],
        explanation:
          "From 2H₂O → O₂ + 4H⁺ + 4e⁻, 4 mol e⁻ produce 1 mol O₂. Therefore 0.40 mol e⁻ yields 0.40 / 4 = 0.10 mol O₂, occupying 0.10 × 22.7 = 2.27 dm³ at STP. Dividing by 2 instead of 4 gives the trap value 4.54 dm³.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "A spontaneous two-electron voltaic cell has E⊖_cell = +0.50 V at 298 K (F = 96 500 C mol⁻¹). What are the values of ΔG⊖ and the sign/magnitude of the equilibrium constant K_c?",
        options: [
          "ΔG⊖ = +96.5 kJ mol⁻¹ and K_c < 1",
          "ΔG⊖ = −48.3 kJ mol⁻¹ and K_c > 1",
          "ΔG⊖ = −96.5 kJ mol⁻¹ and K_c > 1",
          "ΔG⊖ = −96.5 kJ mol⁻¹ and K_c < 1",
        ],
        answerIndex: 2,
        hints: [
          "Use ΔG⊖ = −n F E⊖_cell with n = 2 and convert J mol⁻¹ to kJ mol⁻¹.",
          "Recall ΔG⊖ = −RT ln K_c: when ΔG⊖ < 0, ln K_c > 0 so K_c > 1.",
        ],
        explanation:
          "ΔG⊖ = −2 × 96 500 × 0.50 = −96 500 J mol⁻¹ = −96.5 kJ mol⁻¹. Since ΔG⊖ < 0 and ΔG⊖ = −RT ln K_c, equilibrium lies far toward products with K_c > 1.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "At 298 K, `0.0010 mol dm⁻³ HCl(aq)` has a pH of `3.00`, whereas `1.0 mol dm⁻³ CH₃COOH(aq)` (`K_a = 1.74 × 10⁻⁵`) has a pH of `2.38`. What does this comparison demonstrate?",
        options: [
          "Acid strength and concentration are independent, so a concentrated weak acid can have higher [H⁺] than a dilute strong acid",
          "Ethanoic acid becomes a strong acid above 1.0 mol dm⁻³ because intermolecular hydrogen bonding forces complete dissociation",
          "Hydrochloric acid dissociates less than 10% at low concentration because water autoionization suppresses proton release",
          "The pH of an aqueous acid depends only on molar concentration and is completely unaffected by its dissociation constant",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish strength (extent of dissociation in water) from concentration (moles of solute per dm³).",
          "Calculate [H⁺] in 1.0 mol dm⁻³ CH₃COOH: √(1.74 × 10⁻⁵) = 4.17 × 10⁻³ mol dm⁻³, which exceeds 1.0 × 10⁻³ mol dm⁻³.",
        ],
        explanation:
          "Strength refers to the percentage dissociation of an acid, whereas concentration is moles per dm³. Even though 1.0 mol dm⁻³ CH₃COOH is only ~0.4% dissociated, it yields [H⁺] = 4.17 × 10⁻³ mol dm⁻³ (pH 2.38), exceeding 100%-dissociated 0.0010 mol dm⁻³ HCl (pH 3.00). Equating 'lower pH' automatically with 'stronger acid' without checking concentration is a classic misconception.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "A `0.100 mol dm⁻³` solution of a weak monoprotic acid HA (`K_a = 1.0 × 10⁻⁵`) is diluted 10-fold with distilled water to `0.0100 mol dm⁻³` at 298 K. By approximately how much does its pH increase?",
        options: [
          "+1.00 pH units, identical to diluting a strong monoprotic acid tenfold",
          "+2.00 pH units, because both [HA] and [A⁻] drop by a factor of ten",
          "+0.10 pH units, because weak acids act as self-buffering solutions",
          "+0.50 pH units, because [H⁺] scales with √c and dilution raises % dissociation",
        ],
        answerIndex: 3,
        hints: [
          "Use [H⁺] ≈ √(K_a × [HA]) or pH ≈ ½(pK_a − log₁₀[HA]) before and after diluting the acid by a factor of 10.",
          "Compare √(10⁻⁵ × 0.100) with √(10⁻⁵ × 0.0100) — notice [H⁺] drops by √10, not by 10!",
        ],
        explanation:
          "For a weak acid, pH ≈ ½(pK_a − log₁₀ c). Dividing c by 10 increases −log₁₀ c by +1.00, so pH increases by only ½(+1.00) = +0.50 units (from 3.00 to 3.50) as Le Chatelier's principle shifts dissociation right. Assuming a +1.00 shift applies the strong-acid dilution rule incorrectly to a weak acid.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "Chlorine gas reacts with cold aqueous sodium hydroxide according to `Cl₂(g) + 2OH⁻(aq) → Cl⁻(aq) + ClO⁻(aq) + H₂O(l)`. How does the oxidation state of chlorine change in this disproportionation reaction?",
        options: [
          "From 0 to −1 only, while oxygen is oxidised from −2 to −1",
          "From 0 to −1 in Cl⁻ (reduced) and from 0 to +1 in ClO⁻ (oxidised)",
          "From 0 to −1 in Cl⁻ (reduced) and from 0 to +3 in ClO⁻ (oxidised)",
          "From −1 to 0 in Cl⁻ (oxidised) and from +1 to 0 in ClO⁻ (reduced)",
        ],
        answerIndex: 1,
        hints: [
          "Free element Cl₂ has oxidation state 0; monatomic Cl⁻ has oxidation state −1.",
          "In ClO⁻, assign O = −2 and solve x + (−2) = −1 for chlorine.",
        ],
        explanation:
          "Elemental Cl₂ (0) is simultaneously reduced to Cl⁻ (−1) and oxidised to ClO⁻ (+1, since +1 − 2 = −1), defining disproportionation. Assigning +3 to chlorine in ClO⁻ usually stems from confusing ClO⁻ with chlorite (ClO₂⁻) or misapplying the −1 overall ion charge.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "During electrolysis of an aqueous solution containing metal ions `M^(z+)(aq)`, passage of `0.060 mol` of electrons deposits `0.020 mol` of pure metal `M(s)` at the cathode. What is the formula of the metal ion?",
        options: ["M³⁺", "M²⁺", "M⁺", "M⁴⁺"],
        answerIndex: 0,
        hints: [
          "Write the general cathode reduction half-equation: M^(z+)(aq) + z e⁻ → M(s).",
          "Use Faraday's stoichiometry: z = n(e⁻) / n(M).",
        ],
        explanation:
          "From M^(z+) + z e⁻ → M, the ionic charge equals z = n(e⁻) / n(M) = 0.060 / 0.020 = 3, giving M³⁺. Dividing in reverse (0.020 / 0.060) or assuming most aqueous transition metals are dipositive (M²⁺) leads to the wrong charge.",
      },
      {
        id: "r3-1-proton-electron-transfer-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "A student compares two titrations at 298 K: Titration I (`0.10 mol dm⁻³ HCl` + `0.10 mol dm⁻³ NaOH`) and Titration II (`0.10 mol dm⁻³ CH₃COOH` + `0.10 mol dm⁻³ NH₃`). Which statement about indicator suitability is correct?",
        options: [
          "Only phenolphthalein works for Titration I; methyl orange works for Titration II",
          "Only methyl orange works for Titration I; phenolphthalein works for Titration II",
          "Both methyl orange and phenolphthalein work for Titration I; neither works for Titration II",
          "Neither indicator works for Titration I; both indicators work for Titration II",
        ],
        answerIndex: 2,
        hints: [
          "Recall the vertical pH jump for strong acid + strong base (~pH 3 to 11) versus weak acid + weak base.",
          "An indicator requires its entire transition range to fit inside a steep vertical inflection.",
        ],
        explanation:
          "Strong HCl + strong NaOH produces a huge vertical jump (pH 3 → 11), which encompasses both methyl orange (3.1–4.4) and phenolphthalein (8.0–10.0). By contrast, weak CH₃COOH + weak NH₃ has no sharp vertical inflection, so neither indicator gives a clear end-point (a pH meter must be used instead). Students often assume methyl orange fails for strong+strong because its range does not bracket pH 7.00.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M4: Brønsted–Lowry, pH & Weak Acid–Base Equilibria (SL/HL) — answerIndex [1,3,0,2,1,0,3,2,0,3,1,2,3,0,2,1,0,3,2,1]
  // ===========================================================================
  {
    id: "r3-1-proton-electron-transfer-m4",
    title: "MCQ Set 4 — Brønsted–Lowry, pH & Weak Acid–Base Equilibria (SL/HL)",
    level: "HL",
    questions: [
      {
        id: "r3-1-proton-electron-transfer-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "Why is the ammonium ion, `NH₄⁺(aq)`, **not** classified as an amphiprotic species under the Brønsted–Lowry model?",
        options: [
          "Its N−H covalent bonds are too strong to donate a proton to water",
          "Its nitrogen atom has no lone pair of electrons to accept another proton",
          "It carries a positive charge and therefore acts exclusively as a base",
          "It dissociates completely into ammonia and hydrogen gas in solution",
        ],
        answerIndex: 1,
        hints: [
          "An amphiprotic species needs BOTH a removable H atom AND a lone pair to accept H⁺.",
        ],
        explanation:
          "To be amphiprotic, a species must be able to both donate and accept a proton. Although NH₄⁺ can donate an H⁺ ion to form NH₃, its nitrogen atom uses all four valence electron pairs in N−H bonds and lacks a lone pair to accept an additional proton. Students often mistakenly think any hydrogen-containing ion is amphiprotic.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "An aqueous acidic solution has a measured pH of `3.30` at 298 K. What is its hydrogen ion concentration, `[H⁺]`?",
        options: [
          "3.3 × 10⁻³ mol dm⁻³",
          "2.0 × 10⁻¹¹ mol dm⁻³",
          "1.0 × 10⁻³ mol dm⁻³",
          "5.0 × 10⁻⁴ mol dm⁻³",
        ],
        answerIndex: 3,
        hints: [
          "Use the inverse logarithm definition: [H⁺] = 10^(−pH).",
        ],
        explanation:
          "Since pH = −log₁₀[H⁺], inverting gives [H⁺] = 10^(−3.30) = 5.01 × 10⁻⁴ ≈ 5.0 × 10⁻⁴ mol dm⁻³. Note that 2.0 × 10⁻¹¹ mol dm⁻³ is [OH⁻] rather than [H⁺], while 3.3 × 10⁻³ mol dm⁻³ mistakenly reads the pH digits as a mantissa and exponent.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "When pure water is cooled to 273 K (0 °C), its ionic product decreases to `K_w = 1.14 × 10⁻¹⁵`. What is the pH of pure water at 273 K, and how is it classified?",
        options: [
          "pH = 7.47; strictly neutral",
          "pH = 7.47; slightly basic",
          "pH = 6.53; strictly neutral",
          "pH = 7.00; strictly neutral",
        ],
        answerIndex: 0,
        hints: [
          "In pure water at any temperature, [H⁺] = [OH⁻] = √K_w.",
          "Compute −log₁₀(√(1.14 × 10⁻¹⁵)) and recall whether pH > 7 always implies basicity when T ≠ 298 K.",
        ],
        explanation:
          "At 273 K, [H⁺] = [OH⁻] = √(1.14 × 10⁻¹⁵) = 3.38 × 10⁻⁸ mol dm⁻³, giving pH = −log₁₀(3.38 × 10⁻⁸) = 7.47. Because [H⁺] still equals [OH⁻], cold pure water is strictly neutral even though its pH exceeds 7.00; calling it basic falls for the 'pH > 7 means alkaline at all temperatures' trap.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "Exactly `20.0 cm³` of `0.100 mol dm⁻³ HCl(aq)` is mixed with `30.0 cm³` of `0.100 mol dm⁻³ NaOH(aq)` at 298 K (`K_w = 1.00 × 10⁻¹⁴`). What is the pH of the resulting mixture?",
        options: ["1.70", "12.52", "12.30", "13.00"],
        answerIndex: 2,
        hints: [
          "Calculate initial moles of H⁺ (0.00200 mol) and OH⁻ (0.00300 mol), then find excess moles of OH⁻.",
          "Divide excess n(OH⁻) by the combined total volume of 50.0 cm³ (0.0500 dm³) to get [OH⁻], then use [H⁺] = K_w / [OH⁻].",
        ],
        explanation:
          "Excess n(OH⁻) = 0.00300 − 0.00200 = 0.00100 mol in a combined volume of 0.0500 dm³, giving [OH⁻] = 0.0200 mol dm⁻³. So [H⁺] = K_w / [OH⁻] = 1.00 × 10⁻¹⁴ / 0.0200 = 5.00 × 10⁻¹³ mol dm⁻³ and pH = 12.30. (HL shortcut: pOH = 1.70, so pH = 14.00 − 1.70 = 12.30.) Reporting 1.70 stops at −log₁₀[OH⁻], while 12.52 uses 30.0 cm³ instead of the combined 50.0 cm³ volume.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "Equal volumes of `0.10 mol dm⁻³ NaOH(aq)` and `0.10 mol dm⁻³ NH₃(aq)` are compared at 298 K. Which statement is correct?",
        options: [
          "NaOH(aq) requires twice the volume of 0.10 mol dm⁻³ HCl(aq) for complete neutralisation",
          "NaOH(aq) has higher pH and higher electrical conductivity, yet both need the same HCl volume",
          "NH₃(aq) has higher electrical conductivity because dissolved ammonia molecules carry charge",
          "Both solutions have identical [OH⁻] concentrations because both are 0.10 mol dm⁻³ monoprotic bases",
        ],
        answerIndex: 1,
        hints: [
          "Classify NaOH (strong base, ~100% ionised) versus NH₃ (weak base, partially ionised in water).",
          "Does partial ionisation change the total stoichiometric moles of base available to react with HCl?",
        ],
        explanation:
          "NaOH dissociates completely to give [OH⁻] = 0.10 mol dm⁻³ (pH 13.00) and high mobile-ion conductivity, whereas weak NH₃ reacts only partially with water (pH ≈ 11.1, low conductivity). Because equal volumes of equimolar monobasic solutions hold equal moles of base, both require the exact same volume of HCl for neutralisation — assuming strong bases require more acid is a classic misconception.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "In the concentrated nitrating-mixture equilibrium `H₂SO₄ + HNO₃ ⇌ H₂NO₃⁺ + HSO₄⁻`, which species acts as the Brønsted–Lowry base on the left-hand side and what is its conjugate acid?",
        options: [
          "HNO₃ is the base and H₂NO₃⁺ is its conjugate acid",
          "H₂SO₄ is the base and HSO₄⁻ is its conjugate acid",
          "HNO₃ is the acid and HSO₄⁻ is its conjugate base",
          "H₂SO₄ is the base and H₂NO₃⁺ is its conjugate acid",
        ],
        answerIndex: 0,
        hints: [
          "Even though HNO₃ is a strong acid in water, track which reactant actually GAINS an H⁺ ion in this specific equation.",
          "Match the proton acceptor on the left with the species on the right containing one extra H⁺.",
        ],
        explanation:
          "Here H₂SO₄ donates a proton to HNO₃, converting HNO₃ into H₂NO₃⁺. Therefore HNO₃ accepts a proton (acting as a Brønsted–Lowry base) and H₂NO₃⁺ is its conjugate acid. Students often mislabel HNO₃ automatically as the acid from memory rather than tracking proton movement in the given equation.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "How does rising atmospheric carbon dioxide concentration directly harm coral reefs and shellfish calcification during ocean acidification?",
        options: [
          "Dissolved CO₂ precipitates seawater Ca²⁺ ions directly as insoluble calcium oxide",
          "Rising CO₂ converts seawater into concentrated sulfuric acid that melts organic tissue",
          "Increased oceanic H₂CO₃ raises seawater pH above 9, blocking oxygen uptake by corals",
          "Extra H⁺ from dissolved CO₂ converts CO₃²⁻ into HCO₃⁻, depleting carbonate needed for CaCO₃",
        ],
        answerIndex: 3,
        hints: [
          "Write what happens when CO₂ dissolves in seawater: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻.",
          "How do those additional H⁺ ions react with carbonate ions (CO₃²⁻) required to build CaCO₃ shells?",
        ],
        explanation:
          "Dissolving extra atmospheric CO₂ lowers seawater pH by generating H⁺ ions, which react with dissolved carbonate via H⁺(aq) + CO₃²⁻(aq) → HCO₃⁻(aq). This reduces [CO₃²⁻] available to corals and shellfish for precipitating CaCO₃ shells and skeletons. Thinking dissolved CO₂ increases [CO₃²⁻] or raises seawater pH reverses the actual carbonate equilibrium.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "What volume of `0.100 mol dm⁻³ HCl(aq)` is required to completely neutralise `25.0 cm³` of `0.0500 mol dm⁻³` aqueous barium hydroxide, `Ba(OH)₂(aq)`?",
        options: ["12.5 cm³", "50.0 cm³", "25.0 cm³", "6.25 cm³"],
        answerIndex: 2,
        hints: [
          "Write the balanced neutralisation equation: Ba(OH)₂(aq) + 2HCl(aq) → BaCl₂(aq) + 2H₂O(l).",
          "Calculate n(OH⁻) = 2 × n(Ba(OH)₂) before dividing by [HCl].",
        ],
        explanation:
          "Each mole of Ba(OH)₂ provides 2 mol OH⁻: n(Ba(OH)₂) = 0.0250 × 0.0500 = 0.00125 mol, so n(OH⁻) = n(HCl) = 0.00250 mol. Dividing by 0.100 mol dm⁻³ gives V(HCl) = 0.0250 dm³ = 25.0 cm³. Forgetting the 1 : 2 stoichiometry of Ba(OH)₂ gives the trap answer 12.5 cm³.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "A `0.250 mol dm⁻³` aqueous solution of a weak monoprotic acid `HX(aq)` has a measured pH of `3.00` at 298 K. What is the acid dissociation constant, `K_a`, of `HX`?",
        options: [
          "4.00 × 10⁻⁶",
          "4.00 × 10⁻³",
          "2.50 × 10⁻⁷",
          "1.00 × 10⁻⁶",
        ],
        answerIndex: 0,
        hints: [
          "Convert pH = 3.00 directly into [H⁺] = [X⁻] = 1.00 × 10⁻³ mol dm⁻³.",
          "Substitute into K_a = [H⁺][X⁻] / [HX] = (1.00 × 10⁻³)² / 0.250.",
        ],
        explanation:
          "From pH = 3.00, [H⁺] = [X⁻] = 1.00 × 10⁻³ mol dm⁻³ (0.40% dissociated, so [HX]_eq ≈ 0.250 mol dm⁻³). Therefore K_a = (1.00 × 10⁻³)² / 0.250 = 1.00 × 10⁻⁶ / 0.250 = 4.00 × 10⁻⁶. Forgetting to square [H⁺] gives 4.00 × 10⁻³, while multiplying by 0.250 instead of dividing yields 2.50 × 10⁻⁷.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "At 298 K (`pK_w = 14.00`), the methylammonium ion `CH₃NH₃⁺(aq)` has `pK_a = 10.66`. What is the `pK_b` of its conjugate base methylamine, `CH₃NH₂(aq)`?",
        options: ["10.66", "7.00", "4.75", "3.34"],
        answerIndex: 3,
        hints: [
          "CH₃NH₃⁺ and CH₃NH₂ form a conjugate acid–base pair differing by one H⁺.",
          "Apply pK_a + pK_b = pK_w = 14.00 at 298 K.",
        ],
        explanation:
          "For any conjugate acid–base pair at 298 K, pK_a + pK_b = 14.00, so pK_b(CH₃NH₂) = 14.00 − 10.66 = 3.34. Notice this smaller pK_b means methylamine is a stronger weak base than ammonia (pK_b = 4.75); reporting 10.66 confuses pK_a of the conjugate acid with pK_b of the base.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "Which aqueous mixture produces an effective **basic buffer** solution at 298 K?",
        options: [
          "50.0 cm³ of 0.20 mol dm⁻³ NaOH(aq) + 25.0 cm³ of 0.20 mol dm⁻³ HCl(aq)",
          "50.0 cm³ of 0.20 mol dm⁻³ NH₃(aq) + 25.0 cm³ of 0.20 mol dm⁻³ HCl(aq)",
          "50.0 cm³ of 0.20 mol dm⁻³ NH₃(aq) + 50.0 cm³ of 0.20 mol dm⁻³ HCl(aq)",
          "25.0 cm³ of 0.20 mol dm⁻³ NH₃(aq) + 50.0 cm³ of 0.20 mol dm⁻³ HCl(aq)",
        ],
        answerIndex: 1,
        hints: [
          "A basic buffer requires substantial reservoirs of BOTH a weak base and its conjugate acid (such as NH₃ and NH₄⁺).",
          "When mixing weak NH₃ with strong HCl, which reagent must be in excess so both NH₃ and NH₄⁺ remain?",
        ],
        explanation:
          "Mixing excess weak base NH₃ (0.010 mol) with limiting strong acid HCl (0.0050 mol) leaves 0.0050 mol NH₃ alongside 0.0050 mol NH₄⁺ — an ideal basic buffer. Equal moles hit equivalence (acidic NH₄Cl salt only), excess HCl leaves strong acid, and NaOH + HCl uses a strong base rather than a weak base.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "A biochemist wants to prepare an aqueous buffer operating cleanly at `pH = 4.00` (298 K). Given the `pK_a` values below, which conjugate acid–base pair is the best choice?",
        options: [
          "Hydrocyanic acid / cyanide (`pK_a = 9.21`)",
          "Chlorous acid / chlorite (`pK_a = 1.96`)",
          "Methanoic acid / methanoate (`pK_a = 3.75`)",
          "Ammonium / ammonia (`pK_a = 9.25`)",
        ],
        answerIndex: 2,
        hints: [
          "A buffer operates effectively within the range pK_a ± 1, with maximum capacity when pH ≈ pK_a.",
          "Find the conjugate pair whose pK_a sits closest to the target pH of 4.00.",
        ],
        explanation:
          "Effective buffering occurs over pK_a ± 1, so methanoic acid / methanoate (pK_a = 3.75, range 2.75–4.75) sits just 0.25 units from pH 4.00 and offers high capacity against both acid and base. All other pairs sit more than 2 pH units away from 4.00 and would have negligible buffer capacity there.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "Why does a `0.10 mol dm⁻³` aqueous solution of potassium nitrate, `KNO₃(aq)`, have a strictly neutral pH of `7.00` at 298 K?",
        options: [
          "Potassium ions donate protons and nitrate ions accept protons at identical rates",
          "KNO₃ dissolves only as intact neutral ion pairs without interacting with water",
          "Both K⁺ and NO₃⁻ hydrolyse water equally to yield 0.10 mol dm⁻³ of H⁺ and OH⁻",
          "Neither K⁺ nor NO₃⁻ hydrolyses water because they derive from strong KOH and HNO₃",
        ],
        answerIndex: 3,
        hints: [
          "Identify the parent base of K⁺ and the parent acid of NO₃⁻.",
          "Conjugate partners of strong acids and strong bases are negligibly weak and do not hydrolyse water.",
        ],
        explanation:
          "KNO₃ is the salt of strong base KOH and strong acid HNO₃: K⁺ has low charge density (cannot polarise water O−H bonds) and NO₃⁻ is the negligibly weak conjugate base of strong HNO₃, so neither ion hydrolyses water and [H⁺] = [OH⁻] = 10⁻⁷ mol dm⁻³. Thinking both ions hydrolyse equally to cancel out is a common misconception.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "An acid–base indicator `HIn` (yellow) dissociates via `HIn(aq) ⇌ H⁺(aq) + In⁻(aq)` (blue) with `pK_In = 6.5`. What colour is observed when a few drops are placed into a solution of `pH = 4.0`, and why?",
        options: [
          "Yellow, because high [H⁺] shifts the equilibrium left so HIn predominates",
          "Blue, because pH 4.0 is below pK_In so In⁻ ions are formed in excess",
          "Green, because indicators show an equal mixture of both colours below pH 7",
          "Colourless, because weak acid indicators do not dissolve below pH 5.5",
        ],
        answerIndex: 0,
        hints: [
          "Apply Le Chatelier's principle to HIn(aq) ⇌ H⁺(aq) + In⁻(aq) in an acidic solution (high [H⁺]).",
          "Compare pH 4.0 with the indicator's transition zone pK_In ± 1 (5.5 to 7.5).",
        ],
        explanation:
          "At pH 4.0 (well below pK_In − 1 = 5.5), high [H⁺] drives HIn ⇌ H⁺ + In⁻ strongly to the left by Le Chatelier's principle, so the yellow protonated form HIn predominates (over 99%). Confusing pH < pK_In with deprotonated In⁻ reverses the Henderson–Hasselbalch relation for indicators.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "Exactly `50.0 cm³` of `0.200 mol dm⁻³ NH₃(aq)` (`pK_b = 4.75`) is mixed with `20.0 cm³` of `0.250 mol dm⁻³ HCl(aq)` at 298 K (`K_w = 1.00 × 10⁻¹⁴`). What is the pH of the resulting buffer?",
        options: ["4.75", "8.95", "9.25", "11.28"],
        answerIndex: 2,
        hints: [
          "Calculate initial moles: n(NH₃) = 0.0500 × 0.200 = 0.0100 mol and n(HCl) = 0.0200 × 0.250 = 0.00500 mol.",
          "Half of the NH₃ is converted to NH₄⁺, leaving equal moles of NH₃ and NH₄⁺ — find pOH = pK_b, then convert to pH!",
        ],
        explanation:
          "The 0.00500 mol HCl neutralises half of the 0.0100 mol NH₃, leaving 0.00500 mol NH₃ and 0.00500 mol NH₄⁺. Since [NH₄⁺] = [NH₃], pOH = pK_b + log₁₀(1) = 4.75 and pH = 14.00 − 4.75 = 9.25. Stopping at 4.75 reports pOH instead of pH.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "A `100.0 cm³` buffer solution at 298 K contains `0.0500 mol` of `CH₃COOH` (`pK_a = 4.76`) and `0.0500 mol` of `CH₃COONa`. If `0.0100 mol` of solid `NaOH` is dissolved with negligible volume change, what is the new pH?",
        options: ["4.58", "4.94", "5.06", "13.00"],
        answerIndex: 1,
        hints: [
          "Added OH⁻ reacts quantitatively with CH₃COOH to form CH₃COO⁻ and H₂O.",
          "Subtract 0.0100 mol from CH₃COOH (→ 0.0400 mol) and add 0.0100 mol to CH₃COO⁻ (→ 0.0600 mol), then apply Henderson–Hasselbalch.",
        ],
        explanation:
          "CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O converts 0.0100 mol of acid into conjugate base, giving n(CH₃COOH) = 0.0400 mol and n(CH₃COO⁻) = 0.0600 mol. Therefore pH = 4.76 + log₁₀(0.0600 / 0.0400) = 4.76 + 0.176 = 4.94. Inverting the ratio to log₁₀(0.0400 / 0.0600) gives the distractor 4.58.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "At 323 K (50 °C), the ionic product of water is `K_w = 5.48 × 10⁻¹⁴` (`pK_w = 13.26`). An aqueous solution measured at 323 K has `pH = 7.00`. How must this solution be classified?",
        options: [
          "Basic, because neutral pH at 323 K is 6.63 so [OH⁻] exceeds [H⁺]",
          "Strictly neutral, because pH 7.00 always defines neutrality in water",
          "Acidic, because raising temperature always increases the acidity of water",
          "Amphoteric, because [H⁺] + [OH⁻] equals 10⁻¹⁴ at every temperature",
        ],
        answerIndex: 0,
        hints: [
          "Calculate neutral pH at 323 K: pH_neutral = ½ pK_w = 13.26 / 2 = 6.63.",
          "Compare pH = 7.00 with pOH = 13.26 − 7.00 = 6.26: which ion has the larger concentration?",
        ],
        explanation:
          "At 323 K, neutrality occurs at pH = ½(13.26) = 6.63. A solution with pH = 7.00 has pOH = 13.26 − 7.00 = 6.26, meaning [OH⁻] = 5.5 × 10⁻⁷ mol dm⁻³ is greater than [H⁺] = 1.0 × 10⁻⁷ mol dm⁻³, so the solution is basic! Treating pH 7.00 as universally neutral ignores the temperature dependence of K_w.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "A weak monoprotic base `B(aq)` is titrated with `0.100 mol dm⁻³ HCl(aq)` at 298 K (`pK_w = 14.00`). At the half-equivalence point, the pH meter reads `9.25`. What is the `pK_b` of base `B`?",
        options: ["9.25", "7.00", "5.28", "4.75"],
        answerIndex: 3,
        hints: [
          "At half-equivalence of a weak base + strong acid titration, [BH⁺] = [B], so pOH = pK_b.",
          "Convert the half-equivalence pH (9.25) to pOH using pH + pOH = 14.00.",
        ],
        explanation:
          "At half-equivalence, [BH⁺] = [B], so pOH = pK_b + log₁₀(1) = pK_b (equivalently pH = pK_a(BH⁺) = 9.25). Therefore pK_b = 14.00 − 9.25 = 4.75. Reading 9.25 directly off the y-axis as pK_b forgets that the y-axis plots pH rather than pOH.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "*Extension (not required by the 2025 guide):* why is `0.10 mol dm⁻³` aqueous chromium(III) nitrate, `Cr(NO₃)₃(aq)`, significantly more acidic than `0.10 mol dm⁻³` aqueous sodium nitrate, `NaNO₃(aq)`, at 298 K?",
        options: [
          "Cr(NO₃)₃ supplies three nitrate ions per formula unit that hydrolyse water to HNO₃",
          "Na⁺ ions strongly donate electrons to water molecules, generating concentrated NaOH",
          "High charge density of Cr³⁺ polarises O−H bonds in [Cr(H₂O)₆]³⁺, promoting H⁺ release",
          "Chromium metal reacts irreversibly with dissolved oxygen to precipitate chromic acid",
        ],
        answerIndex: 2,
        hints: [
          "Compare the ionic charge and size (charge density) of Cr³⁺ versus Na⁺.",
          "Consider how a small, 3+ metal ion affects the O−H bonds of its six coordinated water ligands.",
        ],
        explanation:
          "The small, triply charged Cr³⁺ ion has a high charge density and strongly polarises the O−H bonds of coordinated water ligands in [Cr(H₂O)₆]³⁺, releasing H⁺ via [Cr(H₂O)₆]³⁺ ⇌ [Cr(H₂O)₅(OH)]²⁺ + H⁺. Blaming the three NO₃⁻ ions is a common trap because NO₃⁻ is the negligible conjugate base of strong HNO₃ and does not hydrolyse.",
      },
      {
        id: "r3-1-proton-electron-transfer-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "At exact equivalence of titrating `25.0 cm³` of `0.100 mol dm⁻³ NH₃(aq)` with `25.0 cm³` of `0.100 mol dm⁻³ HCl(aq)` at 298 K, the flask contains `NH₄Cl(aq)`. Given `K_a(NH₄⁺) = 5.62 × 10⁻¹⁰`, what is the equivalence pH?",
        options: ["5.13", "5.28", "7.00", "8.72"],
        answerIndex: 1,
        hints: [
          "Remember dilution! Combining 25.0 cm³ + 25.0 cm³ doubles the total volume to 50.0 cm³, so [NH₄⁺] = 0.0500 mol dm⁻³.",
          "Apply [H⁺] ≈ √(K_a × [NH₄⁺]) = √(5.62 × 10⁻¹⁰ × 0.0500), then take −log₁₀[H⁺].",
        ],
        explanation:
          "Mixing equal volumes halves the salt concentration to [NH₄⁺] = 0.0500 mol dm⁻³. Hydrolysis NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ gives [H⁺] ≈ √(5.62 × 10⁻¹⁰ × 0.0500) = 5.30 × 10⁻⁶ mol dm⁻³, so pH = 5.28. Forgetting to account for dilution to 0.0500 mol dm⁻³ produces the classic trap answer 5.13, while 8.72 is 14.00 − 5.28, which wrongly treats the calculated value as pOH.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M5: Redox Stoichiometry, Winkler BOD & Electrochemical Cells (SL/HL) — answerIndex [2,0,3,1,2,3,0,1,3,2,0,1,0,3,1,2,3,1,0,2]
  // ===========================================================================
  {
    id: "r3-1-proton-electron-transfer-m5",
    title: "MCQ Set 5 — Redox Stoichiometry, Winkler BOD & Electrochemical Cells (SL/HL)",
    level: "HL",
    questions: [
      {
        id: "r3-1-proton-electron-transfer-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "Ammonium nitrate, `NH₄NO₃`, contains two nitrogen atoms in distinct ions (`NH₄⁺` and `NO₃⁻`). What are the oxidation states of nitrogen in `NH₄⁺` and `NO₃⁻`, respectively?",
        options: [
          "+1 and +1",
          "+3 and −5",
          "−3 and +5",
          "−3 and +3",
        ],
        answerIndex: 2,
        hints: [
          "Solve each polyatomic ion separately: x + 4(+1) = +1 for NH₄⁺, and y + 3(−2) = −1 for NO₃⁻.",
        ],
        explanation:
          "In NH₄⁺, x + 4 = +1 gives x = −3; in NO₃⁻, y − 6 = −1 gives y = +5. Averaging the entire formula NH₄NO₃ directly yields the misleading overall mean of +1 for both atoms, hiding the two distinct ionic environments.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "Using Roman numerals to indicate oxidation states, what are the systematic IUPAC names of `V₂O₅` and `K₂MnO₄`, respectively?",
        options: [
          "Vanadium(V) oxide and potassium manganate(VI)",
          "Vanadium(II) oxide and potassium manganate(VII)",
          "Vanadium(V) oxide and potassium manganate(IV)",
          "Vanadium(X) oxide and potassium manganate(VI)",
        ],
        answerIndex: 0,
        hints: [
          "In V₂O₅, 2x + 5(−2) = 0; in K₂MnO₄, 2(+1) + y + 4(−2) = 0.",
        ],
        explanation:
          "In V₂O₅, 2x = +10 gives V = +5 (vanadium(V) oxide); in K₂MnO₄, 2(+1) + y − 8 = 0 gives Mn = +6 (potassium manganate(VI)). Confusing green K₂MnO₄ with purple KMnO₄ (potassium manganate(VII)) is a frequent exam mistake.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "In Step 3 of the Winkler dissolved-oxygen titration, thiosulfate (`S₂O₃²⁻`) is oxidised by iodine into the tetrathionate ion, `S₄O₆²⁻`. What is the average oxidation state of sulfur in `S₄O₆²⁻`?",
        options: ["+2.0", "+3.0", "+4.0", "+2.5"],
        answerIndex: 3,
        hints: [
          "Assign O = −2 and equate the sum of oxidation states to the −2 ionic charge.",
          "Solve 4x + 6(−2) = −2 — note that average oxidation states can be fractional!",
        ],
        explanation:
          "Setting 4x + 6(−2) = −2 gives 4x = +10, so x = +2.5 (reflecting two terminal S atoms at +5 and two central bridging S atoms at 0). Reporting +2.0 confuses the product S₄O₆²⁻ with the reactant S₂O₃²⁻.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "Which half-equation is correctly balanced for both atoms and charge for the reduction of nitrate(V) ions, `NO₃⁻(aq)`, to nitrogen monoxide, `NO(g)`, in acidic medium?",
        options: [
          "NO₃⁻(aq) + 2H⁺(aq) + 3e⁻ → NO(g) + H₂O(l)",
          "NO₃⁻(aq) + 4H⁺(aq) + 3e⁻ → NO(g) + 2H₂O(l)",
          "NO₃⁻(aq) + 4H⁺(aq) + 5e⁻ → NO(g) + 2H₂O(l)",
          "NO₃⁻(aq) + 4H⁺(aq) + 2e⁻ → NO(g) + 2H₂O(l)",
        ],
        answerIndex: 1,
        hints: [
          "Balance O atoms first: NO₃⁻ has 3 O while NO has 1 O, so add 2 H₂O to the right-hand side.",
          "Balance 4 H atoms with 4 H⁺ on the left, then check net charge: (−1) + (+4) = +3 on the left versus 0 on the right.",
        ],
        explanation:
          "Adding 2H₂O balances O, adding 4H⁺ balances H, and adding 3e⁻ balances the +3 charge on the left to match 0 on the right (N drops from +5 to +2, gaining 3 electrons). Using 5e⁻ assumes N drops to 0 rather than +2, while 2e⁻ leaves a net charge of +1 on the left.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "Four metals (`P`, `Q`, `R`, `S`) are tested in aqueous nitrate solutions of their 2+ ions: metal `P` displaces `Q` and `S`; metal `R` displaces `P`; metal `S` displaces `Q`. What is their order from **strongest to weakest reducing agent**?",
        options: [
          "Q > S > P > R",
          "P > R > S > Q",
          "R > P > S > Q",
          "R > S > P > Q",
        ],
        answerIndex: 2,
        hints: [
          "A more reactive metal loses electrons more readily (stronger reducing agent) and displaces a less reactive metal ion.",
          "Chain the inequalities: R displaces P (R > P), P displaces S (P > S), and S displaces Q (S > Q).",
        ],
        explanation:
          "Since each metal displaces any less reactive metal ion, R > P, P > S, and S > Q combine unambiguously into R > P > S > Q from strongest to weakest reducing agent. Choosing Q > S > P > R reverses the order into oxidising power of the ions rather than reducing power of the metals.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "Group 17 halogen oxidising power decreases down the group (`Cl₂ > Br₂ > I₂`). Which aqueous mixture undergoes a spontaneous halogen displacement reaction?",
        options: [
          "I₂(aq) + 2KBr(aq)",
          "Br₂(aq) + 2KCl(aq)",
          "I₂(aq) + 2KCl(aq)",
          "Br₂(aq) + 2KI(aq)",
        ],
        answerIndex: 3,
        hints: [
          "A halogen higher in Group 17 can oxidise a halide ion from lower in Group 17.",
          "Check which mixture pairs a stronger halogen oxidising agent with a halide ion below it in Group 17.",
        ],
        explanation:
          "Because Br₂ is a stronger oxidising agent than I₂, bromine oxidises iodide ions spontaneously: Br₂(aq) + 2I⁻(aq) → 2Br⁻(aq) + I₂(aq), darkening the solution with dissolved iodine. Neither I₂ nor Br₂ can oxidise Cl⁻, and I₂ cannot oxidise Br⁻.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "A `25.0 cm³` sample of acidified `Fe²⁺(aq)` reacts completely with `15.0 cm³` of `0.0200 mol dm⁻³ K₂Cr₂O₇(aq)` (`Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O`). What is `[Fe²⁺]`?",
        options: [
          "0.0720 mol dm⁻³",
          "0.0120 mol dm⁻³",
          "0.0360 mol dm⁻³",
          "0.00200 mol dm⁻³",
        ],
        answerIndex: 0,
        hints: [
          "Compute n(Cr₂O₇²⁻) = 0.0150 dm³ × 0.0200 mol dm⁻³ = 3.00 × 10⁻⁴ mol.",
          "Multiply by the 6 : 1 stoichiometric ratio to find n(Fe²⁺), then divide by 0.0250 dm³.",
        ],
        explanation:
          "n(Cr₂O₇²⁻) = 3.00 × 10⁻⁴ mol, so n(Fe²⁺) = 6 × 3.00 × 10⁻⁴ = 1.80 × 10⁻³ mol. Dividing by 0.0250 dm³ yields [Fe²⁺] = 0.0720 mol dm⁻³. Omitting the 6 : 1 mole ratio gives 0.0120 mol dm⁻³, while using 3 : 1 (for a single Cr atom instead of Cr₂O₇²⁻) produces 0.0360 mol dm⁻³.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "*Extension (the Winkler method is not named in the 2025 guide):* in the 5-day Winkler method for Biochemical Oxygen Demand (BOD), why is the second river-water bottle completely filled, sealed airtight, and incubated in the **dark**?",
        options: [
          "To prevent dissolved O₂ from reacting with Mn²⁺ before Day 5 arrives",
          "To block photosynthesis from adding O₂ and prevent atmospheric O₂ exchange",
          "To kill aerobic bacteria so only chemical oxidation of pollutants is measured",
          "To stop starch indicator from decomposing under laboratory ultraviolet light",
        ],
        answerIndex: 1,
        hints: [
          "BOD measures the O₂ consumed exclusively by aerobic microorganisms breaking down organic matter over 5 days.",
          "What biological process occurs in algae if sunlight enters the sample bottle?",
        ],
        explanation:
          "Keeping the sealed bottle in complete darkness prevents photosynthetic algae from producing extra O₂ and stops atmospheric O₂ from dissolving in, ensuring the 5-day oxygen drop reflects aerobic microbial respiration alone. Adding Mn²⁺/OH⁻ happens only when fixing the sample at the time of titration, not before incubation.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "Why is aqueous potassium nitrate, `KNO₃(aq)`, used instead of aqueous sodium chloride, `NaCl(aq)`, in the salt bridge of a `Cu(s) | Cu²⁺(aq) || Ag⁺(aq) | Ag(s)` voltaic cell?",
        options: [
          "Sodium ions react explosively with copper metal electrodes in aqueous solution",
          "Chloride ions cannot migrate through porous filter paper because they are too large",
          "Potassium nitrate supplies free electrons directly across the bridge to boost voltage",
          "Chloride ions would precipitate insoluble AgCl(s), lowering [Ag⁺] and cell voltage",
        ],
        answerIndex: 3,
        hints: [
          "Remember that salt-bridge ions slowly diffuse into the two half-cell beakers.",
          "Check the solubility of silver chloride when Cl⁻ enters an Ag⁺(aq) compartment.",
        ],
        explanation:
          "Salt-bridge ions must remain chemically inert toward both half-cell solutions. If NaCl(aq) were used, Cl⁻ diffusing into the silver half-cell would precipitate white AgCl(s), reducing [Ag⁺] and altering the measured cell potential — whereas all K⁺ and NO₃⁻ salts remain soluble. Claiming electrons cross the bridge repeats the classic electron-in-salt-bridge misconception.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "A spontaneous voltaic cell oxidises solid magnesium (`Mg → Mg²⁺ + 2e⁻`) and reduces aqueous iron(III) ions to iron(II) ions (`Fe³⁺ + e⁻ → Fe²⁺`) using an inert platinum electrode. Which cell notation is correct?",
        options: [
          "Pt(s) | Fe³⁺(aq), Fe²⁺(aq) || Mg²⁺(aq) | Mg(s)",
          "Mg²⁺(aq) | Mg(s) || Fe²⁺(aq), Fe³⁺(aq) | Pt(s)",
          "Mg(s) | Mg²⁺(aq) || Fe³⁺(aq), Fe²⁺(aq) | Pt(s)",
          "Mg(s) || Mg²⁺(aq) | Fe³⁺(aq), Fe²⁺(aq) || Pt(s)",
        ],
        answerIndex: 2,
        hints: [
          "In IUPAC cell notation, write the ANODE (oxidation) on the left and the CATHODE (reduction) on the right.",
          "Place solid electrodes on the outer edges, use a single | for a phase boundary, a comma for same-phase ions, and || for the salt bridge.",
        ],
        explanation:
          "Cell notation reads Anode | Anode ion || Cathode ions | Cathode, giving Mg(s) | Mg²⁺(aq) || Fe³⁺(aq), Fe²⁺(aq) | Pt(s), with a comma separating aqueous Fe³⁺ and Fe²⁺ in the same phase. Putting Pt on the left reverses anode and cathode, while placing Mg²⁺ on the outer edge reverses solid/ion order.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "Molten sodium chloride, `NaCl(l)`, is electrolysed using inert graphite electrodes. What products form at the cathode (−) and anode (+), and why must the salt be molten rather than solid?",
        options: [
          "Na(l) at cathode and Cl₂(g) at anode; melting frees ions locked in the solid lattice",
          "H₂(g) at cathode and Cl₂(g) at anode; melting lowers the boiling point of water",
          "Cl₂(g) at cathode and Na(l) at anode; melting allows free electrons to swim through NaCl",
          "Na(l) at cathode and O₂(g) at anode; solid NaCl contains neutral NaCl molecules",
        ],
        answerIndex: 0,
        hints: [
          "Molten NaCl(l) contains ONLY Na⁺ and Cl⁻ ions — there is no water present!",
          "Use Red Cat (cations reduce at the negative cathode) and An Ox (anions oxidise at the positive anode).",
        ],
        explanation:
          "In molten NaCl(l), no water is present, so Na⁺ is reduced to molten Na(l) at the negative cathode and Cl⁻ is oxidised to Cl₂(g) at the positive anode. Melting breaks the rigid ionic lattice so ions can migrate to the electrodes — predicting H₂(g) wrongly applies aqueous brine electrolysis to a molten salt.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "How does a rechargeable secondary battery (such as a lithium-ion or lead-acid cell) function while **discharging** compared with while **recharging**?",
        options: [
          "Both discharging and recharging are spontaneous voltaic processes with fixed polarities",
          "Discharging acts as a voltaic cell; recharging acts as an electrolytic cell reversing both reactions",
          "Discharging acts as an electrolytic cell; recharging acts as a spontaneous voltaic cell",
          "Discharging oxidises fuel continuously from a tank; recharging only heats the electrolyte",
        ],
        answerIndex: 1,
        hints: [
          "During discharge, the battery spontaneously powers a device (chemical → electrical energy).",
          "During recharge, an external charger forces electrical energy back into chemical potential energy.",
        ],
        explanation:
          "When powering a device (discharging), a secondary battery runs spontaneously as a voltaic cell; when plugged into an external power supply (recharging), it operates as a non-spontaneous electrolytic cell that drives the electrode half-reactions in reverse. Confusing rechargeable batteries with fuel cells overlooks that fuel cells receive a continuous external supply of fuel and oxidant.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "Which alcohol produces **no colour change** when warmed with acidified potassium dichromate(VI), and which reagent reduces propanone back to propan-2-ol?",
        options: [
          "2-methylpropan-2-ol; sodium borohydride (NaBH₄)",
          "Propan-2-ol; acidified potassium dichromate(VI)",
          "Propan-1-ol; sodium borohydride (NaBH₄)",
          "2-methylpropan-2-ol; concentrated sulfuric acid",
        ],
        answerIndex: 0,
        hints: [
          "Classify each alcohol as primary (1°), secondary (2°), or tertiary (3°) — which class resists oxidation?",
          "Recall the standard reducing agent used to convert ketones back into secondary alcohols.",
        ],
        explanation:
          "2-methylpropan-2-ol is a tertiary alcohol lacking a C−H bond on the carbon bearing the −OH group, so it resists oxidation and leaves Cr₂O₇²⁻ orange. NaBH₄ (or LiAlH₄) supplies hydride ions to reduce propanone back to propan-2-ol. Selecting propan-2-ol forgets that secondary alcohols oxidise readily to ketones.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "A standard voltaic cell `X(s) | X²⁺(aq) || Cu²⁺(aq) | Cu(s)` generates `E⊖_cell = +0.47 V` at 298 K. Given `E⊖(Cu²⁺/Cu) = +0.34 V`, what is the standard reduction potential `E⊖(X²⁺/X)`?",
        options: ["+0.81 V", "+0.13 V", "−0.81 V", "−0.13 V"],
        answerIndex: 3,
        hints: [
          "From the cell notation, X is the anode (left) and Cu is the cathode (right).",
          "Substitute into E⊖_cell = E⊖_cathode − E⊖_anode: +0.47 = +0.34 − E⊖(X²⁺/X).",
        ],
        explanation:
          "Since Cu²⁺/Cu is the cathode and X²⁺/X is the anode, +0.47 = (+0.34) − E⊖(X²⁺/X), which rearranges to E⊖(X²⁺/X) = +0.34 − 0.47 = −0.13 V. Adding the two voltages gives the trap answer +0.81 V, while dropping the negative sign yields +0.13 V.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "Using standard reduction potentials `Mg²⁺/Mg (−2.37 V)`, `Fe²⁺/Fe (−0.45 V)`, `H⁺/H₂ (0.00 V)`, `Cu²⁺/Cu (+0.34 V)`, and `Ag⁺/Ag (+0.80 V)`, which metals react spontaneously with `1.0 mol dm⁻³ HCl(aq)` to evolve `H₂(g)`?",
        options: [
          "Cu and Ag only",
          "Mg and Fe only",
          "Mg, Fe, and Cu",
          "Fe and Cu only",
        ],
        answerIndex: 1,
        hints: [
          "To evolve H₂(g), H⁺(aq) must be reduced (cathode, 0.00 V) while the metal M is oxidised (anode).",
          "Check which metals give E⊖_cell = 0.00 − E⊖(Mⁿ⁺/M) > 0.",
        ],
        explanation:
          "For M to reduce H⁺ (0.00 V) spontaneously, E⊖(Mⁿ⁺/M) must be negative so that E⊖_cell = 0.00 − E⊖_anode > 0. Only Mg (−2.37 V, E⊖_cell = +2.37 V) and Fe (−0.45 V, E⊖_cell = +0.45 V) satisfy this; Cu (+0.34 V) and Ag (+0.80 V) give negative cell potentials and do not dissolve in HCl(aq).",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "Aqueous potassium iodide, `KI(aq)`, is electrolysed using inert graphite electrodes (`K⁺/K = −2.93 V`, `H₂O/H₂ = −0.83 V`, `I₂/I⁻ = +0.54 V`, `O₂/H₂O = +1.23 V`). What products form at the cathode (−) and anode (+)?",
        options: [
          "Potassium metal at the cathode; oxygen gas at the anode",
          "Potassium metal at the cathode; brown iodine at the anode",
          "Hydrogen gas and OH⁻ at the cathode; brown iodine at the anode",
          "Hydrogen gas and OH⁻ at the cathode; oxygen gas at the anode",
        ],
        answerIndex: 2,
        hints: [
          "At the cathode, the species with the MORE positive E⊖ is reduced: compare K⁺ (−2.93 V) with H₂O (−0.83 V).",
          "At the anode, the species with the LESS positive E⊖ is oxidised: compare I⁻ (+0.54 V) with H₂O (+1.23 V).",
        ],
        explanation:
          "At the cathode, water (−0.83 V) is far easier to reduce than K⁺ (−2.93 V), evolving H₂(g) and OH⁻(aq). At the anode, I⁻ (+0.54 V) is much easier to oxidise than water (+1.23 V), forming brown I₂(aq). Predicting potassium metal ignores water reduction, while predicting O₂ ignores that I₂/I⁻ has the less positive E⊖, so I⁻ is oxidised more easily than water.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "A technician wants to electroplate a steel key with a uniform coat of nickel using aqueous `NiSO₄(aq)`. How must the key and a pure nickel rod be connected, and what occurs at the anode?",
        options: [
          "Key as positive anode; nickel rod as negative cathode; water oxidises to O₂(g)",
          "Key as positive cathode; nickel rod as negative anode; nickel dissolves to Ni²⁺",
          "Key as negative cathode; nickel rod as positive anode; sulfate oxidises to SO₂",
          "Key as negative cathode; nickel rod as positive anode; nickel dissolves to Ni²⁺",
        ],
        answerIndex: 3,
        hints: [
          "To plate Ni(s) onto the key, Ni²⁺ + 2e⁻ → Ni (reduction) MUST occur at the key.",
          "In an electrolytic cell, reduction occurs at the negative cathode and the active metal anode oxidises to replenish Ni²⁺.",
        ],
        explanation:
          "Metal plating requires reduction (Ni²⁺ + 2e⁻ → Ni), so the steel key must be the negative cathode. Making the pure nickel rod the positive anode allows active dissolution (Ni(s) → Ni²⁺(aq) + 2e⁻), keeping [Ni²⁺] constant. Connecting the key to the positive terminal would corrode the steel instead of plating it.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "*Extension (electrolysis sums with charge and mass are not in the 2025 guide):* what steady electric current is required to deposit `3.24 g` of silver metal from `AgNO₃(aq)` onto a cathode in `10.0 minutes` (`M(Ag) = 107.87 g mol⁻¹`, `F = 96 500 C mol⁻¹`)?",
        options: ["2.42 A", "4.83 A", "9.66 A", "290 A"],
        answerIndex: 1,
        hints: [
          "First find n(Ag) = 3.24 / 107.87 mol; since Ag⁺ + e⁻ → Ag (z = 1), n(e⁻) = n(Ag).",
          "Compute Q = n(e⁻) × 96 500 C, convert 10.0 min to 600 s, and divide I = Q / t.",
        ],
        explanation:
          "n(Ag) = 3.24 / 107.87 = 0.03004 mol = n(e⁻), so Q = 0.03004 × 96 500 = 2899 C. Over t = 10.0 × 60 = 600 s, I = 2899 / 600 = 4.83 A. Forgetting to convert minutes into seconds gives the huge trap value 290 A, while using z = 2 produces 9.66 A.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "*Extension (electrolysis sums with charge and mass are not in the 2025 guide):* a steady current of `9.65 A` passes through dilute `H₂SO₄(aq)` with inert platinum electrodes for `10.0 minutes`. What volume of `H₂(g)` is evolved at the cathode at STP (`22.7 dm³ mol⁻¹`, `F = 96 500 C mol⁻¹`)?",
        options: ["0.681 dm³", "1.36 dm³", "0.341 dm³", "0.0114 dm³"],
        answerIndex: 0,
        hints: [
          "Convert 10.0 min to 600 s, find Q = I × t = 5790 C, and divide by 96 500 to get n(e⁻) = 0.0600 mol.",
          "From 2H⁺ + 2e⁻ → H₂ (z = 2), find n(H₂) = n(e⁻) / 2, then multiply by 22.7 dm³ mol⁻¹.",
        ],
        explanation:
          "Q = 9.65 × 600 = 5790 C gives n(e⁻) = 5790 / 96 500 = 0.0600 mol. Because 2 mol e⁻ form 1 mol H₂, n(H₂) = 0.0300 mol, occupying 0.0300 × 22.7 = 0.681 dm³ at STP. Forgetting z = 2 gives 1.36 dm³, dividing by 4 (the O₂ stoichiometry) gives 0.341 dm³, and using minutes instead of seconds gives 0.0114 dm³.",
      },
      {
        id: "r3-1-proton-electron-transfer-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "In industrial copper electrorefining, an impure copper anode (containing `Zn` and `Ag` impurities) and a pure copper cathode are placed in `CuSO₄(aq)` (`Zn²⁺/Zn = −0.76 V`, `Cu²⁺/Cu = +0.34 V`, `Ag⁺/Ag = +0.80 V`). What happens to the `Zn` and `Ag` impurities?",
        options: [
          "Both Zn and Ag oxidise into solution and co-deposit onto the pure Cu cathode",
          "Ag oxidises into solution as Ag⁺, while Zn falls unreacted beneath the anode",
          "Zn oxidises to Zn²⁺ and stays in solution, while Ag falls beneath the anode as sludge",
          "Neither Zn nor Ag reacts at the anode, and both remain fused to the cathode",
        ],
        answerIndex: 2,
        hints: [
          "At the anode, metals with E⊖ MORE negative than or equal to Cu (+0.34 V) are oxidised; more positive metals do not oxidise.",
          "At the cathode, only the ion with the most positive E⊖ (Cu²⁺ at +0.34 V vs Zn²⁺ at −0.76 V) reduces onto the pure copper sheet.",
        ],
        explanation:
          "Because Zn (−0.76 V) is more easily oxidised than Cu (+0.34 V), zinc dissolves at the anode as Zn²⁺(aq), yet Zn²⁺ stays in solution because Cu²⁺ (+0.34 V) is reduced preferentially at the cathode. Silver (+0.80 V) is harder to oxidise than Cu, so it drops unreacted to the bottom as valuable anode sludge. Assuming more reactive Zn plates onto the cathode reverses cathode discharge selectivity.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M6: HL Synthesis, Thermodynamics & Exam Mastery (SL/HL) — answerIndex [3,1,0,2,3,1,2,0,1,3,2,0,2,1,3,0,1,2,3,0]
  // ===========================================================================
  {
    id: "r3-1-proton-electron-transfer-m6",
    title: "MCQ Set 6 — HL Synthesis, Thermodynamics & Exam Mastery (SL/HL)",
    level: "HL",
    questions: [
      {
        id: "r3-1-proton-electron-transfer-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "Why is the hydrogensulfate ion, `HSO₄⁻(aq)`, amphiprotic whereas the sulfate ion, `SO₄²⁻(aq)`, is not?",
        options: [
          "SO₄²⁻ is a strong acid in water and therefore cannot accept any protons",
          "HSO₄⁻ contains sulfur in a lower oxidation state than SO₄²⁻ does",
          "SO₄²⁻ carries a double negative charge that repels every incoming H⁺ ion",
          "HSO₄⁻ can both donate and accept H⁺, whereas SO₄²⁻ has no H⁺ to donate",
        ],
        answerIndex: 3,
        hints: [
          "Check whether each ion can BOTH donate a proton (act as acid) AND accept a proton (act as base).",
        ],
        explanation:
          "HSO₄⁻ possesses both an ionisable proton (donating H⁺ to form SO₄²⁻) and lone pairs on oxygen (accepting H⁺ to form H₂SO₄), making it amphiprotic. SO₄²⁻ has no hydrogen atoms so it can only accept protons, not donate them. Confusing amphiprotic capability with ionic charge or oxidation state misses the Brønsted–Lowry proton-transfer requirement.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "A `10.0 cm³` sample of `NaOH(aq)` has `pH = 12.00` at 298 K. It is diluted with distilled water to a final volume of `1000 cm³`. What is the new pH of the diluted solution?",
        options: ["14.00", "10.00", "11.00", "7.00"],
        answerIndex: 1,
        hints: [
          "Diluting from 10.0 cm³ to 1000 cm³ reduces [OH⁻] by a factor of 100 (10²).",
          "A 100-fold decrease in [OH⁻] shifts the pH of a strong base by 2.00 units TOWARD 7.00.",
        ],
        explanation:
          "At pH 12.00, [H⁺] = 10⁻¹² mol dm⁻³, so [OH⁻] = K_w / [H⁺] = 10⁻² mol dm⁻³. A 100-fold dilution lowers [OH⁻] to 10⁻⁴ mol dm⁻³, so [H⁺] = K_w / [OH⁻] = 10⁻¹⁰ mol dm⁻³ and pH = 10.00. (HL shortcut: pOH rises from 2.00 to 4.00, so pH = 14.00 − 4.00 = 10.00.) Adding 2.00 to get 14.00 applies the acid-dilution direction in reverse — diluting any strong base lowers pH toward 7.00.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "bronsted-ph-strong-weak",
        question:
          "Nitrogen dioxide emitted from internal combustion engines dissolves in atmospheric water droplets to contribute to acid rain. Which balanced equation represents this process?",
        options: [
          "2NO₂(g) + H₂O(l) → HNO₂(aq) + HNO₃(aq)",
          "NO₂(g) + H₂O(l) → HNO₃(aq) + H₂(g)",
          "2NO₂(g) + 2H₂O(l) → 2NH₃(aq) + 3O₂(g)",
          "NO₂(g) + H₂O(l) → H₂NO₃(aq)",
        ],
        answerIndex: 0,
        hints: [
          "Check atom balance (N, H, and O) across every candidate equation.",
          "NO₂ disproportionates in water to form both nitrous acid (HNO₂) and nitric acid (HNO₃).",
        ],
        explanation:
          "In 2NO₂(g) + H₂O(l) → HNO₂(aq) + HNO₃(aq), atoms balance (2 N, 2 H, 5 O) and nitrogen (+4) disproportionates into HNO₂ (+3) and HNO₃ (+5), both lowering rainwater pH below 5.6. Selecting NO₂ + H₂O → HNO₃ + H₂ fails both atom balance and redox chemistry.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "At 298 K, weak monoprotic acid `HX` has `K_a = 1.0 × 10⁻⁴` and weak monoprotic acid `HY` has `K_a = 1.0 × 10⁻⁶`. Comparing `0.10 mol dm⁻³` solutions of both acids, how do `[H⁺]` and pH compare?",
        options: [
          "[H⁺] of HX is 100× larger than HY, and its pH is 2.00 units lower",
          "[H⁺] of HX is 100× smaller than HY, and its pH is 2.00 units higher",
          "[H⁺] of HX is 10× larger than HY, and its pH is 1.00 unit lower",
          "[H⁺] of HX is 2× larger than HY, and its pH is 0.30 units lower",
        ],
        answerIndex: 2,
        hints: [
          "Recall the weak-acid approximation: [H⁺] ≈ √(K_a × [HA]).",
          "If K_a increases by a factor of 100 while [HA] stays constant, by what factor does √(K_a × [HA]) increase?",
        ],
        explanation:
          "Because [H⁺] ≈ √(K_a × c), increasing K_a by 100× multiplies [H⁺] by √100 = 10× (from 3.16 × 10⁻⁴ to 3.16 × 10⁻³ mol dm⁻³), lowering pH by exactly 1.00 unit (from 3.50 to 2.50). Assuming a 100× shift in [H⁺] and 2.00-unit pH drop forgets the square root in √(K_a c).",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "Why should only 2–3 drops of an acid–base indicator be added to the analyte flask during a volumetric titration?",
        options: [
          "Adding excess indicator precipitates the salt formed at the equivalence point",
          "Adding excess indicator shifts the value of pK_In by more than two pH units",
          "Indicators are strong acids that immediately lower the starting pH below 1.0",
          "Indicators are weak acids or bases, so excess indicator consumes measurable titrant",
        ],
        answerIndex: 3,
        hints: [
          "Recall indicator theory: an indicator is itself a weak acid equilibrium HIn(aq) ⇌ H⁺(aq) + In⁻(aq).",
          "What happens to the burette titre if a large amount of HIn reacts with NaOH during the titration?",
        ],
        explanation:
          "Because acid–base indicators are themselves weak acids (or bases), adding a large quantity introduces extra protons that react with the titrant, systematically biasing the end-point volume. Note that pK_In is an equilibrium constant at 298 K and does not shift with the number of drops added.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "Methylamine, `CH₃NH₂(aq)`, is a weak base with `pK_b = 3.34` (`K_b = 4.57 × 10⁻⁴`) at 298 K (`K_w = 1.00 × 10⁻¹⁴`). Using the small-x approximation, what is the pH of a `0.500 mol dm⁻³` aqueous solution?",
        options: ["1.82", "12.18", "10.66", "13.70"],
        answerIndex: 1,
        hints: [
          "Calculate [OH⁻] ≈ √(K_b × [CH₃NH₂]) = √(4.57 × 10⁻⁴ × 0.500) mol dm⁻³.",
          "Find pOH = −log₁₀[OH⁻], then subtract from 14.00.",
        ],
        explanation:
          "[OH⁻] ≈ √(4.57 × 10⁻⁴ × 0.500) = 1.51 × 10⁻² mol dm⁻³ (3.0% dissociated, so approximation holds), giving pOH = 1.82 and pH = 14.00 − 1.82 = 12.18. Reporting 1.82 forgets to convert pOH to pH, while 13.70 treats CH₃NH₂ as a strong base.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "A `0.0400 mol dm⁻³` aqueous solution of a weak monoprotic acid `HA` is exactly `5.00%` dissociated at 298 K. What is the pH of this solution?",
        options: ["1.40", "3.70", "2.70", "2.00"],
        answerIndex: 2,
        hints: [
          "Percentage dissociation equals ([H⁺] / [HA]_initial) × 100%.",
          "Calculate [H⁺] = 0.0500 × 0.0400 mol dm⁻³, then take −log₁₀[H⁺].",
        ],
        explanation:
          "At 5.00% dissociation, [H⁺] = 0.0500 × 0.0400 = 2.00 × 10⁻³ mol dm⁻³, giving pH = −log₁₀(2.00 × 10⁻³) = 2.70. Treating the acid as 100% dissociated gives the trap value 1.40, while confusing 5% with 0.5% gives 3.70.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "A `25.0 cm³` aliquot of `0.10 mol dm⁻³` weak base `B` (`pK_b = 4.75`) in a conical flask is titrated with `0.10 mol dm⁻³ HCl(aq)` from a burette at 298 K. Which sequence describes the resulting pH titration curve?",
        options: [
          "Starts near pH 11.1, buffers around pH 9.25 at 12.5 cm³, drops steeply through pH < 7 at 25.0 cm³, levels near pH 1",
          "Starts near pH 13.0, drops vertically from pH 11 to 3 through pH 7.00 at 25.0 cm³, then levels off near pH 1",
          "Starts near pH 2.9, buffers around pH 4.75 at 12.5 cm³, jumps steeply through pH > 7 at 25.0 cm³, levels near pH 13",
          "Starts near pH 11.1, buffers around pH 4.75 at 12.5 cm³, drops steeply through pH > 7 at 25.0 cm³, levels near pH 1",
        ],
        answerIndex: 0,
        hints: [
          "Since the weak base is in the flask and strong acid is added from the burette, pH must start high (~11) and decrease.",
          "Check half-equivalence pH (= 14.00 − pK_b = 9.25) and equivalence salt hydrolysis (BH⁺ makes pH < 7).",
        ],
        explanation:
          "Titrating weak base B with strong HCl starts around pH 11.1, passes through a basic buffer region centred at half-equivalence (12.5 cm³) where pH = 14.00 − pK_b = 9.25, plunges through an acidic equivalence point (pH ≈ 5.3 < 7 from BH⁺ hydrolysis) at 25.0 cm³, and flattens near pH 1 with excess HCl. Putting the buffer at pH 4.75 confuses pOH with pH.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "weak-acids-buffers-titrations-hl",
        question:
          "Buffer I contains `0.100 mol dm⁻³ HCOOH` (`pK_a = 3.75`) and `0.100 mol dm⁻³ HCOONa`; Buffer II contains `0.500 mol dm⁻³ HCOOH` and `0.500 mol dm⁻³ HCOONa` at 298 K. How do their initial pH and buffer capacities compare?",
        options: [
          "Buffer II has a lower initial pH and identical buffer capacity to Buffer I",
          "Both buffers have initial pH 3.75, while Buffer II has five times the buffer capacity",
          "Both buffers have identical pH and identical buffer capacity because both ratios equal 1",
          "Buffer II has a higher initial pH and five times the buffer capacity of Buffer I",
        ],
        answerIndex: 1,
        hints: [
          "Substitute both pairs into Henderson–Hasselbalch: pH = pK_a + log₁₀([A⁻]/[HA]).",
          "Remember that buffer capacity depends on the ABSOLUTE concentrations of the acid and conjugate-base reservoirs, not just their ratio.",
        ],
        explanation:
          "Because [HCOO⁻]/[HCOOH] = 1 in both flasks, both buffers start at pH = pK_a = 3.75. However, Buffer II contains five times the molar reservoirs of HCOOH and HCOO⁻, so it can neutralise five times as much added strong acid or base before a given pH shift occurs. Assuming equal ratios imply equal buffer capacity is a widespread HL misconception.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "In an **alkaline** hydrogen–oxygen fuel cell using aqueous `KOH(aq)` electrolyte, which balanced half-equation occurs at the **anode**?",
        options: [
          "O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)",
          "H₂(g) → 2H⁺(aq) + 2e⁻",
          "2H₂O(l) + 2e⁻ → H₂(g) + 2OH⁻(aq)",
          "H₂(g) + 2OH⁻(aq) → 2H₂O(l) + 2e⁻",
        ],
        answerIndex: 3,
        hints: [
          "Recall An Ox: H₂ fuel is oxidised at the anode, releasing electrons.",
          "In an ALKALINE electrolyte, free H⁺ ions cannot persist — write the equation using OH⁻ and H₂O instead!",
        ],
        explanation:
          "At the anode of an alkaline H₂–O₂ fuel cell, hydrogen is oxidised in the presence of hydroxide ions: H₂(g) + 2OH⁻(aq) → 2H₂O(l) + 2e⁻. Writing H₂ → 2H⁺ + 2e⁻ gives the acidic PEM anode reaction instead, while O₂ + 2H₂O + 4e⁻ → 4OH⁻ is the alkaline cathode reduction.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "A spontaneous voltaic cell `Mg(s) | Mg²⁺(aq) || Ag⁺(aq) | Ag(s)` operates until `0.100 mol` of magnesium dissolves from the anode (`M(Mg) = 24.31 g mol⁻¹`, `M(Ag) = 107.87 g mol⁻¹`). How do the two electrode masses change?",
        options: [
          "Mg anode loses 2.43 g; Ag cathode gains 10.8 g",
          "Mg anode gains 2.43 g; Ag cathode loses 21.6 g",
          "Mg anode loses 2.43 g; Ag cathode gains 21.6 g",
          "Mg anode loses 4.86 g; Ag cathode gains 10.8 g",
        ],
        answerIndex: 2,
        hints: [
          "Write the balanced overall cell equation: Mg(s) + 2Ag⁺(aq) → Mg²⁺(aq) + 2Ag(s).",
          "Notice that 0.100 mol of oxidised Mg releases 0.200 mol of electrons, plating 0.200 mol of Ag at the cathode!",
        ],
        explanation:
          "Oxidising 0.100 mol Mg decreases anode mass by 0.100 × 24.31 = 2.43 g and supplies 0.200 mol e⁻. From Ag⁺ + e⁻ → Ag, 0.200 mol of silver plates onto the cathode, increasing its mass by 0.200 × 107.87 = 21.57 ≈ 21.6 g. Obtaining 10.8 g forgets the 1 : 2 stoichiometry between Mg and Ag⁺.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "Acidified potassium manganate(VII) oxidises hydrogen peroxide according to the unbalanced skeleton `MnO₄⁻(aq) + H₂O₂(aq) + H⁺(aq) → Mn²⁺(aq) + O₂(g) + H₂O(l)`. What is the balanced molar ratio `MnO₄⁻ : H₂O₂`?",
        options: ["2 : 5", "1 : 5", "5 : 2", "1 : 2"],
        answerIndex: 0,
        hints: [
          "Write both half-equations: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O (5 e⁻ gained) and H₂O₂ → O₂ + 2H⁺ + 2e⁻ (2 e⁻ lost).",
          "Find the lowest common multiple of 5 and 2 electrons to balance electron transfer.",
        ],
        explanation:
          "Each MnO₄⁻ gains 5 e⁻ (Mn +7 → +2) while each H₂O₂ loses 2 e⁻ (two O atoms from −1 → 0 in O₂). Matching 10 electrons requires 2 MnO₄⁻ per 5 H₂O₂ (2MnO₄⁻ + 5H₂O₂ + 6H⁺ → 2Mn²⁺ + 5O₂ + 8H₂O). Choosing 1 : 5 assumes H₂O₂ loses only 1 e⁻ per molecule.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "redox-voltaic-electrolytic",
        question:
          "*Extension (the Winkler method is not named in the 2025 guide):* a `50.0 cm³` river-water sample has a Day 0 dissolved `O₂` concentration of `9.60 mg dm⁻³` and a 5-day BOD of `6.40 mg dm⁻³`. What volume of `0.00500 mol dm⁻³ Na₂S₂O₃(aq)` was required in the Day 5 Winkler titration (`M(O₂) = 32.00 g mol⁻¹`)?",
        options: ["1.00 cm³", "8.00 cm³", "4.00 cm³", "12.0 cm³"],
        answerIndex: 2,
        hints: [
          "First find the remaining dissolved O₂ on Day 5: [O₂]_day 5 = [O₂]_day 0 − BOD = 9.60 − 6.40 = 3.20 mg dm⁻³.",
          "Convert 3.20 mg dm⁻³ to mol dm⁻³, multiply by 0.0500 dm³ to get n(O₂), multiply by 4 (Winkler 1 : 4 ratio) to get n(S₂O₃²⁻), and divide by 0.00500 mol dm⁻³.",
        ],
        explanation:
          "On Day 5, [O₂] = 9.60 − 6.40 = 3.20 mg dm⁻³ = 0.00320 / 32.00 = 1.00 × 10⁻⁴ mol dm⁻³. In 0.0500 dm³, n(O₂) = 5.00 × 10⁻⁶ mol, so n(S₂O₃²⁻) = 4 × 5.00 × 10⁻⁶ = 2.00 × 10⁻⁵ mol, requiring V = 2.00 × 10⁻⁵ / 0.00500 = 0.00400 dm³ = 4.00 cm³. Titrating the BOD value (6.40 mg dm⁻³) directly gives 8.00 cm³, while omitting the 4 : 1 Winkler factor gives 1.00 cm³.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "Given standard reduction potentials `Cu²⁺(aq) + e⁻ ⇌ Cu⁺(aq)` (`E⊖ = +0.15 V`) and `Cu⁺(aq) + e⁻ ⇌ Cu(s)` (`E⊖ = +0.52 V`), what is `E⊖_cell` for the disproportionation `2Cu⁺(aq) → Cu²⁺(aq) + Cu(s)`, and is it spontaneous?",
        options: [
          "−0.37 V; non-spontaneous under standard conditions",
          "+0.37 V; spontaneous under standard conditions",
          "+0.67 V; spontaneous under standard conditions",
          "−0.67 V; non-spontaneous under standard conditions",
        ],
        answerIndex: 1,
        hints: [
          "Identify which couple is reduced (Cu⁺ → Cu, +0.52 V) and which is oxidised (Cu⁺ → Cu²⁺, +0.15 V).",
          "Compute E⊖_cell = E⊖(reduced) − E⊖(oxidised) and check whether the result is positive.",
        ],
        explanation:
          "Here Cu⁺/Cu (+0.52 V) is the reduction half-cell and Cu²⁺/Cu⁺ (+0.15 V) runs in reverse as the oxidation half-cell, giving E⊖_cell = (+0.52) − (+0.15) = +0.37 V > 0. Because E⊖_cell is positive (ΔG⊖ < 0), aqueous Cu⁺ ions spontaneously disproportionate into Cu²⁺ and Cu(s). Adding the two potentials yields the trap value +0.67 V.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "For `Zn(s) + 2Ag⁺(aq) → Zn²⁺(aq) + 2Ag(s)`, `E⊖_cell = +1.56 V` and `ΔG⊖ = −301 kJ mol⁻¹`. If the equation is halved to `½Zn(s) + Ag⁺(aq) → ½Zn²⁺(aq) + Ag(s)`, what are the new values of `E⊖_cell` and `ΔG⊖`?",
        options: [
          "E⊖_cell = +0.78 V and ΔG⊖ = −151 kJ mol⁻¹",
          "E⊖_cell = +0.78 V and ΔG⊖ = −301 kJ mol⁻¹",
          "E⊖_cell = +1.56 V and ΔG⊖ = −301 kJ mol⁻¹",
          "E⊖_cell = +1.56 V and ΔG⊖ = −151 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Recall which quantity is intensive (independent of equation scaling) and which is extensive (scales with n).",
          "In ΔG⊖ = −nFE⊖_cell, halving the equation changes n from 2 mol e⁻ to 1 mol e⁻.",
        ],
        explanation:
          "Standard cell potential E⊖_cell is an intensive property (J C⁻¹) and remains exactly +1.56 V regardless of stoichiometric scaling. Gibbs free energy ΔG⊖ = −nFE⊖_cell is extensive and halves from −301 kJ mol⁻¹ to −151 kJ mol⁻¹ as n drops from 2 to 1. Halving E⊖_cell to +0.78 V repeats the scaling-potential misconception.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "A spontaneous redox cell transferring `3 mol` of electrons (`n = 3`) has a standard Gibbs free energy change `ΔG⊖ = −289.5 kJ mol⁻¹` at 298 K (`F = 96 500 C mol⁻¹`). What is `E⊖_cell`?",
        options: ["+1.00 V", "+3.00 V", "−1.00 V", "+0.00100 V"],
        answerIndex: 0,
        hints: [
          "Convert ΔG⊖ from kJ mol⁻¹ into J mol⁻¹ by multiplying by 1000 before substituting into ΔG⊖ = −nFE⊖_cell.",
          "Rearrange for E⊖_cell = −ΔG⊖ / (nF) with n = 3 and check the sign for a spontaneous cell.",
        ],
        explanation:
          "Converting units gives ΔG⊖ = −289 500 J mol⁻¹, so E⊖_cell = −(−289 500) / (3 × 96 500) = +289 500 / 289 500 = +1.00 V. Forgetting to convert kJ to J produces +0.00100 V, omitting n = 3 gives +3.00 V, and dropping the minus sign in −nFE⊖ gives −1.00 V.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "Aqueous silver nitrate, `AgNO₃(aq)`, is electrolysed using inert platinum electrodes. What reaction occurs at the anode (+), and how does the overall pH of the electrolyte change?",
        options: [
          "Nitrate ions oxidise to NO₂(g), and the solution pH rises above 10",
          "Water oxidises via 2H₂O → O₂ + 4H⁺ + 4e⁻, and the solution turns acidic",
          "Silver metal dissolves to Ag⁺(aq), and the solution pH stays strictly 7.0",
          "Water reduces via 2H₂O + 2e⁻ → H₂ + 2OH⁻, and the solution turns alkaline",
        ],
        answerIndex: 1,
        hints: [
          "At the cathode, Ag⁺ (+0.80 V) discharges preferentially over water to plate Ag(s).",
          "At the inert Pt anode, NO₃⁻ is not oxidised, so water oxidises — check which ion accumulates alongside O₂(g)!",
        ],
        explanation:
          "At the inert platinum anode, water oxidises preferentially over stable NO₃⁻ via 2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻. While Ag⁺ plates out at the cathode, H⁺ and NO₃⁻ accumulate as aqueous HNO₃, lowering the pH. Predicting an alkaline shift confuses anode water oxidation with cathode water reduction.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "Three electrolytic cells containing aqueous `AgNO₃(aq)`, `CuSO₄(aq)`, and `CrCl₃(aq)` are connected in **series** so identical charge passes through all three. What is the simplest whole-number mole ratio `n(Ag) : n(Cu) : n(Cr)` deposited?",
        options: [
          "1 : 2 : 3",
          "3 : 2 : 1",
          "6 : 3 : 2",
          "1 : 1 : 1",
        ],
        answerIndex: 2,
        hints: [
          "Cells in series carry identical moles of electrons n(e⁻); imagine passing 6 mol of electrons through all three cells.",
          "Divide 6 mol of electrons by each cation's charge z (1 for Ag⁺, 2 for Cu²⁺, 3 for Cr³⁺).",
        ],
        explanation:
          "For 6 mol of electrons flowing through all three cells in series, Ag⁺ (z = 1) deposits 6/1 = 6 mol Ag, Cu²⁺ (z = 2) deposits 6/2 = 3 mol Cu, and Cr³⁺ (z = 3) deposits 6/3 = 2 mol Cr, giving 6 : 3 : 2 (the inverse ratio of ionic charges). Picking 1 : 2 : 3 wrongly multiplies by ionic charge instead of dividing.",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "*Extension (electrolysis sums with charge and mass are not in the 2025 guide):* during electroplating of chromium from aqueous `Cr³⁺(aq)`, the steady electric current is **doubled** while the electrolysis duration is cut to **one-third**. By what factor does the mass of chromium deposited change?",
        options: [
          "It increases by a factor of 6",
          "It decreases to one-sixth of the original mass",
          "It increases by a factor of 3/2",
          "It decreases to two-thirds of the original mass",
        ],
        answerIndex: 3,
        hints: [
          "Recall Faraday's law: mass deposited is directly proportional to total charge Q = I × t.",
          "Substitute I' = 2I and t' = (1/3)t into Q' = I' × t'.",
        ],
        explanation:
          "Because m = (M / zF) × I × t, deposited mass is directly proportional to the product I × t. Replacing I with 2I and t with (1/3)t gives Q' = (2)(1/3)Q = (2/3)Q, reducing the deposited mass to two-thirds of the original value. Selecting a factor of 6 multiplies 2 × 3 instead of 2 × (1/3).",
      },
      {
        id: "r3-1-proton-electron-transfer-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        question:
          "When measuring the standard electrode potential `E⊖` of a half-cell coupled to the Standard Hydrogen Electrode, why must the voltmeter have a very high internal resistance?",
        options: [
          "To draw negligible current so standard 1.0 mol dm⁻³ concentrations remain undisturbed",
          "To force electrons to flow in reverse from the positive cathode back to the anode",
          "To heat both half-cell solutions up to the standard temperature of 298 K",
          "To allow ions to migrate rapidly across the salt bridge without electrical resistance",
        ],
        answerIndex: 0,
        hints: [
          "What would happen to the concentrations of ions inside the two half-cells if a large current flowed?",
          "Standard electrode potentials are defined as equilibrium (zero-current) electromotive forces at 1.0 mol dm⁻³.",
        ],
        explanation:
          "A high-resistance voltmeter draws virtually zero current, measuring the true open-circuit equilibrium potential while keeping ion concentrations fixed at standard 1.0 mol dm⁻³ and preventing voltage loss across internal cell resistance. Allowing significant current would immediately consume reactants and shift the cell potential away from E⊖.",
      },
    ],
  },
];
