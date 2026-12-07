/* Scene 4: S1.3 Convergence limit & successive ionization energies [HL].
   Planck photon energy E=hf=hc/λ, Lyman convergence limit calculation (1310 kJ mol⁻¹),
   Mandatory (g) IE₁ definition, SHOWPIECE 1: Period 2 IE₁ graph with Be→B & N→O dips + paired e⁻ repulsion,
   SHOWPIECE 2: Aluminium log₁₀(IE) successive plot (3, 8, 2 -> Group 13), and Period 3 Mg ratio table. */
scene('ionization', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy');

  // 1. Planck Photon Energy ('phot1')
  const cPhot = ibchmCard(d.fg,
    '**[HL] PLANCK PHOTON ENERGY:**\n**E  =  h f  =  h c / λ**   (energy of **ONE photon** in J)\n• **h = 6.63 × 10⁻³⁴ J s**  ·  **c = 3.00 × 10⁸ m s⁻¹**\n• Always convert wavelength **nm → m (× 10⁻⁹)** first!',
    { w: 710, size: 24, tab: 'HL PHOTON ENERGY', tabCol: '#6D28D9', stroke: IBCHM.violet, boldFill: '#FFE45C' });

  // 2. Lyman Convergence Limit Worked Steps ('limit')
  const limSteps = ibchmSteps(d.fg, '[HL] LYMAN CONVERGENCE LIMIT → IE₁ OF HYDROGEN', [
    ['SERIES', 'Only **Lyman** (n = 1 → ∞) gives IE₁ (NOT Balmer!)'],
    ['1 ATOM', 'E = hf = (6.63×10⁻³⁴)(3.29×10¹⁵) = **2.181×10⁻¹⁸ J**'],
    ['1 MOLE', '× N_A (6.02×10²³) = **1.313 × 10⁶ J mol⁻¹**'],
    ['÷ 1000', 'Convert J → kJ: **IE₁ = 1310 kJ mol⁻¹** (DB: 1312)'],
  ], { w: 720, stroke: IBCHM.gold });

  // 3. First Ionization Energy Definition with pulsing (g) ('iedef')
  const ieDefG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.rose, 'stroke-width': 4 }, ieDefG);
  T(ieDefG, 0, -148, '[HL] FIRST IONIZATION ENERGY (IE₁) — DEFINITION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ieDefG, 0, -98, 'Minimum energy to remove 1 mol of e⁻ from 1 mol of\nGASEOUS atoms in their ground state → 1 mol X⁺(g):', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: -295, y: -16, width: 590, height: 92, rx: 16, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3.5 }, ieDefG);
  const gBadge = T(ieDefG, 0, 44, 'X(g)   →   X⁺(g)  +  e⁻', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const gWarn = chip(ieDefG, '✗ MISSING (g) OR WRITING X(s) LOSES THE IB MARK IMMEDIATELY!', { size: 17.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3, color: '#FFE45C' });
  tr(gWarn, 0, 138);

  // 4. SHOWPIECE 1: Animated Period 2 First IE Graph ('trend' + 'dip1' + 'dip2')
  const p2G = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, p2G);
  const p2Head = T(p2G, 0, -188, '[HL] PERIOD 2 FIRST IE — TREND & TWO ANOMALIES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: x = -280..120 (8 elements), y = -135..118 (IE 0..2400)
  E('line', { x1: -280, y1: 118, x2: 120, y2: 118, stroke: '#94A3B8', 'stroke-width': 3 }, p2G);
  E('line', { x1: -280, y1: 118, x2: -280, y2: -140, stroke: '#94A3B8', 'stroke-width': 3 }, p2G);
  T(p2G, -292, 58, '600', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(p2G, -292, -6, '1200', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(p2G, -292, -70, '1800', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(p2G, -292, -132, '2400', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });

  // Period 2 data: Li 520, Be 900, B 801, C 1086, N 1402, O 1314, F 1681, Ne 2081
  // y = 118 - (val / 2400) * 252
  const p2Data = [
    ['Li', 520, -245], ['Be', 900, -196], ['B', 801, -147], ['C', 1086, -98],
    ['N', 1402, -49], ['O', 1314, 0], ['F', 1681, 49], ['Ne', 2081, 98],
  ].map(([sym, val, x]) => ({ sym, val, x, y: 118 - (val / 2400) * 252 }));

  const p2D = 'M' + p2Data.map(q => `${q.x},${q.y.toFixed(1)}`).join(' L');
  const p2Line = E('path', { d: p2D, fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, p2G);
  const p2Dots = p2Data.map(q => {
    const isDip = q.sym === 'B' || q.sym === 'O';
    const c = E('circle', { cx: q.x, cy: q.y, r: isDip ? 8 : 6, fill: isDip ? '#FF6B6B' : '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, p2G);
    T(p2G, q.x, 142, q.sym, { size: 17, weight: 800, anchor: 'middle', fill: isDip ? '#FF6B6B' : '#E2E8F0' });
    return { c, q };
  });
  const beaconB = G(p2G);
  E('circle', { r: 19, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, beaconB);
  tr(beaconB, p2Data[2].x, p2Data[2].y);
  const beaconO = G(p2G);
  E('circle', { r: 19, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4 }, beaconO);
  tr(beaconO, p2Data[5].x, p2Data[5].y);

  // Right-side explanation card inside p2G (switches between trend / dip1 / dip2)
  E('rect', { x: 140, y: -140, width: 196, height: 282, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#64748B', 'stroke-width': 2 }, p2G);
  const p2SideTitle = T(p2G, 238, -106, 'GENERAL TREND', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const p2SideA = T(p2G, 238, -68, 'Z increases', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const p2SideB = T(p2G, 238, -36, 'Same shell (n=2)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const p2SideC = T(p2G, 238, -4, 'Constant shielding', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const p2SideD = T(p2G, 238, 28, 'Smaller radius →', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  const p2SideE = T(p2G, 238, 60, 'Stronger pull!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Mini 2p⁴ pairing visual (shown during 'dip2')
  const pairMini = G(p2G);
  tr(pairMini, 238, 108);
  ['↑↓', '↑', '↑'].forEach((s, i) => {
    const bx = -72 + i * 50;
    E('rect', { x: bx, y: -22, width: 44, height: 40, rx: 6, fill: i === 0 ? 'rgba(239,68,68,0.28)' : 'rgba(56,189,248,0.14)', stroke: i === 0 ? '#FF6B6B' : '#38BDF8', 'stroke-width': 2 }, pairMini);
    T(pairMini, bx + 22, 7, s, { size: 22, weight: 800, anchor: 'middle', fill: i === 0 ? '#FFE45C' : '#38BDF8' });
  });

  const p2Bot = T(p2G, 0, 198, 'Li (520) → Ne (2081 kJ mol⁻¹): higher Z, constant shielding, smaller radius', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. SHOWPIECE 2: Successive log₁₀(IE) Graph for Aluminium ('succ')
  const alG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, alG);
  T(alG, 0, -188, '[HL] SUCCESSIVE log₁₀(IE) — ALUMINIUM (GROUP 13)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -290, y1: 122, x2: 315, y2: 122, stroke: '#94A3B8', 'stroke-width': 3 }, alG);
  E('line', { x1: -290, y1: 122, x2: -290, y2: -140, stroke: '#94A3B8', 'stroke-width': 3 }, alG);
  T(alG, -300, 82, '3.0', { size: 15, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(alG, -300, -4, '4.0', { size: 15, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(alG, -300, -90, '5.0', { size: 15, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(alG, 12, 156, 'Electron Removed (1 to 13) — 380× span compressed by log₁₀', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Al log10(IE) values from guide.ts: 2.76, 3.26, 3.44, 4.06, 4.17, 4.26, 4.37, 4.44, 4.50, 4.58, 4.63, 5.30, 5.35
  const alLogs = [2.76, 3.26, 3.44, 4.06, 4.17, 4.26, 4.37, 4.44, 4.50, 4.58, 4.63, 5.30, 5.35];
  const alPts = alLogs.map((v, i) => [-258 + i * 46, 122 - (v - 2.5) * 86]);
  const alD = 'M' + alPts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L');
  const alLine = E('path', { d: alD, fill: 'none', stroke: '#2DD4BF', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, alG);
  alPts.forEach(([x, y], i) => {
    const jump = i === 3 || i === 11;
    E('circle', { cx: x, cy: y, r: jump ? 7.5 : 5, fill: jump ? '#FF6B6B' : '#2DD4BF', stroke: '#FFFFFF', 'stroke-width': 1.5 }, alG);
    if (i === 0 || i === 2 || i === 3 || i === 10 || i === 12) {
      T(alG, x, 138, String(i + 1), { size: 14, weight: 800, anchor: 'middle', fill: jump ? '#FF6B6B' : '#CBD5E1' });
    }
  });
  T(alG, -212, 108, 'n=3 (3 e⁻)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(alG, 36, -64, 'n=2 (8 e⁻)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(alG, 272, -138, 'n=1 (2 e⁻)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(alG, -95, 22, 'BIG JUMP 3 → 4!', { size: 17, weight: 800, fill: '#FF6B6B' });
  const alChip = chip(alG, '3 VALENCE e⁻ BEFORE JUMP  →  GROUP 13 (NEVER GROUP 3!)', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFE45C' });
  tr(alChip, 0, 198);

  // 6. Period 3 Element X Ratio Table ('mgratio')
  const mgSteps = ibchmSteps(d.fg, '[HL] DEDUCING GROUP BY RATIOS — PERIOD 3 ELEMENT X', [
    ['DATA', '738,  1451,  **7733**,  10543,  13630 kJ mol⁻¹'],
    ['IE₂ / IE₁', '1451 ÷ 738  =  **1.97**  (same valence shell)'],
    ['IE₃ / IE₂', '7733 ÷ 1451  =  **5.33×** ← INNER-SHELL JUMP!'],
    ['ANSWER', '**2 valence e⁻** → Group 2 → **Magnesium (Mg)**'],
  ], { w: 720, stroke: IBCHM.gold });

  d.shot(0, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('limit') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('iedef') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('trend') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('dip1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('dip2') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('succ') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('mgratio') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cPhot, at('phot1') + 0.05, end('phot1') + 0.2, 780, 380);
  d.pop(limSteps, at('limit') + 0.05, end('limit') + 0.2, 780, 385);
  d.pop(ieDefG, at('iedef') + 0.05, end('iedef') + 0.2, 785, 380);
  d.pop(p2G, at('trend') + 0.05, end('dip2') + 0.2, 780, 385);
  d.pop(alG, at('succ') + 0.05, end('succ') + 0.2, 780, 385);
  d.pop(mgSteps, at('mgratio') + 0.05, end('mgratio') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('limit') && t <= end('limit') + 0.3) {
      const f = clamp((t - at('limit')) / Math.max(1, end('limit') - at('limit')));
      limSteps.step(1 + f * 4.5);
    }
    if (t >= at('iedef') && t <= end('iedef') + 0.3) {
      const s = 1 + 0.04 * Math.sin(t * 7);
      tr(gBadge, 0, 0, s);
    }
    if (t >= at('trend') && t <= end('dip2') + 0.3) {
      const pDraw = P(t, at('trend') + 0.15, 2.2, easeOut);
      attr(p2Line, 'stroke-dashoffset', (1 - pDraw).toFixed(4));
      p2Dots.forEach(({ c }, i) => op(c, P(t, at('trend') + 0.15 + i * 0.24, 0.25)));
      const onD1 = t >= at('dip1') - 0.05 && t < at('dip2') - 0.05;
      const onD2 = t >= at('dip2') - 0.05;
      op(beaconB, onD1 ? 1 : 0);
      op(beaconO, onD2 ? 1 : 0);
      if (onD1) tr(beaconB, p2Data[2].x, p2Data[2].y, 1 + 0.09 * Math.sin(t * 6));
      if (onD2) tr(beaconO, p2Data[5].x, p2Data[5].y, 1 + 0.09 * Math.sin(t * 6));
      op(pairMini, onD2 ? 1 : 0);
      if (onD1) {
        setText(p2Head, '[HL] DIP 1: Be (900) → B (801 kJ mol⁻¹)  (ALSO Mg → Al)');
        setText(p2SideTitle, 'DIP 1: 2s² → 2p¹');
        setText(p2SideA, 'B enters 2p');
        setText(p2SideB, 'Higher energy');
        setText(p2SideC, 'Further from');
        setText(p2SideD, 'nucleus + 2s²');
        setText(p2SideE, 'shielding!');
        setText(p2Bot, 'Group 2 → 13 dip proves p sublevel sits higher in energy than s!');
      } else if (onD2) {
        setText(p2Head, '[HL] DIP 2: N (1402) → O (1314 kJ mol⁻¹)  (ALSO P → S)');
        setText(p2SideTitle, 'DIP 2: 2p³ → 2p⁴');
        setText(p2SideA, 'O pairs 2 e⁻');
        setText(p2SideB, 'in ONE 2p box');
        setText(p2SideC, '→ Extra e⁻–e⁻');
        setText(p2SideD, 'REPULSION!');
        setText(p2SideE, 'Easier to remove');
        setText(p2Bot, 'NEVER write "half-filled magic" alone — cite paired e⁻ repulsion!');
      } else {
        setText(p2Head, '[HL] PERIOD 2 FIRST IE — GENERAL UPWARD TREND');
        setText(p2SideTitle, 'GENERAL TREND');
        setText(p2SideA, 'Z increases');
        setText(p2SideB, 'Same shell (n=2)');
        setText(p2SideC, 'Constant shielding');
        setText(p2SideD, 'Smaller radius →');
        setText(p2SideE, 'Stronger pull!');
        setText(p2Bot, 'Li (520) → Ne (2081 kJ mol⁻¹): higher Z, constant shielding, smaller radius');
      }
    }
    if (t >= at('succ') && t <= end('succ') + 0.3) {
      const pAl = P(t, at('succ') + 0.15, 2.0, easeOut);
      attr(alLine, 'stroke-dashoffset', (1 - pAl).toFixed(4));
    }
    if (t >= at('mgratio')) {
      const f = clamp((t - at('mgratio')) / Math.max(1, end('mgratio') - at('mgratio')));
      mgSteps.step(1 + f * 4.5);
    }
  };
});
