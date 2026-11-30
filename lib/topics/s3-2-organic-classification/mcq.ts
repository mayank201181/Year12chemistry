import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER M1 — Homologous Series, IUPAC Naming & Core SL Analysis
  // answerIndex spread: [4, 4, 4, 3]
  // ===========================================================================
  {
    id: "s3-2-organic-classification-m1",
    title: "Paper M1 · Homologous Series, Functional Groups & IUPAC [SL]",
    level: "SL",
    questions: [
      {
        id: "s3-2-organic-classification-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Homologous series definition",
        question: "Which statement correctly describes successive members of any homologous series?",
        options: [
          "They share identical boiling points and differ in molar mass by 12.01 g mol⁻¹.",
          "They share the same empirical formula and identical physical properties.",
          "They differ by a −CH₂− unit and show a gradual trend in physical properties.",
          "They contain different functional groups but the same general formula.",
        ],
        answerIndex: 2,
        hints: [
          "Compare methanol (`CH₃OH`), ethanol (`CH₃CH₂OH`), and propan-1-ol (`CH₃CH₂CH₂OH`).",
          "Each step adds one carbon and two hydrogens (`−CH₂−`), raising molar mass by `14.03 g mol⁻¹` and gradually changing boiling point and solubility.",
        ],
        explanation:
          "Successive members of a homologous series share the same general formula and functional group, differ by `−CH₂−` (`ΔM = 14.03 g mol⁻¹`), and display graduated physical properties (such as rising boiling points). Empirical formulas are NOT always identical (e.g. `CH₄`, `C₂H₆`, `C₃H₈`).",
      },
      {
        id: "s3-2-organic-classification-m1-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "homologous-series-iupac",
        strategy: "Surface area and London dispersion forces",
        question:
          "Which sequence lists the three structural isomers of `C₅H₁₂` in order of **decreasing** boiling point (highest first)?",
        options: [
          "pentane > 2-methylbutane > 2,2-dimethylpropane",
          "2,2-dimethylpropane > 2-methylbutane > pentane",
          "2-methylbutane > pentane > 2,2-dimethylpropane",
          "pentane > 2,2-dimethylpropane > 2-methylbutane",
        ],
        answerIndex: 0,
        hints: [
          "All three isomers are non-polar alkanes with identical molar mass (`72.15 g mol⁻¹`), so only London dispersion forces act between molecules.",
          "More branching makes a molecule more compact and spherical, reducing surface contact area between neighbouring molecules.",
        ],
        explanation:
          "Unbranched **pentane** has the largest surface contact area and strongest London dispersion forces (`bp 36 °C`), followed by singly branched **2-methylbutane** (`28 °C`), and finally compact spherical **2,2-dimethylpropane** (`10 °C`).",
      },
      {
        id: "s3-2-organic-classification-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Class vs functional group name",
        question: "What is the official IB name of the functional group present in `CH₃CH₂COOH`?",
        options: ["Carboxylic acid group", "Carbonyl and ether group", "Hydroxyl and ester group", "Carboxyl functional group"],
        answerIndex: 3,
        hints: [
          "Distinguish the **class of compound** (carboxylic acid) from the **functional group** name.",
          "The combined `−COOH` unit is treated as a single functional group, not separate ketone + alcohol groups.",
        ],
        explanation:
          "`CH₃CH₂COOH` belongs to the *class* **carboxylic acid**, and its *functional group* is the **carboxyl** group (`−COOH`). Naming the class instead of the functional group is a common IB Paper 1/2 slip.",
      },
      {
        id: "s3-2-organic-classification-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Compare α-carbon rule vs nitrogen-atom rule",
        question:
          "How are the two compounds `(CH₃)₃C−OH` and `(CH₃)₃C−NH₂` correctly classified?",
        options: [
          "Both are tertiary compounds because the central carbon holds three methyls.",
          "`(CH₃)₃C−OH` is a tertiary alcohol; `(CH₃)₃C−NH₂` is a primary amine.",
          "`(CH₃)₃C−OH` is a primary alcohol; `(CH₃)₃C−NH₂` is a tertiary amine.",
          "Both are primary compounds because only one functional group is attached.",
        ],
        answerIndex: 1,
        hints: [
          "For alcohols, count carbons attached to the **carbon carrying `−OH`**.",
          "For amines, count carbons attached **directly to the nitrogen atom** (`R−NH₂`, `R₂NH`, `R₃N`).",
        ],
        explanation:
          "In `(CH₃)₃C−OH`, the carbon carrying `−OH` is bonded to **three** other carbons → **tertiary (3°) alcohol**. In `(CH₃)₃C−NH₂`, the nitrogen atom is bonded to only **one** carbon (and two H atoms) → **primary (1°) amine**.",
      },
      {
        id: "s3-2-organic-classification-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Principal functional group gets lowest locant",
        question: "What is the correct IUPAC name for the compound `CH₃CH(CH₃)CH₂CH₂OH`?",
        options: [
          "3-methylbutan-1-ol",
          "2-methylbutan-4-ol",
          "3-methylpropan-1-ol",
          "2-methylbutan-1-ol",
        ],
        answerIndex: 0,
        hints: [
          "Find the longest continuous chain containing the carbon bonded to `−OH` (4 carbons → `butan-`).",
          "Number from the end closest to the principal functional group (`−OH`), NOT closest to the methyl branch!",
        ],
        explanation:
          "The longest chain carrying `−OH` has 4 carbons (`butan-`). Numbering from the `−OH` end gives C-1 for `−OH` and C-3 for the methyl branch → **3-methylbutan-1-ol**. Numbering from the left (`2-methylbutan-4-ol`) wrongly gives the principal alcohol group a higher locant.",
      },
      {
        id: "s3-2-organic-classification-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Slice ester at C(=O) | O−R'",
        question: "What is the IUPAC name of the ester with condensed structural formula `CH₃CH₂COOCH₃`?",
        options: ["propyl methanoate", "ethyl ethanoate", "methyl propanoate", "propyl ethanoate"],
        answerIndex: 2,
        hints: [
          "Slice the ester right after the carbonyl carbon: `CH₃CH₂C(=O) | O−CH₃`.",
          "The group bonded to the single-bonded oxygen (`−O−CH₃`) gives the first word (`alkyl`); the carbonyl side (`CH₃CH₂COO−`, 3 carbons) gives the second word (`-oate`).",
        ],
        explanation:
          "The alcohol-derived group attached to `−O−` is `−CH₃` (**methyl**), and the acid-derived chain including the carbonyl carbon (`CH₃CH₂COO−`) has 3 carbons (**propanoate**) → **methyl propanoate**. Reversing the two halves gives the tempting trap `propyl ethanoate` (which has 5 carbons, not 4!).",
      },
      {
        id: "s3-2-organic-classification-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Trace bent longest chain and order alphabetically",
        question: "What is the IUPAC name of `CH₃CH(Cl)CH(CH₂CH₃)CH₂CH₃`?",
        options: [
          "2-chloro-3-ethylbutane",
          "2-chloro-3-ethylpentane",
          "4-chloro-3-ethylpentane",
          "3-ethyl-2-chloropentane",
        ],
        answerIndex: 1,
        hints: [
          "Count carbons carefully from the left `CH₃` through `CH(Cl)` and `CH` to the end of an ethyl branch: `1 + 1 + 1 + 2 = 5` carbons (`pentane`).",
          "Compare numbering from left (`2, 3`) vs right (`3, 4`), then order substituent prefixes alphabetically (`c` before `e`).",
        ],
        explanation:
          "The longest continuous chain contains 5 carbons (**pentane**). Numbering from the left places chlorine at C-2 and ethyl at C-3 (locant set `2, 3` < `3, 4`). Listing substituents alphabetically (`chloro` before `ethyl`) gives **2-chloro-3-ethylpentane**.",
      },
      {
        id: "s3-2-organic-classification-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Systematic isomer enumeration by carbon skeleton",
        question: "How many **structural isomers** with molecular formula `C₄H₁₀O` are **alcohols**?",
        options: ["2 alcohol isomers", "3 alcohol isomers", "5 alcohol isomers", "4 alcohol isomers"],
        answerIndex: 3,
        hints: [
          "First draw the two possible 4-carbon alkane skeletons: unbranched `butane` and branched `2-methylpropane`.",
          "Count distinct positions to attach `−OH` on each skeleton: 2 on butane + 2 on 2-methylpropane.",
        ],
        explanation:
          "On a straight `C₄` chain, `−OH` can sit at C-1 (**butan-1-ol**) or C-2 (**butan-2-ol**). On a `2-methylpropane` skeleton, `−OH` can sit on an outer carbon (**2-methylpropan-1-ol**) or the central carbon (**2-methylpropan-2-ol**). Total = **4** alcohol structural isomers (there are also 3 ether isomers).",
      },
      {
        id: "s3-2-organic-classification-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Match molecular formulas across functional groups",
        question: "Which pair of compounds are **functional-group isomers** of one another?",
        options: [
          "propan-1-ol and propan-2-ol",
          "butane and 2-methylpropane",
          "propanal and propanone",
          "ethanoic acid and ethanol",
        ],
        answerIndex: 2,
        hints: [
          "Functional-group isomers must have the **exact same molecular formula** but belong to **different organic classes**.",
          "Check formulas: propanal (`CH₃CH₂CHO`) and propanone (`CH₃COCH₃`) are both `C₃H₆O`.",
        ],
        explanation:
          "**Propanal** (aldehyde) and **propanone** (ketone) share molecular formula `C₃H₆O` with different functional groups. `Propan-1-ol`/`propan-2-ol` are position isomers; `butane`/`2-methylpropane` are chain isomers; `ethanoic acid` (`C₂H₄O₂`) and `ethanol` (`C₂H₆O`) are not isomers at all.",
      },
      {
        id: "s3-2-organic-classification-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Include the functional-group carbon in the chain count",
        question: "What is the correct IUPAC name of `CH₃CH₂CN`?",
        options: ["propanenitrile", "ethanenitrile", "ethylnitrile", "butanenitrile"],
        answerIndex: 0,
        hints: [
          "In nitriles (`R−C≡N`), the carbon atom inside `−C≡N` is carbon-1 of the parent chain.",
          "Count ALL carbon atoms in `CH₃−CH₂−C≡N`: `1 + 1 + 1 = 3` → `propane-` + `nitrile`.",
        ],
        explanation:
          "`CH₃CH₂CN` contains **three** carbon atoms including the nitrile carbon, so its IUPAC name is **propanenitrile** (note that the final `e` of `propane` is retained before the consonant `n`). Forgetting to count the `−CN` carbon leads to the common error `ethanenitrile` (`CH₃CN`).",
      },
      {
        id: "s3-2-organic-classification-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "homologous-series-iupac",
        strategy: "Hydrophilic head vs hydrophobic tail balance",
        question:
          "Why does the solubility of straight-chain primary alcohols in water decrease sharply from ethanol (`C₂H₅OH`) to hexan-1-ol (`C₆H₁₃OH`)?",
        options: [
          "Longer alcohols lose their −OH group and can no longer form hydrogen bonds.",
          "The growing non-polar alkyl chain disrupts water's hydrogen-bonding network.",
          "Hexan-1-ol has weaker London dispersion forces than ethanol molecules.",
          "Ethanol ionizes completely in water whereas hexan-1-ol remains molecular.",
        ],
        answerIndex: 1,
        hints: [
          "Every primary alcohol still contains one polar `−OH` group capable of hydrogen bonding with water.",
          "What happens energetically when a long non-polar hydrocarbon tail is forced between hydrogen-bonded water molecules?",
        ],
        explanation:
          "Although hexan-1-ol still has a polar `−OH` group, its large **non-polar hydrophobic alkyl chain** cannot hydrogen-bond with water and disrupts strong water–water hydrogen bonds, making dissolution energetically unfavourable.",
      },
      {
        id: "s3-2-organic-classification-m1-q12",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Apply IHD = (2C + 2 + N − H − X)/2",
        question: "What is the Index of Hydrogen Deficiency (IHD) of a compound with molecular formula `C₆H₈O₂`?",
        options: ["1", "2", "3", "4"],
        answerIndex: 2,
        hints: [
          "Use `IHD = (2C + 2 + N − H − X) / 2`.",
          "Remember that divalent oxygen (`O`) is NOT included in the IHD formula!",
        ],
        explanation:
          "Ignoring oxygen, `IHD = (2(6) + 2 − 8) / 2 = (14 − 8) / 2 = 3`. Subtracting the two oxygen atoms by mistake would wrongly give `2`.",
      },
      {
        id: "s3-2-organic-classification-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Nitrogen adds +1 in IHD formula",
        question: "Calculate the Index of Hydrogen Deficiency (IHD) of `C₅H₉N`.",
        options: ["0", "1", "3", "2"],
        answerIndex: 3,
        hints: [
          "Use `IHD = (2C + 2 + N − H − X) / 2` with `C = 5`, `H = 9`, `N = 1`.",
          "Notice that nitrogen **adds** `+1` in the numerator (unlike halogens, which subtract `1`).",
        ],
        explanation:
          "`IHD = (2(5) + 2 + 1 − 9) / 2 = 4 / 2 = 2` (for example, pentanenitrile `CH₃CH₂CH₂CH₂C≡N` has one triple bond = 2 π bonds). Subtracting `N` instead of adding it wrongly gives `1`.",
      },
      {
        id: "s3-2-organic-classification-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Dipole-moment change selection rule for IR",
        question: "Which gaseous molecule does **not** absorb infrared (IR) radiation?",
        options: ["Nitrogen, `N₂`", "Carbon dioxide, `CO₂`", "Methane, `CH₄`", "Hydrogen chloride, `HCl`"],
        answerIndex: 0,
        hints: [
          "A molecular vibration absorbs IR photons only if the vibration causes a **change in molecular dipole moment**.",
          "Even non-polar polyatomic molecules (`CO₂`, `CH₄`) have asymmetric stretching or bending modes that create a temporary dipole!",
        ],
        explanation:
          "**`N₂`** is a symmetric homonuclear diatomic molecule whose single stretching vibration leaves its dipole moment at zero throughout, so it is **IR-inactive**. `CO₂` and `CH₄` are non-polar at equilibrium yet undergo dipole-changing bends and asymmetric stretches (making them greenhouse gases).",
      },
      {
        id: "s3-2-organic-classification-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "homologous-series-iupac",
        strategy: "Combine carbon count with alkene general formula",
        question: "How many hydrogen atoms are present in one molecule of `2-methylpent-2-ene`?",
        options: ["10 hydrogen atoms", "12 hydrogen atoms", "14 hydrogen atoms", "8 hydrogen atoms"],
        answerIndex: 1,
        hints: [
          "Count total carbons: `pent-` (5) + `methyl` (1) = **6 carbons**.",
          "A non-cyclic alkene with one `C=C` bond follows the general formula `CₙH₂ₙ` (`IHD = 1`).",
        ],
        explanation:
          "`2-methylpent-2-ene` has formula `(CH₃)₂C=CHCH₂CH₃`, which totals `C₆H₁₂` (**12 hydrogen atoms**). Using `C₅H₁₀` (forgetting the methyl carbon) wrongly gives `10`; using the alkane formula `C₆H₁₄` wrongly gives `14`.",
      },
      {
        id: "s3-2-organic-classification-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Omit C−H hydrogens but always draw heteroatom H in skeletal formulas",
        question:
          "When drawing the **skeletal formula** of `3-aminopropan-1-ol` (`H₂NCH₂CH₂CH₂OH`), which hydrogen atoms must still be written explicitly?",
        options: [
          "Only the hydrogen atoms bonded to carbon-1 and carbon-3.",
          "All hydrogen atoms in the molecule, including every C−H bond.",
          "None, because skeletal formulas omit every hydrogen atom.",
          "The hydrogen atoms bonded directly to oxygen (−OH) and nitrogen (−NH₂).",
        ],
        answerIndex: 3,
        hints: [
          "Recall which bonds are represented implicitly by the vertices and line segments of a skeletal formula.",
          "Carbon–hydrogen (`C−H`) atoms are implied by carbon's four bonds, whereas hydrogens on heteroatoms (`O`, `N`) are not.",
        ],
        explanation:
          "In skeletal formulas, only hydrogens bonded to carbon (`C−H`) are omitted; hydrogens attached to heteroatoms such as **`−OH` and `−NH₂` must always be written explicitly**. Omitting heteroatom hydrogens is a frequent exam error that turns an alcohol or amine into an incomplete radical symbol.",
      },
      {
        id: "s3-2-organic-classification-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "State",
        guideRef: "homologous-series-iupac",
        strategy: "Distinguish amide class from amido functional group",
        question: "What is the official IB name of the **functional group** present in `CH₃CH₂CONH₂`?",
        options: [
          "Amido functional group",
          "Amide compound class",
          "Amino and ketone groups",
          "Nitrile functional group",
        ],
        answerIndex: 0,
        hints: [
          "Be careful not to confuse the *class* of compound (amide) with the *functional group* name.",
          "The `−CONH₂` unit acts as a single combined functional group, not separate ketone and amino groups.",
        ],
        explanation:
          "`CH₃CH₂CONH₂` (propanamide) belongs to the compound class **amide**, and its official IB functional group name is **amido** (`−CONH₂`). Splitting `−CONH₂` into separate ketone and amino groups—or writing the compound class 'amide'—loses the mark in IB assessments.",
      },
      {
        id: "s3-2-organic-classification-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Name ethers as alkoxy-substituted longest alkane chain",
        question: "What is the correct IUPAC name of the ether with condensed formula `CH₃OCH(CH₃)₂`?",
        options: [
          "1-methoxypropane",
          "2-propoxyethane",
          "2-methoxypropane",
          "Methyl propanoate",
        ],
        answerIndex: 2,
        hints: [
          "Choose the longest continuous carbon chain attached to `−O−` as the parent alkane (`propane`, 3 carbons).",
          "Identify which carbon of the 3-carbon chain carries the `−OCH₃` (**methoxy**) substituent.",
        ],
        explanation:
          "The longest carbon chain is the 3-carbon `propane` skeleton, with the `−OCH₃` (**methoxy**) group attached to C-2 → **2-methoxypropane**. Naming it `1-methoxypropane` wrongly describes the unbranched isomer `CH₃OCH₂CH₂CH₃`, while `methyl propanoate` confuses an ether (`−O−`) with an ester (`−COO−`).",
      },
      {
        id: "s3-2-organic-classification-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Classify amines by carbons bonded directly to nitrogen",
        question: "Which nitrogen-containing compound is a **secondary (2°) amine**?",
        options: [
          "`CH₃CH(NH₂)CH₃`",
          "`(CH₃)₃N`",
          "`CH₃CH₂CONH₂`",
          "`CH₃NHCH₂CH₃`",
        ],
        answerIndex: 3,
        hints: [
          "Amines are classified by counting how many carbon atoms are bonded **directly to the nitrogen atom** (`R₂NH` = 2°).",
          "Watch out for `CH₃CH(NH₂)CH₃`: how many carbons are attached directly to N in `−NH₂`?",
        ],
        explanation:
          "In **`CH₃NHCH₂CH₃`** (`N`-methylethanamine), the nitrogen atom is bonded directly to **two** carbon atoms (`R₂NH`), making it a **secondary (2°) amine**. The tempting distractor `CH₃CH(NH₂)CH₃` is a **primary (1°) amine** because N is bonded to only one carbon—students often misapply the alcohol α-carbon rule here. `(CH₃)₃N` is tertiary (3°) and `CH₃CH₂CONH₂` is an amide.",
      },
      {
        id: "s3-2-organic-classification-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Apply IUPAC functional group priority to bifunctional molecules",
        question: "What is the correct IUPAC name of the bifunctional compound `CH₃CH(OH)CH₂COOH`?",
        options: [
          "2-hydroxybutanoic acid",
          "3-hydroxybutanoic acid",
          "3-carboxybutan-2-ol",
          "3-hydroxypropanoic acid",
        ],
        answerIndex: 1,
        hints: [
          "Compare functional-group priorities: carboxylic acid (`−COOH`) outranks alcohol (`−OH`), so `−COOH` sets the suffix (`-oic acid`) and is C-1.",
          "Count all 4 carbons from `−COOH` (C-1) to `−CH₃` (C-4) and locate the `hydroxy-` prefix.",
        ],
        explanation:
          "Because carboxylic acid outranks alcohol, `−COOH` is automatically **C-1** and sets the suffix `-oic acid`, while `−OH` is named as the prefix `hydroxy-`. Numbering from `−COOH` puts `−OH` at C-3 on the 4-carbon chain → **3-hydroxybutanoic acid**. Numbering from the left wrongly gives `2-hydroxybutanoic acid`, and forgetting the carbonyl carbon wrongly gives `3-hydroxypropanoic acid`.",
      },
      {
        id: "s3-2-organic-classification-m1-q21",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Give the C≡C triple bond the lowest possible locant before numbering alkyl branches",
        question: "What is the correct IUPAC name of the branched alkyne `CH₃CH(CH₃)C≡CCH₃`?",
        options: [
          "2-methylpent-3-yne",
          "2-methylpent-2-yne",
          "4-methylpent-2-yne",
          "4-methylhex-2-yne",
        ],
        answerIndex: 2,
        hints: [
          "Find the longest continuous carbon chain containing the `C≡C` triple bond (`5` carbons → `pent-`).",
          "Number from the end nearest the triple bond so `-yne` gets locant `2` rather than `3`.",
        ],
        explanation:
          "The longest carbon chain containing the triple bond has 5 carbons (`pent-`). Numbering from the right gives the `C≡C` triple bond the lowest locant (`C-2`) and places the methyl branch at `C-4`, giving **4-methylpent-2-yne**. Numbering from the left wrongly prioritizes the methyl branch to give `2-methylpent-3-yne`, and `4-methylhex-2-yne` overcounts the parent chain.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M2 — IHD, Mass Spectrometry, IR Spectroscopy & Core HL Bridge
  // answerIndex spread: [4, 3, 4, 4]
  // ===========================================================================
  {
    id: "s3-2-organic-classification-m2",
    title: "Paper M2 · IHD, Mass Spec, IR & Stereochemistry Bridge [SL/HL]",
    questions: [
      {
        id: "s3-2-organic-classification-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Handle C, H, N, O, and X together in IHD",
        question: "What is the Index of Hydrogen Deficiency (IHD) of the molecule `C₇H₅NOCl₂`?",
        options: ["3", "4", "6", "5"],
        answerIndex: 3,
        hints: [
          "Substitute `C = 7`, `H = 5`, `N = 1`, `X = 2` (two Cl atoms), and ignore `O`.",
          "Evaluate `(2×7 + 2 + 1 − 5 − 2) / 2` carefully.",
        ],
        explanation:
          "`IHD = (14 + 2 + 1 − 5 − 2) / 2 = 10 / 2 = 5` (consistent with one benzene ring = 4 plus one `C=O` or `C=N` bond = 1). Adding `Cl` instead of subtracting it wrongly gives `7`; forgetting `N` gives `4.5`.",
      },
      {
        id: "s3-2-organic-classification-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Match high IHD (≥ 4) to a benzene ring",
        question:
          "An aromatic compound has molecular formula `C₇H₈O` and shows a broad IR absorption at `3350 cm⁻¹` with no peak near `1720 cm⁻¹`. Which structure fits this evidence?",
        options: [
          "Benzaldehyde, `C₆H₅CHO`",
          "Phenylmethanol, `C₆H₅CH₂OH`",
          "Methoxybenzene, `C₆H₅OCH₃`",
          "Benzoic acid, `C₆H₅COOH`",
        ],
        answerIndex: 1,
        hints: [
          "Check `IHD` of `C₇H₈O`: `(14 + 2 − 8) / 2 = 4` — completely accounted for by one benzene ring, so no `C=O` can exist!",
          "A broad IR peak at `3350 cm⁻¹` specifically confirms an alcohol/phenol `O−H` bond.",
        ],
        explanation:
          "`C₇H₈O` has `IHD = 4` (just a benzene ring, zero extra π bonds) and the broad `3350 cm⁻¹` band confirms an `O−H` bond, matching **phenylmethanol** (`C₆H₅CH₂OH`). Methoxybenzene lacks `O−H`, while benzaldehyde (`C₇H₆O`, IHD 5) and benzoic acid (`C₇H₆O₂`, IHD 5) both contain `C=O`.",
      },
      {
        id: "s3-2-organic-classification-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Subtract fragment m/z from molecular ion M+",
        question:
          "The mass spectrum of methyl ethanoate (`C₃H₆O₂`, `M⁺ = 74`) shows a fragment peak at `m/z = 59` (Use `C = 12, H = 1, O = 16`). Which uncharged species was lost from `M⁺•`?",
        options: ["`CH₃•` radical", "`OH•` radical", "`H₂O` molecule", "`C₂H₅•` radical"],
        answerIndex: 0,
        hints: [
          "Calculate the mass difference `M⁺ − fragment = 74 − 59`.",
          "Match the lost mass of `15` to an organic radical.",
        ],
        explanation:
          "`74 − 59 = 15`, which corresponds to loss of a **`CH₃•`** methyl radical (`12 + 3 = 15`) from the molecular ion. Note that mass spectrometry detects the remaining cation (`m/z = 59`), while the neutral radical is lost.",
      },
      {
        id: "s3-2-organic-classification-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Compare α-cleavage fragment ions of aldehyde vs ketone",
        question:
          "Propanal (`CH₃CH₂CHO`) and propanone (`CH₃COCH₃`) both have `M⁺ = 58` (Use `C = 12, H = 1, O = 16`). Which mass-spectrometry feature best distinguishes **propanal** from **propanone**?",
        options: [
          "Propanal has a higher `M⁺` peak at `m/z = 60`.",
          "Propanal has a prominent fragment at `m/z = 43` from `CH₃CO⁺`.",
          "Propanal gives a strong fragment at `m/z = 29` (`CHO⁺` and `C₂H₅⁺`).",
          "Propanal shows a base peak at `m/z = 45` from loss of a methyl group.",
        ],
        answerIndex: 2,
        hints: [
          "Split `CH₃CH₂−CHO` next to the carbonyl carbon: what are the masses of `CH₃CH₂⁺` and `CHO⁺`?",
          "`CH₃CH₂⁺ = 24 + 5 = 29` and `CHO⁺ = 12 + 1 + 16 = 29`! Can propanone (`CH₃−CO−CH₃`) form either fragment by single-bond cleavage?",
        ],
        explanation:
          "Cleaving the `C−C` bond next to the aldehyde group in **propanal** gives both `C₂H₅⁺` and `CHO⁺` at **`m/z = 29`**, whereas **propanone** loses `CH₃•` (`15`) to give a dominant `m/z = 43` (`CH₃CO⁺`) peak with essentially no `m/z = 29` signal.",
      },
      {
        id: "s3-2-organic-classification-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Verify fragment ion mass and positive charge",
        question:
          "Propanoic acid (`CH₃CH₂COOH`, `M_r = 74`) produces a prominent peak at `m/z = 45` in its mass spectrum (Use `C = 12, H = 1, O = 16`). Which fragment ion causes this peak?",
        options: ["`CH₃CO⁺`", "`CH₃CH₂O⁺`", "`CH₃CH₂⁺`", "`COOH⁺`"],
        answerIndex: 3,
        hints: [
          "Subtract `45` from `74`: `74 − 45 = 29`, which is loss of the ethyl radical `C₂H₅•`.",
          "Compute the mass of the remaining piece `COOH⁺`: `12 + 16 + 16 + 1 = 45`.",
        ],
        explanation:
          "Cleavage of the `C−C` bond between the ethyl chain and the carboxyl group loses `C₂H₅•` (`29`), leaving the **`COOH⁺`** ion (`12 + 32 + 1 = 45`). Notice `CH₃CH₂O⁺` also has mass `45`, but propanoic acid has no `CH₃CH₂O−` connectivity!",
      },
      {
        id: "s3-2-organic-classification-m2-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Match broad 2500–3000 cm⁻¹ + sharp 1715 cm⁻¹ to carboxylic acid",
        question:
          "The IR spectrum of an unknown organic liquid displays a strong sharp absorption at `1715 cm⁻¹` and a **very broad** absorption spanning `2500–3000 cm⁻¹`. Which compound class is present?",
        options: ["Carboxylic acid", "Secondary alcohol", "Methyl ketone", "Saturated ester"],
        answerIndex: 0,
        hints: [
          "A sharp peak at `1700–1750 cm⁻¹` indicates a `C=O` double bond.",
          "Which `O−H` group forms very strong hydrogen-bonded dimers that pull its broad stretch down to `2500–3000 cm⁻¹`?",
        ],
        explanation:
          "The pairing of a sharp **`C=O` band (`1700–1750 cm⁻¹`)** with a **very broad `O−H` trough (`2500–3000 cm⁻¹`)** is the unmistakable IR signature of a **carboxylic acid**. Alcohols absorb higher (`3200–3600 cm⁻¹`) and lack `C=O`; ketones and esters lack `O−H`.",
      },
      {
        id: "s3-2-organic-classification-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Use absence of IR peaks to eliminate isomers",
        question:
          "A compound of molecular formula `C₄H₈O₂` exhibits a strong sharp IR absorption at `1740 cm⁻¹` and strong `C−O` bands around `1240 cm⁻¹`, with **no broad absorption between `2500` and `3600 cm⁻¹`**. What class of compound is it?",
        options: ["Carboxylic acid", "Hydroxyketone", "Ester", "Diol"],
        answerIndex: 2,
        hints: [
          "`IHD` of `C₄H₈O₂` is `(8 + 2 − 8)/2 = 1`, which is fully used by the `C=O` peak at `1740 cm⁻¹`.",
          "Zero broad absorption from `2500` to `3600 cm⁻¹` proves there is **no `O−H` bond** anywhere in the molecule.",
        ],
        explanation:
          "Presence of **`C=O` (`1740 cm⁻¹`)** and **`C−O` (`1240 cm⁻¹`)** combined with the complete **absence of `O−H`** eliminates carboxylic acids, hydroxyketones, and diols, confirming an **ester**.",
      },
      {
        id: "s3-2-organic-classification-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Link intermolecular H-bonding to IR band width",
        question:
          "Why is the `O−H` stretching absorption of liquid ethanol (`3200–3600 cm⁻¹`) much broader than the `C=O` stretching absorption of propanone (`1715 cm⁻¹`)?",
        options: [
          "The O−H bond is weaker than C=O, so it absorbs all infrared wavenumbers equally.",
          "Intermolecular hydrogen bonding produces a wide distribution of O−H bond strengths.",
          "Oxygen has three stable isotopes that split the O−H band into overlapping lines.",
          "Liquid ethanol rotates freely during IR irradiation whereas propanone cannot rotate.",
        ],
        answerIndex: 1,
        hints: [
          "Think about what intermolecular force pulls on the H atom of an `O−H` bond in liquid ethanol.",
          "Because hydrogen-bond distances vary continuously in a liquid, `O−H` bonds stretch across a broad continuum of energies.",
        ],
        explanation:
          "Dynamic **hydrogen bonding** between neighbouring ethanol molecules weakens individual `O−H` bonds by varying amounts at any instant, producing a continuous spread of vibrational frequencies—a **broad** band.",
      },
      {
        id: "s3-2-organic-classification-m2-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "State",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Purpose of IR fingerprint region (< 1500 cm⁻¹)",
        question: "What is the primary analytical use of the IR **fingerprint region** (below `1500 cm⁻¹`)?",
        options: [
          "Uniquely confirming a compound's identity by matching against a reference spectrum.",
          "Calculating the exact relative molecular mass (`M_r`) of an unknown molecule.",
          "Measuring the ratio of hydrogen atoms in each chemical environment.",
          "Determining the number of chiral centres present in an optical isomer.",
        ],
        answerIndex: 0,
        hints: [
          "Below `1500 cm⁻¹`, many bending and skeletal `C−C`/`C−O` vibrations overlap in a complex pattern.",
          "Even closely related isomers (like propan-1-ol and propan-2-ol) have totally distinct patterns below `1500 cm⁻¹`.",
        ],
        explanation:
          "Every compound produces a unique, intricate pattern of bending and skeletal vibrations below `1500 cm⁻¹`; comparing this **fingerprint region** with a spectral database confirms exact molecular identity.",
      },
      {
        id: "s3-2-organic-classification-m2-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Combine MS fragmentation with IR carbonyl check",
        question:
          "An unknown compound of formula `C₄H₈O` (`M_r = 72`; `C = 12, H = 1, O = 16`) shows a strong sharp IR peak at `1715 cm⁻¹` (no broad `O−H`), and major MS peaks at `m/z = 57` and `m/z = 43`. Which compound is it?",
        options: ["But-3-en-1-ol", "Ethoxyethene", "2-methylpropanal", "Butanone"],
        answerIndex: 3,
        hints: [
          "Sharp `1715 cm⁻¹` with no `O−H` rules out alcohols (`but-3-en-1-ol`) and ethers (`ethoxyethene`).",
          "Check `72 − 57 = 15` (`CH₃•` loss giving `C₂H₅CO⁺ = 57`) and `72 − 43 = 29` (`C₂H₅•` loss giving `CH₃CO⁺ = 43`).",
        ],
        explanation:
          "**Butanone** (`CH₃−CO−CH₂CH₃`, `M_r = 72`) contains a `C=O` group (`1715 cm⁻¹`) and undergoes α-cleavage on either side of the carbonyl to form **`C₂H₅CO⁺` (`m/z = 57`, `M − 15`)** and **`CH₃CO⁺` (`m/z = 43`, `M − 29`)**. `2-methylpropanal` (`(CH₃)₂CHCHO`) would instead give `m/z = 43` (`C₃H₇⁺`) and `m/z = 29` (`CHO⁺`) without acylium `m/z = 57`.",
      },
      {
        id: "s3-2-organic-classification-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Check both C=C carbons for two different substituents",
        question: "Which alkene exhibits **cis–trans (E/Z) stereoisomerism**?",
        options: ["Propene", "2-methylbut-2-ene", "Pent-2-ene", "2-methylpropene"],
        answerIndex: 2,
        hints: [
          "For E/Z isomerism, BOTH carbons of the `C=C` double bond must carry two *different* atoms or groups.",
          "Check each `C=C`: any `=CH₂` or `=C(CH₃)₂` carbon carries two identical groups and immediately fails!",
        ],
        explanation:
          "In **pent-2-ene** (`CH₃CH=CHCH₂CH₃`), C-2 holds `−H` and `−CH₃` (different) and C-3 holds `−H` and `−CH₂CH₃` (different), allowing `(E)` and `(Z)` stereoisomers. Propene and 2-methylpropene have `=CH₂`, while 2-methylbut-2-ene has `=C(CH₃)₂`.",
      },
      {
        id: "s3-2-organic-classification-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Cyclic rings also restrict C−C rotation",
        question: "Which saturated cyclic compound exhibits **cis–trans stereoisomerism**?",
        options: [
          "1,2-dichlorocyclopropane",
          "1,1-dichlorocyclopropane",
          "Chlorocyclopropane",
          "Cyclopropane",
        ],
        answerIndex: 0,
        hints: [
          "A ring prevents free rotation about C−C single bonds, just like a `C=C` π bond does.",
          "You need TWO different ring carbons each carrying two different groups (`H` and `Cl`) so the two `Cl` atoms can sit on the same face (*cis*) or opposite faces (*trans*).",
        ],
        explanation:
          "**1,2-dichlorocyclopropane** has restricted ring rotation with two different groups (`−H` and `−Cl`) on both C-1 and C-2, giving *cis* (both Cl on the same face) and *trans* (Cl on opposite faces) stereoisomers.",
      },
      {
        id: "s3-2-organic-classification-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Use symmetry planes to count chemical environments",
        question:
          "How many distinct signals (peaks) appear in the ¹H NMR spectrum of `1,4-dimethylbenzene` (`CH₃−C₆H₄−CH₃`, with methyl groups on opposite ring carbons)?",
        options: ["1 signal", "2 signals", "3 signals", "4 signals"],
        answerIndex: 1,
        hints: [
          "Draw the benzene ring with methyl groups at C-1 and C-4 and look for mirror planes of symmetry.",
          "Are the two `−CH₃` groups equivalent? Are all four ring `Ar−H` protons equivalent?",
        ],
        explanation:
          "Due to two perpendicular mirror planes, both `−CH₃` groups (6H) are chemically identical and all four aromatic ring protons (4H) are chemically identical, giving exactly **2 signals** (integration `6 : 4`, i.e. `3 : 2`).",
      },
      {
        id: "s3-2-organic-classification-m2-q14",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Recall all properties of TMS reference standard",
        question: "Which set of properties explains why tetramethylsilane (`Si(CH₃)₄`, TMS) is used as the `δ = 0.0 ppm` reference in ¹H NMR?",
        options: [
          "It has four different proton environments and reacts rapidly with alcohols.",
          "Silicon is more electronegative than carbon, giving a strong downfield signal.",
          "It has a very high boiling point so it remains permanently mixed with the product.",
          "It has 12 equivalent, strongly shielded protons and is chemically inert and volatile.",
        ],
        answerIndex: 3,
        hints: [
          "Compare electronegativity: Si (`1.9`) < C (`2.6`), so electron density stays high around the 12 equivalent methyl protons.",
          "TMS boils at `27 °C`, making sample recovery effortless.",
        ],
        explanation:
          "TMS has **12 chemically equivalent protons** (one intense sharp singlet), strong **shielding** from electropositive Si (placing it at `0.0 ppm`, upfield of nearly all organic signals), and is **inert and volatile** (`bp 27 °C`).",
      },
      {
        id: "s3-2-organic-classification-m2-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Apply n + 1 rule using adjacent non-equivalent H",
        question:
          "What splitting pattern is observed in high-resolution ¹H NMR for the **`−CH₂−`** protons of chloroethane (`CH₃CH₂Cl`)?",
        options: [
          "Singlet (1 line)",
          "Triplet (1 : 2 : 1)",
          "Quartet (1 : 3 : 3 : 1)",
          "Doublet (1 : 1)",
        ],
        answerIndex: 2,
        hints: [
          "Do NOT count the 2 protons on the `−CH₂−` carbon itself!",
          "Count non-equivalent protons on the directly adjacent carbon (`CH₃` → `n = 3`), then calculate `n + 1`.",
        ],
        explanation:
          "The `−CH₂−` protons are adjacent to the `−CH₃` group (`n = 3` non-equivalent neighbouring protons), so they split into `n + 1 = 4` lines—a **quartet** with intensity ratio `1 : 3 : 3 : 1`. (The `−CH₃` signal is the matching 3H triplet.)",
      },
      {
        id: "s3-2-organic-classification-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Omit divalent sulfur and include +N in the IHD equation",
        question: "Calculate the Index of Hydrogen Deficiency (IHD) of a compound with molecular formula `C₆H₇NS`.",
        options: ["3", "4", "5", "2"],
        answerIndex: 1,
        hints: [
          "Use `IHD = (2C + 2 + N − H − X) / 2` with `C = 6`, `H = 7`, `N = 1`.",
          "Just like oxygen, divalent sulfur (`S`) does NOT alter the saturated hydrogen count and is excluded from the formula.",
        ],
        explanation:
          "Ignoring divalent sulfur and adding `+1` for nitrogen gives `IHD = (2(6) + 2 + 1 − 7) / 2 = 8 / 2 = 4`. Treating sulfur as a halogen (`−1`) wrongly yields `3.5` or `3`, while subtracting nitrogen instead of adding it wrongly gives `3`.",
      },
      {
        id: "s3-2-organic-classification-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Recognize triple-bond absorptions in the 2000–2500 cm⁻¹ IR window",
        question:
          "An unknown organic liquid with molecular formula `C₄H₇N` exhibits a sharp IR absorption at `2250 cm⁻¹` and no absorptions above `3100 cm⁻¹` or near `1720 cm⁻¹`. Which functional group is present?",
        options: [
          "Amine (`−NH₂`)",
          "Amido (`−CONH₂`)",
          "Alkenyl (`C=C`)",
          "Nitrile (`−C≡N`)",
        ],
        answerIndex: 3,
        hints: [
          "First compute `IHD` of `C₄H₇N`: `(2×4 + 2 + 1 − 7) / 2 = 2` (consistent with one triple bond).",
          "Which nitrogen-containing triple bond absorbs sharply at `2220–2260 cm⁻¹` in the otherwise quiet `2000–2500 cm⁻¹` IR region?",
        ],
        explanation:
          "`C₄H₇N` has `IHD = 2` (two π bonds) and its sharp band at `2250 cm⁻¹` lies squarely inside the diagnostic **`C≡N` nitrile range (`2220–2260 cm⁻¹`)**. Amines absorb at `3300–3500 cm⁻¹` (`N−H`), amides require oxygen and `C=O` (`1700–1750 cm⁻¹`), and alkenes absorb much lower (`1620–1680 cm⁻¹`).",
      },
      {
        id: "s3-2-organic-classification-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Account for the small M+1 peak from natural ¹³C abundance",
        question:
          "In the mass spectrum of pure hexane (`C₆H₁₄`, `M⁺ = 86`), a small peak appears at `m/z = 87` with about `6.6%` of the height of the `M⁺` peak. What causes this `M+1` peak?",
        options: [
          "Hexane molecules containing one naturally occurring ¹³C isotope (`1.1%` abundance per carbon).",
          "Protonation of hexane molecules by stray H⁺ ions formed inside the vacuum chamber.",
          "Incomplete electron bombardment that adds one electron's mass to `M⁺`.",
          "Thermal decomposition of hexane into a heavier heptane impurity during vaporization.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the isotopic composition of natural carbon (`~98.9% ¹²C` and `~1.1% ¹³C`).",
          "Notice that `6 carbons × 1.1% = 6.6%`!",
        ],
        explanation:
          "Because `1.1%` of natural carbon atoms are **¹³C** (`1` mass unit heavier than ¹²C), a molecule with 6 carbons has roughly a `6 × 1.1% ≈ 6.6%` chance of containing one ¹³C atom, producing a small **`M+1` peak at `m/z = 87`**. Students often mistakenly think `M+1` is the true `M_r` or results from adding an electron's mass (which is negligible, `~1/1836 u`).",
      },
      {
        id: "s3-2-organic-classification-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Contrast free σ-bond rotation (conformers) with bond-breaking configurational isomers",
        question:
          "Why are staggered and eclipsed forms of ethane **not** classified as configurational stereoisomers, whereas `(E)-but-2-ene` and `(Z)-but-2-ene` are?",
        options: [
          "Ethane molecules have different structural formulas in staggered and eclipsed forms.",
          "Staggered and eclipsed ethane interconvert freely by C−C rotation without breaking bonds.",
          "But-2-ene contains chiral carbons that cannot interconvert at room temperature.",
          "Eclipsed ethane is an ionic compound whereas but-2-ene is purely covalent.",
        ],
        answerIndex: 1,
        hints: [
          "Recall the definition of *configurational* stereoisomers: can they interconvert without breaking a covalent bond?",
          "Compare free rotation about a `C−C` σ single bond in ethane with the restricted `C=C` π bond in but-2-ene.",
        ],
        explanation:
          "Staggered and eclipsed ethane are **conformational** isomers that interconvert rapidly at room temperature via free rotation around the C−C single bond without breaking any bonds. In contrast, **configurational** stereoisomers like `(E)`- and `(Z)`-but-2-ene cannot interconvert without breaking the C=C π bond (~`260 kJ mol⁻¹`). Confusing `E/Z` alkenes with chiral optical isomers is another common slip.",
      },
      {
        id: "s3-2-organic-classification-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Apply mirror-plane symmetry to disubstituted benzene rings",
        question:
          "How many distinct ¹H NMR signals appear for **`1,2-dichlorobenzene`**, **`1,3-dichlorobenzene`**, and **`1,4-dichlorobenzene`**, respectively?",
        options: [
          "3, 2, and 1 signals",
          "4, 3, and 2 signals",
          "2, 3, and 1 signals",
          "2, 2, and 1 signals",
        ],
        answerIndex: 2,
        hints: [
          "Sketch each benzene ring with two `−Cl` atoms and draw every mirror plane of symmetry.",
          "In `1,2-dichlorobenzene`, H-3/H-6 match and H-4/H-5 match (`2` signals). In `1,3-dichlorobenzene`, H-2 sits alone between both Cl atoms, H-4/H-6 match, and H-5 sits opposite H-2 (`3` signals).",
        ],
        explanation:
          "Symmetry gives **`1,2-dichlorobenzene` = 2 signals** (`H3=H6`, `H4=H5`), **`1,3-dichlorobenzene` = 3 signals** (`H2`, `H4=H6`, `H5`), and **`1,4-dichlorobenzene` = 1 signal** (all four ring H equivalent). A frequent trap is assuming `1,2-` has more environments than `1,3-` (`3, 2, 1`) without actually locating the mirror planes.",
      },
      {
        id: "s3-2-organic-classification-m2-q21",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Match carbonyl homologous series to their general molecular formula",
        question:
          "Which general formula correctly represents acyclic saturated **aldehydes** and **ketones** containing a single carbonyl group?",
        options: [
          "CₙH₂ₙO",
          "CₙH₂ₙ₊₂O",
          "CₙH₂ₙO₂",
          "CₙH₂ₙ₋₂O",
        ],
        answerIndex: 0,
        hints: [
          "Test a simple member such as propanal (`CH₃CH₂CHO`) or propanone (`CH₃COCH₃`) and count C, H, and O.",
        ],
        explanation:
          "Both propanal (`CH₃CH₂CHO`) and propanone (`CH₃COCH₃`) have molecular formula `C₃H₆O`, matching the general formula **CₙH₂ₙO** because forming one `C=O` double bond removes two hydrogen atoms compared with saturated alcohols (`CₙH₂ₙ₊₂O`). The formula `CₙH₂ₙO₂` instead belongs to saturated carboxylic acids and esters.",
      },
      {
        id: "s3-2-organic-classification-m2-q22",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Reduce each molecular formula by the greatest common divisor of its subscripts",
        question:
          "What is the **empirical formula** of hex-1-ene (`C₆H₁₂`) and of ethanedioic acid (`C₂H₂O₄`), respectively?",
        options: [
          "C₃H₆ and CHO₂",
          "CH₂ and C₂H₂O₄",
          "CH and CHO₂",
          "CH₂ and CHO₂",
        ],
        answerIndex: 3,
        hints: [
          "Divide all subscripts in `C₆H₁₂` by 6 and all subscripts in `C₂H₂O₄` by 2 to obtain the simplest whole-number ratios.",
        ],
        explanation:
          "Dividing the subscripts of `C₆H₁₂` by 6 yields **CH₂**, and dividing the subscripts of `C₂H₂O₄` by 2 yields **CHO₂**. Stopping at `C₃H₆` fails to divide fully to the simplest integer ratio, while leaving `C₂H₂O₄` unchanged keeps the molecular formula instead of the empirical formula.",
      },
      {
        id: "s3-2-organic-classification-m2-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Distinguish ether compound class, alkoxy functional group, and longer-chain parent",
        question:
          "A liquid has condensed structural formula `CH₃CH₂OCH₃`. Which row states its **compound class**, official IB **functional group name**, and **IUPAC name**?",
        options: [
          "Ester; carboxyl; methyl ethanoate",
          "Ether; alkoxy; methoxyethane",
          "Ketone; carbonyl; ethoxymethane",
          "Ether; hydroxyl; ethyl methyl ether",
        ],
        answerIndex: 1,
        hints: [
          "An `R−O−R'` oxygen bridge between two alkyl groups defines the ether class and alkoxy functional group.",
          "In IUPAC naming of ethers, the LONGER carbon chain (`CH₃CH₂−`) becomes the parent alkane (`ethane`) and the shorter side (`CH₃O−`) becomes the `alkoxy-` prefix.",
        ],
        explanation:
          "`CH₃CH₂OCH₃` has an `R−O−R'` linkage, so its compound class is **ether** and its official IB functional group name is **alkoxy**. Choosing the longer two-carbon chain as the parent alkane (`ethane`) and naming `CH₃O−` as the prefix gives **methoxyethane**. Naming it `ethoxymethane` mistakenly chooses the shorter chain as parent, while `hydroxyl` belongs to alcohols (`−OH`).",
      },
      {
        id: "s3-2-organic-classification-m2-q24",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Count total carbons from parent plus branches and apply saturated alcohol formula",
        question: "What is the molecular formula of **2,3-dimethylbutan-1-ol**?",
        options: [
          "C₆H₁₂O",
          "C₅H₁₂O",
          "C₆H₁₄O",
          "C₄H₁₀O",
        ],
        answerIndex: 2,
        hints: [
          "Add carbons from the `butan-` parent (`4`) and two `methyl` branches (`2 × 1`) to get total carbons.",
          "Apply the general formula of saturated acyclic alcohols (`CₙH₂ₙ₊₂O`) or expand `HOCH₂CH(CH₃)CH(CH₃)CH₃`.",
        ],
        explanation:
          "The parent `butan-1-ol` chain contributes 4 carbons and the two methyl branches add 2 carbons for 6 carbons in total (`HOCH₂CH(CH₃)CH(CH₃)CH₃`). Because it is a saturated acyclic alcohol (`CₙH₂ₙ₊₂O`), `n = 6` gives **C₆H₁₄O**. Writing `C₆H₁₂O` wrongly uses the aldehyde/ketone formula, and `C₄H₁₀O` ignores the two methyl substituents.",
      },
      {
        id: "s3-2-organic-classification-m2-q25",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Select the longest chain with most substituents, lowest locant set, and alphabetical order",
        question: "What is the correct IUPAC name of the branched alkane `CH₃CH(CH₃)CH(CH₂CH₃)CH₂CH₃`?",
        options: [
          "3-ethyl-2-methylpentane",
          "2-methyl-3-ethylpentane",
          "3-ethyl-4-methylpentane",
          "2,3-dimethylhexane",
        ],
        answerIndex: 0,
        hints: [
          "Identify the 5-carbon parent chain carrying two substituents (`methyl` and `ethyl`) and number from the end giving the lower locant set `{2, 3}` instead of `{3, 4}`.",
          "List substituents in strictly alphabetical order (`ethyl` before `methyl`), regardless of their locant numbers.",
        ],
        explanation:
          "The longest chain carrying the maximum number of substituents is 5 carbons (`pentane`), with a methyl group at `C-2` and an ethyl group at `C-3` (locant set `2, 3` beats `3, 4`). Listing substituents alphabetically (`e` before `m`) gives **3-ethyl-2-methylpentane**. Writing `2-methyl-3-ethylpentane` orders by locant instead of alphabetically, and `3-ethyl-4-methylpentane` numbers from the wrong end.",
      },
      {
        id: "s3-2-organic-classification-m2-q26",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Break tied locant sets alphabetically in dihalogenoalkanes",
        question: "What is the correct IUPAC name of `CH₃CH(Br)CH₂CH(Cl)CH₃`?",
        options: [
          "4-bromo-2-chloropentane",
          "2-chloro-4-bromopentane",
          "2-bromo-4-chloropentane",
          "2-bromo-4-chlorobutane",
        ],
        answerIndex: 2,
        hints: [
          "Numbering from either end gives the exact same locant set `{2, 4}` on the 5-carbon pentane chain.",
          "When locant sets tie, give the lower number to the substituent that comes FIRST alphabetically (`bromo` before `chloro`).",
        ],
        explanation:
          "Both numbering directions yield the same locant set `{2, 4}` along the 5-carbon chain (`pentane`), so IUPAC breaks the tie alphabetically by assigning the lower locant (`2`) to `bromo` over `chloro`, giving **2-bromo-4-chloropentane**. Naming it `4-bromo-2-chloropentane` fails to apply the alphabetical tie-breaker, while `2-chloro-4-bromopentane` also violates alphabetical substituent ordering.",
      },
      {
        id: "s3-2-organic-classification-m2-q27",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Split ester at C(=O) | O−R' so R' gives alkyl and R−COO gives alkanoate",
        question: "What is the correct IUPAC name of the fruity-smelling ester `CH₃CH₂CH₂COOCH₂CH₃`?",
        options: [
          "butyl ethanoate",
          "ethyl propanoate",
          "propyl butanoate",
          "ethyl butanoate",
        ],
        answerIndex: 3,
        hints: [
          "Draw a dividing line after the carbonyl carbon: `CH₃CH₂CH₂C(=O) | O−CH₂CH₃`.",
          "Name the `−CH₂CH₃` group on the single-bonded oxygen first (`ethyl`), then count ALL carbons on the acid side including `C=O` (`4` carbons → `butanoate`).",
        ],
        explanation:
          "The alkyl chain bonded to the single-bonded oxygen is `−CH₂CH₃` (**ethyl**), and the acyl chain derived from the carboxylic acid is `CH₃CH₂CH₂COO−` (4 carbons including the carbonyl carbon → **butanoate**), giving **ethyl butanoate**. Writing `butyl ethanoate` reverses the alcohol and acid halves, while `ethyl propanoate` forgets to count the carbonyl carbon.",
      },
      {
        id: "s3-2-organic-classification-m2-q28",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Count carbon atoms bonded directly to the C−Br carbon",
        question: "Which halogenoalkane is classified as a **tertiary (3°) halogenoalkane**?",
        options: [
          "1-bromo-2,2-dimethylpropane",
          "2-bromo-2-methylbutane",
          "2-bromopentane",
          "1-bromobutane",
        ],
        answerIndex: 1,
        hints: [
          "Sketch each structure and locate the exact carbon atom bonded to `−Br`.",
          "A tertiary halogenoalkane has THREE other carbon atoms bonded directly to the `C−Br` carbon.",
        ],
        explanation:
          "In **2-bromo-2-methylbutane** (`CH₃C(Br)(CH₃)CH₂CH₃`), the carbon carrying the bromine atom is bonded directly to three other carbon atoms (two methyl groups and an ethyl group), making it tertiary (3°). A classic trap is `1-bromo-2,2-dimethylpropane` (`(CH₃)₃CCH₂Br`), which is actually primary (1°) because the `−CH₂Br` carbon is bonded to only one carbon atom.",
      },
      {
        id: "s3-2-organic-classification-m2-q29",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Count carbon atoms attached to the α-carbon bearing −OH in each C₅H₁₂O alcohol",
        question: "Which alcohol with molecular formula `C₅H₁₂O` is classified as a **secondary (2°) alcohol**?",
        options: [
          "2,2-dimethylpropan-1-ol",
          "2-methylbutan-2-ol",
          "3-methylbutan-2-ol",
          "3-methylbutan-1-ol",
        ],
        answerIndex: 2,
        hints: [
          "Any `-1-ol` puts `−OH` on a terminal `−CH₂OH` carbon bonded to only one other carbon (primary).",
          "Compare the carbon carrying `−OH` in `2-methylbutan-2-ol` versus `3-methylbutan-2-ol`.",
        ],
        explanation:
          "In **3-methylbutan-2-ol**, `(CH₃)₂CHCH(OH)CH₃`, the carbon carrying the `−OH` group (`C-2`) is bonded to two other carbon atoms (`C-1` and `C-3`) and one hydrogen atom, making it a secondary (2°) alcohol. Both `-1-ol` isomers are primary (1°), whereas `2-methylbutan-2-ol` has three carbons attached to `C-2` and is tertiary (3°).",
      },
      {
        id: "s3-2-organic-classification-m2-q30",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Distinguish position isomers from chain and functional-group isomers",
        question: "Which pair of organic compounds are **position isomers** of one another?",
        options: [
          "pentan-2-one and pentan-3-one",
          "pentanal and pentan-2-one",
          "pentane and 2-methylbutane",
          "butan-1-ol and ethoxyethane",
        ],
        answerIndex: 0,
        hints: [
          "Position isomers share BOTH the exact same carbon skeleton AND the exact same functional group, differing only in where that functional group sits on the chain.",
          "Eliminate any pair that changes the functional group (aldehyde vs ketone, alcohol vs ether) or changes chain branching.",
        ],
        explanation:
          "**Pentan-2-one** and **pentan-3-one** both have the unbranched 5-carbon skeleton and the ketone functional group, differing solely in the position of the `C=O` group (`C-2` vs `C-3`), so they are position isomers. `Pentane` and `2-methylbutane` are chain isomers, while `pentanal`/`pentan-2-one` and `butan-1-ol`/`ethoxyethane` are functional-group isomers.",
      },
      {
        id: "s3-2-organic-classification-m2-q31",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Partition 4 carbons systematically between acyl R−COO and alkyl −R' halves",
        question: "How many **structural isomers** with molecular formula `C₄H₈O₂` belong to the **ester** class?",
        options: ["2", "3", "5", "4"],
        answerIndex: 3,
        hints: [
          "List every partition of 4 carbons between the acid half (`R−COO−`, at least 1 carbon) and the alcohol half (`−R'`, at least 1 carbon): `3+1`, `2+2`, and `1+3`.",
          "Remember that a 3-carbon alcohol alkyl group (`−C₃H₇`) can be attached at `C-1` (`propyl`) OR at `C-2` (`propan-2-yl`)!",
        ],
        explanation:
          "Splitting 4 carbons across `R−COO−R'` gives **4** distinct esters: `methyl propanoate` (`CH₃CH₂COOCH₃`), `ethyl ethanoate` (`CH₃COOCH₂CH₃`), `propyl methanoate` (`HCOOCH₂CH₂CH₃`), and `propan-2-yl methanoate` (`HCOOCH(CH₃)₂`). Answering `3` overlooks the branched propyl group in `HCOOCH(CH₃)₂`, while `2` counts only the two carboxylic acid isomers (`butanoic acid` and `2-methylpropanoic acid`).",
      },
      {
        id: "s3-2-organic-classification-m2-q32",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "homologous-series-iupac",
        strategy: "Compare extent of intermolecular hydrogen bonding at identical molar mass",
        question:
          "Ethanoic acid (`CH₃COOH`, `M = 60.1 g mol⁻¹`, bp `118 °C`) and propan-1-ol (`CH₃CH₂CH₂OH`, `M = 60.1 g mol⁻¹`, bp `97 °C`) have identical molar masses, yet ethanoic acid boils `21 °C` higher. Which explanation best accounts for this difference?",
        options: [
          "Ethanoic acid has much stronger London dispersion forces because it contains two oxygen atoms",
          "Ethanoic acid forms more extensive intermolecular hydrogen bonding, including hydrogen-bonded dimers",
          "Propan-1-ol cannot form hydrogen bonds because its alkyl chain blocks the hydroxyl group completely",
          "Boiling ethanoic acid requires breaking intramolecular C=O covalent bonds in addition to hydrogen bonds",
        ],
        answerIndex: 1,
        hints: [
          "Both molecules have the same molar mass (~60 g mol⁻¹) and both contain an `−OH` group capable of hydrogen bonding.",
          "Consider how the additional `C=O` oxygen in `−COOH` lets two carboxylic acid molecules pair up via two simultaneous hydrogen bonds.",
        ],
        explanation:
          "Although both liquids form hydrogen bonds and have identical molar mass, each ethanoic acid molecule has both a strongly polarized `−OH` donor and a `C=O` lone-pair acceptor, enabling **more extensive intermolecular hydrogen bonding (including stable hydrogen-bonded dimers)** that requires more thermal energy to overcome. Boiling never breaks intramolecular `C=O` covalent bonds.",
      },
      {
        id: "s3-2-organic-classification-m2-q33",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "homologous-series-iupac",
        strategy: "Link increasing chain length in a homologous series to stronger London dispersion forces",
        question:
          "Which statement correctly describes and explains the trend in boiling points along the straight-chain alkane homologous series from methane (`CH₄`) to hexane (`C₆H₁₄`)?",
        options: [
          "Boiling point decreases because longer hydrocarbon chains become more flexible and easier to separate",
          "Boiling point increases because longer chains form progressively stronger intramolecular C−C covalent bonds",
          "Boiling point increases because larger electron clouds and greater surface area strengthen London dispersion forces",
          "Boiling point remains nearly constant because all alkanes are non-polar and share the same functional group",
        ],
        answerIndex: 2,
        hints: [
          "Alkanes are non-polar, so the only intermolecular forces between alkane molecules are London dispersion forces.",
          "Remember that boiling overcomes forces BETWEEN molecules, never covalent bonds inside molecules.",
        ],
        explanation:
          "Along the alkane series from `CH₄` to `C₆H₁₄`, each additional `−CH₂−` unit increases total electron count (polarizability) and molecular surface contact area, strengthening **intermolecular London dispersion forces** and steadily raising the boiling point. Claiming that boiling breaks intramolecular `C−C` covalent bonds is a classic misconception.",
      },
      {
        id: "s3-2-organic-classification-m2-q34",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Assign C-1 to −COOH and include it in the parent chain length",
        question: "What is the correct IUPAC name of the branched carboxylic acid `CH₃CH(CH₃)CH(CH₃)COOH`?",
        options: [
          "2,3-dimethylpropanoic acid",
          "1,2-dimethylbutanoic acid",
          "3,4-dimethylbutanoic acid",
          "2,3-dimethylbutanoic acid",
        ],
        answerIndex: 3,
        hints: [
          "The carboxyl carbon (`−COOH`) is always **C-1** and counts toward the parent chain length.",
          "Count all carbons along the longest chain starting at `−COOH` (`4` carbons → `butanoic acid`) and locate the two methyl branches.",
        ],
        explanation:
          "Numbering from the carboxyl carbon (`C-1`) gives a 4-carbon parent chain (`butanoic acid`) with methyl branches on `C-2` and `C-3`, yielding **2,3-dimethylbutanoic acid**. Naming it `2,3-dimethylpropanoic acid` forgets to include the `−COOH` carbon in the parent chain, while `1,2-dimethylbutanoic acid` wrongly starts numbering at the α-carbon.",
      },
      {
        id: "s3-2-organic-classification-m2-q35",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Name secondary amines with the longer alkyl chain as parent and N-prefix for the shorter group",
        question: "What is the correct IUPAC name of the secondary amine `CH₃CH₂NHCH₃`?",
        options: [
          "N-methylethanamine",
          "N-ethylmethanamine",
          "propan-2-amine",
          "N,N-dimethylethanamine",
        ],
        answerIndex: 0,
        hints: [
          "Choose the LONGER carbon chain attached to nitrogen (`CH₃CH₂−`, 2 carbons) as the parent `-amine`.",
          "Name the shorter alkyl group attached directly to nitrogen (`−CH₃`) with the locant `N-`.",
        ],
        explanation:
          "In `CH₃CH₂NHCH₃`, the longer chain bonded to nitrogen is two carbons (`ethanamine`) and the shorter substituent attached directly to nitrogen is methyl (`N-methyl`), giving **N-methylethanamine**. Choosing the shorter methyl chain as parent wrongly gives `N-ethylmethanamine`, while `propan-2-amine` is a primary amine isomer (`(CH₃)₂CHNH₂`).",
      },
      {
        id: "s3-2-organic-classification-m2-q36",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Recognize −CONH− as a single amide linkage rather than separate ketone and amine groups",
        question:
          "A student inspects the condensed structural formula `CH₃CH₂CONHCH₃` and claims it contains both a ketone group and an amine group. Which functional group is actually present in `CH₃CH₂CONHCH₃`?",
        options: [
          "An ester functional group",
          "An amido (amide) functional group",
          "A nitrile functional group",
          "A carboxyl functional group",
        ],
        answerIndex: 1,
        hints: [
          "Look at whether `C=O` and `−NH−` are separated by carbons or bonded DIRECTLY to each other (`−C(=O)−NH−`).",
          "Consult the IB functional-group table: a carbonyl bonded directly to nitrogen forms one single functional group.",
        ],
        explanation:
          "Because the carbonyl carbon is bonded directly to the nitrogen atom (`−C(=O)−NH−`), these atoms form a single **amido (amide)** functional group (`N-methylpropanamide`), NOT an independent ketone plus amine. Direct attachment strongly alters bonding and reactivity compared with isolated `C=O` and `−NH−` groups, while esters contain `−COO−` and nitriles contain `−C≡N`.",
      },
      {
        id: "s3-2-organic-classification-m2-q37",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "homologous-series-iupac",
        strategy: "Distinguish self-hydrogen-bonding from hydrogen-bond accepting with water",
        question:
          "Propanone (`CH₃COCH₃`) cannot form hydrogen bonds between its own molecules, yet it is completely miscible with water at `298 K`. What intermolecular interaction explains its high water solubility?",
        options: [
          "Propanone ionizes completely in water to form hydrated propanonate anions and H₃O⁺ ions",
          "Propanone forms covalent O−C bonds with water molecules, creating a miscible solution",
          "Propanone's two methyl groups form strong London dispersion forces with polar water molecules",
          "A lone pair on propanone's carbonyl oxygen accepts hydrogen bonds from the δ+ H atoms of water",
        ],
        answerIndex: 3,
        hints: [
          "Pure propanone lacks an `O−H` bond, so it cannot DONATE a hydrogen bond — but what does its carbonyl oxygen possess?",
          "Water molecules provide strongly polarized `δ+ H` atoms (`O−H`) that can interact with lone pairs on oxygen.",
        ],
        explanation:
          "Although propanone has no `O−H` bond and cannot hydrogen-bond to itself, the **lone pairs on its electronegative carbonyl oxygen accept hydrogen bonds** from the `δ+ H` atoms of surrounding water molecules, and its short methyl chains cause minimal disruption to water's hydrogen-bond network. Propanone is a neutral covalent molecule that does not ionize or form covalent bonds with water.",
      },
      {
        id: "s3-2-organic-classification-m2-q38",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Count primary, secondary, and tertiary amine structural isomers separately",
        question:
          "How many **structural isomers** exist for saturated acyclic amines with molecular formula `C₃H₉N` (counting primary, secondary, and tertiary amines together)?",
        options: ["2", "3", "4", "5"],
        answerIndex: 2,
        hints: [
          "Split by amine class: primary `R−NH₂` (3-carbon alkyl chains), secondary `R−NH−R'` (2 + 1 carbons), and tertiary `R₃N` (1 + 1 + 1 carbons).",
          "Count how many distinct 3-carbon primary amines exist (`propan-1-amine` and `propan-2-amine`), then add the secondary and tertiary isomers.",
        ],
        explanation:
          "There are **4** structural isomers of `C₃H₉N`: two primary amines (`propan-1-amine`, `CH₃CH₂CH₂NH₂`, and `propan-2-amine`, `(CH₃)₂CHNH₂`), one secondary amine (`N-methylethanamine`, `CH₃CH₂NHCH₃`), and one tertiary amine (`N,N-dimethylmethanamine`, `(CH₃)₃N`). Answering `3` typically misses `propan-2-amine` or overlooks the tertiary amine.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M3 — HL Stereoisomerism, High-Res ¹H NMR & Combined Elucidation
  // answerIndex spread: [3, 4, 4, 4]
  // ===========================================================================
  {
    id: "s3-2-organic-classification-m3",
    title: "Paper M3 · Stereoisomerism, ¹H NMR & Combined Analysis [HL]",
    level: "HL",
    questions: [
      {
        id: "s3-2-organic-classification-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "CIP priority by atomic number Z, then second-shell tie-break",
        question:
          "According to the Cahn–Ingold–Prelog (CIP) priority rules, which sequence ranks these four substituents from **highest** to **lowest** priority?",
        options: [
          "`−Br` > `−CHO` > `−CH₂OH` > `−OH`",
          "`−Br` > `−OH` > `−CHO` > `−CH₂OH`",
          "`−CHO` > `−Br` > `−CH₂OH` > `−OH`",
          "`−Br` > `−OH` > `−CH₂OH` > `−CHO`",
        ],
        answerIndex: 1,
        hints: [
          "First compare the **atomic number (`Z`)** of the single atom directly attached to the stereocentre: `Br (35) > O (8) > C (6)`.",
          "Break the tie between `−CHO` and `−CH₂OH`: double-bonded `C=O` counts as bonded to `(O, O, H)`, whereas `−CH₂OH` is bonded to `(O, H, H)`.",
        ],
        explanation:
          "Directly bonded atoms give `Br (Z=35) > O (Z=8) > C (Z=6)`, so `−Br` is #1 and `−OH` is #2 (even though `−CHO` has higher molar mass!). Between the two carbon groups, `−CHO` connects to `(O, O, H)` while `−CH₂OH` connects to `(O, H, H)`, so `−CHO` outranks `−CH₂OH`.",
      },
      {
        id: "s3-2-organic-classification-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Never equate cis with (Z) without checking atomic numbers",
        question:
          "In a stereoisomer of `2-bromobut-2-ene` (`CH₃C(Br)=CHCH₃`), the two `−CH₃` groups lie on the **same side** of the `C=C` double bond. What is the correct IUPAC stereochemical designation?",
        options: [
          "`(Z)-2-bromobut-2-ene`, because both methyl groups are cis.",
          "`(Z)-2-bromobut-2-ene`, because Br and H lie on the same side.",
          "`(E)-2-bromobut-2-ene`, because both methyl groups are trans.",
          "`(E)-2-bromobut-2-ene`, because priority-1 Br and CH₃ lie opposite.",
        ],
        answerIndex: 3,
        hints: [
          "Rank C-2's substituents: `−Br (Z = 35)` vs `−CH₃ (C, Z = 6)` → **`−Br` is priority 1**.",
          "Rank C-3's substituents: `−CH₃ (C, Z = 6)` vs `−H (Z = 1)` → **`−CH₃` is priority 1**. If the two `−CH₃` groups are on the same side, where are priority-1 `−Br` and priority-1 `−CH₃`?",
        ],
        explanation:
          "On C-2, `−Br` outranks `−CH₃`; on C-3, `−CH₃` outranks `−H`. When the two methyl groups sit on the same side, priority-1 `−Br` (on C-2) and priority-1 `−CH₃` (on C-3) sit on **opposite sides** of the double bond → **`(E)-2-bromobut-2-ene`**!",
      },
      {
        id: "s3-2-organic-classification-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Check for an sp³ carbon with 4 distinct groups",
        question: "Which alcohol exhibits **optical isomerism** (contains a chiral carbon)?",
        options: ["Propan-2-ol", "Pentan-3-ol", "Butan-2-ol", "2-methylpropan-2-ol"],
        answerIndex: 2,
        hints: [
          "Check the four groups attached to the carbon bearing `−OH` in each molecule.",
          "In `pentan-3-ol` (`CH₃CH₂CH(OH)CH₂CH₃`), both alkyl chains attached to C-3 are identical ethyl groups!",
        ],
        explanation:
          "In **butan-2-ol** (`CH₃−C*H(OH)−CH₂CH₃`), C-2 is bonded to four different groups: `−H`, `−OH`, `−CH₃`, and `−CH₂CH₃`. Propan-2-ol (two `−CH₃`), pentan-3-ol (two `−C₂H₅`), and 2-methylpropan-2-ol (three `−CH₃`) each have identical groups on their α-carbon.",
      },
      {
        id: "s3-2-organic-classification-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Inspect every sp³ carbon with ≤1 H for 4 distinct groups",
        question: "How many **chiral carbon atoms** are present in one molecule of `2,3-dichloropentane` (`CH₃CH(Cl)CH(Cl)CH₂CH₃`)?",
        options: ["2 chiral carbons", "1 chiral carbon", "3 chiral carbons", "0 chiral carbons"],
        answerIndex: 0,
        hints: [
          "Cross out C-1 (`CH₃`), C-4 (`CH₂`), and C-5 (`CH₃`) immediately—each carries ≥2 identical H atoms.",
          "Check C-2 (`−H, −Cl, −CH₃, −CH(Cl)C₂H₅`) and C-3 (`−H, −Cl, −C₂H₅, −CH(Cl)CH₃`).",
        ],
        explanation:
          "Both **C-2** and **C-3** are bonded to four distinct atoms/groups, giving **2 chiral carbons** (and since the ends `−CH₃` and `−C₂H₅` differ, there is no meso symmetry, yielding `2² = 4` optical stereoisomers).",
      },
      {
        id: "s3-2-organic-classification-m3-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Cancellation of opposite optical rotations in a racemate",
        question: "Why is a **racemic mixture** of lactic acid optically inactive when tested in a polarimeter?",
        options: [
          "Lactic acid molecules lose their chiral centre when dissolved in water.",
          "Equal amounts of both enantiomers rotate plane-polarized light equally in opposite directions.",
          "The two enantiomers react with each other to form an achiral symmetrical dimer.",
          "Plane-polarized light cannot pass through mixtures containing two stereoisomers.",
        ],
        answerIndex: 1,
        hints: [
          "Recall the definition of a racemic mixture: an equimolar (`50 : 50`) mixture of `(+)` and `(−)` enantiomers.",
          "What is the net rotation when half the molecules rotate light by `+θ` and the other half rotate it by `−θ`?",
        ],
        explanation:
          "In a `50 : 50` racemic mixture, the clockwise (`+`) rotation caused by one enantiomer is exactly cancelled by the equal anticlockwise (`−`) rotation of the other enantiomer, resulting in **zero net optical rotation**.",
      },
      {
        id: "s3-2-organic-classification-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Enantiomers (identical physical) vs Diastereomers (different physical)",
        question: "Which statement accurately contrasts **enantiomers** with **diastereomers**?",
        options: [
          "Enantiomers have different boiling points, whereas diastereomers have identical boiling points.",
          "Both enantiomers and diastereomers are non-superimposable mirror images of each other.",
          "Diastereomers are non-mirror-image stereoisomers that possess different physical properties.",
          "Enantiomers have different IR spectra, whereas diastereomers share identical IR spectra.",
        ],
        answerIndex: 2,
        hints: [
          "Remember that cis/trans isomers (like *cis*-but-2-ene and *trans*-but-2-ene) are examples of diastereomers—do they have identical or different boiling points?",
          "Enantiomers have identical bond distances and identical dipole moments, so their melting points, boiling points, and IR spectra are identical.",
        ],
        explanation:
          "**Diastereomers** are stereoisomers that are **not mirror images** (such as E/Z isomers or partially inverted multi-chiral compounds) and have **different physical properties** (melting point, boiling point, solubility). **Enantiomers** are mirror images with identical physical properties.",
      },
      {
        id: "s3-2-organic-classification-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Multiply independent E/Z and chiral-centre possibilities (2^(n+m))",
        question:
          "How many **configurational stereoisomers** exist in total for `hex-4-en-3-ol` (`CH₃CH=CHCH(OH)CH₂CH₃`)?",
        options: ["2 stereoisomers", "3 stereoisomers", "6 stereoisomers", "4 stereoisomers"],
        answerIndex: 3,
        hints: [
          "Check C4=C5 for E/Z isomerism: C-5 has `(H, CH₃)` and C-4 has `(H, CH(OH)C₂H₅)` → 2 options (`E` or `Z`).",
          "Check C-3 for chirality: C-3 has `(H, OH, C₂H₅, CH=CHCH₃)` → 2 options (`+` or `−`). Multiply the independent choices!",
        ],
        explanation:
          "`hex-4-en-3-ol` contains one E/Z double bond (`m = 1`) and one chiral carbon (`n = 1`), with no internal symmetry: total stereoisomers = `2^(1+1) = 4` (`(E,+), (E,−), (Z,+), (Z,−)`).",
      },
      {
        id: "s3-2-organic-classification-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Count proton environments and splitting in tert-butyl alcohol",
        question:
          "Which ¹H NMR spectrum is predicted for **2-methylpropan-2-ol**, `(CH₃)₃COH`?",
        options: [
          "Two signals: a 9H doublet and a 1H multiplet.",
          "Two signals: a 9H singlet and a 1H singlet.",
          "Four signals: three 3H singlets and one 1H singlet.",
          "Three signals: a 6H singlet, a 3H singlet, and a 1H singlet.",
        ],
        answerIndex: 1,
        hints: [
          "All three `−CH₃` groups are attached to the exact same central carbon — how many environments do those 9 protons form?",
          "Are there any protons on the central quaternary carbon adjacent to the `−CH₃` groups?",
        ],
        explanation:
          "All nine methyl protons are chemically equivalent and have zero H atoms on the adjacent quaternary carbon → a **9H singlet**. The `−OH` proton forms a separate **1H singlet** (ratio `9 : 1`).",
      },
      {
        id: "s3-2-organic-classification-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Recognize the isopropyl 6H doublet + 1H septet motif",
        question: "What ¹H NMR splitting pattern is observed for **2-chloropropane**, `(CH₃)₂CHCl`?",
        options: [
          "A 6H singlet and a 1H singlet",
          "A 6H triplet and a 1H quartet",
          "A 3H triplet, a 2H quartet, and a 2H triplet",
          "A 6H doublet and a 1H septet",
        ],
        answerIndex: 3,
        hints: [
          "The two `−CH₃` groups are symmetric (6 equivalent H) and sit next to `1` methine proton (`−CHCl−`).",
          "The single `−CHCl−` proton sits next to `6` equivalent methyl protons → apply `n + 1` to both environments!",
        ],
        explanation:
          "In `(CH₃)₂CHCl`, the 6 equivalent methyl protons see `n = 1` adjacent proton → **6H doublet**; the 1 methine proton sees `n = 6` adjacent protons → **1H septet** (the classic isopropyl signature).",
      },
      {
        id: "s3-2-organic-classification-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Equivalent protons never split each other",
        question:
          "Why does high-resolution ¹H NMR of `1,2-dichloroethane` (`ClCH₂−CH₂Cl`) show only a **single unsplit singlet** instead of a triplet?",
        options: [
          "Chlorine atoms absorb radio waves and suppress all spin–spin coupling.",
          "Rapid chlorine exchange averages the two `CH₂` carbons on the NMR timescale.",
          "All four protons are chemically equivalent, and equivalent protons do not split each other.",
          "Spin–spin splitting occurs only when protons are separated by four or more bonds.",
        ],
        answerIndex: 2,
        hints: [
          "Check the molecular symmetry of `ClCH₂−CH₂Cl`: are the two `−CH₂Cl` groups chemically different or identical?",
          "Recall the exact wording of the `n + 1` rule: `n` counts chemically **non-equivalent** adjacent protons.",
        ],
        explanation:
          "By symmetry, both `−CH₂Cl` groups in `1,2-dichloroethane` have the exact same chemical environment; chemically **equivalent protons do not split one another**, yielding a single 4H singlet.",
      },
      {
        id: "s3-2-organic-classification-m3-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Compare deshielding across propanal environments",
        question:
          "In the ¹H NMR spectrum of propanal (`CH₃CH₂CHO`), which proton environment resonates at the **highest chemical shift (`δ`, furthest downfield)**?",
        options: [
          "The aldehyde proton `−CHO` bonded directly to the carbonyl carbon",
          "The methylene protons `−CH₂−` adjacent to the carbonyl group",
          "The terminal methyl protons `−CH₃` furthest from the carbonyl group",
          "The twelve equivalent methyl protons of the TMS internal standard",
        ],
        answerIndex: 0,
        hints: [
          "Higher `δ` (downfield/left) corresponds to the most **deshielded** proton.",
          "Check IB Data Booklet chemical shifts: aldehyde `R−CHO` sits near `9.4–10.0 ppm`.",
        ],
        explanation:
          "The aldehyde **`−CHO`** proton is directly bonded to the electron-withdrawing carbonyl carbon (plus anisotropic magnetic deshielding from the `C=O` π bond), placing it far downfield at **`9.4–10.0 ppm`**.",
      },
      {
        id: "s3-2-organic-classification-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Locate the 3.7–4.8 ppm −O−CHₙ ester anchor peak",
        question:
          "An ester of molecular formula `C₄H₈O₂` produces three ¹H NMR signals: `δ = 3.7 ppm` (3H singlet), `δ = 2.3 ppm` (2H quartet), and `δ = 1.15 ppm` (3H triplet). Which ester is it?",
        options: [
          "Ethyl ethanoate, `CH₃COOCH₂CH₃`",
          "Propyl methanoate, `HCOOCH₂CH₂CH₃`",
          "Propan-2-yl methanoate, `HCOOCH(CH₃)₂`",
          "Methyl propanoate, `CH₃CH₂COOCH₃`",
        ],
        answerIndex: 3,
        hints: [
          "Which protons are bonded to the carbon directly attached to the single-bonded ester oxygen (`−O−`)? Those sit furthest downfield (`3.7–4.8 ppm`).",
          "Here the **`3H singlet`** sits at `3.7 ppm` (`−O−CH₃`), while the `2H quartet` sits at `2.3 ppm` (`−CH₂−C=O`).",
        ],
        explanation:
          "The **3H singlet at `3.7 ppm`** proves a `−O−CH₃` (methyl ester) group, while the **2H quartet at `2.3 ppm` + 3H triplet at `1.15 ppm`** proves a `CH₃CH₂−C(=O)−` propanoate chain → **methyl propanoate**. In ethyl ethanoate, the 2H quartet would sit downfield at `4.1 ppm` and the 3H singlet at `2.0 ppm`.",
      },
      {
        id: "s3-2-organic-classification-m3-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Combine MS + IR + single-peak ¹H NMR symmetry",
        question:
          "Compound **Z** (`M⁺ = 58`; `C = 12, H = 1, O = 16`) has formula `C₃H₆O`, a strong sharp IR absorption at `1715 cm⁻¹` (no `O−H`), and a ¹H NMR spectrum containing **only one singlet** at `δ = 2.1 ppm`. What is **Z**?",
        options: [
          "Propanal, `CH₃CH₂CHO`",
          "Propanone, `CH₃COCH₃`",
          "Prop-2-en-1-ol, `CH₂=CHCH₂OH`",
          "Methoxyethene, `CH₃OCH=CH₂`",
        ],
        answerIndex: 1,
        hints: [
          "Sharp `1715 cm⁻¹` with no `O−H` narrows `C₃H₆O` to propanal or propanone.",
          "Only ONE ¹H NMR signal requires **all 6 protons to be chemically equivalent**!",
        ],
        explanation:
          "**Propanone** (`CH₃COCH₃`) has a sharp `C=O` stretch (`1715 cm⁻¹`) and complete mirror symmetry so all 6 protons resonate as a **single singlet at `2.1 ppm`**. Propanal would show 3 signals including an aldehyde signal near `9.8 ppm`.",
      },
      {
        id: "s3-2-organic-classification-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Combine acid IR signature with isopropyl ¹H NMR splitting",
        question:
          "An unknown compound (`C₄H₈O₂`, `M⁺ = 88`) shows a sharp IR peak at `1710 cm⁻¹` and a very broad band from `2500–3000 cm⁻¹`. Its ¹H NMR shows three signals: `11.6 ppm` (1H broad singlet), `2.6 ppm` (1H septet), and `1.2 ppm` (6H doublet). Identify the compound.",
        options: [
          "Butanoic acid, `CH₃CH₂CH₂COOH`",
          "Propan-2-yl methanoate, `HCOOCH(CH₃)₂`",
          "2-methylpropanoic acid, `(CH₃)₂CHCOOH`",
          "2-methylpropanal, `(CH₃)₂CHCHO`",
        ],
        answerIndex: 2,
        hints: [
          "Both the very broad `2500–3000 cm⁻¹` IR band AND the `11.6 ppm` 1H broad singlet prove a **carboxylic acid (`−COOH`)**.",
          "Between `butanoic acid` and `2-methylpropanoic acid`, which one has an isopropyl group (`6H doublet + 1H septet`)?",
        ],
        explanation:
          "IR (`1710 cm⁻¹` + very broad `2500–3000 cm⁻¹`) and ¹H NMR (`11.6 ppm` 1H broad singlet) confirm a carboxylic acid, while the **6H doublet (`1.2 ppm`) + 1H septet (`2.6 ppm`)** uniquely proves an isopropyl chain → **`(CH₃)₂CHCOOH` (2-methylpropanoic acid)**. Straight-chain butanoic acid would give 4 NMR signals (3H triplet, 2H sextet, 2H triplet, 1H singlet).",
      },
      {
        id: "s3-2-organic-classification-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Full combined IHD + MS + IR + ¹H NMR aromatic deduction",
        question:
          "Compound **Q** (`C₈H₈O`, `M⁺ = 120`; `C = 12, H = 1, O = 16`) shows major MS peaks at `m/z = 105` and `m/z = 77`, a sharp IR peak at `1690 cm⁻¹` (no `O−H`), and ¹H NMR signals at `7.4–8.0 ppm` (5H multiplet) and `2.6 ppm` (3H singlet). Deduce the structure of **Q**.",
        options: [
          "Phenylethanone, `C₆H₅COCH₃`",
          "Phenylethanal, `C₆H₅CH₂CHO`",
          "4-methylbenzaldehyde, `CH₃C₆H₄CHO`",
          "Ethenyloxybenzene, `C₆H₅OCH=CH₂`",
        ],
        answerIndex: 0,
        hints: [
          "`IHD = (16 + 2 − 8)/2 = 5`, matching a benzene ring (`4`, confirmed by `m/z = 77` `C₆H₅⁺` and 5H at `7.4–8.0 ppm`) + one `C=O` (`1`, `1690 cm⁻¹`).",
          "A **5H** aromatic signal proves a **monosubstituted** benzene ring (`C₆H₅−`), while `120 − 105 = 15` (`CH₃•` loss) and a **3H singlet at `2.6 ppm`** prove `−COCH₃`!",
        ],
        explanation:
          "**Phenylethanone (`C₆H₅COCH₃`)** matches every datum: `IHD = 5` (benzene + `C=O`), monosubstituted ring (5H at `7.4–8.0 ppm`, `m/z = 77` `C₆H₅⁺`), ketone `C=O` (`1690 cm⁻¹`, no aldehyde proton at `9.5–10 ppm`), and `−COCH₃` (3H singlet at `2.6 ppm`, loss of `CH₃• = 15` giving `C₆H₅CO⁺` at `m/z = 105`).",
      },
      {
        id: "s3-2-organic-classification-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Check every sp³ carbon for four distinct attached groups",
        question: "Which carboxylic acid exhibits **optical isomerism**?",
        options: [
          "2-methylbutanoic acid, `CH₃CH₂CH(CH₃)COOH`",
          "3-methylbutanoic acid, `(CH₃)₂CHCH₂COOH`",
          "2-methylpropanoic acid, `(CH₃)₂CHCOOH`",
          "2,2-dimethylpropanoic acid, `(CH₃)₃CCOOH`",
        ],
        answerIndex: 0,
        hints: [
          "Check the four groups bonded to the branched `CH` carbon in each molecule.",
          "Any carbon bonded to two or three identical `−CH₃` groups cannot be a chiral centre.",
        ],
        explanation:
          "In **2-methylbutanoic acid** (`CH₃CH₂C*H(CH₃)COOH`), C-2 is bonded to four distinct groups: `−H`, `−CH₃`, `−CH₂CH₃`, and `−COOH`, making it chiral. Students often pick `3-methylbutanoic acid` or `2-methylpropanoic acid` because they are branched, overlooking that their branched carbons carry two identical `−CH₃` groups.",
      },
      {
        id: "s3-2-organic-classification-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Match n adjacent equivalent protons to the (n + 1) row of Pascal's triangle",
        question:
          "What relative sub-peak intensity ratio is predicted by Pascal's triangle for the single **`−CH−`** proton signal in the high-resolution ¹H NMR spectrum of `2-iodopropane`, `(CH₃)₂CHI`?",
        options: [
          "`1 : 3 : 3 : 1`",
          "`1 : 4 : 6 : 4 : 1`",
          "`1 : 6 : 15 : 20 : 15 : 6 : 1`",
          "`1 : 5 : 10 : 10 : 5 : 1`",
        ],
        answerIndex: 2,
        hints: [
          "Count all equivalent protons on the carbons directly adjacent to the `−CHI−` carbon (`two −CH₃ groups → n = 6`).",
          "A signal with `n = 6` neighbours splits into `n + 1 = 7` lines (a septet).",
        ],
        explanation:
          "In `(CH₃)₂CHI`, the methine proton has `n = 6` adjacent equivalent methyl protons, splitting into a **7-line septet** with Pascal's triangle intensity ratio **`1 : 6 : 15 : 20 : 15 : 6 : 1`**. Counting only one methyl group (`n = 3`) is a classic mistake that wrongly predicts a quartet (`1 : 3 : 3 : 1`).",
      },
      {
        id: "s3-2-organic-classification-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Use D₂O shake test to identify exchangeable −OH protons",
        question:
          "A sample of `butan-1-ol` (`CH₃CH₂CH₂CH₂OH`) is shaken with `D₂O` (`²H₂O`) before re-recording its ¹H NMR spectrum. Which change is observed?",
        options: [
          "All four signals shift downfield by 2.0 ppm due to hydrogen bonding.",
          "The broad 1H `−OH` singlet disappears because `¹H` exchanges rapidly for `²H`.",
          "The `−CH₂−OH` triplet splits into a quartet as deuterium couples to carbon.",
          "The `−CH₃` triplet vanishes because `D₂O` reacts with terminal methyl groups.",
        ],
        answerIndex: 1,
        hints: [
          "Which proton in `CH₃CH₂CH₂CH₂OH` is acidic/labile enough to exchange rapidly with water (`D₂O`)?",
          "Deuterium (`²H`) does not resonate in the ¹H NMR frequency window.",
        ],
        explanation:
          "Shaking with **`D₂O`** rapidly replaces the labile alcohol proton (`R−OH + D₂O ⇌ R−OD + HOD`), causing the **broad 1H `−OH` singlet to disappear** from the ¹H NMR spectrum because `²H` is invisible in ¹H NMR. Non-labile `C−H` protons do not exchange with `D₂O`, ruling out changes to the alkyl peaks.",
      },
      {
        id: "s3-2-organic-classification-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Use the 3.7–4.8 ppm −O−CH₂− anchor and splitting to assign ester orientation",
        question:
          "An ester of molecular formula `C₅H₁₀O₂` shows four ¹H NMR signals: `δ = 4.05 ppm` (2H triplet), `δ = 2.05 ppm` (3H singlet), `δ = 1.65 ppm` (2H sextet), and `δ = 0.95 ppm` (3H triplet). Which ester is it?",
        options: [
          "Propyl ethanoate, `CH₃COOCH₂CH₂CH₃`",
          "Methyl butanoate, `CH₃CH₂CH₂COOCH₃`",
          "Ethyl propanoate, `CH₃CH₂COOCH₂CH₃`",
          "Propan-2-yl ethanoate, `CH₃COOCH(CH₃)₂`",
        ],
        answerIndex: 0,
        hints: [
          "Look at which group sits downfield in the `3.7–4.8 ppm` (`−O−CHₙ`) ester region: it is a **2H triplet** (`−O−CH₂−CH₂−`), NOT a 3H singlet!",
          "The **3H singlet at `2.05 ppm`** confirms a `CH₃−C(=O)−` ethanoate acyl group.",
        ],
        explanation:
          "The **2H triplet at `4.05 ppm`**, **2H sextet at `1.65 ppm`**, and **3H triplet at `0.95 ppm`** establish a propyl chain attached to the single-bonded ester oxygen (`−O−CH₂CH₂CH₃`), while the **3H singlet at `2.05 ppm`** establishes `CH₃−C(=O)−` → **propyl ethanoate**. Choosing `methyl butanoate` is the classic ester-orientation trap—its 3H singlet would sit downfield at `~3.7 ppm` and its 2H triplet upfield at `~2.3 ppm`.",
      },
      {
        id: "s3-2-organic-classification-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Cancel equal opposing enantiomer fractions before calculating net rotation",
        question:
          "Under standard polarimeter conditions, pure `(+)-butan-2-ol` rotates plane-polarized light by `+13.5°`. What net optical rotation is observed for a mixture containing `75%` `(+)-butan-2-ol` and `25%` `(−)-butan-2-ol` under identical conditions?",
        options: [
          "`+10.1°`",
          "`0.0°`",
          "`+3.4°`",
          "`+6.75°`",
        ],
        answerIndex: 3,
        hints: [
          "Remember that `(−)-butan-2-ol` rotates light by `−13.5°`, actively cancelling an equal fraction of `(+)-butan-2-ol`!",
          "Pair `25% (+)` with `25% (−)` (`50%` racemic portion → `0°`), then find the rotation of the remaining `50%` excess of `(+)`.",
        ],
        explanation:
          "The `25%` of `(−)-butan-2-ol` cancels `25%` of `(+)-butan-2-ol` (forming a `50%` optically inactive racemic portion), leaving a `50%` excess of `(+)-butan-2-ol`: `0.75(+13.5°) + 0.25(−13.5°) = 0.50 × (+13.5°) = +6.75°`. Simply taking `75%` of `+13.5°` (`+10.1°`) is a classic mistake that forgets the opposite rotation of the `(−)` enantiomer.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M4 — Formulas, IUPAC Nomenclature & Structural Isomerism Mastery [SL]
  // answerIndex spread: [5, 5, 5, 5]
  // ===========================================================================
  {
    id: "s3-2-organic-classification-m4",
    title: "MCQ Paper 4 · Formulas, IUPAC & Isomerism Mastery [SL]",
    level: "SL",
    questions: [
      {
        id: "s3-2-organic-classification-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Divide molecular subscripts by their greatest common divisor",
        question:
          "Which organic compound has the empirical formula `CH₂O` while its molecular formula is different from `CH₂O`?",
        options: [
          "Methanal, `HCHO`",
          "Ethanoic acid, `CH₃COOH`",
          "Ethanol, `CH₃CH₂OH`",
          "Propanone, `CH₃COCH₃`",
        ],
        answerIndex: 1,
        hints: [
          "Write the molecular formula (`CₓHᵧO_z`) of each compound first.",
          "Simplify the subscripts to the lowest whole-number ratio and check that it actually simplifies (meaning molecular ≠ empirical).",
        ],
        explanation:
          "**Ethanoic acid** (`CH₃COOH`) has molecular formula `C₂H₄O₂`, which simplifies by dividing by 2 to empirical formula **`CH₂O`**. `Methanal` (`CH₂O`) is a classic trap because its empirical and molecular formulas are identical, while ethanol (`C₂H₆O`) and propanone (`C₃H₆O`) do not reduce to `CH₂O`.",
      },
      {
        id: "s3-2-organic-classification-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Match general formula CₙH₂ₙO₂ to saturated mono-functional families",
        question:
          "Which pair of homologous series shares the general formula `CₙH₂ₙO₂` for acyclic saturated compounds with one functional group?",
        options: [
          "Aldehydes and ketones",
          "Alcohols and ethers",
          "Alkenes and cycloalkanes",
          "Carboxylic acids and esters",
        ],
        answerIndex: 3,
        hints: [
          "Check the number of oxygen atoms (`O₂`) and the degree of unsaturation (`IHD = 1` for `CₙH₂ₙO₂`).",
          "Test `n = 2` (`C₂H₄O₂`): ethanoic acid (`CH₃COOH`) and methyl methanoate (`HCOOCH₃`).",
        ],
        explanation:
          "Both **carboxylic acids** (`R−COOH`) and **esters** (`R−COO−R'`) contain two oxygen atoms and one `C=O` double bond (`IHD = 1`), giving the shared general formula **`CₙH₂ₙO₂`**. Aldehydes/ketones have only one oxygen (`CₙH₂ₙO`), and alcohols/ethers follow `CₙH₂ₙ₊₂O`.",
      },
      {
        id: "s3-2-organic-classification-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Verify identical functional group AND successive −CH₂− increments",
        question:
          "Which sequence of condensed formulas represents four consecutive members of the **same** homologous series?",
        options: [
          "`HCHO`, `CH₃CHO`, `CH₃CH₂CHO`, `CH₃CH₂CH₂CHO`",
          "`CH₃OH`, `CH₃CHO`, `CH₃COOH`, `CH₃COOCH₃`",
          "`CH₃CH₂OH`, `CH₃OCH₃`, `CH₃CH₂CH₂OH`, `CH₃OCH₂CH₃`",
          "`CH₃CH₃`, `CH₂=CH₂`, `HC≡CH`, `C₆H₆`",
        ],
        answerIndex: 0,
        hints: [
          "Every member in a homologous series must share the **same functional group** AND increase by exactly one `−CH₂−` unit each step.",
          "Check which list keeps the exact same functional group (`−CHO`) throughout from C1 to C4.",
        ],
        explanation:
          "**`HCHO`, `CH₃CHO`, `CH₃CH₂CHO`, `CH₃CH₂CH₂CHO`** are methanal, ethanal, propanal, and butanal—four consecutive aldehydes differing by `−CH₂−` each step. The trap sequence `CH₃OH → CH₃CHO → CH₃COOH → CH₃COOCH₃` changes the functional group at every step rather than extending the carbon chain.",
      },
      {
        id: "s3-2-organic-classification-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Distinguish official IB functional group names from compound classes",
        question:
          "A compound has the condensed formula `C₆H₅CH₂Br`. Which pair states the official IB **functional group names** present in this molecule?",
        options: [
          "Arene and halogenoalkane",
          "Alkene and halogeno",
          "Phenyl and halogeno (bromo)",
          "Benzene ring and bromide ion",
        ],
        answerIndex: 2,
        hints: [
          "Remember IB strictly separates the *compound class* (e.g. arene, halogenoalkane) from the *functional group* name.",
          "Check the IB table: `−C₆H₅` is named **phenyl**, and `−Br` is named **halogeno** (specifically bromo).",
        ],
        explanation:
          "In IB nomenclature, `−C₆H₅` is the **phenyl** functional group and `−Br` is the **halogeno (bromo)** functional group. Writing 'arene and halogenoalkane' names the *compound classes* rather than the functional groups, while 'alkene' wrongly treats the delocalized benzene ring as localized `C=C` bonds.",
      },
      {
        id: "s3-2-organic-classification-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Count carbons bonded to the carbon carrying the halogen atom",
        question: "Which compound is classified as a **secondary (2°) halogenoalkane**?",
        options: [
          "`2-bromopentane`, `CH₃CH(Br)CH₂CH₂CH₃`",
          "`1-bromo-2-methylpropane`, `(CH₃)₂CHCH₂Br`",
          "`2-bromo-2-methylpropane`, `(CH₃)₃CBr`",
          "`1-bromobutane`, `CH₃CH₂CH₂CH₂Br`",
        ],
        answerIndex: 0,
        hints: [
          "Locate the α-carbon directly bonded to `−Br` and count how many OTHER carbon atoms are attached to it.",
          "Be careful with `1-bromo-2-methylpropane`: the branch is on C-2, NOT on the `−CH₂Br` carbon!",
        ],
        explanation:
          "In **`2-bromopentane`** (`CH₃CH(Br)CH₂CH₂CH₃`), the carbon bearing `−Br` is bonded to **two** other carbons (`−CH₃` and `−CH₂CH₂CH₃`), making it **secondary (2°)**. A common trap is selecting `1-bromo-2-methylpropane` because of its branching, yet its `−CH₂Br` carbon is bonded to only one carbon (primary, 1°); `2-bromo-2-methylpropane` is tertiary (3°).",
      },
      {
        id: "s3-2-organic-classification-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Count carbon atoms bonded directly to nitrogen in amines",
        question: "How is `N,N-dimethylethanamine`, `CH₃CH₂N(CH₃)₂`, correctly classified?",
        options: [
          "Primary (1°) amine, because the ethyl chain is unbranched.",
          "Secondary (2°) amine, because two methyl groups are attached to N.",
          "Quaternary (4°) amine, because the molecule contains four carbons.",
          "Tertiary (3°) amine, because three carbon atoms are bonded directly to N.",
        ],
        answerIndex: 3,
        hints: [
          "For amines, count ALL carbon atoms attached directly to the nitrogen atom (`R−NH₂` = 1°, `R₂NH` = 2°, `R₃N` = 3°).",
          "In `CH₃CH₂N(CH₃)₂`, nitrogen is bonded to one ethyl carbon and two methyl carbons.",
        ],
        explanation:
          "Because the nitrogen atom in `CH₃CH₂N(CH₃)₂` is bonded directly to **three** carbon atoms (`R₃N`, with no `N−H` bonds), it is a **tertiary (3°) amine**. Counting only the two methyl substituents wrongly suggests secondary (2°), while counting all four carbons in the molecule wrongly gives quaternary.",
      },
      {
        id: "s3-2-organic-classification-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Choose lowest locant set and alphabetize ignoring multiplying prefixes",
        question: "What is the correct IUPAC name of `CH₃C(CH₃)₂CH(Cl)CH₂CH₂CH₃`?",
        options: [
          "2,2-dimethyl-3-chlorohexane",
          "3-chloro-2,2-dimethylhexane",
          "4-chloro-5,5-dimethylhexane",
          "3-chloro-2-dimethylhexane",
        ],
        answerIndex: 1,
        hints: [
          "Trace the longest chain (`6` carbons → `hexane`) and compare locant sets from left (`2, 2, 3`) vs right (`4, 5, 5`).",
          "Order substituents alphabetically (`chloro` vs `methyl`), ignoring the multiplying prefix `di-`!",
        ],
        explanation:
          "The 6-carbon chain (`hexane`) numbered from the left gives the lower locant set `{2, 2, 3}` (two methyls at C-2, chloro at C-3). Ignoring the prefix `di-`, `chloro` comes alphabetically before `methyl` → **3-chloro-2,2-dimethylhexane**. Writing `2,2-dimethyl-3-chlorohexane` orders by locant instead of alphabetically, while `2-dimethyl` omits the required repeated locant.",
      },
      {
        id: "s3-2-organic-classification-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Break a symmetric principal-group tie by giving the substituent the lower locant",
        question: "What is the correct IUPAC name of the ketone `CH₃CH(CH₃)COCH₂CH₃`?",
        options: [
          "4-methylpentan-3-one",
          "2-methylbutan-3-one",
          "2-methylpentan-3-one",
          "3-methylpentan-2-one",
        ],
        answerIndex: 2,
        hints: [
          "Find the longest carbon chain containing the `C=O` group: `5` carbons (`pentan-`).",
          "The `C=O` sits at C-3 from either direction—so which end gives the methyl branch the lower locant?",
        ],
        explanation:
          "The longest chain containing `C=O` has 5 carbons (`pentan-3-one`), with `C=O` at C-3 from either end. Breaking the tie to give the methyl substituent the lower locant assigns C-2 to methyl → **2-methylpentan-3-one**. Numbering from the right wrongly gives `4-methylpentan-3-one`, while forgetting the carbonyl carbon gives the invalid `2-methylbutan-3-one`.",
      },
      {
        id: "s3-2-organic-classification-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Always assign C-1 to the aldehyde −CHO carbon",
        question: "What is the correct IUPAC name of the branched aldehyde `(CH₃)₂CHCH₂CHO`?",
        options: [
          "2-methylbutanal",
          "3-methylpropanal",
          "2-methylbutan-4-al",
          "3-methylbutanal",
        ],
        answerIndex: 3,
        hints: [
          "The terminal aldehyde carbon (`−CHO`) is automatically **C-1**, and `1` is omitted from the suffix `-al`.",
          "Number away from `−CHO`: C-1 (`CHO`), C-2 (`CH₂`), C-3 (`CH(CH₃)`), C-4 (`CH₃`).",
        ],
        explanation:
          "Including the `−CHO` carbon as C-1 gives a 4-carbon chain (**butanal**) with a methyl branch at C-3 → **3-methylbutanal**. Numbering from the left (`2-methylbutanal` or `2-methylbutan-4-al`) violates the rule that `−CHO` is always C-1, and excluding the `−CHO` carbon wrongly gives `3-methylpropanal`.",
      },
      {
        id: "s3-2-organic-classification-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Identify the 1-carbon methanoate acyl group in HCOO−R'",
        question: "What is the correct IUPAC name of the ester `HCOOCH₂CH₂CH₃`?",
        options: [
          "Propyl methanoate",
          "Methyl propanoate",
          "Propyl ethanoate",
          "Butyl methanoate",
        ],
        answerIndex: 0,
        hints: [
          "Slice the ester right after the carbonyl carbon: `H−C(=O) | O−CH₂CH₂CH₃`.",
          "Count carbons on the single-bonded `−O−` side (`3` → propyl) and on the carbonyl side (`1` → methanoate).",
        ],
        explanation:
          "The alkyl chain attached to `−O−` has 3 carbons (**propyl**), and the acid-derived acyl group `HCOO−` has 1 carbon (**methanoate**) → **propyl methanoate**. Reversing the two ends produces the common trap `methyl propanoate` (`CH₃CH₂COOCH₃`), while counting all 4 carbons together wrongly yields `butyl methanoate`.",
      },
      {
        id: "s3-2-organic-classification-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Include the amide carbonyl carbon as C-1",
        question: "What is the correct IUPAC name of `CH₃CH₂CH₂CONH₂`?",
        options: [
          "Propanamide",
          "Butan-1-amine",
          "Butanamide",
          "Propylamide",
        ],
        answerIndex: 2,
        hints: [
          "Identify the functional group `−CONH₂` (amido → IUPAC suffix `-amide`).",
          "Count ALL carbons in the chain, including the carbonyl carbon inside `−CONH₂`.",
        ],
        explanation:
          "`CH₃CH₂CH₂CONH₂` contains an amido group (`-amide`) on a 4-carbon chain (counting the carbonyl carbon as C-1) → **butanamide**. Forgetting to count the `C=O` carbon gives the classic error `propanamide`, while `butan-1-amine` refers to `CH₃CH₂CH₂CH₂NH₂` (no `C=O`).",
      },
      {
        id: "s3-2-organic-classification-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Give the C=C double bond a lower locant than alkyl branches",
        question: "What is the correct IUPAC name of the alkene `CH₃CH(CH₃)CH=CHCH₃`?",
        options: [
          "2-methylpent-3-ene",
          "4-methylpent-2-ene",
          "2-methylpent-2-ene",
          "4-methylpent-3-ene",
        ],
        answerIndex: 1,
        hints: [
          "The longest chain containing `C=C` has 5 carbons (`pent-`).",
          "The `C=C` functional group has higher priority than an alkyl branch—number from the end closest to `C=C`!",
        ],
        explanation:
          "Because `C=C` outranks alkyl substituents, number from right to left so the double bond starts at C-2 (giving `-2-ene`) and the methyl group sits at C-4 → **4-methylpent-2-ene**. Numbering left to right to put methyl at C-2 (`2-methylpent-3-ene`) wrongly prioritizes an alkyl branch over the alkene functional group.",
      },
      {
        id: "s3-2-organic-classification-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "homologous-series-iupac",
        strategy: "Compare intermolecular hydrogen bonding vs dipole–dipole forces in isomers",
        question:
          "Ethanol (`CH₃CH₂OH`, `bp 78 °C`) and methoxymethane (`CH₃OCH₃`, `bp −24 °C`) have identical molar mass (`46 g mol⁻¹`). Why does ethanol boil more than `100 °C` higher?",
        options: [
          "Ethanol forms strong intermolecular hydrogen bonds via its −OH group, whereas methoxymethane cannot.",
          "Ethanol has a much larger electron cloud and stronger London dispersion forces than methoxymethane.",
          "Covalent C−O and O−H bonds inside ethanol are stronger and must be broken during boiling.",
          "Methoxymethane is strictly non-polar because its two C−O dipoles cancel in a linear shape.",
        ],
        answerIndex: 0,
        hints: [
          "Both isomers have the exact same formula (`C₂H₆O`), so their electron counts and London dispersion forces are very similar.",
          "Which molecule has a hydrogen atom bonded directly to an electronegative oxygen atom (`O−H`)?",
        ],
        explanation:
          "**Ethanol** possesses an `−OH` group and forms strong **intermolecular hydrogen bonds**, whereas **methoxymethane** has no `O−H` bond and experiences only weaker permanent dipole–dipole and London dispersion forces. Claiming covalent bonds break on boiling is a major bonding misconception, and methoxymethane is actually bent (polar), not linear.",
      },
      {
        id: "s3-2-organic-classification-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "homologous-series-iupac",
        strategy: "Link chain branching to reduced surface contact area and weaker LDFs",
        question:
          "Pentan-1-ol (`bp 138 °C`) has a significantly higher boiling point than its isomer `2-methylbutan-2-ol` (`bp 102 °C`). Which factor best explains this difference?",
        options: [
          "`2-methylbutan-2-ol` cannot form hydrogen bonds because its hydroxyl group is tertiary.",
          "Pentan-1-ol has a higher molar mass than `2-methylbutan-2-ol` due to its longer main chain.",
          "Pentan-1-ol dissociates into ions in the liquid state, adding electrostatic attractions.",
          "Unbranched pentan-1-ol packs closer with larger surface contact area, strengthening LDFs.",
        ],
        answerIndex: 3,
        hints: [
          "Do both isomers have the same formula (`C₅H₁₂O`) and can both form intermolecular hydrogen bonds? Yes!",
          "How does branching affect molecular shape, packing efficiency, and surface area for London dispersion forces?",
        ],
        explanation:
          "Both isomers have the same formula (`C₅H₁₂O`) and can hydrogen-bond, but straight-chain **pentan-1-ol** has a larger surface contact area and packs more closely than compact, branched `2-methylbutan-2-ol`, giving stronger **London dispersion forces** (and less steric hindrance to hydrogen bonding). Thinking tertiary alcohols cannot hydrogen-bond is a common misconception.",
      },
      {
        id: "s3-2-organic-classification-m4-q15",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Classify structural isomer pairs as chain, position, or functional-group",
        question: "What type of isomerism is shown by the pair `but-1-ene` (`CH₂=CHCH₂CH₃`) and `cyclobutane` (`C₄H₈`)?",
        options: [
          "Chain isomerism",
          "Position isomerism",
          "Functional-group isomerism",
          "Configurational stereoisomerism",
        ],
        answerIndex: 2,
        hints: [
          "Check both molecular formulas: both are `C₄H₈` (`IHD = 1`).",
          "One is an unsaturated alkene (`C=C`), while the other is a saturated cycloalkane (only single bonds).",
        ],
        explanation:
          "`But-1-ene` (alkene) and `cyclobutane` (cycloalkane) share the formula `C₄H₈` yet belong to different organic classes with different functional groups, making them **functional-group isomers**. Chain isomers must retain the same functional group, while stereoisomers must share identical atom-to-atom connectivity.",
      },
      {
        id: "s3-2-organic-classification-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Systematically shorten the longest chain from C6 → C5 → C4",
        question: "How many **structural isomers** exist for the saturated alkane with molecular formula `C₆H₁₄`?",
        options: [
          "4 structural isomers",
          "5 structural isomers",
          "6 structural isomers",
          "3 structural isomers",
        ],
        answerIndex: 1,
        hints: [
          "Enumerate systematically by parent chain length: 6-C (`1`), 5-C with one methyl (`2`), and 4-C with two methyls (`2`).",
          "Check whether a 3-carbon parent chain with 3 extra carbons is possible without accidentally creating a 4-carbon chain!",
        ],
        explanation:
          "The **5** structural isomers of `C₆H₁₄` are: `hexane` (1), `2-methylpentane` and `3-methylpentane` (2), and `2,2-dimethylbutane` and `2,3-dimethylbutane` (2). Writing `4-methylpentane` or `2-ethylbutane` duplicates existing isomers and causes students to overcount to 6.",
      },
      {
        id: "s3-2-organic-classification-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Count aldehydes and ketones separately for C₄H₈O",
        question:
          "How many **structural isomers** with molecular formula `C₄H₈O` contain a **carbonyl group (`C=O`)** (aldehydes and ketones combined)?",
        options: [
          "2 carbonyl isomers",
          "4 carbonyl isomers",
          "5 carbonyl isomers",
          "3 carbonyl isomers",
        ],
        answerIndex: 3,
        hints: [
          "Count aldehydes (`C₃H₇−CHO`): a 3-carbon propyl group can be straight-chain or branched (`2` aldehydes).",
          "Count ketones (`R−CO−R'` with 4 total carbons): placing `C=O` at C-2 or C-3 gives the exact same molecule!",
        ],
        explanation:
          "`C₄H₈O` has **3** carbonyl structural isomers: two aldehydes (`butanal` and `2-methylpropanal`) and one ketone (`butanone`). Counting `butan-2-one` and `butan-3-one` as separate isomers is a classic trap that wrongly gives 4.",
      },
      {
        id: "s3-2-organic-classification-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Partition 4 carbons across R−O−R' including branched alkyl groups",
        question: "How many **structural isomers** with molecular formula `C₄H₁₀O` are **ethers**?",
        options: [
          "2 ether isomers",
          "4 ether isomers",
          "3 ether isomers",
          "5 ether isomers",
        ],
        answerIndex: 2,
        hints: [
          "Split the 4 carbons across the two sides of `−O−`: `C₂ + C₂` or `C₁ + C₃`.",
          "Remember that a `C₃` alkyl group can attach via C-1 (`propyl`) OR via C-2 (`propan-2-yl`)!",
        ],
        explanation:
          "The **3** ether isomers of `C₄H₁₀O` are `ethoxyethane` (`CH₃CH₂OCH₂CH₃`), `1-methoxypropane` (`CH₃OCH₂CH₂CH₃`), and `2-methoxypropane` (`CH₃OCH(CH₃)₂`). Forgetting the branched propyl chain gives only 2, while confusing ethers with `C₄H₁₀O` alcohols wrongly gives 4.",
      },
      {
        id: "s3-2-organic-classification-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Sketch the misnamed molecule and re-find the true longest carbon chain",
        question:
          "A student mistakenly names a branched alkane `2-ethylbutane`. What is the **correct** IUPAC name of the molecule they drew?",
        options: [
          "3-methylpentane",
          "2-methylpentane",
          "2,2-dimethylbutane",
          "3-ethylbutane",
        ],
        answerIndex: 0,
        hints: [
          "Draw the structure implied by `2-ethylbutane`: `CH₃−CH(CH₂CH₃)−CH₂−CH₃`.",
          "Now trace the true longest continuous carbon chain through the ethyl group—how many carbons long is it?",
        ],
        explanation:
          "Expanding `CH₃−CH(CH₂CH₃)−CH₂−CH₃` reveals a continuous **5-carbon** parent chain (`pentane`) running from the ethyl branch through C-2 to C-4, leaving a single methyl group on C-3 → **3-methylpentane**. An ethyl group can never sit on C-2 of a parent chain because it always extends the chain by one carbon.",
      },
      {
        id: "s3-2-organic-classification-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Count distinct alkene connectivities only (excluding stereoisomers and rings)",
        question:
          "How many **structural isomers** of molecular formula `C₄H₈` are **alkenes** (excluding cis–trans stereoisomers and cycloalkanes)?",
        options: [
          "2 alkene structural isomers",
          "3 alkene structural isomers",
          "4 alkene structural isomers",
          "5 alkene structural isomers",
        ],
        answerIndex: 1,
        hints: [
          "Try placing `C=C` on an unbranched 4-carbon chain (`but-1-ene`, `but-2-ene`), then on a branched 3-carbon chain (`2-methylpropene`).",
          "Do NOT count `(E)-but-2-ene` and `(Z)-but-2-ene` separately—they are stereoisomers with identical connectivity, not structural isomers!",
        ],
        explanation:
          "There are **3** alkene structural isomers of `C₄H₈`: `but-1-ene`, `but-2-ene`, and `2-methylpropene`. Counting `(E)` and `(Z)` forms of `but-2-ene` as separate structural isomers wrongly gives 4, while including `cyclobutane` and `methylcyclopropane` wrongly includes cycloalkanes to give 5.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M5 — IHD, Mass Spectrometry & IR Spectroscopy [SL]
  // answerIndex spread: [5, 5, 5, 5]
  // ===========================================================================
  {
    id: "s3-2-organic-classification-m5",
    title: "MCQ Paper 5 · IHD, Mass Spec & IR Spectroscopy [SL/HL]",
    level: "SL",
    questions: [
      {
        id: "s3-2-organic-classification-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Translate IHD into rings plus π bonds for an acyclic hydrocarbon",
        question:
          "A hydrocarbon with molecular formula `C₆H₁₀` is known to be **acyclic** (contains no rings). Which combination of carbon–carbon multiple bonds matches its IHD?",
        options: [
          "Exactly one `C=C` double bond and no triple bonds",
          "One `C≡C` triple bond and one `C=C` double bond",
          "Either one `C≡C` triple bond or two `C=C` double bonds",
          "Two `C≡C` triple bonds and no double bonds",
        ],
        answerIndex: 2,
        hints: [
          "Compute `IHD = (2C + 2 − H) / 2` for `C₆H₁₀`.",
          "With zero rings, `IHD = 2` equals the total number of π bonds (1 double bond = 1 π; 1 triple bond = 2 π).",
        ],
        explanation:
          "`IHD(C₆H₁₀) = (12 + 2 − 10) / 2 = 2`. Since the molecule is acyclic (0 rings), it must contain **2 π bonds**—**either one `C≡C` triple bond or two `C=C` double bonds**. Assuming a triple bond contributes `3` instead of `2` to the IHD is a frequent mistake.",
      },
      {
        id: "s3-2-organic-classification-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Subtract monovalent halogens (F, Cl, Br, I) in the IHD formula",
        question: "Calculate the Index of Hydrogen Deficiency (IHD) of `C₄H₄BrF`.",
        options: ["2", "3", "4", "1"],
        answerIndex: 0,
        hints: [
          "Count ALL halogen atoms (`Br` and `F` → `X = 2`) and substitute into `IHD = (2C + 2 + N − H − X) / 2`.",
          "Evaluate `(2×4 + 2 − 4 − 2) / 2`.",
        ],
        explanation:
          "Each monovalent halogen replaces one H atom (`X = 2`), giving `IHD = (8 + 2 − 4 − 2) / 2 = 4 / 2 = 2`. Ignoring the two halogens wrongly yields `3`, and adding them instead of subtracting wrongly gives `4`.",
      },
      {
        id: "s3-2-organic-classification-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Sum structural IHD contributions directly without needing the formula",
        question:
          "Ibuprofen contains one benzene ring and one carboxylic acid group (`−COOH`), with all remaining carbon–carbon bonds being acyclic single bonds. What is the IHD of ibuprofen?",
        options: ["3", "4", "6", "5"],
        answerIndex: 3,
        hints: [
          "Recall the IHD contribution of a single benzene ring (`1 ring + 3 π bonds = 4`).",
          "Add the `C=O` double bond inside the `−COOH` group (`+1`); the `O−H` and `C−O` single bonds contribute `0`.",
        ],
        explanation:
          "One benzene ring contributes **`+4`** (1 ring + 3 π bonds) and one carboxyl `C=O` double bond contributes **`+1`**, giving a total **IHD of `5`** (matching ibuprofen's formula `C₁₃H₁₈O₂`: `(26 + 2 − 18)/2 = 5`). Counting a benzene ring as `3` (forgetting the ring itself) wrongly gives `4`.",
      },
      {
        id: "s3-2-organic-classification-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Rearrange the IHD equation to solve for the number of hydrogen atoms",
        question:
          "Paracetamol contains `8` carbon atoms, `1` nitrogen atom, `2` oxygen atoms, and has an IHD of `5` (one benzene ring plus one amide `C=O`). How many hydrogen atoms are in one molecule of paracetamol?",
        options: [
          "7 hydrogen atoms",
          "9 hydrogen atoms",
          "8 hydrogen atoms",
          "11 hydrogen atoms",
        ],
        answerIndex: 1,
        hints: [
          "Substitute `IHD = 5`, `C = 8`, `N = 1`, `X = 0` into `IHD = (2C + 2 + N − H − X) / 2` (oxygen is omitted!).",
          "Solve `5 = (16 + 2 + 1 − H) / 2` for `H`.",
        ],
        explanation:
          "Rearranging `5 = (2(8) + 2 + 1 − H) / 2` gives `10 = 19 − H`, so **`H = 9`** (formula `C₈H₉NO₂`). Forgetting to include `+1` for nitrogen gives the wrong even count `8`, while subtracting nitrogen instead of adding it wrongly gives `7`.",
      },
      {
        id: "s3-2-organic-classification-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Apply +N and −X together with multiple nitrogens and halogens",
        question: "What is the Index of Hydrogen Deficiency (IHD) of `C₈H₇N₂Br`?",
        options: ["4", "5", "7", "6"],
        answerIndex: 3,
        hints: [
          "Identify `C = 8`, `H = 7`, `N = 2`, and `X = 1` (one `Br`).",
          "Substitute carefully into `(2C + 2 + N − H − X) / 2`.",
        ],
        explanation:
          "`IHD = (2(8) + 2 + 2 − 7 − 1) / 2 = (20 − 8) / 2 = 12 / 2 = 6`. Subtracting `N = 2` instead of adding it is a common sign error that wrongly yields `4`, while adding `Br` instead of subtracting wrongly gives `7`.",
      },
      {
        id: "s3-2-organic-classification-m5-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Define",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Distinguish the base peak from the molecular ion peak in MS",
        question: "In an organic mass spectrum, what does the **base peak** represent?",
        options: [
          "The most abundant fragment ion detected, assigned `100%` relative intensity.",
          "The highest `m/z` peak in the spectrum, corresponding to the intact molecular ion.",
          "The uncharged free radical produced when the molecular ion undergoes cleavage.",
          "The lowest `m/z` peak formed by complete atomization of the organic sample.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the y-axis of a mass spectrum: relative abundance (%) is scaled against one tallest peak.",
          "Is the tallest peak always the molecular ion `M⁺`, or is it the most stable/abundant ion formed?",
        ],
        explanation:
          "The **base peak** is the tallest peak (`100%` relative intensity), corresponding to the **most stable and abundant fragment ion** detected. Students frequently confuse the base peak with the **molecular ion peak (`M⁺`)**, which is the highest major `m/z` peak (often much shorter than the base peak).",
      },
      {
        id: "s3-2-organic-classification-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Link positive ionic charge to acceleration and deflection in MS",
        question:
          "When `CH₃CH₂COCH₃⁺•` fragments via `CH₃CH₂COCH₃⁺• → CH₃CO⁺ + C₂H₅•`, why is `CH₃CO⁺` (`m/z = 43`) detected in the mass spectrum while `C₂H₅•` (`mass = 29`) is not?",
        options: [
          "`C₂H₅•` has too small a relative mass to trigger the electronic detector plate.",
          "`C₂H₅•` instantly dimerizes into butane before leaving the ionization chamber.",
          "Only positively charged ions are accelerated and deflected through the spectrometer.",
          "`CH₃CO⁺` contains an oxygen atom, which is essential for detection in mass spectrometry.",
        ],
        answerIndex: 2,
        hints: [
          "Look at the electrical charge on each product: `CH₃CO⁺` (`+1`) versus `C₂H₅•` (`0`).",
          "What force accelerates and separates particles inside a mass spectrometer?",
        ],
        explanation:
          "A mass spectrometer uses electric and magnetic fields that act **only on charged ions**; uncharged radicals like `C₂H₅•` are neither accelerated nor deflected and are pumped away undetected. That is why IB mark schemes penalize omitting the `+` charge on fragment ion formulas.",
      },
      {
        id: "s3-2-organic-classification-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Match dehydration (M − 18) and primary-alcohol α-cleavage (m/z = 31)",
        question:
          "The mass spectrum of `butan-1-ol` (`C₄H₁₀O`, `M⁺ = 74`; `C = 12, H = 1, O = 16`) shows major peaks at `m/z = 56` and `m/z = 31`. Which pair correctly accounts for these two peaks?",
        options: [
          "`m/z = 56` from loss of `OH•`; `m/z = 31` from `CH₃O⁺`",
          "`m/z = 56` from loss of `H₂O`; `m/z = 31` from `CH₂OH⁺`",
          "`m/z = 56` from loss of `CH₃•`; `m/z = 31` from `C₂H₅⁺`",
          "`m/z = 56` from loss of `CO`; `m/z = 31` from `CHO⁺`",
        ],
        answerIndex: 1,
        hints: [
          "Compute the mass lost to reach `m/z = 56`: `74 − 56 = 18`—which small neutral molecule has mass `18`?",
          "Cleave the `C−C` bond next to the `−CH₂OH` group of `CH₃CH₂CH₂−CH₂OH`: calculate the mass of `CH₂OH⁺` (`12 + 2 + 16 + 1`).",
        ],
        explanation:
          "`74 − 56 = 18` corresponds to **dehydration (loss of `H₂O`)** from the alcohol molecular ion, and **`m/z = 31` is `CH₂OH⁺`** (`12 + 2 + 16 + 1 = 31`), the signature α-cleavage ion of a primary alcohol (losing `C₃H₇• = 43`). Losing `OH•` (`17`) would give `m/z = 57`, not `56`, and `butan-1-ol` has no `CH₃O−` methoxy group.",
      },
      {
        id: "s3-2-organic-classification-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Compare α-cleavage acylium ions on both sides of C=O",
        question:
          "Both `pentan-2-one` (`CH₃COCH₂CH₂CH₃`) and `pentan-3-one` (`CH₃CH₂COCH₂CH₃`) have `M⁺ = 86` (`C = 12, H = 1, O = 16`). Which mass-spectrometry feature confirms **pentan-2-one** rather than **pentan-3-one**?",
        options: [
          "Strong peaks at `m/z = 71` (`C₃H₇CO⁺`, loss of `CH₃•`) and `m/z = 43` (`CH₃CO⁺`)",
          "A dominant base peak at `m/z = 57` (`C₂H₅CO⁺`, loss of `C₂H₅•`) with negligible `m/z = 43`",
          "A molecular ion peak shifted to `m/z = 88` due to its unsymmetrical chain",
          "A prominent peak at `m/z = 45` (`COOH⁺`) caused by cleavage of the carbonyl carbon",
        ],
        answerIndex: 0,
        hints: [
          "Break the `C−C` bonds directly next to `C=O` in `CH₃−CO−C₃H₇` (`pentan-2-one`) vs `C₂H₅−CO−C₂H₅` (`pentan-3-one`).",
          "Which ketone can lose `CH₃•` (`15`, leaving `86 − 15 = 71`) and form `CH₃CO⁺` (`m/z = 43`)?",
        ],
        explanation:
          "α-Cleavage of **pentan-2-one** (`CH₃−CO−C₃H₇`) loses `CH₃•` (`15`) to give **`C₃H₇CO⁺` (`m/z = 71`)** and loses `C₃H₇•` (`43`) to give **`CH₃CO⁺` (`m/z = 43`)**. Symmetrical **pentan-3-one** instead loses `C₂H₅•` (`29`) to produce `C₂H₅CO⁺` at **`m/z = 57`** without forming `m/z = 43` or `71`.",
      },
      {
        id: "s3-2-organic-classification-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Subtract successive MS fragment masses to identify neutral loss",
        question:
          "The mass spectrum of benzaldehyde (`C₆H₅CHO`, `M⁺ = 106`; `C = 12, H = 1, O = 16`) shows strong peaks at `m/z = 105` (`C₆H₅CO⁺`) and `m/z = 77` (`C₆H₅⁺`). Which neutral species is lost between `m/z = 105` and `m/z = 77`?",
        options: [
          "An ethyl radical, `C₂H₅•` (mass `29`)",
          "A hydroxyl radical, `OH•` (mass `17`)",
          "A methyl radical, `CH₃•` (mass `15`)",
          "A carbon monoxide molecule, `CO` (mass `28`)",
        ],
        answerIndex: 3,
        hints: [
          "Subtract the two fragment `m/z` values: `105 − 77`.",
          "Compare the formulas `C₆H₅CO⁺` and `C₆H₅⁺` to see which atoms were lost!",
        ],
        explanation:
          "Subtracting `105 − 77 = 28`, and comparing `C₆H₅CO⁺ → C₆H₅⁺ + CO`, confirms loss of neutral **carbon monoxide (`CO`, mass `28`)**. Confusing mass `28` (`CO`) with mass `29` (`C₂H₅•` or `CHO•`) is a very common arithmetic slip.",
      },
      {
        id: "s3-2-organic-classification-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Cleave ester C(=O)−OR' bond to predict acylium ion m/z",
        question:
          "Ethyl ethanoate (`CH₃COOCH₂CH₃`) and methyl propanoate (`CH₃CH₂COOCH₃`) both have `M⁺ = 88` (`C = 12, H = 1, O = 16`). Which fragment ion at `m/z = 57` distinguishes **methyl propanoate** from **ethyl ethanoate**?",
        options: [
          "`CH₃CO⁺` formed by loss of `C₂H₅O•` (mass `45`)",
          "`CH₃CH₂CO⁺` formed by loss of `CH₃O•` (mass `31`)",
          "`CH₃CH₂O⁺` formed by loss of `CH₃CO•` (mass `43`)",
          "`COOH⁺` formed by loss of `C₃H₇•` (mass `43`)",
        ],
        answerIndex: 1,
        hints: [
          "Subtract `57` from `88`: `88 − 57 = 31`—which radical (`CH₃O•` or `C₂H₅O•`) has mass `31`?",
          "Cleave `CH₃CH₂C(=O) | OCH₃` and compute the mass of `CH₃CH₂CO⁺` (`24 + 5 + 12 + 16`).",
        ],
        explanation:
          "Cleaving the `C(=O)−O` bond in **methyl propanoate** loses `CH₃O•` (`31`), leaving the acylium ion **`CH₃CH₂CO⁺` at `m/z = 57`** (`88 − 31 = 57`). By contrast, ethyl ethanoate loses `C₂H₅O•` (`45`) to give `CH₃CO⁺` at `m/z = 43` (and `CH₃CH₂O⁺` at `m/z = 45`), never `m/z = 57`.",
      },
      {
        id: "s3-2-organic-classification-m5-q12",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Apply quantum spring model: stiffer bond = higher IR wavenumber",
        question:
          "Why does a `C≡C` triple bond absorb IR radiation at a higher wavenumber (`2100–2260 cm⁻¹`) than a `C=C` double bond (`1620–1680 cm⁻¹`)?",
        options: [
          "A `C≡C` bond is longer and weaker, allowing carbon atoms to oscillate faster.",
          "Carbon atoms in alkynes have a smaller atomic mass than carbons in alkenes.",
          "A `C≡C` bond is stronger and stiffer, so its vibration absorbs higher-energy photons.",
          "Alkynes form strong intermolecular hydrogen bonds that raise stretching wavenumber.",
        ],
        answerIndex: 2,
        hints: [
          "Model a covalent bond as a spring of stiffness `k` connecting two masses.",
          "Does higher bond order (`C≡C > C=C > C−C`) increase or decrease bond strength/stiffness `k`?",
        ],
        explanation:
          "A **`C≡C` triple bond is stronger and stiffer** (higher force constant `k`) than a `C=C` double bond, so it vibrates at a higher frequency and absorbs **higher-wavenumber (higher-energy)** IR radiation. Atomic mass is identical (`12 u`) for carbon in both bonds, and alkynes do not form intermolecular hydrogen bonds.",
      },
      {
        id: "s3-2-organic-classification-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Match medium, narrower 3300–3500 cm⁻¹ IR band in an oxygen-free formula to N−H",
        question:
          "An organic liquid with molecular formula `C₄H₁₁N` shows medium-intensity, relatively narrow IR bands between `3300` and `3500 cm⁻¹` and no absorption between `1600` and `2500 cm⁻¹`. Which bond causes the `3300–3500 cm⁻¹` absorption?",
        options: [
          "Alkyl `C−H` stretch",
          "Nitrile `C≡N` stretch",
          "Alcohol `O−H` stretch",
          "Amine `N−H` stretch",
        ],
        answerIndex: 3,
        hints: [
          "Check the molecular formula `C₄H₁₁N`: there is no oxygen (`O = 0`) and `IHD = (8 + 2 + 1 − 11) / 2 = 0`!",
          "Which bond absorbs at `3300–3500 cm⁻¹` with medium intensity (narrower than alcohol `O−H`)?",
        ],
        explanation:
          "The medium, narrower absorption at **`3300–3500 cm⁻¹`** is the diagnostic **`N−H` stretch** of a primary or secondary amine (`C₄H₁₁N`, `IHD = 0`). Students often reflexively assign any peak near `3400 cm⁻¹` to alcohol `O−H`, forgetting to check that `C₄H₁₁N` contains no oxygen!",
      },
      {
        id: "s3-2-organic-classification-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Compare C≡C (2100–2260 cm⁻¹) vs C=C (1620–1680 cm⁻¹) in IR",
        question:
          "Which infrared (IR) absorption band uniquely distinguishes `but-1-yne` (`HC≡CCH₂CH₃`) from `but-1-ene` (`CH₂=CHCH₂CH₃`)?",
        options: [
          "A strong sharp absorption at `1720 cm⁻¹` present only in `but-1-yne`.",
          "A sharp absorption between `2100` and `2260 cm⁻¹` present only in `but-1-yne`.",
          "A very broad trough between `2500` and `3000 cm⁻¹` present only in `but-1-yne`.",
          "A strong `C−H` absorption near `2900 cm⁻¹` absent from `but-1-ene`.",
        ],
        answerIndex: 1,
        hints: [
          "Locate the `C≡C` triple-bond stretching range in the IB IR Data Booklet table.",
          "Remember `1700–1750 cm⁻¹` is `C=O` and `2500–3000 cm⁻¹` is carboxylic acid `O−H`—neither hydrocarbon contains oxygen!",
        ],
        explanation:
          "The **`C≡C` triple bond** of `but-1-yne` absorbs sharply in the quiet **`2100–2260 cm⁻¹`** window, whereas `but-1-ene` shows a `C=C` band at `1620–1680 cm⁻¹`. Both hydrocarbons contain `C−H` bonds (`2850–3090 cm⁻¹`) and neither contains oxygen (`C=O` or `O−H`).",
      },
      {
        id: "s3-2-organic-classification-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Apply the dipole-moment-change IR selection rule to a symmetric alkyne",
        question:
          "Why does a `C≡C` stretching absorption near `2150 cm⁻¹` appear in the IR spectrum of `but-1-yne` (`HC≡CCH₂CH₃`) yet is **absent** from the IR spectrum of `but-2-yne` (`CH₃C≡CCH₃`)?",
        options: [
          "Stretching the symmetrical `C≡C` bond in `but-2-yne` produces no change in dipole moment.",
          "The triple bond in `but-2-yne` is too strong to be excited by infrared photons.",
          "`But-2-yne` has a higher boiling point, which prevents all bond stretching vibrations.",
          "Both methyl groups physically shield the central triple bond from infrared waves.",
        ],
        answerIndex: 0,
        hints: [
          "State the fundamental selection rule for IR absorption: a vibration must cause a **change in molecular dipole moment**.",
          "Compare the symmetry of `H−C≡C−CH₂CH₃` (unsymmetrical) with `CH₃−C≡C−CH₃` (completely symmetrical around `C≡C`).",
        ],
        explanation:
          "IR absorption requires a **change in dipole moment** during vibration. In completely symmetrical `CH₃−C≡C−CH₃` (`but-2-yne`), stretching the central `C≡C` bond preserves zero net dipole moment at all times, making that stretch **IR-inactive**. Assuming every bond present in a molecule must appear in its IR spectrum is a classic misconception.",
      },
      {
        id: "s3-2-organic-classification-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Track disappearance of alcohol O−H and appearance of acid O−H + C=O",
        question:
          "A chemist monitors the complete oxidation of `propan-1-ol` to `propanoic acid` using IR spectroscopy. Which spectral change confirms complete conversion to the carboxylic acid?",
        options: [
          "Disappearance of all `O−H` bands above `2500 cm⁻¹` and appearance of sharp `C=O` at `1720 cm⁻¹`.",
          "Disappearance of a sharp `1720 cm⁻¹` peak and appearance of a broad band at `3400 cm⁻¹`.",
          "Replacement of broad `3200–3600 cm⁻¹` `O−H` with very broad `2500–3000 cm⁻¹` `O−H` plus sharp `C=O`.",
          "Appearance of a sharp peak at `2240 cm⁻¹` alongside complete loss of the fingerprint region.",
        ],
        answerIndex: 2,
        hints: [
          "Compare the IR bands of an alcohol (`3200–3600 cm⁻¹`, no `C=O`) with those of a carboxylic acid (`2500–3000 cm⁻¹` + `1700–1750 cm⁻¹`).",
          "Watch out: complete loss of `O−H` plus appearance of `C=O` would indicate the aldehyde intermediate (`propanal`), NOT propanoic acid!",
        ],
        explanation:
          "Complete oxidation to **propanoic acid** replaces the alcohol's `3200–3600 cm⁻¹` `O−H` band with the carboxylic acid's **very broad `2500–3000 cm⁻¹` `O−H` trough** together with a **strong sharp `C=O` peak (`1700–1750 cm⁻¹`)**. Expecting `O−H` to disappear completely confuses oxidation to an aldehyde (`propanal`) with full oxidation to the acid.",
      },
      {
        id: "s3-2-organic-classification-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Combine percentage composition, M+, IHD = 0, and IR peak absences",
        question:
          "Compound **K** contains `60.0% C`, `13.3% H`, and `26.7% O` by mass (`C = 12, H = 1, O = 16`) and shows `M⁺ = 60`. Its IR spectrum shows **no** broad absorption above `3100 cm⁻¹` and **no** peak near `1720 cm⁻¹`. What is **K**?",
        options: [
          "Methoxyethane, `CH₃OCH₂CH₃`",
          "Propan-1-ol, `CH₃CH₂CH₂OH`",
          "Propan-2-ol, `(CH₃)₂CHOH`",
          "Propanone, `CH₃COCH₃`",
        ],
        answerIndex: 0,
        hints: [
          "Divide `%` by `A_r`: `60.0/12 = 5.00`, `13.3/1 = 13.3`, `26.7/16 = 1.67` → divide by `1.67` to obtain molecular formula `C₃H₈O` (`M_r = 60`).",
          "Check the **absence** of peaks: no broad `O−H` (`3200–3600 cm⁻¹`) eliminates both alcohols!",
        ],
        explanation:
          "Mole ratios `5.00 : 13.3 : 1.67` simplify to **`C₃H₈O`** (`M_r = 60`, `IHD = 0`). The complete absence of broad `O−H` absorption (`3200–3600 cm⁻¹`) rules out `propan-1-ol` and `propan-2-ol`, uniquely identifying the ether **methoxyethane (`CH₃OCH₂CH₃`)**. Ignoring the *absence* of an IR band is a classic mistake that leads students to pick an alcohol.",
      },
      {
        id: "s3-2-organic-classification-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Use IR ester confirmation plus MS fragments m/z = 43 and 45",
        question:
          "Compound **L** (`C₄H₈O₂`, `M⁺ = 88`; `C = 12, H = 1, O = 16`) shows a strong sharp IR peak at `1740 cm⁻¹` with no broad band between `2500` and `3600 cm⁻¹`. Its mass spectrum has strong peaks at `m/z = 43` and `m/z = 45`, with negligible signal at `m/z = 57`. What is **L**?",
        options: [
          "Butanoic acid, `CH₃CH₂CH₂COOH`",
          "Methyl propanoate, `CH₃CH₂COOCH₃`",
          "2-methylpropanoic acid, `(CH₃)₂CHCOOH`",
          "Ethyl ethanoate, `CH₃COOCH₂CH₃`",
        ],
        answerIndex: 3,
        hints: [
          "Sharp `1740 cm⁻¹` with NO broad `O−H` (`2500–3600 cm⁻¹`) rules out any carboxylic acid, leaving esters.",
          "Check which ester splits across `C(=O)−O` into `m/z = 43` (`CH₃CO⁺`) and `m/z = 45` (`C₂H₅O⁺`) (`43 + 45 = 88`)!",
        ],
        explanation:
          "IR confirms an **ester** (sharp `C=O` at `1740 cm⁻¹`, no broad `O−H`), and cleavage of **ethyl ethanoate** (`CH₃CO−OCH₂CH₃`) produces both **`CH₃CO⁺` (`m/z = 43`)** and **`C₂H₅O⁺` (`m/z = 45`)** with no `m/z = 57`. Seeing `m/z = 45` often tricks students into picking `butanoic acid` (`COOH⁺`), overlooking the absence of the broad `2500–3000 cm⁻¹` acid `O−H` band!",
      },
      {
        id: "s3-2-organic-classification-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Attribute IHD = 1 to a ring when IR excludes both C=O and C=C",
        question:
          "Compound **M** (`C₅H₁₀O`, `M⁺ = 86`) exhibits a strong broad IR band at `3350 cm⁻¹`, **no** peak near `1720 cm⁻¹`, and **no** `C=C` absorption between `1620` and `1680 cm⁻¹`. Which structure fits all the evidence?",
        options: [
          "`Pent-4-en-1-ol`, `CH₂=CHCH₂CH₂CH₂OH`",
          "`Cyclopentanol`, `C₅H₉OH`",
          "`Pentan-2-one`, `CH₃COCH₂CH₂CH₃`",
          "`Pentan-1-ol`, `CH₃CH₂CH₂CH₂CH₂OH`",
        ],
        answerIndex: 1,
        hints: [
          "Calculate `IHD` of `C₅H₁₀O`: `(2×5 + 2 − 10) / 2 = 1` (either one ring OR one double bond).",
          "Broad `3350 cm⁻¹` confirms `O−H`, while absence of `1720 cm⁻¹` (`C=O`) AND `1620–1680 cm⁻¹` (`C=C`) eliminates every double bond!",
        ],
        explanation:
          "`C₅H₁₀O` has `IHD = 1` and a broad alcohol `O−H` band (`3350 cm⁻¹`), yet lacks both `C=O` (`1700–1750 cm⁻¹`) and `C=C` (`1620–1680 cm⁻¹`). Therefore the `IHD = 1` must come from a **ring**, identifying **cyclopentanol**. Students often forget that a ring contributes `+1` to IHD and mistakenly choose `pent-4-en-1-ol` (which has a `C=C` band) or `pentan-1-ol` (`C₅H₁₂O`, `IHD = 0`).",
      },
      {
        id: "s3-2-organic-classification-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Combine IHD = 5, acid IR bands, and MS losses from M+ = 122",
        question:
          "An aromatic solid **N** (`C₇H₆O₂`, `M⁺ = 122`; `C = 12, H = 1, O = 16`) shows major MS peaks at `m/z = 105` and `m/z = 77`, plus IR bands at `1695 cm⁻¹` (strong, sharp) and `2500–3000 cm⁻¹` (very broad). What is **N**, and which neutral species is lost to form `m/z = 105`?",
        options: [
          "Phenyl methanoate (`HCOOC₆H₅`); loss of `CH₃•` (mass `15`)",
          "Methyl benzoate (`C₆H₅COOCH₃`); loss of `CH₃O•` (mass `31`)",
          "Benzoic acid (`C₆H₅COOH`); loss of `OH•` (mass `17`)",
          "Benzaldehyde (`C₆H₅CHO`); loss of `H•` (mass `1`)",
        ],
        answerIndex: 2,
        hints: [
          "Use the IR pair (`1695 cm⁻¹` sharp + `2500–3000 cm⁻¹` very broad) to lock in a **carboxylic acid**.",
          "Compute `122 − 105 = 17` and check the formula mass of `C₆H₅COOH` (`84 + 6 + 32 = 122`).",
        ],
        explanation:
          "`C₇H₆O₂` (`M⁺ = 122`, `IHD = 5`) with sharp `C=O` (`1695 cm⁻¹`) and very broad `2500–3000 cm⁻¹` `O−H` is **benzoic acid (`C₆H₅COOH`)**. Losing **`OH•` (`122 − 105 = 17`)** yields `C₆H₅CO⁺` (`m/z = 105`), which then loses `CO` (`28`) to give `C₆H₅⁺` (`m/z = 77`). Picking `methyl benzoate` (`M_r = 136`) or `benzaldehyde` (`M_r = 106`) ignores both `M⁺ = 122` and the broad carboxylic acid `O−H` band.",
      },
      {
        id: "s3-2-organic-classification-m5-q21",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Match each formula format to empirical, molecular, condensed, or skeletal definitions",
        question:
          "A student writes the formula of butanoic acid in four ways: `C₂H₄O`, `C₄H₈O₂`, `CH₃CH₂CH₂COOH`, and a zig-zag line drawing with `−COOH` at one end. Which sequence correctly names these four representations in order?",
        options: [
          "Molecular, empirical, full structural, skeletal",
          "Empirical, molecular, condensed structural, skeletal",
          "Empirical, condensed structural, molecular, skeletal",
          "Condensed structural, empirical, molecular, skeletal",
        ],
        answerIndex: 1,
        hints: [
          "`C₂H₄O` is the simplest whole-number ratio of atoms (`C₄H₈O₂` divided by 2).",
          "A full structural formula draws every covalent bond individually, whereas `CH₃CH₂CH₂COOH` groups atoms along the chain without drawing each `C−H` bond.",
        ],
        explanation:
          "`C₂H₄O` is the **empirical** formula (simplest ratio), `C₄H₈O₂` is the **molecular** formula (actual atom counts), `CH₃CH₂CH₂COOH` is the **condensed structural** formula (connectivity written inline), and the zig-zag line drawing is the **skeletal** formula. Calling `CH₃CH₂CH₂COOH` a full structural formula confuses condensed text with a fully expanded 2D bond diagram.",
      },
      {
        id: "s3-2-organic-classification-m5-q22",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Apply general formula CₙH₂ₙ₋₂ for acyclic alkynes",
        question:
          "Which pair of molecular formulas belongs to the acyclic **alkyne** homologous series (containing one `C≡C` triple bond and no rings)?",
        options: [
          "C₃H₆ and C₅H₁₀",
          "C₃H₈ and C₄H₁₀",
          "C₄H₈ and C₆H₁₂",
          "C₃H₄ and C₅H₈",
        ],
        answerIndex: 3,
        hints: [
          "Acyclic alkynes with one triple bond follow the general formula `CₙH₂ₙ₋₂`.",
          "Substitute `n = 3` and `n = 5` into `2n − 2`.",
        ],
        explanation:
          "Substituting `n = 3` and `n = 5` into the alkyne general formula `CₙH₂ₙ₋₂` gives `C₃H₄` (propyne) and `C₅H₈` (pentyne). `C₃H₈` and `C₄H₁₀` are saturated alkanes (`CₙH₂ₙ₊₂`), while `C₃H₆`, `C₄H₈`, `C₅H₁₀`, and `C₆H₁₂` follow `CₙH₂ₙ` (alkenes or cycloalkanes).",
      },
      {
        id: "s3-2-organic-classification-m5-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "homologous-series-iupac",
        strategy: "Add three −CH₂− increments (3 × 14.03 g mol⁻¹) along the carboxylic acid series",
        question:
          "Ethanoic acid (`CH₃COOH`) has molar mass `60.06 g mol⁻¹`. What are the molecular formula and molar mass of the straight-chain carboxylic acid containing **three more `−CH₂−` units** (`C = 12.01`, `H = 1.01`)?",
        options: [
          "C₅H₁₀O₂; 102.15 g mol⁻¹",
          "C₅H₁₂O₂; 104.17 g mol⁻¹",
          "C₄H₈O₂; 88.12 g mol⁻¹",
          "C₅H₈O₂; 100.13 g mol⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Add `C₃H₆` (`3 × CH₂`) to ethanoic acid's molecular formula `C₂H₄O₂`.",
          "Each `−CH₂−` unit adds `12.01 + 2(1.01) = 14.03 g mol⁻¹`, so multiply `14.03` by `3` and add to `60.06`.",
        ],
        explanation:
          "Adding three `−CH₂−` units (`C₃H₆`) to `C₂H₄O₂` gives pentanoic acid, **C₅H₁₀O₂**, and increases the molar mass by {{3 * 14.03 = 42.09}} g mol⁻¹, giving {{60.06 + 42.09 = 102.15}} g mol⁻¹. Adding only two `−CH₂−` units gives the distractor `C₄H₈O₂` (`88.12 g mol⁻¹`), while `C₅H₁₂O₂` adds two extra hydrogens.",
      },
      {
        id: "s3-2-organic-classification-m5-q24",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Identify each functional group using official IB functional group names",
        question:
          "An organic compound has condensed structural formula `CH₂=CHCH₂CHO`. Which pair names the **two functional groups** present?",
        options: [
          "Alkynyl and ketone",
          "Alkenyl and carboxyl",
          "Alkenyl and aldehyde",
          "Alkoxy and aldehyde",
        ],
        answerIndex: 2,
        hints: [
          "`C=C` is a carbon–carbon double bond (`alkenyl`), not a triple bond (`alkynyl`).",
          "Distinguish terminal `−CHO` (`aldehyde`) from internal `R−CO−R'` (`ketone`) and `−COOH` (`carboxyl`).",
        ],
        explanation:
          "The molecule `CH₂=CHCH₂CHO` (`but-3-enal`) contains a `C=C` double bond (**alkenyl**) and a terminal `−CHO` group (the **aldehyde** group, a carbonyl at the end of the chain). Choosing `carboxyl` mistakes `−CHO` for `−COOH`, while `alkoxy` refers to an ether linkage (`−O−R`).",
      },
      {
        id: "s3-2-organic-classification-m5-q25",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Give the C=C double bond priority in chain numbering over alkyl branches",
        question: "What is the correct IUPAC name of the branched alkene `CH₂=CHCH(CH₃)CH₂CH₃`?",
        options: [
          "3-methylpent-4-ene",
          "2-ethylbut-1-ene",
          "2-methylpent-1-ene",
          "3-methylpent-1-ene",
        ],
        answerIndex: 3,
        hints: [
          "Trace the longest carbon chain containing the `C=C` double bond (`5` carbons → `pent-`).",
          "Number from the left end so the `C=C` double bond gets locant `1` instead of `4`.",
        ],
        explanation:
          "The longest chain containing `C=C` has 5 carbons (`pent-`). Numbering from the left assigns `C-1` to the double bond (`pent-1-ene`) and places the methyl branch on `C-3`, giving **3-methylpent-1-ene**. Numbering from the right wrongly gives `3-methylpent-4-ene`, while `2-ethylbut-1-ene` fails to choose the longest 5-carbon chain.",
      },
      {
        id: "s3-2-organic-classification-m5-q26",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Give the ketone C=O group the lowest locant along the longest carbon chain",
        question: "What is the correct IUPAC name of the branched ketone `CH₃COCH₂CH(CH₃)CH₃`?",
        options: [
          "4-methylpentan-2-one",
          "2-methylpentan-4-one",
          "4-methylpentan-2-al",
          "2-methylhexan-4-one",
        ],
        answerIndex: 0,
        hints: [
          "The principal functional group is the internal carbonyl (`-one`), which takes numbering priority over the methyl branch.",
          "Number the 5-carbon chain from the left so `C=O` sits at `C-2` rather than `C-4`.",
        ],
        explanation:
          "The longest carbon chain has 5 carbons (`pentan-`). Because the ketone functional group outranks alkyl substituents in numbering, numbering from the left places `C=O` at `C-2` and the methyl substituent at `C-4`, giving **4-methylpentan-2-one**. Writing `2-methylpentan-4-one` wrongly prioritizes the methyl branch, while `-al` applies only to terminal aldehydes.",
      },
      {
        id: "s3-2-organic-classification-m5-q27",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Number from the end nearest the principal −OH functional group",
        question: "What is the correct IUPAC name of the branched alcohol `CH₃CH(OH)CH₂CH(CH₃)CH₃`?",
        options: [
          "2-methylpentan-4-ol",
          "4-methylpentan-2-ol",
          "4-methylhexan-2-ol",
          "2-methylbutan-4-ol",
        ],
        answerIndex: 1,
        hints: [
          "Find the longest continuous chain containing the carbon bonded to `−OH` (`5` carbons → `pentan-`).",
          "Assign `−OH` the lowest possible locant (`2` from the left, not `4` from the right).",
        ],
        explanation:
          "The longest continuous chain containing `C−OH` has 5 carbons (`pentan-`). Giving the principal hydroxyl group the lower locant (`C-2` from the left) puts the methyl group at `C-4`, giving **4-methylpentan-2-ol**. Numbering from the right wrongly yields `2-methylpentan-4-ol`, and `4-methylhexan-2-ol` double-counts the methyl carbon.",
      },
      {
        id: "s3-2-organic-classification-m5-q28",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Assign C-1 to the −CHO carbon and include it in the parent chain length",
        question: "What is the correct IUPAC name of the branched aldehyde `CH₃CH₂CH(CH₃)CHO`?",
        options: [
          "2-methylbutan-1-one",
          "3-methylbutanal",
          "2-methylbutanal",
          "2-ethylpropanal",
        ],
        answerIndex: 2,
        hints: [
          "In IUPAC naming of aldehydes, the carbon atom of `−CHO` is **C-1** and counts as part of the parent chain.",
          "Trace the longest chain starting from `−CHO`: `C-1 (CHO)` → `C-2 (CH)` → `C-3 (CH₂)` → `C-4 (CH₃)` (`butanal`), leaving one methyl branch on `C-2`.",
        ],
        explanation:
          "Starting at the aldehyde carbon as `C-1`, the longest continuous chain has 4 carbons (`butanal`) with a methyl substituent at `C-2`, giving **2-methylbutanal**. Writing `3-methylbutanal` numbers the chain from the wrong end instead of from the `−CHO` carbon, `2-ethylpropanal` fails to choose the longest 4-carbon chain, and the suffix `-one` belongs to ketones, where the `C=O` carbon is not at the end of the chain.",
      },
      {
        id: "s3-2-organic-classification-m5-q29",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Draw the erroneous name, then re-trace the true longest carbon chain",
        question:
          "A student draws a branched alkane and names it `3-ethyl-2-methylbutane`, failing to select the longest continuous carbon chain. What is the **correct** IUPAC name of the molecule drawn?",
        options: [
          "2,3-dimethylpentane",
          "3,4-dimethylpentane",
          "2-ethyl-3-methylbutane",
          "2,3-dimethylhexane",
        ],
        answerIndex: 0,
        hints: [
          "Sketch `CH₃−CH(CH₃)−CH(CH₂CH₃)−CH₃` and follow the bent chain from `C-1` through the `−CH₂CH₃` branch.",
          "The true longest chain has `5` carbons (`pentane`), with two methyl branches; number from the end giving the lower locants.",
        ],
        explanation:
          "Expanding `3-ethyl-2-methylbutane` gives `CH₃−CH(CH₃)−CH(CH₃)−CH₂CH₃`, whose longest continuous chain is **5 carbons** (`pentane`) rather than 4. Numbering from the left gives methyl groups at `C-2` and `C-3` (`2,3` beats `3,4`), yielding **2,3-dimethylpentane**. Keeping `3,4-dimethylpentane` numbers from the wrong end, and `2,3-dimethylhexane` adds an extra carbon (`8` carbons instead of `7`).",
      },
      {
        id: "s3-2-organic-classification-m5-q30",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Classify amines by counting carbon atoms bonded directly to nitrogen",
        question: "Which amine with molecular formula `C₄H₁₁N` is classified as a **tertiary (3°) amine**?",
        options: [
          "butan-1-amine, CH₃CH₂CH₂CH₂NH₂",
          "2-methylpropan-2-amine, (CH₃)₃CNH₂",
          "N-ethylethanamine, (CH₃CH₂)₂NH",
          "N,N-dimethylethanamine, CH₃CH₂N(CH₃)₂",
        ],
        answerIndex: 3,
        hints: [
          "For amines, count how many carbon atoms are bonded directly to the nitrogen atom (`1` = primary, `2` = secondary, `3` = tertiary).",
          "Beware of `(CH₃)₃CNH₂`: nitrogen is bonded to only ONE carbon atom and two hydrogens!",
        ],
        explanation:
          "In **N,N-dimethylethanamine** (`CH₃CH₂N(CH₃)₂`), the nitrogen atom is bonded directly to **three** carbon atoms (one ethyl group and two methyl groups, with zero `N−H` bonds), making it a tertiary (3°) amine. `2-methylpropan-2-amine` is a classic trap that is actually a primary (1°) amine (`R−NH₂`), while `N-ethylethanamine` (`R₂NH`) is secondary (2°).",
      },
      {
        id: "s3-2-organic-classification-m5-q31",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Enumerate halogen positions on both unbranched and branched C₄ skeletons",
        question: "How many **structural isomers** exist for monochlorinated alkanes with molecular formula `C₄H₉Cl`?",
        options: ["3", "4", "5", "2"],
        answerIndex: 1,
        hints: [
          "Start with the two carbon skeletons of `C₄H₁₀`: straight-chain `butane` and branched `2-methylpropane`.",
          "Count how many non-equivalent carbon positions exist on each skeleton for placing `−Cl`.",
        ],
        explanation:
          "The straight-chain butane skeleton gives 2 position isomers (`1-chlorobutane` and `2-chlorobutane`), and the branched `2-methylpropane` skeleton gives 2 more (`1-chloro-2-methylpropane` and `2-chloro-2-methylpropane`), for **4** structural isomers in total. Counting `3-chlorobutane` separately mistakenly duplicates `2-chlorobutane` numbered from the opposite end.",
      },
      {
        id: "s3-2-organic-classification-m5-q32",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "homologous-series-iupac",
        strategy: "Identify isomers that share the same functional group but differ in carbon-skeleton branching",
        question: "Which pair of organic compounds are **chain isomers** of one another?",
        options: [
          "butanoic acid and 2-methylpropanoic acid",
          "butanoic acid and ethyl ethanoate",
          "butan-1-ol and butan-2-ol",
          "but-1-yne and but-2-yne",
        ],
        answerIndex: 0,
        hints: [
          "Chain isomers have the same molecular formula and the same functional group, differing only in branching of the carbon backbone.",
          "Eliminate pairs that change the functional group or simply shift a group/multiple bond along the same unbranched chain.",
        ],
        explanation:
          "**Butanoic acid** (`CH₃CH₂CH₂COOH`) and **2-methylpropanoic acid** (`(CH₃)₂CHCOOH`) share molecular formula `C₄H₈O₂` and both contain the terminal carboxyl group, differing only in whether the carbon skeleton is unbranched or branched — so they are chain isomers. `Butanoic acid` and `ethyl ethanoate` are functional-group isomers, whereas `butan-1-ol`/`butan-2-ol` and `but-1-yne`/`but-2-yne` are position isomers.",
      },
      {
        id: "s3-2-organic-classification-m5-q33",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "homologous-series-iupac",
        strategy: "Check for N−H bonds when predicting intermolecular hydrogen bonding in isomeric amines",
        question:
          "Propan-1-amine (`CH₃CH₂CH₂NH₂`, bp `48 °C`) and `N,N-dimethylmethanamine` (`(CH₃)₃N`, bp `3 °C`) are structural isomers with formula `C₃H₉N`. Why does `N,N-dimethylmethanamine` have a much lower boiling point?",
        options: [
          "It is a completely non-polar molecule because three C−N dipoles cancel out in a planar ring",
          "It has weaker intramolecular C−N covalent bonds that break easily at room temperature",
          "It has no N−H bond, so it cannot form intermolecular hydrogen bonds between its own molecules",
          "It has a lower molar mass and fewer electrons, reducing its London dispersion forces",
        ],
        answerIndex: 2,
        hints: [
          "Both isomers have the exact same molar mass (`59.1 g mol⁻¹`), so compare the types of intermolecular forces in each pure liquid.",
          "Intermolecular hydrogen bonding requires H covalently bonded directly to F, O, or N.",
        ],
        explanation:
          "Because tertiary `(CH₃)₃N` has **no N−H bond**, its molecules cannot form intermolecular hydrogen bonds with one another and are held together only by weaker dipole–dipole and London dispersion forces, giving a much lower boiling point than primary `CH₃CH₂CH₂NH₂` (which has two `N−H` bonds for strong H-bonding). Both isomers have identical molar mass and boiling does not break covalent `C−N` bonds.",
      },
      {
        id: "s3-2-organic-classification-m5-q34",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Test internal carbon positions across all C₅ alkane skeletons while obeying carbon valency of 4",
        question: "How many **structural isomers** with molecular formula `C₅H₁₀O` belong to the **ketone** class?",
        options: ["2", "4", "5", "3"],
        answerIndex: 3,
        hints: [
          "A ketone requires an internal `C=O` carbon bonded to two other carbons — so it cannot sit on a terminal carbon OR on a carbon already bonded to three other carbons.",
          "Test the unbranched `pentane` skeleton (`C-2` and `C-3`) and the branched `2-methylbutane` skeleton (only its `C-3`, the one `CH₂` carbon).",
        ],
        explanation:
          "There are **3** ketone structural isomers of `C₅H₁₀O`: `pentan-2-one` (`CH₃COCH₂CH₂CH₃`), `pentan-3-one` (`CH₃CH₂COCH₂CH₃`), and `3-methylbutan-2-one` (`CH₃COCH(CH₃)₂`). The `2,2-dimethylpropane` skeleton has no internal carbon able to form `C=O` without exceeding 4 bonds. Answering `4` mistakenly counts `pentan-4-one` (identical to `pentan-2-one`) or includes an aldehyde.",
      },
      {
        id: "s3-2-organic-classification-m5-q35",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Choose the longest chain, then number from the end that gives the lowest locant set",
        question: "What is the correct IUPAC name of the branched halogenoalkane `CH₃CH(Cl)CH(CH₃)CH₂CH₃`?",
        options: [
          "4-chloro-3-methylpentane",
          "2-chloro-3-methylpentane",
          "3-methyl-2-chloropentane",
          "2-chloro-3-ethylbutane",
        ],
        answerIndex: 1,
        hints: [
          "The longest continuous carbon chain has `5` carbons (`pentane`), carrying one chloro and one methyl substituent.",
          "Number from the end that gives the lower locant set (`2, 3` from the left rather than `3, 4` from the right), then list the substituents alphabetically (`chloro` before `methyl`).",
        ],
        explanation:
          "The longest continuous chain has 5 carbons (`pentane`). Numbering from the left gives the substituents the locant set `2, 3` (chloro on `C-2`, methyl on `C-3`), which is lower than `3, 4` from the right, and listing the prefixes alphabetically gives **2-chloro-3-methylpentane**. Writing `4-chloro-3-methylpentane` numbers from the wrong end, `3-methyl-2-chloropentane` ignores alphabetical order, and `2-chloro-3-ethylbutane` fails to choose the longest 5-carbon chain.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M6 — Stereochemistry, ¹H NMR & Combined Elucidation [HL]
  // answerIndex spread: [5, 5, 5, 5]
  // ===========================================================================
  {
    id: "s3-2-organic-classification-m6",
    title: "MCQ Paper 6 · Stereochemistry, ¹H NMR & Combined Elucidation [HL]",
    level: "HL",
    questions: [
      {
        id: "s3-2-organic-classification-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Connect restricted C=C rotation to breaking side-on p-orbital overlap",
        question:
          "Why do `(E)-but-2-ene` and `(Z)-but-2-ene` not interconvert spontaneously at room temperature?",
        options: [
          "The σ bond between the two `sp²` carbons prevents any bond bending or stretching.",
          "Steric repulsion between hydrogen atoms permanently locks both methyl groups.",
          "The two `C=C` carbon atoms are held together by electrostatic ionic attractions.",
          "Rotation breaks the side-on p-orbital overlap of the π bond, requiring high energy.",
        ],
        answerIndex: 3,
        hints: [
          "Recall how a `C=C` π bond is formed from two parallel atomic p orbitals.",
          "What happens to that parallel p-orbital overlap if one carbon twists by `90°` relative to the other?",
        ],
        explanation:
          "Twisting one `sp²` carbon by `90°` destroys the **side-on overlap of parallel p orbitals forming the π bond** (costing ~`260 kJ mol⁻¹`), which locks `(E)` and `(Z)` isomers apart at room temperature. Unlike a π bond, a single σ bond is cylindrically symmetrical and rotates freely.",
      },
      {
        id: "s3-2-organic-classification-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Check each C=C carbon for two identical attached substituents",
        question: "Which alkene does **not** exhibit cis–trans (E/Z) stereoisomerism?",
        options: [
          "`1,2-dibromoethene`, `BrHC=CHBr`",
          "`2-methylpent-2-ene`, `(CH₃)₂C=CHCH₂CH₃`",
          "`hex-3-ene`, `CH₃CH₂CH=CHCH₂CH₃`",
          "`1-chloropropene`, `ClHC=CHCH₃`",
        ],
        answerIndex: 1,
        hints: [
          "E/Z isomerism fails if EITHER carbon of the `C=C` bond carries **two identical groups**.",
          "Inspect the substituents on C-2 of `(CH₃)₂C=CHCH₂CH₃`.",
        ],
        explanation:
          "In **`2-methylpent-2-ene`** (`(CH₃)₂C=CHCH₂CH₃`), C-2 is bonded to **two identical `−CH₃` groups**, so swapping them gives the identical molecule and no E/Z isomerism occurs. Students often eliminate `1-chloropropene` because it starts at C-1, overlooking that C-1 carries two *different* groups (`−H` and `−Cl`).",
      },
      {
        id: "s3-2-organic-classification-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Break CIP carbon ties by listing bonded atoms in descending Z order",
        question:
          "According to Cahn–Ingold–Prelog (CIP) priority rules, which order ranks these four carbon-bonded substituents from **highest** to **lowest** priority?",
        options: [
          "`−CH₂OH` > `−CH₂Cl` > `−CH₂CH₃` > `−CH₃`",
          "`−CH₂CH₃` > `−CH₂Cl` > `−CH₂OH` > `−CH₃`",
          "`−CH₂Cl` > `−CH₂OH` > `−CH₂CH₃` > `−CH₃`",
          "`−CH₂Cl` > `−CH₂CH₃` > `−CH₂OH` > `−CH₃`",
        ],
        answerIndex: 2,
        hints: [
          "All four substituents attach via a carbon atom (`Z = 6`), so list the three atoms bonded to that carbon in decreasing `Z` order.",
          "Compare the highest-`Z` atom on each list: `Cl (17)` vs `O (8)` vs `C (6)` vs `H (1)`.",
        ],
        explanation:
          "Moving one bond outward from the tied first carbon gives `(Cl, H, H)` for `−CH₂Cl`, `(O, H, H)` for `−CH₂OH`, `(C, H, H)` for `−CH₂CH₃`, and `(H, H, H)` for `−CH₃`. Ranking by descending atomic number (`Cl = 17 > O = 8 > C = 6 > H = 1`) yields **`−CH₂Cl > −CH₂OH > −CH₂CH₃ > −CH₃`**. Ranking by chain length wrongly puts ethyl ahead of `−CH₂OH`.",
      },
      {
        id: "s3-2-organic-classification-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Rank directly bonded atoms by atomic number Z (never total molar mass)",
        question:
          "In a stereoisomer of `3-fluoropent-2-ene`, `CH₃CH=C(F)CH₂CH₃`, the `−CH₃` group (on C-2) and the `−CH₂CH₃` group (on C-3) lie on **opposite sides** of the `C=C` bond. What is the correct IUPAC designation?",
        options: [
          "`(Z)-3-fluoropent-2-ene`, because priority-1 `−CH₃` and `−F` lie on the same side.",
          "`(E)-3-fluoropent-2-ene`, because `−CH₂CH₃` has higher molar mass than `−F`.",
          "`(E)-3-fluoropent-2-ene`, because both alkyl chains lie trans across `C=C`.",
          "`(Z)-3-fluoropent-2-ene`, because `−H` and `−F` lie on the same side of `C=C`.",
        ],
        answerIndex: 0,
        hints: [
          "On C-3, compare atomic number `Z` of the directly bonded atom: `−F (Z = 9)` vs `−CH₂CH₃ (C, Z = 6)`—do NOT compare molar mass (`19` vs `29`)!",
          "On C-2, `−CH₃` (`Z = 6`) beats `−H` (`Z = 1`). If `−CH₃` and `−CH₂CH₃` are on opposite sides, where are priority-1 `−CH₃` and priority-1 `−F`?",
        ],
        explanation:
          "On C-2, `−CH₃` is priority 1; on C-3, **`−F (Z = 9)` outranks `−CH₂CH₃ (C, Z = 6)`** despite fluorine's smaller molar mass (`19 < 29`). Placing `−CH₃` opposite `−CH₂CH₃` puts priority-1 `−CH₃` and priority-1 `−F` on the **same side** → **`(Z)-3-fluoropent-2-ene`**. Equating *trans* alkyl chains with `(E)` or ranking by molar mass are both classic HL traps.",
      },
      {
        id: "s3-2-organic-classification-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Check for two different ring carbons each carrying two distinct groups",
        question: "Which saturated cyclic hydrocarbon exhibits **cis–trans stereoisomerism**?",
        options: [
          "`1,1-dimethylcyclohexane`",
          "`1,4-dimethylcyclohexane`",
          "`Methylcyclohexane`",
          "`Ethylcyclopentane`",
        ],
        answerIndex: 1,
        hints: [
          "A cyclic ring restricts C−C single-bond rotation, just like a `C=C` π bond.",
          "For *cis*/*trans* isomers to exist, TWO different ring carbons must each carry two different substituents (`−H` and `−CH₃`).",
        ],
        explanation:
          "In **`1,4-dimethylcyclohexane`**, both C-1 and C-4 carry two different groups (`−H` and `−CH₃`), so the two methyl groups can sit on the same face of the ring (*cis*) or on opposite faces (*trans*). `1,1-dimethylcyclohexane` puts both methyls on the same carbon, while monosubstituted rings have only one substituted carbon and cannot form *cis*/*trans* pairs.",
      },
      {
        id: "s3-2-organic-classification-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Check whether the α-carbon carries four different groups",
        question: "Which amino acid is **achiral** (does not exhibit optical isomerism)?",
        options: [
          "Alanine, `H₂NCH(CH₃)COOH`",
          "Serine, `H₂NCH(CH₂OH)COOH`",
          "Cysteine, `H₂NCH(CH₂SH)COOH`",
          "Glycine, `H₂NCH₂COOH`",
        ],
        answerIndex: 3,
        hints: [
          "Inspect the central α-carbon located between `−NH₂` and `−COOH` in each amino acid.",
          "Which α-carbon is bonded to **two identical hydrogen atoms** (`−CH₂−`)?",
        ],
        explanation:
          "In **glycine** (`H₂NCH₂COOH`), the central carbon is bonded to **two identical `−H` atoms**, so it has no chiral carbon and is superimposable on its mirror image (achiral). Alanine, serine, and cysteine each carry four distinct groups (`−H`, `−NH₂`, `−COOH`, and a unique side chain `−R`) and therefore exist as enantiomer pairs.",
      },
      {
        id: "s3-2-organic-classification-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Count both chiral centres (n) and E/Z double bonds (m) for 2^(n + m)",
        question:
          "How many **configurational stereoisomers** exist in total for `4,5-dichlorohex-2-ene`, `CH₃CH=CHCH(Cl)CH(Cl)CH₃`?",
        options: [
          "8 stereoisomers",
          "4 stereoisomers",
          "6 stereoisomers",
          "2 stereoisomers",
        ],
        answerIndex: 0,
        hints: [
          "Check `C2=C3` for E/Z isomerism (`m = 1`), and inspect BOTH `C-4` and `C-5` for four different attached groups (`n = 2`).",
          "Because the two ends of the chain differ (`−CH=CHCH₃` vs `−CH₃`), there is no internal symmetry—evaluate `2^(n + m)`!",
        ],
        explanation:
          "`4,5-dichlorohex-2-ene` has one E/Z double bond (`C2=C3`, `m = 1`) and two asymmetric chiral centres (`C-4` and `C-5`, `n = 2`) with no internal mirror plane: `N = 2^(2 + 1) = 2³ = 8` configurational stereoisomers. Forgetting either the E/Z bond (`2² = 4`) or adding `2 + 2 + 2 = 6` instead of multiplying is a frequent exam error.",
      },
      {
        id: "s3-2-organic-classification-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Distinguish achiral properties from chiral interactions of enantiomers",
        question:
          "Which statement about a pure pair of enantiomers, `(+)-2-bromobutane` and `(−)-2-bromobutane`, is **correct**?",
        options: [
          "They have different boiling points and can be separated by fractional distillation.",
          "They react at different rates with aqueous sodium hydroxide, an achiral reagent.",
          "They have identical IR spectra and achiral reactions, but interact differently with chiral molecules.",
          "They rotate plane-polarized light in the same direction but by different angles.",
        ],
        answerIndex: 2,
        hints: [
          "Enantiomers have identical bond lengths, bond energies, and overall polarity.",
          "In what two ways do enantiomers actually differ experimentally?",
        ],
        explanation:
          "Enantiomers share **identical physical properties** (boiling point, melting point, solubility, IR and NMR spectra) and **identical reactivity with achiral reagents** (like aqueous `NaOH`), differing ONLY in the **direction they rotate plane-polarized light** (equal angle, opposite signs) and their **interactions with other chiral molecules** (such as enzymes or chiral catalysts). Claiming they react differently with achiral reagents or separate by distillation are classic traps.",
      },
      {
        id: "s3-2-organic-classification-m6-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "State",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Match spectroscopic techniques to regions of the electromagnetic spectrum",
        question:
          "Which region of the electromagnetic spectrum provides the photons absorbed by hydrogen nuclei during ¹H NMR spectroscopy?",
        options: [
          "Infrared radiation",
          "Radio waves",
          "Ultraviolet radiation",
          "Visible light",
        ],
        answerIndex: 1,
        hints: [
          "Nuclear spin energy gaps inside an applied magnetic field `B₀` are very tiny compared with electronic or vibrational transitions.",
          "Which low-energy, long-wavelength region lies below microwaves and infrared?",
        ],
        explanation:
          "¹H NMR spectroscopy uses low-energy **radio waves** to excite proton nuclear spin transitions in a strong magnetic field `B₀`. Infrared radiation excites molecular bond vibrations (IR spectroscopy), while UV/visible light excites electronic transitions.",
      },
      {
        id: "s3-2-organic-classification-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Group chemically equivalent isopropyl methyls when counting NMR signals",
        question:
          "How many distinct signals appear in the ¹H NMR spectrum of `3-methylbutan-2-one`, `CH₃COCH(CH₃)₂`?",
        options: [
          "3 signals",
          "2 signals",
          "4 signals",
          "5 signals",
        ],
        answerIndex: 0,
        hints: [
          "Identify the distinct groups attached to `C=O`: `−CH₃` on the left and `−CH(CH₃)₂` on the right.",
          "Are the two `−CH₃` groups on the isopropyl end chemically equivalent to each other? Yes!",
        ],
        explanation:
          "`3-methylbutan-2-one` has **3** chemically distinct proton environments: `CH₃−C(=O)−` (`3H` singlet), `−CH(CH₃)₂` methine (`1H` septet), and the two equivalent isopropyl `−CH₃` groups (`6H` doublet). Counting the two equivalent methyls separately wrongly gives `4`, while forgetting the methine `H` wrongly gives `2`.",
      },
      {
        id: "s3-2-organic-classification-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Rank deshielding by directly attached O vs adjacent C=O vs saturated alkyl",
        question:
          "Which sequence lists the methyl (`−CH₃`) protons of ethane (`CH₃CH₃`), propanone (`CH₃COCH₃`), and methoxymethane (`CH₃OCH₃`) in order of **increasing** ¹H NMR chemical shift (`δ`, lowest to highest)?",
        options: [
          "`CH₃OCH₃` < `CH₃COCH₃` < `CH₃CH₃`",
          "`CH₃CH₃` < `CH₃OCH₃` < `CH₃COCH₃`",
          "`CH₃COCH₃` < `CH₃CH₃` < `CH₃OCH₃`",
          "`CH₃CH₃` < `CH₃COCH₃` < `CH₃OCH₃`",
        ],
        answerIndex: 3,
        hints: [
          "Compare IB Data Booklet `δ` ranges: `R−CH₃` (`0.9–1.0 ppm`), `R−CO−CH₃` (`2.0–2.7 ppm`), and `R−O−CH₃` (`3.3–3.7 ppm`).",
          "Direct attachment of the carbon to electronegative `−O−` withdraws more electron density than attachment to a carbonyl carbon (`C=O`).",
        ],
        explanation:
          "Deshielding increases as electron-withdrawing groups pull electron density away from the protons: saturated **`CH₃CH₃` (`~0.9 ppm`) < `CH₃COCH₃` (`~2.1 ppm`) < `CH₃OCH₃` (`~3.3 ppm`)**. Reversing the order confuses higher `δ` (downfield/left) with greater shielding, and swapping propanone and methoxymethane underestimates the direct inductive pull of `−O−`.",
      },
      {
        id: "s3-2-organic-classification-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Scale the relative NMR integration ratio to match the molecular formula H count",
        question:
          "A saturated acyclic ether (`C₄H₁₀O`, `M⁺ = 74`) shows two ¹H NMR signals with a relative integration ratio of `2 : 3` (a quartet and a triplet). How many protons actually correspond to each signal?",
        options: [
          "2 protons (quartet) and 3 protons (triplet)",
          "3 protons (quartet) and 7 protons (triplet)",
          "4 protons (quartet) and 6 protons (triplet)",
          "5 protons (quartet) and 5 protons (triplet)",
        ],
        answerIndex: 2,
        hints: [
          "Remember that the integration trace shows only the **simplest relative ratio** of protons, not necessarily the absolute count!",
          "The formula `C₄H₁₀O` contains `10` H atoms in total, whereas `2 + 3 = 5`—what multiplier scales `5` to `10`?",
        ],
        explanation:
          "Because `C₄H₁₀O` contains **10 hydrogen atoms**, the simplified `2 : 3` integration ratio (sum `5`) must be multiplied by 2 to give **4 protons (quartet) and 6 protons (triplet)**—confirming two symmetrical ethyl groups in `ethoxyethane` (`CH₃CH₂OCH₂CH₃`). Reading `2 : 3` literally as 2H and 3H ignores half the hydrogens in the molecular formula.",
      },
      {
        id: "s3-2-organic-classification-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Apply n + 1 splitting and Cl deshielding to 1,1-dichloroethane",
        question:
          "What high-resolution ¹H NMR splitting pattern and relative shift order are predicted for `1,1-dichloroethane`, `CH₃CHCl₂`?",
        options: [
          "A `1H` quartet (further downfield) and a `3H` doublet (further upfield)",
          "A `1H` doublet (further downfield) and a `3H` quartet (further upfield)",
          "A single `4H` singlet because both carbons belong to the same ethyl chain",
          "A `1H` triplet (further downfield) and a `3H` singlet (further upfield)",
        ],
        answerIndex: 0,
        hints: [
          "The `−CHCl₂` proton (`1H`) sits directly on the carbon bonded to TWO electronegative Cl atoms (further downfield) and is adjacent to `−CH₃` (`n = 3`).",
          "The `−CH₃` protons (`3H`) sit further upfield and are adjacent to `−CHCl₂` (`n = 1`).",
        ],
        explanation:
          "In `CH₃CHCl₂`, the strongly deshielded `−CHCl₂` proton (`1H`) couples to `n = 3` adjacent methyl protons → **1H quartet (downfield)**, while the `−CH₃` protons (`3H`) couple to `n = 1` adjacent methine proton → **3H doublet (upfield)**. Swapping to `1H doublet + 3H quartet` is the classic mistake of counting protons on the same carbon instead of the adjacent carbon.",
      },
      {
        id: "s3-2-organic-classification-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Count adjacent non-equivalent H carefully for CHCl₂−CH₂Cl",
        question:
          "What high-resolution ¹H NMR splitting pattern is observed for `1,1,2-trichloroethane`, `CHCl₂CH₂Cl`?",
        options: [
          "A `1H` doublet and a `2H` triplet",
          "A `1H` triplet and a `2H` doublet",
          "A `1H` singlet and a `2H` singlet",
          "A `1H` quartet and a `2H` triplet",
        ],
        answerIndex: 1,
        hints: [
          "For the `1H` signal (`−CHCl₂`), count non-equivalent protons on the adjacent `−CH₂Cl` carbon (`n = 2`).",
          "For the `2H` signal (`−CH₂Cl`), count non-equivalent protons on the adjacent `−CHCl₂` carbon (`n = 1`).",
        ],
        explanation:
          "In `CHCl₂CH₂Cl`, the `−CHCl₂` proton (`1H`) has `n = 2` adjacent protons on `−CH₂Cl`, splitting into a **`1H` triplet** (`1 : 2 : 1`), while the `−CH₂Cl` protons (`2H`) have `n = 1` adjacent proton on `−CHCl₂`, splitting into a **`2H` doublet** (`1 : 1`). Predicting a `1H doublet + 2H triplet` reverses `n` by counting self-protons instead of neighbours.",
      },
      {
        id: "s3-2-organic-classification-m6-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Combine aldehyde δ (9.4–10.0 ppm), absence of IR O−H, and 9H singlet",
        question:
          "Compound **P** (`C₅H₁₀O`) shows a strong sharp IR band at `1725 cm⁻¹` with **no** broad absorption above `2500 cm⁻¹`. Its ¹H NMR spectrum consists of just **two singlets**: `δ = 9.5 ppm` (`1H`) and `δ = 1.1 ppm` (`9H`). What is **P**?",
        options: [
          "`2,2-dimethylpropanoic acid`, `(CH₃)₃CCOOH`",
          "`3-methylbutanal`, `(CH₃)₂CHCH₂CHO`",
          "`2,2-dimethylpropan-1-ol`, `(CH₃)₃CCH₂OH`",
          "`2,2-dimethylpropanal`, `(CH₃)₃CCHO`",
        ],
        answerIndex: 3,
        hints: [
          "No broad IR band above `2500 cm⁻¹` rules out carboxylic acids and alcohols; the `1H` peak at `9.5 ppm` sits in the aldehyde `R−CHO` range (`9.4–10.0 ppm`).",
          "A `9H` singlet requires three equivalent `−CH₃` groups attached to a quaternary carbon with zero adjacent H (`(CH₃)₃C−`).",
        ],
        explanation:
          "The `1725 cm⁻¹` IR peak (no `O−H`) and the **`1H` singlet at `9.5 ppm`** confirm an aldehyde `−CHO` with no adjacent H, while the **`9H` singlet at `1.1 ppm`** confirms a *tert*-butyl group `(CH₃)₃C−` → **`2,2-dimethylpropanal` (`(CH₃)₃CCHO`)**. `2,2-dimethylpropanoic acid` has formula `C₅H₁₀O₂` and a broad acid `O−H` band, while `3-methylbutanal` would show 4 split signals.",
      },
      {
        id: "s3-2-organic-classification-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Combine aldehyde doublet at 9.6 ppm with isopropyl 6H doublet",
        question:
          "Compound **R** (`C₄H₈O`) shows a sharp IR peak at `1725 cm⁻¹` (no broad `O−H`) and three ¹H NMR signals: `δ = 9.6 ppm` (`1H` doublet), `δ = 2.4 ppm` (`1H` multiplet), and `δ = 1.1 ppm` (`6H` doublet). Identify **R**.",
        options: [
          "Butanal, `CH₃CH₂CH₂CHO`",
          "Butanone, `CH₃COCH₂CH₃`",
          "`2-methylpropanal`, `(CH₃)₂CHCHO`",
          "`2-methylpropanoic acid`, `(CH₃)₂CHCOOH`",
        ],
        answerIndex: 2,
        hints: [
          "The `1H` peak at `9.6 ppm` (with no IR `O−H`) confirms an aldehyde (`−CHO`), immediately ruling out `butanone` and `2-methylpropanoic acid`.",
          "Look at the `6H` doublet (`1.1 ppm`) and notice `−CHO` is a **doublet** (`n = 1` adjacent methine proton, not `2`!).",
        ],
        explanation:
          "The **`1H` doublet at `9.6 ppm`** proves an aldehyde group attached to a single `−CH−` carbon (`n = 1`), and the **`6H` doublet at `1.1 ppm`** proves two equivalent methyl groups on that same methine carbon → **`2-methylpropanal` (`(CH₃)₂CHCHO`)**. Straight-chain `butanal` would give 4 NMR signals (including a `1H` triplet at `9.8 ppm` and a `3H` triplet upfield).",
      },
      {
        id: "s3-2-organic-classification-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Pair absence of IR O−H/C=O with monosubstituted phenyl + −OCH₂CH₃ NMR motif",
        question:
          "Compound **S** (`C₈H₁₀O`, `M⁺ = 122`) shows **no** broad IR peak above `3100 cm⁻¹` and **no** peak near `1720 cm⁻¹`. Its ¹H NMR spectrum has three regions: `δ = 6.9–7.3 ppm` (`5H` multiplet), `δ = 4.0 ppm` (`2H` quartet), and `δ = 1.4 ppm` (`3H` triplet). Deduce the structure of **S**.",
        options: [
          "`1-phenylethanol`, `C₆H₅CH(OH)CH₃`",
          "`Ethoxybenzene`, `C₆H₅OCH₂CH₃`",
          "`(Methoxymethyl)benzene`, `C₆H₅CH₂OCH₃`",
          "`2-phenylethanol`, `C₆H₅CH₂CH₂OH`",
        ],
        answerIndex: 1,
        hints: [
          "No broad IR band above `3100 cm⁻¹` eliminates every alcohol (`−OH`), confirming an aromatic **ether** (`IHD = 4` = benzene ring only).",
          "Look at the classic **2H quartet (`4.0 ppm`, next to `−O−`) + 3H triplet (`1.4 ppm`)**—which alkyl group is attached to oxygen?",
        ],
        explanation:
          "Absence of IR `O−H` confirms an ether (`C₈H₁₀O`, `IHD = 4`), `5H` at `6.9–7.3 ppm` confirms a monosubstituted phenyl ring (`C₆H₅−`), and the **`2H` quartet (`4.0 ppm`) + `3H` triplet (`1.4 ppm`)** proves an ethoxy group (`−OCH₂CH₃`) → **ethoxybenzene**. `(Methoxymethyl)benzene` would instead give two unsplit singlets (`2H` and `3H`), while both alcohols would show a broad `3200–3600 cm⁻¹` IR peak.",
      },
      {
        id: "s3-2-organic-classification-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Combine two-singlet 1 : 3 NMR symmetry with MS m/z = 57 and 43",
        question:
          "Compound **T** (`C₆H₁₂O`, `M⁺ = 100`; `C = 12, H = 1, O = 16`) shows a strong sharp IR band at `1710 cm⁻¹` (no `O−H`), major MS peaks at `m/z = 57` and `m/z = 43`, and a ¹H NMR spectrum with **only two singlets**: `δ = 2.1 ppm` (`3H`) and `δ = 1.1 ppm` (`9H`). Identify **T**.",
        options: [
          "`3,3-dimethylbutan-2-one`, `CH₃COC(CH₃)₃`",
          "`Hexan-2-one`, `CH₃COCH₂CH₂CH₂CH₃`",
          "`2-methylpentan-3-one`, `(CH₃)₂CHCOCH₂CH₃`",
          "`Hexanal`, `CH₃CH₂CH₂CH₂CH₂CHO`",
        ],
        answerIndex: 0,
        hints: [
          "Only **two singlets** (`3H` at `2.1 ppm` and `9H` at `1.1 ppm`) means there is ZERO spin–spin splitting anywhere in the molecule!",
          "Match `3H` at `2.1 ppm` (`CH₃−C(=O)−`, giving `CH₃CO⁺` at `m/z = 43`) with `9H` at `1.1 ppm` (`−C(CH₃)₃`, giving `C₄H₉⁺` at `m/z = 57`).",
        ],
        explanation:
          "**`3,3-dimethylbutan-2-one`** (`CH₃COC(CH₃)₃`) has a sharp ketone `C=O` (`1710 cm⁻¹`), cleaves into `C₄H₉⁺` (`m/z = 57`) and `CH₃CO⁺` (`m/z = 43`), and produces exactly **two singlets** (`3H` at `2.1 ppm` and `9H` at `1.1 ppm`). Seeing `m/z = 57` sometimes tricks students into picking `2-methylpentan-3-one` (`C₂H₅CO⁺ = 57`), overlooking that it would show 4 split NMR signals (septet, doublet, quartet, triplet).",
      },
      {
        id: "s3-2-organic-classification-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Use 4H aromatic integration + acid IR/NMR to identify a disubstituted ring",
        question:
          "Compound **U** (`C₈H₈O₂`, `M⁺ = 136`) exhibits a sharp IR peak at `1690 cm⁻¹` and a very broad band from `2500–3000 cm⁻¹`. Its ¹H NMR spectrum displays three regions: `δ = 11.8 ppm` (`1H` broad singlet), `δ = 7.2–8.0 ppm` (`4H` aromatic multiplet), and `δ = 2.4 ppm` (`3H` singlet). What is **U**?",
        options: [
          "`Methyl benzoate`, `C₆H₅COOCH₃`",
          "`2-phenylethanoic acid`, `C₆H₅CH₂COOH`",
          "`4-methylbenzoic acid`, `CH₃C₆H₄COOH`",
          "`Phenyl ethanoate`, `CH₃COOC₆H₅`",
        ],
        answerIndex: 2,
        hints: [
          "The very broad `2500–3000 cm⁻¹` IR trough and `11.8 ppm` `1H` singlet prove a **carboxylic acid (`−COOH`)**, eliminating both esters.",
          "Count the aromatic ring integration (`4H`, NOT `5H`!) and the `3H` singlet (`−CH₃`, NOT a `2H` `−CH₂−` singlet!).",
        ],
        explanation:
          "IR (`1690 cm⁻¹` + very broad `2500–3000 cm⁻¹`) and NMR (`11.8 ppm` `1H` singlet) establish a carboxylic acid, while **`4H` aromatic integration** proves a **disubstituted benzene ring** (`−C₆H₄−`) carrying `−COOH` and `−CH₃` (`2.4 ppm`, `3H` singlet) → **`4-methylbenzoic acid`**. Choosing `2-phenylethanoic acid` ignores that a monosubstituted ring integrates to `5H` and has a `2H` `−CH₂−` singlet rather than a `3H` methyl singlet.",
      },
      {
        id: "s3-2-organic-classification-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Identify two distinct ethyl groups from two quartets + two triplets in an ester",
        question:
          "An ester **V** (`C₅H₁₀O₂`, `M⁺ = 102`; `C = 12, H = 1, O = 16`) shows a strong sharp IR band at `1740 cm⁻¹` (no `O−H`), an MS base peak at `m/z = 57` (negligible `m/z = 43`), and four ¹H NMR signals: `δ = 4.1 ppm` (`2H` quartet), `δ = 2.3 ppm` (`2H` quartet), `δ = 1.25 ppm` (`3H` triplet), and `δ = 1.15 ppm` (`3H` triplet). Identify **V**.",
        options: [
          "`Methyl butanoate`, `CH₃CH₂CH₂COOCH₃`",
          "`Propyl ethanoate`, `CH₃COOCH₂CH₂CH₃`",
          "`Propan-2-yl ethanoate`, `CH₃COOCH(CH₃)₂`",
          "`Ethyl propanoate`, `CH₃CH₂COOCH₂CH₃`",
        ],
        answerIndex: 3,
        hints: [
          "Count the splitting motifs: **TWO separate `2H` quartets** (`4.1` and `2.3 ppm`) and **TWO separate `3H` triplets** (`1.25` and `1.15 ppm`), with NO singlets!",
          "Confirm MS: `102 − 57 = 45` (loss of `C₂H₅O•`, leaving `C₂H₅CO⁺` at `m/z = 57`).",
        ],
        explanation:
          "Two distinct ethyl motifs—`−O−CH₂CH₃` (`4.1 ppm` `2H` quartet + `1.25 ppm` `3H` triplet) and `CH₃CH₂−C(=O)−` (`2.3 ppm` `2H` quartet + `1.15 ppm` `3H` triplet)—together with `C₂H₅CO⁺` at `m/z = 57` (`102 − 45`) uniquely identify **`ethyl propanoate` (`CH₃CH₂COOCH₂CH₃`)**. Every other `C₅H₁₀O₂` ester listed contains a `3H` singlet (`−OCH₃` or `CH₃CO−`) and cannot produce two quartets.",
      },
    ],
  },
];
