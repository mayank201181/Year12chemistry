/* Scene 4: R3.2 Oxidation states, half-equations & Winkler BOD (SL).
   OIL RIG & Agent-Flip comparison, Oxidation-state exceptions board,
   SHOWPIECE Animated 4-Step Acidic Half-Equation Builder (MnO4- + 5Fe2+ + 8H+ -> Mn2+ + 5Fe3+ + 4H2O
   plus Cr2O7^2- 6e- note), Metal & Halogen Displacement Ladder (Cl2 > Br2 > I2),
   Winkler 3-Step Stoichiometry Cascade (1 O2 : 4 S2O3^2-), Worked River BOD steps (8.96 ppm),
   and SL Organic Alcohol Redox (orange Cr(VI) -> green Cr(III)). */
scene('redox', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. OIL RIG & Agents ('oil1')
  const cOil = ibchmCompare(d.fg,
    { title: 'OIL — OXIDATION', col: '#F59E0B', body: '**Oxidation Is Loss** of **e⁻**\nOxidation state **INCREASES** (↑)\nThe species oxidised is the\n**REDUCING AGENT** (reductant)!' },
    { title: 'RIG — REDUCTION', col: '#38BDF8', body: '**Reduction Is Gain** of **e⁻**\nOxidation state **DECREASES** (↓)\nThe **OXIDISING AGENT** (oxidant)\nis ITSELF **REDUCED**!' },
    { w: 720 });

  // 2. Oxidation-State Rules & Exceptions ('oxr1')
  const oxSteps = ibchmSteps(d.fg, 'OXIDATION-STATE RULES & IB EXAM EXCEPTIONS', [
    ['BASICS', 'Elements = **0** · ions = **charge** · **F = −1** always'],
    ['OXYGEN', '**−2**, EXCEPT **−1 in H₂O₂** & **+2 in OF₂**!'],
    ['HYDROGEN', '**+1**, EXCEPT **−1 in hydrides (NaH, LiAlH₄)**!'],
    ['IUPAC', 'Roman numerals: **iron(III)**, **manganate(VII)**'],
  ], { w: 720, stroke: IBCHM.violet });

  // 3. SHOWPIECE: Animated 4-Step Acidic Half-Equation Builder ('half1')
  const hfG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, hfG);
  T(hfG, 0, -176, '4-STEP ACIDIC HALF-EQUATIONS: MnO₄⁻ + Fe²⁺', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const hfRows = [
    ['1. MAIN ATOM', 'MnO₄⁻  →  Mn²⁺   (1 Mn each side ✓)', '#38BDF8'],
    ['2. + H₂O (O)', 'MnO₄⁻  →  Mn²⁺  +  4H₂O', '#2DD4BF'],
    ['3. + H⁺ (H)', 'MnO₄⁻  +  8H⁺  →  Mn²⁺  +  4H₂O', '#A78BFA'],
    ['4. + e⁻ (CHG)', 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O   (+7 → +2)', '#F5B731'],
    ['COMBINE ×5', 'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O', '#56D69B'],
  ].map(([tag, eq, col], i) => {
    const ry = -120 + i * 62;
    const rg = G(hfG);
    E('rect', { x: -332, y: ry - 22, width: 146, height: 46, rx: 10, fill: 'rgba(30,41,59,0.9)', stroke: col, 'stroke-width': 2.2 }, rg);
    T(rg, -259, ry + 7, tag, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -174, y: ry - 22, width: 506, height: 46, rx: 10, fill: 'rgba(30,41,59,0.6)', stroke: '#334155', 'stroke-width': 1.8 }, rg);
    T(rg, -158, ry + 7, eq, { size: 17.5, weight: 800, fill: '#FFFFFF', font: FB });
    return rg;
  });
  const crNote = chip(hfG, 'Check: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O (gains 6 e⁻ total!)', { size: 16.5, fill: '#1E293B', stroke: '#F59E0B', sw: 2.5, color: '#FDE68A' });
  tr(crNote, 0, 186);

  // 4. Activity Series & Halogen Displacements ('disp1')
  const dspG = G(d.fg);
  E('rect', { x: -350, y: -205, width: 700, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, dspG);
  T(dspG, 0, -158, 'ACTIVITY SERIES & GROUP 17 HALOGEN DISPLACEMENTS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -318, y: -118, width: 304, height: 274, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.8 }, dspG);
  T(dspG, -166, -82, 'METAL DISPLACEMENT', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dspG, -166, -42, 'More reactive metal\ndisplaces less reactive ion:', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const znEq = chip(dspG, 'Zn(s) + Cu²⁺ → Zn²⁺ + Cu(s)', { size: 16.5, fill: '#1E293B', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(znEq, -166, 30);
  T(dspG, -166, 90, 'Zn loses 2e⁻ (oxidised)\nCu²⁺ gains 2e⁻ (reduced)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 14, y: -118, width: 304, height: 274, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.8 }, dspG);
  T(dspG, 166, -82, 'GROUP 17 HALOGENS', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(dspG, 166, -40, 'Cl₂  >  Br₂  >  I₂', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dspG, 166, -4, 'Oxidising power falls down group', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(dspG, 166, 46, '✓ Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂\n✓ Cl₂ + 2I⁻  → 2Cl⁻ + I₂', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(dspG, 166, 114, '✗ I₂ CANNOT oxidise Br⁻ or Cl⁻!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 5. Winkler 3-Step Cascade ('wink1')
  const wkG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, wkG);
  T(wkG, 0, -168, 'WINKLER METHOD FOR DISSOLVED O₂ & BOD', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4-node cascade chain across top
  const nodes = [
    [-258, '1 mol O₂', '#38BDF8'],
    [-86, '2 mol MnO₂', '#A78BFA'],
    [86, '2 mol I₂', '#F59E0B'],
    [258, '4 mol S₂O₃²⁻', '#56D69B'],
  ];
  nodes.forEach(([nx, lbl, col], i) => {
    E('rect', { x: nx - 70, y: -124, width: 140, height: 56, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, wkG);
    T(wkG, nx, -90, lbl, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    if (i < 3) arrow(wkG, nx + 72, -96, nx + 100, -96, { color: '#FFE45C', width: 3.5, head: 11 });
  });

  // 3 linked reactions
  E('rect', { x: -325, y: -44, width: 650, height: 138, rx: 14, fill: 'rgba(30,41,59,0.7)', stroke: '#475569', 'stroke-width': 2 }, wkG);
  T(wkG, -306, -12, '1. 2Mn²⁺(aq) + O₂(aq) + 4OH⁻(aq) → 2MnO₂(s) + 2H₂O(l)', { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
  T(wkG, -306, 26, '2. MnO₂(s) + 2I⁻(aq) + 4H⁺(aq) → Mn²⁺(aq) + I₂(aq) + 2H₂O(l)', { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
  T(wkG, -306, 64, '3. 2S₂O₃²⁻(aq) + I₂(aq) → S₄O₆²⁻(aq) + 2I⁻(aq)', { size: 17, weight: 700, fill: '#E2E8F0', font: FB });

  const wkKey = chip(wkG, 'GOLDEN RATIO:  n(O₂) = ¼ n(S₂O₃²⁻)   ·   BOD = [O₂]_day 0 − [O₂]_day 5 (ppm)', { size: 16.5, fill: '#14532D', stroke: '#56D69B', sw: 2.8, color: '#FFFFFF' });
  tr(wkKey, 0, 148);

  // 6. Worked Winkler BOD Calculation ('wink2')
  const winkSteps = ibchmSteps(d.fg, 'WORKED WINKLER: 50.0 cm³ RIVER WATER SAMPLE', [
    ['THIOSULF.', '0.01120 × 0.00500 = **5.60 × 10⁻⁵ mol S₂O₃²⁻**'],
    ['÷ 4 RATIO', '1 O₂ : 4 S₂O₃²⁻ → **1.40 × 10⁻⁵ mol O₂**'],
    ['MOLAR [O₂]', '1.40 × 10⁻⁵ / 0.0500 dm³ = **2.80 × 10⁻⁴ M**'],
    ['TO ppm', '2.80 × 10⁻⁴ × 32.00 × 1000 = **8.96 mg dm⁻³**'],
  ], { w: 720, stroke: IBCHM.gold });

  // 7. SL Organic Redox Link ('org1')
  const orgG = G(d.fg);
  E('rect', { x: -350, y: -205, width: 700, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, orgG);
  T(orgG, 0, -158, 'SL ORGANIC REDOX — ACIDIFIED K₂Cr₂O₇ & REDUCTION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const crChip = chip(orgG, 'Acidified K₂Cr₂O₇ / H⁺:   Orange Cr(VI)  →  Green Cr(III)', { size: 19, fill: '#1E293B', stroke: '#F97316', sw: 3, color: '#56D69B' });
  tr(crChip, 0, -96);

  E('rect', { x: -318, y: -44, width: 636, height: 158, rx: 14, fill: 'rgba(30,41,59,0.75)', stroke: '#475569', 'stroke-width': 2.5 }, orgG);
  T(orgG, -296, -8, '• **1° Alcohol** → **Aldehyde** (distillation) → **Carboxylic acid** (reflux)', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#F5B731', font: FB });
  T(orgG, -296, 36, '• **2° Alcohol** → **Ketone** (reflux)', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(orgG, -296, 80, '• **3° Alcohol** → **No reaction** (stays orange — no α-H!)', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  const redChip = chip(orgG, 'REVERSE REDUCTION: NaBH₄ or LiAlH₄ reduces aldehydes/ketones → 1°/2° alcohols!', { size: 16.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(redChip, 0, 152);

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('oxr1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('half1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('disp1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('wink1') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('wink2') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('org1') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(cOil, at('oil1') + 0.05, end('oil1') + 0.2, 780, 380);
  d.pop(oxSteps, at('oxr1') + 0.05, end('oxr1') + 0.2, 780, 385);
  d.pop(hfG, at('half1') + 0.05, end('half1') + 0.25, 780, 382);
  d.pop(dspG, at('disp1') + 0.05, end('disp1') + 0.2, 780, 380);
  d.pop(wkG, at('wink1') + 0.05, end('wink1') + 0.2, 780, 380);
  d.pop(winkSteps, at('wink2') + 0.05, end('wink2') + 0.2, 780, 385);
  d.pop(orgG, at('org1') + 0.05, end('org1') + 0.25, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('oxr1') && t <= end('oxr1') + 0.3) {
      const f = clamp((t - at('oxr1')) / Math.max(1, end('oxr1') - at('oxr1')));
      oxSteps.step(1 + f * 4.5);
    }
    if (t >= at('half1') && t <= end('half1') + 0.3) {
      const f = clamp((t - at('half1')) / Math.max(1, end('half1') - at('half1')));
      hfRows.forEach((rg, i) => op(rg, clamp(f * 7.2 - i)));
      op(crNote, P(t, mid('half1', 0.58), 0.35, pop));
    }
    if (t >= at('wink2') && t <= end('wink2') + 0.3) {
      const f = clamp((t - at('wink2')) / Math.max(1, end('wink2') - at('wink2')));
      winkSteps.step(1 + f * 4.5);
    }
  };
});
