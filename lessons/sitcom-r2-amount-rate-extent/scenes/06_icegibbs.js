/* Scene 6: R2.3 Q, ICE tables & ΔG⊖ = −RT ln K [HL].
   Alphabetical Pac-Man Q vs Kc Number Line, ICE Table Discipline (c = n/V & small-x < 5%),
   SHOWPIECE Live Animated ICE Table (H2 + I2 <=> 2HI, Kc = 49.0, 2.00 dm3 -> [HI] = 0.311 M),
   Gibbs-Equilibrium Bridge (ΔG⊖ = -RT ln K, × 1000 J trap), Three-Zone Sign Chart
   (ΔG⊖ < 0 <=> K > 1, instantaneous ΔG = 0 vs standard ΔG⊖), and Worked K = 783 board. */
scene('icegibbs', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Alphabetical Pac-Man Q vs Kc ('qvs')
  const qG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, qG);
  T(qG, 0, -162, 'REACTION QUOTIENT Q vs K_c  [HL] — PAC-MAN RULE!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 clear panels side by side
  const qBoxes = [
    [-216, 'Q  <  K_c', 'SHIFT RIGHT →', 'Too much reactant\nMake MORE products!', '#56D69B', 'rgba(20,83,45,0.45)'],
    [0,    'Q  =  K_c', 'EQUILIBRIUM', 'No net shift\nRates equal!', '#F5B731', 'rgba(120,53,15,0.45)'],
    [216,  'Q  >  K_c', '← SHIFT LEFT', 'Too much product\nMake MORE reactants!', '#EF4444', 'rgba(127,29,29,0.45)'],
  ].map(([cx, eq, dir, sub, col, fill]) => {
    const cg = G(qG);
    E('rect', { x: cx - 100, y: -116, width: 200, height: 224, rx: 16, fill, stroke: col, 'stroke-width': 3.5 }, cg);
    T(cg, cx, -64, eq, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, cx, -12, dir, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(cg, cx, 36, sub, { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return cg;
  });

  const qFoot = chip(qG, 'Write Q then K alphabetically — move Q along the number line toward K!', { size: 17, fill: '#1E293B', stroke: '#38BDF8', sw: 2.5, color: '#FFE45C' });
  tr(qFoot, 0, 158);

  // 2. ICE Table Discipline & Small-x Rule ('ice1')
  const icRule = ibchmSteps(d.fg, 'ICE TABLE DISCIPLINE  [HL]', [
    ['DIVIDE V', 'When **V ≠ 1.00 dm³**, compute **c = n / V** first!'],
    ['I · C · E', '**I**nitial · **C**hange (in x) · **E**quilibrium'],
    ['USE CONC', 'Plug **Equilibrium mol dm⁻³** into K_c'],
    ['SMALL-x', 'If **K_c < 10⁻⁴**, test c₀−x ≈ c₀ (**x/c₀ < 5%**)!'],
  ], { w: 720, stroke: IBCHM.accent });

  // 3. SHOWPIECE: Live Animated ICE Table — H2 + I2 <=> 2HI ('ice2')
  const iceG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, iceG);
  T(iceG, 0, -188, 'WORKED ICE TABLE [HL]: H₂(g) + I₂(g) ⇌ 2HI(g)   (700 K, K_c = 49.0)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const volPill = chip(iceG, '0.400 mol in 2.00 dm³  ⇒  [H₂]₀ = [I₂]₀ = 0.200 mol dm⁻³!', { size: 16.5, fill: '#78350F', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(volPill, 0, -144);

  // Table header + 3 ICE rows
  const cols = [-240, -90, 65, 225];
  E('rect', { x: -322, y: -112, width: 644, height: 38, rx: 8, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, iceG);
  ['mol dm⁻³', 'H₂(g)', 'I₂(g)', '2HI(g)'].forEach((h, i) => T(iceG, cols[i], -87, h, { size: 17.5, weight: 800, anchor: 'middle', fill: i === 0 ? '#94A3B8' : '#FFE45C' }));

  const iceRows = [
    [-68, 'Initial',  '0.200',     '0.200',     '0',    '#7DD3FC'],
    [-26, 'Change',   '− x',       '− x',       '+ 2x', '#FDBA74'],
    [16,  'Equilib.', '0.200 − x', '0.200 − x', '2x',   '#56D69B'],
  ].map(([y, lbl, v1, v2, v3, col]) => {
    const rg = G(iceG);
    E('rect', { x: -322, y, width: 644, height: 38, rx: 6, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 1.5 }, rg);
    T(rg, cols[0], y + 25, lbl, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    [v1, v2, v3].forEach((v, i) => T(rg, cols[i + 1], y + 25, v, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    return rg;
  });

  // Perfect-square algebra box beneath table
  const algG = G(iceG);
  E('rect', { x: -322, y: 68, width: 644, height: 136, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, algG);
  T(algG, -298, 100, '1. K_c = 49.0 = **(2x)² / (0.200 − x)²**   (perfect square!)', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(algG, -298, 134, '2. Take √ both sides: **7.00 = 2x / (0.200 − x)**  ⇒  9x = 1.40', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(algG, -298, 172, '3. x = 0.1556 mol dm⁻³  ⇒  **[HI]_eq = 2x = 0.311 mol dm⁻³**!', { size: 19.5, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 4. Gibbs-Equilibrium Bridge ('gibbs1')
  const gb1 = G(d.fg);
  E('rect', { x: -350, y: -205, width: 700, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, gb1);
  T(gb1, 0, -158, 'THERMODYNAMICS MEETS EQUILIBRIUM  [HL]', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -245, y: -116, width: 490, height: 86, rx: 16, fill: 'rgba(245,183,49,0.2)', stroke: '#F5B731', 'stroke-width': 3.5 }, gb1);
  T(gb1, 0, -60, 'ΔG⊖  =  − R T ln K', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const multChip = chip(gb1, '⚠ UNIT TRAP: CONVERT ΔG⊖ FROM kJ mol⁻¹ TO J mol⁻¹ (× 1000)!', { size: 17.5, fill: '#7F1D1D', stroke: '#EF4444', sw: 3, color: '#FFE45C' });
  tr(multChip, 0, 14);

  E('rect', { x: -312, y: 54, width: 624, height: 112, rx: 14, fill: 'rgba(30,41,59,0.8)', stroke: '#38BDF8', 'stroke-width': 2.8 }, gb1);
  T(gb1, 0, 92, 'R = **8.31 J K⁻¹ mol⁻¹**    ·    T in **Kelvin (K)**    ·    ΔG⊖ in **J mol⁻¹**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(gb1, 0, 132, 'Rearranged:   ln K = −ΔG⊖ / (R T)   ⇒   K = e^(−ΔG⊖ / R T)', { size: 18.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 5. Three-Zone Sign Chart + ΔG = 0 vs ΔG⊖ ('signs')
  const sgG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, sgG);
  T(sgG, 0, -168, 'SIGN CORRESPONDENCE [HL]: ΔG⊖  vs  K', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  [[-118, 'ΔG⊖ < 0', 'ln K > 0', 'K > 1', 'PRODUCTS favoured at equilibrium', '#56D69B'],
   [-46,  'ΔG⊖ = 0', 'ln K = 0', 'K = 1', 'Neither side favoured', '#F5B731'],
   [26,   'ΔG⊖ > 0', 'ln K < 0', '0 < K < 1', 'REACTANTS favoured at equilibrium', '#EF4444']].forEach(([y, gS, lS, kS, desc, col]) => {
    E('rect', { x: -320, y, width: 640, height: 58, rx: 12, fill: 'rgba(30,41,59,0.85)', stroke: col, 'stroke-width': 2.8 }, sgG);
    T(sgG, -296, y + 36, gS, { size: 20, weight: 800, fill: col });
    T(sgG, -172, y + 36, '⇔ ' + lS + ' ⇔ ' + kS, { size: 18.5, weight: 800, fill: '#FFFFFF' });
    T(sgG, 304, y + 36, desc, { size: 16.5, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
  });

  E('rect', { x: -320, y: 106, width: 640, height: 82, rx: 14, fill: 'rgba(88,28,135,0.35)', stroke: '#A78BFA', 'stroke-width': 2.8 }, sgG);
  T(sgG, 0, 140, 'SUBTLE IB DISTINCTION:', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sgG, 0, 170, 'At equilibrium, instantaneous **ΔG = 0** — standard **ΔG⊖** is non-zero & sets **K**!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#DDD6FE', font: FB });

  // 6. Worked ΔG⊖ -> K Calculation ('gibbs2')
  const gb2Steps = ibchmSteps(d.fg, 'WORKED ΔG⊖ → K [HL]: 298 K, ΔG⊖ = −16.5 kJ mol⁻¹', [
    ['× 1000', 'ΔG⊖ = −16.5 × 1000 = **−16,500 J mol⁻¹**'],
    ['FIND ln K', 'ln K = 16,500 / (8.31×298) = **6.663**'],
    ['FIND K', 'K = e^(6.663) = **783**  (3 s.f.)'],
    ['VERIFY', 'ΔG⊖ < 0 MUST give **K > 1** — **783 > 1** ✓'],
  ], { w: 720, stroke: IBCHM.teal });

  d.shot(0, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ice1') - 0.05, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ice2') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('gibbs1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('signs') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('gibbs2') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(qG, at('qvs') + 0.05, end('qvs') + 0.2, 780, 380);
  d.pop(icRule, at('ice1') + 0.05, end('ice1') + 0.2, 780, 385);
  d.pop(iceG, at('ice2') + 0.05, end('ice2') + 0.2, 780, 385);
  d.pop(gb1, at('gibbs1') + 0.05, end('gibbs1') + 0.2, 780, 380);
  d.pop(sgG, at('signs') + 0.05, end('signs') + 0.2, 785, 380);
  d.pop(gb2Steps, at('gibbs2') + 0.05, end('gibbs2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('qvs') && t <= end('qvs') + 0.3) {
      qBoxes.forEach((cg, i) => op(cg, P(t, at('qvs') + 0.25 + i * 0.6, 0.45, pop)));
    }
    if (t >= at('ice1') && t <= end('ice1') + 0.3) {
      const f = clamp((t - at('ice1')) / Math.max(1, end('ice1') - at('ice1')));
      icRule.step(1 + f * 4.5);
    }
    if (t >= at('ice2') && t <= end('ice2') + 0.3) {
      iceRows.forEach((rg, i) => op(rg, P(t, at('ice2') + 0.25 + i * 0.55, 0.4, pop)));
      op(algG, P(t, mid('ice2', 0.4), 0.5, pop));
    }
    if (t >= at('gibbs2') && t <= end('gibbs2') + 0.35) {
      const f = clamp((t - at('gibbs2')) / Math.max(1, end('gibbs2') - at('gibbs2')));
      gb2Steps.step(1 + f * 4.5);
    }
  };
});
