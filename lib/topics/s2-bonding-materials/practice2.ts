import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: Core SL Structured & Extended Response (10 Written Qs)
  // ===========================================================================
  {
    id: "s2-bonding-materials-p3",
    title: "Written Paper 3",
    level: "SL",
    questions: [
      {
        id: "s2-bonding-materials-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "ionic-metallic-bonding",
        marks: 3,
        question:
          "Copper can be drawn cleanly into thin electrical wires (ductility), whereas a crystal of potassium bromide (`KBr`) shatters along flat cleavage planes when struck. Explain these contrasting mechanical properties using ionic and metallic bonding models.",
        hints: [
          "Describe the arrangement of positive cations and delocalized valence electrons in copper when layers slide.",
          "Describe what happens to adjacent charges when one plane of a KBr crystal shifts by half an ion spacing.",
        ],
        modelAnswer:
          "Copper consists of a regular lattice of positive copper cations surrounded by a sea of delocalized valence electrons. Because this electrostatic attraction is non-directional, layers of cations slide over one another under tension without disrupting metallic bonding, allowing copper to be stretched into wires. In potassium bromide, alternating K⁺ and Br⁻ ions occupy fixed alternating positions; applying a shear impact shifts one plane so like charges align directly opposite each other (K⁺ next to K⁺, Br⁻ next to Br⁻), generating intense electrostatic repulsion that cleaves the crystal cleanly.",
        markScheme: [
          {
            point: "Copper has metal cations in a sea of delocalized electrons with non-directional metallic bonding.",
            keywords: ["non-directional", "delocalized"],
          },
          {
            point: "Cation layers slide past one another without breaking metallic bonding (explaining ductility).",
            keywords: ["layers", "slide"],
          },
          {
            point: "In KBr, shear shifts planes so like charges align and repel, cleaving the crystal.",
            keywords: ["like charges", "repulsion", "repel"],
          },
        ],
        commonError:
          "Writing that copper bends because metallic bonds are 'weak' — metallic bonds are strong, and ductility comes from their non-directional nature during slip.",
      },
      {
        id: "s2-bonding-materials-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "ionic-metallic-bonding",
        marks: 3,
        question:
          "The melting points of the Group 1 elements decrease steadily down the group: Li (181 °C) > Na (98 °C) > K (64 °C) > Rb (39 °C) > Cs (29 °C). Explain this trend in terms of metallic bonding.",
        hints: [
          "State how cation charge and the number of delocalized electrons per atom compare across Group 1.",
          "Identify how ionic radius changes down Group 1 and link this to charge density and electrostatic attraction.",
        ],
        modelAnswer:
          "Every Group 1 metal contributes one valence electron per atom to the delocalized electron sea, forming singly charged M⁺ cations throughout the group. Descending from lithium to caesium adds occupied electron shells, so the ionic radius increases markedly and cation charge density drops. Because the positive nuclei lie farther from the delocalized electron cloud, electrostatic attraction weakens down the group and less thermal energy is needed to melt the lattice.",
        markScheme: [
          {
            point: "All Group 1 metals have the same +1 cation charge and contribute 1 delocalized valence electron per atom.",
            keywords: ["+1", "singly charged", "one valence electron"],
          },
          {
            point: "Ionic radius increases down the group (more electron shells), decreasing charge density.",
            keywords: ["ionic radius increases", "charge density"],
          },
          {
            point: "Electrostatic attraction between cations and delocalized electrons weakens, so less thermal energy is required to melt.",
            keywords: ["attraction weakens", "less thermal energy", "weaker electrostatic"],
          },
        ],
        commonError:
          "Stating that Group 1 metals have 'weaker intermolecular forces' or 'fewer valence electrons' down the group instead of larger ionic radius and weaker metallic attraction.",
      },
      {
        id: "s2-bonding-materials-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "ionic-metallic-bonding",
        marks: 3,
        question:
          "Solid sodium nitrate (`NaNO₃`) dissolves readily in liquid water (`H₂O`) at 298 K, yet remains practically insoluble in liquid hexane (`C₆H₁₄`). Account for this difference in solubility.",
        hints: [
          "Name the specific attraction formed between polar water molecules and Na⁺ / NO₃⁻ ions.",
          "Compare the energy released during hydration in water with the weak London interactions possible in non-polar hexane.",
        ],
        modelAnswer:
          "Water is a strongly polar solvent whose δ⁻ oxygen ends attract Na⁺ cations and δ⁺ hydrogen ends attract NO₃⁻ anions through strong ion–dipole attractions. Hydrating the separated ions releases sufficient energy to offset the lattice enthalpy required to break apart the ionic crystal. Hexane is completely non-polar and can only interact with ions via very weak London dispersion forces, which cannot compensate for overcoming the strong electrostatic attractions holding the NaNO₃ lattice together.",
        markScheme: [
          {
            point: "Polar water molecules form strong ion–dipole attractions with Na⁺ and NO₃⁻ ions.",
            keywords: ["ion-dipole", "ion–dipole", "polar solvent"],
          },
          {
            point: "Hydration energy released offsets the lattice enthalpy needed to separate the ions.",
            keywords: ["hydrat", "lattice enthalpy", "offset"],
          },
          {
            point: "Non-polar hexane only forms weak London dispersion forces, insufficient to overcome the strong ionic lattice attractions.",
            keywords: ["non-polar", "london dispersion", "cannot compensate"],
          },
        ],
        commonError:
          "Stating simply 'like dissolves like' without naming ion–dipole attractions, hydration, lattice enthalpy, and hexane's weak London dispersion forces.",
      },
      {
        id: "s2-bonding-materials-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "covalent-vsepr-imfs",
        marks: 4,
        question:
          "Boron trichloride (`BCl₃`) and phosphorus trichloride (`PCl₃`) both have the stoichiometry `XCl₃` and polar `X−Cl` bonds. Compare and contrast their electron domain geometries, molecular geometries, approximate bond angles, and overall molecular polarities using VSEPR theory.",
        hints: [
          "Count bonding pairs and lone pairs around central B (Group 13) in BCl₃ versus central P (Group 15) in PCl₃.",
          "Distinguish electron domain geometry from molecular geometry for PCl₃, and apply LP–BP > BP–BP repulsion.",
          "Evaluate whether the three polar X−Cl bond dipoles cancel symmetrically in each 3D geometry.",
        ],
        modelAnswer:
          "In BCl₃, boron has 3 bonding pairs and 0 lone pairs (3 electron domains), giving both a trigonal planar electron domain geometry and a trigonal planar molecular geometry with Cl−B−Cl angles of 120°. In PCl₃, phosphorus has 3 bonding pairs and 1 lone pair (4 electron domains), giving a tetrahedral electron domain geometry but a trigonal pyramidal molecular geometry. Stronger lone pair–bonding pair repulsion (LP–BP > BP–BP) compresses the Cl−P−Cl angle from 109.5° down to ~107° (actual ~100°). Because BCl₃ is completely symmetric, its three equal B−Cl dipoles cancel to zero (non-polar), whereas asymmetric PCl₃ has a non-zero net dipole (polar).",
        markScheme: [
          {
            point: "BCl₃ has 3 bonding domains and 0 lone pairs → trigonal planar electron and molecular geometry (120°).",
            keywords: ["trigonal planar", "120"],
          },
          {
            point: "PCl₃ has 4 electron domains (3 BP, 1 LP) → tetrahedral electron domain geometry and trigonal pyramidal molecular geometry.",
            keywords: ["tetrahedral", "trigonal pyramidal"],
          },
          {
            point: "Greater LP–BP repulsion than BP–BP repulsion compresses the bond angle in PCl₃ below 109.5° (~107°).",
            keywords: ["lp-bp", "lp–bp", "compress", "107"],
          },
          {
            point: "BCl₃ is non-polar because identical bond dipoles cancel symmetrically; PCl₃ is polar because its asymmetric pyramid leaves a net dipole.",
            keywords: ["cancel", "non-polar", "asymmetric", "net dipole"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "States shapes or polarities for one or both species with incomplete domain counts or missing repulsion/symmetry justification.",
            indicators: ["Identifies trigonal planar BCl₃ or lone pair on PCl₃", "Confuses electron domain geometry with molecular geometry"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately distinguishes electron domain vs molecular geometry, justifies PCl₃ angle compression via LP–BP repulsion, and links 3D symmetry to polarity.",
            indicators: ["Explicitly names 3 vs 4 domains", "Links symmetric cancellation vs asymmetric net dipole clearly"],
          },
        ],
        commonError:
          "Assuming BCl₃ and PCl₃ have the same shape because both have formula XCl₃, or calling PCl₃'s molecular geometry 'tetrahedral'.",
      },
      {
        id: "s2-bonding-materials-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "covalent-vsepr-imfs",
        marks: 4,
        question:
          "Define a **coordinate (dative) covalent bond**. Explain how coordinate bonding operates both when ammonia reacts with `H⁺` to form `NH₄⁺` and when two gaseous `AlCl₃` monomers dimerize to form `Al₂Cl₆`, commenting on the bond lengths inside `NH₄⁺`.",
        hints: [
          "State where BOTH shared electrons originate in a coordinate bond.",
          "Identify the lone-pair donor and the electron-deficient acceptor in NH₃ + H⁺ and in Al₂Cl₆.",
          "State how the new coordinate N−H bond compares with the three original N−H bonds once NH₄⁺ has formed.",
        ],
        modelAnswer:
          "A coordinate (dative) covalent bond is a shared-pair covalent bond in which both shared electrons originate from the same donor atom. When ammonia reacts with a hydrogen ion, nitrogen donates its lone pair into the empty 1s orbital of H⁺ to create a fourth N−H bond; once formed, this coordinate bond is completely identical in length and strength to the other three N−H bonds in tetrahedral NH₄⁺ (109.5°). In gaseous AlCl₃, aluminium has only 6 valence electrons (incomplete octet), so a chlorine atom on one monomer donates a lone pair to the electron-deficient Al atom of a second monomer (and vice versa), forming two bridging coordinate Al−Cl bonds in the Al₂Cl₆ dimer.",
        markScheme: [
          {
            point: "Definition: a covalent bond in which both shared electrons come from the same atom.",
            keywords: ["both shared electrons", "same donor atom", "same atom"],
          },
          {
            point: "In NH₄⁺, nitrogen donates its lone pair to H⁺ (empty orbital).",
            keywords: ["donates its lone pair", "empty 1s", "h+"],
          },
          {
            point: "Once formed, all four N−H bonds in tetrahedral NH₄⁺ are identical in length and strength.",
            keywords: ["identical in length", "identical", "tetrahedral"],
          },
          {
            point: "In Al₂Cl₆, chlorine atoms donate lone pairs to electron-deficient aluminium atoms to form bridging coordinate bonds.",
            keywords: ["electron-deficient", "bridging", "chlorine"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Defines coordinate bonding or describes NH₄⁺ formation, omitting bond equivalence or Al₂Cl₆ dimer bridging.",
            indicators: ["Mentions lone-pair donation", "Misses Al₂Cl₆ chloride bridges or identical N−H bond lengths"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clearly defines dative bonding, explains lone-pair donation in both NH₄⁺ and Al₂Cl₆, and emphasizes post-formation bond equivalence.",
            indicators: ["Identifies donor and acceptor cleanly in both species", "Explicitly states all 4 N−H bonds are identical"],
          },
        ],
        commonError:
          "Claiming the coordinate N−H bond in NH₄⁺ remains longer or weaker than the other three N−H bonds after formation.",
      },
      {
        id: "s2-bonding-materials-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "covalent-vsepr-imfs",
        marks: 4,
        question:
          "The normal boiling points of four simple hydrides are: `CH₄` (−162 °C), `SiH₄` (−112 °C), `NH₃` (−33 °C), and `H₂O` (+100 °C). Account for this progression in terms of molecular polarity and intermolecular forces.",
        hints: [
          "Compare CH₄ and SiH₄ first: both are symmetric non-polar tetrahedral molecules, so look at total electron count.",
          "Explain why NH₃ and H₂O boil vastly higher than CH₄ despite comparable molar masses (~16–18 g mol⁻¹).",
          "Compare the number of H-bonds per molecule and bond polarity in H₂O (2 H + 2 LP) versus NH₃ (3 H + 1 LP).",
        ],
        modelAnswer:
          "Both CH₄ and SiH₄ are symmetric tetrahedral non-polar molecules experiencing only London dispersion forces; SiH₄ boils 50 °C higher than CH₄ because it contains more electrons (18 vs 10) and a larger, more polarizable electron cloud, producing stronger London forces. Both NH₃ and H₂O have H bonded directly to highly electronegative N or O, enabling strong intermolecular hydrogen bonding that requires far more thermal energy to overcome than London forces in CH₄. Water boils 133 °C higher than ammonia because oxygen is more electronegative than nitrogen (giving more polar O−H bonds) AND each H₂O molecule has two H atoms and two lone pairs, allowing up to 4 hydrogen bonds per molecule compared with an average of only 2 per NH₃ (limited by nitrogen's single lone pair).",
        markScheme: [
          {
            point: "CH₄ and SiH₄ are non-polar with only London dispersion forces; SiH₄ has more electrons / greater polarizability → stronger LDF.",
            keywords: ["london dispersion", "more electrons", "polarizab"],
          },
          {
            point: "NH₃ and H₂O form strong intermolecular hydrogen bonds (H bonded directly to N or O), far stronger than LDF in CH₄.",
            keywords: ["hydrogen bond", "bonded directly"],
          },
          {
            point: "H₂O forms up to 4 H-bonds per molecule (2 H + 2 lone pairs) versus fewer per NH₃ (only 1 lone pair).",
            keywords: ["two lone pairs", "4 hydrogen bonds", "single lone pair"],
          },
          {
            point: "Higher electronegativity of O than N makes individual H-bonds in water stronger, requiring more thermal energy to boil.",
            keywords: ["more electronegative", "more polar o-h", "more thermal energy"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Mentions London forces for alkanes/silanes or hydrogen bonding in water/ammonia without explaining both comparisons thoroughly.",
            indicators: ["Identifies H-bonding in H₂O", "Fails to explain why H₂O > NH₃ or why SiH₄ > CH₄"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Systematically explains SiH₄ > CH₄ via electron count/LDF, NH₃ & H₂O >> CH₄ via H-bonding, and H₂O > NH₃ via H-bond count (2 LP vs 1 LP) and O−H polarity.",
            indicators: ["Distinguishes intermolecular forces from covalent bonds", "Explicitly compares lone-pair capacity on O vs N"],
          },
        ],
        commonError:
          "Stating that water boils higher than methane because 'O−H covalent bonds are stronger than C−H covalent bonds' — boiling breaks intermolecular forces, never intramolecular covalent bonds.",
      },
      {
        id: "s2-bonding-materials-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "covalent-vsepr-imfs",
        marks: 4,
        question:
          "Compare and contrast **buckminsterfullerene (`C₆₀`)** and **quartz (`SiO₂`)** with respect to 3D structure, melting/sublimation point, solubility in non-polar solvents, and electrical conductivity.",
        hints: [
          "Avoid the classic misconception: is C₆₀ a giant covalent network or a discrete molecular solid?",
          "Describe SiO₂'s tetrahedral network connectivity (each Si to 4 O, each O to 2 Si).",
          "Contrast what interactions break on heating, solubility in toluene/hexane, and electron delocalization in both solids.",
        ],
        modelAnswer:
          "Buckminsterfullerene (C₆₀) is a molecular covalent substance composed of discrete spherical 60-carbon cages (pentagons and hexagons) held together in the solid state by weak London dispersion forces, whereas quartz (SiO₂) is a giant 3D tetrahedral covalent network where every Si atom bonds to 4 O atoms and each O bridges 2 Si atoms. Consequently, C₆₀ has a much lower sublimation point (only weak London forces break) while quartz melts at 1713 °C because strong covalent Si−O bonds must break throughout the lattice. C₆₀ dissolves in non-polar organic solvents (such as toluene) via compatible London interactions, whereas giant covalent SiO₂ is insoluble in all ordinary solvents. Finally, SiO₂ is an electrical insulator with all valence electrons localized in bonds, whereas C₆₀ acts as a semiconductor because its π electrons delocalize over individual molecular cages rather than across a continuous macroscopic sheet.",
        markScheme: [
          {
            point: "C₆₀ consists of discrete spherical 60-atom molecules with weak London dispersion forces between cages, whereas SiO₂ is a giant 3D tetrahedral covalent network (Si bonded to 4 O, O to 2 Si).",
            keywords: ["discrete", "london dispersion", "giant 3d", "tetrahedral"],
          },
          {
            point: "C₆₀ has a low sublimation point (overcoming weak LDF), whereas SiO₂ has a very high melting point (breaking strong Si−O covalent bonds).",
            keywords: ["sublimation", "si-o covalent bonds", "high melting point"],
          },
          {
            point: "C₆₀ dissolves in non-polar solvents, whereas giant covalent SiO₂ is insoluble.",
            keywords: ["dissolves in non-polar", "toluene", "insoluble"],
          },
          {
            point: "SiO₂ is an electrical insulator (all electrons localized); C₆₀ is a semiconductor (electrons delocalize only over individual cages).",
            keywords: ["insulator", "semiconductor", "individual"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Identifies one or two physical properties accurately but misclassifies C₆₀ as a giant network or omits solubility/conductivity reasoning.",
            indicators: ["Mentions SiO₂ giant network", "Treats C₆₀ like diamond/graphite"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clearly contrasts discrete molecular C₆₀ against giant covalent SiO₂ across structure, thermal behaviour, solubility, and electrical conductivity.",
            indicators: ["Correctly identifies C₆₀ as molecular with inter-cage LDF", "Links localized electrons vs cage-confined delocalization"],
          },
        ],
        commonError:
          "Misclassifying buckminsterfullerene (C₆₀) as a giant covalent network solid with a melting point like diamond or graphite.",
      },
      {
        id: "s2-bonding-materials-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "covalent-vsepr-imfs",
        marks: 3,
        question:
          "A student separates a two-component drug mixture on a **polar** silica TLC plate using a **weakly polar** organic mobile phase. When the solvent front has advanced `8.0 cm` from the origin, Spot A has travelled `1.6 cm` and Spot B has travelled `6.4 cm`. Calculate the retention factor (`{{R_f}}`) of each spot, and deduce which compound is more polar, justifying your answer.",
        hints: [
          "Apply {{R_f = d_\"spot\" / d_\"solvent\"}} separately for Spot A and Spot B.",
          "Link stronger attraction to the polar silica stationary phase (which carries −OH groups) with a smaller R_f value.",
        ],
        modelAnswer:
          "Using R_f = d_spot / d_solvent: for Spot A, R_f = 1.6 / 8.0 = 0.20; for Spot B, R_f = 6.4 / 8.0 = 0.80. Compound A is more polar because it forms stronger dipole–dipole or hydrogen-bond attractions to the polar silica stationary phase (which contains −OH groups), retaining it closer to the origin and giving a low R_f. Less polar Compound B has greater relative affinity for the weakly polar mobile phase and travels much closer to the solvent front.",
        markScheme: [
          {
            point: "Correct calculation of both retention factors: R_f(A) = 0.20 and R_f(B) = 0.80.",
            keywords: ["0.20", "0.80"],
          },
          {
            point: "Deduces that Compound A (Spot A) is more polar.",
            keywords: ["compound a is more polar", "spot a is more polar", "a is more polar"],
          },
          {
            point: "Justifies via stronger attraction/adsorption of A to the polar silica stationary phase (and weaker affinity for the weakly polar mobile phase).",
            keywords: ["stationary phase", "affinity", "retaining", "adsorb"],
          },
        ],
        commonError:
          "Inverting the ratio (calculating 8.0 / 1.6 = 5.0, impossible since R_f must satisfy 0 ≤ R_f ≤ 1) or assuming the higher-R_f spot is always the more polar compound.",
      },
      {
        id: "s2-bonding-materials-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "bonding-triangle-polymers",
        marks: 4,
        question:
          "Using Pauling electronegativities (`K = 0.8`, `Cl = 3.2`, `Si = 1.9`, `C = 2.6`, `Cu = 1.9`, `Zn = 1.7`), calculate `({{χ_\"avg\"}}, {{Δχ}})` for `KCl`, `SiC`, and `CuZn` (brass), classify the dominant bonding type of each on the Van Arkel–Ketelaar bonding triangle, and explain why `{{χ_\"avg\"}}` must be used alongside `{{Δχ}}`.",
        hints: [
          "Apply {{χ_\"avg\" = (χ_A + χ_B)/2}} and {{Δχ = |χ_A - χ_B|}} for each of the three pairs.",
          "Classify ionic (Δχ > 1.8), polar covalent / covalent network (high χ_avg, moderate Δχ), and metallic (low χ_avg, low Δχ).",
          "Consider two pure elements such as Cs (0.8) and F₂ (4.0) that BOTH have Δχ = 0.",
        ],
        modelAnswer:
          "For KCl: χ_avg = (0.8 + 3.2)/2 = 2.00 and Δχ = |3.2 − 0.8| = 2.4 → dominant bonding is ionic (Δχ > 1.8). For SiC: χ_avg = (1.9 + 2.6)/2 = 2.25 and Δχ = |2.6 − 1.9| = 0.7 → dominant bonding is polar covalent (forming a giant covalent network). For CuZn (brass): χ_avg = (1.9 + 1.7)/2 = 1.80 and Δχ = |1.9 − 1.7| = 0.2 → dominant bonding is metallic (a substitutional alloy). Plotting χ_avg alongside Δχ is essential because both pure metals (e.g. Na or Cs) and non-polar covalent elements (e.g. Cl₂ or F₂) have Δχ = 0; only low χ_avg distinguishes delocalized metallic bonding from high-χ_avg localized covalent electron sharing.",
        markScheme: [
          {
            point: "KCl: χ_avg = 2.00, Δχ = 2.4 → ionic bonding.",
            keywords: ["2.00", "2.4", "ionic"],
          },
          {
            point: "SiC: χ_avg = 2.25, Δχ = 0.7 → polar covalent / covalent bonding.",
            keywords: ["2.25", "0.7", "polar covalent"],
          },
          {
            point: "CuZn: χ_avg = 1.80, Δχ = 0.2 → metallic bonding.",
            keywords: ["1.80", "0.2", "metallic"],
          },
          {
            point: "Explains that Δχ = 0 for both pure metals and covalent elements, so χ_avg separates low-χ_avg metallic delocalization from high-χ_avg localized covalent sharing.",
            keywords: ["both pure metals", "delocalized", "localized covalent", "separates"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Computes some coordinates or bonding classes correctly without explaining the physical role of χ_avg.",
            indicators: ["Correctly finds KCl ionic", "Omits why Δχ = 0 cannot distinguish metallic from covalent"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately calculates all three coordinate pairs, classifies all three bonding types, and clearly explains why χ_avg separates metallic from covalent bonding at low Δχ.",
            indicators: ["All six numerical coordinates correct", "Contrasts low-χ_avg electron delocalization with high-χ_avg electron localization"],
          },
        ],
        commonError:
          "Forgetting to divide the sum by 2 when computing χ_avg, or claiming that Δχ alone can classify every substance.",
      },
      {
        id: "s2-bonding-materials-p3-q10",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "bonding-triangle-polymers",
        marks: 4,
        question:
          "Chloroethene (`CH₂=CHCl`) undergoes addition polymerization to form poly(chloroethene) (PVC). Describe the polymerization process (including its atom economy), write the polymer repeat unit, explain why pure PVC is rigid, and explain how adding a plasticizer makes PVC flexible.",
        hints: [
          "State what happens to the C=C π bond and whether any small molecule is eliminated.",
          "Remember to include the two horizontal continuation bonds extending past the brackets on the repeat unit!",
          "Identify the inter-chain intermolecular force caused by polar C−Cl bonds, and how small plasticizer molecules alter chain spacing.",
        ],
        modelAnswer:
          "During addition polymerization, the C=C π bonds of thousands of unsaturated chloroethene monomers open to form new C−C σ bonds linking monomers end-to-end with no by-product eliminated, giving 100% atom economy. The repeat unit with trailing extension bonds is `−[CH₂−CHCl]−`. Pure PVC is rigid because electronegative chlorine creates polar C−Cl bonds along the chain, generating permanent dipole–dipole attractions (in addition to London forces) that hold adjacent chains tightly together. Adding small plasticizer molecules wedges them between polymer chains, increasing inter-chain spacing and weakening dipole–dipole attractions so chains slide past one another more easily, producing flexible PVC.",
        markScheme: [
          {
            point: "Addition polymerization opens C=C π bonds to link monomers with no by-product lost (100% atom economy).",
            keywords: ["100% atom economy", "no by-product", "π bonds"],
          },
          {
            point: "Correct repeat unit with continuation bonds: `−[CH₂−CHCl]−`.",
            keywords: ["-[ch₂-chcl]-", "-[ch2-chcl]-", "extension bonds", "ch2-chcl"],
          },
          {
            point: "Pure PVC is rigid due to permanent dipole–dipole attractions between chains caused by polar C−Cl bonds.",
            keywords: ["dipole-dipole", "dipole–dipole", "polar c-cl"],
          },
          {
            point: "Plasticizer molecules wedge between chains, increasing separation and weakening inter-chain attractions so chains slide more easily.",
            keywords: ["wedge between", "spacing", "weakening", "slide"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "States repeat unit or mentions plasticizers softening PVC without explaining dipole–dipole attractions or 100% atom economy.",
            indicators: ["Gives repeat unit without trailing bonds", "Vaguely states plasticizers soften PVC without intermolecular reasoning"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately links C=C opening (100% atom economy), exact repeat unit with extension bonds, C−Cl dipole–dipole rigidity, and inter-chain spacing by plasticizers.",
            indicators: ["Includes continuation bonds on repeat unit", "Distinguishes weakening inter-chain IMFs from breaking covalent bonds"],
          },
        ],
        commonError:
          "Omitting the trailing continuation bonds through the brackets of `−[CH₂−CHCl]−`, or claiming plasticizers soften PVC by breaking covalent C−C bonds.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: Extended HL & Cross-Section Synthesis (10 Written Qs)
  // ===========================================================================
  {
    id: "s2-bonding-materials-p4",
    title: "Written Paper 4",
    level: "HL",
    questions: [
      {
        id: "s2-bonding-materials-p4-q01",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        marks: 4,
        question:
          "Phosphorus pentachloride (`PCl₅`), chlorine trifluoride (`ClF₃`), and the triiodide ion (`I₃⁻`) all have **5 electron domains** around their central atom. Explain the equatorial lone-pair placement rule for a trigonal bipyramid, and deduce the molecular geometry, approximate bond angles, and overall polarity of all three species.",
        hints: [
          "Compare the number of 90° neighbours at an equatorial site (2) versus an axial site (3).",
          "Count bonding pairs and lone pairs in PCl₅ (5:0), ClF₃ (3:2), and I₃⁻ (2:3).",
          "Use symmetry to decide which species have zero net dipole versus a permanent dipole.",
        ],
        modelAnswer:
          "All three species have a trigonal bipyramidal electron domain geometry. In a trigonal bipyramid, an equatorial position has only two 90° axial neighbours (plus two distant 120° equatorial neighbours), whereas an axial position suffers three severe 90° equatorial clashes; therefore lone pairs always occupy equatorial sites first to minimize 90° repulsions. PCl₅ (5 BP, 0 LP) is trigonal bipyramidal with 90°, 120°, and 180° angles and is symmetric/non-polar. ClF₃ (3 BP, 2 LP) puts both lone pairs equatorially, yielding an asymmetric T-shaped geometry with compressed F−Cl−F angles <90° (~87.5°) that is polar. I₃⁻ (2 BP, 3 LP) puts all three lone pairs around the 120° equator, leaving the two outer I atoms opposite each other in a symmetric linear (180°) non-polar ion.",
        markScheme: [
          {
            point: "Equatorial sites have only two 90° neighbours versus three axially, so lone pairs occupy equatorial positions to minimize 90° repulsions.",
            keywords: ["two 90", "three", "equatorial", "minimize"],
          },
          {
            point: "PCl₅ (5:0): trigonal bipyramidal, 90°/120°/180°, non-polar.",
            keywords: ["trigonal bipyramidal", "120", "non-polar"],
          },
          {
            point: "ClF₃ (3:2): T-shaped, <90° (~87.5°), polar.",
            keywords: ["t-shaped", "87.5", "<90", "polar"],
          },
          {
            point: "I₃⁻ (2:3): linear, 180°, symmetric / non-polar.",
            keywords: ["linear", "180"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Identifies one or two shapes correctly without justifying equatorial lone-pair placement via 90° neighbour counts.",
            indicators: ["Names T-shaped or linear", "Omits why axial sites suffer three 90° clashes"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clearly justifies equatorial lone-pair placement using 90° neighbour counts and deduces exact geometries, angles, and polarities for all three species.",
            indicators: ["Contrasts 2 vs 3 ninety-degree neighbours", "Gets all three molecular shapes and polarities right"],
          },
        ],
        commonError:
          "Placing lone pairs in axial positions of ClF₃ (wrongly predicting trigonal planar) or I₃⁻ (wrongly predicting bent).",
      },
      {
        id: "s2-bonding-materials-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        marks: 4,
        question:
          "Sulfur hexafluoride (`SF₆`), bromine pentafluoride (`BrF₅`), and the tetrachloroiodate(III) ion (`ICl₄⁻`) all possess **6 electron domains** around their central atom. Deduce the molecular geometry, bond angles, lone-pair arrangement, and polarity of each species.",
        hints: [
          "Count bonding pairs and lone pairs in SF₆ (6:0), BrF₅ (5:1), and ICl₄⁻ (4:2).",
          "In a 6-domain octahedron with 2 lone pairs, ask how far apart the two lone pairs sit to minimize LP–LP repulsion.",
          "Remember that LP–BP repulsion compresses angles below 90° in square pyramidal BrF₅, whereas trans lone pairs cancel their pushes in square planar ICl₄⁻!",
        ],
        modelAnswer:
          "All three species share an octahedral electron domain geometry. SF₆ has 6 bonding pairs and 0 lone pairs, giving a symmetric octahedral molecular geometry with exact 90° and 180° F−S−F angles; all six dipoles cancel, making SF₆ non-polar. BrF₅ has 5 bonding pairs and 1 lone pair, giving an asymmetric square pyramidal molecular geometry; stronger LP–BP repulsion pushes the four equatorial F atoms slightly toward the axial F, compressing the angle below 90° (~85°) and making BrF₅ polar. ICl₄⁻ has 4 bonding pairs and 2 lone pairs; to minimize severe LP–LP repulsion, the two lone pairs sit trans (180° opposite), leaving the four Cl atoms in a symmetric square planar geometry with exact 90° and 180° angles whose dipoles cancel (non-polar).",
        markScheme: [
          {
            point: "SF₆ (6:0): octahedral molecular geometry, 90°/180°, symmetric and non-polar.",
            keywords: ["octahedral", "90", "non-polar"],
          },
          {
            point: "BrF₅ (5:1): square pyramidal molecular geometry, polar.",
            keywords: ["square pyramidal", "polar"],
          },
          {
            point: "In BrF₅, stronger LP–BP repulsion compresses bond angles below 90° (~85°).",
            keywords: ["lp-bp", "lp–bp", "85", "<90", "below 90"],
          },
          {
            point: "ICl₄⁻ (4:2): trans (180° opposite) lone pairs minimize LP–LP repulsion, yielding symmetric square planar (90°/180°, dipoles cancel).",
            keywords: ["trans", "square planar", "lp-lp", "lp–lp"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Names some 6-domain shapes but omits lone-pair trans placement in ICl₄⁻ or angle compression in BrF₅.",
            indicators: ["Identifies octahedral SF₆", "Confuses square planar with tetrahedral"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Deduces all three geometries, exact/compressed bond angles, trans LP–LP minimization in ICl₄⁻, and symmetry-based polarity cleanly.",
            indicators: ["Explicitly explains trans 180° lone pairs", "Links LP–BP repulsion to <90° angle in BrF₅"],
          },
        ],
        commonError:
          "Placing the two lone pairs adjacent (90°, cis) in ICl₄⁻ instead of opposite (180°, trans), or claiming square planar ICl₄⁻ is polar.",
      },
      {
        id: "s2-bonding-materials-p4-q03",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "expanded-octets-hybridization-hl",
        marks: 4,
        question:
          "Cyanate salts containing `OCN⁻` (connectivity `O−C−N`) are thermally stable, whereas fulminate salts containing the isomeric `CNO⁻` ion (connectivity `C−N−O`, 16 valence electrons) are shock-sensitive explosives. Using `{{FC = V - N - (1/2)B}}` and Pauling electronegativities (`C = 2.6`, `N = 3.0`, `O = 3.4`), evaluate the formal charges of the best octet structures for both ions to explain why `OCN⁻` is far more stable than `CNO⁻`.",
        hints: [
          "For cyanate OCN⁻, evaluate `[O−C≡N]⁻` (3 LP on O, 1 LP on N) and `[O=C=N]⁻` (2 LP on O, 2 LP on N).",
          "For fulminate CNO⁻, evaluate `[C≡N−O]⁻` (1 LP on C, 0 LP on N, 3 LP on O) and `[C=N=O]⁻` (2 LP on C, 0 LP on N, 2 LP on O).",
          "Apply both preferred-Lewis-structure rules: (1) formal charges closest to zero, and (2) negative formal charge on the most electronegative atom.",
        ],
        modelAnswer:
          "In cyanate (OCN⁻), Structure `[O−C≡N]⁻` gives formal charges O = 6 − 6 − 1 = −1, C = 4 − 0 − 4 = 0, and N = 5 − 2 − 3 = 0, i.e. (O = −1, C = 0, N = 0), which is preferred over `[O=C=N]⁻` (0, 0, −1) because oxygen (χ = 3.4) is more electronegative than nitrogen (χ = 3.0). Every atom in `[O−C≡N]⁻` has minimal charge magnitude with the single −1 residing on the most electronegative element, O. In fulminate (CNO⁻), `[C≡N−O]⁻` gives C = 4 − 2 − 3 = −1, N = 5 − 0 − 4 = +1, and O = 6 − 6 − 1 = −1 (C = −1, N = +1, O = −1), while `[C=N=O]⁻` gives C = 4 − 4 − 2 = −2, N = +1, and O = 0. Because every octet structure of CNO⁻ forces non-zero charge separation across multiple atoms AND places negative formal charge (−1 or −2) onto the least electronegative atom (carbon, χ = 2.6), fulminate is much less stable than cyanate.",
        markScheme: [
          {
            point: "Correct formal charges for preferred cyanate `[O−C≡N]⁻`: O = −1, C = 0, N = 0 (sum = −1).",
            keywords: ["o = -1", "6 - 6 - 1 = -1"],
          },
          {
            point: "Justifies cyanate preference: minimal formal charges with −1 on the most electronegative atom, oxygen (χ = 3.4 > 3.0).",
            keywords: ["most electronegative", "3.4", "minimal"],
          },
          {
            point: "Correct formal charges for fulminate contributors: `[C≡N−O]⁻` (−1, +1, −1) and/or `[C=N=O]⁻` (−2, +1, 0).",
            keywords: ["c = -1", "n = +1", "c = -2"],
          },
          {
            point: "Explains lower stability of CNO⁻ via large/multiple non-zero formal charges AND negative formal charge placed on least electronegative carbon (χ = 2.6).",
            keywords: ["charge separation", "least electronegative", "2.6"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Computes formal charges for one ion accurately or states electronegativity rule without contrasting both isomers numerically.",
            indicators: ["Finds (−1, 0, 0) for OCN⁻", "Omits CNO⁻ formal charges or miscounts nitrogen valence electrons"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately calculates formal charges for both OCN⁻ and CNO⁻ contributors and clearly applies both magnitude minimization and electronegativity placement rules.",
            indicators: ["All formal-charge sums equal −1", "Highlights negative FC on low-χ carbon as destabilizing"],
          },
        ],
        commonError:
          "Forgetting to check that ΣFC equals −1, or counting nitrogen's bonding electrons instead of covalent bonds (using B instead of ½B).",
      },
      {
        id: "s2-bonding-materials-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "expanded-octets-hybridization-hl",
        marks: 3,
        question:
          "In the tetrahedral ammonium ion (`NH₄⁺`; Pauling `χ: N = 3.0, H = 2.2`), nitrogen forms four `N−H` single bonds and has zero lone pairs. Calculate both the **formal charge** and the **oxidation state** of nitrogen in `NH₄⁺`, and explain why the two methods even give opposite signs.",
        hints: [
          "Compute formal charge on N using {{FC = V - N - (1/2)B}} with V = 5, N = 0, and 4 covalent bonds.",
          "Compute the oxidation state of N by assigning all 8 shared bonding electrons to the more electronegative atom (N), or using H = +1 with total charge +1.",
          "Contrast 100% covalent equal sharing (formal charge) with 100% ionic electronegativity assignment (oxidation state).",
        ],
        modelAnswer:
          "For nitrogen in NH₄⁺, the formal charge is FC = 5 − 0 − 4 = +1 (since nitrogen has 5 valence electrons, 0 lone-pair electrons, and 4 single bonds). By contrast, because nitrogen (χ = 3.0) is more electronegative than hydrogen (χ = 2.2), assigning +1 to each H gives x + 4(+1) = +1, yielding an oxidation state of −3 for nitrogen. The signs are opposite because formal charge assumes 100% covalent equal sharing (splitting each N−H pair 1–1, leaving N with 4 electrons vs 5 valence electrons → +1), whereas oxidation state assumes 100% ionic transfer to the more electronegative atom (giving N all 8 shared electrons vs 5 valence electrons → −3).",
        markScheme: [
          {
            point: "Correct formal charge on N: FC = 5 − 0 − 4 = +1.",
            keywords: ["5 - 0 - 4 = +1", "fc = +1", "+1"],
          },
          {
            point: "Correct oxidation state of N = −3.",
            keywords: ["-3", "oxidation state of -3", "oxidation state is -3"],
          },
          {
            point: "Distinguishes underlying models: formal charge splits bonding electrons equally (100% covalent assumption), whereas oxidation state assigns all bonding electrons to the more electronegative atom N (100% ionic assumption).",
            keywords: ["equal sharing", "covalent", "more electronegative", "ionic"],
          },
        ],
        commonError:
          "Treating formal charge (+1) and oxidation state (−3) as identical, or forgetting that nitrogen is more electronegative than hydrogen when assigning oxidation states.",
      },
      {
        id: "s2-bonding-materials-p4-q05",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "expanded-octets-hybridization-hl",
        marks: 5,
        question:
          "Experimental X-ray diffraction shows that all six carbon–carbon bonds in benzene (`C₆H₆`) are identically `139 pm` long — intermediate between `C−C` (`154 pm`) and `C=C` (`134 pm`) in cyclohexene (`C₆H₁₀`). Evaluate how hybridization, orbital overlap, delocalization, and bond order explain benzene's structure and extra stability compared with cyclohexene.",
        hints: [
          "State the hybridization and ideal bond angles of all six carbon atoms in benzene.",
          "Describe what happens to the single unhybridized 2p orbital remaining on every carbon around the planar ring.",
          "Compute benzene's C–C bond order from 9 shared C–C pairs across 6 equivalent sites, and refute the 'flipping Kekulé structure' misconception.",
        ],
        modelAnswer:
          "Each of the six carbon atoms in benzene has 3 electron domains (two ring carbons and one hydrogen) and is sp² hybridized, forming a planar hexagonal σ-bond framework with 120° bond angles. This leaves one unhybridized 2p orbital perpendicular to the ring plane on every carbon; all six parallel 2p orbitals overlap sideways continuously around the ring to form a delocalized π electron cloud lying above and below the plane. Spreading 9 total C–C bonding pairs evenly across 6 equivalent ring sites gives a C–C bond order of 9/6 = 1.5, accounting for the uniform 139 pm length between C−C (154 pm) and C=C (134 pm). Benzene exists permanently as a single lower-energy resonance hybrid rather than rapidly flipping between alternating single and double bonds. By contrast, cyclohexene contains a single localized C=C π bond (134 pm) alongside five C−C single bonds (154 pm) and lacks ring-wide delocalization stability.",
        markScheme: [
          {
            point: "All six carbons are sp² hybridized, forming a planar hexagonal σ framework with 120° bond angles.",
            keywords: ["sp²", "sp2", "120", "planar"],
          },
          {
            point: "Six perpendicular unhybridized 2p orbitals overlap sideways around the ring to form a delocalized π electron cloud above and below the plane.",
            keywords: ["unhybridized 2p", "sideways", "delocalized π", "above and below"],
          },
          {
            point: "Bond order = 9/6 = 1.5, explaining equal 139 pm bond lengths intermediate between single and double bonds.",
            keywords: ["1.5", "9/6", "bond order"],
          },
          {
            point: "Benzene is a single lower-energy resonance hybrid (not oscillating between Kekulé structures).",
            keywords: ["resonance hybrid", "lower-energy", "rather than rapidly flipping"],
          },
          {
            point: "Contrasts with cyclohexene, which has a localized C=C π bond and unequal C−C / C=C bond lengths.",
            keywords: ["localized", "unequal", "lacks ring-wide"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Mentions delocalized electrons or bond order 1.5 without explaining sp² hybridization, 2p sideways overlap, or contrast with cyclohexene.",
            indicators: ["States equal bond lengths", "Describes benzene as flipping rapidly between Kekulé forms"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Connects sp² hybridization, 2p sideways π overlap, and bond order 1.5 accurately, with minor omission in resonance-hybrid stability or cyclohexene contrast.",
            indicators: ["Correctly explains planar 120° σ frame and 2p π cloud", "Correctly calculates BO = 1.5"],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Delivers a complete HL orbital evaluation linking sp² geometry, continuous 2p sideways π delocalization, BO = 1.5, lower-energy resonance hybrid, and localized cyclohexene contrast.",
            indicators: ["Explicitly rejects Kekulé oscillation", "Links delocalization directly to intermediate length and extra stability"],
          },
        ],
        commonError:
          "Describing benzene as 'rapidly alternating back and forth between two Kekulé structures' instead of a permanent single resonance hybrid.",
      },
      {
        id: "s2-bonding-materials-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare and contrast",
        guideRef: "expanded-octets-hybridization-hl",
        marks: 4,
        question:
          "Compare and contrast the **nitrate ion (`NO₃⁻`)** and the **nitrite ion (`NO₂⁻`)** in terms of molecular geometry, approximate bond angles, resonance bond order, formal charges in a single octet contributor, and relative N–O bond lengths.",
        hints: [
          "Count electron domains around nitrogen: NO₃⁻ has 3 BP and 0 LP; NO₂⁻ has 2 BP and 1 LP.",
          "Calculate resonance bond order {{BO = \"shared pairs\" / \"bond sites\"}} for each ion (4/3 vs 3/2).",
          "Calculate formal charges on N and O in one Lewis contributor of each ion, and link higher BO to shorter bond length.",
        ],
        modelAnswer:
          "In NO₃⁻, nitrogen has 3 bonding domains and 0 lone pairs, yielding a trigonal planar geometry with exact 120° O−N−O angles; in NO₂⁻, nitrogen has 2 bonding domains and 1 lone pair (3 domains total), giving a bent molecular geometry compressed slightly below 120° (~117°, actual 115°) by LP–BP repulsion. Delocalizing π electrons gives NO₃⁻ a bond order of 4/3 = 1.33 across three equivalent N–O sites, whereas NO₂⁻ has a higher bond order of 3/2 = 1.50 across two equivalent sites. In one octet contributor of NO₃⁻, formal charges are N = +1, doubly bonded O = 0, and two singly bonded O = −1 each (sum = −1); in NO₂⁻, formal charges are N = 0, doubly bonded O = 0, and singly bonded O = −1 (sum = −1). Because NO₂⁻ has the higher N–O bond order (1.50 > 1.33), its N–O bonds are shorter and stronger than those in NO₃⁻.",
        markScheme: [
          {
            point: "Geometries & angles: NO₃⁻ trigonal planar (120°, 3 BP / 0 LP); NO₂⁻ bent (<120°, ~117°, 2 BP / 1 LP due to LP–BP repulsion).",
            keywords: ["trigonal planar", "bent", "117", "115"],
          },
          {
            point: "Resonance bond orders: NO₃⁻ = 4/3 (1.33); NO₂⁻ = 3/2 (1.50).",
            keywords: ["1.33", "1.50", "4/3", "3/2"],
          },
          {
            point: "Formal charges in one contributor: NO₃⁻ (N = +1, =O = 0, two −O = −1); NO₂⁻ (N = 0, =O = 0, −O = −1).",
            keywords: ["n = +1", "n = 0"],
          },
          {
            point: "NO₂⁻ has shorter and stronger N–O bonds because its bond order is higher (1.50 > 1.33).",
            keywords: ["shorter", "higher", "1.50 > 1.33"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "States shapes or one bond order correctly, omitting formal charges or misidentifying which ion has shorter N–O bonds.",
            indicators: ["Identifies trigonal planar NO₃⁻", "Confuses NO₂⁻ with linear CO₂ (forgets lone pair on N)"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately compares VSEPR geometries/angles, exact bond orders (1.33 vs 1.50), contributor formal charges, and shorter N–O bonds in NO₂⁻.",
            indicators: ["All formal charges sum to −1", "Links BO 1.50 > 1.33 cleanly to shorter bond length"],
          },
        ],
        commonError:
          "Forgetting the lone pair on nitrogen in NO₂⁻ (falsely predicting a linear 180° shape) or thinking NO₃⁻ has shorter bonds because it contains more oxygen atoms.",
      },
      {
        id: "s2-bonding-materials-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "expanded-octets-hybridization-hl",
        marks: 4,
        question:
          "2-Oxopropanenitrile has the condensed structural formula `CH₃−C(=O)−C≡N`. Determine (a) the total number of **sigma (σ)** and **pi (π)** bonds in one molecule, (b) the **hybridization** of each carbon atom (from left to right) and the nitrogen atom, (c) the approximate bond angles around C1, C2, and C3, and (d) the difference in orbital overlap between a σ bond and a π bond.",
        hints: [
          "Expand the −CH₃ group into three individual C−H single bonds before counting σ bonds (check: acyclic molecule has atoms − 1 = 7 σ bonds!).",
          "Count electron domains around each carbon: C1 (4), C2 (3), C3 (2), and remember N carries 1 triple bond + 1 lone pair (2 domains).",
          "Contrast head-on overlap along the internuclear axis (σ) with sideways overlap of parallel p orbitals above and below the axis (π).",
        ],
        modelAnswer:
          "(a) Expanding `CH₃−C(=O)−C≡N` shows 3 C−H single bonds (3 σ), 1 C1−C2 single bond (1 σ), 1 C2=O double bond (1 σ + 1 π), 1 C2−C3 single bond (1 σ), and 1 C3≡N triple bond (1 σ + 2 π), giving a total of 7 σ bonds and 3 π bonds. (b) Counting electron domains from left to right: C1 has 4 domains → sp³; C2 has 3 domains → sp²; C3 has 2 domains → sp; terminal N (1 triple bond + 1 lone pair = 2 domains) → sp. (c) Approximate bond angles are 109.5° around tetrahedral C1, 120° around trigonal planar C2, and 180° around linear C3. (d) A σ bond forms by head-on (axial) orbital overlap with electron density concentrated directly between the two nuclei, whereas a π bond forms by sideways (lateral) overlap of two parallel unhybridized p orbitals with electron density lying above and below the internuclear axis.",
        markScheme: [
          {
            point: "Exact bond count: 7 σ bonds and 3 π bonds.",
            keywords: ["7 σ", "3 π", "7 sigma", "3 pi"],
          },
          {
            point: "Correct hybridizations: C1 sp³, C2 sp², C3 sp, and N sp.",
            keywords: ["sp³", "sp²", "n (1 triple bond + 1 lone pair = 2 domains) → sp", "c3 has 2 domains → sp"],
          },
          {
            point: "Approximate bond angles: ~109.5° at C1, ~120° at C2, and 180° at C3.",
            keywords: ["109.5", "120", "180"],
          },
          {
            point: "Distinguishes head-on overlap along the internuclear axis (σ) from sideways overlap of parallel p orbitals above and below the axis (π).",
            keywords: ["head-on", "sideways", "parallel", "above and below"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Identifies some carbon hybridizations or bond angles, with errors in σ bond count (often omitting C−H) or orbital-overlap description.",
            indicators: ["Counts 4 σ instead of 7 σ", "Omits hybridization on N"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Correctly counts 7 σ and 3 π bonds, assigns sp³/sp²/sp/sp hybridizations and 109.5°/120°/180° angles, and contrasts axial σ vs lateral 2p π overlap.",
            indicators: ["Includes all three C−H σ bonds", "Clearly differentiates axial vs lateral overlap"],
          },
        ],
        commonError:
          "Forgetting to expand the −CH₃ group when counting σ bonds (answering 4 σ instead of 7 σ) or forgetting nitrogen's lone pair when determining its hybridization.",
      },
      {
        id: "s2-bonding-materials-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "bonding-triangle-polymers",
        marks: 4,
        question:
          "Propanedioic acid (`HOOC−CH₂−COOH`, M = 104.07 g mol⁻¹) reacts with ethane-1,2-diol (`HO−CH₂CH₂−OH`, M = 62.08 g mol⁻¹) to form a biodegradable polyester. Identify the polymerization type and polymer linkage formed, write the continuous repeat unit, calculate the molar mass of one continuous repeat unit (`M(H₂O) = 18.02 g mol⁻¹`), and explain why this polymer can be chemically recycled unlike poly(ethene).",
        hints: [
          "Reaction between a dicarboxylic acid and a diol eliminates H₂O at every ester linkage (−COO−).",
          "To form one continuous repeat unit joined into a growing chain, TWO water molecules are eliminated per diacid + diol pair!",
          "Compare the reactivity of polar ester linkages toward hydrolysis against the inert C−C backbone of poly(ethene).",
        ],
        modelAnswer:
          "This reaction is condensation polymerization, eliminating water (H₂O) to form repeating ester linkages (`−COO−`). The continuous repeat unit with trailing extension bonds is `−[OC−CH₂−CO−O−CH₂CH₂−O]−`. Because forming each continuous repeat unit creates two ester bonds and eliminates two water molecules, its molar mass is 104.07 + 62.08 − 2(18.02) = 166.15 − 36.04 = 130.11 g mol⁻¹. Unlike poly(ethene), whose strong non-polar C−C and C−H σ-backbone resists chemical cleavage, the polar C−O ester linkages in this polyester can be cleaved by acid-, alkali-, or enzyme-catalysed hydrolysis (adding H₂O back) to regenerate the original diacid and diol monomers for chemical recycling.",
        markScheme: [
          {
            point: "Identifies condensation polymerization eliminating H₂O and forming ester linkages (`−COO−`).",
            keywords: ["condensation", "ester", "-coo-"],
          },
          {
            point: "Correct repeat unit with continuation bonds: `−[OC−CH₂−CO−O−CH₂CH₂−O]−`.",
            keywords: ["-[oc-ch₂-co-o-ch₂ch₂-o]-", "-[oc-ch2-co-o-ch2ch2-o]-", "extension bonds"],
          },
          {
            point: "Calculates exact repeat-unit molar mass subtracting 2 H₂O: 130.11 g mol⁻¹.",
            keywords: ["130.11", "two water molecules"],
          },
          {
            point: "Explains chemical recyclability via hydrolysis of polar ester linkages regenerating monomers, unlike poly(ethene)'s inert non-polar C−C backbone.",
            keywords: ["hydrolysis", "polar", "regenerate", "non-polar c-c"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Identifies condensation/ester linkage or hydrolysis, but subtracts only 1 H₂O (148.13) or omits continuation bonds on the repeat unit.",
            indicators: ["Names ester linkage", "Incorrect repeat-unit molar mass"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately names condensation/ester linkage, writes full repeat unit, computes 130.11 g mol⁻¹ by subtracting 2 H₂O, and explains ester hydrolysis vs inert poly(ethene).",
            indicators: ["Subtracts 36.04 g mol⁻¹ (2 H₂O)", "Explains monomer regeneration via hydrolysis"],
          },
        ],
        commonError:
          "Subtracting only ONE water molecule (148.13 g mol⁻¹) instead of TWO water molecules (130.11 g mol⁻¹) when calculating the molar mass of a two-monomer condensation repeat unit.",
      },
      {
        id: "s2-bonding-materials-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "ionic-metallic-bonding",
        marks: 4,
        question:
          "Across Period 4, potassium (`[Ar] 4s¹`, mp 64 °C) melts far lower than chromium (`[Ar] 3d⁵ 4s¹`, mp 1907 °C), and pure iron is alloyed with chromium and nickel to manufacture stainless steel. Evaluate how electron configuration and ionic radius explain the huge melting-point jump from K to Cr, and explain how alloying Fe with Cr and Ni alters mechanical hardness while preserving electrical conductivity.",
        hints: [
          "Contrast potassium's single delocalized 4s electron and large K⁺ radius with chromium's closely spaced 3d and 4s sublevels (up to 6 unpaired valence electrons).",
          "Classify stainless steel as a substitutional alloy (Cr and Ni have atomic radii similar to Fe).",
          "Link lattice-plane distortion to blocked slip/hardness while noting that the delocalized metallic electron sea persists.",
        ],
        modelAnswer:
          "Potassium delocalizes only one 4s valence electron per atom and forms large K⁺ cations with low charge density, producing weak metallic bonding and a low melting point of 64 °C. In chromium (`[Ar] 3d⁵ 4s¹`), the 3d and 4s sublevels are very close in energy, allowing chromium to delocalize both its 4s electron and unpaired 3d electrons into a dense electron sea alongside a much smaller ionic radius and higher effective nuclear charge — creating vastly stronger metallic bonding (mp 1907 °C). In stainless steel, Cr and Ni atoms have atomic radii similar (though not identical) to Fe, forming a substitutional alloy whose size differences distort regular iron cation planes and impede layer slip, dramatically raising hardness and tensile strength. Because the alloy remains a metallic mixture with a continuous sea of delocalized electrons, it still conducts electricity.",
        markScheme: [
          {
            point: "Potassium has only 1 delocalized 4s electron and a large K⁺ ionic radius (low charge density) → weak metallic bonding.",
            keywords: ["one 4s", "large k+", "low charge density"],
          },
          {
            point: "Chromium has closely spaced 3d and 4s sublevels, delocalizing both 4s and unpaired 3d electrons alongside a smaller ionic radius → very strong metallic bonding.",
            keywords: ["unpaired 3d", "smaller ionic radius", "close in energy"],
          },
          {
            point: "Substitutional Cr/Ni atoms of slightly different radius distort regular iron cation planes, impeding slip and increasing hardness.",
            keywords: ["substitutional", "distort", "slip", "impede"],
          },
          {
            point: "Retains a continuous sea of delocalized electrons, preserving electrical conductivity.",
            keywords: ["delocalized electrons", "metallic mixture", "conducts electricity"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Mentions more delocalized electrons in Cr or distorted layers in steel without linking 3d/4s energy proximity and preserved metallic conduction.",
            indicators: ["Identifies d electrons in Cr", "Calls stainless steel a covalent compound"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Thoroughly links K vs Cr melting points to 4s + unpaired 3d delocalization and ionic radius, and explains substitutional alloy hardening with retained metallic conductivity.",
            indicators: ["Explicitly names 3d and 4s proximity", "Distinguishes substitutional slip resistance from losing metallic bonding"],
          },
        ],
        commonError:
          "Describing stainless steel as a chemical compound held by covalent Fe−Cr bonds, or forgetting to mention ionic radius alongside 3d-electron delocalization.",
      },
      {
        id: "s2-bonding-materials-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "covalent-vsepr-imfs",
        marks: 5,
        question:
          "Four Period 3-derived substances exhibit dramatically different thermal transitions: magnesium oxide (`MgO`, mp 2852 °C), quartz (`SiO₂`, mp 1713 °C), aluminium (`Al`, mp 660 °C), and sulfur hexafluoride (`SF₆`, sublimes −64 °C). Evaluate the **bonding model**, **3D structure**, **attractions broken during melting/sublimation**, and **electrical conductivity (solid and molten)** for all four substances.",
        hints: [
          "Assign each substance its exact bonding model: ionic lattice (MgO), giant covalent network (SiO₂), metallic crystal (Al), and discrete covalent molecules (SF₆).",
          "Name the exact forces overcome on heating (never say 'intermolecular forces' for MgO, SiO₂, or Al!).",
          "Specify exact mobile charge carriers (delocalized electrons in Al; mobile ions in molten MgO; none in SiO₂ or SF₆).",
        ],
        modelAnswer:
          "Magnesium oxide (MgO) forms a giant 3D ionic crystal lattice of doubly charged Mg²⁺ and O²⁻ ions with small radii; melting at 2852 °C requires overcoming very strong electrostatic attractions between oppositely charged ions (high lattice enthalpy). MgO is an insulator as a solid (ions fixed) but conducts when molten via mobile Mg²⁺ and O²⁻ ions. Quartz (SiO₂) is a giant 3D tetrahedral covalent network (each Si bonded to 4 O, each O to 2 Si); melting at 1713 °C breaks strong covalent Si−O bonds throughout the network, and it is an insulator in both solid and molten states because all valence electrons remain localized. Aluminium (Al) forms a metallic lattice of Al³⁺ cations in a sea of 3 delocalized valence electrons per atom; melting at 660 °C disrupts strong electrostatic attraction between cations and delocalized electrons, and Al conducts in both solid and molten states via delocalized electrons. Sulfur hexafluoride (SF₆) consists of discrete symmetric octahedral molecules (6 BP, 0 LP, non-polar despite polar S−F bonds); subliming at −64 °C only overcomes very weak London dispersion forces between intact SF₆ molecules, and it is an electrical insulator in all phases with no mobile ions or delocalized electrons.",
        markScheme: [
          {
            point: "MgO: giant 3D ionic lattice of Mg²⁺/O²⁻; melting overcomes strong electrostatic attractions; solid insulator, conducts when molten via mobile ions.",
            keywords: ["ionic crystal lattice", "mobile mg", "mobile ions", "insulator as a solid"],
          },
          {
            point: "SiO₂: giant 3D tetrahedral covalent network; melting breaks strong Si−O covalent bonds; insulator in both solid and molten states (electrons localized).",
            keywords: ["tetrahedral covalent network", "si-o bonds", "localized"],
          },
          {
            point: "Al: metallic lattice of Al³⁺ cations in a sea of 3 delocalized electrons per atom; conducts in both solid and molten states via delocalized electrons.",
            keywords: ["al³+", "al3+", "both solid and molten", "delocalized electrons"],
          },
          {
            point: "SF₆: discrete symmetric octahedral non-polar molecules; sublimation overcomes weak London dispersion forces (leaving S−F bonds intact); insulator in all phases.",
            keywords: ["octahedral", "non-polar", "london dispersion", "intact"],
          },
          {
            point: "Correctly links the vast melting-point spread (2852 °C down to −64 °C) to giant 3D electrostatic/covalent/metallic bonding versus weak intermolecular forces.",
            keywords: ["very strong electrostatic", "very weak london", "intermolecular"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Classifies two or three bonding models with major gaps in conductivity charge carriers or confuses intermolecular forces with giant lattice bonds.",
            indicators: ["Names ionic MgO or metallic Al", "Claims molten MgO conducts via electrons or SiO₂ breaks IMFs"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately evaluates bonding, structure, phase-change attractions, and solid/molten conductivity for at least three of the four substances.",
            indicators: ["Correctly names mobile ions vs delocalized electrons", "Explains SF₆ symmetry and weak LDF"],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Provides a rigorous, error-free evaluation of all four bonding models, 3D geometries/lattices, attractions broken on heating, and solid/molten conductivity carriers.",
            indicators: ["Zero confusion between lattice bonds and IMFs", "Explicitly distinguishes Al³⁺ delocalized e⁻, molten Mg²⁺/O²⁻ ions, localized SiO₂, and non-polar octahedral SF₆"],
          },
        ],
        commonError:
          "Referring to 'intermolecular forces' in MgO, SiO₂, or Al, or claiming that SF₆ has a low sublimation point because S−F covalent bonds are weak.",
      },
    ],
  },
];
