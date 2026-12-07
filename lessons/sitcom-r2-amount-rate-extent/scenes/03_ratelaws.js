/* Scene 3: R2.2 Rate equations & mechanisms [HL].
   Rate equation & k rules, Units of k matrix (0th–3rd order), SHOWPIECE Dual Order-Signature
   Graphs ([A] vs t with constant t1/2 brackets + rate vs [A]), Worked Initial-Rate Table
   (2NO + O2 -> 2NO2, k = 7.1), Intermediate vs Catalyst comparison, Case 1 Slow Step 1 RDS
   (2NO2 + F2), and Case 2 Fast Pre-Equilibrium + Slow Step 2 (2NO <=> N2O2). */
scene('ratelaws', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Rate Equation Anatomy ('law1')
  const lawG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, lawG);
  T(lawG, 0, -162, 'EXPERIMENTAL RATE EQUATIONS  [HL]', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -245, y: -124, width: 490, height: 84, rx: 16, fill: 'rgba(167,139,250,0.2)', stroke: '#A78BFA', 'stroke-width': 3.5 }, lawG);
  T(lawG, 0, -70, 'rate = k [A]ᵐ [B]ⁿ', { size: 40, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const lw1 = G(lawG);
  E('rect', { x: -318, y: -16, width: 304, height: 142, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.8 }, lw1);
  T(lw1, -166, 18, 'ORDERS m, n  (p = m + n)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(lw1, -166, 52, 'Strictly EXPERIMENTAL!\nNEVER read from overall\nbalanced coefficients!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const lw2 = G(lawG);
  E('rect', { x: 14, y: -16, width: 304, height: 142, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 2.8 }, lw2);
  T(lw2, 166, 18, 'RATE CONSTANT  k', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lw2, 166, 52, 'Independent of [conc]!\nChanges ONLY with\nTemperature or Catalyst!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const lwFoot = chip(lawG, 'Concentration boosts RATE — never the rate constant k!', { size: 18, fill: '#1E293B', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(lwFoot, 0, 166);

  // 2. Units of k Matrix ('kunit')
  const kuSteps = ibchmSteps(d.fg, 'UNITS OF k  [HL]  ·  mol^(1−p) dm^(3p−3) s⁻¹', [
    ['p = 0 (0th)', '**mol dm⁻³ s⁻¹**   (rate = k)'],
    ['p = 1 (1st)', '**s⁻¹**   (rate = k[A])'],
    ['p = 2 (2nd)', '**dm³ mol⁻¹ s⁻¹**   (rate = k[A]² or k[A][B])'],
    ['p = 3 (3rd)', '**dm⁶ mol⁻² s⁻¹**   (rate = k[A]²[B])'],
  ], { w: 720, stroke: IBCHM.gold });

  // 3. SHOWPIECE: Side-by-Side Order-Signature Graphs ('graphs')
  const grG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, grG);
  T(grG, 0, -186, 'ORDER SIGNATURES [HL]: [A] vs t   &   rate vs [A]', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // LEFT GRAPH: [A] vs t (origin -305, 118; width 260, height 230)
  T(grG, -175, -146, '[A] vs t  (Half-Life Test)', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  E('line', { x1: -305, y1: 118, x2: -32, y2: 118, stroke: '#94A3B8', 'stroke-width': 3 }, grG);
  E('line', { x1: -305, y1: 118, x2: -305, y2: -126, stroke: '#94A3B8', 'stroke-width': 3 }, grG);
  T(grG, -170, 144, 'Time, t', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(grG, -326, -8, '[A]', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  const c0 = E('path', { d: 'M-305,-106 L-75,118', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, grG);
  const c1 = E('path', { d: 'M-305,-106 Q-225,52 -45,104', fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, grG);
  const c2 = E('path', { d: 'M-305,-106 Q-268,86 -45,112', fill: 'none', stroke: '#EF4444', 'stroke-width': 4, 'stroke-dasharray': '7 4', pathLength: 1, 'stroke-dashoffset': 0 }, grG);
  T(grG, -172, -56, '0th (straight)', { size: 14, weight: 800, fill: '#38BDF8' });
  T(grG, -162, 22, '1st (const t₁/₂)', { size: 14, weight: 800, fill: '#56D69B' });
  T(grG, -182, 92, '2nd (t₁/₂ doubles)', { size: 13.5, weight: 800, fill: '#FCA5A5' });

  // Divider
  E('line', { x1: 0, y1: -146, x2: 0, y2: 148, stroke: '#334155', 'stroke-width': 2.5 }, grG);

  // RIGHT GRAPH: rate vs [A] (origin 52, 118; width 260, height 230)
  T(grG, 182, -146, 'rate vs [A]  (Direct Shape)', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  E('line', { x1: 52, y1: 118, x2: 320, y2: 118, stroke: '#94A3B8', 'stroke-width': 3 }, grG);
  E('line', { x1: 52, y1: 118, x2: 52, y2: -126, stroke: '#94A3B8', 'stroke-width': 3 }, grG);
  T(grG, 186, 144, '[A] / mol dm⁻³', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(grG, 28, -8, 'rate', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  const r0 = E('path', { d: 'M52,44 L305,44', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, grG);
  const r1 = E('path', { d: 'M52,118 L305,-78', fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, grG);
  const r2 = E('path', { d: 'M52,118 Q182,112 270,-110', fill: 'none', stroke: '#EF4444', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, grG);

  T(grG, 108, 32, '0th (flat)', { size: 14, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(grG, 266, -12, '1st (linear)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(grG, 186, -98, '2nd (parabola)', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const grFoot = chip(grG, 'Constant half-life (t₁/₂ = ln 2 / k) is the unmistakable 1st-order fingerprint!', { size: 16.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(grFoot, 0, 192);

  // 4. Worked Initial-Rate Table ('table')
  const tbG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, tbG);
  T(tbG, 0, -178, 'WORKED INITIAL RATES [HL]: 2NO(g) + O₂(g) → 2NO₂(g)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Clean 4-col table
  E('rect', { x: -322, y: -146, width: 644, height: 40, rx: 8, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, tbG);
  T(tbG, -275, -120, 'Trial', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tbG, -148, -120, '[NO] / M', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(tbG, 0, -120, '[O₂] / M', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tbG, 195, -120, 'Initial rate / M s⁻¹', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  [['1', '0.010', '0.010', '7.1 × 10⁻⁶', -86],
   ['2', '0.020', '0.010', '2.84 × 10⁻⁵', -44],
   ['3', '0.020', '0.020', '5.68 × 10⁻⁵', -2]].forEach(([trN, no, o2, rt, y]) => {
    E('rect', { x: -322, y: y - 16, width: 644, height: 38, rx: 6, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 1.5 }, tbG);
    T(tbG, -275, y + 9, trN, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(tbG, -148, y + 9, no, { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
    T(tbG, 0, y + 9, o2, { size: 18, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
    T(tbG, 195, y + 9, rt, { size: 18, weight: 800, anchor: 'middle', fill: '#FECACA', font: FB });
  });

  const tbDeduce = G(tbG);
  E('rect', { x: -322, y: 36, width: 644, height: 158, rx: 14, fill: 'rgba(20,83,45,0.42)', stroke: '#56D69B', 'stroke-width': 3 }, tbDeduce);
  T(tbDeduce, -298, 68, '• Trials 1→2 ([O₂] const): [NO] ×2 ⇒ rate ×4 (2²) → **2nd order NO**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(tbDeduce, -298, 102, '• Trials 2→3 ([NO] const): [O₂] ×2 ⇒ rate ×2 (2¹) → **1st order O₂**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(tbDeduce, -298, 138, '• **rate = k[NO]²[O₂]**  (overall order 3)', { size: 19, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });
  T(tbDeduce, -298, 174, '• Trial 1: k = (7.1×10⁻⁶)/(0.010²×0.010) = **7.1 dm⁶ mol⁻² s⁻¹**', { size: 18.5, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 5. Intermediate vs Catalyst ('mech1')
  const icCmp = ibchmCompare(d.fg,
    { title: 'INTERMEDIATE [HL]', col: '#F97316', body: '• **Formed** in an early step\n• **Consumed** in a later step\n• Absent from overall equation\n• **NEVER** in final rate law!' },
    { title: 'CATALYST [HL]', col: '#56D69B', body: '• **Consumed** in an early step\n• **Regenerated** in a later step\n• Absent from overall equation\n• **CAN** appear in rate law!' },
    { w: 720 });

  // 6. Case 1 Slow Step 1 RDS ('rds1')
  const r1G = G(d.fg);
  E('rect', { x: -350, y: -205, width: 700, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, r1G);
  T(r1G, 0, -158, 'CASE 1 [HL]: SLOW STEP 1 = RATE-DETERMINING STEP', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(r1G, 0, -122, 'Overall:   2NO₂(g) + F₂(g)  →  2NO₂F(g)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  E('rect', { x: -315, y: -88, width: 630, height: 84, rx: 14, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 3 }, r1G);
  T(r1G, -290, -54, 'STEP 1 (SLOW · RDS · bimolecular):', { size: 17, weight: 800, fill: '#FCA5A5' });
  T(r1G, -290, -20, 'NO₂ + F₂  →  NO₂F + F•     ⇒   **rate = k₁[NO₂][F₂]**', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });

  E('rect', { x: -315, y: 16, width: 630, height: 78, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, r1G);
  T(r1G, -290, 48, 'STEP 2 (FAST — after bottleneck):', { size: 17, weight: 800, fill: '#7DD3FC' });
  T(r1G, -290, 78, 'NO₂ + F•  →  NO₂F    (F• = intermediate, cancels!)', { size: 18.5, weight: 700, fill: '#E2E8F0', font: FB });

  const r1Foot = chip(r1G, '2nd NO₂ reacts AFTER the bottleneck → 1st order in NO₂, NOT 2nd!', { size: 17.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(r1Foot, 0, 148);

  // 7. Case 2 Fast Pre-Equilibrium + Slow Step 2 ('rds2')
  const r2Steps = ibchmSteps(d.fg, 'CASE 2 [HL]: FAST PRE-EQUILIBRIUM + SLOW STEP 2', [
    ['STEP 1 FAST', '2NO ⇌ N₂O₂  ⇒  **[N₂O₂] = K₁[NO]²**'],
    ['STEP 2 SLOW', 'N₂O₂ + O₂ → 2NO₂  ⇒  k₂[N₂O₂][O₂]'],
    ['SUBSTITUTE', 'Eliminate N₂O₂: **rate = k₂K₁[NO]²[O₂]**'],
    ['MATCHES!', '**rate = k[NO]²[O₂]** (no 3-body crash!)'],
  ], { w: 720, stroke: IBCHM.teal });

  d.shot(0, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('kunit') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('graphs') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('table') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mech1') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('rds1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('rds2') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(lawG, at('law1') + 0.05, end('law1') + 0.2, 780, 380);
  d.pop(kuSteps, at('kunit') + 0.05, end('kunit') + 0.2, 780, 385);
  d.pop(grG, at('graphs') + 0.05, end('graphs') + 0.2, 780, 385);
  d.pop(tbG, at('table') + 0.05, end('table') + 0.2, 780, 385);
  d.pop(icCmp, at('mech1') + 0.05, end('mech1') + 0.2, 785, 380);
  d.pop(r1G, at('rds1') + 0.05, end('rds1') + 0.2, 780, 380);
  d.pop(r2Steps, at('rds2') + 0.05, end('rds2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('law1') && t <= end('law1') + 0.3) {
      op(lw1, P(t, at('law1') + 0.3, 0.45, pop));
      op(lw2, P(t, mid('law1', 0.48), 0.45, pop));
    }
    if (t >= at('kunit') && t <= end('kunit') + 0.3) {
      const f = clamp((t - at('kunit')) / Math.max(1, end('kunit') - at('kunit')));
      kuSteps.step(1 + f * 4.5);
    }
    if (t >= at('graphs') && t <= end('graphs') + 0.3) {
      const p0 = P(t, at('graphs') + 0.2, 0.9, easeOut);
      const p1 = P(t, mid('graphs', 0.28), 0.9, easeOut);
      const p2 = P(t, mid('graphs', 0.62), 0.9, easeOut);
      attr(c0, 'stroke-dashoffset', (1 - p0).toFixed(4));
      attr(r0, 'stroke-dashoffset', (1 - p0).toFixed(4));
      attr(c1, 'stroke-dashoffset', (1 - p1).toFixed(4));
      attr(r1, 'stroke-dashoffset', (1 - p1).toFixed(4));
      op(c2, p2);
      attr(r2, 'stroke-dashoffset', (1 - p2).toFixed(4));
    }
    if (t >= at('table') && t <= end('table') + 0.3) {
      op(tbDeduce, P(t, at('table') + 0.4, 0.5, pop));
    }
    if (t >= at('rds2') && t <= end('rds2') + 0.35) {
      const f = clamp((t - at('rds2')) / Math.max(1, end('rds2') - at('rds2')));
      r2Steps.step(1 + f * 4.5);
    }
  };
});
