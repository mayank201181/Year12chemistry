/* Scene 3: S2.2 IMFs, carbon allotropes & TLC.
   Boiling water breaks H-bonds NEVER O-H covalent bonds,
   London dispersion forces (instantaneous/induced dipoles, pentane vs branched, geckos, I2 vs HCl),
   Dipole-dipole attractions (HCl, propanone), Hydrogen bonding ("H loves FON", 4 H-bonds in H2O),
   SHOWPIECE 1: Boiling-Point Ladder (butane -1 °C < propanal 49 °C < propan-1-ol 97 °C),
   SHOWPIECE 2: Covalent Network Solids (Diamond/SiO2 vs Graphite sliding layers & Graphene),
   Buckminsterfullerene C60 discrete molecular cage, and animated TLC R_f ruler. */
scene('imfs', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Boiling Water: Break IMFs NEVER Covalent Bonds ('break1')
  const brkG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.bad, 'stroke-width': 4 }, brkG);
  T(brkG, 0, -158, 'BOILING LIQUID WATER: WHAT ACTUALLY BREAKS?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wA = G(brkG), wB = G(brkG);
  const drawH2O = (g) => {
    E('line', { x1: 0, y1: 0, x2: -46, y2: 38, stroke: '#56D69B', 'stroke-width': 6 }, g);
    E('line', { x1: 0, y1: 0, x2: 46, y2: 38, stroke: '#56D69B', 'stroke-width': 6 }, g);
    E('circle', { r: 22, fill: ball('#EF4444', '#991B1B') }, g);
    T(g, 0, 7, 'O', { size: 19, weight: 800, anchor: 'middle', fill: '#FFF' });
    [[-46, 38], [46, 38]].forEach(([hx, hy]) => {
      E('circle', { cx: hx, cy: hy, r: 14, fill: ball('#F8FAFC', '#94A3B8') }, g);
      T(g, hx, hy + 5, 'H', { size: 15, weight: 800, anchor: 'middle', fill: '#1E293B' });
    });
  };
  drawH2O(wA); drawH2O(wB);
  const hLink = E('line', { x1: -64, y1: 12, x2: 72, y2: -12, stroke: '#FFE45C', 'stroke-width': 4.5, 'stroke-dasharray': '8 7' }, brkG);
  const snapX = cross(brkG, 18, '#EF4444'); tr(snapX, 4, 0);
  T(brkG, 0, -68, 'Intermolecular H-BOND overcomes & separates!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const intactChip = chip(brkG, '✓ O–H covalent bonds inside each H₂O stay 100% INTACT!', { size: 19.5, fill: '#064E3B', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(intactChip, 0, 146);

  // 2. London Dispersion Forces ('ldf1')
  const ldfG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, ldfG);
  T(ldfG, 0, -166, '1. LONDON DISPERSION FORCES (ALL MOLECULES)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two animated electron clouds polarizing in sync (top band y = -114..-44)
  const cloud1 = E('ellipse', { cx: -152, cy: -80, rx: 82, ry: 34, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3 }, ldfG);
  const cloud2 = E('ellipse', { cx: 152, cy: -80, rx: 82, ry: 34, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3 }, ldfG);
  T(ldfG, -198, -72, 'δ⁻', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ldfG, -104, -72, 'δ⁺', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(ldfG, 104, -72, 'δ⁻', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ldfG, 198, -72, 'δ⁺', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('line', { x1: -62, y1: -80, x2: 62, y2: -80, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '7 6' }, ldfG);
  T(ldfG, 0, -124, 'Instantaneous → Induced dipole', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Three crisp compact rows below (y = -18..182)
  const ldfRows = [
    ['MORE e⁻', 'Higher molar mass: **solid I₂ (25 °C)** beats polar **HCl (−85 °C)**'],
    ['SURFACE', 'Unbranched **pentane** > spherical **2,2-dimethylpropane**'],
    ['NATURE', 'Gecko setae maximize nanoscale **contact area** on glass!'],
  ].map(([tag, desc], i) => {
    const r = G(ldfG), y = 14 + i * 62;
    tr(r, 0, y);
    E('rect', { x: -332, y: -24, width: 664, height: 50, rx: 12, fill: 'rgba(56,189,248,0.09)', stroke: '#38BDF8', 'stroke-width': 2 }, r);
    E('rect', { x: -320, y: -16, width: 112, height: 34, rx: 8, fill: 'rgba(245,183,49,0.2)', stroke: IBCHM.gold, 'stroke-width': 2 }, r);
    T(r, -264, 6, tag, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(r, -194, 6, desc, { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return r;
  });

  // 3. Dipole-Dipole Attractions ('dd1')
  const ddG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, ddG);
  T(ddG, 0, -148, '2. PERMANENT DIPOLE–DIPOLE ATTRACTIONS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [-175, 175].forEach(cx => {
    E('rect', { x: cx - 115, y: -56, width: 230, height: 74, rx: 37, fill: linGrad('#EF4444', '#38BDF8', false), opacity: 0.85, stroke: '#FFF', 'stroke-width': 3 }, ddG);
    T(ddG, cx - 56, -10, 'δ⁺  H', { size: 25, weight: 800, anchor: 'middle', fill: '#FFF' });
    T(ddG, cx + 52, -10, 'Cl  δ⁻', { size: 25, weight: 800, anchor: 'middle', fill: '#0F172A' });
  });
  E('line', { x1: -55, y1: -19, x2: 55, y2: -19, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-dasharray': '8 6' }, ddG);
  T(ddG, 0, -48, 'δ⁻ ··· δ⁺ attraction', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ddG, 0, 68, 'Permanent opposite ends attract in polar molecules (HCl, propanone)\nDecisive when comparing substances of SIMILAR molar mass!', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. Hydrogen Bonding: H Loves FON ('hbond1')
  const hbG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, hbG);
  T(hbG, 0, -164, '3. HYDROGEN BONDING — "H LOVES FON"', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // H-O...H-O diagram
  E('rect', { x: -322, y: -124, width: 644, height: 138, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2.5 }, hbG);
  E('circle', { cx: -210, cy: -54, r: 24, fill: '#EF4444' }, hbG); T(hbG, -210, -46, 'O', { size: 22, weight: 800, anchor: 'middle', fill: '#FFF' });
  E('line', { x1: -186, y1: -54, x2: -116, y2: -54, stroke: '#FFF', 'stroke-width': 5 }, hbG);
  E('circle', { cx: -102, cy: -54, r: 17, fill: '#F8FAFC' }, hbG); T(hbG, -102, -48, 'H', { size: 18, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(hbG, -102, -84, 'δ⁺', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('line', { x1: -80, y1: -54, x2: 72, y2: -54, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-dasharray': '8 6' }, hbG);
  T(hbG, -4, -74, 'H-BOND', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('ellipse', { cx: 88, cy: -54, rx: 18, ry: 12, fill: 'rgba(245,183,49,0.38)', stroke: '#F5B731', 'stroke-width': 2 }, hbG);
  E('circle', { cx: 126, cy: -54, r: 24, fill: '#EF4444' }, hbG); T(hbG, 126, -46, 'O', { size: 22, weight: 800, anchor: 'middle', fill: '#FFF' });
  T(hbG, 126, -86, 'δ⁻ (F, O, or N)', { size: 17, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(hbG, 0, -2, 'H bonded directly to F, O, or N  ···  lone pair on neighbouring F, O, or N', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  T(hbG, 0, 56, '• Each H₂O forms up to 4 H-bonds (2 H + 2 LPs) → 100 °C & floating ice!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(hbG, 0, 96, '• Group 16: H₂O (+100 °C) ≫ H₂S (−60 °C) < H₂Se (−41 °C) < H₂Te (−2 °C)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const noSelf = chip(hbG, '✗ Propanone & ethoxyethane have NO H on O — cannot self-H-bond!', { size: 16.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(noSelf, 0, 152);

  // 5. SHOWPIECE 1: Boiling-Point Ladder ('bplad')
  const bpG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, bpG);
  T(bpG, 0, -166, 'BOILING-POINT LADDER (SIMILAR M ≈ 58–60 g mol⁻¹)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -290, y1: 112, x2: 290, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, bpG);
  const bpBars = [
    { x: -195, maxH: 46, col: '#38BDF8', name: 'Butane', bp: '−1 °C', imf: 'LDF only\n(58.1 g mol⁻¹)' },
    { x: 0, maxH: 118, col: '#2DD4BF', name: 'Propanal', bp: '49 °C', imf: 'LDF + Dipole–dipole\n(58.1 g mol⁻¹)' },
    { x: 195, maxH: 204, col: '#F06A8A', name: 'Propan-1-ol', bp: '97 °C', imf: 'LDF + D–D + H-bond\n(60.1 g mol⁻¹)' },
  ].map(b => {
    const r = E('rect', { x: b.x - 54, y: 112, width: 108, height: 0, rx: 10, fill: b.col }, bpG);
    const tBp = T(bpG, b.x, 102, b.bp, { size: 24, weight: 800, anchor: 'middle', fill: '#FFF' });
    T(bpG, b.x, 144, b.name, { size: 21, weight: 800, anchor: 'middle', fill: b.col });
    T(bpG, b.x, 172, b.imf, { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { ...b, r, tBp };
  });

  // 6. SHOWPIECE 2: Covalent Network Solids — Diamond/SiO2 vs Graphite/Graphene ('diam1')
  const netG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, netG);
  T(netG, 0, -166, 'GIANT COVALENT NETWORKS — STRUCTURE → PROPERTIES', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Diamond & Quartz SiO2
  E('rect', { x: -330, y: -130, width: 314, height: 300, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, netG);
  T(netG, -173, -96, 'DIAMOND & QUARTZ SiO₂', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Tetrahedral diamond unit
  const dPts = [[-173, -18], [-173, -64], [-222, 16], [-124, 16], [-152, 42]];
  for (let i = 1; i < dPts.length; i++) E('line', { x1: dPts[0][0], y1: dPts[0][1], x2: dPts[i][0], y2: dPts[i][1], stroke: '#E2E8F0', 'stroke-width': 4 }, netG);
  dPts.forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 12, fill: ball('#94A3B8', '#334155') }, netG));
  T(netG, -173, 86, '• Diamond: each C → 4 C (tetrahedral)\n• SiO₂: each Si → 4 O, O → 2 Si\n• Ultra-hard, high m.p., INSULATOR', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right: Graphite & Graphene (animated sliding hexagonal planes!)
  E('rect', { x: 16, y: -130, width: 314, height: 300, rx: 14, fill: 'rgba(45,212,191,0.12)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, netG);
  T(netG, 173, -96, 'GRAPHITE & GRAPHENE', { size: 19, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  const gPlane1 = G(netG), gPlane2 = G(netG);
  const drawLayer = (g, y) => {
    for (let i = 0; i < 4; i++) {
      const x1 = 76 + i * 56, x2 = x1 + 56;
      if (i < 3) E('line', { x1, y1: y, x2, y2: y, stroke: '#56D69B', 'stroke-width': 4.5 }, g);
      E('circle', { cx: x1, cy: y, r: 10, fill: '#E2E8F0' }, g);
    }
  };
  drawLayer(gPlane1, -36); drawLayer(gPlane2, 24);
  for (let i = 0; i < 4; i++) E('line', { x1: 88 + i * 54, y1: -22, x2: 88 + i * 54, y2: 10, stroke: '#F5B731', 'stroke-width': 2.5, 'stroke-dasharray': '4 4' }, netG);
  T(netG, 173, -2, 'weak LDF between planes', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(netG, 173, 86, '• Each C → 3 C (120°) + 1 deloc. e⁻\n• Conducts parallel to layers; slides!\n• Graphene = 1 monolayer (super-strong)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 7. Buckminsterfullerene C60 ('c60')
  const c60G = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, c60G);
  T(c60G, 0, -148, 'BUCKMINSTERFULLERENE (C₆₀) — NOT A GIANT NETWORK!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two soccer-ball C60 discrete molecular cages with weak LDF between them
  const cage1 = G(c60G), cage2 = G(c60G);
  [cage1, cage2].forEach((cg, idx) => {
    const cx = idx === 0 ? -138 : 138;
    E('circle', { cx, cy: -22, r: 64, fill: 'rgba(167,139,250,0.18)', stroke: '#A78BFA', 'stroke-width': 3.5 }, cg);
    E('polygon', { points: `${cx},${-50} ${cx + 26},${-31} ${cx + 16},${0} ${cx - 16},${0} ${cx - 26},${-31}`, fill: 'none', stroke: '#E9D5FF', 'stroke-width': 2.5 }, cg);
    T(cg, cx, -16, 'C₆₀', { size: 24, weight: 800, anchor: 'middle', fill: '#FFF' });
  });
  E('line', { x1: -64, y1: -22, x2: 64, y2: -22, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '7 6' }, c60G);
  T(c60G, 0, -40, 'weak LDF', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(c60G, 0, 90, '• Discrete 60-C molecular cages (pentagons + hexagons)\n• Lower m.p., soluble in non-polar solvents, semiconductor!', { size: 19.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 8. Animated TLC Plate & R_f ('tlc1')
  const tlcG = G(d.fg);
  E('rect', { x: -345, y: -205, width: 690, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, tlcG);
  T(tlcG, 0, -160, 'PAPER & THIN-LAYER CHROMATOGRAPHY (TLC)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Plate on left
  E('rect', { x: -270, y: -118, width: 170, height: 274, rx: 8, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 3 }, tlcG);
  E('line', { x1: -260, y1: 118, x2: -110, y2: 118, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, tlcG);
  T(tlcG, -185, 144, 'Origin line', { size: 15, weight: 700, anchor: 'middle', fill: '#334155', font: FB });
  const solvLine = E('line', { x1: -265, y1: 118, x2: -105, y2: 118, stroke: '#3B82F6', 'stroke-width': 3.5 }, tlcG);
  const spotA = E('circle', { cx: -215, cy: 118, r: 10, fill: '#EC4899' }, tlcG);
  const spotB = E('circle', { cx: -155, cy: 118, r: 10, fill: '#10B981' }, tlcG);
  // Right formula & rules
  E('rect', { x: -64, y: -102, width: 374, height: 104, rx: 14, fill: 'rgba(45,212,191,0.16)', stroke: '#2DD4BF', 'stroke-width': 3 }, tlcG);
  T(tlcG, 123, -52, 'R_f  =  d_spot / d_solvent', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tlcG, 123, -18, 'Always between 0 and 1!', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(tlcG, 123, 54, '• Polar stationary phase (−OH)\n• Mobile phase (solvent)\n• Higher R_f = stronger affinity\n  for mobile phase!', { size: 19.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('ldf1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('dd1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('hbond1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('bplad') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('diam1') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('c60') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tlc1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(brkG, at('break1') + 0.05, end('break1') + 0.2, 780, 380);
  d.pop(ldfG, at('ldf1') + 0.05, end('ldf1') + 0.2, 780, 380);
  d.pop(ddG, at('dd1') + 0.05, end('dd1') + 0.2, 780, 380);
  d.pop(hbG, at('hbond1') + 0.05, end('hbond1') + 0.2, 780, 380);
  d.pop(bpG, at('bplad') + 0.05, end('bplad') + 0.2, 780, 380);
  d.pop(netG, at('diam1') + 0.05, end('diam1') + 0.2, 780, 380);
  d.pop(c60G, at('c60') + 0.05, end('c60') + 0.2, 780, 380);
  d.pop(tlcG, at('tlc1') + 0.05, end('tlc1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('break1') && t <= end('break1') + 0.3) {
      const sep = P(t, at('break1') + 0.5, 1.8, ease);
      tr(wA, -120 - 52 * sep, 8 - 18 * sep);
      tr(wB, 120 + 52 * sep, 8 + 14 * sep);
      op(hLink, 1 - 0.85 * sep);
      op(snapX, clamp(sep * 2));
    }
    if (t >= at('ldf1') && t <= end('ldf1') + 0.3) {
      const f = clamp((t - at('ldf1')) / Math.max(1, end('ldf1') - at('ldf1')));
      ldfRows.forEach((r, i) => op(r, clamp(1 + f * 3.5 - i)));
      const w = Math.sin(t * 5) * 6;
      attr(cloud1, 'cx', -152 + w); attr(cloud2, 'cx', 152 + w);
    }
    if (t >= at('bplad') && t <= end('bplad') + 0.3) {
      bpBars.forEach((b, i) => {
        const p = P(t, at('bplad') + 0.2 + i * 0.6, 0.85, easeOut);
        const h = b.maxH * p;
        attr(b.r, 'y', 112 - h); attr(b.r, 'height', h);
        attr(b.tBp, 'y', 100 - h); op(b.tBp, clamp(p * 2));
      });
    }
    if (t >= at('diam1') && t <= end('diam1') + 0.3) {
      tr(gPlane1, Math.sin(t * 2.2) * 20, 0);
    }
    if (t >= at('tlc1') && t <= end('tlc1') + 0.3) {
      const p = P(t, at('tlc1') + 0.3, 2.4, easeOut);
      const sy = lerp(118, -86, p);
      attr(solvLine, 'y1', sy); attr(solvLine, 'y2', sy);
      attr(spotA, 'cy', lerp(118, 22, p));
      attr(spotB, 'cy', lerp(118, -44, p));
    }
  };
});
