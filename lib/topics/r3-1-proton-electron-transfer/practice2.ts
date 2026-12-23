import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: Proton Transfer, Weak Equilibria, Buffers & Titrations (SL/HL) — 10 Qs
  // ===========================================================================
  {
    id: "r3-1-proton-electron-transfer-p3",
    title: "Written Set 3 — Proton Transfer, Weak Equilibria, Buffers & Titrations (SL/HL)",
    level: "HL",
    questions: [
      {
        id: "r3-1-proton-electron-transfer-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "bronsted-ph-strong-weak",
        strategy: "Tracking single-proton transfer and amphiprotic structural requirements",
        marks: 3,
        question:
          "Consider the proton-transfer equilibrium `HSO₄⁻(aq) + H₂O(l) ⇌ SO₄²⁻(aq) + H₃O⁺(aq)`. Identify both Brønsted–Lowry conjugate acid–base pairs and explain why `HSO₄⁻(aq)` is amphiprotic whereas `SO₄²⁻(aq)` is not.",
        modelAnswer:
          "The first conjugate pair is HSO₄⁻ (acid) and SO₄²⁻ (conjugate base), which differ by one transferred proton. The second conjugate pair is H₂O (base) and H₃O⁺ (conjugate acid). The hydrogensulfate ion is amphiprotic because it possesses both a removable H⁺ atom to donate (forming SO₄²⁻) and lone pairs of electrons on oxygen to accept a proton (forming H₂SO₄). By contrast, sulfate lacks any hydrogen atoms, so it can only accept protons and cannot donate one.",
        markScheme: [
          {
            point: "Identifies HSO₄⁻ / SO₄²⁻ as one conjugate acid–base pair (acid / conjugate base).",
            keywords: ["first conjugate pair", "hso₄⁻ (acid)", "so₄²⁻ (conjugate base)", "differ by one"],
          },
          {
            point: "Identifies H₂O / H₃O⁺ as the second conjugate pair (base / conjugate acid).",
            keywords: ["h₂o (base)", "h₃o⁺ (conjugate acid)", "second conjugate pair"],
          },
          {
            point: "Explains HSO₄⁻ can both donate H⁺ (→ SO₄²⁻) and accept H⁺ (→ H₂SO₄), whereas SO₄²⁻ has no removable hydrogen atom to donate.",
            keywords: ["removable h⁺", "forming h₂so₄", "lacks any hydrogen", "lone pairs"],
          },
        ],
        hints: [
          "Match each reactant on the left with the product on the right differing by exactly one H⁺ ion.",
          "Recall the two structural requirements for amphiprotic behaviour: a removable hydrogen atom AND a lone pair of electrons.",
        ],
        commonError:
          "Pairing HSO₄⁻ with H₃O⁺ (two species that do not interconvert by one H⁺) or claiming SO₄²⁻ is amphiprotic simply because it has a negative charge.",
      },
      {
        id: "r3-1-proton-electron-transfer-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "bronsted-ph-strong-weak",
        strategy: "Limiting-reagent neutralisation with diprotic strong base Ba(OH)₂ and combined volume",
        marks: 4,
        question:
          "Exactly `20.0 cm³` of `0.150 mol dm⁻³ HCl(aq)` is mixed with `30.0 cm³` of `0.120 mol dm⁻³ Ba(OH)₂(aq)` at 298 K (`K_w = 1.00 × 10⁻¹⁴`). Calculate the pH of the resulting aqueous mixture to 2 decimal places, showing full working.",
        modelAnswer:
          "First find initial moles of protons from strong acid HCl: n(H⁺) = 0.0200 dm³ × 0.150 mol dm⁻³ = 0.00300 mol. Since each formula unit of Ba(OH)₂ dissociates completely into two hydroxide ions, n(OH⁻) = 2 × 0.0300 dm³ × 0.120 mol dm⁻³ = 0.00720 mol. Neutralisation consumes all 0.00300 mol of H⁺, leaving excess n(OH⁻) = 0.00720 − 0.00300 = 0.00420 mol in a combined total volume of 50.0 cm³ (0.0500 dm³). Thus [OH⁻] = 0.00420 / 0.0500 = 0.0840 mol dm⁻³, so [H⁺] = K_w / [OH⁻] = 1.00 × 10⁻¹⁴ / 0.0840 = 1.19 × 10⁻¹³ mol dm⁻³ and pH = 12.92. (HL shortcut: pOH = 1.076, so pH = 14.00 − 1.076 = 12.92.)",
        markScheme: [
          {
            point: "Calculates n(H⁺) = 0.00300 mol and doubles Ba(OH)₂ moles to get n(OH⁻) = 0.00720 mol.",
            keywords: ["0.0072","7.20 × 10⁻³","7.2 × 10⁻³","two hydroxide"],
          },
          {
            point: "Determines excess hydroxide moles n(OH⁻) = 0.00420 mol.",
            keywords: ["0.0042","4.20 × 10⁻³","4.2 × 10⁻³"],
          },
          {
            point: "Divides excess moles by the combined total volume (0.0500 dm³) to obtain [OH⁻] = 0.0840 mol dm⁻³.",
            keywords: ["0.084","8.40 × 10⁻²","8.4 × 10⁻²"],
          },
          {
            point: "Obtains pH = 12.92, either via pOH = 1.08 (1.076) and 14.00 − pOH, or via [H⁺] = K_w / [OH⁻] = 1.19 × 10⁻¹³ mol dm⁻³.",
            keywords: ["12.92"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid mole or pH calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes initial moles but misses the Ba(OH)₂ factor of 2, combined-volume dilution, or pOH-to-pH conversion." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately tracks 2 OH⁻ per Ba(OH)₂, excess hydroxide in 50.0 cm³, and obtains pH = 12.92." },
        ],
        hints: [
          "Remember that Ba(OH)₂(aq) → Ba²⁺(aq) + 2OH⁻(aq) supplies TWO moles of OH⁻ per mole of solute.",
          "After subtracting limiting H⁺ from OH⁻, divide by the combined total volume (20.0 + 30.0 = 50.0 cm³) before calculating the pH.",
        ],
        commonError:
          "Forgetting to multiply n(Ba(OH)₂) by 2 (obtaining excess 0.00060 mol OH⁻ and pH 12.08) or forgetting to subtract pOH from 14.00.",
      },
      {
        id: "r3-1-proton-electron-transfer-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "bronsted-ph-strong-weak",
        strategy: "Temperature dependence of endothermic water autoionization",
        marks: 3,
        question:
          "When pure liquid water is cooled to 273 K (0 °C), its ionic product drops to `K_w = 1.14 × 10⁻¹⁵`. Calculate the pH of pure water at 273 K to 2 decimal places, and explain thermodynamically why `K_w` falls on cooling yet the water is **not** basic.",
        modelAnswer:
          "In pure water, autoionization produces equal concentrations of protons and hydroxide ions, so [H⁺] = √(1.14 × 10⁻¹⁵) = 3.38 × 10⁻⁸ mol dm⁻³, giving pH = −log₁₀(3.38 × 10⁻⁸) = 7.47. Water autoionization (H₂O ⇌ H⁺ + OH⁻) is endothermic (ΔH > 0), so lowering the temperature shifts equilibrium toward undissociated water by Le Chatelier's principle, reducing K_w and both ion concentrations. Even though pH 7.47 exceeds 7.00, the sample remains strictly neutral because [H⁺] still equals [OH⁻].",
        markScheme: [
          {
            point: "Calculates [H⁺] = √K_w = 3.38 × 10⁻⁸ mol dm⁻³ and pH = 7.47.",
            keywords: ["3.38", "7.47"],
          },
          {
            point: "States autoionization is endothermic (ΔH > 0), so cooling shifts equilibrium left and decreases K_w.",
            keywords: ["endothermic", "le chatelier", "shifts equilibrium", "undissociated"],
          },
          {
            point: "Explains water remains strictly neutral because [H⁺] = [OH⁻] despite pH > 7.00.",
            keywords: ["strictly neutral", "[h⁺] still equals [oh⁻]", "equal concentrations"],
          },
        ],
        hints: [
          "Set [H⁺] = [OH⁻] = √K_w to compute the exact pH at 273 K.",
          "Link ΔH > 0 for H₂O ⇌ H⁺ + OH⁻ to Le Chatelier's principle upon cooling, then quote the strict definition of neutrality.",
        ],
        commonError:
          "Declaring that cold water at pH 7.47 has become slightly alkaline — neutrality is defined by [H⁺] = [OH⁻], which only equals pH 7.00 at 298 K!",
      },
      {
        id: "r3-1-proton-electron-transfer-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "bronsted-ph-strong-weak",
        strategy: "Separating acid strength (extent of dissociation) from molar concentration",
        marks: 4,
        question:
          "Distinguish clearly between acid **strength** and acid **concentration**, illustrating with `0.0010 mol dm⁻³ HCl(aq)` (`pH = 3.00`) and `1.0 mol dm⁻³ CH₃COOH(aq)` (`K_a = 1.74 × 10⁻⁵`, `pH = 2.38`). Compare the electrical conductivity of these two solutions and calculate the volume of `0.10 mol dm⁻³ NaOH(aq)` needed to neutralise `25.0 cm³` of each.",
        modelAnswer:
          "Acid strength measures the extent of proton dissociation in water (HCl is strong and ~100% ionised, whereas CH₃COOH is weak and partially ionised), while concentration measures moles of acid dissolved per dm³ of solution. Here the concentrated weak acid (1.0 mol dm⁻³ CH₃COOH) yields [H⁺] = √(1.74 × 10⁻⁵ × 1.0) = 4.17 × 10⁻³ mol dm⁻³ (pH 2.38), exceeding the 1.0 × 10⁻³ mol dm⁻³ [H⁺] of dilute strong HCl (pH 3.00). Consequently, 1.0 mol dm⁻³ CH₃COOH contains roughly four times the concentration of mobile ions and exhibits higher electrical conductivity than 0.0010 mol dm⁻³ HCl. Neutralising 25.0 cm³ of 0.0010 mol dm⁻³ HCl requires only 0.25 cm³ of 0.10 mol dm⁻³ NaOH, whereas 25.0 cm³ of 1.0 mol dm⁻³ CH₃COOH requires 250 cm³ (1000 times more) because total moles of acid govern neutralisation.",
        markScheme: [
          {
            point: "Distinguishes strength (extent/degree of dissociation) from concentration (moles of solute per dm³).",
            keywords: ["extent of proton dissociation", "moles of acid dissolved", "100% ionised", "partially ionised"],
          },
          {
            point: "Explains lower pH of 1.0 mol dm⁻³ CH₃COOH via higher [H⁺] (4.17 × 10⁻³ vs 1.0 × 10⁻³ mol dm⁻³).",
            keywords: ["4.17", "higher", "exceeding"],
          },
          {
            point: "Deduces 1.0 mol dm⁻³ CH₃COOH has higher electrical conductivity because it holds a greater concentration of mobile ions.",
            keywords: ["mobile ions", "higher electrical conductivity", "four times"],
          },
          {
            point: "Calculates neutralisation volumes: 0.25 cm³ NaOH for dilute HCl versus 250 cm³ NaOH for 1.0 mol dm⁻³ CH₃COOH.",
            keywords: ["0.25 cm³", "250 cm³", "total moles of acid"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Conflates strength with concentration or gives incorrect comparisons." },
          { band: "1–2", marks: [1, 2], descriptor: "Defines strength vs concentration accurately but omits conductivity reasoning or neutralisation volumes." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly separates strength and concentration, compares mobile-ion conductivity accurately, and computes both exact NaOH volumes." },
        ],
        hints: [
          "Compare actual [H⁺] (and hence total mobile ion concentration = [H⁺] + [A⁻]) in both flasks — do not blindly assume 'strong acid always conducts more' when concentrations differ by 1000×!",
          "Calculate n = c × V for 25.0 cm³ of each acid to find the exact neutralisation volumes of 0.10 mol dm⁻³ NaOH.",
        ],
        commonError:
          "Stating automatically that HCl always has higher conductivity and lower pH than CH₃COOH without checking their unequal concentrations!",
      },
      {
        id: "r3-1-proton-electron-transfer-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        strategy: "Reverse weak-acid K_a and pK_a calculation from experimental pH",
        marks: 4,
        question:
          "At 298 K, a `0.200 mol dm⁻³` aqueous solution of an unknown weak monoprotic acid `HA(aq)` has a measured pH of `3.10`. Calculate (a) `[H⁺]`, (b) the percentage dissociation of `HA`, (c) `K_a` and `pK_a` of `HA`, and (d) state whether the small-x approximation is justified.",
        modelAnswer:
          "First convert pH to hydrogen ion concentration: [H⁺] = 10^(−3.10) = 7.94 × 10⁻⁴ mol dm⁻³ (which equals [A⁻] from 1 : 1 dissociation). Second, percentage dissociation = (7.94 × 10⁻⁴ / 0.200) × 100% = 0.40%. Because 0.40% is well below the 5% threshold, [HA]_eq ≈ 0.200 mol dm⁻³ and the small-x approximation is fully justified. Substituting into K_a = [H⁺][A⁻] / [HA] gives K_a = (7.94 × 10⁻⁴)² / 0.200 = 3.15 × 10⁻⁶, and taking −log₁₀(3.15 × 10⁻⁶) yields pK_a = 5.50.",
        markScheme: [
          {
            point: "Calculates [H⁺] = 10^(−3.10) = 7.94 × 10⁻⁴ mol dm⁻³ (with [A⁻] = [H⁺]).",
            keywords: ["7.94", "10^(-3.10)", "equals [a⁻]"],
          },
          {
            point: "Calculates percentage dissociation = 0.40%.",
            keywords: ["0.40%", "0.40"],
          },
          {
            point: "Justifies the small-x approximation because 0.40% < 5% (so [HA]_eq ≈ 0.200 mol dm⁻³).",
            keywords: ["below the 5%", "5% threshold", "fully justified", "less than 5%"],
          },
          {
            point: "Computes K_a = 3.15 × 10⁻⁶ (accept 3.16–3.17 × 10⁻⁶) and pK_a = 5.50.",
            keywords: ["3.15", "3.16", "5.50", "3.17"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid [H⁺] or K_a working." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds [H⁺] correctly but omits squaring in K_a, percentage dissociation, or validity justification." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately computes [H⁺], 0.40% dissociation, justified small-x K_a = 3.15 × 10⁻⁶, and pK_a = 5.50." },
        ],
        hints: [
          "Remember [H⁺] = 10^(−pH) and [H⁺] = [A⁻] for a monoprotic weak acid in water.",
          "Check the 5% criterion: (% dissociation = [H⁺] / c × 100%) before evaluating K_a = [H⁺]² / c and pK_a = −log₁₀(K_a).",
        ],
        commonError:
          "Forgetting to square [H⁺] in K_a = [H⁺]² / [HA] (obtaining 3.97 × 10⁻³ instead of 3.15 × 10⁻⁶) or omitting the explicit < 5% validity criterion.",
      },
      {
        id: "r3-1-proton-electron-transfer-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "weak-acids-buffers-titrations-hl",
        strategy: "Basic buffer preparation, ionic action equations, and dilution effects",
        marks: 4,
        question:
          "Explain how mixing excess aqueous ammonia, `NH₃(aq)`, with limiting hydrochloric acid, `HCl(aq)`, forms a **basic buffer**. Include balanced ionic equations showing how this buffer resists both added strong acid and added strong base, and predict the effect of a 2-fold dilution with distilled water on its pH and buffer capacity.",
        modelAnswer:
          "Because NH₃ is in excess, the limiting HCl protonates only part of the ammonia (NH₃ + H⁺ → NH₄⁺), leaving large reservoirs of both weak base NH₃ and its conjugate acid NH₄⁺ in the same flask. When a small amount of strong acid is introduced, ammonia absorbs the extra protons via NH₃(aq) + H⁺(aq) → NH₄⁺(aq). When a small amount of strong base is introduced, ammonium ions neutralise the hydroxide via NH₄⁺(aq) + OH⁻(aq) → NH₃(aq) + H₂O(l), keeping the [NH₄⁺]/[NH₃] ratio and pH almost constant. Diluting the solution two-fold halves both concentrations identically, so the ratio [NH₄⁺]/[NH₃] — and thus the pH — stays virtually unchanged, whereas buffer capacity decreases by half because fewer moles per dm³ remain to absorb disturbances.",
        markScheme: [
          {
            point: "Explains partial neutralisation of excess NH₃ by limiting HCl leaves large reservoirs of both NH₃ and NH₄⁺.",
            keywords: ["large reservoirs", "conjugate acid", "protonates only part", "both weak base"],
          },
          {
            point: "Gives balanced equation for added H⁺: NH₃(aq) + H⁺(aq) → NH₄⁺(aq).",
            keywords: ["nh₃(aq) + h⁺", "nh3 + h+", "absorbs the extra protons"],
          },
          {
            point: "Gives balanced equation for added OH⁻: NH₄⁺(aq) + OH⁻(aq) → NH₃(aq) + H₂O(l).",
            keywords: ["nh₄⁺(aq) + oh⁻", "nh4+ + oh-", "neutralise the hydroxide"],
          },
          {
            point: "Predicts 2-fold dilution leaves pH virtually unchanged (constant ratio) while reducing buffer capacity.",
            keywords: ["virtually unchanged", "capacity decreases", "halves both"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid basic-buffer mechanism or equations." },
          { band: "1–2", marks: [1, 2], descriptor: "Gives one buffer equation or mentions NH₃/NH₄⁺ reservoirs without dilution analysis." },
          { band: "3–4", marks: [3, 4], descriptor: "Explains preparation via excess NH₃, provides both balanced ionic equations, and accurately distinguishes constant pH from lower capacity on dilution." },
        ],
        hints: [
          "Track what species remain in the beaker after limiting H⁺ reacts with excess NH₃.",
          "Remember Henderson–Hasselbalch for a basic buffer depends on the RATIO [NH₄⁺]/[NH₃], whereas buffer capacity depends on absolute concentrations.",
        ],
        commonError:
          "Writing NH₃ + OH⁻ instead of NH₄⁺ + OH⁻ for added base, or claiming that diluting a buffer shifts its pH noticeably toward 7.00.",
      },
      {
        id: "r3-1-proton-electron-transfer-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "weak-acids-buffers-titrations-hl",
        strategy: "Stoichiometric perturbation of a buffer by strong base followed by Henderson–Hasselbalch",
        marks: 4,
        question:
          "A `200.0 cm³` acidic buffer at 298 K contains `0.300 mol dm⁻³` propanoic acid (`CH₃CH₂COOH`, `pK_a = 4.87`) and `0.300 mol dm⁻³` sodium propanoate (`CH₃CH₂COONa`). Calculate the new pH after `0.0150 mol` of solid `NaOH` is dissolved with negligible volume change, and contrast this with the pH obtained if `0.0150 mol` of solid `NaOH` were dissolved in `200.0 cm³` of pure water (`K_w = 1.00 × 10⁻¹⁴`).",
        modelAnswer:
          "Initially, the 0.2000 dm³ buffer contains n(CH₃CH₂COOH) = 0.2000 × 0.300 = 0.0600 mol and n(CH₃CH₂COO⁻) = 0.0600 mol, starting at pH = pK_a = 4.87. The dissolved 0.0150 mol OH⁻ reacts quantitatively with propanoic acid (HA + OH⁻ → A⁻ + H₂O), leaving n(HA) = 0.0600 − 0.0150 = 0.0450 mol and forming n(A⁻) = 0.0600 + 0.0150 = 0.0750 mol. By Henderson–Hasselbalch, pH = 4.87 + log₁₀(0.0750 / 0.0450) = 4.87 + 0.222 = 5.09 — an increase of only 0.22 pH units. By contrast, adding 0.0150 mol NaOH to 0.2000 dm³ of pure water produces [OH⁻] = 0.0150 / 0.2000 = 0.0750 mol dm⁻³, giving pOH = 1.125 and pH = 14.00 − 1.125 = 12.88 (a jump of 5.88 units).",
        markScheme: [
          {
            point: "Calculates initial moles in 0.2000 dm³: 0.0600 mol HA and 0.0600 mol A⁻.",
            keywords: ["0.0600", "0.2000"],
          },
          {
            point: "Updates moles after OH⁻ neutralises HA: n(HA) = 0.0450 mol and n(A⁻) = 0.0750 mol.",
            keywords: ["0.0450", "0.0750"],
          },
          {
            point: "Applies Henderson–Hasselbalch to find new buffer pH = 5.09 (only +0.22 unit shift).",
            keywords: ["5.09", "0.222", "0.22"],
          },
          {
            point: "Calculates unbuffered pure-water pH = 12.88 ([OH⁻] = 0.0750 mol dm⁻³, pOH = 1.125) to highlight strong buffering.",
            keywords: ["12.88", "1.125", "5.88"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid mole updates or buffer pH calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds initial moles or pure-water pH but adds/subtracts 0.0150 mol in the wrong direction or forgets volume conversion." },
          { band: "3–4", marks: [3, 4], descriptor: "Correctly converts to moles, updates HA/A⁻ to obtain pH 5.09, and contrasts quantitatively with pH 12.88 in pure water." },
        ],
        hints: [
          "Work in MOLES (multiply 0.300 mol dm⁻³ by 0.2000 dm³) before subtracting 0.0150 mol from HA and adding 0.0150 mol to A⁻.",
          "For pure water, divide 0.0150 mol OH⁻ by 0.2000 dm³, find pOH, and subtract from 14.00.",
        ],
        commonError:
          "Subtracting 0.0150 mol directly from the molarity 0.300 mol dm⁻³ without converting concentration to moles in 200.0 cm³ first!",
      },
      {
        id: "r3-1-proton-electron-transfer-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "weak-acids-buffers-titrations-hl",
        strategy: "Indicator equilibrium theory, pK_In ± 1 window, and titration curve inflection criteria",
        marks: 4,
        question:
          "Using the equilibrium `HIn(aq) ⇌ H⁺(aq) + In⁻(aq)`, explain how an acid–base indicator produces a visible colour transition over `pK_In ± 1`, explain why only 2–3 drops of indicator are used in a titration, and justify why no chemical indicator is suitable for titrating `CH₃COOH(aq)` with `NH₃(aq)`.",
        modelAnswer:
          "An indicator is a weak organic acid whose protonated molecule (HIn) and deprotonated conjugate base (In⁻) display two distinct colours. Rearranging its dissociation constant gives pH = pK_In + log₁₀([In⁻]/[HIn]); the human eye perceives the pure colour of HIn once [HIn]/[In⁻] ≥ 10 (pH ≤ pK_In − 1) and the pure colour of In⁻ once [In⁻]/[HIn] ≥ 10 (pH ≥ pK_In + 1), producing a visible intermediate colour change across pK_In ± 1. Only 2–3 drops are added because the indicator itself is a weak acid that would react with measurable titrant if present in excess, biasing the titre volume. Finally, titrating weak CH₃COOH with weak NH₃ produces a gradual S-curve with no steep vertical jump at equivalence, so any indicator changes colour slowly over several cm³ rather than at a single sharp drop; a pH meter must be used instead.",
        markScheme: [
          {
            point: "States HIn and In⁻ are conjugate weak-acid/base forms with two distinct colours.",
            keywords: ["distinct colours", "protonated", "deprotonated"],
          },
          {
            point: "Links 10 : 1 and 1 : 10 concentration ratios via Henderson–Hasselbalch to the pK_In ± 1 visible transition window.",
            keywords: ["10", "intermediate colour", "log₁₀([in⁻]/[hin])", "perceives"],
          },
          {
            point: "Explains excess indicator would consume titrant and skew the end-point volume because it is a weak acid.",
            keywords: ["react with measurable titrant", "biasing", "weak acid that"],
          },
          {
            point: "Justifies weak acid + weak base lacks a steep vertical inflection, so colour shifts gradually; use a pH meter.",
            keywords: ["no steep vertical jump", "gradually", "ph meter", "slowly"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid indicator equilibrium or titration-curve reasoning." },
          { band: "1–2", marks: [1, 2], descriptor: "States HIn/In⁻ have different colours or mentions weak+weak lacks vertical jump, without quantitative 10:1 ratio or drop-limit explanation." },
          { band: "3–4", marks: [3, 4], descriptor: "Thoroughly explains the 10:1 ratio behind pK_In ± 1, the titrant-consumption reason for 2–3 drops, and why weak+weak requires a pH meter." },
        ],
        hints: [
          "Apply the Henderson–Hasselbalch form pH = pK_In + log₁₀([In⁻]/[HIn]) when one form exceeds the other by a factor of 10.",
          "Contrast the titration curve shape of weak acid + weak base against the indicator requirement that its entire colour band sit inside a vertical jump.",
        ],
        commonError:
          "Stating that weak acid + weak base cannot use an indicator 'because equivalence pH is 7' — strong acid + strong base ALSO has equivalence pH 7 yet works with both methyl orange and phenolphthalein because of its steep vertical jump!",
      },
      {
        id: "r3-1-proton-electron-transfer-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "weak-acids-buffers-titrations-hl",
        strategy: "Quantitative landmarks and indicator selection for a weak base + strong acid titration",
        marks: 5,
        question:
          "A `25.0 cm³` sample of `0.120 mol dm⁻³ NH₃(aq)` (`pK_b = 4.75`, `K_w = 1.00 × 10⁻¹⁴`) is titrated with `0.120 mol dm⁻³ HCl(aq)` at 298 K. (a) Calculate the pH at the half-equivalence point (`12.5 cm³` HCl added). (b) Calculate the exact pH at the equivalence point (`25.0 cm³` HCl added), accounting for dilution and salt hydrolysis. (c) Justify whether methyl red (range `4.4–6.2`) or phenolphthalein (range `8.0–10.0`) is the suitable indicator.",
        modelAnswer:
          "At half-equivalence (12.5 cm³ HCl added), half of the NH₃ has been converted to NH₄⁺, so [NH₄⁺] = [NH₃], giving pOH = pK_b = 4.75 and pH = 14.00 − 4.75 = 9.25. At equivalence (25.0 cm³ HCl added), all 0.00300 mol of NH₃ has become NH₄⁺ inside a combined total volume of 50.0 cm³, so [NH₄⁺] = 0.00300 / 0.0500 = 0.0600 mol dm⁻³. Using pK_a(NH₄⁺) = 14.00 − 4.75 = 9.25 gives K_a = 10^(−9.25) = 5.62 × 10⁻¹⁰. Hydrolysis (NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺) gives [H⁺] ≈ √(5.62 × 10⁻¹⁰ × 0.0600) = 5.81 × 10⁻⁶ mol dm⁻³, so equivalence pH = −log₁₀(5.81 × 10⁻⁶) = 5.24 (acidic, < 7). Methyl red (4.4–6.2) is suitable because its entire transition interval lies squarely inside the acidic vertical jump (~pH 3 to 7) straddling pH 5.24, whereas phenolphthalein (8.0–10.0) changes colour prematurely within the basic buffer zone.",
        markScheme: [
          {
            point: "Determines half-equivalence pOH = pK_b = 4.75 and pH = 9.25.",
            keywords: ["9.25", "poh = pk_b", "[nh₄⁺] = [nh₃]"],
          },
          {
            point: "Accounts for combined volume (50.0 cm³) to find equivalence [NH₄⁺] = 0.0600 mol dm⁻³.",
            keywords: ["0.0600", "50.0 cm³", "0.0500"],
          },
          {
            point: "Finds K_a(NH₄⁺) = 5.62 × 10⁻¹⁰ from pK_a = 9.25 (or K_w / K_b).",
            keywords: ["5.62", "10⁻¹⁰", "10^(-9.25)"],
          },
          {
            point: "Computes [H⁺] = 5.81 × 10⁻⁶ mol dm⁻³ via NH₄⁺ hydrolysis to obtain equivalence pH = 5.24.",
            keywords: ["5.81", "5.24", "nh₄⁺ + h₂o"],
          },
          {
            point: "Selects methyl red (range 4.4–6.2 lies within the acidic ~3–7 vertical jump) and rejects phenolphthalein (changes early inside the buffer zone).",
            keywords: ["squarely inside", "acidic vertical jump", "prematurely", "basic buffer zone"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate half-equivalence, equivalence, or indicator analysis." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly selects methyl red or finds half-equivalence pH without equivalence hydrolysis math." },
          { band: "3–4", marks: [3, 4], descriptor: "Finds half-equivalence pH and justifies methyl red, with minor dilution or rounding slip in equivalence pH." },
          { band: "5", marks: [5, 5], descriptor: "Accurately determines pH 9.25 and pH 5.24 (including dilution and K_a conversion) with rigorous indicator justification." },
        ],
        hints: [
          "At half-equivalence of a weak base titration, pOH = pK_b, NOT pH = pK_b!",
          "At equivalence, divide total moles of NH₄⁺ by 50.0 cm³ (0.0600 mol dm⁻³) before applying [H⁺] = √(K_a × c) with K_a = K_w / K_b.",
        ],
        commonError:
          "Using the undiluted concentration 0.120 mol dm⁻³ instead of 0.0600 mol dm⁻³ at equivalence (giving pH 5.09 instead of 5.24), or reporting pH = 4.75 at half-equivalence.",
      },
      {
        id: "r3-1-proton-electron-transfer-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "weak-acids-buffers-titrations-hl",
        strategy: "Contrasting 10-fold dilution pH shifts of strong vs weak acids via √(K_a c) and Le Chatelier",
        marks: 4,
        question:
          "Compare the pH change produced by a 10-fold dilution of `0.100 mol dm⁻³ HCl(aq)` versus `0.100 mol dm⁻³ CH₃COOH(aq)` (`K_a = 1.74 × 10⁻⁵`) at 298 K. Show explicit pH calculations before and after dilution for both acids, and explain the difference using Le Chatelier's principle and percentage dissociation.",
        modelAnswer:
          "For strong HCl, complete dissociation means [H⁺] drops directly from 0.100 to 0.0100 mol dm⁻³, raising pH from 1.00 to 2.00 — an exact shift of ΔpH = +1.00 unit. For weak CH₃COOH, [H⁺] ≈ √(K_a × c): initially [H⁺] = √(1.74 × 10⁻⁵ × 0.100) = 1.32 × 10⁻³ mol dm⁻³ (pH = 2.88, 1.32% dissociated), and after 10-fold dilution to 0.0100 mol dm⁻³, [H⁺] = √(1.74 × 10⁻⁵ × 0.0100) = 4.17 × 10⁻⁴ mol dm⁻³ (pH = 3.38, 4.17% dissociated) — an increase of only ΔpH = +0.50 units. Dilution lowers the concentration of all dissolved species, causing Q < K_a; by Le Chatelier's principle, CH₃COOH ⇌ H⁺ + CH₃COO⁻ shifts right toward the side with more dissolved particles (two ions vs one molecule), increasing percentage dissociation (from 1.32% to 4.17%) and partially buffering the drop in [H⁺].",
        markScheme: [
          {
            point: "Calculates HCl pH rise from 1.00 to 2.00 (ΔpH = +1.00).",
            keywords: ["1.00 to 2.00", "+1.00", "0.0100"],
          },
          {
            point: "Calculates CH₃COOH pH before (2.88) and after dilution (3.38, accept 3.39 exact), giving ΔpH ≈ +0.50.",
            keywords: ["2.88", "3.38", "+0.50", "3.39"],
          },
          {
            point: "Shows percentage dissociation rises upon dilution (1.32% → 4.17% / roughly √10×).",
            keywords: ["1.32%", "4.17%", "increasing percentage dissociation"],
          },
          {
            point: "Explains shift right by Le Chatelier's principle toward the side with more dissolved aqueous particles (2 ions vs 1 molecule) partially offsetting the [H⁺] decrease.",
            keywords: ["shifts right", "more dissolved particles", "partially buffering", "two ions"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid dilution calculations or equilibrium reasoning." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes HCl or CH₃COOH pH correctly but omits quantitative ΔpH comparison or Le Chatelier mechanism." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately calculates +1.00 vs +0.50 pH shifts and rigorously explains rising percentage ionisation via Le Chatelier's principle." },
        ],
        hints: [
          "Compute [H⁺] = √(K_a × c) at both c = 0.100 and c = 0.0100 mol dm⁻³, and check how the percentage dissociation [H⁺]/c × 100% changes!",
          "Compare the number of solute particles on each side of CH₃COOH(aq) ⇌ H⁺(aq) + CH₃COO⁻(aq) when total concentration decreases.",
        ],
        commonError:
          "Assuming every aqueous acid increases in pH by +1.00 unit upon 10-fold dilution — that rule holds only for 100%-dissociated strong acids, not weak acids!",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: Redox Stoichiometry, Electrode Potentials & Electrolysis (SL/HL) — 10 Qs
  // ===========================================================================
  {
    id: "r3-1-proton-electron-transfer-p4",
    title: "Written Set 4 — Redox Stoichiometry, Electrode Potentials & Electrolysis (SL/HL)",
    level: "HL",
    questions: [
      {
        id: "r3-1-proton-electron-transfer-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        strategy: "Applying oxidation-state hierarchy rules to hydrides, fluorides, and polythionates",
        marks: 3,
        question:
          "Deduce the oxidation state of hydrogen in `NaH`, oxygen in `OF₂`, and the average oxidation state of sulfur in `S₄O₆²⁻`, explaining why each deviates from the routine default value or yields a non-integer.",
        modelAnswer:
          "In sodium hydride (NaH), Group 1 sodium is fixed at +1, forcing hydrogen to take −1 because metal hydrides place more electronegative hydrogen with the negative charge rather than its usual +1. In oxygen difluoride (OF₂), fluorine is the most electronegative element and is always −1, so x + 2(−1) = 0 forces oxygen to +2 instead of its routine −2. In tetrathionate (S₄O₆²⁻), assigning O = −2 gives 4x + 6(−2) = −2, so 4x = +10 and x = +2.5 — a fractional average because the four sulfur atoms occupy two non-equivalent bonding environments (two terminal sulfurs at +5 and two central bridging sulfurs at 0).",
        markScheme: [
          {
            point: "Deduces H = −1 in NaH and explains metal hydride exception (Group 1 Na is +1; H is more electronegative).",
            keywords: ["−1", "metal hydride", "fixed at +1"],
          },
          {
            point: "Deduces O = +2 in OF₂ because fluorine is always −1 (highest electronegativity).",
            keywords: ["+2", "always −1", "most electronegative"],
          },
          {
            point: "Deduces average S = +2.5 in S₄O₆²⁻ and explains fractional value arises from non-equivalent sulfur environments.",
            keywords: ["+2.5", "non-equivalent", "fractional average"],
          },
        ],
        hints: [
          "Recall the strict rule hierarchy: Group 1 metals = +1, fluorine = −1 always, before applying usual defaults for H (+1) and O (−2).",
          "In S₄O₆²⁻, solve 4x + 6(−2) = −2 and think about why an average over four atoms need not be an integer.",
        ],
        commonError:
          "Blindly assigning H = +1 in NaH or O = −2 in OF₂, or rounding +2.5 in S₄O₆²⁻ to +2 or +3 because students think oxidation states must always be integers.",
      },
      {
        id: "r3-1-proton-electron-transfer-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Construct",
        guideRef: "redox-voltaic-electrolytic",
        strategy: "Four-step acidic half-equation balancing and oxidising/reducing agent assignment",
        marks: 4,
        question:
          "Construct the balanced oxidation half-equation, reduction half-equation, and overall ionic equation for the reaction of acidified manganate(VII) ions, `MnO₄⁻(aq)`, with aqueous hydrogen peroxide, `H₂O₂(aq)`, forming `Mn²⁺(aq)` and `O₂(g)`. Identify the oxidising agent and reducing agent with oxidation-state reasoning.",
        modelAnswer:
          "Reduction half-equation: balancing O with 4H₂O, H with 8H⁺, and net charge with 5e⁻ gives MnO₄⁻(aq) + 8H⁺(aq) + 5e⁻ → Mn²⁺(aq) + 4H₂O(l). Oxidation half-equation: H₂O₂(aq) → O₂(g) + 2H⁺(aq) + 2e⁻. Multiplying the reduction half-equation by 2 and the oxidation half-equation by 5 equalises electron transfer at 10e⁻; summing and cancelling 10H⁺ leaves 2MnO₄⁻(aq) + 5H₂O₂(aq) + 6H⁺(aq) → 2Mn²⁺(aq) + 5O₂(g) + 8H₂O(l). MnO₄⁻ is the oxidising agent because manganese drops from +7 to +2 (gaining electrons), while H₂O₂ is the reducing agent because peroxide oxygen rises from −1 to 0 in O₂ (losing electrons).",
        markScheme: [
          {
            point: "Correct reduction half-equation: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.",
            keywords: ["8h⁺", "5e⁻", "4h₂o"],
          },
          {
            point: "Correct oxidation half-equation: H₂O₂ → O₂ + 2H⁺ + 2e⁻.",
            keywords: ["2h⁺", "2e⁻", "h₂o₂(aq) → o₂"],
          },
          {
            point: "Correct overall balanced equation with 10e⁻ matched and H⁺ cancelled: 2MnO₄⁻ + 5H₂O₂ + 6H⁺ → 2Mn²⁺ + 5O₂ + 8H₂O.",
            keywords: ["2mno₄⁻", "5h₂o₂", "6h⁺", "8h₂o"],
          },
          {
            point: "Identifies MnO₄⁻ as oxidising agent (Mn +7 → +2, reduced) and H₂O₂ as reducing agent (O −1 → 0, oxidised).",
            keywords: ["+7 to +2", "−1 to 0", "gaining electrons", "losing electrons"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No balanced half-equations or valid redox agent assignment." },
          { band: "1–2", marks: [1, 2], descriptor: "One half-equation correct or agents named without balanced 2:5 overall stoichiometry." },
          { band: "3–4", marks: [3, 4], descriptor: "Both half-equations and cancelled overall equation fully balanced for atoms and charge, with complete oxidation-state agent justification." },
        ],
        hints: [
          "Balance each half-equation in four steps: main atoms → O with H₂O → H with H⁺ → net charge with e⁻.",
          "Remember to cancel overlapping H⁺ ions appearing on both sides after multiplying by 2 and 5 (16H⁺ − 10H⁺ = 6H⁺)!",
        ],
        commonError:
          "Leaving 16H⁺ on the left and 10H⁺ on the right uncancelled, or calling MnO₄⁻ the reducing agent because its oxidation state decreases.",
      },
      {
        id: "r3-1-proton-electron-transfer-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "redox-voltaic-electrolytic",
        strategy: "Activity series ranking, agent strength, and maximum-voltage cell notation",
        marks: 4,
        question:
          "Four unknown metals (`W`, `X`, `Y`, `Z`), all forming `2+` aqueous cations, give these experimental displacement results: `X` displaces both `W` and `Z`; `Y` displaces `X`; `Z` displaces `W`. (a) Rank the four metals from strongest to weakest reducing agent. (b) Identify the strongest oxidising agent among all eight species (`W`–`Z` and `W²⁺`–`Z²⁺`). (c) Write the balanced ionic equation and standard IUPAC cell notation for the spontaneous voltaic cell giving the largest possible voltage.",
        modelAnswer:
          "Because a stronger reducing agent displaces a less reactive metal ion, Y > X, X > Z, and Z > W combine into the reducing-agent ranking Y > X > Z > W (strongest to weakest). Conversely, the cation of the least reactive metal gains electrons most readily, making W²⁺(aq) the strongest oxidising agent among all eight species. Pairing the strongest reducing agent (Y) with the strongest oxidising agent (W²⁺) produces the maximum voltage via the spontaneous equation Y(s) + W²⁺(aq) → Y²⁺(aq) + W(s). Writing anode on the left and cathode on the right gives the IUPAC cell notation Y(s) | Y²⁺(aq) || W²⁺(aq) | W(s).",
        markScheme: [
          {
            point: "Ranks metals from strongest to weakest reducing agent: Y > X > Z > W.",
            keywords: ["y > x > z > w"],
          },
          {
            point: "Identifies W²⁺(aq) (the cation of the least reactive metal) as the strongest oxidising agent.",
            keywords: ["w²⁺(aq)", "gains electrons most readily", "least reactive metal"],
          },
          {
            point: "Writes balanced spontaneous equation between top and bottom couples: Y(s) + W²⁺(aq) → Y²⁺(aq) + W(s).",
            keywords: ["y(s) + w²⁺", "y²⁺(aq) + w(s)", "maximum voltage"],
          },
          {
            point: "Writes correct IUPAC cell notation with anode on left and salt bridge double line: Y(s) | Y²⁺(aq) || W²⁺(aq) | W(s).",
            keywords: ["y(s) | y²⁺", "|| w²⁺(aq) | w(s)", "anode on the left"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Incorrect ranking and cell notation." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly ranks Y > X > Z > W but misidentifies the oxidising agent as solid metal W or reverses cell notation." },
          { band: "3–4", marks: [3, 4], descriptor: "Deduces exact ranking, identifies W²⁺ as strongest oxidant, and gives accurate equation plus IUPAC cell notation." },
        ],
        hints: [
          "Remember that metals (neutral solids) act as reducing agents, whereas metal CATIONS act as oxidising agents!",
          "For maximum cell voltage, couple the two metals farthest apart in the activity series, putting the anode (oxidation) on the left of ||.",
        ],
        commonError:
          "Naming solid metal W instead of aqueous cation W²⁺ as the strongest oxidising agent — neutral metals cannot easily gain electrons!",
      },
      {
        id: "r3-1-proton-electron-transfer-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "redox-voltaic-electrolytic",
        strategy: "Contrasting continuous-supply PEM fuel cells with rechargeable secondary batteries",
        marks: 4,
        question:
          "Compare an **acidic proton-exchange membrane (PEM) hydrogen–oxygen fuel cell** with a **rechargeable secondary lithium-ion battery** in terms of reactant supply, operational energy conversion (including charging vs discharging), balanced electrode half-equations for the PEM fuel cell, and environmental advantage.",
        modelAnswer:
          "A secondary lithium-ion battery stores a fixed quantity of reactants sealed inside the cell: during discharge it functions as a spontaneous voltaic cell (chemical to electrical energy), whereas during recharging an external power supply turns it into an electrolytic cell reversing the redox reactions. By contrast, a PEM fuel cell does not require electrical recharging and operates continuously as a voltaic cell for as long as H₂ fuel and O₂ oxidant are fed externally to its electrodes. In the acidic PEM fuel cell, hydrogen oxidises at the anode via H₂(g) → 2H⁺(aq) + 2e⁻ while protons migrate across the membrane to the cathode, where oxygen reduces via O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l). Because the overall reaction (2H₂ + O₂ → 2H₂O) generates only water vapour at high thermodynamic efficiency, it produces zero tailpipe CO₂ or NOₓ emissions at the point of use.",
        markScheme: [
          {
            point: "Contrasts sealed finite reactants in secondary batteries with continuous external supply of fuel (H₂) and oxidant (O₂) in fuel cells.",
            keywords: ["fixed quantity","fed externally","continuously","sealed inside","stored inside","inside the battery","supplied with","supplied from outside","external supply"],
          },
          {
            point: "States secondary battery acts as a voltaic cell on discharge and an electrolytic cell reversing reactions on recharge.",
            keywords: ["voltaic","galvanic","electrolytic","reversing the redox"],
          },
          {
            point: "Writes both balanced acidic PEM fuel-cell half-equations: anode H₂ → 2H⁺ + 2e⁻ and cathode O₂ + 4H⁺ + 4e⁻ → 2H₂O.",
            keywords: ["2h⁺ + 2e⁻","2h⁺(aq) + 2e⁻","4h⁺ + 4e⁻","4h⁺(aq) + 4e⁻"],
          },
          {
            point: "States an environmental advantage: only H₂O is produced at point of use (zero CO₂/NOₓ). High efficiency is a bonus detail, not required.",
            keywords: ["only water","only h₂o","water is the only","only product is water","only product of the fuel cell is water","zero tailpipe","no co₂","zero co₂","no carbon dioxide"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid comparison or fuel-cell chemistry." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions continuous fuel supply or water-only emission without balanced half-equations or battery recharge distinction." },
          { band: "3–4", marks: [3, 4], descriptor: "Fully compares supply, voltaic/electrolytic recharging contrast, both balanced PEM half-equations, and clean-emission advantage." },
        ],
        hints: [
          "Contrast what happens when a battery 'runs flat' (must be recharged electrolytically) versus a fuel cell (refuelled continuously with H₂ and O₂).",
          "Check both acidic PEM half-equations carefully: H₂ loses 2e⁻ at the anode, and O₂ gains 4e⁻ with 4H⁺ at the cathode.",
        ],
        commonError:
          "Writing alkaline OH⁻ half-equations when the question specifically asks for an ACIDIC proton-exchange membrane (PEM) fuel cell.",
      },
      {
        id: "r3-1-proton-electron-transfer-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "redox-voltaic-electrolytic",
        strategy: "Voltaic cell mass changes and chemical inertness of salt-bridge electrolytes",
        marks: 3,
        question:
          "For the spontaneous voltaic cell `Cu(s) | Cu²⁺(aq) || Ag⁺(aq) | Ag(s)`, write the balanced overall ionic equation, state how the mass of each electrode changes during operation, and explain why `KNO₃(aq)` is chosen instead of `NaCl(aq)` in the salt bridge.",
        modelAnswer:
          "Copper is oxidised at the negative anode (Cu → Cu²⁺ + 2e⁻) while silver ions are reduced at the positive cathode (2Ag⁺ + 2e⁻ → 2Ag), giving the balanced overall equation Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s). As the cell runs, the copper anode loses mass as solid metal dissolves into Cu²⁺(aq), whereas the silver cathode gains mass as fresh Ag(s) plates onto its surface. Aqueous KNO₃ is preferred because K⁺ and NO₃⁻ ions remain completely soluble and chemically unreactive in both half-cells; if NaCl(aq) were used, Cl⁻ diffusing into the cathode beaker would precipitate insoluble white AgCl(s), lowering [Ag⁺] and altering the measured voltage.",
        markScheme: [
          {
            point: "Writes balanced overall equation Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s).",
            keywords: ["cu(s) + 2ag⁺", "cu²⁺(aq) + 2ag(s)"],
          },
          {
            point: "States copper anode loses mass (dissolves) while silver cathode gains mass (Ag plates onto it).",
            keywords: ["loses mass", "gains mass", "plates onto"],
          },
          {
            point: "Explains Cl⁻ from NaCl would precipitate insoluble AgCl(s) altering [Ag⁺]/voltage, whereas KNO₃ ions stay inert and soluble.",
            keywords: ["agcl", "precipitate insoluble", "unreactive"],
          },
        ],
        hints: [
          "Balance the electrons first: Cu loses 2e⁻ while each Ag⁺ gains 1e⁻, requiring 2Ag⁺ per Cu.",
          "Consider which insoluble silver halide would form if chloride ions entered the Ag⁺(aq) compartment.",
        ],
        commonError:
          "Forgetting to double Ag⁺ and Ag in the overall equation (leaving net charge unbalanced), or stating that NaCl 'cannot conduct ions' instead of citing AgCl precipitation.",
      },
      {
        id: "r3-1-proton-electron-transfer-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        strategy: "Reversal of SHE role (cathode vs anode) and local pH effects",
        marks: 4,
        question:
          "Compare how the Standard Hydrogen Electrode (`E⊖ = 0.00 V`) operates when coupled under standard conditions with (a) a `Mg²⁺(aq)/Mg(s)` half-cell (`E⊖ = −2.37 V`) versus (b) an `Ag⁺(aq)/Ag(s)` half-cell (`E⊖ = +0.80 V`). For each cell, state `E⊖_cell`, the half-equation occurring at the SHE, the direction of external electron flow, and how the pH of the SHE compartment changes as current flows.",
        modelAnswer:
          "When paired with Mg²⁺/Mg (−2.37 V), the SHE has the more positive potential (0.00 V), so E⊖_cell = 0.00 − (−2.37) = +2.37 V. Electrons flow through the external wire from the magnesium anode to the SHE cathode, where protons are reduced via 2H⁺(aq) + 2e⁻ → H₂(g); consuming H⁺ lowers [H⁺] and causes the pH of the SHE solution to rise. When paired with Ag⁺/Ag (+0.80 V), the silver half-cell is more positive, giving E⊖_cell = (+0.80) − 0.00 = +0.80 V. Now electrons flow from the SHE anode to the silver cathode, and hydrogen gas is oxidised via H₂(g) → 2H⁺(aq) + 2e⁻; generating extra H⁺ raises [H⁺] and causes the pH inside the SHE compartment to decrease.",
        markScheme: [
          {
            point: "Mg/SHE cell: E⊖_cell = +2.37 V and external electrons flow from Mg anode to SHE cathode.",
            keywords: ["+2.37", "magnesium anode to the she"],
          },
          {
            point: "Mg/SHE cell: SHE reduces H⁺ (2H⁺ + 2e⁻ → H₂), decreasing [H⁺] so pH rises.",
            keywords: ["2h⁺(aq) + 2e⁻ → h₂", "ph of the she solution to rise", "consuming h⁺"],
          },
          {
            point: "Ag/SHE cell: E⊖_cell = +0.80 V and external electrons flow from SHE anode to Ag cathode.",
            keywords: ["+0.80", "she anode to the silver"],
          },
          {
            point: "Ag/SHE cell: SHE oxidises H₂ (H₂ → 2H⁺ + 2e⁻), increasing [H⁺] so pH decreases.",
            keywords: ["h₂(g) → 2h⁺(aq) + 2e⁻", "ph inside the she compartment to decrease", "generating extra h⁺"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No correct E⊖_cell, SHE reaction, or pH trend." },
          { band: "1–2", marks: [1, 2], descriptor: "Calculates E⊖_cell values correctly but confuses SHE polarity or omits pH shifts." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately contrasts both cells across E⊖_cell, electron direction, SHE half-equations, and opposite pH changes." },
        ],
        hints: [
          "The half-cell with the MORE positive E⊖ is always the cathode (reduction); electrons always travel through the wire from anode to cathode.",
          "Check whether the SHE half-equation consumes H⁺ (pH increases) or produces H⁺ (pH decreases).",
        ],
        commonError:
          "Assuming the Standard Hydrogen Electrode is always the anode, or forgetting that consuming H⁺ raises pH whereas producing H⁺ lowers pH.",
      },
      {
        id: "r3-1-proton-electron-transfer-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        strategy: "Predicting redox spontaneity from E⊖_cell and calculating ΔG⊖ = −nFE⊖ in kJ mol⁻¹",
        marks: 4,
        question:
          "Given standard reduction potentials `Fe³⁺/Fe²⁺ (+0.77 V)`, `I₂/I⁻ (+0.54 V)`, `Br₂/Br⁻ (+1.09 V)`, and `F = 96 500 C mol⁻¹`: (a) calculate `E⊖_cell` to predict whether `Fe³⁺(aq)` spontaneously oxidises `I⁻(aq)` and `Br⁻(aq)` under standard conditions, (b) write the balanced ionic equation for the spontaneous reaction, and (c) calculate its standard Gibbs free energy change `ΔG⊖` in `kJ mol⁻¹` to 3 significant figures.",
        modelAnswer:
          "For Fe³⁺ oxidising I⁻, Fe³⁺ is reduced (cathode, +0.77 V) and I⁻ is oxidised (anode, +0.54 V), giving E⊖_cell = (+0.77) − (+0.54) = +0.23 V > 0, so this reaction is thermodynamically spontaneous. For Fe³⁺ attempting to oxidise Br⁻, E⊖_cell = (+0.77) − (+1.09) = −0.32 V < 0, so oxidation of Br⁻ is non-spontaneous under standard conditions. Combining 2Fe³⁺ + 2e⁻ → 2Fe²⁺ with 2I⁻ → I₂ + 2e⁻ gives the balanced spontaneous equation 2Fe³⁺(aq) + 2I⁻(aq) → 2Fe²⁺(aq) + I₂(aq), transferring n = 2 mol of electrons. Substituting into ΔG⊖ = −nFE⊖_cell (without multiplying E⊖ by 2) yields ΔG⊖ = −2 × 96 500 × 0.23 = −44 390 J mol⁻¹ = −44.4 kJ mol⁻¹.",
        markScheme: [
          {
            point: "Calculates E⊖_cell = +0.23 V (> 0, spontaneous) for Fe³⁺ + I⁻.",
            keywords: ["+0.23", "thermodynamically spontaneous"],
          },
          {
            point: "Calculates E⊖_cell = −0.32 V (< 0, non-spontaneous) for Fe³⁺ + Br⁻.",
            keywords: ["−0.32", "non-spontaneous"],
          },
          {
            point: "Writes balanced spontaneous equation 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂ with n = 2 mol e⁻.",
            keywords: ["2fe³⁺(aq) + 2i⁻", "n = 2"],
          },
          {
            point: "Calculates ΔG⊖ = −nFE⊖_cell = −44.4 kJ mol⁻¹ (correct negative sign and J-to-kJ ÷1000 conversion).",
            keywords: ["−44.4", "−44 390", "44.4 kj"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid E⊖_cell predictions or ΔG⊖ calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly predicts spontaneity via E⊖_cell but misbalances n or drops sign/unit conversion in ΔG⊖." },
          { band: "3–4", marks: [3, 4], descriptor: "Computes both E⊖_cell values, writes the balanced 2-electron equation, and obtains ΔG⊖ = −44.4 kJ mol⁻¹." },
        ],
        hints: [
          "Compute E⊖_cell = E⊖(species reduced) − E⊖(species oxidised) for each proposed reaction.",
          "Count n = 2 mol of electrons in 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂, do NOT multiply +0.77 V by 2, and divide J mol⁻¹ by 1000 for kJ mol⁻¹!",
        ],
        commonError:
          "Multiplying E⊖(Fe³⁺/Fe²⁺) by 2 to get +1.54 V, leaving ΔG⊖ in J mol⁻¹ (−44 390), or dropping the negative sign for a spontaneous reaction.",
      },
      {
        id: "r3-1-proton-electron-transfer-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        strategy: "Selective water discharge, 2:1 gas stoichiometry, and local electrode pH shifts",
        marks: 4,
        question:
          "Dilute aqueous sodium sulfate, `Na₂SO₄(aq)`, containing a few drops of universal indicator is electrolysed using inert platinum electrodes. Explain why neither `Na⁺` nor `SO₄²⁻` discharges, write both electrode half-equations, justify the `2 : 1` cathode-to-anode gas volume ratio, and predict the local pH and colour changes around each electrode.",
        modelAnswer:
          "At the negative cathode, water (−0.83 V) has a far more positive reduction potential than Na⁺ (−2.71 V), so water reduces preferentially via 2H₂O(l) + 2e⁻ → H₂(g) + 2OH⁻(aq). At the positive inert anode, sulfate ions are already in their maximum +6 sulfur oxidation state and are too stable to oxidise, so water oxidises instead via 2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻ (E⊖ = +1.23 V). Equalising 4 moles of transferred electrons produces 2 mol H₂(g) at the cathode for every 1 mol O₂(g) at the anode, giving a 2 : 1 gas volume ratio under identical T and P. Locally, accumulated OH⁻ turns the cathode compartment alkaline (pH > 7, blue/purple indicator), whereas accumulated H⁺ turns the anode compartment acidic (pH < 7, red/orange indicator).",
        markScheme: [
          {
            point: "Explains selective discharge of water over Na⁺ (E⊖ −0.83 V > −2.71 V) and over stable SO₄²⁻.",
            keywords: ["−2.71", "−0.83", "too stable to oxidise"],
          },
          {
            point: "Writes both balanced water half-equations: cathode 2H₂O + 2e⁻ → H₂ + 2OH⁻ and anode 2H₂O → O₂ + 4H⁺ + 4e⁻.",
            keywords: ["h₂(g) + 2oh⁻", "o₂(g) + 4h⁺(aq) + 4e⁻"],
          },
          {
            point: "Justifies 2 : 1 H₂ : O₂ volume ratio via 4 mol e⁻ generating 2 mol H₂ (z = 2) vs 1 mol O₂ (z = 4).",
            keywords: ["2 mol h₂", "1 mol o₂", "4 moles of transferred electrons"],
          },
          {
            point: "Predicts local alkaline shift (OH⁻, blue/purple) at cathode and local acidic shift (H⁺, red/orange) at anode.",
            keywords: ["alkaline", "blue/purple", "acidic", "red/orange"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid water-electrolysis half-equations or selective-discharge reasoning." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies H₂ and O₂ products without E⊖ justification, balanced electron stoichiometry, or local pH shifts." },
          { band: "3–4", marks: [3, 4], descriptor: "Integrates E⊖ selective discharge, both water half-equations, 4e⁻ stoichiometry for 2:1 volumes, and opposite local pH/colour changes." },
        ],
        hints: [
          "Compare E⊖(Na⁺/Na) = −2.71 V with water reduction (−0.83 V), and remember SO₄²⁻ does not oxidise in aqueous electrolysis.",
          "Inspect the OH⁻ and H⁺ ions formed as co-products at the cathode and anode to predict local pH changes.",
        ],
        commonError:
          "Predicting sodium metal at the cathode or sulfur dioxide at the anode, or reversing the local pH changes (cathode becomes alkaline, anode becomes acidic!).",
      },
      {
        id: "r3-1-proton-electron-transfer-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        strategy: "Active-electrode electrorefining selectivity using standard reduction potentials",
        marks: 5,
        question:
          "Industrial **copper electrorefining** uses an impure blister-copper anode (containing zinc and silver impurities), a thin pure-copper cathode, and aqueous `CuSO₄(aq)` electrolyte. Using standard reduction potentials (`Zn²⁺/Zn = −0.76 V`, `Cu²⁺/Cu = +0.34 V`, `Ag⁺/Ag = +0.80 V`, `O₂/H₂O = +1.23 V`), explain the electrode reactions and trace the exact fate of copper, zinc, silver, water, and the blue colour of the electrolyte.",
        modelAnswer:
          "At the active positive anode, oxidation prefers species with the least positive E⊖: both zinc (−0.76 V) and copper (+0.34 V) oxidise far more easily than water (+1.23 V), dissolving into solution via Zn(s) → Zn²⁺(aq) + 2e⁻ and Cu(s) → Cu²⁺(aq) + 2e⁻ rather than evolving O₂ gas. Silver has a much more positive potential (+0.80 V) than copper, so under the controlled refining voltage Ag is not oxidised; as surrounding copper dissolves away, metallic silver drops unreacted beneath the anode as valuable anode sludge. At the negative cathode, reduction selects the cation with the most positive E⊖: Cu²⁺ (+0.34 V) is reduced preferentially over Zn²⁺ (−0.76 V) and water (−0.83 V), plating high-purity copper via Cu²⁺(aq) + 2e⁻ → Cu(s) while Zn²⁺ accumulates harmlessly in solution. Because nearly every Cu²⁺ removed at the cathode is replaced by Cu dissolving from the active anode, [Cu²⁺] and the blue colour of the electrolyte remain almost constant.",
        markScheme: [
          {
            point: "Explains Cu (+0.34 V) oxidises at the active anode preferentially over water (+1.23 V): Cu → Cu²⁺ + 2e⁻ (no O₂ evolved).",
            keywords: ["cu(s) → cu²⁺", "rather than evolving o₂", "far more easily than water"],
          },
          {
            point: "Explains Zn (−0.76 V < +0.34 V) also oxidises at the anode into Zn²⁺(aq).",
            keywords: ["zn(s) → zn²⁺", "both zinc"],
          },
          {
            point: "Explains Ag (+0.80 V > +0.34 V) is harder to oxidise than Cu and settles unreacted as anode sludge.",
            keywords: ["anode sludge", "not oxidised", "drops unreacted"],
          },
          {
            point: "Explains pure Cu plates at cathode (Cu²⁺ + 2e⁻ → Cu) because +0.34 V beats Zn²⁺ (−0.76 V), leaving Zn²⁺ in solution.",
            keywords: ["high-purity copper", "cu²⁺(aq) + 2e⁻ → cu(s)", "harmlessly in solution"],
          },
          {
            point: "Concludes [Cu²⁺] and blue colour remain almost constant as anode dissolution replenishes cathode plating.",
            keywords: ["almost constant", "replaced by cu", "blue colour"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid electrorefining reactions or impurity selectivity." },
          { band: "1–2", marks: [1, 2], descriptor: "States Cu transfers from anode to cathode without using E⊖ values to trace Zn and Ag impurities." },
          { band: "3–4", marks: [3, 4], descriptor: "Traces Cu, Zn, and Ag using E⊖ potentials with minor omission on water oxidation or electrolyte colour stability." },
          { band: "5", marks: [5, 5], descriptor: "Complete E⊖-anchored explanation of anode selectivity (Zn, Cu vs Ag sludge and water), cathode purity, and constant [Cu²⁺] blue colour." },
        ],
        hints: [
          "At the anode, species with MORE NEGATIVE (less positive) E⊖ oxidise first; at the cathode, ions with MORE POSITIVE E⊖ reduce first.",
          "Check where Zn (−0.76 V), Cu (+0.34 V), Ag (+0.80 V), and H₂O (+1.23 V) sit relative to each other at BOTH electrodes.",
        ],
        commonError:
          "Claiming that zinc falls as anode sludge and silver dissolves into solution, or thinking Zn²⁺ plates onto the cathode alongside Cu²⁺ because zinc is 'more reactive'.",
      },
      {
        id: "r3-1-proton-electron-transfer-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "electrode-potentials-aqueous-electrolysis-hl",
        strategy: "Multi-step Faraday electrolysis across series cells combining solid plating, STP gas volume, and unknown ionic charge z",
        marks: 5,
        question:
          "*Extension (electrolysis sums with charge and mass are not in the 2025 guide):* a steady current of `3.86 A` passes for `50.0 minutes` through two electrolytic cells wired in **series**: Cell A contains `CuSO₄(aq)` with inert platinum electrodes, and Cell B contains an aqueous nitrate salt of an unknown metal `M(NO₃)_z(aq)` (`M(M) = 52.00 g mol⁻¹`, `M(Cu) = 63.55 g mol⁻¹`, `F = 96 500 C mol⁻¹`, STP molar gas volume `= 22.7 dm³ mol⁻¹`). Calculate: (a) total charge `Q` and moles of electrons `n(e⁻)`, (b) the mass of copper plated at the cathode and the STP volume of `O₂(g)` evolved at the anode of Cell A, and (c) the ionic charge `z` of metal `M` if `2.08 g` of `M(s)` deposits on the cathode of Cell B.",
        modelAnswer:
          "First convert time to seconds: t = 50.0 × 60 = 3000 s. Total electric charge is Q = I × t = 3.86 A × 3000 s = 11 580 C, corresponding to n(e⁻) = 11 580 / 96 500 = 0.120 mol of electrons passing through both series cells identically. In Cell A at the cathode (Cu²⁺ + 2e⁻ → Cu, z = 2), n(Cu) = 0.120 / 2 = 0.0600 mol, giving m(Cu) = 0.0600 × 63.55 = 3.81 g. At the inert platinum anode of Cell A, water oxidises via 2H₂O → O₂ + 4H⁺ + 4e⁻ (z = 4), yielding n(O₂) = 0.120 / 4 = 0.0300 mol and V(O₂) = 0.0300 × 22.7 = 0.681 dm³ at STP. In Cell B, n(M) = 2.08 / 52.00 = 0.0400 mol; because the exact same 0.120 mol of electrons flowed in series, z = n(e⁻) / n(M) = 0.120 / 0.0400 = 3, identifying the cation as M³⁺.",
        markScheme: [
          {
            point: "Converts 50.0 min to 3000 s and calculates Q = 11 580 C and n(e⁻) = 0.120 mol.",
            keywords: ["3000", "11 580", "0.120"],
          },
          {
            point: "Calculates n(Cu) = 0.0600 mol (z = 2) and mass of plated copper m(Cu) = 3.81 g.",
            keywords: ["0.0600", "3.81"],
          },
          {
            point: "Uses water oxidation (z = 4 e⁻ per O₂) to find n(O₂) = 0.0300 mol and V(O₂) = 0.681 dm³ at STP.",
            keywords: ["0.0300", "0.681", "z = 4"],
          },
          {
            point: "Calculates moles of unknown metal deposited: n(M) = 2.08 / 52.00 = 0.0400 mol.",
            keywords: ["0.0400", "2.08 / 52.00"],
          },
          {
            point: "Uses identical series n(e⁻) = 0.120 mol to determine z = 0.120 / 0.0400 = 3 (cation M³⁺).",
            keywords: ["0.120 / 0.0400", "m³⁺", "= 3"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid Faraday charge or stoichiometry working." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds Q and n(e⁻) correctly but forgets min-to-s conversion, z = 4 for O₂, or series charge equality." },
          { band: "3–4", marks: [3, 4], descriptor: "Computes charge, Cu mass, and z = 3 accurately with minor slip in O₂ volume or vice versa." },
          { band: "5", marks: [5, 5], descriptor: "Flawlessly solves Q = 11 580 C, n(e⁻) = 0.120 mol, m(Cu) = 3.81 g, V(O₂) = 0.681 dm³, and z = 3 (M³⁺)." },
        ],
        hints: [
          "Convert 50.0 minutes to seconds (× 60) first, then find Q = I × t and n(e⁻) = Q / 96 500 — both series cells share the exact same n(e⁻)!",
          "Watch the three different z values: z = 2 for Cu²⁺ → Cu, z = 4 for 2H₂O → O₂ + 4H⁺ + 4e⁻, and z = n(e⁻) / n(M) for the unknown metal!",
        ],
        commonError:
          "Dividing n(e⁻) by 2 instead of 4 when computing O₂(g) volume at the anode (giving 1.36 dm³ instead of 0.681 dm³), or forgetting to convert 50.0 minutes into seconds!",
      },
    ],
  },
];
