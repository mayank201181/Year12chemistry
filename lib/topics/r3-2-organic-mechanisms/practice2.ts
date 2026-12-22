import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3 — FREE-RADICAL CHAINS, CORE ADDITIONS & NUCLEOPHILES [SL]
  // ===========================================================================
  {
    id: "r3-2-organic-mechanisms-p3",
    title: "Written Set 3: Free-Radical Chains, Core Additions & Nucleophilic Pathways [SL]",
    level: "SL",
    questions: [
      {
        id: "r3-2-organic-mechanisms-p3-q01",
        kind: "written",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "free-radical-substitution",
        strategy: "Link σ bond enthalpies, electronegativity difference, and absence of π bonds to alkane inertness",
        marks: 3,
        question:
          "Explain why liquid pentane (`C₅H₁₂`) shows no reaction when shaken with aqueous `NaOH` or aqueous `HCl` at room temperature, referring to bond type, bond strength, and electronegativity.",
        hints: [
          "Recall the average bond enthalpies of C−C (346 kJ mol⁻¹) and C−H (414 kJ mol⁻¹) single σ bonds.",
          "Compare the electronegativity values of carbon (2.6) and hydrogen (2.2) to decide whether any δ⁺ carbon exists.",
        ],
        modelAnswer:
          "Pentane contains exclusively strong single σ (sigma) covalent bonds (C−C ≈ 346 kJ mol⁻¹ and C−H ≈ 414 kJ mol⁻¹), which require substantial energy to break. Because carbon (χ = 2.6) and hydrogen (χ = 2.2) have very similar electronegativities, C−H bonds are essentially non-polar, leaving no δ⁺ carbon atom for nucleophiles like OH⁻ to attack. Furthermore, alkanes possess no exposed π bond or lone pairs to attract electrophiles such as H⁺ from HCl.",
        markScheme: [
          {
            point: "Identifies strong single σ (sigma) C−C and C−H covalent bonds requiring high activation energy to cleave.",
            keywords: ["sigma", "strong single", "346", "414"],
          },
          {
            point: "Explains that C (2.6) and H (2.2) have similar electronegativities so C−H bonds are non-polar with no δ⁺ carbon for nucleophiles.",
            keywords: ["non-polar", "nonpolar", "similar electronegativit", "2.6"],
          },
          {
            point: "Notes the absence of any π bond or lone pairs (regions of high electron density) to attract electrophiles.",
            keywords: ["no exposed π", "no pi bond", "lone pairs", "high electron density"],
          },
        ],
        commonError:
          "Stating simply that 'alkanes are saturated' without connecting bond strength, negligible C−H polarity, and lack of π electron density to why nucleophiles and electrophiles cannot attack.",
      },
      {
        id: "r3-2-organic-mechanisms-p3-q02",
        kind: "written",
        level: "SL",
        difficulty: "core",
        commandTerm: "Describe",
        guideRef: "free-radical-substitution",
        strategy: "Connect bond enthalpies to homolytic initiation and write H•-free propagation equations",
        marks: 4,
        question:
          "Ethane (`C₂H₆`) reacts with bromine (`Br₂`) under ultraviolet light to produce bromoethane (`C₂H₅Br`).\n\n(a) Explain why UV light cleaves the `Br−Br` bond (`193 kJ mol⁻¹`) rather than a `C−H` bond (`414 kJ mol⁻¹`), naming the type of bond fission and arrow notation used. [2]\n(b) Write balanced equations for both propagation steps and explain why a hydrogen radical (`H•`) is never produced in the first step. [2]",
        hints: [
          "Compare 193 kJ mol⁻¹ with 414 kJ mol⁻¹ and recall which curved arrow represents single-electron movement.",
          "In Propagation Step 1, Br• abstracts H to make HBr + an ethyl radical; then that ethyl radical reacts with Br₂.",
        ],
        modelAnswer:
          "(a) The Br−Br bond (193 kJ mol⁻¹) is much weaker than the C−H bond (414 kJ mol⁻¹), so lower-energy UV photons supply sufficient energy to cleave Br−Br selectively by **homolytic fission** (`Br₂ → 2 Br•`), drawn using **single-headed (fish-hook) half-arrows** (one electron moves to each Br atom).\n(b) Propagation Step 1: `C₂H₆ + Br• → •C₂H₅ + HBr`. Propagation Step 2: `•C₂H₅ + Br₂ → C₂H₅Br + Br•`. Producing a high-energy H• radical directly (`C₂H₆ + Br• → C₂H₅Br + H•`) is strongly endothermic and kinetically disfavoured compared with hydrogen abstraction to form HBr.",
        markScheme: [
          {
            point: "Explains that Br−Br has a much lower bond enthalpy (is weaker) than C−H so UV cleaves it selectively.",
            keywords: ["much weaker", "lower bond enthalpy", "weaker than"],
          },
          {
            point: "Names homolytic fission AND single-headed / fish-hook half-arrows.",
            keywords: ["homolytic", "fish-hook", "half-arrow"],
          },
          {
            point: "Writes both balanced propagation steps accurately: `C₂H₆ + Br• → •C₂H₅ + HBr` and `•C₂H₅ + Br₂ → C₂H₅Br + Br•`.",
            keywords: ["•c₂h₅ + hbr", "•c2h5 + hbr", "c₂h₅br + br•", "c2h5br + br•"],
          },
          {
            point: "Explains that forming a high-energy H• radical is strongly endothermic / energetically disfavoured.",
            keywords: ["endothermic", "energetically disfavoured", "kinetically disfavoured", "high-energy"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid explanation of initiation or propagation steps." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies weaker Br−Br bond or homolytic fission, but includes H• in propagation or omits arrow notation." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately links bond enthalpy, homolytic fish-hook notation, both balanced propagation equations, and why H• does not form." },
        ],
        commonError:
          "Drawing double-headed full curly arrows for Br₂ initiation or writing `C₂H₆ + Br• → C₂H₅Br + H•` in Propagation Step 1.",
      },
      {
        id: "r3-2-organic-mechanisms-p3-q03",
        kind: "written",
        level: "SL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "free-radical-substitution",
        strategy: "Identify both synthetic drawbacks of radical halogenation and the excess-alkane mitigation",
        marks: 4,
        question:
          "Free-radical chlorination of propane (`CH₃CH₂CH₃`) under UV light is considered an inefficient laboratory route for preparing pure **1-chloropropane**. Identify and explain **two** distinct synthetic limitations that cause low purity, name specific side products formed in each case, and state how one limitation can be minimized experimentally.",
        hints: [
          "Limitation 1: What happens when Cl• collides with already-formed chloropropane molecules?",
          "Limitation 2: Look at the two chemically different carbon positions in propane (`−CH₃` vs `−CH₂−`).",
          "How should the molar ratio of propane to chlorine be adjusted to reduce poly-substitution?",
        ],
        modelAnswer:
          "First, **further substitution (poly-substitution)** occurs because `Cl•` radicals can abstract additional hydrogen atoms from newly formed chloropropane to yield multi-chlorinated byproducts such as **dichloropropanes (`C₃H₆Cl₂`)** and **trichloropropanes (`C₃H₅Cl₃`)**. Second, **positional isomerism** arises because propane has two distinct hydrogen environments: hydrogen abstraction at a terminal methyl carbon yields 1-chloropropane, whereas abstraction at the central `−CH₂−` carbon yields **2-chloropropane**. Further substitution can be minimized experimentally by using a **large excess of propane** relative to chlorine, ensuring `Cl•` radicals collide overwhelmingly with unreacted propane rather than chloropropane.",
        markScheme: [
          {
            point: "Identifies further substitution / poly-substitution as Cl• abstracts more H atoms from chloropropane.",
            keywords: ["further substitution", "poly-substitution", "polysubstitution", "multi-chlorinated"],
          },
          {
            point: "Names a valid poly-substituted byproduct (e.g., dichloropropane / C₃H₆Cl₂ / trichloropropane).",
            keywords: ["dichloropropane", "trichloropropane", "c₃h₆cl₂", "c3h6cl2"],
          },
          {
            point: "Identifies positional isomer formation and explicitly names 2-chloropropane from abstraction at the middle carbon.",
            keywords: ["2-chloropropane", "positional isomer"],
          },
          {
            point: "States that using a large excess of propane (alkane) minimizes further substitution by making Cl• collide mostly with unreacted propane.",
            keywords: ["excess of propane", "excess propane", "excess alkane"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid synthetic limitation identified." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions mixtures generally without naming specific side products or explaining how to minimize poly-substitution." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly explains both poly-substitution and positional isomers with named byproducts and gives the excess-propane control." },
        ],
        commonError:
          "Recommending an excess of chlorine instead of an excess of propane — excess chlorine actually accelerates poly-substitution all the way to polychlorinated alkanes.",
      },
      {
        id: "r3-2-organic-mechanisms-p3-q04",
        kind: "written",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "free-radical-substitution",
        strategy: "Use ΔH = Σ(bonds broken) − Σ(bonds formed) to evaluate competing propagation steps",
        marks: 4,
        question:
          "Given the average bond enthalpies `C−H = 414`, `H−Cl = 431`, `C−Cl = 324`, and `Cl−Cl = 242 kJ mol⁻¹`, calculate `ΔH` (with sign and units) for:\n(a) the actual first propagation step: `CH₄ + Cl• → •CH₃ + HCl` [1]\n(b) the hypothetical direct displacement: `CH₄ + Cl• → CH₃Cl + H•` [1]\n(c) the second propagation step: `•CH₃ + Cl₂ → CH₃Cl + Cl•` [1]\n(d) Hence explain thermodynamically and kinetically why pathway (a)+(c) dominates over pathway (b). [1]",
        hints: [
          "Apply `ΔH = Σ(bonds broken) − Σ(bonds formed)` carefully to each single-bond cleavage and formation.",
          "Remember that an exothermic step has a negative ΔH and a much lower activation barrier than a strongly endothermic step.",
        ],
        modelAnswer:
          "Using `ΔH = Σ(bonds broken) − Σ(bonds formed)`:\n(a) Breaking one C−H (414) and forming one H−Cl (431): `ΔH = 414 − 431 = −17 kJ mol⁻¹` (exothermic).\n(b) Breaking one C−H (414) and forming one C−Cl (324): `ΔH = 414 − 324 = +90 kJ mol⁻¹` (strongly endothermic).\n(c) Breaking one Cl−Cl (242) and forming one C−Cl (324): `ΔH = 242 − 324 = −82 kJ mol⁻¹` (exothermic).\n(d) Both actual propagation steps are exothermic (`−17` and `−82 kJ mol⁻¹`, summing to `−99 kJ mol⁻¹`) with low activation barriers, whereas generating `H•` in pathway (b) is endothermic by `+90 kJ mol⁻¹` and therefore imposes an activation energy of at least `+90 kJ mol⁻¹`, making it thermodynamically and kinetically disfavoured.",
        markScheme: [
          {
            point: "Calculates ΔH for (a) accurately as −17 kJ mol⁻¹.",
            keywords: ["-17", "−17"],
          },
          {
            point: "Calculates ΔH for (b) accurately as +90 kJ mol⁻¹.",
            keywords: ["+90", "90 kj"],
          },
          {
            point: "Calculates ΔH for (c) accurately as −82 kJ mol⁻¹.",
            keywords: ["-82", "−82"],
          },
          {
            point: "Concludes that the exothermic actual pathway has a much lower activation energy whereas forming H• is strongly endothermic and disfavoured.",
            keywords: ["exothermic", "lower activation", "disfavoured"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No correct bond-enthalpy calculations or reasoning." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly calculates one or two ΔH values, or reverses signs throughout." },
          { band: "3–4", marks: [3, 4], descriptor: "All three ΔH values accurate with signs/units and linked cleanly to activation barrier and thermodynamic preference." },
        ],
        commonError:
          "Computing `Σ(bonds formed) − Σ(bonds broken)`, which flips every sign (+17, −90, +82) and leads to the exact opposite mechanistic conclusion.",
      },
      {
        id: "r3-2-organic-mechanisms-p3-q05",
        kind: "written",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Contrast electronic character, electron-pair role, and concrete IB examples",
        marks: 3,
        question:
          "Distinguish between a **nucleophile** and an **electrophile** in terms of their electronic character and electron-pair role, and give **two** IB syllabus examples of each (including at least one electrically neutral example for each class).",
        hints: [
          "Recall the literal meanings: 'nucleus-loving' (electron-rich donor) versus 'electron-loving' (electron-deficient acceptor).",
          "Check neutral lone-pair molecules (`NH₃`, `H₂O`) for nucleophiles and neutral polarized/incomplete-octet species (`HBr`, `Br₂`, `BF₃`, `AlCl₃`) for electrophiles.",
        ],
        modelAnswer:
          "A **nucleophile** is an **electron-rich** species containing an available lone pair (often negatively charged or δ⁻) that acts as an **electron-pair donor** toward an electron-deficient carbon; examples include `OH⁻` (anionic) and `NH₃` or `H₂O` (neutral). An **electrophile** is an **electron-deficient** species (carrying a full `+` charge, a `δ⁺` atom, or an incomplete octet) that acts as an **electron-pair acceptor** from a π bond or lone pair; examples include `NO₂⁺` or `H⁺` (cationic) and `HBr`, `Br₂`, or `BF₃` (neutral).",
        markScheme: [
          {
            point: "Defines nucleophile as electron-rich / having a lone pair AND an electron-pair donor.",
            keywords: ["electron-rich", "electron-pair donor", "donates an electron pair"],
          },
          {
            point: "Defines electrophile as electron-deficient (+, δ⁺, or incomplete octet) AND an electron-pair acceptor.",
            keywords: ["electron-deficient", "electron-pair acceptor", "accepts an electron pair"],
          },
          {
            point: "Provides valid charged and neutral examples for both classes (e.g., OH⁻/CN⁻ & NH₃/H₂O; H⁺/NO₂⁺ & HBr/Br₂/BF₃).",
            keywords: ["nh₃", "nh3", "h₂o", "h2o", "bf₃", "bf3", "hbr", "br₂", "br2"],
          },
        ],
        commonError:
          "Claiming nucleophiles must always be negatively charged and electrophiles must always be positively charged, omitting neutral nucleophiles (`NH₃`, `H₂O`) and neutral electrophiles (`HBr`, `Br₂`, `BF₃`).",
      },
      {
        id: "r3-2-organic-mechanisms-p3-q06",
        kind: "written",
        level: "SL",
        difficulty: "core",
        commandTerm: "Describe",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Detail bond polarity, curly arrows, heterolytic cleavage, and stoichiometry of hydrolysis",
        marks: 4,
        question:
          "Describe the mechanism for the reaction of **bromoethane** (`CH₃CH₂Br`) with warm aqueous sodium hydroxide (`NaOH(aq)`) under reflux to produce ethanol. Include the polarity of the carbon–bromine bond, the exact start and end of both curved arrows, the type of bond cleavage, and the balanced equation.",
        hints: [
          "Show partial charges (`δ⁺` and `δ⁻`) based on bromine being more electronegative than carbon.",
          "Trace two full double-headed curly arrows: one forming C−O from a lone pair on oxygen, and one breaking C−Br onto Br.",
        ],
        modelAnswer:
          "Because bromine is more electronegative than carbon, the bond is polarized as **Cδ⁺−Brδ⁻**, creating an electrophilic carbon centre. A **double-headed full curly arrow** begins at a **lone pair on the oxygen atom of `:OH⁻`** and points to the **Cδ⁺ carbon** to form a new C−O bond. Simultaneously, a second full curly arrow starts on the **C−Br σ bond** and points onto the **Brδ⁻ atom**, causing **heterolytic fission** that expels a bromide ion (`Br⁻`). Balanced equation: `CH₃CH₂Br + NaOH(aq) → CH₃CH₂OH + NaBr` (or ionic: `CH₃CH₂Br + OH⁻ → CH₃CH₂OH + Br⁻`).",
        markScheme: [
          {
            point: "Identifies the polar Cδ⁺−Brδ⁻ dipole because bromine is more electronegative than carbon.",
            keywords: ["cδ+", "electronegative", "polarized"],
          },
          {
            point: "Describes a full curly arrow from a lone pair on oxygen in OH⁻ to the Cδ⁺ carbon.",
            keywords: ["lone pair on the oxygen", "lone pair on o", "double-headed", "full curly arrow"],
          },
          {
            point: "Describes the second curly arrow from the C−Br bond onto Brδ⁻, explicitly naming heterolytic fission to release Br⁻.",
            keywords: ["heterolytic", "br⁻", "br-", "bromide ion"],
          },
          {
            point: "Writes the balanced chemical or ionic equation yielding CH₃CH₂OH + NaBr (or Br⁻).",
            keywords: ["ch₃ch₂oh", "ch3ch2oh", "nabr"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid description of nucleophilic substitution." },
          { band: "1–2", marks: [1, 2], descriptor: "Writes equation or polarity correctly, but reverses arrow direction or omits lone pair / heterolytic fission." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately details Cδ⁺−Brδ⁻ polarity, both full curly arrows, heterolytic fission, and balanced equation." },
        ],
        commonError:
          "Drawing the first curly arrow from the H atom of `OH⁻` or pointing it backwards from `Cδ⁺` to `O`, or omitting partial charges and the lone pair.",
      },
      {
        id: "r3-2-organic-mechanisms-p3-q07",
        kind: "written",
        level: "SL",
        difficulty: "core",
        commandTerm: "Outline",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Map exact IB reagents and operating conditions for core alkene additions",
        marks: 4,
        question:
          "Ethene (`CH₂=CH₂`) is a versatile petrochemical feedstock. Outline the exact reagents, catalysts/conditions, and chemical equations (or repeating unit) used to convert ethene in a single step into:\n(a) ethane [1]\n(b) ethanol (industrial catalytic route) [1]\n(c) bromoethane [1]\n(d) poly(ethene) [1]",
        hints: [
          "Recall the industrial catalyst and temperature for hydrogenation (`Ni`, 150 °C) and for catalytic hydration (`H₃PO₄`, 300 °C, 60–70 atm).",
          "Check the difference between adding `HBr` (single halogen) vs `Br₂` (two halogens), and write `n CH₂=CH₂ → ...` for the polymer.",
        ],
        modelAnswer:
          "(a) **Hydrogenation**: react ethene with **H₂(g)** over a **Ni catalyst at 150 °C** (or Pt/Pd at room temperature): `CH₂=CH₂ + H₂ → CH₃CH₃`.\n(b) **Industrial hydration**: react ethene with **steam, H₂O(g)**, over a solid **H₃PO₄ catalyst at 300 °C and 60–70 atm**: `CH₂=CH₂ + H₂O(g) → CH₃CH₂OH`.\n(c) **Hydrohalogenation**: react ethene with **HBr** at **room temperature**: `CH₂=CH₂ + HBr → CH₃CH₂Br`.\n(d) **Addition polymerization**: `n CH₂=CH₂ → −(CH₂−CH₂)ₙ−`, opening the π bonds of monomer units to link them into a saturated carbon chain.",
        markScheme: [
          {
            point: "Part (a): H₂ gas with Ni catalyst at 150 °C (or Pt/Pd at room temp) forming CH₃CH₃.",
            keywords: ["ni catalyst", "150", "hydrogenation"],
          },
          {
            point: "Part (b): Steam H₂O(g), H₃PO₄ catalyst, 300 °C, and 60–70 atm forming CH₃CH₂OH.",
            keywords: ["h₃po₄", "h3po4", "300", "60"],
          },
          {
            point: "Part (c): HBr at room temperature forming CH₃CH₂Br.",
            keywords: ["hbr", "ch₃ch₂br", "ch3ch2br"],
          },
          {
            point: "Part (d): Addition polymerization equation showing `n CH₂=CH₂ → −(CH₂−CH₂)ₙ−`.",
            keywords: ["addition polymerization", "(ch₂-ch₂)", "(ch2-ch2)"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No correct reagent/condition set." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly specifies reagents for 1–2 conversions but omits catalysts or temperatures/pressures." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately provides reagents, exact industrial conditions, and equations for 3–4 conversions." },
        ],
        commonError:
          "Writing liquid water at room temperature for industrial hydration (omitting steam, `H₃PO₄`, 300 °C, and 60–70 atm) or writing `Br₂` instead of `HBr` to make bromoethane.",
      },
      {
        id: "r3-2-organic-mechanisms-p3-q08",
        kind: "written",
        level: "SL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Combine π-bond exposure, bond-enthalpy favourability, and single-product atom economy",
        marks: 3,
        question:
          "Explain, in terms of covalent bonding and average bond enthalpies (`C=C` π bond ≈ `268`, `Br−Br = 193`, `C−Br = 285 kJ mol⁻¹`), why alkenes readily undergo **addition** reactions with **100% atom economy** rather than substitution reactions.",
        hints: [
          "Describe the geometric accessibility and lower strength of the exposed π bond compared with σ bonds.",
          "Calculate `ΔH` for breaking the π bond + `Br−Br` and forming two strong `C−Br` σ bonds, and relate single-product formation to atom economy.",
        ],
        modelAnswer:
          "A `C=C` double bond contains one strong σ bond (~346 kJ mol⁻¹) and one weaker, exposed **π electron cloud** (~268 kJ mol⁻¹) lying above and below the molecular plane, which readily attracts electrophiles. Breaking that weaker π bond and `Br−Br` (`268 + 193 = 461 kJ mol⁻¹`) while forming **two strong C−Br σ bonds** (`2 × 285 = 570 kJ mol⁻¹`) is strongly exothermic (`ΔH ≈ −109 kJ mol⁻¹`), driving fast addition. Because both reactants combine into a **single saturated product** with zero waste byproducts, every reactant atom is retained, yielding 100% atom economy.",
        markScheme: [
          {
            point: "Notes the weaker, exposed π electron cloud above and below the plane attracts electrophiles readily.",
            keywords: ["exposed", "π electron", "pi electron", "weaker"],
          },
          {
            point: "Shows energetically that forming two strong C−Br σ bonds (570 kJ mol⁻¹) releases more energy than breaking the π and Br−Br bonds (461 kJ mol⁻¹), giving ΔH ≈ −109 kJ mol⁻¹ (exothermic).",
            keywords: ["-109","570","exothermic","more energy is released","more energy is given out","releases more energy","gives out more energy"],
          },
          {
            point: "Explains 100% atom economy because all reactant atoms combine into one single product with no byproducts.",
            keywords: ["single product","single saturated","one product","only product","sole product","no byproducts","no by-products","no waste","zero waste","nothing is wasted","all the atoms","all atoms","every atom"],
          },
        ],
        commonError:
          "Claiming that a C=C double bond is weaker overall than a C−C single bond — in fact C=C (614 kJ mol⁻¹) is stronger overall, and ONLY its π component (268 kJ mol⁻¹) is weaker than a σ bond.",
      },
      {
        id: "r3-2-organic-mechanisms-p3-q09",
        kind: "written",
        level: "SL",
        difficulty: "core",
        commandTerm: "Describe",
        guideRef: "free-radical-substitution",
        strategy: "Contrast dark vs UV bromine observations, litmus test, and mechanisms for alkane vs alkene",
        marks: 4,
        question:
          "Bromine dissolved in an inert organic solvent is added separately to samples of liquid **pentane** and liquid **pent-1-ene**. Describe the visual colour observations and the result of holding damp blue litmus paper above each tube (a) **in complete darkness** and (b) **under bright UV light**, naming the mechanism for each active reaction.",
        hints: [
          "In the dark, only the unsaturated alkene reacts; does electrophilic addition evolve any acidic gas?",
          "Under UV light, pentane can now react by free-radical substitution — what acidic gas turns damp blue litmus red?",
        ],
        modelAnswer:
          "(a) **In complete darkness**: **pent-1-ene rapidly decolourizes** the orange-brown bromine to colourless via **electrophilic addition** (`C₅H₁₀ + Br₂ → C₅H₁₀Br₂`), with **no change to damp blue litmus** because no acidic gas is produced. **Pentane remains orange-brown** with no reaction and no litmus change because UV light is absent.\n(b) **Under bright UV light**: **pentane slowly decolourizes** the orange-brown bromine via **free-radical substitution** (`C₅H₁₂ + Br₂ → C₅H₁₁Br + HBr`), and the **damp blue litmus paper turns red** due to evolved acidic **HBr gas** (pent-1-ene already reacted rapidly to form colourless 1,2-dibromopentane).",
        markScheme: [
          {
            point: "Dark + pent-1-ene: rapidly turns orange-brown to colourless via electrophilic addition.",
            keywords: ["electrophilic addition", "decolouri", "decolori", "colourless"],
          },
          {
            point: "Dark + pentane: stays orange-brown / no reaction without UV light.",
            keywords: ["remains orange", "stays orange", "no reaction"],
          },
          {
            point: "UV + pentane: slowly decolourizes via free-radical substitution.",
            keywords: ["free-radical substitution", "free radical substitution", "slowly"],
          },
          {
            point: "Litmus contrast: acidic HBr gas turns damp blue litmus red for pentane in UV, whereas no acidic gas / no litmus change occurs in alkene addition.",
            keywords: ["turns red", "hbr", "no acidic gas", "no change to damp"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid colour or litmus observations." },
          { band: "1–2", marks: [1, 2], descriptor: "Gives dark decolourization of alkene correctly, but omits UV alkane reaction, mechanism names, or HBr litmus test." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately distinguishes dark and UV observations, names both mechanisms, and contrasts HBr litmus outcomes." },
        ],
        commonError:
          "Claiming that alkene + bromine water evolves HBr gas that turns blue litmus red — addition produces a single neutral dibromoalkane and zero HBr gas.",
      },
      {
        id: "r3-2-organic-mechanisms-p3-q10",
        kind: "written",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Deduce alkene position from vicinal dibromoalkane product and symmetry from single hydration product",
        marks: 4,
        question:
          "An unknown hydrocarbon **Q** (`C₄H₈`) rapidly decolourizes bromine in the dark to yield **2,3-dibromobutane**, and reacts with steam over an `H₃PO₄` catalyst at 300 °C and 60 atm to yield a single structural isomer of alcohol **R**.\n\nDeduce the IUPAC names and structural formulas of **Q** and **R**, explain why only one alcohol isomer is formed upon hydration, and state the theoretical atom economy of both reactions.",
        hints: [
          "Since Br₂ adds to the exact two carbons of the `C=C` bond, where must the double bond sit in **Q** to produce 2,3-dibromobutane?",
          "Check the symmetry of that alkene: does adding `−OH` to C-2 or C-3 give two different alcohols or the exact same alcohol?",
        ],
        modelAnswer:
          "Because bromine adds across the two carbons of the `C=C` bond to form 2,3-dibromobutane, the double bond must lie between C-2 and C-3; therefore **Q** is **but-2-ene** (`CH₃CH=CHCH₃`). Catalytic hydration adds `H` and `−OH` across C-2 and C-3 to form **R**, **butan-2-ol** (`CH₃CH(OH)CH₂CH₃`). Only a single alcohol isomer forms because **but-2-ene is symmetrical** across the `C=C` bond — bonding `−OH` to either C-2 or C-3 produces the identical molecule (butan-2-ol). Both bromination and hydration are electrophilic addition reactions producing a single product with zero byproducts, so both have **100% atom economy**.",
        markScheme: [
          {
            point: "Deduces Q as but-2-ene (`CH₃CH=CHCH₃`) from the 2,3-dibromobutane addition product.",
            keywords: ["but-2-ene", "ch₃ch=chch₃", "ch3ch=chch3"],
          },
          {
            point: "Deduces R as butan-2-ol (`CH₃CH(OH)CH₂CH₃`).",
            keywords: ["butan-2-ol", "2-butanol", "ch₃ch(oh)ch₂ch₃", "ch3ch(oh)ch2ch3"],
          },
          {
            point: "Explains that but-2-ene is symmetrical across C-2 and C-3, so adding −OH to either alkene carbon yields the identical alcohol.",
            keywords: ["symmetrical", "identical"],
          },
          {
            point: "States 100% atom economy for both reactions because each addition yields a single product with no byproducts.",
            keywords: ["100%", "100 percent"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Incorrect identification of Q and R." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies Q or R correctly, but omits symmetry justification or atom economy." },
          { band: "3–4", marks: [3, 4], descriptor: "Correctly deduces Q and R with formulas, explains symmetry cleanly, and justifies 100% atom economy." },
        ],
        commonError:
          "Identifying **Q** as but-1-ene (which would give 1,2-dibromobutane and a major/minor mixture of butan-2-ol and butan-1-ol upon hydration).",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4 — HL MECHANISMS, STEREOCHEMISTRY & RETROSYNTHESIS [HL]
  // ===========================================================================
  {
    id: "r3-2-organic-mechanisms-p4",
    title: "Written Set 4: HL Mechanisms, Stereochemistry & Multi-Step Retrosynthesis [HL]",
    level: "HL",
    questions: [
      {
        id: "r3-2-organic-mechanisms-p4-q01",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Map Lewis base/acid definitions onto nucleophiles/electrophiles with coordinate-bond examples",
        marks: 3,
        question:
          "Using the **Lewis acid–base theory**, explain why every nucleophile is a Lewis base and every electrophile is a Lewis acid. Illustrate your answer by identifying the roles of the reactants in forming both `F₃B←NH₃` and `[Fe(H₂O)₆]³⁺`.",
        hints: [
          "State the Lewis definitions of an acid (electron-pair acceptor) and a base (electron-pair donor).",
          "In each adduct/complex, identify which species supplies the lone pair and which species has an incomplete octet or vacant d orbitals.",
        ],
        modelAnswer:
          "Under Lewis theory, a **Lewis base is an electron-pair donor** (identical to an electron-rich nucleophile with a lone pair) and a **Lewis acid is an electron-pair acceptor** (identical to an electron-deficient electrophile). In `BF₃ + :NH₃ → F₃B←NH₃`, **NH₃ acts as the Lewis base/nucleophile** donating its nitrogen lone pair into the incomplete octet of boron, so **BF₃ is the Lewis acid/electrophile**. In `Fe³⁺ + 6 H₂O → [Fe(H₂O)₆]³⁺`, each **H₂O ligand acts as a Lewis base** donating an oxygen lone pair to **Fe³⁺, which acts as the Lewis acid** accepting those six electron pairs into vacant orbitals.",
        markScheme: [
          {
            point: "Matches Lewis base = electron-pair donor (= nucleophile) and Lewis acid = electron-pair acceptor (= electrophile).",
            keywords: ["electron-pair donor", "electron-pair acceptor"],
          },
          {
            point: "In F₃B←NH₃, identifies NH₃ as Lewis base (donating lone pair) and BF₃ as Lewis acid (incomplete octet on B accepting pair).",
            keywords: ["incomplete octet", "nh₃ acts as the lewis base", "bf₃ is the lewis acid", "bf3 is the lewis acid"],
          },
          {
            point: "In [Fe(H₂O)₆]³⁺, identifies H₂O ligands as Lewis bases donating lone pairs and Fe³⁺ as the Lewis acid accepting them.",
            keywords: ["ligand", "fe³⁺, which acts as the lewis acid", "vacant orbitals", "oxygen lone pair"],
          },
        ],
        commonError:
          "Confusing Brønsted–Lowry proton transfer with Lewis electron-pair transfer, or swapping the labels so `BF₃` and `Fe³⁺` are mistakenly called Lewis bases.",
      },
      {
        id: "r3-2-organic-mechanisms-p4-q02",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Describe",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Hit all 5 IB Paper 2 marking points for a complete concerted SN2 mechanism",
        marks: 5,
        question:
          "Primary **1-iodopropane** (`CH₃CH₂CH₂I`) undergoes hydrolysis with warm aqueous `NaOH` via an **SN2** mechanism. Describe this mechanism in full by stating:\n(a) the rate equation and overall reaction order [1]\n(b) the C−I bond polarity and exact curly-arrow electron movements [2]\n(c) the structure, partial bonding, brackets, and charge of the transition state [1]\n(d) the shape of the potential energy profile (number of peaks and intermediates) [1]",
        hints: [
          "SN2 is bimolecular (`2` species in the rate-determining step) yet proceeds in `1` concerted step.",
          "Include `Cδ⁺−Iδ⁻`, backside 180° attack from `:OH⁻`, dotted partial bonds inside `[...]⁻`, and verify how many energy peaks appear.",
        ],
        modelAnswer:
          "(a) `rate = k[CH₃CH₂CH₂I][OH⁻]`, which is **second order overall** (first order in 1-iodopropane and first order in `OH⁻`).\n(b) The polar **Cδ⁺−Iδ⁻** bond undergoes **180° backside attack**: one full curly arrow starts from a **lone pair on oxygen in `:OH⁻`** and points to **Cδ⁺**, while simultaneously a second full curly arrow moves from the **C−I σ bond onto Iδ⁻** (heterolytic cleavage).\n(c) Bond making and breaking occur synchronously via a non-isolable **5-coordinate transition state**, `[HO···CH₂(CH₂CH₃)···I]⁻`, drawn inside **square brackets** with **dotted partial bonds** to O and I and an **overall negative charge (−)**.\n(d) Because SN2 is a single concerted step with no intermediate, its potential energy profile exhibits exactly **one energy peak** (maximum) and **no intermediate well**.",
        markScheme: [
          {
            point: "Writes `rate = k[CH₃CH₂CH₂I][OH⁻]` (or `rate = k[RX][OH⁻]`) and states 2nd order overall.",
            keywords: ["second order", "2nd order", "k[ch₃ch₂ch₂i][oh⁻]", "k[rx][oh-]"],
          },
          {
            point: "States Cδ⁺−Iδ⁻ polarity and a curly arrow from a lone pair (or the negative charge) on O of OH⁻ to Cδ⁺. (Backside attack is good detail but is not needed for the mark.)",
            keywords: ["backside","180°","lone pair","cδ+","delta+","delta +","negative charge on o","negative charge of o"],
          },
          {
            point: "States simultaneous curly arrow from C−I bond onto Iδ⁻ (heterolytic cleavage) forming propan-1-ol and I⁻.",
            keywords: ["simultaneously", "heterolytic", "c-i", "c−i"],
          },
          {
            point: "Describes the 5-coordinate transition state with dotted partial bonds, square brackets, and an overall −1 charge.",
            keywords: ["5-coordinate","five-coordinate","five groups","5 groups","dotted","dashed","square brackets","in brackets","overall negative"],
          },
          {
            point: "States potential energy profile has one single peak and no intermediate energy well.",
            keywords: ["one energy peak", "single peak", "no intermediate"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid SN2 mechanistic details." },
          { band: "1–2", marks: [1, 2], descriptor: "Gives rate law or basic curly arrows, but confuses transition state with carbocation intermediate or omits brackets/charge." },
          { band: "3–4", marks: [3, 4], descriptor: "Covers most SN2 features accurately with one minor omission (such as dotted bonds, backside angle, or energy profile)." },
          { band: "5", marks: [5, 5], descriptor: "Complete publication-grade IB SN2 description addressing rate law, polarity, backside arrows, `[...]⁻` 5-coordinate TS, and 1-peak profile." },
        ],
        commonError:
          "Drawing the SN2 transition state with solid lines instead of dotted partial bonds, omitting the square brackets and overall `−` charge, or calling it a stable intermediate.",
      },
      {
        id: "r3-2-organic-mechanisms-p4-q03",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Integrate steric hindrance, +I stabilization, sp² planarity, racemization, and protic solvation for SN1",
        marks: 5,
        question:
          "A single pure enantiomer of chiral tertiary `(R)-3-bromo-3-methylhexane` is warmed in aqueous ethanol and hydrolyses exclusively by the **SN1** mechanism.\n\nExplain:\n(a) why steric and electronic factors prevent SN2 and favour SN1 [2]\n(b) the hybridization and 3D geometry (with bond angle) of the carbocation intermediate [1]\n(c) why the isolated alcohol product shows zero optical rotation [1]\n(d) how the polar protic ethanol/water solvent accelerates this pathway [1]",
        hints: [
          "For (a), cover BOTH steric crowding blocking backside SN2 AND the +I inductive effect of three alkyl groups.",
          "For (b) and (c), connect `sp²` trigonal planar (`120°`) geometry directly to equal attack from both faces → 50:50 racemic mixture.",
          "For (d), mention how polar protic solvents stabilize BOTH ions generated in Step 1.",
        ],
        modelAnswer:
          "(a) Three bulky alkyl groups around C-3 create severe **steric hindrance**, blocking 180° backside SN2 attack. Simultaneously, those three electron-donating alkyl groups exert a strong **positive inductive effect (+I)** that disperses the positive charge and stabilizes the **tertiary carbocation** intermediate, lowering the SN1 activation barrier.\n(b) After `Br⁻` departs in Step 1, the positively charged carbon has three bonding domains and no lone pair, making it **sp² hybridized** with a flat **trigonal planar geometry (120° bond angles)**.\n(c) The nucleophile (`H₂O`/`OH⁻`) attacks both opposite faces of the flat planar carbocation with **equal probability**, producing a **50:50 racemic mixture** of `(R)` and `(S)` enantiomers whose equal and opposite optical rotations cancel out.\n(d) Polar protic ethanol/water stabilizes both the developing carbocation (via **ion–dipole** attractions) and the departing `Br⁻` leaving group (via **hydrogen bonding**), lowering `E_a1` of the rate-determining step.",
        markScheme: [
          {
            point: "Explains that three bulky alkyl groups cause steric crowding / hindrance that blocks backside SN2 attack.",
            keywords: ["steric hindrance", "steric crowding", "blocks"],
          },
          {
            point: "Explains that three alkyl groups stabilize the tertiary carbocation via the +I positive inductive effect.",
            keywords: ["+i", "positive inductive", "disperses"],
          },
          {
            point: "States the carbocation is sp² hybridized and trigonal planar with 120° bond angles.",
            keywords: ["trigonal planar", "120°", "sp²", "sp2"],
          },
          {
            point: "Explains equal attack from both planar faces produces a 50:50 racemic mixture whose rotations cancel.",
            keywords: ["racemic", "50:50", "equal probability", "both opposite faces"],
          },
          {
            point: "Explains polar protic solvent stabilizes the carbocation (ion–dipole) and halide ion (hydrogen bonding), lowering Ea.",
            keywords: ["ion-dipole", "ion–dipole", "hydrogen bonding", "stabilizes both"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid SN1 explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions tertiary carbocation or racemic mixture without explaining +I effect, planar geometry, or solvent stabilization." },
          { band: "3–4", marks: [3, 4], descriptor: "Strong explanation covering 3–4 sub-points accurately." },
          { band: "5", marks: [5, 5], descriptor: "Complete mechanistic mastery linking steric crowding, +I stabilization, 120° sp² planarity, 50:50 racemization, and protic solvation." },
        ],
        commonError:
          "Drawing or describing the SN1 carbocation as tetrahedral (`109.5°`, `sp³`), which fails to explain why attack occurs equally from both faces to form a racemic mixture.",
      },
      {
        id: "r3-2-organic-mechanisms-p4-q04",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Contrast polar protic H-bond caging vs polar aprotic unsolvated nucleophiles in SN2",
        marks: 4,
        question:
          "Two identical flasks contain **1-bromobutane** and hydroxide ions (`OH⁻`) at the exact same concentrations and temperature, except Flask A uses **ethanol** (`CH₃CH₂OH`) as solvent and Flask B uses **propanone** (`CH₃COCH₃`). State which flask reacts faster, classify both solvents, and explain the difference in reaction rate at the molecular level.",
        hints: [
          "First identify the dominant mechanism for primary 1-bromobutane (`SN2`) and note whether `[OH⁻]` appears in the rate-determining step.",
          "Contrast the `O−H` hydrogen-bond donor ability of ethanol with the lack of `O−H` bonds in propanone.",
        ],
        modelAnswer:
          "**Flask B (propanone)** reacts much faster. Primary 1-bromobutane hydrolyses predominantly via **SN2** (`rate = k[RX][OH⁻]`), where the nucleophile participates directly in the rate-determining step. **Ethanol is a polar protic solvent** (possessing an `O−H` bond) that forms a tight **hydrogen-bonded solvation shell** around the small `OH⁻` anion, lowering its nucleophilicity and raising the SN2 activation energy. **Propanone is a polar aprotic solvent** (lacking `O−H`/`N−H` bonds), so it solvates the `Na⁺` counter-cation while leaving the `OH⁻` anion largely **unsolvated ('naked')** and far more reactive for backside attack.",
        markScheme: [
          {
            point: "Correctly identifies Flask B (propanone) as reacting faster and notes 1-bromobutane reacts by SN2.",
            keywords: ["flask b", "sn2"],
          },
          {
            point: "Classifies ethanol as polar protic and propanone as polar aprotic.",
            keywords: ["polar protic", "polar aprotic"],
          },
          {
            point: "Explains that ethanol forms a hydrogen-bonded solvation cage around OH⁻, reducing its nucleophilicity.",
            keywords: ["hydrogen-bonded", "solvation shell", "solvation cage", "lowering its nucleophilicity"],
          },
          {
            point: "Explains that aprotic propanone cannot H-bond to anions, leaving OH⁻ unsolvated ('naked') and much more reactive.",
            keywords: ["unsolvated", "naked", "more reactive"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Identifies wrong flask or gives no valid solvent explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies Flask B and names protic/aprotic solvents without explaining H-bonding caging of OH⁻." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly classifies both solvents and links anion H-bond solvation vs unsolvated OH⁻ directly to SN2 rate." },
        ],
        commonError:
          "Predicting that ethanol is faster because it forms hydrogen bonds — H-bonding helps SN1 (stabilizing `X⁻` leaving group) but hinders SN2 by trapping the anionic nucleophile.",
      },
      {
        id: "r3-2-organic-mechanisms-p4-q05",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Apply Markovnikov's rule and justify via 3° vs 2° carbocation +I stability",
        marks: 4,
        question:
          "When **2-methylbut-2-ene**, `(CH₃)₂C=CHCH₃`, reacts with hydrogen bromide (`HBr`) at room temperature, two constitutional isomers are produced in unequal yields. Predict the IUPAC names of both the **major** and **minor** organic products, and justify this selectivity using the competing carbocation intermediates and the inductive effect.",
        hints: [
          "Compare adding `H⁺` to C-3 (`=CH−`) versus adding `H⁺` to C-2 (`(CH₃)₂C=`).",
          "Count how many alkyl groups surround the positively charged carbon in each carbocation (tertiary vs secondary).",
        ],
        modelAnswer:
          "The **major** product is **2-bromo-2-methylbutane** and the **minor** product is **2-bromo-3-methylbutane**. By Markovnikov's rule, protonating C-3 (which already bears 1 H atom vs 0 H on C-2) generates a **tertiary (3°) carbocation** intermediate, `(CH₃)₂C⁺−CH₂CH₃`, whereas protonating C-2 generates a less stable **secondary (2°) carbocation**, `(CH₃)₂CH−C⁺HCH₃`. Because alkyl groups donate electron density through σ bonds (**+I positive inductive effect**), the three alkyl groups around the 3° carbocation disperse the positive charge more effectively than two groups on the 2° carbocation, lowering the activation energy so the 3° pathway forms much faster before `Br⁻` attacks.",
        markScheme: [
          {
            point: "Names 2-bromo-2-methylbutane as the major product.",
            keywords: ["2-bromo-2-methylbutane"],
          },
          {
            point: "Names 2-bromo-3-methylbutane as the minor product.",
            keywords: ["2-bromo-3-methylbutane"],
          },
          {
            point: "Identifies the competing tertiary (3°) carbocation `(CH₃)₂C⁺CH₂CH₃` as more stable than the secondary (2°) carbocation.",
            keywords: ["tertiary", "secondary", "3°", "2°"],
          },
          {
            point: "Explains greater stability via the electron-donating +I positive inductive effect of three alkyl groups lowering the activation energy.",
            keywords: ["+i", "positive inductive", "electron-donating", "activation energy"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Incorrect products and no carbocation reasoning." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly names major product via Markovnikov's rule, but omits minor product name or +I electronic explanation." },
          { band: "3–4", marks: [3, 4], descriptor: "Names both major and minor isomers accurately and explains 3° > 2° stability via +I effect and lower activation barrier." },
        ],
        commonError:
          "Misnumbering the minor isomer as '3-bromo-2-methylbutane' instead of giving the alphabetically first substituent (bromo) the lowest locant (`2-bromo-3-methylbutane`), or stating Markovnikov's rule without explaining +I carbocation stability.",
      },
      {
        id: "r3-2-organic-mechanisms-p4-q06",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Translate empirical reaction orders into rate equations, mechanisms, and substrate structures",
        marks: 4,
        question:
          "Kinetic measurements are carried out at 50 °C for the hydrolysis of two constitutional isomers of bromobutane (`C₄H₉Br`), labelled **X** and **Y**, with aqueous `NaOH`:\n- For **X**, doubling `[X]` doubles the initial rate, and tripling `[OH⁻]` triples the initial rate.\n- For **Y**, doubling `[Y]` doubles the initial rate, whereas tripling `[OH⁻]` has no effect on the initial rate.\n\nWrite the rate equation for each isomer, deduce the reaction mechanism (`SN1` or `SN2`) for each, and propose a valid IUPAC name and structural formula for both **X** and **Y**.",
        hints: [
          "Match order 1 in both `[RX]` and `[OH⁻]` to bimolecular SN2, and order 1 in `[RX]` / order 0 in `[OH⁻]` to unimolecular SN1.",
          "Remember SN2 favours a primary (1°) bromobutane isomer whereas SN1 favours the tertiary (3°) isomer of `C₄H₉Br`.",
        ],
        modelAnswer:
          "For isomer **X**: `rate = k[X][OH⁻]` (first order in both **X** and `OH⁻`, second order overall), which identifies a bimolecular **SN2** mechanism. Therefore **X** is a **primary (1°)** isomer such as **1-bromobutane** (`CH₃CH₂CH₂CH₂Br`, or 1-bromo-2-methylpropane).\nFor isomer **Y**: `rate = k[Y]` (first order in **Y**, zero order in `OH⁻`), which identifies a unimolecular **SN1** mechanism. Therefore **Y** is the **tertiary (3°)** isomer **2-bromo-2-methylpropane** (`(CH₃)₃CBr`).",
        markScheme: [
          {
            point: "Correct rate equation for X (`rate = k[X][OH⁻]`) AND identifies SN2 mechanism.",
            keywords: ["k[x][oh⁻]", "k[x][oh-]", "second order"],
          },
          {
            point: "Correct rate equation for Y (`rate = k[Y]`) AND identifies SN1 mechanism.",
            keywords: ["k[y]", "zero order"],
          },
          {
            point: "Proposes a valid primary bromobutane for X: 1-bromobutane (`CH₃CH₂CH₂CH₂Br`) or 1-bromo-2-methylpropane.",
            keywords: ["1-bromobutane", "1-bromo-2-methylpropane", "ch₃ch₂ch₂ch₂br", "ch3ch2ch2ch2br"],
          },
          {
            point: "Identifies tertiary 2-bromo-2-methylpropane (`(CH₃)₃CBr`) for Y.",
            keywords: ["2-bromo-2-methylpropane", "(ch₃)₃cbr", "(ch3)3cbr"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid rate laws or structural deductions." },
          { band: "1–2", marks: [1, 2], descriptor: "Writes rate laws and mechanisms correctly, but fails to match substrate degree (1° vs 3°) to valid C₄H₉Br isomers." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately deduces both rate laws, mechanisms, and valid IUPAC names/formulas for X and Y." },
        ],
        commonError:
          "Assigning 2-bromobutane (secondary, mixed SN1/SN2) to **Y** instead of the unambiguously tertiary isomer 2-bromo-2-methylpropane, or writing `rate = k[Y][OH⁻]` for SN1.",
      },
      {
        id: "r3-2-organic-mechanisms-p4-q07",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Explain",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Address the four high-frequency IB exam traps in benzene nitration",
        marks: 4,
        question:
          "Benzene (`C₆H₆`) undergoes nitration with concentrated `HNO₃` and concentrated `H₂SO₄` to produce nitrobenzene (`C₆H₅NO₂`). Explain each of the following specific mechanistic features:\n(a) why `HNO₃` acts as a Brønsted–Lowry base during electrophile generation [1]\n(b) the exact drawing rules for the arenium ion intermediate [1]\n(c) why the reaction temperature is controlled near `50 °C` [1]\n(d) how `H₂SO₄` is confirmed to act as a catalyst in the final step [1]",
        hints: [
          "Compare the relative acid strengths of concentrated `H₂SO₄` and concentrated `HNO₃`.",
          "Check which direction the 5-carbon horseshoe must face, what happens above 50 °C, and what combines with `HSO₄⁻` at the end.",
        ],
        modelAnswer:
          "(a) Concentrated `H₂SO₄` is a **stronger acid** than `HNO₃`, so `H₂SO₄` donates a proton to `HNO₃`; by accepting a proton to form `H₂NO₃⁺` (which loses `H₂O` to give `NO₂⁺`), **`HNO₃` acts as a Brønsted–Lowry base**.\n(b) The arenium ion must be drawn with a **broken horseshoe spanning five sp² ring carbons** with a **`+` charge inside**, with the **open end facing the tetrahedral sp³ carbon** bonded to both H and `NO₂`.\n(c) Maintaining the temperature near `50 °C` prevents further electrophilic substitution (dinitration) into **1,3-dinitrobenzene**.\n(d) In Step 2, the C−H σ bond returns its electron pair to restore the aromatic ring and expels **H⁺**, which combines with **`HSO₄⁻`** (`H⁺ + HSO₄⁻ → H₂SO₄`) to **regenerate the H₂SO₄ catalyst**.",
        markScheme: [
          {
            point: "Explains H₂SO₄ is the stronger acid and protonates HNO₃ (which accepts H⁺, forming H₂NO₃⁺ → NO₂⁺).",
            keywords: ["stronger acid", "protonates", "accepting a proton", "h₂no₃⁺"],
          },
          {
            point: "Specifies broken horseshoe across 5 carbons, + charge inside, open toward the sp³ carbon bonded to H and NO₂.",
            keywords: ["horseshoe", "open end facing", "sp³", "sp3"],
          },
          {
            point: "Explains temperature control near 50 °C avoids further substitution / dinitration (1,3-dinitrobenzene).",
            keywords: ["dinitration", "dinitrobenzene", "further"],
          },
          {
            point: "Explains expelled H⁺ combines with HSO₄⁻ to regenerate H₂SO₄.",
            keywords: ["hso₄⁻", "hso4-", "regenerate"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate mechanistic explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "Addresses 1–2 features accurately but omits horseshoe orientation or acid-strength rationale." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately addresses 3–4 of the specific IB Paper 2 nitration criteria." },
        ],
        commonError:
          "Stating that `HNO₃` donates a proton to `H₂SO₄`, drawing a closed circle inside the arenium ion, or saying temperatures above 50 °C destroy the benzene ring via addition.",
      },
      {
        id: "r3-2-organic-mechanisms-p4-q08",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Compare",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Contrast NaBH₄ vs LiAlH₄ solvent safety, functional-group scope, and bifunctional outcomes",
        marks: 4,
        question:
          "Compare the hydride reducing agents **`NaBH₄`** and **`LiAlH₄`** in terms of:\n(a) solvent conditions and reactivity toward water [1]\n(b) which carbonyl/carboxyl functional groups each reagent can reduce [1]\n(c) the IUPAC name and structural formula of the organic product formed when **3-oxopropanoic acid** (`OHC−CH₂−COOH`) is treated separately with (i) `NaBH₄` in aqueous methanol and (ii) excess `LiAlH₄` in dry ether followed by `H⁺(aq)` [2]",
        hints: [
          "Recall which reagent is safe in aqueous/alcoholic solvents versus which reacts violently with water and needs dry ether + acid work-up.",
          "Inspect both functional groups in `OHC−CH₂−COOH`: an aldehyde (`−CHO`) and a carboxylic acid (`−COOH`).",
        ],
        modelAnswer:
          "(a) `NaBH₄` is milder and safe to use in **aqueous ethanol or methanol**, whereas `LiAlH₄` **reacts violently with water** and must be used in **dry (anhydrous) ether** followed by a separate dilute aqueous acid (`H⁺(aq)`) work-up.\n(b) Both reagents reduce **aldehydes** (to 1° alcohols) and **ketones** (to 2° alcohols), but ONLY **`LiAlH₄` reduces carboxylic acids** (to 1° alcohols); `NaBH₄` is too mild and leaves `−COOH` untouched.\n(c) (i) With `NaBH₄`, only the aldehyde is reduced, producing **3-hydroxypropanoic acid** (`HOCH₂CH₂COOH`).\n(ii) With excess `LiAlH₄` (then `H⁺(aq)`), both the aldehyde and carboxylic acid are reduced, producing **propane-1,3-diol** (`HOCH₂CH₂CH₂OH`).",
        markScheme: [
          {
            point: "Contrasts solvent conditions: NaBH₄ in aqueous alcohol vs LiAlH₄ reacting violently with water so requiring dry ether + H⁺(aq) work-up.",
            keywords: ["violently", "anhydrous", "work-up"],
          },
          {
            point: "Contrasts scope: both reduce aldehydes and ketones, but only LiAlH₄ reduces carboxylic acids (NaBH₄ cannot).",
            keywords: ["aldehydes", "ketones", "untouched", "leaves"],
          },
          {
            point: "Correctly identifies product with NaBH₄ as 3-hydroxypropanoic acid (`HOCH₂CH₂COOH`).",
            keywords: ["3-hydroxypropanoic acid", "hoch₂ch₂cooh", "hoch2ch2cooh"],
          },
          {
            point: "Correctly identifies product with excess LiAlH₄ as propane-1,3-diol (`HOCH₂CH₂CH₂OH`).",
            keywords: ["propane-1,3-diol", "1,3-propanediol", "hoch₂ch₂ch₂oh", "hoch2ch2ch2oh"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid comparison of NaBH₄ and LiAlH₄." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly states solvent difference or chemoselectivity, but gives wrong bifunctional products." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately compares solvents and selectivity and predicts both 3-hydroxypropanoic acid and propane-1,3-diol." },
        ],
        commonError:
          "Claiming `NaBH₄` reduces both functional groups of 3-oxopropanoic acid to propane-1,3-diol, or omitting the `H⁺(aq)` work-up after `LiAlH₄` in dry ether.",
      },
      {
        id: "r3-2-organic-mechanisms-p4-q09",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Design",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Work backwards via alkene & alcohol hubs to move functionality from C-1 to C-2 cleanly",
        marks: 5,
        question:
          "Using retrosynthetic analysis (`⇒`), design a clean **3-step synthetic pathway** to convert **butanoic acid** (`CH₃CH₂CH₂COOH`) into **2-bromobutane** (`CH₃CH(Br)CH₂CH₃`) as the major product.\n\nShow the retrosynthetic chain (`⇒`), name both organic intermediates, state the exact reagents, conditions, and reaction type for every forward step, and briefly explain why the final step selectively produces 2-bromobutane.",
        hints: [
          "Step backwards from 2-bromobutane: which alkene gives 2-bromobutane cleanly with `HBr`?",
          "Which primary alcohol dehydrates to that alkene, and how do you reduce butanoic acid to that primary alcohol?",
        ],
        modelAnswer:
          "**Retrosynthesis**: `2-bromobutane ⇒ but-1-ene ⇒ butan-1-ol ⇒ butanoic acid`.\n**Step 1 (Reduction)**: Convert butanoic acid to **butan-1-ol** (`CH₃CH₂CH₂CH₂OH`) using **`LiAlH₄` in dry ether**, followed by dilute aqueous acid **`H⁺(aq)`** (`NaBH₄` cannot reduce carboxylic acids).\n**Step 2 (Dehydration / elimination)**: Heat butan-1-ol with **concentrated `H₂SO₄` (or conc. `H₃PO₄`) at ~170 °C** to eliminate water and form **but-1-ene** (`CH₃CH₂CH=CH₂`).\n**Step 3 (Electrophilic addition)**: React but-1-ene with **`HBr` at room temperature** to obtain **2-bromobutane** as the major product.\n**Regioselectivity**: By **Markovnikov's rule**, `H⁺` adds to C-1 (`=CH₂`) to form the more stable **secondary carbocation** (`CH₃CH₂C⁺HCH₃`, stabilized by two +I alkyl groups) rather than the unstable primary carbocation at C-1, so `Br⁻` attacks C-2 preferentially.",
        markScheme: [
          {
            point: "Shows valid retrosynthetic chain using `⇒` from 2-bromobutane back through but-1-ene and butan-1-ol to butanoic acid.",
            keywords: ["but-1-ene", "butan-1-ol"],
          },
          {
            point: "Step 1: Reduction of butanoic acid to butan-1-ol using LiAlH₄ in dry ether followed by H⁺(aq).",
            keywords: ["lialh₄", "lialh4", "dry ether", "h⁺(aq)", "h+(aq)"],
          },
          {
            point: "Step 2: Dehydration/elimination of butan-1-ol to but-1-ene using conc. H₂SO₄ (or conc. H₃PO₄) and heat (~170 °C).",
            keywords: ["dehydration", "170", "h₂so₄", "h2so4"],
          },
          {
            point: "Step 3: Electrophilic addition of HBr at room temperature to give 2-bromobutane.",
            keywords: ["hbr", "room temperature", "electrophilic addition"],
          },
          {
            point: "Justifies regioselectivity via Markovnikov's rule / more stable secondary carbocation intermediate at C-2.",
            keywords: ["markovnikov", "secondary carbocation"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid multi-step pathway proposed." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies intermediates correctly, but uses invalid reagents (e.g., NaBH₄ on acid, or Br₂ instead of HBr)." },
          { band: "3–4", marks: [3, 4], descriptor: "Valid 3-step sequence with accurate reagents, missing either acid work-up, dehydration temperature, or Markovnikov justification." },
          { band: "5", marks: [5, 5], descriptor: "Flawless retrosynthesis, all three forward steps with exact IB reagents/conditions, and carbocation justification." },
        ],
        commonError:
          "Using `NaBH₄` in Step 1 (fails on carboxylic acids), forgetting `H⁺(aq)` after `LiAlH₄`, or using `Br₂` instead of `HBr` in Step 3 (which forms 1,2-dibromobutane instead of 2-bromobutane).",
      },
      {
        id: "r3-2-organic-mechanisms-p4-q10",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Design",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Disconnect ester carbon chains into convergent branches and control oxidation apparatus",
        marks: 6,
        question:
          "Design a convergent multi-step synthesis of **propyl ethanoate** (`CH₃COOCH₂CH₂CH₃`) starting solely from **ethene** (`CH₂=CH₂`), **1-bromopropane** (`CH₃CH₂CH₂Br`), and inorganic reagents.\n\nInclude:\n(a) the retrosynthetic disconnection (`⇒`) identifying the exact carboxylic acid and alcohol precursors [1]\n(b) the two-step conversion of ethene into the carboxylic acid precursor, including all reagents, conditions, and reaction types [2]\n(c) an explanation of why **reflux** rather than **distillation** is essential in the oxidation step [1]\n(d) the conversion of 1-bromopropane into the alcohol precursor [1]\n(e) the final esterification step combining both precursors [1]",
        hints: [
          "Split `CH₃COOCH₂CH₂CH₃` across the `C(=O)−O` ester linkage: the 2-carbon acyl side comes from ethene, and the 3-carbon alkyl side comes from 1-bromopropane.",
          "Recall exact industrial hydration conditions (`H₂O(g)`, `H₃PO₄`, 300 °C, 60–70 atm), excess `K₂Cr₂O₇/H⁺` reflux oxidation, warm `NaOH(aq)` reflux hydrolysis, and `conc. H₂SO₄` reflux esterification.",
        ],
        modelAnswer:
          "(a) **Retrosynthesis**: `propyl ethanoate (CH₃COOCH₂CH₂CH₃) ⇒ ethanoic acid (CH₃COOH) + propan-1-ol (CH₃CH₂CH₂OH)`.\n(b) **Branch 1 (from ethene)**:\n- Step 1a (**Electrophilic addition / hydration**): React ethene with **steam (`H₂O(g)`)** over a solid **`H₃PO₄` catalyst at 300 °C and 60–70 atm** (or lab two-step: conc. `H₂SO₄` then warm `H₂O`) to form **ethanol** (`CH₃CH₂OH`).\n- Step 1b (**Complete oxidation**): Heat ethanol with **excess acidified `K₂Cr₂O₇/H⁺`** (dilute `H₂SO₄`) under **reflux** to form **ethanoic acid** (`CH₃COOH`, orange → green).\n(c) **Why reflux**: Heating under **reflux** continuously condenses the volatile, lower-boiling **ethanal** intermediate back into the flask with excess oxidant so it oxidizes completely to ethanoic acid (whereas immediate distillation would remove ethanal early and stop at the aldehyde).\n(d) **Branch 2 (Nucleophilic substitution / SN2)**: Warm 1-bromopropane under reflux with **aqueous `NaOH(aq)` (or `KOH(aq)`)** to form **propan-1-ol** (`CH₃CH₂CH₂OH`).\n(e) **Final step (Esterification / condensation)**: Heat **ethanoic acid** and **propan-1-ol** together under **reflux** with a **concentrated `H₂SO₄` catalyst** to produce **propyl ethanoate** (+ `H₂O`).",
        markScheme: [
          {
            point: "Retrosynthetic disconnection identifies ethanoic acid (`CH₃COOH`) and propan-1-ol (`CH₃CH₂CH₂OH`) as precursors.",
            keywords: ["ethanoic acid", "propan-1-ol"],
          },
          {
            point: "Step 1a: Hydration (electrophilic addition) of ethene to ethanol using H₂O(g)/H₃PO₄ at 300 °C and 60–70 atm (or conc. H₂SO₄ then H₂O).",
            keywords: ["ethanol", "h₃po₄", "h3po4", "300"],
          },
          {
            point: "Step 1b: Complete oxidation of ethanol to ethanoic acid using excess acidified K₂Cr₂O₇/H⁺ under reflux.",
            keywords: ["k₂cr₂o₇", "k2cr2o7", "excess"],
          },
          {
            point: "Explains reflux condenses volatile ethanal back into the flask for complete oxidation (distillation would stop at the aldehyde).",
            keywords: ["ethanal", "condenses", "aldehyde"],
          },
          {
            point: "Branch 2: Nucleophilic substitution (SN2) of 1-bromopropane with warm NaOH(aq)/KOH(aq) under reflux to give propan-1-ol.",
            keywords: ["nucleophilic substitution", "naoh(aq)", "koh(aq)"],
          },
          {
            point: "Final step: Esterification / condensation combining ethanoic acid and propan-1-ol with conc. H₂SO₄ catalyst under reflux.",
            keywords: ["esterification", "condensation", "conc. h₂so₄", "concentrated h₂so₄", "conc. h2so4"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid synthetic disconnection or steps." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies precursors or 1–2 steps, but swaps carbon chains (giving ethyl propanoate) or omits most conditions." },
          { band: "3–4", marks: [3, 4], descriptor: "Correct overall convergent design, but misses exact hydration conditions, reflux justification, or esterification catalyst." },
          { band: "5–6", marks: [5, 6], descriptor: "Complete, rigorous convergent retrosynthesis with all exact IB reagents, conditions, intermediates, and reflux explanation." },
        ],
        commonError:
          "Swapping the acid and alcohol chains (converting 1-bromopropane to propanoic acid and ethene to ethanol), which produces the isomer **ethyl propanoate** instead of **propyl ethanoate**.",
      },
    ],
  },
];
