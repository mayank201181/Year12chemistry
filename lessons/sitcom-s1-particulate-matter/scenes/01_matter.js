/* Scene 1: S1.1 Matter, separation & heating curves.
   Pure substances (elements vs compounds), Homogeneous vs Heterogeneous mixtures,
   5-row Physical Separation Toolkit, live 3-state particleBox trio, Kelvin converter + ΔT trap,
   and SHOWPIECE Animated Heating Curve of Water with live KE & PE bar meters. */
scene('matter', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('enthalpy'); d.who('mech');

  // 1. Pure Substances Tree ('class1')
  const pureG = G(d.fg);
  E('rect', { x: -345, y: -205, width: 690, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, pureG);
  T(pureG, 0, -158, 'PURE SUBSTANCES — FIXED m.p. & b.p.', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: Elements
  E('rect', { x: -315, y: -115, width: 298, height: 225, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, pureG);
  T(pureG, -166, -74, 'ELEMENTS', { size: 26, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(pureG, -166, -34, 'One type of atom\n(same atomic number Z)', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(pureG, -166, 42, 'e.g. Fe, He, O₂, S₈', { size: 21, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(pureG, -166, 82, 'Sharp m.p. & b.p.', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  // Right box: Compounds
  E('rect', { x: 17, y: -115, width: 298, height: 225, rx: 16, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 3 }, pureG);
  T(pureG, 166, -74, 'COMPOUNDS', { size: 26, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(pureG, 166, -34, '2+ elements chemically\nbonded in fixed ratio', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(pureG, 166, 42, 'e.g. H₂O, NaCl', { size: 21, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(pureG, 166, 82, 'Brand-new properties!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  const pureNote = chip(pureG, 'MIXTURES: variable proportions · melt/boil over a RANGE', { size: 19, fill: '#1E293B', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(pureNote, 0, 152);

  // 2. Homogeneous vs Heterogeneous Mixtures ('mix1')
  const cMix = ibchmCompare(d.fg,
    { title: 'HOMOGENEOUS', col: '#38BDF8', body: '**Single uniform phase**\nNo visible boundaries\n• **NaCl(aq)** salt water\n• **Clean dry air**\n• **Brass** alloy' },
    { title: 'HETEROGENEOUS', col: '#F5B731', body: '**Non-uniform · 2+ phases**\nVisible phase boundaries\n• **Sand in water**\n• **Oil and water**\n• **Granite** rock' },
    { w: 710 });

  // 3. Physical Separation Toolkit ('sep1')
  const sepSteps = ibchmSteps(d.fg, 'PHYSICAL SEPARATION TOOLKIT (S1.1)', [
    ['FILTRATION', 'Insoluble solid vs liquid — **sand from NaCl(aq)**'],
    ['CRYSTALLIZE', 'Volatility / solubility — **CuSO₄·5H₂O crystals**'],
    ['SIMPLE DIST.', 'Large b.p. gap — **pure water from seawater**'],
    ['FRACT. DIST.', 'Small b.p. gap — **ethanol (78 °C) / water (100 °C)**'],
    ['CHROMATOG.', 'Stationary vs mobile affinity — **dyes (R_f)**'],
  ], { w: 720, stroke: IBCHM.teal });

  // 4. Live 3-State Kinetic Theory Trio ('kmt1')
  const kmtG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, kmtG);
  T(kmtG, 0, -162, 'KINETIC MOLECULAR THEORY — THREE STATES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pbSolid = particleBox(kmtG, 180, 170, { n: 20, r: 10, color: '#38BDF8', dark: '#0369A1', state: 'solid', seed: 11 });
  tr(pbSolid, -315, -112);
  const pbLiquid = particleBox(kmtG, 180, 170, { n: 18, r: 10, color: '#2DD4BF', dark: '#0F766E', state: 'liquid', seed: 22 });
  tr(pbLiquid, -90, -112);
  const pbGas = particleBox(kmtG, 180, 170, { n: 10, r: 10, color: '#F5B731', dark: '#B45309', state: 'gas', seed: 33 });
  tr(pbGas, 135, -112);
  [[-225, 'SOLID', 'Fixed vibrating\nlattice', '#38BDF8'],
   [0, 'LIQUID', 'Packed, sliding\npast neighbours', '#2DD4BF'],
   [225, 'GAS', 'Fast, random,\nhuge spaces', '#FFE45C']].forEach(([cx, lbl, sub, col]) => {
    T(kmtG, cx, 98, lbl, { size: 24, weight: 800, anchor: 'middle', fill: col });
    T(kmtG, cx, 132, sub, { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  // 5. Kelvin Scale & ΔT Trap ('kelvin1')
  const kelvG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, kelvG);
  T(kelvG, 0, -146, 'ABSOLUTE TEMPERATURE — THE KELVIN SCALE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -305, y: -112, width: 610, height: 84, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, kelvG);
  T(kelvG, 0, -60, 'T(K)  =  t(°C) + 273.15    (T ∝ Average KE)', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kelvG, -175, 16, '0.0 °C  =  273.15 K', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(kelvG, 175, 16, '25.0 °C  =  298.15 K', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const dtWarn = chip(kelvG, '✗ NEVER ADD 273 TO ΔT!   (ΔT = 20 °C  ≡  ΔT = 20 K)', { size: 19.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3, color: '#FFE45C' });
  tr(dtWarn, 0, 118);

  // 6. SHOWPIECE: Animated Heating Curve of Water ('heat1' + 'heat2')
  const heatG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, heatG);
  const heatHead = T(heatG, 0, -186, 'HEATING CURVE OF WATER (100 kPa · CONSTANT HEAT)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes (left side x = -280..120, y = -130..135)
  E('line', { x1: -280, y1: 135, x2: 130, y2: 135, stroke: '#94A3B8', 'stroke-width': 3 }, heatG);
  E('line', { x1: -280, y1: 135, x2: -280, y2: -135, stroke: '#94A3B8', 'stroke-width': 3 }, heatG);
  T(heatG, -75, 168, 'Time / Thermal Energy Added →', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(heatG, -308, 60, '0 °C', { size: 17, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(heatG, -308, -55, '100 °C', { size: 17, weight: 800, anchor: 'end', fill: '#F5B731' });
  E('line', { x1: -280, y1: 55, x2: 120, y2: 55, stroke: '#38BDF8', 'stroke-width': 1.5, 'stroke-dasharray': '5 5', opacity: 0.45 }, heatG);
  E('line', { x1: -280, y1: -60, x2: 120, y2: -60, stroke: '#F5B731', 'stroke-width': 1.5, 'stroke-dasharray': '5 5', opacity: 0.45 }, heatG);

  // Polyline waypoints: solid(-272,118) -> meltStart(-212,55) -> meltEnd(-104,55) -> boilStart(-32,-60) -> boilEnd(66,-60) -> gas(118,-122)
  const hPts = [[-272, 118], [-212, 55], [-104, 55], [-32, -60], [66, -60], [118, -122]];
  const hD = 'M' + hPts.map(p => p[0] + ',' + p[1]).join(' L');
  E('path', { d: hD, fill: 'none', stroke: 'rgba(148,163,184,0.28)', 'stroke-width': 5, 'stroke-linejoin': 'round' }, heatG);
  const hPath = E('path', { d: hD, fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, heatG);

  // Plateau highlight pills
  const meltLbl = chip(heatG, 'MELTING: PE ↑  (KE flat)', { size: 15, fill: '#1E3A8A', stroke: '#38BDF8', sw: 2, color: '#FFFFFF' });
  tr(meltLbl, -158, 92);
  const boilLbl = chip(heatG, 'BOILING: PE ↑  (KE flat)', { size: 15, fill: '#78350F', stroke: '#F5B731', sw: 2, color: '#FFE45C' });
  tr(boilLbl, -38, -104);
  T(heatG, -242, 108, 'Solid', { size: 15, weight: 700, fill: '#94A3B8', font: FB });
  T(heatG, -55, 10, 'Liquid', { size: 15, weight: 700, fill: '#94A3B8', font: FB });
  T(heatG, 104, -124, 'Gas', { size: 15, weight: 700, fill: '#94A3B8', font: FB });

  // Glowing tracker dot
  const dotGlow = E('circle', { r: 22, fill: glow('#FFE45C') }, heatG);
  const dotCore = E('circle', { r: 8, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, heatG);

  // Right-side twin meters: Average KE (Temp) + Potential Energy (PE)
  E('rect', { x: 156, y: -135, width: 174, height: 270, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, heatG);
  const keBar = meter(heatG, { w: 38, h: 175, vertical: true, color: '#38BDF8', label: 'Avg KE', labelSize: 16, labelFill: '#38BDF8' });
  tr(keBar, 184, -95);
  const peBar = meter(heatG, { w: 38, h: 175, vertical: true, color: '#F5B731', label: 'Pot. E', labelSize: 16, labelFill: '#FFE45C' });
  tr(peBar, 264, -95);
  T(heatG, 243, -110, 'ENERGY SPLIT', { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0' });

  const heatRead = T(heatG, 0, 206, '0.0 °C plateau: heat breaks attractions (PE ↑) · Temp stays flat!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Interpolate point along heating curve for progress u in [0, 1]
  const segLens = [];
  let totLen = 0;
  for (let i = 0; i < hPts.length - 1; i++) {
    const l = Math.hypot(hPts[i + 1][0] - hPts[i][0], hPts[i + 1][1] - hPts[i][1]);
    segLens.push([totLen, l, hPts[i], hPts[i + 1]]);
    totLen += l;
  }
  const curvePt = u => {
    const s = clamp(u) * totLen;
    for (const [s0, l, a, b] of segLens) {
      if (s <= s0 + l) { const q = (s - s0) / (l || 1); return [lerp(a[0], b[0], q), lerp(a[1], b[1], q)]; }
    }
    return hPts[hPts.length - 1];
  };

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('mix1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('sep1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('kmt1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('kelvin1') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('heat1') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('heat2') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(pureG, at('class1') + 0.05, end('class1') + 0.2, 780, 380);
  d.pop(cMix, at('mix1') + 0.05, end('mix1') + 0.2, 780, 380);
  d.pop(sepSteps, at('sep1') + 0.05, end('sep1') + 0.2, 780, 385);
  d.pop(kmtG, at('kmt1') + 0.05, end('kmt1') + 0.2, 780, 380);
  d.pop(kelvG, at('kelvin1') + 0.05, end('kelvin1') + 0.2, 785, 375);
  d.pop(heatG, at('heat1') + 0.05, end('heat2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('sep1') && t <= end('sep1') + 0.3) {
      const f = clamp((t - at('sep1')) / Math.max(1, end('sep1') - at('sep1')));
      sepSteps.step(1 + f * 5.6);
    }
    if (t >= at('kmt1') && t <= end('kmt1') + 0.3) {
      pbSolid.set('solid', t, 0.35);
      pbLiquid.set('liquid', t, 0.5);
      pbGas.set('gas', t, 0.75);
    }
    if (t >= at('heat1')) {
      const on2 = t >= at('heat2') - 0.05;
      let u;
      if (!on2) {
        // Trace up solid slope and stall across melting plateau at 0.0 °C
        const p1 = clamp((t - at('heat1')) / Math.max(1, end('heat1') - at('heat1')));
        u = lerp(0.04, 0.38, easeOut(p1));
      } else {
        // Continue from melting plateau up through liquid, boiling plateau, and gas
        const p2 = clamp((t - at('heat2')) / Math.max(1, end('heat2') - at('heat2')));
        u = lerp(0.38, 1.0, ease(p2));
      }
      attr(hPath, 'stroke-dashoffset', (1 - u).toFixed(4));
      const [px, py] = curvePt(u);
      tr(dotGlow, px, py);
      tr(dotCore, px, py);
      // KE tracks height (-122 to 118 -> 1 to 0); PE steps up mostly on plateaus!
      const keVal = clamp((118 - py) / 240);
      const peVal = u < 0.17 ? 0.12 : u < 0.42 ? lerp(0.12, 0.50, (u - 0.17) / 0.25)
        : u < 0.67 ? 0.52 : u < 0.87 ? lerp(0.52, 0.94, (u - 0.67) / 0.20) : 0.96;
      keBar.set(keVal);
      peBar.set(peVal);
      op(meltLbl, u > 0.18 ? 1 : 0);
      op(boilLbl, u > 0.65 ? 1 : 0);
      setText(heatHead, on2 ? 'PLATEAUS = POTENTIAL ENERGY ↑  ·  SLOPES = AVG KE ↑'
        : 'CRUSHED ICE AT 100 kPa — STUCK FLAT AT 0.0 °C!');
      setText(heatRead, on2 ? 'Melting & boiling break attractions (PE ↑) while Avg KE stays constant!'
        : 'Thermometer reads 0.0 °C (273.15 K) while hotplate keeps pumping heat...');
    }
  };
});
