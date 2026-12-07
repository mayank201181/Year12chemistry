/* Scene 6: R1.4 Spontaneity, graphs & kinetics [HL].
   Four Spontaneity Regimes 2x2 matrix, SHOWPIECE Live Animated ΔG vs T Four-Line Plot
   (y = c + mx, gradient = -ΔS, glowing crossover dot T = ΔH/ΔS, phase-change kink callout),
   Haber process worked compromise, Animated Feasibility vs Kinetic Stability (high Ea barrier),
   and Real-world Energetics wrap (cold packs, hand warmers, MRE heaters). */
scene('spontaneity', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Four Spontaneity Regimes 2x2 Matrix ('reg1')
  const regG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, regG);
  T(regG, 0, -176, 'THE FOUR SPONTANEITY REGIMES [HL] — ΔG = ΔH − TΔS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cells = [
    [-168, -58, 'ΔH < 0,  ΔS > 0', 'ALWAYS SPONTANEOUS', '2H₂O₂(l) → 2H₂O(l) + O₂(g)', '#56D69B', 'rgba(20,83,45,0.42)'],
    [168, -58, 'ΔH > 0,  ΔS < 0', 'NEVER SPONTANEOUS', '3O₂(g) → 2O₃(g)', '#EF4444', 'rgba(127,29,29,0.42)'],
    [-168, 108, 'ΔH < 0,  ΔS < 0', 'LOW T ONLY  (T < ΔH/ΔS)', 'N₂(g) + 3H₂(g) → 2NH₃(g)', '#F5B731', 'rgba(120,53,15,0.42)'],
    [168, 108, 'ΔH > 0,  ΔS > 0', 'HIGH T ONLY  (T > ΔH/ΔS)', 'CaCO₃(s) → CaO(s) + CO₂(g)', '#38BDF8', 'rgba(30,58,138,0.45)'],
  ];
  const cellGs = cells.map(([cx, cy, signs, verdict, ex, col, fill]) => {
    const cg = G(regG);
    E('rect', { x: cx - 158, y: cy - 72, width: 316, height: 144, rx: 14, fill, stroke: col, 'stroke-width': 3 }, cg);
    T(cg, cx, cy - 34, signs, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, cx, cy + 6, verdict, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(cg, cx, cy + 44, ex, { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return cg;
  });

  // 2. SHOWPIECE: Animated ΔG vs T Four-Line Linear Plot ('graph1' + 'grad1')
  const grG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, grG);
  const grHead = T(grG, 0, -188, 'ΔG vs T GRAPH [HL] — y = c + m x  (y-int = ΔH · slope = −ΔS)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Plot area: x = -275..125 (width 400), y = -140..136 (ΔG=0 axis at y = -2)
  E('rect', { x: -275, y: -140, width: 400, height: 138, fill: 'rgba(239,68,68,0.12)' }, grG);
  E('rect', { x: -275, y: -2, width: 400, height: 138, fill: 'rgba(86,214,155,0.12)' }, grG);
  T(grG, 118, -118, 'Non-spontaneous (ΔG > 0)', { size: 14.5, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  T(grG, 118, 124, 'Spontaneous (ΔG < 0)', { size: 14.5, weight: 800, anchor: 'end', fill: '#56D69B' });

  // Axes
  E('line', { x1: -275, y1: 138, x2: -275, y2: -146, stroke: '#CBD5E1', 'stroke-width': 3 }, grG);
  E('line', { x1: -275, y1: -2, x2: 135, y2: -2, stroke: '#FFFFFF', 'stroke-width': 3 }, grG);
  T(grG, -290, 4, '0', { size: 16, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  T(grG, -310, -70, 'ΔG', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(grG, 122, -10, 'T (K)', { size: 15, weight: 800, anchor: 'end', fill: '#FFFFFF' });

  // 4 animated lines (pathLength=1)
  const mkLine = (x1, y1, x2, y2, col) => E('path', { d: `M${x1},${y1} L${x2},${y2}`, fill: 'none', stroke: col, 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, grG);
  const lAlways = mkLine(-275, 42, 115, 112, '#56D69B');   // ΔH<0, ΔS>0 (slope -)
  const lNever  = mkLine(-275, -46, 115, -116, '#EF4444'); // ΔH>0, ΔS<0 (slope +)
  const lHighT  = mkLine(-275, -104, 115, 100, '#38BDF8'); // ΔH>0, ΔS>0 (slope -, crosses at x = -76)
  const lLowT   = mkLine(-275, 96, 115, -88, '#F5B731');   // ΔH<0, ΔS<0 (slope +, crosses at x = -71)

  // Glowing crossover dot for High-T line at (-76, -2)
  const xDotGlow = E('circle', { cx: -76, cy: -2, r: 22, fill: glow('#38BDF8') }, grG);
  const xDot = E('circle', { cx: -76, cy: -2, r: 7.5, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, grG);
  const xLbl = chip(grG, 'T = ΔH / ΔS', { size: 14.5, fill: '#1E3A8A', stroke: '#38BDF8', sw: 2, color: '#FFFFFF' });
  tr(xLbl, -182, -18);

  // Right-side legend box (x = 148..334)
  E('rect', { x: 146, y: -140, width: 192, height: 276, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, grG);
  T(grG, 242, -112, 'SLOPE = −ΔS', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [[-74, '#56D69B', 'ΔH<0, ΔS>0', 'Always (slope −)'],
   [-12, '#EF4444', 'ΔH>0, ΔS<0', 'Never (slope +)'],
   [50, '#38BDF8', 'ΔH>0, ΔS>0', 'High T (slope −)'],
   [112, '#F5B731', 'ΔH<0, ΔS<0', 'Low T (slope +)']].forEach(([y, col, top, sub]) => {
    E('line', { x1: 158, y1: y - 8, x2: 184, y2: y - 8, stroke: col, 'stroke-width': 5, 'stroke-linecap': 'round' }, grG);
    T(grG, 192, y - 3, top, { size: 14.5, weight: 800, fill: col });
    T(grG, 192, y + 16, sub, { size: 13.5, weight: 700, fill: '#CBD5E1', font: FB });
  });

  // Bottom callout (swaps on grad1!)
  const grFoot = chip(grG, 'y-intercept = ΔH⊖  ·  gradient = −ΔS⊖  ·  x-intercept = T = ΔH/ΔS', { size: 17.5, fill: '#1E293B', stroke: '#2DD4BF', sw: 2.5, color: '#FFFFFF' });
  tr(grFoot, 0, 186);

  const gradWarn = chip(grG, '⚠ Downward slope ⇒ ΔS > 0!  Phase change (H₂O boiling 373 K) = KINK!', { size: 17, fill: '#7F1D1D', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(gradWarn, 0, 186);

  // 3. Haber Process Worked Compromise ('haber1')
  const habSteps = ibchmSteps(d.fg, 'HABER PROCESS [HL]: N₂(g) + 3H₂(g) → 2NH₃(g)', [
    ['DATA', 'ΔH = **−92.0 kJ** · ΔS = −198 J → **−0.198 kJ**'],
    ['AT 298 K', 'ΔG = −92.0 + 59.0 = **−33.0 kJ mol⁻¹** (yes!)'],
    ['CROSSOVER', 'T = −92.0 / −0.198 ≈ **465 K** (192 °C)'],
    ['INDUSTRY', 'Runs **~700 K** + **Fe catalyst** + high P!'],
  ], { w: 720, stroke: IBCHM.gold });

  // 4. Thermodynamic Feasibility vs Kinetic Stability ('kin1')
  const kinG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, kinG);
  T(kinG, 0, -168, 'FEASIBILITY (ΔG) ≠ RATE (E_a) — KINETIC STABILITY [HL]', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Energy diagram with huge Ea barrier and downhill ΔG
  E('line', { x1: -310, y1: 112, x2: -310, y2: -120, stroke: '#94A3B8', 'stroke-width': 3 }, kinG);
  E('line', { x1: -310, y1: 112, x2: -18, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, kinG);
  E('line', { x1: -292, y1: 12, x2: -222, y2: 12, stroke: '#38BDF8', 'stroke-width': 5 }, kinG);
  T(kinG, -257, 36, 'Reactants', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -110, y1: 86, x2: -30, y2: 86, stroke: '#56D69B', 'stroke-width': 5 }, kinG);
  T(kinG, -70, 106, 'Products', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const eaWall = E('path', { d: 'M-222,12 C-192,12 -184,-108 -166,-108 C-148,-108 -136,86 -110,86', fill: 'none', stroke: '#F5B731', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, kinG);
  arrow(kinG, -166, 12, -166, -104, { color: '#EF4444', width: 4, head: 13 });
  T(kinG, -242, -56, 'HUGE\nE_a!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  arrow(kinG, -92, 12, -92, 82, { color: '#56D69B', width: 4, head: 13 });
  T(kinG, -52, 50, 'ΔG < 0', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right: Examples & Golden 2-word answer
  E('rect', { x: 10, y: -116, width: 312, height: 228, rx: 14, fill: 'rgba(88,28,135,0.28)', stroke: '#A78BFA', 'stroke-width': 3 }, kinG);
  T(kinG, 166, -80, 'SPONTANEOUS YET SLOW:', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kinG, 166, -34, '• Diamond → Graphite\n   ΔG⊖ = −2.9 kJ mol⁻¹\n\n• H₂(g) + ½O₂(g) → H₂O(l)\n   ΔG⊖ = −237 kJ mol⁻¹', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const kinChip = chip(kinG, 'Golden IB answer: HIGH ACTIVATION ENERGY (kinetically stable!)', { size: 18.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(kinChip, 0, 162);

  // 5. Real-World Energetics Wrap ('real1')
  const realCard = ibchmCard(d.fg,
    '**EVERYDAY THERMODYNAMICS:**\n• **Instant Cold Packs:** NH₄NO₃ (**ΔH = +25.7**, endo yet ΔS-driven!)\n• **Hand Warmers:** Supersaturated sodium ethanoate crystallises (**ΔH < 0**)\n• **MRE Meal Heaters:** Mg + 2H₂O → Mg(OH)₂ + H₂ (**ΔH = −353 kJ mol⁻¹**)',
    { w: 715, size: 22, tab: 'REAL-WORLD ENERGETICS', tabCol: '#0F766E', stroke: IBCHM.teal, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('graph1') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('grad1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('haber1') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('kin1') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('real1') - 0.05, { set: 'room', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(regG, at('reg1') + 0.05, end('reg1') + 0.2, 780, 385);
  d.pop(grG, at('graph1') + 0.05, end('grad1') + 0.2, 780, 385);
  d.pop(habSteps, at('haber1') + 0.05, end('haber1') + 0.2, 780, 385);
  d.pop(kinG, at('kin1') + 0.05, end('kin1') + 0.2, 785, 380);
  d.pop(realCard, at('real1') + 0.05, end('real1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('reg1') && t <= end('reg1') + 0.3) {
      const f = clamp((t - at('reg1')) / Math.max(1, end('reg1') - at('reg1')));
      cellGs.forEach((cg, i) => op(cg, clamp((f * 4.4) - i * 0.85)));
    }
    if (t >= at('graph1') && t <= end('grad1') + 0.3) {
      const p1 = P(t, at('graph1') + 0.25, 2.2, easeOut);
      [lAlways, lNever, lHighT, lLowT].forEach((ln, i) => {
        const u = clamp(p1 * 1.5 - i * 0.16);
        attr(ln, 'stroke-dashoffset', (1 - u).toFixed(4));
      });
      const showDot = p1 > 0.65;
      op(xDotGlow, showDot ? 0.8 : 0);
      op(xDot, showDot ? 1 : 0);
      op(xLbl, showDot ? 1 : 0);
      const onGrad = t >= at('grad1') - 0.05;
      op(grFoot, onGrad ? 0 : 1);
      op(gradWarn, onGrad ? 1 : 0);
      setText(grHead, onGrad ? 'GRAPH TRAP: GRADIENT = −ΔS  ·  PHASE CHANGE = KINK!'
        : 'ΔG vs T GRAPH [HL] — y = c + m x  (y-int = ΔH · slope = −ΔS)');
    }
    if (t >= at('haber1') && t <= end('haber1') + 0.3) {
      const f = clamp((t - at('haber1')) / Math.max(1, end('haber1') - at('haber1')));
      habSteps.step(1 + f * 4.5);
    }
    if (t >= at('kin1') && t <= end('kin1') + 0.3) {
      attr(eaWall, 'stroke-dashoffset', (1 - P(t, at('kin1') + 0.3, 1.1, easeOut)).toFixed(4));
    }
  };
});
