/* Scene 2: R2.2 Collision theory & Maxwell–Boltzmann [SL].
   Stoichiometric reaction rate tangent curve (2N2O5 -> 4NO2 + O2), Experimental rate techniques
   matrix, Dual Gas-Volume Curve comparison (50cm3 1M vs 25cm3 2M -> same 0.0500 mol H2 plateau),
   F-E-O Collision Chamber (particleBox), 300 K -> 310 K exponential tail paradox, and
   SHOWPIECE Live Animated Maxwell–Boltzmann Distribution (T1 vs T2 + sliding vertical Ea(cat) line)! */
scene('kinetics', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Defining Rate & Stoichiometric Rates ('rate1')
  const rtG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, rtG);
  T(rtG, 0, -170, 'MEASURING REACTION RATE  ·  mol dm⁻³ s⁻¹', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Concentration vs Time decay curve + initial tangent at t=0
  E('line', { x1: -312, y1: 110, x2: -22, y2: 110, stroke: '#94A3B8', 'stroke-width': 3 }, rtG);
  E('line', { x1: -312, y1: 110, x2: -312, y2: -120, stroke: '#94A3B8', 'stroke-width': 3 }, rtG);
  T(rtG, -165, 138, 'Time, t (s)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(rtG, -330, -10, '[R]', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const decCurve = E('path', { d: 'M-312,-96 Q-245,42 -42,96', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, rtG);
  const tang0 = E('line', { x1: -312, y1: -96, x2: -206, y2: 106, stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-dasharray': '7 4' }, rtG);
  T(rtG, -210, -74, 'Initial rate (t=0)\nSteepest tangent!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right: Formula + 2N2O5 -> 4NO2 + O2 ratio card
  E('rect', { x: 8, y: -124, width: 320, height: 102, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.8 }, rtG);
  T(rtG, 168, -90, 'rate = −Δ[R]/Δt = +Δ[P]/Δt', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rtG, 168, -52, 'Always expressed POSITIVE!', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 8, y: -4, width: 320, height: 146, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.8 }, rtG);
  T(rtG, 168, 26, '2N₂O₅(g) → 4NO₂(g) + O₂(g)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rtG, 26, 58, '• N₂O₅: **2.00 × 10⁻³** mol dm⁻³ s⁻¹\n• NO₂ (×2): **4.00 × 10⁻³**\n• O₂ (×½): **1.00 × 10⁻³**', { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const rtFoot = chip(rtG, 'Gradient flattens horizontally once the limiting reactant runs out!', { size: 17.5, fill: '#1E293B', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(rtFoot, 0, 174);

  // 2. Experimental Rate Techniques Matrix ('tech')
  const techSteps = ibchmSteps(d.fg, 'CHOOSING AN EXPERIMENTAL RATE TECHNIQUE', [
    ['SYRINGE', 'Gas volume — note **CO₂** slightly soluble'],
    ['MASS LOSS', 'Dense gas (**CO₂, O₂**) + cotton; NOT **H₂**'],
    ['COLORIMETRY', 'Coloured (**I₂, Br₂, MnO₄⁻**) · **A ∝ c**'],
    ['CONDUCTIV.', 'Changing ion conc — keep **T constant**'],
    ['CLOCK (1/t)', 'Sharp endpoint (**S** / I₂) at **< 10%**'],
  ], { w: 720, stroke: IBCHM.sky });

  // 3. Animated Dual Gas-Volume Curves ('curve')
  const cvG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, cvG);
  T(cvG, 0, -170, 'GAS-VOLUME CURVES — EXCESS Mg + HCl (298 K)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes (x = -295..255, y = -115..118)
  E('line', { x1: -295, y1: 118, x2: 265, y2: 118, stroke: '#94A3B8', 'stroke-width': 3 }, cvG);
  E('line', { x1: -295, y1: 118, x2: -295, y2: -125, stroke: '#94A3B8', 'stroke-width': 3 }, cvG);
  T(cvG, -15, 146, 'Time, t (s)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(cvG, -322, -6, 'V(H₂)', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0' });

  // Same final plateau line at y = -76
  E('line', { x1: -295, y1: -76, x2: 255, y2: -76, stroke: '#56D69B', 'stroke-width': 2.2, 'stroke-dasharray': '7 5' }, cvG);
  T(cvG, 252, -88, 'SAME FINAL VOLUME  (both = 0.0500 mol HCl!)', { size: 15.5, weight: 800, anchor: 'end', fill: '#56D69B' });

  // Exp 2 (steeper, plateaus early): 25 cm3 2.00 M
  const exp2P = E('path', { d: 'M-295,118 C-255,-20 -185,-76 -105,-76 L250,-76', fill: 'none', stroke: '#F97316', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, cvG);
  // Exp 1 (gentler, plateaus later): 50 cm3 1.00 M
  const exp1P = E('path', { d: 'M-295,118 C-215,15 -95,-76 65,-76 L250,-76', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, cvG);

  T(cvG, -165, -24, 'Exp 2: 25 cm³ 2.00 M\n(steeper, finishes 1st!)', { size: 16, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(cvG, -10, 42, 'Exp 1: 50 cm³ 1.00 M\n(gentler initial gradient)', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  const cvFoot = chip(cvG, 'Check TWO things: initial gradient (kinetics) + final plateau (limiting n)!', { size: 17, fill: '#1E293B', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(cvFoot, 0, 178);

  // 4. Collision Theory F-E-O Chamber ('coll')
  const colG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, colG);
  T(colG, 0, -168, 'COLLISION THEORY  ·  LOCK IN  F – E – O!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pBox = particleBox(colG, 220, 215, { n: 22, r: 9, color: '#A78BFA', dark: '#6D28D9', state: 'gas', seed: 42 });
  tr(pBox, -315, -120);
  T(colG, -205, 122, 'Gas / Solution Collisions', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: F, E, O cards
  [[-118, 'F', 'FREQUENCY', 'Higher conc / pressure / surface area\n→ more successful collisions PER SECOND', '#38BDF8'],
   [-16,  'E', 'ENERGY  E ≥ E_a', 'Must overcome activation energy\nto break/weaken bonds into TS', '#F5B731'],
   [86,   'O', 'ORIENTATION', 'Correct steric collision geometry\nso reactive sites align!', '#56D69B']].forEach(([y, ch, title, desc, col]) => {
    E('rect', { x: -68, y, width: 390, height: 88, rx: 14, fill: 'rgba(30,41,59,0.85)', stroke: col, 'stroke-width': 2.8 }, colG);
    E('circle', { cx: -32, cy: y + 44, r: 22, fill: col }, colG);
    T(colG, -32, y + 52, ch, { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(colG, 2, y + 28, title, { size: 17.5, weight: 800, fill: col });
    T(colG, 2, y + 52, desc, { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
  });

  // 5. 300 K -> 310 K Exponential Tail Paradox ('tjump')
  const tjG = G(d.fg);
  E('rect', { x: -350, y: -205, width: 700, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.rose, 'stroke-width': 4 }, tjG);
  T(tjG, 0, -158, 'WHY DOES A +10 K RISE DOUBLE REACTION RATE?', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tjG, 0, -120, 'Raising gas temperature from  300 K  →  310 K:', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const tjItems = [
    [-225, '+3.3%', 'Average E_k\n(310 / 300)', '#38BDF8'],
    [0,    '+1.6%', 'Average speed\n(√(310/300))', '#A78BFA'],
    [225,  '~200%', 'Reaction RATE!\n(Tail E ≥ E_a!)', '#56D69B'],
  ].map(([cx, big, sub, col]) => {
    const cg = G(tjG);
    E('rect', { x: cx - 98, y: -88, width: 196, height: 178, rx: 16, fill: 'rgba(30,41,59,0.85)', stroke: col, 'stroke-width': 3.5 }, cg);
    T(cg, cx, -12, big, { size: 42, weight: 800, anchor: 'middle', fill: col });
    T(cg, cx, 36, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return cg;
  });

  const tjFoot = chip(tjG, 'Dominant effect: exponential growth in FRACTION of particles with E ≥ E_a!', { size: 17.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(tjFoot, 0, 146);

  // 6 & 7. SHOWPIECE: Live Animated Maxwell–Boltzmann Distribution ('mb1' + 'mb2')
  const mbG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, mbG);
  const mbHead = T(mbG, 0, -188, 'MAXWELL–BOLTZMANN DISTRIBUTION  ·  T₁ vs T₂ > T₁', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: origin at (-290, 128), x goes to 305, y goes to -142
  E('line', { x1: -290, y1: 128, x2: 312, y2: 128, stroke: '#CBD5E1', 'stroke-width': 3 }, mbG);
  E('line', { x1: -290, y1: 128, x2: -290, y2: -146, stroke: '#CBD5E1', 'stroke-width': 3 }, mbG);
  T(mbG, -290, 152, '0', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(mbG, 10, 162, 'Kinetic Energy (E) →', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(mbG, -322, -10, 'N', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // Shaded green extra catalyst area (x = 45..295, under T2)
  const catFill = E('path', { d: 'M45,128 L45,44 C95,68 175,104 295,120 L295,128 Z', fill: '#10B981', opacity: 0.35 }, mbG);
  // Shaded red high-energy tail past uncat Ea (x = 148..295, under T2)
  const hotFill = E('path', { d: 'M148,128 L148,80 C192,98 242,113 295,120 L295,128 Z', fill: '#EF4444', opacity: 0.42 }, mbG);

  // T1 cooler curve (tall, left peak at x = -150, y = -114)
  const mbT1 = E('path', { d: 'M-290,128 C-250,124 -210,-114 -150,-114 C-88,-114 -35,34 65,98 C135,120 215,124 295,125', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, mbG);
  // T2 hotter curve (lower, rightward peak at x = -72, y = -48; higher tail!)
  const mbT2 = E('path', { d: 'M-290,128 C-232,124 -165,-48 -72,-48 C20,-48 92,46 175,92 C225,112 262,118 295,121', fill: 'none', stroke: '#F97316', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, mbG);

  T(mbG, -150, -126, 'T₁ (cooler)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const lblT2 = T(mbG, -48, -62, 'T₂ > T₁ (lower & right!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FDBA74' });

  // Vertical uncatalysed Ea line at x = 148
  E('line', { x1: 148, y1: -124, x2: 148, y2: 128, stroke: '#EF4444', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, mbG);
  T(mbG, 148, 148, 'E_a (uncat.)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Animated vertical catalysed Ea line (slides left from 148 to 45 on mb2!)
  const catLine = E('line', { x1: 148, y1: -124, x2: 148, y2: 128, stroke: '#56D69B', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, mbG);
  const catLbl = T(mbG, 45, 148, 'E_a (cat.)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const catArrow = arrow(mbG, 142, -96, 52, -96, { color: '#56D69B', width: 4, head: 13 });

  // Legend / bottom chip
  const mbFoot1 = chip(mbG, 'Starts at (0,0) · Same total area · Never touches x-axis!', { size: 17.5, fill: '#1E293B', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(mbFoot1, 0, 198);
  const mbFoot2 = chip(mbG, 'Catalyst: curve UNCHANGED · E_a shifts LEFT · ΔH same! (Pt/Rh & enzymes)', { size: 15.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFE45C' });
  tr(mbFoot2, 0, 198);

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('tech') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('curve') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('coll') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('tjump') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 435, s: 1.0, mood: 'shock' } } })
    .shot(at('mb1') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mb2') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(rtG, at('rate1') + 0.05, end('rate1') + 0.2, 780, 380);
  d.pop(techSteps, at('tech') + 0.05, end('tech') + 0.2, 780, 385);
  d.pop(cvG, at('curve') + 0.05, end('curve') + 0.2, 780, 380);
  d.pop(colG, at('coll') + 0.05, end('coll') + 0.2, 780, 380);
  d.pop(tjG, at('tjump') + 0.05, end('tjump') + 0.2, 785, 380);
  d.pop(mbG, at('mb1') + 0.05, end('mb2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('rate1') && t <= end('rate1') + 0.3) {
      attr(decCurve, 'stroke-dashoffset', (1 - P(t, at('rate1') + 0.25, 1.4, easeOut)).toFixed(4));
      op(tang0, P(t, at('rate1') + 0.8, 0.5, linear));
    }
    if (t >= at('tech') && t <= end('tech') + 0.3) {
      const f = clamp((t - at('tech')) / Math.max(1, end('tech') - at('tech')));
      techSteps.step(1 + f * 5.2);
    }
    if (t >= at('curve') && t <= end('curve') + 0.3) {
      attr(exp1P, 'stroke-dashoffset', (1 - P(t, at('curve') + 0.3, 1.6, easeOut)).toFixed(4));
      attr(exp2P, 'stroke-dashoffset', (1 - P(t, at('curve') + 0.65, 1.3, easeOut)).toFixed(4));
    }
    if (t >= at('coll') && t <= end('coll') + 0.3) {
      pBox.set('gas', t, 0.65);
    }
    if (t >= at('tjump') && t <= end('tjump') + 0.3) {
      tjItems.forEach((cg, i) => op(cg, P(t, at('tjump') + 0.25 + i * 0.6, 0.45, pop)));
    }
    if (t >= at('mb1') && t <= end('mb2') + 0.35) {
      const p1 = P(t, at('mb1') + 0.2, 1.4, easeOut);
      const p2 = P(t, mid('mb1', 0.4), 1.4, easeOut);
      attr(mbT1, 'stroke-dashoffset', (1 - p1).toFixed(4));
      attr(mbT2, 'stroke-dashoffset', (1 - p2).toFixed(4));
      op(lblT2, p2 > 0.3 ? 1 : 0);
      op(hotFill, p2 > 0.7 ? 0.42 : 0);

      const onCat = t >= at('mb2') - 0.05;
      const pCat = onCat ? P(t, at('mb2') + 0.35, 1.1, easeOut) : 0;
      const cx = lerp(148, 45, pCat);
      attr(catLine, 'x1', cx); attr(catLine, 'x2', cx);
      op(catLine, onCat ? 1 : 0);
      op(catLbl, pCat > 0.75 ? 1 : 0);
      op(catFill, pCat > 0.65 ? 0.35 : 0);
      op(catArrow, onCat ? 1 : 0);
      catArrow.set(pCat);
      op(mbFoot1, onCat ? 0 : 1);
      op(mbFoot2, onCat ? 1 : 0);
      setText(mbHead, onCat ? 'CATALYST EFFECT: CURVE UNCHANGED · E_a SHIFTS LEFT!'
        : 'MAXWELL–BOLTZMANN DISTRIBUTION  ·  T₁ vs T₂ > T₁');
    }
  };
});
