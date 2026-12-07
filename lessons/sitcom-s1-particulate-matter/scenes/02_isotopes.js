/* Scene 2: S1.2 Nuclear atom, isotopes & mass spectrometry [HL].
   Subatomic particle table, A_Z X^q ion decoder (Al³⁺ & S²⁻), Isotopes compare panel,
   Ar & HL mass spec pipeline, SHOWPIECE Animated Mass Spectrometer & Boron Spectrum (Ar = 10.80),
   Arbitrary peak-height trap, Reverse-Ar Chlorine steps (77.5%), and HL Cl₂ 9:6:1 peaks. */
scene('isotopes', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Subatomic Particle Table ('sub1')
  const subG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, subG);
  T(subG, 0, -148, 'SUBATOMIC PARTICLES — NUCLEAR ATOM (S1.2)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = [-235, -70, 75, 225];
  ['PARTICLE', 'REL. MASS', 'CHARGE', 'LOCATION'].forEach((h, i) =>
    T(subG, cols[i], -100, h, { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' }));
  E('line', { x1: -318, y1: -84, x2: 318, y2: -84, stroke: '#475569', 'stroke-width': 2 }, subG);
  [
    ['Proton (p⁺)', '1', '+1', 'Nucleus', '#56D69B', -34],
    ['Neutron (n⁰)', '1', '0', 'Nucleus', '#38BDF8', 40],
    ['Electron (e⁻)', '1 / 1836', '−1', 'Energy levels', '#F5B731', 114],
  ].forEach(([name, m, chg, loc, col, y]) => {
    E('rect', { x: -318, y: y - 32, width: 636, height: 58, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2 }, subG);
    T(subG, cols[0], y + 6, name, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(subG, cols[1], y + 6, m, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(subG, cols[2], y + 6, chg, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(subG, cols[3], y + 6, loc, { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  // 2. Nuclear Symbol Decoder ('nuc1')
  const nucG = G(d.fg);
  E('rect', { x: -345, y: -205, width: 690, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, nucG);
  T(nucG, 0, -158, 'NUCLEAR NOTATION & ION ELECTRON COUNT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Big symbol A_Z X^q on left
  E('rect', { x: -315, y: -120, width: 220, height: 158, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, nucG);
  T(nucG, -264, -64, 'A', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nucG, -264, -12, 'Z', { size: 38, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nucG, -196, -24, 'X', { size: 84, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(nucG, -142, -68, 'q', { size: 36, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  // Rules box on right
  E('rect', { x: -75, y: -120, width: 390, height: 158, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#64748B', 'stroke-width': 2.5 }, nucG);
  T(nucG, -52, -78, 'Protons   =  Z  (element ID)', { size: 22, weight: 800, fill: '#56D69B' });
  T(nucG, -52, -32, 'Neutrons  =  A − Z', { size: 22, weight: 800, fill: '#FFE45C' });
  T(nucG, -52, 14, 'Electrons =  Z − q', { size: 22, weight: 800, fill: '#F06A8A' });
  // Two worked ion badges
  E('rect', { x: -315, y: 66, width: 302, height: 108, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 2.5 }, nucG);
  T(nucG, -164, 106, 'Cation  Al³⁺  (Z = 13)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nucG, -164, 148, 'e⁻ = 13 − 3 = 10', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 13, y: 66, width: 302, height: 108, rx: 14, fill: 'rgba(131,24,67,0.45)', stroke: '#F06A8A', 'stroke-width': 2.5 }, nucG);
  T(nucG, 164, 106, 'Anion  S²⁻  (Z = 16)', { size: 22, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(nucG, 164, 148, 'e⁻ = 16 − (−2) = 18', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 3. Isotopes Comparison ('iso1')
  const cIso = ibchmCompare(d.fg,
    { title: 'CHEMICAL PROPERTIES', col: '#56D69B', body: '**IDENTICAL!**\nSame proton number **Z** → same **electron configuration**.\nReactions run on valence electrons!' },
    { title: 'PHYSICAL PROPERTIES', col: '#F5B731', body: '**DIFFER SLIGHTLY**\nExtra neutrons add mass:\n• **Density**\n• **m.p. & b.p.**\n• **Rate of diffusion**' },
    { w: 710 });

  // 4. Relative Atomic Mass & HL Mass Spec Pipeline ('ar1')
  const cAr = ibchmCard(d.fg,
    '**Relative Atomic Mass (A_r):** weighted average mass of natural isotopes relative to **1/12 of ¹²C** (NO units).\n**[HL] Mass Spectrometer:** Vaporize → Ionize to **X⁺(g)** → Separate by **m/z** → Detect relative abundance peaks!',
    { w: 710, size: 24, tab: 'A_r & MASS SPEC [HL]', tabCol: '#0F766E', stroke: IBCHM.teal, boldFill: '#FFE45C' });

  // 5. SHOWPIECE: Animated Mass Spectrometer + Boron Spectrum ('boron')
  const msG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, msG);
  T(msG, 0, -188, 'MASS SPECTRUM OF BORON — WEIGHTED A_r = 10.80', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: curved magnet deflection ion paths (B-10 bends sharper than heavier B-11!)
  E('rect', { x: -328, y: -152, width: 236, height: 246, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#475569', 'stroke-width': 2 }, msG);
  T(msG, -210, -124, 'MAGNETIC SEPARATION', { size: 15.5, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  E('circle', { cx: -282, cy: 52, r: 22, fill: '#334155', stroke: '#F5B731', 'stroke-width': 3 }, msG);
  T(msG, -282, 58, 'X⁺', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const beam10 = E('path', { d: 'M-262,42 Q-210,-68 -108,-76', fill: 'none', stroke: '#2DD4BF', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1' }, msG);
  const beam11 = E('path', { d: 'M-260,50 Q-185,-12 -108,8', fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, pathLength: 1, 'stroke-dasharray': '1 1' }, msG);
  T(msG, -172, -88, '¹⁰B⁺ (lighter)', { size: 15, weight: 800, fill: '#2DD4BF' });
  T(msG, -172, 36, '¹¹B⁺ (heavier)', { size: 15, weight: 800, fill: '#38BDF8' });

  // Right: live rising mass spectrum bars
  E('line', { x1: -26, y1: 92, x2: 318, y2: 92, stroke: '#94A3B8', 'stroke-width': 3 }, msG);
  E('line', { x1: -26, y1: 92, x2: -26, y2: -138, stroke: '#94A3B8', 'stroke-width': 3 }, msG);
  T(msG, -36, -128, '100%', { size: 14.5, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(msG, -36, -18, '50%', { size: 14.5, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(msG, 146, 126, 'Mass-to-charge ratio (m/z)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const bar10 = E('rect', { x: 46, y: 92, width: 42, height: 0, rx: 5, fill: '#2DD4BF', stroke: '#99F6E4', 'stroke-width': 2 }, msG);
  const bar11 = E('rect', { x: 218, y: 92, width: 42, height: 0, rx: 5, fill: '#38BDF8', stroke: '#BAE6FD', 'stroke-width': 2 }, msG);
  T(msG, 67, 110, '10', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(msG, 239, 110, '11', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const lbl10 = T(msG, 67, 38, '19.9%', { size: 18, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  const lbl11 = T(msG, 239, -96, '80.1%', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Weighted average needle at 10.80 -> x = 67 + 0.80 * (239 - 67) = 204.6
  const arPin = G(msG);
  E('polygon', { points: '0,0 -8,14 8,14', fill: '#FF6B6B' }, arPin);
  T(arPin, -10, -14, 'A_r = 10.80', { size: 17.5, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  tr(arPin, 67, 92);

  // Bottom calculation bar
  E('rect', { x: -328, y: 142, width: 656, height: 72, rx: 14, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 3 }, msG);
  T(msG, 0, 173, 'A_r = (10 × 19.9  +  11 × 80.1) ÷ 100  =  (199.0 + 881.1) ÷ 100', { size: 18.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(msG, 0, 203, '=  1080.1 ÷ 100  =  10.80   (2 d.p., dimensionless!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 6. Arbitrary Peak-Height Trap ('peaks')
  const cPeaks = ibchmCard(d.fg,
    '**ARBITRARY PEAK HEIGHTS TRAP!**\nIf peaks do NOT sum to 100 (e.g. relative heights **30** and **10**):\n**A_r = (m₁×30 + m₂×10) ÷ (30 + 10)**\nAlways divide by the **SUM OF PEAK HEIGHTS (40)**, NEVER 100!',
    { w: 700, size: 24, tab: 'DENOMINATOR TRAP', tabCol: '#B91C1C', stroke: IBCHM.bad, boldFill: '#FFE45C' });

  // 7. Reverse Ar Chlorine Steps ('clrev')
  const clSteps = ibchmSteps(d.fg, 'REVERSE A_r — CHLORINE (A_r = 35.45)', [
    ['LET x', 'Fractional abundance of ³⁵Cl = **x**,  ³⁷Cl = **1 − x**'],
    ['SET UP', '35x  +  37(1 − x)  =  35.45'],
    ['SIMPLIFY', '37 − 2x = 35.45   →   2x = 1.55'],
    ['ANSWER', 'x = 0.775  →  **77.5% ³⁵Cl**  &  **22.5% ³⁷Cl** (~3:1)'],
  ], { w: 720, stroke: IBCHM.accent });

  // 8. HL Cl₂ Molecular Mass Spectrum 9 : 6 : 1 ('cl2hl')
  const cl2G = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, cl2G);
  T(cl2G, 0, -176, '[HL] MASS SPECTRUM OF Cl₂ GAS — 9 : 6 : 1 RATIO', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -305, y1: 112, x2: 315, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, cl2G);
  E('line', { x1: -305, y1: 112, x2: -305, y2: -125, stroke: '#94A3B8', 'stroke-width': 3 }, cl2G);
  // Peaks: atoms 35, 37 and molecules 70 (9), 72 (6), 74 (1)
  const clPeaks = [
    [-245, 92, '35', '³⁵Cl⁺', '#94A3B8', '3'],
    [-175, 32, '37', '³⁷Cl⁺', '#64748B', '1'],
    [25, 200, '70', '³⁵Cl–³⁵Cl', '#38BDF8', '9'],
    [145, 134, '72', '35–37 & 37–35', '#FFE45C', '6'],
    [260, 26, '74', '³⁷Cl–³⁷Cl', '#A78BFA', '1'],
  ];
  const clBars = clPeaks.map(([x, h, mz, lbl, col, ratio]) => {
    const r = E('rect', { x: x - 20, y: 112, width: 40, height: 0, rx: 5, fill: col }, cl2G);
    T(cl2G, x, 136, mz, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    const rl = T(cl2G, x, 112 - h - 14, ratio, { size: 22, weight: 800, anchor: 'middle', fill: col });
    if (mz === '70' || mz === '72' || mz === '74') {
      T(cl2G, x, 162, lbl, { size: 14.5, weight: 700, anchor: 'middle', fill: col, font: FB });
    }
    return { r, h, rl };
  });
  T(cl2G, -210, 162, 'Atomic ions', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const cl2Note = chip(cl2G, 'Peak 72 is DOUBLED: BOTH ³⁵Cl–³⁷Cl AND ³⁷Cl–³⁵Cl give mass 72!', { size: 18, fill: '#3B0764', stroke: '#A78BFA', sw: 2.5, color: '#FFE45C' });
  tr(cl2Note, 0, 198);

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('nuc1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('iso1') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('ar1') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('boron') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('peaks') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('clrev') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cl2hl') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(subG, at('sub1') + 0.05, end('sub1') + 0.2, 780, 380);
  d.pop(nucG, at('nuc1') + 0.05, end('nuc1') + 0.2, 780, 380);
  d.pop(cIso, at('iso1') + 0.05, end('iso1') + 0.2, 785, 380);
  d.pop(cAr, at('ar1') + 0.05, end('ar1') + 0.2, 780, 380);
  d.pop(msG, at('boron') + 0.05, end('boron') + 0.2, 780, 385);
  d.pop(cPeaks, at('peaks') + 0.05, end('peaks') + 0.2, 785, 380);
  d.pop(clSteps, at('clrev') + 0.05, end('clrev') + 0.2, 780, 385);
  d.pop(cl2G, at('cl2hl') + 0.05, end('cl2hl') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('boron') && t <= end('boron') + 0.3) {
      const pBeam = P(t, at('boron') + 0.1, 1.0, easeOut);
      attr(beam10, 'stroke-dashoffset', (1 - pBeam).toFixed(4));
      attr(beam11, 'stroke-dashoffset', (1 - pBeam).toFixed(4));
      const pBar = P(t, at('boron') + 0.7, 1.1, easeOut);
      const h10 = 44 * pBar, h11 = 176 * pBar;
      attr(bar10, 'y', 92 - h10); attr(bar10, 'height', h10);
      attr(bar11, 'y', 92 - h11); attr(bar11, 'height', h11);
      op(lbl10, P(t, at('boron') + 1.1, 0.35));
      op(lbl11, P(t, at('boron') + 1.1, 0.35));
      const pPin = P(t, at('boron') + 1.6, 1.0, easeOut);
      tr(arPin, lerp(67, 204.6, pPin), 92);
      op(arPin, pPin > 0.02 ? 1 : 0);
    }
    if (t >= at('clrev') && t <= end('clrev') + 0.3) {
      const f = clamp((t - at('clrev')) / Math.max(1, end('clrev') - at('clrev')));
      clSteps.step(1 + f * 4.5);
    }
    if (t >= at('cl2hl')) {
      const p = P(t, at('cl2hl') + 0.2, 1.2, easeOut);
      clBars.forEach(({ r, h, rl }) => {
        const hh = h * p;
        attr(r, 'y', 112 - hh);
        attr(r, 'height', hh);
        op(rl, P(t, at('cl2hl') + 0.9, 0.35));
      });
    }
  };
});
