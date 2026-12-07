/* Scene 5: S1.4 The mole, empirical formulas & solutions (SL).
   SHOWPIECE: Animated Central Mole Hub (n) with 4 glowing spokes,
   Empirical vs Molecular 4-step rhythm, Glucose worked table (CH₂O -> C₆H₁₂O₆),
   Combustion analysis O-by-subtraction card, Molarity & Mass Concentration,
   Animated Standard Solution volumetric flask meniscus, and Dilution water-added breakdown. */
scene('moles', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('enthalpy'); d.who('mech');

  // 1. SHOWPIECE: Animated Central Mole Hub ('hub')
  const hubG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, hubG);
  T(hubG, 0, -186, 'THE CENTRAL MOLE HUB — EVERYTHING MEETS AT n', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Four spokes from center (0, 12)
  const spTop = arrow(hubG, 0, -48, 0, -96, { color: '#38BDF8', width: 5, head: 13 });
  const spBot = arrow(hubG, 0, 72, 0, 120, { color: '#56D69B', width: 5, head: 13 });
  const spL = arrow(hubG, -68, 12, -138, 12, { color: '#F5B731', width: 5, head: 13 });
  const spR = arrow(hubG, 68, 12, 138, 12, { color: '#A78BFA', width: 5, head: 13 });

  // Center glowing mole core
  const coreHalo = E('circle', { cx: 0, cy: 12, r: 78, fill: glow('#38BDF8') }, hubG);
  E('circle', { cx: 0, cy: 12, r: 58, fill: ball('#2563EB', '#1E3A8A'), stroke: '#BAE6FD', 'stroke-width': 3.5 }, hubG);
  T(hubG, 0, 6, 'MOLES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hubG, 0, 34, 'n (mol)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Four outer nodes
  const drawNode = (cx, cy, w, h, title, eq, col) => {
    const ng = G(hubG);
    E('rect', { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, cx, cy - 6, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(ng, cx, cy + 20, eq, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return ng;
  };
  const nMass = drawNode(0, -130, 240, 66, 'Mass m (g)', 'n = m / M', '#38BDF8');
  const nPart = drawNode(0, 158, 300, 68, 'Particles N', 'N = n × 6.02 × 10²³', '#56D69B');
  const nSol = drawNode(-238, 12, 192, 92, 'Solution', 'n = c × V (dm³)', '#F5B731');
  const nGas = drawNode(238, 12, 192, 92, 'Ideal Gas', 'pV/RT · V/22.7', '#C4B5FD');

  // 2. Empirical vs Molecular 4-Step Rhythm ('emp1')
  const empSteps = ibchmSteps(d.fg, 'EMPIRICAL vs MOLECULAR FORMULA — 4-STEP RHYTHM', [
    ['1. MASS', 'Percent to **Mass** (assume 100 g sample)'],
    ['2. MOLE', 'Mass to **Mole** (divide each mass by **A_r**)'],
    ['3. SMALL', '**Divide by Small** (lowest mole value)'],
    ['4. WHOLE', '**Multiply \'til Whole** (.5→×2, .33→×3, .25→×4)'],
    ['MOLECULAR', 'Multiplier **k = M / M_emp** → actual molecule!'],
  ], { w: 720, stroke: IBCHM.teal });

  // 3. Glucose Worked Formula Table ('gluc')
  const glucG = G(d.fg);
  E('rect', { x: -350, y: -220, width: 700, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, glucG);
  T(glucG, 0, -174, 'WORKED EXAMPLE — CARBOHYDRATE (M = 180.18 g mol⁻¹)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gCols = [-225, -45, 115, 255];
  ['ELEMENT', 'MASS (g)', '÷ A_r (mol)', '÷ 3.331'].forEach((h, i) =>
    T(glucG, gCols[i], -126, h, { size: 17.5, weight: 800, anchor: 'middle', fill: '#94A3B8' }));
  E('line', { x1: -318, y1: -110, x2: 318, y2: -110, stroke: '#475569', 'stroke-width': 2 }, glucG);
  const gRows = [
    ['C (12.01)', '40.00', '3.331', '1.00', '#38BDF8', -72],
    ['H (1.01)', '6.71', '6.644', '1.995 ≈ 2', '#56D69B', -12],
    ['O (16.00)', '53.29', '3.331', '1.00', '#F06A8A', 48],
  ].map(([el, m, n, r, col, y]) => {
    const rg = G(glucG);
    E('rect', { x: -318, y: y - 28, width: 636, height: 48, rx: 10, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, gCols[0], y + 5, el, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(rg, gCols[1], y + 5, m, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(rg, gCols[2], y + 5, n, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(rg, gCols[3], y + 5, r, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return rg;
  });
  const gRes = G(glucG);
  E('rect', { x: -318, y: 94, width: 636, height: 98, rx: 14, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 3 }, gRes);
  T(gRes, 0, 130, 'Empirical = CH₂O  (M_emp = 12.01 + 2.02 + 16.00 = 30.03)', { size: 19, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(gRes, 0, 168, 'k = 180.18 ÷ 30.03 = 6   →   Molecular = C₆H₁₂O₆ (Glucose!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4. Combustion Analysis Card ('comb')
  const cComb = ibchmCard(d.fg,
    '**COMBUSTION ANALYSIS (C, H, O COMPOUNDS):**\n• Mass of **C** = mass CO₂ × (**12.01 / 44.01**)\n• Mass of **H** = mass H₂O × (**2.02 / 18.02**)\n• **Mass of O** = **Total sample mass − (m_C + m_H)**!',
    { w: 710, size: 24, tab: 'NEVER FORGET OXYGEN!', tabCol: '#C2410C', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  // 5. Molarity & Mass Concentration ('conc')
  const cConc = ibchmCard(d.fg,
    '**MOLAR CONCENTRATION (MOLARITY):**\n**c = n / V**   (mol dm⁻³)  —  **1 dm³ = 1000 cm³**!\nAlways **÷ 1000** to turn cm³ into dm³ (or be off by 1000×!)\n**MASS CONCENTRATION:**  **ρ = m / V = c × M**  (g dm⁻³)',
    { w: 710, size: 24, tab: 'SOLUTIONS & UNITS', tabCol: '#0F766E', stroke: IBCHM.teal, boldFill: '#56D69B' });

  // 6. Standard Solution Volumetric Flask Animation ('std')
  const stdG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, stdG);
  T(stdG, 0, -170, 'STANDARD SOLUTION — VOLUMETRIC FLASK PROTOCOL', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated volumetric flask on left (-195, 25)
  const vFlask = flask(stdG, 1.35, { level: 0.15, liquid: '#38BDF8', opacity: 0.78 });
  tr(vFlask, -195, 22);
  // Graduation mark on neck (y = -58 relative to flask center 22 -> y = -36)
  E('line', { x1: -228, y1: -44, x2: -162, y2: -44, stroke: '#FFE45C', 'stroke-width': 4 }, stdG);
  T(stdG, -238, -38, 'mark', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  // Step checklist on right
  [
    ['1.', 'Weigh exact primary standard', -98],
    ['2.', 'Dissolve in distilled water (beaker)', -46],
    ['3.', 'Transfer quantitatively WITH RINSINGS', 6],
    ['4.', 'Bottom of MENISCUS sits on mark', 58],
    ['5.', 'Stopper & invert thoroughly!', 110],
  ].forEach(([num, txt, y]) => {
    E('rect', { x: -82, y: y - 24, width: 406, height: 42, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: '#2DD4BF', 'stroke-width': 2 }, stdG);
    T(stdG, -64, y + 4, num, { size: 18, weight: 800, fill: '#FFE45C' });
    T(stdG, -34, y + 4, txt, { size: 17, weight: 700, fill: '#FFFFFF', font: FB });
  });

  // 7. Dilution c₁V₁ = c₂V₂ ('dil')
  const dilG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, dilG);
  T(dilG, 0, -168, 'DILUTION TRAP: c₁V₁ = c₂V₂  (V₂ = TOTAL VOLUME!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left beaker (25.0 cm³ stock) + plus sign + Right beaker (100.0 cm³ total)
  const b1 = beaker(dilG, 118, 138, { level: 0.35, liquid: '#EF4444', opacity: 0.85 });
  tr(b1, -215, -36);
  T(dilG, -215, 62, '25.0 cm³\n2.00 mol dm⁻³', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(dilG, -95, -24, '+ 75.0 cm³\nH₂O', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const dilArr = arrow(dilG, -35, -36, 48, -36, { color: '#FFE45C', width: 5, head: 14 });
  const b2 = beaker(dilG, 132, 148, { level: 0.85, liquid: '#FB923C', opacity: 0.72 });
  tr(b2, 168, -40);
  T(dilG, 168, 62, 'V₂ = 100.0 cm³ TOTAL\n0.500 mol dm⁻³', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -318, y: 112, width: 636, height: 78, rx: 14, fill: 'rgba(127,29,29,0.5)', stroke: '#FF6B6B', 'stroke-width': 3 }, dilG);
  T(dilG, 0, 145, 'V₂ = (2.00 × 25.0) ÷ 0.500 = 100.0 cm³ (final total)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dilG, 0, 175, 'Water added  =  V₂ − V₁  =  100.0 − 25.0  =  75.0 cm³!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('emp1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('gluc') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('comb') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('conc') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('std') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('dil') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(hubG, at('hub') + 0.05, end('hub') + 0.2, 780, 385);
  d.pop(empSteps, at('emp1') + 0.05, end('emp1') + 0.2, 780, 385);
  d.pop(glucG, at('gluc') + 0.05, end('gluc') + 0.2, 780, 385);
  d.pop(cComb, at('comb') + 0.05, end('comb') + 0.2, 785, 380);
  d.pop(cConc, at('conc') + 0.05, end('conc') + 0.2, 785, 380);
  d.pop(stdG, at('std') + 0.05, end('std') + 0.2, 780, 385);
  d.pop(dilG, at('dil') + 0.05, end('dil') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('hub') && t <= end('hub') + 0.3) {
      tr(coreHalo, 0, 0, 0.92 + 0.14 * wave(t, 1.5));
      spTop.set(P(t, at('hub') + 0.3, 0.5, easeOut)); op(nMass, P(t, at('hub') + 0.4, 0.4));
      spBot.set(P(t, at('hub') + 0.8, 0.5, easeOut)); op(nPart, P(t, at('hub') + 0.9, 0.4));
      spL.set(P(t, at('hub') + 1.4, 0.5, easeOut)); op(nSol, P(t, at('hub') + 1.5, 0.4));
      spR.set(P(t, at('hub') + 2.0, 0.5, easeOut)); op(nGas, P(t, at('hub') + 2.1, 0.4));
    }
    if (t >= at('emp1') && t <= end('emp1') + 0.3) {
      const f = clamp((t - at('emp1')) / Math.max(1, end('emp1') - at('emp1')));
      empSteps.step(1 + f * 5.6);
    }
    if (t >= at('gluc') && t <= end('gluc') + 0.3) {
      gRows.forEach((rg, i) => op(rg, P(t, at('gluc') + 0.2 + i * 0.45, 0.35)));
      op(gRes, P(t, mid('gluc', 0.45), 0.45));
    }
    if (t >= at('std') && t <= end('std') + 0.3) {
      const pFill = P(t, at('std') + 0.4, 2.8, easeOut);
      vFlask.set(lerp(0.18, 0.72, pFill));
    }
    if (t >= at('dil')) {
      dilArr.set(P(t, at('dil') + 0.3, 0.6, easeOut));
      b2.set(lerp(0.35, 0.85, P(t, at('dil') + 0.5, 1.4, easeOut)));
    }
  };
});
