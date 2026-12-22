import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: SL Periodic Trends, Group Chemistry & Period 3 Oxides (10 Qs)
  // ===========================================================================
  {
    id: "s3-1-periodicity-p3",
    title: "Written Paper 3 · SL Periodic Trends, Groups & Period 3 Oxides",
    level: "SL",
    questions: [
      {
        id: "s3-1-periodicity-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        marks: 2,
        commandTerm: "Explain",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Explain why covalent atomic radius decreases across Period 3 from `Na` (`160 pm`) to `Cl` (`100 pm`), and state why a covalent radius cannot be measured for argon (`Ar`). [2]",
        modelAnswer:
          "Moving left to right from sodium to chlorine, nuclear charge (`Z`) rises from `+11` to `+17` while each added electron occupies the same `n = 3` principal energy level, so core shielding (`10` inner electrons) stays nearly constant. This rising effective nuclear charge (`Z_eff`) pulls the outer shell steadily closer to the nucleus. Argon (`3s² 3p⁶`) has a complete valence octet and does not normally form covalent bonds, so no covalent internuclear distance can be measured.",
        markScheme: [
          {
            point: "Nuclear charge increases while electrons enter the same `n = 3` shell with nearly constant core shielding, increasing `Z_eff` and pulling valence electrons closer.",
            keywords: ["constant", "effective nuclear charge", "z_eff", "pulls"],
          },
          {
            point: "Argon has a full valence octet and does not normally form covalent bonds.",
            keywords: ["full valence", "complete valence", "does not normally form covalent bonds", "covalent bonds"],
          },
        ],
        hints: [
          "Always include BOTH halves of a period explanation: rising nuclear charge AND nearly constant shielding in the same shell.",
          "Think about how a covalent radius is experimentally measured (half the bond length in a covalent molecule).",
        ],
        commonError:
          "Stating only 'nuclear charge increases' without mentioning constant inner-shell shielding / same principal shell, or claiming argon has 'zero radius'.",
      },
      {
        id: "s3-1-periodicity-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 3,
        commandTerm: "Explain",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Arrange the 18-electron isoelectronic ions `Cl⁻`, `Ca²⁺`, `P³⁻`, `K⁺`, and `S²⁻` in order of **increasing** ionic radius, and explain this trend using electrostatic principles. [3]",
        modelAnswer:
          "The sequence of increasing ionic radius is `Ca²⁺ < K⁺ < Cl⁻ < S²⁻ < P³⁻`. Every ion in this set possesses an identical `18`-electron configuration (`1s² 2s² 2p⁶ 3s² 3p⁶`, three occupied shells), so inner-shell shielding is equal across all five species. Because nuclear charge decreases across the sequence from `Z = 20` (`Ca²⁺`) down to `Z = 15` (`P³⁻`), the nucleus exerts a progressively weaker inward pull on the same `18` electrons, causing the electron cloud to expand.",
        markScheme: [
          {
            point: "Correct order from smallest to largest: `Ca²⁺ < K⁺ < Cl⁻ < S²⁻ < P³⁻`.",
            keywords: ["ca2+ < k+ < cl- < s2- < p3-", "ca²⁺ < k⁺ < cl⁻ < s²⁻ < p³⁻"],
          },
          {
            point: "All five species share the identical `18`-electron configuration (`3` occupied shells) and equal shielding.",
            keywords: ["identical", "equal", "three occupied shells", "18-electron"],
          },
          {
            point: "Nuclear charge (`Z`) falls from `20` (`Ca²⁺`) to `15` (`P³⁻`), weakening inward electrostatic pull and expanding ionic radius.",
            keywords: ["z = 20", "weaker inward pull", "expand", "nuclear charge decreases"],
          },
        ],
        hints: [
          "Confirm that all five ions have `18` electrons, then compare their proton counts (`Z = 20, 19, 17, 16, 15`).",
          "Smallest ion has the MOST protons pulling the 18 electrons inward.",
        ],
        commonError:
          "Reversing the inequality into decreasing order, or attributing the trend to a difference in occupied electron shells (all five have three shells).",
      },
      {
        id: "s3-1-periodicity-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 3,
        commandTerm: "Compare",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Write balanced equations (including state symbols) for the first and second electron affinities of oxygen, and explain why `EA₁` is exothermic whereas `EA₂` (`+753 kJ mol⁻¹`) is strongly endothermic. [3]",
        modelAnswer:
          "First electron affinity: `O(g) + e⁻ → O⁻(g)`; second electron affinity: `O⁻(g) + e⁻ → O²⁻(g)`. In `EA₁`, a neutral gaseous oxygen atom attracts an incoming electron toward its positively charged nucleus, releasing energy overall (exothermic). In `EA₂`, energy must be supplied to force a negatively charged electron onto an already negative `O⁻(g)` ion against strong like-charge electrostatic repulsion, making the process endothermic.",
        markScheme: [
          {
            point: "Correct gaseous equations with state symbols: `O(g) + e⁻ → O⁻(g)` and `O⁻(g) + e⁻ → O²⁻(g)`.",
            keywords: ["o(g) + e-", "o(g) + e⁻", "o-(g) + e-", "o⁻(g) + e⁻"],
          },
          {
            point: "`EA₁` is exothermic because the positively charged oxygen nucleus attracts the incoming electron into the valence shell, releasing energy.",
            keywords: ["releasing energy", "positively charged", "attracts an incoming electron"],
          },
          {
            point: "`EA₂` is endothermic because energy must be supplied to overcome electrostatic repulsion between negative `O⁻` and the incoming electron.",
            keywords: ["repulsion", "like-charge", "energy must be supplied"],
          },
        ],
        hints: [
          "Use isolated gaseous species `(g)`—never `O₂(g)`—and transfer one electron per step.",
          "Compare the net electrical charge of `O(g)` versus `O⁻(g)` as an incoming electron approaches.",
        ],
        commonError:
          "Writing `½O₂(g)` instead of isolated `O(g)`, omitting `(g)` state symbols, or writing `O(g) + 2e⁻ → O²⁻(g)` for `EA₂`.",
      },
      {
        id: "s3-1-periodicity-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        marks: 4,
        commandTerm: "Analyse",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "An unknown Period 3 element `M` has successive ionization energies (in `kJ mol⁻¹`): `IE₁ = 738`, `IE₂ = 1451`, `IE₃ = 7733`, `IE₄ = 10 543`. Deduce the identity of `M`, explain the huge jump between `IE₂` and `IE₃`, and compare the covalent atomic radius and electronegativity of `M` with those of sodium (`Na`). [4]",
        modelAnswer:
          "Because the massive jump (>5×) occurs after the second ionization energy, `M` has `2` valence electrons and belongs to Group 2; in Period 3, `M` is magnesium (`Mg`, `1s² 2s² 2p⁶ 3s²`). Removing a third electron breaks into the filled inner `n = 2` (`2p`) core shell, which lies much closer to the nucleus and experiences drastically less shielding (`2` core electrons instead of `10`). Compared with sodium (`Z = 11`), magnesium (`Z = 12`) has a higher nuclear charge with the same `n = 3` shell and constant core shielding, giving magnesium a smaller covalent radius (`140 pm` vs `160 pm`). Because magnesium's higher `Z_eff` and smaller radius attract a shared bonding pair more strongly, magnesium also has a greater Pauling electronegativity (`1.3` vs `0.9`).",
        markScheme: [
          {
            point: "Identifies `M` as magnesium (`Mg`, Group 2) from the large jump after `IE₂` (`2` valence electrons).",
            keywords: ["magnesium", "group 2", "2 valence"],
          },
          {
            point: "Explains the `IE₂ → IE₃` jump: the third electron is removed from the inner `n = 2` (`2p`) core shell, closer to the nucleus with less shielding.",
            keywords: ["inner", "n = 2", "2p", "less shielding"],
          },
          {
            point: "States magnesium has a smaller covalent radius than sodium due to higher `Z` in the same `n = 3` shell (`140 pm` vs `160 pm`).",
            keywords: ["smaller covalent radius", "140 pm", "higher nuclear charge"],
          },
          {
            point: "States magnesium has a higher electronegativity (`1.3` vs `0.9`) due to stronger attraction for a shared bonding pair.",
            keywords: ["greater pauling electronegativity", "higher electronegativity", "bonding pair", "1.3"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Incorrect element deduction and inaccurate periodicity explanations.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Identifies `Mg` from the `IE₂→IE₃` jump and states either the inner-shell reason or one comparison with `Na`.",
            indicators: ["Deduces Group 2 / `Mg`", "Partial explanation of core shell or radius/electronegativity"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Correctly identifies `Mg`, explains the `n = 2` core-shell jump, and accurately justifies both smaller radius and higher electronegativity relative to `Na`.",
            indicators: ["Explicitly links `Z_eff` and constant shielding to both radius and bonding-pair attraction"],
          },
        ],
        hints: [
          "Count how many electrons are removed BEFORE the huge spike (`738`, `1451` → spike at `7733`).",
          "Structure your answer into four short points: identity, reason for `IE₂→IE₃` spike, radius comparison, and `χ` comparison.",
        ],
        commonError:
          "Writing that the third electron is hard to remove simply 'because `Mg²⁺` wants a full octet' without citing distance to the inner `n = 2` shell and reduced shielding.",
      },
      {
        id: "s3-1-periodicity-p3-q05",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 4,
        commandTerm: "Explain",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Using Coulomb's law ({{F ∝ (Z_eff * e) / r^2}}) and atomic structure, explain why metallic character increases down Group 1 (`Li` to `Cs`) yet decreases across Period 3 (`Na` to `Cl`). [4]",
        modelAnswer:
          "Metallic character reflects how easily an atom loses valence electrons (low `IE₁`) to form positive cations. Moving down Group 1 from `Li` to `Cs`, each element adds a new occupied principal energy level, greatly increasing both valence distance `r` (squared in the denominator of Coulomb's law) and inner-shell shielding; this overwhelms the rising nuclear charge, lowers `IE₁`, and strengthens metallic character. Across Period 3 from `Na` to `Cl`, proton number increases while added electrons occupy the same `n = 3` shell with nearly constant core shielding, boosting the numerator `Z_eff` and shrinking `r`. Consequently, electrostatic attraction for outer electrons intensifies sharply, raising `IE₁` and electronegativity so elements shift from electron-losing metals to electron-gaining non-metals.",
        markScheme: [
          {
            point: "Links metallic character to ease of losing valence electrons (low `IE₁`, forming cations).",
            keywords: ["loses valence", "lose valence", "positive cations", "low ie1", "low ie₁"],
          },
          {
            point: "Down Group 1: extra principal energy levels increase distance `r` (`1/r²` drop) and core shielding, weakening electrostatic pull and lowering `IE₁`.",
            keywords: ["denominator", "core shielding", "lowers ie1", "lowers ie₁", "overwhelms"],
          },
          {
            point: "Across Period 3: rising `Z` in the same `n = 3` shell with constant shielding boosts `Z_eff` and shrinks `r`.",
            keywords: ["numerator", "constant core shielding", "shrinks"],
          },
          {
            point: "Stronger valence attraction raises `IE₁` and electronegativity across Period 3, shifting elements to non-metallic electron gainers.",
            keywords: ["intensifies", "electron-gaining", "non-metals", "electronegativity"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Fails to relate metallic character to electron loss or Coulombic electrostatic attraction.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Defines metallic character via electron loss and explains either the down-group OR across-period trend.",
            indicators: ["Mentions more shells down Group 1 OR higher `Z_eff` across Period 3"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Integrates Coulomb's law (`Z_eff` numerator vs `r²` denominator) cleanly to account for opposite trends down Group 1 and across Period 3.",
            indicators: ["Contrasts added shells/distance with constant shielding/same shell"],
          },
        ],
        hints: [
          "Define what metallic character means electronically: readiness to LOSE valence electrons.",
          "Show how moving down a group affects the denominator (`r²` + shielding) while moving across a period affects the numerator (`Z_eff`).",
        ],
        commonError:
          "Stating 'nuclear charge decreases down a group' (false—`Z` increases strongly down Group 1, but greater distance `r` and core shielding outweigh it).",
      },
      {
        id: "s3-1-periodicity-p3-q06",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        marks: 3,
        commandTerm: "Explain",
        guideRef: "group-trends-period3-oxides",
        question:
          "Write the balanced ionic equation for the reaction of potassium metal with cold water, state the approximate `pH` of the resulting solution, and explain why potassium reacts more vigorously than lithium. [3]",
        modelAnswer:
          "Balanced ionic equation: `2K(s) + 2H₂O(l) → 2K⁺(aq) + 2OH⁻(aq) + H₂(g)`. Because aqueous hydroxide ions (`OH⁻`) are generated, the resulting alkaline solution has `pH ≈ 12–14`. Potassium reacts far more vigorously than lithium because potassium has more occupied electron shells (`4` vs `2`), a larger atomic radius, and stronger inner-shell shielding, giving a much lower first ionization energy so its outer `4s¹` electron is lost more readily.",
        markScheme: [
          {
            point: "Correct balanced ionic equation: `2K(s) + 2H₂O(l) → 2K⁺(aq) + 2OH⁻(aq) + H₂(g)`.",
            keywords: ["2k+(aq) + 2oh-(aq)", "2k⁺(aq) + 2oh⁻(aq)", "h2(g)", "h₂(g)"],
          },
          {
            point: "States alkaline solution with `pH 12–14` due to `OH⁻(aq)` formation.",
            keywords: ["12-14", "12–14", "alkaline", "hydroxide ions"],
          },
          {
            point: "Explains `K > Li` reactivity via more occupied shells, larger radius, stronger shielding, and lower `IE₁` (easier electron loss).",
            keywords: ["lower first ionization energy", "lower ie1", "lower ie₁", "larger atomic radius", "inner-shell shielding"],
          },
        ],
        hints: [
          "Write an IONIC equation (`2K⁺(aq) + 2OH⁻(aq)`), not just molecular `2KOH(aq)`.",
          "Anchor `K` vs `Li` reactivity in occupied shells, radius, shielding, and `IE₁`.",
        ],
        commonError:
          "Leaving the equation unbalanced (`K + H₂O → K⁺ + OH⁻ + H₂`) or failing to split `KOH(aq)` into dissociated ions when an ionic equation is requested.",
      },
      {
        id: "s3-1-periodicity-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Explain",
        guideRef: "group-trends-period3-oxides",
        question:
          "Unpolluted rainwater has `pH ≈ 5.6`, whereas aqueous `SO₂` has `pH ≈ 2–3` and aqueous `SO₃` has `pH ≈ 0–1`. Write balanced chemical equations for the reaction of `CO₂`, `SO₂`, and `SO₃` with water, and explain the difference in `pH` between the three solutions (including the oxidation state of sulfur in both sulfur acids). [4]",
        modelAnswer:
          "Natural rainwater is mildly acidic (`pH ≈ 5.6`) because atmospheric carbon dioxide forms weak carbonic acid: `CO₂(g) + H₂O(l) ⇌ H₂CO₃(aq)`. Sulfur dioxide dissolves reversibly to form weak sulfurous acid (`SO₂(g) + H₂O(l) ⇌ H₂SO₃(aq)`, sulfur oxidation state `+4`), which dissociates further than `H₂CO₃` to give `pH ≈ 2–3`. Sulfur trioxide reacts completely to form strong sulfuric acid (`SO₃(l) + H₂O(l) → H₂SO₄(aq)`, sulfur oxidation state `+6`), ionizing fully in its first dissociation to produce a high `[H⁺]` concentration and `pH ≈ 0–1`.",
        markScheme: [{"point":"Balanced equation for natural rainwater: `CO₂ + H₂O ⇌ H₂CO₃` (weak carbonic acid).","keywords":["h2co3","h₂co₃","carbonic acid"]},{"point":"Balanced equations for both sulfur oxides: `SO₂ + H₂O ⇌ H₂SO₃` and `SO₃ + H₂O → H₂SO₄`.","keywords":["h2so3","h₂so₃","h2so4","h₂so₄"]},{"point":"States the oxidation states of sulfur: `+4` in `H₂SO₃` and `+6` in `H₂SO₄`.","keywords":["+4","+6"]},{"point":"Links `pH` to acid strength: `H₂SO₄` is a strong acid, `H₂SO₃` is weak but stronger than `H₂CO₃`, so more dissociation gives higher `[H⁺]` and lower `pH`.","keywords":["strong sulfuric acid","ionizing fully","strong acid","dissociates further"]}],
        hints: [
          "Write all three equations clearly (`H₂CO₃`, `H₂SO₃`, and `H₂SO₄`), using reversible `⇌` for the weak-acid equilibria.",
          "Check the oxidation state of `S` in `H₂SO₃` (`+4`) vs `H₂SO₄` (`+6`), and contrast weak vs strong acid ionization.",
        ],
        commonError:
          "Writing `SO₂ + H₂O → H₂SO₄` (unbalanced in oxygen and impossible without an oxidizing agent!) instead of `H₂SO₃`.",
      },
      {
        id: "s3-1-periodicity-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Predict",
        guideRef: "group-trends-period3-oxides",
        question:
          "A student shakes aqueous bromine (`Br₂(aq)`) separately with aqueous `NaCl(aq)` and aqueous `KI(aq)`, then adds a layer of non-polar hexane to both tubes. Predict the observations in both tubes, write the balanced net ionic equation for any reaction that occurs, and explain the difference in outcome using Group 17 atomic trends. [4]",
        modelAnswer:
          "With `NaCl(aq)`, no reaction occurs because bromine cannot oxidize chloride ions, so the bromine colour remains unchanged: non-polar `Br₂` simply moves into the hexane layer, which turns orange. With `KI(aq)`, a spontaneous displacement occurs: the aqueous layer turns brown as iodine forms, and the non-polar hexane layer turns bright violet as `I₂` dissolves into it. The balanced net ionic equation is `Br₂(aq) + 2I⁻(aq) → 2Br⁻(aq) + I₂(aq)`. Oxidizing power decreases down Group 17 (`Cl₂ > Br₂ > I₂`) because increasing atomic radius and core shielding weaken nuclear attraction for an incoming electron; thus `Br₂` is a stronger oxidizing agent than `I₂` (displacing `I⁻`), yet a weaker oxidizing agent than `Cl₂` (unable to displace `Cl⁻`).",
        markScheme: [
          {
            point: "Predicts no reaction with `NaCl(aq)`: only the orange colour of bromine is seen (it may move into the hexane layer).",
            keywords: ["no reaction", "remains unchanged", "cannot oxidize chloride"],
          },
          {
            point: "Predicts displacement with `KI(aq)` producing brown aqueous `I₂` and a violet hexane layer.",
            keywords: ["violet", "brown"],
          },
          {
            point: "Balanced net ionic equation: `Br₂(aq) + 2I⁻(aq) → 2Br⁻(aq) + I₂(aq)`.",
            keywords: ["2br-(aq) + i2(aq)", "2br⁻(aq) + i₂(aq)", "br2 + 2i", "br₂(aq) + 2i⁻"],
          },
          {
            point: "Explains `Cl₂ > Br₂ > I₂` oxidizing power via increasing atomic radius and shielding down Group 17 weakening attraction for an incoming electron.",
            keywords: ["oxidizing power decreases", "stronger oxidizing agent", "incoming electron", "shielding"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Predicts reactions incorrectly and reverses the Group 17 oxidizing trend.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Predicts which tube reacts and writes the net ionic equation OR describes hexane violet colour without atomic-structure justification.",
            indicators: ["Identifies `Br₂ + KI` as the reacting pair"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately predicts both tube observations (including violet hexane layer), writes the balanced net ionic equation, and explains `Cl₂ > Br₂ > I₂` via radius/shielding.",
            indicators: ["Omits spectator `K⁺` ions cleanly", "Explains attraction for incoming electron"],
          },
        ],
        hints: [
          "Check the Group 17 reactivity ladder (`F₂ > Cl₂ > Br₂ > I₂`): a halogen can only displace a halide BELOW it.",
          "Recall the signature colour of `I₂` in non-polar hexane (`violet`) versus water (`brown`).",
        ],
        commonError:
          "Claiming `Br₂` displaces `Cl⁻` from `NaCl`, or leaving spectator `K⁺` ions in a requested net ionic equation.",
      },
      {
        id: "s3-1-periodicity-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Deduce",
        guideRef: "group-trends-period3-oxides",
        question:
          "Deduce the oxidation state of the specified element in each species, showing the rule priority or algebraic calculation applied in every case: (a) oxygen in `OF₂`, (b) hydrogen in `NaH`, (c) oxygen in `BaO₂`, and (d) chlorine in `ClO₄⁻`. [4]",
        modelAnswer:
          "(a) In `OF₂`, fluorine is the most electronegative element and is always `−1`, so `x + 2(−1) = 0` gives `O = +2`. (b) In the metal hydride `NaH`, Group 1 sodium has a fixed oxidation state of `+1`, so `+1 + y = 0` gives `H = −1`. (c) In barium peroxide `BaO₂`, Group 2 barium has a fixed oxidation state of `+2` (overriding oxygen's usual `−2`), so `+2 + 2z = 0` gives `O = −1`. (d) In the perchlorate ion `ClO₄⁻`, assigning `O = −2` and summing to the `−1` ion charge gives `w + 4(−2) = −1`, so `Cl = +7`.",
        markScheme: [
          {
            point: "`OF₂`: `O = +2` because fluorine is always `−1` (`χ(F) > χ(O)`).",
            keywords: ["o = +2", "+2"],
          },
          {
            point: "`NaH`: `H = −1` because Group 1 `Na` is fixed at `+1` in metal hydrides.",
            keywords: ["h = -1", "h = −1", "metal hydride"],
          },
          {
            point: "`BaO₂`: `O = −1` because Group 2 `Ba` is fixed at `+2` (peroxide).",
            keywords: ["o = -1", "o = −1", "peroxide"],
          },
          {
            point: "`ClO₄⁻`: `Cl = +7` from `w + 4(−2) = −1`.",
            keywords: ["cl = +7", "+7"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Applies default `O = −2` / `H = +1` blindly without valid rule priority or algebraic sums.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Correctly deduces 1–2 oxidation states with clear working.",
            indicators: ["Uses ion charge `−1` for `ClO₄⁻` or `F = −1` for `OF₂`"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately deduces all four oxidation states (`+2`, `−1`, `−1`, `+7`) using exact IB sign-before-number notation and priority rules.",
            indicators: ["Explicitly invokes Group 1/2 and fluorine fixed benchmarks"],
          },
        ],
        hints: [
          "Apply the fixed-benchmark hierarchy FIRST: Group 1 (`+1`), Group 2 (`+2`), and `F` (`−1`) override default values of `H` and `O`!",
          "Always write the sign BEFORE the digit (`+7`, `−1`, `+2`).",
        ],
        commonError:
          "Writing ionic-charge format (`7+`, `1−`) instead of oxidation-state format (`+7`, `−1`), or forgetting that `ClO₄⁻` sums to `−1` rather than `0`.",
      },
      {
        id: "s3-1-periodicity-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 5,
        commandTerm: "Discuss",
        guideRef: "group-trends-period3-oxides",
        question:
          "Compare the bonding, structure, relative melting points, and water/alkali reactions of the Period 3 oxides `MgO`, `SiO₂`, and `P₄O₁₀`, and explain at the bond-level why ionic metal oxides generate alkaline solutions whereas covalent non-metal oxides generate acidic solutions. [5]",
        modelAnswer:
          "Moving across Period 3, `MgO` is a giant ionic lattice, `SiO₂` is a three-dimensional giant covalent network, and `P₄O₁₀` consists of simple discrete covalent molecules. Both `MgO` (strong electrostatic attraction between `Mg²⁺` and `O²⁻` ions) and `SiO₂` (strong `Si−O` covalent bonds throughout the network) require huge thermal energy to melt, whereas `P₄O₁₀` has a much lower melting point because melting only overcomes weak intermolecular London dispersion forces. Chemically, `MgO` reacts sparingly with water (`MgO + H₂O → Mg(OH)₂`, `pH ≈ 9–10`), `SiO₂` is insoluble in water (`pH = 7`) but neutralizes hot concentrated alkali (`SiO₂ + 2NaOH → Na₂SiO₃ + H₂O`), and `P₄O₁₀` hydrolyses vigorously to phosphoric(V) acid (`P₄O₁₀ + 6H₂O → 4H₃PO₄`, `pH ≈ 1–2`). Mechanistically, basic ionic oxides release bare `O²⁻` ions whose strong negative charge removes protons from water (`O²⁻ + H₂O → 2OH⁻`). Conversely, in covalent non-metal oxides, electronegative oxygens withdraw electron density leaving the central non-metal strongly `δ+`; water donates a lone pair to that `δ+` centre and loses `H⁺` to generate an acidic oxoacid.",
        markScheme: [
          {
            point: "Correct bonding & structure: `MgO` giant ionic, `SiO₂` giant covalent network, `P₄O₁₀` simple molecular covalent.",
            keywords: ["giant ionic", "giant covalent", "discrete covalent molecules", "simple molecular"],
          },
          {
            point: "Links high m.p. of `MgO` (ionic bonds) and `SiO₂` (3D `Si−O` covalent bonds) vs low m.p. of `P₄O₁₀` (weak intermolecular London dispersion forces).",
            keywords: ["london dispersion forces", "intermolecular", "covalent bonds throughout"],
          },
          {
            point: "Balanced reactions: `MgO + H₂O → Mg(OH)₂`, `SiO₂ + 2NaOH → Na₂SiO₃ + H₂O`, and `P₄O₁₀ + 6H₂O → 4H₃PO₄`.",
            keywords: ["mg(oh)2", "mg(oh)₂", "na2sio3", "na₂sio₃", "4h3po4", "4h₃po₄"],
          },
          {
            point: "Basic mechanism: ionic oxides release bare `O²⁻` ions that remove `H⁺` from water (`O²⁻ + H₂O → 2OH⁻`).",
            keywords: ["o2- + h2o", "o²⁻ + h₂o", "2oh-", "2oh⁻"],
          },
          {
            point: "Acidic mechanism: oxygen withdraws electron density leaving the central non-metal `δ+`; water donates a lone pair and releases `H⁺`.",
            keywords: ["withdraw", "lone pair", "oxoacid", "δ+"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Misidentifies oxide structures and gives unbalanced equations with no mechanistic reasoning.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Identifies bonding/structure and melting-point contrast accurately, with incomplete equations or missing hydrolysis mechanisms.",
            indicators: ["Correctly contrasts giant network `SiO₂` with molecular `P₄O₁₀`"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately compares structure, melting points, and balanced equations, plus explains at least one bond-breaking mechanism.",
            indicators: ["Includes `P₄O₁₀ + 6H₂O → 4H₃PO₄` and `SiO₂ + 2NaOH → Na₂SiO₃ + H₂O`"],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Complete IB synthesis covering structure, melting points, all three balanced equations, and both `O²⁻` proton-abstraction and `δ+` nucleophilic water-attack mechanisms.",
            indicators: ["Distinguishes intramolecular bond breaking from London forces and links polarity to acid–base character"],
          },
        ],
        hints: [
          "Cover all five parts systematically: (1) bonding/structure, (2) melting-point forces, (3) three balanced equations, (4) `O²⁻ + H₂O` base mechanism, (5) `δ+` non-metal acid mechanism.",
          "Use the molecular formula `P₄O₁₀` (`P₂O₅` is only the empirical formula), giving `4H₃PO₄`.",
        ],
        commonError:
          "Describing `SiO₂` as a simple covalent molecule like `CO₂`, writing `P₂O₅` instead of `P₄O₁₀`, or calling `SiO₂` a neutral oxide because it does not dissolve in water.",
      },
      {
        id: "s3-1-periodicity-p3-q11",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 3,
        commandTerm: "Explain",
        guideRef: "periodic-trends-nuclear-charge",
        question:
          "Explain the general trend in **first ionization energy (`IE₁`)** down Group 17 from fluorine (`1681 kJ mol⁻¹`) to iodine (`1008 kJ mol⁻¹`), and explain why the ionic radius of a fluoride ion (`F⁻`, `133 pm`) is substantially larger than the covalent radius of a neutral fluorine atom (`F`, `60 pm`). [3]",
        modelAnswer:
          "Moving down Group 17 from fluorine to iodine, each successive element has an additional occupied principal energy level, which increases the distance between the valence electrons and the nucleus and increases inner-shell electron shielding. As a result, the electrostatic attraction between the nucleus and the outermost electron weakens despite the larger nuclear charge, so less energy is required to remove the outermost electron from each atom in one mole of gaseous atoms and `IE₁` decreases down the group. When a neutral fluorine atom gains one electron to form `F⁻`, its nuclear charge (`Z = +9`) remains unchanged while the extra electron in the `n = 2` valence shell increases electron–electron repulsion, causing the electron cloud to expand.",
        markScheme: [
          {
            point: "Down Group 17, atoms gain extra occupied energy levels (shells), increasing valence-electron distance from the nucleus and increasing inner-shell shielding.",
            keywords: ["principal energy level", "occupied shell", "shielding", "extra shell"],
          },
          {
            point: "Electrostatic attraction between the nucleus and outer electron weakens, so less energy is required to remove it and `IE₁` decreases.",
            keywords: ["electrostatic attraction", "less energy", "weaker attraction"],
          },
          {
            point: "In `F⁻`, nuclear charge stays unchanged (`+9`) while the added electron increases electron–electron repulsion in the valence shell, expanding the electron cloud.",
            keywords: ["repulsion", "electron cloud", "nuclear charge"],
          },
        ],
        hints: [
          "Use the IB 3-clause chain for down-group `IE₁`: occupied shells & shielding → nuclear attraction on outer electron → energy required to remove it.",
          "For `F` vs `F⁻`, compare proton count (`Z = 9` for both) with electron count (`9` vs `10`) and inter-electronic repulsion.",
        ],
        commonError:
          "Stating only that 'iodine is bigger' without citing extra energy levels, inner-shell shielding, and weaker electrostatic attraction, or claiming that `F⁻` gains an extra electron shell.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: HL Transition Elements, Complexes & Crystal Field Theory (10 Qs)
  // ===========================================================================
  {
    id: "s3-1-periodicity-p4",
    title: "Written Paper 4 · HL Transition Metals, Complexes & Crystal Field",
    level: "HL",
    questions: [
      {
        id: "s3-1-periodicity-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        marks: 3,
        commandTerm: "Explain",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Write the condensed ground-state electron configurations of `Cr` (`Z = 24`), `Cr³⁺`, and `Fe²⁺` (`Z = 26`), and explain why `4s` electrons are always removed before `3d` electrons during cation formation. [3]",
        modelAnswer:
          "Chromium is an Aufbau exception with configuration `[Ar] 3d⁵ 4s¹`; removing its `4s¹` electron and two `3d` electrons gives `Cr³⁺` as `[Ar] 3d³`. Iron (`[Ar] 3d⁶ 4s²`) loses both `4s` electrons first to give `Fe²⁺` as `[Ar] 3d⁶`. Although `4s` fills marginally before `3d` in a neutral atom, once electrons populate `3d` and positive charge increases upon ionization, the more compact `3d` orbitals are pulled lower in energy than `4s`, leaving `4s` highest in energy and easiest to remove.",
        markScheme: [
          {
            point: "Correct chromium configurations: `Cr = [Ar] 3d⁵ 4s¹` and `Cr³⁺ = [Ar] 3d³`.",
            keywords: ["3d5 4s1", "3d⁵ 4s¹", "3d3", "3d³"],
          },
          {
            point: "Correct iron(II) configuration: `Fe²⁺ = [Ar] 3d⁶`.",
            keywords: ["3d6", "3d⁶"],
          },
          {
            point: "Explains `4s`-first removal: once `3d` is occupied and positive charge rises, compact `3d` orbitals drop lower in energy than `4s`.",
            keywords: ["lower in energy", "compact", "highest in energy"],
          },
        ],
        hints: [
          "Watch out for chromium's Aufbau exception (`3d⁵ 4s¹`, not `3d⁴ 4s²`).",
          "Think about how the relative energies of `3d` and `4s` invert once `3d` electrons are present and the atom is ionized.",
        ],
        commonError:
          "Writing `Fe²⁺` as `[Ar] 3d⁴ 4s²` or `Cr³⁺` as `[Ar] 3d² 4s¹` by mistakenly removing `3d` electrons before `4s` electrons.",
      },
      {
        id: "s3-1-periodicity-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "HL",
        marks: 3,
        commandTerm: "Explain",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Manganese exhibits oxidation states from `+2` up to `+7` (e.g. `Mn²⁺`, `MnO₂`, `MnO₄⁻`), whereas calcium (`Z = 20`) exhibits only `+2` and zinc (`Z = 30`) exhibits only `+2`. Explain this difference in oxidation-state behaviour using electron configurations and ionization energies. [3]",
        modelAnswer:
          "In manganese (`[Ar] 3d⁵ 4s²`), the `4s` and `3d` sublevels lie very close in energy, so successive ionization energies increase gradually rather than spiking sharply; this allows manganese to lose its two `4s` electrons (`+2`) and progressively involve up to all five `3d` electrons to reach `+7` in `MnO₄⁻`. By contrast, calcium (`[Ar] 4s²`) loses its two `4s` electrons readily, after which removing a third electron breaks into the filled inner `3p` shell, causing an enormous jump in `IE₃`. Zinc (`[Ar] 3d¹⁰ 4s²`) similarly loses `4s²` to form `Zn²⁺` (`[Ar] 3d¹⁰`), whose completely filled, compact `3d¹⁰` sublevel is held too tightly by its `+30` nuclear charge to lose further electrons.",
        markScheme: [
          {
            point: "In `Mn` (`3d⁵ 4s²`), `4s` and `3d` sublevels are very close in energy so successive ionization energies rise gradually, allowing up to `+7` (`4s² + 3d⁵`).",
            keywords: ["close in energy", "gradually", "all five 3d", "3d5 4s2", "3d⁵ 4s²"],
          },
          {
            point: "In `Ca` (`[Ar] 4s²`), removing a third electron breaks into the inner `3p` core shell, causing an enormous `IE₃` spike.",
            keywords: ["inner 3p", "3p shell", "enormous jump", "ie3", "ie₃"],
          },
          {
            point: "In `Zn` (`[Ar] 3d¹⁰ 4s²`), after losing `4s²`, the completely filled `3d¹⁰` sublevel is held too tightly by high nuclear charge to form higher states.",
            keywords: ["3d10", "3d¹⁰", "held too tightly", "completely filled"],
          },
        ],
        hints: [
          "Compare the orbital energy gap after removing `4s²` in `Mn` (`3d⁵`), `Ca` (inner `3p⁶`), and `Zn` (tightly bound `3d¹⁰`).",
          "Explain BOTH why `Mn` reaches `+7` AND why `Ca` and `Zn` stop at `+2`.",
        ],
        commonError:
          "Saying 'calcium cannot lose a third electron because it has no `d` electrons' without explaining the massive `IE₃` jump into the inner `3p` core shell.",
      },
      {
        id: "s3-1-periodicity-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        marks: 4,
        commandTerm: "Compare and contrast",
        guideRef: "transition-elements-complexes-hl",
        question:
          "Compare and contrast **diamagnetism**, **paramagnetism**, and **ferromagnetism** in first-row `d`-block species, naming one valid example for each and explaining why `Mn²⁺` is more strongly paramagnetic than `Ni²⁺`. [4]",
        modelAnswer:
          "Diamagnetic species (such as `Zn²⁺`, `Sc³⁺`, or `Cu⁺`) have all electrons spin-paired and are weakly repelled by an external magnetic field. Paramagnetic species (such as `Mn²⁺`, `Fe³⁺`, or `Ni²⁺`) possess one or more unpaired `3d` electrons and are temporarily attracted into a magnetic field, losing alignment once the field is removed. Ferromagnetism—shown at room temperature by solid iron (`Fe`), cobalt (`Co`), and nickel (`Ni`)—also requires unpaired `d` electrons, but the spins align cooperatively across long-range magnetic domains so permanent magnetism is retained after the external field is removed. Comparing the two cations, `Mn²⁺` (`[Ar] 3d⁵`) contains `5` unpaired electrons whereas `Ni²⁺` (`[Ar] 3d⁸`) has only `2` unpaired electrons, so `Mn²⁺` experiences stronger magnetic attraction.",
        markScheme: [
          {
            point: "Diamagnetism: all electrons paired, weakly repelled by a magnetic field + valid example (`Zn²⁺`, `Sc³⁺`, `Cu⁺`).",
            keywords: ["weakly repelled", "spin-paired", "zn2+", "zn²⁺", "sc3+", "sc³⁺"],
          },
          {
            point: "Paramagnetism: unpaired `d` electrons, temporarily attracted into a magnetic field + valid example.",
            keywords: ["temporarily attracted", "unpaired", "losing alignment"],
          },
          {
            point: "Ferromagnetism: permanent magnetism via cooperative spin alignment in long-range magnetic domains + `Fe`, `Co`, or `Ni`.",
            keywords: ["magnetic domains", "permanent magnetism", "cooperatively", "iron", "cobalt"],
          },
          {
            point: "`Mn²⁺` (`3d⁵`, `5` unpaired electrons) has more unpaired `3d` electrons than `Ni²⁺` (`3d⁸`, `2` unpaired), giving stronger paramagnetism.",
            keywords: ["5 unpaired", "2 unpaired", "3d5", "3d⁵", "3d8", "3d⁸"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Confuses magnetic categories and gives incorrect unpaired-electron counts.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Correctly distinguishes 1–2 magnetic types or compares `Mn²⁺` vs `Ni²⁺` unpaired counts accurately.",
            indicators: ["Links unpaired electrons to paramagnetism"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clearly contrasts all three magnetic behaviours with valid examples, magnetic domains for `Fe/Co/Ni`, and `5` vs `2` unpaired electrons in `Mn²⁺` vs `Ni²⁺`.",
            indicators: ["Distinguishes temporary paramagnetic attraction from permanent ferromagnetic domain alignment"],
          },
        ],
        hints: [
          "Cover three dimensions for each type: electron pairing, response to an applied magnetic field, and a concrete example.",
          "Apply Hund's rule across five `3d` orbitals for `Mn²⁺` (`3d⁵`) and `Ni²⁺` (`3d⁸`).",
        ],
        commonError:
          "Assuming `Ni²⁺` (`3d⁸`) is more paramagnetic than `Mn²⁺` (`3d⁵`) because `8 > 5`—forgetting that after `d⁵`, additional electrons pair up and REDUCE the unpaired count!",
      },
      {
        id: "s3-1-periodicity-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        marks: 4,
        commandTerm: "Deduce",
        guideRef: "transition-elements-complexes-hl",
        question:
          "For BOTH `[Cr(en)₂Cl₂]⁺` (where `en = H₂NCH₂CH₂NH₂`) and cisplatin `[Pt(NH₃)₂Cl₂]`, deduce (a) the oxidation state of the central metal ion, (b) the coordination number, and (c) the molecular geometry and bond angle; then explain the Lewis acid–base roles during complex formation. [4]",
        modelAnswer:
          "In `[Cr(en)₂Cl₂]⁺`, neutral bidentate `en` contributes `0` charge and `2` coordinate bonds each while `Cl⁻` contributes `−1` charge and `1` bond each: `x + 2(0) + 2(−1) = +1` gives `Cr = +3`, and `CN = 2(2) + 2(1) = 6`. With `6` coordinate bonds, `[Cr(en)₂Cl₂]⁺` adopts an octahedral geometry with `90°` bond angles. In neutral `[Pt(NH₃)₂Cl₂]`, `y + 2(0) + 2(−1) = 0` gives `Pt = +2`, with four monodentate ligands (`CN = 4`) arranged in a square planar geometry (`90°`). In both complexes, the central metal cation acts as a Lewis acid (electron-pair acceptor) while each ligand donates a lone pair as a Lewis base to form coordinate (dative) covalent bonds.",
        markScheme: [
          {
            point: "`[Cr(en)₂Cl₂]⁺`: `Cr = +3` and `CN = 6` (`2 × 2 + 2 × 1`).",
            keywords: ["cr = +3", "cn = 2(2) + 2(1) = 6", "cn = 6"],
          },
          {
            point: "`[Cr(en)₂Cl₂]⁺`: octahedral geometry with `90°` bond angles.",
            keywords: ["octahedral", "90°"],
          },
          {
            point: "`[Pt(NH₃)₂Cl₂]`: `Pt = +2`, `CN = 4`, square planar geometry (`90°`).",
            keywords: ["pt = +2", "cn = 4", "square planar"],
          },
          {
            point: "Metal cation acts as a Lewis acid (electron-pair acceptor) and ligands act as Lewis bases (lone-pair donors) via coordinate covalent bonds.",
            keywords: ["lewis acid", "lewis base", "coordinate", "dative"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Incorrect oxidation states, coordination numbers, and bonding roles.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Deduces oxidation states and coordination numbers for one complex accurately, with partial geometry or Lewis classification.",
            indicators: ["Accounts for bidentate `en` OR identifies cisplatin as square planar"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately determines OS, CN, geometry, and bond angles for both complexes and classifies Lewis acid/base coordinate bonding cleanly.",
            indicators: ["Distinguishes square planar cisplatin (`90°`) from tetrahedral `CN = 4`"],
          },
        ],
        hints: [
          "Remember `en` is bidentate (counts as `2` coordinate bonds per molecule!) and neutral (`0` charge).",
          "Recall cisplatin `[Pt(NH₃)₂Cl₂]` is the classic `CN = 4` **square planar** (`90°`) complex, NOT tetrahedral.",
        ],
        commonError:
          "Reporting `CN = 4` for `[Cr(en)₂Cl₂]⁺` (forgetting `en` is bidentate) or calling cisplatin tetrahedral (`109.5°`) instead of square planar (`90°`).",
      },
      {
        id: "s3-1-periodicity-p4-q05",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        marks: 4,
        commandTerm: "Analyse",
        guideRef: "transition-elements-complexes-hl",
        question:
          "A dark-green hydrate isomer with formula `CrCl₃·6H₂O` yields exactly `1.00 mol` of white `AgCl(s)` precipitate immediately per `1.00 mol` of compound when treated with excess `AgNO₃(aq)`. Deduce the formula of the octahedral complex ion and full coordination compound, state chromium's oxidation state and `3d` electron configuration, and explain why `NH₃` can substitute for `H₂O` ligands whereas `NH₄⁺` cannot. [4]",
        modelAnswer:
          "Precipitating `1.00 mol AgCl(s)` per mole proves only `1` free `Cl⁻` counter-ion sits outside the coordination sphere, leaving `2` chloride ligands coordinated directly inside the octahedral brackets: the complex ion is `[Cr(H₂O)₄Cl₂]⁺` and the full compound is `[Cr(H₂O)₄Cl₂]Cl·2H₂O`. Charge balance (`x + 4(0) + 2(−1) = +1`) gives chromium oxidation state `+3`, and removing `4s¹` plus two `3d` electrons from `Cr` (`[Ar] 3d⁵ 4s¹`) yields `[Ar] 3d³`. Ammonia (`NH₃`) possesses a lone pair on nitrogen and therefore acts as a Lewis base to form coordinate bonds with `Cr³⁺`. By contrast, ammonium (`NH₄⁺`) has no lone pair available (its lone pair is already bonded to `H⁺`) and also experiences strong electrostatic repulsion with the positively charged `Cr³⁺` cation.",
        markScheme: [
          {
            point: "Deduces `1` free `Cl⁻` outside and `2` coordinated `Cl⁻` inside → `[Cr(H₂O)₄Cl₂]⁺` / `[Cr(H₂O)₄Cl₂]Cl·2H₂O`.",
            keywords: ["[cr(h2o)4cl2]+", "[cr(h₂o)₄cl₂]⁺", "counter-ion", "2 chloride ligands"],
          },
          {
            point: "Chromium oxidation state is `+3` and configuration is `[Ar] 3d³`.",
            keywords: ["+3", "3d3", "3d³"],
          },
          {
            point: "`NH₃` has a lone pair on nitrogen and acts as a Lewis base to form coordinate bonds.",
            keywords: ["lone pair on nitrogen", "lewis base", "coordinate bonds"],
          },
          {
            point: "`NH₄⁺` has no available lone pair (and is positively charged, repelling `Cr³⁺`), so it cannot act as a ligand.",
            keywords: ["no lone pair", "electrostatic repulsion", "positively charged"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Misinterprets `AgCl` stoichiometry and fails to explain ligand lone-pair requirements.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Deduces `[Cr(H₂O)₄Cl₂]⁺` OR correctly explains `NH₃` vs `NH₄⁺` lone-pair availability.",
            indicators: ["Recognizes free `Cl⁻` precipitates with `Ag⁺`"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately deduces `[Cr(H₂O)₄Cl₂]Cl·2H₂O`, `Cr(+3)` / `[Ar] 3d³`, and contrasts `NH₃` Lewis-base lone pair with `NH₄⁺` absence of lone pair and charge repulsion.",
            indicators: ["Maintains octahedral `CN = 6` (`4 H₂O + 2 Cl⁻`) inside brackets"],
          },
        ],
        hints: [
          "Only FREE uncoordinated `Cl⁻` ions outside the square brackets react instantly with `Ag⁺(aq)`.",
          "Remember octahedral `Cr³⁺` keeps `CN = 6` inside brackets, so any remaining water molecules become waters of crystallization (`·2H₂O`).",
        ],
        commonError:
          "Putting all `6` water molecules inside the brackets alongside `2 Cl⁻` (`CN = 8`, wrong!) or assuming `1 mol AgCl` means `1 Cl⁻` inside brackets rather than outside.",
      },
      {
        id: "s3-1-periodicity-p4-q06",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        marks: 3,
        commandTerm: "Explain",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Explain why the five `3d` orbitals of an isolated gaseous transition-metal ion are **degenerate**, yet split into two distinct energy levels when six ligands approach in an octahedral geometry. [3]",
        modelAnswer:
          "In an isolated gaseous transition-metal ion, no surrounding ligands create a directional electric field, so all five `3d` orbitals experience an identical spherical electrostatic environment and share equal energy (degenerate). When six ligands approach along the `±x`, `±y`, and `±z` Cartesian axes, the `d_x²−y²` and `d_z²` orbitals (`e_g` set) have lobes pointing directly at the incoming ligand lone pairs, suffering stronger electrostatic repulsion and rising in energy. Conversely, the `d_xy`, `d_xz`, and `d_yz` orbitals (`t_2g` set) have lobes lying between the axes, experiencing weaker repulsion and remaining at a lower energy level separated by the crystal field splitting energy `ΔE`.",
        markScheme: [
          {
            point: "In an isolated gaseous ion, all five `3d` orbitals experience identical electrostatic environments and have equal energy (degenerate).",
            keywords: ["equal energy", "identical", "spherical"],
          },
          {
            point: "Six ligands along `±x, ±y, ±z` repel `d_x²−y²` and `d_z²` (`e_g`) orbitals strongly because their lobes point directly at the ligands, raising their energy.",
            keywords: ["directly at", "stronger electrostatic repulsion", "rising in energy", "e_g"],
          },
          {
            point: "The `d_xy`, `d_xz`, and `d_yz` (`t_2g`) lobes point between the axes, experiencing less repulsion and sitting at a lower energy separated by `ΔE`.",
            keywords: ["between the axes", "weaker repulsion", "lower energy", "t_2g"],
          },
        ],
        hints: [
          "Explicitly name which `3d` orbitals point ON the axes (`d_x²−y²`, `d_z²`) and which point BETWEEN the axes (`d_xy`, `d_xz`, `d_yz`).",
          "Remember that ligand lone pairs and metal `3d` electrons are BOTH negative—splitting is caused by **repulsion**!",
        ],
        commonError:
          "Saying ligands 'attract' the `d_x²−y²` and `d_z²` orbitals to higher energy—like charges REPEL, and stronger repulsion raises orbital energy.",
      },
      {
        id: "s3-1-periodicity-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        marks: 4,
        commandTerm: "Calculate",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "A chemist determines the molar crystal field splitting energy of an unknown octahedral chromium(III) complex to be `ΔE = 292 kJ mol⁻¹`. Calculate the absorbed wavelength `λ` in `nm` (to 3 s.f.) using `h = 6.63 × 10⁻³⁴ J s`, `c = 3.00 × 10⁸ m s⁻¹`, and `N_A = 6.02 × 10²³ mol⁻¹`, predict the observed solution colour from the IB colour wheel, and explain why aqueous `Al³⁺(aq)` shows no visible colour. [4]",
        modelAnswer:
          "Convert molar splitting energy to Joules per mole: `ΔE = 292 × 1000 = 2.92 × 10⁵ J mol⁻¹`. Rearranging `ΔE = (N_A × h × c) / λ` gives `λ = (6.02 × 10²³ × 6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (2.92 × 10⁵) = 4.10 × 10⁻⁷ m = 410 nm` (3 s.f.). On the IB colour wheel, `410 nm` falls inside the violet band (`400–424 nm`), so the complex absorbs violet light and transmits its complementary colour, **yellow**. Aqueous `Al³⁺` (`1s² 2s² 2p⁶`) is a main-group cation lacking an incomplete `d` sublevel; exciting an electron across its huge `s–p` energy gap requires invisible ultraviolet radiation (`< 400 nm`), leaving all visible light unabsorbed.",
        markScheme: [
          {
            point: "Converts `ΔE` to `2.92 × 10⁵ J mol⁻¹` and sets up `λ = (N_A × h × c) / ΔE` correctly.",
            keywords: ["2.92", "292000", "292 000", "n_a"],
          },
          {
            point: "Calculates absorbed wavelength `λ = 410 nm` (`4.10 × 10⁻⁷ m`).",
            keywords: ["410 nm", "4.10"],
          },
          {
            point: "Identifies `410 nm` as violet (`400–424 nm`) absorbed and predicts complementary **yellow** transmitted/observed.",
            keywords: ["violet", "yellow", "complementary"],
          },
          {
            point: "Explains `Al³⁺` is colourless: no partially filled `d` sublevel, and its large `s–p` gap absorbs only invisible ultraviolet radiation.",
            keywords: ["ultraviolet", "uv", "incomplete d", "s-p"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Incorrect energy–wavelength conversion and invalid colour-wheel prediction.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Correctly calculates `λ = 410 nm` OR predicts complementary yellow from a calculated wavelength with unit errors.",
            indicators: ["Applies `ΔE = N_A hc / λ` with unit conversion"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately computes `410 nm` (`3 s.f.`), identifies violet absorbed → yellow transmitted, and explains `Al³⁺`'s UV `s–p` gap.",
            indicators: ["Converts `kJ` → `J` and `m` → `nm` cleanly"],
          },
        ],
        hints: [
          "Convert `292 kJ mol⁻¹` to `292 000 J mol⁻¹` first, solve for `λ` in metres, and multiply by `10⁹` for `nm`.",
          "Check `410 nm` on the IB colour wheel (`400–424 nm` = violet → opposite sector is yellow).",
        ],
        commonError:
          "Forgetting to multiply `292 kJ mol⁻¹` by `1000` (giving `4.10 × 10⁻⁴ m`), or stating the observed colour as violet instead of complementary yellow.",
      },
      {
        id: "s3-1-periodicity-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        marks: 4,
        commandTerm: "Explain",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Adding concentrated `HCl(aq)` to pink octahedral `[Co(H₂O)₆]²⁺(aq)` shifts the equilibrium to deep blue tetrahedral `[CoCl₄]²⁻(aq)`. Write the balanced equilibrium equation, identify the absorbed visible colour of each complex from the IB colour wheel, and explain BOTH crystal-field factors that decrease `ΔE` in `[CoCl₄]²⁻`. [4]",
        modelAnswer:
          "Balanced equilibrium: `[Co(H₂O)₆]²⁺(aq) + 4Cl⁻(aq) ⇌ [CoCl₄]²⁻(aq) + 6H₂O(l)`. Using the IB colour wheel, pink/red `[Co(H₂O)₆]²⁺` absorbs complementary green light (`491–575 nm`, shorter `λ`, larger `ΔE`), whereas deep blue `[CoCl₄]²⁻` absorbs complementary orange light (`585–647 nm`, longer `λ`, smaller `ΔE`). First, by ligand identity in the spectrochemical series, `Cl⁻` is a weaker-field ligand than `H₂O`, interacting less strongly with cobalt's `3d` orbitals and reducing `ΔE`. Second, by coordination geometry, shifting from 6-coordinate octahedral (`6` ligands along axes) to 4-coordinate tetrahedral (`4` ligands approaching between axes, `Δ_t ≈ 4/9 Δ_o`) substantially lowers orbital repulsion and crystal field splitting.",
        markScheme: [
          {
            point: "Balanced equation: `[Co(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CoCl₄]²⁻ + 6H₂O`.",
            keywords: ["4cl-", "4cl⁻", "6h2o", "6h₂o"],
          },
          {
            point: "Pink `[Co(H₂O)₆]²⁺` absorbs green (`491–575 nm`, shorter `λ`), while blue `[CoCl₄]²⁻` absorbs orange (`585–647 nm`, longer `λ`).",
            keywords: ["green", "orange"],
          },
          {
            point: "Ligand factor: `Cl⁻` is a weaker-field ligand than `H₂O` in the spectrochemical series, reducing `ΔE`.",
            keywords: ["weaker-field", "spectrochemical series"],
          },
          {
            point: "Geometry factor: changing from 6-coordinate octahedral to 4-coordinate tetrahedral (`Δ_t ≈ 4/9 Δ_o`, ligands between axes) reduces `ΔE`.",
            keywords: ["4/9", "between axes", "6-coordinate", "4-coordinate"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Unbalanced equation and claims cobalt's oxidation state changes or reverses the `ΔE` trend.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Writes the balanced equation and identifies either the absorbed colours OR one of the two crystal-field factors.",
            indicators: ["Balances `4Cl⁻` and `6H₂O` cleanly"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Complete IB explanation covering the balanced equilibrium, green vs orange absorption, weaker-field `Cl⁻`, and tetrahedral vs octahedral splitting (`4/9`).",
            indicators: ["Confirms `Co` stays `+2` while both ligand and geometry reduce `ΔE`"],
          },
        ],
        hints: [
          "Check `H₂O` balance carefully: `6 H₂O` molecules are displaced when `4 Cl⁻` enter!",
          "Note that cobalt remains `+2` on both sides, so the two changing crystal-field factors are LIGAND identity and GEOMETRY.",
        ],
        commonError:
          "Claiming cobalt is oxidized or reduced during this ligand exchange, or writing `4H₂O` instead of `6H₂O` on the product side.",
      },
      {
        id: "s3-1-periodicity-p4-q09",
        kind: "written",
        difficulty: "core",
        level: "HL",
        marks: 4,
        commandTerm: "Calculate",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Two octahedral complexes of the same `3d` metal ion in the same oxidation state absorb maximally at `λ_A = 540 nm` (Complex `A`, appearing red) and `λ_B = 665 nm` (Complex `B`, appearing green). Calculate the molar splitting energy `ΔE` (in `kJ mol⁻¹`, to 3 s.f.) for EACH complex (`h = 6.63 × 10⁻³⁴ J s`, `c = 3.00 × 10⁸ m s⁻¹`, `N_A = 6.02 × 10²³ mol⁻¹`), deduce which complex has the stronger-field ligand, and refute a student's claim that 'Complex `A` emits red light'. [4]",
        modelAnswer:
          "Using `ΔE = (N_A × h × c) / (1000 × λ)`: for Complex `A` (`λ_A = 5.40 × 10⁻⁷ m`), `ΔE_A = (6.02 × 10²³ × 6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (1000 × 5.40 × 10⁻⁷) = 222 kJ mol⁻¹` (3 s.f.). For Complex `B` (`λ_B = 6.65 × 10⁻⁷ m`), `ΔE_B = 180 kJ mol⁻¹` (3 s.f.). Because `ΔE_A > ΔE_B` (`222 > 180 kJ mol⁻¹`), Complex `A` produces the wider crystal field splitting and therefore contains the stronger-field ligand. The student's claim is wrong because Complex `A` does not emit visible red photons; instead, its `3d` electrons absorb complementary green photons (`540 nm`) during `d–d` promotion and transmit the remaining unabsorbed red wavelengths (excited electrons relax predominantly via non-radiative vibrational heat loss).",
        markScheme: [
          {
            point: "Correct molar splitting energy for Complex `A`: `ΔE_A = 222 kJ mol⁻¹`.",
            keywords: ["222"],
          },
          {
            point: "Correct molar splitting energy for Complex `B`: `ΔE_B = 180 kJ mol⁻¹`.",
            keywords: ["180"],
          },
          {
            point: "Deduces Complex `A` contains the stronger-field ligand because `ΔE_A > ΔE_B` (absorbs shorter wavelength).",
            keywords: ["complex a", "wider crystal field", "222 > 180", "stronger-field ligand"],
          },
          {
            point: "Refutes emission: Complex `A` absorbs complementary green photons (`540 nm`) and transmits unabsorbed red light (non-radiative relaxation).",
            keywords: ["absorbs complementary green", "transmit", "non-radiative", "vibrational"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Incorrect energy calculations and accepts emission as the origin of complex colour.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Accurately calculates `222` and `180 kJ mol⁻¹` OR correctly deduces ligand strength and refutes emission.",
            indicators: ["Converts `nm` to `m` and `J` to `kJ` accurately"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Computes both `ΔE` values to 3 s.f. (`222` and `180 kJ mol⁻¹`), identifies Complex `A` as stronger-field, and cleanly replaces 'emission' with complementary absorption + transmission.",
            indicators: ["Explicitly explains non-radiative relaxation rather than visible emission"],
          },
        ],
        hints: [
          "Use the quick check `ΔE(kJ mol⁻¹) ≈ 119 738 / λ(nm)` to verify both calculated energies.",
          "Never allow 'emit' in a transition-metal colour explanation—explain absorption (`540 nm` green) + transmission (red)!",
        ],
        commonError:
          "Concluding Complex `B` has the stronger-field ligand because `665 nm > 540 nm` (forgetting that `ΔE` and `λ` are inversely proportional!).",
      },
      {
        id: "s3-1-periodicity-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        marks: 5,
        commandTerm: "Discuss",
        guideRef: "d-orbital-splitting-colour-hl",
        question:
          "Discuss all **four** factors that control the magnitude of the crystal field splitting energy `ΔE` (and hence the observed colour) of a transition-metal complex, illustrating EACH factor with a specific named chemical example, and explain why `Ti⁴⁺` (`3d⁰`) and `Cu⁺` (`3d¹⁰`) complexes remain colourless regardless of ligand strength. [5]",
        modelAnswer:
          "1. **Ligand identity (spectrochemical series: `I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < CO ≈ CN⁻`)**: stronger-field ligands interact more strongly with `d` orbitals, raising `ΔE` and shifting absorption to shorter wavelengths—for instance, replacing `H₂O` in pale blue `[Cu(H₂O)₆]²⁺` with stronger-field `NH₃` produces deep royal blue `[Cu(NH₃)₄(H₂O)₂]²⁺`. 2. **Oxidation state of the metal ion**: higher charge density pulls ligands closer, intensifying repulsion and widening `ΔE`—for instance, pale green `[Fe(H₂O)₆]²⁺` (`Fe²⁺`) versus yellow-brown `[Fe(H₂O)₆]³⁺` (`Fe³⁺`, larger `ΔE`). 3. **Identity of the metal ion (nuclear charge and period)**: different nuclear charges and `d`-orbital sizes alter splitting—for instance, pale pink `[Mn(H₂O)₆]²⁺`, green `[Ni(H₂O)₆]²⁺`, and pale blue `[Cu(H₂O)₆]²⁺` (and `4d`/`5d` ions split more than `3d`). 4. **Coordination geometry / number of ligands**: octahedral complexes (`CN = 6`, axial ligands) split `d` orbitals much more strongly than tetrahedral complexes (`CN = 4`, ligands between axes, `Δ_t ≈ 4/9 Δ_o`)—for instance, pink octahedral `[Co(H₂O)₆]²⁺` versus deep blue tetrahedral `[CoCl₄]²⁻`. Finally, `Ti⁴⁺` (`3d⁰`) has zero `d` electrons available for promotion, while `Cu⁺` (`3d¹⁰`) has no vacant upper `d` orbitals to accept an excited electron; without a possible `d–d` transition, no visible light is absorbed even with strong-field ligands.",
        markScheme: [
          {
            point: "Factor 1 — Ligand identity (spectrochemical series): stronger-field ligand increases `ΔE` + valid example (`[Cu(H₂O)₆]²⁺` vs `[Cu(NH₃)₄(H₂O)₂]²⁺` or `Cr³⁺` with `H₂O`/`CN⁻`).",
            keywords: ["spectrochemical series", "[cu(nh3)4(h2o)2]2+", "[cu(nh₃)₄(h₂o)₂]²⁺", "stronger-field"],
          },
          {
            point: "Factor 2 — Oxidation state: higher charge density pulls ligands closer increasing `ΔE` + valid example (`[Fe(H₂O)₆]²⁺` vs `[Fe(H₂O)₆]³⁺`).",
            keywords: ["charge density", "[fe(h2o)6]3+", "[fe(h₂o)₆]³⁺", "pulls ligands closer"],
          },
          {
            point: "Factor 3 — Identity of metal ion (nuclear charge / `3d` vs `4d`/`5d`) + valid example (`[Mn(H₂O)₆]²⁺` vs `[Ni(H₂O)₆]²⁺` vs `[Cu(H₂O)₆]²⁺`).",
            keywords: ["[mn(h2o)6]2+", "[mn(h₂o)₆]²⁺", "[ni(h2o)6]2+", "[ni(h₂o)₆]²⁺"],
          },
          {
            point: "Factor 4 — Coordination geometry / CN: octahedral splits more than tetrahedral (`Δ_t ≈ 4/9 Δ_o`) + valid example (`[Co(H₂O)₆]²⁺` vs `[CoCl₄]²⁻`).",
            keywords: ["[cocl4]2-", "[cocl₄]²⁻", "4/9", "tetrahedral"],
          },
          {
            point: "`Ti⁴⁺` (`d⁰`) has zero `d` electrons to promote and `Cu⁺` (`d¹⁰`) has no vacant upper `d` orbitals, blocking any `d–d` transition.",
            keywords: ["zero d electrons", "no vacant upper", "d-d transition", "d–d transition"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Lists fewer than two crystal-field factors without chemical examples or `d⁰`/`d¹⁰` reasoning.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Identifies 2–3 factors with partial examples OR explains `d⁰`/`d¹⁰` colourlessness without covering all four splitting factors.",
            indicators: ["Mentions spectrochemical series and oxidation state"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately explains all four factors with examples OR three factors plus a rigorous `d⁰`/`d¹⁰` explanation.",
            indicators: ["Connects charge density, geometry, and ligand strength cleanly to `ΔE`"],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Comprehensive IB HL synthesis detailing all four `ΔE` factors with accurate named examples plus the electronic reason why both `d⁰` (`Ti⁴⁺`) and `d¹⁰` (`Cu⁺`) complexes cannot undergo `d–d` transitions.",
            indicators: ["Explicitly contrasts empty `d⁰` (no electrons) with full `d¹⁰` (no vacancies)"],
          },
        ],
        hints: [
          "Structure your essay around the 4 numbered crystal-field factors: (1) Ligand identity, (2) Oxidation state, (3) Metal identity, (4) Coordination geometry — giving one named example per factor.",
          "Finish by giving the DISTINCT reason for `Ti⁴⁺` (`d⁰`, no `d` electrons) versus `Cu⁺` (`d¹⁰`, no empty upper `d` orbitals).",
        ],
        commonError:
          "Stating that `Cu⁺` (`d¹⁰`) and `Ti⁴⁺` (`d⁰`) are colourless 'because ligands cannot split their `d` orbitals'—ligands DO split them, but no `d–d` electron promotion can occur when the sublevel is completely empty or completely full!",
      },
    ],
  },
];
