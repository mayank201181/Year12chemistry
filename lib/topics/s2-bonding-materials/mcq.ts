import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER 1A · SET 1: Ionic, Metallic & Covalent Core (SL)
  // answerIndex sequence: [2, 0, 3, 1, 2, 0, 1, 3, 0, 2, 1, 3, 2, 0, 1] -> [4,4,4,3]
  // ===========================================================================
  {
    id: "s2-bonding-materials-m1",
    title: "Paper 1A · Set 1: Ionic, Metallic & Covalent Core (SL)",
    level: "SL",
    questions: [
      {
        id: "s2-bonding-materials-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "ionic-metallic-bonding",
        question: "What is the correct chemical formula of iron(III) carbonate?",
        options: ["FeCO₃", "Fe₃(CO₃)₂", "Fe₂(CO₃)₃", "Fe₂CO₃"],
        answerIndex: 2,
        hints: [
          "The Roman numeral (III) gives the charge on the iron cation, and carbonate is one of the seven IB polyatomic ions.",
          "Iron(III) is Fe³⁺ and carbonate is CO₃²⁻; balance total positive and negative charge to zero.",
        ],
        explanation:
          "Iron(III) forms Fe³⁺ and carbonate is CO₃²⁻. To balance +6 and −6, two Fe³⁺ ions combine with three CO₃²⁻ ions, giving Fe₂(CO₃)₃ (parentheses are required around the polyatomic ion). Swapping the subscripts incorrectly gives Fe₃(CO₃)₂, which would have a net charge of +5.",
      },
      {
        id: "s2-bonding-materials-m1-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "ionic-metallic-bonding",
        question:
          "Magnesium oxide (MgO, mp 2852 °C) and sodium fluoride (NaF, mp 993 °C) have the same crystal structure and very similar inter-ionic distances. Why is the melting point of MgO so much higher than that of NaF?",
        options: [
          "Mg²⁺ and O²⁻ carry double the ionic charges of Na⁺ and F⁻, creating much stronger electrostatic attractions in the lattice.",
          "Magnesium oxide forms a giant covalent network of shared electron pairs rather than an array of oppositely charged ions.",
          "Oxygen atoms have a higher electronegativity than fluorine atoms, producing a greater degree of electron transfer in MgO.",
          "Magnesium oxide molecules experience stronger intermolecular hydrogen bonding between adjacent formula units in the solid.",
        ],
        answerIndex: 0,
        hints: [
          "Compare the ionic charges on the cations and anions in MgO versus NaF.",
          "Lattice enthalpy scales directly with the product of the ionic charges divided by inter-ionic distance.",
        ],
        explanation:
          "Both MgO and NaF are ionic lattices, but Mg²⁺ and O²⁻ carry ±2 charges compared with ±1 on Na⁺ and F⁻. Quadrupling the charge product dramatically increases lattice enthalpy, so far more thermal energy is required to overcome the electrostatic attractions. Fluorine is actually more electronegative than oxygen, and ionic solids contain neither covalent networks nor molecules.",
      },
      {
        id: "s2-bonding-materials-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "ionic-metallic-bonding",
        question:
          "Which row correctly describes the electrical conductivity and mobile charge carriers of potassium bromide (KBr) and copper (Cu)?",
        options: [
          "Solid KBr conducts via mobile ions; molten KBr conducts via free electrons; solid Cu conducts via mobile cations.",
          "Solid KBr conducts via delocalized electrons; molten KBr is an insulator; solid Cu conducts via delocalized electrons.",
          "Solid KBr is an insulator; molten KBr conducts via delocalized electrons; solid Cu conducts via mobile copper ions.",
          "Solid KBr is an insulator; molten KBr conducts via mobile ions; solid Cu conducts via delocalized valence electrons.",
        ],
        answerIndex: 3,
        hints: [
          "Electrical conduction always requires mobile charged particles — either mobile ions or delocalized electrons.",
          "In solid ionic crystals, ions are locked in fixed lattice positions, whereas melting releases them to migrate.",
        ],
        explanation:
          "Solid KBr locks K⁺ and Br⁻ in fixed lattice sites so it does not conduct electricity; melting frees the ions to migrate toward electrodes. Solid copper conducts via its sea of delocalized valence electrons while its copper cations remain in lattice positions. Molten salts never conduct via delocalized electrons.",
      },
      {
        id: "s2-bonding-materials-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "ionic-metallic-bonding",
        question:
          "Why does a hammered bar of pure aluminium deform into a thin sheet, whereas a crystal of sodium chloride shatters along flat planes?",
        options: [
          "Aluminium atoms are linked by weak London dispersion forces that break easily, whereas NaCl has strong covalent bonds.",
          "Metallic attraction to delocalized electrons is non-directional during slip, whereas shifted ionic layers align like charges and repel.",
          "Aluminium cations are smaller than sodium cations, allowing planes to lock together tightly while Cl⁻ anions shatter on impact.",
          "Sodium chloride contains directional lone pairs that resist bending, whereas aluminium contains alternating cations and anions.",
        ],
        answerIndex: 1,
        hints: [
          "Picture what happens to adjacent ions when one plane of an ionic lattice slides by half an ion spacing.",
          "Compare that with what happens when one layer of identical metal cations slides through a surrounding electron sea.",
        ],
        explanation:
          "In pure metals, the electrostatic attraction between cations and the delocalized electron sea is non-directional, so layers slide without breaking metallic bonding (malleability). Shifting a plane in an ionic crystal aligns positive next to positive and negative next to negative, generating sudden repulsion that cleaves the crystal (brittleness).",
      },
      {
        id: "s2-bonding-materials-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "ionic-metallic-bonding",
        question:
          "Which sequence lists the Period 3 metals in order of **increasing** metallic bond strength and melting point, with the correct explanation?",
        options: [
          "Al < Mg < Na, because sodium has the largest atomic radius and lowest ionization energy in Period 3.",
          "Mg < Na < Al, because magnesium has a full 3s sublevel that prevents its valence electrons from delocalizing.",
          "Na < Mg < Al, because cation charge increases (+1 to +3), ionic radius decreases, and more valence electrons delocalize.",
          "Na < Al < Mg, because aluminium forms covalent clusters with fewer delocalized electrons per atom than magnesium.",
        ],
        answerIndex: 2,
        hints: [
          "Count how many valence electrons each atom contributes to the metallic electron sea across Na, Mg, and Al.",
          "Also check how the cation charge density changes from Na⁺ to Mg²⁺ to Al³⁺.",
        ],
        explanation:
          "Moving across Period 3 from Na (mp 98 °C), Mg (mp 650 °C), to Al (mp 660 °C), each atom contributes 1, 2, then 3 delocalized valence electrons while the cation charge rises (+1 → +2 → +3) and ionic radius decreases. Higher charge density produces stronger electrostatic attraction to the denser electron sea.",
      },
      {
        id: "s2-bonding-materials-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "ionic-metallic-bonding",
        question:
          "Which Group 1 halide has the **largest** (most endothermic) lattice enthalpy?",
        options: ["LiF", "NaCl", "KBr", "CsI"],
        answerIndex: 0,
        hints: [
          "All four compounds have identical +1 and −1 ionic charges, so ionic radius is the deciding factor.",
          "Smaller ions pack closer together, giving a smaller inter-ionic distance r and stronger Coulombic attraction.",
        ],
        explanation:
          "Since all four halides contain singly charged (+1 and −1) ions, lattice enthalpy depends inversely on the sum of ionic radii. Li⁺ and F⁻ are the smallest cation and anion in their respective groups, giving LiF the shortest inter-ionic distance and the highest lattice enthalpy (1049 kJ mol⁻¹).",
      },
      {
        id: "s2-bonding-materials-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Which species contains a **coordinate (dative) covalent bond**?",
        options: ["CH₄", "NH₄⁺", "CO₂", "C₂H₄"],
        answerIndex: 1,
        hints: [
          "In a coordinate bond, both shared electrons come from the same atom.",
          "Consider how ammonia (NH₃, which has a lone pair on N) reacts with an empty-orbital H⁺ ion.",
        ],
        explanation:
          "When NH₃ reacts with H⁺, nitrogen donates its lone pair to form a fourth N−H bond, so both electrons in that bond originate from nitrogen — a coordinate covalent bond. Once formed, all four N−H bonds in tetrahedral NH₄⁺ are identical. CH₄, CO₂, and C₂H₄ form solely via normal shared-electron covalent bonds.",
      },
      {
        id: "s2-bonding-materials-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "covalent-vsepr-imfs",
        question:
          "How do the carbon–carbon bond length and bond strength compare across ethane (C₂H₆), ethene (C₂H₄), and ethyne (C₂H₂)?",
        options: [
          "C₂H₆ has the shortest and strongest carbon–carbon bond because single bonds experience the least electron repulsion.",
          "C₂H₄ has the shortest carbon–carbon bond, while C₂H₂ has the weakest because triple bonds are highly strained.",
          "All three hydrocarbons have identical carbon–carbon bond lengths because carbon always forms four covalent bonds.",
          "C₂H₂ has the shortest and strongest carbon–carbon bond because three shared electron pairs pull the nuclei closest together.",
        ],
        answerIndex: 3,
        hints: [
          "Identify the carbon–carbon bond order in ethane (single), ethene (double), and ethyne (triple).",
          "More shared electron pairs between two nuclei increase electrostatic attraction, shortening and strengthening the bond.",
        ],
        explanation:
          "Increasing bond order from C−C (154 pm, 346 kJ mol⁻¹) to C=C (134 pm, 614 kJ mol⁻¹) to C≡C (120 pm, 839 kJ mol⁻¹) puts greater electron density between the two carbon nuclei, pulling them closer and making the triple bond in ethyne both the shortest and strongest.",
      },
      {
        id: "s2-bonding-materials-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "covalent-vsepr-imfs",
        question:
          "What are the **molecular geometry** and approximate **H−O−H bond angle** of the hydronium ion, H₃O⁺?",
        options: [
          "Trigonal pyramidal; approximately 107°",
          "Trigonal planar; exactly 120°",
          "Tetrahedral; exactly 109.5°",
          "Bent (V-shaped); approximately 104.5°",
        ],
        answerIndex: 0,
        hints: [
          "Count total valence electrons in H₃O⁺: 6 (O) + 3 × 1 (H) − 1 (positive charge) = 8 electrons.",
          "Oxygen forms 3 single O−H bonds (6 e⁻) and keeps 1 lone pair (2 e⁻), giving 4 electron domains.",
        ],
        explanation:
          "H₃O⁺ has 4 electron domains around oxygen (3 bonding pairs + 1 lone pair), giving a tetrahedral electron domain geometry and a **trigonal pyramidal** molecular geometry (isoelectronic with NH₃). Greater lone pair–bonding pair repulsion compresses the bond angle from 109.5° to ~107°. Choosing 'tetrahedral' confuses electron domain geometry with molecular geometry.",
      },
      {
        id: "s2-bonding-materials-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Which molecule contains polar covalent bonds yet is **non-polar** overall?",
        options: ["NH₃", "H₂O", "BF₃", "CHCl₃"],
        answerIndex: 2,
        hints: [
          "A molecule with polar bonds is non-polar only when its 3D geometry is completely symmetric so all bond dipoles cancel.",
          "Compare the geometries and outer-atom symmetries of NH₃, H₂O, BF₃, and CHCl₃.",
        ],
        explanation:
          "BF₃ has 3 bonding domains and 0 lone pairs around boron, giving a symmetric trigonal planar shape (120°) in which the three identical polar B−F dipoles cancel to zero net dipole. NH₃ (trigonal pyramidal) and H₂O (bent) have asymmetric lone pairs, while CHCl₃ has a tetrahedral shape with different outer atoms (1 H and 3 Cl) so dipoles do not cancel.",
      },
      {
        id: "s2-bonding-materials-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Which sequence arranges the molecules in order of **increasing** H−X−H (or F−B−F) bond angle?",
        options: [
          "CH₄ < NH₃ < H₂O < BF₃",
          "H₂O < NH₃ < CH₄ < BF₃",
          "H₂O < CH₄ < NH₃ < BF₃",
          "BF₃ < CH₄ < NH₃ < H₂O",
        ],
        answerIndex: 1,
        hints: [
          "CH₄, NH₃, and H₂O all have 4 electron domains, while BF₃ has only 3 electron domains.",
          "Among 4-domain species, each lone pair compresses the bond angle by ~2.5° due to LP–LP > LP–BP > BP–BP repulsion.",
        ],
        explanation:
          "Bond angles increase in the order H₂O (104.5°, 2 LP) < NH₃ (107°, 1 LP) < CH₄ (109.5°, 0 LP) < BF₃ (120°, 3 domains, 0 LP). Adding lone pairs to a tetrahedral centre compresses the bonding pairs closer together.",
      },
      {
        id: "s2-bonding-materials-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Which allotrope of carbon consists of discrete spherical molecules rather than a giant covalent network, allowing it to dissolve in non-polar solvents such as toluene?",
        options: [
          "Diamond (3D tetrahedral)",
          "Graphite (layered sheets)",
          "Graphene (single monolayer)",
          "Buckminsterfullerene (C₆₀)",
        ],
        answerIndex: 3,
        hints: [
          "Giant covalent networks (3D or extended 2D sheets) are insoluble in all ordinary solvents.",
          "Identify the carbon allotrope composed of 60-atom molecular cages held together by London dispersion forces.",
        ],
        explanation:
          "Buckminsterfullerene (C₆₀) is a molecular covalent substance made of discrete 60-carbon cages held together in the solid state by weak London dispersion forces, so it sublimes easily and dissolves in non-polar organic solvents. Diamond, graphite, and graphene are extended giant covalent structures.",
      },
      {
        id: "s2-bonding-materials-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Why does graphite conduct electricity parallel to its layers whereas diamond is an electrical insulator?",
        options: [
          "Graphite contains mobile carbon cations between layers, whereas diamond contains fixed neutral carbon atoms.",
          "Graphite has weaker London dispersion forces inside each hexagon, letting electrons tunnel between carbon nuclei.",
          "Each carbon in graphite bonds to three others leaving one delocalized electron, whereas diamond binds all four valence electrons.",
          "Diamond has a higher melting point than graphite, preventing thermal excitation of electrons across its tetrahedral bonds.",
        ],
        answerIndex: 2,
        hints: [
          "Compare how many covalent bonds each carbon atom forms in graphite (3) versus diamond (4).",
          "Ask what happens to carbon's fourth valence electron in each allotrope.",
        ],
        explanation:
          "In graphite, each carbon forms 3 covalent bonds in planar hexagonal layers, leaving 1 valence electron per atom delocalized across the entire sheet to carry current parallel to the layers. In diamond, all 4 valence electrons on every carbon are localized in strong tetrahedral covalent bonds, leaving no mobile charge carriers.",
      },
      {
        id: "s2-bonding-materials-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "covalent-vsepr-imfs",
        question:
          "At 298 K and 100 kPa, carbon dioxide (CO₂) is a gas whereas silicon dioxide (SiO₂) is a hard crystalline solid melting at 1713 °C. What accounts for this huge difference?",
        options: [
          "SiO₂ is a giant 3D covalent network requiring strong Si−O bonds to break on melting, whereas CO₂ has discrete molecules with weak London forces.",
          "SiO₂ forms an ionic lattice of Si⁴⁺ and O²⁻ ions, whereas CO₂ consists of covalent molecules linked by dipole–dipole attractions.",
          "Silicon has a much larger molar mass than carbon, making London dispersion forces between SiO₂ molecules strong enough to form a solid.",
          "The Si=O double bond in discrete SiO₂ molecules is far stronger than the C=O double bond in CO₂ molecules.",
        ],
        answerIndex: 0,
        hints: [
          "Check whether SiO₂ exists as discrete O=Si=O molecules or as an extended tetrahedral covalent network.",
          "Contrast the type of bonds or forces broken when melting SiO₂ versus subliming solid CO₂.",
        ],
        explanation:
          "SiO₂ (quartz) forms a giant covalent network in which each Si atom is tetrahedrally bonded to 4 O atoms and each O bridges 2 Si atoms; melting requires breaking strong covalent Si−O bonds throughout the lattice. CO₂ consists of discrete non-polar linear molecules held together solely by weak London dispersion forces.",
      },
      {
        id: "s2-bonding-materials-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "ionic-metallic-bonding",
        question:
          "What is the **total amount, in mol, of ions** (cations and anions combined) present in 0.50 mol of solid aluminium nitrate, Al(NO₃)₃?",
        options: ["1.5 mol", "2.0 mol", "2.5 mol", "4.0 mol"],
        answerIndex: 1,
        hints: [
          "Write the dissociation of one formula unit of Al(NO₃)₃ into Al³⁺ cations and NO₃⁻ polyatomic anions.",
          "Multiply the number of ions per formula unit by 0.50 mol.",
        ],
        explanation:
          "Each formula unit of Al(NO₃)₃ contains 1 Al³⁺ ion and 3 NO₃⁻ ions — a total of 4 ions per formula unit (polyatomic NO₃⁻ stays intact as a single ion!). Therefore 0.50 mol × 4 = 2.0 mol of ions. Counting 3 ions gives 1.5 mol, while forgetting to multiply by 0.50 gives 4.0 mol.",
      },
      {
        id: "s2-bonding-materials-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "ionic-metallic-bonding",
        question:
          "What is the correct chemical formula of **calcium hydrogencarbonate**?",
        options: ["CaHCO₃", "Ca₂HCO₃", "Ca₂(HCO₃)₃", "Ca(HCO₃)₂"],
        answerIndex: 3,
        hints: [
          "Calcium is in Group 2 (Ca²⁺), and hydrogencarbonate is one of the seven core IB polyatomic ions.",
          "Remember that adding H⁺ to CO₃²⁻ reduces the negative charge from −2 to −1, giving HCO₃⁻.",
        ],
        explanation:
          "Calcium forms Ca²⁺ and hydrogencarbonate is HCO₃⁻ (charge −1). Balancing +2 with two −1 anions requires two HCO₃⁻ ions per Ca²⁺, written with parentheses as Ca(HCO₃)₂. Writing CaHCO₃ mistakenly treats hydrogencarbonate as having a −2 charge like carbonate (CO₃²⁻).",
      },
      {
        id: "s2-bonding-materials-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "ionic-metallic-bonding",
        question:
          "The melting points of the Group 1 alkali metals decrease steadily down the group from lithium (181 °C) to caesium (29 °C). What is the primary reason for this trend?",
        options: [
          "Ionic radius increases down the group while cation charge stays +1, lowering charge density and weakening metallic attraction.",
          "The number of delocalized valence electrons per atom decreases down Group 1 as inner electron shells grow fuller.",
          "Alkali metals shift from giant covalent structures at lithium to discrete diatomic molecules with weak London forces at caesium.",
          "Electronegativity increases down Group 1, trapping valence electrons tightly inside each atom rather than in the electron sea.",
        ],
        answerIndex: 0,
        hints: [
          "Compare both cation charge (+1 for every Group 1 metal) and ionic radius as you descend from Li⁺ to Cs⁺.",
          "Think about how increasing distance between the positive nucleus and the delocalized electron sea changes Coulombic attraction.",
        ],
        explanation:
          "Every Group 1 metal contributes 1 delocalized electron per atom to form M⁺ cations, so cation charge does not change. Descending from Li⁺ to Cs⁺ adds electron shells and enlarges ionic radius, lowering charge density and weakening electrostatic attraction to the electron sea. A common trap is claiming fewer valence electrons delocalize down the group, when all Group 1 metals have 1 valence electron.",
      },
      {
        id: "s2-bonding-materials-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "covalent-vsepr-imfs",
        question:
          "What are the **molecular geometry**, approximate **bond angle**, and **overall polarity** of methanal (`H₂C=O`)?",
        options: [
          "Trigonal pyramidal · ~107° · polar",
          "Trigonal planar · ~120° · non-polar",
          "Trigonal planar · ~120° · polar",
          "Tetrahedral · ~109.5° · polar",
        ],
        answerIndex: 2,
        hints: [
          "Count electron domains around the central carbon in H₂C=O (each single bond and the C=O double bond counts as one domain).",
          "Check whether the three outer atoms (two H and one O) have identical electronegativities so that their dipoles could cancel.",
        ],
        explanation:
          "Carbon in H₂C=O has 3 bonding domains (two C−H single bonds and one C=O double bond) and 0 lone pairs, giving a trigonal planar geometry (~120°). Because oxygen is far more electronegative than hydrogen, the strong C=O bond dipole is not cancelled by the C−H bonds, making methanal polar. Assuming all trigonal planar molecules are non-polar (like BF₃) is a classic exam trap.",
      },
      {
        id: "s2-bonding-materials-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "covalent-vsepr-imfs",
        question:
          "An ammonium ion (`NH₄⁺`) forms when ammonia (`NH₃`) donates its lone pair to `H⁺` via a coordinate (dative) covalent bond. Once formed, how does that coordinate N−H bond compare with the other three N−H bonds in `NH₄⁺`?",
        options: [
          "It is slightly longer and weaker because both electrons originated from nitrogen rather than being shared equally.",
          "It is completely identical in length and strength to the other three N−H covalent bonds in the tetrahedral ion.",
          "It is shorter and stronger because the positive charge remains permanently localized on that single hydrogen atom.",
          "It acts as an intermolecular hydrogen bond rather than an intramolecular covalent bond within the ion.",
        ],
        answerIndex: 1,
        hints: [
          "Ask whether an electron carries a label remembering which atom originally donated it once it enters a shared bonding pair.",
          "Recall the key IB rule comparing coordinate covalent bonds with ordinary covalent bonds after formation.",
        ],
        explanation:
          "Once formed, a coordinate (dative) covalent bond is indistinguishable from an ordinary covalent bond — all four N−H bonds in tetrahedral NH₄⁺ have identical lengths and bond enthalpies, and the +1 charge is shared symmetrically across the ion. Thinking the dative bond stays longer and weaker is a frequent misconception.",
      },
      {
        id: "s2-bonding-materials-m1-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "ionic-metallic-bonding",
        question:
          "Why does solid potassium chloride (`KCl`) dissolve readily in water yet remain virtually insoluble in non-polar hexane (`C₆H₁₄`)?",
        options: [
          "Water reacts chemically with KCl to form soluble covalent HCl and KOH molecules, whereas hexane is chemically unreactive.",
          "Hexane molecules are too physically large to fit through the pores of the KCl crystal lattice and separate its ions.",
          "Water has a lower molar mass than hexane, giving water molecules higher kinetic energy to shatter the ionic crystal.",
          "Polar water forms strong ion–dipole attractions that hydrate K⁺ and Cl⁻ to offset lattice enthalpy, whereas non-polar hexane cannot.",
        ],
        answerIndex: 3,
        hints: [
          "To dissolve an ionic solid, solvent–ion attractions must release enough energy to overcome the strong electrostatic attractions in the crystal lattice.",
          "Compare the polarity of water (which can orient δ⁻ O toward K⁺ and δ⁺ H toward Cl⁻) with non-polar hexane.",
        ],
        explanation:
          "Polar water molecules surround K⁺ and Cl⁻ via strong ion–dipole attractions (hydration), releasing enough energy to compensate for breaking the ionic lattice. Non-polar hexane can only interact via weak London dispersion forces, which cannot overcome the strong electrostatic attractions in KCl. Claiming water converts KCl into covalent HCl and KOH confuses physical dissolution with a chemical reaction.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 1A · SET 2: VSEPR, IMFs, Bonding Triangle & Polymers (SL & HL)
  // answerIndex sequence: [1, 3, 0, 2, 3, 1, 0, 1, 3, 2, 0, 3, 1, 0, 2] -> [4,4,3,4]
  // ===========================================================================
  {
    id: "s2-bonding-materials-m2",
    title: "Paper 1A · Set 2: VSEPR, IMFs, Bonding Triangle & Polymers (SL & HL)",
    level: "SL",
    questions: [
      {
        id: "s2-bonding-materials-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Propan-1-ol (CH₃CH₂CH₂OH, M = 60.1 g mol⁻¹, bp 97 °C) and methoxyethane (CH₃OCH₂CH₃, M = 60.1 g mol⁻¹, bp 7 °C) are structural isomers. Why is the boiling point of propan-1-ol 90 °C higher?",
        options: [
          "Propan-1-ol has stronger intramolecular C−O covalent bonds that absorb more heat before vaporising.",
          "Propan-1-ol forms intermolecular hydrogen bonds via its −OH group, whereas methoxyethane only has dipole–dipole and London forces.",
          "Methoxyethane is completely non-polar so it experiences only London dispersion forces, whereas propan-1-ol is polar.",
          "Propan-1-ol contains more electrons per molecule than methoxyethane, greatly increasing its London dispersion forces.",
        ],
        answerIndex: 1,
        hints: [
          "Both isomers have the exact same formula C₃H₈O, so they have identical molar mass and identical electron count.",
          "Check which molecule has a hydrogen atom covalently bonded directly to oxygen.",
        ],
        explanation:
          "Both isomers have identical molar mass and electron count (similar London forces). Propan-1-ol has an −OH group allowing strong intermolecular hydrogen bonding, whereas methoxyethane has oxygen bonded only to carbons (no O−H bond), limiting it to weaker dipole–dipole and London forces. Boiling never breaks intramolecular covalent bonds.",
      },
      {
        id: "s2-bonding-materials-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Why do the boiling points of the halogens increase steadily down Group 17 from F₂ (−188 °C) to Cl₂ (−34 °C) to Br₂ (59 °C) to I₂ (184 °C)?",
        options: [
          "The covalent X−X single bond enthalpy increases steadily down Group 17 as atomic radius grows.",
          "Electronegativity increases down Group 17, producing stronger permanent dipole–dipole attractions between molecules.",
          "Hydrogen bonding becomes possible once halogen atoms acquire empty d orbitals in Periods 3 to 5.",
          "The total number of electrons per molecule increases, increasing polarizability and the strength of London dispersion forces.",
        ],
        answerIndex: 3,
        hints: [
          "All diatomic halogen molecules X₂ are completely non-polar, so only one type of intermolecular force operates.",
          "Recall how electron cloud size and polarizability affect instantaneous–induced dipole attractions.",
        ],
        explanation:
          "Diatomic X₂ molecules are non-polar, so the only intermolecular forces are London dispersion forces. Down Group 17, the number of electrons per molecule rises from 18 (F₂) to 106 (I₂), making electron clouds larger and more easily polarizable and strengthening London dispersion forces. Boiling breaks IMFs, not X−X covalent bonds.",
      },
      {
        id: "s2-bonding-materials-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Pentane (CH₃CH₂CH₂CH₂CH₃, bp 36 °C) and 2,2-dimethylpropane (C(CH₃)₄, bp 10 °C) have the same formula C₅H₁₂. Why does pentane have the higher boiling point?",
        options: [
          "Unbranched pentane molecules have a greater surface area of contact, giving stronger London dispersion forces than compact branched isomers.",
          "Pentane has a permanent molecular dipole along its zig-zag chain, whereas symmetrical 2,2-dimethylpropane is non-polar.",
          "Branching in 2,2-dimethylpropane weakens its intramolecular C−C single bonds, making the liquid easier to vaporise.",
          "Pentane contains more C−H bonds per molecule than 2,2-dimethylpropane, allowing weak hydrogen bonding between chains.",
        ],
        answerIndex: 0,
        hints: [
          "Both alkanes are non-polar with the exact same number of electrons (42 e⁻), so compare molecular shape.",
          "Think about how closely long straight rods can pack together compared with spheres.",
        ],
        explanation:
          "Both isomers are non-polar C₅H₁₂ molecules with identical electron counts. Straight-chain pentane has a larger surface area of contact between neighbouring molecules than nearly spherical 2,2-dimethylpropane, generating stronger London dispersion forces and a higher boiling point.",
      },
      {
        id: "s2-bonding-materials-m2-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "covalent-vsepr-imfs",
        question:
          "In a thin-layer chromatography (TLC) separation of ink pigments, the solvent front advances 8.0 cm from the pencil baseline while a blue dye spot travels 5.2 cm. What is the retention factor, {{R_f}}, of the blue dye?",
        options: ["0.35", "0.52", "0.65", "1.54"],
        answerIndex: 2,
        hints: [
          "Recall that R_f is always the distance moved by the spot divided by the distance moved by the solvent front.",
          "A valid R_f value must always lie strictly between 0 and 1.",
        ],
        explanation:
          "Using R_f = d_spot / d_solvent = 5.2 cm / 8.0 cm = 0.65. Inverting the ratio gives 1.54 (impossible since a spot cannot outrun the solvent front), and subtracting from 1 gives 0.35.",
      },
      {
        id: "s2-bonding-materials-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Why does ice float on liquid water at 0 °C, unlike almost all other molecular substances whose solid phase is denser than their liquid phase?",
        options: [
          "The covalent O−H bond length increases sharply when water freezes, expanding each individual H₂O molecule.",
          "Air bubbles are chemically bonded inside every ice crystal during exothermic solidification.",
          "London dispersion forces repel water molecules further apart once kinetic energy falls below 273 K.",
          "Tetrahedral hydrogen bonding locks water molecules into an open lattice with more empty space than liquid water.",
        ],
        answerIndex: 3,
        hints: [
          "Count how many hydrogen bonds each H₂O molecule forms in solid ice (up to 4 in a tetrahedral network).",
          "Compare the packing efficiency of a rigid tetrahedral H-bonded framework versus a disordered liquid.",
        ],
        explanation:
          "In solid ice, each water molecule forms four directional hydrogen bonds in an open hexagonal tetrahedral lattice, creating cavities that increase volume and lower density (0.917 g cm⁻³) compared with liquid water (1.00 g cm⁻³), where molecules pack more closely as H-bonds continually break and reform.",
      },
      {
        id: "s2-bonding-materials-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Which row correctly states the electron domain geometry, molecular geometry, and approximate bond angle of sulfur dioxide, SO₂?",
        options: [
          "Linear · Linear · 180°",
          "Trigonal planar · Bent (V-shaped) · ~117°",
          "Tetrahedral · Bent (V-shaped) · ~104.5°",
          "Trigonal planar · Trigonal planar · 120°",
        ],
        answerIndex: 1,
        hints: [
          "Count valence electrons in SO₂: 6 (S) + 2 × 6 (O) = 18 electrons.",
          "After bonding S to both O atoms and completing outer octets, 1 lone pair remains on S — giving 3 electron domains total.",
        ],
        explanation:
          "Sulfur in SO₂ has 2 bonding domains (to the two O atoms) plus 1 lone pair = 3 electron domains. Thus its electron domain geometry is trigonal planar, its molecular geometry is bent (V-shaped), and LP–BP repulsion compresses the O−S−O angle slightly below 120° (~117° by VSEPR estimate; measured about 119°). Confusing SO₂ with H₂O (4 domains) gives the wrong 104.5° choice.",
      },
      {
        id: "s2-bonding-materials-m2-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bonding-triangle-polymers",
        question:
          "Pauling electronegativities are Na = 0.9 and Cl = 3.2. What are the coordinates (average electronegativity {{χ_\"avg\"}}, electronegativity difference {{Δχ}}) of NaCl on the Van Arkel–Ketelaar bonding triangle?",
        options: [
          "χ_avg = 2.05, Δχ = 2.3",
          "χ_avg = 2.3, Δχ = 2.05",
          "χ_avg = 4.1, Δχ = 2.3",
          "χ_avg = 2.05, Δχ = 1.15",
        ],
        answerIndex: 0,
        hints: [
          "Compute the mean (χ_A + χ_B) / 2 for χ_avg and the absolute difference |χ_A − χ_B| for Δχ.",
          "Check (0.9 + 3.2) / 2 and |3.2 − 0.9| carefully.",
        ],
        explanation:
          "χ_avg = (0.9 + 3.2) / 2 = 4.1 / 2 = 2.05, and Δχ = |3.2 − 0.9| = 2.3. Since Δχ > 1.8, NaCl lies firmly inside the ionic region of the bonding triangle. Forgetting to divide by 2 gives χ_avg = 4.1, and halving Δχ gives 1.15.",
      },
      {
        id: "s2-bonding-materials-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "bonding-triangle-polymers",
        question:
          "Aluminium chloride (AlCl₃) consists of a metal (χ = 1.6) and a non-metal (χ = 3.2), yet it sublimes at 180 °C and barely conducts electricity when molten. How does the Van Arkel–Ketelaar bonding triangle account for this?",
        options: [
          "Its Δχ of 3.2 places it at the top ionic vertex, where lattice defects prevent conduction.",
          "Its coordinates (χ_avg = 2.4, Δχ = 1.6) place it in the polar covalent region rather than the ionic region.",
          "Its low χ_avg of 1.6 places it in the metallic region, forming a low-melting alloy with chlorine.",
          "Its Δχ of 0.8 places it in the pure non-polar covalent corner alongside F₂ and Cl₂.",
        ],
        answerIndex: 1,
        hints: [
          "Calculate χ_avg = (1.6 + 3.2) / 2 and Δχ = 3.2 − 1.6.",
          "Compare Δχ = 1.6 against the approximate ionic boundary near Δχ ≈ 1.8 on the IB bonding triangle.",
        ],
        explanation:
          "For AlCl₃, χ_avg = (1.6 + 3.2)/2 = 2.4 and Δχ = 3.2 − 1.6 = 1.6, placing it in the polar covalent region. High charge density on Al³⁺ strongly polarizes Cl⁻ electron clouds, yielding molecular Al₂Cl₆ dimers in the liquid/vapour phase with low sublimation point and negligible ionic conductivity.",
      },
      {
        id: "s2-bonding-materials-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "bonding-triangle-polymers",
        question:
          "Why is electronegativity difference ({{Δχ}}) **alone** insufficient to classify a substance's bonding type without also plotting average electronegativity ({{χ_\"avg\"}})?",
        options: [
          "Ionic compounds always have Δχ = 0, so χ_avg is needed to distinguish ionic lattices from alloys.",
          "Hydrogen-bonded liquids have negative Δχ values that only become positive when averaged.",
          "Covalent network solids have Δχ > 3.0, overlapping with ionic salts unless χ_avg separates them.",
          "Both pure metals (e.g. Na) and pure covalent elements (e.g. Cl₂) have Δχ = 0, so χ_avg separates metallic from covalent bonding.",
        ],
        answerIndex: 3,
        hints: [
          "Calculate Δχ for pure sodium metal (Na–Na) and for pure chlorine gas (Cl–Cl).",
          "Both give Δχ = 0, yet their bonding models are completely different — what property distinguishes Na from Cl?",
        ],
        explanation:
          "Any pure element — whether metallic Na (χ = 0.9) or covalent Cl₂ (χ = 3.2) — has Δχ = 0. Plotting χ_avg on the horizontal axis separates low-electronegativity metals (which delocalize electrons) on the bottom-left from high-electronegativity non-metals (which localize shared electron pairs) on the bottom-right.",
      },
      {
        id: "s2-bonding-materials-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "bonding-triangle-polymers",
        question:
          "High-carbon steel is an interstitial alloy containing roughly 1% carbon dispersed in iron. Why is steel much harder and less malleable than pure iron?",
        options: [
          "Carbon atoms react completely with iron to replace metallic bonding with a diamond-like covalent network.",
          "Carbon donates extra d electrons to the metallic sea, doubling iron's electrical conductivity and ductility.",
          "Smaller carbon atoms sit in gaps between iron cations, distorting regular planes so layers cannot slide easily.",
          "Carbon atoms replace half the iron cations with larger atoms, expanding the metallic lattice and preventing slip.",
        ],
        answerIndex: 2,
        hints: [
          "Remember that alloys are physical mixtures that retain metallic bonding rather than becoming giant covalent networks.",
          "Compare the atomic radius of carbon (much smaller) with iron and ask how interstitial atoms affect layer sliding.",
        ],
        explanation:
          "Carbon atoms are much smaller than iron atoms, so they occupy interstitial spaces within the iron cation lattice. This distorts the regular lattice planes and blocks dislocations from sliding smoothly under stress, greatly increasing hardness and reducing malleability while retaining metallic bonding.",
      },
      {
        id: "s2-bonding-materials-m2-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "bonding-triangle-polymers",
        question:
          "Which repeat unit correctly represents **poly(propene)**, formed by addition polymerization of propene (CH₂=CHCH₃)?",
        options: [
          "−[CH₂−CH(CH₃)]−",
          "−[CH₂−CH₂−CH₂]−",
          "−[CH=CH−CH₃]−",
          "−[CH(CH₃)−CH(CH₃)]−",
        ],
        answerIndex: 0,
        hints: [
          "Only the two carbons of the C=C double bond become part of the polymer backbone!",
          "Redraw propene in an H-shape with CH₃ hanging off one of the two C=C carbons, then open the double bond.",
        ],
        explanation:
          "In addition polymerization, only the two carbons of the alkene C=C bond form the main backbone; the −CH₃ group remains a side branch attached to every second backbone carbon, giving −[CH₂−CH(CH₃)]−. Placing all three carbons in the backbone (−[CH₂−CH₂−CH₂]−) is the #1 SL exam mistake!",
      },
      {
        id: "s2-bonding-materials-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "bonding-triangle-polymers",
        question:
          "A chemically resistant fluoropolymer has the backbone section `−CH₂−CF₂−CH₂−CF₂−CH₂−CF₂−`. Which monomer underwent addition polymerization to form this polymer?",
        options: [
          "1,2-difluoroethene (CHF=CHF)",
          "Tetrafluoroethene (CF₂=CF₂)",
          "Fluoroethene (CH₂=CHF)",
          "1,1-difluoroethene (CH₂=CF₂)",
        ],
        answerIndex: 3,
        hints: [
          "Identify the smallest two-carbon repeat unit along the backbone.",
          "Remove the extension bonds from the two-carbon repeat unit and restore a C=C double bond between those two carbons.",
        ],
        explanation:
          "The two-carbon repeat unit is −[CH₂−CF₂]−. Removing the outer continuation bonds and restoring a C=C double bond between the two backbone carbons gives CH₂=CF₂ (1,1-difluoroethene). Polymerizing CHF=CHF would produce −[CHF−CHF]− instead.",
      },
      {
        id: "s2-bonding-materials-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "bonding-triangle-polymers",
        question:
          "Which pair of bifunctional monomers undergoes **condensation polymerization** to produce a **polyester** with elimination of water?",
        options: [
          "A diamine and a dicarboxylic acid",
          "A diol and a dicarboxylic acid",
          "A diol and a diamine",
          "An alkene and a halogenoalkane",
        ],
        answerIndex: 1,
        hints: [
          "Recall which two functional groups react during esterification to form an ester linkage (−COO−) and water.",
          "For a polymer chain to keep growing at both ends, each monomer needs two reactive functional groups.",
        ],
        explanation:
          "A diol (HO−R−OH) reacts with a dicarboxylic acid (HOOC−R′−COOH) to form repeating ester linkages (−COO−) and eliminate H₂O at each step, producing a polyester such as PET. A diamine + dicarboxylic acid forms a polyamide instead.",
      },
      {
        id: "s2-bonding-materials-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "bonding-triangle-polymers",
        question:
          "Why is nylon-6,6 (a polyamide) both much higher-melting than poly(ethene) of similar molar mass AND susceptible to chemical breakdown by hot aqueous acid?",
        options: [
          "Polar amide linkages (−CONH−) form strong inter-chain hydrogen bonds and can undergo hydrolysis, unlike inert non-polar C−C chains.",
          "Amide linkages contain ionic N⁺−O⁻ bonds that dissolve instantaneously in water while raising the polymer's lattice enthalpy.",
          "Polyamides contain residual C=C double bonds along the backbone that undergo rapid electrophilic addition with acid.",
          "Nylon-6,6 chains are cross-linked by covalent S−S bridges that resist melting until cleaved by strong hydrochloric acid.",
        ],
        answerIndex: 0,
        hints: [
          "Identify the intermolecular force between −N−H on one polyamide chain and C=O on an adjacent chain.",
          "Recall how condensation linkages (−CONH− and −COO−) react with water in acidic or alkaline conditions.",
        ],
        explanation:
          "Amide linkages (−CONH−) allow strong inter-chain hydrogen bonding (N−H···O=C), elevating melting point and tensile strength compared with poly(ethene)'s London forces. Simultaneously, polar C−N amide bonds can be cleaved by acid- or alkali-catalysed hydrolysis back to monomers, whereas poly(ethene)'s non-polar C−C backbone resists hydrolysis.",
      },
      {
        id: "s2-bonding-materials-m2-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ionic-metallic-bonding",
        question:
          "Why do first-row transition metals such as chromium (mp 1907 °C) and iron (mp 1538 °C) have far higher melting points than potassium (mp 64 °C) and calcium (mp 842 °C)?",
        options: [
          "Transition metals form directional covalent bonds between all neighbouring atoms rather than metallic lattices.",
          "Transition metals have much larger atomic radii than potassium and calcium, increasing London dispersion forces.",
          "Close energy spacing between 4s and 3d sublevels lets transition metals delocalize both 4s and unpaired 3d electrons.",
          "Potassium and calcium have fully filled 3d orbitals that shield their valence electrons from nuclear attraction.",
        ],
        answerIndex: 2,
        hints: [
          "Compare which valence sublevels contribute to the delocalized electron sea in s-block metals versus d-block metals.",
          "Remember how the 4s and 3d energies compare across the first transition series.",
        ],
        explanation:
          "Because the 3d and 4s sublevels are very close in energy, transition metals such as Cr and Fe delocalize both 4s and unpaired 3d electrons into the metallic sea alongside smaller ionic radii, creating much stronger metallic bonding than K (1 × 4s e⁻) or Ca (2 × 4s e⁻).",
      },
      {
        id: "s2-bonding-materials-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Two organic dyes are separated on a **polar** silica TLC plate using a **non-polar** hexane mobile phase. Dye X gives `R_f = 0.22` and Dye Y gives `R_f = 0.81`. Which conclusion is valid?",
        options: [
          "Dye Y is more polar than Dye X because stronger attractions to the polar silica pull Dye Y rapidly up the plate.",
          "Dye X has a smaller molar mass than Dye Y, causing gravity to slow its upward capillary migration.",
          "Dye X is more polar than Dye Y and adheres more strongly to the polar stationary phase, while Dye Y prefers the non-polar solvent.",
          "Dye X and Dye Y have identical polarities, and the difference in R_f arises solely from Dye X decomposing during elution.",
        ],
        answerIndex: 2,
        hints: [
          "Match polarities: a polar solute interacts strongly with a polar stationary phase (silica with −OH groups) and is held back.",
          "A higher R_f means the spot spent more time dissolved in the moving mobile phase (non-polar hexane).",
        ],
        explanation:
          "Because the silica stationary phase is polar and the hexane mobile phase is non-polar, the more polar Dye X forms stronger dipole–dipole or hydrogen-bond attractions to the silica and travels slowly (low R_f = 0.22). Less polar Dye Y dissolves more readily in hexane and advances farther (R_f = 0.81). Reversing this assumes high R_f always means high polarity, forgetting that affinity depends on BOTH phases.",
      },
      {
        id: "s2-bonding-materials-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "covalent-vsepr-imfs",
        question:
          "At 298 K and 100 kPa, non-polar iodine (`I₂`, M = 253.8 g mol⁻¹) is a crystalline solid whereas polar hydrogen chloride (`HCl`, M = 36.5 g mol⁻¹) is a gas. What explains this observation?",
        options: [
          "I₂ has far more electrons than HCl, so its London dispersion forces outweigh the dipole–dipole and London forces in HCl.",
          "Iodine forms a giant 3D covalent network in the solid state, whereas HCl consists of discrete polar molecules.",
          "The I−I single covalent bond is much stronger than the H−Cl covalent bond and requires more heat to break on melting.",
          "Iodine molecules form permanent intermolecular hydrogen bonds with adjacent iodine molecules at room temperature.",
        ],
        answerIndex: 0,
        hints: [
          "Remember that dipole–dipole attractions only beat London dispersion forces when comparing molecules of similar molar mass!",
          "Count total electrons per molecule in I₂ (106 e⁻) versus HCl (18 e⁻).",
        ],
        explanation:
          "Although HCl is polar and I₂ is non-polar, I₂ has 106 electrons per molecule compared with just 18 in HCl. This huge, highly polarizable electron cloud produces London dispersion forces in I₂ that are significantly stronger than the combined permanent dipole–dipole and London forces in much lighter HCl. Assuming polar molecules always boil higher than non-polar ones ignores molar mass.",
      },
      {
        id: "s2-bonding-materials-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "bonding-triangle-polymers",
        question:
          "Pure poly(chloroethene) (PVC, `−[CH₂−CHCl]−`) is rigid enough for water pipes, yet adding a **plasticizer** makes it flexible enough for electrical cable insulation. Why?",
        options: [
          "Plasticizers break the covalent C−C backbone of PVC into short liquid oligomers that flow freely at room temperature.",
          "Plasticizers react with C−Cl bonds to convert PVC into branched low-density poly(ethene) with lower molar mass.",
          "Plasticizers cross-link adjacent PVC chains via strong covalent bridges that allow elastic stretching without tearing.",
          "Plasticizer molecules wedge between PVC chains, increasing chain spacing and weakening inter-chain dipole–dipole attractions.",
        ],
        answerIndex: 3,
        hints: [
          "Identify the intermolecular force between pure PVC chains arising from polar C−Cl bonds.",
          "Think about how inserting small mobile molecules between polymer chains changes inter-chain distance and sliding.",
        ],
        explanation:
          "Pure PVC is rigid because polar C−Cl bonds create permanent dipole–dipole attractions between neighbouring chains. Small plasticizer molecules sit between polymer chains without breaking covalent bonds, pushing chains farther apart and weakening inter-chain attractions so chains slide easily past each other. Claiming plasticizers break covalent C−C bonds confuses physical plasticization with chemical degradation.",
      },
      {
        id: "s2-bonding-materials-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "bonding-triangle-polymers",
        question:
          "Which single monomer can undergo **condensation polymerization** with itself (homopolymerization) to form a **polyester**?",
        options: [
          "`CH₂=CH−COOH` (prop-2-enoic acid)",
          "`HO−CH₂−CH₂−COOH` (3-hydroxypropanoic acid)",
          "`HO−CH₂−CH₂−OH` (ethane-1,2-diol)",
          "`HOOC−CH₂−COOH` (propanedioic acid)",
        ],
        answerIndex: 1,
        hints: [
          "Forming an ester linkage (−COO−) requires one hydroxyl (−OH) group and one carboxylic acid (−COOH) group.",
          "For a single monomer to polymerize with itself into a polyester, it must carry BOTH complementary functional groups on the same molecule.",
        ],
        explanation:
          "3-Hydroxypropanoic acid (`HO−CH₂−CH₂−COOH`) carries both an alcohol −OH group and a carboxylic acid −COOH group, so molecules react head-to-tail eliminating H₂O to form repeating ester linkages `−[O−CH₂−CH₂−CO]−`. Ethane-1,2-diol alone or propanedioic acid alone cannot form esters without a partner, while prop-2-enoic acid undergoes addition polymerization via its C=C bond.",
      },
      {
        id: "s2-bonding-materials-m2-q20",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "bonding-triangle-polymers",
        question:
          "Brass is an alloy made from copper (metallic radius 128 pm) and zinc (metallic radius 134 pm). Which classification and structural description best fit brass?",
        options: [
          "Interstitial alloy; tiny zinc atoms wedge into gaps between copper cations without displacing copper from lattice sites.",
          "Ionic compound; zinc transfers two valence electrons permanently to copper to form a brittle alternating ion lattice.",
          "Substitutional alloy; zinc atoms of similar radius replace copper atoms at regular lattice sites, disrupting smooth plane slip.",
          "Covalent network solid; copper and zinc share localized electron pairs in fixed tetrahedral directions throughout the crystal.",
        ],
        answerIndex: 2,
        hints: [
          "Compare the atomic radii of Cu (128 pm) and Zn (134 pm) — are they nearly equal or drastically different?",
          "Recall the distinction between substitutional alloys (similar radii) and interstitial alloys (much smaller solute atoms like C in Fe).",
        ],
        explanation:
          "Because zinc (134 pm) and copper (128 pm) have very similar atomic radii, Zn atoms substitute directly for Cu atoms in the metallic lattice, forming a substitutional alloy whose slight size mismatch impedes slip and increases hardness. Confusing brass with an interstitial alloy (like carbon steel, where tiny C atoms occupy gaps) ignores the near-equal radii of Cu and Zn.",
      },
      {
        id: "s2-bonding-materials-m2-q21",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "covalent-vsepr-imfs",
        question:
          "When ammonia (`NH₃`) reacts with a proton (`H⁺`) to form the ammonium ion (`NH₄⁺`), a coordinate (dative) covalent bond is formed. How do the four N−H bonds in `NH₄⁺` compare?",
        options: [
          "All four N−H bonds are identical in length and strength, with a 109.5° bond angle",
          "The coordinate N−H bond is longer and weaker than the three original N−H bonds",
          "The coordinate N−H bond is ionic, whereas the other three N−H bonds are covalent",
          "All four N−H bonds are identical in length, with a 107° trigonal pyramidal angle",
        ],
        answerIndex: 0,
        hints: [
          "Once formed, a coordinate covalent bond is indistinguishable from any ordinary covalent bond.",
          "Count bonding and lone pairs on N in NH₄⁺: four bonding pairs and zero lone pairs give a symmetric tetrahedron.",
        ],
        explanation:
          "Once the nitrogen lone pair is shared with H⁺, all four N−H bonds in NH₄⁺ are completely identical in length and strength, arranged tetrahedrally with bond angles of 109.5°. Treating the dative bond as weaker or retaining ammonia's 107° angle ignores that the lone pair has become a fourth equivalent bonding pair.",
      },
      {
        id: "s2-bonding-materials-m2-q22",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Which list contains **only** molecules that are **non-polar overall** despite containing polar covalent bonds?",
        options: [
          "CO₂, H₂O, and CCl₄",
          "CO₂, BF₃, and CCl₄",
          "BF₃, NH₃, and CH₂Cl₂",
          "CHCl₃, SO₂, and CCl₄",
        ],
        answerIndex: 1,
        hints: [
          "A molecule with polar bonds is non-polar only if its 3D geometry is completely symmetric so all bond dipoles cancel.",
          "Eliminate any list containing lone-pair bent/pyramidal molecules (H₂O, NH₃, SO₂) or asymmetrically substituted tetrahedra (CHCl₃, CH₂Cl₂).",
        ],
        explanation:
          "CO₂ (linear, 180°), BF₃ (trigonal planar, 120°), and CCl₄ (tetrahedral, 109.5°) all have identical outer atoms arranged symmetrically around the central atom with zero central lone pairs, so their polar bond dipoles cancel completely. In contrast, H₂O, SO₂, NH₃, CH₂Cl₂, and CHCl₃ are all asymmetric and have net molecular dipoles.",
      },
      {
        id: "s2-bonding-materials-m2-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bonding-triangle-polymers",
        question:
          "Given Pauling electronegativities `Mg = 1.3` and `F = 4.0`, what are the Van Arkel–Ketelaar bonding triangle coordinates ({{χ_\"avg\"}}, {{Δχ}}) and predicted bonding type of magnesium fluoride (`MgF₂`)?",
        options: [
          "(2.7, 2.65); polar covalent",
          "(1.35, 2.7); metallic",
          "(2.65, 2.7); ionic",
          "(2.65, 1.35); polar covalent",
        ],
        answerIndex: 2,
        hints: [
          "Compute average electronegativity χ_avg = (χ_A + χ_B) / 2 and difference Δχ = |χ_A − χ_B|.",
          "A compound with Δχ > 1.8 lies in the ionic region at the top of the bonding triangle.",
        ],
        explanation:
          "For MgF₂, {{χ_\"avg\" = (1.3 + 4.0)/2 = 2.65}} and {{Δχ = |4.0 - 1.3| = 2.7}}. Because Δχ is well above 1.8, MgF₂ sits firmly in the **ionic** region of the bonding triangle. Swapping the two coordinates or halving Δχ produces the incorrect distractors.",
      },
      {
        id: "s2-bonding-materials-m2-q24",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "bonding-triangle-polymers",
        question:
          "High-density poly(ethene) (HDPE) has a higher melting point and greater tensile strength than low-density poly(ethene) (LDPE), even though both are addition polymers of ethene. What structural difference explains this?",
        options: [
          "HDPE contains polar ester linkages that allow hydrogen bonding between chains",
          "HDPE retains C=C double bonds along its backbone, increasing chain rigidity",
          "HDPE has covalent cross-links between every carbon atom like a diamond lattice",
          "HDPE has unbranched chains that pack closely, maximizing London dispersion forces",
        ],
        answerIndex: 3,
        hints: [
          "Both HDPE and LDPE are pure hydrocarbon chains made solely from ethene (CH₂=CH₂), with no oxygen atoms or C=C bonds left.",
          "Think about how branching affects how closely polymer chains can pack together and how strongly London dispersion forces act between them.",
        ],
        explanation:
          "HDPE consists of largely unbranched hydrocarbon chains that pack tightly side-by-side, maximizing surface contact area and strengthening intermolecular **London dispersion forces**, which raises melting point and strength compared with branched LDPE. Poly(ethene) contains only saturated C−C and C−H bonds, so ester links or remaining C=C bonds are absent.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 1A · SET 3: Expanded Octets, Resonance, Formal Charge & Hybridization (HL)
  // answerIndex sequence: [3, 1, 2, 0, 1, 3, 2, 0, 3, 1, 2, 3, 0, 2, 1] -> [3,4,4,4]
  // ===========================================================================
  {
    id: "s2-bonding-materials-m3",
    title: "Paper 1A · Set 3: Expanded Octets, Resonance & Hybridization (HL)",
    level: "HL",
    questions: [
      {
        id: "s2-bonding-materials-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "What are the **molecular geometry** and **overall polarity** of sulfur tetrafluoride, SF₄?",
        options: [
          "Tetrahedral and non-polar",
          "Square planar and non-polar",
          "Square pyramidal and polar",
          "Seesaw and polar",
        ],
        answerIndex: 3,
        hints: [
          "Count valence electrons in SF₄: 6 (S) + 4 × 7 (F) = 34 electrons.",
          "Four S−F bonds plus three lone pairs on each F use 32 e⁻, leaving 1 lone pair on S → 5 electron domains (4 BP, 1 LP).",
        ],
        explanation:
          "SF₄ has 5 electron domains around sulfur (4 bonding pairs + 1 lone pair). The electron domain geometry is trigonal bipyramidal; placing the lone pair in an equatorial position yields a **seesaw** molecular geometry. Because the structure is asymmetric, the four polar S−F dipoles do not cancel, making SF₄ **polar**.",
      },
      {
        id: "s2-bonding-materials-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "What are the **molecular geometry**, **F−Xe−F bond angle**, and **polarity** of xenon tetrafluoride, XeF₄?",
        options: [
          "Tetrahedral · 109.5° · non-polar",
          "Square planar · 90° · non-polar",
          "Seesaw · <90° and <120° · polar",
          "Square pyramidal · <90° · polar",
        ],
        answerIndex: 1,
        hints: [
          "Count valence electrons in XeF₄: 8 (Xe) + 4 × 7 (F) = 36 electrons.",
          "Four Xe−F bonds and 12 F lone pairs use 32 e⁻, leaving 2 lone pairs on Xe → 6 electron domains (4 BP, 2 LP).",
        ],
        explanation:
          "XeF₄ has 6 electron domains (octahedral electron domain geometry: 4 BP, 2 LP). To minimize LP–LP repulsion, the two lone pairs occupy opposite (trans, 180°) positions, leaving the four F atoms in a symmetric **square planar** geometry with 90° bond angles whose bond dipoles cancel completely (**non-polar**).",
      },
      {
        id: "s2-bonding-materials-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "What is the **molecular geometry** of the triiodide ion, I₃⁻?",
        options: [
          "Bent (~104.5°)",
          "Bent (~117°)",
          "Linear (180°)",
          "T-shaped (~88°)",
        ],
        answerIndex: 2,
        hints: [
          "Count valence electrons in I₃⁻: 3 × 7 + 1 (negative charge) = 22 electrons.",
          "After bonding two terminal I atoms (4 e⁻) and giving each 3 lone pairs (12 e⁻), 6 e⁻ (3 lone pairs) remain on the central I → 5 electron domains (2 BP, 3 LP).",
        ],
        explanation:
          "The central iodine in I₃⁻ has 2 bonding pairs and 3 lone pairs (5 electron domains, trigonal bipyramidal electron domain geometry). All three lone pairs occupy the three equatorial positions at 120° to each other, forcing the two bonding pairs into opposite axial positions to give a **linear (180°)** ion.",
      },
      {
        id: "s2-bonding-materials-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Which species has a **square pyramidal** molecular geometry?",
        options: ["BrF₅", "PCl₅", "SF₆", "ClF₃"],
        answerIndex: 0,
        hints: [
          "A square pyramidal geometry arises from 6 electron domains consisting of 5 bonding pairs and 1 lone pair.",
          "Count valence electrons on BrF₅: 7 + 5 × 7 = 42 electrons.",
        ],
        explanation:
          "BrF₅ has 42 valence electrons: 5 Br−F bonds + 15 F lone pairs use 40 e⁻, leaving 1 lone pair on Br → 6 electron domains (5 BP, 1 LP) = **square pyramidal**. PCl₅ is trigonal bipyramidal (5:0), SF₆ is octahedral (6:0), and ClF₃ is T-shaped (3:2).",
      },
      {
        id: "s2-bonding-materials-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Phosphorus forms phosphorus pentachloride (PCl₅), whereas nitrogen in the same group cannot form NCl₅. What is the fundamental reason?",
        options: [
          "Nitrogen has a lower electronegativity than chlorine and therefore cannot form polar covalent bonds with it.",
          "Nitrogen is in Period 2 (n = 2) with only four valence orbitals (2s and three 2p), so it cannot exceed an octet of eight electrons.",
          "Chlorine atoms repel each other more strongly around nitrogen because nitrogen has a larger atomic radius than phosphorus.",
          "Nitrogen forms metallic bonds with halogens at room temperature instead of discrete covalent molecules.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the principal energy levels (n = 2 vs n = 3) available for valence electrons in N and P.",
          "Count the maximum number of electrons that can fit in the n = 2 valence shell.",
        ],
        explanation:
          "Period 2 elements like nitrogen only have one 2s and three 2p orbitals in their valence shell (maximum 8 valence electrons — strict octet limit). Period 3 phosphorus is larger and has accessible n = 3 shell capacity to accommodate expanded-octet bonding (10 valence electrons in PCl₅).",
      },
      {
        id: "s2-bonding-materials-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Carbon monoxide is represented by the Lewis formula `:C≡O:` (one lone pair on C, one lone pair on O, and a triple bond between them). Using {{FC = V - N - (1/2)B}}, what are the formal charges on C and O respectively?",
        options: [
          "C = 0, O = 0",
          "C = +1, O = −1",
          "C = +2, O = −2",
          "C = −1, O = +1",
        ],
        answerIndex: 3,
        hints: [
          "For free atoms, carbon has V = 4 and oxygen has V = 6; each atom here has N = 2 non-bonding electrons and 3 bonds (½B = 3).",
          "Substitute carefully: carbon FC = 4 − 2 − 3 and oxygen FC = 6 − 2 − 3.",
        ],
        explanation:
          "For carbon: FC = 4 − 2 − 3 = −1. For oxygen: FC = 6 − 2 − 3 = +1 (sum = −1 + 1 = 0 ✓). This unexpected negative formal charge on C helps explain why CO has an unusually tiny dipole moment and coordinates to transition metals via its carbon atom! Reversing the signs (C = +1, O = −1) wrongly follows electronegativity intuition, while C = +2, O = −2 confuses oxidation state with formal charge.",
      },
      {
        id: "s2-bonding-materials-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Three valid octet Lewis structures for the linear thiocyanate ion (SCN⁻; Pauling χ: S = 2.6, C = 2.6, N = 3.0) are:\n- **I:** `[S=C=N]⁻` (2 lone pairs on S, 2 lone pairs on N)\n- **II:** `[S−C≡N]⁻` (3 lone pairs on S, 1 lone pair on N)\n- **III:** `[S≡C−N]⁻` (1 lone pair on S, 3 lone pairs on N)\n\nWhich structure is **most preferred** according to formal charge analysis?",
        options: [
          "Structure III, because nitrogen carries a −2 formal charge while carbon stays at 0.",
          "Structure II, because sulfur carries a −1 formal charge while nitrogen has a triple bond.",
          "Structure I, because all formal charges are 0 except −1 placed on the most electronegative atom (N).",
          "All three structures are equally preferred because every atom satisfies the octet rule in all three.",
        ],
        answerIndex: 2,
        hints: [
          "Calculate FC = V − N − ½B for S (V = 6), C (V = 4), and N (V = 5) in each of the three structures.",
          "Between two structures with the same set of formal charges (0, 0, −1), place the −1 on the more electronegative atom.",
        ],
        explanation:
          "Formal charges (S, C, N): Structure I = (0, 0, −1); Structure II = (−1, 0, 0); Structure III = (+1, 0, −2). Structure III has larger charge separation so it is disfavoured. Between I and II, N (χ = 3.0) is more electronegative than S (χ = 2.6), so placing −1 on N makes **Structure I** the preferred Lewis structure.",
      },
      {
        id: "s2-bonding-materials-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Which sequence correctly orders carbon–oxygen bond lengths from **shortest to longest** across CO, CO₂, CO₃²⁻, and CH₃OH?",
        options: [
          "CO < CO₂ < CO₃²⁻ < CH₃OH",
          "CH₃OH < CO₃²⁻ < CO₂ < CO",
          "CO < CO₃²⁻ < CO₂ < CH₃OH",
          "CO₂ < CO < CO₃²⁻ < CH₃OH",
        ],
        answerIndex: 0,
        hints: [
          "Determine the carbon–oxygen bond order in each species: triple (3), double (2), delocalized carbonate (4/3 = 1.33), single (1).",
          "Higher bond order pulls nuclei closer together, producing a shorter bond length.",
        ],
        explanation:
          "C–O bond orders decrease in the sequence CO (3.0) > CO₂ (2.0) > CO₃²⁻ (1.33, delocalized resonance hybrid) > CH₃OH (1.0). Because higher bond order gives a shorter bond, bond length increases from shortest to longest as CO < CO₂ < CO₃²⁻ < CH₃OH.",
      },
      {
        id: "s2-bonding-materials-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Why does stratospheric ozone (O₃) absorb **longer-wavelength** UV radiation (<330 nm) than diatomic oxygen (O₂, <242 nm)?",
        options: [
          "O₃ has a bond order of 2.5, requiring higher-energy, longer-wavelength photons for photodissociation.",
          "O₃ is a linear non-polar molecule whose vibrational modes directly convert infrared photons into UV absorption.",
          "O₂ contains three lone pairs per oxygen atom, creating greater repulsion and weaker bonds than in O₃.",
          "Delocalization gives O₃ a weaker bond order of 1.5 compared with 2.0 in O₂, so lower-energy, longer-wavelength UV dissociates it.",
        ],
        answerIndex: 3,
        hints: [
          "Recall how photon energy relates to wavelength: E = hc / λ (longer wavelength means LOWER photon energy).",
          "Compare the O–O bond order in O₂ (double bond, BO = 2.0) versus resonant O₃ (BO = 1.5).",
        ],
        explanation:
          "In O₃, delocalized π bonding yields two identical O–O bonds of bond order 1.5 (weaker than the bond order 2.0 double bond in O₂). Breaking a weaker bond requires lower photon energy E = hc/λ, which corresponds to **longer-wavelength** UV radiation (about 240–330 nm, spanning part of UV-C and UV-B).",
      },
      {
        id: "s2-bonding-materials-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Which two propagation steps correctly represent the **catalytic** depletion of stratospheric ozone by chlorine radicals (Cl•) formed from CFCs?",
        options: [
          "Cl• + O₂ → ClO• + O•  followed by  ClO• + O₂ → Cl• + O₃",
          "Cl• + O₃ → ClO• + O₂  followed by  ClO• + O• → Cl• + O₂",
          "Cl₂ + O₃ → Cl₂O + O₂  followed by  Cl₂O + O₃ → Cl₂ + 2 O₂",
          "Cl• + O₃ → ClO₂• + O•  followed by  ClO₂• + O₃ → ClO• + 2 O₂",
        ],
        answerIndex: 1,
        hints: [
          "A catalyst must be consumed in Step 1 and regenerated unchanged in Step 2.",
          "Add both steps together: the net overall reaction must be O₃ + O• → 2 O₂.",
        ],
        explanation:
          "In Step 1, Cl• + O₃ → ClO• + O₂; in Step 2, ClO• + O• → Cl• + O₂. Adding both steps cancels Cl• and ClO• to give O₃ + O• → 2 O₂, regenerating the Cl• radical so a single radical catalytically destroys thousands of ozone molecules.",
      },
      {
        id: "s2-bonding-materials-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "How many **sigma (σ)** bonds and **pi (π)** bonds are present in one molecule of propyne, CH₃−C≡C−H?",
        options: [
          "5 σ bonds and 2 π bonds",
          "6 σ bonds and 1 π bond",
          "6 σ bonds and 2 π bonds",
          "8 σ bonds and 2 π bonds",
        ],
        answerIndex: 2,
        hints: [
          "Draw out every single C−H bond in CH₃−C≡C−H before counting!",
          "Every single bond = 1 σ; every triple bond = 1 σ + 2 π.",
        ],
        explanation:
          "Expanding CH₃−C≡C−H shows 4 C−H single bonds (4 σ), 1 C−C single bond (1 σ), and 1 C≡C triple bond (1 σ + 2 π). Total = 6 σ bonds and 2 π bonds (quick check for any acyclic molecule: σ bonds = total atoms − 1 = 7 − 1 = 6). Counting 8 σ double-counts the two π bonds as σ bonds.",
      },
      {
        id: "s2-bonding-materials-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "What is the hybridization of each carbon atom, reading from left to right as drawn, in but-2-enenitrile (`CH₃−CH=CH−C≡N`)?",
        options: [
          "sp³, sp³, sp², sp",
          "sp², sp², sp², sp",
          "sp³, sp, sp, sp²",
          "sp³, sp², sp², sp",
        ],
        answerIndex: 3,
        hints: [
          "Count electron domains around each carbon: 4 domains → sp³, 3 domains → sp², 2 domains → sp.",
          "Remember that a double or triple bond counts as ONE electron domain.",
        ],
        explanation:
          "C1 (CH₃−) has 4 single bonds (4 domains → sp³); C2 (−CH=) has 2 single + 1 double bond (3 domains → sp²); C3 (=CH−) has 1 double + 2 single bonds (3 domains → sp²); C4 (−C≡N) has 1 single + 1 triple bond (2 domains → sp). Sequence: sp³, sp², sp², sp.",
      },
      {
        id: "s2-bonding-materials-m3-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "What is the hybridization of the central atom in **ammonia (NH₃)** and in **water (H₂O)** respectively?",
        options: [
          "sp³ in NH₃ and sp³ in H₂O",
          "sp² in NH₃ and sp in H₂O",
          "sp³ in NH₃ and sp² in H₂O",
          "sp² in NH₃ and sp³ in H₂O",
        ],
        answerIndex: 0,
        hints: [
          "Hybridization depends on the total number of electron domains (bonding pairs PLUS lone pairs!), not just attached atoms.",
          "Count total electron domains on N in NH₃ (3 BP + 1 LP) and on O in H₂O (2 BP + 2 LP).",
        ],
        explanation:
          "Both N in NH₃ (3 BP + 1 LP) and O in H₂O (2 BP + 2 LP) have **4 electron domains** arranged tetrahedrally, so both central atoms are **sp³ hybridized** (their lone pairs reside in sp³ hybrid orbitals). Answering sp² and sp forgets to include lone pairs as electron domains.",
      },
      {
        id: "s2-bonding-materials-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Which row correctly gives the carbon hybridization in **diamond**, **graphite**, and **buckminsterfullerene (C₆₀)**?",
        options: [
          "Diamond: sp³ · Graphite: sp² · C₆₀: sp",
          "Diamond: sp² · Graphite: sp³ · C₆₀: sp²",
          "Diamond: sp³ · Graphite: sp² · C₆₀: sp²",
          "Diamond: sp³ · Graphite: sp · C₆₀: sp²",
        ],
        answerIndex: 2,
        hints: [
          "Count how many neighbouring carbon atoms each carbon is bonded to in diamond (4), graphite (3), and C₆₀ (3).",
          "Three bonding domains with one delocalized p electron corresponds to sp² hybridization.",
        ],
        explanation:
          "In diamond, each carbon forms 4 σ bonds (4 domains → sp³). In both graphite and C₆₀ fullerene, each carbon is bonded to 3 neighbouring carbons (3 domains → sp²), leaving one unhybridized 2p orbital per atom for π delocalization (extended across sheets in graphite, or across the closed cage in C₆₀).",
      },
      {
        id: "s2-bonding-materials-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Why is rotation around the C=C bond in but-2-ene restricted at 298 K, whereas rotation around the C−C single bond in butane occurs freely?",
        options: [
          "The C=C bond consists of two parallel σ bonds whose axial overlap locks the carbons in place.",
          "The C=C bond contains a π bond from sideways p-orbital overlap that would break on twisting, unlike an axially symmetric σ bond.",
          "sp² hybrid orbitals are too short to spin around the carbon–carbon axis without colliding with methyl hydrogens.",
          "Hydrogen bonding between adjacent methyl groups on C=C carbons prevents free rotation at room temperature.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the orbital overlap geometry of a σ bond (cylindrically symmetric along the axis) with a π bond (sideways overlap above and below the axis).",
          "Ask what happens to two parallel p orbitals if one carbon rotates by 90° relative to the other.",
        ],
        explanation:
          "A C−C σ bond has cylindrical electron density along the internuclear axis, so rotation preserves full overlap. A C=C double bond includes a π bond formed by sideways overlap of parallel unhybridized 2p orbitals; rotating by 90° twists the p orbitals perpendicular and breaks the π bond (~268 kJ mol⁻¹ barrier), restricting rotation.",
      },
      {
        id: "s2-bonding-materials-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "In the formal-charge-preferred expanded-octet Lewis structure of the sulfate ion (`SO₄²⁻`), sulfur forms **two `S=O` double bonds** and **two `S−O` single bonds** with zero lone pairs on sulfur. What are the formal charges on S, each doubly bonded O, and each singly bonded O respectively?",
        options: [
          "S = 0 · each `=O` = 0 · each `−O` = −1",
          "S = +2 · each `=O` = −1 · each `−O` = −1",
          "S = 0 · each `=O` = −1 · each `−O` = 0",
          "S = −2 · each `=O` = 0 · each `−O` = 0",
        ],
        answerIndex: 0,
        hints: [
          "Apply {{FC = V - N - (1/2)B}} using V = 6 for both S and O, remembering that ½B equals the number of covalent bonds drawn to the atom.",
          "Check that the sum of formal charges across S and all four O atoms equals the overall −2 charge of SO₄²⁻.",
        ],
        explanation:
          "In the expanded-octet SO₄²⁻ structure: S has V = 6, N = 0, and 6 bonds → FC = 6 − 0 − 6 = 0; each doubly bonded O has V = 6, N = 4 (2 lone pairs), and 2 bonds → FC = 6 − 4 − 2 = 0; each singly bonded O has V = 6, N = 6 (3 lone pairs), and 1 bond → FC = 6 − 6 − 1 = −1 (sum = 0 + 0 + 0 − 1 − 1 = −2 ✓). Giving S = +2 confuses this expanded structure with the strict-octet four-single-bond structure.",
      },
      {
        id: "s2-bonding-materials-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "What are the **molecular geometry** and **N–O bond order** of the delocalized resonance hybrid of the nitrite ion (`NO₂⁻`)?",
        options: [
          "Linear (180°) and bond order 2.0",
          "Bent (~104.5°) and bond order 1.33",
          "Trigonal planar (120°) and bond order 1.5",
          "Bent (~117°) and bond order 1.5",
        ],
        answerIndex: 3,
        hints: [
          "Count valence electrons in NO₂⁻: 5 (N) + 2 × 6 (O) + 1 (charge) = 18 electrons, leaving 1 lone pair on N.",
          "With 1 double bond and 1 single bond delocalized over 2 equivalent N–O positions, divide 3 shared bonding pairs by 2 positions.",
        ],
        explanation:
          "Nitrogen in NO₂⁻ has 2 bonding domains and 1 lone pair (3 electron domains total, trigonal planar electron geometry), giving a bent molecular geometry with an angle slightly below 120° (~117°, actual 115°). Delocalizing 3 bonding pairs across 2 N–O positions gives a bond order of 3 / 2 = 1.5. Selecting bond order 1.33 confuses nitrite (NO₂⁻, 2 sites) with nitrate (NO₃⁻, 3 sites).",
      },
      {
        id: "s2-bonding-materials-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "In 5-domain trigonal bipyramidal molecules such as `SF₄` and `ClF₃`, why do lone pairs **always** occupy equatorial sites rather than axial sites?",
        options: [
          "Equatorial orbitals contain more d-character, making lone pairs physically smaller than bonding pairs in equatorial sites.",
          "An equatorial site has only two 90° neighbours versus three 90° neighbours axially, minimizing severe 90° lone-pair repulsions.",
          "Axial positions are 120° from every other domain, which causes strong 120° lone-pair clashes that destabilize the molecule.",
          "Equatorial sites lie farther from the central nucleus, allowing lone pairs to transfer completely onto outer fluorine atoms.",
        ],
        answerIndex: 1,
        hints: [
          "Count how many neighbouring domains lie at 90° to an axial site versus an equatorial site in a trigonal bipyramid.",
          "Remember that electrostatic repulsion falls steeply with angle, so 90° LP–BP clashes dominate over 120° interactions.",
        ],
        explanation:
          "In a trigonal bipyramid, an axial position sits 90° from all three equatorial domains (three severe 90° clashes), whereas an equatorial position sits 90° from only the two axial domains (its other two neighbours are far away at 120°). Placing bulky lone pairs equatorially minimizes 90° LP–BP and LP–LP repulsions. Reversing the angles confuses axial (90° to equator) with equatorial (120° within the waist).",
      },
      {
        id: "s2-bonding-materials-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "In carbon dioxide (`:Ö=C=Ö:`), the formal charge on carbon is `0` whereas its oxidation state is `+4`. What conceptual difference between the two models produces these different values?",
        options: [
          "Formal charge splits shared bonding electrons equally (covalent model), while oxidation state assigns them to the more electronegative atom (ionic model).",
          "Formal charge ignores all double bonds when counting electrons, while oxidation state counts every shared electron twice.",
          "Formal charge measures the true partial charge δ+ on carbon, while oxidation state measures only the number of lone pairs.",
          "Formal charge assigns all bonding electrons to oxygen first, while oxidation state splits all electrons equally between C and O.",
        ],
        answerIndex: 0,
        hints: [
          "Notice that formal charge uses (1/2)B regardless of the electronegativity difference between bonded atoms.",
          "Contrast that with oxidation state rules, which award all bonding electrons in C=O to oxygen because χ_O (3.4) > χ_C (2.6).",
        ],
        explanation:
          "Formal charge assumes 100% covalent equal sharing (splitting the 8 bonding electrons 4–4, giving carbon FC = 4 − 0 − 4 = 0). Oxidation state assumes 100% ionic transfer to the more electronegative atom (assigning all 8 electrons in C=O to O, leaving carbon at +4). Reversing the two definitions or equating formal charge with actual partial charge δ+ is a common HL trap.",
      },
      {
        id: "s2-bonding-materials-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "All six carbon–carbon bonds in benzene (`C₆H₆`) have an identical length of 139 pm, intermediate between `C−C` (154 pm) and `C=C` (134 pm). Which bonding model accounts for this?",
        options: [
          "Rapid oscillation flips the ring between alternating single and double bonds faster than X-ray diffraction can resolve.",
          "Each carbon is sp³ hybridized, forming four equal bent bonds around the six-membered ring with bond order 1.33.",
          "Each carbon is sp² hybridized with three σ bonds, while six parallel 2p orbitals overlap sideways into a delocalized π ring of bond order 1.5.",
          "Each carbon is sp hybridized, forming a linear hexagonal chain of triple bonds weakened by steric ring strain.",
        ],
        answerIndex: 2,
        hints: [
          "Count electron domains around each carbon in C₆H₆ (two C neighbours + one H = 3 domains) to find the hybridization.",
          "Calculate the C–C bond order from 9 total C–C bonding pairs shared across 6 equivalent ring positions.",
        ],
        explanation:
          "Every carbon in benzene has 3 electron domains and is sp² hybridized (120° σ framework), leaving one unhybridized 2p orbital per carbon perpendicular to the ring. Sideways overlap of all six 2p orbitals forms a continuous delocalized π electron cloud with 9 C–C shared pairs across 6 links (bond order 1.5, 139 pm). Claiming benzene rapidly flips between Kekulé structures is the #1 resonance misconception.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 4: Ionic, Metallic, Covalent, VSEPR, IMFs & Materials (SL)
  // answerIndex sequence: [1, 3, 0, 2, 0, 3, 1, 2, 3, 0, 2, 1, 0, 3, 2, 1, 3, 0, 1, 2] -> [5,5,5,5]
  // ===========================================================================
  {
    id: "s2-bonding-materials-m4",
    title: "MCQ Paper 4",
    level: "SL",
    questions: [
      {
        id: "s2-bonding-materials-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "ionic-metallic-bonding",
        question:
          "When sodium reacts with chlorine to form `Na⁺` and `Cl⁻` ions, how do the ionic radii compare with the radii of the neutral parent atoms?",
        options: [
          "Na⁺ is larger than Na, whereas Cl⁻ is smaller than Cl.",
          "Na⁺ is smaller than Na, whereas Cl⁻ is larger than Cl.",
          "Both Na⁺ and Cl⁻ are smaller than their neutral parent atoms.",
          "Both Na⁺ and Cl⁻ are larger than their neutral parent atoms.",
        ],
        answerIndex: 1,
        hints: [
          "Track whether each atom loses an entire outer shell (cation) or gains an extra electron into its valence shell (anion).",
        ],
        explanation:
          "Losing its single 3s electron removes sodium's entire third shell and raises the proton-to-electron ratio, making Na⁺ much smaller than Na. Gaining an electron into chlorine's 3p sublevel increases electron–electron repulsion with the same nuclear charge, expanding Cl⁻ relative to Cl. Thinking all ions shrink on attaining a noble-gas configuration is a common error.",
      },
      {
        id: "s2-bonding-materials-m4-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "ionic-metallic-bonding",
        question:
          "What is the amount, in mol, of **ammonium ions (`NH₄⁺`)** present in 0.40 mol of solid ammonium sulfate, `(NH₄)₂SO₄`?",
        options: ["0.20 mol", "0.40 mol", "1.20 mol", "0.80 mol"],
        answerIndex: 3,
        hints: [
          "Inspect the subscript outside the parentheses around NH₄ in (NH₄)₂SO₄.",
          "Multiply the number of NH₄⁺ ions per formula unit (2) by 0.40 mol — do not include the SO₄²⁻ ions.",
        ],
        explanation:
          "Each formula unit of (NH₄)₂SO₄ contains 2 NH₄⁺ cations and 1 SO₄²⁻ anion. Therefore 0.40 mol of (NH₄)₂SO₄ contains 0.40 × 2 = 0.80 mol of NH₄⁺ ions. Choosing 1.20 mol counts all ions combined (3 × 0.40), while choosing 0.40 mol overlooks the subscript 2.",
      },
      {
        id: "s2-bonding-materials-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "ionic-metallic-bonding",
        question:
          "Among the Group 2 metal oxides `MgO`, `CaO`, `SrO`, and `BaO`, which compound has the **lowest** lattice enthalpy and melting point?",
        options: ["BaO", "MgO", "CaO", "SrO"],
        answerIndex: 0,
        hints: [
          "All four oxides share identical +2 and −2 ionic charges and the exact same O²⁻ anion.",
          "Recall that larger inter-ionic distance r reduces Coulombic attraction and lowers lattice enthalpy.",
        ],
        explanation:
          "Since every Group 2 oxide has M²⁺ and O²⁻ ions, lattice enthalpy decreases as cation radius increases down Group 2 (Mg²⁺ < Ca²⁺ < Sr²⁺ < Ba²⁺). Largest Ba²⁺ produces the greatest inter-ionic separation and weakest electrostatic attraction, giving BaO the lowest lattice enthalpy. Selecting MgO confuses highest melting point with lowest.",
      },
      {
        id: "s2-bonding-materials-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "ionic-metallic-bonding",
        question:
          "Passing direct current (DC) through molten lead(II) bromide (`PbBr₂`) causes chemical decomposition at the electrodes, whereas passing DC through a copper wire causes no chemical change. Why?",
        options: [
          "Copper has a much higher melting point than lead(II) bromide, preventing any thermal breakdown during conduction.",
          "Molten PbBr₂ conducts using free electrons that collide with covalent Br−Br bonds and split them apart.",
          "Molten PbBr₂ conducts via migrating Pb²⁺ and Br⁻ ions discharged at electrodes, whereas copper conducts via delocalized electrons.",
          "Copper atoms form a rigid giant covalent lattice that resists electrolysis, whereas PbBr₂ consists of neutral molecules.",
        ],
        answerIndex: 2,
        hints: [
          "Identify the exact mobile charge carriers moving through a metal wire versus a molten ionic salt.",
          "Ask what happens when actual cations and anions physically reach oppositely charged electrodes.",
        ],
        explanation:
          "In copper, only delocalized electrons drift through a stationary lattice of copper cations, so the wire remains chemically unchanged. In molten PbBr₂, entire Pb²⁺ cations and Br⁻ anions migrate to the cathode and anode where they undergo redox discharge (electrolysis), chemically decomposing the salt. Claiming molten PbBr₂ conducts via free electrons is a major IB misconception.",
      },
      {
        id: "s2-bonding-materials-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "ionic-metallic-bonding",
        question: "What is the correct chemical formula of **sodium phosphate**?",
        options: ["Na₃PO₄", "NaPO₄", "Na₂PO₄", "Na₃(PO₄)₂"],
        answerIndex: 0,
        hints: [
          "Sodium is a Group 1 metal (Na⁺) and phosphate is the triply charged polyatomic ion PO₄³⁻.",
        ],
        explanation:
          "Sodium forms Na⁺ (+1) and phosphate is PO₄³⁻ (−3). Electrical neutrality requires three Na⁺ cations for every one PO₄³⁻ anion, giving Na₃PO₄ (no parentheses are needed around a single polyatomic ion). Choosing Na₂PO₄ mistakenly assigns phosphate a −2 charge like sulfate or carbonate.",
      },
      {
        id: "s2-bonding-materials-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Define",
        guideRef: "covalent-vsepr-imfs",
        question: "Which statement accurately defines a **covalent bond**?",
        options: [
          "The electrostatic attraction between oppositely charged ions arranged in an alternating 3D crystal lattice.",
          "The electrostatic attraction between a lattice of positive metal cations and a sea of delocalized valence electrons.",
          "The temporary attraction between instantaneous dipoles and induced dipoles in neighbouring neutral molecules.",
          "The electrostatic attraction between a shared pair of electrons and the positively charged nuclei of both bonded atoms.",
        ],
        answerIndex: 3,
        hints: [
          "Every chemical bond is an electrostatic attraction — identify the two oppositely charged entities attracting each other inside a covalent bond.",
        ],
        explanation:
          "A covalent bond is specifically the electrostatic attraction between a shared pair of negatively charged electrons and the positively charged nuclei of the two bonded atoms. Defining it as attraction between oppositely charged ions describes an ionic bond, while attraction between cations and delocalized electrons defines a metallic bond.",
      },
      {
        id: "s2-bonding-materials-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "covalent-vsepr-imfs",
        question:
          "What are the **molecular geometries** and approximate bond angles of gaseous beryllium chloride (`BeCl₂`) and oxygen difluoride (`OF₂`) respectively?",
        options: [
          "Both linear (180°) because both have the general formula AB₂",
          "BeCl₂: linear (180°) · OF₂: bent (~104.5°)",
          "BeCl₂: bent (~104.5°) · OF₂: linear (180°)",
          "BeCl₂: linear (180°) · OF₂: bent (~117°)",
        ],
        answerIndex: 1,
        hints: [
          "Count electron domains on Be in Cl−Be−Cl (Group 2: 2 valence e⁻ → 2 BP, 0 LP) versus O in F−O−F (Group 16: 6 valence e⁻ → 2 BP, 2 LP).",
          "Four electron domains with 2 lone pairs compress the angle below 109.5°, whereas 3 domains with 1 lone pair give ~117°.",
        ],
        explanation:
          "BeCl₂ has 2 bonding pairs and 0 lone pairs on Be, giving a linear molecule (180°). OF₂ has 2 bonding pairs and 2 lone pairs on O (4 domains total, tetrahedral electron geometry), giving a bent molecular geometry with bond angle ~104.5° (actual 103°). Assuming every AB₂ formula is linear ignores lone pairs on the central atom.",
      },
      {
        id: "s2-bonding-materials-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Which row correctly gives the **molecular geometry** and ideal **bond angle** of the carbonate ion (`CO₃²⁻`) and the sulfate ion (`SO₄²⁻`)?",
        options: [
          "CO₃²⁻: trigonal pyramidal (107°) · SO₄²⁻: square planar (90°)",
          "CO₃²⁻: tetrahedral (109.5°) · SO₄²⁻: trigonal planar (120°)",
          "CO₃²⁻: trigonal planar (120°) · SO₄²⁻: tetrahedral (109.5°)",
          "CO₃²⁻: trigonal planar (120°) · SO₄²⁻: trigonal pyramidal (107°)",
        ],
        answerIndex: 2,
        hints: [
          "Remember that every single or double bond counts as ONE electron domain, and neither C in CO₃²⁻ nor S in SO₄²⁻ carries a lone pair.",
          "Match 3 bonding domains (0 LP) and 4 bonding domains (0 LP) to their canonical SL VSEPR shapes.",
        ],
        explanation:
          "In CO₃²⁻, carbon has 3 bonding domains and 0 lone pairs → trigonal planar (120°). In SO₄²⁻, sulfur has 4 bonding domains and 0 lone pairs → tetrahedral (109.5°). Calling CO₃²⁻ trigonal pyramidal wrongly assumes carbon retains a lone pair like nitrogen in NH₃.",
      },
      {
        id: "s2-bonding-materials-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Both tetrachloromethane (`CCl₄`) and dichloromethane (`CH₂Cl₂`) have tetrahedral molecular geometries. Why is `CH₂Cl₂` polar whereas `CCl₄` is non-polar?",
        options: [
          "CH₂Cl₂ contains two lone pairs on carbon that bend the molecule into an asymmetric shape, whereas CCl₄ has none.",
          "C−Cl bonds in CCl₄ are purely non-polar covalent, whereas C−Cl bonds in CH₂Cl₂ become strongly polar.",
          "Hydrogen atoms in CH₂Cl₂ form intramolecular hydrogen bonds with chlorine atoms, generating a permanent dipole.",
          "In CCl₄ four identical C−Cl dipoles cancel symmetrically, whereas in CH₂Cl₂ unequal C−Cl and C−H dipoles leave a net dipole.",
        ],
        answerIndex: 3,
        hints: [
          "Check whether all four outer atoms attached to carbon are identical in CCl₄ versus CH₂Cl₂.",
          "Even though a flat 2D drawing might place two Cl atoms opposite each other, in 3D any two vertices of a tetrahedron are adjacent at 109.5°!",
        ],
        explanation:
          "In tetrahedral CCl₄, four equal polar C−Cl bond dipoles point symmetrically to the corners of a regular tetrahedron and cancel to zero. In tetrahedral CH₂Cl₂, any two chlorine atoms lie at 109.5° to each other (never 180° opposite), so the unequal C−Cl and C−H dipoles do not cancel and produce a net dipole. Drawing CH₂Cl₂ as a flat square with Cl atoms opposite leads students to falsely predict a non-polar molecule.",
      },
      {
        id: "s2-bonding-materials-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "covalent-vsepr-imfs",
        question:
          "How do the nitrogen–nitrogen bond length and bond enthalpy compare across hydrazine (`H₂N−NH₂`), diazene (`HN=NH`), and dinitrogen (`N≡N`)?",
        options: [
          "N≡N is the shortest and strongest because three shared electron pairs pull the two nitrogen nuclei closest together.",
          "H₂N−NH₂ is the shortest and strongest because single bonds experience the least lone-pair repulsion.",
          "HN=NH is the strongest because double bonds balance electron density without the strain of a triple bond.",
          "All three have identical N–N bond lengths because nitrogen atoms have a fixed covalent radius in every molecule.",
        ],
        answerIndex: 0,
        hints: [
          "Compare bond orders: single (1) in H₂N−NH₂, double (2) in HN=NH, and triple (3) in N₂.",
          "Higher shared electron density between two nuclei increases electrostatic attraction, shortening and strengthening the bond.",
        ],
        explanation:
          "Moving from single (N−N) to double (N=N) to triple (N≡N) places 1, 2, then 3 shared pairs between the two nitrogen nuclei, pulling them closer and dramatically raising bond enthalpy (N≡N is famously unreactive with 945 kJ mol⁻¹). Thinking single bonds are stronger due to lower repulsion reverses the universal bond-order trend.",
      },
      {
        id: "s2-bonding-materials-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "covalent-vsepr-imfs",
        question:
          "The boiling points of the hydrogen halides are: `HF` (+19.5 °C), `HCl` (−85 °C), `HBr` (−67 °C), and `HI` (−35 °C). What accounts for BOTH the sharp drop from `HF` to `HCl` and the rise from `HCl` to `HI`?",
        options: [
          "H−X covalent bond enthalpy drops from HF to HCl and then increases steadily down the group from HCl to HI.",
          "Electronegativity rises from HCl to HI, strengthening dipole–dipole attractions, while HF forms an ionic crystal lattice.",
          "HF forms strong intermolecular hydrogen bonds, while HCl to HI cannot H-bond and have strengthening London forces as electron count increases.",
          "All four form hydrogen bonds, with HF strongest because F is smallest and HI rising because iodine forms four hydrogen bonds.",
        ],
        answerIndex: 2,
        hints: [
          "Only H bonded directly to F, O, or N can form intermolecular hydrogen bonds.",
          "From HCl to HBr to HI, dipole moment actually decreases, yet total electron count climbs sharply (18 → 36 → 54 e⁻).",
        ],
        explanation:
          "HF boils far higher than HCl because H is bonded directly to highly electronegative F, enabling strong intermolecular hydrogen bonding. HCl, HBr, and HI cannot hydrogen-bond; although bond polarity decreases down Group 17, total electrons rise steeply from HCl to HI, increasing polarizability and London dispersion forces. Claiming dipole–dipole forces strengthen from HCl to HI is a classic trap because electronegativity decreases down the group.",
      },
      {
        id: "s2-bonding-materials-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Water (`H₂O`, M = 18.0 g mol⁻¹, bp +100 °C) and ammonia (`NH₃`, M = 17.0 g mol⁻¹, bp −33 °C) have almost identical molar masses and both form hydrogen bonds. Why does water boil 133 °C higher than ammonia?",
        options: [
          "Water has covalent O−H bonds that break during boiling, whereas ammonia only breaks intermolecular hydrogen bonds.",
          "Oxygen is more electronegative than nitrogen and each H₂O forms up to 4 H-bonds (2 H + 2 lone pairs) versus fewer per NH₃ (only 1 lone pair).",
          "Ammonia is a symmetric trigonal planar non-polar molecule, whereas water is a bent polar molecule.",
          "Water has twice as many total electrons as ammonia, producing far stronger London dispersion forces.",
        ],
        answerIndex: 1,
        hints: [
          "Count BOTH the δ⁺ H atoms AND the lone pairs available on each molecule to see the maximum H-bonds per molecule.",
          "Also compare the electronegativity of O (3.4) vs N (3.0) to judge individual H-bond strength.",
        ],
        explanation:
          "Both H₂O and NH₃ have 10 electrons (similar London forces), but oxygen is more electronegative than nitrogen (more polar O−H bonds) AND each H₂O molecule has 2 H atoms plus 2 lone pairs, forming a full 3D network of up to 4 H-bonds per molecule. Each NH₃ has 3 H atoms but only 1 lone pair, limiting it to an average of 2 H-bonds per molecule. Claiming O−H covalent bonds break on boiling is a fundamental IMF misconception.",
      },
      {
        id: "s2-bonding-materials-m4-q13",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Which statement correctly distinguishes **graphene** from **graphite**?",
        options: [
          "Graphene is a single monolayer of hexagonal carbon rings, whereas graphite stacks many such layers held together by London dispersion forces.",
          "Graphene consists of discrete spherical C₆₀ cages, whereas graphite consists of infinite flat carbon sheets.",
          "Each carbon in graphene bonds to four neighbouring carbons like diamond, whereas each carbon in graphite bonds to three.",
          "Graphene is an electrical insulator because it lacks inter-layer attractions, whereas graphite conducts electricity.",
        ],
        answerIndex: 0,
        hints: [
          "Both graphene and graphite share the same 2D hexagonal bonding arrangement with 3 covalent bonds and 1 delocalized electron per carbon.",
        ],
        explanation:
          "Graphene is a single one-atom-thick monolayer of planar hexagonal carbon rings (each C bonded to 3 others with 1 delocalized electron), making it ultra-strong, transparent, and an exceptional electrical conductor. Bulk graphite consists of many graphene layers stacked via weak London dispersion forces. Confusing graphene with C₆₀ cages or diamond's 4-coordinate lattice mixes up the carbon allotropes.",
      },
      {
        id: "s2-bonding-materials-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Which attractions are overcome when solid iodine (`I₂`) sublimes and when solid quartz (`SiO₂`) melts, respectively?",
        options: [
          "Covalent I−I bonds in iodine; intermolecular dipole–dipole attractions in quartz.",
          "London dispersion forces in iodine; intermolecular dipole–dipole attractions in quartz.",
          "Covalent I−I bonds in iodine; covalent Si−O bonds throughout quartz.",
          "London dispersion forces between I₂ molecules; strong covalent Si−O bonds throughout the quartz network.",
        ],
        answerIndex: 3,
        hints: [
          "Classify I₂ (discrete non-polar molecules) versus SiO₂ (giant 3D covalent network solid).",
          "Phase changes break intermolecular forces in molecular solids, but must break covalent bonds in giant covalent networks.",
        ],
        explanation:
          "Solid iodine consists of discrete non-polar I₂ molecules held together only by weak London dispersion forces, which are overcome on sublimation without breaking I−I covalent bonds. Quartz (SiO₂) is a giant 3D covalent network with no discrete molecules, so melting requires breaking strong Si−O covalent bonds. Saying 'intermolecular forces' for SiO₂ is a top Paper 2 error.",
      },
      {
        id: "s2-bonding-materials-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "covalent-vsepr-imfs",
        question:
          "In a TLC experiment using a specific silica plate and solvent, pure caffeine moves `4.2 cm` while the solvent front advances `7.0 cm`. In a second run under identical conditions, the solvent front advances `9.5 cm`. How far from the baseline should caffeine travel in the second run?",
        options: ["4.2 cm", "5.2 cm", "5.7 cm", "6.7 cm"],
        answerIndex: 2,
        hints: [
          "Under identical stationary-phase, solvent, and temperature conditions, a compound's retention factor R_f stays constant.",
          "Calculate {{R_f = 4.2 / 7.0}}, then multiply that R_f by the new solvent-front distance of 9.5 cm.",
        ],
        explanation:
          "First find R_f from Run 1: R_f = 4.2 / 7.0 = 0.60. Because R_f is constant under identical TLC conditions, in Run 2 d_spot = 0.60 × 9.5 cm = 5.7 cm. Answering 6.7 cm wrongly adds the 2.5 cm solvent-front increase directly to 4.2 cm instead of keeping the ratio constant, while 4.2 cm assumes absolute travel distance never scales with solvent distance.",
      },
      {
        id: "s2-bonding-materials-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bonding-triangle-polymers",
        question:
          "Using Pauling electronegativities `Cs = 0.8` and `F = 4.0`, what are the Van Arkel–Ketelaar bonding triangle coordinates ({{χ_\"avg\"}}, {{Δχ}}) and classification of caesium fluoride (`CsF`)?",
        options: [
          "χ_avg = 3.2, Δχ = 2.4 · ionic",
          "χ_avg = 2.4, Δχ = 3.2 · ionic",
          "χ_avg = 4.8, Δχ = 3.2 · ionic",
          "χ_avg = 2.4, Δχ = 1.6 · polar covalent",
        ],
        answerIndex: 1,
        hints: [
          "Compute {{χ_\"avg\" = (0.8 + 4.0)/2}} and {{Δχ = |4.0 - 0.8|}}.",
        ],
        explanation:
          "For CsF, χ_avg = (0.8 + 4.0) / 2 = 2.4 and Δχ = |4.0 − 0.8| = 3.2, placing CsF at the top ionic vertex of the Van Arkel–Ketelaar triangle (Δχ >> 1.8). Swapping the two coordinates gives (3.2, 2.4), while forgetting to divide the sum by 2 gives χ_avg = 4.8.",
      },
      {
        id: "s2-bonding-materials-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "bonding-triangle-polymers",
        question:
          "A binary substance `XY` is composed of element X (`χ = 2.2`) and element Y (`χ = 2.6`). Which bonding region on the Van Arkel–Ketelaar triangle and expected conductivity match `XY`?",
        options: [
          "Ionic region · conducts electricity when molten via mobile X⁺ and Y⁻ ions",
          "Metallic region · conducts electricity as a solid via delocalized electrons",
          "Ionic region · conducts electricity as a solid via migrating crystal ions",
          "Covalent region · electrical insulator in both solid and liquid states",
        ],
        answerIndex: 3,
        hints: [
          "Calculate both coordinates: {{χ_\"avg\" = (2.2 + 2.6)/2 = 2.4}} and {{Δχ = |2.6 - 2.2| = 0.4}}.",
          "Locate high χ_avg (2.4) combined with very small Δχ (0.4) on the bonding triangle.",
        ],
        explanation:
          "With χ_avg = 2.4 (relatively high) and Δχ = 0.4 (very small), XY lies in the bottom-right covalent region of the bonding triangle. Localized shared covalent electron pairs leave no mobile ions or delocalized electrons, so XY is an electrical insulator in both solid and liquid states. Checking Δχ alone without noticing high χ_avg can mistakenly suggest metallic bonding.",
      },
      {
        id: "s2-bonding-materials-m4-q18",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "bonding-triangle-polymers",
        question:
          "What is the theoretical percentage **atom economy** of producing poly(tetrafluoroethene) (PTFE) from tetrafluoroethene (`CF₂=CF₂`), and why?",
        options: [
          "100%, because opening C=C bonds links monomers end-to-end with no by-product eliminated.",
          "50%, because one fluorine atom is lost as HF gas every time two monomers join together.",
          "82%, because one water molecule is eliminated for every ester linkage formed along the chain.",
          "75%, because carbon–carbon double bonds must shed half their valence electrons during polymerization.",
        ],
        answerIndex: 0,
        hints: [
          "Check whether PTFE is made by addition polymerization or condensation polymerization.",
        ],
        explanation:
          "PTFE (`−[CF₂−CF₂]−`) is formed by addition polymerization of unsaturated CF₂=CF₂ monomers: the C=C π bonds open to form new C−C σ bonds with every monomer atom incorporated into the polymer chain and zero by-product lost — giving 100% atom economy. Expecting H₂O or HF elimination confuses addition polymerization with condensation polymerization.",
      },
      {
        id: "s2-bonding-materials-m4-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "bonding-triangle-polymers",
        question:
          "Which repeat unit correctly represents the addition polymer formed from **but-2-ene** (`CH₃CH=CHCH₃`)?",
        options: [
          "`−[CH₂−CH₂−CH₂−CH₂]−`",
          "`−[CH(CH₃)−CH(CH₃)]−`",
          "`−[CH₂−CH(CH₂CH₃)]−`",
          "`−[CH₃−CH=CH−CH₃]−`",
        ],
        answerIndex: 1,
        hints: [
          "Redraw but-2-ene in an H-shape with C=C horizontal: each alkene carbon carries one −H and one −CH₃ substituent.",
          "Only the two alkene carbons become part of the continuous polymer backbone.",
        ],
        explanation:
          "In but-2-ene (`CH₃−CH=CH−CH₃`), only C2 and C3 form the polymer backbone when the C=C π bond opens; the two −CH₃ groups hang off adjacent backbone carbons as side branches, giving `−[CH(CH₃)−CH(CH₃)]−`. Placing all four carbons in the backbone (`−[CH₂−CH₂−CH₂−CH₂]−`) is a classic error, while `−[CH₂−CH(CH₂CH₃)]−` is poly(but-1-ene) instead.",
      },
      {
        id: "s2-bonding-materials-m4-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "bonding-triangle-polymers",
        question:
          "Why is stainless steel (iron alloyed with chromium and nickel) classified as a **mixture** rather than a chemical **compound**?",
        options: [
          "Chromium and nickel separate immediately into visible solid layers upon cooling from the molten state.",
          "Iron, chromium, and nickel have identical electronegativities so they cannot interact electrostatically.",
          "Its elemental proportions can vary continuously and the atoms retain metallic bonding rather than fixed stoichiometric chemical bonds.",
          "Stainless steel cannot conduct electricity, proving its metallic bonds were replaced by physical London dispersion forces.",
        ],
        answerIndex: 2,
        hints: [
          "Compare fixed whole-number chemical formulas of compounds with the tunable compositions of alloys.",
          "Recall whether an alloy keeps metallic bonding or forms a new ionic/covalent compound.",
        ],
        explanation:
          "Stainless steel is a homogeneous solid-solution mixture: the percentages of Cr and Ni can be varied continuously to tune corrosion resistance and strength without a fixed stoichiometric formula, and all atoms remain held by non-directional metallic bonding. Claiming alloys are chemical compounds with new covalent bonds is a common exam mistake.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 5: Structure, IMFs, Bonding Triangle, Polymers & HL Bridge (SL & HL)
  // answerIndex sequence: [2, 0, 1, 3, 1, 0, 3, 2, 0, 2, 3, 1, 2, 0, 1, 3, 0, 2, 3, 1] -> [5,5,5,5]
  // ===========================================================================
  {
    id: "s2-bonding-materials-m5",
    title: "MCQ Paper 5",
    level: "SL",
    questions: [
      {
        id: "s2-bonding-materials-m5-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "ionic-metallic-bonding",
        question:
          "Element M forms a stable cation `M³⁺` with electron configuration `1s² 2s² 2p⁶`, and element X forms a stable anion `X²⁻` with electron configuration `1s² 2s² 2p⁶ 3s² 3p⁶`. What is the empirical formula of the ionic compound formed between M and X?",
        options: ["MX", "M₃X₂", "M₂X₃", "M₂X"],
        answerIndex: 2,
        hints: [
          "The charges on the ions are already given as +3 for M and −2 for X.",
          "Find the lowest whole-number ratio of M³⁺ and X²⁻ whose total charge equals zero.",
        ],
        explanation:
          "Combining M³⁺ and X²⁻ to reach charge neutrality (lowest common multiple 6) requires two M³⁺ cations (+6) and three X²⁻ anions (−6), giving the empirical formula M₂X₃ (specifically Al₂S₃). Swapping the subscripts to M₃X₂ yields a net charge of +5 instead of zero.",
      },
      {
        id: "s2-bonding-materials-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "ionic-metallic-bonding",
        question:
          "Both potassium (mp 64 °C) and calcium (mp 842 °C) are Period 4 s-block metals. Why is the melting point of calcium more than 770 °C higher than that of potassium?",
        options: [
          "Calcium forms smaller Ca²⁺ cations with twice as many delocalized 4s electrons per atom, creating much stronger metallic bonding.",
          "Calcium delocalizes five unpaired 3d electrons in addition to its 4s electrons, whereas potassium has no 3d sublevel.",
          "Calcium adopts a giant covalent tetrahedral network in the solid state, whereas potassium is a metallic crystal.",
          "Potassium has a smaller atomic radius than calcium, causing strong cation–cation repulsion that weakens its lattice.",
        ],
        answerIndex: 0,
        hints: [
          "Compare the cation charge (+1 vs +2), number of delocalized 4s electrons (1 vs 2), and ionic radius of K⁺ versus Ca²⁺.",
          "Check whether calcium ([Ar] 4s²) actually has any occupied 3d electrons!",
        ],
        explanation:
          "Calcium contributes 2 delocalized 4s electrons per atom to form smaller, higher-charge-density Ca²⁺ cations, whereas potassium contributes only 1 electron to form larger K⁺ cations. Much stronger electrostatic attraction between Ca²⁺ and the denser electron sea raises calcium's melting point sharply. Claiming calcium delocalizes 3d electrons is a trap because Ca ([Ar] 4s²) has zero 3d electrons.",
      },
      {
        id: "s2-bonding-materials-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "ionic-metallic-bonding",
        question:
          "Titanium (`[Ar] 3d² 4s²`, mp 1668 °C) and zinc (`[Ar] 3d¹⁰ 4s²`, mp 420 °C) both possess two `4s` valence electrons, yet titanium melts over 1200 °C higher than zinc. What accounts for this difference?",
        options: [
          "Titanium has a much larger metallic radius than zinc, allowing more delocalized electrons to fit between cations.",
          "Titanium delocalizes unpaired 3d electrons alongside its 4s electrons, whereas zinc's full 3d¹⁰ sublevel stays largely localized.",
          "Zinc is a non-polar molecular covalent solid held together by London dispersion forces, whereas titanium is metallic.",
          "Titanium transfers its 4s electrons permanently to 3d orbitals to form an ionic lattice of Ti⁴⁺ and Ti⁴⁻ ions.",
        ],
        answerIndex: 1,
        hints: [
          "Inspect the 3d sublevel of titanium (3d², two unpaired electrons) versus zinc (3d¹⁰, completely filled).",
          "Recall how full 3d¹⁰ shells behave in metallic bonding compared with partially filled d sublevels.",
        ],
        explanation:
          "Because 3d and 4s sublevels are close in energy in early transition metals, titanium delocalizes both its 4s and unpaired 3d electrons into the metallic sea, creating very strong metallic bonding. In zinc, the completely filled 3d¹⁰ sublevel is lower in energy and tightly held, so zinc mainly delocalizes only its two 4s electrons, giving a much lower melting point. Assuming more total d electrons always means stronger metallic bonding is a classic HL trap.",
      },
      {
        id: "s2-bonding-materials-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "covalent-vsepr-imfs",
        question:
          "What are the **molecular geometry**, **H−C−N bond angle**, and **overall polarity** of hydrogen cyanide (`H−C≡N:`)?",
        options: [
          "Linear · 180° · non-polar",
          "Bent · ~117° · polar",
          "Trigonal planar · 120° · polar",
          "Linear · 180° · polar",
        ],
        answerIndex: 3,
        hints: [
          "Count electron domains around the central carbon in H−C≡N: one single bond + one triple bond = 2 domains (0 lone pairs).",
          "Check whether the two ends of this linear molecule (H vs N) are identical so dipoles could cancel.",
        ],
        explanation:
          "Carbon in H−C≡N has 2 bonding domains and 0 lone pairs, giving a linear shape (180°). Because nitrogen (χ = 3.0) is much more electronegative than carbon (2.6) and hydrogen (2.2), the bond dipoles reinforce toward the nitrogen end rather than cancelling, making HCN strongly polar. Assuming every linear molecule is non-polar like CO₂ is a common error.",
      },
      {
        id: "s2-bonding-materials-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "covalent-vsepr-imfs",
        question:
          "How do the H−N−H bond angles compare across the three 4-domain nitrogen species `NH₄⁺`, `NH₃`, and `NH₂⁻`?",
        options: [
          "All three have identical 109.5° angles because all three share a tetrahedral electron domain geometry.",
          "NH₄⁺ (109.5°) > NH₃ (107°) > NH₂⁻ (~104.5°), because increasing lone pairs intensify repulsion and compress the bond angle.",
          "NH₂⁻ > NH₃ > NH₄⁺, because removing hydrogen atoms reduces crowding and allows the remaining N−H bonds to widen.",
          "NH₃ > NH₄⁺ > NH₂⁻, because neutral molecules always experience less electrostatic distortion than charged ions.",
        ],
        answerIndex: 1,
        hints: [
          "Count bonding pairs and lone pairs on N in NH₄⁺ (4:0), NH₃ (3:1), and NH₂⁻ (2:2).",
          "Apply the repulsion hierarchy LP–LP > LP–BP > BP–BP.",
        ],
        explanation:
          "All three species have 4 electron domains around nitrogen (tetrahedral electron domain geometry), with 0 lone pairs in NH₄⁺ (109.5°), 1 lone pair in NH₃ (107°), and 2 lone pairs in NH₂⁻ (~104.5°). Because lone pairs repel more strongly than bonding pairs (LP–LP > LP–BP > BP–BP), each extra lone pair compresses the H−N−H angle further. Thinking fewer attached H atoms widens the angle ignores lone-pair repulsion.",
      },
      {
        id: "s2-bonding-materials-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Pure liquid propanone (`CH₃COCH₃`) cannot form intermolecular hydrogen bonds between its own molecules, yet propanone is completely miscible with water. Why?",
        options: [
          "Lone pairs on propanone's carbonyl oxygen accept hydrogen bonds from the δ⁺ hydrogen atoms of water molecules.",
          "Water catalyses a reaction converting propanone's C−H bonds into strongly polar O−H groups in solution.",
          "Propanone and water are both completely non-polar liquids that mix readily via London dispersion forces.",
          "Propanone dissociates into CH₃⁺ and COCH₃⁻ ions in water, forming strong ion–dipole hydration shells.",
        ],
        answerIndex: 0,
        hints: [
          "Pure propanone lacks an H atom bonded to F, O, or N — but does it have an O atom with lone pairs?",
          "Ask what happens when propanone meets water, which DOES provide δ⁺ H atoms bonded to O!",
        ],
        explanation:
          "Although pure propanone has no O−H bond (so it cannot donate hydrogen bonds to itself), its electronegative carbonyl oxygen carries two lone pairs that act as hydrogen-bond acceptors toward the δ⁺ hydrogen atoms of H₂O. These strong solute–solvent H-bonds make propanone fully miscible with water. Assuming a molecule that cannot H-bond to itself can never H-bond with water is a frequent misconception.",
      },
      {
        id: "s2-bonding-materials-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Which sequence orders butane (`CH₃CH₂CH₂CH₃`, M = 58), propanone (`CH₃COCH₃`, M = 58), propan-1-ol (`CH₃CH₂CH₂OH`, M = 60), and ethane-1,2-diol (`HOCH₂CH₂OH`, M = 62) in order of **increasing** boiling point?",
        options: [
          "propanone < butane < propan-1-ol < ethane-1,2-diol",
          "butane < propan-1-ol < propanone < ethane-1,2-diol",
          "ethane-1,2-diol < propan-1-ol < propanone < butane",
          "butane < propanone < propan-1-ol < ethane-1,2-diol",
        ],
        answerIndex: 3,
        hints: [
          "All four have nearly identical molar masses (~60 g mol⁻¹), so compare the dominant intermolecular force in each liquid.",
          "Compare one −OH group (propan-1-ol) against two −OH groups (ethane-1,2-diol) for hydrogen-bonding capacity.",
        ],
        explanation:
          "With comparable molar masses (similar London dispersion forces), boiling point increases with stronger intermolecular attractions: non-polar butane at −1 °C (LDF only) < polar propanone at 56 °C (dipole–dipole) < propan-1-ol at 97 °C (1 −OH group for H-bonding) < ethane-1,2-diol at 197 °C (2 −OH groups creating far more extensive H-bonding). Ranking propanone above propan-1-ol wrongly assumes a C=O group can H-bond to itself.",
      },
      {
        id: "s2-bonding-materials-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "covalent-vsepr-imfs",
        question:
          "At 298 K, ammonia gas (`NH₃`) is highly soluble in water whereas methane gas (`CH₄`) is virtually insoluble. What is the best explanation in terms of intermolecular forces?",
        options: [
          "Ammonia has a much larger molar mass than methane, giving stronger London dispersion attractions to water.",
          "Methane's C−H covalent bonds are too strong to break in water, whereas ammonia's N−H bonds ionize completely.",
          "Polar NH₃ forms strong hydrogen bonds with water that offset broken H₂O–H₂O H-bonds, whereas non-polar CH₄ only forms weak London forces.",
          "Water is a non-polar solvent at room temperature that repels symmetric tetrahedral molecules such as methane.",
        ],
        answerIndex: 2,
        hints: [
          "Remember that dissolving any solute in water requires breaking some H₂O–H₂O hydrogen bonds and forming new solute–water attractions.",
          "Compare the strength of NH₃–H₂O interactions with CH₄–H₂O interactions.",
        ],
        explanation:
          "Both NH₃ (17 g mol⁻¹) and CH₄ (16 g mol⁻¹) have nearly identical molar masses, so London forces do not explain the difference. Polar NH₃ forms strong intermolecular hydrogen bonds with H₂O molecules, compensating energetically for disrupting water's H-bond network; non-polar CH₄ can only interact with water via weak London forces, which cannot offset breaking water–water H-bonds. Thinking covalent C−H bonds must break for CH₄ to dissolve confuses physical dissolution with chemical reaction.",
      },
      {
        id: "s2-bonding-materials-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Both pure silicon (`Si`) and graphite (`C`) are Group 14 giant covalent solids with very high melting points. Why is graphite an electrical conductor along its planes whereas pure silicon is a poor conductor (semiconductor) at 298 K?",
        options: [
          "Each silicon atom uses all 4 valence electrons in tetrahedral covalent bonds, whereas each carbon in graphite bonds to 3 others leaving 1 delocalized electron.",
          "Silicon forms an ionic crystal lattice whose Si⁴⁺ ions stay locked in place, whereas graphite is a pure metal.",
          "Graphite has a much lower melting point than silicon, making it easier for carbon atoms to drift under a voltage.",
          "Silicon consists of discrete tetrahedral Si₄ molecules separated by air gaps, whereas graphite forms continuous sheets.",
        ],
        answerIndex: 0,
        hints: [
          "Compare the diamond-like 3D covalent network of silicon with the 2D hexagonal sheet structure of graphite.",
          "Count how many valence electrons per atom remain unbonded and delocalized in each solid.",
        ],
        explanation:
          "Silicon adopts the same 3D tetrahedral giant covalent network as diamond: every Si atom shares all 4 valence electrons in localized single bonds, leaving no sea of freely mobile electrons at 298 K. In graphite, every C atom forms 3 planar bonds, leaving 1 delocalized valence electron per carbon free to carry current parallel to the layers. Assuming every Group 14 solid conducts like graphite overlooks the coordination number (4 vs 3).",
      },
      {
        id: "s2-bonding-materials-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Suggest",
        guideRef: "covalent-vsepr-imfs",
        question:
          "A student runs a TLC separation of two polar compounds on a **polar** silica plate using pure hexane (non-polar) as the mobile phase. Both spots remain stuck near the baseline (`R_f < 0.05`). Which adjustment will increase both `R_f` values and improve separation?",
        options: [
          "Run the exact same hexane solvent for twice the distance so the polar spots are pushed off the baseline.",
          "Replace the pencil baseline with an ink baseline so capillary action pulls the compounds up faster.",
          "Switch to a more polar mobile phase so the polar compounds interact more strongly with the moving solvent.",
          "Apply ten times more sample to the origin so the compounds overflow upward along the silica surface.",
        ],
        answerIndex: 2,
        hints: [
          "Why are the polar compounds sticking to the polar silica stationary phase instead of travelling with hexane?",
          "How can you make the mobile phase compete more effectively against silica's polar −OH surface?",
        ],
        explanation:
          "Polar solutes adsorb tightly to polar silica and barely dissolve in non-polar hexane, keeping R_f near zero regardless of solvent-front distance. Increasing the polarity of the mobile phase (e.g. adding ethyl ethanoate or ethanol) strengthens solute–solvent dipole–dipole/H-bond attractions, enabling spots to desorb and travel farther up the plate. Running hexane farther does not change R_f because R_f is a ratio.",
      },
      {
        id: "s2-bonding-materials-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bonding-triangle-polymers",
        question:
          "Given Pauling electronegativities `Na = 0.9` and `O = 3.4`, what are the Van Arkel–Ketelaar bonding triangle coordinates ({{χ_\"avg\"}}, {{Δχ}}) and bonding classification of sodium oxide (`Na₂O`)?",
        options: [
          "χ_avg = 1.73, Δχ = 1.6 · polar covalent",
          "χ_avg = 2.50, Δχ = 2.15 · ionic",
          "χ_avg = 4.30, Δχ = 2.5 · ionic",
          "χ_avg = 2.15, Δχ = 2.5 · ionic",
        ],
        answerIndex: 3,
        hints: [
          "Never multiply Pauling electronegativity values by stoichiometric subscripts such as the 2 in Na₂O!",
          "Compute {{χ_\"avg\" = (0.9 + 3.4)/2}} and {{Δχ = |3.4 - 0.9|}}.",
        ],
        explanation:
          "Bonding triangle coordinates use the two elemental electronegativities directly without stoichiometric weighting: χ_avg = (0.9 + 3.4) / 2 = 2.15 and Δχ = |3.4 − 0.9| = 2.5 (> 1.8 → ionic). Multiplying Na's electronegativity by 2 erroneously produces χ_avg = (1.8 + 3.4)/3 = 1.73 and Δχ = 3.4 − 1.8 = 1.6, misclassifying Na₂O as polar covalent.",
      },
      {
        id: "s2-bonding-materials-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "bonding-triangle-polymers",
        question:
          "A synthetic butyl rubber addition polymer has the repeat unit `−[CH₂−C(CH₃)₂]−`. Which alkene monomer polymerized to form it?",
        options: [
          "But-1-ene (`CH₂=CHCH₂CH₃`)",
          "2-Methylpropene (`CH₂=C(CH₃)₂`)",
          "But-2-ene (`CH₃CH=CHCH₃`)",
          "Propene (`CH₂=CHCH₃`)",
        ],
        answerIndex: 1,
        hints: [
          "Remove the two outer continuation bonds from `−[CH₂−C(CH₃)₂]−` and restore a C=C double bond between the two backbone carbons.",
          "Inspect which groups sit on the left backbone carbon (two H) and the right backbone carbon (two CH₃).",
        ],
        explanation:
          "Restoring the double bond between the two backbone carbons of `−[CH₂−C(CH₃)₂]−` gives `CH₂=C(CH₃)₂`, which is 2-methylpropene (4 carbons total, branched). But-1-ene would yield `−[CH₂−CH(CH₂CH₃)]−` and but-2-ene would yield `−[CH(CH₃)−CH(CH₃)]−`, even though all three monomers are C₄H₈ isomers.",
      },
      {
        id: "s2-bonding-materials-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "bonding-triangle-polymers",
        question:
          "Poly(tetrafluoroethene) (PTFE, `−[CF₂−CF₂]−`) has a higher melting point (327 °C) and greater chemical inertness than high-density poly(ethene) (`−[CH₂−CH₂]−`, mp ~135 °C). What structural factors best explain this?",
        options: [
          "PTFE chains form extensive inter-chain hydrogen bonds between fluorine atoms, whereas poly(ethene) cannot.",
          "PTFE is a condensation polymer containing ionic C⁺−F⁻ bridges that resist thermal melting up to 327 °C.",
          "Strong C−F bonds resist chemical attack, while heavy, stiff, closely packed chains (held by London dispersion forces) need a higher temperature to separate.",
          "PTFE contains alternating C=C double bonds along its backbone that lock the polymer into a rigid diamond-like lattice.",
        ],
        answerIndex: 2,
        hints: [
          "Compare the mass/electron count of `−CF₂−CF₂−` (100 g mol⁻¹, 48 e⁻) against `−CH₂−CH₂−` (28 g mol⁻¹, 16 e⁻).",
          "Check whether PTFE has any hydrogen atoms at all before considering hydrogen bonding!",
        ],
        explanation:
          "PTFE has no hydrogen atoms, so hydrogen bonding is impossible! Its chemical inertness stems from very strong C−F covalent bonds shielding the C−C backbone, and only London dispersion forces act between its chains. The bulky fluorine atoms make each chain heavy (48 e⁻ per repeat unit vs 16 e⁻ in poly(ethene)) and stiff, and let the chains pack closely, so they only move apart at a much higher temperature, 327 °C.",
      },
      {
        id: "s2-bonding-materials-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "bonding-triangle-polymers",
        question:
          "Polylactic acid (PLA), a biodegradable plastic used in 3D printing, has the condensation polymer repeat unit `−[O−CH(CH₃)−CO]−`. Which monomer and eliminated small molecule form PLA?",
        options: [
          "2-Hydroxypropanoic acid (`HO−CH(CH₃)−COOH`) and `H₂O`",
          "Propanoic acid (`CH₃CH₂COOH`) and `H₂`",
          "Propene (`CH₂=CHCH₃`) and no small molecule",
          "Propane-1,2-diol (`HOCH₂CH(OH)CH₃`) and `CO₂`",
        ],
        answerIndex: 0,
        hints: [
          "To reverse condensation by hydrolysis, add −H to the trailing oxygen atom and −OH to the carbonyl carbon (C=O).",
          "Inspect the resulting single bifunctional molecule carrying both −OH and −COOH groups.",
        ],
        explanation:
          "Hydrolysing the ester linkage of `−[O−CH(CH₃)−CO]−` adds H to the left O (forming −OH) and OH to the right C=O (forming −COOH), regenerating 2-hydroxypropanoic acid (`HO−CH(CH₃)−COOH`, lactic acid) while condensation eliminates H₂O. Choosing propene mistakes a biodegradable condensation polyester for an addition poly(alkene).",
      },
      {
        id: "s2-bonding-materials-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "bonding-triangle-polymers",
        question:
          "Nylon-6,6 forms by condensation polymerization of hexanedioic acid (`C₆H₁₀O₄`, M = 146.16 g mol⁻¹) and hexane-1,6-diamine (`C₆H₁₆N₂`, M = 116.24 g mol⁻¹). Forming one continuous repeat unit `−[OC−(CH₂)₄−CO−NH−(CH₂)₆−NH]−` eliminates two `H₂O` molecules (M = 18.02 g mol⁻¹). What is the molar mass of **one repeat unit** of nylon-6,6?",
        options: ["262.40 g mol⁻¹", "226.36 g mol⁻¹", "244.38 g mol⁻¹", "190.32 g mol⁻¹"],
        answerIndex: 1,
        hints: [
          "Sum the molar masses of both monomers first: 146.16 + 116.24.",
          "Because each repeat unit creates TWO amide linkages (one internal and one joining to the next unit), subtract 2 × 18.02 g mol⁻¹.",
        ],
        explanation:
          "Monomer sum = 146.16 + 116.24 = 262.40 g mol⁻¹. Eliminating 2 H₂O per continuous repeat unit subtracts 2 × 18.02 = 36.04 g mol⁻¹, yielding 262.40 − 36.04 = 226.36 g mol⁻¹. Answering 244.38 g mol⁻¹ subtracts only one water molecule (forgetting the second amide bond linking to the next repeat unit), while 262.40 g mol⁻¹ treats nylon-6,6 like an addition polymer.",
      },
      {
        id: "s2-bonding-materials-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "bonding-triangle-polymers",
        question:
          "A polyester contains the repeating segment `−OC−(CH₂)₂−CO−O−(CH₂)₃−O−`. Which two monomers are regenerated upon complete **hydrolysis** of this polymer?",
        options: [
          "Ethanedioic acid (`HOOC−COOH`) and butane-1,4-diol (`HO−(CH₂)₄−OH`)",
          "Butane-1,4-diamine (`H₂N−(CH₂)₄−NH₂`) and propane-1,3-diol (`HO−(CH₂)₃−OH`)",
          "Propanedioic acid (`HOOC−CH₂−COOH`) and ethane-1,2-diol (`HO−(CH₂)₂−OH`)",
          "Butanedioic acid (`HOOC−(CH₂)₂−COOH`) and propane-1,3-diol (`HO−(CH₂)₃−OH`)",
        ],
        answerIndex: 3,
        hints: [
          "Snip every C−O single bond inside the ester linkages (−CO | −O−), giving −OH to each C=O and −H to each −O−.",
          "Count ALL carbons in the dicarboxylic acid carefully — remember to include the two carbonyl carbons!",
        ],
        explanation:
          "Cleaving the C−O ester bonds gives `HOOC−(CH₂)₂−COOH` (4 carbons total → butanedioic acid) and `HO−(CH₂)₃−OH` (3 carbons → propane-1,3-diol). A classic IUPAC naming trap is ignoring the two carbonyl carbons and calling `HOOC−(CH₂)₂−COOH` ethanedioic acid instead of counting all four carbons in the chain.",
      },
      {
        id: "s2-bonding-materials-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Phosphorus pentafluoride (`PF₅`) reacts with fluoride ion (`F⁻`) to form the hexafluorophosphate ion (`PF₆⁻`). How do the molecular geometry and F−P−F bond angles change?",
        options: [
          "From trigonal bipyramidal (90°, 120°, 180°) to octahedral (90°, 180°).",
          "From octahedral (90°, 180°) to trigonal bipyramidal (90°, 120°, 180°).",
          "From square pyramidal (<90°) to square planar (90°, 180°).",
          "From trigonal pyramidal (107°) to octahedral (90°, 180°).",
        ],
        answerIndex: 0,
        hints: [
          "Count bonding pairs and lone pairs on P in PF₅ (5 BP, 0 LP) and in PF₆⁻ (6 BP, 0 LP).",
          "Recall the exact bond angles present in a 5-domain trigonal bipyramid versus a 6-domain octahedron.",
        ],
        explanation:
          "PF₅ has 5 bonding pairs and 0 lone pairs → trigonal bipyramidal with axial–equatorial 90°, equatorial–equatorial 120°, and axial–axial 180° angles. Adding F⁻ forms PF₆⁻ with 6 bonding pairs and 0 lone pairs → symmetric octahedral with only 90° and 180° angles (no 120° angle remains). Confusing PF₅ with square pyramidal wrongly assumes a lone pair on phosphorus.",
      },
      {
        id: "s2-bonding-materials-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Both the nitrite ion (`NO₂⁻`) and the nitrate ion (`NO₃⁻`) exhibit delocalized resonance hybrids with equal nitrogen–oxygen bonds within each ion. Which ion has the **shorter** N–O bonds, and why?",
        options: [
          "NO₃⁻, because having three oxygen atoms spreads a greater attractive nuclear charge across every bond.",
          "Both have identical N–O bond lengths because each ion contains exactly one delocalized N=O π bond.",
          "NO₂⁻, because its N–O bond order is 1.50 (3 shared pairs / 2 sites), higher than 1.33 (4 shared pairs / 3 sites) in NO₃⁻.",
          "NO₃⁻, because its trigonal planar 120° geometry eliminates lone-pair repulsion and contracts all three bonds.",
        ],
        answerIndex: 2,
        hints: [
          "Calculate the exact resonance bond order {{BO = \"total shared pairs\" / \"equivalent bond sites\"}} for both NO₂⁻ and NO₃⁻.",
          "Higher bond order puts more electron density per bond, pulling nuclei closer together.",
        ],
        explanation:
          "NO₂⁻ distributes 3 bonding pairs across 2 N–O positions (BO = 3/2 = 1.50), whereas NO₃⁻ distributes 4 bonding pairs across 3 N–O positions (BO = 4/3 = 1.33). Greater average electron density per N–O bond in NO₂⁻ pulls N and O closer together, giving shorter and stronger N–O bonds than in NO₃⁻. Assuming both have equal length because each has one π bond forgets that NO₃⁻ dilutes that π bond over 3 links instead of 2.",
      },
      {
        id: "s2-bonding-materials-m5-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "How many **sigma (σ)** bonds and **pi (π)** bonds are present in one molecule of ethanoic acid (`CH₃COOH`)?",
        options: [
          "4 σ bonds and 1 π bond",
          "6 σ bonds and 1 π bond",
          "7 σ bonds and 2 π bonds",
          "7 σ bonds and 1 π bond",
        ],
        answerIndex: 3,
        hints: [
          "Draw out the full structural formula `CH₃−C(=O)−O−H`, explicitly showing all three C−H bonds and the O−H bond!",
          "Count 1 σ bond for every single bond and 1 σ + 1 π for the C=O double bond.",
        ],
        explanation:
          "Expanding CH₃COOH reveals 3 C−H (3 σ) + 1 C−C (1 σ) + 1 C=O (1 σ + 1 π) + 1 C−O (1 σ) + 1 O−H (1 σ) = 7 σ bonds and 1 π bond (acyclic check: 8 atoms − 1 = 7 σ bonds). Answering 4 σ forgets the three C−H bonds on the methyl group, while 6 σ forgets the O−H single bond.",
      },
      {
        id: "s2-bonding-materials-m5-q20",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "What is the **hybridization** of the carbon atom in carbon dioxide (`CO₂`), methanal (`H₂CO`), and methanol (`CH₃OH`) respectively?",
        options: [
          "sp³, sp², sp",
          "sp, sp², sp³",
          "sp², sp², sp³",
          "sp, sp³, sp³",
        ],
        answerIndex: 1,
        hints: [
          "Count the number of electron domains around carbon in each molecule: 2 domains → sp, 3 domains → sp², 4 domains → sp³.",
        ],
        explanation:
          "Carbon in O=C=O has 2 electron domains → sp; carbon in H₂C=O has 3 electron domains → sp²; carbon in CH₃OH has 4 single bonds (4 electron domains) → sp³. Writing sp³, sp², sp reverses the order by mistakenly linking more bonds to higher hybridization indices instead of counting electron domains.",
      },
      {
        id: "s2-bonding-materials-m5-q21",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "ionic-metallic-bonding",
        question:
          "Which chemical formula correctly represents **ammonium phosphate**, formed from ammonium ions (`NH₄⁺`) and phosphate ions (`PO₄³⁻`)?",
        options: [
          "(NH₄)₃PO₄",
          "NH₄(PO₄)₃",
          "(NH₄)₂PO₄",
          "NH₄PO₄",
        ],
        answerIndex: 0,
        hints: [
          "Balance the total positive and negative ionic charges so the neutral formula unit sums to zero.",
          "Three NH₄⁺ ions (+3 total) are required to balance one PO₄³⁻ ion (−3).",
        ],
        explanation:
          "Each ammonium ion carries a 1+ charge and each phosphate ion carries a 3− charge, so three NH₄⁺ ions combine with one PO₄³⁻ ion to achieve electrical neutrality: **(NH₄)₃PO₄**. Writing NH₄(PO₄)₃ puts the subscript 3 on the wrong polyatomic ion, giving a net charge of 8−.",
      },
      {
        id: "s2-bonding-materials-m5-q22",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "ionic-metallic-bonding",
        question:
          "Which sequence arranges the ionic compounds **KCl**, **NaCl**, **NaF**, and **CaO** in order of **increasing** melting point?",
        options: [
          "KCl < NaCl < NaF < CaO",
          "CaO < NaF < NaCl < KCl",
          "NaF < NaCl < KCl < CaO",
          "KCl < NaF < NaCl < CaO",
        ],
        answerIndex: 0,
        hints: [
          "Compare ionic charges first: doubly charged ions (2+/2−) give dramatically stronger lattice attraction than singly charged ions (1+/1−).",
          "Among the three 1+/1− halides, smaller ionic radii produce shorter inter-ionic distances and higher melting points.",
        ],
        explanation:
          "CaO contains doubly charged Ca²⁺ and O²⁻ ions, giving by far the highest lattice enthalpy and melting point (2613 °C). Among the singly charged alkali halides, shrinking ionic radius increases electrostatic attraction from KCl at 770 °C to NaCl at 801 °C to NaF at 993 °C, giving KCl < NaCl < NaF < CaO. Reversing the halide order mistakes larger molar mass for stronger ionic bonding.",
      },
      {
        id: "s2-bonding-materials-m5-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "ionic-metallic-bonding",
        question:
          "How does the electrical conductivity of solid magnesium (`Mg(s)`) compare with that of solid magnesium chloride (`MgCl₂(s)`) and molten magnesium chloride (`MgCl₂(l)`)?",
        options: [
          "Mg(s) and MgCl₂(s) both conduct via free electrons; MgCl₂(l) does not conduct",
          "Mg(s) conducts via delocalized electrons; MgCl₂(s) is an insulator; MgCl₂(l) conducts via mobile ions",
          "Mg(s) conducts via mobile Mg²⁺ ions; MgCl₂(s) is an insulator; MgCl₂(l) conducts via free electrons",
          "None conducts in the solid state; both Mg(l) and MgCl₂(l) conduct only via mobile ions",
        ],
        answerIndex: 1,
        hints: [
          "Electrical conduction requires mobile charge carriers — identify what carries charge in a metal versus an ionic salt.",
          "Solid ionic lattices lock ions in fixed positions until melted or dissolved.",
        ],
        explanation:
          "Solid magnesium is a metallic conductor because its **delocalized valence electrons** move freely through the cation lattice. Solid MgCl₂ locks Mg²⁺ and Cl⁻ ions in fixed positions so it cannot conduct, whereas molten MgCl₂(l) conducts via **mobile ions**. Claiming that molten ionic salts conduct via free electrons is a common misconception.",
      },
      {
        id: "s2-bonding-materials-m5-q24",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "ionic-metallic-bonding",
        question:
          "When struck firmly with a hammer, a crystal of potassium bromide (`KBr`) shatters cleanly, whereas a bar of aluminium (`Al`) bends without breaking. What structural explanation accounts for this contrast?",
        options: [
          "KBr has weaker intermolecular forces between molecules, whereas Al has strong directional covalent bonds",
          "Shifting KBr lattice layers aligns like-charged ions that repel, whereas Al cations remain attracted to delocalized electrons as planes slide",
          "KBr contains discrete KBr molecules that separate on impact, whereas Al atoms share fixed electron pairs between neighbours",
          "Shifting KBr lattice layers breaks covalent K−Br bonds, whereas Al ions neutralize one another to prevent electrostatic repulsion",
        ],
        answerIndex: 1,
        hints: [
          "Think about what happens to alternating +/− charges when one plane of an ionic crystal shifts by half a unit cell.",
          "Compare that with non-directional metallic bonding between Al³⁺ cations and the surrounding electron sea.",
        ],
        explanation:
          "Displacing a layer of the ionic KBr crystal brings like-charged ions (K⁺ next to K⁺, Br⁻ next to Br⁻) adjacent, causing strong electrostatic repulsion that cleaves the crystal. In metallic aluminium, attraction between Al³⁺ cations and the delocalized electron sea is non-directional, so layers slide smoothly without fracturing the metal. Neither solid consists of discrete molecules or directional covalent bonds.",
      },
      {
        id: "s2-bonding-materials-m5-q25",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Which row correctly identifies the **electron domain geometry** and **molecular geometry** of oxygen difluoride (`OF₂`)?",
        options: [
          "Linear electron domain geometry; linear molecular geometry (180°)",
          "Trigonal planar electron domain geometry; bent molecular geometry (~117°)",
          "Tetrahedral electron domain geometry; bent molecular geometry (<109.5°)",
          "Tetrahedral electron domain geometry; trigonal pyramidal molecular geometry (~107°)",
        ],
        answerIndex: 2,
        hints: [
          "Count total valence electrons in OF₂: 6 + 2(7) = 20 e⁻, then draw its Lewis formula to find the lone pairs on oxygen.",
          "Oxygen has 2 bonding pairs and 2 lone pairs — 4 electron domains in total.",
        ],
        explanation:
          "In OF₂, oxygen forms two single O−F bonds and retains two lone pairs, giving **4 electron domains** and a **tetrahedral** electron domain geometry. Because two domains are lone pairs (whose stronger repulsion compresses the F−O−F angle below 109.5° to ~103°), the molecular geometry is **bent (V-shaped)**. Choosing trigonal planar forgets the second lone pair on oxygen.",
      },
      {
        id: "s2-bonding-materials-m5-q26",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Consider the carbon–carbon bonds in ethane (`H₃C−CH₃`), ethene (`H₂C=CH₂`), and ethyne (`HC≡CH`). Which statement correctly compares their bond length and bond strength?",
        options: [
          "Ethyne has the longest and weakest carbon–carbon bond because triple bonds repel nuclei apart",
          "Ethane has the shortest and strongest carbon–carbon bond because single bonds experience least repulsion",
          "Ethyne has the shortest and strongest carbon–carbon bond because greater shared electron density pulls the nuclei closer",
          "All three molecules have identical carbon–carbon bond lengths, but ethyne has a higher bond enthalpy",
        ],
        answerIndex: 2,
        hints: [
          "Compare the number of shared electron pairs between the two carbon nuclei: 1 (ethane), 2 (ethene), 3 (ethyne).",
          "Higher electron density between nuclei increases electrostatic attraction, pulling the nuclei closer together.",
        ],
        explanation:
          "Moving from single C−C to double C=C to triple C≡C places more shared electrons between the two carbon nuclei, increasing electrostatic attraction. Consequently, ethyne's triple bond is the **shortest** (120 pm vs 154 pm in ethane) and **strongest** (839 kJ mol⁻¹ vs 346 kJ mol⁻¹). Assuming more electrons push the nuclei farther apart reverses the actual trend.",
      },
      {
        id: "s2-bonding-materials-m5-q27",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "covalent-vsepr-imfs",
        question:
          "Why does buckminsterfullerene (`C₆₀`) sublime at a much lower temperature than diamond (`C`) and dissolve readily in non-polar solvents such as methylbenzene?",
        options: [
          "C₆₀ has weak ionic bonds between carbon ions that separate easily in non-polar solvents",
          "C₆₀ forms flat 2D covalent sheets held together by permanent dipole–dipole attractions",
          "C₆₀ contains weaker C−C covalent bonds than diamond because each carbon bonds to five others",
          "C₆₀ consists of discrete covalent molecules held together by weak London dispersion forces",
        ],
        answerIndex: 3,
        hints: [
          "Distinguish giant covalent networks (diamond, graphite) from molecular covalent solids (C₆₀).",
          "Subliming or dissolving C₆₀ overcomes forces BETWEEN C₆₀ cages, not the covalent bonds inside each cage.",
        ],
        explanation:
          "Unlike diamond's continuous 3D covalent network, C₆₀ consists of **discrete non-polar C₆₀ molecules** attracted to neighbouring cages only by **weak London dispersion forces**. Far less energy is needed to separate these molecules on heating, and non-polar solvents form comparable London dispersion interactions with the cages. Each carbon in C₆₀ is bonded to 3 other carbons, not 5.",
      },
      {
        id: "s2-bonding-materials-m5-q28",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "bonding-triangle-polymers",
        question:
          "Why are addition polymers such as poly(ethene) and poly(propene) chemically inert and non-biodegradable in landfills?",
        options: [
          "They are held together by giant ionic lattices that cannot be dissolved by rainwater",
          "They lose water during polymerization to form water-insoluble metallic cross-links",
          "Their alkene C=C double bonds repel water molecules and prevent bacterial attachment",
          "Their saturated backbones contain strong, non-polar C−C and C−H bonds that resist hydrolysis",
        ],
        answerIndex: 3,
        hints: [
          "During addition polymerization, the reactive C=C π bond opens to leave only saturated single bonds.",
          "Enzymes and water readily attack polar linkages, not strong non-polar alkane-like chains.",
        ],
        explanation:
          "Once alkene monomers open their C=C double bonds during addition polymerization, the resulting poly(alkene) backbone consists entirely of **strong, non-polar C−C and C−H single bonds**. Without polar functional groups for water or microbial enzymes to attack, addition plastics resist hydrolysis and persist in the environment. No water is eliminated during addition polymerization and no C=C double bonds remain in the saturated backbone.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 6: Expanded Octets, Formal Charge, Resonance, Hybridization & HL Synthesis
  // answerIndex sequence: [0, 2, 3, 1, 2, 1, 0, 3, 1, 3, 0, 2, 3, 1, 0, 2, 1, 3, 2, 0] -> [5,5,5,5]
  // ===========================================================================
  {
    id: "s2-bonding-materials-m6",
    title: "MCQ Paper 6",
    level: "HL",
    questions: [
      {
        id: "s2-bonding-materials-m6-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "What are the **molecular geometry** and **overall polarity** of xenon oxytetrafluoride (`XeOF₄`, where O and all four F atoms bond directly to central Xe)?",
        options: [
          "Square pyramidal and polar",
          "Trigonal bipyramidal and non-polar",
          "Square planar and non-polar",
          "Octahedral and non-polar",
        ],
        answerIndex: 0,
        hints: [
          "Count total valence electrons in XeOF₄: 8 (Xe) + 6 (O) + 4 × 7 (F) = 42 electrons.",
          "Bonding Xe to O and four F atoms and completing outer octets uses 40 e⁻, leaving 1 lone pair on Xe → 6 electron domains (5 BP, 1 LP).",
        ],
        explanation:
          "Central Xe in XeOF₄ has 5 bonding domains (one Xe=O plus four Xe−F) and 1 lone pair = 6 electron domains (octahedral electron domain geometry). Placing the single lone pair opposite the Xe=O bond leaves a **square pyramidal** molecular geometry whose asymmetric dipoles do not cancel (**polar**). Selecting trigonal bipyramidal forgets the lone pair on xenon.",
      },
      {
        id: "s2-bonding-materials-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "In xenon dioxydifluoride (`XeO₂F₂`), xenon forms two `Xe=O` double bonds, two `Xe−F` single bonds, and retains one lone pair. What are its **electron domain geometry** and **molecular geometry**?",
        options: [
          "Tetrahedral electron domain geometry · tetrahedral molecular geometry",
          "Octahedral electron domain geometry · square planar molecular geometry",
          "Trigonal bipyramidal electron domain geometry · seesaw molecular geometry",
          "Trigonal bipyramidal electron domain geometry · T-shaped molecular geometry",
        ],
        answerIndex: 2,
        hints: [
          "Each Xe=O double bond counts as ONE bonding domain, each Xe−F single bond counts as ONE, and the lone pair counts as ONE.",
          "Match 5 total electron domains (4 bonding domains : 1 lone pair) to its HL VSEPR shape.",
        ],
        explanation:
          "XeO₂F₂ has 4 bonding domains (two Xe=O + two Xe−F) and 1 lone pair = 5 electron domains, giving a **trigonal bipyramidal** electron domain geometry. Placing the lone pair in an equatorial position yields a **seesaw** molecular geometry. Counting double bonds as two domains each would falsely produce a 7-domain geometry.",
      },
      {
        id: "s2-bonding-materials-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "What are the **electron domain geometry**, **molecular geometry**, and **Cl−I−Cl bond angle** of the dichloroiodate(I) ion, `ICl₂⁻`?",
        options: [
          "Tetrahedral · bent · ~104.5°",
          "Linear · linear · 180°",
          "Trigonal planar · bent · ~117°",
          "Trigonal bipyramidal · linear · 180°",
        ],
        answerIndex: 3,
        hints: [
          "Count valence electrons in ICl₂⁻: 7 (I) + 2 × 7 (Cl) + 1 (negative charge) = 22 electrons.",
          "Two I−Cl bonds and 6 lone pairs on the two Cl atoms use 16 e⁻, leaving 3 lone pairs on central I → 5 electron domains (2 BP, 3 LP).",
        ],
        explanation:
          "Central iodine in ICl₂⁻ has 2 bonding pairs and 3 lone pairs (5 electron domains → trigonal bipyramidal electron domain geometry). All three lone pairs occupy the three equatorial sites at 120°, leaving the two chlorine atoms in opposite axial sites for a **linear (180°)** molecular geometry. Calling the electron domain geometry 'linear' confuses molecular shape with domain arrangement.",
      },
      {
        id: "s2-bonding-materials-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Iodine pentafluoride (`IF₅`) adopts a square pyramidal molecular geometry in which the `F_axial−I−F_equatorial` bond angle is approximately `82°` rather than `90°`. Why is this angle compressed below `90°`?",
        options: [
          "Iodine's axial F atom forms a triple bond that pulls the four equatorial fluorine atoms upward.",
          "Stronger lone pair–bonding pair repulsion from iodine's single lone pair pushes the four equatorial I−F bonds slightly toward the axial bond.",
          "Five bonding domains around iodine adopt a trigonal bipyramid whose ideal angle is naturally 82°.",
          "Intermolecular hydrogen bonds between neighbouring IF₅ molecules distort the axial iodine–fluorine bond inward.",
        ],
        answerIndex: 1,
        hints: [
          "Identify the 6 electron domains on iodine in IF₅: 5 bonding pairs and 1 lone pair.",
          "Recall how LP–BP repulsion compares with BP–BP repulsion in an octahedral domain framework.",
        ],
        explanation:
          "IF₅ has 6 electron domains (5 BP, 1 LP) in an octahedral arrangement. Because the lone pair opposite the axial F atom spreads wider than a bonding pair (LP–BP > BP–BP), it repels the four equatorial I−F bonding pairs slightly away from itself and toward the axial F, compressing the F_axial−I−F_equatorial angle from 90° to ~82°. Assuming IF₅ has only 5 domains overlooks the lone pair on iodine.",
      },
      {
        id: "s2-bonding-materials-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "What are the **electron domain geometry**, **molecular geometry**, and **polarity** of bromine trifluoride (`BrF₃`)?",
        options: [
          "Trigonal planar · trigonal planar · non-polar",
          "Tetrahedral · trigonal pyramidal · polar",
          "Trigonal bipyramidal · T-shaped · polar",
          "Trigonal bipyramidal · seesaw · polar",
        ],
        answerIndex: 2,
        hints: [
          "Count valence electrons in BrF₃: 7 (Br) + 3 × 7 (F) = 28 electrons.",
          "Three Br−F bonds and 9 lone pairs on the three F atoms use 24 e⁻, leaving 2 lone pairs on Br → 5 electron domains (3 BP, 2 LP).",
        ],
        explanation:
          "Bromine in BrF₃ has 3 bonding pairs and 2 lone pairs = 5 electron domains (trigonal bipyramidal electron domain geometry). Both lone pairs take equatorial sites, leaving a **T-shaped** molecular geometry (F−Br−F ≈ 86°) whose asymmetric Br−F dipoles do not cancel (**polar**). Selecting trigonal pyramidal forgets the second lone pair on bromine.",
      },
      {
        id: "s2-bonding-materials-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Both sulfur hexafluoride (`SF₆`) and sulfur tetrafluoride (`SF₄`) contain strongly polar `S−F` bonds, yet `SF₆` is completely **non-polar** while `SF₄` is **polar**. Why?",
        options: [
          "S−F bonds in SF₆ are shorter and purely covalent, whereas S−F bonds in SF₄ become ionic due to sulfur's lone pair.",
          "SF₆ has a symmetric octahedral geometry (6 BP, 0 LP) where all six dipoles cancel, whereas SF₄ has an asymmetric seesaw shape (4 BP, 1 LP).",
          "SF₆ forms a giant 3D covalent network with no discrete dipole, whereas SF₄ consists of discrete covalent molecules.",
          "Fluorine atoms in SF₄ carry different partial charges, whereas all six fluorines in SF₆ carry zero partial charge.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the electron domains on sulfur in SF₆ (6 BP, 0 LP) versus SF₄ (4 BP, 1 LP).",
          "Check whether the 3D vector sum of all polar S−F bond dipoles equals zero in each geometry.",
        ],
        explanation:
          "Every S−F bond is strongly polar (Δχ = 1.4), so both molecules contain polar bonds. In symmetric octahedral SF₆ (6 BP, 0 LP), each S−F dipole is cancelled by an equal opposite S−F dipole at 180°, giving zero net dipole. In SF₄ (4 BP, 1 LP), the equatorial lone pair creates an asymmetric seesaw geometry whose dipoles do not cancel. Thinking SF₆ has non-polar S−F bonds confuses bond polarity with molecular polarity.",
      },
      {
        id: "s2-bonding-materials-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "The tetrahedral perchlorate ion (`ClO₄⁻`, 32 valence electrons) can be drawn with different numbers of `Cl=O` double bonds by expanding chlorine's valence shell. Which bonding arrangement around chlorine gives the **most preferred** Lewis structure according to formal charge minimization?",
        options: [
          "Three `Cl=O` double bonds and one `Cl−O` single bond (FC: Cl = 0, three `=O` = 0, one `−O` = −1).",
          "Four `Cl−O` single bonds obeying the strict octet rule (FC: Cl = +3, four `−O` = −1).",
          "Four `Cl=O` double bonds around chlorine (FC: Cl = −1, four `=O` = 0).",
          "Two `Cl=O` double bonds and two `Cl−O` single bonds (FC: Cl = +1, two `=O` = 0, two `−O` = −1).",
        ],
        answerIndex: 0,
        hints: [
          "Chlorine (Period 3, Group 17) has V = 7 valence electrons and N = 0 lone pairs in all four structures of ClO₄⁻.",
          "Find which structure minimizes |FC| on all atoms while placing the single −1 formal charge on the more electronegative oxygen atom (χ_O = 3.4 > χ_Cl = 3.2).",
        ],
        explanation:
          "With three Cl=O double bonds and one Cl−O single bond (7 bonds to Cl), Cl has FC = 7 − 0 − 7 = 0, each `=O` has FC = 6 − 4 − 2 = 0, and the single `−O` has FC = 6 − 6 − 1 = −1 (sum = −1 ✓), placing the sole negative formal charge on the more electronegative oxygen atom. Drawing four Cl=O double bonds puts −1 on less electronegative Cl, while strict-octet four single bonds forces a huge +3 formal charge on Cl.",
      },
      {
        id: "s2-bonding-materials-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "In one valid octet resonance contributor of the nitrate ion (`NO₃⁻`), nitrogen forms **one `N=O` double bond** and **two `N−O` single bonds** with zero lone pairs on nitrogen. What are the formal charges on N, the doubly bonded O, and each singly bonded O respectively?",
        options: [
          "N = 0 · `=O` = 0 · each `−O` = −1",
          "N = +1 · `=O` = −1 · each `−O` = −1",
          "N = +5 · `=O` = −2 · each `−O` = −2",
          "N = +1 · `=O` = 0 · each `−O` = −1",
        ],
        answerIndex: 3,
        hints: [
          "Use {{FC = V - N - (1/2)B}} with V = 5 for N and V = 6 for O.",
          "Verify that the sum of all four formal charges equals the overall −1 charge of NO₃⁻.",
        ],
        explanation:
          "For N: FC = 5 − 0 − 4 = +1. For the doubly bonded O (2 lone pairs, 2 bonds): FC = 6 − 4 − 2 = 0. For each singly bonded O (3 lone pairs, 1 bond): FC = 6 − 6 − 1 = −1. Sum check: +1 + 0 − 1 − 1 = −1 ✓. Writing +5 and −2 confuses oxidation states with formal charges.",
      },
      {
        id: "s2-bonding-materials-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "For the phosphate ion (`PO₄³⁻`), compare the strict-octet Lewis structure (four `P−O` single bonds) with the expanded-octet structure (one `P=O` double bond and three `P−O` single bonds). How does the formal charge on **phosphorus** change?",
        options: [
          "It changes from +2 in the strict-octet structure to +1 in the expanded-octet structure.",
          "It changes from +1 in the strict-octet structure to 0 in the expanded-octet structure.",
          "It changes from +5 in the strict-octet structure to +3 in the expanded-octet structure.",
          "It stays 0 in both structures because phosphorus is in Group 15.",
        ],
        answerIndex: 1,
        hints: [
          "Phosphorus has V = 5 valence electrons and N = 0 lone pairs in both structures of PO₄³⁻.",
          "Count covalent bonds, ½B, attached to P: 4 bonds in the strict-octet structure versus 5 bonds in the expanded-octet structure.",
        ],
        explanation:
          "In the strict-octet structure (4 single P−O bonds), P has FC = 5 − 0 − 4 = +1 (and all four O atoms carry −1). Expanding the octet to one P=O double bond and three P−O single bonds gives P 5 bonds → FC = 5 − 0 − 5 = 0 (with `=O` at 0 and three `−O` at −1, sum = −3 ✓), minimizing formal charges. Answering +2 → +1 mistakenly uses sulfur's V = 6 instead of phosphorus's V = 5.",
      },
      {
        id: "s2-bonding-materials-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Which statement accurately describes the true bonding in the carbonate ion (`CO₃²⁻`)?",
        options: [
          "One C=O double bond is permanently shorter than the two C−O single bonds, rotating randomly in solution.",
          "The ion rapidly oscillates back and forth among three distinct Lewis structures faster than bonds can vibrate.",
          "Carbon forms three independent C=O double bonds by expanding its valence shell to twelve electrons.",
          "It exists permanently as a single resonance hybrid with delocalized π electrons and three identical C–O bonds of bond order 1.33.",
        ],
        answerIndex: 3,
        hints: [
          "Recall that resonance contributors are drawn on paper to represent a single actual delocalized structure, not a dynamic equilibrium.",
          "Remember that Period 2 carbon cannot expand its octet beyond 8 electrons.",
        ],
        explanation:
          "CO₃²⁻ exists permanently as a single lower-energy resonance hybrid in which 4 bonding pairs are delocalized equally across all 3 equivalent C–O positions, yielding three identical bonds of bond order 4/3 = 1.33. Saying the ion flips rapidly between single and double bonds is a classic resonance misconception, while three C=O double bonds violates Period 2 carbon's octet limit.",
      },
      {
        id: "s2-bonding-materials-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Stratospheric nitrogen monoxide radicals (`NO•`) destroy ozone via two steps:\n1. `NO• + O₃ → NO₂• + O₂`\n2. `NO₂• + O• → NO• + O₂`\n\nWhat are the **net overall equation** and the kinetic role of **`NO₂•`**?",
        options: [
          "Net: `O₃ + O• → 2 O₂` · `NO₂•` is a reaction intermediate",
          "Net: `O₃ + O• → 2 O₂` · `NO₂•` is the regenerated catalyst",
          "Net: `NO• + O₃ + O• → NO₂• + 2 O₂` · `NO₂•` is a final product",
          "Net: `2 O₃ → 3 O₂` · `NO₂•` is an unreactive spectator species",
        ],
        answerIndex: 0,
        hints: [
          "Add Step 1 and Step 2 together and cancel every species that appears on both sides of the arrow.",
          "Distinguish a catalyst (consumed first, regenerated later) from a reaction intermediate (produced first, consumed later).",
        ],
        explanation:
          "Summing both steps cancels NO• and NO₂• to give the net equation `O₃ + O• → 2 O₂`. Here `NO•` is the catalyst (consumed in Step 1, regenerated in Step 2), while `NO₂•` is formed in Step 1 and immediately consumed in Step 2 — making `NO₂•` a **reaction intermediate**. Confusing the catalyst (`NO•`) with the intermediate (`NO₂•`) is a frequent HL paper error.",
      },
      {
        id: "s2-bonding-materials-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "In the stratosphere, `O₂` (bond order 2.0, 498 kJ mol⁻¹) is photodissociated by UV wavelengths shorter than `242 nm`, whereas `O₃` (bond order 1.5, ~364 kJ mol⁻¹) is photodissociated by UV wavelengths shorter than `330 nm`. Which wavelength of radiation has enough energy to dissociate **`O₃` without dissociating `O₂`**?",
        options: ["190 nm", "230 nm", "290 nm", "420 nm"],
        answerIndex: 2,
        hints: [
          "Remember that photon energy {{E = hc / λ}} is INVERSELY proportional to wavelength: shorter λ = higher energy, longer λ = lower energy.",
          "Find a wavelength that is LONGER than 242 nm (too weak to break O₂) yet SHORTER than 330 nm (energetic enough to break O₃).",
        ],
        explanation:
          "Because photon energy scales as 1/λ, radiation must have λ > 242 nm to avoid breaking O₂ and λ < 330 nm to provide at least ~364 kJ mol⁻¹ to dissociate O₃. Only 290 nm (a UV-B wavelength) lies in the 242–330 nm window. Both 190 nm and 230 nm are energetic enough to dissociate both O₂ and O₃, while 420 nm visible light cannot dissociate either.",
      },
      {
        id: "s2-bonding-materials-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "In a Kekulé structure of benzene (`C₆H₆`), how many **sigma (σ)** bonds and **pi (π)** bonds are present in one molecule?",
        options: [
          "6 σ bonds and 3 π bonds",
          "11 σ bonds and 3 π bonds",
          "12 σ bonds and 6 π bonds",
          "12 σ bonds and 3 π bonds",
        ],
        answerIndex: 3,
        hints: [
          "Remember that every carbon in C₆H₆ is bonded to TWO ring carbons AND ONE hydrogen atom.",
          "Careful: the shortcut (atoms − 1) works ONLY for acyclic chains; closing a single ring adds +1 σ bond!",
        ],
        explanation:
          "Benzene (`C₆H₆`) has 6 C−C σ bonds forming the hexagonal ring plus 6 C−H σ bonds = 12 σ bonds, along with 3 π bonds (6 delocalized π electrons across the ring). Answering 11 σ wrongly applies the acyclic (atoms − 1) rule to a cyclic ring, while 6 σ omits all six C−H bonds and 6 π counts π electrons instead of π bonds.",
      },
      {
        id: "s2-bonding-materials-m6-q14",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "State",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "How many **unhybridized `2p` orbitals** remain available for sideways π overlap on a carbon atom that is `sp³`, `sp²`, and `sp` hybridized respectively?",
        options: [
          "3, 2, and 1",
          "0, 1, and 2",
          "1, 2, and 3",
          "0, 2, and 1",
        ],
        answerIndex: 1,
        hints: [
          "A carbon valence shell starts with one 2s orbital and three 2p orbitals (3 total p orbitals).",
          "Subtract the number of 2p orbitals mixed into the hybrids (3 for sp³, 2 for sp², 1 for sp) from 3.",
        ],
        explanation:
          "Carbon has three 2p orbitals in total: sp³ mixes all three (leaving 0 unhybridized p orbitals → 0 π bonds); sp² mixes two (leaving 1 unhybridized p orbital → 1 π bond); sp mixes one (leaving 2 perpendicular unhybridized p orbitals → 2 π bonds). Answering 3, 2, 1 counts the p orbitals USED in hybridization rather than those REMAINING unhybridized.",
      },
      {
        id: "s2-bonding-materials-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "What is the hybridization of the **oxygen** atom in methanal (`H₂C=O`) and in methanol (`CH₃−O−H`) respectively?",
        options: [
          "sp² in methanal and sp³ in methanol",
          "sp in methanal and sp² in methanol",
          "sp³ in methanal and sp³ in methanol",
          "sp² in methanal and sp² in methanol",
        ],
        answerIndex: 0,
        hints: [
          "Count TOTAL electron domains on oxygen (bonding domains PLUS its two lone pairs) in each molecule!",
          "In H₂C=O, oxygen has 1 double-bond domain + 2 lone pairs; in CH₃−O−H, oxygen has 2 single-bond domains + 2 lone pairs.",
        ],
        explanation:
          "In methanal (`H₂C=O`), oxygen has 1 bonding domain (the C=O double bond) + 2 lone pairs = 3 electron domains → **sp²** (leaving 1 unhybridized 2p orbital to form the C=O π bond). In methanol (`CH₃−O−H`), oxygen has 2 bonding domains + 2 lone pairs = 4 electron domains → **sp³**. Answering sp and sp² forgets to include oxygen's two lone pairs as electron domains.",
      },
      {
        id: "s2-bonding-materials-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Describe",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Which orbital overlaps form the `C−H` bonds and the `C≡C` triple bond in a molecule of ethyne (`H−C≡C−H`)?",
        options: [
          "C−H: `sp²–1s` σ · C≡C: one `sp²–sp²` σ and two `2p–2p` π bonds",
          "C−H: `sp–1s` σ · C≡C: two `sp–sp` σ bonds and one `2p–2p` π bond",
          "C−H: `sp–1s` σ · C≡C: one `sp–sp` σ bond and two perpendicular `2p–2p` π bonds",
          "C−H: `2p–1s` π · C≡C: three `sp–sp` head-on σ bonds along the axis",
        ],
        answerIndex: 2,
        hints: [
          "Each carbon in linear H−C≡C−H has 2 electron domains, so both carbons are sp hybridized.",
          "A triple bond ALWAYS consists of 1 head-on σ bond plus 2 sideways π bonds from unhybridized 2p orbitals.",
        ],
        explanation:
          "Each carbon in ethyne has 2 electron domains → sp hybridization (180°). One sp orbital overlaps head-on with H 1s to form each C−H σ bond; the second sp orbital overlaps head-on with the other carbon's sp orbital to form 1 C−C σ bond, while the two remaining perpendicular unhybridized 2p orbitals on each carbon overlap sideways to form 2 π bonds. A multiple bond can never contain more than one σ bond.",
      },
      {
        id: "s2-bonding-materials-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Which molecule contains `sp²`-hybridized carbon atoms with ~`120°` bond angles AND exhibits restricted rotation around its carbon–carbon bond due to sideways `2p–2p` π overlap?",
        options: [
          "1,2-Dichloroethane (`CH₂Cl−CH₂Cl`)",
          "1,2-Dichloroethene (`CHCl=CHCl`)",
          "Dichloroethyne (`Cl−C≡C−Cl`)",
          "Tetrachloromethane (`CCl₄`)",
        ],
        answerIndex: 1,
        hints: [
          "Look for a C=C double bond where each carbon has 3 electron domains (sp², ~120°) and 1 π bond blocking rotation.",
          "Check why linear C≡C (sp, 180°) and single-bonded C−C (sp³, 109.5°) do not satisfy both conditions.",
        ],
        explanation:
          "In 1,2-dichloroethene (`CHCl=CHCl`), each carbon has 3 electron domains → sp² hybridization (~120°), and the C=C π bond from sideways 2p–2p overlap restricts rotation at room temperature (giving distinct cis/trans or E/Z isomers). 1,2-Dichloroethane has free rotation around its C−C σ bond (sp³), while dichloroethyne is sp-hybridized and linear (180°).",
      },
      {
        id: "s2-bonding-materials-m6-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "bonding-triangle-polymers",
        question:
          "Why are natural polymers such as starch (polysaccharide) and proteins (polypeptides) readily broken down by enzymes and water, whereas synthetic poly(propene) persists unchanged in soil for centuries?",
        options: [
          "Starch and proteins have much lower molar masses than poly(propene), allowing them to evaporate rapidly.",
          "Poly(propene) contains ionic cross-links along its backbone that repel polar water molecules.",
          "Starch and proteins are held together solely by intermolecular hydrogen bonds rather than covalent bonds.",
          "Starch and proteins contain polar glycosidic (`−O−`) and amide (`−CONH−`) linkages that undergo hydrolysis, unlike poly(propene)'s inert non-polar `C−C` backbone.",
        ],
        answerIndex: 3,
        hints: [
          "Contrast the bond polarity of condensation linkages (glycosidic −O−, amide −CONH−, ester −COO−) with the C−C / C−H σ-backbone of addition poly(alkenes).",
          "Recall which chemical reaction reverses condensation polymerization by adding H₂O across polar linkages.",
        ],
        explanation:
          "Polysaccharides and polypeptides are biological condensation polymers whose polar glycosidic (`−O−`) and amide (`−CONH−`) linkages provide reactive sites for enzymatic or acid/base hydrolysis (+H₂O) back to monomers. Poly(propene) is an addition polymer built on strong, non-polar C−C and C−H σ bonds that resist hydrolysis and enzymatic attack. Claiming proteins lack covalent backbone bonds confuses primary peptide bonds with secondary H-bonding.",
      },
      {
        id: "s2-bonding-materials-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bonding-triangle-polymers",
        question:
          "Using Pauling electronegativities `P = 2.2`, `Cl = 3.2`, `Al = 1.6`, `O = 3.4`, `Cu = 1.9`, and `Zn = 1.6`, which binary substance sits directly on the approximate ionic / polar-covalent boundary ({{Δχ = 1.8}}) of the Van Arkel–Ketelaar bonding triangle?",
        options: [
          "Phosphorus trichloride (`PCl₃`)",
          "Brass (`CuZn`)",
          "Aluminium oxide (`Al₂O₃`)",
          "Aluminium chloride (`AlCl₃`)",
        ],
        answerIndex: 2,
        hints: [
          "Calculate {{Δχ = |χ_A - χ_B|}} for each substance without multiplying by formula subscripts.",
          "Compare each Δχ value directly with 1.8.",
        ],
        explanation:
          "Computing Δχ for each pair: PCl₃ = |3.2 − 2.2| = 1.0 (polar covalent); CuZn = |1.9 − 1.6| = 0.3 (metallic); AlCl₃ = |3.2 − 1.6| = 1.6 (polar covalent); Al₂O₃ = |3.4 − 1.6| = 1.8 with χ_avg = 2.50, placing Al₂O₃ right on the ionic / polar-covalent boundary (consistent with its amphoteric, high-melting intermediate character). Multiplying by subscripts in Al₂O₃ would yield a nonsensical Δχ.",
      },
      {
        id: "s2-bonding-materials-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "expanded-octets-hybridization-hl",
        question:
          "Which organic molecule contains **only `sp²`-hybridized** carbon atoms?",
        options: [
          "Buta-1,3-diene (`CH₂=CH−CH=CH₂`)",
          "Propene (`CH₃−CH=CH₂`)",
          "Propenenitrile (`CH₂=CH−C≡N`)",
          "Ethanoic acid (`CH₃−COOH`)",
        ],
        answerIndex: 0,
        hints: [
          "Count electron domains around EVERY carbon atom in each molecule — remember sp² requires exactly 3 electron domains on every carbon.",
          "Eliminate any molecule containing a −CH₃ group (sp³, 4 domains) or a −C≡N group (sp, 2 domains).",
        ],
        explanation:
          "In buta-1,3-diene (`CH₂=CH−CH=CH₂`), all four carbon atoms form 1 double bond and 2 single bonds (3 electron domains each → all four carbons are sp² hybridized!). Propene and ethanoic acid both contain an sp³ methyl carbon (`−CH₃`), while propenenitrile contains an sp nitrile carbon (`−C≡N`).",
      },
    ],
  },
];
