import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3 — IUPAC, Isomerism, IHD, Mass Spec & IR Spectroscopy [SL]
  // ===========================================================================
  {
    id: "s3-2-organic-classification-p3",
    title: "Written Set 3 · IUPAC, Isomerism, IHD, MS & IR [SL/HL]",
    level: "SL",
    questions: [
      {
        id: "s3-2-organic-classification-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "homologous-series-iupac",
        strategy: "Use official IB functional group names and recall skeletal formula rules",
        marks: 3,
        question:
          "For the compound `CH₃CH(OH)CH₂CONH₂`, state the official IB names of the **two functional groups** present, and explain why the hydrogen atoms in `−OH` and `−NH₂` must still be drawn explicitly in its skeletal formula.",
        hints: [
          "Avoid writing compound classes ('alcohol', 'amide'); use the IB functional group names for `−OH` and `−CONH₂`.",
          "Think about which hydrogen atoms are omitted by convention in zig-zag skeletal formulas.",
        ],
        modelAnswer:
          "The two functional groups present in CH₃CH(OH)CH₂CONH₂ are the hydroxyl group (−OH) and the amido group (−CONH₂). In a skeletal formula, only hydrogen atoms bonded to carbon (C−H) are omitted and implied by carbon's tetravalency; hydrogen atoms bonded directly to heteroatoms such as oxygen and nitrogen must always be written explicitly to show the correct bonding and functional group.",
        markScheme: [
          {
            point: "Identifies −OH as the hydroxyl functional group (not 'alcohol').",
            keywords: ["hydroxyl"],
          },
          {
            point: "Identifies −CONH₂ as the amido functional group (not the class name 'amide').",
            keywords: ["amido"],
          },
          {
            point: "Explains that skeletal formulas omit only C−H hydrogens (bonded to carbon), so heteroatom hydrogens on O and N must be drawn explicitly.",
            keywords: ["bonded to carbon", "c-h", "heteroatom"],
          },
        ],
        commonError:
          "Writing the compound classes ('alcohol' and 'amide') instead of the functional group names ('hydroxyl' and 'amido'), or splitting `−CONH₂` into ketone and amino groups.",
      },
      {
        id: "s3-2-organic-classification-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "homologous-series-iupac",
        strategy: "Link chain length to LDFs for boiling point and hydrophobic tail disruption for solubility",
        marks: 4,
        question:
          "Describe and explain how (a) boiling point and (b) solubility in water change along the straight-chain carboxylic acid homologous series from ethanoic acid (`CH₃COOH`) to hexanoic acid (`C₅H₁₁COOH`).",
        hints: [
          "As each `−CH₂−` unit is added, how do electron cloud size and London dispersion forces change?",
          "Compare the constant hydrophilic `−COOH` head with the lengthening non-polar hydrocarbon chain when mixing with water.",
        ],
        modelAnswer:
          "(a) Boiling point increases gradually from ethanoic acid to hexanoic acid because adding successive −CH₂− units enlarges the molecule and its electron cloud, producing stronger London dispersion forces that require more thermal energy to overcome. (b) Water solubility decreases markedly along the series because the lengthening non-polar hydrophobic hydrocarbon tail cannot hydrogen-bond with water and disrupts water's hydrogen-bonding network, outweighing the attraction of the single polar −COOH group.",
        markScheme: [{"point":"(a) States that the boiling point increases along the series.","keywords":["boiling point increases","boiling points increase","boiling point rises","boiling points rise","boiling point goes up","boiling points go up","increases gradually","higher boiling point"]},{"point":"(a) Explains this: larger molecules have more electrons, so the London dispersion forces between them are stronger.","keywords":["london","dispersion force","electron cloud","more electrons","van der waals"]},{"point":"(b) States that solubility in water decreases as carbon chain length increases.","keywords":["solubility decreases","solubility in water decreases","solubility falls","solubility in water falls","solubility goes down","solubility in water goes down","less soluble"]},{"point":"(b) Explains this: the longer non-polar (hydrophobic) hydrocarbon chain cannot form hydrogen bonds with water, or it disrupts the hydrogen bonding between water molecules. (Either idea earns the mark.)","keywords":["hydrophobic","non-polar","nonpolar","non polar","disrupts","cannot hydrogen-bond","cannot hydrogen bond","cannot form hydrogen bonds","can't form hydrogen bonds","can't hydrogen bond"]}],
        commonError:
          "Claiming that longer-chain carboxylic acids lose their ability to hydrogen-bond or attributing boiling-point increases to breaking covalent bonds.",
      },
      {
        id: "s3-2-organic-classification-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Apply lowest locant set, ester C(=O)|O−R' split, and C-1 nitrile numbering",
        marks: 3,
        question:
          "Deduce the systematic IUPAC name for each of the following organic compounds, briefly justifying the chain numbering or ester orientation in each case: (a) `CH₃CH₂CH(CH₃)CH(Cl)CH₃`, (b) `HCOOCH(CH₃)₂`, and (c) `CH₃CH(CH₃)CH₂CN`.",
        hints: [
          "For (a), number from the end that gives the lowest locant set (`{2, 3}` vs `{3, 4}`) and list substituents alphabetically.",
          "For (b), slice `H−C(=O) | O−CH(CH₃)₂`; for (c), remember the nitrile carbon `−C≡N` is automatically C-1 of the parent chain!",
        ],
        modelAnswer:
          "(a) 2-chloro-3-methylpentane: the longest chain has 5 carbons (pentane), numbering from right to left gives the lower locant set {2, 3} rather than {3, 4}, and chloro precedes methyl alphabetically. (b) Propan-2-yl methanoate (1-methylethyl methanoate): the branched 3-carbon group bonded to the single-bonded oxygen is propan-2-yl, and the 1-carbon acyl group HCOO− is methanoate. (c) 3-methylbutanenitrile: including the nitrile carbon as C-1 gives a 4-carbon parent chain (butanenitrile) with a methyl branch at C-3.",
        markScheme: [
          {
            point: "Correctly names (a) 2-chloro-3-methylpentane with right-to-left numbering justified.",
            keywords: ["2-chloro-3-methylpentane"],
          },
          {
            point: "Correctly names (b) propan-2-yl methanoate (accept 1-methylethyl methanoate) with alkyl/alkanoate orientation.",
            keywords: ["propan-2-yl methanoate", "1-methylethyl methanoate"],
          },
          {
            point: "Correctly names (c) 3-methylbutanenitrile, counting the −CN carbon as C-1.",
            keywords: ["3-methylbutanenitrile"],
          },
        ],
        commonError:
          "Excluding the nitrile carbon to write `2-methylpropanenitrile` for (c), or reversing the ester in (b) to write a propanoate name.",
      },
      {
        id: "s3-2-organic-classification-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Enumerate both C₄ skeletons systematically and count α-carbon neighbours",
        marks: 4,
        question:
          "Write the condensed structural formulas and IUPAC names of all **four** structural isomers of `C₄H₁₀O` that belong to the alcohol class, and classify each isomer as primary (1°), secondary (2°), or tertiary (3°).",
        hints: [
          "Start with the unbranched `butane` chain (`2` distinct positions for `−OH`), then use the branched `2-methylpropane` skeleton (`2` distinct positions).",
          "For alcohols, classify 1°/2°/3° by counting how many carbon atoms are bonded directly to the carbon carrying `−OH`.",
        ],
        modelAnswer:
          "1. CH₃CH₂CH₂CH₂OH — butan-1-ol: primary (1°) alcohol (α-carbon bonded to 1 carbon). 2. CH₃CH(OH)CH₂CH₃ — butan-2-ol: secondary (2°) alcohol (α-carbon bonded to 2 carbons). 3. (CH₃)₂CHCH₂OH — 2-methylpropan-1-ol: primary (1°) alcohol (α-carbon bonded to 1 carbon). 4. (CH₃)₃COH — 2-methylpropan-2-ol: tertiary (3°) alcohol (α-carbon bonded to 3 carbons).",
        markScheme: [
          {
            point: "CH₃CH₂CH₂CH₂OH named butan-1-ol and classified as primary (1°).",
            keywords: ["butan-1-ol"],
          },
          {
            point: "CH₃CH(OH)CH₂CH₃ named butan-2-ol and classified as secondary (2°).",
            keywords: ["butan-2-ol"],
          },
          {
            point: "(CH₃)₂CHCH₂OH named 2-methylpropan-1-ol and classified as primary (1°).",
            keywords: ["2-methylpropan-1-ol"],
          },
          {
            point: "(CH₃)₃COH named 2-methylpropan-2-ol and classified as tertiary (3°).",
            keywords: ["2-methylpropan-2-ol"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid C₄H₁₀O alcohol isomers given." },
          { band: "1–2", marks: [1, 2], descriptor: "Gives 1–2 correct alcohol isomers or omits primary/secondary/tertiary classifications." },
          { band: "3", marks: [3, 3], descriptor: "Gives 3 fully correct alcohol isomers, or all 4 names with one classification error." },
          { band: "4", marks: [4, 4], descriptor: "All four C₄H₁₀O alcohols accurately written, systematically named, and correctly classified as 1°, 2°, or 3°." },
        ],
        commonError:
          "Misclassifying `2-methylpropan-1-ol` as secondary because the chain is branched, even though the `−CH₂OH` carbon is attached to only one other carbon (1°).",
      },
      {
        id: "s3-2-organic-classification-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Apply IHD = (2C + 2 + N − H − X)/2 and link signs to atomic valency",
        marks: 3,
        question:
          "Calculate the Index of Hydrogen Deficiency (IHD) of **nicotine** (`C₁₀H₁₄N₂`) and **1,2-dibromobenzene** (`C₆H₄Br₂`), showing your working, and explain why nitrogen adds `+1` in the IHD formula whereas halogens subtract `1` and oxygen is omitted.",
        hints: [
          "Substitute into `IHD = (2C + 2 + N − H − X) / 2` carefully for each molecule.",
          "Compare how many covalent bonds N (3), halogens (1), and O (2) form when inserted into a saturated hydrocarbon chain.",
        ],
        modelAnswer:
          "For nicotine (C₁₀H₁₄N₂): IHD = (2×10 + 2 + 2 − 14) / 2 = 10 / 2 = 5 (one pyridine ring of IHD 4 plus one pyrrolidine ring of IHD 1). For 1,2-dibromobenzene (C₆H₄Br₂): IHD = (2×6 + 2 − 4 − 2) / 2 = 8 / 2 = 4 (one benzene ring). Nitrogen is trivalent and inserts as −NH−, increasing the saturated hydrogen count by one (+N); halogens are monovalent and replace one hydrogen (−X); oxygen is divalent (−O−) and inserts without changing the saturated hydrogen count, so it is excluded.",
        markScheme: [
          {
            point: "Calculates IHD of nicotine (C₁₀H₁₄N₂) as (20 + 2 + 2 − 14)/2 = 5.",
            keywords: ["10 / 2 = 5", "10/2 = 5", "ihd = 5"],
          },
          {
            point: "Calculates IHD of 1,2-dibromobenzene (C₆H₄Br₂) as (12 + 2 − 4 − 2)/2 = 4.",
            keywords: ["8 / 2 = 4", "8/2 = 4", "ihd = 4"],
          },
          {
            point: "Explains valence roles: trivalent N adds one H, monovalent halogen replaces one H, and divalent O leaves the saturated H count unchanged.",
            keywords: ["trivalent", "divalent", "monovalent"],
          },
        ],
        commonError:
          "Subtracting nitrogen instead of adding it (`(20 + 2 − 2 − 14)/2 = 3`) or adding halogens instead of subtracting them.",
      },
      {
        id: "s3-2-organic-classification-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Write ionization equation and apply α-cleavage to primary vs secondary alcohols",
        marks: 4,
        question:
          "In mass spectrometry, vaporized organic molecules are bombarded with high-energy electrons. Write the general equation for molecular ion formation, explain why uncharged radicals produced during fragmentation do not appear in the spectrum, and explain how peaks at `m/z = 31` and `m/z = 45` distinguish **butan-1-ol** (`CH₃CH₂CH₂CH₂OH`) from **butan-2-ol** (`CH₃CH(OH)CH₂CH₃`) (`M_r = 74`; `C = 12, H = 1, O = 16`).",
        hints: [
          "An incoming electron knocks out one electron from `M(g)`, leaving `M⁺•(g)` and two electrons.",
          "Cleave the `C−C` bond directly next to the carbon carrying `−OH` in both alcohols and compute the fragment ion masses.",
        ],
        modelAnswer:
          "Molecular ion formation: M(g) + e⁻ → M⁺•(g) + 2e⁻. Only positively charged ions are accelerated by electric fields and deflected by magnetic fields toward the detector; neutral radicals have zero charge and are pumped away undetected. In butan-1-ol (CH₃CH₂CH₂−CH₂OH), α-cleavage loses C₃H₇• (43) to give the diagnostic CH₂OH⁺ ion at m/z = 31 (12 + 2 + 16 + 1). In butan-2-ol (CH₃CH(OH)−CH₂CH₃), α-cleavage loses C₂H₅• (29) to produce the stabilized CH₃CHOH⁺ ion at m/z = 45 (24 + 5 + 16), cleanly distinguishing the two isomers.",
        markScheme: [
          {
            point: "Writes correct ionization equation: M(g) + e⁻ → M⁺•(g) + 2e⁻.",
            keywords: ["m⁺•", "2e⁻", "2e-"],
          },
          {
            point: "Explains that only positively charged ions are accelerated/deflected by electric and magnetic fields (neutral radicals are not).",
            keywords: ["accelerated", "deflected", "electric"],
          },
          {
            point: "Assigns m/z = 31 in butan-1-ol to CH₂OH⁺ (with its + charge).",
            keywords: ["ch₂oh⁺", "ch2oh+"],
          },
          {
            point: "Assigns m/z = 45 in butan-2-ol to CH₃CHOH⁺ (with its + charge).",
            keywords: ["ch₃choh⁺", "ch3choh+"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate mass spectrometry principles or fragments given." },
          { band: "1–2", marks: [1, 2], descriptor: "Correct ionization equation or basic charge explanation, without accurate charged fragment ions for both alcohols." },
          { band: "3", marks: [3, 3], descriptor: "Correct equation, detection explanation, and fragments, with one minor omission (e.g. missing '+' charge on one ion)." },
          { band: "4", marks: [4, 4], descriptor: "Complete, precise answer with balanced ionization equation, field-deflection rationale, and charged CH₂OH⁺ (31) vs CH₃CHOH⁺ (45) distinction." },
        ],
        commonError:
          "Omitting the `+` charge on fragment ion formulas (`CH₂OH` instead of `CH₂OH⁺`) or writing only one product electron (`M + e⁻ → M⁺ + e⁻`) instead of `2e⁻`.",
      },
      {
        id: "s3-2-organic-classification-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Pair diagnostic IB IR wavenumber ranges with key absent bands for each class",
        marks: 4,
        question:
          "Four unlabelled bottles contain `butan-1-ol`, `butanoic acid`, `butanenitrile`, and `ethyl ethanoate`. Explain how infrared (IR) spectroscopy alone uniquely identifies each of the four liquids, citing diagnostic wavenumber ranges and key bond absences.",
        hints: [
          "Match each functional group to its IR range. The data booklet gives alcohol `O−H`, acid `O−H` and `C=O`; the nitrile `C≡N` band (`2220–2260 cm⁻¹`) is not in it.",
          "Remember to explicitly state which bands are **absent** in `butan-1-ol`, `butanenitrile`, and `ethyl ethanoate` so no pair overlaps!",
        ],
        modelAnswer:
          "Butan-1-ol shows a strong broad alcohol O−H stretch at 3200–3600 cm⁻¹ and no sharp C=O peak near 1700–1750 cm⁻¹. Butanoic acid displays both a very broad carboxylic acid O−H trough across 2500–3000 cm⁻¹ and a strong sharp C=O peak at 1700–1750 cm⁻¹. Butanenitrile is uniquely identified by a sharp C≡N stretch at 2220–2260 cm⁻¹ in the quiet triple-bond window, with no O−H or C=O absorptions. Ethyl ethanoate exhibits a strong sharp C=O spike at 1700–1750 cm⁻¹ (with C−O bands in the fingerprint region) together with complete absence of any broad O−H absorption between 2500 and 3600 cm⁻¹ and no C≡N band.",
        markScheme: [
          {
            point: "Identifies butan-1-ol via broad O−H at 3200–3600 cm⁻¹ and absence of C=O.",
            keywords: ["3200", "3600"],
          },
          {
            point: "Identifies butanoic acid via very broad O−H at 2500–3000 cm⁻¹ paired with sharp C=O (1700–1750 cm⁻¹).",
            keywords: ["2500", "3000"],
          },
          {
            point: "Identifies butanenitrile via sharp C≡N stretch at 2220–2260 cm⁻¹ (no O−H or C=O).",
            keywords: ["2220", "2260"],
          },
          {
            point: "Identifies ethyl ethanoate via sharp C=O (1700–1750 cm⁻¹) combined with complete absence of any broad O−H absorption.",
            keywords: ["absence of any broad o-h", "no broad o-h", "lacks o-h"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid IR wavenumber ranges or assignments." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly distinguishes 1–2 liquids or names bonds without IB wavenumber ranges." },
          { band: "3", marks: [3, 3], descriptor: "Distinguishes all four liquids with wavenumber ranges, omitting explicit absence of O−H for the ester or C=O for the alcohol." },
          { band: "4", marks: [4, 4], descriptor: "All four liquids cleanly separated using correct wavenumber ranges plus explicit band absences." },
        ],
        commonError:
          "Identifying `ethyl ethanoate` solely by its `1700–1750 cm⁻¹` `C=O` peak without stating the **absence** of the `2500–3000 cm⁻¹` `O−H` band (which is needed to rule out `butanoic acid`).",
      },
      {
        id: "s3-2-organic-classification-p3-q08",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Connect spring stiffness (bond strength), hydrogen-bonded dimers, and skeletal fingerprint matching",
        marks: 4,
        question:
          "Explain three spectroscopic observations in infrared (IR) spectra: (a) why a `C≡N` bond (`~2240 cm⁻¹`) absorbs at a higher wavenumber than a `C=O` bond (`~1720 cm⁻¹`), (b) why the `O−H` band of a carboxylic acid is very broad and shifted down to `2500–3000 cm⁻¹` relative to an alcohol, and (c) how the region below `1500 cm⁻¹` confirms the exact identity of an unknown isomer.",
        hints: [
          "For (a), treat the covalent bond as a quantum spring whose vibrational frequency rises with bond stiffness (strength) `k`.",
          "For (b), consider strong hydrogen-bonded carboxylic acid dimers—how does strong H-bonding affect BOTH the average `O−H` bond strength and the spread of instantaneous strengths?",
          "For (c), recall the name and library-matching role of the region `< 1500 cm⁻¹`.",
        ],
        modelAnswer:
          "(a) A triple C≡N bond is stronger and stiffer (higher force constant k) than a double C=O bond, so its stretching vibration has a higher frequency and absorbs higher-wavenumber IR photons. (b) Dynamic intermolecular hydrogen bonding creates a continuous spread/distribution of instantaneous O−H bond strengths, smearing the absorption into a broad band. Furthermore, carboxylic acids form very strong hydrogen-bonded dimers that pull strongly on the acidic hydrogen, weakening the covalent O−H bond more than in alcohols and shifting the stretch down to lower wavenumbers (2500–3000 cm⁻¹). (c) Below 1500 cm⁻¹ lies the fingerprint region, a dense pattern of skeletal bending and C−C/C−O vibrations unique to each molecule that is matched against a spectral reference database to confirm exact identity.",
        markScheme: [
          {
            point: "Explains C≡N > C=O wavenumber via higher bond strength/stiffness (higher force constant k of a triple bond).",
            keywords: ["stiffer", "force constant", "stronger"],
          },
          {
            point: "Explains broadness via intermolecular hydrogen bonding creating a wide spread/distribution of O−H bond strengths.",
            keywords: ["hydrogen bonding", "distribution", "spread"],
          },
          {
            point: "Explains downward shift to 2500–3000 cm⁻¹ via stronger hydrogen-bonded dimers weakening the covalent O−H bond.",
            keywords: ["dimers", "weakening", "weakens"],
          },
          {
            point: "Names the fingerprint region (< 1500 cm⁻¹) and explains matching its unique skeletal pattern against a reference database/library.",
            keywords: ["fingerprint", "reference", "database"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate IR physical explanations provided." },
          { band: "1–2", marks: [1, 2], descriptor: "Explains 1–2 observations superficially (e.g. mentions H-bonding or fingerprint region without physical cause)." },
          { band: "3", marks: [3, 3], descriptor: "Covers bond stiffness, H-bonding broadening, and fingerprint matching, but omits why acid O−H shifts lower than alcohol O−H." },
          { band: "4", marks: [4, 4], descriptor: "Clear, rigorous physical explanation of stiffness/bond order, H-bond spread, acid dimer weakening, and fingerprint reference matching." },
        ],
        commonError:
          "Stating that `C≡N` absorbs higher than `C=O` simply because nitrogen is lighter without mentioning bond order/strength, or failing to explain *why* acid `O−H` sits lower than alcohol `O−H`.",
      },
      {
        id: "s3-2-organic-classification-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Empirical formula → M+ → IHD → IR carbonyl check → MS α-cleavage ions",
        marks: 5,
        question:
          "An unbranched liquid **W** contains `69.8% C`, `11.6% H`, and `18.6% O` by mass (`C = 12, H = 1, O = 16`). Its mass spectrum exhibits `M⁺ = 86`, a base peak at `m/z = 43`, a prominent peak at `m/z = 71`, and negligible signals at `m/z = 57` and `m/z = 29`. Its IR spectrum displays a strong sharp absorption at `1715 cm⁻¹` with no broad absorption between `2500` and `3600 cm⁻¹`. Deduce the exact identity of **W**, justifying every analytical step.",
        hints: [
          "Divide `%` by `A_r`: `69.8/12 = 5.82`, `11.6/1 = 11.6`, `18.6/16 = 1.16` → divide all three by `1.16` to find the empirical and molecular formula.",
          "Calculate IHD (`1`) and use the sharp `1715 cm⁻¹` IR peak (no `O−H`) to narrow unbranched `C₅H₁₀O` to `pentanal`, `pentan-2-one`, or `pentan-3-one`.",
          "Check `86 − 71 = 15` (`CH₃•` loss leaving `C₃H₇CO⁺ = 71`) and `m/z = 43` (`CH₃CO⁺` / `C₃H₇⁺`), while absence of `57` and `29` eliminates the other two isomers!",
        ],
        modelAnswer:
          "1. Empirical & molecular formula: C : H : O = 69.8/12 : 11.6/1 : 18.6/16 = 5.82 : 11.60 : 1.16; dividing by 1.16 yields 5 : 10 : 1, giving empirical formula C₅H₁₀O (mass = 60 + 10 + 16 = 86). Since M⁺ = 86, the molecular formula is also C₅H₁₀O.\n2. Calculating (2×5 + 2 − 10)/2 gives IHD = 1, indicating one ring or one π bond.\n3. IR: strong sharp absorption at 1715 cm⁻¹ confirms a C=O carbonyl group (using the IHD of 1), and complete absence of broad O−H rules out alcohols, leaving unbranched pentanal, pentan-2-one, or pentan-3-one.\n4. MS: loss of CH₃• (86 − 71 = 15) produces C₃H₇CO⁺ at m/z = 71, and cleavage on the other side of C=O gives CH₃CO⁺ (and C₃H₇⁺) at m/z = 43. Negligible m/z = 57 (C₂H₅CO⁺) rules out pentan-3-one, and negligible m/z = 29 (CHO⁺) rules out pentanal.\n5. Therefore W is the methyl ketone pentan-2-one (CH₃COCH₂CH₂CH₃).",
        markScheme: [{"point":"Calculates empirical and molecular formula C₅H₁₀O matching M⁺ = 86.","keywords":["c₅h₁₀o","c5h10o"]},{"point":"Deduces a C=O group (aldehyde or ketone) from the sharp IR band at 1715 cm⁻¹ and the absence of an O−H band. (IHD = 1 may be used but is not needed.)","keywords":["carbonyl","c=o","a ketone","aldehyde or ketone","ketone or aldehyde"]},{"point":"MS: assigns m/z = 71 to C₃H₇CO⁺ (loss of CH₃•, 15) and/or m/z = 43 to CH₃CO⁺ (C₃H₇⁺ is also acceptable for 43).","keywords":["c3h7co+","ch3co+","loss of ch3","loses ch3","loss of a methyl","15"]},{"point":"Uses a missing peak to rule out an isomer: no m/z = 57 (C₂H₅CO⁺), so not pentan-3-one; or no m/z = 29 (CHO⁺), so not pentanal.","keywords":["rules out pentan","rule out pentan","not pentan-3-one","not pentanal","isn't pentan-3-one","isn't pentanal","cannot be pentan-3-one","cannot be pentanal","can't be pentan-3-one","can't be pentanal","pentan-3-one would","pentanal would","pentan-3-one is ruled out","pentanal is ruled out"]},{"point":"Concludes W is pentan-2-one (CH₃COCH₂CH₂CH₃).","keywords":["pentan-2-one"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid formula or spectral deduction." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds C₅H₁₀O or identifies C=O from IR, without correctly using MS to locate C=O." },
          { band: "3–4", marks: [3, 4], descriptor: "Deduces pentan-2-one using formula, IR, and MS, omitting the positive charges on the acylium ions." },
          { band: "5", marks: [5, 5], descriptor: "Complete, rigorous HL elucidation linking % composition, M⁺ = 86, IR, and charged MS ions (C₃H₇CO⁺, CH₃CO⁺) to pentan-2-one." },
        ],
        commonError:
          "Choosing `pentan-3-one` without checking that symmetrical `C₂H₅−CO−C₂H₅` produces `m/z = 57` (`C₂H₅CO⁺`) rather than `m/z = 71` and `m/z = 43`.",
      },
      {
        id: "s3-2-organic-classification-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ihd-ms-ir-spectroscopy",
        strategy: "Handle 1.5 : 2 : 1 empirical scaling, IHD = 2, dual-band IR, and MS cleavage",
        marks: 6,
        question:
          "An unsaturated organic acid **X** contains `50.0% C`, `5.6% H`, and `44.4% O` by mass (`C = 12, H = 1, O = 16`). Its mass spectrum shows `M⁺ = 72` along with major peaks at `m/z = 55`, `m/z = 45`, and `m/z = 27`. Its IR spectrum exhibits a strong sharp band at `1705 cm⁻¹`, a very broad trough spanning `2500–3000 cm⁻¹`, and a medium absorption at `1635 cm⁻¹`. Deduce the exact IUPAC name and structural formula of **X**, showing full step-by-step working.",
        hints: [
          "Divide `%` by `A_r`: `50.0/12 = 4.17`, `5.6/1 = 5.60`, `44.4/16 = 2.78` → divide by `2.78` to get `1.5 : 2 : 1`, then multiply by `2`!",
          "Compute `IHD` of `C₃H₄O₂` (`2`) and assign ALL THREE IR bands (`1705`, `2500–3000`, and `1635 cm⁻¹`).",
          "Confirm MS: `72 − 55 = 17` (`OH•` loss), `m/z = 45` (`COOH⁺`), and `m/z = 27` (`CH₂=CH⁺`, `72 − 45`).",
        ],
        modelAnswer:
          "1. Empirical & molecular formula: C : H : O = 50.0/12 : 5.6/1 : 44.4/16 = 4.17 : 5.60 : 2.78; dividing by 2.78 gives 1.50 : 2.01 : 1.00. Multiplying by 2 yields whole numbers 3 : 4 : 2, so the empirical formula is C₃H₄O₂ (mass = 36 + 4 + 32 = 72). Since M⁺ = 72, the molecular formula is also C₃H₄O₂.\n2. Calculating (2×3 + 2 − 4)/2 gives IHD = 2, indicating two rings or π bonds.\n3. IR carboxyl confirmation: the strong sharp C=O peak at 1705 cm⁻¹ combined with the very broad O−H trough across 2500–3000 cm⁻¹ proves a carboxyl functional group (−COOH, accounting for 1 unit of IHD).\n4. IR alkene confirmation: the medium absorption at 1635 cm⁻¹ lies in the 1620–1680 cm⁻¹ range, confirming a C=C alkene double bond (accounting for the second unit of IHD).\n5. MS confirmation: loss of OH• (72 − 55 = 17) gives CH₂=CHCO⁺ at m/z = 55; cleavage of the C−C bond adjacent to the carboxyl group produces COOH⁺ at m/z = 45 and C₂H₃⁺ (CH₂=CH⁺) at m/z = 27.\n6. Therefore X is prop-2-enoic acid (propenoic acid), CH₂=CHCOOH.",
        markScheme: [{"point":"Calculates empirical and molecular formula C₃H₄O₂ (multiplying 1.5 : 2 : 1 by 2 and matching M⁺ = 72).","keywords":["c₃h₄o₂","c3h4o2"]},{"point":"Identifies carboxyl functional group (−COOH) from IR C=O (1705 cm⁻¹) and very broad acid O−H (2500–3000 cm⁻¹).","keywords":["carboxyl","carboxylic acid","cooh group","a cooh","mean cooh","means cooh","show cooh","shows cooh","so cooh","-cooh"]},{"point":"Identifies the C=C bond from the 1635 cm⁻¹ IR band. (IHD = 2 may be used but is not needed.)","keywords":["alkene","c=c"]},{"point":"MS: explains m/z = 55 as the loss of OH• (17), leaving CH₂=CHCO⁺.","keywords":["oh•","ch2=chco+","loss of oh","loses oh","lost oh","oh lost","oh is lost","oh radical","17"]},{"point":"MS: assigns m/z = 45 to COOH⁺ and/or m/z = 27 to C₂H₃⁺ (CH₂=CH⁺).","keywords":["cooh+","c2h3+","ch2=ch+","ch2ch+"]},{"point":"Gives correct name and structure: prop-2-enoic acid (propenoic acid), CH₂=CHCOOH.","keywords":["prop-2-enoic acid","propenoic acid","ch₂=chcooh","ch2=chcooh"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid empirical formula or spectroscopic deductions." },
          { band: "1–2", marks: [1, 2], descriptor: "Determines C₃H₄O₂ or recognizes carboxylic acid without accounting for the C=C bond." },
          { band: "3–4", marks: [3, 4], descriptor: "Deduces prop-2-enoic acid with solid IR/formula logic, omitting the charged MS fragment assignments." },
          { band: "5–6", marks: [5, 6], descriptor: "Complete, rigorous HL synthesis connecting 1.5:2:1 empirical scaling, M⁺ = 72, carboxyl + alkene IR bands, and charged MS ions cleanly to prop-2-enoic acid." },
        ],
        commonError:
          "Rounding `1.50` prematurely to `2` during the empirical formula calculation (giving a wrong ratio) instead of multiplying all ratios by `2` to get `C₃H₄O₂`.",
      },
      {
        id: "s3-2-organic-classification-p3-q11",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "homologous-series-iupac",
        strategy: "State the formal homologous-series definition, link structure to physical/chemical trends, and test C₂→C₄ alkenes",
        marks: 4,
        question:
          "Define the term **homologous series**, outline two key chemical or physical trends across successive members of the acyclic alkene series (`CₙH₂ₙ`), and write the molecular formula and IUPAC names of the **first** unbranched alkene pair that exhibits **position isomerism** of the `C=C` bond.",
        hints: [
          "Mention general formula, functional group, and the exact `−CH₂−` increment (`14.03 g mol⁻¹`) between adjacent members.",
          "Check ethene (`C₂H₄`, 1 isomer), propene (`C₃H₆`, 1 isomer), then `C₄H₈` for where the double bond can sit at two different positions on an unbranched chain.",
        ],
        modelAnswer:
          "A homologous series is a family of organic compounds sharing the same general formula and the same functional group, in which successive members differ by a −CH₂− unit (a molar mass increase of 14.03 g mol⁻¹). Across the acyclic alkene series (CₙH₂ₙ), all members show similar chemical properties because they share the reactive C=C alkenyl functional group, while physical properties such as boiling point increase gradually with chain length due to stronger intermolecular London dispersion forces from larger electron clouds. The first unbranched alkene pair showing position isomerism of the C=C bond has molecular formula C₄H₈: but-1-ene (CH₂=CHCH₂CH₃) and but-2-ene (CH₃CH=CHCH₃).",
        markScheme: [{"point":"Defines a homologous series: a family of compounds in which successive members differ by −CH₂−. (Adding the same general formula or the same functional group is good detail but is not needed.)","keywords":["ch₂","ch2"]},{"point":"One trend, e.g. boiling point (or melting point, density or viscosity) rises with chain length.","keywords":["boiling point increase","boiling points increase","boiling point rises","boiling points rise","boiling point goes up","boiling points go up","gradual","melting and boiling point","boiling and melting point","melting point and boiling point","boiling point and melting point"]},{"point":"A second trend or shared feature, e.g. the chemical reactions stay similar because every member has the same C=C group.","keywords":["similar chemical","same chemical","chemical properties are similar","chemical properties are the same","similar reactions","same reactions","react in the same way","react in a similar way","react similarly","melting","density","viscosity","less volatile"]},{"point":"Identifies C₄H₈ with both unbranched position isomers: but-1-ene and but-2-ene.","keywords":["but-1-ene","but-2-ene"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid definition or alkene isomers provided." },
          { band: "1–2", marks: [1, 2], descriptor: "Defines homologous series or names but-1-ene/but-2-ene accurately, omitting either the −CH₂− difference or the IMF explanation." },
          { band: "3–4", marks: [3,4], descriptor: "Complete SL response covering the −CH₂− definition, chemical/physical trends with LDFs, and both C₄H₈ unbranched position isomers." },
        ],
        commonError: "Claiming that members of a homologous series have *identical* chemical and physical properties (they have *similar* chemical properties and *gradually changing* physical properties), or claiming propene has position isomers.",
      },
      {
        id: "s3-2-organic-classification-p3-q12",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Apply IUPAC chain-priority rules cleanly to alkynes, esters, ethers, and secondary amines",
        marks: 4,
        question:
          "Deduce the systematic IUPAC name for each of the following four organic compounds, briefly justifying chain selection or numbering in each case: (a) `CH₃CH₂CH(CH₃)C≡CH`, (b) `CH₃CH₂COOCH₂CH₂CH₃`, (c) `CH₃CH₂OCH₂CH₂CH₃`, and (d) `CH₃CH₂CH₂NHCH₃`.",
        hints: [
          "For (a), give the `C≡C` triple bond the lowest locant (`1`); for (b), split the ester as `R−C(=O) | O−R'`.",
          "For (c) and (d), choose the LONGER carbon chain as the parent (`propane` / `propan-1-amine`) and name the shorter chain as a prefix (`ethoxy-` / `N-methyl-`).",
        ],
        modelAnswer:
          "(a) 3-methylpent-1-yne: the longest chain containing the C≡C triple bond has 5 carbons (pent-), numbered from the right so the triple bond takes C-1 and the methyl branch takes C-3.\n(b) propyl propanoate: the alcohol-derived alkyl group bonded to the single-bonded oxygen is −CH₂CH₂CH₃ (propyl, 3 carbons) and the acid-derived acyl half including the carbonyl carbon is CH₃CH₂COO− (propanoate, 3 carbons).\n(c) 1-ethoxypropane: the longer 3-carbon chain forms the parent alkane (propane) and the shorter CH₃CH₂O− substituent attached at C-1 gives the 1-ethoxy prefix.\n(d) N-methylpropan-1-amine: this secondary amine has a longer 3-carbon chain attached at C-1 to nitrogen (propan-1-amine) and a methyl substituent bonded directly to nitrogen (N-methyl).",
        markScheme: [
          {
            point: "(a) 3-methylpent-1-yne (5-carbon chain numbered to give C≡C locant 1).",
            keywords: ["3-methylpent-1-yne"],
          },
          {
            point: "(b) propyl propanoate (alkyl −C₃H₇ first, 3-carbon acyl chain including C=O second).",
            keywords: ["propyl propanoate"],
          },
          {
            point: "(c) 1-ethoxypropane (3-carbon propane parent with an ethoxy prefix on C-1; the 1 is needed because 2-ethoxypropane also exists).",
            keywords: ["1-ethoxypropane"],
          },
          {
            point: "(d) N-methylpropan-1-amine (longer 3-carbon parent amine with N-methyl prefix).",
            keywords: ["n-methylpropan-1-amine"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No compound named accurately." },
          { band: "1–2", marks: [1, 2], descriptor: "Names one or two compounds accurately, with errors in ester orientation or parent-chain selection on ethers/amines." },
          { band: "3", marks: [3, 3], descriptor: "Names three compounds accurately with clear IUPAC justification." },
          { band: "4", marks: [4, 4], descriptor: "All four systematic IUPAC names and numbering/parent justifications are completely accurate." },
        ],
        commonError: "Writing `3-methylpent-4-yne` by numbering from the left, `propyl ethanoate` by forgetting the carbonyl carbon, or `propoxyethane` by choosing the shorter chain as the ether parent.",
      },
      {
        id: "s3-2-organic-classification-p3-q13",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Partition 3 carbons among 1, 2, or 3 bonds directly attached to nitrogen",
        marks: 4,
        question:
          "Write the condensed structural formulas and systematic IUPAC names of **all four** structural isomers of the saturated amine formula `C₃H₉N`, and classify each isomer as a **primary (1°)**, **secondary (2°)**, or **tertiary (3°)** amine using the nitrogen-bonding rule.",
        hints: [
          "For amines, count how many carbon atoms are bonded DIRECTLY to the nitrogen atom: `R−NH₂` (1°), `R−NH−R'` (2°), `R₃N` (3°).",
          "There are two 1° amines (position isomers on the C₃ chain), one 2° amine, and one 3° amine.",
        ],
        modelAnswer:
          "1. CH₃CH₂CH₂NH₂ — propan-1-amine: primary (1°) amine because nitrogen is bonded directly to 1 carbon atom.\n2. CH₃CH(NH₂)CH₃ — propan-2-amine: primary (1°) amine because nitrogen is bonded directly to 1 carbon atom (even though that carbon is bonded to two others).\n3. CH₃CH₂NHCH₃ — N-methylethanamine: secondary (2°) amine because nitrogen is bonded directly to 2 carbon atoms.\n4. (CH₃)₃N — N,N-dimethylmethanamine: tertiary (3°) amine because nitrogen is bonded directly to 3 carbon atoms.",
        markScheme: [
          {
            point: "CH₃CH₂CH₂NH₂ — propan-1-amine, classified as primary (1°).",
            keywords: ["propan-1-amine"],
          },
          {
            point: "CH₃CH(NH₂)CH₃ — propan-2-amine, classified as primary (1°).",
            keywords: ["propan-2-amine"],
          },
          {
            point: "CH₃CH₂NHCH₃ — N-methylethanamine, classified as secondary (2°).",
            keywords: ["n-methylethanamine"],
          },
          {
            point: "(CH₃)₃N — N,N-dimethylmethanamine, classified as tertiary (3°).",
            keywords: ["n,n-dimethylmethanamine", "dimethylmethanamine"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid C₃H₉N amine isomer drawn and classified." },
          { band: "1–2", marks: [1, 2], descriptor: "Draws and names two isomers accurately, or misclassifies propan-2-amine as a secondary amine." },
          { band: "3", marks: [3, 3], descriptor: "Correctly draws, names, and classifies three of the four isomers." },
          { band: "4", marks: [4, 4], descriptor: "All four C₃H₉N amine structures, IUPAC names, and 1°/2°/3° nitrogen-bonding classifications are fully correct." },
        ],
        commonError: "Classifying `propan-2-amine` (`(CH₃)₂CHNH₂`) as a secondary amine by mistakenly applying the α-carbon alcohol rule instead of counting carbons bonded directly to nitrogen.",
      },
      {
        id: "s3-2-organic-classification-p3-q14",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Enumerate C₄H₈O₂ acid and ester skeletons exhaustively, then contrast H-bonding vs dipole–dipole IMFs",
        marks: 4,
        question:
          "Carboxylic acids and esters share the general formula `CₙH₂ₙO₂`. (a) Write the condensed structural formulas and IUPAC names of the **two** carboxylic acid structural isomers of `C₄H₈O₂`. (b) Write the condensed structural formulas and IUPAC names of **all four** ester structural isomers of `C₄H₈O₂`. (c) Explain why butanoic acid (bp `164 °C`) has a much higher boiling point than its isomer ethyl ethanoate (bp `77 °C`).",
        hints: [
          "For (a), attach either an unbranched propyl group or a branched propan-2-yl group to `−COOH`.",
          "For (b), partition 4 carbons across `R−COO | R'` as `3+1`, `2+2`, and `1+3` (two distinct 3-carbon alkyl chains on `HCOO−`).",
          "For (c), both isomers have the exact same molar mass (`88.1 g mol⁻¹`) — compare whether each pure liquid can form intermolecular hydrogen bonds.",
        ],
        modelAnswer:
          "(a) The two carboxylic acid isomers of C₄H₈O₂ are CH₃CH₂CH₂COOH (butanoic acid) and (CH₃)₂CHCOOH (2-methylpropanoic acid).\n(b) The four ester isomers of C₄H₈O₂ are: CH₃CH₂COOCH₃ (methyl propanoate), CH₃COOCH₂CH₃ (ethyl ethanoate), HCOOCH₂CH₂CH₃ (propyl methanoate), and HCOOCH(CH₃)₂ (propan-2-yl methanoate / 1-methylethyl methanoate).\n(c) Butanoic acid and ethyl ethanoate have identical molar mass (88.1 g mol⁻¹) and comparable London dispersion forces, but butanoic acid contains a strongly polar −OH group inside −COOH that forms extensive intermolecular hydrogen bonding (including hydrogen-bonded dimers). Ethyl ethanoate has no O−H bond and experiences only weaker permanent dipole–dipole attractions and London dispersion forces, so far less thermal energy is needed to boil it.",
        markScheme: [
          {
            point: "(a) Gives both carboxylic acids: CH₃CH₂CH₂COOH (butanoic acid) and (CH₃)₂CHCOOH (2-methylpropanoic acid).",
            keywords: ["2-methylpropanoic acid"],
          },
          {
            point: "(b) Gives the propanoate and ethanoate esters: CH₃CH₂COOCH₃ (methyl propanoate) and CH₃COOCH₂CH₃ (ethyl ethanoate).",
            keywords: ["methyl propanoate"],
          },
          {
            point: "(b) Gives both methanoate esters: HCOOCH₂CH₂CH₃ (propyl methanoate) and HCOOCH(CH₃)₂ (propan-2-yl / 1-methylethyl methanoate).",
            keywords: ["propyl methanoate", "propan-2-yl methanoate", "1-methylethyl methanoate"],
          },
          {
            point: "(c) Explains higher boiling point of butanoic acid via strong intermolecular hydrogen bonding (dimers) vs weaker dipole–dipole and London dispersion forces in ethyl ethanoate at equal molar mass.",
            keywords: ["hydrogen bond", "dimer", "dipole"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid C₄H₈O₂ isomers or IMF reasoning provided." },
          { band: "1–2", marks: [1, 2], descriptor: "Names the carboxylic acids or explains hydrogen bonding accurately, but omits two or more ester isomers." },
          { band: "3", marks: [3, 3], descriptor: "Gives both acids, at least three esters, and a solid IMF boiling-point explanation." },
          { band: "4", marks: [4, 4], descriptor: "Accurately names all six C₄H₈O₂ isomers (2 acids + 4 esters) and explains the boiling-point gap cleanly via H-bonding vs dipole–dipole forces." },
        ],
        commonError: "Forgetting the branched ester `HCOOCH(CH₃)₂` (`propan-2-yl methanoate`), or claiming that esters form hydrogen bonds between their own molecules because they contain oxygen atoms.",
      },
      {
        id: "s3-2-organic-classification-p3-q15",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "homologous-series-iupac",
        strategy: "Convert % composition to empirical/molecular formula, enumerate all C₃H₈O isomers, and rank bp by IMFs + shape",
        marks: 5,
        question:
          "A colourless organic compound **Q** contains `59.94% C`, `13.44% H`, and `26.62% O` by mass (`C = 12.01`, `H = 1.01`, `O = 16.00`) and has a molar mass of `60.11 g mol⁻¹`. (a) Determine the empirical and molecular formulas of **Q**, showing your working. (b) Write the condensed structural formulas, systematic IUPAC names, and compound classes (including 1°/2°/3° where relevant) of **all three** structural isomers sharing this formula. (c) Rank the three isomers in order of **increasing boiling point** and explain your ranking using intermolecular forces and molecular geometry.",
        hints: [
          "Assume a `100 g` sample, divide each mass by `A_r`, then divide all three mole amounts by the smallest mole value (`O`).",
          "For `CₙH₂ₙ₊₂O` with `n = 3`, draw two alcohols (position isomers) and one ether (functional-group isomer).",
          "Compare ether (no `O−H`) vs alcohols (`−OH` hydrogen bonding), then contrast straight-chain vs branched alcohol surface contact area.",
        ],
        modelAnswer:
          "(a) Assuming 100 g: n(C) = 59.94 / 12.01 = 4.991 mol; n(H) = 13.44 / 1.01 = 13.307 mol; n(O) = 26.62 / 16.00 = 1.664 mol. Dividing by 1.664 gives C : H : O = 3.00 : 8.00 : 1.00, so the empirical formula is C₃H₈O (empirical mass = 3×12.01 + 8×1.01 + 16.00 = 60.11 g mol⁻¹). Since M = 60.11 g mol⁻¹, the molecular formula is also C₃H₈O.\n(b) The three structural isomers of C₃H₈O are:\n1. CH₃CH₂CH₂OH — propan-1-ol (primary 1° alcohol).\n2. CH₃CH(OH)CH₃ — propan-2-ol (secondary 2° alcohol).\n3. CH₃OCH₂CH₃ — methoxyethane (ether).\n(c) Order of increasing boiling point: methoxyethane (7 °C) < propan-2-ol (82 °C) < propan-1-ol (97 °C). All three isomers have identical molar mass (60.11 g mol⁻¹). Methoxyethane has no O−H bond and experiences only permanent dipole–dipole attractions and London dispersion forces, giving the lowest boiling point. Both alcohols form much stronger intermolecular hydrogen bonds via their −OH groups, raising their boiling points sharply. Between the two alcohols, straight-chain propan-1-ol has a greater surface contact area (stronger London dispersion forces) and a less sterically hindered terminal −OH group than more spherical propan-2-ol, giving propan-1-ol the highest boiling point.",
        markScheme: [
          {
            point: "(a) Calculates mole ratio 4.99 : 13.31 : 1.66 → 3 : 8 : 1 and deduces empirical and molecular formula C₃H₈O.",
            keywords: ["c₃h₈o", "c3h8o"],
          },
          {
            point: "(b) Identifies both alcohol isomers with formulas, names, and 1°/2° classification: propan-1-ol (1°) and propan-2-ol (2°).",
            keywords: ["propan-1-ol", "propan-2-ol"],
          },
          {
            point: "(b) Identifies the ether isomer: CH₃OCH₂CH₃, methoxyethane.",
            keywords: ["methoxyethane"],
          },
          {
            point: "(c) Ranks methoxyethane lowest and explains alcohols boil higher due to intermolecular hydrogen bonding vs weaker dipole–dipole forces in the ether.",
            keywords: ["hydrogen bond", "dipole"],
          },
          {
            point: "(c) Explains why propan-1-ol boils higher than propan-2-ol via greater surface contact area (stronger London dispersion forces), or less steric hindrance around −OH, so stronger hydrogen bonding. Either reason earns the mark.",
            keywords: ["surface","steric","hindered","contact","stronger london","stronger dispersion","less branched","more branched","packs"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Incorrect empirical formula and no valid structural isomers or IMF reasoning." },
          { band: "1–2", marks: [1, 2], descriptor: "Determines C₃H₈O accurately or names the isomers without completing the IMF boiling-point explanation." },
          { band: "3–4", marks: [3, 4], descriptor: "Correct formula, all three isomers named, and alcohol-vs-ether H-bonding explained, with minor omission in 1°/2° classification or propan-1-ol vs propan-2-ol reasoning." },
          { band: "5", marks: [5, 5], descriptor: "Complete, rigorous SL synthesis connecting % composition → C₃H₈O → all three classified isomers → full IMF and surface-area/steric boiling-point ranking." },
        ],
        commonError: "Naming `CH₃OCH₂CH₃` as `ethoxymethane` instead of `methoxyethane`, or claiming `propan-1-ol` and `propan-2-ol` have identical boiling points because both form hydrogen bonds.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4 — Stereoisomerism, ¹H NMR & Combined Elucidation [HL]
  // ===========================================================================
  {
    id: "s3-2-organic-classification-p4",
    title: "Written Set 4 · Stereoisomerism, ¹H NMR & Combined Elucidation [HL]",
    level: "HL",
    questions: [
      {
        id: "s3-2-organic-classification-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Apply cyclic restricted rotation + two different substituents + diastereomer property rule",
        marks: 3,
        question:
          "Explain why `1,2-dimethylcyclopentane` exhibits cis–trans stereoisomerism whereas `1,1-dimethylcyclopentane` does not, and explain why the *cis* and *trans* isomers of `1,2-dimethylcyclopentane` have different boiling points.",
        hints: [
          "Recall the two requirements for cis–trans stereoisomerism in a ring (restricted rotation + two different groups on each of two ring carbons).",
          "Are *cis* and *trans* stereoisomers mirror images (enantiomers) or non-mirror-image stereoisomers (diastereomers)?",
        ],
        modelAnswer:
          "The cyclopentane ring causes restricted rotation about the ring C−C single bonds. In 1,2-dimethylcyclopentane, two ring carbons (C-1 and C-2) each carry two different groups (−H and −CH₃), allowing the methyls to lie on the same face (cis) or opposite faces (trans); in 1,1-dimethylcyclopentane, C-1 carries two identical methyl groups (and all other ring carbons carry two identical hydrogens), so no cis–trans isomers exist. Because cis- and trans-1,2-dimethylcyclopentane are diastereomers (non-mirror-image stereoisomers), they have different molecular shapes and packing/polarity, leading to different intermolecular forces and different boiling points.",
        markScheme: [
          {
            point: "States that the cyclic ring causes restricted rotation about the C−C single bonds.",
            keywords: ["restricted rotation","restricts rotation","rotation is restricted","cannot rotate","can't rotate","from rotating","no rotation","no free rotation","prevents rotation","stops rotation"],
          },
          {
            point: "Contrasts 1,2-dimethylcyclopentane (two different groups −H and −CH₃ on C-1 and C-2) with 1,1-dimethylcyclopentane (two identical methyls on C-1).",
            keywords: ["different groups","two identical","identical methyl","identical groups","groups the same","same carbon"],
          },
          {
            point: "Explains the different boiling points: cis and trans are not mirror images (they are diastereomers), or they differ in shape and polarity and so in intermolecular forces. Either idea earns the mark.",
            keywords: ["diastereomers","non-mirror","not mirror images","polarity","more polar","is polar","dipole","intermolecular forces","forces between"],
          },
        ],
        commonError:
          "Assuming cis–trans isomerism only occurs in alkenes with `C=C` double bonds, or claiming cis–trans isomers have identical boiling points like enantiomers.",
      },
      {
        id: "s3-2-organic-classification-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Apply CIP first-atom Z rule and second-shell tie-breaker cleanly",
        marks: 3,
        question:
          "`1-chloro-2-methylbut-1-ene` (`ClHC=C(CH₃)CH₂CH₃`) exists as a pair of stereoisomers. Apply Cahn–Ingold–Prelog (CIP) priority rules to identify the priority-1 group on each `C=C` carbon, and deduce whether the stereoisomer with `−Cl` and `−CH₃` on the **same side** of the double bond is `(E)` or `(Z)`.",
        hints: [
          "On C-1, compare atomic number `Z` of `Cl` (`17`) vs `H` (`1`).",
          "On C-2, both `−CH₂CH₃` and `−CH₃` start with carbon (`Z = 6`)—move one bond outward to compare `(C, H, H)` versus `(H, H, H)`!",
        ],
        modelAnswer:
          "On C-1, chlorine has a higher atomic number (Z = 17) than hydrogen (Z = 1), so −Cl is priority 1. On C-2, both −CH₂CH₃ and −CH₃ attach via carbon (Z = 6), so we move outward one bond: the carbon in the ethyl group (−CH₂CH₃) is bonded to (C, H, H) whereas the methyl carbon (−CH₃) is bonded to (H, H, H); since C (6) > H (1), the ethyl group (−CH₂CH₃) is priority 1. Because −Cl (priority 1) and −CH₃ (priority 2) lie on the same side of the double bond, the two priority-1 groups (−Cl and −CH₂CH₃) lie on opposite sides, making this the (E) isomer ((E)-1-chloro-2-methylbut-1-ene).",
        markScheme: [
          {
            point: "Assigns −Cl priority 1 on C-1 based on higher atomic number Z = 17 > Z(H) = 1.",
            keywords: ["atomic number", "z = 17"],
          },
          {
            point: "Breaks the C-2 tie by comparing (C, H, H) vs (H, H, H), assigning ethyl (−CH₂CH₃) as priority 1.",
            keywords: ["(c, h, h)", "ethyl"],
          },
          {
            point: "Deduces that priority-1 −Cl and −CH₂CH₃ lie on opposite sides → (E) isomer.",
            keywords: ["opposite sides", "(e) isomer"],
          },
        ],
        commonError:
          "Stopping at 'same side' for `−Cl` and `−CH₃` and writing `(Z)` without checking that `−CH₂CH₃` outranks `−CH₃` on C-2.",
      },
      {
        id: "s3-2-organic-classification-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Link chiral definition, polarimeter racemate cancellation, identical physical properties, and chiral receptors",
        marks: 4,
        question:
          "The analgesic **ibuprofen** contains a single chiral carbon atom (`C*`) and is commonly synthesized as a racemic mixture, although only one enantiomer provides rapid pain relief. (a) Define *chiral carbon* and explain how a polarimeter distinguishes a pure sample of one enantiomer from a racemic mixture. (b) Explain why both enantiomers have identical melting points yet display different pharmacological effects in the human body.",
        hints: [
          "For (a), state what is bonded to a chiral carbon, then contrast the rotation of plane-polarized light by a pure enantiomer vs a 50:50 racemate.",
          "For (b), compare intermolecular attractions between mirror-image molecules with their 3D fit inside chiral enzymes or receptors.",
        ],
        modelAnswer:
          "(a) A chiral carbon is a tetrahedral carbon atom bonded to four different atoms or groups. In a polarimeter, a pure sample of one enantiomer rotates the plane of plane-polarized light either clockwise (+) or anticlockwise (−) by a characteristic angle, whereas a 50:50 equimolar racemic mixture is optically inactive because the equal and opposite rotations of the two enantiomers cancel out completely. (b) Enantiomers are non-superimposable mirror images with identical bond lengths, polarity, and intermolecular forces, so they have identical melting points. However, biological targets such as enzymes and drug receptors are themselves chiral, so only one mirror-image enantiomer fits properly into the chiral active site to trigger pain relief.",
        markScheme: [
          {
            point: "Defines chiral carbon as a carbon atom bonded to four different atoms or groups.",
            keywords: ["four different"],
          },
          {
            point: "Explains polarimeter test: pure enantiomer rotates plane-polarized light, whereas 50:50 racemate shows zero rotation as equal opposite rotations cancel.",
            keywords: ["plane-polarized", "cancel"],
          },
          {
            point: "Explains identical melting points via mirror-image structure giving identical intermolecular forces/polarity.",
            keywords: ["mirror images", "intermolecular"],
          },
          {
            point: "Explains different biological activity via different 3D interactions with chiral enzymes/receptors/active sites.",
            keywords: ["enzymes", "receptors", "active site"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate optical isomerism concepts provided." },
          { band: "1–2", marks: [1, 2], descriptor: "Defines chiral carbon or racemic inactivity without fully explaining melting-point equality and chiral receptor fit." },
          { band: "3", marks: [3, 3], descriptor: "Strong explanation across most parts, omitting one precision detail (e.g. why melting points are identical)." },
          { band: "4", marks: [4, 4], descriptor: "Thorough, exam-grade explanation covering chiral definition, polarimeter racemate cancellation, identical IMFs, and chiral enzyme/receptor selectivity." },
        ],
        commonError:
          "Stating loosely that 'enantiomers have different chemical properties' without specifying that they only differ towards **other chiral molecules** (like enzymes/receptors).",
      },
      {
        id: "s3-2-organic-classification-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "structural-isomers-stereoisomers-hl",
        strategy: "Verify each stereogenic site, evaluate 2^(n + m), and classify partial inversion as diastereomeric",
        marks: 4,
        question:
          "Consider the unsaturated alcohol **`hept-2-en-4-ol`**, `CH₃CH=CHCH(OH)CH₂CH₂CH₃`. Identify every stereogenic feature (E/Z double bond and/or chiral carbon), justify each using its attached substituents, calculate the total number of configurational stereoisomers, and state the stereochemical relationship between `(2E, +)-hept-2-en-4-ol` and `(2Z, +)-hept-2-en-4-ol`.",
        hints: [
          "Inspect `C2=C3` for two different groups on both carbons (`m = 1`), and inspect `C-4` for four distinct groups (`n = 1`).",
          "Apply `N = 2^(n + m)` and check whether `(2E, +)` and `(2Z, +)` are mirror images of each other (in a mirror image, `+` would invert to `−`, whereas `E` would stay `E`!).",
        ],
        modelAnswer:
          "1. E/Z double bond at C2=C3 (m = 1): restricted rotation about the C=C π bond, with two different groups on C-2 (−H and −CH₃) and two different groups on C-3 (−H and −CH(OH)C₃H₇). 2. Chiral carbon at C-4 (n = 1): tetrahedral sp³ carbon bonded to four distinct groups: −H, −OH, −CH=CHCH₃, and a propyl group (−CH₂CH₂CH₃). 3. Since there is no internal symmetry, total configurational stereoisomers = 2^(1+1) = 4 stereoisomers: (2E,+), (2E,−), (2Z,+), and (2Z,−). 4. (2E, +)-hept-2-en-4-ol and (2Z, +)-hept-2-en-4-ol are stereoisomers that are not mirror images of one another, so they are diastereomers.",
        markScheme: [
          {
            point: "Identifies E/Z isomerism at C2=C3 due to restricted rotation with two different groups on each carbon.",
            keywords: ["restricted rotation", "c2=c3"],
          },
          {
            point: "Identifies C-4 as a chiral carbon listing all four distinct groups (−H, −OH, −CH=CHCH₃, and propyl −CH₂CH₂CH₃).",
            keywords: ["four distinct", "propyl"],
          },
          {
            point: "Calculates total configurational stereoisomers as 2^(1+1) = 4.",
            keywords: ["4 stereoisomers", "2^(1+1) = 4"],
          },
          {
            point: "Identifies (2E, +) and (2Z, +) as diastereomers (non-mirror-image stereoisomers).",
            keywords: ["diastereomers"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid stereochemical identification." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies either E/Z or the chiral centre without listing substituents or determining the correct count." },
          { band: "3", marks: [3, 3], descriptor: "Identifies both features and calculates 4 stereoisomers, but misclassifies the relationship as enantiomers." },
          { band: "4", marks: [4, 4], descriptor: "Complete, rigorous analysis of both stereogenic centres, exact count of 4, and diastereomer classification." },
        ],
        commonError:
          "Calling `(2E, +)` and `(2Z, +)` enantiomers instead of **diastereomers** (the mirror image of `(2E, +)` is `(2E, −)`, not `(2Z, +)`!).",
      },
      {
        id: "s3-2-organic-classification-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Connect electron circulation shielding to δ shifts and adjacent nuclear spin states to Pascal's triangle",
        marks: 4,
        question:
          "Explain in terms of local magnetic fields and electron density: (a) why protons adjacent to an electronegative oxygen atom (e.g. `−OCH₂−`) resonate at a higher chemical shift (`δ`) than protons in an alkane (`R−CH₃`), and (b) why the `−CH₂−` signal of bromoethane (`CH₃CH₂Br`) splits into a `1 : 3 : 3 : 1` quartet.",
        hints: [
          "For (a), explain how circulating valence electrons create an opposing local field that shields the nucleus, and what happens when oxygen withdraws electron density.",
          "For (b), count the non-equivalent adjacent methyl protons (`n = 3`) and think about the spin alignments (`↑`/`↓`) creating `n + 1 = 4` distinct local fields.",
        ],
        modelAnswer:
          "(a) Circulating valence electrons around a proton generate a small opposing local magnetic field that shields the nucleus from the external field B₀. Electronegative oxygen withdraws electron density away from nearby −OCH₂− protons, reducing shielding (deshielding) so the protons experience a stronger net magnetic field and resonate at a higher radio frequency—appearing further downfield at a higher chemical shift δ. (b) The −CH₂− protons of bromoethane are adjacent to three non-equivalent −CH₃ protons (n = 3). The up/down nuclear spin states of those three neighbouring protons can align with or against B₀ in four distinct net combinations (↑↑↑; 3×↑↑↓; 3×↑↓↓; ↓↓↓), producing n + 1 = 4 slightly different local magnetic fields whose binomial (Pascal's triangle) statistical probabilities give a 1 : 3 : 3 : 1 quartet.",
        markScheme: [
          {
            point: "Explains that circulating valence electrons create an opposing local magnetic field that shields the proton.",
            keywords: ["opposing", "shields", "shielding"],
          },
          {
            point: "Explains that electronegative oxygen withdraws electron density (deshielding), raising net field and shifting signal downfield to higher δ.",
            keywords: ["withdraws", "deshield", "downfield"],
          },
          {
            point: "Identifies n = 3 adjacent non-equivalent −CH₃ protons whose spin states create n + 1 = 4 slightly different local magnetic fields.",
            keywords: ["n = 3", "spin states"],
          },
          {
            point: "Links the 1 : 3 : 3 : 1 line intensities to binomial / Pascal's triangle statistical combinations of the three nuclear spins.",
            keywords: ["binomial", "pascal", "combinations"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid NMR physical mechanism described." },
          { band: "1–2", marks: [1, 2], descriptor: "States deshielding or `n + 1 = 4` mechanically without explaining opposing local magnetic fields or spin combinations." },
          { band: "3", marks: [3, 3], descriptor: "Clearly explains shielding/deshielding and adjacent spin states, omitting the statistical binomial origin of 1:3:3:1." },
          { band: "4", marks: [4, 4], descriptor: "Complete, crystal-clear physical explanation of electron shielding, inductive deshielding, spin-state splitting, and binomial 1:3:3:1 probabilities." },
        ],
        commonError:
          "Stating that the `−CH₂−` signal splits because of its own 2 protons, or saying oxygen 'donates' magnetic field instead of withdrawing shielding electron density.",
      },
      {
        id: "s3-2-organic-classification-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Compare peak count, integration, splitting motifs, δ ranges, and D₂O shake",
        marks: 4,
        question:
          "Explain how high-resolution ¹H NMR spectroscopy distinguishes **propan-1-ol** (`CH₃CH₂CH₂OH`) from its functional-group isomer **methoxyethane** (`CH₃OCH₂CH₃`), comparing the number of signals, integration ratios, chemical shifts (`δ`), splitting patterns, and the effect of shaking with `D₂O`.",
        hints: [
          "Count proton environments in each isomer: methoxyethane has `3` (`CH₃O`, `OCH₂`, `CH₃`), while propan-1-ol has `4` (`CH₃`, `CH₂`, `CH₂O`, `OH`).",
          "Spot the classic ethyl motif (`2H quartet + 3H triplet`) plus `3H singlet` in methoxyethane versus the `D₂O`-exchangeable `1H broad singlet` and `2H sextet` in propan-1-ol.",
        ],
        modelAnswer:
          "Methoxyethane (CH₃OCH₂CH₃) displays 3 signals in relative integration ratio 3 : 2 : 3: a 3H singlet at δ = 3.3–3.7 ppm (CH₃−O−), a 2H quartet at δ = 3.3–3.7 ppm (−O−CH₂−CH₃, coupled to 3 adjacent H), and a 3H triplet at δ = 0.9–1.3 ppm (−CH₃, coupled to 2 adjacent H); none of its signals change upon shaking with D₂O. Propan-1-ol (CH₃CH₂CH₂OH) displays 4 signals in ratio 3 : 2 : 2 : 1: a 3H triplet at 0.9–1.0 ppm (−CH₃), a 2H sextet (multiplet, n = 5) at 1.3–1.6 ppm (middle −CH₂−), a 2H triplet at 3.3–3.7 ppm (−CH₂−OH), and a 1H broad singlet at variable shift 1.0–6.0 ppm (−OH) that disappears when shaken with D₂O due to rapid proton–deuterium exchange.",
        markScheme: [
          {
            point: "Methoxyethane gives 3 signals with integration 3 : 2 : 3.",
            keywords: ["3 signals", "3 : 2 : 3"],
          },
          {
            point: "Methoxyethane shows a downfield 3H singlet (CH₃O−, 3.3–3.7 ppm) plus a 2H quartet (3.3–3.7 ppm) and 3H triplet (0.9–1.3 ppm).",
            keywords: ["3h singlet", "quartet"],
          },
          {
            point: "Propan-1-ol gives 4 signals (3 : 2 : 2 : 1) including a 2H sextet/multiplet (1.3–1.6 ppm) and two triplets (3H and 2H).",
            keywords: ["4 signals", "sextet"],
          },
          {
            point: "Propan-1-ol's 1H broad −OH singlet (1.0–6.0 ppm) disappears on shaking with D₂O, whereas methoxyethane's spectrum is unchanged.",
            keywords: ["disappears", "unchanged"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid NMR differences given." },
          { band: "1–2", marks: [1, 2], descriptor: "States only peak counts (3 vs 4) or mentions −OH without shifts, splitting, and D₂O behaviour." },
          { band: "3", marks: [3, 3], descriptor: "Distinguishes both isomers clearly with peak counts, shifts, and splitting, omitting D₂O exchange or integration ratios." },
          { band: "4", marks: [4, 4], descriptor: "Thorough high-resolution contrast covering peak counts, integration, shifts, splitting (quartet/singlet vs sextet/triplets), and D₂O shake." },
        ],
        commonError:
          "Predicting that the `−CH₂−OH` protons of `propan-1-ol` split with the `−OH` proton to form a quartet instead of a triplet (rapid `−OH` exchange suppresses coupling).",
      },
      {
        id: "s3-2-organic-classification-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Use symmetry (2 vs 3 vs 4 signals) and diagnostic ethyl/isopropyl splitting motifs",
        marks: 4,
        question:
          "Three isomeric ketones share molecular formula `C₅H₁₀O`: **pentan-2-one** (`CH₃COCH₂CH₂CH₃`), **pentan-3-one** (`CH₃CH₂COCH₂CH₃`), and **3-methylbutan-2-one** (`CH₃COCH(CH₃)₂`). Explain how high-resolution ¹H NMR spectroscopy uniquely distinguishes all three isomers.",
        hints: [
          "Count chemically distinct proton environments first: `pentan-3-one` (`2`), `3-methylbutan-2-one` (`3`), and `pentan-2-one` (`4`).",
          "Specify the unmistakable splitting signatures: symmetrical `4H quartet + 6H triplet`, isopropyl `1H septet + 6H doublet`, and unbranched `3H singlet + 2H triplet + 2H sextet + 3H triplet`.",
        ],
        modelAnswer:
          "Pentan-3-one is completely symmetrical around C=O, giving only 2 signals in simplified integration ratio 2 : 3 (4H quartet at ~2.4 ppm and 6H triplet at ~1.0 ppm) with no singlet. 3-methylbutan-2-one gives 3 signals in ratio 1 : 3 : 6, uniquely displaying an isopropyl motif—a 1H septet (~2.6 ppm) coupled to a 6H doublet (~1.1 ppm)—alongside a 3H singlet (~2.1 ppm) for CH₃−C(=O)−. Pentan-2-one is unsymmetrical and gives 4 signals in ratio 3 : 2 : 2 : 3: a 3H singlet (~2.1 ppm), a 2H triplet (~2.4 ppm), a 2H sextet (~1.6 ppm), and a 3H triplet (~0.9 ppm). Thus signal count, presence or absence of the 3H singlet near 2.1 ppm, and splitting patterns cleanly separate all three ketones.",
        markScheme: [
          {
            point: "Pentan-3-one gives 2 signals (4H quartet + 6H triplet, ratio 2 : 3) due to symmetry, with no singlet.",
            keywords: ["2 signals", "4h quartet", "6h triplet"],
          },
          {
            point: "3-methylbutan-2-one gives 3 signals (1 : 3 : 6), featuring the isopropyl 1H septet + 6H doublet.",
            keywords: ["3 signals", "septet", "6h doublet"],
          },
          {
            point: "Pentan-2-one gives 4 signals (3 : 2 : 2 : 3), including a 2H sextet and two triplets.",
            keywords: ["4 signals", "sextet"],
          },
          {
            point: "Gives one more correct distinguishing feature, e.g. the 3H singlet near 2.1 ppm (CH₃CO−) that pentan-3-one lacks, or a correct chemical shift or integration ratio.",
            keywords: ["singlet","symmetrical","2.1","2 : 3","1 : 3 : 6","3 : 2 : 2 : 3"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid NMR distinction." },
          { band: "1–2", marks: [1, 2], descriptor: "Lists only signal counts (2, 3, 4) without splitting patterns or integration ratios." },
          { band: "3", marks: [3, 3], descriptor: "Distinguishes all three ketones with peak counts and key splitting, with one minor omission." },
          { band: "4", marks: [4, 4], descriptor: "Complete high-resolution NMR separation citing signal counts, integrations, chemical shifts, and splitting motifs for all three isomers." },
        ],
        commonError:
          "Predicting 4 signals for `pentan-3-one` by overlooking its mirror symmetry across `C=O`, or forgetting to scale its `2 : 3` ratio to `4H : 6H`.",
      },
      {
        id: "s3-2-organic-classification-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Use the ester −O−CHₙ downfield shift anchor to determine acyl vs alkyl orientation",
        marks: 6,
        question:
          "Compound **H** has molecular formula `C₅H₁₀O₂` (`M⁺ = 102`; `C = 12, H = 1, O = 16`). Its IR spectrum shows a strong sharp peak at `1740 cm⁻¹` and strong `C−O` bands around `1200 cm⁻¹`, with no broad absorption above `2500 cm⁻¹`. Its mass spectrum has strong fragments at `m/z = 71`, `m/z = 59`, and `m/z = 43`. Its ¹H NMR spectrum displays three signals: `δ = 3.7 ppm` (`3H` singlet), `δ = 2.55 ppm` (`1H` septet), and `δ = 1.15 ppm` (`6H` doublet). Deduce the exact structure of **H** and explain why it cannot be `propan-2-yl ethanoate`.",
        hints: [
          "Compute `IHD` (`1`) and use IR (`1740 cm⁻¹`, no `O−H`) to establish an ester.",
          "Check which signal sits in the `−O−CHₙ` ester alcohol region (`3.7 ppm` = `3H singlet` → `−O−CH₃`) versus the `R−CH−C=O` region (`2.55 ppm` = `1H septet`)!",
          "Verify MS: `102 − 71 = 31` (`CH₃O•` loss leaving `(CH₃)₂CHCO⁺ = 71`), `m/z = 59` (`COOCH₃⁺`), and `m/z = 43` (`C₃H₇⁺`).",
        ],
        modelAnswer:
          "1. IHD = (2×5 + 2 − 10)/2 = 1. The strong sharp IR peak at 1740 cm⁻¹ (C=O) and C−O band at 1200 cm⁻¹ with complete absence of broad O−H (2500–3600 cm⁻¹) confirm an ester. 2. In ¹H NMR, the strongly deshielded 3H singlet at 3.7 ppm proves a methyl group bonded directly to the single-bonded oxygen (−O−CH₃). 3. The 6H doublet (1.15 ppm) and 1H septet at 2.55 ppm prove an isopropyl group bonded to the carbonyl carbon ((CH₃)₂CH−C(=O)−, sitting right in the 2.0–2.7 ppm range next to C=O). 4. MS confirms this connectivity: loss of CH₃O• (102 − 71 = 31) gives (CH₃)₂CHCO⁺ at m/z = 71, alongside COOCH₃⁺ at m/z = 59 and C₃H₇⁺ at m/z = 43. 5. Therefore H is methyl 2-methylpropanoate ((CH₃)₂CHCOOCH₃). It cannot be propan-2-yl ethanoate (CH₃COOCH(CH₃)₂) because in that reversed ester the 1H septet would be strongly deshielded downfield near 5.0 ppm (−O−CH(CH₃)₂) while the 3H singlet would sit upfield at 2.0 ppm (CH₃CO−), and m/z = 71 would be absent.",
        markScheme: [{"point":"Deduces an ester from the IR C=O band (1740 cm⁻¹) and the absence of an O−H band. (IHD may be used but is not needed.)","keywords":["ester"]},{"point":"Assigns 3H singlet at 3.7 ppm to −O−CH₃ (attached to single-bonded ester oxygen).","keywords":["-o-ch3","o-ch3","methoxy","och3 group","is och3","= och3","an och3",", och3",": och3","single-bonded oxygen","next to oxygen","bonded to oxygen","attached to oxygen"]},{"point":"Assigns 1H septet (2.55 ppm) + 6H doublet (1.15 ppm) to isopropyl bonded to C=O.","keywords":["isopropyl","2.0-2.7","septet and doublet","septet and the doublet","doublet and septet","septet + doublet","is ch(ch3)2","= ch(ch3)2","a ch(ch3)2","ch(ch3)2 group","(ch3)2ch group"]},{"point":"Assigns MS peaks: m/z = 71 ((CH₃)₂CHCO⁺, loss of CH₃O• = 31), m/z = 59 (COOCH₃⁺), and/or m/z = 43 (C₃H₇⁺).","keywords":["(ch3)2chco+","cooch3+","c3h7+","ch3o•","loss of ch3o","loses ch3o","loss of och3","loses och3","31"]},{"point":"Gives the structure of H, (CH₃)₂CHCOOCH₃, or its name, methyl 2-methylpropanoate.","keywords":["methyl 2-methylpropanoate","(ch3)2chcooch3","ch3ch(ch3)cooch3","(ch3)2chco2ch3"]},{"point":"Rules out propan-2-yl ethanoate: its septet would be near 5.0 ppm, or its 3H singlet near 2.0 ppm, or it would give no m/z = 71.","keywords":["5.0","about 5 ppm","near 5 ppm","at 5 ppm","around 5 ppm","would be absent","no m/z = 71"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid deduction." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies ester or isopropyl group without determining correct ester orientation." },
          { band: "3–4", marks: [3, 4], descriptor: "Deduces methyl 2-methylpropanoate with NMR/IR logic, omitting MS ion assignments or explicit shift comparison with the reversed isomer." },
          { band: "5–6", marks: [5,6], descriptor: "Complete HL elucidation integrating IR, ester NMR shift anchors, charged MS ions, and explicit refutation of propan-2-yl ethanoate." },
        ],
        commonError:
          "Seeing an isopropyl splitting motif and a 3H singlet and guessing `propan-2-yl ethanoate` without checking which group sits in the `3.7–4.8 ppm` `−O−CHₙ` window.",
      },
      {
        id: "s3-2-organic-classification-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Unite IHD = 4, broad alcohol IR, D₂O-exchangeable NMR, MS M−15, and chirality check",
        marks: 7,
        question:
          "Optically active liquid **J** has molecular formula `C₈H₁₀O` (`M⁺ = 122`; `C = 12, H = 1, O = 16`). Its IR spectrum exhibits a strong broad absorption at `3350 cm⁻¹` and no absorption near `1720 cm⁻¹`. Its mass spectrum shows major peaks at `m/z = 107` and `m/z = 77`. Its ¹H NMR spectrum has four signals: `δ = 7.2–7.4 ppm` (`5H` multiplet), `δ = 4.8 ppm` (`1H` quartet), `δ = 2.4 ppm` (`1H` broad singlet that vanishes on shaking with `D₂O`), and `δ = 1.5 ppm` (`3H` doublet). Deduce the exact structure and IUPAC name of **J**, justify each spectral feature, and explain why **J** exhibits optical isomerism.",
        hints: [
          "Compute `IHD` of `C₈H₁₀O` (`4` = benzene ring only!) and use broad `3350 cm⁻¹` + `D₂O`-exchangeable `1H` singlet to confirm an alcohol.",
          "Combine `5H` at `7.2–7.4 ppm` (`C₆H₅−`, `m/z = 77`) with the `1H quartet` (`4.8 ppm`) + `3H doublet` (`1.5 ppm`) (`−CH(OH)CH₃`) and check `122 − 107 = 15` (`CH₃•` loss).",
          "List the four distinct groups attached to C-1 of the ethanol chain to prove chirality!",
        ],
        modelAnswer:
          "1. IHD = (2×8 + 2 − 10)/2 = 4, fully accounted for by one benzene ring (1 ring + 3 π bonds) with no extra double bonds. 2. IR & D₂O check: the strong broad IR band at 3350 cm⁻¹ (3200–3600 cm⁻¹, with no C=O) and the 1H broad NMR singlet at 2.4 ppm disappearing with D₂O confirm an exchangeable alcohol hydroxyl (−OH) group. 3. ¹H NMR & MS: the 5H multiplet at 7.2–7.4 ppm and MS peak at m/z = 77 (C₆H₅⁺) prove a monosubstituted phenyl ring; the 1H quartet (4.8 ppm, deshielded by −OH and ring) coupled to the 3H doublet (1.5 ppm) proves a −CH(OH)CH₃ group. MS confirms loss of CH₃• (122 − 107 = 15) forming C₆H₅CHOH⁺ at m/z = 107. 4. Thus J is 1-phenylethanol (C₆H₅CH(OH)CH₃). 5. J exhibits optical isomerism because C-1 is a chiral carbon bonded to four different groups (−H, −OH, −CH₃, and −C₆H₅), giving a pair of non-superimposable mirror-image enantiomers.",
        markScheme: [{"point":"Explains the missing 1720 cm⁻¹ band: J has no C=O (the benzene ring accounts for all the unsaturation, IHD = 4).","keywords":["no c=o","no carbonyl","not a carbonyl","no extra double","without c=o","without a c=o","c=o is absent","all the unsaturation"]},{"point":"Identifies the alcohol −OH group from the broad 3350 cm⁻¹ IR band and/or the 2.4 ppm singlet that vanishes with D₂O.","keywords":["alcohol","hydroxyl","exchangeable","o-h","oh group","oh band","oh peak"]},{"point":"NMR: assigns the 5H multiplet to a benzene ring with one group attached, C₆H₅−. (m/z = 77, C₆H₅⁺, is equally good evidence.)","keywords":["monosubstituted","phenyl ring","phenyl group","benzene ring","c6h5 group","c6h5+"]},{"point":"NMR: assigns the 1H quartet and the 3H doublet to −CH(OH)CH₃.","keywords":["-ch(oh)ch3","so ch(oh)ch3","is ch(oh)ch3","= ch(oh)ch3","a ch(oh)ch3","ch-ch3","ch3-ch","next to ch","next to a ch","next to one h","next to 1 h","next to three h","next to 3 h","coupled to"]},{"point":"MS: assigns m/z = 107 to C₆H₅CHOH⁺ (loss of CH₃•, 15).","keywords":["c6h5choh+","loss of ch3","loses ch3","loss of a methyl","15"]},{"point":"Correctly names and writes 1-phenylethanol, C₆H₅CH(OH)CH₃.","keywords":["1-phenylethanol","1-phenylethan-1-ol","c6h5ch(oh)ch3"]},{"point":"Explains optical activity: C-1 is a chiral carbon bonded to four different groups (−H, −OH, −CH₃, −C₆H₅), forming enantiomers.","keywords":["chiral","asymmetric","four different groups","4 different groups","enantiomers"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid structural or stereochemical deduction." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies phenyl ring or alcohol without assembling 1-phenylethanol." },
          { band: "3–4", marks: [3, 4], descriptor: "Deduces 1-phenylethanol but leaves some evidence unexplained, e.g. m/z = 107, the quartet and doublet, or the four groups on the chiral carbon." },
          { band: "5–7", marks: [5,7], descriptor: "Deduces 1-phenylethanol and justifies it from the IR, D₂O, NMR and MS data, with at most two links missing, and explains the chiral centre." },
        ],
        commonError:
          "Confusing `1-phenylethanol` with `2-phenylethanol` (`C₆H₅CH₂CH₂OH`), which is achiral and would show two `2H` triplets rather than a `1H` quartet and `3H` doublet.",
      },
      {
        id: "s3-2-organic-classification-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "proton-nmr-combined-hl",
        strategy: "Full 5-step HL capstone combining both golden NMR motifs (ethyl + isopropyl) with ester shift orientation",
        marks: 7,
        question:
          "A fruity-smelling ester **K** contains `62.1% C`, `10.3% H`, and `27.6% O` by mass (`C = 12, H = 1, O = 16`). Its mass spectrum shows `M⁺ = 116` alongside strong peaks at `m/z = 71` and `m/z = 43`. Its IR spectrum exhibits a strong sharp band at `1735 cm⁻¹` and strong `C−O` bands near `1195 cm⁻¹`, with no broad absorption between `2500` and `3600 cm⁻¹`. Its ¹H NMR spectrum displays four signals: `δ = 4.1 ppm` (`2H` quartet), `δ = 2.5 ppm` (`1H` septet), `δ = 1.25 ppm` (`3H` triplet), and `δ = 1.15 ppm` (`6H` doublet). Deduce the exact IUPAC name and structural formula of **K**, and explain why it cannot be `propan-2-yl propanoate`.",
        hints: [
          "Divide `%` by `A_r`: `62.1/12 = 5.18`, `10.3/1 = 10.3`, `27.6/16 = 1.725` → divide by `1.725` to get `C₃H₆O` (`mass = 58`), then compare with `M⁺ = 116`!",
          "Spot BOTH golden ¹H NMR motifs: an ethyl group (`2H quartet` + `3H triplet`) AND an isopropyl group (`1H septet` + `6H doublet`).",
          "Use chemical shift to orient the ester: the `2H quartet` sits at **`4.1 ppm`** (`−O−CH₂CH₃`), while the `1H septet` sits at **`2.5 ppm`** (`(CH₃)₂CH−C(=O)−`)! Confirm MS `116 − 45 = 71` (`(CH₃)₂CHCO⁺`).",
        ],
        modelAnswer:
          "1. Empirical & molecular formula: C : H : O = 62.1/12 : 10.3/1 : 27.6/16 = 5.18 : 10.30 : 1.725; dividing by 1.725 gives 3 : 6 : 1, so the empirical formula is C₃H₆O (mass 58). Since M⁺ = 116, the multiplier is 116 / 58 = 2, giving molecular formula C₆H₁₂O₂.\n2. IHD & IR: evaluating (2×6 + 2 − 12)/2 gives IHD = 1. The sharp C=O carbonyl stretch paired with strong C−O absorption and complete absence of broad O−H confirms the ester functional group.\n3. ¹H NMR alcohol side: the 2H quartet at 4.1 ppm (inside the 3.7–4.8 ppm R−COO−CH₂− region) coupled to the 3H triplet at 1.25 ppm proves an ethoxy group (−O−CH₂CH₃) attached to the single-bonded oxygen.\n4. ¹H NMR acid side: the 1H septet at 2.5 ppm (inside the 2.0–2.7 ppm region next to C=O) coupled to the 6H doublet at 1.15 ppm proves an isopropyl group bonded to C=O: (CH₃)₂CH−C(=O)−.\n5. MS check: loss of C₂H₅O• (116 − 71 = 45) produces the acylium ion (CH₃)₂CHCO⁺ at m/z = 71, which loses CO (28) to yield the isopropyl cation C₃H₇⁺ at m/z = 43.\n6. Therefore K is ethyl 2-methylpropanoate, (CH₃)₂CHCOOCH₂CH₃. The reversed isomer propan-2-yl propanoate (CH₃CH₂COOCH(CH₃)₂) is ruled out because its 1H septet would lie downfield near 5.0 ppm (−O−CH(CH₃)₂) and its 2H quartet upfield near 2.3 ppm (−CH₂−C=O), and its MS acylium ion would appear at m/z = 57 (C₂H₅CO⁺) instead of 71.",
        markScheme: [{"point":"Calculates empirical formula C₃H₆O (58) and molecular formula C₆H₁₂O₂ (from M⁺ = 116).","keywords":["c₃h₆o","c3h6o","c₆h₁₂o₂","c6h12o2"]},{"point":"Deduces an ester from the IR C=O band and the absence of an O−H band. (IHD may be used but is not needed.)","keywords":["ester functional group","carbonyl","c=o at","c=o band","c=o peak","c=o stretch","is c=o","= c=o","c=o and no","c=o with no","c=o but no","no o-h","no oh"]},{"point":"Assigns 2H quartet (4.1 ppm) + 3H triplet (1.25 ppm) to −O−CH₂CH₃ (ethoxy group on single-bonded oxygen).","keywords":["-o-ch2ch3","o-ch2ch3","ethoxy","och2ch3 group","is och2ch3","= och2ch3","an och2ch3",", och2ch3",": och2ch3","ch2 next to o","next to oxygen","bonded to oxygen","attached to oxygen"]},{"point":"Assigns 1H septet (2.5 ppm) + 6H doublet (1.15 ppm) to isopropyl group bonded to C=O.","keywords":["isopropyl","next to c=o","bonded to c=o"]},{"point":"MS: assigns m/z = 71 to (CH₃)₂CHCO⁺ (loss of C₂H₅O•, 45) and/or m/z = 43 to C₃H₇⁺.","keywords":["(ch₃)₂chco⁺","(ch3)2chco+","c₃h₇⁺","c3h7+"]},{"point":"Names K as ethyl 2-methylpropanoate, (CH₃)₂CHCOOCH₂CH₃.","keywords":["ethyl 2-methylpropanoate","(ch₃)₂chcooch₂ch₃","(ch3)2chcooch2ch3"]},{"point":"Rules out propan-2-yl propanoate: its septet would be near 5.0 ppm, or its quartet near 2.3 ppm, or its acylium ion at m/z = 57.","keywords":["5.0","about 5 ppm","near 5 ppm","at 5 ppm","around 5 ppm","2.3","57"]}],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid empirical or spectroscopic deduction." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds C₆H₁₂O₂ or identifies ethyl/isopropyl motifs without assembling the correct ester orientation." },
          { band: "3–4", marks: [3, 4], descriptor: "Deduces ethyl 2-methylpropanoate with good NMR/IR reasoning, omitting MS fragment charges or explicit shift refutation." },
          { band: "5–7", marks: [5,7], descriptor: "Exemplary HL Paper 2 synthesis uniting % composition, M⁺ = 116, IR, dual ethyl/isopropyl NMR orientation, and charged MS ions into ethyl 2-methylpropanoate." },
        ],
        commonError:
          "Reversing the ester orientation to name `propan-2-yl propanoate` by failing to match the `4.1 ppm` `2H quartet` to `−O−CH₂−` and the `2.5 ppm` `1H septet` to `−CH−C=O`.",
      },
    ],
  },
];
