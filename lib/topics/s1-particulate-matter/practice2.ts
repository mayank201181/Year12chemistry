import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: SL PARTICULATE MATTER, SPECTRA & STOICHIOMETRY (10 Qs)
  // ===========================================================================
  {
    id: "s1-particulate-matter-p3",
    title: "Written Paper 3 — SL Particulate Matter, Spectra & Stoichiometry",
    level: "SL",
    questions: [
      {
        id: "s1-particulate-matter-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "particulate-nuclear-atom",
        strategy: "Classification of matter and melting-point purity criteria",
        marks: 4,
        question:
          "Distinguish between an **element**, a **compound**, and a **homogeneous mixture**, giving one named example of each, and explain how melting-point behaviour distinguishes a pure substance from a mixture.",
        modelAnswer:
          "An element consists of only one type of atom sharing the same atomic number (for example, iron or oxygen gas). A compound contains two or more elements chemically bonded together in a fixed stoichiometric ratio with properties distinct from its constituent elements (for example, water, H₂O, or sodium chloride, NaCl). A homogeneous mixture contains two or more substances physically combined in variable proportions with uniform composition and a single phase throughout (for example, aqueous NaCl, clean dry air, or brass alloy). When heated, a pure element or compound melts sharply at a single fixed temperature, whereas a mixture melts gradually over a broad temperature range.",
        markScheme: [
          {
            point: "Defines an element (one type of atom / same atomic number Z) with a valid named example.",
            keywords: ["one type of atom", "same atomic number"],
          },
          {
            point: "Defines a compound (two or more elements chemically bonded in a fixed ratio) with a valid example.",
            keywords: ["chemically bonded", "fixed stoichiometric", "fixed ratio"],
          },
          {
            point: "Defines a homogeneous mixture (physically combined in variable proportions, uniform single phase) with a valid example.",
            keywords: ["variable proportions", "uniform composition", "single phase"],
          },
          {
            point: "Contrasts sharp, fixed melting point of pure substances with melting over a temperature range for mixtures.",
            keywords: ["melts sharply", "temperature range", "fixed temperature"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Defines one or two categories accurately or provides examples, but omits chemical bonding/ratio distinctions or the sharp vs range melting-point contrast.",
            indicators: ["Gives examples without structural definitions", "Omits fixed vs variable proportion contrast"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately distinguishes element, compound and homogeneous mixture with valid examples and clearly contrasts sharp fixed melting points with melting over a range.",
            indicators: ["All three definitions + examples chemically sound", "Clearly links purity to sharp melting point vs range"],
          },
        ],
        hints: [
          "Focus on three distinguishing criteria: chemical bonding, fixed vs variable ratio, and number of visible phases.",
          "Contrast how a pure sample behaves on a heating curve versus how an impure mixture melts.",
        ],
        commonError:
          "Describing a homogeneous mixture (such as aqueous NaCl) as a compound because it looks uniform — uniformity alone does not mean fixed stoichiometric chemical bonding!",
      },
      {
        id: "s1-particulate-matter-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "particulate-nuclear-atom",
        strategy: "Subatomic basis of isotope physical vs chemical properties",
        marks: 3,
        question:
          "Heavy water, D₂O (containing deuterium, ²₁H), boils at 101.4 °C and has a density of 1.11 g cm⁻³, whereas ordinary water, H₂O (containing ¹₁H), boils at 100.0 °C with a density of 1.00 g cm⁻³. Yet both liquids react identically with sodium metal. Account for this contrast in terms of subatomic structure.",
        modelAnswer:
          "Protium (¹₁H) and deuterium (²₁H) are isotopes of hydrogen: both nuclei have 1 proton, while deuterium contains 1 extra neutron, giving it twice the nuclear mass. Because chemical bonding and reactivity depend on valence electrons governed by nuclear charge (+1) and identical electron configurations (1s¹), both H₂O and D₂O undergo the exact same chemical reaction with sodium. However, the extra neutral neutron increases the molecular mass of D₂O (20 vs 18), raising mass-dependent physical properties such as density and boiling point.",
        markScheme: [
          {
            point: "Identifies ¹H and ²H as isotopes having the same number of protons (1) but different numbers of neutrons (0 vs 1).",
            keywords: ["isotopes", "extra neutron", "different numbers of neutrons"],
          },
          {
            point: "Links identical chemical reactivity to identical electron configurations / same valence electrons.",
            keywords: ["identical electron configuration", "valence electrons", "same electron"],
          },
          {
            point: "Links higher density and boiling point to greater nuclear/molecular mass from the added neutron.",
            keywords: ["molecular mass", "mass-dependent", "greater nuclear"],
          },
        ],
        hints: [
          "Compare the numbers of protons, neutrons and electrons in ¹₁H and ²₁H.",
          "Which subatomic particles govern chemical reactions, and which ones alter density and boiling point?",
        ],
        commonError:
          "Claiming isotopes have identical physical properties or that neutrons alter chemical bonding — neutral neutrons change mass without altering the positive nuclear charge attracting the electron cloud.",
      },
      {
        id: "s1-particulate-matter-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "particulate-nuclear-atom",
        strategy: "Defining relative atomic mass and calculating a weighted average from relative amounts",
        marks: 3,
        question:
          "Naturally occurring gallium consists of two isotopes, ⁶⁹Ga and ⁷¹Ga, in relative amounts (not percentages) of **100.0** and **66.4**. Define relative atomic mass ({{A_r}}) and calculate the {{A_r}} of gallium to **two decimal places**, showing your working.",
        modelAnswer:
          "Relative atomic mass is the weighted average mass of the naturally occurring isotopes of an element relative to 1/12 of the mass of an atom of carbon-12 (¹²C); it is dimensionless. Because the relative amounts do not sum to 100, first find their total: 100.0 + 66.4 = 166.4. Then compute A_r = [(69 × 100.0) + (71 × 66.4)] / 166.4 = (6900 + 4714.4) / 166.4 = 11 614.4 / 166.4 = 69.80.",
        markScheme: [
          {
            point: "Defines A_r as weighted average mass of naturally occurring isotopes relative to 1/12 the mass of a carbon-12 atom.",
            keywords: ["carbon-12", "1/12", "weighted average"],
          },
          {
            point: "Sums the relative amounts to 166.4 and sets up the weighted numerator (69 × 100.0 + 71 × 66.4 = 11 614.4).",
            keywords: ["166.4", "11 614.4", "11614.4"],
          },
          {
            point: "Evaluates the final dimensionless value as 69.80 (to 2 decimal places, strictly between 69 and 71).",
            keywords: ["69.80", "dimensionless"],
          },
        ],
        hints: [
          "Include the carbon-12 (1/12) reference standard in your definition of A_r.",
          "Notice that the larger amount is scaled to 100.0, so the two amounts sum to 166.4 — NOT 100!",
        ],
        commonError:
          "Dividing the weighted sum by 100 instead of the total, 166.4 (yielding an impossible A_r of 116.14), or attaching units like 'g mol⁻¹' to dimensionless A_r.",
      },
      {
        id: "s1-particulate-matter-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "particulate-nuclear-atom",
        strategy: "Paper chromatography procedure, principle and R_f",
        marks: 3,
        question:
          "A chemist suspects a green food colouring contains a prohibited yellow dye. Outline the practical steps of **paper chromatography** to separate the pigments, explain the physical property exploited, and state how the retention factor ({{R_f}}) is determined to identify a pigment.",
        modelAnswer:
          "Draw a baseline in pencil near the bottom of a strip of chromatography paper, spot a small concentrated dot of the green colouring (alongside a reference spot of the yellow dye) on the line, and suspend the paper in a closed beaker so the baseline sits above the mobile solvent level. As solvent climbs the paper, pigments separate because they have different relative affinities (attractions) for the stationary phase (paper) versus the mobile phase (solvent); components more strongly attracted to the mobile phase travel further. Measure from the pencil origin to the centre of each spot and divide by the solvent-front distance: R_f = (distance travelled by solute) / (distance travelled by solvent front), then match against the reference dye under identical conditions.",
        markScheme: [
          {
            point: "Outlines spotting on a pencil baseline placed above the solvent level in a chromatography vessel.",
            keywords: ["pencil", "above the", "baseline"],
          },
          {
            point: "Explains separation via differential affinity / attraction for the stationary phase versus the mobile phase.",
            keywords: ["stationary phase", "mobile phase", "affinities", "affinity"],
          },
          {
            point: "States R_f = (distance travelled by solute/spot) / (distance travelled by solvent front) and compares with a reference standard.",
            keywords: ["solvent front", "distance travelled", "reference"],
          },
        ],
        hints: [
          "Why must the baseline be drawn in pencil rather than ink, and why must the spot sit ABOVE the solvent surface?",
          "Name both the stationary phase and the mobile phase when explaining why spots move at different speeds.",
        ],
        commonError:
          "Drawing the origin line in ink (which dissolves and runs with the solvent) or submerging the dye spot below the solvent surface (so the sample dissolves into the solvent reservoir instead of climbing the paper).",
      },
      {
        id: "s1-particulate-matter-p3-q05",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "electron-configurations",
        strategy: "Continuous vs line emission vs line absorption spectra",
        marks: 3,
        question:
          "Compare and contrast a **continuous spectrum**, a **line emission spectrum**, and a **line absorption spectrum** of hydrogen in terms of visual appearance and the electronic processes responsible for the line spectra.",
        modelAnswer:
          "A continuous spectrum displays an unbroken band of all wavelengths in a region with no gaps (such as white light from a glowing filament). A line emission spectrum shows discrete bright coloured lines on a dark background, produced when excited electrons fall from higher energy levels to lower energy levels and emit photons matching exact gaps ΔE. A line absorption spectrum shows dark lines superimposed on a continuous background at the exact same wavelengths as the emission lines, produced when electrons absorb photons of identical ΔE and jump up to higher energy levels.",
        markScheme: [
          {
            point: "Describes a continuous spectrum as containing all wavelengths with no gaps.",
            keywords: ["all wavelengths", "no gaps", "unbroken"],
          },
          {
            point: "Describes line emission (bright lines on dark background) caused by excited electrons falling to lower levels and emitting photons.",
            keywords: ["bright", "dark background", "fall from higher", "emit photons"],
          },
          {
            point: "Describes line absorption (dark lines on a continuous background) caused by electrons absorbing photons and jumping up.",
            keywords: ["dark lines", "exact same wavelengths", "jump up", "absorb photons"],
          },
        ],
        hints: [
          "Contrast the background and line appearance of all three spectra.",
          "State explicitly the direction of electron movement (falling down vs jumping up) and why the line wavelengths match identically.",
        ],
        commonError:
          "Reversing the electron direction — claiming bright emission lines form when electrons absorb energy and jump upward to higher shells.",
      },
      {
        id: "s1-particulate-matter-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "electron-configurations",
        strategy: "Copper Aufbau exception and 4s-first ionization",
        marks: 4,
        question:
          "Write the condensed ground-state electron configurations of neutral copper ({{Z = 29}}), the copper(I) ion (Cu⁺), and the copper(II) ion (Cu²⁺). Explain why neutral copper does not follow the naive Aufbau filling order, and deduce which of the two copper ions contains unpaired electrons.",
        modelAnswer:
          "Neutral copper is [Ar] 3d¹⁰ 4s¹. Once 3d orbitals are occupied, 4s sits higher in energy than 3d and loses its electron first on ionization, giving Cu⁺ = [Ar] 3d¹⁰ and Cu²⁺ = [Ar] 3d⁹. Neutral copper adopts 3d¹⁰ 4s¹ rather than 3d⁹ 4s² because a completely filled 3d¹⁰ sublevel has lower energy and greater symmetric stability. In Cu⁺ (3d¹⁰), all five 3d orbitals are completely paired (zero unpaired electrons), whereas Cu²⁺ (3d⁹) has four paired orbitals and 1 unpaired electron.",
        markScheme: [
          {
            point: "Gives neutral copper correctly as [Ar] 3d¹⁰ 4s¹.",
            keywords: ["3d¹⁰ 4s¹", "3d10 4s1"],
          },
          {
            point: "Gives Cu⁺ = [Ar] 3d¹⁰ and Cu²⁺ = [Ar] 3d⁹ (no reason needed).",
            keywords: ["3d⁹", "3d9", "loses its electron first", "removed first"],
          },
          {
            point: "Explains neutral Cu exception via the lower energy / extra stability of a completely filled 3d¹⁰ sublevel.",
            keywords: ["completely filled", "lower energy", "stability"],
          },
          {
            point: "Deduces Cu²⁺ has 1 unpaired electron while Cu⁺ has zero unpaired electrons.",
            keywords: ["1 unpaired", "zero unpaired", "one unpaired"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "States one or two configurations accurately, or correctly identifies the unpaired ion without justifying the neutral exception or 4s-first rule.",
            indicators: ["Writes 3d⁹ 4s² for Cu or removes 3d before 4s", "Incomplete justification of filled 3d¹⁰ stability"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately states all three condensed configurations, explains the filled 3d¹⁰ exception and 4s-first removal, and correctly identifies 1 unpaired electron in Cu²⁺ vs 0 in Cu⁺.",
            indicators: ["All three configurations correct", "Clear 3d¹⁰ stability explanation", "Accurate unpaired counts for both ions"],
          },
        ],
        hints: [
          "Recall the two mandatory neutral exceptions in the 3d block: Cr (3d⁵ 4s¹) and Cu (3d¹⁰ 4s¹).",
          "Always remove the 4s¹ electron first to form Cu⁺, then remove one 3d electron to form Cu²⁺.",
          "Draw five boxes for 3d¹⁰ and 3d⁹ to count unpaired electrons.",
        ],
        commonError:
          "Writing Cu²⁺ as [Ar] 3d⁸ 4s¹ by removing two 3d electrons before the 4s¹ electron — once 3d is occupied, 4s is ALWAYS emptied first!",
      },
      {
        id: "s1-particulate-matter-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "electron-configurations",
        strategy: "Applying Aufbau, Pauli and Hund's rule to ground-state oxygen",
        marks: 3,
        question:
          "State the three rules governing ground-state orbital filling (**Aufbau principle**, **Pauli exclusion principle**, and **Hund's rule**), and apply them to explain why a ground-state oxygen atom ({{Z = 8}}) has exactly two unpaired electrons rather than zero.",
        modelAnswer:
          "By the Aufbau principle, electrons fill sublevels in order of increasing energy (1s → 2s → 2p), giving oxygen the configuration 1s² 2s² 2p⁴. By the Pauli exclusion principle, any single orbital holds at most two electrons with opposite spins (↑↓), filling 1s and 2s completely. By Hund's rule, electrons entering the three degenerate 2p orbitals occupy separate orbitals singly with parallel spins first to minimize electron–electron repulsion; therefore three electrons fill 2p_x, 2p_y and 2p_z singly before the fourth pairs up, leaving two singly occupied 2p orbitals (two unpaired electrons).",
        markScheme: [
          {
            point: "States Aufbau principle (fill sublevels in order of increasing energy) giving 1s² 2s² 2p⁴.",
            keywords: ["increasing energy", "1s² 2s² 2p⁴", "1s2 2s2 2p4"],
          },
          {
            point: "States Pauli exclusion principle (maximum two electrons per orbital with opposite spins).",
            keywords: ["opposite spins", "at most two", "maximum of two"],
          },
          {
            point: "Applies Hund's rule (degenerate 2p orbitals filled singly with parallel spins before pairing the fourth, minimizing repulsion) leaving two unpaired electrons.",
            keywords: ["degenerate", "parallel spins", "minimize", "singly occupied"],
          },
        ],
        hints: [
          "State each rule concisely and show what it determines for oxygen's 8 electrons.",
          "Show how the 4 electrons in 2p⁴ distribute across the three equal-energy orbitals (↑↓, ↑, ↑) rather than (↑↓, ↑↓, empty).",
        ],
        commonError:
          "Pairing all four 2p electrons into two orbitals (↑↓, ↑↓, empty) and claiming oxygen has zero unpaired electrons — that violates Hund's rule by creating unnecessary repulsion!",
      },
      {
        id: "s1-particulate-matter-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "mole-ideal-gases",
        strategy: "Empirical and molecular formula combined with pV = nRT",
        marks: 4,
        question:
          "A gaseous hydrocarbon fuel contains **82.63% carbon** and **17.37% hydrogen** by mass ({{A_r}}: C = 12.01, H = 1.01). A **0.583 g** sample of this gas occupies **250.0 cm³** at **27.0 °C** (300.15 K) and **100.0 kPa** ({{R = 8.31}} J K⁻¹ mol⁻¹). Determine both its **empirical formula** and its **molecular formula**, showing all steps.",
        modelAnswer:
          "In 100 g of fuel: n(C) = 82.63 / 12.01 = 6.880 mol and n(H) = 17.37 / 1.01 = 17.20 mol. Dividing both by 6.880 gives C : H = 1.00 : 2.50; multiplying by 2 yields the empirical formula C₂H₅ (empirical molar mass M_emp = 2(12.01) + 5(1.01) = 29.07 g mol⁻¹). Next, convert volume to dm³: V = 250.0 / 1000 = 0.2500 dm³. Using M = (mRT)/(pV) with consistent units (kPa, dm³, K): M = (0.583 × 8.31 × 300.15) / (100.0 × 0.2500) = 1454.1 / 25.00 = 58.2 g mol⁻¹. The integer multiplier is k = 58.2 / 29.07 = 2.00, so the molecular formula is C₄H₁₀.",
        markScheme: [
          {
            point: "Calculates moles per 100 g: n(C) = 6.88 mol and n(H) = 17.20 mol (ratio 1 : 2.50).",
            keywords: ["6.88", "17.2", "2.50"],
          },
          {
            point: "Scales by 2 to obtain empirical formula C₂H₅ and M_emp = 29.07 g mol⁻¹.",
            keywords: ["c₂h₅", "c2h5", "29.07"],
          },
          {
            point: "Converts V = 0.2500 dm³ and solves M = (mRT)/(pV) to get 58.2 g mol⁻¹ (accept 58.1–58.2).",
            keywords: ["0.2500", "0.250", "58.2", "58.1"],
          },
          {
            point: "Computes multiplier k = 58.2 / 29.07 = 2 and deduces molecular formula C₄H₁₀.",
            keywords: ["c₄h₁₀", "c4h10"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Correctly determines either the empirical formula C₂H₅ OR the gas molar mass ~58.2 g mol⁻¹, with errors in scaling or unit conversion.",
            indicators: ["Gets C₂H₅ but misuses cm³ in pV = nRT", "Rounds 2.50 to 3 instead of multiplying by 2"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurate, step-by-step calculation of empirical formula C₂H₅, ideal-gas molar mass 58.2 g mol⁻¹ with proper dm³ conversion, and molecular formula C₄H₁₀.",
            indicators: ["Proper ×2 scaling to C₂H₅", "Correct kPa/dm³/K unit pairing in pV = nRT", "Correct k = 2 scaling to C₄H₁₀"],
          },
        ],
        hints: [
          "When your H : C ratio equals 2.50, multiply both numbers by 2 to get whole numbers!",
          "Convert 250.0 cm³ to 0.2500 dm³ so (kPa, dm³, K) matches R = 8.31 J K⁻¹ mol⁻¹.",
          "Divide the gas molar mass M by M_emp(C₂H₅) = 29.07 g mol⁻¹ to find k.",
        ],
        commonError:
          "Plugging 250.0 cm³ straight into M = (mRT)/(pV) alongside 100.0 kPa (giving M = 0.0582 g mol⁻¹ — off by 1000×) or rounding 2.50 to 3 instead of scaling by 2.",
      },
      {
        id: "s1-particulate-matter-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Dilution volume, water added and mass concentration",
        marks: 4,
        question:
          "A laboratory technician must prepare **500.0 cm³** of **0.150 mol dm⁻³** aqueous hydrochloric acid from a concentrated stock bottle labelled **3.00 mol dm⁻³ HCl(aq)**. Calculate (a) the volume of stock acid required, (b) the volume of distilled water to add (assuming additive volumes), and (c) the mass concentration of the diluted acid in **g dm⁻³** ({{M(HCl) = 36.46}} g mol⁻¹).",
        modelAnswer:
          "(a) Dilution conserves moles of solute, so c₁V₁ = c₂V₂: V₁ = (0.150 × 500.0) / 3.00 = 75.0 / 3.00 = 25.0 cm³ of stock HCl(aq) is required. (b) Since the final total volume V₂ is 500.0 cm³, the volume of distilled water to add is V_water = V₂ − V₁ = 500.0 − 25.0 = 475.0 cm³. (c) Mass concentration is ρ = c × M = 0.150 × 36.46 = 5.47 g dm⁻³ (to 3 significant figures).",
        markScheme: [
          {
            point: "Applies conservation of solute moles c₁V₁ = c₂V₂ correctly.",
            keywords: ["c₁v₁ = c₂v₂", "c1v1 = c2v2", "conserves moles"],
          },
          {
            point: "Calculates stock acid volume V₁ = 25.0 cm³.",
            keywords: ["25.0 cm", "25 cm"],
          },
          {
            point: "Subtracts V₁ from V₂ to find volume of water added = 475.0 cm³.",
            keywords: ["475.0", "475 cm"],
          },
          {
            point: "Multiplies molarity by molar mass (0.150 × 36.46) to obtain mass concentration 5.47 g dm⁻³.",
            keywords: ["5.47", "5.469"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Finds stock volume V₁ OR mass concentration accurately, but forgets to subtract V₁ for water added or misuses units.",
            indicators: ["States 500 cm³ of water added instead of 475 cm³", "Divides instead of multiplying for mass concentration"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clean, well-structured calculation of V₁ = 25.0 cm³, water added = 475.0 cm³, and final mass concentration = 5.47 g dm⁻³.",
            indicators: ["Correct c₁V₁ = c₂V₂ rearrangement", "Correct V₂ − V₁ subtraction", "Accurate ρ = c × M to 3 s.f."],
          },
        ],
        hints: [
          "Use c₁V₁ = c₂V₂ to find the stock acid volume V₁ in cm³.",
          "Remember V₂ (500.0 cm³) is the FINAL TOTAL volume — subtract V₁ to get the volume of water added.",
          "Convert molarity to mass concentration using ρ = c × M.",
        ],
        commonError:
          "Stating that 500.0 cm³ of distilled water should be added to 25.0 cm³ of stock acid — that would produce 525.0 cm³ of over-diluted solution instead of 500.0 cm³!",
      },
      {
        id: "s1-particulate-matter-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "mole-ideal-gases",
        strategy: "Kinetic theory and Avogadro's law comparison of two gases",
        marks: 4,
        question:
          "Two rigid 1.00 dm³ glass vessels sit side by side at **298 K** and **100 kPa**: Vessel A contains hydrogen gas, **H₂(g)**, and Vessel B contains carbon dioxide gas, **CO₂(g)**. Assuming ideal behaviour, compare the two gas samples in terms of (a) average molecular kinetic energy, (b) average molecular speed, (c) total number of molecules, and (d) total number of atoms, justifying each point.",
        modelAnswer:
          "(a) Both samples have the exact same average molecular kinetic energy because average kinetic energy depends solely on absolute temperature (both are at 298 K). (b) Hydrogen molecules have a much higher average speed than carbon dioxide molecules because, for equal kinetic energy (½mv²), the lighter H₂ molecule (M = 2.02 g mol⁻¹) must move faster than heavier CO₂ (M = 44.01 g mol⁻¹). (c) Both vessels hold the exact same number of gas molecules because n = (pV)/(RT) is identical at equal p, V and T (Avogadro's law). (d) Vessel B contains more total atoms (1.5 times as many) because each triatomic CO₂ molecule contains 3 atoms whereas each diatomic H₂ molecule contains only 2 atoms.",
        markScheme: [
          {
            point: "States average kinetic energy is identical because both gases are at the same absolute temperature (298 K).",
            keywords: ["same average", "solely on absolute temperature", "identical"],
          },
          {
            point: "States H₂ molecules move faster (higher average speed) due to smaller molar mass at equal kinetic energy.",
            keywords: ["higher average speed", "move faster", "lighter"],
          },
          {
            point: "States both vessels contain the same number of molecules (Avogadro's law / equal n = pV/RT).",
            keywords: ["avogadro", "same number of gas molecules", "same number of molecules"],
          },
          {
            point: "Deduces Vessel B (CO₂) contains more total atoms (3 atoms per molecule vs 2 atoms per H₂ molecule).",
            keywords: ["more total atoms", "3 atoms", "triatomic"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Correctly compares one or two properties (e.g. equal molecules), but conflates average kinetic energy with molecular mass or confuses molecules with atoms.",
            indicators: ["Claims CO₂ has higher kinetic energy", "Claims both have the same total number of atoms"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Thorough, accurate comparison of all four properties with clear physical justifications linking temperature to KE, mass to speed, Avogadro's law to molecules, and atomicity (3 vs 2) to total atoms.",
            indicators: ["Equal KE at equal T", "Faster H₂ due to smaller mass", "Equal molecules via Avogadro's law", "More atoms in triatomic CO₂"],
          },
        ],
        hints: [
          "Separate average kinetic energy (depends ONLY on T) from average speed (depends on both T and molar mass!).",
          "Apply pV = nRT to compare moles of molecules in both 1.00 dm³ vessels.",
          "Count atoms inside one CO₂ molecule vs one H₂ molecule for part (d).",
        ],
        commonError:
          "Claiming that heavier CO₂ molecules have higher average kinetic energy at 298 K, or concluding that equal numbers of molecules imply equal numbers of atoms!",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: HL IONIZATION ENERGIES, CONVERGENCE & SYNTHESIS (10 Qs)
  // ===========================================================================
  {
    id: "s1-particulate-matter-p4",
    title: "Written Paper 4 — HL Ionization Energies, Convergence & Synthesis",
    level: "HL",
    questions: [
      {
        id: "s1-particulate-matter-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Define",
        guideRef: "ionization-energy-hl",
        strategy: "Formal IB definition and gaseous equations for ionization energy",
        marks: 3,
        question:
          "Define **first ionization energy**, write the chemical equations (with state symbols) representing the first ionization energy of sulfur and the third ionization energy of magnesium, and explain why the gaseous state symbol is mandatory.",
        modelAnswer:
          "First ionization energy is the minimum energy required to remove one mole of electrons from one mole of gaseous atoms in their ground state to form one mole of gaseous 1+ ions. The equations are S(g) → S⁺(g) + e⁻ and Mg²⁺(g) → Mg³⁺(g) + e⁻. The gaseous state symbol (g) is mandatory so that the measured energy corresponds solely to removing electrons from isolated atoms or ions, without including extra energy needed to overcome metallic or intermolecular attractions (sublimation or vaporization).",
        markScheme: [
          {
            point: "Defines first ionization energy accurately: the minimum energy to remove 1 mol of electrons from 1 mol of gaseous atoms (naming the ground state and the 1+ ions is good practice, not essential for the mark).",
            keywords: ["minimum energy", "one mole of electrons", "ground state"],
          },
          {
            point: "Writes both equations accurately with gaseous state symbols: S(g) → S⁺(g) + e⁻ and Mg²⁺(g) → Mg³⁺(g) + e⁻.",
            keywords: ["s(g)", "mg²⁺(g)", "mg2+(g)"],
          },
          {
            point: "Explains that (g) ensures isolated species are ionized without including lattice/intermolecular sublimation or vaporization energy.",
            keywords: ["isolated", "sublimation", "vaporization", "intermolecular"],
          },
        ],
        hints: [
          "Make sure your definition specifies 'one mole', 'gaseous', 'ground state', and '1+ ions'.",
          "Remember the third ionization energy removes ONLY the third electron (from Mg²⁺ to Mg³⁺), not all three electrons together!",
        ],
        commonError:
          "Writing Mg(g) → Mg³⁺(g) + 3e⁻ for the third ionization energy (that represents IE₁ + IE₂ + IE₃) or writing S(s) instead of S(g).",
      },
      {
        id: "s1-particulate-matter-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ionization-energy-hl",
        strategy: "Accounting for IE₁ across the Period 2 to Period 3 boundary",
        marks: 4,
        question:
          "The first ionization energies of three consecutive elements are **1681 kJ mol⁻¹** (fluorine, Z = 9), **2081 kJ mol⁻¹** (neon, Z = 10), and **496 kJ mol⁻¹** (sodium, Z = 11). Account for BOTH the increase from fluorine to neon and the sharp drop from neon to sodium.",
        modelAnswer:
          "Moving from fluorine (1s² 2s² 2p⁵) to neon (1s² 2s² 2p⁶), nuclear charge increases from +9 to +10 while electrons are added to the same n = 2 main energy level. Inner-shell shielding from 1s² therefore remains approximately constant and atomic radius decreases, strengthening electrostatic attraction to the valence electrons and raising IE₁. Moving from neon to sodium (1s² 2s² 2p⁶ 3s¹), the outermost electron enters a new, more distant n = 3 main energy level and is shielded by a full additional n = 2 inner shell. This large increase in distance and shielding outweighs the +1 rise in nuclear charge, sharply lowering IE₁.",
        markScheme: [
          {
            point: "F → Ne: notes nuclear charge rises from +9 to +10.",
            keywords: ["nuclear charge increases", "+9 to +10", "nuclear charge rises"],
          },
          {
            point: "F → Ne: valence electrons enter the same n = 2 shell so inner shielding stays roughly constant and radius decreases.",
            keywords: ["same n = 2", "approximately constant", "radius decreases"],
          },
          {
            point: "Ne → Na: sodium's valence 3s electron enters a further n = 3 main energy level.",
            keywords: ["3s", "n = 3", "more distant"],
          },
          {
            point: "Ne → Na: extra complete inner shell increases shielding, outweighing the higher nuclear charge.",
            keywords: ["outweighs", "extra", "additional n = 2", "shielded by a full"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Explains either the F → Ne rise OR the Ne → Na drop partially, or states 'neon has a full octet' without electrostatic reasoning.",
            indicators: ["Uses 'happy full shell' language instead of nuclear charge and shielding", "Omits the new n = 3 shell distance factor"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clear electrostatic explanation covering nuclear charge + constant shielding for F → Ne, and new n = 3 main shell distance + extra inner-shell shielding outweighing nuclear charge for Ne → Na.",
            indicators: ["Links +9 → +10 with constant shielding", "Explicitly contrasts n = 2 vs n = 3 distance and shielding"],
          },
        ],
        hints: [
          "Always explain ionization energy trends via three electrostatic factors: nuclear charge, distance (shell n), and inner-shell shielding.",
          "Avoid vague phrases like 'neon wants to keep a full octet' — compare distance and shielding of 2p⁶ vs 3s¹!",
        ],
        commonError:
          "Saying only 'neon has a stable full outer shell and sodium wants to lose an electron' — IB HL mark schemes award marks strictly for electrostatic explanations (nuclear charge, shell distance, and shielding).",
      },
      {
        id: "s1-particulate-matter-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ionization-energy-hl",
        strategy: "Multi-step convergence-limit ionization energy calculation",
        marks: 4,
        question:
          "The ionization convergence limit of gaseous helium atoms occurs at a wavelength of **50.5 nm**. Using {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹ and {{N_A = 6.02 * 10^{23}}} mol⁻¹, calculate to **3 significant figures**: (a) the convergence frequency in s⁻¹, (b) the ionization energy of one helium atom in J, and (c) the molar first ionization energy of helium in **kJ mol⁻¹**.",
        modelAnswer:
          "First convert wavelength to metres: λ = 50.5 × 10⁻⁹ m = 5.05 × 10⁻⁸ m. (a) Using c = fλ, the frequency is f = (3.00 × 10⁸) / (5.05 × 10⁻⁸) = 5.94 × 10¹⁵ s⁻¹. (b) Using Planck's equation E = hf, the single-atom energy is E = (6.63 × 10⁻³⁴) × (5.941 × 10¹⁵) = 3.94 × 10⁻¹⁸ J. (c) Multiplying by Avogadro's constant and dividing by 1000 gives molar ionization energy: IE₁ = (3.939 × 10⁻¹⁸ × 6.02 × 10²³) / 1000 = 2370 kJ mol⁻¹ (consistent with the IB Data Booklet value 2372 kJ mol⁻¹).",
        markScheme: [
          {
            point: "Converts 50.5 nm accurately to 5.05 × 10⁻⁸ m (or 50.5 × 10⁻⁹ m).",
            keywords: ["5.05 × 10⁻⁸", "50.5 × 10⁻⁹", "10⁻⁹", "10^-9", "10^-8"],
          },
          {
            point: "Calculates convergence frequency f = c/λ = 5.94 × 10¹⁵ s⁻¹.",
            keywords: ["5.94 × 10¹⁵", "5.94"],
          },
          {
            point: "Calculates single-atom ionization energy E = hf = 3.94 × 10⁻¹⁸ J.",
            keywords: ["3.94 × 10⁻¹⁸", "3.94"],
          },
          {
            point: "Multiplies by N_A and divides by 1000 to obtain molar IE₁ = 2370 kJ mol⁻¹ (accept 2371–2372).",
            keywords: ["2370", "2371", "2372"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Applies c = fλ or E = hf correctly in principle, but makes a power-of-ten error in nm → m or forgets to multiply by N_A / divide by 1000.",
            indicators: ["Forgets 10⁻⁹ conversion", "Leaves final answer in J mol⁻¹ (2.37 × 10⁶)"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clean, dimensionally accurate calculation across all three parts yielding 5.94 × 10¹⁵ s⁻¹, 3.94 × 10⁻¹⁸ J and 2370 kJ mol⁻¹.",
            indicators: ["Accurate nm → m conversion", "Correct f and single-atom E", "Proper N_A and ÷1000 scaling to 2370 kJ mol⁻¹"],
          },
        ],
        hints: [
          "Convert 50.5 nm into metres FIRST (multiply by 10⁻⁹) before substituting into f = c/λ.",
          "Keep unrounded intermediate digits in your calculator until rounding each final answer to 3 s.f.",
          "To convert J per atom into kJ mol⁻¹, multiply by 6.02 × 10²³ and divide by 1000.",
        ],
        commonError:
          "Forgetting to convert 50.5 nm to metres (making f off by 10⁹) or stopping at 2.37 × 10⁶ J mol⁻¹ without dividing by 1000 for kJ mol⁻¹.",
      },
      {
        id: "s1-particulate-matter-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "ionization-energy-hl",
        strategy: "Down-group IE₁ trend vs shell-jump IE₃ comparison",
        marks: 4,
        question:
          "Explain TWO contrasting ionization-energy comparisons: (a) why the **first** ionization energy of potassium (419 kJ mol⁻¹) is lower than that of lithium (520 kJ mol⁻¹), and (b) why the **third** ionization energy of magnesium (7733 kJ mol⁻¹) is nearly three times larger than the **third** ionization energy of aluminium (2745 kJ mol⁻¹).",
        modelAnswer:
          "(a) Potassium's outermost electron occupies the 4s sublevel (n = 4), whereas lithium's outer electron sits in 2s (n = 2). The greater distance from the nucleus and two additional complete inner shells of shielding in potassium outweigh its larger nuclear charge (+19 vs +3), weakening attraction for the valence electron and lowering IE₁. (b) After losing two electrons, Mg²⁺ has the closed noble-gas configuration 1s² 2s² 2p⁶, so its third electron must be removed from the much closer inner n = 2 shell with substantially less shielding. By contrast, Al²⁺ ([Ne] 3s¹) still loses its third electron from the more distant, more shielded outer n = 3 shell.",
        markScheme: [
          {
            point: "Part (a): identifies K valence electron in n = 4 (4s) vs Li in n = 2 (2s) — further from nucleus.",
            keywords: ["4s", "n = 4", "greater distance"],
          },
          {
            point: "Part (a): states increased inner-shell shielding outweighs potassium's higher nuclear charge.",
            keywords: ["additional complete inner", "shielding", "outweigh"],
          },
          {
            point: "Part (b): writes/identifies Mg²⁺ = 1s² 2s² 2p⁶, so IE₃ removes an electron from the closer inner n = 2 shell with less shielding.",
            keywords: ["mg²⁺", "mg2+", "inner n = 2", "less shielding"],
          },
          {
            point: "Part (b): contrasts with Al²⁺ ([Ne] 3s¹), whose third electron is still removed from the outer n = 3 shell.",
            keywords: ["al²⁺", "al2+", "3s¹", "outer n = 3"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Explains part (a) OR part (b) accurately, or omits the shielding vs nuclear charge balance in (a) / explicit ion shells in (b).",
            indicators: ["Says K is bigger without mentioning shielding outweighing nuclear charge", "Confuses Al²⁺ with neutral Al"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Rigorous electrostatic explanations for both (a) down-group distance + shielding outweighing nuclear charge, and (b) Mg²⁺ breaking into inner n = 2 versus Al²⁺ losing outer 3s¹.",
            indicators: ["Explicitly balances distance + shielding vs Z in (a)", "Explicitly compares Mg²⁺ (n = 2) vs Al²⁺ (3s¹) in (b)"],
          },
        ],
        hints: [
          "In part (a), remember nuclear charge INCREASES from Li (+3) to K (+19) — explain what outweighs it!",
          "In part (b), write the exact electron configurations of the 2+ ions Mg²⁺ and Al²⁺ BEFORE removing the 3rd electron.",
        ],
        commonError:
          "Comparing neutral Mg and neutral Al in part (b) instead of Mg²⁺ (1s² 2s² 2p⁶) and Al²⁺ ([Ne] 3s¹) — always inspect the ion from which the specified electron is actually removed!",
      },
      {
        id: "s1-particulate-matter-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ionization-energy-hl",
        strategy: "Diagnosing main-shell and subshell jumps for a Group 16 element",
        marks: 4,
        question:
          "The first seven successive ionization energies (in kJ mol⁻¹) of an unknown Period 3 element E are: **1000, 2252, 3357, 4556, 7004, 8496, 27 107**. (a) Deduce the IUPAC group number, chemical identity, and valence-shell electron configuration of E. (b) Explain BOTH the dramatic jump after {{IE_6}} and the smaller intermediate step between {{IE_4}} and {{IE_5}}.",
        modelAnswer:
          "(a) The massive jump (over 3.1×) occurs between IE₆ (8496) and IE₇ (27 107), showing that E has 6 valence electrons and belongs to IUPAC Group 16. In Period 3, Group 16 is sulfur (S, Z = 16), with valence-shell electron configuration 3s² 3p⁴. (b) The huge jump at IE₇ occurs because the 7th electron must be removed from the closer inner n = 2 main shell with significantly less inner shielding. The smaller intermediate step between IE₄ (4556) and IE₅ (7004) occurs within the n = 3 valence shell as ionization transitions from removing the four higher-energy 3p electrons (IE₁–IE₄) into removing the closer, lower-energy 3s electrons (IE₅–IE₆).",
        markScheme: [
          {
            point: "Identifies massive jump between IE₆ and IE₇ → 6 valence electrons → Group 16.",
            keywords: ["group 16", "6 valence"],
          },
          {
            point: "Identifies sulfur (S) with valence-shell configuration 3s² 3p⁴.",
            keywords: ["sulfur", "3s² 3p⁴", "3s2 3p4"],
          },
          {
            point: "Explains IE₆ → IE₇ jump: 7th electron removed from closer inner n = 2 shell with less shielding.",
            keywords: ["inner n = 2", "less inner shielding", "closer inner"],
          },
          {
            point: "Explains IE₄ → IE₅ step: transition from removing higher-energy 3p electrons to closer, lower-energy 3s electrons within n = 3.",
            keywords: ["3p electrons", "3s electrons", "lower-energy 3s"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Identifies Group 16 / sulfur or explains the n = 2 main-shell jump, but misses the 3p → 3s subshell step or uses 'Group 6' instead of Group 16.",
            indicators: ["Writes Group 6 instead of Group 16", "Omits 3p → 3s sublevel explanation"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Complete HL diagnosis naming Group 16, sulfur, 3s² 3p⁴, and accurately contrasting the main-shell jump (n = 3 → 2 at IE₇) with the subshell step (3p → 3s at IE₅).",
            indicators: ["Group 16 + sulfur + 3s² 3p⁴ exact", "Main-shell jump clear", "Subshell 3p → 3s step clear"],
          },
        ],
        hints: [
          "Count how many electrons are removed BEFORE the huge jump to 27 107 kJ mol⁻¹, and remember p-block IUPAC groups are 13–18!",
          "Trace which sublevel each electron leaves in 3s² 3p⁴: electrons 1–4 come from 3p, electrons 5–6 from 3s, and electron 7 from 2p!",
        ],
        commonError:
          "Writing 'Group 6' instead of 'Group 16' for 6 valence electrons (Group 6 is d-block chromium!), or mistaking the 3p → 3s step at IE₅ for a main-shell jump.",
      },
      {
        id: "s1-particulate-matter-p4-q06",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ionization-energy-hl",
        strategy: "Inverse ionization wavelength calculation and threshold reasoning",
        marks: 4,
        question:
          "Gaseous barium atoms have a first ionization energy of **503 kJ mol⁻¹**. Using {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹ and {{N_A = 6.02 * 10^{23}}} mol⁻¹, calculate the **maximum wavelength** (in **nm**, to 3 s.f.) of light capable of ionizing a ground-state barium atom, identify its electromagnetic region, and deduce whether **450 nm** blue visible light can ionize barium.",
        modelAnswer:
          "First convert 503 kJ mol⁻¹ into joules per single atom: E = (503 × 1000) / (6.02 × 10²³) = 8.355 × 10⁻¹⁹ J. Rearranging E = hc/λ gives the maximum wavelength: λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (8.355 × 10⁻¹⁹) = 2.380 × 10⁻⁷ m = 238 nm. Because 238 nm is shorter than visible violet (~400 nm), it lies in the ultraviolet (UV) region. Blue light at 450 nm cannot ionize barium because its longer wavelength corresponds to lower frequency and lower photon energy (below 8.36 × 10⁻¹⁹ J), which is insufficient to remove the valence electron.",
        markScheme: [
          {
            point: "Converts 503 kJ mol⁻¹ to single-atom energy E = 8.36 × 10⁻¹⁹ J.",
            keywords: ["8.36 × 10⁻¹⁹", "8.355", "8.36"],
          },
          {
            point: "Calculates maximum wavelength λ = hc/E = 2.38 × 10⁻⁷ m = 238 nm.",
            keywords: ["238 nm", "238"],
          },
          {
            point: "Identifies 238 nm as lying in the ultraviolet (UV) region.",
            keywords: ["ultraviolet", "uv"],
          },
          {
            point: "Concludes 450 nm cannot ionize barium because longer wavelength means lower photon energy below the ionization threshold.",
            keywords: ["cannot ionize", "lower photon energy", "longer wavelength"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Finds single-atom energy or states UV/no ionization correctly, but makes unit-conversion errors in λ = hc/E or reverses wavelength–energy logic.",
            indicators: ["Forgets ×1000 or ×10⁹ conversion", "Claims 450 nm can ionize because 450 > 238"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurate multi-step calculation to 238 nm (UV) and clear inverse-proportionality justification explaining why 450 nm photons lack sufficient energy to ionize barium.",
            indicators: ["Correct single-atom E and 238 nm", "Correct UV classification", "Sound inverse λ–E argument for 450 nm"],
          },
        ],
        hints: [
          "Find energy for ONE atom first: E = (503 × 1000) / N_A.",
          "Rearrange E = hc/λ to λ = hc/E, then multiply metres by 10⁹ to get nanometres.",
          "Remember E is INVERSELY proportional to λ — does 450 nm carry more or less energy than 238 nm?",
        ],
        commonError:
          "Concluding that 450 nm light CAN ionize barium simply because 450 > 238 — longer wavelength means LOWER photon energy, so ionization requires wavelengths ≤ 238 nm!",
      },
      {
        id: "s1-particulate-matter-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "mole-ideal-gases",
        strategy: "Hydrated salt dehydration stoichiometry and gravimetric error analysis",
        marks: 4,
        question:
          "Heating **3.66 g** of hydrated barium chloride crystals, BaCl₂·xH₂O, gently in a crucible to constant mass leaves **3.12 g** of anhydrous BaCl₂ ({{M(BaCl_2) = 208.23}} g mol⁻¹, {{M(H_2O) = 18.02}} g mol⁻¹). (a) Determine the integer value of {{x}}, showing all working. (b) Explain why heating to constant mass is required, and deduce how **splattering** of solid crystals out of the crucible would affect the calculated value of {{x}}.",
        modelAnswer:
          "(a) Mass of water lost = 3.66 − 3.12 = 0.54 g. Converting to moles gives n(BaCl₂) = 3.12 / 208.23 = 0.0150 mol and n(H₂O) = 0.54 / 18.02 = 0.0300 mol. Taking the ratio x = 0.0300 / 0.0150 = 2.00 gives x = 2 (BaCl₂·2H₂O). (b) Heating to constant mass ensures complete dehydration so that all water of crystallization has been driven off. If solid splatters out of the crucible, the apparent mass loss (assumed to be water) is artificially inflated while the recorded remaining mass of anhydrous BaCl₂ is too small; dividing a larger numerator by a smaller denominator makes the calculated value of x too high.",
        markScheme: [
          {
            point: "Finds m(H₂O) = 0.54 g, n(BaCl₂) = 0.0150 mol, and n(H₂O) = 0.0300 mol.",
            keywords: ["0.54", "0.0150", "0.0300"],
          },
          {
            point: "Divides n(H₂O)/n(BaCl₂) to deduce integer x = 2 (BaCl₂·2H₂O).",
            keywords: ["x = 2", "bacl₂·2h₂o", "bacl2·2h2o"],
          },
          {
            point: "Explains heating to constant mass confirms all water of crystallization has completely evaporated.",
            keywords: ["complete dehydration", "all water", "driven off"],
          },
          {
            point: "Deduces splattering makes calculated x too high (inflated apparent water loss and reduced recorded anhydrous mass).",
            keywords: ["too high", "inflated", "smaller denominator"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Correctly calculates x = 2 OR gives a valid experimental explanation, but misses the mathematical direction of the splattering error.",
            indicators: ["Correct x = 2 without constant-mass/splattering reasoning", "Claims splattering lowers x"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Complete stoichiometric derivation of x = 2 paired with accurate gravimetric analysis of constant-mass dehydration and why splattering inflates x.",
            indicators: ["Accurate moles and x = 2", "Links constant mass to complete water removal", "Links splattering to overestimated water loss → x too high"],
          },
        ],
        hints: [
          "Subtract 3.12 g from 3.66 g to get m(H₂O), then convert BOTH masses to moles separately.",
          "Think about how splattering alters the numerator (apparent water lost) and denominator (remaining anhydrous BaCl₂) in x = n(H₂O)/n(BaCl₂).",
        ],
        commonError:
          "Predicting that splattering makes x too low — losing solid salt makes the final weighing lighter, which the calculation wrongly counts as extra evaporated water, making x too HIGH!",
      },
      {
        id: "s1-particulate-matter-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "mole-ideal-gases",
        strategy: "Comparing compressibility curves across IMFs and temperatures",
        marks: 5,
        question:
          "A chemist plots {{(pV)/(nRT)}} against pressure {{p}} (from 0 to 40 000 kPa) at **420 K** for three gases: **helium (He)**, **methane (CH₄)**, and **ammonia (NH₃)**. Contrast and account for the shapes of the three curves, and explain how the curve for ammonia changes when the temperature is raised to **700 K**.",
        modelAnswer:
          "Helium shows no dip: (pV)/(nRT) rises slowly and steadily above 1, because its London dispersion forces are extremely weak and only the volume of its atoms has an effect. Methane has stronger dispersion forces, so its curve dips slightly below 1 at moderate pressure before it climbs above 1. Ammonia has by far the deepest dip below 1, because hydrogen bonding between its polar molecules pulls them inward and lowers the wall-collision pressure below the ideal value. At high pressure the finite molecular volume becomes a significant fraction of the container volume and the gases are less compressible, so every curve turns upwards: helium and methane are above 1 by 40 000 kPa, while ammonia is rising but still below 1. Raising the temperature of ammonia to 700 K increases the average kinetic energy of its molecules, so hydrogen bonding has much less effect: the dip becomes much shallower and the curve lies much closer to ideal behaviour.",
        markScheme: [
          {
            point: "Helium: no dip, the curve rises gently above 1, because its London dispersion forces are extremely weak (accept 'stays close to 1').",
            keywords: ["no dip","extremely weak","weakest","weak london"],
          },
          {
            point: "Methane: a small dip below 1, then a rise above 1, because its dispersion forces are stronger than helium's.",
            keywords: ["dips slightly","small dip","shallow dip","stronger dispersion"],
          },
          {
            point: "Ammonia: the deepest dip below 1, because hydrogen bonding between its polar molecules lowers the pressure of wall collisions.",
            keywords: ["deepest","hydrogen bond","wall-collision pressure","pulls them inward"],
          },
          {
            point: "At high pressure the finite molecular volume makes the gases less compressible, so the curves turn upwards (helium and methane go above 1; accept the same claim for ammonia).",
            keywords: ["turns upwards","finite molecular volume","less compressible"],
          },
          {
            point: "At 700 K, higher average kinetic energy overcomes intermolecular attractions so the ammonia dip shrinks/disappears (closer to ideal).",
            keywords: ["kinetic energy", "shallower", "closer to ideal"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Identifies NH₃ as deviating most or He as the gas with no dip, but lacks clear links between specific IMFs, finite volume, and the direction of (pV)/(nRT) or the 700 K effect.",
            indicators: ["Names gases without connecting IMFs to negative dip", "Omits high-pressure finite-volume rise"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately compares all three gases in terms of IMF strength and finite volume, with a minor gap in either the high-pressure rise or the 700 K kinetic-energy explanation.",
            indicators: ["Correct relative dip order NH₃ > CH₄ > He", "Mostly complete temperature and pressure mechanisms"],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Comprehensive, precise comparison of He, CH₄ and NH₃ linking IMF hierarchy to negative dip depth, finite volume to high-P upward rise, and 700 K kinetic energy to near-ideal recovery.",
            indicators: ["All three curves contrasted accurately", "Both opposing real-gas mechanisms exact", "Clear 700 K effect linked to kinetic energy"],
          },
        ],
        hints: [
          "Rank intermolecular attractions first: He (weakest dispersion) < CH₄ (stronger dispersion) < NH₃ (strong hydrogen bonding).",
          "Connect attractions to dips BELOW 1 at moderate pressure, and finite molecular volume to the upward turn of the curves at high pressure.",
          "Explain how increasing temperature to 700 K affects kinetic energy relative to hydrogen-bond attractions.",
        ],
        commonError:
          "Saying ammonia rises ABOVE 1 more steeply because of hydrogen bonding — intermolecular attractions always pull (pV)/(nRT) BELOW 1, while finite molecular volume pushes it ABOVE 1!",
      },
      {
        id: "s1-particulate-matter-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "particulate-nuclear-atom",
        strategy: "Three-isotope simultaneous equations, doubly charged peaks and isotope reactivity",
        marks: 5,
        question:
          "Naturally occurring magnesium consists of three isotopes — **²⁴Mg**, **²⁵Mg**, and **²⁶Mg** — with an overall relative atomic mass of **24.31**. Given that the abundance of ²⁵Mg is exactly **10.0%**, calculate the percentage abundances of **²⁴Mg** and **²⁶Mg** to **1 decimal place**. Then explain the origin of a tiny peak at **{{m/z = 12.0}}** in magnesium's mass spectrum, and state whether the three isotopes react differently with dilute hydrochloric acid.",
        modelAnswer:
          "Let x be the fractional abundance of ²⁴Mg. Since all three fractional abundances sum to 1.000 and ²⁵Mg = 0.100, the fractional abundance of ²⁶Mg is (0.900 − x). Substituting into the weighted average gives 24x + 25(0.100) + 26(0.900 − x) = 24.31, which simplifies to 24x + 2.50 + 23.40 − 26x = 24.31, so 25.90 − 2x = 24.31. Solving gives 2x = 1.59 and x = 0.795, meaning natural magnesium contains 79.5% ²⁴Mg and 10.5% ²⁶Mg (0.900 − 0.795 = 0.105). The tiny peak at m/z = 12.0 is caused by doubly charged ²⁴Mg²⁺ ions formed when two electrons are knocked off ²⁴Mg atoms (24 / 2 = 12.0). All three isotopes react identically with dilute HCl because they have identical proton numbers (Z = 12) and identical electron configurations (1s² 2s² 2p⁶ 3s²).",
        markScheme: [
          {
            point: "Expresses fractional abundances summing to 1: x for ²⁴Mg and (0.900 − x) for ²⁶Mg.",
            keywords: ["0.900 - x", "0.9 - x", "sum to 1"],
          },
          {
            point: "Sets up and simplifies weighted-average equation: 25.90 − 2x = 24.31 (or 2x = 1.59).",
            keywords: ["25.90", "1.59"],
          },
          {
            point: "Calculates exact percentage abundances: 79.5% ²⁴Mg and 10.5% ²⁶Mg.",
            keywords: ["79.5%", "10.5%"],
          },
          {
            point: "Assigns m/z = 12.0 to doubly charged ²⁴Mg²⁺ ions (mass 24 divided by charge +2).",
            keywords: ["²⁴mg²⁺", "24mg2+", "doubly charged"],
          },
          {
            point: "States all three isotopes react identically with HCl due to identical electron configurations.",
            keywords: ["react identically", "identical electron configuration", "same electron"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Sets up the isotope algebra partially OR correctly explains either the m/z = 12.0 peak or identical chemical reactivity.",
            indicators: ["Forgets ²⁵Mg takes 0.100 so remaining sum is 0.900", "Assigns m/z = 12.0 to carbon impurity"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately solves 79.5% and 10.5% plus one of the two conceptual extensions (²⁴Mg²⁺ peak or identical electron-configuration reactivity).",
            indicators: ["Correct abundances 79.5% and 10.5%", "One conceptual point incomplete or omitted"],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Flawless simultaneous-equation solution (79.5% ²⁴Mg, 10.5% ²⁶Mg), exact assignment of ²⁴Mg²⁺ for m/z = 12.0, and accurate justification of identical reactivity via electron configuration.",
            indicators: ["Algebra and both abundances exact", "²⁴Mg²⁺ with 24/2 = 12.0 explained", "Identical reactivity linked to identical electron configuration"],
          },
        ],
        hints: [
          "Since ²⁵Mg is 10.0% (0.100), the remaining two isotopes (²⁴Mg and ²⁶Mg) must sum to 90.0% (0.900).",
          "Solve 24x + 25(0.100) + 26(0.900 − x) = 24.31 and verify your two answers sum with 10.0% to 100.0%.",
          "Remember m/z is mass divided by ionic charge — what charge halves 24 to 12.0?",
        ],
        commonError:
          "Setting the abundance of ²⁶Mg to (1 − x) instead of (0.900 − x), forgetting that 10.0% is already occupied by ²⁵Mg!",
      },
      {
        id: "s1-particulate-matter-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "ionization-energy-hl",
        strategy: "Hydrogen molar energy levels, transition wavelength and spectral convergence",
        marks: 6,
        question:
          "In the hydrogen atom, the molar energies of the first three shells relative to {{n = ∞}} (0 kJ mol⁻¹) are **−1312 kJ mol⁻¹** ({{n = 1}}), **−328 kJ mol⁻¹** ({{n = 2}}), and **−146 kJ mol⁻¹** ({{n = 3}}). (a) Calculate the wavelength (in **nm**, to 3 s.f.) of the photon emitted in the {{n = 2 → n = 1}} transition ({{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, {{N_A = 6.02 * 10^{23}}} mol⁻¹), and identify its spectral series and electromagnetic region. (b) Using these three values, calculate what percentage of hydrogen's total ionization energy is required for the {{n = 1 → n = 2}} jump alone, and explain how this spacing pattern produces spectral convergence.",
        modelAnswer:
          "(a) The molar energy released during n = 2 → n = 1 is ΔE_mol = |−328 − (−1312)| = 984 kJ mol⁻¹. Converting to joules for a single photon gives E = (984 × 1000) / (6.02 × 10²³) = 1.635 × 10⁻¹⁸ J. Rearranging E = hc/λ gives λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (1.635 × 10⁻¹⁸) = 1.217 × 10⁻⁷ m = 122 nm. Because this drop terminates at n = 1, it belongs to the Lyman series and lies in the ultraviolet (UV) region. (b) Total ionization energy from n = 1 to n = ∞ is 1312 kJ mol⁻¹, so the n = 1 → n = 2 jump accounts for (984 / 1312) × 100 = 75.0% of the entire ionization energy, whereas n = 2 → n = 3 is only 182 kJ mol⁻¹ (13.9%). Because the energy spacing between adjacent main shells shrinks steeply as n increases toward infinity, transitions from higher shells release photons of increasingly similar high frequencies (short wavelengths), causing the spectral lines to crowd together and converge at the high-frequency limit.",
        markScheme: [
          {
            point: "Computes molar energy gap ΔE = 1312 − 328 = 984 kJ mol⁻¹.",
            keywords: ["984"],
          },
          {
            point: "Converts to single-photon energy E = (984 × 1000)/N_A = 1.63 × 10⁻¹⁸ J (accept 1.63–1.64 × 10⁻¹⁸).",
            keywords: ["1.635", "1.63 × 10⁻¹⁸", "1.63"],
          },
          {
            point: "Calculates wavelength λ = hc/E = 1.22 × 10⁻⁷ m = 122 nm.",
            keywords: ["122 nm", "121.7", "122"],
          },
          {
            point: "Identifies Lyman series and ultraviolet (UV) region.",
            keywords: ["lyman", "ultraviolet"],
          },
          {
            point: "Calculates 75% (984 / 1312 × 100) of total ionization energy lies in n = 1 → n = 2 (contrasting with smaller 182 kJ mol⁻¹ gap for n = 2 → 3).",
            keywords: ["75.0%", "75%", "182"],
          },
          {
            point: "Links rapidly shrinking shell gaps as n increases to lines crowding together / converging at high frequency / short wavelength.",
            keywords: ["shrinks steeply", "adjacent main shells", "high-frequency limit", "high frequencies"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Finds ΔE = 984 kJ mol⁻¹ or identifies Lyman/UV, but makes major unit errors in λ or fails to connect the 75% gap to spectral convergence.",
            indicators: ["Substitutes 984 directly without ÷N_A or ×1000", "States convergence occurs at long wavelength"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately calculates 122 nm and identifies Lyman/UV, plus partially addresses the 75% energy gap or the convergence explanation.",
            indicators: ["Correct 122 nm + Lyman/UV", "Minor omission in 75% calculation or high-frequency convergence direction"],
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor: "Complete, rigorous HL analysis deriving 122 nm (Lyman, UV), quantifying the 75.0% n = 1 → 2 jump vs 182 kJ mol⁻¹ n = 2 → 3 gap, and linking shrinking shell spacing to high-frequency convergence.",
            indicators: ["Exact 984 kJ mol⁻¹, 1.63 × 10⁻¹⁸ J, 122 nm", "Lyman + UV identified", "75.0% quantified and linked explicitly to high-frequency convergence"],
          },
        ],
        hints: [
          "Subtract the two molar levels first (1312 − 328 = 984 kJ mol⁻¹), then divide by N_A and multiply by 1000 to get joules for ONE photon!",
          "Use λ = hc/E and multiply by 10⁹ to convert metres to nanometres.",
          "For (b), divide 984 by 1312 (× 100%) and compare with the much smaller gap 328 − 146 = 182 kJ mol⁻¹.",
        ],
        commonError:
          "Using 1312 kJ mol⁻¹ instead of the difference 984 kJ mol⁻¹ (which gives the 91.2 nm convergence limit rather than the 122 nm n = 2 → 1 line), or claiming lines converge at the low-frequency red end.",
      },
    ],
  },
];
