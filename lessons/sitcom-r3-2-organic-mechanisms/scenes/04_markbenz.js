/* Scene 4: R3.4 [HL] Markovnikov's Rule & Electrophilic Aromatic Substitution (Benzene Nitration).
   Propene + HBr split board, SHOWPIECE 1: Animated +I Carbocation Stability Ladder (3° > 2° > 1° > CH₃⁺),
   Worked 2-methylbut-2-ene + HCl duel, Benzene aromaticity ring (~150 kJ mol⁻¹),
   Nitronium NO₂⁺ generation (HNO₃ as Brønsted–Lowry base!), SHOWPIECE 2: Animated Benzene Nitration
   with Broken Arenium Horseshoe & Rearomatization, and 50 °C temperature / azo-dye card. */
scene('markbenz', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('stage', ibchmStageBg(d.bg));
  d.add('room', ibchmRoom(d.bg));
  d.who('dr_siva'); d.who('orbital'); d.who('aaron'); d.who('enthalpy'); d.who('mech');

  // 1. Markovnikov's Rule on Propene + HBr ('markrule')
  const mkG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, mkG);
  T(mkG, 0, -172, "MARKOVNIKOV'S RULE: PROPENE + HBr  [HL]", { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mkG, 0, -134, 'CH₃ − CH = CH₂   +   H−Br', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mkG, 0, -100, '(C-2 has 1 H  ·  C-1 has 2 H — "the hydrogen-rich get richer!")', { size: 16.5, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });

  E('rect', { x: -328, y: -74, width: 318, height: 172, rx: 14, fill: 'rgba(20,184,166,0.2)', stroke: '#56D69B', 'stroke-width': 3 }, mkG);
  T(mkG, -169, -40, '✓  MAJOR PRODUCT', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mkG, -169, 4, 'CH₃ − CH(Br) − CH₃', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mkG, -169, 44, '2-bromopropane', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mkG, -169, 76, 'H adds to C-1 (2° carbocation)', { size: 15, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });

  E('rect', { x: 10, y: -74, width: 318, height: 172, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FCA5A5', 'stroke-width': 2.2 }, mkG);
  T(mkG, 169, -40, 'MINOR PRODUCT', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(mkG, 169, 4, 'CH₃ − CH₂ − CH₂Br', { size: 22, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(mkG, 169, 44, '1-bromopropane', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(mkG, 169, 76, 'H adds to C-2 (1° carbocation)', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const mkRule = chip(mkG, 'H of H−X bonds preferentially to the C=C carbon with MORE H atoms!', { size: 17, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', sw: 2.2, color: '#FFE45C' });
  tr(mkRule, 0, 152);

  // 2. SHOWPIECE 1: +I Inductive Effect & Carbocation Stability Ladder ('carbostab')
  const cbG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, cbG);
  T(cbG, 0, -180, 'CARBOCATION STABILITY: +I INDUCTIVE EFFECT [HL]', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cbG, 0, -146, 'Alkyl groups donate e⁻ density through σ bonds (+I), dispersing the positive charge!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const ions = [
    [-246, '3° TERTIARY', 'R₃C⁺', '3 +I groups', 'MOST STABLE', '#56D69B', 3],
    [-82, '2° SECONDARY', 'R₂CH⁺', '2 +I groups', 'MODERATE', '#38BDF8', 2],
    [82, '1° PRIMARY', 'RCH₂⁺', '1 +I group', 'UNSTABLE', '#F5B731', 1],
    [246, 'METHYL', 'CH₃⁺', '0 +I groups', 'LEAST STABLE', '#FF6B6B', 0],
  ];
  const cbCards = [];
  ions.forEach(([cx, lbl, form, grp, tag, col, nI], i) => {
    const cg = G(cbG);
    E('rect', { x: cx - 74, y: -116, width: 148, height: 212, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, cg);
    T(cg, cx, -84, lbl, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(cg, cx, -36, form, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    // Mini +I donor arrows pointing inward
    for (let k = 0; k < nI; k++) {
      const oy = 0 + k * 20;
      T(cg, cx, oy + 4, 'R  →  C⁺', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    }
    if (nI === 0) T(cg, cx, 18, '(no alkyl donors)', { size: 13, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
    T(cg, cx, 66, grp, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(cg, cx, 88, tag, { size: 13.5, weight: 800, anchor: 'middle', fill: col, font: FB });
    if (i < 3) T(cbG, cx + 82, -14, '>', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    cbCards.push(cg);
  });

  E('rect', { x: -326, y: 112, width: 652, height: 84, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#C4B5FD', 'stroke-width': 2.2 }, cbG);
  T(cbG, 0, 146, 'UNIFYING HL LAW:  3° > 2° > 1° > CH₃⁺', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cbG, 0, 178, 'Drives BOTH SN1 rate preference AND Markovnikov major products (lower E_a)!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Worked 2-Methylbut-2-ene + HCl ('markwork')
  const mwG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, mwG);
  T(mwG, 0, -172, 'WORKED: 2-METHYLBUT-2-ENE  +  HCl  [HL]', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mwG, 0, -134, '(CH₃)₂C = CH − CH₃   +   HCl     (C-2: 0 H  ·  C-3: 1 H)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  E('rect', { x: -328, y: -102, width: 656, height: 110, rx: 14, fill: 'rgba(20,184,166,0.18)', stroke: '#56D69B', 'stroke-width': 2.8 }, mwG);
  T(mwG, -308, -68, '✓  PATHWAY A  (H⁺ adds to C-3 — the H-rich carbon):', { size: 17, weight: 800, fill: '#56D69B' });
  T(mwG, -308, -32, '(CH₃)₂C⁺ − CH₂CH₃   →   3° TERTIARY CARBOCATION  (three +I alkyl groups!)', { size: 16.5, weight: 800, fill: '#FFFFFF', font: FB });
  T(mwG, -308, -4, 'Lower E_a dominates → Cl⁻ attacks C-2 → MAJOR: 2-chloro-2-methylbutane!', { size: 16, weight: 800, fill: '#FFE45C', font: FB });

  E('rect', { x: -328, y: 26, width: 656, height: 86, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2 }, mwG);
  T(mwG, -308, 60, 'PATHWAY B  (H⁺ adds to C-2):', { size: 17, weight: 800, fill: '#FCA5A5' });
  T(mwG, -308, 92, '(CH₃)₂CH − C⁺HCH₃   →   less stable 2° carbocation (only two +I groups) → minor!', { size: 16, weight: 700, fill: '#CBD5E1', font: FB });

  const mwAns = chip(mwG, 'MAJOR PRODUCT:  2-CHLORO-2-METHYLBUTANE', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(mwAns, 0, 156);

  // 4. Benzene Delocalized Stability ('aromatic')
  const arG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, arG);
  T(arG, 0, -172, 'WHY BENZENE SUBSTITUTES INSTEAD OF ADDING [HL]', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Draw benzene hexagon + glowing delocalized ring on left
  const hexG = G(arG); tr(hexG, -195, -16);
  const hpts = [];
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3; hpts.push([Math.cos(a) * 86, Math.sin(a) * 86]); }
  E('path', { d: 'M' + hpts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L') + ' Z', fill: 'rgba(167,139,250,0.14)', stroke: '#FFFFFF', 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, hexG);
  const piRing = E('circle', { cx: 0, cy: 0, r: 52, fill: 'none', stroke: '#A78BFA', 'stroke-width': 5, 'stroke-dasharray': '12,6' }, hexG);
  T(hexG, 0, 8, '6 π e⁻', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(arG, -195, 114, 'C₆H₆ · ~150 kJ mol⁻¹', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(arG, -195, 140, 'resonance stabilization', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right decision boxes
  E('rect', { x: -55, y: -120, width: 380, height: 112, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, arG);
  T(arG, 135, -86, '✗  ADDITION (DISFAVOURED)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(arG, 135, -48, 'Permanently destroys the delocalized\naromatic ring (loses ~150 kJ mol⁻¹)!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 23 });

  E('rect', { x: -55, y: 12, width: 380, height: 124, rx: 14, fill: 'rgba(20,184,166,0.18)', stroke: '#56D69B', 'stroke-width': 2.8 }, arG);
  T(arG, 135, 48, '✓  ELECTROPHILIC SUBSTITUTION', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(arG, 135, 84, 'Loses H⁺ in Step 2 to RESTORE\nfull aromatic delocalization!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });

  // 5. Nitronium Electrophile Generation ('nitronium')
  const nitG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.rose, 'stroke-width': 4 }, nitG);
  T(nitG, 0, -172, 'GENERATING THE NITRONIUM ELECTROPHILE (NO₂⁺) [HL]', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const nitCond = chip(nitG, 'Reagents & Conditions:  conc. HNO₃  +  conc. H₂SO₄  at  50 °C', { size: 18.5, fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(nitCond, 0, -112);

  E('rect', { x: -326, y: -62, width: 652, height: 118, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, nitG);
  T(nitG, 0, -20, 'HNO₃  +  H₂SO₄   →   NO₂⁺  +  HSO₄⁻  +  H₂O', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nitG, 0, 22, '(or:  HNO₃ + 2 H₂SO₄  ⇌  NO₂⁺ + H₃O⁺ + 2 HSO₄⁻)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -326, y: 78, width: 652, height: 106, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2.8 }, nitG);
  T(nitG, 0, 114, 'CLASSIC IB EXAMINER TRAP — WHO IS THE BASE?', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(nitG, 0, 150, 'Conc. H₂SO₄ is stronger & protonates HNO₃  →  HNO₃ acts as a BASE!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 6. SHOWPIECE 2: Animated 2-Step Benzene Nitration Mechanism ('benzmech')
  const bmG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, bmG);
  T(bmG, 0, -180, 'BENZENE NITRATION: 2-STEP MECHANISM [HL]', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeHex = (parent, cx, cy, r) => {
    const pts = [];
    for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    E('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L') + ' Z', fill: 'rgba(255,255,255,0.05)', stroke: '#FFFFFF', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, parent);
    return pts;
  };

  // Left: Benzene + NO2+
  makeHex(bmG, -254, -16, 48);
  E('circle', { cx: -254, cy: -16, r: 28, fill: 'none', stroke: '#A78BFA', 'stroke-width': 3.5 }, bmG);
  T(bmG, -174, -74, 'NO₂⁺', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bmA1 = arrow(bmG, -232, -38, -188, -62, { color: '#2DD4BF', width: 4, bend: -20 });
  T(bmG, -248, 68, 'Step 1: Slow (RDS)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  T(bmG, -138, -10, '→', { size: 28, weight: 800, anchor: 'middle', fill: '#94A3B8' });

  // Center: Arenium ion with BROKEN HORSESHOE open toward top-right C (vertex 1 at angle -30 deg)!
  const arPts = makeHex(bmG, -34, -16, 50);
  E('line', { x1: arPts[1][0], y1: arPts[1][1], x2: arPts[1][0] + 22, y2: arPts[1][1] - 26, stroke: '#FFE45C', 'stroke-width': 3.5 }, bmG);
  T(bmG, arPts[1][0] + 40, arPts[1][1] - 30, 'NO₂', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: arPts[1][0], y1: arPts[1][1], x2: arPts[1][0] + 30, y2: arPts[1][1] + 2, stroke: '#56D69B', 'stroke-width': 3.5 }, bmG);
  T(bmG, arPts[1][0] + 44, arPts[1][1] + 9, 'H', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Broken horseshoe arc spanning 5 carbons (gap centered on vertex 1 at -30 deg: arc from +0.05 rad clockwise to -1.10 rad)
  const hsPath = E('path', {
    d: `M${(-34 + Math.cos(0.05) * 30).toFixed(1)},${(-16 + Math.sin(0.05) * 30).toFixed(1)} A30,30 0 1 1 ${(-34 + Math.cos(-1.10) * 30).toFixed(1)},${(-16 + Math.sin(-1.10) * 30).toFixed(1)}`,
    fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4.5, 'stroke-linecap': 'round'
  }, bmG);
  T(bmG, -34, -8, '+', { size: 23, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  // Step 2 arrow returning C-H bond into ring!
  const bmA2 = arrow(bmG, arPts[1][0] + 16, arPts[1][1] + 2, -12, -22, { color: '#56D69B', width: 4, bend: 24 });
  T(bmG, -22, 68, 'Arenium ion (horseshoe!)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  T(bmG, 108, -10, '→', { size: 28, weight: 800, anchor: 'middle', fill: '#94A3B8' });

  // Right: Nitrobenzene + H+
  const prPts = makeHex(bmG, 206, -16, 48);
  E('circle', { cx: 206, cy: -16, r: 28, fill: 'none', stroke: '#56D69B', 'stroke-width': 3.8 }, bmG);
  E('line', { x1: prPts[1][0], y1: prPts[1][1], x2: prPts[1][0] + 20, y2: prPts[1][1] - 24, stroke: '#FFE45C', 'stroke-width': 3.5 }, bmG);
  T(bmG, prPts[1][0] + 38, prPts[1][1] - 28, 'NO₂', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bmG, 294, -10, '+ H⁺', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(bmG, 224, 68, 'Nitrobenzene + H⁺ (fast)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Examiner horseshoe checklist
  E('rect', { x: -326, y: 102, width: 652, height: 92, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.2 }, bmG);
  T(bmG, 0, 136, 'HORSESHOE RULE: open gap MUST face the sp³ carbon bonded to H and NO₂!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(bmG, 0, 168, 'Expelled H⁺ rejoins HSO₄⁻ to regenerate the H₂SO₄ catalyst!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 7. 50 °C Temperature Control & Azo Dyes ('benztemp')
  const btG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, btG);
  T(btG, 0, -172, 'TEMPERATURE CONTROL (50 °C) & INDUSTRIAL IMPACT [HL]', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const th50 = thermometer(btG, 145, '#F59E0B'); tr(th50, -245, 42);
  E('rect', { x: -175, y: -118, width: 500, height: 146, rx: 14, fill: 'rgba(245,158,11,0.14)', stroke: '#F59E0B', 'stroke-width': 2.5 }, btG);
  T(btG, 75, -82, 'HOLD STRICTLY AT  50 °C!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(btG, 75, -42, '• At 50 °C: clean mono-substitution → nitrobenzene (C₆H₅NO₂)\n• Above 50 °C: further nitration → 1,3-dinitrobenzene!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 28 });

  E('rect', { x: -326, y: 66, width: 652, height: 118, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, btG);
  T(btG, 0, 102, 'AROMATIC INDUSTRIAL GATEWAY', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(btG, 0, 138, 'Benzene → Nitrobenzene → Phenylamine (aniline)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(btG, 0, 168, 'Produces sulfonamide drugs, polyurethane foams, and vivid azo textile dyes!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('carbostab') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('markwork') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('aromatic') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('nitronium') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('benzmech') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('benztemp') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(mkG, at('markrule') + 0.05, end('markrule') + 0.2, 780, 385);
  d.pop(cbG, at('carbostab') + 0.05, end('carbostab') + 0.2, 785, 385);
  d.pop(mwG, at('markwork') + 0.05, end('markwork') + 0.2, 780, 385);
  d.pop(arG, at('aromatic') + 0.05, end('aromatic') + 0.2, 780, 385);
  d.pop(nitG, at('nitronium') + 0.05, end('nitronium') + 0.2, 780, 385);
  d.pop(bmG, at('benzmech') + 0.05, end('benzmech') + 0.2, 785, 385);
  d.pop(btG, at('benztemp') + 0.05, end('benztemp') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('carbostab') && t <= end('carbostab') + 0.3) {
      cbCards.forEach((cg, i) => op(cg, P(t, at('carbostab') + 0.25 + i * 0.45, 0.4, pop)));
    }
    if (t >= at('aromatic') && t <= end('aromatic') + 0.3) {
      tr(piRing, 0, 0, 1, (t * 28) % 360);
    }
    if (t >= at('benzmech') && t <= end('benzmech') + 0.3) {
      bmA1.set(P(t, at('benzmech') + 0.4, 0.85, easeOut));
      op(hsPath, 0.55 + 0.45 * wave(t, 1.3));
      bmA2.set(P(t, at('benzmech') + 3.2, 0.9, easeOut));
    }
    if (t >= at('benztemp') && t <= end('benztemp') + 0.3) {
      th50.set(lerp(0.25, 0.62, P(t, at('benztemp') + 0.2, 1.0, easeOut)));
    }
  };
});
