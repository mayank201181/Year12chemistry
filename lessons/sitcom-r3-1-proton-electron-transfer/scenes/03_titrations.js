/* Scene 3: R3.1 [HL] Titration curves & indicators.
   SHOWPIECE Live Animated Titration Curve Plotter (persists cleanly across curve1 -> half1 -> eq1 -> pick1!)
   comparing 25.0 cm3 0.100 M HCl vs CH3COOH + 0.100 M NaOH, lighting Half-Equivalence pH = pKa = 4.76,
   Equivalence pH = 8.73 (> 7) + Combined Volume trap, 2x2 Four-Curves Gallery (four1),
   Indicator Theory HIn <=> H+ + In- (pK_In +/- 1, ind1), and Live Indicator Band Overlay (pick1). */
scene('titrations', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // Helper to build the reusable Titration Curve Plotter (used in curve1..eq1 and pick1)
  function makePlotter(parent, showIndicators) {
    const g = G(parent);
    E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, g);
    const titleT = T(g, 0, -180, '[HL] TITRATION CURVES: 25.0 cm³ 0.100 M ACID + 0.100 M NaOH', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    // Plot box: x = -285..115 (width 400 -> 8 px per cm3), y = 122 (pH 0) .. -137 (pH 14) -> 18.5 px per pH unit
    const px = v => -285 + v * 8;
    const py = ph => 122 - ph * 18.5;
    E('rect', { x: -285, y: -137, width: 400, height: 259, fill: '#0B1626', stroke: '#475569', 'stroke-width': 2 }, g);

    // Indicator bands (visible when showIndicators)
    const bandPh = G(g);
    E('rect', { x: -285, y: py(10.0), width: 400, height: (10.0 - 8.3) * 18.5, fill: 'rgba(236,72,153,0.28)', stroke: '#F472B6', 'stroke-width': 1.5 }, bandPh);
    T(bandPh, 108, py(8.95), 'Phenolphthalein (8.3–10.0) ✓', { size: 13.5, weight: 800, anchor: 'end', fill: '#F9A8D4' });

    const bandMo = G(g);
    E('rect', { x: -285, y: py(4.4), width: 400, height: (4.4 - 3.1) * 18.5, fill: 'rgba(249,115,22,0.28)', stroke: '#FB923C', 'stroke-width': 1.5 }, bandMo);
    T(bandMo, 108, py(3.5), 'Methyl orange (3.1–4.4) ✗', { size: 13.5, weight: 800, anchor: 'end', fill: '#FDBA74' });
    if (!showIndicators) { op(bandPh, 0); op(bandMo, 0); }

    // Reference dashed lines: pH 7, V = 12.5, V = 25.0
    E('line', { x1: -285, y1: py(7), x2: 115, y2: py(7), stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, g);
    E('line', { x1: px(25), y1: -137, x2: px(25), y2: 122, stroke: '#64748B', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, g);
    const halfLine = E('line', { x1: px(12.5), y1: -137, x2: px(12.5), y2: 122, stroke: '#A78BFA', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, g);

    // Axis ticks & labels
    [0, 7, 14].forEach(v => T(g, -294, py(v) + 5, String(v), { size: 15, weight: 700, anchor: 'end', fill: '#CBD5E1' }));
    T(g, -326, 2, 'pH', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    [[0, '#CBD5E1'], [12.5, '#C4B5FD'], [25, '#38BDF8'], [50, '#CBD5E1']].forEach(([v, col]) =>
      T(g, px(v), 144, v === 12.5 ? '12.5' : v === 25 ? '25.0' : String(v), { size: 14.5, weight: 800, anchor: 'middle', fill: col }));
    T(g, -85, 166, 'Volume of 0.100 M NaOH added (cm³)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

    // Strong acid curve (HCl): (0,1)->(12.5,1.48)->(22,2.2)->(24.5,3.0)->(25,7.0)->(25.5,11.0)->(28,11.8)->(50,12.5)
    const strongD = `M${px(0)},${py(1.0)} L${px(12.5)},${py(1.48)} L${px(22)},${py(2.2)} L${px(24.5)},${py(3.0)} L${px(25)},${py(7.0)} L${px(25.5)},${py(11.0)} L${px(28)},${py(11.8)} L${px(50)},${py(12.5)}`;
    const strongPath = E('path', { d: strongD, fill: 'none', stroke: '#94A3B8', 'stroke-width': 3.5, 'stroke-dasharray': '7 4', pathLength: 1 }, g);

    // Weak acid curve (CH3COOH, pKa=4.76): (0,2.88)->(5,4.16)->(12.5,4.76)->(20,5.36)->(24.2,6.5)->(25,8.73)->(25.8,10.8)->(30,11.9)->(50,12.5)
    const weakPts = [[0, 2.88], [4, 4.02], [12.5, 4.76], [20, 5.36], [24.2, 6.6], [25, 8.73], [25.8, 10.8], [30, 11.9], [50, 12.5]].map(([v, ph]) => [px(v), py(ph)]);
    const weakPath = E('path', { d: openPath(weakPts), fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, g);

    // Landmark dots
    const dotEqS = E('circle', { cx: px(25), cy: py(7.0), r: 6.5, fill: '#94A3B8', stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    const dotHalf = E('circle', { cx: px(12.5), cy: py(4.76), r: 8, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    const dotEqW = E('circle', { cx: px(25), cy: py(8.73), r: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);

    // Right legend box (x = 132..335, y = -132..148)
    E('rect', { x: 132, y: -132, width: 204, height: 280, rx: 14, fill: 'rgba(30,41,59,0.85)', stroke: '#475569', 'stroke-width': 2 }, g);
    const legTitle = T(g, 234, -104, 'KEY LANDMARKS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    const legS = G(g);
    E('line', { x1: 146, y1: -76, x2: 176, y2: -76, stroke: '#94A3B8', 'stroke-width': 3.5, 'stroke-dasharray': '5 3' }, legS);
    T(legS, 184, -71, 'HCl (Strong)', { size: 15, weight: 700, fill: '#E2E8F0', font: FB });
    T(legS, 146, -48, 'Jump: pH 3 → 11', { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
    T(legS, 146, -28, 'Eq: pH = 7.00', { size: 15, weight: 800, fill: '#56D69B', font: FB });

    const legH = G(g);
    E('line', { x1: 146, y1: 0, x2: 176, y2: 0, stroke: '#38BDF8', 'stroke-width': 4 }, legH);
    T(legH, 184, 5, 'CH₃COOH (Weak)', { size: 14.5, weight: 700, fill: '#7DD3FC', font: FB });
    T(legH, 146, 30, '● Half-eq (12.5 cm³):', { size: 14.5, weight: 800, fill: '#C4B5FD' });
    T(legH, 146, 52, '[HA] = [A⁻]', { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB });
    T(legH, 146, 74, 'pH = pK_a = 4.76', { size: 15.5, weight: 800, fill: '#FFE45C' });

    const legE = G(g);
    T(legE, 146, 106, '● Equivalence (25 cm³):', { size: 14.5, weight: 800, fill: '#38BDF8' });
    T(legE, 146, 128, 'pH = 8.73 (> 7!)', { size: 15.5, weight: 800, fill: '#56D69B' });

    const trapChip = chip(g, 'TRAP: Divide eq. moles by COMBINED volume (V_acid + V_base)!', { size: 16, fill: '#7F1D1D', stroke: '#EF4444', sw: 2.5, color: '#FFE45C' });
    tr(trapChip, 0, 200);
    op(trapChip, 0);

    return { g, titleT, strongPath, weakPath, halfLine, dotEqS, dotHalf, dotEqW, legS, legH, legE, trapChip, bandPh, bandMo };
  }

  const plotMain = makePlotter(d.fg, false);
  const plotInd = makePlotter(d.fg, true);
  setText(plotInd.titleT, '[HL] MATCHING INDICATORS TO THE VERTICAL JUMP');
  op(plotInd.trapChip, 0);
  // Add a clean summary chip on plotInd
  const pickChip = chip(plotInd.g, 'S+S: Both ✓ · Weak A+Strong B: Phenolphthalein ✓ · Strong A+Weak B: Methyl orange ✓', { size: 14.2, fill: '#14532D', stroke: '#56D69B', sw: 2.2, color: '#FFFFFF' });
  tr(pickChip, 0, 200);

  // 4. 2x2 Four Titration Curves Gallery ('four1')
  const fourG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, fourG);
  T(fourG, 0, -176, '[HL] THE FOUR IB TITRATION CURVES AT A GLANCE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mini = (cx, cy, title, eqTxt, indTxt, col, pathD, eqPt) => {
    const mg = G(fourG); tr(mg, cx, cy);
    E('rect', { x: -162, y: -76, width: 324, height: 152, rx: 14, fill: 'rgba(30,41,59,0.85)', stroke: col, 'stroke-width': 2.5 }, mg);
    T(mg, 0, -48, title, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    // Mini axes on left (-142..-26, y = -30..50)
    E('line', { x1: -140, y1: 50, x2: -24, y2: 50, stroke: '#94A3B8', 'stroke-width': 2 }, mg);
    E('line', { x1: -140, y1: 50, x2: -140, y2: -34, stroke: '#94A3B8', 'stroke-width': 2 }, mg);
    E('line', { x1: -140, y1: 8, x2: -24, y2: 8, stroke: '#475569', 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }, mg);
    E('path', { d: pathD, fill: 'none', stroke: col, 'stroke-width': 3.2, 'stroke-linecap': 'round' }, mg);
    if (eqPt) E('circle', { cx: eqPt[0], cy: eqPt[1], r: 4.5, fill: '#FFE45C' }, mg);
    T(mg, 66, -10, eqTxt, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(mg, 66, 22, indTxt, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return mg;
  };
  mini(-170, -56, '1. Strong A + Strong B', 'Eq = pH 7.00', 'Jump 3 → 11\nBoth work ✓', '#56D69B', 'M-138,44 L-90,40 L-82,8 L-74,-24 L-28,-30', [-82, 8]);
  mini(170, -56, '2. Weak A + Strong B', 'Eq > 7 (8.73)', 'Jump 7 → 10.5\nPhenolphthalein ✓', '#38BDF8', 'M-138,32 Q-105,22 -84,12 L-80,-8 L-74,-22 L-28,-30', [-80, -4]);
  mini(-170, 114, '3. Strong A + Weak B', 'Eq < 7 (5.28)', 'HCl + NH₃ (3→7)\nMethyl orange ✓', '#F59E0B', 'M-138,44 L-90,40 L-82,20 L-74,-4 Q-52,-12 -28,-16', [-82, 20]);
  mini(170, 114, '4. Weak A + Weak B', 'No sharp jump!', 'NO indicator works\nUse pH meter!', '#EF4444', 'M-138,30 Q-105,22 -82,8 Q-58,-6 -28,-16', null);

  // 5. Indicator Theory HIn <=> H+ + In- ('ind1')
  const indG = G(d.fg);
  E('rect', { x: -350, y: -205, width: 700, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, indG);
  T(indG, 0, -158, '[HL] HOW ACID–BASE INDICATORS WORK', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -312, y: -116, width: 624, height: 84, rx: 14, fill: 'rgba(30,41,59,0.85)', stroke: '#A78BFA', 'stroke-width': 2.8 }, indG);
  T(indG, 0, -76, 'HIn(aq)   ⇌   H⁺(aq)  +  In⁻(aq)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(indG, -155, -44, 'Colour A (acidic form)', { size: 16, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(indG, 165, -44, 'Colour B (basic form)', { size: 16, weight: 800, anchor: 'middle', fill: '#F9A8D4' });

  // Gradient transition bar
  E('rect', { x: -280, y: 2, width: 560, height: 34, rx: 17, fill: linGrad('#F97316', '#EC4899', false) }, indG);
  E('rect', { x: -110, y: -4, width: 220, height: 46, rx: 10, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, indG);
  T(indG, 0, 68, 'Visible Colour-Change Range:   pK_In ± 1   (~2 pH units)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const indRule = chip(indG, 'RULE: Entire pK_In ± 1 band MUST lie inside the steep vertical inflection!', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(indRule, 0, 140);

  d.shot(0, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('half1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('eq1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('four1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ind1') - 0.05, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('pick1') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  // plotMain persists smoothly across curve1, half1, and eq1!
  d.pop(plotMain.g, at('curve1') + 0.05, end('eq1') + 0.2, 780, 382);
  d.pop(fourG, at('four1') + 0.05, end('four1') + 0.2, 780, 382);
  d.pop(indG, at('ind1') + 0.05, end('ind1') + 0.2, 780, 380);
  d.pop(plotInd.g, at('pick1') + 0.05, end('pick1') + 0.25, 780, 382);

  return t => {
    d.upd(t);
    if (t >= at('curve1') && t <= end('eq1') + 0.3) {
      const pS = P(t, at('curve1') + 0.25, 1.8, easeOut);
      op(plotMain.strongPath, pS);
      op(plotMain.dotEqS, pS > 0.6 ? 1 : 0);
      op(plotMain.legS, pS);

      const onHalf = t >= at('half1') - 0.05;
      const pW1 = onHalf ? P(t, at('half1') + 0.2, 1.6, easeOut) : 0;
      const onEq = t >= at('eq1') - 0.05;
      const pW2 = onEq ? P(t, at('eq1') + 0.2, 1.4, easeOut) : 0;
      const wProg = onEq ? lerp(0.45, 1.0, pW2) : 0.45 * pW1;
      attr(plotMain.weakPath, 'stroke-dashoffset', (1 - wProg).toFixed(4));
      op(plotMain.weakPath, onHalf ? 1 : 0);
      op(plotMain.halfLine, pW1);
      op(plotMain.dotHalf, pW1 > 0.7 ? 1 : 0);
      op(plotMain.legH, pW1);

      op(plotMain.dotEqW, pW2 > 0.5 ? 1 : 0);
      op(plotMain.legE, pW2);
      op(plotMain.trapChip, onEq ? P(t, mid('eq1', 0.48), 0.4, pop) : 0);
    }
    if (t >= at('pick1') && t <= end('pick1') + 0.3) {
      attr(plotInd.weakPath, 'stroke-dashoffset', '0');
      op(plotInd.bandPh, P(t, at('pick1') + 0.3, 0.5, easeOut));
      op(plotInd.bandMo, P(t, mid('pick1', 0.45), 0.5, easeOut));
    }
  };
});
