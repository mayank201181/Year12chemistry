import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER 1: SL Core Periodicity, Group Trends & Period 3 Oxides (15 MCQs)
  // answerIndex spread: [4, 4, 4, 3]
  // ===========================================================================
  {
    id: "s3-1-periodicity-m1",
    title: "Paper 1A · SL Core Periodicity & Period 3 Oxides",
    level: "SL",
    questions: [
      {
        id: "s3-1-periodicity-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Which statement best explains why covalent atomic radius decreases across Period 3 from sodium (`Na`) to chlorine (`Cl`)?",
        options: [
          "The number of occupied electron energy levels decreases steadily while the nuclear charge stays unchanged.",
          "Extra inner-shell electrons increase shielding faster than the rise in nuclear charge across the period.",
          "Nuclear charge increases while electrons enter the same principal shell, so effective nuclear charge increases.",
          "Repulsion between valence electrons decreases because fewer valence electrons occupy the outer shell.",
        ],
        answerIndex: 2,
        explanation:
          "Across Period 3, proton number increases from 11 to 17 while each added electron enters the same `n = 3` shell. Inner-shell shielding stays nearly constant (`10` core electrons), so effective nuclear charge (`Z_eff`) increases and pulls the valence shell closer. Claiming shielding increases faster or shells decrease contradicts Period 3 electron configurations.",
        hints: [
          "Check which main energy level (`n`) receives the added valence electrons from `Na` to `Cl`.",
          "Compare how quickly nuclear charge (`Z`) changes versus inner-shell shielding (`S`).",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Which sequence arranges the isoelectronic ions `F⁻`, `Na⁺`, `O²⁻`, and `Mg²⁺` in order of **increasing** ionic radius?",
        options: [
          "`Mg²⁺ < Na⁺ < F⁻ < O²⁻`",
          "`O²⁻ < F⁻ < Na⁺ < Mg²⁺`",
          "`Na⁺ < Mg²⁺ < O²⁻ < F⁻`",
          "`F⁻ < O²⁻ < Mg²⁺ < Na⁺`",
        ],
        answerIndex: 0,
        explanation:
          "All four ions have the identical `10`-electron configuration `1s² 2s² 2p⁶`, so shielding is the same. The ion with the greatest nuclear charge (`Mg²⁺`, `Z = 12`) pulls those 10 electrons most strongly and is smallest, while `O²⁻` (`Z = 8`) has the weakest nuclear pull and is largest.",
        hints: [
          "Count the total number of electrons in every ion first.",
          "When electron count and shielding are identical, a larger proton number (`Z`) produces a smaller radius.",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Why is the first ionization energy of aluminium (`578 kJ mol⁻¹`) lower than that of magnesium (`738 kJ mol⁻¹`)?",
        options: [
          "Aluminium has a larger atomic radius and more occupied principal energy levels than magnesium.",
          "Aluminium loses a paired `3p` electron experiencing strong spin–pair repulsion in the same orbital.",
          "Magnesium has a higher nuclear charge than aluminium and therefore attracts its valence electrons more strongly.",
          "Aluminium loses a higher-energy `3p` electron that is additionally shielded by the filled `3s` sublevel.",
        ],
        answerIndex: 3,
        explanation:
          "`Mg` is `[Ne] 3s²` and `Al` is `[Ne] 3s² 3p¹`. Removing aluminium's single `3p` electron requires less energy because the `3p` sublevel lies higher in energy and is partially shielded by the filled `3s²` sublevel. Spin–pair repulsion explains the `P → S` dip (`3p⁴`), not the `Mg → Al` dip.",
        hints: [
          "Write the sublevel configurations of `Mg` and `Al`.",
          "Identify which sublevel the removed electron comes from in each element.",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "periodic-trends-nuclear-charge",
        diagram: `<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plot of Period 3 ionic radii showing decrease from Na+ to Al3+, sharp jump to P3-, then decrease to Cl-">
  <rect x="0" y="0" width="420" height="190" rx="10" fill="#f8fafc"/>
  <text x="210" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Ionic Radii of Common Period 3 Ions (pm)</text>
  <line x1="48" y1="34" x2="48" y2="152" stroke="#64748b" stroke-width="1.5"/>
  <line x1="48" y1="152" x2="394" y2="152" stroke="#64748b" stroke-width="1.5"/>
  <g font-size="9" fill="#64748b" text-anchor="end">
    <text x="42" y="42">240</text><text x="42" y="80">160</text><text x="42" y="118">80</text><text x="42" y="155">0</text>
  </g>
  <polyline fill="none" stroke="#0d9488" stroke-width="2.5" points="80,104 134,118 188,126"/>
  <polyline fill="none" stroke="#dc2626" stroke-width="2.5" points="256,51 310,64 364,66"/>
  <line x1="188" y1="126" x2="256" y2="51" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3"/>
  <g fill="#0d9488"><circle cx="80" cy="104" r="4"/><circle cx="134" cy="118" r="4"/><circle cx="188" cy="126" r="4"/></g>
  <g fill="#dc2626"><circle cx="256" cy="51" r="4"/><circle cx="310" cy="64" r="4"/><circle cx="364" cy="66" r="4"/></g>
  <g font-size="10" font-weight="700" fill="#1e293b" text-anchor="middle">
    <text x="80" y="168">Na⁺</text><text x="134" y="168">Mg²⁺</text><text x="188" y="168">Al³⁺</text>
    <text x="256" y="168">P³⁻</text><text x="310" y="168">S²⁻</text><text x="364" y="168">Cl⁻</text>
  </g>
  <text x="186" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">Sharp jump!</text>
</svg>`,
        question:
          "The graph shows ionic radii across Period 3. Why is there a sharp increase in ionic radius from `Al³⁺` (`54 pm`) to `P³⁻` (`212 pm`)?",
        options: [
          "Phosphorus has fewer protons than aluminium, reducing the electrostatic pull on its valence shell.",
          "`P³⁻` has three occupied electron shells (`18 e⁻`), whereas `Al³⁺` has only two occupied shells (`10 e⁻`).",
          "`Al³⁺` is a covalent ion with directional bonds, whereas `P³⁻` forms a giant metallic lattice.",
          "The nuclear charge of `P³⁻` is completely cancelled by its three extra valence electrons.",
        ],
        answerIndex: 1,
        explanation:
          "Removing three valence electrons leaves `Al³⁺` with the neon configuration (`1s² 2s² 2p⁶`, 2 occupied shells), whereas gaining three electrons gives `P³⁻` the argon configuration (`1s² 2s² 2p⁶ 3s² 3p⁶`, 3 occupied shells). The extra principal energy level plus increased electron–electron repulsion causes the huge jump in radius.",
        hints: [
          "Write the full electron configurations of `Al³⁺` and `P³⁻`.",
          "Compare the number of occupied principal energy levels (`n`) in each ion.",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Why is the first ionization energy of oxygen (`1314 kJ mol⁻¹`) lower than that of nitrogen (`1402 kJ mol⁻¹`)?",
        options: [
          "Oxygen removes an electron from a doubly occupied `2p` orbital where spin–pair repulsion lowers the required energy.",
          "Oxygen's outermost electron enters the higher-energy `3s` sublevel which lies further from the nucleus.",
          "Nitrogen has a smaller nuclear charge and greater inner-shell shielding than oxygen across Period 2.",
          "Oxygen has a lower electronegativity than nitrogen, so its nucleus holds bonding electrons less tightly.",
        ],
        answerIndex: 0,
        explanation:
          "Nitrogen (`2p³`) has one unpaired electron in each of its three `2p` orbitals, whereas oxygen (`2p⁴`) has two spin-paired electrons sharing one `2p` orbital. Inter-electronic repulsion between those paired electrons makes one slightly easier to remove despite oxygen's higher nuclear charge.",
        hints: [
          "Draw orbital-box diagrams for the `2p` electrons of `N` (`2p³`) and `O` (`2p⁴`).",
          "What repulsive force appears for the first time at `2p⁴`?",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Why is the first electron affinity of fluorine (`−328 kJ mol⁻¹`) less exothermic than that of chlorine (`−349 kJ mol⁻¹`)?",
        options: [
          "Fluorine has a lower electronegativity than chlorine and attracts incoming electrons less strongly.",
          "Fluorine has more inner electron shells than chlorine, causing stronger shielding of its nucleus.",
          "Fluorine's very compact `2p` sublevel creates strong electron–electron repulsion against the incoming electron.",
          "Chlorine forms a gaseous diatomic molecule with a weaker covalent bond than fluorine gas.",
        ],
        answerIndex: 2,
        explanation:
          "First electron affinity refers to isolated gaseous atoms (`X(g) + e⁻ → X⁻(g)`), not `X₂` molecules. Although fluorine's nucleus is closer, its tiny `2p` shell has high electron density, so incoming-electron repulsion slightly reduces the energy released compared to chlorine's more spacious `3p` shell.",
        hints: [
          "Electron affinity involves isolated gaseous atoms, so bond enthalpy in `X₂` is irrelevant.",
          "Compare the size and electron-cloud density of a `2p` shell (`F`) versus a `3p` shell (`Cl`).",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Which statement correctly compares the properties of potassium (`K`) and rubidium (`Rb`) in Group 1?",
        options: [
          "Rubidium has a smaller atomic radius and a higher first ionization energy than potassium.",
          "Rubidium has a larger atomic radius and reacts more vigorously with water than potassium.",
          "Rubidium has a higher melting point and a higher electronegativity than potassium.",
          "Rubidium has fewer occupied electron shells and stronger metallic bonding than potassium.",
        ],
        answerIndex: 1,
        explanation:
          "`Rb` sits directly below `K` in Group 1, so it has one extra occupied electron shell, a larger atomic radius, stronger shielding, and lower `IE₁`. Consequently, `Rb` loses its outer `5s¹` electron more easily and reacts more vigorously with water (while its melting point is lower and its electronegativity is no higher: both are about `0.8`).",
        hints: [
          "Locate `K` (Period 4) and `Rb` (Period 5) in Group 1.",
          "How do radius, shielding, `IE₁`, and reactivity with water change going down Group 1?",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "group-trends-period3-oxides",
        question:
          "Which aqueous mixture produces a visible colour change due to a spontaneous halogen displacement reaction?",
        options: [
          "Aqueous iodine (`I₂`) added to aqueous potassium bromide (`KBr`).",
          "Aqueous bromine (`Br₂`) added to aqueous sodium chloride (`NaCl`).",
          "Aqueous iodine (`I₂`) added to aqueous sodium chloride (`NaCl`).",
          "Aqueous chlorine (`Cl₂`) added to aqueous potassium bromide (`KBr`).",
        ],
        answerIndex: 3,
        explanation:
          "Oxidizing power decreases down Group 17 (`Cl₂ > Br₂ > I₂`). Chlorine is more reactive than bromine, so `Cl₂(aq) + 2Br⁻(aq) → 2Cl⁻(aq) + Br₂(aq)`, turning the colourless bromide solution orange-yellow. Neither `Br₂` nor `I₂` can oxidize `Cl⁻`, and `I₂` cannot oxidize `Br⁻`.",
        hints: [
          "Recall the reactivity order down Group 17: a higher halogen displaces a lower halide.",
          "Check which pair places the more reactive element as the free `X₂` halogen.",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "group-trends-period3-oxides",
        question:
          "Which Period 3 oxide is **amphoteric**, reacting with both dilute hydrochloric acid and concentrated aqueous sodium hydroxide?",
        options: [
          "Magnesium oxide, `MgO`",
          "Silicon dioxide, `SiO₂`",
          "Aluminium oxide, `Al₂O₃`",
          "Tetraphosphorus decaoxide, `P₄O₁₀`",
        ],
        answerIndex: 2,
        explanation:
          "`Al₂O₃` sits at the metal/non-metal boundary of Period 3 and is amphoteric: it reacts with `HCl` to form `AlCl₃ + H₂O` and with `NaOH + H₂O` to form `NaAl(OH)₄`. `MgO` is basic, while `SiO₂` and `P₄O₁₀` are acidic.",
        hints: [
          "Trace Period 3 oxides from left to right: basic → amphoteric → acidic.",
          "Remember that `SiO₂` is acidic (reacts with hot conc. base but not with `HCl`), not amphoteric.",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "Separate samples of `Na₂O`, `MgO`, `SiO₂`, and `SO₃` are shaken with equal volumes of neutral distilled water (`pH 7`). Which sequence lists the resulting aqueous mixtures in order of **increasing pH**?",
        options: [
          "`SO₃ < SiO₂ < MgO < Na₂O`",
          "`Na₂O < MgO < SiO₂ < SO₃`",
          "`SiO₂ < SO₃ < MgO < Na₂O`",
          "`SO₃ < MgO < SiO₂ < Na₂O`",
        ],
        answerIndex: 0,
        explanation:
          "`SO₃` forms strong sulfuric acid (`pH ≈ 0–1`), `SiO₂` is insoluble so the water remains neutral (`pH = 7`), sparingly soluble `MgO` gives weakly basic `Mg(OH)₂` (`pH ≈ 9–10`), and soluble `Na₂O` gives strongly basic `NaOH` (`pH ≈ 13–14`). Thus increasing pH is `SO₃ < SiO₂ < MgO < Na₂O`.",
        hints: [
          "Remember that `SiO₂` is an acidic oxide chemically, but what happens to pH when it is shaken with pure water?",
          "Order from lowest pH (strong acid) through pH 7 (insoluble) to highest pH (strong alkali).",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "Which equation is correctly balanced for the complete reaction of tetraphosphorus decaoxide with water?",
        options: [
          "`P₄O₁₀(s) + 4H₂O(l) → 4H₂PO₃(aq)`",
          "`P₄O₁₀(s) + 6H₂O(l) → 4H₃PO₄(aq)`",
          "`P₄O₁₀(s) + 2H₂O(l) → 2H₃PO₄(aq)`",
          "`P₄O₁₀(s) + 4H₂O(l) → 4H₃PO₄(aq)`",
        ],
        answerIndex: 1,
        explanation:
          "`P₄O₁₀` hydrolyses completely to phosphoric(V) acid, `H₃PO₄` (keeping phosphorus in the `+5` oxidation state). Four `H₃PO₄` molecules contain `12 H` and `16 O`, requiring `6 H₂O` (`10 + 6 = 16 O`, `6 × 2 = 12 H`).",
        hints: [
          "Phosphorus has oxidation state `+5` in `P₄O₁₀`; hydrolysis is not a redox reaction, so the acid formed is `H₃PO₄`.",
          "Balance phosphorus first (`4H₃PO₄`), then count hydrogen atoms to find the coefficient of `H₂O`.",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "group-trends-period3-oxides",
        question:
          "Why does unpolluted rainwater have a pH of approximately `5.6`, whereas acid rain has a pH below `5.6`?",
        options: [
          "Unpolluted rain contains dissolved `Na₂O` dust, while acid rain contains dissolved `CO₂` forming `H₂CO₃`.",
          "Unpolluted rain contains dissolved `SO₂` from oceans, while acid rain contains `Al₂O₃` from soil erosion.",
          "Unpolluted rain contains dissolved `N₂` gas, while acid rain contains dissolved `O₂` and `Ar` from combustion.",
          "Unpolluted rain contains weak `H₂CO₃` from `CO₂`, while acid rain contains stronger acids from `SO₂`/`SO₃` and `NO₂`.",
        ],
        answerIndex: 3,
        explanation:
          "Atmospheric `CO₂` naturally equilibrates with rainwater (`CO₂ + H₂O ⇌ H₂CO₃`), giving `pH ≈ 5.6`. Acid rain (`pH < 5.6`) occurs when sulfur oxides (`SO₂`, `SO₃` → `H₂SO₃`, `H₂SO₄`) and nitrogen dioxide (`2NO₂ + H₂O → HNO₂ + HNO₃`) lower the pH further.",
        hints: [
          "Which naturally occurring atmospheric oxide dissolves in all rainwater to form a weak acid?",
          "Which pollutant non-metal oxides form stronger acids (`H₂SO₄` and `HNO₃`)?",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "In which species does oxygen have an oxidation state of **`+2`**?",
        options: [
          "`OF₂`",
          "`H₂O₂`",
          "`Na₂O₂`",
          "`ClO₂⁻`",
        ],
        answerIndex: 0,
        explanation:
          "Fluorine is the most electronegative element (`χ = 4.0`) and is ALWAYS `−1` in compounds. In `OF₂`, `x + 2(−1) = 0`, so `O = +2`. In `H₂O₂` and `Na₂O₂` (peroxides), `O = −1`; in `ClO₂⁻`, `O = −2`.",
        hints: [
          "Which element is more electronegative than oxygen, forcing oxygen into a positive oxidation state?",
          "Check `F = −1` in `OF₂` versus Group 1 / hydrogen rules in peroxides.",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "What is the oxidation state of sulfur in the thiosulfate ion, `S₂O₃²⁻`, and what is the oxidation state of hydrogen in calcium hydride, `CaH₂`?",
        options: [
          "`S = +4` and `H = +1`",
          "`S = +6` and `H = −1`",
          "`S = +2` and `H = −1`",
          "`S = +2` and `H = +1`",
        ],
        answerIndex: 2,
        explanation:
          "In `S₂O₃²⁻`: `2x + 3(−2) = −2` → `2x = +4` → `x = +2`. In the metal hydride `CaH₂`, Group 2 `Ca` is strictly `+2`, so `+2 + 2y = 0` → `y = −1`.",
        hints: [
          "For `S₂O₃²⁻`, set the sum of oxidation states equal to the ion charge `−2` (not `0`).",
          "In metal hydrides, Group 1 and Group 2 metals keep their fixed positive oxidation states, making hydrogen `−1`.",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "Why does the boiling point of the Group 17 halogens increase smoothly from `F₂` (`−188 °C`) to `I₂` (`+184 °C`), while the melting point of the Group 1 alkali metals decreases from `Li` (`181 °C`) to `Cs` (`29 °C`)?",
        options: [
          "Halogen covalent bonds strengthen down Group 17, whereas alkali-metal covalent bonds weaken down Group 1.",
          "Halogen London dispersion forces strengthen with more electrons, whereas alkali-metal metallic bonding weakens with larger cation radius.",
          "Halogen dipole–dipole attractions strengthen down Group 17, whereas alkali-metal ionic lattices weaken down Group 1.",
          "Halogens become more electronegative down Group 17, whereas alkali metals gain extra delocalized valence electrons down Group 1.",
        ],
        answerIndex: 1,
        explanation:
          "Halogens are non-polar diatomic molecules (`X₂`); melting/boiling overcomes intermolecular **London dispersion forces**, which grow stronger as total electron count (polarizability) increases down Group 17. Alkali metals are metallic lattices; as ionic radius increases down Group 1, the distance between `M⁺` nuclei and delocalized electrons increases, weakening electrostatic metallic bonding.",
        hints: [
          "Identify the type of attraction broken when boiling `X₂` molecules versus melting Group 1 metals.",
          "Covalent `X−X` bonds do NOT break during boiling of `Cl₂`, `Br₂`, or `I₂`.",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Which chemical equation correctly represents the **first ionization energy** (`IE₁`) of chlorine?",
        options: [
          "`½Cl₂(g) → Cl⁺(g) + e⁻`",
          "`Cl(g) + e⁻ → Cl⁻(g)`",
          "`Cl(l) → Cl⁺(g) + e⁻`",
          "`Cl(g) → Cl⁺(g) + e⁻`",
        ],
        answerIndex: 3,
        explanation:
          "First ionization energy is strictly defined as the energy required to remove 1 mole of electrons from 1 mole of isolated **gaseous atoms** to form 1 mole of gaseous `1+` ions: `Cl(g) → Cl⁺(g) + e⁻`. A frequent trap is using diatomic `½Cl₂(g)` (which adds half the bond dissociation enthalpy) or writing `Cl(g) + e⁻ → Cl⁻(g)`, which is first electron affinity rather than ionization energy.",
        hints: [
          "Recall that ionization energy always begins with isolated gaseous atoms, not diatomic molecules.",
          "Check whether ionization removes an electron (`products`) or adds an electron (`reactants`).",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Why is argon (`Ar`) given no Pauling electronegativity in data tables, and why can no covalent radius be measured for it?",
        options: [
          "Argon has a full valence shell and does not normally form covalent bonds in which shared electron pairs or bond lengths can be measured.",
          "Argon has zero effective nuclear charge because its core electrons completely cancel the positive charge of its eighteen protons.",
          "Argon has a smaller first ionization energy than chlorine, so its valence electrons are lost before any covalent bond can form.",
          "Argon atoms contain no `3p` valence electrons and therefore possess neither an atomic radius nor an attraction for electrons.",
        ],
        answerIndex: 0,
        explanation:
          "Covalent radius is measured as half the internuclear distance in a covalent bond, and Pauling electronegativity measures attraction for a **shared pair of electrons in a covalent bond**. Because argon (`[Ne] 3s² 3p⁶`) has a stable full valence shell and does not normally form covalent bonds, neither can be measured (a radius printed for argon in a data table is an estimate). A common misconception is assuming argon has zero nuclear attraction—in fact, argon has the highest `IE₁` (`1521 kJ mol⁻¹`) in Period 3.",
        hints: [
          "Think about how covalent radius and electronegativity are physically defined: both require a covalent bond!",
          "Does argon (`3s² 3p⁶`) normally share electrons to form covalent bonds?",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "group-trends-period3-oxides",
        question:
          "Which row correctly states the physical state and colour of chlorine (`Cl₂`), bromine (`Br₂`), and iodine (`I₂`) at `298 K`?",
        options: [
          "`Cl₂`: colourless gas; `Br₂`: pale yellow liquid; `I₂`: brown liquid",
          "`Cl₂`: pale yellow gas; `Br₂`: dark violet solid; `I₂`: red-brown liquid",
          "`Cl₂`: pale green gas; `Br₂`: red-brown liquid; `I₂`: grey-black solid",
          "`Cl₂`: pale green liquid; `Br₂`: orange gas; `I₂`: violet-black liquid",
        ],
        answerIndex: 2,
        explanation:
          "At `298 K`, increasing London dispersion forces down Group 17 shift physical state from gas to liquid to solid: `F₂` is a pale yellow gas, `Cl₂` is a **pale green gas**, `Br₂` is a **red-brown liquid**, and `I₂` is a **grey-black solid** (producing violet vapour when warmed). Students often confuse iodine's solid appearance (grey-black) with its gaseous vapour or hexane-solution colour (violet), or mix up `F₂` (pale yellow) with `Cl₂` (pale green).",
        hints: [
          "Remember volatility decreases down Group 17: gas (`Cl₂`) → liquid (`Br₂`) → solid (`I₂`).",
          "Distinguish `F₂` (pale yellow gas) from `Cl₂` (pale green gas), and solid `I₂` from its violet vapour.",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "Which balanced chemical equation represents the reaction of acidic silicon dioxide with hot concentrated aqueous sodium hydroxide?",
        options: [
          "`SiO₂(s) + NaOH(aq) → NaSiO₃(aq) + H₂(g)`",
          "`SiO₂(s) + 2NaOH(aq) → Na₂SiO₃(aq) + H₂O(l)`",
          "`SiO₂(s) + 4NaOH(aq) → Na₄SiO₄(aq) + 2H₂(g)`",
          "`SiO₂(s) + 2NaOH(aq) + H₂O(l) → Na₂Si(OH)₆(aq)`",
        ],
        answerIndex: 1,
        explanation:
          "Acidic `SiO₂` undergoes an acid–base neutralization with hot concentrated alkali to form sodium silicate and water: `SiO₂(s) + 2NaOH(aq) → Na₂SiO₃(aq) + H₂O(l)` (check atoms: `1 Si`, `2 Na`, `4 O`, `2 H` on each side). A common trap is predicting hydrogen gas (`H₂`) as a product—neutralizing an oxide with a hydroxide produces water, not `H₂`, and silicon stays at `+4` throughout.",
        hints: [
          "An acidic oxide reacting with a base (`NaOH`) produces a salt plus water—never hydrogen gas.",
          "Silicate is `SiO₃²⁻` (with `Si = +4`), so sodium silicate has formula `Na₂SiO₃`.",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "group-trends-period3-oxides",
        question:
          "Both `Na₂O` and `MgO` are giant ionic basic oxides, yet adding excess `Na₂O` to water gives `pH ≈ 13–14` whereas adding excess `MgO` gives only `pH ≈ 9–10`. Why?",
        options: [
          "`MgO` is an amphoteric oxide that partially neutralizes its own hydroxide ions in aqueous solution.",
          "`MgO` reacts with water to produce a mixture of `Mg(OH)₂` and weak acid `H₂MgO₂`, buffering the solution.",
          "`Na₂O` releases twice as many moles of `O²⁻` ions per formula unit as `MgO` because sodium is in Group 1.",
          "`MgO` reacts to form sparingly soluble `Mg(OH)₂`, producing a much lower aqueous concentration of `OH⁻` ions.",
        ],
        answerIndex: 3,
        explanation:
          "Both `Na₂O` and `MgO` contain one `O²⁻` ion per formula unit, but `Na₂O` reacts completely to form highly soluble `NaOH` (`pH ≈ 13–14`), whereas `MgO` has a higher lattice enthalpy and forms **sparingly soluble** `Mg(OH)₂`, limiting `[OH⁻(aq)]` to `pH ≈ 9–10`. Two tempting traps are misclassifying `MgO` as amphoteric (that is `Al₂O₃`) or thinking `Na₂O` has two `O²⁻` ions per formula unit (it has two `Na⁺` ions and only one `O²⁻` ion).",
        hints: [
          "Compare the solubility of `NaOH(aq)` versus `Mg(OH)₂(aq)` in water.",
          "Count the number of `O²⁻` ions in one formula unit of `Na₂O` vs `MgO`—is there any difference?",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q21",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Why does electronegativity generally increase from left to right across Period 2 (from lithium to fluorine)?",
        options: [
          "Nuclear charge increases while electrons enter the same energy level, strengthening attraction for bonding electrons.",
          "Additional inner electron shells increase shielding, pushing bonding pairs closer to the nucleus.",
          "Atomic radius increases steadily across the period, making room to attract more shared electrons.",
          "The number of core shielding electrons decreases from lithium to fluorine, raising effective nuclear charge.",
        ],
        answerIndex: 0,
        explanation:
          "Across Period 2, nuclear charge (`Z`) rises from `+3` (`Li`) to `+9` (`F`) while valence electrons enter the **same `n = 2` shell**, so inner-shell shielding (`1s²`) stays constant and atomic radius decreases. The resulting higher effective nuclear charge attracts shared bonding electrons much more strongly, raising electronegativity to `4.0` at fluorine. Core shielding does not decrease across a period, and atomic radius decreases rather than increases.",
        hints: [
          "Track both nuclear charge `Z` and core-electron shielding `S` as you move across a single period.",
          "Electronegativity measures how strongly an atom attracts a shared pair of electrons in a covalent bond.",
        ],
      },
      {
        id: "s3-1-periodicity-m1-q22",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Which statement accurately compares the radius of an ion with that of its parent neutral atom?",
        options: [
          "A magnesium ion (`Mg²⁺`) is larger than a magnesium atom (`Mg`) because positive charges repel the remaining shells outward.",
          "A sulfide ion (`S²⁻`) is larger than a sulfur atom (`S`) because added electrons increase valence-shell electron–electron repulsion.",
          "A sodium ion (`Na⁺`) is larger than a sodium atom (`Na`) because removing one electron reduces nuclear attraction.",
          "A chloride ion (`Cl⁻`) is smaller than a chlorine atom (`Cl`) because gaining an electron completes the stable `3p⁶` sublevel.",
        ],
        answerIndex: 1,
        explanation:
          "Anions are always **larger** than their parent atoms: adding two electrons to `S` (`Z = 16`) increases inter-electronic repulsion in the `n = 3` shell while nuclear charge stays constant, expanding `S²⁻` (`184 pm`) well beyond `S` (`104 pm`). Conversely, cations (`Na⁺`, `Mg²⁺`) are **smaller** than their parent atoms because losing the outer valence shell removes an entire energy level and leaves a higher proton-to-electron ratio.",
        hints: [
          "Remember the universal SL rule: cations are smaller than their parent atoms; anions are larger than their parent atoms.",
          "Compare how electron–electron repulsion and number of occupied shells change when electrons are gained versus lost.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER 2: SL–HL Mixed Periodicity, Oxides & Transition Complexes (15 MCQs)
  // answerIndex spread: [4, 4, 3, 4]
  // ===========================================================================
  {
    id: "s3-1-periodicity-m2",
    title: "Paper 1A · SL–HL Mixed Periodicity & Complexes",
    level: "HL",
    questions: [
      {
        id: "s3-1-periodicity-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Which statement explains why the second electron affinity of oxygen (`O⁻(g) + e⁻ → O²⁻(g)`) is endothermic (`+753 kJ mol⁻¹`)?",
        options: [
          "The second electron enters a higher-energy `3s` orbital outside the valence shell of oxygen.",
          "Energy must be supplied to overcome electrostatic repulsion between the negative `O⁻` ion and the incoming electron.",
          "Removing an electron from an `O⁻` ion requires breaking a filled noble-gas electron configuration.",
          "Oxygen's nuclear charge decreases after accepting the first electron, weakening attraction to the nucleus.",
        ],
        answerIndex: 1,
        explanation:
          "Adding a negatively charged electron to an already negatively charged `O⁻(g)` ion experiences strong like-charge electrostatic repulsion. Work must be done to force the electron into the `2p` shell, making `EA₂` endothermic.",
        hints: [
          "Look at the charges of the two reacting species on the left of `O⁻(g) + e⁻ → O²⁻(g)`.",
          "Does forcing two negative charges together release energy or absorb energy?",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "What is the IUPAC systematic name (using Stock Roman numerals) for the compound `K₂Cr₂O₇`?",
        options: [
          "Potassium dichromate(III)",
          "Potassium dichromate(VII)",
          "Potassium dichromate(IV)",
          "Potassium dichromate(VI)",
        ],
        answerIndex: 3,
        explanation:
          "In `K₂Cr₂O₇`, `K = +1` and `O = −2`: `2(+1) + 2x + 7(−2) = 0` → `2x − 12 = 0` → `x = +6`. Therefore chromium is in the `+6` oxidation state: potassium dichromate(VI).",
        hints: [
          "Set the sum of all oxidation states in neutral `K₂Cr₂O₇` to `0`.",
          "Remember there are TWO chromium atoms, so divide the remaining sum by `2`!",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "group-trends-period3-oxides",
        question:
          "Why does silicon dioxide (`SiO₂`) have a much higher melting point (`1710 °C`) than tetraphosphorus decaoxide (`P₄O₁₀`, `340 °C`)?",
        options: [
          "Melting `SiO₂` requires breaking strong covalent bonds in a giant network, whereas melting `P₄O₁₀` only overcomes weak intermolecular forces.",
          "`SiO₂` forms a giant ionic lattice of `Si⁴⁺` and `O²⁻` ions, whereas `P₄O₁₀` consists of simple covalent molecules.",
          "The `Si=O` double bonds in discrete `SiO₂` molecules are far stronger than the `P−O` single bonds in `P₄O₁₀`.",
          "Silicon has a larger atomic radius than phosphorus, creating stronger London dispersion forces between `SiO₂` molecules.",
        ],
        answerIndex: 0,
        explanation:
          "`SiO₂` is a 3D giant covalent network in which every silicon atom is tetrahedrally bonded to four oxygens; melting requires breaking strong `Si−O` covalent bonds. `P₄O₁₀` consists of discrete covalent molecules held together only by weak London dispersion forces.",
        hints: [
          "Contrast the structure of `SiO₂` (like diamond) with `P₄O₁₀` (discrete molecules).",
          "Distinguish intramolecular covalent bonds from intermolecular London dispersion forces.",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "When `Al₂O₃(s)` reacts with excess aqueous `NaOH(aq)` and water, which soluble aluminium-containing ion is produced?",
        options: [
          "`[Al(H₂O)₆]³⁺`",
          "`AlO₂⁺`",
          "`[Al(OH)₄]⁻`",
          "`Al³⁻`",
        ],
        answerIndex: 2,
        explanation:
          "Amphoteric `Al₂O₃` acts as an acid with aqueous `NaOH`: `Al₂O₃(s) + 2NaOH(aq) + 3H₂O(l) → 2NaAl(OH)₄(aq)`, containing the soluble tetrahydroxoaluminate ion `[Al(OH)₄]⁻`.",
        hints: [
          "Write the balanced equation for `Al₂O₃` reacting with `NaOH(aq)` and `H₂O(l)`.",
          "Keep `Al` at `+3` and check the net charge of four `OH⁻` ligands around `Al³⁺`.",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Which condensed electron configuration is correct for the `Fe³⁺` ion (`Z = 26`)?",
        options: [
          "`[Ar] 3d³ 4s²`",
          "`[Ar] 3d⁴ 4s¹`",
          "`[Ar] 3d⁶`",
          "`[Ar] 3d⁵`",
        ],
        answerIndex: 3,
        explanation:
          "Neutral iron is `[Ar] 3d⁶ 4s²`. Transition-metal cations ALWAYS lose `4s` electrons before `3d` electrons: losing `4s²` gives `Fe²⁺` (`[Ar] 3d⁶`), and losing one `3d` electron gives `Fe³⁺` (`[Ar] 3d⁵`).",
        hints: [
          "Write the neutral `Fe` (`Z = 26`) configuration first: `[Ar] 3d⁶ 4s²`.",
          "Apply the 4s-first-out rule before removing any `3d` electrons.",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Why is zinc (`Z = 30`) classified as a d-block element, yet NOT as a transition element?",
        options: [
          "Zinc has a completely empty `3d` sublevel in its neutral ground state and cannot form complexes.",
          "Neither a zinc atom (`3d¹⁰ 4s²`) nor its only stable ion `Zn²⁺` (`3d¹⁰`) has an incomplete `d` sublevel.",
          "Zinc loses `3d` electrons before `4s` electrons, preventing it from forming stable `+2` cations.",
          "Zinc forms only covalent compounds and never acts as a Lewis acid toward lone-pair ligands.",
        ],
        answerIndex: 1,
        explanation:
          "By the IB definition, a transition element forms an atom or cation with an incomplete `d` sublevel (`d¹–d⁹`). Both `Zn` (`[Ar] 3d¹⁰ 4s²`) and its only ion `Zn²⁺` (`[Ar] 3d¹⁰`) have a completely filled `3d¹⁰` sublevel (note: `Zn²⁺` CAN still form colourless complexes like `[Zn(NH₃)₄]²⁺`!).",
        hints: [
          "Recall the exact IB definition of a transition element.",
          "Check the `3d` sublevel count in both `Zn` and `Zn²⁺`.",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "transition-elements-complexes-hl",
        question:
          "What are the oxidation state of chromium and the coordination number of the complex ion `[Cr(H₂O)₄Cl₂]⁺`?",
        options: [
          "Oxidation state `+3`, coordination number `6`",
          "Oxidation state `+1`, coordination number `6`",
          "Oxidation state `+3`, coordination number `4`",
          "Oxidation state `+2`, coordination number `6`",
        ],
        answerIndex: 0,
        explanation:
          "`H₂O` is neutral (`0`) and each `Cl⁻` has charge `−1`, so `x + 4(0) + 2(−1) = +1` → `x = +3`. Both `H₂O` and `Cl⁻` are monodentate ligands, giving `4 + 2 = 6` coordinate bonds (`CN = 6`).",
        hints: [
          "Count all monodentate ligands inside the square brackets for the coordination number.",
          "Solve `x + 4(0) + 2(−1) = +1` for the oxidation state of `Cr`.",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Ethane-1,2-diamine (`en`) is a neutral bidentate ligand. What are the coordination number and the oxidation state of cobalt in `[Co(en)₂(H₂O)Cl]²⁺`?",
        options: [
          "Coordination number `4`, oxidation state `+2`",
          "Coordination number `4`, oxidation state `+3`",
          "Coordination number `6`, oxidation state `+2`",
          "Coordination number `6`, oxidation state `+3`",
        ],
        answerIndex: 3,
        explanation:
          "Each `en` forms 2 coordinate bonds, while `H₂O` and `Cl⁻` each form 1: `CN = 2(2) + 1 + 1 = 6`. For charge balance: `x + 2(0) + 0 + (−1) = +2` → `x = +3`.",
        hints: [
          "Multiply the number of `en` ligands by `2` because `en` is bidentate.",
          "Only `Cl⁻` carries a charge (`−1`) among the ligands.",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transition-elements-complexes-hl",
        question:
          "In the formation of `[Fe(CN)₆]³⁻` from `Fe³⁺` and six `CN⁻` ions, which bonding description is correct?",
        options: [
          "`Fe³⁺` acts as a Lewis base donating electron pairs to `CN⁻` ligands via ionic bonds.",
          "`CN⁻` acts as a Lewis acid accepting lone pairs from `Fe³⁺` to form hydrogen bonds.",
          "`CN⁻` acts as a Lewis base donating lone pairs into vacant `Fe³⁺` orbitals via coordinate bonds.",
          "`Fe³⁺` and `CN⁻` each contribute one unpaired electron to form six non-polar covalent bonds.",
        ],
        answerIndex: 2,
        explanation:
          "Every ligand possesses at least one lone pair and donates it as a **Lewis base** to the electron-deficient central metal ion (**Lewis acid**), forming **coordinate (dative) covalent bonds**.",
        hints: [
          "Recall which species supplies BOTH electrons of each metal–ligand bond.",
          "Match electron-pair donor = Lewis base and electron-pair acceptor = Lewis acid.",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Which element has the **greatest** Pauling electronegativity among `Si`, `P`, `S`, and `N`?",
        options: [
          "Sulfur (`S`)",
          "Nitrogen (`N`)",
          "Phosphorus (`P`)",
          "Silicon (`Si`)",
        ],
        answerIndex: 1,
        explanation:
          "Electronegativity increases across a period and decreases down a group. Nitrogen (`Period 2, Group 15`, `χ = 3.0`) sits higher up than `S` (`2.6`), `P` (`2.2`), and `Si` (`1.9`), because its smaller atomic radius and minimal core shielding (`2` core electrons) give stronger attraction for bonding electrons.",
        hints: [
          "Compare `N` (Period 2) against Period 3 elements `Si`, `P`, and `S`.",
          "Remember the most electronegative elements in the entire periodic table: `F > O > Cl > N`.",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Which gaseous transition-metal ion has the **largest** number of unpaired `3d` electrons in its ground state?",
        options: [
          "`Mn²⁺` (`Z = 25`)",
          "`Fe²⁺` (`Z = 26`)",
          "`Cr³⁺` (`Z = 24`)",
          "`Ni²⁺` (`Z = 28`)",
        ],
        answerIndex: 0,
        explanation:
          "By Hund's rule across the five `3d` orbitals: `Mn²⁺` (`3d⁵`) has **5** unpaired electrons (`↑ ↑ ↑ ↑ ↑`); `Fe²⁺` (`3d⁶`) has 4; `Cr³⁺` (`3d³`) has 3; and `Ni²⁺` (`3d⁸`) has 2.",
        hints: [
          "Remove `4s` electrons first to find the `3d^n` count for each ion.",
          "Use Hund's rule across five `3d` orbitals: unpaired count peaks at half-filled `3d⁵`!",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Which aqueous `d`-block complex ion is expected to be **colourless**?",
        options: [
          "`[Ti(H₂O)₆]³⁺`",
          "`[Cu(H₂O)₆]²⁺`",
          "`[Cr(H₂O)₆]³⁺`",
          "`[Sc(H₂O)₆]³⁺`",
        ],
        answerIndex: 3,
        explanation:
          "`Sc` (`Z = 21`) is `[Ar] 3d¹ 4s²`, so `Sc³⁺` is `[Ar] 3d⁰` — with zero `3d` electrons, no `d–d` transition can occur and `[Sc(H₂O)₆]³⁺` is colourless. `Ti³⁺` (`3d¹`), `Cu²⁺` (`3d⁹`), and `Cr³⁺` (`3d³`) all have incomplete `3d` sublevels and are coloured.",
        hints: [
          "A complex is colourless when the metal ion has `d⁰` or `d¹⁰`.",
          "Deduce the `3d^n` configuration for `Ti³⁺`, `Cu²⁺`, `Cr³⁺`, and `Sc³⁺`.",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "An aqueous complex ion shows a single strong visible absorption band centred at `λ = 600 nm` (orange). What colour does the solution appear to an observer?",
        options: [
          "Orange",
          "Blue",
          "Green",
          "Yellow",
        ],
        answerIndex: 1,
        explanation:
          "On the IB colour wheel, `600 nm` lies in the orange region (`585–647 nm`). The solution absorbs orange light and transmits the complementary colour directly opposite orange: **blue**.",
        hints: [
          "Never pick the absorbed colour itself — the observer sees what is TRANSMITTED!",
          "Find the colour opposite orange on the 6-sector IB colour wheel.",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "d-orbital-splitting-colour-hl",
        diagram: `<svg viewBox="0 0 420 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Crystal field splitting comparison between complex X with smaller gap and complex Y with larger gap">
  <rect x="0" y="0" width="420" height="185" rx="10" fill="#f8fafc"/>
  <text x="210" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Octahedral d-Orbital Splitting: Complex X vs Complex Y</text>
  <!-- Complex X -->
  <rect x="20" y="34" width="176" height="136" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="108" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">Complex X: [Cr(H₂O)₆]³⁺</text>
  <line x1="72" y1="86" x2="100" y2="86" stroke="#dc2626" stroke-width="3"/><line x1="116" y1="86" x2="144" y2="86" stroke="#dc2626" stroke-width="3"/>
  <line x1="56" y1="134" x2="82" y2="134" stroke="#2563eb" stroke-width="3"/><line x1="95" y1="134" x2="121" y2="134" stroke="#2563eb" stroke-width="3"/><line x1="134" y1="134" x2="160" y2="134" stroke="#2563eb" stroke-width="3"/>
  <line x1="108" y1="90" x2="108" y2="130" stroke="#ea580c" stroke-width="1.8"/>
  <text x="148" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#ea580c">ΔE_X</text>
  <text x="108" y="158" text-anchor="middle" font-size="9" fill="#475569">Smaller splitting</text>
  <!-- Complex Y -->
  <rect x="224" y="34" width="176" height="136" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="312" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Complex Y: [Cr(CN)₆]³⁻</text>
  <line x1="276" y1="68" x2="304" y2="68" stroke="#dc2626" stroke-width="3"/><line x1="320" y1="68" x2="348" y2="68" stroke="#dc2626" stroke-width="3"/>
  <line x1="260" y1="146" x2="286" y2="146" stroke="#2563eb" stroke-width="3"/><line x1="299" y1="146" x2="325" y2="146" stroke="#2563eb" stroke-width="3"/><line x1="338" y1="146" x2="364" y2="146" stroke="#2563eb" stroke-width="3"/>
  <line x1="312" y1="72" x2="312" y2="142" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="352" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#7c3aed">ΔE_Y</text>
  <text x="312" y="162" text-anchor="middle" font-size="9" fill="#475569">Larger splitting</text>
</svg>`,
        question:
          "Compare `[Cr(H₂O)₆]³⁺` (Complex X) with `[Cr(CN)₆]³⁻` (Complex Y) shown in the diagram. Which statement about their visible-light absorption is correct?",
        options: [
          "Complex Y absorbs light of higher frequency and shorter wavelength than Complex X because `CN⁻` is a stronger-field ligand than `H₂O`.",
          "Complex Y absorbs light of lower frequency and longer wavelength than Complex X because `CN⁻` carries a negative charge.",
          "Complex X absorbs light of higher frequency and shorter wavelength than Complex Y because `H₂O` is a neutral ligand.",
          "Both complexes absorb the exact same wavelength because both contain the same `Cr³⁺` (`3d³`) central metal ion.",
        ],
        answerIndex: 0,
        explanation:
          "In the spectrochemical series, `CN⁻` lies far above `H₂O`, giving `ΔE_Y > ΔE_X`. Because `ΔE = hν = hc / λ`, larger `ΔE` directly corresponds to **higher absorbed frequency `ν`** and **shorter absorbed wavelength `λ`**.",
        hints: [
          "Compare `ΔE_X` and `ΔE_Y` from the diagram and the spectrochemical series (`H₂O < CN⁻`).",
          "Use `ΔE = hν = hc / λ`: how do frequency and wavelength respond when `ΔE` gets bigger?",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "A white solid Period 3 oxide `Q` has a very high melting point, does not dissolve in water, and fails to react with `HCl(aq)`, yet dissolves in hot concentrated `NaOH(aq)`. What is `Q`?",
        options: [
          "Magnesium oxide, `MgO`",
          "Aluminium oxide, `Al₂O₃`",
          "Silicon dioxide, `SiO₂`",
          "Tetraphosphorus decaoxide, `P₄O₁₀`",
        ],
        answerIndex: 2,
        explanation:
          "`SiO₂` is a giant covalent solid (very high m.p., insoluble in water) that is **acidic**: it does NOT react with `HCl(aq)` (ruling out basic `MgO` and amphoteric `Al₂O₃`), but reacts with hot concentrated `NaOH(aq)` to form `Na₂SiO₃(aq)`. `P₄O₁₀` has a low melting point and reacts vigorously with water.",
        hints: [
          "Eliminate any oxide that reacts with `HCl(aq)` (all basic and amphoteric oxides).",
          "Check which remaining acidic Period 3 oxide is insoluble in water with a giant covalent network.",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Which sequence arranges the 18-electron isoelectronic ions `Ca²⁺`, `K⁺`, `Cl⁻`, and `S²⁻` in order of **decreasing** ionic radius?",
        options: [
          "`Ca²⁺ > K⁺ > Cl⁻ > S²⁻`",
          "`Cl⁻ > S²⁻ > Ca²⁺ > K⁺`",
          "`S²⁻ > Cl⁻ > K⁺ > Ca²⁺`",
          "`K⁺ > Ca²⁺ > S²⁻ > Cl⁻`",
        ],
        answerIndex: 2,
        explanation:
          "All four ions share the argon configuration (`1s² 2s² 2p⁶ 3s² 3p⁶`, `18 e⁻`), so their electron count and shielding are identical. Nuclear charge increases in the order `S²⁻ (16) < Cl⁻ (17) < K⁺ (19) < Ca²⁺ (20)`, pulling the electron cloud tighter; therefore radius decreases from `S²⁻` (largest) to `Ca²⁺` (smallest). Reversing the order (`Ca²⁺ > K⁺ > Cl⁻ > S²⁻`) is the classic trap of confusing increasing nuclear charge with increasing size.",
        hints: [
          "Check that all four ions contain `18` electrons, then list each ion's proton number (`Z`).",
          "Read the question direction carefully: **decreasing** radius means largest ion FIRST and smallest ion LAST.",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "In the acid-rain reaction `2NO₂(g) + H₂O(l) → HNO₂(aq) + HNO₃(aq)`, how does the oxidation state of nitrogen change?",
        options: [
          "Nitrogen changes from `+2` in `NO₂` to `+1` in `HNO₂` and `+3` in `HNO₃`.",
          "Nitrogen remains at `+4` in all three nitrogen-containing species because water is neutral.",
          "Nitrogen changes from `+4` in `NO₂` to `+2` in `HNO₂` and `+6` in `HNO₃`.",
          "Nitrogen disproportionates from `+4` in `NO₂` to `+3` in `HNO₂` and `+5` in `HNO₃`.",
        ],
        answerIndex: 3,
        explanation:
          "Assigning `H = +1` and `O = −2`: in `NO₂`, `x + 2(−2) = 0 → +4`; in `HNO₂`, `+1 + y + 2(−2) = 0 → +3`; in `HNO₃`, `+1 + z + 3(−2) = 0 → +5`. Nitrogen is simultaneously reduced (`+4 → +3`) and oxidized (`+4 → +5`), which is disproportionation. A common mistake is assuming oxide-plus-water reactions never involve redox—unlike `SO₃ + H₂O` or `P₄O₁₀ + H₂O`, `NO₂ + H₂O` IS a redox disproportionation.",
        hints: [
          "Calculate the oxidation state of `N` separately in `NO₂`, `HNO₂`, and `HNO₃` using `O = −2` and `H = +1`.",
          "Compare the reactant oxidation state (`+4`) with both products to spot simultaneous oxidation and reduction.",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q18",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transition-elements-complexes-hl",
        question:
          "What is the ground-state condensed electron configuration of a neutral chromium atom (`Cr`, `Z = 24`)?",
        options: [
          "`[Ar] 3d⁵ 4s¹`",
          "`[Ar] 3d⁴ 4s²`",
          "`[Ar] 3d⁶`",
          "`[Ar] 3d³ 4s² 4p¹`",
        ],
        answerIndex: 0,
        explanation:
          "Chromium (`Z = 24`) is one of the two essential IB Aufbau exceptions (`Cr` and `Cu`): placing one electron in each of the five `3d` orbitals and one in `4s` (`[Ar] 3d⁵ 4s¹`) avoids spin-pairing repulsion in `4s²` and lowers total electronic energy. Writing `[Ar] 3d⁴ 4s²` is the most frequent exam error from mechanically filling `4s` first without checking the `Cr`/`Cu` exceptions.",
        hints: [
          "Count how many electrons remain after the `[Ar]` core (`18` electrons): `24 − 18 = 6`.",
          "Recall the two first-row `d`-block Aufbau exceptions (`Cr` and `Cu`) that achieve a half-filled or filled `3d` sublevel.",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Why do aqueous solutions of scandium(III) salts (`Sc³⁺(aq)`) appear colourless and exhibit diamagnetism, despite scandium being in the `d`-block?",
        options: [
          "`Sc³⁺` has a completely filled `3d¹⁰` sublevel, leaving no unpaired electrons and no vacant `3d` orbitals.",
          "`Sc³⁺` cannot form coordinate bonds with water ligands, so its five `3d` orbitals remain completely unsplit.",
          "`Sc³⁺` has an empty `3d⁰` sublevel (`[Ar]`), leaving zero `3d` electrons for `d–d` transitions and all electrons paired.",
          "`Sc³⁺` absorbs only infrared radiation because its `+3` charge produces an unusually tiny crystal field splitting energy.",
        ],
        answerIndex: 2,
        explanation:
          "Neutral scandium (`Z = 21`) is `[Ar] 3d¹ 4s²`; losing all three valence electrons gives `Sc³⁺` with the noble-gas configuration `[Ar]` (`3d⁰`). With zero `3d` electrons, no `d–d` electronic excitation is possible (colourless) and all inner electrons are spin-paired (diamagnetic). A common trap is confusing `Sc³⁺` (`3d⁰`, empty) with `Zn²⁺` (`3d¹⁰`, full), or thinking `Sc³⁺` cannot coordinate water ligands (`[Sc(H₂O)₆]³⁺` does exist).",
        hints: [
          "Write the electron configuration of `Sc` (`Z = 21`) and then remove three electrons to form `Sc³⁺`.",
          "Distinguish why `Sc³⁺` is colourless (`d⁰`) from why `Zn²⁺` is colourless (`d¹⁰`).",
        ],
      },
      {
        id: "s3-1-periodicity-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "An aqueous octahedral complex ion shows a visible `d–d` absorption maximum at frequency `ν = 5.00 × 10¹⁴ s⁻¹`. Using `h = 6.63 × 10⁻³⁴ J s`, `c = 3.00 × 10⁸ m s⁻¹`, and `N_A = 6.02 × 10²³ mol⁻¹`, what are its molar splitting energy `ΔE` and observed colour?",
        options: [
          "`ΔE ≈ 200 kJ mol⁻¹`, observed colour **orange**",
          "`ΔE ≈ 200 kJ mol⁻¹`, observed colour **blue**",
          "`ΔE ≈ 332 kJ mol⁻¹`, observed colour **blue**",
          "`ΔE ≈ 200 kJ mol⁻¹`, observed colour **green**",
        ],
        answerIndex: 1,
        explanation:
          "Single-photon energy is `E = hν = 6.63 × 10⁻³⁴ × 5.00 × 10¹⁴ = 3.315 × 10⁻¹⁹ J`; multiplying by `N_A` and dividing by `1000` gives `ΔE = 3.315 × 10⁻¹⁹ × 6.02 × 10²³ / 1000 = 199.6 ≈ 200 kJ mol⁻¹`. Converting frequency to wavelength gives `λ = c / ν = (3.00 × 10⁸) / (5.00 × 10¹⁴) = 6.00 × 10⁻⁷ m = 600 nm` (orange absorbed, `585–647 nm`), so the complementary **blue** colour is observed. Picking **orange** is the classic trap of naming the absorbed colour rather than the transmitted complementary colour.",
        hints: [
          "Use `ΔE = (N_A × h × ν) / 1000` to obtain `ΔE` in `kJ mol⁻¹`.",
          "Find `λ = c / ν` in nanometres, identify the absorbed colour, and cross to the opposite side of the IB colour wheel.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER 3: HL Transition Metals, Catalysis & Crystal Field Theory (15 MCQs)
  // answerIndex spread: [3, 4, 4, 4]
  // ===========================================================================
  {
    id: "s3-1-periodicity-m3",
    title: "Paper 1A · HL Transition Elements & Crystal Field Theory",
    level: "HL",
    questions: [
      {
        id: "s3-1-periodicity-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Why do first-row transition metals exhibit multiple stable oxidation states, whereas Group 2 metals like calcium exhibit only `+2`?",
        options: [
          "Transition metals have much larger atomic radii than calcium, reducing all successive ionization energies equally.",
          "Transition metals possess paired `4p` electrons that can be lost alongside `4s` electrons without energy cost.",
          "Calcium cannot form cations with a noble-gas configuration, whereas transition metals reach `[Kr]` readily.",
          "The `4s` and `3d` sublevels in transition metals are very close in energy, so successive ionization energies rise gradually.",
        ],
        answerIndex: 3,
        explanation:
          "In transition elements, `4s` and `3d` sublevels have very similar energies, allowing variable numbers of electrons to be removed without a massive jump in ionization energy. In `Ca` (`[Ar] 4s²`), removing a third electron breaks into the inner `3p` shell, producing an enormous jump in `IE₃`.",
        hints: [
          "Compare the energy gap between the valence orbitals of `Fe` (`4s` and `3d`) versus `Ca` (`4s` and inner `3p`).",
          "Think about what a plot of successive ionization energies looks like for `Ca` vs `Mn`.",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Which three first-row `d`-block elements exhibit **ferromagnetism** at room temperature?",
        options: [
          "Chromium, manganese, and iron (`Cr, Mn, Fe`)",
          "Iron, cobalt, and nickel (`Fe, Co, Ni`)",
          "Titanium, vanadium, and chromium (`Ti, V, Cr`)",
          "Nickel, copper, and zinc (`Ni, Cu, Zn`)",
        ],
        answerIndex: 1,
        explanation:
          "Only **iron (`Fe`), cobalt (`Co`), and nickel (`Ni`)** among the first-row `d`-block metals form aligned long-range magnetic domains that retain permanent magnetism (**ferromagnetism**) after the external field is removed.",
        hints: [
          "Think of the classic magnetic metals found next to each other in Groups 8, 9, and 10.",
          "Eliminate diamagnetic `Zn` and non-ferromagnetic metals like `Ti` or `Cr`.",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transition-elements-complexes-hl",
        question:
          "In the Contact process (`2SO₂(g) + O₂(g) ⇌ 2SO₃(g)`), solid vanadium(V) oxide (`V₂O₅(s)`) serves as a catalyst. Which statement best describes its role?",
        options: [
          "It acts as a homogeneous catalyst that shifts the equilibrium position toward `SO₃` to increase yield.",
          "It acts as a heterogeneous catalyst that increases the enthalpy change (`ΔH`) of the forward reaction.",
          "It acts as a heterogeneous catalyst providing an alternative pathway with lower activation energy via variable vanadium oxidation states.",
          "It acts as a homogeneous catalyst that supplies oxygen permanently and is consumed stoichiometrically.",
        ],
        answerIndex: 2,
        explanation:
          "Solid `V₂O₅(s)` is in a different phase from gaseous `SO₂`/`O₂`, so it is a **heterogeneous** catalyst. It lowers activation energy `E_a` by cycling reversibly between `V(+5)` (`V₂O₅`) and `V(+4)` (`V₂O₄`) without being consumed and without changing `ΔH` or equilibrium yield.",
        hints: [
          "Check the physical state of `V₂O₅(s)` versus `SO₂(g)` and `O₂(g)`: homogeneous or heterogeneous?",
          "Remember that NO catalyst ever alters `ΔH` or the equilibrium position.",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "transition-elements-complexes-hl",
        question:
          "What are the coordination number and the oxidation state of iron in the tris(ethanedioato)ferrate complex ion, `[Fe(C₂O₄)₃]³⁻`?",
        options: [
          "Coordination number `6`, oxidation state `+3`",
          "Coordination number `3`, oxidation state `+3`",
          "Coordination number `6`, oxidation state `+6`",
          "Coordination number `3`, oxidation state `−3`",
        ],
        answerIndex: 0,
        explanation:
          "Each ethanedioate (oxalate) ligand `C₂O₄²⁻` is **bidentate** (donates 2 oxygen lone pairs) and carries charge `−2`. Thus `CN = 3 × 2 = 6`, and charge balance gives `x + 3(−2) = −3` → `x = +3`.",
        hints: [
          "Remember that `C₂O₄²⁻` is bidentate with charge `−2`.",
          "Solve `x + 3(−2) = −3` and multiply `3` ligands by `2` donor atoms per ligand.",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Which species **cannot** function as a ligand in a transition-metal complex ion?",
        options: [
          "Carbon monoxide, `CO`",
          "Hydroxide ion, `OH⁻`",
          "Ammonium ion, `NH₄⁺`",
          "Ethane-1,2-diamine, `H₂NCH₂CH₂NH₂`",
        ],
        answerIndex: 2,
        explanation:
          "A ligand must possess at least one **lone pair** of electrons to donate into a metal orbital. In `NH₄⁺`, nitrogen's lone pair has already formed a coordinate bond with `H⁺`, leaving zero lone pairs (plus positive–positive electrostatic repulsion with the metal cation!).",
        hints: [
          "Draw Lewis structures for all four species and look for a lone pair on a donor atom.",
          "Compare ammonia (`NH₃`, 1 lone pair) with ammonium (`NH₄⁺`).",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Which option correctly matches the coordination complex with its molecular geometry and coordination number?",
        options: [
          "`[CuCl₄]²⁻` — octahedral, coordination number `4`",
          "`[Ag(NH₃)₂]⁺` — bent, coordination number `2`",
          "`[Fe(EDTA)]⁻` — linear, coordination number `1`",
          "`[Pt(NH₃)₂Cl₂]` — square planar, coordination number `4`",
        ],
        answerIndex: 3,
        explanation:
          "Cisplatin `[Pt(NH₃)₂Cl₂]` (`d⁸` `Pt²⁺`) is **square planar** with `CN = 4`. `[CuCl₄]²⁻` is tetrahedral (`CN = 4`), `[Ag(NH₃)₂]⁺` is linear (`CN = 2`), and `[Fe(EDTA)]⁻` is octahedral (`CN = 6`).",
        hints: [
          "Check the denticity of `EDTA⁴⁻` and the geometry of 2-coordinate `[Ag(NH₃)₂]⁺`.",
          "Recall the anticancer drug cisplatin (`[Pt(NH₃)₂Cl₂]`): why does it have cis/trans isomers?",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "In an octahedral crystal field where six ligands approach along the `±x`, `±y`, and `±z` axes, why do the `d_x²−y²` and `d_z²` orbitals rise to a higher energy than `d_xy`, `d_xz`, and `d_yz`?",
        options: [
          "The `d_x²−y²` and `d_z²` orbitals lie further from the nucleus, so they attract incoming ligands more strongly.",
          "The lobes of `d_x²−y²` and `d_z²` point directly along the axes at ligand lone pairs, causing stronger electrostatic repulsion.",
          "The `d_xy`, `d_xz`, and `d_yz` orbitals form π bonds with water ligands that lower their principal quantum number.",
          "Electrons in `d_x²−y²` and `d_z²` always spin-pair first, creating additional inter-electronic repulsion.",
        ],
        answerIndex: 1,
        explanation:
          "Electrostatic repulsion between ligand lone pairs and metal `d` electrons is greatest where their electron clouds overlap most directly. Because `d_x²−y²` and `d_z²` lobes align directly along the Cartesian axes toward the six ligands, they experience greater repulsion and sit higher in energy than `d_xy, d_xz, d_yz` (whose lobes lie between axes).",
        hints: [
          "Picture where the lobes of `d_z²` and `d_x²−y²` point relative to six octahedral ligands along `±x, ±y, ±z`.",
          "Remember that ligand lone pairs and metal `d` electrons are BOTH negatively charged, so they repel!",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Why is an aqueous solution of `[Cu(H₂O)₆]²⁺` pale blue, whereas an aqueous solution of `[Zn(H₂O)₆]²⁺` is colourless?",
        options: [
          "`Cu²⁺` (`3d⁹`) has an incomplete `d` sublevel allowing visible `d–d` absorption, whereas `Zn²⁺` (`3d¹⁰`) has a full `d` sublevel preventing `d–d` transitions.",
          "`Cu²⁺` (`3d⁹`) emits blue photons as electrons drop between split `d` levels, whereas `Zn²⁺` emits only ultraviolet radiation.",
          "`H₂O` ligands split the `3d` orbitals of `Cu²⁺` into two levels, whereas `H₂O` ligands cannot coordinate to `Zn²⁺` ions.",
          "`Cu²⁺` has a smaller splitting energy `ΔE` than `Zn²⁺`, so `Zn²⁺` absorbs only infrared radiation beyond `700 nm`.",
        ],
        answerIndex: 0,
        explanation:
          "Although `H₂O` coordinates to both ions and splits their `3d` sublevels, `Zn²⁺` (`[Ar] 3d¹⁰`) has both the lower and upper `d` orbitals completely filled — no electron can be promoted (`d–d` transition is blocked). `Cu²⁺` (`[Ar] 3d⁹`) has a vacancy in the upper `d` level, so it absorbs orange-red light and transmits complementary blue light (never 'emits' blue light!).",
        hints: [
          "Compare the `3d` electron counts of `Cu²⁺` and `Zn²⁺`.",
          "Watch out for the classic IB trap word 'emits' — coloured complexes ABSORB and TRANSMIT!",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "d-orbital-splitting-colour-hl",
        diagram: `<svg viewBox="0 0 420 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Visible absorption spectrum of a transition metal complex with peak absorbance at 520 nm">
  <rect x="0" y="0" width="420" height="185" rx="10" fill="#f8fafc"/>
  <text x="210" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Visible Absorption Spectrum of Complex Z</text>
  <line x1="50" y1="34" x2="50" y2="146" stroke="#475569" stroke-width="1.5"/>
  <line x1="50" y1="146" x2="390" y2="146" stroke="#475569" stroke-width="1.5"/>
  <text x="20" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#475569" transform="rotate(-90 20 92)">Absorbance</text>
  <!-- Absorption peak around 520 nm (x = 50 + (520-400)/300 * 320 = 178) -->
  <path d="M58,143 C110,141 142,50 178,48 C214,50 250,141 378,144" fill="#bbf7d0" fill-opacity="0.55" stroke="#16a34a" stroke-width="2.5"/>
  <line x1="178" y1="48" x2="178" y2="146" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,3"/>
  <circle cx="178" cy="48" r="4" fill="#dc2626"/>
  <text x="228" y="60" font-size="10" font-weight="700" fill="#dc2626">λ_max = 520 nm</text>
  <g font-size="9.5" fill="#475569" text-anchor="middle">
    <text x="50" y="160">400</text><text x="157" y="160">500</text><text x="263" y="160">600</text><text x="370" y="160">700</text>
    <text x="210" y="176" font-weight="700">Wavelength λ (nm)</text>
  </g>
</svg>`,
        question:
          "Complex Z exhibits its absorption peak at `λ_max = 520 nm` as shown. Using `h = 6.63 × 10⁻³⁴ J s`, `c = 3.00 × 10⁸ m s⁻¹`, and `N_A = 6.02 × 10²³ mol⁻¹`, what are its molar splitting energy `ΔE` and observed colour?",
        options: [
          "`ΔE ≈ 230 kJ mol⁻¹`, observed colour **green**",
          "`ΔE ≈ 175 kJ mol⁻¹`, observed colour **red**",
          "`ΔE ≈ 383 kJ mol⁻¹`, observed colour **blue**",
          "`ΔE ≈ 230 kJ mol⁻¹`, observed colour **red**",
        ],
        answerIndex: 3,
        explanation:
          "Convert `λ = 520 × 10⁻⁹ m`: `E = hc / λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (5.20 × 10⁻⁷) = 3.825 × 10⁻¹⁹ J`. Per mole: `ΔE = 3.825 × 10⁻¹⁹ × 6.02 × 10²³ / 1000 = 230.3 ≈ 230 kJ mol⁻¹`. Since `520 nm` is **green** (`491–575 nm`), the complementary colour observed is **red**.",
        hints: [
          "Calculate `ΔE = (h × c × N_A) / (1000 × λ)` with `λ = 520 × 10⁻⁹ m`.",
          "Locate `520 nm` (green) on the IB colour wheel, then move directly across to the opposite sector.",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Four octahedral `Cr³⁺` complexes contain the ligands `Cl⁻`, `H₂O`, `NH₃`, and `CN⁻` respectively. Which sequence lists them in order of **increasing** crystal field splitting energy `ΔE`?",
        options: [
          "`[Cr(CN)₆]³⁻ < [Cr(NH₃)₆]³⁺ < [Cr(H₂O)₆]³⁺ < [CrCl₆]³⁻`",
          "`[Cr(H₂O)₆]³⁺ < [CrCl₆]³⁻ < [Cr(NH₃)₆]³⁺ < [Cr(CN)₆]³⁻`",
          "`[CrCl₆]³⁻ < [Cr(H₂O)₆]³⁺ < [Cr(NH₃)₆]³⁺ < [Cr(CN)₆]³⁻`",
          "`[CrCl₆]³⁻ < [Cr(NH₃)₆]³⁺ < [Cr(H₂O)₆]³⁺ < [Cr(CN)₆]³⁻`",
        ],
        answerIndex: 2,
        explanation:
          "Following the spectrochemical series (`I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < CO ≈ CN⁻`), splitting energy `ΔE` increases smoothly in the order `Cl⁻ < H₂O < NH₃ < CN⁻`.",
        hints: [
          "Recall the spectrochemical series order for `Cl⁻`, `H₂O`, `NH₃`, and `CN⁻`.",
          "Weak-field halide ligands lie at the bottom (`smallest ΔE`); `CN⁻` lies at the top (`largest ΔE`).",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Why does `[Fe(H₂O)₆]³⁺(aq)` have a larger crystal field splitting energy `ΔE` than `[Fe(H₂O)₆]²⁺(aq)`?",
        options: [
          "`Fe³⁺` has more `3d` electrons than `Fe²⁺`, increasing repulsion against the water ligands.",
          "`Fe³⁺` has a higher oxidation state and greater charge density, pulling `H₂O` ligands closer and increasing `d`-orbital repulsion.",
          "`[Fe(H₂O)₆]³⁺` adopts a tetrahedral geometry whereas `[Fe(H₂O)₆]²⁺` adopts an octahedral geometry.",
          "`H₂O` becomes a stronger-field ligand in the spectrochemical series only when bonded to `+3` cations.",
        ],
        answerIndex: 1,
        explanation:
          "Both complexes are octahedral with identical `H₂O` ligands. Because `Fe³⁺` has a higher positive charge and smaller ionic radius (higher charge density), it attracts the `H₂O` lone pairs closer to the nucleus, intensifying repulsion with the `d_x²−y²` and `d_z²` orbitals and widening `ΔE`.",
        hints: [
          "Identify which of the four `ΔE` factors differs between `[Fe(H₂O)₆]²⁺` and `[Fe(H₂O)₆]³⁺`.",
          "How does a higher cation charge affect metal–ligand distance and electrostatic splitting?",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "An octahedral cobalt(III) complex has a molar crystal field splitting energy `ΔE = 266 kJ mol⁻¹`. Using `h = 6.63 × 10⁻³⁴ J s`, `c = 3.00 × 10⁸ m s⁻¹`, and `N_A = 6.02 × 10²³ mol⁻¹`, what is the wavelength of light absorbed and the observed colour?",
        options: [
          "`λ ≈ 450 nm` (blue absorbed), observed colour **blue**",
          "`λ ≈ 600 nm` (orange absorbed), observed colour **blue**",
          "`λ ≈ 450 nm` (blue absorbed), observed colour **yellow**",
          "`λ ≈ 450 nm` (blue absorbed), observed colour **orange**",
        ],
        answerIndex: 3,
        explanation:
          "Rearranging `ΔE = h c N_A / λ` with `ΔE = 266 000 J mol⁻¹`: `λ = (6.02 × 10²³ × 6.63 × 10⁻³⁴ × 3.00 × 10⁸) / 266 000 = 4.50 × 10⁻⁷ m = 450 nm`. On the IB colour wheel, `450 nm` is **blue** (`424–491 nm`), so its complementary observed colour is **orange**.",
        hints: [
          "Convert `266 kJ mol⁻¹` to `266 000 J mol⁻¹` before solving `λ = N_A h c / ΔE`.",
          "Convert metres to nanometres (`× 10⁹`), then find the complementary colour opposite blue.",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Adding concentrated `HCl(aq)` to pink `[Co(H₂O)₆]²⁺(aq)` shifts the equilibrium to deep blue `[CoCl₄]²⁻(aq)`. Which two factors both contribute to a **smaller** splitting energy `ΔE` in `[CoCl₄]²⁻`?",
        options: [
          "`Cl⁻` is a stronger-field ligand than `H₂O`, and tetrahedral complexes have larger splitting than octahedral complexes.",
          "`Co²⁺` is oxidized to `Co³⁺`, and chloride ligands carry a negative charge.",
          "`Cl⁻` is a weaker-field ligand than `H₂O`, and tetrahedral geometry (`CN = 4`) splits `d` orbitals less than octahedral geometry (`CN = 6`).",
          "`Cl⁻` reduces the number of `3d` electrons on cobalt, and tetrahedral ligands approach directly along all three axes.",
        ],
        answerIndex: 2,
        explanation:
          "In `[Co(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CoCl₄]²⁻ + 6H₂O`, cobalt stays `+2` (`3d⁷`). Both replacing `H₂O` with weaker-field `Cl⁻` AND changing from 6-coordinate octahedral to 4-coordinate tetrahedral geometry (`Δ_t ≈ 4/9 Δ_o`) reduce `ΔE`, shifting absorption from green (~510 nm, pink seen) to longer-wavelength orange (~620 nm, blue seen).",
        hints: [
          "Check whether cobalt's oxidation state changes when forming `[CoCl₄]²⁻`.",
          "Compare `Cl⁻` vs `H₂O` in the spectrochemical series AND `CN = 4` tetrahedral vs `CN = 6` octahedral splitting.",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Which statement correctly explains why aqueous `Fe²⁺` ions effectively catalyse the slow homogeneous reaction between `S₂O₈²⁻(aq)` and `I⁻(aq)`?",
        options: [
          "Positive `Fe²⁺`/`Fe³⁺` ions attract negative reactants and interconvert between `+2` and `+3` oxidation states along a lower-`E_a` pathway.",
          "Solid `Fe²⁺` precipitates onto the reaction vessel walls, providing vacant `3d` orbitals for surface adsorption.",
          "`Fe²⁺` permanently oxidizes `I⁻` to `I₂` while remaining unchanged in the `+2` oxidation state throughout.",
          "`Fe²⁺` reacts with `S₂O₈²⁻` to raise the average kinetic energy of `I⁻` ions above the original activation energy.",
        ],
        answerIndex: 0,
        explanation:
          "Direct collision between `S₂O₈²⁻` and `I⁻` has a high `E_a` because two negatively charged anions repel each other. Positively charged `Fe²⁺` reduces `S₂O₈²⁻` (`2Fe²⁺ + S₂O₈²⁻ → 2Fe³⁺ + 2SO₄²⁻`), and `Fe³⁺` then oxidizes `I⁻` (`2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂`), regenerating `Fe²⁺` via two low-`E_a` steps.",
        hints: [
          "Think about why `S₂O₈²⁻` and `I⁻` react slowly without a catalyst (look at their charges!).",
          "Recall how homogeneous transition-metal catalysts work: cycling between two accessible oxidation states.",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Two octahedral complexes of the same `d³` metal ion, `P` (yellow) and `Q` (green), each show a single `d–d` absorption band in the visible spectrum. Which conclusion is valid?",
        options: [
          "Complex `Q` has a larger splitting energy `ΔE` than Complex `P` because green light has a shorter wavelength than yellow light.",
          "Complex `P` has a larger splitting energy `ΔE` than Complex `Q` because `P` absorbs violet light (`~410 nm`) whereas `Q` absorbs red light (`~670 nm`).",
          "Complex `P` and Complex `Q` have identical splitting energies `ΔE`, differing only in the concentration of the solution.",
          "Complex `Q` contains a stronger-field ligand than Complex `P` because `Q` transmits shorter-wavelength green light.",
        ],
        answerIndex: 1,
        explanation:
          "Use the complementary colour wheel! Yellow Complex `P` absorbs **violet** light (`400–424 nm`, short `λ`, **large `ΔE`**), whereas green Complex `Q` absorbs **red** light (`647–700 nm`, long `λ`, **small `ΔE`**). Never compare the wavelengths of the *transmitted* colours directly without converting to *absorbed* colours first!",
        hints: [
          "First convert each OBSERVED colour (yellow and green) into its ABSORBED complementary colour!",
          "Then apply `ΔE = hc / λ`: shorter absorbed wavelength = larger `ΔE`.",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transition-elements-complexes-hl",
        question:
          "In which coordination complex does the central transition-metal atom have an oxidation state of **`0`**?",
        options: [
          "`[Ni(CO)₄]`",
          "`[CuCl₄]²⁻`",
          "`[Ag(NH₃)₂]⁺`",
          "`[Pt(NH₃)₂Cl₂]`",
        ],
        answerIndex: 0,
        explanation:
          "Carbon monoxide (`CO`) is a neutral monodentate ligand (`charge = 0`), and `[Ni(CO)₄]` is an uncharged complex, so `x + 4(0) = 0 → Ni = 0`. By contrast, `[CuCl₄]²⁻` has `Cu = +2`, `[Ag(NH₃)₂]⁺` has `Ag = +1`, and `[Pt(NH₃)₂Cl₂]` has `Pt = +2` (because two `Cl⁻` ligands contribute `−2`). A common trap is assuming `CO` carries a negative charge like `CN⁻` or assuming every neutral complex has a metal in the `0` oxidation state (`[Pt(NH₃)₂Cl₂]` is neutral yet has `Pt = +2`).",
        hints: [
          "Apply `q_complex = OS_metal + Σq_ligands` to each complex.",
          "Remember that `CO` and `NH₃` are neutral (`0`), while `Cl⁻` carries a `−1` charge.",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Why is finely divided solid iron (`Fe(s)`) an effective heterogeneous catalyst in the Haber process (`N₂(g) + 3H₂(g) ⇌ 2NH₃(g)`)?",
        options: [
          "Solid iron dissolves into the gas phase to shift the equilibrium constant `K_c` toward ammonia.",
          "Solid iron donates `4s` electrons permanently to `N₂` gas to form an ionic iron nitride product.",
          "Solid iron uses vacant and partially filled `3d` orbitals to adsorb reactant gases, weakening reactant bonds and lowering `E_a`.",
          "Solid iron raises the average kinetic energy of nitrogen molecules so more collisions exceed the original activation energy.",
        ],
        answerIndex: 2,
        explanation:
          "As a heterogeneous catalyst (solid phase with gaseous reactants), `Fe(s)` uses partially filled and vacant `3d` orbitals at its surface to **adsorb** `N₂` and `H₂` molecules, weakening the strong `N≡N` and `H−H` covalent bonds and providing an alternative pathway with lower activation energy `E_a`. Claiming the catalyst alters `K_c` or increases molecular kinetic energy (which only raising temperature does) are classic kinetics misconceptions.",
        hints: [
          "Recall how transition-metal surfaces interact with gaseous reactants using `3d` orbitals.",
          "Eliminate any statement claiming a catalyst changes `K_c` or raises reactant kinetic energy.",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "An aqueous solution of a transition-metal complex appears **violet** to an observer. Using the IB colour wheel, which wavelength range of visible light is most strongly absorbed?",
        options: [
          "`400–424 nm` (violet)",
          "`491–575 nm` (green)",
          "`647–700 nm` (red)",
          "`575–585 nm` (yellow)",
        ],
        answerIndex: 3,
        explanation:
          "To appear **violet**, the complex must transmit violet wavelengths and absorb the complementary colour directly opposite violet on the IB colour wheel: **yellow (`575–585 nm`)**. Choosing `400–424 nm` (violet) is the most common error—that is the wavelength range *transmitted* to the eye (and if a complex absorbed `400–424 nm`, it would appear yellow instead).",
        hints: [
          "The question gives the OBSERVED (transmitted) colour and asks for the ABSORBED wavelength range.",
          "Locate violet on the 6-sector IB colour wheel and cross straight through the centre to its complement.",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Four octahedral complexes of the same `d³` metal ion contain `I⁻`, `H₂O`, `en`, and `CN⁻` ligands respectively. Which sequence lists these ligands in order of **increasing absorbed wavelength (`λ_max`)** of their complexes?",
        options: [
          "`CN⁻ < en < H₂O < I⁻`",
          "`I⁻ < H₂O < en < CN⁻`",
          "`en < CN⁻ < H₂O < I⁻`",
          "`I⁻ < en < H₂O < CN⁻`",
        ],
        answerIndex: 0,
        explanation:
          "In the spectrochemical series, splitting energy `ΔE` increases as `I⁻ < H₂O < en < CN⁻`. Because `ΔE = hc / λ`, absorbed wavelength `λ` is **inversely** proportional to `ΔE`: the strongest-field ligand (`CN⁻`) has the largest `ΔE` and the **shortest** absorbed `λ`, while `I⁻` has the smallest `ΔE` and the **longest** absorbed `λ`. Giving `I⁻ < H₂O < en < CN⁻` is the classic inverse-proportionality trap of ranking by `ΔE` instead of `λ`.",
        hints: [
          "First rank the four ligands from smallest `ΔE` to largest `ΔE` using the spectrochemical series.",
          "Now invert the order using `λ = hc / ΔE`: largest `ΔE` produces the SHORTEST absorbed wavelength!",
        ],
      },
      {
        id: "s3-1-periodicity-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "A hypothetical octahedral `d³` complex ion has an unusually large molar crystal field splitting energy of `ΔE = 380 kJ mol⁻¹`. Using `h = 6.63 × 10⁻³⁴ J s`, `c = 3.00 × 10⁸ m s⁻¹`, and `N_A = 6.02 × 10²³ mol⁻¹`, what visual appearance is predicted for its aqueous solution?",
        options: [
          "Deep yellow, because it absorbs short-wavelength violet light at `415 nm`.",
          "Colourless, because its absorbed wavelength (`315 nm`) lies in the ultraviolet region outside `400–700 nm`.",
          "Deep green, because its absorbed wavelength (`680 nm`) lies at the red edge of the visible spectrum.",
          "Bright orange, because its high splitting energy causes excited electrons to emit visible photons.",
        ],
        answerIndex: 1,
        explanation:
          "Converting `ΔE = 3.80 × 10⁵ J mol⁻¹` and solving `λ = N_A h c / ΔE = (6.02 × 10²³ × 6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (3.80 × 10⁵) = 3.15 × 10⁻⁷ m = 315 nm`. Visible light spans `400–700 nm` (`170–300 kJ mol⁻¹`); because `315 nm` is invisible ultraviolet radiation, all visible wavelengths pass through unabsorbed and the solution appears **colourless**. A common misconception is assuming every incomplete-`d` complex must appear coloured regardless of whether `ΔE` falls inside the visible energy window.",
        hints: [
          "Calculate `λ = N_A × h × c / ΔE` after converting `380 kJ mol⁻¹` into `J mol⁻¹`.",
          "Compare your calculated `λ` (in `nm`) against the visible spectrum range (`400–700 nm`).",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER 4: SL Periodicity, Group Trends & Oxidation States (20 MCQs)
  // answerIndex spread: [5, 5, 5, 5]
  // ===========================================================================
  {
    id: "s3-1-periodicity-m4",
    title: "MCQ Paper 4 · SL Periodicity, Groups & Oxidation States",
    level: "SL",
    questions: [
      {
        id: "s3-1-periodicity-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Which orbital block and period contain the element with ground-state electron configuration `1s² 2s² 2p⁶ 3s² 3p⁴`?",
        options: [
          "`s`-block, Period 3",
          "`p`-block, Period 3",
          "`p`-block, Period 4",
          "`d`-block, Period 3",
        ],
        answerIndex: 1,
        explanation:
          "The highest occupied principal energy level is `n = 3`, placing the element (sulfur, `Z = 16`) in **Period 3**, and the highest-energy electrons occupy the `3p` sublevel, placing it in the **`p`-block**. Students often confuse the number of valence electrons in `3p` (`4`) with the period number, wrongly picking Period 4.",
        hints: [
          "Period number equals the highest occupied principal energy level (`n`).",
          "The orbital block is named after the sublevel receiving the highest-energy electrons.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Using the qualitative approximation `Z_eff ≈ Z − S` (where `S` is the number of inner-shell core electrons), which Period 3 element has valence electrons experiencing `Z_eff ≈ +4`?",
        options: [
          "Magnesium (`Mg`, `Z = 12`)",
          "Aluminium (`Al`, `Z = 13`)",
          "Sulfur (`S`, `Z = 16`)",
          "Silicon (`Si`, `Z = 14`)",
        ],
        answerIndex: 3,
        explanation:
          "Every Period 3 element has the neon core (`1s² 2s² 2p⁶`, so `S = 10` core electrons). For silicon (`Z = 14`), `Z_eff ≈ 14 − 10 = +4`. A frequent error is subtracting only the `1s²` electrons (`S = 2`) or confusing valence-electron count with core-electron count (`S`).",
        hints: [
          "Every Period 3 element has the same number of inner-shell core electrons (`[Ne]` = `10`).",
          "Solve `Z − 10 = 4` to identify the atomic number `Z`.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Why does covalent atomic radius increase going down Group 17 from fluorine (`Z = 9`) to iodine (`Z = 53`), even though nuclear charge rises sharply?",
        options: [
          "Each step down the group adds a new occupied principal energy level, markedly increasing distance and inner-shell shielding.",
          "Effective nuclear charge drops to zero down Group 17 because outer `p` electrons completely cancel nuclear attraction.",
          "The number of valence electrons increases from `7` in fluorine to `17` in iodine, causing stronger outer-shell repulsion.",
          "Down Group 17, electrons fill lower-energy `s` orbitals that extend further from the nucleus than `p` orbitals.",
        ],
        answerIndex: 0,
        explanation:
          "Moving from `F` (`n = 2`) to `I` (`n = 5`) adds three additional principal energy levels; the rapid increase in valence distance (`r`) and inner-shell shielding (`S`) outweighs the larger nuclear charge (`Z`), weakening net attraction and expanding the atom. Saying the valence-electron count increases down a group is a classic trap—all Group 17 atoms have exactly `7` valence electrons.",
        hints: [
          "Identify what changes structurally at every step moving down a vertical group.",
          "Compare the number of occupied main shells (`n`) and inner core electrons in `F` versus `I`.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Across Period 2 (`Li` to `Ne`), first ionization energy increases overall but shows two localized decreases. Between which two pairs of consecutive elements do these decreases occur?",
        options: [
          "`Li → Be` and `C → N`",
          "`B → C` and `O → F`",
          "`Be → B` and `N → O`",
          "`Be → B` and `O → F`",
        ],
        answerIndex: 2,
        explanation:
          "Across Period 2 (mirroring `Mg → Al` and `P → S` in Period 3), `IE₁` dips at **Group 2 → 13 (`Be → B`)** because boron's outer electron enters the higher-energy `2p` sublevel shielded by filled `2s²`, and at **Group 15 → 16 (`N → O`)** due to spin–pair repulsion in oxygen's doubly occupied `2p⁴` orbital. Picking `O → F` misses that fluorine's higher `Z_eff` restores the upward trend after pairing already began at oxygen.",
        hints: [
          "Map the two classic `IE₁` anomaly group pairs: Group 2 → 13 and Group 15 → 16.",
          "Identify which elements occupy Groups 2, 13, 15, and 16 in Period 2.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Which equation accurately defines the **first electron affinity** (`EA₁`) of sulfur?",
        options: [
          "`S(g) + e⁻ → S⁻(g)`",
          "`S(s) + e⁻ → S⁻(g)`",
          "`S(g) + 2e⁻ → S²⁻(g)`",
          "`S⁻(g) + e⁻ → S²⁻(g)`",
        ],
        answerIndex: 0,
        explanation:
          "First electron affinity is the enthalpy change when 1 mole of isolated **gaseous atoms** gains 1 mole of electrons to form 1 mole of gaseous `1−` ions: `S(g) + e⁻ → S⁻(g)`. Writing `S(g) + 2e⁻ → S²⁻(g)` combines `EA₁ + EA₂` rather than defining `EA₁`, `S⁻(g) + e⁻ → S²⁻(g)` is the endothermic **second** electron affinity (`EA₂`), and `S(s)` includes atomization enthalpy.",
        hints: [
          "Check both the physical state of sulfur (must be isolated gaseous atoms!) and the number of electrons gained (`1`).",
          "Distinguish first electron affinity (`X → X⁻`) from second electron affinity (`X⁻ → X²⁻`).",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "A neutral sodium atom (`160 pm`) is much larger than a neutral chlorine atom (`100 pm`), yet the sodium ion (`Na⁺`, `102 pm`) is much smaller than the chloride ion (`Cl⁻`, `181 pm`). Why does the size order reverse upon ion formation?",
        options: [
          "Sodium gains protons during ionization while chlorine loses protons, reversing their nuclear charges.",
          "Chloride loses its inner `n = 1` shell while sodium adds a fourth shell to reach a stable noble-gas octet.",
          "Sodium's valence shell expands due to spin–pair repulsion while chlorine shrinks due to metallic bonding.",
          "`Na⁺` loses its entire `n = 3` shell leaving two occupied shells, whereas `Cl⁻` keeps three shells expanded by extra electron repulsion.",
        ],
        answerIndex: 3,
        explanation:
          "Neutral `Na` (`[Ne] 3s¹`) and `Cl` (`[Ne] 3s² 3p⁵`) both have three occupied shells, so `Cl`'s higher `Z_eff` makes it smaller. Upon ionization, `Na⁺` (`1s² 2s² 2p⁶`) drops down to **two** occupied shells with a higher proton-to-electron ratio, whereas `Cl⁻` (`[Ne] 3s² 3p⁶`) keeps **three** shells and expands due to increased inter-electronic repulsion at constant `Z = 17`. Never claim protons change during chemical ionization—`Z` is fixed for each element!",
        hints: [
          "Compare the number of occupied principal shells in `Na⁺` (`2,8`) versus `Cl⁻` (`2,8,8`).",
          "Recall how gaining an electron affects inter-electronic repulsion when nuclear charge stays unchanged.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Which sequence arranges the elements `Cs`, `Na`, `Mg`, and `Cl` in order of **increasing metallic character**?",
        options: [
          "`Cs < Na < Mg < Cl`",
          "`Cl < Mg < Na < Cs`",
          "`Mg < Cl < Na < Cs`",
          "`Cl < Na < Mg < Cs`",
        ],
        answerIndex: 1,
        explanation:
          "Metallic character reflects how readily an element loses valence electrons (low `IE₁`, low `χ`), so it decreases left → right across a period (`Na > Mg > Cl`) and increases down a group (`Cs > Na`). Thus increasing metallic character is `Cl < Mg < Na < Cs`. Reversing to `Cs < Na < Mg < Cl` is the classic trap of ordering by electronegativity instead of metallic character.",
        hints: [
          "Where on the periodic table is metallic character strongest (bottom-left) and weakest (top-right)?",
          "Check the requested order: **increasing** means least metallic (non-metal) first and most metallic last.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Why is the second ionization energy (`IE₂`) of sodium (`4562 kJ mol⁻¹`) dramatically larger than the second ionization energy of magnesium (`1451 kJ mol⁻¹`)?",
        options: [
          "Sodium has a higher nuclear charge than magnesium, attracting its second electron much more tightly.",
          "Magnesium removes its second electron from a `3p` orbital, whereas sodium removes its second electron from a `3s` orbital.",
          "Removing a second electron from `Na⁺` breaks into the inner `n = 2` shell closer to the nucleus with less shielding, whereas `Mg⁺` loses a `3s` electron.",
          "The `Na⁺` ion has a larger ionic radius than `Mg⁺`, increasing the energy needed to overcome shielding.",
        ],
        answerIndex: 2,
        explanation:
          "`Na⁺` has the noble-gas configuration `1s² 2s² 2p⁶`, so its second ionization removes a core `2p` electron from the much closer `n = 2` shell shielded by only `2` inner electrons. By contrast, `Mg⁺` (`[Ne] 3s¹`) still removes a valence `3s` electron shielded by `10` core electrons. Claiming sodium has a higher nuclear charge than magnesium swaps `Z = 11` and `Z = 12`.",
        hints: [
          "Write the electron configurations of `Na⁺` and `Mg⁺` before removing the second electron.",
          "Compare which principal energy level (`n = 2` vs `n = 3`) the second electron comes from in each ion.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Define",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Which statement accurately defines **electronegativity** (`χ`) according to the IB Chemistry syllabus?",
        options: [
          "The enthalpy change when one mole of isolated gaseous atoms gains one mole of free electrons.",
          "The minimum energy required to remove one mole of electrons from one mole of gaseous atoms.",
          "The electrostatic attraction between a metal cation and delocalized electrons in a solid metallic lattice.",
          "The relative ability of an atom in a covalent bond to attract a shared pair of electrons toward itself.",
        ],
        answerIndex: 3,
        explanation:
          "Electronegativity specifically describes an atom's attraction for a **shared pair of electrons within a covalent bond** (a relative dimensionless scale peaking at `F = 4.0`). Confusing electronegativity with electron affinity (an isolated gaseous atom gaining a free electron) or ionization energy (removing an electron) is a frequent exam pitfall.",
        hints: [
          "Distinguish properties of isolated gaseous atoms (`IE₁`, `EA₁`) from properties of bonded atoms (`χ`).",
          "Recall which bond type (`covalent`) electronegativity applies to.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "An unknown Period 3 element `Y` has successive ionization energies (in `kJ mol⁻¹`): `IE₁ = 738`, `IE₂ = 1451`, `IE₃ = 7733`, `IE₄ = 10 543`. What is the identity of `Y` and the formula of its oxide?",
        options: [
          "Magnesium (`Mg`); oxide formula `MgO`",
          "Aluminium (`Al`); oxide formula `Al₂O₃`",
          "Sodium (`Na`); oxide formula `Na₂O`",
          "Silicon (`Si`); oxide formula `SiO₂`",
        ],
        answerIndex: 0,
        explanation:
          "The huge multiplicative jump (>5×) occurs between `IE₂` (`1451`) and `IE₃` (`7733`), proving `Y` has **two** valence electrons and belongs to Group 2. In Period 3, Group 2 is **magnesium (`Mg`)**, which forms `Mg²⁺` and combines with `O²⁻` to give `MgO`. Picking aluminium (`Al`) miscounts the jump as occurring after `IE₃` instead of after `IE₂`.",
        hints: [
          "Locate the largest relative jump between consecutive ionization energies (`IE_n → IE_{n+1}`).",
          "The number of electrons removed BEFORE that huge jump equals the number of valence electrons.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "group-trends-period3-oxides",
        question:
          "Which balanced ionic equation correctly represents the reaction of solid potassium metal with cold water?",
        options: [
          "`K(s) + H₂O(l) → K⁺(aq) + OH⁻(aq) + H₂(g)`",
          "`2K(s) + 2H₂O(l) → 2K⁺(aq) + 2OH⁻(aq) + H₂(g)`",
          "`2K(s) + 2H₂O(l) → K₂O(aq) + 2H₂(g)`",
          "`2K(s) + H₂O(l) → 2K⁺(aq) + O²⁻(aq) + H₂(g)`",
        ],
        answerIndex: 1,
        explanation:
          "Group 1 metals react vigorously with water to form aqueous metal cations, hydroxide ions (`pH 12–14`), and hydrogen gas: `2K(s) + 2H₂O(l) → 2K⁺(aq) + 2OH⁻(aq) + H₂(g)` (`2 K`, `4 H`, `2 O`, net charge `0` on both sides). Writing `K(s) + H₂O(l) → K⁺ + OH⁻ + H₂` fails to balance hydrogen (`2 H` left vs `3 H` right), and bare `O²⁻` ions cannot survive in aqueous solution.",
        hints: [
          "Count hydrogen atoms on both sides carefully—evolving diatomic `H₂(g)` requires a factor of `2`.",
          "Remember soluble alkali hydroxides exist as dissociated `M⁺(aq)` and `OH⁻(aq)` ions in water.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "group-trends-period3-oxides",
        question:
          "Aqueous bromine (`Br₂(aq)`) is shaken with aqueous potassium iodide (`KI(aq)`), and then a layer of non-polar hexane is added. What reaction occurs and what colour is observed in the hexane layer?",
        options: [
          "No displacement reaction occurs, and the hexane layer stays pale yellow from unreacted `KI`.",
          "`I⁻` reduces water to `H₂(g)`, and the hexane layer turns pale green from dissolved bromine.",
          "`Br₂` oxidizes `I⁻` to `I₂` (`Br₂ + 2I⁻ → 2Br⁻ + I₂`), and dissolved `I₂` turns the hexane layer violet.",
          "`Br₂` is oxidized by `I⁻` to `BrO⁻`, and the hexane layer turns colourless as iodine precipitates.",
        ],
        answerIndex: 2,
        explanation:
          "Because oxidizing power decreases down Group 17 (`Cl₂ > Br₂ > I₂`), bromine is a stronger oxidizing agent than iodine and displaces it: `Br₂(aq) + 2I⁻(aq) → 2Br⁻(aq) + I₂(aq)`. While aqueous `I₂` appears brown, non-polar `I₂` extracts preferentially into hexane to give a characteristic **violet** solution. Students often mistake the aqueous colour (brown) or think `Br₂` is too weak to displace `I⁻` (confusing it with `I₂ + Br⁻`, which gives no reaction).",
        hints: [
          "Compare the oxidizing strengths of `Br₂` and `I₂` down Group 17.",
          "Recall the distinct colour of molecular iodine (`I₂`) dissolved in non-polar hexane versus water.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "group-trends-period3-oxides",
        question:
          "Which Period 3 oxide dissolves in water via a reversible equilibrium to produce a weak acidic solution of `pH ≈ 2–3`?",
        options: [
          "Sulfur dioxide (`SO₂`), forming sulfurous acid (`H₂SO₃`)",
          "Sulfur trioxide (`SO₃`), forming sulfuric acid (`H₂SO₄`)",
          "Silicon dioxide (`SiO₂`), forming silicic acid (`H₂SiO₃`)",
          "Magnesium oxide (`MgO`), forming magnesium hydroxide (`Mg(OH)₂`)",
        ],
        answerIndex: 0,
        explanation:
          "Gaseous `SO₂` reacts reversibly with water (`SO₂(g) + H₂O(l) ⇌ H₂SO₃(aq)`) to give a weakly acidic solution (`pH ≈ 2–3`). A frequent error is picking `SO₃`, which forms **strong** sulfuric acid (`H₂SO₄`, `pH ≈ 0–1`), or assuming acidic `SiO₂` dissolves in water (`SiO₂` is completely insoluble and leaves water at `pH 7`).",
        hints: [
          "Distinguish the two sulfur oxides: `SO₂` (weak acid `H₂SO₃`, `pH ≈ 2–3`) vs `SO₃` (strong acid `H₂SO₄`, `pH ≈ 0–1`).",
          "Check which acidic Period 3 oxides actually dissolve in pure water.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "group-trends-period3-oxides",
        question:
          "Which row correctly matches each Period 3 oxide (`MgO`, `SiO₂`, and `SO₃`) with its bonding and structure?",
        options: [
          "`MgO`: giant metallic; `SiO₂`: giant ionic; `SO₃`: giant covalent network",
          "`MgO`: giant ionic; `SiO₂`: simple molecular covalent; `SO₃`: simple molecular covalent",
          "`MgO`: simple molecular covalent; `SiO₂`: giant covalent network; `SO₃`: giant ionic",
          "`MgO`: giant ionic; `SiO₂`: giant covalent network; `SO₃`: simple molecular covalent",
        ],
        answerIndex: 3,
        explanation:
          "Across Period 3, decreasing electronegativity difference `Δχ` with oxygen shifts oxide structure smoothly: `MgO` is **giant ionic**, `SiO₂` is a **3D giant covalent network** (not discrete molecules like `CO₂`!), and `SO₃` is **simple molecular covalent**. Treating `SiO₂` as simple molecular covalent by false analogy with `CO₂` is one of the most common Period 3 misconceptions.",
        hints: [
          "Recall how `Δχ` between the Period 3 element and oxygen changes from `Mg` → `Si` → `S`.",
          "Remember that `SiO₂` is quartz (a giant covalent network, m.p. `1710 °C`), NOT a gas of discrete molecules like `CO₂`.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "Which balanced equation correctly represents amphoteric aluminium oxide acting as a **base** with dilute hydrochloric acid?",
        options: [
          "`Al₂O₃(s) + 3HCl(aq) → 2AlCl₃(aq) + 3H₂O(l)`",
          "`Al₂O₃(s) + 6HCl(aq) → Al₂Cl₆(s) + 3H₂(g)`",
          "`Al₂O₃(s) + 6HCl(aq) → 2AlCl₃(aq) + 3H₂O(l)`",
          "`Al₂O₃(s) + 2HCl(aq) + 3H₂O(l) → 2Al(OH)₄Cl(aq)`",
        ],
        answerIndex: 2,
        explanation:
          "When acting as a base, `Al₂O₃` neutralizes acid to form salt plus water: `Al₂O₃(s) + 6HCl(aq) → 2AlCl₃(aq) + 3H₂O(l)` (`2 Al`, `6 Cl`, `6 H`, `3 O` balanced on both sides). Writing `3HCl` fails to balance chlorine (`3` vs `6`), and writing `H₂(g)` confuses a metal-plus-acid reaction with a metal-oxide-plus-acid neutralization.",
        hints: [
          "Each `Al³⁺` requires three `Cl⁻` ions (`AlCl₃`), and there are two `Al` atoms in `Al₂O₃`.",
          "Count `Cl` and `H` atoms on both sides to check balance, and confirm `H₂O` (not `H₂`) is formed.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "What is the oxidation state of chlorine in the perchlorate ion (`ClO₄⁻`), and what is the oxidation state of oxygen in barium peroxide (`BaO₂`)?",
        options: [
          "`Cl = +8` and `O = −2`",
          "`Cl = +7` and `O = −1`",
          "`Cl = +7` and `O = −2`",
          "`Cl = +5` and `O = −1`",
        ],
        answerIndex: 1,
        explanation:
          "In `ClO₄⁻`, assigning `O = −2` gives `x + 4(−2) = −1 → x = +7`. In `BaO₂`, Group 2 barium has a fixed oxidation state of `+2` (overriding oxygen's default `−2`), so `+2 + 2y = 0 → y = −1` (a peroxide!). Choosing `Cl = +8` forgets the `−1` overall ion charge, and choosing `O = −2` ignores the Group 2 fixed-state rule (which would impossibly force `Ba = +4`).",
        hints: [
          "For `ClO₄⁻`, set the sum of oxidation states equal to the ion charge `−1`.",
          "In `BaO₂`, barium is a Group 2 metal—its `+2` oxidation state takes priority over oxygen's default value!",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q17",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "group-trends-period3-oxides",
        question:
          "Which option uses BOTH the correct IUPAC Stock name for `FeCl₃` AND the correct IB sign convention for the oxidation state of iron?",
        options: [
          "Iron(III) chloride; oxidation state written as `+3`",
          "Iron(III) chloride; oxidation state written as `3+`",
          "Iron trichloride; oxidation state written as `3+`",
          "Iron(II) chloride; oxidation state written as `+2`",
        ],
        answerIndex: 0,
        explanation:
          "In `FeCl₃`, three `Cl⁻` (`−1`) ions balance one iron atom in the `+3` oxidation state, named **iron(III) chloride** with Roman numerals. Crucially, IB convention writes the sign **before** the digit for oxidation states (`+3`), whereas `3+` denotes an **ionic charge** (`Fe³⁺`). Confusing `+3` and `3+` is a routinely penalized IB notation error.",
        hints: [
          "Deduce iron's oxidation state from three `Cl` atoms (`−1` each) in neutral `FeCl₃`.",
          "Check the IB sign rule: sign BEFORE digit = oxidation state; sign AFTER digit = ionic charge.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "group-trends-period3-oxides",
        question:
          "Which sequence arranges the Group 17 halide ions `F⁻`, `Cl⁻`, `Br⁻`, and `I⁻` in order of **increasing reducing power**?",
        options: [
          "`I⁻ < Br⁻ < Cl⁻ < F⁻`",
          "`Cl⁻ < F⁻ < Br⁻ < I⁻`",
          "`F⁻ < Cl⁻ < Br⁻ < I⁻`",
          "`F⁻ < Br⁻ < Cl⁻ < I⁻`",
        ],
        answerIndex: 2,
        explanation:
          "A reducing agent loses electrons (`2X⁻ → X₂ + 2e⁻`). Moving down Group 17 from `F⁻` to `I⁻`, ionic radius and inner-shell shielding increase, so the outer electron is held much less tightly and is lost far more easily; therefore reducing power increases `F⁻ < Cl⁻ < Br⁻ < I⁻` (the exact reverse of halogen oxidizing power `F₂ > Cl₂ > Br₂ > I₂`). Picking `I⁻ < Br⁻ < Cl⁻ < F⁻` confuses halide reducing power with halogen oxidizing power.",
        hints: [
          "Remember that a reducing agent DONATES (loses) an electron (`2X⁻ → X₂ + 2e⁻`).",
          "Which halide ion has the largest radius and weakest nuclear pull on its outer electrons?",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "group-trends-period3-oxides",
        question:
          "At the bond-breaking level, why does dissolving ionic `Na₂O(s)` in water generate `OH⁻` ions whereas dissolving covalent `SO₃(l)` in water generates `H⁺` ions (`H₂SO₄`)?",
        options: [
          "`Na₂O` donates `H⁺` ions directly to water, while `SO₃` releases free `O²⁻` ions that remove `OH⁻` from water.",
          "`Na₂O` splits water homolytically into `OH` radicals, while `SO₃` breaks its `S=O` bonds into free sulfur cations.",
          "`Na₂O` reacts with dissolved `CO₂` to precipitate `Na₂CO₃`, while `SO₃` oxidizes water molecules to oxygen gas.",
          "Ionic `Na₂O` releases bare `O²⁻` ions that strip `H⁺` from water, whereas `δ+` sulfur in covalent `SO₃` accepts a water lone pair and releases `H⁺`.",
        ],
        answerIndex: 3,
        explanation:
          "In ionic `Na₂O`, free `O²⁻` ions carry high negative charge density and act as strong Brønsted–Lowry bases, pulling `H⁺` off water (`O²⁻ + H₂O → 2OH⁻`). In covalent `SO₃`, electronegative oxygens withdraw electron density leaving sulfur strongly `δ+`; water donates a lone pair to sulfur and loses a proton, producing acidic `H₂SO₄`. Assuming `SO₃` releases bare `O²⁻` ions ignores its covalent molecular bonding.",
        hints: [
          "Compare the bonding in `Na₂O` (discrete `Na⁺` and `O²⁻` ions) with `SO₃` (polar covalent `S=O` bonds).",
          "Trace which bond breaks: does `O²⁻` accept `H⁺` from `H₂O`, or does `H₂O` attack a `δ+` sulfur atom?",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "group-trends-period3-oxides",
        question:
          "A student states that the hydrolysis `P₄O₁₀(s) + 6H₂O(l) → 4H₃PO₄(aq)` is a redox reaction because a molecular oxide reacts with water to produce an acid. Which evaluation is correct?",
        options: [
          "The student is correct: phosphorus is oxidized from `+2.5` in `P₄O₁₀` to `+5` in `H₃PO₄` while hydrogen is reduced.",
          "The student is incorrect: phosphorus remains `+5`, oxygen remains `−2`, and hydrogen remains `+1`, so no electron transfer occurs.",
          "The student is correct: oxygen is oxidized from `−2` in `P₄O₁₀` to `−1` in `H₃PO₄` as covalent bonds rearrange.",
          "The student is incorrect only because `H₃PO₄` is alkaline; phosphorus is still reduced from `+10` to `+5`.",
        ],
        answerIndex: 1,
        explanation:
          "Calculating oxidation states: in `P₄O₁₀`, `4x + 10(−2) = 0 → P = +5`; in `H₃PO₄`, `3(+1) + y + 4(−2) = 0 → P = +5`, with `O = −2` and `H = +1` throughout. Because NO oxidation state changes, Period 3 oxide hydrolyses (`Na₂O`, `MgO`, `P₄O₁₀`, `SO₂`, `SO₃` with water) are acid–base/hydration reactions, NOT redox reactions. Forgetting to divide by `4` phosphorus atoms (giving `+10`) is a frequent calculation mistake.",
        hints: [
          "Calculate the oxidation state of phosphorus in `P₄O₁₀` AND in `H₃PO₄`.",
          "A reaction is only redox if at least one element changes its oxidation state.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q21",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "An element has the ground-state electron configuration `1s² 2s² 2p⁶ 3s² 3p⁶ 4s²`. To which **period**, **group**, and **orbital block** does it belong?",
        options: [
          "Period 2, Group 4, s-block",
          "Period 4, Group 2, s-block",
          "Period 4, Group 12, d-block",
          "Period 3, Group 2, p-block",
        ],
        answerIndex: 1,
        explanation:
          "The highest occupied principal energy level is `n = 4` (Period 4), the outermost sublevel being filled is `4s` (s-block), and it contains two valence electrons (`4s²`), placing the element (calcium, `Z = 20`) in **Group 2**. Swapping the principal quantum number `4` and valence electron count `2` produces the distractor Period 2, Group 4.",
        hints: [
          "Period number equals the highest occupied main shell `n`; block matches the sublevel of the highest-energy valence electrons.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q22",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "Which balanced chemical equation correctly represents amphoteric aluminium oxide (`Al₂O₃`) acting as an **acid** with aqueous sodium hydroxide?",
        options: [
          "`Al₂O₃(s) + 2NaOH(aq) → 2Al(OH)₃(s) + Na₂O(aq)`",
          "`Al₂O₃(s) + 6NaOH(aq) → 2AlNa₃(s) + 3H₂O(l)`",
          "`Al₂O₃(s) + 2NaOH(aq) + 3H₂O(l) → 2NaAl(OH)₄(aq)`",
          "`Al₂O₃(s) + NaOH(aq) + H₂O(l) → NaAl(OH)₄(aq)`",
        ],
        answerIndex: 2,
        explanation:
          "Acting as an acid toward aqueous `NaOH`, aluminium oxide dissolves to form soluble sodium tetrahydroxoaluminate: `Al₂O₃(s) + 2NaOH(aq) + 3H₂O(l) → 2NaAl(OH)₄(aq)` (2 Al, 2 Na, 8 O, 8 H on both sides). Using only `1 NaOH` and `1 H₂O` leaves the aluminium, oxygen, and hydrogen atoms unbalanced, while forming `Na₂O(aq)` is chemically impossible in water.",
        hints: [
          "Amphoteric `Al₂O₃` reacts with `NaOH(aq)` and water to form the soluble aluminate salt `NaAl(OH)₄(aq)`.",
          "Check exact atom counts for Al, Na, O, and H on both sides of the arrow.",
        ],
      },
      {
        id: "s3-1-periodicity-m4-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "What is the oxidation state of **sulfur** in the hydrogensulfite ion (`HSO₃⁻`) and of **nitrogen** in the ammonium ion (`NH₄⁺`), respectively?",
        options: [
          "`+6` and `−3`",
          "`+4` and `+3`",
          "`+2` and `−5`",
          "`+4` and `−3`",
        ],
        answerIndex: 3,
        explanation:
          "In `HSO₃⁻`, setting `(+1) + x + 3(−2) = −1` gives `x − 5 = −1`, so `S = +4`. In `NH₄⁺`, setting `y + 4(+1) = +1` gives `y = −3`. Assigning `+6` for sulfur mistakenly applies the sulfate (`SO₄²⁻`) oxidation state, while `+3` for nitrogen drops the minus sign when subtracting `+4` from `+1`.",
        hints: [
          "Remember the sum of oxidation states equals the overall charge of each polyatomic ion (`−1` for `HSO₃⁻`, `+1` for `NH₄⁺`).",
          "Take `H = +1` (bonded to non-metals) and `O = −2` (not a peroxide or fluoride).",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER 5: SL–HL Synthesis: Trends, Oxides & Transition Complexes (20 MCQs)
  // answerIndex spread: [5, 5, 5, 5]
  // ===========================================================================
  {
    id: "s3-1-periodicity-m5",
    title: "MCQ Paper 5 · SL–HL Synthesis: Trends, Oxides & Complexes",
    level: "HL",
    questions: [
      {
        id: "s3-1-periodicity-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Why do all Group 1 alkali metals (`Li`, `Na`, `K`, `Rb`, `Cs`) undergo closely similar reactions with water and halogens?",
        options: [
          "They share the same number of occupied principal energy levels and identical covalent atomic radii.",
          "They possess the same nuclear charge and experience identical inner-shell shielding of their core electrons.",
          "They share the same valence electron configuration (`ns¹`) and therefore each lose one outer electron to form `+1` ions.",
          "They all have identical first ionization energies and melting points across the vertical group.",
        ],
        answerIndex: 2,
        explanation:
          "Vertical groups collect elements with the **same valence electron configuration** (`ns¹` for Group 1), so every alkali metal reacts by losing its single outer `s` electron to form `M⁺` cations and analogous products (`MOH`, `MCl`). Similar reactions do not mean *identical* values: `IE₁`, atomic radius, melting point and the vigour of the reaction all change markedly down the group.",
        hints: [
          "Recall what atomic property is shared by every element in a vertical group of the periodic table.",
          "Eliminate any option claiming atomic radius, nuclear charge, or `IE₁` stays constant down Group 1.",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Using the qualitative estimate `Z_eff ≈ Z − S`, lithium (`Li`), sodium (`Na`), and potassium (`K`) all give `Z_eff ≈ +1`. Using Coulomb's law (`F ∝ (Z_eff · e) / r²`), why does `IE₁` still decrease sharply from `Li` to `K`?",
        options: [
          "Each step down the group adds a new principal energy level, greatly increasing valence distance `r` and weakening attraction as `1/r²`.",
          "Nuclear charge decreases from `Li` to `K`, reducing the numerator of Coulomb's law down Group 1.",
          "Valence electrons move into `p` sublevels down Group 1, introducing strong spin–pair repulsion in `K`.",
          "Inner core electrons attract the outer `s` electron more strongly in `K`, pushing `Z_eff` below zero.",
        ],
        answerIndex: 0,
        explanation:
          "Although qualitative `Z − S` remains approximately `+1` down Group 1, moving from `2s¹` (`Li`) to `3s¹` (`Na`) to `4s¹` (`K`) adds full electron shells, increasing both core shielding and the distance `r` between the nucleus and valence electron. Because electrostatic force varies inversely with `r²`, a larger radius strongly reduces attraction and lowers `IE₁`. A common trap is thinking constant `Z − S` implies constant ionization energy.",
        hints: [
          "Look at the denominator of Coulomb's law: {{F ∝ (Z_eff * e) / r^2}}.",
          "How does the distance `r` of the outermost `ns¹` electron change from `Li` (`n = 2`) to `K` (`n = 4`)?",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "How do the radii of a neutral iron atom (`Fe`), an iron(II) ion (`Fe²⁺`), and an iron(III) ion (`Fe³⁺`) compare?",
        options: [
          "`Fe < Fe²⁺ < Fe³⁺`, because higher positive charge pushes the remaining electrons further outward.",
          "`Fe²⁺ < Fe³⁺ < Fe`, because `Fe²⁺` has a filled `4s` shell while `Fe³⁺` has extra `3d` repulsion.",
          "`Fe = Fe²⁺ = Fe³⁺`, because all three species have the same atomic number (`Z = 26`).",
          "`Fe > Fe²⁺ > Fe³⁺`, because removing electrons leaves the same `+26` nucleus pulling fewer electrons with less repulsion.",
        ],
        answerIndex: 3,
        explanation:
          "Removing electrons from `Fe` (`[Ar] 3d⁶ 4s²`) to form `Fe²⁺` (`[Ar] 3d⁶`, losing the outer `n = 4` shell) and then `Fe³⁺` (`[Ar] 3d⁵`) keeps nuclear charge constant at `+26` while lowering electron count and inter-electronic repulsion. The higher proton-to-electron ratio pulls the remaining electron cloud tighter at each step (`Fe > Fe²⁺ > Fe³⁺`). Assuming identical `Z` means identical radius overlooks both shell loss and electron–electron repulsion.",
        hints: [
          "Compare the proton-to-electron ratio (`26/26`, `26/24`, `26/23`) and occupied shells across `Fe`, `Fe²⁺`, and `Fe³⁺`.",
          "Cations always shrink further as more electrons are removed from the same element.",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Across Period 3, between which two consecutive elements does first ionization energy decrease specifically because of **spin–pair repulsion** in a doubly occupied `3p` orbital?",
        options: [
          "Between magnesium (`Mg`) and aluminium (`Al`)",
          "Between phosphorus (`P`) and sulfur (`S`)",
          "Between sodium (`Na`) and magnesium (`Mg`)",
          "Between chlorine (`Cl`) and argon (`Ar`)",
        ],
        answerIndex: 1,
        explanation:
          "Phosphorus (`[Ne] 3s² 3p³`) has three unpaired electrons in separate `3p` orbitals, whereas sulfur (`[Ne] 3s² 3p⁴`) must place its fourth `3p` electron into an already occupied `3p` orbital; **spin–pair repulsion** slightly lowers `IE₁(S)` (`1000 kJ mol⁻¹`) below `IE₁(P)` (`1012 kJ mol⁻¹`). Selecting `Mg → Al` is the classic exam mix-up—that dip arises from entering a higher-energy `3p` sublevel shielded by `3s²`, NOT spin–pair repulsion.",
        hints: [
          "Distinguish the two Period 3 `IE₁` dips: `Mg → Al` (`3s² → 3p¹` sublevel jump) vs `P → S` (`3p³ → 3p⁴` orbital pairing).",
          "Which element is the first in Period 3 to put two electrons inside the same `3p` orbital?",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Which set of FOUR atomic and ionic radius comparisons for Period 3 species is **completely correct**?",
        options: [
          "`Na < Na⁺`, `Cl > Cl⁻`, `Al³⁺ < Mg²⁺`, and `S²⁻ > Cl⁻`",
          "`Na > Na⁺`, `Cl < Cl⁻`, `Al³⁺ > Mg²⁺`, and `S²⁻ < Cl⁻`",
          "`Na > Na⁺`, `Cl > Cl⁻`, `Al³⁺ < Mg²⁺`, and `S²⁻ < Cl⁻`",
          "`Na > Na⁺`, `Cl < Cl⁻`, `Al³⁺ < Mg²⁺`, and `S²⁻ > Cl⁻`",
        ],
        answerIndex: 3,
        explanation:
          "Check each relationship from Period 3 data: (1) cation smaller than parent atom (`Na 160 pm > Na⁺ 102 pm`), (2) anion larger than parent atom (`Cl 100 pm < Cl⁻ 181 pm`), (3) isoelectronic `10 e⁻` cations shrink with higher `Z` (`Al³⁺ 54 pm < Mg²⁺ 72 pm`), and (4) isoelectronic `18 e⁻` anions shrink with higher `Z` (`S²⁻ 184 pm > Cl⁻ 181 pm`). A common trap is reversing the anion comparison (`S²⁻` vs `Cl⁻`) because `Cl` has more protons.",
        hints: [
          "Verify parent-atom vs ion rules first: cations shrink (`M > M^n+`) and anions expand (`X < X^n−`).",
          "Then apply the isoelectronic rule (higher `Z` = smaller ion) separately to `Al³⁺/Mg²⁺` and `S²⁻/Cl⁻`.",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "group-trends-period3-oxides",
        question:
          "Which Period 3 oxide does NOT conduct electricity as a solid, yet conducts electricity well when melted?",
        options: [
          "Silicon dioxide, `SiO₂`",
          "Magnesium oxide, `MgO`",
          "Tetraphosphorus decaoxide, `P₄O₁₀`",
          "Sulfur dioxide, `SO₂`",
        ],
        answerIndex: 1,
        explanation:
          "`MgO` has a **giant ionic** lattice: in the solid state `Mg²⁺` and `O²⁻` ions are fixed in place (insulator), but upon melting the ions become free to move and carry electric charge. By contrast, `SiO₂` (giant covalent network) and `P₄O₁₀`/`SO₂` (simple covalent molecules) contain no mobile ions or delocalized electrons even when molten. Students often wrongly assume `SiO₂` conducts when molten because its melting point is high like an ionic oxide.",
        hints: [
          "Which type of bonding produces mobile charged ions ONLY in the liquid (molten) or aqueous state?",
          "Eliminate all giant covalent and simple molecular covalent Period 3 oxides.",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "What are the oxidation states of hydrogen in lithium aluminium hydride (`LiAlH₄`) and sulfur in the sulfite ion (`SO₃²⁻`)?",
        options: [
          "`H = −1` in `LiAlH₄` and `S = +4` in `SO₃²⁻`",
          "`H = +1` in `LiAlH₄` and `S = +4` in `SO₃²⁻`",
          "`H = −1` in `LiAlH₄` and `S = +6` in `SO₃²⁻`",
          "`H = +1` in `LiAlH₄` and `S = +2` in `SO₃²⁻`",
        ],
        answerIndex: 0,
        explanation:
          "In the metal hydride `LiAlH₄`, fixed benchmarks `Li = +1` and `Al = +3` give `+1 + 3 + 4x = 0 → x = −1` for hydrogen. In `SO₃²⁻`, assigning `O = −2` gives `y + 3(−2) = −2 → y = +4` for sulfur. Assigning `H = +1` automatically is a classic trap in metal hydrides, and picking `S = +6` confuses sulfite (`SO₃²⁻`) with sulfate (`SO₄²⁻`) or forgets the `−2` ion charge.",
        hints: [
          "In `LiAlH₄`, Group 1 `Li` (`+1`) and `Al` (`+3`) have fixed oxidation states that override hydrogen's default `+1`.",
          "For `SO₃²⁻`, solve `y + 3(−2) = −2` (not `= 0`).",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "group-trends-period3-oxides",
        question:
          "Why does the acid–base character of Period 3 oxides shift from basic (`Na₂O`, `MgO`) through amphoteric (`Al₂O₃`) to acidic (`SiO₂`, `P₄O₁₀`, `SO₂`, `SO₃`)?",
        options: [
          "Atomic radius increases across Period 3, making non-metal oxides release `O²⁻` ions more readily than metal oxides.",
          "Oxygen becomes progressively more electronegative across Period 3, turning covalent oxides into giant ionic lattices.",
          "Element electronegativity increases across Period 3, decreasing `Δχ` with oxygen and shifting bonding from ionic basic to covalent acidic.",
          "Effective nuclear charge decreases across Period 3, causing oxides on the right to form strong metallic lattices.",
        ],
        answerIndex: 2,
        explanation:
          "Moving across Period 3 from `Na` (`χ = 0.9`) to `S` (`χ = 2.6`), Pauling electronegativity rises steadily, reducing `Δχ` with oxygen (`χ = 3.4`). Bonding therefore shifts from giant ionic lattices containing basic `O²⁻` proton acceptors (`Na₂O`, `MgO`) through ionic with covalent character (`Al₂O₃`, amphoteric) to covalent oxides (`SiO₂`, `P₄O₁₀`, `SO₂`, `SO₃`) that behave as acids. Remember that oxygen's own electronegativity never changes—it is the Period 3 element's `χ` that increases.",
        hints: [
          "Track how electronegativity (`χ`) changes from `Na` (`0.9`) to `S` (`2.6`) and what happens to `Δχ` with oxygen.",
          "Link the bonding shift (giant ionic → covalent) directly to the basic → amphoteric → acidic trend.",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "group-trends-period3-oxides",
        question:
          "Which pair of oxides has BOTH IUPAC Stock names written correctly?",
        options: [
          "`Cu₂O`: copper(II) oxide; `MnO₂`: manganese(II) oxide",
          "`Cu₂O`: copper(I) oxide; `MnO₂`: manganese(IV) oxide",
          "`Cu₂O`: copper(I) oxide; `MnO₂`: manganese(II) oxide",
          "`Cu₂O`: copper(II) oxide; `MnO₂`: manganese(IV) oxide",
        ],
        answerIndex: 1,
        explanation:
          "In `Cu₂O`, `2x + (−2) = 0 → Cu = +1` (**copper(I) oxide**). In `MnO₂`, `y + 2(−2) = 0 → Mn = +4` (**manganese(IV) oxide**). The classic student trap is reading the subscript `2` in `Cu₂O` or `MnO₂` directly as the Roman numeral `(II)` instead of solving for the metal's oxidation state!",
        hints: [
          "Roman numerals denote the metal's OXIDATION STATE, never the subscript count in the formula!",
          "Solve `2x − 2 = 0` for `Cu₂O` and `y + 2(−2) = 0` for `MnO₂`.",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "group-trends-period3-oxides",
        question:
          "A `0.050 mol` piece of solid sodium (`Na`) reacts completely with excess cold water to produce `0.500 dm³` of solution at `298 K`. What amount of `H₂(g)` is evolved and what is the `pH` of the resulting solution?",
        options: [
          "`0.050 mol H₂(g)` and `pH = 13.0`",
          "`0.025 mol H₂(g)` and `pH = 12.7`",
          "`0.050 mol H₂(g)` and `pH = 1.0`",
          "`0.025 mol H₂(g)` and `pH = 13.0`",
        ],
        answerIndex: 3,
        explanation:
          "From `2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)`: the `Na : H₂` ratio is `2 : 1`, so `n(H₂) = 0.050 / 2 = 0.025 mol`. Meanwhile `Na : OH⁻` is `1 : 1`, giving `n(OH⁻) = 0.050 mol` and `[OH⁻] = 0.050 / 0.500 = 0.100 mol dm⁻³` → `[H⁺] = K_w / [OH⁻] = 1.00 × 10⁻¹⁴ / 0.100 = 1.00 × 10⁻¹³ mol dm⁻³` → `pH = 13.0` (HL route: `pOH = 1.0`, so `pH = 14.0 − 1.0`). Common traps are reporting `1.0` as the `pH` or forgetting to halve `n(Na)` for diatomic `H₂`.",
        hints: [
          "Write the balanced equation `2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)` and check both molar ratios.",
          "Compute `[OH⁻] = n(NaOH) / 0.500`, then use `K_w = [H⁺][OH⁻]` to find `[H⁺]` and `pH` (HL: `pH = 14.0 − pOH`).",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Which condensed ground-state electron configurations are correct for a neutral copper atom (`Cu`, `Z = 29`) and a copper(I) ion (`Cu⁺`)?",
        options: [
          "`Cu`: `[Ar] 3d⁹ 4s²` and `Cu⁺`: `[Ar] 3d⁸ 4s²`",
          "`Cu`: `[Ar] 3d⁹ 4s²` and `Cu⁺`: `[Ar] 3d⁹ 4s¹`",
          "`Cu`: `[Ar] 3d¹⁰ 4s¹` and `Cu⁺`: `[Ar] 3d¹⁰`",
          "`Cu`: `[Ar] 3d¹⁰ 4s¹` and `Cu⁺`: `[Ar] 3d⁹ 4s¹`",
        ],
        answerIndex: 2,
        explanation:
          "Copper (`Z = 29`) is the second IB Aufbau exception, adopting a filled `3d¹⁰` sublevel: `Cu` is `[Ar] 3d¹⁰ 4s¹`. Upon ionization, the `4s` electron is always removed before `3d` electrons, yielding `Cu⁺` as `[Ar] 3d¹⁰` (colourless and diamagnetic). Writing `[Ar] 3d⁹ 4s²` for neutral `Cu`, or removing a `3d` electron to get `[Ar] 3d⁹ 4s¹` for `Cu⁺`, violates both the copper Aufbau exception and the `4s`-first ionization rule.",
        hints: [
          "Recall the two first-row `d`-block Aufbau exceptions (`Cr` and `Cu`).",
          "Which sublevel (`4s` or `3d`) loses an electron first when `Cu` forms `Cu⁺`?",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Across the first-row `d`-block (`Sc` to `Zn`), which element achieves the highest stable oxidation state, and why?",
        options: [
          "Manganese (`Mn`), reaching `+7` in `MnO₄⁻` by utilizing both `4s²` and all five `3d⁵` valence electrons.",
          "Zinc (`Zn`), reaching `+12` by utilizing both `4s²` and all ten `3d¹⁰` electrons in covalent bonding.",
          "Iron (`Fe`), reaching `+8` in `FeO₄` because iron has the highest effective nuclear charge in the `3d` row.",
          "Chromium (`Cr`), reaching `+7` in `Cr₂O₇²⁻` because its neutral atom has six unpaired electrons.",
        ],
        answerIndex: 0,
        explanation:
          "Maximum oxidation state climbs steadily from `Sc (+3)` → `Ti (+4)` → `V (+5)` → `Cr (+6)` and peaks at **`Mn (+7)`** (`[Ar] 3d⁵ 4s²`, e.g. `MnO₄⁻`), where all seven `4s` and `3d` electrons participate. Beyond manganese, higher nuclear charge holds `3d` electrons too tightly for all valence electrons to be removed. Note that chromium's maximum oxidation state in `Cr₂O₇²⁻` is `+6`, not `+7`.",
        hints: [
          "Count total `4s + 3d` valence electrons up to half-filled `3d⁵` (`Sc` = 3, `Ti` = 4, `V` = 5, `Cr` = 6, `Mn` = 7).",
          "Check the oxidation state of `Mn` in permanganate (`MnO₄⁻`) vs `Cr` in dichromate (`Cr₂O₇²⁻`).",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Ethanedioate (`C₂O₄²⁻`) is a bidentate ligand with a `−2` charge. What are the oxidation state of cobalt and the coordination number of the complex ion `[Co(NH₃)₄(C₂O₄)]⁺`?",
        options: [
          "Oxidation state `+1`, coordination number `5`",
          "Oxidation state `+2`, coordination number `6`",
          "Oxidation state `+3`, coordination number `5`",
          "Oxidation state `+3`, coordination number `6`",
        ],
        answerIndex: 3,
        explanation:
          "For charge balance: `NH₃` is neutral (`0`) and `C₂O₄²⁻` has charge `−2`, so `x + 4(0) + (−2) = +1 → Co = +3`. For coordination number: four monodentate `NH₃` ligands form `4` coordinate bonds and one bidentate `C₂O₄²⁻` ligand forms `2` coordinate bonds, giving `CN = 4 + 2 = 6` (octahedral). Answering `CN = 5` is the classic trap of counting ligand *species* (`4 + 1 = 5`) instead of coordinate *bonds* (`4 + 2 = 6`).",
        hints: [
          "Solve `x + 4(0) + (−2) = +1` for the oxidation state of cobalt.",
          "Count coordinate bonds (`Σ ligand count × denticity`), remembering `C₂O₄²⁻` is bidentate (`2`).",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Which pair of `d`-block cations are BOTH **diamagnetic** (weakly repelled by a magnetic field because all electrons are paired)?",
        options: [
          "`Cu²⁺` and `Zn²⁺`",
          "`Cu⁺` and `Ti⁴⁺`",
          "`Ti³⁺` and `Sc³⁺`",
          "`Fe³⁺` and `Mn²⁺`",
        ],
        answerIndex: 1,
        explanation:
          "A species is diamagnetic when it has **zero unpaired electrons**. `Cu⁺` (`[Ar] 3d¹⁰`) has five completely paired `3d` orbitals, and `Ti⁴⁺` (`[Ar] 3d⁰`, losing both `4s²` and both `3d²` electrons from `Z = 22`) has an empty `3d` sublevel with all core electrons paired. By contrast, `Cu²⁺` (`3d⁹`, 1 unpaired), `Ti³⁺` (`3d¹`, 1 unpaired), and `Fe³⁺`/`Mn²⁺` (`3d⁵`, 5 unpaired each) are all paramagnetic. Confusing `Cu⁺` (`d¹⁰`) with `Cu²⁺` (`d⁹`) is a frequent slip.",
        hints: [
          "Write the `3d` electron count of every ion after removing `4s` electrons first.",
          "Only `d⁰` and `d¹⁰` ions have zero unpaired `3d` electrons.",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Which statement accurately describes the `EDTA⁴⁻` ligand and the manganese oxidation state in the chelate complex ion `[Mn(EDTA)]²⁻`?",
        options: [
          "`EDTA⁴⁻` is hexadentate using 2 N and 4 O⁻ donor atoms (`CN = 6`), and manganese has oxidation state `+2`.",
          "`EDTA⁴⁻` is tetradentate using 4 O⁻ donor atoms (`CN = 4`), and manganese has oxidation state `+2`.",
          "`EDTA⁴⁻` is hexadentate using 4 N and 2 O⁻ donor atoms (`CN = 6`), and manganese has oxidation state `+6`.",
          "`EDTA⁴⁻` is monodentate using 1 N donor atom (`CN = 1`), and manganese has oxidation state `−2`.",
        ],
        answerIndex: 0,
        explanation:
          "`EDTA⁴⁻` (ethylenediaminetetraacetate) is a **hexadentate** ligand with **2 nitrogen** and **4 carboxylate oxygen (`O⁻`)** donor atoms, wrapping around the metal ion to form six coordinate bonds (`CN = 6`, octahedral). Charge balance gives `x + (−4) = −2 → Mn = +2`. Thinking `EDTA⁴⁻` is tetradentate because its charge is `4−` (forgetting the two neutral amine nitrogen lone pairs!) is a classic HL exam trap.",
        hints: [
          "Don't confuse the `4−` charge of `EDTA⁴⁻` (from four `−COO⁻` groups) with its total denticity (`6`)!",
          "Solve `OS(Mn) + (−4) = −2` for the oxidation state of manganese.",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Why are aqueous solutions of main-group salts such as `NaCl(aq)` and `MgCl₂(aq)` completely colourless?",
        options: [
          "Main-group cations cannot be hydrated by water molecules, so no electrostatic interaction occurs in solution.",
          "Main-group cations have tiny `d–d` splitting energies that absorb only low-energy radio waves.",
          "Main-group cations lack partially filled `d` orbitals, and their large `s–p` energy gaps absorb only invisible UV radiation.",
          "Main-group cations absorb all visible wavelengths equally and then emit white light back to the observer.",
        ],
        answerIndex: 2,
        explanation:
          "Transition complexes are coloured because crystal-field `d–d` splittings (`150–300 kJ mol⁻¹`) match the visible-light window (`400–700 nm`, `170–300 kJ mol⁻¹`). Main-group cations (`Na⁺`, `Mg²⁺`, `Al³⁺`) have no incomplete `d` sublevel; promoting an electron across their huge `s–p` or shell energy gap requires high-energy **ultraviolet** photons, so all visible light is transmitted unabsorbed. Note that `Na⁺` and `Mg²⁺` ARE strongly hydrated in water—hydration alone does not produce colour.",
        hints: [
          "Compare the energy gap needed to excite an electron in `Na⁺`/`Mg²⁺` (`s–p` / shell gap) versus a split `3d` sublevel.",
          "Which region of the electromagnetic spectrum lies at higher energy than violet (`400 nm`)?",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Which statement accurately explains why an aqueous solution of `[Ni(H₂O)₆]²⁺` appears green when illuminated with white light?",
        options: [
          "Excited `3d` electrons in `Ni²⁺` fall back to the lower `d` level and emit green photons at `530 nm`.",
          "A `3d` electron absorbs red visible photons for a `d–d` transition, and the remaining complementary green wavelengths are transmitted.",
          "Water ligands absorb green light directly and reflect green photons off the nickel(II) nucleus.",
          "The octahedral complex absorbs green photons (`491–575 nm`) and transmits all red photons to the observer.",
        ],
        answerIndex: 1,
        explanation:
          "In `[Ni(H₂O)₆]²⁺` (`3d⁸`), a lower-energy `d` electron absorbs **red** visible light (`647–700 nm`, whose photon energy matches `ΔE`) to undergo a `d–d` transition; the unabsorbed complementary **green** light is **transmitted** to the eye, while excited electrons relax mainly via non-radiative vibrational heat loss. Claiming the complex *emits* green light or *absorbs* green light are the two classic IB crystal-field traps.",
        hints: [
          "Eliminate any explanation that says the complex 'emits' its observed colour!",
          "Use the IB colour wheel: if a solution looks green, which complementary colour is absorbed?",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "An aqueous octahedral transition-metal complex shows its single `d–d` absorption maximum at `λ_max = 415 nm`. Using `h = 6.63 × 10⁻³⁴ J s`, `c = 3.00 × 10⁸ m s⁻¹`, and `N_A = 6.02 × 10²³ mol⁻¹`, what are its molar splitting energy `ΔE` and observed colour?",
        options: [
          "`ΔE ≈ 289 kJ mol⁻¹`, observed colour **yellow**",
          "`ΔE ≈ 289 kJ mol⁻¹`, observed colour **violet**",
          "`ΔE ≈ 173 kJ mol⁻¹`, observed colour **yellow**",
          "`ΔE ≈ 479 kJ mol⁻¹`, observed colour **orange**",
        ],
        answerIndex: 0,
        explanation:
          "Convert `λ = 415 × 10⁻⁹ m`: `ΔE = N_A h c / (1000 × λ) = (6.02 × 10²³ × 6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (1000 × 4.15 × 10⁻⁷) = 288.5 ≈ 289 kJ mol⁻¹`. On the IB colour wheel, `415 nm` falls in the **violet** sector (`400–424 nm`), so the complementary observed colour directly opposite violet is **yellow**. Picking **violet** forgets to take the complement, and `479` confuses the single-photon mantissa (`4.79 × 10⁻¹⁹ J`) with the molar value in `kJ mol⁻¹`.",
        hints: [
          "Calculate `ΔE = (6.02 × 10²³ × 6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (1000 × 415 × 10⁻⁹)`.",
          "Identify `415 nm` on the IB colour wheel (`violet`, `400–424 nm`) and read the opposite sector.",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Aqueous `[Mn(H₂O)₆]²⁺` (pale pink), `[Ni(H₂O)₆]²⁺` (green), and `[Cu(H₂O)₆]²⁺` (pale blue) all share the same `+2` oxidation state, octahedral geometry, and `H₂O` ligands. Which crystal-field factor accounts for their different colours?",
        options: [
          "The denticity of the water ligands, which changes from monodentate to bidentate across the series.",
          "The coordination geometry, which shifts from octahedral in `Mn²⁺` to tetrahedral in `Cu²⁺`.",
          "The identity of the metal ion, since differing nuclear charges and `d`-electron configurations alter ligand interaction and `ΔE`.",
          "The spectrochemical strength of water, which is stronger in `Mn²⁺` than in `Cu²⁺` due to hydrogen bonding.",
        ],
        answerIndex: 2,
        explanation:
          "All four crystal-field factors are: (1) ligand identity, (2) metal oxidation state, (3) **identity of the metal ion** (nuclear charge and `d`-orbital size/occupancy), and (4) coordination geometry. Because ligand (`H₂O`), oxidation state (`+2`), and geometry (octahedral, `CN = 6`) are held constant across `[Mn(H₂O)₆]²⁺`, `[Ni(H₂O)₆]²⁺`, and `[Cu(H₂O)₆]²⁺`, the distinct `ΔE` values and colours arise from the **identity of the central metal ion**. A common trap is assuming identical charge and ligands must yield identical `ΔE`.",
        hints: [
          "List the four variables controlling `ΔE` and cross off the three that are identical across all three complexes.",
          "Notice that `Mn²⁺` (`Z = 25`), `Ni²⁺` (`Z = 28`), and `Cu²⁺` (`Z = 29`) differ in nuclear charge and `3d` electron count.",
        ],
      },
      {
        id: "s3-1-periodicity-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "A yellow octahedral transition-metal complex has a molar crystal field splitting energy `ΔE = 285 kJ mol⁻¹`. Using `h = 6.63 × 10⁻³⁴ J s` and `N_A = 6.02 × 10²³ mol⁻¹`, what is the frequency `ν` of the absorbed violet photon?",
        options: [
          "`4.30 × 10³⁸ s⁻¹`",
          "`7.14 × 10¹¹ s⁻¹`",
          "`2.58 × 10¹⁵ s⁻¹`",
          "`7.14 × 10¹⁴ s⁻¹`",
        ],
        answerIndex: 3,
        explanation:
          "First convert molar `ΔE` to the energy of a single photon in Joules: `E = (285 × 1000) / (6.02 × 10²³) = 4.734 × 10⁻¹⁹ J`. Then solve `ν = E / h = (4.734 × 10⁻¹⁹) / (6.63 × 10⁻³⁴) = 7.14 × 10¹⁴ s⁻¹` (corresponding to `λ = c / ν = 420 nm`, violet absorbed → yellow observed!). Obtaining `7.14 × 10¹¹ s⁻¹` is the classic trap of forgetting to convert `kJ` to `J` (`× 1000`), while `4.30 × 10³⁸ s⁻¹` forgets to divide by Avogadro's constant `N_A`.",
        hints: [
          "Convert `285 kJ mol⁻¹` into Joules per SINGLE photon: `E = (285 × 1000) / N_A`.",
          "Rearrange `E = h × ν` to find frequency `ν = E / h` (visible light frequencies are on the order of `10¹⁴ s⁻¹`).",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER 6: HL Transition Metals, Catalysis & Crystal Field Theory (20 MCQs)
  // answerIndex spread: [5, 5, 5, 5]
  // ===========================================================================
  {
    id: "s3-1-periodicity-m6",
    title: "MCQ Paper 6 · HL Transition Metals, Catalysis & Colour",
    level: "HL",
    questions: [
      {
        id: "s3-1-periodicity-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Why is copper (`Z = 29`) classified as a transition element even though neutral `Cu` (`[Ar] 3d¹⁰ 4s¹`) and `Cu⁺` (`[Ar] 3d¹⁰`) both have completely filled `3d` sublevels?",
        options: [
          "Copper forms the stable `Cu²⁺` cation with configuration `[Ar] 3d⁹`, which possesses an incomplete `3d` sublevel.",
          "Copper lies in Group 11 of the `d`-block, and every `d`-block element automatically qualifies as a transition element.",
          "Neutral copper has an unpaired `4s¹` electron, which qualifies any element as a transition element under IB rules.",
          "Copper forms colourless diamagnetic `Cu⁺` complexes that undergo visible `s–d` transitions in aqueous solution.",
        ],
        answerIndex: 0,
        explanation:
          "The IB definition of a transition element requires an atom OR at least one stable cation with an **incomplete `d` sublevel (`d¹–d⁹`)**. Because copper forms the common **`Cu²⁺` (`[Ar] 3d⁹`)** ion, it qualifies as a transition element (unlike zinc, where both `Zn` and `Zn²⁺` are `3d¹⁰`). Saying every `d`-block element is a transition element is the classic misconception that wrongly includes `Zn`.",
        hints: [
          "Check the two parts of the IB transition-element definition: 'atom OR cation with an incomplete `d` sublevel'.",
          "Write the electron configuration of copper's common `+2` ion (`Cu²⁺`).",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Which condensed ground-state electron configuration is correct for the chromium(III) ion, `Cr³⁺` (`Z = 24`)?",
        options: [
          "`[Ar] 3d² 4s¹`",
          "`[Ar] 3d¹ 4s²`",
          "`[Ar] 3d³`",
          "`[Ar] 3d⁵`",
        ],
        answerIndex: 2,
        explanation:
          "Neutral chromium (`Z = 24`) is `[Ar] 3d⁵ 4s¹`. Removing three electrons always empties `4s` BEFORE `3d`: losing `4s¹` and two `3d` electrons leaves `Cr³⁺` as **`[Ar] 3d³`**. Writing `[Ar] 3d² 4s¹` is the classic mistake of removing all three electrons from `3d` while leaving the `4s` orbital occupied.",
        hints: [
          "Start from neutral `Cr = [Ar] 3d⁵ 4s¹` (total `6` electrons beyond `[Ar]`).",
          "Apply the `4s`-first removal rule: remove `4s¹` first, then remove `2` electrons from `3d`.",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transition-elements-complexes-hl",
        question:
          "When a neutral iron atom (`[Ar] 3d⁶ 4s²`) is ionized to `Fe²⁺`, why are the two `4s` electrons removed before any `3d` electrons?",
        options: [
          "The `4s` electrons are always spin-unpaired in transition metals, creating stronger repulsion than in `3d`.",
          "Once `3d` orbitals are populated and positive charge rises, compact `3d` orbitals drop below `4s` in energy so `4s` is lost first.",
          "The `3d` sublevel holds ten electrons, making every `3d` configuration chemically inert during cation formation.",
          "The `4s` orbital has a smaller principal quantum number than `3d`, so `4s` electrons sit further from the nucleus.",
        ],
        answerIndex: 1,
        explanation:
          "Although `4s` penetrates closer to the nucleus and fills slightly before `3d` in a neutral atom, once electrons occupy `3d` and the atom is ionized, the increased net positive charge pulls the more compact `3d` orbitals **lower in energy** than `4s`. Because `4s` (`n = 4`) now sits highest in energy, `4s` electrons are always lost first. Claiming `4s` has a *smaller* principal quantum number than `3d` reverses `n = 4` and `n = 3`.",
        hints: [
          "Compare the relative energies of `3d` and `4s` AFTER `3d` orbitals become occupied and net positive charge increases.",
          "Notice the principal quantum numbers: `4s` (`n = 4`) vs `3d` (`n = 3`).",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Which sequence arranges the gaseous transition-metal ions `Cu²⁺`, `Ni²⁺`, `Cr³⁺`, and `Fe³⁺` in order of **increasing paramagnetism** (number of unpaired `3d` electrons)?",
        options: [
          "`Fe³⁺ < Cr³⁺ < Ni²⁺ < Cu²⁺`",
          "`Cr³⁺ < Fe³⁺ < Ni²⁺ < Cu²⁺`",
          "`Cu²⁺ < Cr³⁺ < Ni²⁺ < Fe³⁺`",
          "`Cu²⁺ < Ni²⁺ < Cr³⁺ < Fe³⁺`",
        ],
        answerIndex: 3,
        explanation:
          "Determine each `3d^n` configuration (removing `4s` first) and apply Hund's rule across five `3d` orbitals: `Cu²⁺` (`3d⁹`) has **1** unpaired electron; `Ni²⁺` (`3d⁸`) has **2**; `Cr³⁺` (`3d³`) has **3**; `Fe³⁺` (`3d⁵`) has **5**. Paramagnetism scales with unpaired-electron count, giving `Cu²⁺ < Ni²⁺ < Cr³⁺ < Fe³⁺`. Picking `Cr³⁺ < Fe³⁺ < Ni²⁺ < Cu²⁺` falls into the trap of ranking by *total* `3d` electrons (`3 < 5 < 8 < 9`) rather than *unpaired* electrons!",
        hints: [
          "Write the `3d^n` count for each ion, then pair electrons after `d⁵` (`d⁸` → `2` unpaired; `d⁹` → `1` unpaired).",
          "Order from fewest unpaired electrons to most unpaired electrons (`d⁵` peaks at `5`).",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "transition-elements-complexes-hl",
        question:
          "What fundamentally distinguishes **ferromagnetism** in solid iron, cobalt, and nickel from **paramagnetism** in aqueous `Mn²⁺` ions?",
        options: [
          "Ferromagnetic metals contain no unpaired `d` electrons, whereas paramagnetic ions contain unpaired `4s` electrons.",
          "Ferromagnetic metals are weakly repelled by magnetic fields, whereas paramagnetic ions are permanently magnetized.",
          "In ferromagnetic solids, unpaired spins align cooperatively in magnetic domains and retain magnetism after the field is removed.",
          "Ferromagnetism occurs only in octahedral complexes with strong-field ligands, whereas paramagnetism occurs only in gases.",
        ],
        answerIndex: 2,
        explanation:
          "Both paramagnetism and ferromagnetism require unpaired `d` electrons, but in **ferromagnetic** solids (`Fe`, `Co`, `Ni`), unpaired electron spins align cooperatively across macroscopic **magnetic domains**, allowing the solid to retain **permanent magnetism** once the external field is removed. Paramagnetic species lose alignment immediately when the external field is switched off. Describing weak repulsion confuses ferromagnetism with **diamagnetism**.",
        hints: [
          "Think about what happens to a magnetized iron nail versus an aqueous `Mn²⁺` sample when you remove the magnet.",
          "Recall the key solid-state structure ('magnetic domains') found in `Fe`, `Co`, and `Ni`.",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Which row correctly matches a transition-metal catalyst with its chemical process and catalysis classification?",
        options: [
          "Solid nickel (`Ni(s)`) in alkene hydrogenation — **heterogeneous** catalyst",
          "Solid iron (`Fe(s)`) in the Haber process — **homogeneous** catalyst",
          "Aqueous `Fe²⁺/Fe³⁺` in `S₂O₈²⁻ + 2I⁻` — **heterogeneous** catalyst",
          "Solid `MnO₂(s)` decomposing aqueous `H₂O₂` — **homogeneous** catalyst",
        ],
        answerIndex: 0,
        explanation:
          "Heterogeneous catalysts occupy a **different phase** from the reactants, whereas homogeneous catalysts occupy the **same phase**. Solid `Ni(s)` catalysing liquid/gaseous alkene + `H₂(g)` hydrogenation is **heterogeneous** (adsorbing reactants onto the metal surface). Calling `Fe(s)` with gases or `MnO₂(s)` with aqueous `H₂O₂` 'homogeneous', or aqueous `Fe²⁺` with aqueous ions 'heterogeneous', reverses the phase definitions.",
        hints: [
          "Compare the physical state of the catalyst `(s)` or `(aq)` with the physical state of the reactants.",
          "Different phase = heterogeneous; same phase = homogeneous.",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transition-elements-complexes-hl",
        question:
          "What are the coordination number, molecular geometry, and `N−Ag−N` bond angle in the diamminesilver(I) complex ion, `[Ag(NH₃)₂]⁺`?",
        options: [
          "Coordination number `2`, bent geometry, bond angle `104.5°`",
          "Coordination number `4`, tetrahedral geometry, bond angle `109.5°`",
          "Coordination number `2`, square planar geometry, bond angle `90°`",
          "Coordination number `2`, linear geometry, bond angle `180°`",
        ],
        answerIndex: 3,
        explanation:
          "Two monodentate `NH₃` ligands form `2` coordinate bonds to `Ag⁺` (`CN = 2`). To minimize repulsion between the two ligand–metal bonding domains, `[Ag(NH₃)₂]⁺` adopts a **linear** geometry with an `N−Ag−N` bond angle of **`180°`**. Choosing bent (`104.5°`) falsely treats the central `Ag⁺` ion like `H₂O` with two steric lone pairs.",
        hints: [
          "Count how many monodentate `NH₃` ligands coordinate to `Ag⁺` to get `CN`.",
          "What geometry minimizes repulsion between two ligands bonded to a central metal cation?",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Which coordination complex has a coordination number of `4` and adopts a **tetrahedral** geometry (`109.5°`)?",
        options: [
          "`[Pt(NH₃)₂Cl₂]`",
          "`[CuCl₄]²⁻`",
          "`[Co(en)₃]³⁺`",
          "`[Ag(NH₃)₂]⁺`",
        ],
        answerIndex: 1,
        explanation:
          "Four bulky monodentate `Cl⁻` ligands around `Cu²⁺` give `CN = 4` with **tetrahedral** geometry (`109.5°`), just like `[CoCl₄]²⁻`. By contrast, `[Pt(NH₃)₂Cl₂]` (cisplatin) has `CN = 4` but is **square planar** (`90°`), `[Co(en)₃]³⁺` has `CN = 6` (octahedral), and `[Ag(NH₃)₂]⁺` has `CN = 2` (linear). Picking `[Pt(NH₃)₂Cl₂]` is the classic trap of assuming every 4-coordinate complex is tetrahedral.",
        hints: [
          "First eliminate complexes whose coordination number is NOT `4`.",
          "Between the two `CN = 4` complexes, recall which one is square planar (cisplatin) and which one is tetrahedral.",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "transition-elements-complexes-hl",
        question:
          "What are the oxidation state of platinum and the coordination number in the neutral complex `[Pt(en)Cl₂]`, where `en` is ethane-1,2-diamine (`H₂NCH₂CH₂NH₂`)?",
        options: [
          "Oxidation state `+2`, coordination number `4`",
          "Oxidation state `+2`, coordination number `3`",
          "Oxidation state `0`, coordination number `4`",
          "Oxidation state `+4`, coordination number `6`",
        ],
        answerIndex: 0,
        explanation:
          "`en` is a neutral **bidentate** ligand (`charge = 0`, `2` coordinate bonds) and each `Cl⁻` is an anionic monodentate ligand (`charge = −1`, `1` coordinate bond). Charge balance for the neutral complex gives `x + 0 + 2(−1) = 0 → Pt = +2`, and total coordinate bonds give `CN = 1(2) + 2(1) = 4`. Answering `CN = 3` forgets that `en` is bidentate, while answering `Pt = 0` confuses the neutral overall complex charge with platinum's oxidation state.",
        hints: [
          "Solve `x + 0 + 2(−1) = 0` for platinum's oxidation state.",
          "Count coordinate bonds: one bidentate `en` (`2`) plus two monodentate `Cl⁻` (`2`).",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Why is an isolated neutral gaseous chromium atom (`Cr`, `Z = 24`) more strongly paramagnetic than an isolated neutral gaseous manganese atom (`Mn`, `Z = 25`)?",
        options: [
          "Chromium has a higher nuclear charge than manganese, strengthening the magnetic field of each electron.",
          "Chromium is ferromagnetic in the gas phase, whereas manganese is diamagnetic in the gas phase.",
          "Manganese loses its `4s` electrons spontaneously in the gas phase, leaving fewer unpaired `3d` electrons.",
          "Chromium (`[Ar] 3d⁵ 4s¹`) has `6` unpaired electrons, whereas manganese (`[Ar] 3d⁵ 4s²`) has only `5` unpaired electrons.",
        ],
        answerIndex: 3,
        explanation:
          "Because of chromium's Aufbau exception, neutral `Cr` (`[Ar] 3d⁵ 4s¹`) has `5` unpaired `3d` electrons PLUS `1` unpaired `4s` electron = **`6` unpaired electrons**. Neutral `Mn` (`[Ar] 3d⁵ 4s²`) has its `4s` orbital spin-paired, leaving only **`5` unpaired electrons**. Students who forget chromium's `[Ar] 3d⁵ 4s¹` configuration wrongly predict `Cr` (`3d⁴ 4s²`, 4 unpaired) would be less paramagnetic than `Mn`.",
        hints: [
          "Write the exact ground-state electron configurations of neutral `Cr` (Aufbau exception!) and neutral `Mn`.",
          "Count unpaired electrons across BOTH the `3d` and `4s` sublevels!",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "State",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "In an isolated gaseous `Ti³⁺` ion with no surrounding ligands, how do the energies of its five `3d` orbitals compare?",
        options: [
          "They are split into a lower triplet and upper doublet by repulsion from the `[Ar]` core electrons.",
          "All five `3d` orbitals have identical energy and are described as degenerate.",
          "The `d_z²` orbital lies highest in energy because it has a torus ring around its waist.",
          "All five `3d` orbitals have different energies that increase steadily across the five orientations.",
        ],
        answerIndex: 1,
        explanation:
          "In an isolated gaseous transition-metal ion, the electrostatic environment is spherically symmetric, so all five `3d` orbitals (`d_xy, d_xz, d_yz, d_x²−y², d_z²`) have identical energy — they are **degenerate**. It is the directional electric field of approaching **ligands** that removes this degeneracy and splits them by `ΔE`. Thinking `3d` orbitals are already split in a free gaseous ion overlooks that splitting is caused only by the directional field of surrounding ligands.",
        hints: [
          "What causes `d`-orbital splitting: the metal's own core electrons or approaching external ligands?",
          "Recall the exact IB term for orbitals that share identical energy.",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "In an octahedral crystal field where six ligands approach along the `±x`, `±y`, and `±z` axes, which set of `3d` orbitals has lobes pointing **between** the axes and forms the lower-energy (`t_2g`) level?",
        options: [
          "`d_x²−y²` and `d_z²`",
          "`d_xy`, `d_xz`, and `d_z²`",
          "`d_xy`, `d_xz`, and `d_yz`",
          "`d_x²−y²`, `d_yz`, and `d_z²`",
        ],
        answerIndex: 2,
        explanation:
          "The three orbitals **`d_xy`, `d_xz`, and `d_yz`** (`t_2g` set) have their lobes oriented at `45°` **between** the Cartesian axes, experiencing less electrostatic repulsion from the six axial ligands and therefore occupying the **lower-energy** level. By contrast, `d_x²−y²` and `d_z²` (`e_g` set) point directly along the axes at the ligand lone pairs and sit higher in energy. Mixing `d_z²` into the lower set is a common orbital-orientation error.",
        hints: [
          "Look at the subscripts: `x²−y²` and `z²` point ON the axes; which three subscripts point BETWEEN pairs of axes?",
          "Count how many orbitals sit in the lower level (`3`) versus the upper level (`2`) of an octahedral split.",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Which complex ion is **colourless** because its central metal cation has a completely filled `3d¹⁰` sublevel with no vacant upper `d` orbitals?",
        options: [
          "`[Cu(NH₃)₄(H₂O)₂]²⁺`",
          "`[Ti(H₂O)₆]³⁺`",
          "`[Fe(H₂O)₆]²⁺`",
          "`[Cu(NH₃)₂]⁺`",
        ],
        answerIndex: 3,
        explanation:
          "In `[Cu(NH₃)₂]⁺`, copper has oxidation state `+1` (`Cu⁺`: `[Ar] 3d¹⁰`). Because all five `3d` orbitals (both lower and upper split levels) are completely full, no `d–d` promotion can occur, making the complex **colourless**. By contrast, `[Cu(NH₃)₄(H₂O)₂]²⁺` (`Cu²⁺`, `3d⁹`, royal blue), `[Ti(H₂O)₆]³⁺` (`Ti³⁺`, `3d¹`, purple), and `[Fe(H₂O)₆]²⁺` (`Fe²⁺`, `3d⁶`, pale green) all have incomplete `3d` sublevels. A common trap is assuming every copper complex is blue regardless of copper's oxidation state!",
        hints: [
          "Find the oxidation state and `3d^n` count of the metal cation in each complex.",
          "Remember `Cu⁺` is `3d¹⁰`, whereas `Cu²⁺` is `3d⁹`.",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "To promote one `3d` electron across `ΔE`, a transition-metal complex absorbs a single photon of energy `E = 3.43 × 10⁻¹⁹ J`. Using `h = 6.63 × 10⁻³⁴ J s` and `c = 3.00 × 10⁸ m s⁻¹`, what is the absorbed wavelength and observed colour of the solution?",
        options: [
          "`λ ≈ 580 nm` (yellow absorbed), observed colour **violet**",
          "`λ ≈ 580 nm` (yellow absorbed), observed colour **yellow**",
          "`λ ≈ 580 nm` (yellow absorbed), observed colour **blue**",
          "`λ ≈ 420 nm` (violet absorbed), observed colour **yellow**",
        ],
        answerIndex: 0,
        explanation:
          "Rearranging `E = hc / λ` gives `λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (3.43 × 10⁻¹⁹) = 5.80 × 10⁻⁷ m = 580 nm`. On the IB colour wheel, `580 nm` lies inside the narrow **yellow** sector (`575–585 nm`), so its complementary observed colour is **violet**. Picking **yellow** forgets to cross the colour wheel to the transmitted complement, and picking **blue** misplaces `580 nm` into the orange band (`585–647 nm`).",
        hints: [
          "Use the single-photon equation `λ = h × c / E` directly (no `N_A` needed here) and convert metres to `nm`.",
          "Check the IB colour-wheel boundaries: `575–585 nm` is yellow, opposite **violet**.",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "When ethane-1,2-diamine (`en`) is added to green aqueous `[Ni(H₂O)₆]²⁺`, ligand exchange forms violet-blue `[Ni(en)₃]²⁺`. How do `ΔE` and the absorbed wavelength `λ_max` change?",
        options: [
          "`ΔE` decreases and `λ_max` shifts to a shorter wavelength because `en` is a weaker-field ligand than `H₂O`.",
          "`ΔE` increases and `λ_max` shifts to a shorter wavelength because `en` lies higher than `H₂O` in the spectrochemical series.",
          "`ΔE` increases and `λ_max` shifts to a longer wavelength because `en` is bidentate and widens the visible band.",
          "`ΔE` stays constant while `λ_max` changes because `Ni²⁺` maintains the same `+2` oxidation state and `CN = 6`.",
        ],
        answerIndex: 1,
        explanation:
          "In the spectrochemical series (`... < H₂O < NH₃ < en < CO ≈ CN⁻`), `en` is a **stronger-field ligand** than `H₂O`, so replacing `H₂O` with `en` **increases `ΔE`**. Because `ΔE = hc / λ`, larger `ΔE` shifts absorption to a **shorter** wavelength (from red in green `[Ni(H₂O)₆]²⁺` toward yellow-orange in violet-blue `[Ni(en)₃]²⁺`). Claiming `ΔE` and `λ_max` both increase violates their inverse proportionality.",
        hints: [
          "Locate `H₂O` and `en` in the spectrochemical series (`H₂O < NH₃ < en`).",
          "Connect larger `ΔE` directly to `λ_max` via `ΔE = hc / λ`.",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "A transition-metal complex absorbs light maximally at `λ = 500 nm`. Using `h = 6.63 × 10⁻³⁴ J s` and `c = 3.00 × 10⁸ m s⁻¹`, what is the energy of a **single** absorbed photon in Joules?",
        options: [
          "`2.39 × 10² J`",
          "`3.98 × 10⁻²⁸ J`",
          "`3.98 × 10⁻¹⁹ J`",
          "`1.11 × 10⁻⁴⁸ J`",
        ],
        answerIndex: 2,
        explanation:
          "For a **single photon**, use `E = hc / λ` (without `N_A`!): converting `500 nm = 5.00 × 10⁻⁷ m` gives `E = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (5.00 × 10⁻⁷) = 3.978 × 10⁻¹⁹ ≈ 3.98 × 10⁻¹⁹ J`. Getting `3.98 × 10⁻²⁸ J` is the classic unit trap of dividing by `500` instead of `500 × 10⁻⁹ m`, while `2.39 × 10²` confuses molar energy in `kJ mol⁻¹` with single-photon energy in `J`.",
        hints: [
          "Read carefully: this asks for ONE photon in Joules (`E = hc / λ`), NOT one mole in `kJ mol⁻¹`!",
          "Convert `500 nm` to `5.00 × 10⁻⁷ m` before dividing.",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Why does a tetrahedral complex (`CN = 4`) have a substantially smaller crystal field splitting energy (`Δ_t ≈ 4/9 Δ_o`) than an octahedral complex (`CN = 6`) containing the same metal ion and ligands?",
        options: [
          "Tetrahedral complexes always contain `d⁰` or `d¹⁰` metal ions whose `d` orbitals cannot experience ligand repulsion.",
          "Tetrahedral ligands carry zero lone pairs, whereas octahedral ligands donate two lone pairs per coordinate bond.",
          "Tetrahedral ligands approach directly along all six Cartesian axes, cancelling repulsion on every `3d` orbital equally.",
          "There are fewer ligands (`4` vs `6`), and tetrahedral ligands approach between axes rather than directly at `d`-orbital lobes.",
        ],
        answerIndex: 3,
        explanation:
          "Two geometric factors combine to make `Δ_t ≈ (4/9) Δ_o`: first, a tetrahedral complex has only **4** ligands instead of **6** (two-thirds the total ligand field); second, tetrahedral ligands approach along cube diagonals **between** the axes rather than head-on along `±x, ±y, ±z`, reducing direct electrostatic repulsion with any `3d` orbital lobe. Claiming tetrahedral ligands approach directly along the axes swaps tetrahedral geometry with octahedral geometry.",
        hints: [
          "Compare BOTH the number of ligands (`4` vs `6`) AND how directly those ligands point at the `3d` orbital lobes.",
          "Remember that `6` octahedral ligands point head-on along `±x, ±y, ±z` for maximum splitting.",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "An octahedral complex `[ML₆]²⁺` has a molar crystal field splitting energy `Δ_o = 270 kJ mol⁻¹`. Using `Δ_t ≈ (4/9) Δ_o`, what is the approximate splitting energy of the analogous tetrahedral complex `[ML₄]²⁺`, and in which spectral region would it absorb?",
        options: [
          "`Δ_t ≈ 608 kJ mol⁻¹`, absorbing in the ultraviolet region (`< 400 nm`)",
          "`Δ_t ≈ 120 kJ mol⁻¹`, absorbing in the infrared region (`> 700 nm`)",
          "`Δ_t ≈ 120 kJ mol⁻¹`, absorbing in the violet region (`400–424 nm`)",
          "`Δ_t ≈ 180 kJ mol⁻¹`, absorbing in the green region (`491–575 nm`)",
        ],
        answerIndex: 1,
        explanation:
          "Using the crystal-field relation `Δ_t ≈ (4/9) × 270 = 120 kJ mol⁻¹`. Because the visible spectrum runs from `~170 kJ mol⁻¹` (`700 nm`, red) to `~300 kJ mol⁻¹` (`400 nm`, violet), `120 kJ mol⁻¹` corresponds to `λ ≈ 119 738 / 120 ≈ 998 nm`, which lies at longer wavelength than red in the **infrared** region. Inverting the ratio to `(9/4) × 270 = 608 kJ mol⁻¹` or assigning `120 kJ mol⁻¹` to high-energy violet light are classic conceptual traps.",
        hints: [
          "Multiply `270 kJ mol⁻¹` by `4/9` to estimate `Δ_t`.",
          "Compare your `Δ_t` value against the visible-photon energy window (`170–300 kJ mol⁻¹`).",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "An aqueous octahedral complex appears **red** and has a molar crystal field splitting energy `ΔE = 215 kJ mol⁻¹`. Using `h = 6.63 × 10⁻³⁴ J s`, `c = 3.00 × 10⁸ m s⁻¹`, and `N_A = 6.02 × 10²³ mol⁻¹`, what are the absorbed wavelength and absorbed colour?",
        options: [
          "`λ ≈ 557 nm`, absorbing **green** light",
          "`λ ≈ 557 nm`, absorbing **red** light",
          "`λ ≈ 660 nm`, absorbing **red** light",
          "`λ ≈ 460 nm`, absorbing **blue** light",
        ],
        answerIndex: 0,
        explanation:
          "Convert `ΔE = 2.15 × 10⁵ J mol⁻¹` and solve `λ = (6.02 × 10²³ × 6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (2.15 × 10⁵) = 5.57 × 10⁻⁷ m = 557 nm`. On the IB colour wheel, `557 nm` falls squarely in the **green** sector (`491–575 nm`), which is directly complementary to the observed **red** colour! Saying it absorbs red light confuses the observed colour with the absorbed colour.",
        hints: [
          "Calculate `λ = N_A × h × c / ΔE` with `ΔE = 215 000 J mol⁻¹`, then convert to `nm`.",
          "Check consistency: a complex that looks red MUST absorb green (`491–575 nm`) on the IB colour wheel!",
        ],
      },
      {
        id: "s3-1-periodicity-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Compare two octahedral aqua complexes of ions from the same group and oxidation state: `3d` `[Co(H₂O)₆]³⁺` and its heavier `4d` congener `[Rh(H₂O)₆]³⁺`. Which prediction about their crystal field splitting is correct?",
        options: [
          "`[Co(H₂O)₆]³⁺` has a larger `ΔE` because smaller `3d` orbitals repel water lone pairs more strongly than `4d` orbitals.",
          "Both complexes have identical `ΔE` because both contain a `+3` Group 9 ion coordinated to six `H₂O` ligands.",
          "`[Rh(H₂O)₆]³⁺` has a larger `ΔE` and absorbs shorter-wavelength light because `4d` orbitals interact more strongly with ligands than `3d` orbitals.",
          "`[Rh(H₂O)₆]³⁺` has a smaller `ΔE` and absorbs longer-wavelength light because rhodium has more inner core shells.",
        ],
        answerIndex: 2,
        explanation:
          "Moving down a `d`-block group from `3d` (`Co³⁺`) to `4d` (`Rh³⁺`) and `5d` (`Ir³⁺`), the more spatially extended `4d`/`5d` orbitals interact much more strongly with approaching ligand lone pairs, producing a **larger `ΔE`** and therefore shifting absorption to a **shorter** wavelength (`ΔE = hc / λ`). Assuming identical group and oxidation state give identical `ΔE`, or assuming larger core shells weaken splitting as in atomic `IE₁`, misses how `4d`/`5d` orbital overlap controls crystal field splitting.",
        hints: [
          "Recall Factor 3 from the guide: how does `ΔE` compare for `4d`/`5d` metal ions versus `3d` metal ions?",
          "Once you know which ion has the larger `ΔE`, apply `ΔE = hc / λ` to predict the absorbed wavelength.",
        ],
      },
    ],
  },
];
