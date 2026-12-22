import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER 1: FOUNDATIONS, ISOTOPES & ELECTRON SHELLS (spread: 0:4, 1:4, 2:4, 3:3)
  // ===========================================================================
  {
    id: "s1-particulate-matter-m1",
    title: "Paper 1A · Set 1 — Foundations, Isotopes & Electron Shells",
    level: "SL",
    questions: [
      {
        id: "s1-particulate-matter-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "particulate-nuclear-atom",
        strategy: "Homogeneous vs heterogeneous mixtures",
        question:
          "Which of the following samples is correctly classified as a **heterogeneous mixture**?",
        options: [
          "Aqueous sodium chloride solution prepared in distilled water",
          "Clean dry atmospheric air containing nitrogen and oxygen gases",
          "A shaken bottle containing liquid vegetable oil and distilled water",
          "Solid brass alloy made by melting copper and zinc together",
        ],
        answerIndex: 2,
        hints: [
          "A homogeneous mixture has uniform composition and a single visible phase throughout.",
          "Which sample separates into distinct regions with a visible phase boundary?",
        ],
        explanation:
          "Vegetable oil and water are immiscible and form two distinct phases with non-uniform composition, making them a heterogeneous mixture. Aqueous NaCl, clean dry air, and brass alloy all have uniform single-phase composition and are homogeneous mixtures.",
      },
      {
        id: "s1-particulate-matter-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "particulate-nuclear-atom",
        strategy: "Kinetic vs potential energy on heating curves",
        question:
          "A sample of pure liquid ethanol is heated steadily at 100 kPa. While the ethanol is actively boiling at 78.4 °C, how do the average kinetic energy and potential energy of its molecules change?",
        options: [
          "Average kinetic energy stays constant while potential energy increases",
          "Average kinetic energy increases while potential energy stays constant",
          "Both average kinetic energy and potential energy increase steadily",
          "Average kinetic energy decreases while potential energy increases",
        ],
        answerIndex: 0,
        hints: [
          "How is absolute temperature related to the average kinetic energy of molecules?",
          "During boiling at constant temperature, what does the supplied thermal energy overcome?",
        ],
        explanation:
          "Because temperature remains constant at 78.4 °C during boiling, the average kinetic energy of the molecules remains constant. The supplied heat overcomes intermolecular attractions as liquid becomes gas, increasing the potential energy of the molecules.",
      },
      {
        id: "s1-particulate-matter-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "particulate-nuclear-atom",
        strategy: "Nuclear notation for ions",
        question:
          "How many protons, neutrons and electrons are present in a single iron(III) ion represented by **⁵⁶₂₆Fe³⁺**?",
        options: [
          "26 protons, 56 neutrons, 23 electrons",
          "26 protons, 30 neutrons, 29 electrons",
          "23 protons, 30 neutrons, 26 electrons",
          "26 protons, 30 neutrons, 23 electrons",
        ],
        answerIndex: 3,
        hints: [
          "The lower number (Z = 26) is the proton number; mass number (A = 56) equals protons + neutrons.",
          "A 3+ charge means the atom has LOST 3 electrons compared with a neutral Fe atom.",
        ],
        explanation:
          "Iron has {{Z = 26}} protons, {{A - Z = 56 - 26 = 30}} neutrons, and a 3+ cation has lost 3 electrons: {{26 - 3 = 23}} electrons. Adding 3 electrons instead of subtracting gives 29, which would correspond to a 3− anion.",
      },
      {
        id: "s1-particulate-matter-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "particulate-nuclear-atom",
        strategy: "Weighted average relative atomic mass",
        question:
          "Naturally occurring silver consists of 51.8% ¹⁰⁷Ag and 48.2% ¹⁰⁹Ag. What is the relative atomic mass ({{A_r}}) of silver to two decimal places?",
        options: ["107.48", "107.96", "108.00", "108.04"],
        answerIndex: 1,
        hints: [
          "Compute A_r = [(107 × 51.8) + (109 × 48.2)] / 100.",
          "Since ¹⁰⁷Ag is slightly more abundant than ¹⁰⁹Ag, A_r must be just below 108.00.",
        ],
        explanation:
          "{{A_r = ((107 * 51.8) + (109 * 48.2))/100 = (5542.6 + 5253.8)/100 = 107.964 ≈ 107.96}}. Notice that 108.04 results from accidentally swapping the two percentage abundances.",
      },
      {
        id: "s1-particulate-matter-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "particulate-nuclear-atom",
        strategy: "Chemical vs physical properties of isotopes",
        question:
          "Which statement correctly compares the two naturally occurring isotopes ³⁵Cl and ³⁷Cl?",
        options: [
          "They have identical chemical properties but different densities and rates of diffusion",
          "They have different chemical properties because their nuclei contain different numbers of neutrons",
          "They have identical physical properties because both atoms contain 17 valence-shell electrons",
          "They have different electron configurations and therefore react with sodium at different ratios",
        ],
        answerIndex: 0,
        hints: [
          "Which subatomic particles govern chemical reactivity and bonding?",
          "Which properties depend directly on atomic mass?",
        ],
        explanation:
          "Both ³⁵Cl and ³⁷Cl have 17 protons and the same electron configuration (1s² 2s² 2p⁶ 3s² 3p⁵), so their chemical properties are identical. Extra neutrons change atomic mass, altering mass-dependent physical properties such as density and diffusion rate.",
      },
      {
        id: "s1-particulate-matter-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "electron-configurations",
        strategy: "Hydrogen emission series",
        question:
          "Which electron transition in a hydrogen atom emits a photon in the **visible** region of the electromagnetic spectrum?",
        options: [
          "From n = 2 down to n = 1",
          "From n = 2 up to n = 4",
          "From n = 4 down to n = 2",
          "From n = 5 down to n = 3",
        ],
        answerIndex: 2,
        hints: [
          "Emission requires an electron to FALL from a higher shell to a lower shell.",
          "Recall Lyman (n = 1, UV), Balmer (n = 2, visible), and Paschen (n = 3, IR).",
        ],
        explanation:
          "Visible emission lines of hydrogen belong to the Balmer series, formed when excited electrons fall down to {{n = 2}} (such as {{n = 4 → n = 2}}, cyan light at 486 nm). Moving up from {{n = 2}} to {{n = 4}} is absorption, while drops to {{n = 1}} emit UV and drops to {{n = 3}} emit infrared.",
      },
      {
        id: "s1-particulate-matter-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "electron-configurations",
        strategy: "Convergence of atomic emission spectra",
        question:
          "Why do the spectral lines in each series of the hydrogen emission spectrum get closer together (converge) at higher frequencies?",
        options: [
          "Higher-frequency photons travel more slowly through the spectroscope prism",
          "The energy spacing between adjacent main energy levels decreases as n increases",
          "Electrons move closer to the nucleus as the principal quantum number n increases",
          "More electrons occupy the higher shells and repel each other into smaller gaps",
        ],
        answerIndex: 1,
        hints: [
          "Higher frequency means larger ΔE = hf.",
          "Compare the energy gap between n = 1 and n = 2 with the gap between n = 5 and n = 6.",
        ],
        explanation:
          "As {{n}} increases, consecutive main energy levels lie progressively closer together in energy and approach the ionization limit at {{n = ∞}}. Consequently, transitions from higher levels emit photons of increasingly similar high frequencies, causing the spectral lines to converge.",
      },
      {
        id: "s1-particulate-matter-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "State",
        guideRef: "electron-configurations",
        strategy: "Shell and sublevel electron capacities",
        question:
          "What is the maximum number of electrons that can occupy the {{n = 3}} main energy level, and how many individual orbitals make up the 3d sublevel?",
        options: [
          "8 electrons in n = 3, and 3 orbitals in the 3d sublevel",
          "18 electrons in n = 3, and 10 orbitals in the 3d sublevel",
          "32 electrons in n = 3, and 5 orbitals in the 3d sublevel",
          "18 electrons in n = 3, and 5 orbitals in the 3d sublevel",
        ],
        answerIndex: 3,
        hints: [
          "Use the formula 2n² for the maximum electrons in main energy level n.",
          "Remember that each individual orbital holds 2 electrons — do not confuse orbital count with electron capacity!",
        ],
        explanation:
          "Main level {{n = 3}} holds at most {{2(3)^2 = 18}} electrons (3s² 3p⁶ 3d¹⁰). The 3d sublevel holds 10 electrons across **5 individual d orbitals** (2 electrons per orbital by the Pauli exclusion principle).",
      },
      {
        id: "s1-particulate-matter-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "electron-configurations",
        strategy: "Aufbau exceptions (Cr and Cu)",
        question:
          "What is the correct condensed ground-state electron configuration of a neutral chromium atom, Cr ({{Z = 24}})?",
        options: [
          "[Ar] 3d⁴ 4s²",
          "[Ar] 3d⁶ 4s⁰",
          "[Ar] 3d⁵ 4s¹",
          "[Ne] 3d⁵ 4s¹",
        ],
        answerIndex: 2,
        hints: [
          "Ar accounts for 18 electrons, leaving 6 electrons to place in 3d and 4s.",
          "Chromium (Z = 24) and copper (Z = 29) are the two mandatory Aufbau exceptions.",
        ],
        explanation:
          "Chromium promotes one 4s electron into 3d to achieve a lower-energy half-filled 3d⁵ sublevel with reduced electron–electron repulsion: **[Ar] 3d⁵ 4s¹**. Using [Ne] instead of [Ar] omits the 3s² 3p⁶ electrons.",
      },
      {
        id: "s1-particulate-matter-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "electron-configurations",
        strategy: "Transition-metal cation rule (remove 4s first)",
        question:
          "What is the condensed ground-state electron configuration of the cobalt(II) ion, Co²⁺ ({{Z = 27}})?",
        options: [
          "[Ar] 3d⁷",
          "[Ar] 3d⁵ 4s²",
          "[Ar] 3d⁶ 4s¹",
          "[Ar] 3d⁹",
        ],
        answerIndex: 0,
        hints: [
          "First write neutral Co (Z = 27): [Ar] 3d⁷ 4s².",
          "When forming ANY 3d-block cation, which sublevel loses electrons FIRST?",
        ],
        explanation:
          "Neutral cobalt is [Ar] 3d⁷ 4s². Once 3d is occupied, 4s is higher in energy and always loses electrons first on ionization, so removing 2 electrons gives Co²⁺ = **[Ar] 3d⁷**. Removing 3d electrons first ([Ar] 3d⁵ 4s²) is the classic exam error.",
      },
      {
        id: "s1-particulate-matter-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "electron-configurations",
        strategy: "Hund's rule for transition ions",
        question:
          "How many **unpaired electrons** are present in a single ground-state iron(II) ion, Fe²⁺ ({{Z = 26}})?",
        options: ["2 unpaired electrons", "4 unpaired electrons", "5 unpaired electrons", "6 unpaired electrons"],
        answerIndex: 1,
        hints: [
          "Determine the electron configuration of Fe²⁺ by removing 4s² from neutral Fe ([Ar] 3d⁶ 4s²).",
          "Place 6 electrons into 5 degenerate 3d orbitals using Hund's rule: fill all five singly before pairing the 6th.",
        ],
        explanation:
          "Fe²⁺ has configuration [Ar] 3d⁶ (24 electrons). Filling the five 3d orbitals singly takes 5 parallel electrons, and the 6th electron pairs into one orbital, leaving one paired orbital (↑↓) and **4 unpaired electrons** (↑ ↑ ↑ ↑).",
      },
      {
        id: "s1-particulate-matter-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "ionization-energy-hl",
        strategy: "Definition of successive ionization energies",
        question:
          "Which equation correctly represents the **second ionization energy** of magnesium?",
        options: [
          "Mg(s) → Mg²⁺(g) + 2e⁻",
          "Mg(g) → Mg²⁺(g) + 2e⁻",
          "Mg⁺(s) → Mg²⁺(g) + e⁻",
          "Mg⁺(g) → Mg²⁺(g) + e⁻",
        ],
        answerIndex: 3,
        hints: [
          "The second ionization energy removes only the SECOND electron (one mole of electrons), not both electrons at once.",
          "All ionization energies are defined strictly for gaseous species.",
        ],
        explanation:
          "The second ionization energy is the minimum energy to remove one mole of electrons from one mole of gaseous 1+ ions to form gaseous 2+ ions: **Mg⁺(g) → Mg²⁺(g) + e⁻**. Removing two electrons from Mg(g) represents {{IE_1 + IE_2}}, and solid reactants include atomization energy.",
      },
      {
        id: "s1-particulate-matter-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ionization-energy-hl",
        strategy: "Period 2 sublevel ionization anomaly (Be → B)",
        question:
          "Why is the first ionization energy of boron (801 kJ mol⁻¹) lower than that of beryllium (900 kJ mol⁻¹), despite boron having a greater nuclear charge?",
        options: [
          "Boron's outer electron occupies a higher-energy 2p sublevel that is partially shielded by 2s²",
          "Boron's outer electron is paired in a 2p orbital and experiences extra electron–electron repulsion",
          "Boron's outer electron enters the n = 3 main energy level, much further from the nucleus",
          "Boron has fewer inner core electrons than beryllium, reducing effective nuclear attraction",
        ],
        answerIndex: 0,
        hints: [
          "Compare the configurations: Be is 1s² 2s² whereas B is 1s² 2s² 2p¹.",
          "Are there any paired electrons in boron's 2p sublevel?",
        ],
        explanation:
          "Boron (1s² 2s² 2p¹) loses a single unpaired electron from the higher-energy **2p** sublevel, which lies slightly further from the nucleus and is partially shielded by the filled 2s² sublevel. Electron-pair repulsion in 2p explains the N → O dip, not Be → B.",
      },
      {
        id: "s1-particulate-matter-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ionization-energy-hl",
        strategy: "Period 2 orbital-pairing anomaly (N → O)",
        question:
          "Why is the first ionization energy of oxygen (1314 kJ mol⁻¹) lower than that of nitrogen (1402 kJ mol⁻¹)?",
        options: [
          "Oxygen's outer electron occupies a higher-energy 3s sublevel further from the nucleus",
          "Oxygen has a larger atomic radius than nitrogen because it contains more inner shells",
          "Oxygen has two electrons paired in the same 2p orbital, causing extra electron–electron repulsion",
          "Oxygen's nuclear charge is shielded by a completely filled 2p sublevel",
        ],
        answerIndex: 2,
        hints: [
          "Draw orbital boxes for N (2p³) and O (2p⁴).",
          "What changes when the 4th electron enters the three 2p orbitals?",
        ],
        explanation:
          "In nitrogen (2p³), all three 2p orbitals hold single unpaired electrons. In oxygen (2p⁴), two electrons share the same 2p orbital; the resulting extra **electron–electron repulsion** makes one of those paired electrons easier to remove.",
      },
      {
        id: "s1-particulate-matter-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Counting atoms inside formula units",
        question:
          "How many **oxygen atoms** are present in 0.50 mol of aluminium sulfate, Al₂(SO₄)₃? (Use {{N_A = 6.02 * 10^{23}}} mol⁻¹.)",
        options: [
          "3.01 × 10²³ oxygen atoms",
          "3.61 × 10²⁴ oxygen atoms",
          "1.20 × 10²⁴ oxygen atoms",
          "7.22 × 10²⁴ oxygen atoms",
        ],
        answerIndex: 1,
        hints: [
          "Count how many O atoms appear inside one formula unit of Al₂(SO₄)₃: multiply the subscripts 4 × 3.",
          "Multiply moles of formula units (0.50 mol) by 12 to get moles of O atoms, then multiply by N_A.",
        ],
        explanation:
          "Each formula unit of Al₂(SO₄)₃ contains {{3 * 4 = 12}} oxygen atoms. Therefore 0.50 mol contains {{0.50 * 12 = 6.0}} mol of O atoms, which equals {{6.0 * 6.02 * 10^{23} = 3.61 * 10^{24}}} oxygen atoms. Using 4 instead of 12 gives {{1.20 * 10^{24}}}.",
      },
      {
        id: "s1-particulate-matter-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "particulate-nuclear-atom",
        strategy: "Pure substances vs mixtures on melting",
        question:
          "A student determines the melting point of a white organic solid and observes that it melts gradually between 118 °C and 126 °C, whereas the pure reference compound melts sharply at 132 °C. What does this observation indicate about the sample?",
        options: [
          "It is a pure covalent element undergoing thermal decomposition into simpler atoms",
          "It is a pure compound whose molecules have absorbed atmospheric moisture without mixing",
          "It is a pure crystalline substance measured with a thermometer calibrated in kelvin",
          "It is an impure mixture containing at least one other substance physically combined with it",
        ],
        answerIndex: 3,
        hints: [
          "How does the melting behaviour of a pure substance differ from that of a mixture?",
          "Pure elements and compounds melt sharply at a fixed temperature, whereas mixtures melt over a range.",
        ],
        explanation:
          "Pure substances have fixed compositions and sharp, fixed melting points, whereas mixtures melt over a broad temperature range (and impurities depress the melting point below the pure value). Assuming a pure substance simply calibrated in kelvin ignores that a kelvin offset shifts both temperatures identically without creating an 8 °C melting range.",
      },
      {
        id: "s1-particulate-matter-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "particulate-nuclear-atom",
        strategy: "Temperature change ΔT in kelvin vs Celsius",
        question:
          "A calorimeter containing distilled water is heated from 22.0 °C to 67.0 °C. What is the temperature increase ({{ΔT}}) of the water expressed in kelvin?",
        options: ["45.0 K", "318.15 K", "228.15 K", "362.15 K"],
        answerIndex: 0,
        hints: [
          "Convert both 22.0 °C and 67.0 °C to kelvin first, then subtract T_initial from T_final.",
          "Notice what happens to the +273.15 offset when you take a difference ΔT = T₂ − T₁.",
        ],
        explanation:
          "Because {{1 K}} has the exact same step size as {{1 °C}}, a temperature *change* is numerically identical on both scales: {{ΔT = (67.0 + 273.15) - (22.0 + 273.15) = 45.0}} K. Adding 273.15 directly to the difference 45.0 °C to get 318.15 K is one of the most frequent IB exam traps.",
      },
      {
        id: "s1-particulate-matter-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "electron-configurations",
        strategy: "Definition of an atomic orbital",
        question:
          "Which statement best describes an **atomic orbital** in the modern model of the atom?",
        options: [
          "A fixed circular path at a constant radius along which electrons revolve around the nucleus",
          "A complete main energy level holding up to 2n² electrons at a fixed electrostatic potential",
          "A region of space around the nucleus with a high probability of finding up to two electrons",
          "A spherical shell inside the nucleus where protons and neutrons pair with opposite spins",
        ],
        answerIndex: 2,
        hints: [
          "Distinguish between a classical Bohr circular orbit and a quantum-mechanical orbital.",
          "How many electrons can occupy any single atomic orbital according to the Pauli exclusion principle?",
        ],
        explanation:
          "An atomic orbital is a three-dimensional **region of space** around the nucleus with a high probability (typically 90–95%) of finding an electron, and holds at most **2 electrons** of opposite spin. Describing an orbital as a fixed circular path confuses quantum orbitals with the outdated Bohr orbit picture, while {{2n^2}} describes an entire main shell rather than one orbital.",
      },
      {
        id: "s1-particulate-matter-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "electron-configurations",
        strategy: "Copper Aufbau exception",
        question:
          "What is the condensed ground-state electron configuration of a neutral copper atom, Cu ({{Z = 29}})?",
        options: [
          "[Ar] 3d⁹ 4s²",
          "[Ar] 3d¹⁰ 4s²",
          "[Ar] 3d⁸ 4s² 4p¹",
          "[Ar] 3d¹⁰ 4s¹",
        ],
        answerIndex: 3,
        hints: [
          "Argon accounts for 18 electrons, leaving 11 electrons to distribute between 3d and 4s.",
          "Remember that copper (Z = 29) and chromium (Z = 24) are the two mandatory IB configuration exceptions.",
        ],
        explanation:
          "Copper promotes one 4s electron into 3d to achieve a completely filled, lower-energy 3d¹⁰ sublevel: **[Ar] 3d¹⁰ 4s¹** (18 + 10 + 1 = 29 electrons). Writing [Ar] 3d⁹ 4s² applies the naive Aufbau order and misses the copper exception, while [Ar] 3d¹⁰ 4s² has 30 electrons (zinc).",
      },
      {
        id: "s1-particulate-matter-m1-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "electron-configurations",
        strategy: "Hydrogen Paschen infrared series",
        question:
          "Which electronic transition in a hydrogen atom emits a photon in the **infrared** region of the electromagnetic spectrum?",
        options: [
          "From n = 3 down to n = 1",
          "From n = 5 down to n = 3",
          "From n = 4 down to n = 2",
          "From n = 3 up to n = 5",
        ],
        answerIndex: 1,
        hints: [
          "Emission requires the electron to fall from a higher level to a lower level, releasing a photon.",
          "Recall the three hydrogen series: Lyman (to n = 1, UV), Balmer (to n = 2, visible), and Paschen (to n = 3, IR).",
        ],
        explanation:
          "Infrared emission lines of hydrogen belong to the **Paschen series**, produced when excited electrons fall to {{n = 3}} (such as {{n = 5 → n = 3}}), where the energy gaps are smallest. Moving up from {{n = 3}} to {{n = 5}} represents *absorption* rather than emission, while drops to {{n = 1}} emit UV and drops to {{n = 2}} emit visible light.",
      },
      {
        id: "s1-particulate-matter-m1-q21",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "particulate-nuclear-atom",
        strategy: "Reverse relative atomic mass algebra",
        question:
          "Naturally occurring rubidium consists of two isotopes, ⁸⁵Rb and ⁸⁷Rb, and has a relative atomic mass ({{A_r}}) of 85.47. What is the percentage abundance of ⁸⁵Rb?",
        options: ["76.5%", "23.5%", "53.0%", "47.0%"],
        answerIndex: 0,
        hints: [
          "Let the fractional abundance of ⁸⁵Rb be x, so the fractional abundance of ⁸⁷Rb is 1 − x.",
          "Solve 85x + 87(1 − x) = 85.47 for x, then multiply by 100.",
        ],
        explanation:
          "Setting {{85x + 87(1 - x) = 85.47}} gives {{87 - 2x = 85.47}}, so {{2x = 1.53}} and {{x = 0.765}}, which is **76.5%** ⁸⁵Rb. The value 23.5% is the abundance of the heavier isotope ⁸⁷Rb, while 47.0% comes from mistakenly reading the decimal part 0.47 directly as a percentage.",
      },
      {
        id: "s1-particulate-matter-m1-q22",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "particulate-nuclear-atom",
        strategy: "Subatomic particle counts for an anion",
        question:
          "How many protons, neutrons, and electrons are present in a single phosphide ion represented by **³¹₁₅P³⁻**?",
        options: [
          "15 protons, 16 neutrons, 12 electrons",
          "15 protons, 16 neutrons, 18 electrons",
          "15 protons, 31 neutrons, 18 electrons",
          "18 protons, 16 neutrons, 15 electrons",
        ],
        answerIndex: 1,
        hints: [
          "Atomic number Z = 15 gives protons; mass number A = 31 gives protons + neutrons.",
          "A 3− anion has gained three extra electrons relative to a neutral phosphorus atom.",
        ],
        explanation:
          "For ³¹₁₅P³⁻, protons = {{Z = 15}}, neutrons = {{A - Z = 31 - 15 = 16}}, and electrons = {{Z - q = 15 - (-3) = 18}}. Subtracting 3 to get 12 electrons confuses anions with cations, while taking 31 as the neutron count confuses mass number with neutrons.",
      },
      {
        id: "s1-particulate-matter-m1-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "electron-configurations",
        strategy: "Ground-state configuration and Hund's rule up to Z = 36",
        question:
          "What is the condensed ground-state electron configuration of a neutral selenium atom, Se ({{Z = 34}}), and how many unpaired electrons does it contain?",
        options: [
          "[Ar] 3d¹⁰ 4s² 4p⁴ with 4 unpaired electrons",
          "[Ar] 3d⁸ 4s² 4p⁶ with 2 unpaired electrons",
          "[Ar] 3d¹⁰ 4s² 4p⁴ with 2 unpaired electrons",
          "[Ar] 3d¹⁰ 4s² 4p⁴ with 0 unpaired electrons",
        ],
        answerIndex: 2,
        hints: [
          "Argon accounts for 18 electrons; fill 4s², then 3d¹⁰, then place the remaining 4 electrons in 4p.",
          "Apply Hund's rule across the three degenerate 4p orbitals to count singly occupied orbitals.",
        ],
        explanation:
          "Selenium ({{Z = 34}}) fills 4s² and 3d¹⁰ completely and places its final 4 electrons in the three 4p orbitals: **[Ar] 3d¹⁰ 4s² 4p⁴**. By Hund's rule, the four 4p electrons occupy the three orbitals as one pair and two single electrons (`↑↓`, `↑`, `↑`), leaving **2 unpaired electrons**. Claiming 4 unpaired electrons ignores that only three 4p orbitals exist, and 0 unpaired electrons violates Hund's rule.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 2: THE MOLE, SOLUTIONS & IDEAL GASES (spread: 0:4, 1:3, 2:4, 3:4)
  // ===========================================================================
  {
    id: "s1-particulate-matter-m2",
    title: "Paper 1A · Set 2 — The Mole, Solutions & Ideal Gases",
    level: "SL",
    questions: [
      {
        id: "s1-particulate-matter-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Molar mass of hydrated salts",
        question:
          "What is the molar mass (in g mol⁻¹) of hydrated copper(II) sulfate, CuSO₄·5H₂O? ({{A_r}}: Cu = 63.55, S = 32.07, O = 16.00, H = 1.01.)",
        options: ["159.62 g mol⁻¹", "249.72 g mol⁻¹", "177.64 g mol⁻¹", "244.67 g mol⁻¹"],
        answerIndex: 1,
        hints: [
          "The dot in CuSO₄·5H₂O means ADD five moles of H₂O (do not multiply!).",
          "Compute M(CuSO₄) = 63.55 + 32.07 + 4(16.00), then add 5 × 18.02.",
        ],
        explanation:
          "{{M(CuSO_4) = 63.55 + 32.07 + 64.00 = 159.62}} g mol⁻¹, and {{5 * M(H_2O) = 5 * (2.02 + 16.00) = 90.10}} g mol⁻¹. Adding gives **249.72 g mol⁻¹**. Adding only one H₂O gives 177.64 g mol⁻¹, and omitting the water gives 159.62 g mol⁻¹.",
      },
      {
        id: "s1-particulate-matter-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Molar gas volume at IB STP",
        question:
          "What volume (in dm³) is occupied by 0.250 mol of nitrogen gas, N₂(g), at IB STP (273 K and 100 kPa, where {{V_m = 22.7}} dm³ mol⁻¹)?",
        options: ["5.60 dm³", "11.4 dm³", "90.8 dm³", "5.68 dm³"],
        answerIndex: 3,
        hints: [
          "Use V = n × V_m with the IB FA2025 molar volume V_m = 22.7 dm³ mol⁻¹.",
          "Check 0.250 × 22.7 and round to 3 significant figures.",
        ],
        explanation:
          "{{V = 0.250 * 22.7 = 5.675 ≈ 5.68}} dm³. Note that 5.60 dm³ comes from the outdated molar volume 22.4 dm³ mol⁻¹, and 90.8 dm³ comes from dividing instead of multiplying by 0.250.",
      },
      {
        id: "s1-particulate-matter-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "mole-ideal-gases",
        strategy: "Empirical formula with non-integer scaling",
        question:
          "An iron oxide contains 70.0% iron and 30.0% oxygen by mass ({{A_r}}: Fe = 55.85, O = 16.00). What is its empirical formula?",
        options: ["Fe₂O₃", "FeO", "Fe₃O₄", "FeO₂"],
        answerIndex: 0,
        hints: [
          "Convert 70.0 g Fe and 30.0 g O to moles by dividing by their respective A_r values.",
          "Divide both mole amounts by the smaller value — if you get 1 : 1.5, multiply both by 2!",
        ],
        explanation:
          "{{n(Fe) = 70.0/55.85 = 1.253}} mol and {{n(O) = 30.0/16.00 = 1.875}} mol. Dividing by 1.253 gives {{Fe : O = 1.00 : 1.50}}. Multiplying both by 2 yields the simplest whole-number ratio **Fe₂O₃**.",
      },
      {
        id: "s1-particulate-matter-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "mole-ideal-gases",
        strategy: "Molecular formula from empirical formula",
        question:
          "A compound has empirical formula C₂H₄O and molar mass 132.2 g mol⁻¹ ({{A_r}}: C = 12.01, H = 1.01, O = 16.00). What is its molecular formula?",
        options: ["C₄H₈O₂", "C₅H₁₀O₃", "C₆H₁₂O₃", "C₈H₁₆O₄"],
        answerIndex: 2,
        hints: [
          "First find the empirical formula molar mass M_emp of C₂H₄O.",
          "Divide the molecular molar mass (132.2) by M_emp to obtain the integer multiplier k.",
        ],
        explanation:
          "{{M_{emp}(C_2H_4O) = 2(12.01) + 4(1.01) + 16.00 = 44.06}} g mol⁻¹. Then {{k = 132.2/44.06 = 3.00}}, so multiplying every subscript in C₂H₄O by 3 gives **C₆H₁₂O₃**.",
      },
      {
        id: "s1-particulate-matter-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Standard solution preparation",
        question:
          "What mass of solid sodium hydroxide, NaOH ({{M = 40.00}} g mol⁻¹), is required to prepare 250.0 cm³ of a 0.400 mol dm⁻³ aqueous solution?",
        options: ["1.60 g", "10.0 g", "16.0 g", "4.00 g"],
        answerIndex: 3,
        hints: [
          "Convert volume from cm³ to dm³ by dividing by 1000: 250.0 cm³ = 0.2500 dm³.",
          "Find moles n = c × V, then mass m = n × M.",
        ],
        explanation:
          "{{V = 250.0/1000 = 0.2500}} dm³, so {{n = cV = 0.400 * 0.2500 = 0.100}} mol and {{m = nM = 0.100 * 40.00 = 4.00}} g. Obtaining 16.0 g comes from forgetting to multiply by 0.250 dm³.",
      },
      {
        id: "s1-particulate-matter-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Dilution equation — water added vs total volume",
        question:
          "A student has 50.0 cm³ of 2.00 mol dm⁻³ HCl(aq). What volume of **distilled water must be added** to dilute the acid to a final concentration of 0.400 mol dm⁻³? (Assume volumes are additive.)",
        options: ["200.0 cm³", "250.0 cm³", "150.0 cm³", "100.0 cm³"],
        answerIndex: 0,
        hints: [
          "Use c₁V₁ = c₂V₂ to find the FINAL TOTAL volume V₂ first.",
          "Carefully re-read the stem: it asks for the volume of water ADDED (V₂ − V₁), not V₂!",
        ],
        explanation:
          "From {{c_1 V_1 = c_2 V_2}}, the final total volume is {{V_2 = (2.00 * 50.0)/0.400 = 250.0}} cm³. Since 50.0 cm³ of solution is already present, the volume of water to add is {{250.0 - 50.0 = 200.0}} cm³.",
      },
      {
        id: "s1-particulate-matter-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Combined gas law with Kelvin conversion",
        question:
          "A fixed sample of ideal gas occupies 2.00 dm³ at 27 °C and 100 kPa. What volume does the gas occupy when heated to 327 °C while the pressure is raised to 200 kPa? (Use {{T(K) = t(°C) + 273}}.)",
        options: ["1.00 dm³", "4.00 dm³", "2.00 dm³", "12.1 dm³"],
        answerIndex: 2,
        hints: [
          "Convert BOTH temperatures to kelvin first: T₁ = 27 + 273 = 300 K and T₂ = 327 + 273 = 600 K.",
          "Apply (p₁V₁)/T₁ = (p₂V₂)/T₂: notice both p and T double!",
        ],
        explanation:
          "{{T_1 = 300}} K and {{T_2 = 600}} K. Using {{V_2 = V_1 * (p_1/p_2) * (T_2/T_1) = 2.00 * (100/200) * (600/300) = 2.00}} dm³. Plugging in Celsius directly (327/27) wrongly yields 12.1 dm³.",
      },
      {
        id: "s1-particulate-matter-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Ideal gas equation with kPa and dm³",
        question:
          "A sealed 4.00 dm³ cylinder contains 0.500 mol of argon gas at 300 K ({{R = 8.31}} J K⁻¹ mol⁻¹). Assuming ideal behaviour, what is the pressure inside the cylinder in kPa (to 3 significant figures)?",
        options: ["125 kPa", "312 kPa", "623 kPa", "31.2 kPa"],
        answerIndex: 1,
        hints: [
          "With R = 8.31 J K⁻¹ mol⁻¹, substituting V in dm³ gives p directly in kPa!",
          "Evaluate p = (nRT)/V = (0.500 × 8.31 × 300) / 4.00.",
        ],
        explanation:
          "Using the consistent pair (kPa, dm³, K): {{p = (nRT)/V = (0.500 * 8.31 * 300)/4.00 = 1246.5/4.00 = 311.6 ≈ 312}} kPa.",
      },
      {
        id: "s1-particulate-matter-m2-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "mole-ideal-gases",
        strategy: "Conditions for ideal gas behaviour",
        question:
          "Under which pair of conditions does a real gas behave **most closely** to an ideal gas?",
        options: [
          "High pressure and low temperature",
          "High pressure and high temperature",
          "Low pressure and low temperature",
          "Low pressure and high temperature",
        ],
        answerIndex: 3,
        hints: [
          "Ideal gas assumptions require negligible particle volume and negligible intermolecular attractions.",
          "Which pressure makes empty space huge compared to particle size, and which temperature makes kinetic energy swamp attractions?",
        ],
        explanation:
          "At **low pressure**, particles are far apart so their own volume is negligible compared with the container volume. At **high temperature**, particles have so much kinetic energy that intermolecular attractions have almost no effect.",
      },
      {
        id: "s1-particulate-matter-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "mole-ideal-gases",
        strategy: "Comparing real-gas deviations by IMF strength",
        question:
          "At 450 K and 5000 kPa, which of the following gases deviates **most** from ideal gas behaviour?",
        options: [
          "Ammonia, NH₃",
          "Helium, He",
          "Hydrogen, H₂",
          "Nitrogen, N₂",
        ],
        answerIndex: 0,
        hints: [
          "Real gases deviate more strongly when molecules are larger and attract each other more strongly.",
          "Which of these four molecules is polar and forms hydrogen bonds?",
        ],
        explanation:
          "NH₃ is a polar molecule capable of strong **hydrogen bonding**, producing significant intermolecular attractions that pull {{pV/(nRT)}} sharply below 1. He, H₂ and N₂ are small non-polar species with only weak London dispersion forces.",
      },
      {
        id: "s1-particulate-matter-m2-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "particulate-nuclear-atom",
        strategy: "Choosing a separation technique",
        question:
          "Which physical separation technique is most suitable for separating a homogeneous liquid mixture of ethanol (b.p. 78 °C) and propan-1-ol (b.p. 97 °C)?",
        options: [
          "Gravity filtration through fluted filter paper",
          "Recrystallization from hot distilled water",
          "Fractional distillation using a fractionating column",
          "Evaporation to dryness in an evaporating basin",
        ],
        answerIndex: 2,
        hints: [
          "Both ethanol and propan-1-ol are miscible volatile liquids with boiling points only 19 °C apart.",
          "Which distillation apparatus provides repeated vaporization–condensation cycles for close boiling points?",
        ],
        explanation:
          "Miscible liquids with relatively close boiling points require **fractional distillation**; the fractionating column creates a temperature gradient allowing multiple vaporization–condensation cycles so the lower-boiling ethanol distils cleanly first.",
      },
      {
        id: "s1-particulate-matter-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ionization-energy-hl",
        strategy: "Deducing group number from successive IEs",
        question:
          "The first five successive ionization energies of an element X are 578, 1817, 2745, 11 577 and 14 842 kJ mol⁻¹. Which group of the Periodic Table does element X belong to?",
        options: ["Group 2", "Group 3", "Group 14", "Group 13"],
        answerIndex: 3,
        hints: [
          "Find where the largest multiplicative jump occurs between consecutive ionization energies.",
          "3 valence electrons in a main-group (p-block) element corresponds to which IUPAC group number?",
        ],
        explanation:
          "The huge jump (4.2×) occurs between {{IE_3}} (2745) and {{IE_4}} (11 577), showing the 4th electron comes from a closer inner main shell. Element X has 3 valence electrons and belongs to **Group 13** (aluminium), NOT Group 3 (which is d-block).",
      },
      {
        id: "s1-particulate-matter-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ionization-energy-hl",
        strategy: "Single photon energy E = hf",
        question:
          "An emission line in the visible spectrum has a frequency of {{5.00 * 10^{14}}} s⁻¹. Using Planck's constant {{h = 6.63 * 10^(-34)}} J s, what is the energy of a single photon of this light?",
        options: [
          "1.33 × 10⁻⁴⁸ J",
          "3.32 × 10⁻¹⁹ J",
          "7.54 × 10⁴⁷ J",
          "3.32 × 10⁻²⁰ J",
        ],
        answerIndex: 1,
        hints: [
          "Use E = hf directly.",
          "Multiply 6.63 × 5.00 = 33.15, then combine powers of ten: 10⁻³⁴ × 10¹⁴ = 10⁻²⁰.",
        ],
        explanation:
          "{{E = hf = (6.63 * 10^(-34)) * (5.00 * 10^{14}) = 33.15 * 10^(-20) = 3.315 * 10^(-19) ≈ 3.32 * 10^(-19)}} J. Watch the standard-form shift from {{33.15 * 10^(-20)}} to {{3.32 * 10^(-19)}}!",
      },
      {
        id: "s1-particulate-matter-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ionization-energy-hl",
        strategy: "Comparing second ionization energies across Group 1 and Group 2",
        question:
          "Why is the **second** ionization energy of sodium (4562 kJ mol⁻¹) dramatically larger than the **second** ionization energy of magnesium (1451 kJ mol⁻¹)?",
        options: [
          "The second electron of Na is removed from a closer n = 2 inner shell with less shielding",
          "Sodium has a greater nuclear charge than magnesium, pulling all electrons more strongly",
          "Magnesium's second electron is paired in a 3p orbital and repelled by another electron",
          "Sodium's first electron is removed from a 2p orbital whereas magnesium loses a 3s electron",
        ],
        answerIndex: 0,
        hints: [
          "Write the configurations of Na⁺ (1s² 2s² 2p⁶) and Mg⁺ (1s² 2s² 2p⁶ 3s¹).",
          "Which main shell is each ion losing its next electron from?",
        ],
        explanation:
          "Na⁺ already has a noble-gas neon configuration (1s² 2s² 2p⁶), so removing a second electron breaks into the **closer n = 2 shell** with less inner shielding. By contrast, Mg⁺ ([Ne] 3s¹) loses a second outer n = 3 electron.",
      },
      {
        id: "s1-particulate-matter-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ionization-energy-hl",
        strategy: "Convergence limit and ground-state ionization",
        question:
          "Which spectral feature of hydrogen directly gives the **first ionization energy** of a ground-state hydrogen atom when substituted into {{E = hf}}?",
        options: [
          "The reddest line of the Balmer series (n = 3 → n = 2)",
          "The convergence limit of the Balmer series (n = ∞ → n = 2)",
          "The convergence limit of the Lyman series (n = ∞ → n = 1)",
          "The first line of the Lyman series (n = 2 → n = 1)",
        ],
        answerIndex: 2,
        hints: [
          "Ionization removes an electron from the GROUND STATE (n = 1) completely out of the atom (to n = ∞).",
          "Which emission series terminates at the ground state n = 1?",
        ],
        explanation:
          "First ionization removes the ground-state electron from {{n = 1}} to {{n = ∞}}, which has the exact same energy magnitude as the **convergence limit of the Lyman series** ({{n = ∞ → n = 1}}). The Balmer convergence limit measures only ionization starting from the excited {{n = 2}} state.",
      },
      {
        id: "s1-particulate-matter-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "mole-ideal-gases",
        strategy: "Avogadro's law for ideal gases",
        question:
          "Two identical 2.00 dm³ flasks are maintained at 298 K and 100 kPa. Flask X contains helium gas, He(g), and Flask Y contains methane gas, CH₄(g). Assuming ideal behaviour, which quantity is **identical** in both flasks?",
        options: [
          "The total mass of gas contained inside each flask",
          "The total number of gas molecules (particles) in each flask",
          "The total number of individual atoms inside each flask",
          "The density of the gas in g dm⁻³ inside each flask",
        ],
        answerIndex: 1,
        hints: [
          "Use pV = nRT to compare the amount in moles n of gas in the two flasks.",
          "Distinguish carefully between the number of molecules (n × N_A) and the number of atoms per molecule.",
        ],
        explanation:
          "Because {{p}}, {{V}} and {{T}} are identical, {{n = (pV)/(RT)}} is identical in both flasks, so both contain the exact same number of gas particles ({{N = n * N_A}}, Avogadro's law). A common trap is assuming the total number of atoms is equal — CH₄ has 5 atoms per molecule whereas He is monatomic, so Flask Y contains 5 times as many atoms (and 4 times the mass and density).",
      },
      {
        id: "s1-particulate-matter-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Finding solution volume from c = n/V",
        question:
          "What volume, in **cm³**, of 0.250 mol dm⁻³ NaOH(aq) contains exactly 0.0400 mol of dissolved NaOH?",
        options: ["10.0 cm³", "62.5 cm³", "0.160 cm³", "160 cm³"],
        answerIndex: 3,
        hints: [
          "Rearrange c = n/V to V = n/c to find the volume in dm³ first.",
          "Convert dm³ to cm³ by multiplying by 1000.",
        ],
        explanation:
          "{{V = n/c = 0.0400/0.250 = 0.160}} dm³. Multiplying by 1000 converts this to **160 cm³**. Leaving the answer as 0.160 cm³ forgets the {{dm^3 → cm^3}} conversion (off by a factor of 1000), while 10.0 cm³ comes from multiplying {{0.0400 * 0.250 * 1000}} instead of dividing.",
      },
      {
        id: "s1-particulate-matter-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Converting mass concentration to molar concentration",
        question:
          "An aqueous solution of sodium chloride, NaCl ({{M = 58.44}} g mol⁻¹), has a mass concentration of 11.69 g dm⁻³. What is its molar concentration?",
        options: [
          "0.200 mol dm⁻³",
          "5.00 mol dm⁻³",
          "0.500 mol dm⁻³",
          "683 mol dm⁻³",
        ],
        answerIndex: 0,
        hints: [
          "Recall how mass concentration ρ (g dm⁻³) relates to molar concentration c (mol dm⁻³): ρ = c × M.",
          "Divide 11.69 g dm⁻³ by 58.44 g mol⁻¹.",
        ],
        explanation:
          "Rearranging {{ρ = c * M}} gives {{c = ρ/M = 11.69/58.44 = 0.200}} mol dm⁻³. Multiplying {{11.69 * 58.44}} instead of dividing produces the unphysical distractor 683 mol dm⁻³, and inverting the division ({{58.44/11.69}}) gives 5.00 mol dm⁻³.",
      },
      {
        id: "s1-particulate-matter-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "mole-ideal-gases",
        strategy: "Linear graphical forms of ideal gas laws",
        question:
          "For a fixed amount (in moles) of an ideal gas held at constant temperature, which plot produces a **straight line passing through the origin**?",
        options: [
          "Pressure p plotted against volume V",
          "Pressure p plotted against reciprocal volume 1/V",
          "The product pV plotted against pressure p",
          "Volume V plotted against Celsius temperature t(°C)",
        ],
        answerIndex: 1,
        hints: [
          "Write Boyle's law in the form y = kx (direct proportionality through the origin).",
          "At constant T and n, pV = constant, so p = (nRT) × (1/V).",
        ],
        explanation:
          "At constant {{n}} and {{T}}, Boyle's law gives {{p = (nRT) * (1/V)}}, so plotting {{p}} against {{1/V}} yields a straight line of gradient {{nRT}} passing through the origin. Plotting {{p}} vs {{V}} gives a curve (hyperbola), {{pV}} vs {{p}} gives a horizontal line with non-zero y-intercept {{nRT}}, and {{V}} vs {{t(°C)}} intercepts the temperature axis at −273.15 °C rather than the origin.",
      },
      {
        id: "s1-particulate-matter-m2-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "particulate-nuclear-atom",
        strategy: "Retention factor R_f in paper chromatography",
        question:
          "In a paper chromatography separation of food colourings, the solvent front travels 8.0 cm above the pencil origin line while a blue dye spot travels 5.2 cm above the origin line. What is the retention factor ({{R_f}}) of the blue dye?",
        options: ["1.54", "0.35", "0.65", "2.80"],
        answerIndex: 2,
        hints: [
          "Retention factor R_f = (distance travelled by spot) / (distance travelled by solvent front).",
          "Remember that R_f can never be greater than 1!",
        ],
        explanation:
          "{{R_f = 5.2/8.0 = 0.65}} (dimensionless). Dividing solvent distance by spot distance gives 1.54, which is impossible because a solute cannot outrun the mobile phase ({{R_f <= 1}}), while 0.35 comes from wrongly using the remaining distance {{8.0 - 5.2 = 2.8}} cm in the numerator.",
      },
      {
        id: "s1-particulate-matter-m2-q21",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Empirical formula from combustion products",
        question:
          "Complete combustion of a pure hydrocarbon produces 6.60 g of CO₂ ({{M = 44.01}} g mol⁻¹) and 3.60 g of H₂O ({{M = 18.02}} g mol⁻¹). What is the empirical formula of the hydrocarbon?",
        options: ["C₃H₈", "C₃H₄", "C₂H₅", "CH₄"],
        answerIndex: 0,
        hints: [
          "Calculate moles of CO₂ (equals moles of C atoms) and moles of H₂O (multiply by 2 to get moles of H atoms).",
          "Divide both mole amounts by the smaller value and scale to the simplest whole-number ratio.",
        ],
        explanation:
          "Moles of carbon equal {{6.60/44.01 = 0.150}} mol and moles of hydrogen equal {{2 * (3.60/18.02) = 0.400}} mol. Dividing by the smaller amount gives the ratio {{C : H = 0.150 : 0.400 = 1 : 2.67 = 3 : 8}}, yielding the empirical formula **C₃H₈**. Forgetting to multiply moles of H₂O by 2 yields the distractor C₃H₄.",
      },
      {
        id: "s1-particulate-matter-m2-q22",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Ion molar concentration from salt stoichiometry",
        question:
          "A student dissolves 4.76 g of anhydrous magnesium chloride, MgCl₂ ({{M = 95.21}} g mol⁻¹), in distilled water to prepare 250.0 cm³ of solution. What is the molar concentration of **chloride ions**, `[Cl⁻]`, in this solution?",
        options: [
          "0.200 mol dm⁻³",
          "0.400 mol dm⁻³",
          "0.100 mol dm⁻³",
          "0.800 mol dm⁻³",
        ],
        answerIndex: 1,
        hints: [
          "Find moles of MgCl₂ using n = m / M, then divide by volume in dm³ (0.2500 dm³).",
          "Each mole of MgCl₂ dissociates to release 2 moles of Cl⁻ ions.",
        ],
        explanation:
          "{{n(MgCl_2) = 4.76/95.21 = 0.0500}} mol, so {{[MgCl_2] = 0.0500/0.2500 = 0.200}} mol dm⁻³. Since {{MgCl_2(aq) → Mg^{2+}(aq) + 2Cl^{-}(aq)}}, {{[Cl^-] = 2 * 0.200 = 0.400}} mol dm⁻³. Giving 0.200 mol dm⁻³ forgets the 1 : 2 stoichiometry of chloride ions.",
      },
      {
        id: "s1-particulate-matter-m2-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Molar mass from the ideal gas equation",
        question:
          "A 1.60 g sample of an unknown ideal gas occupies 1.247 dm³ at 300 K and 100.0 kPa ({{R = 8.31}} J K⁻¹ mol⁻¹). What is the molar mass of the gas to 3 significant figures?",
        options: [
          "16.0 g mol⁻¹",
          "28.0 g mol⁻¹",
          "32.0 g mol⁻¹",
          "64.0 g mol⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "With p in kPa and V in dm³, compute moles directly via n = pV / (RT).",
          "Divide the sample mass (1.60 g) by the calculated number of moles to obtain M = m / n.",
        ],
        explanation:
          "Using consistent units (kPa and dm³), {{n = (100.0 * 1.247)/(8.31 * 300) = 124.7/2493 = 0.0500}} mol. Therefore {{M = m/n = 1.60/0.0500 = 32.0}} g mol⁻¹ (consistent with O₂). Halving or doubling the result gives the distractors 16.0 and 64.0 g mol⁻¹.",
      },
      {
        id: "s1-particulate-matter-m2-q24",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "mole-ideal-gases",
        strategy: "Real gas positive deviation at high pressure",
        question:
          "At very high pressures, the compressibility ratio {{(pV)/(nRT)}} for a real gas becomes significantly **greater than 1**. Which factor primarily accounts for this positive deviation from ideal behaviour?",
        options: [
          "Intermolecular attractions pull gas molecules inward, reducing collision pressure",
          "Gas molecules dissociate into individual atoms, increasing the total moles present",
          "Average kinetic energy decreases because collisions with the container walls become inelastic",
          "The finite volume of the gas particles becomes significant relative to the container volume",
        ],
        answerIndex: 3,
        hints: [
          "Recall the two assumptions of the ideal gas model: negligible particle volume and negligible intermolecular forces.",
          "Intermolecular attractions pull pV/(nRT) BELOW 1, whereas excluded particle volume pushes it ABOVE 1.",
        ],
        explanation:
          "At very high pressures, gas particles are compressed tightly together so the **finite volume of the particles themselves** is no longer negligible compared with the container volume, leaving less free space for motion and causing {{pV/(nRT) > 1}}. Intermolecular attractions instead reduce wall collision pressure and push {{pV/(nRT) < 1}} at moderate pressures and low temperatures.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 3: HL EXTENSIONS, SPECTRA & SYNTHESIS (spread: 0:3, 1:4, 2:4, 3:4)
  // ===========================================================================
  {
    id: "s1-particulate-matter-m3",
    title: "Paper 1A · Set 3 — HL Extensions, Spectra & Integrated Problems",
    level: "HL",
    questions: [
      {
        id: "s1-particulate-matter-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "particulate-nuclear-atom",
        strategy: "Reverse relative atomic mass algebra",
        question:
          "Rubidium has a relative atomic mass of 85.47 and consists of two naturally occurring isotopes, ⁸⁵Rb and ⁸⁷Rb. What is the percentage abundance of ⁸⁵Rb?",
        options: ["23.5%", "47.0%", "53.0%", "76.5%"],
        answerIndex: 3,
        hints: [
          "Let the fraction of ⁸⁵Rb be x and ⁸⁷Rb be (1 − x), then solve 85x + 87(1 − x) = 85.47.",
          "Sanity check: 85.47 is much closer to 85 than to 87, so ⁸⁵Rb must be well over 50%.",
        ],
        explanation:
          "{{85x + 87(1 - x) = 85.47}} simplifies to {{87 - 2x = 85.47}}, giving {{2x = 1.53}} and {{x = 0.765}} → **76.5%** ⁸⁵Rb (and 23.5% ⁸⁷Rb).",
      },
      {
        id: "s1-particulate-matter-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "particulate-nuclear-atom",
        strategy: "Molecular isotopologue peaks in mass spectra",
        question:
          "Naturally occurring bromine consists of approximately 50% ⁷⁹Br and 50% ⁸¹Br. What molecular ion (Br₂⁺) peaks and relative peak-height ratio appear in the mass spectrum of gaseous Br₂?",
        options: [
          "m/z = 158 and 162 in a 1 : 1 ratio",
          "m/z = 158, 160 and 162 in a 1 : 2 : 1 ratio",
          "m/z = 158, 160 and 162 in a 1 : 1 : 1 ratio",
          "m/z = 158, 160 and 162 in a 9 : 6 : 1 ratio",
        ],
        answerIndex: 1,
        hints: [
          "List all four equally probable ordered pairs of isotopes in Br—Br: (79,79), (79,81), (81,79), (81,81).",
          "Notice two distinct pairings sum to mass 160!",
        ],
        explanation:
          "With 50/50 probabilities, the four molecular combinations are ⁷⁹Br—⁷⁹Br (158, probability 1/4), ⁷⁹Br—⁸¹Br and ⁸¹Br—⁷⁹Br (both 160, combined probability 2/4), and ⁸¹Br—⁸¹Br (162, probability 1/4), producing peaks at **158, 160, 162 in a 1 : 2 : 1 ratio**. (9 : 6 : 1 belongs to Cl₂ because ³⁵Cl : ³⁷Cl is 3 : 1.)",
      },
      {
        id: "s1-particulate-matter-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "electron-configurations",
        strategy: "Isoelectronic species vs equal electron counts",
        question:
          "Which pair of chemical species has the **exact same ground-state electron configuration**?",
        options: [
          "Cr (Z = 24) and Fe²⁺ (Z = 26)",
          "V (Z = 23) and Mn²⁺ (Z = 25)",
          "S²⁻ (Z = 16) and Ca²⁺ (Z = 20)",
          "Cu²⁺ (Z = 29) and Zn²⁺ (Z = 30)",
        ],
        answerIndex: 2,
        hints: [
          "Same total number of electrons does NOT guarantee identical orbital occupation in the 3d block!",
          "Check Cr ([Ar] 3d⁵ 4s¹) vs Fe²⁺ ([Ar] 3d⁶) carefully — then check S²⁻ and Ca²⁺.",
        ],
        explanation:
          "Both S²⁻ ({{16 + 2 = 18}} e⁻) and Ca²⁺ ({{20 - 2 = 18}} e⁻) have the exact noble-gas configuration **1s² 2s² 2p⁶ 3s² 3p⁶** ([Ar]). Although Cr and Fe²⁺ both contain 24 electrons, Cr is [Ar] 3d⁵ 4s¹ whereas Fe²⁺ is [Ar] 3d⁶; likewise V ([Ar] 3d³ 4s²) differs from Mn²⁺ ([Ar] 3d⁵).",
      },
      {
        id: "s1-particulate-matter-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "electron-configurations",
        strategy: "Comparing ΔE and wavelength across hydrogen series",
        question:
          "Which electronic transition in a hydrogen atom emits a photon with the **shortest wavelength**?",
        options: [
          "n = 2 → n = 1",
          "n = 6 → n = 2",
          "n = 4 → n = 2",
          "n = 5 → n = 3",
        ],
        answerIndex: 0,
        hints: [
          "Shortest wavelength corresponds to the LARGEST energy change ΔE = hc/λ.",
          "Remember that the energy gap between n = 1 and n = 2 alone is larger than the entire gap from n = 2 to n = ∞!",
        ],
        explanation:
          "Shortest wavelength means highest photon energy ({{ΔE = hc/λ}}). Because energy levels converge steeply as {{n}} rises, the Lyman transition {{n = 2 → n = 1}} releases 75% of hydrogen's ionization energy (UV photon) — over three times the energy of {{n = 6 → n = 2}} (visible violet).",
      },
      {
        id: "s1-particulate-matter-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ionization-energy-hl",
        strategy: "Converting wavelength to molar photon energy",
        question:
          "What is the energy, in kJ mol⁻¹ (to 3 significant figures), of photons with wavelength 400 nm? (Use {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, {{N_A = 6.02 * 10^{23}}} mol⁻¹.)",
        options: [
          "4.97 × 10⁻¹⁹ kJ mol⁻¹",
          "150 kJ mol⁻¹",
          "299 kJ mol⁻¹",
          "2.99 × 10⁵ kJ mol⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "Convert 400 nm to metres (4.00 × 10⁻⁷ m) and compute E = hc/λ in joules per photon.",
          "Multiply by N_A to convert to J mol⁻¹, then divide by 1000 to convert to kJ mol⁻¹.",
        ],
        explanation:
          "{{E_{photon} = (6.63 * 10^(-34) * 3.00 * 10^8)/(4.00 * 10^(-7)) = 4.973 * 10^(-19)}} J. Per mole: {{4.973 * 10^(-19) * 6.02 * 10^{23} = 2.993 * 10^5}} J mol⁻¹ = **299 kJ mol⁻¹**. Forgetting to divide by 1000 gives {{2.99 * 10^5}}.",
      },
      {
        id: "s1-particulate-matter-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ionization-energy-hl",
        strategy: "Inverse convergence-limit calculation (IE₁ → λ)",
        question:
          "The first ionization energy of lithium is 520 kJ mol⁻¹. What is the maximum wavelength of light (in nm, to 3 significant figures) capable of ionizing a gaseous ground-state lithium atom? (Use {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, {{N_A = 6.02 * 10^{23}}} mol⁻¹.)",
        options: ["461 nm", "115 nm", "312 nm", "230 nm"],
        answerIndex: 3,
        hints: [
          "Convert 520 kJ mol⁻¹ into joules for ONE atom: E = (520 × 1000) / (6.02 × 10²³).",
          "Rearrange E = hc/λ to λ = hc/E, then convert metres to nm (× 10⁹).",
        ],
        explanation:
          "Energy per atom: {{E = (5.20 * 10^5)/(6.02 * 10^{23}) = 8.638 * 10^(-19)}} J. Wavelength: {{λ = (hc)/E = (6.63 * 10^(-34) * 3.00 * 10^8)/(8.638 * 10^(-19)) = 2.303 * 10^(-7)}} m = **230 nm** (ultraviolet).",
      },
      {
        id: "s1-particulate-matter-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "ionization-energy-hl",
        strategy: "Period 3 ionization energy anomalies",
        question:
          "Which sequence arranges the four Period 3 elements Mg, Al, P and S in order of **increasing** first ionization energy (lowest first)?",
        options: [
          "Mg < Al < P < S",
          "Al < Mg < S < P",
          "Al < Mg < P < S",
          "Mg < Al < S < P",
        ],
        answerIndex: 1,
        hints: [
          "Across Period 3, first IE generally rises, EXCEPT for the two classic dips at Group 2 → 13 and Group 15 → 16.",
          "Apply both dips: Al dips below Mg (3p vs 3s), and S dips below P (paired 3p⁴ repulsion).",
        ],
        explanation:
          "Al (578 kJ mol⁻¹) is lower than Mg (738 kJ mol⁻¹) because its outer electron sits in the higher-energy 3p sublevel. S (1000 kJ mol⁻¹) is lower than P (1012 kJ mol⁻¹) due to electron-pair repulsion in a doubly occupied 3p orbital. Thus **Al < Mg < S < P**.",
      },
      {
        id: "s1-particulate-matter-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ionization-energy-hl",
        strategy: "Valence configuration from successive IEs",
        question:
          "The first six successive ionization energies of a Period 3 element Q are 1012, 1907, 2914, 4964, 6274 and 21 267 kJ mol⁻¹. What is the valence-shell electron configuration of a ground-state atom of Q?",
        options: [
          "3s² 3p³",
          "3s² 3p⁴",
          "3s² 3p²",
          "2s² 2p³",
        ],
        answerIndex: 0,
        hints: [
          "Identify where the big jump into an inner main shell occurs: between IE₅ (6274) and IE₆ (21 267).",
          "5 valence electrons in Period 3 (n = 3) fills 3s² and how many 3p electrons?",
        ],
        explanation:
          "The huge jump (3.4×) between {{IE_5}} and {{IE_6}} shows Q has **5 valence electrons** (Group 15). Since Q is in Period 3 (phosphorus), its valence-shell configuration is **3s² 3p³**.",
      },
      {
        id: "s1-particulate-matter-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ionization-energy-hl",
        strategy: "Subshell steps inside successive ionization graphs",
        question:
          "In a plot of {{log_{10}(IE)}} against ionization number for aluminium (1s² 2s² 2p⁶ 3s² 3p¹), there is a massive jump between {{IE_3}} and {{IE_4}} AND a noticeable smaller step between {{IE_1}} and {{IE_2}}. What causes the smaller step between {{IE_1}} and {{IE_2}}?",
        options: [
          "The second electron is removed from the closer n = 2 main shell with much less shielding",
          "The second electron is paired in a 3p orbital and repels the remaining valence electrons",
          "The nuclear charge of aluminium increases by one unit after the first electron is lost",
          "The first electron is lost from the 3p sublevel whereas the second is lost from the lower-energy 3s sublevel",
        ],
        answerIndex: 3,
        hints: [
          "Which specific sublevel holds the 1st electron removed from Al, and which sublevel holds the 2nd?",
          "Does moving from 3p to 3s change the main shell n = 3?",
        ],
        explanation:
          "For Al (3s² 3p¹), {{IE_1}} removes the single higher-energy 3p electron, whereas {{IE_2}} must remove an electron from the closer, lower-energy **3s** sublevel within the same {{n = 3}} shell — producing a distinct subshell step smaller than the main-shell jump into {{n = 2}} at {{IE_4}}.",
      },
      {
        id: "s1-particulate-matter-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Ion concentration in aqueous ionic solutions",
        question:
          "A student dissolves 0.150 mol of iron(III) chloride, FeCl₃, in distilled water to produce 300.0 cm³ of solution. What is the molar concentration of **chloride ions, Cl⁻(aq)**, in this solution?",
        options: [
          "0.500 mol dm⁻³",
          "1.50 mol dm⁻³",
          "0.450 mol dm⁻³",
          "3.00 mol dm⁻³",
        ],
        answerIndex: 1,
        hints: [
          "First find the concentration of FeCl₃: c = n/V with V = 0.3000 dm³.",
          "Each mole of FeCl₃ dissociates completely to release 3 moles of Cl⁻ ions.",
        ],
        explanation:
          "{{[FeCl_3] = 0.150/0.3000 = 0.500}} mol dm⁻³. Because {{FeCl_3(s) → Fe^{3+}(aq) + 3Cl^{-}(aq)}}, {{[Cl^-] = 3 * 0.500 = 1.50}} mol dm⁻³. Forgetting the 3× stoichiometry gives 0.500 mol dm⁻³.",
      },
      {
        id: "s1-particulate-matter-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "mole-ideal-gases",
        strategy: "Combustion analysis empirical formula",
        question:
          "Complete combustion of a gaseous hydrocarbon produces 0.400 mol of CO₂ and 0.500 mol of H₂O. What is the empirical formula of the hydrocarbon?",
        options: ["C₄H₅", "CH₂", "C₂H₅", "C₄H₁₀"],
        answerIndex: 2,
        hints: [
          "Each CO₂ molecule contains 1 C atom, whereas each H₂O molecule contains TWO H atoms!",
          "Find the mole ratio of carbon to hydrogen and simplify to the smallest whole numbers.",
        ],
        explanation:
          "There are {{0.400}} mol of carbon atoms and {{2 * 0.500 = 1.000}} mol of hydrogen atoms. The ratio {{0.400 : 1.000 = 1 : 2.5 = 2 : 5}}, giving empirical formula **C₂H₅** (note that C₄H₁₀ is not simplified to the empirical ratio, and C₄H₅ forgets the factor of 2 in H₂O).",
      },
      {
        id: "s1-particulate-matter-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Molar mass from gas density at STP",
        question:
          "An unknown ideal gas has a density of 1.94 g dm⁻³ at IB STP (273 K, 100 kPa; {{V_m = 22.7}} dm³ mol⁻¹). What is its molar mass to 3 significant figures?",
        options: ["11.7 g mol⁻¹", "44.0 g mol⁻¹", "43.5 g mol⁻¹", "22.0 g mol⁻¹"],
        answerIndex: 1,
        hints: [
          "One mole of any ideal gas at STP occupies 22.7 dm³.",
          "Multiply the mass of 1 dm³ (density) by 22.7 dm³ mol⁻¹ to obtain the mass of 1 mole!",
        ],
        explanation:
          "{{M = ρ * V_m = 1.94 * 22.7 = 44.04 ≈ 44.0}} g mol⁻¹ (consistent with CO₂ or N₂O). Using 22.4 dm³ mol⁻¹ gives the wrong value 43.5 g mol⁻¹.",
      },
      {
        id: "s1-particulate-matter-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "mole-ideal-gases",
        strategy: "Interpreting compressibility factor pV/(nRT) curves",
        question:
          "At 350 K, the ratio {{(pV)/(nRT)}} for real CO₂ gas first drops below 1.0 at moderate pressures and then climbs steeply above 1.0 at very high pressures. What causes these two opposing deviations?",
        options: [
          "Intermolecular attractions dominate at moderate pressure; finite molecular volume dominates at very high pressure",
          "Finite molecular volume dominates at moderate pressure; intermolecular attractions dominate at very high pressure",
          "CO₂ molecules dissociate into atoms at moderate pressure and recombine into dimers at very high pressure",
          "Average kinetic energy drops at moderate pressure and increases sharply above ideal values at very high pressure",
        ],
        answerIndex: 0,
        hints: [
          "Attractions between molecules pull them slightly back from the container walls, reducing measured p.",
          "At extreme compression, molecules occupy a significant fraction of V, making the gas harder to compress.",
        ],
        explanation:
          "At moderate pressures, **intermolecular attractions** pull approaching molecules inward, lowering wall collision pressure so {{pV/(nRT) < 1}}. At very high pressures, the **finite volume of the molecules** leaves less free volume, making the gas less compressible so {{pV/(nRT) > 1}}.",
      },
      {
        id: "s1-particulate-matter-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ionization-energy-hl",
        strategy: "Scaling convergence limit frequency to molar IE",
        question:
          "The Lyman convergence-limit frequency of the one-electron ion He⁺ is exactly four times that of hydrogen ({{f_{H} = 3.29 * 10^{15}}} s⁻¹). Using {{h = 6.63 * 10^(-34)}} J s and {{N_A = 6.02 * 10^{23}}} mol⁻¹, what is the second ionization energy of helium ({{He^{+}(g) → He^{2+}(g) + e^{-}}}) to 3 significant figures?",
        options: [
          "1310 kJ mol⁻¹",
          "2630 kJ mol⁻¹",
          "3940 kJ mol⁻¹",
          "5250 kJ mol⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Calculate f(He⁺) = 4 × 3.29 × 10¹⁵ = 1.316 × 10¹⁶ s⁻¹.",
          "Compute IE₂ = (h × f × N_A) / 1000 (or simply multiply H's IE₁ ≈ 1313 kJ mol⁻¹ by 4).",
        ],
        explanation:
          "Since {{IE ∝ f_{limit}}}, quadrupling the convergence frequency quadruples the ionization energy: {{IE_2(He) = 4 * (6.63 * 10^(-34) * 3.29 * 10^{15} * 6.02 * 10^{23})/1000 = 5252 ≈ 5250}} kJ mol⁻¹ (matching the accepted literature value 5251 kJ mol⁻¹!).",
      },
      {
        id: "s1-particulate-matter-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "mole-ideal-gases",
        strategy: "Water of crystallization stoichiometry",
        question:
          "A 5.00 g sample of hydrated magnesium sulfate, MgSO₄·xH₂O, is heated to constant mass, leaving 2.44 g of anhydrous MgSO₄ ({{M(MgSO_4) = 120.38}} g mol⁻¹, {{M(H_2O) = 18.02}} g mol⁻¹). What is the integer value of {{x}}?",
        options: ["5", "6", "7", "8"],
        answerIndex: 2,
        hints: [
          "Find the mass of water lost: m(H₂O) = 5.00 − 2.44 = 2.56 g.",
          "Convert both 2.44 g MgSO₄ and 2.56 g H₂O to moles, then compute the ratio n(H₂O) / n(MgSO₄).",
        ],
        explanation:
          "{{n(MgSO_4) = 2.44/120.38 = 0.02027}} mol and {{n(H_2O) = (5.00 - 2.44)/18.02 = 2.56/18.02 = 0.1421}} mol. Dividing gives {{x = 0.1421/0.02027 = 7.01 ≈ 7}} (Epsom salt, MgSO₄·7H₂O).",
      },
      {
        id: "s1-particulate-matter-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ionization-energy-hl",
        strategy: "Comparing second ionization energies across Period 2",
        question:
          "Among the four Period 2 elements Li, Be, B and C, which element has the **largest second ionization energy** ({{IE_2}})?",
        options: ["Lithium, Li", "Beryllium, Be", "Boron, B", "Carbon, C"],
        answerIndex: 0,
        hints: [
          "Write the electron configurations of the 1+ ions: Li⁺, Be⁺, B⁺ and C⁺.",
          "Which 1+ ion must lose an electron from the inner n = 1 shell rather than the n = 2 shell?",
        ],
        explanation:
          "After losing its single valence 2s¹ electron, **Li⁺** has the closed helium configuration 1s². Removing a second electron breaks directly into the very close, unshielded {{n = 1}} main shell, making {{IE_2(Li)}} dramatically larger than that of Be⁺ (2s¹), B⁺ (2s²) or C⁺ (2s² 2p¹), all of which still lose outer {{n = 2}} electrons. Choosing carbon wrongly applies the *first* ionization energy trend instead of checking the 1+ ion shells.",
      },
      {
        id: "s1-particulate-matter-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ionization-energy-hl",
        strategy: "Deducing compound formula from successive IEs",
        question:
          "The first five successive ionization energies of a Period 3 element M are 738, 1451, 7733, 10 543 and 13 630 kJ mol⁻¹. What is the empirical formula of the chloride formed by element M?",
        options: ["MCl", "MCl₃", "MCl₄", "MCl₂"],
        answerIndex: 3,
        hints: [
          "Identify where the largest jump occurs to determine how many valence electrons M possesses.",
          "If M loses all its valence electrons to form a stable cation, what charge does M acquire when combining with Cl⁻?",
        ],
        explanation:
          "The huge jump (5.3×) occurs between {{IE_2}} (1451) and {{IE_3}} (7733), proving M has **2 valence electrons** (Group 2, magnesium). Element M forms {{M^{2+}}} cations and therefore combines with Cl⁻ ions in a 1 : 2 ratio to give **MCl₂**. Choosing MCl₃ mistakenly counts the jump position (3rd ionization) instead of the number of electrons removed *before* the jump.",
      },
      {
        id: "s1-particulate-matter-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ionization-energy-hl",
        strategy: "Threshold wavelength for atomic ionization",
        question:
          "The ionization convergence limit of gaseous sodium atoms corresponds to a wavelength of 241 nm. Which electromagnetic radiation is capable of ionizing a ground-state gaseous sodium atom?",
        options: [
          "Ultraviolet radiation of wavelength 290 nm",
          "Ultraviolet radiation of wavelength 210 nm",
          "Blue visible light of wavelength 486 nm",
          "Yellow visible light of wavelength 589 nm",
        ],
        answerIndex: 1,
        hints: [
          "How does photon energy E = hc/λ depend on wavelength λ?",
          "To supply MORE energy than the threshold IE₁, must the incident wavelength be shorter or longer than 241 nm?",
        ],
        explanation:
          "Because {{E = (hc)/λ}} is **inversely** proportional to wavelength, a photon can ionize sodium only if its wavelength is equal to or **shorter** than 241 nm. Therefore **210 nm** photons have energy greater than {{IE_1(Na)}} and cause ionization. Selecting 290 nm falls into the classic trap of thinking a larger numerical wavelength means greater photon energy.",
      },
      {
        id: "s1-particulate-matter-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Common-ion concentration when mixing two ionic solutions",
        question:
          "A student mixes 100.0 cm³ of 0.200 mol dm⁻³ NaCl(aq) with 100.0 cm³ of 0.300 mol dm⁻³ MgCl₂(aq). Assuming volumes are additive, what is the final molar concentration of **chloride ions, Cl⁻(aq)**, in the mixture?",
        options: [
          "0.400 mol dm⁻³",
          "0.250 mol dm⁻³",
          "0.500 mol dm⁻³",
          "0.800 mol dm⁻³",
        ],
        answerIndex: 0,
        hints: [
          "Calculate the moles of Cl⁻ contributed by each solution separately (note that 1 mol MgCl₂ releases 2 mol Cl⁻!).",
          "Divide the total moles of Cl⁻ by the combined total volume (0.2000 dm³).",
        ],
        explanation:
          "NaCl supplies {{0.1000 * 0.200 * 1 = 0.0200}} mol Cl⁻ and MgCl₂ supplies {{0.1000 * 0.300 * 2 = 0.0600}} mol Cl⁻, giving {{0.0800}} mol Cl⁻ in {{0.2000}} dm³ total volume: {{[Cl^-] = 0.0800/0.2000 = 0.400}} mol dm⁻³. Getting 0.250 mol dm⁻³ forgets the 2 Cl⁻ ions per MgCl₂ formula unit, while 0.800 mol dm⁻³ forgets to add the two volumes together.",
      },
      {
        id: "s1-particulate-matter-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "mole-ideal-gases",
        strategy: "Combining ideal gas molar mass with empirical formula",
        question:
          "A gaseous oxide of nitrogen has empirical formula NO₂ ({{M_{emp} = 46.01}} g mol⁻¹). A 1.84 g sample of the gas occupies 500.0 cm³ at 300 K and 100 kPa ({{R = 8.31}} J K⁻¹ mol⁻¹). What is its molecular formula?",
        options: ["NO₂", "N₂O₂", "N₂O₄", "N₃O₆"],
        answerIndex: 2,
        hints: [
          "Convert 500.0 cm³ to 0.5000 dm³ and calculate M = (mRT)/(pV) using consistent units (kPa, dm³, K).",
          "Divide the calculated molar mass M by M_emp (46.01 g mol⁻¹) to obtain the integer multiplier k.",
        ],
        explanation:
          "Using {{V = 0.5000}} dm³: {{M = (mRT)/(pV) = (1.84 * 8.31 * 300)/(100 * 0.5000) = 4587.1/50.0 = 91.7}} g mol⁻¹. Dividing by {{M_{emp} = 46.01}} gives {{k = 91.7/46.01 = 1.99 ≈ 2}}, so the molecular formula is **N₂O₄**. Choosing N₂O₂ wrongly multiplies only nitrogen by 2 instead of scaling every subscript in NO₂.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 4: MATTER, MASS SPECTROMETRY & ELECTRONIC STRUCTURE (5×0, 5×1, 5×2, 5×3)
  // ===========================================================================
  {
    id: "s1-particulate-matter-m4",
    title: "MCQ Paper 4 — Matter, Mass Spectrometry & Electronic Structure",
    level: "SL",
    questions: [
      {
        id: "s1-particulate-matter-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "particulate-nuclear-atom",
        strategy: "Identifying homogeneous mixtures",
        question:
          "Which of the following samples is correctly classified as a **homogeneous mixture**?",
        options: [
          "A polished block of granite displaying dark mica and pale quartz crystals",
          "A clear filtered aqueous solution of copper(II) sulfate in distilled water",
          "A suspension of insoluble calcium carbonate chalk stirred into cold water",
          "A freshly shaken dressing of liquid olive oil and aqueous vinegar",
        ],
        answerIndex: 1,
        hints: [
          "A homogeneous mixture has uniform composition and only one visible phase throughout.",
          "Eliminate any sample showing visible solid grains, suspended particles, or separate liquid layers.",
        ],
        explanation:
          "Filtered aqueous copper(II) sulfate has uniform composition and a single liquid phase throughout, making it a **homogeneous mixture**. Granite, chalk in water, and oil-and-vinegar all have non-uniform composition with visible phase boundaries, so they are heterogeneous mixtures (a common error is thinking a coloured solution must be heterogeneous).",
      },
      {
        id: "s1-particulate-matter-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "particulate-nuclear-atom",
        strategy: "Compounds vs mixtures",
        question:
          "How does pure crystalline sodium chloride (NaCl) differ fundamentally from a physical mixture of its constituent elements?",
        options: [
          "Its components can be separated back into sodium and chlorine by simple filtration",
          "Its composition varies smoothly depending on the mass of chlorine gas initially supplied",
          "It retains the shiny metallic conductivity of sodium alongside the yellow-green colour of chlorine",
          "Its elements are chemically bonded in a fixed stoichiometric ratio with entirely distinct properties",
        ],
        answerIndex: 3,
        hints: [
          "Compare fixed stoichiometric composition vs variable proportions.",
          "Do compounds keep the physical and chemical properties of their constituent elements?",
        ],
        explanation:
          "In a **compound** like NaCl, elements are chemically bonded in a fixed stoichiometric ratio (1 : 1) and exhibit properties completely different from reactive sodium metal and toxic chlorine gas, with a sharp melting point. Claiming components retain their original properties or can be separated physically describes a *mixture*, not a compound.",
      },
      {
        id: "s1-particulate-matter-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "particulate-nuclear-atom",
        strategy: "Kinetic molecular theory during sublimation",
        question:
          "When solid dry ice, CO₂(s), sublimes directly into CO₂(g) at room temperature and pressure, how do the spacing and motion of its molecules change?",
        options: [
          "Molecules separate enormously and move rapidly and randomly instead of vibrating in fixed positions",
          "Molecules remain closely packed together while beginning to slide slowly past one another",
          "Covalent bonds inside CO₂ break apart so individual carbon and oxygen atoms diffuse freely",
          "Molecules shrink in physical diameter while moving in fixed circular paths inside the container",
        ],
        answerIndex: 0,
        hints: [
          "Sublimation is the direct phase change from solid to gas (skipping the liquid phase).",
          "Does a physical state change break intramolecular covalent bonds or only overcome intermolecular attractions?",
        ],
        explanation:
          "In a solid, CO₂ molecules vibrate about fixed lattice positions; in a gas, intermolecular attractions are overcome so intact molecules are separated by huge spaces and move rapidly and randomly. Staying closely packed while sliding describes melting to a *liquid*, and breaking C=O covalent bonds confuses a physical change of state with chemical decomposition.",
      },
      {
        id: "s1-particulate-matter-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "particulate-nuclear-atom",
        strategy: "Average kinetic energy vs molar mass at fixed temperature",
        question:
          "Four sealed flasks contain separate pure samples of H₂(g), He(g), N₂(g) and CO₂(g), all maintained at exactly 298 K. Which statement accurately compares the gas molecules?",
        options: [
          "CO₂ molecules have the highest average kinetic energy because they have the largest molar mass",
          "H₂ molecules have the highest average kinetic energy because they move at the greatest speed",
          "All four gases have the same average kinetic energy, while H₂ molecules have the highest average speed",
          "All four gases have identical average speeds because they are held at the same absolute temperature",
        ],
        answerIndex: 2,
        hints: [
          "What single macroscopic variable determines the average kinetic energy of gas particles?",
          "If two gases share the same average kinetic energy (½mv²), which one must move faster: the lighter or heavier molecule?",
        ],
        explanation:
          "Average particle kinetic energy depends **only on absolute temperature** (in kelvin), so all four gases at 298 K have identical average kinetic energy. Because {{KE = (1/2)mv^2}}, the lightest molecule (H₂, {{M = 2.02}} g mol⁻¹) moves fastest on average to match the kinetic energy of heavier CO₂ ({{44.01}} g mol⁻¹). Assuming heavier CO₂ has higher kinetic energy is a classic kinetic-theory misconception.",
      },
      {
        id: "s1-particulate-matter-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "particulate-nuclear-atom",
        strategy: "Simple distillation for volatile solvent and non-volatile solute",
        question:
          "Which separation technique is most appropriate for obtaining **pure liquid water** from a sample of seawater, and what physical property does it exploit?",
        options: [
          "Simple distillation, exploiting the large boiling-point difference between water and dissolved salts",
          "Gravity filtration, exploiting the smaller molecular size of water compared with dissolved sodium ions",
          "Paper chromatography, exploiting the stronger affinity of sodium chloride for the mobile liquid phase",
          "Evaporation to dryness in an open basin, exploiting the higher volatility of dissolved ionic salts",
        ],
        answerIndex: 0,
        hints: [
          "To collect pure LIQUID water, you must both vaporize the water and condense the vapour into a clean receiver.",
          "Dissolved Na⁺ and Cl⁻ ions pass straight through filter paper — why can't filtration separate them?",
        ],
        explanation:
          "**Simple distillation** vaporizes volatile water boiling at 100 °C away from non-volatile dissolved salts (NaCl, for example, melts at 801 °C and boils far higher still) and condenses the steam back to pure liquid water. Evaporation in an open basin loses the water vapour to the air (recovering only the salt), while filtration fails because dissolved ions pass effortlessly through filter paper.",
      },
      {
        id: "s1-particulate-matter-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "particulate-nuclear-atom",
        strategy: "Proportionality of average kinetic energy to kelvin temperature",
        question:
          "A sealed sample of neon gas at 27 °C is heated until the average kinetic energy of its atoms exactly doubles. Using {{T(K) = t(°C) + 273}}, what is the final Celsius temperature of the gas?",
        options: ["54 °C", "150 °C", "600 °C", "327 °C"],
        answerIndex: 3,
        hints: [
          "Average kinetic energy is proportional to ABSOLUTE temperature in kelvin, never Celsius!",
          "Convert 27 °C to kelvin (300 K), double it, and convert the result back to °C.",
        ],
        explanation:
          "Converting to kelvin gives {{T_1 = 27 + 273 = 300}} K. Doubling the average kinetic energy requires doubling absolute temperature to {{T_2 = 600}} K, which equals {{600 - 273 = 327}} °C. Doubling the Celsius value directly to 54 °C is the classic absolute-temperature trap, and forgetting to convert 600 K back to Celsius gives 600 °C.",
      },
      {
        id: "s1-particulate-matter-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "particulate-nuclear-atom",
        strategy: "Subatomic particle masses, charges and locations",
        question:
          "Which statement accurately describes the subatomic particles in a single neutral fluorine atom, **¹⁹₉F**?",
        options: [
          "9 protons and 19 neutrons sit in the nucleus, while 9 electrons of relative mass 1 orbit outside",
          "9 protons and 10 neutrons each of relative mass 1 sit in the nucleus, while 9 electrons of relative mass ≈ 1/1836 occupy shells outside",
          "10 protons and 9 neutrons sit in the nucleus, while 10 negatively charged electrons occupy outer shells",
          "9 protons and 9 neutrons sit in the nucleus, while 10 electrons of relative charge 0 occupy outer shells",
        ],
        answerIndex: 1,
        hints: [
          "Find protons (Z), neutrons (A − Z), and electrons (Z for a neutral atom).",
          "Recall the relative masses: proton = 1, neutron = 1, electron = 1/1836 (≈ 0.0005).",
        ],
        explanation:
          "For neutral **¹⁹₉F**, {{Z = 9}} protons, {{A - Z = 19 - 9 = 10}} neutrons (both relative mass 1 in the dense nucleus), and 9 electrons (relative mass {{1/1836}}, charge −1) in energy levels outside. Treating mass number 19 as the neutron count instead of protons + neutrons is a common slip.",
      },
      {
        id: "s1-particulate-matter-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "particulate-nuclear-atom",
        strategy: "Identifying isotopes from subatomic particle counts",
        question:
          "Four species have the following subatomic compositions: **W** (15 p, 16 n, 15 e), **X** (16 p, 16 n, 16 e), **Y** (15 p, 17 n, 15 e), and **Z** (17 p, 18 n, 18 e). Which pair represents **isotopes of the same element**?",
        options: ["W and X", "X and Z", "W and Y", "Y and Z"],
        answerIndex: 2,
        hints: [
          "What defines two atoms as isotopes of the same element?",
          "Check which pair has the EXACT SAME number of protons (Z) but DIFFERENT numbers of neutrons.",
        ],
        explanation:
          "Isotopes are atoms of the same element (identical atomic number {{Z}}) with different numbers of neutrons. Both **W** (³¹₁₅P) and **Y** (³²₁₅P) have 15 protons (phosphorus) but 16 vs 17 neutrons. Pairing W and X wrongly matches equal neutron counts (isotones) rather than equal proton counts.",
      },
      {
        id: "s1-particulate-matter-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "particulate-nuclear-atom",
        strategy: "Operating principle of a mass spectrometer",
        question:
          "Inside a mass spectrometer, why must gaseous atoms of an element be ionized into gaseous cations ({{X^+}}) before entering the separation stage?",
        options: [
          "Neutral atoms decompose into individual protons and neutrons when heated in a vacuum",
          "Ionization converts all isotopes into identical nuclear masses so peak heights can be compared",
          "Adding extra electrons makes lighter isotopes heavier than carbon-12 reference atoms",
          "Only charged ions can be accelerated and separated according to their mass-to-charge ratio (m/z)",
        ],
        answerIndex: 3,
        hints: [
          "Electric and magnetic fields exert forces on charged particles — what happens to an uncharged neutral atom?",
          "What quantity appears on the horizontal axis of every mass spectrum?",
        ],
        explanation:
          "A mass spectrometer vaporizes a sample, ionizes atoms to cations (typically {{X^+}}), and separates them by their **mass-to-charge ratio ({{m/z}})** using electric/magnetic fields, which cannot accelerate or deflect neutral atoms. Ionization removes electrons (never alters nuclear mass or splits nuclei).",
      },
      {
        id: "s1-particulate-matter-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "particulate-nuclear-atom",
        strategy: "Finding an unknown isotope mass number from A_r",
        question:
          "A metal element E consists of two naturally occurring isotopes: 70.0% of ⁵⁴E and 30.0% of a heavier isotope ᴬE. Given that the relative atomic mass of E is 54.60, what is the mass number **A** of the heavier isotope?",
        options: ["56", "55", "57", "58"],
        answerIndex: 0,
        hints: [
          "Set up the weighted average equation: (54 × 70.0 + A × 30.0) / 100 = 54.60.",
          "Solve 37.80 + 0.30A = 54.60 for A.",
        ],
        explanation:
          "Writing {{0.700 * 54 + 0.300A = 54.60}} gives {{37.80 + 0.300A = 54.60}}, so {{0.300A = 16.80}} and {{A = 56}}. Picking 55 forgets that the heavier isotope accounts for only 30% of the sample (so {{A}} must lie further above 54.60 than 54 lies below it).",
      },
      {
        id: "s1-particulate-matter-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "electron-configurations",
        strategy: "Ordering the electromagnetic spectrum by photon energy",
        question:
          "Which sequence arranges regions of the electromagnetic spectrum in order of **increasing photon energy** (lowest energy first)?",
        options: [
          "Ultraviolet < Visible < Infrared < Radio",
          "Radio < Visible < Infrared < Ultraviolet",
          "Radio < Infrared < Visible < Ultraviolet",
          "Infrared < Radio < Ultraviolet < Visible",
        ],
        answerIndex: 2,
        hints: [
          "Higher frequency and shorter wavelength correspond to higher photon energy.",
          "Recall the full energy order: Gamma > X-ray > UV > Visible > IR > Microwave > Radio.",
        ],
        explanation:
          "Photon energy increases with frequency (and decreases with wavelength): **Radio < Microwave < Infrared < Visible < Ultraviolet < X-ray < Gamma**. Reversing the sequence gives decreasing energy (increasing wavelength) — always check whether the question asks for increasing energy or increasing wavelength.",
      },
      {
        id: "s1-particulate-matter-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "electron-configurations",
        strategy: "Line absorption vs line emission spectra",
        question:
          "How does the atomic **absorption** spectrum of cool hydrogen gas compare with the atomic **emission** spectrum of excited hydrogen gas?",
        options: [
          "Absorption produces bright lines on a dark background at longer wavelengths than emission",
          "Absorption produces dark lines on a continuous background at the exact same wavelengths as bright emission lines",
          "Absorption produces a smooth continuous rainbow with no missing wavelengths at any frequency",
          "Absorption produces dark lines only in the infrared region because atoms cannot absorb visible photons",
        ],
        answerIndex: 1,
        hints: [
          "What happens to white light passing through cool hydrogen atoms when photons match exact ΔE gaps?",
          "Compare the energy gap ΔE for jumping up (n₁ → n₂) vs falling down (n₂ → n₁).",
        ],
        explanation:
          "Because the energy gap {{ΔE}} between any two quantized levels is identical whether an electron jumps up or falls down, an **absorption spectrum** shows dark lines on a continuous background at the **exact same wavelengths** where bright lines appear in the emission spectrum. Thinking emission and absorption appear at different wavelengths is a frequent misconception.",
      },
      {
        id: "s1-particulate-matter-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "electron-configurations",
        strategy: "Wave equation c = fλ with nm conversion",
        question:
          "The violet line of the hydrogen Balmer series has a wavelength of 410 nm. Using {{c = 3.00 * 10^8}} m s⁻¹, what is the frequency of this radiation to 3 significant figures?",
        options: [
          "7.32 × 10¹⁴ s⁻¹",
          "7.32 × 10⁵ s⁻¹",
          "1.23 × 10² s⁻¹",
          "1.37 × 10⁻¹⁵ s⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Convert 410 nm to metres first: 410 × 10⁻⁹ m = 4.10 × 10⁻⁷ m.",
          "Rearrange c = fλ to f = c/λ.",
        ],
        explanation:
          "Converting to metres gives {{λ = 410 * 10^(-9)}} m, so {{f = c/λ = (3.00 * 10^8)/(4.10 * 10^(-7)) = 7.32 * 10^{14}}} s⁻¹. Forgetting the {{10^(-9)}} nanometre conversion produces {{7.32 * 10^5}} s⁻¹, while dividing {{λ/c}} gives the reciprocal {{1.37 * 10^{-15}}} s⁻¹.",
      },
      {
        id: "s1-particulate-matter-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "electron-configurations",
        strategy: "Comparing energy, frequency and wavelength of Balmer lines",
        question:
          "In the visible Balmer series of hydrogen, red light (656 nm) arises from {{n = 3 → n = 2}} whereas blue light (434 nm) arises from {{n = 5 → n = 2}}. Which statement correctly compares these two transitions?",
        options: [
          "The n = 3 → n = 2 transition releases more energy and emits photons of higher frequency",
          "Both transitions release the same photon energy because both terminate on the n = 2 level",
          "The n = 5 → n = 2 transition emits photons of longer wavelength and lower frequency",
          "The n = 5 → n = 2 transition releases more energy and emits photons of higher frequency",
        ],
        answerIndex: 3,
        hints: [
          "Compare the starting levels (n = 5 vs n = 3) for drops ending at the same shell n = 2.",
          "Shorter wavelength (434 nm vs 656 nm) corresponds to higher or lower photon energy?",
        ],
        explanation:
          "Falling from {{n = 5}} to {{n = 2}} crosses a larger energy gap {{ΔE}} than falling from {{n = 3}} to {{n = 2}}, emitting a **higher-frequency, shorter-wavelength** blue photon (434 nm vs 656 nm). Assuming the larger wavelength number (656 nm) means higher energy reverses the inverse relation between wavelength and energy.",
      },
      {
        id: "s1-particulate-matter-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "State",
        guideRef: "electron-configurations",
        strategy: "Counting sublevels and orbitals in main shell n",
        question:
          "How many **sublevels** and how many **individual atomic orbitals** exist in the {{n = 4}} main energy level?",
        options: [
          "4 sublevels and 32 individual orbitals",
          "3 sublevels and 9 individual orbitals",
          "4 sublevels and 16 individual orbitals",
          "16 sublevels and 32 individual orbitals",
        ],
        answerIndex: 2,
        hints: [
          "Main energy level n contains n sublevels and n² orbitals.",
          "Check by adding orbitals in 4s, 4p, 4d and 4f: 1 + 3 + 5 + 7.",
        ],
        explanation:
          "Main shell {{n = 4}} contains **4 sublevels** (4s, 4p, 4d, 4f) and {{n^2 = 4^2 = 16}} **individual orbitals** (1 + 3 + 5 + 7 = 16). Choosing 32 orbitals confuses the maximum *electron* capacity ({{2n^2 = 32}}) with the number of *orbitals* ({{n^2 = 16}}).",
      },
      {
        id: "s1-particulate-matter-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "electron-configurations",
        strategy: "Recognizing Hund's rule violations",
        question:
          "A student draws the 2p orbital box diagram of a ground-state carbon atom (1s² 2s² 2p²) with both 2p electrons paired in the first 2p box (`↑↓`, empty, empty) rather than placed singly in separate boxes (`↑`, `↑`, empty). Which rule does this diagram violate?",
        options: [
          "The Aufbau principle, because 2p orbitals must remain empty until 3s is completely filled",
          "Hund's rule, because degenerate orbitals must be occupied singly with parallel spins before pairing",
          "The Pauli exclusion principle, because no orbital can hold two electrons with opposite spins",
          "Avogadro's principle, because carbon atoms must hold six unpaired electrons in the valence shell",
        ],
        answerIndex: 1,
        hints: [
          "All three 2p orbitals have identical energy (they are degenerate).",
          "Which rule minimizes electron–electron repulsion by spreading electrons singly across degenerate orbitals first?",
        ],
        explanation:
          "**Hund's rule** states that when filling degenerate orbitals (such as the three 2p orbitals), electrons occupy separate orbitals singly with parallel spins before pairing up, minimizing electron–electron repulsion. The Pauli exclusion principle is *not* violated here because the two paired electrons were drawn with opposite spins (`↑↓`).",
      },
      {
        id: "s1-particulate-matter-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "electron-configurations",
        strategy: "Recognizing Pauli exclusion principle violations",
        question:
          "A student draws the 2s orbital of beryllium containing two electrons with **parallel spins** (`↑↑`). Why is this orbital box diagram physically forbidden?",
        options: [
          "It violates Hund's rule because s orbitals must always remain half-filled",
          "It violates the Aufbau principle because 2s has higher energy than 2p",
          "It violates mass conservation because parallel spins double the electron mass",
          "It violates the Pauli exclusion principle because two electrons in one orbital must have opposite spins",
        ],
        answerIndex: 3,
        hints: [
          "Recall the three rules: Aufbau (energy order), Pauli (max 2 per orbital, opposite spins), Hund (singly before pairing in degenerate orbitals).",
          "Which rule specifically governs the spins of two electrons occupying the SAME orbital?",
        ],
        explanation:
          "The **Pauli exclusion principle** allows a maximum of two electrons in any single atomic orbital and requires them to have **opposite spins** (`↑↓`). Confusing Pauli with Hund's rule is common, because Hund's rule applies to *different* degenerate orbitals (like p or d boxes), not a single 2s orbital.",
      },
      {
        id: "s1-particulate-matter-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "electron-configurations",
        strategy: "Counting total p-sublevel electrons across shells",
        question:
          "How many electrons in total occupy **p orbitals** in a single ground-state bromine atom, Br ({{Z = 35}})?",
        options: [
          "17 electrons",
          "5 electrons",
          "12 electrons",
          "18 electrons",
        ],
        answerIndex: 0,
        hints: [
          "Write the full electron configuration of Br (Z = 35): 1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁵.",
          "Sum the electrons in ALL p sublevels (2p, 3p and 4p), not just the outermost 4p sublevel!",
        ],
        explanation:
          "Ground-state Br ({{Z = 35}}) is {{1s^2 2s^2 2p^6 3s^2 3p^6 3d^{10} 4s^2 4p^5}}. Summing every p sublevel gives {{6 + 6 + 5 = 17}} electrons. Answering 5 counts only the valence 4p⁵ electrons, while 12 ignores the 4p sublevel and 18 corresponds to Br⁻ (or Kr).",
      },
      {
        id: "s1-particulate-matter-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "electron-configurations",
        strategy: "Unpaired electrons in 3d-block cations",
        question:
          "Which of the following ground-state transition-metal ions contains **exactly five unpaired electrons**?",
        options: [
          "Ti²⁺ (Z = 22)",
          "Mn²⁺ (Z = 25)",
          "Cr³⁺ (Z = 24)",
          "Cu⁺ (Z = 29)",
        ],
        answerIndex: 1,
        hints: [
          "Write each cation configuration by removing 4s electrons BEFORE 3d electrons.",
          "Which ion ends with a half-filled 3d⁵ sublevel?",
        ],
        explanation:
          "Neutral Mn ({{Z = 25}}) is [Ar] 3d⁵ 4s²; removing the two 4s electrons gives **Mn²⁺ = [Ar] 3d⁵**, placing one unpaired electron in each of the five 3d orbitals by Hund's rule (**5 unpaired electrons**). By comparison, Ti²⁺ (3d²) has 2, Cr³⁺ (3d³) has 3, and Cu⁺ (3d¹⁰) has 0 unpaired electrons — students who mistakenly remove 3d before 4s wrongly get [Ar] 3d³ 4s² (3 unpaired) for Mn²⁺.",
      },
      {
        id: "s1-particulate-matter-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "electron-configurations",
        strategy: "Electron configuration and pairing in Zn²⁺",
        question:
          "What is the condensed ground-state electron configuration of the zinc(II) ion, Zn²⁺ ({{Z = 30}}), and how many unpaired electrons does it contain?",
        options: [
          "[Ar] 3d⁸ 4s² with 2 unpaired electrons",
          "[Ar] 3d⁹ 4s¹ with 2 unpaired electrons",
          "[Ar] 3d¹⁰ with 0 unpaired electrons",
          "[Ar] 3d⁸ with 2 unpaired electrons",
        ],
        answerIndex: 2,
        hints: [
          "Write neutral Zn (Z = 30) first: [Ar] 3d¹⁰ 4s².",
          "Remove 4s electrons before 3d electrons, then check whether any 3d orbital is singly occupied.",
        ],
        explanation:
          "Neutral zinc is [Ar] 3d¹⁰ 4s². Removing two electrons from the higher-energy 4s sublevel first yields **Zn²⁺ = [Ar] 3d¹⁰**, in which all five 3d orbitals are completely paired (**0 unpaired electrons**). Writing [Ar] 3d⁸ 4s² falls into the classic trap of removing 3d electrons before 4s.",
      },
      {
        id: "s1-particulate-matter-m4-q21",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "particulate-nuclear-atom",
        strategy: "Multi-step physical separation by solubility and volatility",
        question:
          "A student is given a dry mixture of powdered calcium carbonate (insoluble in water) and sodium chloride (soluble in water). Which sequence of physical separation techniques best isolates **pure dry crystals of sodium chloride** from the mixture?",
        options: [
          "Simple distillation, followed by paper chromatography of the distillate",
          "Fractional distillation, followed by condensation of the lower-boiling fraction",
          "Filtration of the dry powder, followed by sublimation of the residue",
          "Dissolving in water, filtration to remove calcium carbonate, and evaporation of the filtrate",
        ],
        answerIndex: 3,
        hints: [
          "Exploit the solubility difference first: only sodium chloride dissolves in water.",
          "After filtering off the insoluble solid, remove the water from the aqueous NaCl filtrate to recover solid salt.",
        ],
        explanation:
          "Adding water dissolves only the soluble NaCl; **filtration** traps insoluble CaCO₃ as the residue while NaCl(aq) passes through as the filtrate; **evaporation/crystallization** then removes volatile water to leave pure dry NaCl crystals. Dry powders cannot be separated by direct filtration, and distillation isolates the volatile solvent (water) rather than leaving crystalline salt directly in the distillate.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 5: STOICHIOMETRY, SOLUTIONS & GAS LAWS (5×0, 5×1, 5×2, 5×3)
  // ===========================================================================
  {
    id: "s1-particulate-matter-m5",
    title: "MCQ Paper 5 — Stoichiometry, Solutions & Gas Laws",
    level: "SL",
    questions: [
      {
        id: "s1-particulate-matter-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Mass of a single molecule using Avogadro's constant",
        question:
          "What is the mass, in grams, of a **single molecule** of water, H₂O ({{M = 18.02}} g mol⁻¹, {{N_A = 6.02 * 10^{23}}} mol⁻¹)?",
        options: [
          "3.34 × 10²² g",
          "1.08 × 10²⁵ g",
          "2.99 × 10⁻²³ g",
          "1.80 × 10⁻²² g",
        ],
        answerIndex: 2,
        hints: [
          "One mole (6.02 × 10²³ molecules) of water has a mass of 18.02 g.",
          "Divide the molar mass M by Avogadro's constant N_A to find the mass of one molecule.",
        ],
        explanation:
          "Since {{6.02 * 10^{23}}} molecules weigh 18.02 g, one molecule weighs {{18.02/(6.02 * 10^{23}) = 2.99 * 10^(-23)}} g. Multiplying {{M * N_A}} gives an astronomically huge mass ({{1.08 * 10^{25}}} g), and dividing {{N_A/M}} gives molecules per gram rather than grams per molecule.",
      },
      {
        id: "s1-particulate-matter-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "mole-ideal-gases",
        strategy: "Comparing total atoms across different molecular formulas",
        question:
          "Which of the following samples contains the **greatest total number of atoms**?",
        options: [
          "0.50 mol of propane, C₃H₈",
          "1.00 mol of ammonia, NH₃",
          "1.50 mol of oxygen gas, O₂",
          "2.00 mol of argon gas, Ar",
        ],
        answerIndex: 0,
        hints: [
          "Multiply the moles of each substance by the number of atoms in ONE molecule or formula unit.",
          "Count atoms per molecule: C₃H₈ has 11, NH₃ has 4, O₂ has 2, and Ar has 1.",
        ],
        explanation:
          "Multiplying moles by atoms per molecule gives: **0.50 mol C₃H₈** → {{0.50 * 11 = 5.5}} mol atoms; 1.00 mol NH₃ → {{4.0}} mol atoms; 1.50 mol O₂ → {{3.0}} mol atoms; 2.00 mol Ar → {{2.0}} mol atoms. Picking 2.00 mol Ar confuses the greatest number of *moles of particles* with the greatest number of *individual atoms*.",
      },
      {
        id: "s1-particulate-matter-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Percentage composition by mass in a salt",
        question:
          "What is the percentage by mass of **nitrogen** in ammonium nitrate, NH₄NO₃ ({{A_r}}: N = 14.01, H = 1.01, O = 16.00)?",
        options: ["17.5%", "28.0%", "60.0%", "35.0%"],
        answerIndex: 3,
        hints: [
          "Count ALL nitrogen atoms in NH₄NO₃ — there are TWO (one in NH₄⁺ and one in NO₃⁻)!",
          "Compute M(NH₄NO₃) = 2(14.01) + 4(1.01) + 3(16.00), then divide 28.02 by M and multiply by 100.",
        ],
        explanation:
          "The molar mass of NH₄NO₃ is {{2(14.01) + 4(1.01) + 3(16.00) = 80.06}} g mol⁻¹. Including both nitrogen atoms gives {{(28.02/80.06) * 100 = 35.0%}}. Counting only one nitrogen atom produces the classic half-value trap 17.5%, while 60.0% is the percentage of oxygen.",
      },
      {
        id: "s1-particulate-matter-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "mole-ideal-gases",
        strategy: "Empirical formula with .33 scaling (×3)",
        question:
          "A manganese oxide contains 72.03% manganese and 27.97% oxygen by mass ({{A_r}}: Mn = 54.94, O = 16.00). What is its empirical formula?",
        options: ["MnO", "Mn₃O₄", "Mn₂O₃", "MnO₂"],
        answerIndex: 1,
        hints: [
          "Convert 72.03 g Mn and 27.97 g O into moles by dividing by 54.94 and 16.00 respectively.",
          "Divide both mole amounts by the smaller value — if you see 1.33, do NOT round down to 1; multiply by 3!",
        ],
        explanation:
          "{{n(Mn) = 72.03/54.94 = 1.311}} mol and {{n(O) = 27.97/16.00 = 1.748}} mol. Dividing by 1.311 gives {{Mn : O = 1.00 : 1.333}}. Multiplying both ratios by 3 yields **Mn₃O₄**. Aggressively rounding 1.33 down to 1 wrongly gives MnO — always scale `.33` or `.67` ratios by 3.",
      },
      {
        id: "s1-particulate-matter-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "mole-ideal-gases",
        strategy: "Identifying compounds sharing the same empirical formula",
        question:
          "Which pair of organic compounds has the **exact same percentage composition by mass** of carbon, hydrogen and oxygen?",
        options: [
          "Methanol (CH₃OH) and ethanol (C₂H₅OH)",
          "Ethene (C₂H₄) and ethane (C₂H₆)",
          "Methanoic acid (HCOOH) and ethanoic acid (CH₃COOH)",
          "Methanal (HCHO) and ethanoic acid (CH₃COOH)",
        ],
        answerIndex: 3,
        hints: [
          "Two compounds have identical percentage composition by mass if and only if they have the SAME empirical formula.",
          "Reduce each molecular formula to its simplest whole-number ratio of C : H : O.",
        ],
        explanation:
          "Methanal (HCHO = CH₂O) and ethanoic acid (CH₃COOH = C₂H₄O₂) both reduce to the identical empirical formula **CH₂O**, so they have identical mass percentages of C, H and O. By contrast, methanoic acid (CH₂O₂) and ethanoic acid (CH₂O) belong to the same homologous series of carboxylic acids yet have *different* empirical formulas — a classic student trap.",
      },
      {
        id: "s1-particulate-matter-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "mole-ideal-gases",
        strategy: "Empirical formula from direct reaction mass data",
        question:
          "When 6.355 g of pure copper metal is heated with excess sulfur, 7.959 g of a copper sulfide is formed ({{A_r}}: Cu = 63.55, S = 32.07). What is the empirical formula of this copper sulfide?",
        options: ["Cu₂S", "CuS", "CuS₂", "Cu₃S₂"],
        answerIndex: 0,
        hints: [
          "Find the mass of sulfur combined by subtracting the copper mass from the product mass: 7.959 − 6.355.",
          "Convert both masses to moles using A_r values and find the simplest whole-number mole ratio.",
        ],
        explanation:
          "The mass of sulfur combined is {{7.959 - 6.355 = 1.604}} g. Converting to moles gives {{n(Cu) = 6.355/63.55 = 0.1000}} mol and {{n(S) = 1.604/32.07 = 0.0500}} mol, a ratio of {{2 : 1}}, giving **Cu₂S**. Forgetting to subtract the copper mass and dividing 7.959 g directly by 32.07 leads to an invalid sulfur-rich formula.",
      },
      {
        id: "s1-particulate-matter-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Finding initial stock volume in dilution",
        question:
          "What volume, in **cm³**, of 4.00 mol dm⁻³ H₂SO₄(aq) stock solution is required to prepare 250.0 cm³ of 0.200 mol dm⁻³ H₂SO₄(aq)?",
        options: ["25.0 cm³", "50.0 cm³", "12.5 cm³", "5.00 cm³"],
        answerIndex: 2,
        hints: [
          "Apply the dilution equation c₁V₁ = c₂V₂, solving for V₁.",
          "Because volume units match on both sides, keeping V₂ in cm³ gives V₁ directly in cm³.",
        ],
        explanation:
          "Rearranging {{c_1 V_1 = c_2 V_2}} gives {{V_1 = (0.200 * 250.0)/4.00 = 50.0/4.00 = 12.5}} cm³. Note that the solution is diluted by a factor of 20 ({{4.00/0.200 = 20}}), so {{250.0/20 = 12.5}} cm³; getting 25.0 cm³ mistakenly assumes a factor of 2 from the H₂SO₄ formula, which does not change the molarity dilution ratio.",
      },
      {
        id: "s1-particulate-matter-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "mole-ideal-gases",
        strategy: "Systematic error in volumetric standard-solution preparation",
        question:
          "While preparing 250.0 cm³ of a standard Na₂CO₃(aq) solution in a volumetric flask, a student accidentally adds distilled water until the bottom of the meniscus sits above the graduation mark. How does this error affect the actual concentration?",
        options: [
          "The actual concentration is higher than calculated because more solvent increases ion dissociation",
          "The actual concentration is lower than calculated because the fixed moles of solute occupy a larger volume",
          "The actual concentration is unchanged because the exact weighed mass of solute was transferred",
          "The actual concentration is higher than calculated because the meniscus curvature hides solute crystals",
        ],
        answerIndex: 1,
        hints: [
          "Examine c = n/V: did the moles of dissolved solute n change when extra water was added?",
          "If V_actual > 250.0 cm³ while n is unchanged, is c_actual larger or smaller than c_calculated?",
        ],
        explanation:
          "In {{c = n/V}}, overshooting the graduation mark increases the total volume {{V}} while the dissolved solute amount {{n}} remains fixed, making the actual concentration **lower** than the intended value. Claiming concentration is unchanged ignores that molarity depends on total solution volume, not just solute mass.",
      },
      {
        id: "s1-particulate-matter-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Mixing two solutions of the same solute",
        question:
          "A student mixes 100.0 cm³ of 0.200 mol dm⁻³ HCl(aq) with 300.0 cm³ of 0.600 mol dm⁻³ HCl(aq). Assuming volumes are additive, what is the molar concentration of HCl(aq) in the final mixture?",
        options: [
          "0.500 mol dm⁻³",
          "0.400 mol dm⁻³",
          "0.800 mol dm⁻³",
          "0.300 mol dm⁻³",
        ],
        answerIndex: 0,
        hints: [
          "Find the moles of HCl in each solution separately (n = c × V) and add them together.",
          "Divide the total moles of HCl by the total combined volume (0.4000 dm³).",
        ],
        explanation:
          "Total moles = {{(0.1000 * 0.200) + (0.3000 * 0.600) = 0.0200 + 0.1800 = 0.2000}} mol in total volume {{0.4000}} dm³, giving {{c = 0.2000/0.4000 = 0.500}} mol dm⁻³. Taking the simple average 0.400 mol dm⁻³ fails because the two solutions have unequal volumes (300 cm³ vs 100 cm³), and summing concentrations to 0.800 mol dm⁻³ ignores dilution.",
      },
      {
        id: "s1-particulate-matter-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Moles of gas from cm³ volume at IB STP",
        question:
          "What amount, in moles (to 3 significant figures), of ammonia gas, NH₃(g), occupies 568 cm³ at IB STP (273 K, 100 kPa; {{V_m = 22.7}} dm³ mol⁻¹)?",
        options: ["25.0 mol", "0.0254 mol", "12.9 mol", "0.0250 mol"],
        answerIndex: 3,
        hints: [
          "Convert 568 cm³ into dm³ by dividing by 1000 before using n = V / V_m.",
          "Use the IB FA2025 molar volume V_m = 22.7 dm³ mol⁻¹ (not 22.4!).",
        ],
        explanation:
          "Converting volume gives {{V = 568/1000 = 0.568}} dm³, so {{n = V/V_m = 0.568/22.7 = 0.0250}} mol. Forgetting to divide by 1000 produces 25.0 mol (a 1000× unit error), while using the obsolete molar volume 22.4 dm³ mol⁻¹ gives the trap answer 0.0254 mol.",
      },
      {
        id: "s1-particulate-matter-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Molar volume at 25.0 °C and 100.0 kPa via pV = nRT",
        question:
          "What volume, in **dm³** (to 3 significant figures), is occupied by 1.00 mol of an ideal gas at 25.0 °C (298.15 K) and 100.0 kPa ({{R = 8.31}} J K⁻¹ mol⁻¹)?",
        options: ["22.7 dm³", "24.8 dm³", "2.08 dm³", "24.5 dm³"],
        answerIndex: 1,
        hints: [
          "Note the temperature is 25.0 °C (298.15 K), NOT 0 °C (STP), so you must apply V = (nRT)/p!",
          "With p in kPa and R = 8.31 J K⁻¹ mol⁻¹, V comes out directly in dm³.",
        ],
        explanation:
          "Using consistent units (kPa, dm³, K): {{V = (nRT)/p = (1.00 * 8.31 * 298.15)/100.0 = 24.78 ≈ 24.8}} dm³. Selecting 22.7 dm³ blindly quotes the STP molar volume at 273 K (0 °C), and plugging in 25.0 °C instead of 298.15 K wrongly yields 2.08 dm³.",
      },
      {
        id: "s1-particulate-matter-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Ideal gas equation with SI units (Pa and m³)",
        question:
          "A rigid cylinder of volume {{2.50 * 10^(-3)}} m³ holds an ideal gas at {{2.00 * 10^5}} Pa and 300 K ({{R = 8.31}} J K⁻¹ mol⁻¹). What amount of gas, in moles (to 3 significant figures), is inside the cylinder?",
        options: ["0.000201 mol", "201 mol", "0.201 mol", "0.500 mol"],
        answerIndex: 2,
        hints: [
          "Check units: Pa and m³ are already pure SI units matching R = 8.31 J K⁻¹ mol⁻¹ (1 Pa × 1 m³ = 1 J).",
          "Evaluate n = (pV)/(RT) = (2.00 × 10⁵ × 2.50 × 10⁻³) / (8.31 × 300).",
        ],
        explanation:
          "With SI units (Pa, m³, K), {{pV = (2.00 * 10^5) * (2.50 * 10^(-3)) = 500}} J and {{RT = 8.31 * 300 = 2493}} J mol⁻¹, giving {{n = 500/2493 = 0.2006 ≈ 0.201}} mol. Unnecessarily multiplying or dividing by 1000 when units are already Pa and m³ causes the 1000× errors 201 mol or 0.000201 mol.",
      },
      {
        id: "s1-particulate-matter-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Charles's law with negative Celsius temperature",
        question:
          "A gas syringe containing 60.0 cm³ of dry nitrogen at 27 °C is cooled at constant pressure to −73 °C. Assuming ideal behaviour and {{T(K) = t(°C) + 273}}, what is the new volume of the nitrogen?",
        options: ["90.0 cm³", "20.0 cm³", "45.0 cm³", "40.0 cm³"],
        answerIndex: 3,
        hints: [
          "Convert both Celsius temperatures to kelvin: T₁ = 27 + 273 = 300 K and T₂ = −73 + 273 = 200 K.",
          "At constant pressure, V₁/T₁ = V₂/T₂ — cooling a gas MUST decrease its volume!",
        ],
        explanation:
          "Converting to kelvin gives {{T_1 = 300}} K and {{T_2 = 200}} K. By Charles's law, {{V_2 = V_1 * (T_2/T_1) = 60.0 * (200/300) = 40.0}} cm³. Inverting the temperature ratio gives 90.0 cm³, which fails a physical sanity check because cooling at constant pressure always contracts a gas.",
      },
      {
        id: "s1-particulate-matter-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Finding gas mass via pV = (m/M)RT",
        question:
          "A sealed 5.00 dm³ cylinder contains oxygen gas, O₂ ({{M = 32.00}} g mol⁻¹), at 200 kPa and 300 K ({{R = 8.31}} J K⁻¹ mol⁻¹). Assuming ideal behaviour, what mass of oxygen gas is inside the cylinder to 3 significant figures?",
        options: ["6.42 g", "12.8 g", "0.401 g", "25.7 g"],
        answerIndex: 1,
        hints: [
          "First find moles of O₂ using n = (pV)/(RT) with kPa and dm³.",
          "Multiply moles by the molar mass of diatomic O₂ (32.00 g mol⁻¹), not single O atoms (16.00)!",
        ],
        explanation:
          "Using (kPa, dm³, K): {{n = (200 * 5.00)/(8.31 * 300) = 1000/2493 = 0.4011}} mol. Multiplying by {{M(O_2) = 32.00}} g mol⁻¹ gives {{m = 0.4011 * 32.00 = 12.84 ≈ 12.8}} g. Using 16.00 g mol⁻¹ for atomic oxygen yields the half-mass trap 6.42 g, while 0.401 g stops at moles without multiplying by {{M}}.",
      },
      {
        id: "s1-particulate-matter-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "mole-ideal-gases",
        strategy: "Proportionality of ideal gas density ρ = pM/(RT)",
        question:
          "How does the density (in g dm⁻³) of a fixed sample of an ideal gas change if its **pressure is quadrupled** while its **absolute temperature (in K) is doubled**?",
        options: [
          "The density doubles",
          "The density stays constant",
          "The density halves",
          "The density quadruples",
        ],
        answerIndex: 0,
        hints: [
          "Rearrange pV = (m/M)RT to express density ρ = m/V in terms of p, M, R and T.",
          "Substitute 4p for p and 2T for T into ρ = (pM)/(RT).",
        ],
        explanation:
          "From {{pV = (m/M)RT}}, ideal gas density is {{ρ = m/V = (pM)/(RT)}}. Multiplying {{p}} by 4 and {{T}} by 2 changes {{ρ}} by a factor of {{4/2 = 2}}, so the **density doubles**. Thinking density quadruples ignores thermal expansion when {{T}} doubles.",
      },
      {
        id: "s1-particulate-matter-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "mole-ideal-gases",
        strategy: "Identifying the real gas closest to ideal behaviour",
        question:
          "At 450 K and 8000 kPa, which of the following gases exhibits a value of {{(pV)/(nRT)}} **closest to 1.0**?",
        options: [
          "Ammonia, NH₃",
          "Carbon dioxide, CO₂",
          "Helium, He",
          "Sulfur dioxide, SO₂",
        ],
        answerIndex: 2,
        hints: [
          "Ideal gas behaviour assumes zero intermolecular forces and negligible particle volume.",
          "Which gas has the smallest atoms and the weakest intermolecular attractions?",
        ],
        explanation:
          "**Helium** consists of tiny monatomic particles with only 2 electrons, giving the smallest finite particle volume and the weakest London dispersion forces — so it remains closest to ideal behaviour ({{(pV)/(nRT) ≈ 1}}). Polar NH₃ (hydrogen bonding), polar SO₂, and larger CO₂ molecules experience much stronger attractions and deviate strongly.",
      },
      {
        id: "s1-particulate-matter-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "mole-ideal-gases",
        strategy: "Temperature dependence of real-gas compressibility curves",
        question:
          "When a sample of nitrogen gas, N₂(g), is measured at **600 K** instead of **200 K** over pressures from 0 to 10 000 kPa, how does its plot of {{(pV)/(nRT)}} against {{p}} change?",
        options: [
          "The negative dip below 1.0 becomes much shallower or disappears, bringing the curve closer to 1.0",
          "The negative dip below 1.0 becomes much deeper because faster molecules attract each other more strongly",
          "The curve drops steeply toward zero at high pressure because molecules shrink as temperature increases",
          "The curve remains completely unchanged because the ratio (pV)/(nRT) is independent of temperature",
        ],
        answerIndex: 0,
        hints: [
          "Do real gases behave MORE ideally or LESS ideally at higher temperatures?",
          "Why do intermolecular attractions matter less when molecules have higher average kinetic energy?",
        ],
        explanation:
          "At higher temperature (600 K), N₂ molecules have much greater average kinetic energy, easily overcoming weak intermolecular attractions during collisions. Consequently, the attraction-driven dip below {{(pV)/(nRT) = 1}} shrinks or disappears and the gas approaches ideal behaviour. Assuming higher temperature deepens the dip reverses the condition for ideal behaviour (high {{T}}, low {{p}}).",
      },
      {
        id: "s1-particulate-matter-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "mole-ideal-gases",
        strategy: "Systematic error in water-of-crystallization determination",
        question:
          "In an experiment to determine {{x}} in hydrated barium chloride (BaCl₂·xH₂O) by heating crystals in a crucible, a student stops heating too early so that some water of crystallization remains trapped in the solid at the final weighing. How does this error affect the calculated value of {{x}}?",
        options: [
          "The calculated value of x is too high because extra water remains inside the crucible",
          "The calculated value of x is unaffected because both salt and water masses change proportionally",
          "The calculated value of x is too high because the molar mass of BaCl₂ appears smaller",
          "The calculated value of x is too low because recorded water loss is smaller and recorded anhydrous salt mass is larger",
        ],
        answerIndex: 3,
        hints: [
          "Recall how x is computed: x = n(H₂O lost) / n(anhydrous BaCl₂ remaining).",
          "If some water fails to evaporate, is the measured mass loss too small or too large, and is the remaining solid mass too small or too large?",
        ],
        explanation:
          "Incomplete dehydration means the measured mass loss (attributed to H₂O) is **underestimated**, while the final solid mass (attributed to anhydrous BaCl₂) is **overestimated**. In {{x = n(H_2O)/n(BaCl_2)}}, a smaller numerator and larger denominator make the calculated {{x}} **too low**. Thinking trapped water makes {{x}} too high forgets that {{n(H_2O)}} is found from mass *lost*, not mass left behind.",
      },
      {
        id: "s1-particulate-matter-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "mole-ideal-gases",
        strategy: "Comparing total atoms in equal masses of gases",
        question:
          "Which of the following **10.0 g** gas samples contains the **largest total number of atoms**? ({{A_r}}: H = 1.01, He = 4.00, C = 12.01, O = 16.00.)",
        options: [
          "10.0 g of helium, He",
          "10.0 g of oxygen, O₂",
          "10.0 g of hydrogen, H₂",
          "10.0 g of methane, CH₄",
        ],
        answerIndex: 2,
        hints: [
          "Convert each 10.0 g mass into moles of molecules (n = 10.0 / M), then multiply by atoms per molecule!",
          "Compare 10.0 g H₂ (M = 2.02, 2 atoms) carefully against 10.0 g CH₄ (M = 16.05, 5 atoms).",
        ],
        explanation:
          "Total moles of atoms in 10.0 g are: **H₂** = {{(10.0/2.02) * 2 = 9.90}} mol atoms; CH₄ = {{(10.0/16.05) * 5 = 3.12}} mol atoms; He = {{(10.0/4.00) * 1 = 2.50}} mol atoms; O₂ = {{(10.0/32.00) * 2 = 0.625}} mol atoms. Picking CH₄ because it has 5 atoms per molecule overlooks that hydrogen's tiny molar mass ({{2.02}} g mol⁻¹) yields nearly 5 moles of H₂ molecules.",
      },
      {
        id: "s1-particulate-matter-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "mole-ideal-gases",
        strategy: "Empirical formula from combustion analysis of a C, H, O compound",
        question:
          "Complete combustion of 3.00 g of an organic compound containing only C, H and O produces 4.40 g of CO₂ and 1.80 g of H₂O ({{A_r}}: C = 12.01, H = 1.01, O = 16.00). What is its empirical formula?",
        options: ["C₂H₄O", "CH₂O", "CH₂O₂", "C₂H₆O"],
        answerIndex: 1,
        hints: [
          "Find the mass of C from 4.40 g CO₂ (× 12.01/44.01) and the mass of H from 1.80 g H₂O (× 2.02/18.02).",
          "Subtract the combined C and H masses from 3.00 g to find the mass of O, then convert all three masses to moles.",
        ],
        explanation:
          "Mass of carbon is {{4.40 * (12.01/44.01) = 1.20}} g ({{0.100}} mol of carbon) and mass of hydrogen is {{1.80 * (2.02/18.02) = 0.202}} g ({{0.200}} mol of hydrogen). By difference, mass of oxygen is {{3.00 - 1.20 - 0.202 = 1.60}} g ({{0.100}} mol of oxygen). The mole ratio {{0.100 : 0.200 : 0.100 = 1 : 2 : 1}} gives **CH₂O**. Attempting to count oxygen directly from CO₂ and H₂O fails because extra O₂ came from the air during combustion.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 6: HL IONIZATION ENERGIES & INTEGRATED SYNTHESIS (5×0, 5×1, 5×2, 5×3)
  // ===========================================================================
  {
    id: "s1-particulate-matter-m6",
    title: "MCQ Paper 6 — HL Ionization Energies & Integrated Synthesis",
    level: "HL",
    questions: [
      {
        id: "s1-particulate-matter-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "ionization-energy-hl",
        strategy: "Equation for the third ionization energy",
        question:
          "Which equation accurately represents the **third ionization energy** of aluminium?",
        options: [
          "Al²⁺(g) → Al³⁺(g) + e⁻",
          "Al(g) → Al³⁺(g) + 3e⁻",
          "Al²⁺(s) → Al³⁺(g) + e⁻",
          "Al³⁺(g) + e⁻ → Al²⁺(g)",
        ],
        answerIndex: 0,
        hints: [
          "Each successive ionization energy removes ONLY ONE mole of electrons from the previous gaseous ion.",
          "Check both the starting ion charge (+2) and the mandatory gaseous state symbols (g).",
        ],
        explanation:
          "The third ionization energy removes one mole of electrons from one mole of gaseous 2+ ions to form gaseous 3+ ions: **Al²⁺(g) → Al³⁺(g) + e⁻**. Removing three electrons from Al(g) equals the sum {{IE_1 + IE_2 + IE_3}}, while using a solid reactant (s) wrongly includes lattice/sublimation energy.",
      },
      {
        id: "s1-particulate-matter-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ionization-energy-hl",
        strategy: "Down-a-group first ionization energy trend",
        question:
          "Why does first ionization energy decrease steadily down Group 1 from lithium (520 kJ mol⁻¹) to caesium (376 kJ mol⁻¹)?",
        options: [
          "Nuclear charge decreases down Group 1, weakening electrostatic attraction for the outer electron",
          "Valence electrons pair up inside s orbitals down the group, causing strong electron–electron repulsion",
          "Outer electrons occupy further main energy levels with greater inner-shell shielding, outweighing nuclear charge",
          "Caesium atoms lose electrons from a 5p sublevel whereas lithium atoms lose electrons from a 2s sublevel",
        ],
        answerIndex: 2,
        hints: [
          "Compare the main shell n and number of inner electron shells in Li (2,1) versus Cs (2,8,18,18,8,1).",
          "Does nuclear charge actually decrease down a group, or does it increase while being outweighed by distance and shielding?",
        ],
        explanation:
          "Down Group 1, the valence s¹ electron occupies a progressively higher main shell further from the nucleus and is shielded by more complete inner shells; this outweighs the increase in nuclear charge, weakening attraction and lowering {{IE_1}}. Claiming nuclear charge decreases down a group is false because atomic number {{Z}} increases from 3 to 55.",
      },
      {
        id: "s1-particulate-matter-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ionization-energy-hl",
        strategy: "Period boundary drop in first ionization energy (Ne → Na)",
        question:
          "Why is the first ionization energy of sodium (496 kJ mol⁻¹) less than one-quarter that of neon (2081 kJ mol⁻¹), despite sodium having a larger nuclear charge?",
        options: [
          "Sodium's outer electron is paired in a 3s orbital and repels its partner strongly",
          "Sodium's outer electron enters the further n = 3 main shell and is shielded by a full n = 2 shell",
          "Neon's valence electron occupies a 1s orbital directly adjacent to the nucleus",
          "Sodium has fewer inner core electrons than neon, decreasing electrostatic attraction",
        ],
        answerIndex: 1,
        hints: [
          "Compare electron configurations: Ne is 1s² 2s² 2p⁶, whereas Na is 1s² 2s² 2p⁶ 3s¹.",
          "How do distance from the nucleus and inner-shell shielding change when moving from 2p⁶ to 3s¹?",
        ],
        explanation:
          "Sodium's outermost electron (3s¹) enters a new, more distant **{{n = 3}} main energy level** and is shielded by an entire extra filled {{n = 2}} shell (2s² 2p⁶). This large rise in distance and shielding far outweighs the +1 increase in nuclear charge. Claiming 3s¹ is paired is incorrect because sodium has only one unpaired electron in 3s.",
      },
      {
        id: "s1-particulate-matter-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ionization-energy-hl",
        strategy: "Period 3 sublevel dip (Mg → Al)",
        question:
          "Why is the first ionization energy of aluminium (578 kJ mol⁻¹) lower than that of magnesium (738 kJ mol⁻¹), even though aluminium has one more proton?",
        options: [
          "Aluminium's outer electron enters the n = 4 main energy level with extra core shielding",
          "Aluminium's outer electron is paired in a 3p orbital and experiences strong spin-pair repulsion",
          "Aluminium has a larger atomic radius than magnesium because it has more inner shells",
          "Aluminium's outer electron occupies a higher-energy 3p sublevel partially shielded by 3s²",
        ],
        answerIndex: 3,
        hints: [
          "Compare Mg ([Ne] 3s²) with Al ([Ne] 3s² 3p¹).",
          "Does Al have any paired electrons in 3p, or is the dip caused by moving from an s sublevel to a p sublevel?",
        ],
        explanation:
          "Aluminium's outermost electron sits alone in the **higher-energy 3p sublevel**, which is slightly further from the nucleus and partially shielded by the filled 3s² sublevel — making it easier to remove than a 3s electron from Mg. Attributing the Mg → Al dip to *paired* electrons in 3p confuses it with the P → S anomaly.",
      },
      {
        id: "s1-particulate-matter-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ionization-energy-hl",
        strategy: "Period 3 orbital-pairing dip (P → S)",
        question:
          "Why is the first ionization energy of sulfur (1000 kJ mol⁻¹) lower than that of phosphorus (1012 kJ mol⁻¹)?",
        options: [
          "Sulfur's outer electron enters the higher-energy 4s sublevel further from the nucleus",
          "Sulfur has more inner core shells shielding its valence electrons than phosphorus does",
          "Sulfur has two electrons paired in one 3p orbital, creating extra electron–electron repulsion",
          "Sulfur has a smaller nuclear charge than phosphorus due to higher neutron abundance",
        ],
        answerIndex: 2,
        hints: [
          "Draw the 3p orbital boxes for P (3p³: ↑ ↑ ↑) and S (3p⁴: ↑↓ ↑ ↑).",
          "What repulsive interaction appears in sulfur's 3p sublevel that is absent in phosphorus?",
        ],
        explanation:
          "Phosphorus (3p³) has one electron in each of the three degenerate 3p orbitals, whereas sulfur (3p⁴) places **two electrons paired in the same 3p orbital**. The extra **electron–electron repulsion** between the paired electrons makes one electron easier to remove. Remember IB mark schemes require this physical repulsion mechanism, not merely 'half-filled stability'.",
      },
      {
        id: "s1-particulate-matter-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ionization-energy-hl",
        strategy: "First ionization energy from Lyman convergence wavelength",
        question:
          "The convergence limit of the Lyman series in the hydrogen emission spectrum occurs at wavelength 91.2 nm. Using {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹ and {{N_A = 6.02 * 10^{23}}} mol⁻¹, what is the first ionization energy of hydrogen in **kJ mol⁻¹** to 3 significant figures?",
        options: [
          "1310 kJ mol⁻¹",
          "1.31 × 10⁶ kJ mol⁻¹",
          "328 kJ mol⁻¹",
          "2.18 × 10⁻¹⁸ kJ mol⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Convert 91.2 nm to metres (91.2 × 10⁻⁹ m) and calculate single-photon energy E = hc/λ in joules.",
          "Multiply by Avogadro's constant N_A and divide by 1000 to convert J per atom into kJ mol⁻¹.",
        ],
        explanation:
          "{{E = (hc)/λ = (6.63 * 10^(-34) * 3.00 * 10^8)/(91.2 * 10^(-9)) = 2.181 * 10^(-18)}} J per atom. Multiplying by {{N_A}} and dividing by 1000 gives {{IE_1 = (2.181 * 10^(-18) * 6.02 * 10^{23})/1000 = 1313 ≈ 1310}} kJ mol⁻¹. Leaving out the ÷1000 conversion produces {{1.31 * 10^6}}, while {{2.18 * 10^{-18}}} is the single-atom value in joules.",
      },
      {
        id: "s1-particulate-matter-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ionization-energy-hl",
        strategy: "Threshold convergence frequency from molar IE₁",
        question:
          "Gaseous potassium atoms have a first ionization energy of 419 kJ mol⁻¹. Using {{h = 6.63 * 10^(-34)}} J s and {{N_A = 6.02 * 10^{23}}} mol⁻¹, what is the minimum photon frequency required to ionize a ground-state potassium atom (to 3 significant figures)?",
        options: [
          "1.05 × 10¹² s⁻¹",
          "6.32 × 10³⁸ s⁻¹",
          "2.86 × 10⁻⁷ s⁻¹",
          "1.05 × 10¹⁵ s⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Convert 419 kJ mol⁻¹ to joules per single atom: E = (419 × 1000) / (6.02 × 10²³).",
          "Rearrange E = hf to f = E/h.",
        ],
        explanation:
          "Energy for one atom is {{E = (419 * 1000)/(6.02 * 10^{23}) = 6.960 * 10^(-19)}} J, giving {{f = E/h = (6.960 * 10^(-19))/(6.63 * 10^(-34)) = 1.05 * 10^{15}}} s⁻¹. Forgetting to convert kJ to J (×1000) gives {{1.05 * 10^{12}}} s⁻¹, and forgetting to divide by {{N_A}} gives the huge unphysical value {{6.32 * 10^{38}}} s⁻¹.",
      },
      {
        id: "s1-particulate-matter-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ionization-energy-hl",
        strategy: "Physical meaning of the Balmer convergence limit",
        question:
          "Substituting the hydrogen Balmer convergence wavelength (364.6 nm) into {{(hc N_A)/(1000 λ)}} yields 328 kJ mol⁻¹. What physical process corresponds to this energy of 328 kJ mol⁻¹?",
        options: [
          "Ionizing one mole of ground-state hydrogen atoms from n = 1 to n = ∞",
          "Ionizing one mole of excited hydrogen atoms already in the n = 2 level to n = ∞",
          "Promoting one mole of ground-state hydrogen atoms from n = 1 to n = 2",
          "Promoting one mole of hydrogen atoms from n = 2 to the next level n = 3",
        ],
        answerIndex: 1,
        hints: [
          "Which lower energy level do all Balmer series transitions terminate on?",
          "What starting level does the convergence limit of a series represent?",
        ],
        explanation:
          "All Balmer transitions end on {{n = 2}}, so the Balmer convergence limit corresponds to {{n = ∞ → n = 2}}. Its reverse ({{n = 2 → n = ∞}}) is the molar energy required to completely ionize hydrogen atoms **already in the excited {{n = 2}} state** (328 kJ mol⁻¹). Assuming it gives ground-state {{IE_1}} (1312 kJ mol⁻¹) confuses the Balmer series with the Lyman series.",
      },
      {
        id: "s1-particulate-matter-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ionization-energy-hl",
        strategy: "Comparing third ionization energies across Period 3",
        question:
          "Among the four Period 3 elements Mg, Al, Si and P, which element has the **highest third ionization energy** ({{IE_3}})?",
        options: [
          "Phosphorus, P",
          "Silicon, Si",
          "Magnesium, Mg",
          "Aluminium, Al",
        ],
        answerIndex: 2,
        hints: [
          "Write the electron configurations of the 2+ ions: Mg²⁺, Al²⁺, Si²⁺ and P²⁺.",
          "Which 2+ ion already has a noble-gas neon core (1s² 2s² 2p⁶), forcing IE₃ into the inner n = 2 shell?",
        ],
        explanation:
          "After losing two 3s electrons, **Mg²⁺** has the closed noble-gas configuration 1s² 2s² 2p⁶. Its third ionization energy (7733 kJ mol⁻¹) breaks into the closer, less-shielded **{{n = 2}} inner main shell**, far exceeding Al²⁺ (3s¹), Si²⁺ (3s²) and P²⁺ (3s² 3p¹), which all lose outer {{n = 3}} electrons. Picking phosphorus mistakenly uses the *first* ionization energy trend across Period 3.",
      },
      {
        id: "s1-particulate-matter-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "ionization-energy-hl",
        strategy: "Main-shell jump vs subshell step in nitrogen's log₁₀(IE) plot",
        question:
          "A complete plot of {{log_{10}(IE)}} against ionization number for nitrogen (1s² 2s² 2p³) displays one massive shell jump and one smaller subshell step. Between which pairs of ionization energies do these two features occur?",
        options: [
          "Smaller step between IE₃ and IE₄; massive jump between IE₅ and IE₆",
          "Smaller step between IE₂ and IE₃; massive jump between IE₅ and IE₆",
          "Smaller step between IE₃ and IE₄; massive jump between IE₄ and IE₅",
          "Smaller step between IE₅ and IE₆; massive jump between IE₃ and IE₄",
        ],
        answerIndex: 0,
        hints: [
          "Remove electrons one by one starting from the outermost sublevel of nitrogen (1s² 2s² 2p³).",
          "Count how many electrons are removed from 2p before entering 2s, and how many total n = 2 electrons are removed before entering 1s!",
        ],
        explanation:
          "In nitrogen (1s² 2s² 2p³), {{IE_1}}–{{IE_3}} remove the three 2p electrons, so a **smaller subshell step** appears between **{{IE_3}} and {{IE_4}}** when moving into the closer 2s sublevel. After {{IE_4}} and {{IE_5}} remove 2s², a **massive jump** occurs between **{{IE_5}} and {{IE_6}}** when breaking into the inner {{n = 1}} (1s²) shell. Swapping the two jumps confuses sublevel differences with main-shell jumps.",
      },
      {
        id: "s1-particulate-matter-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "ionization-energy-hl",
        strategy: "Period 2 first ionization energy order with both anomalies",
        question:
          "Which sequence arranges the five Period 2 elements Be, B, C, N and O in order of **increasing** first ionization energy (lowest first)?",
        options: [
          "Be < B < C < N < O",
          "Be < B < C < O < N",
          "B < Be < C < N < O",
          "B < Be < C < O < N",
        ],
        answerIndex: 3,
        hints: [
          "Apply both Period 2 dips to the general left-to-right increase.",
          "Remember Group 13 boron dips below Group 2 beryllium, AND Group 16 oxygen dips below Group 15 nitrogen.",
        ],
        explanation:
          "Across Period 2, {{IE_1}} generally rises with nuclear charge, EXCEPT boron (2p¹, 801 kJ mol⁻¹) dips below beryllium (2s², 900) and oxygen (paired 2p⁴, 1314) dips below nitrogen (unpaired 2p³, 1402). Combining both anomalies gives **B < Be < C < O < N**. Writing Be < B < C < N < O ignores both sublevel and orbital-pairing dips.",
      },
      {
        id: "s1-particulate-matter-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ionization-energy-hl",
        strategy: "Adding photon frequencies across cascade transitions",
        question:
          "In the hydrogen emission spectrum, the {{n = 2 → n = 1}} line has frequency {{2.47 * 10^{15}}} s⁻¹ and the {{n = 3 → n = 2}} line has frequency {{4.57 * 10^{14}}} s⁻¹. What is the frequency of the direct {{n = 3 → n = 1}} transition?",
        options: [
          "2.01 × 10¹⁵ s⁻¹",
          "2.93 × 10¹⁵ s⁻¹",
          "7.04 × 10¹⁵ s⁻¹",
          "1.13 × 10³⁰ s⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "By conservation of energy, ΔE(3 → 1) = ΔE(3 → 2) + ΔE(2 → 1).",
          "Since E = hf, frequencies add directly — just be careful to align the exponents (10¹⁵ vs 10¹⁴)!",
        ],
        explanation:
          "Because {{ΔE(3 → 1) = ΔE(3 → 2) + ΔE(2 → 1)}} and {{E = hf}}, frequencies add directly: {{f(3 → 1) = 2.47 * 10^{15} + 0.457 * 10^{15} = 2.927 * 10^{15} ≈ 2.93 * 10^{15}}} s⁻¹. Adding 2.47 and 4.57 without matching the powers of ten gives the classic exponent-alignment error {{7.04 * 10^{15}}} s⁻¹.",
      },
      {
        id: "s1-particulate-matter-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "particulate-nuclear-atom",
        strategy: "Doubly charged ions in mass spectrometry",
        question:
          "The mass spectrum of a purified magnesium sample displays its main peaks at {{m/z = 24, 25, 26}} together with a small additional magnesium peak at {{m/z = 12.0}}. Which magnesium ion is responsible for the peak at {{m/z = 12.0}}?",
        options: ["²⁴Mg⁺", "¹²Mg⁺", "²⁴Mg²⁺", "²⁶Mg²⁺"],
        answerIndex: 2,
        hints: [
          "Remember the horizontal axis of a mass spectrum is mass-to-charge ratio (m/z), not simply mass!",
          "What charge z turns mass 24 into m/z = 12.0?",
        ],
        explanation:
          "During ionization, a small fraction of magnesium atoms lose two electrons to form doubly charged **²⁴Mg²⁺** ions, which register at {{m/z = 24/2 = 12.0}}. Choosing ¹²Mg⁺ wrongly assumes a magnesium isotope of mass 12 (impossible since magnesium has 12 protons alone and needs neutrons too), while ²⁶Mg²⁺ appears at {{m/z = 13.0}}.",
      },
      {
        id: "s1-particulate-matter-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "particulate-nuclear-atom",
        strategy: "Calculating A_r from base-peak normalized heights",
        question:
          "A mass spectrum of antimony (Sb) shows two peaks normalized to a base peak of 100.0: relative intensity **100.0** at {{m/z = 121}} and **74.8** at {{m/z = 123}}. What is the relative atomic mass ({{A_r}}) of antimony to two decimal places?",
        options: ["213.00", "122.00", "122.14", "121.86"],
        answerIndex: 3,
        hints: [
          "The peak heights sum to 100.0 + 74.8 = 174.8, NOT 100!",
          "Divide [(121 × 100.0) + (123 × 74.8)] by 174.8.",
        ],
        explanation:
          "Total relative intensity = {{100.0 + 74.8 = 174.8}}. Therefore {{A_r = ((121 * 100.0) + (123 * 74.8))/174.8 = 21300.4/174.8 = 121.86}}. Dividing by 100 instead of 174.8 produces the impossible value 213.00 (which fails the sanity check that {{A_r}} must lie between 121 and 123), and 122.00 is the unweighted midpoint.",
      },
      {
        id: "s1-particulate-matter-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "particulate-nuclear-atom",
        strategy: "Molecular ion peaks of HCl in mass spectrometry",
        question:
          "Natural hydrogen is essentially 100% ¹H, while natural chlorine consists of 75% ³⁵Cl and 25% ³⁷Cl. Which **molecular ion (HCl⁺)** peaks and relative peak-height ratio appear in the mass spectrum of gaseous HCl?",
        options: [
          "m/z = 36 and 38 in a 1 : 1 ratio",
          "m/z = 36 and 38 in a 3 : 1 ratio",
          "m/z = 35 and 37 in a 3 : 1 ratio",
          "m/z = 36, 37 and 38 in a 9 : 6 : 1 ratio",
        ],
        answerIndex: 1,
        hints: [
          "Add the mass of ¹H (1) to each chlorine isotope mass (35 and 37) to find the HCl⁺ molecular ion m/z values.",
          "How many chlorine atoms are in each HCl molecule? Only ONE!",
        ],
        explanation:
          "Because HCl contains only one chlorine atom paired with ¹H, the two molecular ions are ¹H³⁵Cl⁺ ({{m/z = 36}}, 75%) and ¹H³⁷Cl⁺ ({{m/z = 38}}, 25%), producing peaks at **m/z = 36 and 38 in a 3 : 1 ratio**. Peaks at 35 and 37 are fragmented Cl⁺ ions rather than HCl⁺ molecular ions, while 9 : 6 : 1 applies to diatomic Cl₂⁺ containing *two* chlorine atoms.",
      },
      {
        id: "s1-particulate-matter-m6-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "electron-configurations",
        strategy: "Counting occupied atomic orbitals using Hund's rule",
        question:
          "How many **occupied atomic orbitals** (orbitals containing at least one electron) are present in a single ground-state iron(III) ion, Fe³⁺ ({{Z = 26}})?",
        options: [
          "14 orbitals",
          "12 orbitals",
          "9 orbitals",
          "15 orbitals",
        ],
        answerIndex: 0,
        hints: [
          "Write Fe³⁺ = 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ (removing 4s² first, then one 3d electron).",
          "Apply Hund's rule to the 3d⁵ sublevel: how many of the five 3d orbitals contain at least one electron?",
        ],
        explanation:
          "Ground-state Fe³⁺ is {{1s^2 2s^2 2p^6 3s^2 3p^6 3d^5}}. Counting occupied orbitals across every sublevel gives 1s (1) + 2s (1) + 2p (3) + 3s (1) + 3p (3) + 3d (5 singly occupied by Hund's rule) = **14 occupied orbitals**. Answering 12 mistakenly pairs up the five 3d electrons into 3 boxes, and 9 counts only completely filled orbitals.",
      },
      {
        id: "s1-particulate-matter-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "electron-configurations",
        strategy: "Identifying a d-block element from its 2+ cation configuration",
        question:
          "A doubly charged transition-metal cation {{X^{2+}}} has the condensed ground-state electron configuration **[Ar] 3d³**. What is the identity of element X?",
        options: [
          "Scandium, Sc (Z = 21)",
          "Titanium, Ti (Z = 22)",
          "Vanadium, V (Z = 23)",
          "Chromium, Cr (Z = 24)",
        ],
        answerIndex: 2,
        hints: [
          "Remember that X²⁺ was formed by removing TWO electrons from the neutral atom X.",
          "Count electrons in [Ar] 3d³ (18 + 3 = 21), then add back the 2 lost electrons (into 4s²) to get Z.",
        ],
        explanation:
          "The cation {{X^{2+}}} has {{18 + 3 = 21}} electrons. Adding back the two removed 4s electrons restores the neutral atom [Ar] 3d³ 4s² with {{Z = 23}} protons, which is **vanadium, V**. Answering scandium (Z = 21) forgets to add back the two electrons lost when forming the 2+ charge.",
      },
      {
        id: "s1-particulate-matter-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "electron-configurations",
        strategy: "Ordering 3d cations by number of unpaired electrons",
        question:
          "Which sequence arranges the four ions Cu²⁺ ({{Z = 29}}), Ni²⁺ ({{Z = 28}}), Cr³⁺ ({{Z = 24}}) and Fe³⁺ ({{Z = 26}}) in order of **increasing number of unpaired electrons** (fewest first)?",
        options: [
          "Cr³⁺ < Fe³⁺ < Ni²⁺ < Cu²⁺",
          "Cu²⁺ < Ni²⁺ < Cr³⁺ < Fe³⁺",
          "Ni²⁺ < Cu²⁺ < Cr³⁺ < Fe³⁺",
          "Cu²⁺ < Cr³⁺ < Ni²⁺ < Fe³⁺",
        ],
        answerIndex: 1,
        hints: [
          "Determine each ion's 3d electron count after removing 4s electrons first: Cu²⁺ (3d⁹), Ni²⁺ (3d⁸), Cr³⁺ (3d³), Fe³⁺ (3d⁵).",
          "Use Hund's rule across 5 degenerate 3d orbitals to count unpaired electrons in each ion.",
        ],
        explanation:
          "Applying 4s-first ionization and Hund's rule across five 3d orbitals gives: Cu²⁺ (3d⁹ → **1** unpaired), Ni²⁺ (3d⁸ → **2** unpaired), Cr³⁺ (3d³ → **3** unpaired), and Fe³⁺ (3d⁵ → **5** unpaired). Thus **Cu²⁺ < Ni²⁺ < Cr³⁺ < Fe³⁺**. Ordering by total 3d electrons (Cr³⁺ < Fe³⁺ < Ni²⁺ < Cu²⁺) forgets that electrons beyond 3d⁵ pair up and *reduce* the unpaired count.",
      },
      {
        id: "s1-particulate-matter-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mole-ideal-gases",
        strategy: "Combining ideal gas law with Avogadro's constant for total atoms",
        question:
          "A 2.00 dm³ flask contains sulfur dioxide gas, SO₂(g), at 300 K and 124.7 kPa ({{R = 8.31}} J K⁻¹ mol⁻¹, {{N_A = 6.02 * 10^{23}}} mol⁻¹). Approximately how many **total atoms** are present inside the flask?",
        options: [
          "1.81 × 10²³ atoms",
          "6.02 × 10²² atoms",
          "1.20 × 10²³ atoms",
          "1.81 × 10²⁶ atoms",
        ],
        answerIndex: 0,
        hints: [
          "First find moles of SO₂ molecules using n = (pV)/(RT) with kPa and dm³.",
          "Multiply by 3 atoms per SO₂ molecule (1 S + 2 O), then multiply by Avogadro's constant N_A.",
        ],
        explanation:
          "{{n(SO_2) = (124.7 * 2.00)/(8.31 * 300) = 249.4/2493 = 0.100}} mol of SO₂ molecules. Each molecule contains **3 atoms**, giving {{0.300}} mol of atoms = {{0.300 * 6.02 * 10^{23} = 1.81 * 10^{23}}} atoms. Answering {{6.02 * 10^{22}}} counts *molecules* rather than total *atoms*, while {{1.20 * 10^{23}}} counts only the oxygen atoms.",
      },
      {
        id: "s1-particulate-matter-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "mole-ideal-gases",
        strategy: "Interpreting compressibility factor (pV)/(nRT) > 1",
        question:
          "At 300 K and 30 000 kPa, a 1.00 mol sample of nitrogen gas has {{(pV)/(nRT) = 1.15}}. What does this value show about the **actual volume** occupied by the nitrogen gas compared with the ideal gas prediction at the same temperature and pressure?",
        options: [
          "The actual volume is 15% smaller than ideal because intermolecular attractions pull molecules closer together",
          "The actual volume equals the ideal volume because nitrogen molecules have negligible molecular size",
          "The actual volume is 15% larger than ideal because nitrogen molecules dissociate into separate atoms",
          "The actual volume is 15% larger than ideal because finite molecular volume makes the gas less compressible",
        ],
        answerIndex: 3,
        hints: [
          "Rearrange (pV_actual)/(nRT) = 1.15 and compare with V_ideal = (nRT)/p.",
          "At very high pressure (30 000 kPa), which ideal-gas assumption breaks down to push (pV)/(nRT) above 1?",
        ],
        explanation:
          "Since {{V_{ideal} = (nRT)/p}}, having {{(pV_{actual})/(nRT) = 1.15}} means {{V_{actual} = 1.15 * V_{ideal}}} — the actual volume is **15% larger** than predicted ideally. At very high pressures, the **finite volume of the molecules themselves** leaves less free space, making the real gas less compressible. Intermolecular attractions pull {{(pV)/(nRT)}} *below* 1 (smaller volume), not above 1.",
      },
    ],
  },
];
