import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // MCQ PAPER 1 — SL CORE MECHANISMS (R3.3 & R3.4 Core)
  // ===========================================================================
  {
    id: "r3-2-organic-mechanisms-m1",
    title: "MCQ Paper 1: Free-Radical Substitution & Core Mechanisms [SL]",
    level: "SL",
    questions: [
      {
        id: "r3-2-organic-mechanisms-m1-q01",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "free-radical-substitution",
        strategy: "Bond polarity and bond strength in alkanes",
        question:
          "Why are alkanes generally unreactive toward aqueous acids, alkalis, and nucleophiles at room temperature?",
        options: [
          "They contain delocalized π electrons that repel incoming polar reagents.",
          "Their C−H bonds are ionic and dissolve only in non-polar hydrocarbon solvents.",
          "Their C−C and C−H σ bonds are strong and essentially non-polar with no π bonds.",
          "Their carbon atoms have incomplete octets and cannot accept additional electrons.",
        ],
        answerIndex: 2,
        hints: [
          "Check the electronegativity difference between carbon (2.6) and hydrogen (2.2) and the bond enthalpies of C−C and C−H.",
          "Without a polar δ⁺ carbon or an exposed π electron cloud, ionic reagents have no point of attack.",
        ],
        explanation:
          "Alkanes contain only strong σ bonds (C−C ≈ 346 kJ mol⁻¹, C−H ≈ 414 kJ mol⁻¹) with negligible bond polarity and no π electron cloud, so nucleophiles and electrophiles cannot attack them. Delocalized π electrons describe benzene rather than alkanes, and alkane carbons already have full octets.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q02",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "free-radical-substitution",
        strategy: "Homolytic vs heterolytic cleavage definitions",
        question:
          "Which statement correctly describes homolytic fission of a covalent Cl−Cl bond under ultraviolet light?",
        options: [
          "Each chlorine atom receives one shared electron, forming two neutral Cl• free radicals.",
          "One chlorine atom receives both shared electrons, forming a Cl⁺ cation and a Cl⁻ anion.",
          "Both shared electrons are ejected completely, leaving two positively charged Cl⁺ ions.",
          "One chlorine atom loses a core electron, forming a negatively charged radical ion Cl₂⁻.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the Greek root 'homo' (same): both atoms leave with the exact same share of the bonding pair.",
        ],
        explanation:
          "Homolytic fission splits the bonding pair evenly (1 electron to each atom, drawn with fish-hook half-arrows), creating two electrically neutral Cl• radicals. Unequal splitting of both electrons onto one atom is heterolytic fission.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q03",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "free-radical-substitution",
        strategy: "Compare bond enthalpies in initiation",
        question:
          "In the photochemical chlorination of methane (CH₄ + Cl₂ → CH₃Cl + HCl), why does UV light cleave the Cl−Cl bond rather than a C−H bond in the initiation step?",
        options: [
          "The Cl−Cl bond is more polar than the C−H bond, so photons interact with its dipole.",
          "Methane molecules are transparent because carbon atoms cannot absorb any UV photons.",
          "Chlorine atoms are heavier, so their bonds always vibrate faster than C−H bonds.",
          "The Cl−Cl bond enthalpy (242 kJ mol⁻¹) is much lower than the C−H bond enthalpy (414 kJ mol⁻¹).",
        ],
        answerIndex: 3,
        hints: [
          "Compare the average bond enthalpies of Cl−Cl and C−H.",
          "Initiation occurs at the weakest covalent bond in the reaction mixture.",
        ],
        explanation:
          "The Cl−Cl bond (242 kJ mol⁻¹) is significantly weaker than the C−H bond (414 kJ mol⁻¹), so lower-energy UV photons easily supply enough energy for homolytic cleavage of Cl₂. Cl−Cl is completely non-polar, ruling out dipole interaction.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q04",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "free-radical-substitution",
        strategy: "Propagation steps never form H•",
        question:
          "Which pair of equations represents the two propagation steps in the free-radical bromination of ethane (C₂H₆) to bromoethane (C₂H₅Br)?",
        options: [
          "C₂H₆ + Br• → C₂H₅Br + H•   and   H• + Br₂ → HBr + Br•",
          "C₂H₆ + Br• → •C₂H₅ + HBr   and   •C₂H₅ + Br₂ → C₂H₅Br + Br•",
          "Br₂ → 2 Br•   and   •C₂H₅ + Br• → C₂H₅Br",
          "C₂H₆ + Br₂ → •C₂H₅ + HBr + Br•   and   •C₂H₅ + Br• → C₂H₅Br",
        ],
        answerIndex: 1,
        hints: [
          "In every propagation step, exactly one radical reacts on the left and one radical is produced on the right (1 → 1).",
          "Check whether H• is ever formed in alkane halogenation — remember hydrogen abstraction makes HBr + an alkyl radical.",
        ],
        explanation:
          "Br• first abstracts a hydrogen atom from ethane to produce •C₂H₅ + HBr (avoiding formation of the high-energy H• radical); •C₂H₅ then reacts with Br₂ to yield C₂H₅Br and regenerate Br•. Equations containing Br₂ → 2Br• or •C₂H₅ + Br• → C₂H₅Br are initiation and termination steps.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q05",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "free-radical-substitution",
        strategy: "Trace alkane dimer proves alkyl radical termination",
        question:
          "Analysis of the product mixture from the UV chlorination of ethane (C₂H₆) reveals a small trace of butane (C₄H₁₀). Which elementary step accounts for the formation of butane?",
        options: [
          "Termination step: •C₂H₅ + •C₂H₅ → C₄H₁₀",
          "Propagation step: C₂H₆ + •C₂H₅ → C₄H₁₀ + H•",
          "Initiation step: 2 C₂H₆ → C₄H₁₀ + H₂",
          "Nucleophilic substitution: C₂H₅Cl + C₂H₆ → C₄H₁₀ + HCl",
        ],
        answerIndex: 0,
        hints: [
          "Count the carbon atoms: 2 + 2 = 4 carbons.",
          "Which stage of free-radical substitution joins two radicals into a single non-radical molecule (2 → 0)?",
        ],
        explanation:
          "Two ethyl radicals (•C₂H₅) colliding and sharing their unpaired electrons form butane (C₄H₁₀) in a termination step (2 radicals → 0 radicals). Observing trace butane is classic experimental evidence that ethyl radicals are intermediates in the chain.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q06",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "free-radical-substitution",
        strategy: "Control mono- vs poly-substitution using reactant excess",
        question:
          "How should the mole ratio of methane to chlorine be adjusted to maximize the yield of chloromethane (CH₃Cl) and minimize further substitution to CH₂Cl₂, CHCl₃, and CCl₄?",
        options: [
          "Use a large excess of chlorine gas with high-intensity UV radiation.",
          "Use an exact 1 : 4 molar ratio of methane to chlorine under reflux.",
          "Use a large excess of methane relative to chlorine under UV light.",
          "Add aqueous sodium hydroxide to neutralize all chlorine radicals.",
        ],
        answerIndex: 2,
        hints: [
          "Further substitution happens when Cl• collides with CH₃Cl instead of unreacted CH₄.",
          "How can you make Cl• far more likely to collide with CH₄ than with CH₃Cl?",
        ],
        explanation:
          "A large excess of methane ensures that Cl• radicals are overwhelmingly more likely to collide with unreacted CH₄ molecules than with newly formed CH₃Cl molecules, suppressing multi-substitution. Excess Cl₂ instead drives complete chlorination toward CCl₄.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q07",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "free-radical-substitution",
        strategy: "Bromine test: dark vs UV light",
        question:
          "Two unlabelled test tubes contain liquid cyclohexane (C₆H₁₂) and liquid cyclohexene (C₆H₁₀). Bromine dissolved in an organic solvent is added to both tubes in complete darkness. What is observed?",
        options: [
          "Both tubes rapidly turn from orange-brown to colourless with evolution of HBr gas.",
          "Cyclohexene rapidly decolourizes the bromine; cyclohexane remains orange-brown.",
          "Cyclohexane rapidly decolourizes the bromine; cyclohexene remains orange-brown.",
          "Neither tube shows any colour change until both are exposed to ultraviolet light.",
        ],
        answerIndex: 1,
        hints: [
          "Does electrophilic addition of Br₂ to a C=C double bond require UV light?",
          "What happens to an alkane + Br₂ when there is NO UV light?",
        ],
        explanation:
          "Cyclohexene contains a reactive C=C π bond that undergoes rapid electrophilic addition with Br₂ in the dark, immediately decolourizing the orange-brown solution. Cyclohexane is a saturated cycloalkane and cannot undergo free-radical substitution without UV light.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q08",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Full curly arrow tracks an electron pair",
        question:
          "In an organic reaction mechanism, what does a double-headed (full) curly arrow specifically represent?",
        options: [
          "The movement of a single unpaired electron during homolytic bond fission.",
          "The movement of a positively charged proton from an acid to a base.",
          "The transfer of thermal energy from an exothermic bond formation step.",
          "The movement of a pair of electrons from an electron-rich site to an electron-poor site.",
        ],
        answerIndex: 3,
        hints: [
          "Compare a fish-hook half-arrow (1 electron) with a full double-headed curly arrow (2 electrons).",
        ],
        explanation:
          "A full double-headed curly arrow represents the movement of a pair of electrons, starting at a lone pair, negative charge, or covalent bond and pointing toward an electron-deficient atom. Single-electron movement uses a single-headed fish-hook arrow.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q09",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Classify nucleophiles by lone pair availability",
        question:
          "Which list contains ONLY species that act as nucleophiles?",
        options: [
          "OH⁻, CN⁻, NH₃, H₂O",
          "H⁺, NO₂⁺, BF₃, AlCl₃",
          "OH⁻, Cl•, H⁺, NH₃",
          "Br₂, CH₃⁺, CN⁻, H₂O",
        ],
        answerIndex: 0,
        hints: [
          "A nucleophile must possess a non-bonding lone pair of electrons that it can donate to form a covalent bond.",
          "Eliminate any list containing positively charged cations (H⁺, NO₂⁺, CH₃⁺) or free radicals (Cl•).",
        ],
        explanation:
          "OH⁻, CN⁻, NH₃, and H₂O all possess available lone pairs of electrons and are electron-rich nucleophiles (electron-pair donors). H⁺, NO₂⁺, BF₃, AlCl₃, Br₂, and CH₃⁺ are electrophiles, while Cl• is a free radical.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q10",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Identify electrophiles as electron-pair acceptors",
        question:
          "Which species acts as an electrophile when reacting with an alkene?",
        options: [
          "Hydroxide ion (OH⁻) donating a lone pair from oxygen.",
          "Cyanide ion (CN⁻) donating a lone pair from carbon.",
          "Hydrogen bromide (Hδ⁺−Brδ⁻) accepting π electrons at Hδ⁺.",
          "Ammonia (NH₃) donating a lone pair from nitrogen.",
        ],
        answerIndex: 2,
        hints: [
          "An electrophile is electron-deficient ('electron-loving') and accepts an electron pair from the alkene's π bond.",
          "Which molecule has an electron-deficient δ⁺ atom ready to accept electrons?",
        ],
        explanation:
          "Because Br is more electronegative than H, the H atom in H−Br carries a partial positive charge (Hδ⁺) and acts as an electrophile, accepting the π electron pair from the alkene. OH⁻, CN⁻, and NH₃ are all electron-rich nucleophiles.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q11",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "State",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Hydrolysis of halogenoalkanes to alcohols",
        question:
          "When 1-bromopropane (CH₃CH₂CH₂Br) is warmed under reflux with aqueous sodium hydroxide, what is the organic product and the type of reaction?",
        options: [
          "Propene via electrophilic elimination of hydrogen bromide.",
          "Propan-1-ol via nucleophilic substitution of bromide by hydroxide.",
          "Propanal via free-radical oxidation of the primary carbon.",
          "1,2-dibromopropane via electrophilic addition across the chain.",
        ],
        answerIndex: 1,
        hints: [
          "What role does aqueous OH⁻ play toward the polar Cδ⁺−Brδ⁻ carbon?",
          "Replacing −Br with −OH converts a halogenoalkane into which homologous series?",
        ],
        explanation:
          "Aqueous OH⁻ acts as a nucleophile, attacking the electrophilic Cδ⁺ atom of 1-bromopropane and displacing Br⁻ to form propan-1-ol (CH₃CH₂CH₂OH) via nucleophilic substitution.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q12",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "State",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Industrial catalytic hydration of ethene",
        question:
          "Which set of reagents and conditions is used industrially to convert ethene into ethanol in a single step?",
        options: [
          "Steam (H₂O(g)), H₃PO₄ catalyst, 300 °C, and 60–70 atm pressure.",
          "Hydrogen gas (H₂), finely divided Ni catalyst, and 150 °C.",
          "Aqueous sodium hydroxide (NaOH(aq)), warmed under reflux.",
          "Acidified potassium dichromate (K₂Cr₂O₇/H⁺), heated under reflux.",
        ],
        answerIndex: 0,
        hints: [
          "Converting C₂H₄ to C₂H₅OH adds the elements of H₂O across the C=C double bond.",
          "Recall the industrial acid catalyst and temperature/pressure conditions for hydration.",
        ],
        explanation:
          "Industrial hydration of ethene adds steam (H₂O(g)) across the C=C bond over a solid phosphoric(V) acid (H₃PO₄) catalyst at 300 °C and 60–70 atm. H₂/Ni gives ethane (hydrogenation), while NaOH(aq) hydrolyses halogenoalkanes rather than alkenes.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q13",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Induced dipole mechanism of Br₂ with alkenes",
        question:
          "Why does non-polar bromine (Br₂) react readily with ethene (CH₂=CH₂) at room temperature in the dark?",
        options: [
          "Room-temperature collisions supply enough kinetic energy to cleave Br−Br homolytically.",
          "Ethene donates a proton to Br₂, creating HBr and an anionic alkene intermediate.",
          "Water present in the air converts Br₂ into free bromine radicals before collision.",
          "Ethene's high π electron density induces a temporary Brδ⁺−Brδ⁻ dipole in approaching Br₂.",
        ],
        answerIndex: 3,
        hints: [
          "What happens to the electron cloud of Br₂ as it approaches the electron-rich π bond of ethene?",
          "Does the reaction proceed via radicals or via an electrophile?",
        ],
        explanation:
          "As Br₂ approaches the electron-rich π cloud of ethene, electron–electron repulsion pushes electrons toward the farther Br atom, inducing a temporary Brδ⁺−Brδ⁻ dipole. The nearer Brδ⁺ then accepts the π electron pair as an electrophile.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q14",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Hydrogenation of alkenes",
        question:
          "But-2-ene (CH₃CH=CHCH₃) is passed with excess hydrogen gas over a nickel catalyst at 150 °C. Which statement about this reaction is correct?",
        options: [
          "It is a nucleophilic substitution producing butan-2-ol.",
          "It is an addition reaction producing saturated butane with 100% atom economy.",
          "It is a free-radical substitution producing 2-methylpropane and H₂.",
          "It is an elimination reaction producing but-1-yne and water.",
        ],
        answerIndex: 1,
        hints: [
          "How many products are formed when H₂ adds across the C=C bond of but-2-ene?",
          "Recall that every atom in the reactants ends up in the single alkane product.",
        ],
        explanation:
          "Hydrogenation adds H₂ across the C=C π bond of but-2-ene over a Ni catalyst at 150 °C to produce a single product, butane (C₄H₁₀). Because there are no byproducts, the atom economy is 100%.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q15",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "free-radical-substitution",
        strategy: "Counting constitutional mono-substituted isomers in radical halogenation",
        question:
          "How many distinct structural isomers of monochloropentane (C₅H₁₁Cl) can be formed when pentane (CH₃CH₂CH₂CH₂CH₃) reacts with chlorine under UV light?",
        options: [
          "1 structural isomer",
          "2 structural isomers",
          "3 structural isomers",
          "5 structural isomers",
        ],
        answerIndex: 2,
        hints: [
          "Check the symmetry of the 5-carbon straight chain: C1−C2−C3−C2−C1.",
          "How many chemically distinct carbon positions exist along pentane?",
        ],
        explanation:
          "Pentane is symmetrical: substituting an H at C-1 or C-5 gives 1-chloropentane; substituting at C-2 or C-4 gives 2-chloropentane; substituting at C-3 gives 3-chloropentane. That yields exactly 3 structural isomers (not 5, because C-4 ≡ C-2 and C-5 ≡ C-1).",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q16",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "free-radical-substitution",
        strategy: "Identify acidic HBr byproduct during UV bromination of alkanes",
        question:
          "Hexane is shaken with bromine dissolved in an organic solvent and exposed to bright ultraviolet light. Over several minutes, the orange-brown colour fades. What happens when damp blue litmus paper is held at the mouth of the flask, and why?",
        options: [
          "The litmus paper stays blue because electrophilic addition produces only neutral dibromohexane.",
          "The litmus paper turns white immediately because free hexane radicals bleach the indicator dye.",
          "The litmus paper stays blue because homolytic cleavage converts bromine into neutral hydrogen gas.",
          "The litmus paper turns red because free-radical substitution releases acidic hydrogen bromide gas.",
        ],
        answerIndex: 3,
        hints: [
          "Write the overall balanced equation for the monobromination of hexane: C₆H₁₄ + Br₂ → C₆H₁₃Br + ?",
          "Consider the acid–base character of the inorganic gas evolved during alkane substitution.",
        ],
        explanation:
          "Under UV light, hexane undergoes free-radical substitution (`C₆H₁₄ + Br₂ → C₆H₁₃Br + HBr`), evolving acidic hydrogen bromide gas that dissolves on the damp paper and turns blue litmus red. A common trap is assuming bromine reacts with alkanes by addition with no acidic gas byproduct, which actually describes alkenes rather than alkanes.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q17",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "free-radical-substitution",
        strategy: "Compare enthalpy changes of competing propagation steps",
        question:
          "During the UV chlorination of methane, why does the first propagation step form `•CH₃ + HCl` rather than `CH₃Cl + H•`? (Average bond enthalpies: C−H = 414, H−Cl = 431, C−Cl = 324 kJ mol⁻¹)",
        options: [
          "Forming H−Cl is exothermic (ΔH = −17 kJ mol⁻¹), whereas forming C−Cl and H• is endothermic (ΔH = +90 kJ mol⁻¹).",
          "Forming C−Cl and H• is impossible because chlorine radicals cannot approach a tetrahedral carbon atom.",
          "Forming H−Cl releases a positively charged proton that catalyses the regeneration of chlorine gas.",
          "Forming C−Cl and H• requires cleaving a stronger C−C bond alongside the C−H bond in methane.",
        ],
        answerIndex: 0,
        hints: [
          "Apply ΔH = Σ(bonds broken) − Σ(bonds formed) to both competing elementary reactions.",
          "Compare breaking C−H (414) and forming H−Cl (431) against breaking C−H (414) and forming C−Cl (324).",
        ],
        explanation:
          "Hydrogen abstraction breaks C−H (414) and forms stronger H−Cl (431), making it exothermic (ΔH = −17 kJ mol⁻¹) with a low activation barrier. Direct substitution to form C−Cl (324) plus a high-energy H• radical is strongly endothermic (ΔH = +90 kJ mol⁻¹), so writing H• in propagation is a classic exam error.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q18",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Describe",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Bonding and geometry changes in addition polymerization",
        question:
          "When ethene monomers (`CH₂=CH₂`) undergo addition polymerization to produce poly(ethene), what bonding and geometric change occurs in each monomer unit?",
        options: [
          "One C−H σ bond breaks per monomer and releases H₂ gas, keeping each carbon trigonal planar.",
          "Both the σ and π components of C=C break completely, forming isolated free carbon radicals.",
          "Each C=C π bond breaks to form new C−C σ bonds between units, changing carbons from planar to tetrahedral.",
          "Two C−H bonds migrate onto one carbon while the C=C π bond remains intact along the polymer backbone.",
        ],
        answerIndex: 2,
        hints: [
          "Recall the general equation for addition polymerization: n CH₂=CH₂ → −(CH₂−CH₂)ₙ−.",
          "Count how many single σ bonds surround each carbon atom before and after polymerization.",
        ],
        explanation:
          "In addition polymerization, the weaker C=C π bond in each ethene unit opens to form new C−C σ bonds linking adjacent monomers into a saturated chain, shifting each carbon from sp² trigonal planar to sp³ tetrahedral. Students often confuse addition polymerization with condensation, mistakenly expecting a small molecule like H₂ to be eliminated.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q19",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Curly-arrow origins and destinations in nucleophilic substitution",
        question:
          "In the curly-arrow mechanism for the reaction of bromoethane (`CH₃CH₂Br`) with aqueous hydroxide ions (`:OH⁻`), which pair of curved arrows is drawn correctly?",
        options: [
          "One arrow from the Cδ⁺ carbon to oxygen in OH⁻; a second arrow from Brδ⁻ to the C−Br bond.",
          "One arrow from the H atom of OH⁻ to the Brδ⁻ atom; a second arrow from the C−H bond to oxygen.",
          "One fish-hook half-arrow from oxygen to Cδ⁺; a second fish-hook half-arrow from C−Br to Brδ⁻.",
          "One arrow from a lone pair on oxygen in OH⁻ to the Cδ⁺ carbon; a second arrow from the C−Br bond onto Brδ⁻.",
        ],
        answerIndex: 3,
        hints: [
          "Every full curly arrow begins at a pair of electrons (lone pair or covalent bond) and points to the atom receiving that pair.",
          "Check whether nucleophilic substitution involves heterolytic fission (full arrows) or homolytic fission (half-arrows).",
        ],
        explanation:
          "A full curly arrow moves from the lone pair on oxygen in `:OH⁻` to the electrophilic Cδ⁺ carbon, while a second full arrow moves from the C−Br σ bond onto the more electronegative Brδ⁻ atom (heterolytic fission). Drawing arrows starting at Cδ⁺ or using single-headed fish-hook arrows are frequent IB Paper 2 mistakes.",
      },
      {
        id: "r3-2-organic-mechanisms-m1-q20",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Bond-enthalpy calculation explaining exothermic alkene addition",
        question:
          "Using average bond enthalpies (C=C π component ≈ 266, Br−Br = 193, C−Br = 285 kJ mol⁻¹), what is the approximate enthalpy change ΔH for `CH₂=CH₂ + Br₂ → CH₂BrCH₂Br`, and why does addition occur readily?",
        options: [
          "ΔH ≈ +111 kJ mol⁻¹; breaking the strong C−C σ bond absorbs more energy than forming two C−Br bonds.",
          "ΔH ≈ −111 kJ mol⁻¹; forming two strong C−Br σ bonds releases more energy than breaking the π and Br−Br bonds.",
          "ΔH ≈ −174 kJ mol⁻¹; only the Br−Br bond breaks while the alkene π bond remains intact in the product.",
          "ΔH ≈ +174 kJ mol⁻¹; breaking the C=C π bond is endothermic and drives spontaneous bromine substitution.",
        ],
        answerIndex: 1,
        hints: [
          "Sum the bonds broken: one C=C π bond (266 kJ mol⁻¹) plus one Br−Br bond (193 kJ mol⁻¹).",
          "Sum the bonds formed: two new C−Br σ bonds (2 × 285 kJ mol⁻¹), then compute ΔH = broken − formed.",
        ],
        explanation:
          "Bonds broken total 266 + 193 = 459 kJ mol⁻¹, while forming two C−Br σ bonds releases 2 × 285 = 570 kJ mol⁻¹, giving ΔH = 459 − 570 = −111 kJ mol⁻¹. Reversing the formula to (formed − broken) gives the wrong +111 kJ mol⁻¹ sign, and forgetting that the C−C σ bond stays intact is another common trap.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 2 — HL MECHANISMS (SN1, SN2, Markovnikov, Benzene Nitration)
  // ===========================================================================
  {
    id: "r3-2-organic-mechanisms-m2",
    title: "MCQ Paper 2: SN1 vs SN2, Markovnikov & Benzene Nitration [HL]",
    level: "HL",
    questions: [
      {
        id: "r3-2-organic-mechanisms-m2-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Lewis acid vs Lewis base definitions",
        question:
          "In the coordinate reaction BF₃ + :NH₃ → F₃B←NH₃, how are BF₃ and NH₃ classified under the Lewis acid–base theory?",
        options: [
          "BF₃ is a Lewis base (electron-pair donor); NH₃ is a Lewis acid (electron-pair acceptor).",
          "BF₃ is a Lewis acid (electron-pair acceptor); NH₃ is a Lewis base (electron-pair donor).",
          "Both BF₃ and NH₃ act as Brønsted–Lowry acids by exchanging a proton.",
          "BF₃ is a nucleophile with a lone pair; NH₃ is an electrophile with an empty orbital.",
        ],
        answerIndex: 1,
        hints: [
          "Count valence electrons on boron in BF₃ (6 electrons — incomplete octet) versus nitrogen in NH₃ (lone pair).",
          "A Lewis acid accepts an electron pair; a Lewis base donates an electron pair.",
        ],
        explanation:
          "Boron in BF₃ has an empty 2p orbital and accepts the lone pair from nitrogen, making BF₃ a Lewis acid (and electrophile) and NH₃ a Lewis base (and nucleophile). No proton is transferred, so this is outside the Brønsted–Lowry model.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Substrate class dictates SN1 vs SN2",
        question:
          "Which halogenoalkane reacts predominantly via an SN1 mechanism when warmed with aqueous sodium hydroxide?",
        options: [
          "Bromomethane, CH₃Br",
          "1-bromobutane, CH₃CH₂CH₂CH₂Br",
          "1-bromo-2-methylpropane, (CH₃)₂CHCH₂Br",
          "2-bromo-2-methylpropane, (CH₃)₃CBr",
        ],
        answerIndex: 3,
        hints: [
          "Classify the carbon attached to Br in each option as methyl, primary (1°), secondary (2°), or tertiary (3°).",
          "SN1 is strongly favoured by tertiary (3°) halogenoalkanes.",
        ],
        explanation:
          "2-bromo-2-methylpropane is a tertiary (3°) halogenoalkane: steric hindrance blocks backside SN2 attack, while three electron-donating methyl groups (+I effect) strongly stabilize the tertiary carbocation intermediate. The other three choices are methyl or primary (1°) substrates that react by SN2.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "SN2 rate law and reaction order",
        question:
          "1-chlorobutane undergoes hydrolysis with aqueous NaOH via an SN2 mechanism. If the concentration of 1-chlorobutane is doubled and the concentration of NaOH is tripled at constant temperature, by what factor does the initial rate increase?",
        options: [
          "The initial rate increases by a factor of 6.",
          "The initial rate increases by a factor of 2.",
          "The initial rate increases by a factor of 3.",
          "The initial rate increases by a factor of 5.",
        ],
        answerIndex: 0,
        hints: [
          "Write the bimolecular SN2 rate law: rate = k[C₄H₉Cl][OH⁻].",
          "Substitute 2 × [C₄H₉Cl] and 3 × [OH⁻] into the rate law.",
        ],
        explanation:
          "In an SN2 reaction, both the halogenoalkane and the nucleophile appear to the first power in the rate equation: rate = k[RX][OH⁻]. Multiplying [RX] by 2 and [OH⁻] by 3 multiplies the rate by 2 × 3 = 6 (not 2 + 3 = 5, and not 2 as in SN1).",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Compare",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "SN2 transition state vs SN1 carbocation intermediate",
        question:
          "Which statement accurately compares the potential energy profile of an SN2 reaction with that of an SN1 reaction?",
        options: [
          "SN2 has two energy peaks separated by a carbocation well; SN1 has one energy peak.",
          "Both SN1 and SN2 have one energy peak, but SN1 has a higher activation energy.",
          "SN2 has one transition-state peak with no intermediate; SN1 has two peaks with a carbocation well.",
          "SN2 has a trigonal planar carbocation intermediate; SN1 has a 5-coordinate transition state.",
        ],
        answerIndex: 2,
        hints: [
          "Remember the 'flip' rule: SN2 happens in 1 concerted step; SN1 happens in 2 elementary steps.",
          "Each elementary step crosses one transition-state peak; an intermediate sits in a valley between peaks.",
        ],
        explanation:
          "SN2 is a single concerted step with one 5-coordinate transition-state peak and no isolable intermediate. SN1 is a two-step mechanism with two transition states separated by a local energy minimum corresponding to the trigonal planar carbocation intermediate.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Stereochemical outcome of SN1 vs SN2",
        question:
          "A single pure enantiomer of a chiral tertiary halogenoalkane undergoes hydrolysis exclusively by an SN1 mechanism. What is the optical activity of the resulting alcohol product?",
        options: [
          "Optically active with 100% inversion of configuration compared to the starting enantiomer.",
          "Optically active with 100% retention of configuration compared to the starting enantiomer.",
          "Optically active because the departing halide blocks attack from the front face.",
          "Optically inactive because a 50:50 racemic mixture of both enantiomers is formed.",
        ],
        answerIndex: 3,
        hints: [
          "What is the 3D geometry of the sp²-hybridized carbocation intermediate formed in Step 1 of SN1?",
          "From which face(s) can the nucleophile attack a flat trigonal planar intermediate?",
        ],
        explanation:
          "Step 1 of SN1 forms a flat, trigonal planar (120°) sp² carbocation. The nucleophile attacks both faces with equal probability, yielding a 50:50 racemic mixture whose equal and opposite rotations cancel to give zero net optical activity. Complete inversion occurs in SN2, not SN1.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Polar aprotic vs polar protic solvent effects",
        question:
          "Why does switching from a polar protic solvent (ethanol) to a polar aprotic solvent (propanone/DMSO) dramatically accelerate an SN2 reaction involving an anionic nucleophile such as OH⁻ or CN⁻?",
        options: [
          "Polar aprotic solvents cannot hydrogen-bond to the anion, leaving the nucleophile unsolvated and more reactive.",
          "Polar aprotic solvents donate protons to the leaving group, pulling the halide off before nucleophilic attack.",
          "Polar aprotic solvents stabilize a planar carbocation intermediate via strong hydrogen bonding.",
          "Polar aprotic solvents prevent the halogenoalkane from dissolving, concentrating the nucleophile on the surface.",
        ],
        answerIndex: 0,
        hints: [
          "What does a polar protic solvent (containing O−H bonds) form around a small negative ion like OH⁻?",
          "Does a tight cage of hydrogen-bonded solvent molecules make a nucleophile faster or slower in SN2?",
        ],
        explanation:
          "Polar protic solvents (e.g., H₂O, ethanol) form a tight hydrogen-bonded solvation shell around anionic nucleophiles, lowering their reactivity. Polar aprotic solvents (propanone, DMSO) lack O−H/N−H bonds, so they solvate the counter-cation (Na⁺/K⁺) while leaving the anionic nucleophile 'naked' and far more reactive in SN2.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "C−X bond enthalpy governs leaving-group rate",
        question:
          "Three 1-halogenobutanes — CH₃(CH₂)₃Cl, CH₃(CH₂)₃Br, and CH₃(CH₂)₃I — are warmed separately with ethanol and aqueous AgNO₃. Which order of precipitate formation (fastest to slowest) is observed, and why?",
        options: [
          "Cl > Br > I, because C−Cl is the most polar bond and gives the largest δ⁺ charge on carbon.",
          "Br > I > Cl, because bromine has an intermediate atomic radius ideal for backside attack.",
          "I > Br > Cl, because C−I has the lowest bond enthalpy and breaks with the smallest activation energy.",
          "Cl > I > Br, because AgCl has the smallest molar mass and precipitates immediately.",
        ],
        answerIndex: 2,
        hints: [
          "Compare bond enthalpy vs bond polarity: C−I = 228 kJ mol⁻¹, C−Br = 285 kJ mol⁻¹, C−Cl = 324 kJ mol⁻¹.",
          "Which bond requires the least energy to break in the rate-determining step?",
        ],
        explanation:
          "In both SN1 and SN2, C−X bond breaking occurs in the rate-determining step, so bond enthalpy dominates over bond polarity. Because C−I (228 kJ mol⁻¹) is the weakest bond, 1-iodobutane reacts fastest (yellow AgI ppt), followed by 1-bromobutane (cream AgBr), and 1-chlorobutane slowest (white AgCl).",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Markovnikov addition to unsymmetrical alkenes",
        question:
          "What is the major organic product formed when pent-1-ene (CH₃CH₂CH₂CH=CH₂) reacts with hydrogen bromide (HBr) at room temperature?",
        options: [
          "1-bromopentane",
          "2-bromopentane",
          "3-bromopentane",
          "1,2-dibromopentane",
        ],
        answerIndex: 1,
        hints: [
          "Look at C-1 (=CH₂, two H atoms) and C-2 (−CH=, one H atom).",
          "Apply Markovnikov's rule: where does H⁺ attach to produce the more stable carbocation?",
        ],
        explanation:
          "Protonation of C-1 (which has more H atoms) generates the more stable secondary carbocation `CH₃CH₂CH₂C⁺HCH₃` (stabilized by two +I alkyl groups), rather than the unstable primary carbocation at C-1. Br⁻ then attacks C-2 to give 2-bromopentane as the major product.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Inductive stabilization of carbocations",
        question:
          "Why does 2-methylpropene, (CH₃)₂C=CH₂, react with HCl to give predominantly 2-chloro-2-methylpropane rather than 1-chloro-2-methylpropane?",
        options: [
          "Chloride ions are too bulky to approach the less hindered terminal CH₂ carbon.",
          "The terminal CH₂ carbon carries a stronger negative inductive effect than the central carbon.",
          "HCl undergoes homolytic fission to place Cl• selectively onto the tertiary carbon.",
          "Protonating the CH₂ carbon yields a tertiary carbocation stabilized by three +I methyl groups.",
        ],
        answerIndex: 3,
        hints: [
          "Compare the two possible carbocation intermediates: `(CH₃)₃C⁺` (3°) vs `(CH₃)₂CH−C⁺H₂` (1°).",
          "How do alkyl groups stabilize a positive charge on an adjacent carbon?",
        ],
        explanation:
          "Adding H⁺ to the =CH₂ carbon forms a tertiary carbocation `(CH₃)₃C⁺`, in which three electron-donating methyl groups (+I inductive effect) disperse the positive charge, lowering the activation energy relative to the primary carbocation pathway.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Electrophile generation in benzene nitration",
        question:
          "In the nitration of benzene using a mixture of concentrated HNO₃ and concentrated H₂SO₄ at 50 °C, which species acts as the electrophile and what role does HNO₃ play when generating it?",
        options: [
          "Electrophile: NO₂⁺; HNO₃ acts as a Brønsted–Lowry base accepting a proton from H₂SO₄.",
          "Electrophile: NO₃⁻; HNO₃ acts as a Brønsted–Lowry acid donating a proton to H₂SO₄.",
          "Electrophile: NO₂•; HNO₃ undergoes homolytic cleavage catalysed by H₂SO₄.",
          "Electrophile: HSO₄⁻; HNO₃ acts as a reducing agent to generate sulfur trioxide.",
        ],
        answerIndex: 0,
        hints: [
          "Write the electrophile-generation equation: HNO₃ + H₂SO₄ → NO₂⁺ + HSO₄⁻ + H₂O.",
          "Which acid is stronger, H₂SO₄ or HNO₃? The weaker one gets protonated!",
        ],
        explanation:
          "Concentrated H₂SO₄ is a stronger acid than HNO₃, so it donates a proton to HNO₃ (making HNO₃ act as a Brønsted–Lowry base) to form H₂NO₃⁺, which loses H₂O to yield the linear nitronium ion electrophile, NO₂⁺.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Aromatic resonance energy favours substitution over addition",
        question:
          "Why does benzene undergo electrophilic substitution with NO₂⁺ rather than electrophilic addition like an alkene?",
        options: [
          "Benzene has no π electrons available to react with positively charged electrophiles.",
          "The C−H bonds in benzene are weaker than the C−C bonds, so hydrogen always leaves first.",
          "Substitution restores the delocalized π electron ring, preserving ~150 kJ mol⁻¹ of resonance stability.",
          "The nitronium ion is too large to fit onto two adjacent carbons in an addition reaction.",
        ],
        answerIndex: 2,
        hints: [
          "What happens to the delocalized 6-π-electron aromatic ring if an addition product forms?",
          "What happens when the arenium ion intermediate loses H⁺ instead?",
        ],
        explanation:
          "Electrophilic addition would permanently disrupt benzene's delocalized π ring, forfeiting ~150 kJ mol⁻¹ of resonance stabilization energy. Losing H⁺ from the arenium ion intermediate restores the intact aromatic ring, making electrophilic substitution far more thermodynamically favourable.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Transition-metal complexes as Lewis acid–base adducts",
        question:
          "Which statement correctly describes the role of concentrated H₂SO₄ after Step 2 (deprotonation of the arenium ion) in the nitration of benzene?",
        options: [
          "It is permanently consumed as a stoichiometric reactant forming benzene sulfonic acid.",
          "It acts as a nucleophile attacking the arenium ion to expel a water molecule.",
          "It is reduced to SO₂ gas while oxidizing the expelled H⁺ ion to H₂.",
          "HSO₄⁻ removes the expelled H⁺ ion to regenerate H₂SO₄, confirming its catalytic role.",
        ],
        answerIndex: 3,
        hints: [
          "Track HSO₄⁻ from electrophile generation and H⁺ released in Step 2.",
          "Combine HSO₄⁻ + H⁺: what molecule is reformed?",
        ],
        explanation:
          "In Step 2, the C−H bond electrons return to the ring and H⁺ is expelled. HSO₄⁻ (formed during NO₂⁺ generation) accepts that H⁺ to regenerate H₂SO₄, demonstrating that concentrated sulfuric acid acts as a true catalyst.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Experimental kinetics to identify SN1 vs SN2",
        question:
          "A halogenoalkane R−Br is hydrolysed in aqueous ethanol at 50 °C. Experiment 1: [R−Br] = 0.10, [OH⁻] = 0.10 → rate = 2.4 × 10⁻⁴. Experiment 2: [R−Br] = 0.20, [OH⁻] = 0.10 → rate = 4.8 × 10⁻⁴. Experiment 3: [R−Br] = 0.20, [OH⁻] = 0.30 → rate = 4.8 × 10⁻⁴ mol dm⁻³ s⁻¹. What is the most likely structure of R−Br?",
        options: [
          "CH₃CH₂CH₂CH₂Br (1-bromobutane)",
          "(CH₃)₃CBr (2-bromo-2-methylpropane)",
          "CH₃CH₂Br (bromoethane)",
          "CH₃Br (bromomethane)",
        ],
        answerIndex: 1,
        hints: [
          "Compare Experiments 1 and 2 to find the order with respect to [R−Br].",
          "Compare Experiments 2 and 3 to find the order with respect to [OH⁻]. Which mechanism has order 0 in [OH⁻]?",
        ],
        explanation:
          "Doubling [R−Br] doubles the rate (1st order in R−Br), while tripling [OH⁻] leaves the rate unchanged (0th order in OH⁻). Therefore rate = k[R−Br], which is the unimolecular SN1 rate law characteristic of a tertiary halogenoalkane like (CH₃)₃CBr.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Predict",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Identify Lewis acids in inorganic and organic mechanisms",
        question:
          "Which set consists ENTIRELY of Lewis acids?",
        options: [
          "AlCl₃, BF₃, Fe³⁺, NO₂⁺",
          "NH₃, Cl⁻, H₂O, CN⁻",
          "BF₃, OH⁻, H⁺, CH₃NH₂",
          "AlCl₃, H₂O, Cu²⁺, OH⁻",
        ],
        answerIndex: 0,
        hints: [
          "A Lewis acid is an electron-pair acceptor (incomplete octet, positive ion, or electrophile).",
          "Eliminate any set containing lone-pair donors like NH₃, H₂O, OH⁻, Cl⁻, or CN⁻.",
        ],
        explanation:
          "AlCl₃ and BF₃ have incomplete octets (6 valence electrons), Fe³⁺ has vacant d orbitals that accept ligand lone pairs, and NO₂⁺ is a positively charged electrophile — all four are electron-pair acceptors (Lewis acids). Every other list contains at least one Lewis base.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Symmetrical vs unsymmetrical alkenes with HX",
        question:
          "Which alkene yields ONLY ONE single monobromoalkane product (no constitutional regioisomers) upon electrophilic addition of HBr?",
        options: [
          "Propene, CH₃CH=CH₂",
          "But-1-ene, CH₃CH₂CH=CH₂",
          "But-2-ene, CH₃CH=CHCH₃",
          "2-methylbut-2-ene, (CH₃)₂C=CHCH₃",
        ],
        answerIndex: 2,
        hints: [
          "Check whether the two carbons of the C=C double bond are chemically identical by symmetry.",
          "If adding H to either carbon gives the exact same carbocation, only one structural product can form.",
        ],
        explanation:
          "But-2-ene is symmetrical across the C=C bond: adding H⁺ to C-2 or C-3 produces the exact same secondary carbocation (`CH₃C⁺HCH₂CH₃`), yielding exclusively 2-bromobutane. Propene, but-1-ene, and 2-methylbut-2-ene are all unsymmetrical and produce a major/minor pair of constitutional isomers.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Describe",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Structure and notation of the SN2 transition state",
        question:
          "Which description accurately represents the highest-energy species formed during the SN2 reaction of bromomethane (`CH₃Br`) with hydroxide ions (`OH⁻`)?",
        options: [
          "An isolable trigonal planar carbocation intermediate `CH₃⁺` sitting in an energy minimum.",
          "A non-isolable 5-coordinate transition state `[HO···CH₃···Br]⁻` with dotted partial bonds and an overall negative charge.",
          "A neutral tetrahedral intermediate `HO−CH₃−Br` with five full covalent σ bonds and zero overall charge.",
          "A positively charged 5-coordinate complex `[HO···CH₃···Br]⁺` stabilized by hydrogen bonding to water.",
        ],
        answerIndex: 1,
        hints: [
          "Recall whether SN2 forms an intermediate in an energy well or a transition state at an energy peak.",
          "Sum the charges of neutral `CH₃Br` and anionic `OH⁻` to verify the overall charge inside the square brackets.",
        ],
        explanation:
          "In SN2, bond formation (C···OH) and bond breaking (C···Br) happen simultaneously through a short-lived, non-isolable 5-coordinate transition state `[HO···CH₃···Br]⁻` drawn with dotted partial bonds, square brackets, and an overall −1 charge. Calling it an isolable intermediate or drawing full solid lines are frequent exam errors.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Effect of nucleophile strength on SN2 vs SN1 rates",
        question:
          "Replacing neutral water (`H₂O`) with negatively charged hydroxide (`OH⁻`) as the nucleophile has what effect on the initial hydrolysis rates of 1-bromobutane (SN2) and 2-bromo-2-methylpropane (SN1) at constant temperature?",
        options: [
          "Both hydrolysis rates increase sharply because OH⁻ attacks both substrates in the rate-determining step.",
          "Both hydrolysis rates remain unchanged because only the C−Br bond strength governs the reaction speed.",
          "The rate of 2-bromo-2-methylpropane increases sharply, whereas the rate of 1-bromobutane is unchanged.",
          "The rate of 1-bromobutane increases sharply, whereas the rate of 2-bromo-2-methylpropane is unchanged.",
        ],
        answerIndex: 3,
        hints: [
          "Compare the rate equations for SN2 (rate = k[RX][Nu]) and SN1 (rate = k[RX]).",
          "Which mechanism includes the nucleophile in its rate-determining step?",
        ],
        explanation:
          "Anionic `OH⁻` is a much stronger nucleophile than neutral `H₂O`, so it significantly accelerates SN2 hydrolysis of primary 1-bromobutane where the nucleophile participates in the concerted rate-determining step. In SN1 hydrolysis of tertiary 2-bromo-2-methylpropane, the nucleophile enters only in the fast second step, so switching from `H₂O` to `OH⁻` does not change the rate — a common trap is assuming stronger nucleophiles speed up every substitution.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Correct IB representation of the arenium ion intermediate",
        question:
          "In the accepted IB mechanism for the nitration of benzene, how must the arenium ion intermediate formed after Step 1 be represented?",
        options: [
          "A broken horseshoe spanning five carbons with a + charge inside, open toward the sp³ carbon bonded to H and NO₂.",
          "A complete closed circle inside all six ring carbons with a negative charge outside the ring.",
          "A broken horseshoe spanning five carbons with a + charge inside, open directly opposite the carbon bonded to NO₂.",
          "Three alternating localized double bonds with a positive charge placed strictly on the nitrogen of NO₂.",
        ],
        answerIndex: 0,
        hints: [
          "Which ring carbon becomes sp³ hybridized after bonding to NO₂⁺ and can no longer participate in π delocalization?",
          "The remaining five sp² ring carbons share four π electrons and carry the delocalized positive charge.",
        ],
        explanation:
          "After benzene's π ring attacks `NO₂⁺`, the attacked carbon becomes tetrahedral (sp³) bonded to both H and `NO₂`, leaving a delocalized cation across the other five ring carbons drawn as a horseshoe open toward that sp³ carbon with a `+` sign inside. Closing the circle or facing the opening away from the sp³ carbon are classic IB drawing errors.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Walden inversion in SN2 reactions at chiral centres",
        question:
          "Optically pure `(S)-2-iodopentane` reacts cleanly via an SN2 mechanism with cyanide ions (`CN⁻`) in polar aprotic DMSO. Which statement correctly describes the stereochemical outcome?",
        options: [
          "Frontside attack beside the leaving iodide ion produces 100% retention of the original configuration.",
          "Backside 180° attack by CN⁻ causes 100% Walden inversion, giving a single optically active inverted product.",
          "Formation of a flat carbocation intermediate produces an optically inactive 50:50 racemic mixture.",
          "Equal frontside and backside displacement occurs simultaneously, destroying the chiral centre completely.",
        ],
        answerIndex: 1,
        hints: [
          "From what angle relative to the leaving C−I bond does the nucleophile approach in an SN2 reaction?",
          "Think of the 'umbrella flip' analogy for backside attack on a tetrahedral carbon.",
        ],
        explanation:
          "In SN2, `CN⁻` approaches 180° opposite the C−I bond to minimize electrostatic repulsion and steric hindrance, inverting the three remaining bonds like an umbrella flipping inside out (100% Walden inversion) and yielding a single optically active enantiomer. Confusing this with the racemic 50:50 mixture of SN1 is a very common student error.",
      },
      {
        id: "r3-2-organic-mechanisms-m2-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Explain",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Why fluoroalkanes resist hydrolysis despite extreme bond polarity",
        question:
          "Why is 1-fluorobutane (`CH₃(CH₂)₃F`) virtually unreactive toward warm aqueous NaOH under conditions where 1-iodobutane hydrolyses rapidly, even though fluorine is the most electronegative halogen?",
        options: [
          "Fluorine atoms are too large to depart cleanly from a primary carbon chain in aqueous solution.",
          "1-fluorobutane forms an unstable tertiary carbocation that immediately reverses back to the reactant.",
          "The very high C−F bond enthalpy (467 kJ mol⁻¹) creates a prohibitive activation barrier that outweighs bond polarity.",
          "The C−F bond is completely non-polar because carbon and fluorine share nearly identical atomic radii.",
        ],
        answerIndex: 2,
        hints: [
          "Compare C−F bond enthalpy (467 kJ mol⁻¹) with C−I bond enthalpy (228 kJ mol⁻¹).",
          "Does bond polarity or bond strength control the activation energy of C−X cleavage?",
        ],
        explanation:
          "Although fluorine creates the largest δ⁺ charge on carbon, the C−F bond is exceptionally strong (467 kJ mol⁻¹ vs 228 kJ mol⁻¹ for C−I). Because C−X bond breaking occurs in the rate-determining step, bond enthalpy dominates and makes 1-fluorobutane kinetically inert — reversing this trend by arguing from electronegativity alone is a classic IB misconception.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 3 — SYNTHESIS, RETROSYNTHESIS & INTEGRATED MECHANISMS [SL + HL]
  // ===========================================================================
  {
    id: "r3-2-organic-mechanisms-m3",
    title: "MCQ Set 3: Organic Synthesis, Retrosynthesis & Integrated Mechanisms [SL + HL]",
    level: "HL",
    questions: [
      {
        id: "r3-2-organic-mechanisms-m3-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Control oxidation of 1° alcohols: distillation vs reflux",
        question:
          "To convert propan-1-ol into propanal (with minimal conversion to propanoic acid), which reagents and apparatus setup are required?",
        options: [
          "Excess acidified K₂Cr₂O₇/H⁺ heated strongly under reflux for 30 minutes.",
          "Aqueous NaBH₄ in ethanol warmed gently in a sealed flask.",
          "Concentrated H₂SO₄ heated to 170 °C with continuous vapour collection.",
          "Acidified K₂Cr₂O₇/H⁺ heated gently with immediate distillation of the product.",
        ],
        answerIndex: 3,
        hints: [
          "Compare the boiling points of propanal, around 49 °C, and propan-1-ol, around 97 °C.",
          "How do you stop propanal from staying in contact with hot dichromate and oxidizing further?",
        ],
        explanation:
          "Propanal lacks O−H hydrogen bonding and boils far lower than propan-1-ol or propanoic acid, so warming with acidified K₂Cr₂O₇/H⁺ and **immediately distilling off** the propanal prevents further oxidation to propanoic acid. Heating under reflux instead forces complete oxidation to propanoic acid.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "NaBH₄ vs LiAlH₄ selectivity",
        question:
          "Which reducing agent and solvent conditions are required to reduce ethanoic acid (CH₃COOH) to ethanol (CH₃CH₂OH)?",
        options: [
          "NaBH₄ in aqueous ethanol at room temperature.",
          "LiAlH₄ in dry ether, followed by dilute aqueous acid H⁺(aq).",
          "H₂ gas over a nickel catalyst at 150 °C.",
          "Tin (Sn) and concentrated HCl heated under reflux.",
        ],
        answerIndex: 1,
        hints: [
          "Remember that carboxylic acids are harder to reduce than aldehydes or ketones.",
          "Which hydride reagent reacts violently with water and requires dry ether + acid work-up?",
        ],
        explanation:
          "Carboxylic acids are not reduced by NaBH₄ or H₂/Ni; they require the powerful reducing agent **LiAlH₄ in dry ether**, followed by hydrolysis with dilute aqueous acid H⁺(aq). Sn/conc. HCl is used specifically for reducing nitrobenzene to phenylamine.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Reducing a bifunctional molecule selectively with NaBH₄",
        question:
          "Compound X, HOOC−CH₂−CO−CH₃ (3-oxobutanoic acid), contains both a carboxylic acid group and a ketone group. It is treated with aqueous NaBH₄ in methanol. What is the organic product?",
        options: [
          "HOCH₂−CH₂−CO−CH₃ (only the carboxylic acid is reduced)",
          "HOCH₂−CH₂−CH(OH)−CH₃ (both functional groups are reduced)",
          "HOOC−CH₂−CH(OH)−CH₃ (only the ketone group is reduced)",
          "No reaction occurs because the acid neutralizes NaBH₄ completely",
        ],
        answerIndex: 2,
        hints: [
          "Recall which carbonyl functional groups NaBH₄ is strong enough to reduce.",
          "Ketones are reduced to secondary alcohols by NaBH₄; what happens to −COOH?",
        ],
        explanation:
          "NaBH₄ is a chemoselective reducing agent that reduces aldehydes and ketones (here converting the ketone −CO− to a secondary alcohol −CH(OH)−) while leaving carboxylic acids (−COOH) untouched. Reducing both groups would require LiAlH₄ in dry ether.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Two-stage reduction of nitrobenzene to phenylamine",
        question:
          "In the reduction of nitrobenzene to phenylamine using tin (Sn) and concentrated HCl under reflux, why must aqueous NaOH be added at the end of the reaction?",
        options: [
          "To deprotonate the phenylammonium ion (C₆H₅NH₃⁺) formed in acid and liberate free C₆H₅NH₂.",
          "To act as a nucleophilic catalyst that removes the remaining oxygen atoms from −NO₂.",
          "To oxidize unreacted tin metal back into insoluble SnO₂ so it can be filtered.",
          "To hydrolyse the aromatic ring and prevent dinitration byproducts from forming.",
        ],
        answerIndex: 0,
        hints: [
          "Phenylamine (C₆H₅NH₂) is a weak Brønsted–Lowry base; what happens to a base in concentrated HCl?",
          "How do you convert a protonated ammonium salt back into the neutral free amine?",
        ],
        explanation:
          "Under strongly acidic reflux conditions (conc. HCl), basic phenylamine is protonated to the water-soluble phenylammonium ion (C₆H₅NH₃⁺). Adding NaOH(aq) neutralizes the acid and deprotonates C₆H₅NH₃⁺ + OH⁻ → C₆H₅NH₂ + H₂O to release free phenylamine.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Design",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Retrosynthesis from propene to propanone",
        question:
          "Which 2-step synthesis cleanly converts propene (CH₃CH=CH₂) into propanone (CH₃COCH₃) as the major product?",
        options: [
          "Step 1: H₂/Ni, 150 °C → Step 2: K₂Cr₂O₇/H⁺, reflux.",
          "Step 1: Br₂(dark) → Step 2: NaOH(aq), reflux.",
          "Step 1: H₂O(g)/H₃PO₄, 300 °C, 60 atm → Step 2: K₂Cr₂O₇/H⁺, reflux.",
          "Step 1: Cl₂/UV light → Step 2: NaBH₄ in aqueous ethanol.",
        ],
        answerIndex: 2,
        hints: [
          "Work backwards from propanone: which alcohol oxidizes to a ketone?",
          "How does Markovnikov hydration convert propene into that secondary alcohol?",
        ],
        explanation:
          "Work backwards: propanone comes from oxidizing secondary propan-2-ol (K₂Cr₂O₇/H⁺, reflux). Propan-2-ol is the Markovnikov major product of hydrating propene with steam and an H₃PO₄ catalyst (300 °C, 60 atm). Hydrogenating propene gives unreactive propane; Br₂ addition gives a dibromoalkane.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Design",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Two-step synthesis of phenylamine from benzene",
        question:
          "What is the correct sequence of reagents to synthesize phenylamine (C₆H₅NH₂) starting from benzene (C₆H₆)?",
        options: [
          "Step 1: NH₃(aq), reflux → Step 2: conc. H₂SO₄, 50 °C.",
          "Step 1: conc. HNO₃ + conc. H₂SO₄, 50 °C → Step 2: Sn + conc. HCl (reflux), then NaOH(aq).",
          "Step 1: Cl₂ + UV light → Step 2: NH₃ in dry ether, followed by H⁺(aq).",
          "Step 1: dil. HNO₃, 100 °C → Step 2: NaBH₄ in methanol at room temperature.",
        ],
        answerIndex: 1,
        hints: [
          "Benzene does not react directly with nucleophiles like NH₃; you must first introduce a nitrogen functional group via electrophilic aromatic substitution.",
          "Which intermediate sits between benzene and phenylamine?",
        ],
        explanation:
          "Step 1 nitrates benzene to nitrobenzene (C₆H₅NO₂) using conc. HNO₃ and conc. H₂SO₄ at 50 °C. Step 2 reduces nitrobenzene with Sn and conc. HCl under reflux, followed by NaOH(aq) to liberate free phenylamine. NaBH₄ cannot reduce nitro groups.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q07",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Esterification precursor identification",
        question:
          "Propyl methanoate (HCOOCH₂CH₂CH₃) is synthesized by refluxing a carboxylic acid and an alcohol with a concentrated H₂SO₄ catalyst. Which pair of starting reactants is required?",
        options: [
          "Propanoic acid and methanol",
          "Ethanoic acid and ethanol",
          "Methanoic acid and propan-2-ol",
          "Methanoic acid and propan-1-ol",
        ],
        answerIndex: 3,
        hints: [
          "In ester nomenclature, the '-yl' prefix comes from the alcohol and the '-oate' suffix comes from the carboxylic acid.",
          "Check the straight-chain structure −CH₂CH₂CH₃: is it primary (propan-1-ol) or secondary (propan-2-ol)?",
        ],
        explanation:
          "'Methanoate' derives from methanoic acid (HCOOH), and 'propyl' (−CH₂CH₂CH₃) derives from the primary alcohol propan-1-ol (CH₃CH₂CH₂OH). Propanoic acid + methanol would instead form methyl propanoate.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Oxidation resistance of tertiary alcohols",
        question:
          "When 2-methylpropan-2-ol, (CH₃)₃COH, is refluxed with excess acidified potassium dichromate(VI), what colour change and organic product are observed?",
        options: [
          "No colour change (stays orange) and no oxidation product is formed.",
          "Orange to green, forming 2-methylpropanal.",
          "Orange to green, forming 2-methylpropanoic acid.",
          "Orange to colourless, forming 2-methylpropanone.",
        ],
        answerIndex: 0,
        hints: [
          "Classify 2-methylpropan-2-ol as a primary, secondary, or tertiary alcohol.",
          "Does the carbon attached to −OH carry any hydrogen atom that can be removed during oxidation?",
        ],
        explanation:
          "2-methylpropan-2-ol is a tertiary (3°) alcohol: the carbon bonded to −OH is attached to three other carbons and carries NO hydrogen atoms. Because oxidation to a carbonyl requires breaking a C−H bond on that carbon (without cleaving C−C bonds), tertiary alcohols resist acidified dichromate and the solution stays orange.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Design",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Two-step carboxylic acid to aldehyde workaround",
        question:
          "Carboxylic acids cannot be reduced directly to aldehydes in one step with IB syllabus reagents. Which 2-step pathway successfully converts butanoic acid (CH₃CH₂CH₂COOH) into butanal (CH₃CH₂CH₂CHO)?",
        options: [
          "Step 1: NaBH₄(aq/EtOH) → Step 2: K₂Cr₂O₇/H⁺, reflux.",
          "Step 1: LiAlH₄ in dry ether, then H⁺(aq) → Step 2: K₂Cr₂O₇/H⁺, warm and distil.",
          "Step 1: conc. H₂SO₄, 170 °C → Step 2: H₂O(g)/H₃PO₄, 300 °C.",
          "Step 1: LiAlH₄ in dry ether, then H⁺(aq) → Step 2: excess K₂Cr₂O₇/H⁺, reflux.",
        ],
        answerIndex: 1,
        hints: [
          "First reduce the carboxylic acid all the way down to the primary alcohol (butan-1-ol) using the right hydride reagent.",
          "Then perform controlled partial oxidation of butan-1-ol so it stops at butanal.",
        ],
        explanation:
          "Step 1 reduces butanoic acid to butan-1-ol using LiAlH₄ in dry ether followed by H⁺(aq) (NaBH₄ will not reduce a carboxylic acid). Step 2 partially oxidizes butan-1-ol to butanal using acidified K₂Cr₂O₇/H⁺ with immediate distillation (reflux would oxidize it straight back to butanoic acid!).",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q10",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "free-radical-substitution",
        strategy: "Identifying a termination step from radical counts",
        question:
          "During the chlorination of methane under UV light, which equation represents a termination step?",
        options: [
          "Cl₂ → Cl• + Cl•",
          "CH₄ + Cl• → •CH₃ + HCl",
          "•CH₃ + Cl₂ → CH₃Cl + Cl•",
          "•CH₃ + Cl• → CH₃Cl",
        ],
        answerIndex: 3,
        hints: [
          "Use the radical-count rule: Initiation = 0 → 2, Propagation = 1 → 1, Termination = 2 → 0.",
          "Find the equation where two free radicals combine to leave zero unpaired electrons on the right.",
        ],
        explanation:
          "In •CH₃ + Cl• → CH₃Cl, two free radicals combine to leave zero radicals (2 → 0), terminating the chain. Cl₂ → 2 Cl• is initiation (0 → 2), and the two reactions with one radical on each side (1 → 1) are propagation steps.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Design",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "3-step positional isomer switch via elimination + Markovnikov addition",
        question:
          "What is the shortest clean route to convert 1-bromopropane into propan-2-ol without losing carbon atoms?",
        options: [
          "1-bromopropane →(NaOH(aq))→ propan-1-ol →(K₂Cr₂O₇/H⁺, reflux)→ propanoic acid →(NaBH₄)→ propan-2-ol.",
          "1-bromopropane →(H₂/Ni)→ propane →(Br₂/UV)→ 2-bromopropane →(NaOH(aq))→ propan-2-ol.",
          "1-bromopropane →(NaOH(aq))→ propan-1-ol →(conc. H₂SO₄, heat)→ propene →(H₂O(g)/H₃PO₄)→ propan-2-ol.",
          "1-bromopropane →(conc. HNO₃/H₂SO₄)→ 2-nitropropane →(Sn/HCl)→ propan-2-ol.",
        ],
        answerIndex: 2,
        hints: [
          "To shift a functional group cleanly from C-1 to C-2, pass through the alkene (propene) and let Markovnikov's rule place the −OH at C-2.",
          "Avoid free-radical bromination of propane, which produces an unselective mixture of isomers and poly-brominated byproducts.",
        ],
        explanation:
          "Hydrolysing 1-bromopropane with NaOH(aq) gives propan-1-ol; dehydrating propan-1-ol with hot conc. H₂SO₄ yields propene; Markovnikov hydration of propene (H₂O(g), H₃PO₄, 300 °C, 60 atm) selectively yields propan-2-ol via the secondary carbocation.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q12",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Compare",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Match reaction type to functional group class",
        question:
          "Which row correctly matches the characteristic reaction mechanism for an alkane, an alkene, and a halogenoalkane?",
        options: [
          "Alkane: free-radical substitution · Alkene: electrophilic addition · Halogenoalkane: nucleophilic substitution",
          "Alkane: electrophilic substitution · Alkene: nucleophilic addition · Halogenoalkane: free-radical addition",
          "Alkane: nucleophilic substitution · Alkene: free-radical substitution · Halogenoalkane: electrophilic addition",
          "Alkane: free-radical addition · Alkene: nucleophilic substitution · Halogenoalkane: electrophilic substitution",
        ],
        answerIndex: 0,
        hints: [
          "Check each class: alkanes have non-polar σ bonds, alkenes have electron-rich π bonds, and halogenoalkanes have polar Cδ⁺−Xδ⁻ bonds.",
          "Match each bonding feature to free-radical substitution, electrophilic addition, or nucleophilic substitution.",
        ],
        explanation:
          "Alkanes undergo free-radical substitution (UV + X₂), alkenes undergo electrophilic addition across their electron-rich π bond, and halogenoalkanes undergo nucleophilic substitution at their polar Cδ⁺−Xδ⁻ carbon.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Counting steps and checking ester carbon chains in retrosynthesis",
        question:
          "A student wants to synthesize **butyl ethanoate** (CH₃COOCH₂CH₂CH₂CH₃) from **ethanol** and **1-chlorobutane**. Which sequence of reactions is required?",
        options: [
          "Reduce ethanol with LiAlH₄, oxidize 1-chlorobutane with K₂Cr₂O₇/H⁺, then reflux with NaOH(aq).",
          "Dehydrate ethanol to ethene, add HCl, and reflux directly with 1-chlorobutane and conc. H₂SO₄.",
          "Hydrolyse ethanol with NaOH(aq), oxidize 1-chlorobutane to butanoic acid, then distil with H₂SO₄.",
          "Oxidize ethanol to ethanoic acid (K₂Cr₂O₇/H⁺, reflux), hydrolyse 1-chlorobutane to butan-1-ol (NaOH(aq)), then reflux both with conc. H₂SO₄.",
        ],
        answerIndex: 3,
        hints: [
          "Break butyl ethanoate retrosynthetically into its carboxylic acid (2 carbons) and alcohol (4 carbons).",
          "Match the 2-carbon precursor (ethanol → ethanoic acid) and 4-carbon precursor (1-chlorobutane → butan-1-ol).",
        ],
        explanation:
          "Butyl ethanoate requires ethanoic acid (2 carbons) + butan-1-ol (4 carbons). Ethanol is oxidized under reflux with excess K₂Cr₂O₇/H⁺ to ethanoic acid; 1-chlorobutane is hydrolysed with warm NaOH(aq) under reflux to butan-1-ol; both are then esterified under reflux with conc. H₂SO₄ catalyst.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Temperature control in benzene nitration",
        question:
          "During the nitration of benzene with concentrated HNO₃ and concentrated H₂SO₄, the reaction flask is carefully maintained at 50 °C rather than 100 °C. What is the main consequence of allowing the temperature to rise to 100 °C?",
        options: [
          "The benzene ring breaks open via electrophilic addition to give hexanitrocyclohexane.",
          "The nitronium ion (NO₂⁺) decomposes immediately into nitrogen gas and oxygen gas.",
          "Further electrophilic substitution occurs, producing significant amounts of dinitrobenzenes.",
          "The reaction reverses completely back to benzene because nitration is strongly endothermic.",
        ],
        answerIndex: 2,
        hints: [
          "Compare this to free-radical substitution with excess reagent: what happens when more thermal energy is supplied after the first −NO₂ attaches?",
          "Does benzene lose aromaticity at 100 °C, or does it undergo a second substitution?",
        ],
        explanation:
          "Higher temperatures above 50–55 °C provide sufficient activation energy for a second nitronium ion to substitute onto nitrobenzene, forming dinitrobenzene (predominantly 1,3-dinitrobenzene) and lowering the yield of pure mononitrobenzene.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q15",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Atom economy of addition vs substitution",
        question:
          "Why does the industrial synthesis of bromoethane from ethene + HBr have a higher atom economy than synthesizing bromoethane from ethane + Br₂ under UV light?",
        options: [
          "Ethene has a lower molar mass than ethane, so less bromine is required per mole.",
          "Electrophilic addition yields bromoethane as the sole product (100%), whereas substitution also produces HBr waste.",
          "Free-radical substitution requires a toxic nickel catalyst that contaminates the final product.",
          "HBr is an ionic salt with zero molar mass in the atom-economy denominator.",
        ],
        answerIndex: 1,
        hints: [
          "Write both balanced equations: C₂H₄ + HBr → C₂H₅Br vs C₂H₆ + Br₂ → C₂H₅Br + HBr.",
          "Recall atom economy = (M_r of desired product / Σ M_r of all reactants) × 100%.",
        ],
        explanation:
          "In C₂H₄ + HBr → C₂H₅Br, all reactant atoms are incorporated into the single desired product (100% atom economy). In C₂H₆ + Br₂ → C₂H₅Br + HBr, half the bromine atoms are lost as byproduct HBr (plus poly-brominated side products), giving a much lower atom economy (~57% at best).",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Dehydration of alcohols to alkenes",
        question:
          "Which reagent, condition, and reaction type convert ethanol (`CH₃CH₂OH`) into ethene (`CH₂=CH₂`) in a single laboratory step?",
        options: [
          "Concentrated H₂SO₄ (or conc. H₃PO₄) heated to ~170 °C; dehydration (elimination of H₂O).",
          "Dilute aqueous H₂SO₄ warmed with K₂Cr₂O₇ under reflux; complete oxidation.",
          "Aqueous sodium hydroxide warmed under reflux; bimolecular nucleophilic substitution.",
          "Hydrogen gas passed over a nickel catalyst at 150 °C; catalytic hydrogenation.",
        ],
        answerIndex: 0,
        hints: [
          "Compare the formulas of ethanol (C₂H₆O) and ethene (C₂H₄): which small molecule is removed?",
          "Recall which concentrated acid acts as a dehydrating catalyst at high temperature (~170 °C).",
        ],
        explanation:
          "Heating ethanol to ~170 °C with concentrated H₂SO₄ (or conc. H₃PO₄) eliminates a molecule of H₂O to form ethene (`CH₃CH₂OH → CH₂=CH₂ + H₂O`). Using aqueous acid with dichromate oxidizes ethanol to ethanoic acid instead of dehydrating it — confusing dilute acidic oxidation with concentrated acid dehydration is a common synthesis error.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Anhydrous solvent requirement for LiAlH₄ reductions",
        question:
          "Why must lithium aluminium hydride (`LiAlH₄`) be used in dry (anhydrous) ether rather than aqueous ethanol when reducing propanoic acid to propan-1-ol?",
        options: [
          "Propanoic acid is completely insoluble in aqueous ethanol and precipitates as a solid salt.",
          "Dry ether acts as a proton donor that directly protonates the carbonyl oxygen before reduction.",
          "LiAlH₄ reacts violently with water and protic solvents, decomposing before it reduces the acid.",
          "Aqueous ethanol oxidizes LiAlH₄ immediately into an unreactive chromium(III) complex.",
        ],
        answerIndex: 2,
        hints: [
          "Compare the reactivity of the mild reducing agent NaBH₄ with the much stronger reducing agent LiAlH₄ toward water.",
          "Think about why an aqueous acid work-up (`H⁺(aq)`) is added only AFTER the LiAlH₄ reduction finishes.",
        ],
        explanation:
          "Unlike milder NaBH₄, `LiAlH₄` is an extremely powerful hydride donor that reacts violently (exothermically releasing H₂ gas) with water or alcohols, so it must be dissolved in dry aprotic ether followed by a separate `H⁺(aq)` work-up. Writing `LiAlH₄ in water` or `LiAlH₄(aq)` is a classic IB exam mistake that loses the reagent mark.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Oxidation of secondary alcohols stops cleanly at ketones",
        question:
          "When butan-2-ol (`CH₃CH(OH)CH₂CH₃`) is heated under reflux with excess acidified potassium dichromate(VI), what colour change and organic product are observed?",
        options: [
          "No colour change (stays orange) because secondary alcohols resist oxidation under reflux.",
          "Orange to green, forming butanone (`CH₃COCH₂CH₃`) with no further oxidation.",
          "Orange to green, oxidizing completely through butanone to form butanoic acid.",
          "Green to orange, forming but-2-ene via acid-catalysed elimination of water.",
        ],
        answerIndex: 1,
        hints: [
          "Classify butan-2-ol as primary (1°), secondary (2°), or tertiary (3°).",
          "Can a ketone be oxidized further by acidified K₂Cr₂O₇ without breaking strong C−C bonds?",
        ],
        explanation:
          "Butan-2-ol is a secondary (2°) alcohol, so refluxing with acidified K₂Cr₂O₇/H⁺ oxidizes it to the ketone **butanone** (`CH₃COCH₂CH₃`) while orange Cr₂O₇²⁻ reduces to green Cr³⁺. Unlike aldehydes, ketones carry no hydrogen on the carbonyl carbon and cannot oxidize further to carboxylic acids — assuming reflux always yields a carboxylic acid is a common trap.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Design",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Multi-step ester retrosynthesis from halogenoalkane and alcohol",
        question:
          "A chemist plans to synthesize **methyl propanoate** (`CH₃CH₂COOCH₃`) using **1-chloropropane**, **methanol**, and inorganic reagents. Which reaction sequence is required?",
        options: [
          "Hydrolyse 1-chloropropane (NaOH(aq), reflux) to propan-1-ol, oxidize (excess K₂Cr₂O₇/H⁺, reflux) to propanoic acid, then reflux with methanol and conc. H₂SO₄.",
          "Oxidize methanol (excess K₂Cr₂O₇/H⁺, reflux) to methanoic acid, hydrolyse 1-chloropropane to propan-1-ol, then reflux both with conc. H₂SO₄.",
          "Dehydrate methanol with conc. H₂SO₄, add HCl to 1-chloropropane, then warm both together with aqueous NaBH₄.",
          "Reduce 1-chloropropane with LiAlH₄ in dry ether to propanal, then reflux directly with methanol and aqueous NaOH.",
        ],
        answerIndex: 0,
        hints: [
          "Disconnect methyl propanoate retrosynthetically: which fragment is the carboxylic acid (3 carbons) and which is the alcohol (1 carbon)?",
          "Trace how to convert 1-chloropropane into the 3-carbon carboxylic acid via a primary alcohol hub.",
        ],
        explanation:
          "Methyl propanoate derives from **propanoic acid** (3 carbons) and **methanol** (1 carbon). 1-chloropropane is first hydrolysed with warm NaOH(aq) under reflux to propan-1-ol, then completely oxidized under reflux with excess K₂Cr₂O₇/H⁺ to propanoic acid, and finally esterified with methanol using conc. H₂SO₄ under reflux. Swapping the acid and alcohol fragments produces propyl methanoate instead — a frequent esterification trap.",
      },
      {
        id: "r3-2-organic-mechanisms-m3-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Avoiding unselective radical halogenation in synthesis design",
        question:
          "When planning a laboratory synthesis of 2-bromopropane, why do chemists prefer starting from **propene** rather than **propane** whenever both feedstocks are available?",
        options: [
          "Propane cannot react with bromine under any conditions, even under bright ultraviolet radiation.",
          "Propene reacts via free-radical substitution at room temperature without producing any side products.",
          "Propane + HBr forms exclusively 1-bromopropane via an anti-Markovnikov carbocation intermediate.",
          "UV bromination of propane gives unselective mixtures of 1- and 2-bromopropane plus polybrominated byproducts.",
        ],
        answerIndex: 3,
        hints: [
          "Compare the selectivity of free-radical substitution on an alkane with Markovnikov electrophilic addition on an alkene.",
          "Recall the two major synthetic limitations of free-radical halogenation: positional isomers and further substitution.",
        ],
        explanation:
          "Free-radical bromination of propane under UV light is unselective, yielding a mixture of 1-bromopropane, 2-bromopropane, and polybrominated alkanes plus waste HBr. By contrast, propene + HBr undergoes clean Markovnikov electrophilic addition via the secondary carbocation to give 2-bromopropane as the major product with 100% atom economy. Thinking alkanes react cleanly with HBr is a classic misconception.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 4 — RADICAL CHAINS, ALKENES & CORE HETEROLYTIC REACTIONS [SL]
  // ===========================================================================
  {
    id: "r3-2-organic-mechanisms-m4",
    title: "MCQ Paper 4: Radical Chains, Alkenes & Core Heterolytic Reactions [SL]",
    level: "SL",
    questions: [
      {
        id: "r3-2-organic-mechanisms-m4-q01",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "free-radical-substitution",
        strategy: "Arrow notation for homolytic cleavage of halogens",
        question:
          "Which arrow notation correctly represents the homolytic cleavage of a `Br−Br` bond during UV initiation?",
        options: [
          "A single double-headed curly arrow pointing from the Br−Br bond onto one bromine atom.",
          "Two double-headed curly arrows pointing from each bromine nucleus toward the shared bond.",
          "Two single-headed fish-hook half-arrows pointing from the Br−Br bond toward each bromine atom.",
          "One straight equilibrium arrow pointing from bromine to a positively charged bromide cation.",
        ],
        answerIndex: 2,
        hints: [
          "How many electrons move to each bromine atom when a covalent bond breaks homolytically?",
        ],
        explanation:
          "Homolytic fission splits the bonding pair evenly (one electron to each Br atom), which is shown by two single-headed fish-hook half-arrows originating from the Br−Br bond and pointing to each Br atom. Using a full double-headed curly arrow depicts heterolytic cleavage (forming ions) and is a common IB drawing error.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q02",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Define",
        guideRef: "free-radical-substitution",
        strategy: "Electronic nature and net charge of free radicals",
        question:
          "Which statement accurately defines a free radical such as `Cl•` or `•CH₃` formed during alkane halogenation?",
        options: [
          "An electrically neutral reactive species containing an unpaired valence electron.",
          "A negatively charged anion that has gained one extra electron during bond fission.",
          "A positively charged cation missing two valence electrons from its outer shell.",
          "A stable noble-gas-configuration molecule with only paired non-bonding electrons.",
        ],
        answerIndex: 0,
        hints: [
          "Count the protons and electrons in a neutral chlorine atom (17 protons, 17 electrons) after Cl₂ splits evenly.",
        ],
        explanation:
          "When a neutral Cl₂ molecule splits homolytically, each chlorine atom retains its own 7 valence electrons (17 electrons total matching 17 protons), so `Cl•` and `•CH₃` are electrically neutral species possessing a single unpaired electron. Mistaking free radicals for negatively charged ions is a widespread misconception.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q03",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "free-radical-substitution",
        strategy: "Diagnostic radical count across the three stages",
        question:
          "Which row correctly pairs the change in free-radical count (reactants → products) with the three stages of free-radical substitution?",
        options: [
          "Initiation: 1 → 1 · Propagation: 0 → 2 · Termination: 2 → 0",
          "Initiation: 2 → 0 · Propagation: 1 → 1 · Termination: 0 → 2",
          "Initiation: 0 → 1 · Propagation: 1 → 2 · Termination: 2 → 1",
          "Initiation: 0 → 2 · Propagation: 1 → 1 · Termination: 2 → 0",
        ],
        answerIndex: 3,
        hints: [
          "Initiation starts from a neutral halogen molecule (zero radicals) and creates a pair of radicals.",
          "Propagation conserves radical count so the chain continues, whereas termination destroys two radicals.",
        ],
        explanation:
          "Radical counting cleanly identifies every elementary step: initiation creates two radicals from none (0 → 2), propagation consumes one radical and generates one radical (1 → 1), and termination combines two radicals into a neutral molecule (2 → 0). Reversing initiation and termination counts is a frequent careless error.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q04",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "free-radical-substitution",
        strategy: "Summing propagation steps yields the overall equation",
        question:
          "The two propagation steps for monobromination of methane are `CH₄ + Br• → •CH₃ + HBr` and `•CH₃ + Br₂ → CH₃Br + Br•`. When these two equations are added together, which intermediates cancel and what is the resulting overall equation?",
        options: [
          "HBr and CH₃Br cancel, leaving the overall equation `CH₄ + Br₂ → 2 Br• + •CH₃`.",
          "Br• and •CH₃ cancel, leaving the overall equation `CH₄ + Br₂ → CH₃Br + HBr`.",
          "CH₄ and Br₂ cancel, leaving the overall equation `•CH₃ + Br• → CH₃Br`.",
          "Only Br• cancels, leaving the overall equation `CH₄ + Br₂ → •CH₃ + CH₃Br + HBr`.",
        ],
        answerIndex: 1,
        hints: [
          "List all species appearing on the left-hand sides together and all species on the right-hand sides together.",
          "Cancel any species that appears identically on both sides of the summed equation.",
        ],
        explanation:
          "Adding both propagation steps gives `CH₄ + Br• + •CH₃ + Br₂ → •CH₃ + HBr + CH₃Br + Br•`. Both reactive radical intermediates (`Br•` and `•CH₃`) cancel out cleanly, leaving `CH₄ + Br₂ → CH₃Br + HBr`. If a student mistakenly wrote `H•` in propagation or mixed in a termination step, the equations would fail to reproduce the balanced overall stoichiometry.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q05",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "free-radical-substitution",
        strategy: "Effect of excess halogen on poly-substitution",
        question:
          "Methane is mixed with a large excess of chlorine gas (`Cl₂`) and exposed to prolonged UV light. Which organic compound accumulates as the final fully substituted product?",
        options: [
          "Chloromethane, `CH₃Cl`, because radical chains stop after one substitution.",
          "Ethane, `C₂H₆`, because excess chlorine forces methyl radicals to dimerize.",
          "Tetrachloromethane, `CCl₄`, because Cl• sequentially replaces all four H atoms.",
          "Hexachloroethane, `C₂Cl₆`, because methane undergoes electrophilic addition first.",
        ],
        answerIndex: 2,
        hints: [
          "Once CH₃Cl forms, can Cl• still abstract another hydrogen atom from CH₃Cl?",
          "Follow successive substitution when abundant Cl₂ is present: CH₄ → CH₃Cl → CH₂Cl₂ → CHCl₃ → ?",
        ],
        explanation:
          "With a large excess of chlorine under prolonged UV light, Cl• radicals repeatedly abstract remaining H atoms through `CH₃Cl → CH₂Cl₂ → CHCl₃ → CCl₄` (tetrachloromethane). A common misconception is assuming free-radical substitution stops cleanly at monochlorination regardless of reactant ratio — only a large excess of methane suppresses further substitution.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q06",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "free-radical-substitution",
        strategy: "Propagation steps for further chlorination of CH₃Cl",
        question:
          "During the UV chlorination of methane, chloromethane (`CH₃Cl`) undergoes further substitution to form dichloromethane (`CH₂Cl₂`). Which pair of equations shows the propagation steps for this conversion?",
        options: [
          "`CH₃Cl + Cl• → CH₂Cl₂ + H•`   and   `H• + Cl₂ → HCl + Cl•`",
          "`CH₃Cl + Cl• → •CH₂Cl + HCl`   and   `•CH₂Cl + Cl₂ → CH₂Cl₂ + Cl•`",
          "`CH₃Cl → •CH₃ + Cl•`   and   `•CH₃ + Cl₂ → CH₂Cl₂ + H•`",
          "`•CH₂Cl + Cl• → CH₂Cl₂`   and   `Cl• + Cl• → Cl₂`",
        ],
        answerIndex: 1,
        hints: [
          "Apply the same two propagation rules used for methane: Step 1 abstracts an H atom to form HCl; Step 2 reacts the new carbon radical with Cl₂.",
          "Eliminate any equation that generates `H•` or destroys two radicals (termination).",
        ],
        explanation:
          "Further substitution follows the exact same propagation pattern: `Cl•` abstracts an H atom from `CH₃Cl` to form `•CH₂Cl + HCl`, and then `•CH₂Cl` reacts with `Cl₂` to yield `CH₂Cl₂` while regenerating `Cl•`. Writing `H•` as a product or listing termination equations (`•CH₂Cl + Cl• → CH₂Cl₂`) are the main traps.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q07",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "free-radical-substitution",
        strategy: "Positional isomer mixture in alkane monobromination",
        question:
          "When propane (`CH₃CH₂CH₃`) reacts with bromine under UV light, monobromination produces a mixture of structural isomers. Which pair of isomers is formed?",
        options: [
          "1-bromopropane and 2-bromopropane",
          "1-bromopropane and 3-bromopropane",
          "2-bromopropane and 2-bromo-2-methylpropane",
          "1,2-dibromopropane and 1,3-dibromopropane",
        ],
        answerIndex: 0,
        hints: [
          "Examine the two distinct types of carbon positions in propane: the two terminal `−CH₃` carbons and the central `−CH₂−` carbon.",
          "Remember IUPAC numbering always starts from the end nearest the substituent.",
        ],
        explanation:
          "Propane has two chemically distinct hydrogen environments: abstracting H from either terminal methyl group gives **1-bromopropane**, while abstracting H from the central carbon gives **2-bromopropane**. Calling the terminal isomer '3-bromopropane' violates IUPAC lowest-locant numbering, and dibromopropanes are disubstituted rather than monobrominated products.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q08",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "free-radical-substitution",
        strategy: "Using molecular symmetry across C₅H₁₂ isomers to predict single monochloro product",
        question:
          "Three structural isomers of `C₅H₁₂` — pentane, 2-methylbutane, and 2,2-dimethylpropane — are each monochlorinated with `Cl₂` under UV light. Which isomer yields **only one** constitutional monochloroalkane product (`C₅H₁₁Cl`), and why?",
        options: [
          "Pentane, because all five carbon atoms lie in an unbranched chain with equal C−H bond strengths.",
          "2-methylbutane, because chlorine radicals selectively abstract hydrogen only from its tertiary carbon.",
          "Both pentane and 2,2-dimethylpropane, because both molecules have terminal methyl groups at every end.",
          "2,2-dimethylpropane, because its central carbon has no H atoms and all twelve methyl hydrogens are equivalent.",
        ],
        answerIndex: 3,
        hints: [
          "Draw `C(CH₃)₄` (2,2-dimethylpropane): does the central carbon atom bear any hydrogen atoms at all?",
          "Check whether the four outer `−CH₃` groups of `C(CH₃)₄` are chemically identical by tetrahedral symmetry.",
        ],
        explanation:
          "In 2,2-dimethylpropane (`C(CH₃)₄`), the central carbon has no hydrogens, and all four methyl groups (12 H atoms) are completely equivalent by symmetry — replacing any single H atom produces **1-chloro-2,2-dimethylpropane** exclusively. By contrast, pentane gives 3 structural isomers and 2-methylbutane gives 4; claiming chlorine radicals react solely at a tertiary carbon ignores the low selectivity of chlorination.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q09",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Explain",
        guideRef: "free-radical-substitution",
        strategy: "Why chain propagation multiplies a single initiation event",
        question:
          "In the photochemical chlorination of methane, a single absorbed UV photon can lead to the conversion of thousands of `CH₄` molecules into `CH₃Cl`. Which mechanistic feature explains this high quantum efficiency?",
        options: [
          "Each UV photon carries enough energy to cleave thousands of Cl−Cl bonds simultaneously.",
          "The second propagation step regenerates Cl•, allowing the propagation cycle to repeat until termination.",
          "Chloromethane product absorbs infrared heat and spontaneously cleaves fresh methane C−H bonds.",
          "Hydrogen chloride gas acts as a heterogeneous catalyst that breaks C−H bonds without UV light.",
        ],
        answerIndex: 1,
        hints: [
          "Look at what radical enters Propagation Step 1 and what radical exits Propagation Step 2.",
          "Why is free-radical substitution described as a 'chain reaction'?",
        ],
        explanation:
          "Although one UV photon cleaves only a single Cl₂ molecule into two `Cl•` radicals, Propagation Step 2 (`•CH₃ + Cl₂ → CH₃Cl + Cl•`) continually regenerates `Cl•`, sustaining a self-repeating chain cycle for thousands of turnovers before termination intervenes. Assuming one photon breaks multiple Cl₂ molecules confuses photon stoichiometry with chain propagation.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q10",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "free-radical-substitution",
        strategy: "Convert molar bond enthalpy into minimum single-photon energy",
        question:
          "The average `Cl−Cl` bond enthalpy is `242 kJ mol⁻¹`. Using `N_A = 6.02 × 10²³ mol⁻¹`, what is the minimum energy (in joules) of a single UV photon required to initiate homolytic cleavage of one `Cl₂` molecule?",
        options: [
          "{{4.02 * 10^(-22)}} J",
          "{{2.42 * 10^(-19)}} J",
          "{{4.02 * 10^(-19)}} J",
          "{{1.46 * 10^26}} J",
        ],
        answerIndex: 2,
        hints: [
          "First convert `242 kJ mol⁻¹` into joules per mole (`× 10³`).",
          "Divide the energy per mole by Avogadro's constant (`6.02 × 10²³ mol⁻¹`) to find the energy per single bond.",
        ],
        explanation:
          "Convert to joules: `242 kJ mol⁻¹ = 242 × 10³ J mol⁻¹`. Dividing by Avogadro's constant gives {{E = (242 * 10^3)/(6.02 * 10^23) = 4.02 * 10^(-19)}} J per bond. Forgetting the kJ-to-J conversion produces the classic trap value `4.02 × 10⁻²² J` (off by a factor of 1000), while multiplying by `N_A` yields an unphysically huge energy.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q11",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Bond polarity explains halogenoalkane reactivity vs alkanes",
        question:
          "Why does bromoethane (`CH₃CH₂Br`) react readily with warm aqueous `OH⁻`, whereas ethane (`CH₃CH₃`) shows no reaction under the same conditions?",
        options: [
          "Bromoethane contains a weak C=C π bond that attracts incoming hydroxide electrophiles.",
          "Bromine is less electronegative than carbon, giving the carbon atom a partial negative charge.",
          "Ethane is more polar than bromoethane, so water forms a protective cage around ethane.",
          "Bromine is more electronegative than carbon, creating an electrophilic Cδ⁺ atom attacked by OH⁻.",
        ],
        answerIndex: 3,
        hints: [
          "Compare the electronegativity difference in a C−Br bond versus a C−H bond.",
          "Which partial charge must carbon carry to attract an electron-rich nucleophile like `OH⁻`?",
        ],
        explanation:
          "Because bromine is more electronegative than carbon, the `Cδ⁺−Brδ⁻` bond is polar, giving carbon a partial positive charge (`δ⁺`) that attracts the lone pair of the nucleophilic `OH⁻` ion. Ethane has only essentially non-polar C−H and C−C bonds, and reversing the dipole direction onto carbon is a common student trap.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q12",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Neutral molecules with lone pairs qualify as nucleophiles",
        question:
          "Water (`H₂O`) has zero overall electrical charge. Why is water still classified as a **nucleophile** in organic reaction mechanisms?",
        options: [
          "Its oxygen atom possesses non-bonding lone pairs of electrons that it can donate to an electron-deficient carbon.",
          "Its hydrogen atoms have empty valence orbitals that accept electron pairs from alkene π bonds.",
          "Water dissociates completely into free H• and •OH radicals whenever warmed with halogenoalkanes.",
          "Its oxygen atom has an incomplete octet and pulls electron density away from polar C−X bonds.",
        ],
        answerIndex: 0,
        hints: [
          "Draw the Lewis structure of `H₂O`: how many lone pairs sit on the oxygen atom?",
        ],
        explanation:
          "A nucleophile does not need a full negative charge — having an available lone pair to donate to an electron-deficient centre is sufficient. Oxygen in `H₂O` carries two non-bonding lone pairs, allowing it to act as a neutral nucleophile (Lewis base). Assuming only negatively charged anions can be nucleophiles is a frequent misconception.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q13",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Predicting alcohol isomer from nucleophilic substitution",
        question:
          "When **2-iodopropane** (`CH₃CHICH₃`) is warmed under reflux with aqueous potassium hydroxide (`KOH(aq)`), what are the organic and inorganic products?",
        options: [
          "Propan-1-ol and potassium iodide (`KI`)",
          "Propan-2-ol and potassium iodide (`KI`)",
          "Propene and hydrogen iodide (`HI`)",
          "Propanone and solid iodine (`I₂`)",
        ],
        answerIndex: 1,
        hints: [
          "In nucleophilic substitution with aqueous KOH, `−OH` replaces `−I` at the exact same carbon position.",
          "Check which carbon atom carries the iodine atom in 2-iodopropane.",
        ],
        explanation:
          "Aqueous hydroxide ions substitute directly for the iodide leaving group on C-2 (`CH₃CHICH₃ + KOH(aq) → CH₃CH(OH)CH₃ + KI`), yielding **propan-2-ol** and potassium iodide. Naming propan-1-ol ignores the locant of the leaving group, while predicting propanone confuses substitution with oxidation.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q14",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Industrial catalytic hydrogenation of unsaturated vegetable oils",
        question:
          "In the food industry, liquid vegetable oils containing multiple `C=C` bonds are converted into firmer margarine spreads. Which reaction type, reagent, and catalyst accomplish this process?",
        options: [
          "Hydration using steam (`H₂O(g)`) over an `H₃PO₄` catalyst at 300 °C.",
          "Free-radical substitution using `Cl₂` gas under bright ultraviolet light.",
          "Nucleophilic substitution using aqueous `NaOH` heated under reflux.",
          "Hydrogenation using `H₂(g)` over a finely divided `Ni` catalyst at 150 °C.",
        ],
        answerIndex: 3,
        hints: [
          "Converting liquid unsaturated fats into higher-melting saturated fats removes `C=C` double bonds by adding hydrogen atoms.",
          "Recall the standard industrial metal catalyst and temperature for alkene hydrogenation.",
        ],
        explanation:
          "Hardening vegetable oils into margarine is industrial **catalytic hydrogenation**: adding `H₂` across `C=C` bonds over a `Ni` catalyst at 150 °C (or Pt/Pd at room temp) increases chain saturation so molecules pack more closely and melt at a higher temperature. Confusing hydration (`H₂O/H₃PO₄`) with hydrogenation (`H₂/Ni`) is a classic vocabulary trap.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q15",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Two-step laboratory hydration of ethene",
        question:
          "In a school laboratory without high-pressure reactors (300 °C, 60 atm), ethene can still be hydrated to ethanol using a two-step method. Which sequence of reagents is used?",
        options: [
          "Step 1: absorb ethene in concentrated `H₂SO₄`; Step 2: warm the resulting mixture with `H₂O`.",
          "Step 1: bubble ethene into `NaOH(aq)`; Step 2: acidify with dilute `HCl` at room temperature.",
          "Step 1: react ethene with `Br₂` in the dark; Step 2: reduce with `H₂` over a nickel catalyst.",
          "Step 1: oxidize ethene with `K₂Cr₂O₇/H⁺`; Step 2: distil immediately to collect ethanol.",
        ],
        answerIndex: 0,
        hints: [
          "Industrial hydration uses steam + `H₃PO₄` at 300 °C and 60–70 atm; recall the milder two-step acid/water lab route from the guide.",
          "Which concentrated mineral acid adds across a `C=C` double bond at room temperature before hydrolysis with water?",
        ],
        explanation:
          "In the laboratory two-step hydration, ethene first reacts by electrophilic addition with **concentrated `H₂SO₄`** (forming ethyl hydrogensulfate), which is then **warmed with `H₂O`** to hydrolyse into ethanol and regenerate `H₂SO₄`. Attempting to react ethene directly with `NaOH(aq)` fails because hydroxide is a nucleophile repelled by the electron-rich π bond.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q16",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Deducing C=C double-bond position from a vicinal dichloroalkane product",
        question:
          "An unbranched alkene reacts with chlorine (`Cl₂`) at room temperature in the dark to produce **2,3-dichloropentane** (`CH₃CHClCHClCH₂CH₃`). What is the IUPAC name of the starting alkene?",
        options: [
          "Pent-1-ene",
          "Pent-3-ene",
          "Pent-2-ene",
          "2-methylbut-2-ene",
        ],
        answerIndex: 2,
        hints: [
          "Electrophilic addition of `Cl₂` attaches one chlorine atom to each of the two carbon atoms of the original `C=C` bond.",
          "Look at the locants in `2,3-dichloropentane` and check IUPAC lowest-locant numbering on a 5-carbon chain.",
        ],
        explanation:
          "Because `Cl₂` adds across the two carbons of the `C=C` double bond, chlorine atoms at C-2 and C-3 of a 5-carbon straight chain pinpoint the double bond between C-2 and C-3 — **pent-2-ene** (`CH₃CH=CHCH₂CH₃`). Choosing 'pent-3-ene' violates IUPAC numbering (numbering from the nearer end gives pent-2-ene), and pent-1-ene would yield 1,2-dichloropentane.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q17",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Identifying the repeating unit of an addition polymer",
        question:
          "Propene (`CH₃CH=CH₂`) undergoes addition polymerization to form poly(propene). Which formula correctly shows one **repeating unit** of poly(propene)?",
        options: [
          "`−[CH(CH₃)−CH₂]−`",
          "`−[CH₂−CH₂−CH₂]−`",
          "`−[CH(CH₃)=CH]−`",
          "`−[CH₃−CH−CH₂]−`",
        ],
        answerIndex: 0,
        hints: [
          "Only the TWO carbons of the `C=C` double bond enter the main polymer backbone!",
          "Treat the `−CH₃` group as a side branch hanging off one of those two backbone carbons.",
        ],
        explanation:
          "In addition polymerization, only the two carbons of the `C=C` bond form the repeating 2-carbon backbone; the `−CH₃` group of propene remains as a pendant branch, giving `−[CH(CH₃)−CH₂]−`. Drawing a 3-carbon straight chain `−[CH₂−CH₂−CH₂]−` or leaving a double bond inside the repeating unit are classic IB polymer errors.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q18",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Hydrohalogenation of ethene with HI",
        question:
          "Ethene (`CH₂=CH₂`) reacts with gaseous hydrogen iodide (`HI`) at room temperature. Which statement correctly identifies the product, reaction type, and atom economy?",
        options: [
          "1,2-diiodoethane via free-radical substitution with 50% atom economy.",
          "Iodoethane via nucleophilic substitution with 85% atom economy.",
          "Ethane and iodine gas via redox elimination with 100% atom economy.",
          "Iodoethane via electrophilic addition with 100% atom economy.",
        ],
        answerIndex: 3,
        hints: [
          "Determine whether `Hδ⁺−Iδ⁻` acts as an electrophile or nucleophile toward ethene's π bond.",
          "Count how many products appear in `CH₂=CH₂ + HI → CH₃CH₂I` to determine atom economy.",
        ],
        explanation:
          "Ethene's electron-rich π bond attacks the `Hδ⁺` electrophile in `H−I`, yielding a single saturated product **iodoethane** (`CH₃CH₂I`) by **electrophilic addition** with **100% atom economy**. Predicting 1,2-diiodoethane confuses `HI` with `I₂`, and calling it nucleophilic substitution confuses alkenes with halogenoalkanes.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q19",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Describe",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Role of σ vs π bonds during electrophilic addition",
        question:
          "When hydrogen bromide (`HBr`) undergoes electrophilic addition to ethene (`CH₂=CH₂`), which covalent bonds break and which bonds remain intact or form?",
        options: [
          "Both the C−C σ bond and C=C π bond break, and two C−Br bonds form.",
          "The weaker C=C π bond and H−Br bond break while the C−C σ bond stays intact, forming one C−H and one C−Br σ bond.",
          "One C−H σ bond and the H−Br bond break while the C=C π bond stays intact, forming H₂ and bromoethene.",
          "Only the H−Br bond breaks heterolytically, forming an ionic salt without altering the C=C double bond.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the strength of the C=C π bond (~266 kJ mol⁻¹) versus the C−C σ bond (~346 kJ mol⁻¹).",
          "Inspect the structure of the product bromoethane (`CH₃−CH₂Br`): is the carbon–carbon bond still a single σ bond?",
        ],
        explanation:
          "During electrophilic addition, only the weaker, exposed **π bond** of C=C breaks (alongside the H−Br σ bond), while the stronger **C−C σ bond remains intact** as two new σ bonds (C−H and C−Br) form. Claiming both σ and π bonds break would cleave the molecule into separate 1-carbon fragments.",
      },
      {
        id: "r3-2-organic-mechanisms-m4-q20",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Distinguishing alkane, alkene, and halogenoalkane with diagnostic tests",
        question:
          "Three unlabelled bottles contain **cyclohexane**, **cyclohexene**, and **1-bromocyclohexane**. Test 1 adds `Br₂` in an organic solvent in the dark; Test 2 warms a fresh sample with `NaOH(aq)`, acidifies with `HNO₃(aq)`, and adds `AgNO₃(aq)`. Which set of positive results correctly identifies the three liquids?",
        options: [
          "Cyclohexane passes Test 1; cyclohexene passes Test 2; 1-bromocyclohexane fails both tests.",
          "1-bromocyclohexane passes Test 1; cyclohexane passes Test 2; cyclohexene passes both tests.",
          "Cyclohexene decolourizes Br₂ in Test 1; 1-bromocyclohexane forms a cream AgBr precipitate in Test 2; cyclohexane fails both tests.",
          "Both cyclohexene and 1-bromocyclohexane decolourize Br₂ in Test 1; cyclohexane forms a cream precipitate in Test 2.",
        ],
        answerIndex: 2,
        hints: [
          "Which compound has a `C=C` π bond capable of rapidly decolourizing `Br₂` in the dark?",
          "Which compound releases free `Br⁻` ions when hydrolysed by warm `NaOH(aq)` so `Ag⁺` precipitates cream `AgBr`?",
        ],
        explanation:
          "Only **cyclohexene** contains a C=C π bond and decolourizes `Br₂` in the dark (Test 1). Only **1-bromocyclohexane** undergoes nucleophilic substitution with warm `NaOH(aq)` to release `Br⁻`, producing a cream `AgBr` precipitate with `AgNO₃(aq)` (Test 2). Saturated **cyclohexane** gives no reaction in either dark test — thinking a C−Br bond decolourizes Br₂ is a common error.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 5 — HL MECHANISMS: LEWIS THEORY, SN1/SN2, CARBOCATIONS & ARENES [HL]
  // ===========================================================================
  {
    id: "r3-2-organic-mechanisms-m5",
    title: "MCQ Paper 5: HL Mechanisms — Lewis Theory, SN1/SN2, Carbocations & Arenes [HL]",
    level: "HL",
    questions: [
      {
        id: "r3-2-organic-mechanisms-m5-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Lewis acid–base roles in transition-metal complex formation",
        question:
          "In the complex-ion reaction `Fe³⁺(aq) + 6 CN⁻(aq) → [Fe(CN)₆]³⁻(aq)`, how are `Fe³⁺` and `CN⁻` classified according to the Lewis acid–base theory?",
        options: [
          "Fe³⁺ is a Lewis base (electron-pair donor); CN⁻ is a Lewis acid (electron-pair acceptor).",
          "Fe³⁺ is a Lewis acid (electron-pair acceptor); CN⁻ is a Lewis base (electron-pair donor).",
          "Both Fe³⁺ and CN⁻ act as Lewis acids by donating protons to form coordinate bonds.",
          "Fe³⁺ is a Brønsted–Lowry acid releasing H⁺; CN⁻ is a free radical sharing one electron.",
        ],
        answerIndex: 1,
        hints: [
          "Identify which species supplies the non-bonding lone pair to form each coordinate covalent bond.",
        ],
        explanation:
          "Each `CN⁻` ligand donates a lone pair of electrons (Lewis base / nucleophile) into vacant orbitals of the electron-deficient metal cation `Fe³⁺` (Lewis acid / electrophile). Reversing Lewis acid (acceptor) and Lewis base (donor) is the most common mistake in complex-ion classification.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Distinguishing Lewis acids from Brønsted–Lowry acids",
        question:
          "Boron trifluoride (`BF₃`) is classified as a **Lewis acid**, yet it cannot act as a **Brønsted–Lowry acid**. Why does this distinction arise?",
        options: [
          "BF₃ contains a full lone pair on boron that donates electrons to protons without ionizing.",
          "BF₃ is an ionic solid that donates hydroxide ions rather than hydrogen ions in solution.",
          "BF₃ donates a single unpaired electron to form free radicals instead of accepting protons.",
          "BF₃ has no hydrogen atom to donate as H⁺, but boron's incomplete octet accepts an electron pair.",
        ],
        answerIndex: 3,
        hints: [
          "Recall the Brønsted–Lowry definition of an acid (proton donor) versus the Lewis definition (electron-pair acceptor).",
          "Count the valence electrons around boron in `BF₃` (only 6 electrons — an empty orbital).",
        ],
        explanation:
          "A Brønsted–Lowry acid must donate a proton (`H⁺`), which `BF₃` lacks; however, boron has only 6 valence electrons and an empty orbital, allowing it to accept an electron pair as a Lewis acid. Assuming all acids must contain ionizable hydrogen atoms misses the wider scope of Lewis theory.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Lewis acid activation of halogen molecules by AlCl₃",
        question:
          "When anhydrous aluminium chloride (`AlCl₃`) activates chlorine (`Cl₂`) to generate an electrophilic chlorine species (`Cl₂ + AlCl₃ → Cl⁺ + AlCl₄⁻`), what electronic role does `AlCl₃` perform?",
        options: [
          "AlCl₃ acts as a Lewis acid, accepting a lone pair from Cl₂ into aluminium's incomplete octet.",
          "AlCl₃ acts as a Lewis base, donating a lone pair from aluminium to polarize the Cl−Cl bond.",
          "AlCl₃ acts as a UV sensitizer, causing homolytic cleavage of Cl₂ into two neutral Cl• radicals.",
          "AlCl₃ acts as a reducing agent, donating two electrons to turn Cl₂ into two Cl⁻ anions.",
        ],
        answerIndex: 0,
        hints: [
          "Count the valence electrons around Al in `AlCl₃` (3 covalent bonds = 6 electrons).",
          "How does `AlCl₃` become the 4-coordinate `AlCl₄⁻` ion?",
        ],
        explanation:
          "Aluminium in `AlCl₃` has an incomplete octet (6 valence electrons) and acts as a **Lewis acid** (electron-pair acceptor), accepting a lone pair from one Cl atom of `Cl₂` to heterolytically cleave the bond and form `AlCl₄⁻`. Treating `AlCl₃` as a radical initiator confuses Lewis-acid activation with UV homolysis.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Secondary halogenoalkanes react via a mixed SN1/SN2 pathway",
        question:
          "Which halogenoalkane reacts with aqueous hydroxide ions via a **mixture of both SN1 and SN2 mechanisms** depending on solvent polarity and nucleophile concentration?",
        options: [
          "1-bromopentane, `CH₃(CH₂)₃CH₂Br`",
          "Iodomethane, `CH₃I`",
          "2-bromopentane, `CH₃CH(Br)CH₂CH₂CH₃`",
          "2-bromo-2-methylbutane, `(CH₃)₂C(Br)CH₂CH₃`",
        ],
        answerIndex: 2,
        hints: [
          "Classify the carbon bonded to the halogen in each compound as methyl, primary (1°), secondary (2°), or tertiary (3°).",
        ],
        explanation:
          "2-bromopentane is a **secondary (2°)** halogenoalkane (its C−Br carbon is bonded to two other carbons), so it lies in the intermediate regime between primary substrates (SN2) and tertiary substrates (SN1) and reacts by a mixture of both pathways. Confusing 2-bromopentane with tertiary 2-bromo-2-methylbutane is a frequent structural-classification error.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Dual electronic and steric rationale for 1° SN2 preference",
        question:
          "Why does primary **bromoethane** (`CH₃CH₂Br`) react overwhelmingly by the **SN2** pathway rather than the **SN1** pathway?",
        options: [
          "Minimal steric crowding permits backside attack, while a primary carbocation `CH₃CH₂⁺` is far too unstable to form.",
          "A primary carbocation `CH₃CH₂⁺` is stabilized by three methyl groups, allowing rapid concerted backside attack.",
          "Primary substrates cannot dissolve in polar solvents, preventing heterolytic cleavage of the C−Br bond.",
          "Hydroxide ions are too weak to react with a carbocation, forcing them to attack bromoethane directly.",
        ],
        answerIndex: 0,
        hints: [
          "Evaluate both the steric accessibility of the `−CH₂Br` carbon and the stability of the hypothetical `CH₃CH₂⁺` carbocation.",
          "How many electron-donating alkyl groups would stabilize `CH₃CH₂⁺`?",
        ],
        explanation:
          "Bromoethane has two small H atoms on the C−Br carbon, so nucleophiles easily execute 180° backside SN2 attack; meanwhile, SN1 would require forming a highly unstable primary carbocation (`CH₃CH₂⁺`, only one +I alkyl group) with a huge activation barrier. Saying primary substrates undergo SN2 solely because of solvent insolubility misses the steric and electronic reasons.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Steric hindrance and +I stabilization explain 3° SN1 preference",
        question:
          "Why does tertiary **2-chloro-2-methylpropane**, `(CH₃)₃CCl`, hydrolyse via **SN1** instead of **SN2**?",
        options: [
          "The C−Cl bond is weaker than C−I, so chlorine departs before any solvent molecules collide.",
          "The three methyl groups withdraw electron density, making the central carbon strongly negative.",
          "Tertiary halogenoalkanes react only in polar aprotic solvents that force a two-step mechanism.",
          "Three bulky methyl groups sterically block backside attack while stabilizing the 3° carbocation via +I effect.",
        ],
        answerIndex: 3,
        hints: [
          "Think about what blocks the 180° backside trajectory required for SN2.",
          "Think about how three alkyl groups affect the positive charge on `(CH₃)₃C⁺`.",
        ],
        explanation:
          "In `(CH₃)₃CCl`, three bulky methyl groups crowd the rear of the C−Cl carbon, preventing SN2 backside approach; simultaneously, those three alkyl groups donate electron density (+I inductive effect) to disperse the positive charge on the trigonal planar `(CH₃)₃C⁺` intermediate, lowering the SN1 activation barrier. Claiming alkyl groups are electron-withdrawing reverses the sign of the +I effect.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Interpreting the two-peak potential energy diagram of SN1",
        question:
          "On the potential energy profile of a two-step **SN1** hydrolysis reaction, how do the two activation energy barriers (`E_a1` for Step 1 and `E_a2` for Step 2) compare, and what does the larger barrier represent?",
        options: [
          "`E_a2 > E_a1`; the fast initial loss of halide is followed by a slow rate-determining nucleophilic attack.",
          "`E_a1 > E_a2`; the slow rate-determining heterolysis of C−X to form the carbocation has the higher barrier.",
          "`E_a1 = E_a2`; both elementary steps proceed at identical rates because both appear in the rate law.",
          "`E_a1 > E_a2`; the first peak represents a 5-coordinate transition state containing the incoming OH⁻ ion.",
        ],
        answerIndex: 1,
        hints: [
          "Which step of SN1 is the slow rate-determining step (RDS): breaking C−X or trapping the carbocation with `Nu⁻`?",
          "Does the slower step have a larger or smaller activation energy barrier?",
        ],
        explanation:
          "Step 1 (endothermic heterolytic cleavage of the C−X bond to form the carbocation intermediate) is the slow rate-determining step, so `E_a1 > E_a2`. Step 2 (capture of the reactive carbocation by the nucleophile) is fast with a small barrier `E_a2`. Placing the higher peak on Step 2 contradicts the unimolecular rate equation `rate = k[RX]`.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "How polar protic solvents accelerate SN1 reactions",
        question:
          "Why does conducting an **SN1** hydrolysis in a **polar protic** solvent such as water or ethanol significantly increase the reaction rate compared with a non-polar or aprotic solvent?",
        options: [
          "Polar protic solvents leave the anionic nucleophile unsolvated so it can perform faster backside attack.",
          "Polar protic solvents supply UV photons that cleave the C−X bond homolytically into radicals.",
          "Polar protic solvents stabilize both the carbocation intermediate and the departing halide via ion–dipole and H-bonding.",
          "Polar protic solvents form covalent ester intermediates that bypass carbocation formation entirely.",
        ],
        answerIndex: 2,
        hints: [
          "What charged species are developing during the rate-determining step `R₃C−X → R₃C⁺ + X⁻`?",
          "How do O−H dipoles and lone pairs on water or ethanol interact with cations and halide anions?",
        ],
        explanation:
          "Polar protic solvents (`H₂O`, ethanol) strongly solvate BOTH ions developing in Step 1 — stabilizing `R₃C⁺` via ion–dipole attractions and stabilizing the departing `X⁻` via hydrogen bonding — which lowers the transition-state energy and speeds up SN1. Describing the nucleophile as 'unsolvated' describes polar aprotic solvents favouring SN2, a classic solvent-effect swap.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Classifying polar aprotic vs polar protic solvents",
        question:
          "Which list consists **exclusively** of **polar aprotic** solvents that favour an **SN2** mechanism?",
        options: [
          "Water, ethanol, and methanol",
          "Propanone, water, and dimethyl sulfoxide (DMSO)",
          "Ethanol, dimethylformamide (DMF), and propanone",
          "Propanone, dimethyl sulfoxide (DMSO), and dimethylformamide (DMF)",
        ],
        answerIndex: 3,
        hints: [
          "A polar protic solvent contains an `O−H` or `N−H` bond capable of hydrogen-bond donation.",
          "Eliminate every list containing `H₂O`, ethanol, or methanol.",
        ],
        explanation:
          "Propanone (`CH₃COCH₃`), DMSO (`(CH₃)₂SO`), and DMF (`HCON(CH₃)₂`) are polar molecules with no `O−H` or `N−H` protons, so they are **polar aprotic** solvents that avoid cage-solvating anionic nucleophiles and accelerate SN2. Including water or alcohols in the list introduces polar protic solvents that hydrogen-bond to anions.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Proportional scaling with SN2 second-order rate equation",
        question:
          "1-bromopropane reacts with hydroxide ions in propanone via an SN2 mechanism (`rate = k[C₃H₇Br][OH⁻]`). If `[C₃H₇Br]` is **halved** and `[OH⁻]` is **quadrupled** at constant temperature, how does the initial rate change?",
        options: [
          "The initial rate doubles (multiplies by a factor of 2).",
          "The initial rate is halved (multiplies by a factor of 0.5).",
          "The initial rate quadruples (multiplies by a factor of 4).",
          "The initial rate stays unchanged (multiplies by a factor of 1).",
        ],
        answerIndex: 0,
        hints: [
          "Substitute `0.5 × [C₃H₇Br]` and `4 × [OH⁻]` directly into the SN2 rate equation.",
          "Compute the combined scaling factor `0.5 × 4`.",
        ],
        explanation:
          "Because SN2 is first order in both reactants, the new rate equals `k(0.5[RX])(4[OH⁻]) = (0.5 × 4) × original rate = 2 × original rate`. Answering 'halved' mistakenly uses the SN1 rate law (ignoring `[OH⁻]`), while answering 'quadrupled' ignores the halving of `[C₃H₇Br]`.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Overall order and rate-constant units for SN1 reactions",
        question:
          "Tertiary 2-iodo-2-methylpropane hydrolyses in aqueous ethanol exclusively via an **SN1** mechanism. What are the **overall reaction order** and the **units of the rate constant `k`** (when concentration is in `mol dm⁻³` and time in `s`)?",
        options: [
          "Overall order = 2; units of `k` = `dm³ mol⁻¹ s⁻¹`",
          "Overall order = 1; units of `k` = `mol dm⁻³ s⁻¹`",
          "Overall order = 1; units of `k` = `s⁻¹`",
          "Overall order = 0; units of `k` = `mol dm⁻³ s⁻¹`",
        ],
        answerIndex: 2,
        hints: [
          "Write the SN1 rate law: `rate = k[RX]` and rearrange for `k = rate / [RX]`.",
          "Cancel `mol dm⁻³` from numerator (`mol dm⁻³ s⁻¹`) and denominator (`mol dm⁻³`).",
        ],
        explanation:
          "An SN1 reaction is unimolecular with `rate = k[RX]`, so it is **1st order overall**. Rearranging gives `k = (mol dm⁻³ s⁻¹) / (mol dm⁻³) = s⁻¹`. Choosing 2nd order with `dm³ mol⁻¹ s⁻¹` confuses SN1 with SN2, while giving `mol dm⁻³ s⁻¹` gives the units of rate (or a zero-order `k`) rather than a first-order `k`.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Leaving-group C−X trend applies identically to tertiary SN1 substrates",
        question:
          "Separate samples of tertiary `2-chloro-2-methylpropane`, `2-bromo-2-methylpropane`, and `2-iodo-2-methylpropane` are warmed with aqueous silver nitrate in ethanol. In what order do the silver halide precipitates appear from fastest to slowest?",
        options: [
          "White AgCl fastest → cream AgBr next → yellow AgI slowest.",
          "Yellow AgI fastest → cream AgBr next → white AgCl slowest.",
          "All three precipitate at the exact same rate because all form the same tertiary carbocation.",
          "Cream AgBr fastest → yellow AgI next → white AgCl slowest.",
        ],
        answerIndex: 1,
        hints: [
          "Does the C−X bond break in the rate-determining step of an SN1 reaction?",
          "Compare C−I (228), C−Br (285), and C−Cl (324 kJ mol⁻¹) and recall the colours of AgI, AgBr, and AgCl.",
        ],
        explanation:
          "Because Step 1 (C−X heterolysis) is the rate-determining step of SN1, the exact same bond-enthalpy trend `R−I > R−Br > R−Cl` governs both SN1 and SN2! The weakest C−I bond breaks fastest (yellow `AgI`), then C−Br (cream `AgBr`), and C−Cl slowest (white `AgCl`). Assuming all three react equally fast because they share the same `(CH₃)₃C⁺` carbocation forgets that breaking C−X determines `E_a1`.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Carbocation stability order and +I inductive stabilization",
        question:
          "Which sequence correctly ranks these four carbocations from **most stable to least stable**, and what electronic effect accounts for this order?",
        options: [
          "`(CH₃)₃C⁺ > (CH₃)₂CH⁺ > CH₃CH₂⁺ > CH₃⁺`, due to the positive inductive (+I) electron-donating effect of alkyl groups.",
          "`CH₃⁺ > CH₃CH₂⁺ > (CH₃)₂CH⁺ > (CH₃)₃C⁺`, due to reduced steric crowding around the positively charged carbon.",
          "`(CH₃)₃C⁺ > (CH₃)₂CH⁺ > CH₃CH₂⁺ > CH₃⁺`, due to the negative inductive (−I) electron-withdrawing effect of methyl groups.",
          "`CH₃CH₂⁺ > (CH₃)₂CH⁺ > (CH₃)₃C⁺ > CH₃⁺`, due to delocalization of π electrons across C−H bonds.",
        ],
        answerIndex: 0,
        hints: [
          "Classify each carbocation as 3°, 2°, 1°, or methyl.",
          "Does pushing electron density TOWARD a positive charge (+I) stabilize or destabilize a cation?",
        ],
        explanation:
          "Alkyl groups donate electron density through σ bonds (**+I positive inductive effect**), dispersing the concentrated positive charge on `C⁺`. More alkyl substituents provide stronger stabilization, giving `3° (CH₃)₃C⁺ > 2° (CH₃)₂CH⁺ > 1° CH₃CH₂⁺ > methyl CH₃⁺`. Reversing the order or calling alkyl groups electron-withdrawing (−I) are frequent HL exam errors.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Applying Markovnikov's rule to catalytic hydration of unsymmetrical alkenes",
        question:
          "When **hex-1-ene** (`CH₃CH₂CH₂CH₂CH=CH₂`) undergoes acid-catalysed hydration with steam (`H₂O(g)`, `H₃PO₄` catalyst, 300 °C, 60 atm), what is the **major** organic product?",
        options: [
          "Hexan-1-ol",
          "Hexan-3-ol",
          "Hexane-1,2-diol",
          "Hexan-2-ol",
        ],
        answerIndex: 3,
        hints: [
          "Treat `H−OH` just like `H−Br` in Markovnikov's rule: where does `H⁺` add first?",
          "Compare forming a secondary carbocation at C-2 versus a primary carbocation at C-1.",
        ],
        explanation:
          "Markovnikov's rule applies to alkene hydration (`H−OH`) just as to `H−X`: `H⁺` adds preferentially to C-1 (`=CH₂`, two H atoms) to generate the more stable secondary carbocation at C-2, which is then trapped by water to yield **hexan-2-ol** as the major product. Predicting hexan-1-ol corresponds to the minor primary-carbocation pathway.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Tertiary vs secondary carbocation competition in Markovnikov addition",
        question:
          "What is the IUPAC name of the **major** product formed when **2-methylpent-2-ene**, `(CH₃)₂C=CHCH₂CH₃`, reacts with hydrogen iodide (`HI`) at room temperature?",
        options: [
          "3-iodo-2-methylpentane",
          "2-iodo-2-methylpentane",
          "1-iodo-2-methylpentane",
          "2,3-diiodo-2-methylpentane",
        ],
        answerIndex: 1,
        hints: [
          "Count how many hydrogen atoms are attached to C-2 (`(CH₃)₂C=`, zero H) versus C-3 (`=CH−`, one H).",
          "Compare the carbocation formed by protonating C-3 (3° at C-2) versus protonating C-2 (2° at C-3).",
        ],
        explanation:
          "Protonating C-3 (which already has 1 H vs 0 H on C-2) produces the more stable **tertiary carbocation** `(CH₃)₂C⁺−CH₂CH₂CH₃` (three +I alkyl groups) instead of the secondary carbocation at C-3. `I⁻` then attacks C-2 to give **2-iodo-2-methylpentane**. Choosing 3-iodo-2-methylpentane gives the minor secondary-carbocation product.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Combining alkene symmetry with planar carbocation stereochemistry",
        question:
          "Which alkene reacts with `HCl` to produce a **racemic mixture of chiral 2-chlorobutane** as its **sole** constitutional product (zero regioisomeric side product)?",
        options: [
          "But-1-ene (`CH₃CH₂CH=CH₂`)",
          "2-methylpropene (`(CH₃)₂C=CH₂`)",
          "But-2-ene (`CH₃CH=CHCH₃`)",
          "Propene (`CH₃CH=CH₂`)",
        ],
        answerIndex: 2,
        hints: [
          "To get ZERO constitutional regioisomers, the two carbons of the `C=C` bond must be chemically identical by symmetry.",
          "Verify that C-2 of 2-chlorobutane (`CH₃CH(Cl)CH₂CH₃`) is bonded to four different groups, making planar `Cl⁻` attack yield a racemic mixture.",
        ],
        explanation:
          "**But-2-ene** is symmetrical across C-2 and C-3, so protonating either alkene carbon yields the identical trigonal planar secondary carbocation `CH₃C⁺HCH₂CH₃`. Equal attack by `Cl⁻` from above and below the plane gives a 50:50 racemic mixture of chiral 2-chlorobutane with NO 1-chlorobutane byproduct. Students often pick but-1-ene, forgetting that but-1-ene also yields minor 1-chlorobutane.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Hybridization changes of the attacked carbon during benzene nitration",
        question:
          "During the two-step nitration of benzene (`C₆H₆ → arenium ion → C₆H₅NO₂`), how does the hybridization of the ring carbon bonded to the incoming `−NO₂` group change across the mechanism?",
        options: [
          "sp³ (benzene) → sp² (arenium ion) → sp³ (nitrobenzene)",
          "sp² (benzene) → sp (arenium ion) → sp² (nitrobenzene)",
          "sp² (benzene) → sp² (arenium ion) → sp³ (nitrobenzene)",
          "sp² (benzene) → sp³ (arenium ion) → sp² (nitrobenzene)",
        ],
        answerIndex: 3,
        hints: [
          "Count the electron domains around the attacked carbon in flat benzene (3 domains) versus in the arenium ion bonded to both H and NO₂ (4 single bonds).",
          "Recall how expelling H⁺ in Step 2 restores the planar aromatic ring in nitrobenzene.",
        ],
        explanation:
          "In planar benzene every carbon is **sp²**. When the π ring forms a new σ bond to `NO₂⁺`, the attacked carbon now has four single bonds (two ring C−C, one C−H, one C−NO₂), becoming tetrahedral **sp³**. Expelling `H⁺` in Step 2 restores the planar **sp²** aromatic ring in nitrobenzene. Assuming the arenium carbon stays sp² ignores why the delocalized horseshoe must open at that carbon.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Stoichiometry of nitronium ion generation in excess conc. H₂SO₄",
        question:
          "In concentrated sulfuric acid, the water produced during nitronium ion generation is itself protonated to hydronium (`H₃O⁺`). Which overall equilibrium equation is correctly balanced for generating `NO₂⁺` using two moles of `H₂SO₄`?",
        options: [
          "`HNO₃ + 2 H₂SO₄ ⇌ NO₂⁺ + H₂O + 2 HSO₄⁻`",
          "`HNO₃ + 2 H₂SO₄ ⇌ NO₂⁺ + H₃O⁺ + 2 HSO₄⁻`",
          "`2 HNO₃ + H₂SO₄ ⇌ 2 NO₂⁺ + H₃O⁺ + SO₄²⁻`",
          "`HNO₃ + 2 H₂SO₄ ⇌ NO₃⁻ + H₃O⁺ + 2 HSO₄⁻`",
        ],
        answerIndex: 1,
        hints: [
          "Start from `HNO₃ + H₂SO₄ → NO₂⁺ + HSO₄⁻ + H₂O` and add a second proton transfer: `H₂O + H₂SO₄ → H₃O⁺ + HSO₄⁻`.",
          "Check both atom balance (especially H and O) and total charge balance (0 on left = 0 on right).",
        ],
        explanation:
          "Combining `HNO₃ + H₂SO₄ → NO₂⁺ + HSO₄⁻ + H₂O` with `H₂O + H₂SO₄ → H₃O⁺ + HSO₄⁻` gives `HNO₃ + 2 H₂SO₄ ⇌ NO₂⁺ + H₃O⁺ + 2 HSO₄⁻` (5 H on each side, 11 O on each side, net charge 0 = +1 +1 −2). Leaving `H₂O` unprotonated with `2 HSO₄⁻` violates both hydrogen and charge balance.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Identify",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Exact electron-pair source restoring aromaticity in Step 2 of nitration",
        question:
          "In Step 2 (fast rearomatization) of benzene nitration, which exact curly arrow correctly restores the delocalized 6-π-electron aromatic ring of nitrobenzene?",
        options: [
          "A curly arrow from the C−H σ bond on the sp³ ring carbon back into the ring, expelling H⁺.",
          "A curly arrow from the C−NO₂ σ bond back into the ring, expelling an NO₂⁻ anion.",
          "A curly arrow from the positive charge inside the ring outward onto the hydrogen atom.",
          "A curly arrow from an HSO₄⁻ lone pair into the ring to add a second substituent.",
        ],
        answerIndex: 0,
        hints: [
          "Where are the two electrons currently located that must return to the ring to complete six delocalized π electrons?",
          "Remember curly arrows ALWAYS start on an electron pair (bond or lone pair), NEVER on a `+` charge!",
        ],
        explanation:
          "To restore the 6-π-electron aromatic system, the two electrons in the **C−H σ bond** on the tetrahedral sp³ carbon move back into the ring (arrow from C−H bond to the ring), releasing `H⁺` to `HSO₄⁻`. Starting a curly arrow on the `+` sign reverses electron flow, and breaking C−NO₂ would merely revert to benzene.",
      },
      {
        id: "r3-2-organic-mechanisms-m5-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Predict",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Steering a secondary halogenoalkane toward SN2 via nucleophile & solvent control",
        question:
          "Secondary **2-bromobutane** can hydrolyse by competing SN1 and SN2 pathways. Which choice of reaction conditions maximizes the proportion reacting by the **SN2** mechanism?",
        options: [
          "Dilute neutral `H₂O` in polar protic ethanol heated gently.",
          "Pure boiling water with no added hydroxide ions.",
          "Concentrated `OH⁻` (strong anionic nucleophile) in polar aprotic propanone or DMSO.",
          "Concentrated `H₂SO₄` at 170 °C in the presence of aqueous `AgNO₃`.",
        ],
        answerIndex: 2,
        hints: [
          "Compare how nucleophile strength/concentration and solvent class affect SN2 (`rate = k[RX][Nu⁻]`) versus SN1 (`rate = k[RX]`).",
          "Which solvent leaves `OH⁻` unsolvated and highly nucleophilic while failing to strongly stabilize a carbocation?",
        ],
        explanation:
          "Because SN2 rate depends directly on nucleophile strength and concentration (`rate = k[RX][OH⁻]`), using **concentrated anionic `OH⁻`** in a **polar aprotic solvent** (propanone or DMSO) dramatically accelerates SN2 while suppressing carbocation formation (SN1). Using neutral `H₂O` in polar protic ethanol favours SN1 instead.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 6 — MULTI-STEP SYNTHESIS, RETROSYNTHESIS & MIXED EXAM [SL + HL]
  // ===========================================================================
  {
    id: "r3-2-organic-mechanisms-m6",
    title: "MCQ Paper 6: Multi-Step Organic Synthesis, Retrosynthesis & Mixed Exam [SL + HL]",
    level: "HL",
    questions: [
      {
        id: "r3-2-organic-mechanisms-m6-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Define",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Meaning of the open retrosynthetic arrow (⇒)",
        question:
          "In a retrosynthetic plan written as `Target Molecule ⇒ Precursor`, what does the open double-lined arrow (`⇒`) specifically signify?",
        options: [
          "The target molecule decomposes spontaneously into the precursor at high temperature.",
          "The target molecule and precursor exist in a rapid dynamic equilibrium.",
          "Two electrons move from the target molecule onto the precursor in one step.",
          "The target molecule can be synthesized from the precursor via a known reaction.",
        ],
        answerIndex: 3,
        hints: [
          "Recall how retrosynthesis works: do you plan forward from starting material or backward from the target molecule?",
        ],
        explanation:
          "The open retrosynthetic arrow (`⇒`) means **'is synthesized from'**, allowing a chemist to step backwards one functional-group interconversion at a time from the target molecule to a simpler precursor. Confusing `⇒` with a reversible equilibrium arrow (`⇌`) or a forward reaction arrow (`→`) reverses the direction of the synthesis.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Alcohols as the central hub in IB organic synthesis",
        question:
          "Which homologous series acts as the central synthetic 'hub' in IB multi-step organic synthesis because it can be converted in a single step into alkenes, aldehydes/ketones, carboxylic acids, and esters?",
        options: [
          "Alkanes",
          "Alcohols",
          "Arenes",
          "Amines",
        ],
        answerIndex: 1,
        hints: [
          "Which functional group can undergo dehydration to an alkene, oxidation to a carbonyl or acid, and condensation with an acid to an ester?",
        ],
        explanation:
          "**Alcohols** are the central synthetic hub: they are formed from alkenes, halogenoalkanes, aldehydes, ketones, and carboxylic acids, and can in turn be dehydrated to alkenes, oxidized to aldehydes/ketones/carboxylic acids, or esterified with carboxylic acids. Alkanes are unreactive and lack selective single-step functional-group conversions.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Intermolecular forces explain aldehyde separation by distillation",
        question:
          "Why does **immediate distillation** allow **ethanal** (`CH₃CHO`) to be isolated cleanly during the acidified dichromate oxidation of **ethanol** (`CH₃CH₂OH`) before it oxidizes further to ethanoic acid?",
        options: [
          "Ethanal cannot form intermolecular hydrogen bonds with itself, giving it a much lower boiling point than ethanol or ethanoic acid.",
          "Ethanal has a larger molar mass than ethanol, causing it to sink immediately out of the aqueous dichromate layer.",
          "Ethanal forms stronger hydrogen bonds than ethanoic acid, allowing it to condense selectively in the distillation head.",
          "Ethanal reacts with dilute sulfuric acid to form a volatile gas that cannot be oxidized by Cr₂O₇²⁻.",
        ],
        answerIndex: 0,
        hints: [
          "Compare the intermolecular forces between molecules of ethanal (dipole–dipole) versus ethanol and ethanoic acid (hydrogen bonding).",
          "Which liquid evaporates first as the flask is gently warmed?",
        ],
        explanation:
          "Because ethanal lacks an `O−H` bond, it cannot hydrogen-bond to other ethanal molecules and therefore boils far lower — around 20 °C compared with 78 °C for ethanol and 118 °C for ethanoic acid. Distilling off ethanal as soon as it forms physically removes it from the hot dichromate before further oxidation can occur. Claiming ethanal has stronger hydrogen bonding is a classic IMF misconception.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Chromium species and oxidation state change in alcohol oxidation",
        question:
          "When a primary or secondary alcohol is warmed with acidified potassium dichromate(VI), the mixture changes from **orange to green**. Which chromium species and oxidation-state change produce this colour change?",
        options: [
          "Orange `Cr³⁺` (+3) is oxidized to green `Cr₂O₇²⁻` (+6).",
          "Orange `CrO₄²⁻` (+4) is reduced to green `Cr²⁺` (+2).",
          "Orange `Cr₂O₇²⁻` (+6) is reduced to green `Cr³⁺` (+3).",
          "Orange `Cr₂O₇²⁻` (+7) is reduced to green `CrO₂` (+4).",
        ],
        answerIndex: 2,
        hints: [
          "Calculate the oxidation state of Cr in `Cr₂O₇²⁻`: `2x + 7(−2) = −2`.",
          "As the alcohol is oxidized, the dichromate oxidizing agent itself must be reduced (oxidation state decreases).",
        ],
        explanation:
          "In `Cr₂O₇²⁻`, each chromium has oxidation state **+6** (orange). During alcohol oxidation, dichromate acts as the oxidizing agent and is reduced to aqueous **`Cr³⁺`** (oxidation state **+3**, green). Reversing the direction (claiming Cr is oxidized from +3 to +6) or miscalculating dichromate as +7 are frequent redox traps.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Comparing reflux oxidation outcomes across 1°, 2°, and 3° alcohol isomers",
        question:
          "Three structural isomers of `C₄H₉OH` — **butan-1-ol**, **butan-2-ol**, and **2-methylpropan-2-ol** — are each heated under reflux with excess acidified `K₂Cr₂O₇/H⁺`. What are the respective organic outcomes?",
        options: [
          "Butanal · butanone · 2-methylpropanal",
          "Butanoic acid · butanone · no reaction (stays orange)",
          "Butanoic acid · butanoic acid · 2-methylpropanone",
          "Butan-1-ol (no reaction) · butanone · 2-methylpropanoic acid",
        ],
        answerIndex: 1,
        hints: [
          "Classify each alcohol as primary (1°), secondary (2°), or tertiary (3°).",
          "Remember that reflux with excess dichromate drives a 1° alcohol all the way past the aldehyde to a carboxylic acid.",
        ],
        explanation:
          "Under reflux with excess acidified dichromate, primary **butan-1-ol** oxidizes completely to **butanoic acid** (not stopping at butanal), secondary **butan-2-ol** oxidizes cleanly to **butanone**, and tertiary **2-methylpropan-2-ol** has no α-hydrogen on the C−OH carbon so it shows **no reaction** (remains orange). Stopping a refluxed primary alcohol at the aldehyde is a common trap.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Reduction of an aldehyde with NaBH₄ gives a primary alcohol",
        question:
          "When **pentanal** (`CH₃CH₂CH₂CH₂CHO`) is treated with sodium borohydride (`NaBH₄`) in aqueous methanol, what is the organic product and its alcohol classification?",
        options: [
          "Pentan-1-ol, a primary (1°) alcohol",
          "Pentan-2-ol, a secondary (2°) alcohol",
          "Pentanoic acid, a carboxylic acid",
          "Pentane, a saturated straight-chain alkane",
        ],
        answerIndex: 0,
        hints: [
          "Identify the position of the `−CHO` aldehyde group on the carbon chain (always C-1).",
          "Reducing a `C=O` carbonyl adds two hydrogen atoms across the double bond (`+ 2[H]`).",
        ],
        explanation:
          "`NaBH₄` reduces aldehydes (`R−CHO + 2[H] → R−CH₂OH`) cleanly to primary alcohols; thus pentanal becomes **pentan-1-ol** (a 1° alcohol). Predicting pentanoic acid confuses reduction with oxidation, while predicting pentane assumes reduction strips the oxygen atom completely away.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Excess LiAlH₄ reduces both ketone and carboxylic acid groups",
        question:
          "4-oxopentanoic acid (`CH₃COCH₂CH₂COOH`) contains both a ketone group and a carboxylic acid group. It is treated with **excess `LiAlH₄` in dry ether**, followed by dilute aqueous acid `H⁺(aq)`. What is the final organic product?",
        options: [
          "`CH₃CH(OH)CH₂CH₂COOH` (4-hydroxypentanoic acid; only the ketone is reduced)",
          "`CH₃COCH₂CH₂CH₂OH` (5-hydroxypentan-2-one; only the carboxylic acid is reduced)",
          "`CH₃CH₂CH₂CH₂CH₃` (pentane; all oxygen atoms are eliminated completely)",
          "`CH₃CH(OH)CH₂CH₂CH₂OH` (pentane-1,4-diol; both the ketone and carboxylic acid are reduced)",
        ],
        answerIndex: 3,
        hints: [
          "Compare the reducing power of `LiAlH₄` with that of milder `NaBH₄`.",
          "Which functional groups does `LiAlH₄` reduce: ketones, carboxylic acids, or BOTH?",
        ],
        explanation:
          "Unlike `NaBH₄` (which leaves `−COOH` untouched and would yield 4-hydroxypentanoic acid), excess **`LiAlH₄` in dry ether** followed by `H⁺(aq)` is strong enough to reduce **both** the ketone (`−CO− → −CH(OH)−`) and the carboxylic acid (`−COOH → −CH₂OH`), producing **pentane-1,4-diol**. Selecting 4-hydroxypentanoic acid confuses `LiAlH₄` with chemoselective `NaBH₄`.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Deprotonation equation in Stage 2 of nitrobenzene reduction",
        question:
          "After nitrobenzene is refluxed with tin (`Sn`) and concentrated `HCl`, aqueous `NaOH` is added in Stage 2. Which ionic equation correctly represents the role of `NaOH(aq)` in liberating phenylamine?",
        options: [
          "`C₆H₅NO₂ + 6 OH⁻ → C₆H₅NH₂ + 4 H₂O + 2 O₂`",
          "`C₆H₅NH₂ + OH⁻ → C₆H₅NH⁻ + H₂O`",
          "`C₆H₅NH₃⁺ + OH⁻ → C₆H₅NH₂ + H₂O`",
          "`C₆H₅NH₃⁺ + H₂O → C₆H₅NO₂ + 3 H₂`",
        ],
        answerIndex: 2,
        hints: [
          "What organic ion is present in the strongly acidic `conc. HCl` mixture at the end of Stage 1?",
          "Hydroxide (`OH⁻`) acts as a Brønsted–Lowry base removing a single proton (`H⁺`) from that cation.",
        ],
        explanation:
          "In concentrated `HCl`, newly formed basic phenylamine is protonated to the water-soluble **phenylammonium ion (`C₆H₅NH₃⁺`)**. Adding `NaOH(aq)` performs a simple acid–base deprotonation: `C₆H₅NH₃⁺ + OH⁻ → C₆H₅NH₂ + H₂O`, releasing neutral phenylamine. Thinking `OH⁻` directly reduces `C₆H₅NO₂` confuses Stage 1 (Sn/HCl reduction) with Stage 2 (neutralization).",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Design",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Two-step synthesis from primary halogenoalkane to carboxylic acid",
        question:
          "Which two-step reaction sequence cleanly converts **1-iodobutane** (`CH₃CH₂CH₂CH₂I`) into **butanoic acid** (`CH₃CH₂CH₂COOH`)?",
        options: [
          "Step 1: `NaOH(aq)`, warm under reflux → Step 2: excess `K₂Cr₂O₇/H⁺`, heat under reflux.",
          "Step 1: `NaOH(aq)`, warm under reflux → Step 2: `K₂Cr₂O₇/H⁺`, warm and distil immediately.",
          "Step 1: `conc. H₂SO₄`, 170 °C → Step 2: `NaBH₄` in aqueous ethanol at room temperature.",
          "Step 1: `LiAlH₄` in dry ether, then `H⁺(aq)` → Step 2: `Br₂` at room temperature in the dark.",
        ],
        answerIndex: 0,
        hints: [
          "Work backwards from butanoic acid: which primary alcohol oxidizes under reflux to butanoic acid?",
          "How do you convert 1-iodobutane into that primary alcohol (`butan-1-ol`)?",
        ],
        explanation:
          "Step 1 hydrolyses 1-iodobutane by nucleophilic substitution (`NaOH(aq)`, warm reflux) to **butan-1-ol**; Step 2 completely oxidizes butan-1-ol with **excess `K₂Cr₂O₇/H⁺` under reflux** to **butanoic acid**. Choosing immediate distillation in Step 2 is the classic trap — distillation would isolate butanal instead of butanoic acid.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Design",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Two-step conversion of a ketone into an alkene via an alcohol hub",
        question:
          "Which two-step pathway converts **propanone** (`CH₃COCH₃`) into **propene** (`CH₃CH=CH₂`)?",
        options: [
          "Step 1: `K₂Cr₂O₇/H⁺`, reflux → Step 2: `H₂/Ni`, 150 °C.",
          "Step 1: `HBr`, room temp → Step 2: `NaOH(aq)`, warm under reflux.",
          "Step 1: `conc. H₂SO₄`, 170 °C → Step 2: `NaBH₄` in aqueous ethanol.",
          "Step 1: `NaBH₄` in aqueous ethanol → Step 2: `conc. H₂SO₄` (or `conc. H₃PO₄`), heat (~170 °C).",
        ],
        answerIndex: 3,
        hints: [
          "Work backwards from propene: what alcohol gives propene upon dehydration?",
          "Which reducing agent converts the ketone propanone into that secondary alcohol?",
        ],
        explanation:
          "Work backwards: `propene ⇒ propan-2-ol ⇒ propanone`. Step 1 reduces propanone with **`NaBH₄` in aqueous ethanol** to propan-2-ol; Step 2 dehydrates propan-2-ol with **hot `conc. H₂SO₄` (~170 °C)** to yield propene. Reversing the order fails because propanone cannot be dehydrated directly to propene.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Design",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Synthesizing a vicinal dibromoalkane from an alcohol",
        question:
          "Which two-step synthesis converts **ethanol** (`CH₃CH₂OH`) cleanly into **1,2-dibromoethane** (`CH₂BrCH₂Br`)?",
        options: [
          "Step 1: `K₂Cr₂O₇/H⁺`, reflux → Step 2: `Br₂`, room temp in the dark.",
          "Step 1: `conc. H₂SO₄`, heat (~170 °C) → Step 2: `Br₂`, room temp in the dark.",
          "Step 1: `HBr`, room temp → Step 2: `Br₂`, room temp in the dark.",
          "Step 1: `NaOH(aq)`, reflux → Step 2: `Br₂`, UV light.",
        ],
        answerIndex: 1,
        hints: [
          "Work backwards from `CH₂BrCH₂Br`: which unsaturated hydrocarbon gives 1,2-dibromoethane upon adding `Br₂` in the dark?",
          "How do you synthesize that alkene from ethanol?",
        ],
        explanation:
          "Retrosynthesis gives `1,2-dibromoethane ⇒ ethene ⇒ ethanol`. Step 1 dehydrates ethanol to **ethene** using **conc. `H₂SO₄` at ~170 °C**; Step 2 adds **`Br₂` at room temperature in the dark** by electrophilic addition to produce 1,2-dibromoethane cleanly. Trying to react bromoethane or ethanoic acid with `Br₂` in the dark produces no reaction because neither contains a `C=C` bond.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Design",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Converting a symmetrical alkene cleanly into a ketone",
        question:
          "Which two-step pathway converts **but-2-ene** (`CH₃CH=CHCH₃`) into **butanone** (`CH₃COCH₂CH₃`) without forming any constitutional isomer byproducts?",
        options: [
          "Step 1: `H₂/Ni`, 150 °C → Step 2: `K₂Cr₂O₇/H⁺`, heat under reflux.",
          "Step 1: `Br₂` (dark) → Step 2: `LiAlH₄` in dry ether, then `H⁺(aq)`.",
          "Step 1: `H₂O(g)`/`H₃PO₄`, 300 °C, 60 atm → Step 2: `K₂Cr₂O₇/H⁺`, heat under reflux.",
          "Step 1: `H₂O(g)`/`H₃PO₄`, 300 °C, 60 atm → Step 2: `NaBH₄` in aqueous methanol.",
        ],
        answerIndex: 2,
        hints: [
          "Work backwards from the ketone butanone: which secondary alcohol oxidizes to butanone?",
          "Does catalytic hydration of symmetrical but-2-ene give exclusively that secondary alcohol?",
        ],
        explanation:
          "Hydrating symmetrical but-2-ene (`H₂O(g)/H₃PO₄`, 300 °C, 60 atm) gives exclusively **butan-2-ol** (a secondary alcohol). Refluxing butan-2-ol with **acidified `K₂Cr₂O₇/H⁺`** oxidizes it cleanly to **butanone**. Using `NaBH₄` in Step 2 fails because `NaBH₄` is a reducing agent, not an oxidizing agent.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Design",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Three-step conversion of an aldehyde to a 2-bromoalkane",
        question:
          "Which clean **3-step synthetic route** converts **propanal** (`CH₃CH₂CHO`) into **2-bromopropane** (`CH₃CHBrCH₃`) as the major product?",
        options: [
          "Step 1: `K₂Cr₂O₇/H⁺` (reflux) → Step 2: `conc. H₂SO₄` (170 °C) → Step 3: `Br₂` (dark).",
          "Step 1: `NaBH₄` (aq. EtOH) → Step 2: `H₂/Ni` (150 °C) → Step 3: `Br₂` (UV light).",
          "Step 1: `HBr` (room temp) → Step 2: `NaOH(aq)` (reflux) → Step 3: `NaBH₄` (aq. EtOH).",
          "Step 1: `NaBH₄` (aq. EtOH) → Step 2: `conc. H₂SO₄` (~170 °C) → Step 3: `HBr` (room temp).",
        ],
        answerIndex: 3,
        hints: [
          "Work backwards from 2-bromopropane: `2-bromopropane ⇒ propene ⇒ propan-1-ol ⇒ propanal`.",
          "Match the exact reagent for each forward arrow: aldehyde reduction, alcohol dehydration, and Markovnikov hydrohalogenation.",
        ],
        explanation:
          "Step 1 reduces propanal with **`NaBH₄`** to **propan-1-ol**; Step 2 dehydrates propan-1-ol with **hot `conc. H₂SO₄` (~170 °C)** to **propene**; Step 3 adds **`HBr` at room temperature** via Markovnikov electrophilic addition to yield **2-bromopropane** as the major product. Adding `Br₂` in the dark instead of `HBr` would give 1,2-dibromopropane, and oxidizing propanal first leads away from the alcohol hub.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Design",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Synthesizing a symmetrical ester from a single primary alcohol feedstock",
        question:
          "A chemist must synthesize **propyl propanoate** (`CH₃CH₂COOCH₂CH₂CH₃`) using **propan-1-ol** (`CH₃CH₂CH₂OH`) as the **sole organic starting material** plus inorganic reagents. Which plan succeeds?",
        options: [
          "Oxidize half of the propan-1-ol (excess `K₂Cr₂O₇/H⁺`, reflux) to propanoic acid, then reflux it with the remaining propan-1-ol and `conc. H₂SO₄` catalyst.",
          "Oxidize half of the propan-1-ol (`K₂Cr₂O₇/H⁺`, distil) to propanal, then reflux it with the remaining propan-1-ol and `NaOH(aq)`.",
          "Dehydrate half of the propan-1-ol to propene, then warm propene with the remaining propan-1-ol over a nickel catalyst at 150 °C.",
          "Reduce half of the propan-1-ol with `LiAlH₄` in dry ether, then reflux it with the remaining propan-1-ol and dilute `HCl`.",
        ],
        answerIndex: 0,
        hints: [
          "Disconnect propyl propanoate into its carboxylic acid (3 carbons) and alcohol (3 carbons): both have 3 carbons!",
          "Because you already have propan-1-ol, you only need to convert HALF of it into propanoic acid before esterification.",
        ],
        explanation:
          "Propyl propanoate forms from **propanoic acid** + **propan-1-ol**. Splitting the propan-1-ol feedstock, oxidizing half completely under reflux with excess `K₂Cr₂O₇/H⁺` to propanoic acid, and refluxing that acid with the remaining propan-1-ol plus `conc. H₂SO₄` catalyst produces the ester cleanly. Stopping oxidation at propanal (distillation) fails because aldehydes do not esterify with alcohols.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Debugging a faulty multi-step organic synthesis scheme",
        question:
          "A student proposes the following 3-step route from **ethanoic acid** to **1,2-dibromoethane**:\n`ethanoic acid —(Step 1: NaBH₄ in aq. ethanol)→ ethanol —(Step 2: conc. H₂SO₄, 170 °C)→ ethene —(Step 3: Br₂, dark)→ 1,2-dibromoethane`.\nWhich step is chemically invalid, and how must it be corrected?",
        options: [
          "Step 2 is invalid because `conc. H₂SO₄` oxidizes ethanol; replace with `K₂Cr₂O₇/H⁺` under reflux.",
          "Step 3 is invalid because `Br₂` needs UV light to react with ethene; add bright ultraviolet illumination.",
          "Step 1 is invalid because `NaBH₄` cannot reduce carboxylic acids; replace with `LiAlH₄` in dry ether, then `H⁺(aq)`.",
          "All three steps are valid and produce 1,2-dibromoethane cleanly in high yield.",
        ],
        answerIndex: 2,
        hints: [
          "Check every single reagent against the IB synthesis toolkit: does `NaBH₄` reduce carboxylic acids?",
          "Verify whether Steps 2 and 3 use the exact textbook conditions for alcohol dehydration and alkene bromination.",
        ],
        explanation:
          "Steps 2 (ethanol dehydration with hot conc. `H₂SO₄`) and 3 (electrophilic addition of `Br₂` in the dark) are completely valid, but **Step 1 fails** because mild `NaBH₄` only reduces aldehydes and ketones — carboxylic acids require **`LiAlH₄` in dry ether** followed by **`H⁺(aq)`**. Believing `NaBH₄` reduces carboxylic acids is one of the highest-frequency IB HL synthesis traps.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "organic-synthesis-retrosynthesis-hl",
        strategy: "Tracing intermediates across a 4-step synthesis sequence",
        question:
          "Consider the 4-step reaction sequence:\n`butanoic acid —(1. LiAlH₄/dry ether; 2. H⁺(aq))→ W —(conc. H₂SO₄, 170 °C)→ X —(H₂O(g), H₃PO₄, 300 °C, 60 atm)→ Y —(K₂Cr₂O₇/H⁺, reflux)→ Z`.\nIdentify the major organic compounds **Y** and **Z**.",
        options: [
          "**Y** = butan-1-ol; **Z** = butanal",
          "**Y** = butan-2-ol; **Z** = butanone",
          "**Y** = butan-1-ol; **Z** = butanoic acid",
          "**Y** = 2-methylpropan-2-ol; **Z** = no reaction",
        ],
        answerIndex: 1,
        hints: [
          "Trace each step carefully: `butanoic acid → W (butan-1-ol) → X (butene)`.",
          "Apply Markovnikov's rule when hydrating `but-1-ene` (or `but-2-ene`) with steam/`H₃PO₄` to obtain **Y**, then oxidize **Y** under reflux.",
        ],
        explanation:
          "`W` is **butan-1-ol** (carboxylic acid reduction) and `X` is **but-1-ene** (dehydration). Markovnikov hydration of `X` places `−OH` at C-2 via the secondary carbocation, making `Y` = **butan-2-ol**. Refluxing secondary butan-2-ol with acidified dichromate oxidizes it to the ketone `Z` = **butanone**. Skipping Markovnikov's rule wrongly gives butan-1-ol and loops back to butanoic acid.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q17",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "free-radical-substitution",
        strategy: "Role of continuous UV initiation vs termination in radical chains",
        question:
          "Even though neither propagation step of methane chlorination directly absorbs UV light, switching off the UV lamp quickly halts the reaction. Why does the reaction stop in the dark?",
        options: [
          "Termination steps continuously destroy free radicals, and without UV initiation no new Cl• radicals replace them.",
          "Propagation Step 2 reverses completely in the dark, turning CH₃Cl and HCl back into CH₄ and Cl₂.",
          "Chlorine gas freezes immediately in the dark, preventing collisions with methyl radicals.",
          "Methyl radicals turn into positively charged carbocations when UV light is removed.",
        ],
        answerIndex: 0,
        hints: [
          "While propagation conserves radical count (1 → 1), what do termination steps (`2 → 0`) steadily do to the radical population?",
          "What stage is responsible for replenishing radicals from neutral `Cl₂`?",
        ],
        explanation:
          "Although propagation conserves radicals (1 → 1), competing **termination** steps (`Cl• + Cl• → Cl₂`, `•CH₃ + Cl• → CH₃Cl`, `•CH₃ + •CH₃ → C₂H₆`) steadily consume radicals (`2 → 0`). Once the UV lamp is turned off, **initiation stops**, so the radical concentration rapidly drops to zero and the chain dies out. Assuming propagation needs a photon for every single collision confuses initiation with propagation.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q18",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Compare",
        guideRef: "nucleophiles-electrophiles-core",
        strategy: "Contrasting atom economy of condensation vs addition reactions",
        question:
          "How do **esterification** (`CH₃COOH + CH₃CH₂OH ⇌ CH₃COOCH₂CH₃ + H₂O`) and **catalytic hydration of ethene** (`CH₂=CH₂ + H₂O → CH₃CH₂OH`) compare in terms of reaction type and theoretical atom economy?",
        options: [
          "Both are addition reactions with 100% atom economy because water appears in both equations.",
          "Esterification is an addition reaction (100% atom economy); hydration is a substitution reaction (< 100%).",
          "Both are condensation reactions with atom economies well below 100% due to acid catalysts.",
          "Esterification is a condensation reaction (< 100% atom economy due to H₂O byproduct); hydration is an addition reaction (100% atom economy).",
        ],
        answerIndex: 3,
        hints: [
          "Check whether `H₂O` is a **byproduct** (on the right) or a **reactant** (on the left) in each equation.",
          "A reaction has 100% atom economy ONLY when there is a single product and zero waste byproducts.",
        ],
        explanation:
          "In **esterification** (condensation), two molecules join with elimination of a waste `H₂O` byproduct, lowering atom economy below 100% (~83% for ethyl ethanoate). In **alkene hydration** (electrophilic addition), `H₂O` is a reactant incorporated completely into the sole product ethanol, giving **100% atom economy**. Assuming catalysts or reactant water reduce atom economy is a common misconception.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Compare",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Contrasting localized alkene π bond vs delocalized aromatic ring with Br₂",
        question:
          "Liquid **cyclohexene** (`C₆H₁₀`) and liquid **benzene** (`C₆H₆`) are each shaken with bromine (`Br₂`) in an organic solvent at room temperature in the dark without any catalyst. What is observed, and why?",
        options: [
          "Both rapidly decolourize Br₂ because benzene has three C=C double bonds that add bromine even faster than cyclohexene.",
          "Neither reacts with Br₂ because six-membered rings are too sterically hindered for bromine to approach.",
          "Cyclohexene rapidly decolourizes Br₂ via electrophilic addition; benzene stays orange-brown because its delocalized π ring has ~150 kJ mol⁻¹ resonance stability.",
          "Benzene rapidly decolourizes Br₂ via free-radical substitution; cyclohexene remains orange-brown in the dark.",
        ],
        answerIndex: 2,
        hints: [
          "Compare the localized high-density π bond in cyclohexene with the delocalized 6-π-electron ring of benzene.",
          "Can benzene polarize `Br₂` strongly enough on its own at room temperature to overcome loss of aromaticity?",
        ],
        explanation:
          "Cyclohexene's localized `C=C` π bond readily induces a dipole in `Br₂` and rapidly decolourizes it by electrophilic addition. Benzene's six π electrons are delocalized over the entire ring (~150 kJ mol⁻¹ resonance stabilization), so its lower localized electron density cannot polarize `Br₂` at room temperature without a Lewis-acid catalyst, and it remains orange-brown. Treating benzene as three ordinary alkene double bonds (Kekulé trap) predicts the wrong test result.",
      },
      {
        id: "r3-2-organic-mechanisms-m6-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Explain",
        guideRef: "sn1-sn2-markovnikov-hl",
        strategy: "Unifying carbocation +I stability across SN1 and Markovnikov addition",
        question:
          "What single underlying electronic principle explains BOTH why `(CH₃)₃CBr` hydrolyses rapidly via **SN1** AND why `2-methylpropene`, `(CH₃)₂C=CH₂`, reacts with `HBr` to give predominantly **2-bromo-2-methylpropane**?",
        options: [
          "Both reactions pass through a 5-coordinate transition state stabilized by polar aprotic solvents.",
          "Both reactions proceed via the same tertiary carbocation `(CH₃)₃C⁺`, strongly stabilized by the +I inductive effect of three methyl groups.",
          "Both reactions proceed via homolytic C−Br cleavage driven by the low bond enthalpy of bromine radicals.",
          "Both reactions are controlled by the −I electron-withdrawing effect of methyl groups concentrating charge on carbon.",
        ],
        answerIndex: 1,
        hints: [
          "Draw the reactive intermediate formed in Step 1 of `(CH₃)₃CBr` hydrolysis and in Step 1 of `(CH₃)₂C=CH₂ + HBr`.",
          "Notice that both Step 1 pathways form the exact same positively charged species!",
        ],
        explanation:
          "In both SN1 hydrolysis of `(CH₃)₃CBr` and Markovnikov protonation of `(CH₃)₂C=CH₂`, the rate-determining step generates the exact same **tertiary carbocation `(CH₃)₃C⁺`**. Three electron-donating methyl groups (**+I positive inductive effect**) disperse the positive charge and lower the transition-state energy in both mechanisms. Attributing stabilization to a `−I` effect or a 5-coordinate SN2 transition state confuses opposing mechanistic models.",
      },
    ],
  },
];
