/* Scene 5: S3.1 Crystal field splitting & colour [HL].
   Copper(II) 3-colour test-tube lab puzzle + colourless Zn²⁺, SHOWPIECE 1: Animated Octahedral
   3d Crystal Field Splitting (5 degenerate → 3 t_2g + 2 e_g) + incoming sineWave photon &
   jumping d-electron ('split' + 'dd'), d⁰/d¹⁰ colourless + KMnO₄ LMCT bonus ('nocol'),
   SHOWPIECE 2: Interactive 6-Sector IB Complementary Colour Wheel with laser across
   610 nm Orange → Blue ('wheel'), [Ti(H₂O)₆]³⁺ 510 nm → 235 kJ mol⁻¹ calculation ('tiwork'),
   Spectrochemical series ladder ('specser'), and 4 ΔE Factors grid ('factors'). */
scene('colour', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('stage', ibchmStageBg(d.bg));
  d.add('room', ibchmRoom(d.bg));
  d.who('aaron'); d.who('orbital'); d.who('dr_siva'); d.who('mech'); d.who('enthalpy');

  // 1. Copper(II) 3-Colour Test Tube Lab Puzzle ('cucase')
  const cuG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, cuG);
  T(cuG, 0, -172, '[HL] SAME Cu²⁺ ION, THREE COLOURS — YET Zn²⁺ HAS NONE!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tubes = [
    ['[Cu(H₂O)₆]²⁺', 'Pale blue', '#60A5FA', -234],
    ['[Cu(NH₃)₄(H₂O)₂]²⁺', 'Deep royal blue', '#1D4ED8', -78],
    ['[CuCl₄]²⁻', 'Yellow-green', '#A3E635', 78],
    ['[Zn(H₂O)₆]²⁺', 'COLOURLESS', '#CBD5E1', 234],
  ];
  const cuEls = tubes.map(([fm, colTxt, liq, x]) => {
    const tg = G(cuG);
    tr(tg, x, -18);
    const tt = testTube(tg, 54, 170, { level: 0.68, liquid: liq, opacity: liq === '#CBD5E1' ? 0.22 : 0.88 });
    tr(tt, 0, -10);
    T(tg, 0, 108, fm, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(tg, 0, 136, colTxt, { size: 16.5, weight: 800, anchor: 'middle', fill: liq === '#1D4ED8' ? '#93C5FD' : liq, font: FB });
    return tg;
  });
  T(cuG, 0, 180, 'Swapping ligands shifts ΔE — Zn²⁺ (3d¹⁰) has no empty upper d orbital!', { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. SHOWPIECE 1: Animated Octahedral d-Orbital Splitting + d–d Transition ('split' + 'dd')
  const splG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, splG);
  const splHead = T(splG, 0, -188, '[HL] OCTAHEDRAL CRYSTAL FIELD SPLITTING (ΔE)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Energy axis
  E('line', { x1: -308, y1: 118, x2: -308, y2: -135, stroke: '#94A3B8', 'stroke-width': 3 }, splG);
  E('polygon', { points: '-315,-128 -308,-144 -301,-128', fill: '#94A3B8' }, splG);
  T(splG, -326, -10, 'E', { size: 22, weight: 800, anchor: 'middle', fill: '#94A3B8' });

  // Left: 5 degenerate free-ion 3d orbitals
  T(splG, -205, -28, 'Free ion (5 degenerate)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  for (let i = 0; i < 5; i++) {
    E('line', { x1: -280 + i * 32, y1: 4, x2: -256 + i * 32, y2: 4, stroke: '#94A3B8', 'stroke-width': 5, 'stroke-linecap': 'round' }, splG);
  }
  // Dashed guides to split levels
  const gTop = E('line', { x1: -120, y1: 4, x2: -28, y2: -84, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, splG);
  const gBot = E('line', { x1: -120, y1: 4, x2: -28, y2: 68, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, splG);

  // Upper e_g set (2 orbitals)
  const egGrp = G(splG);
  T(egGrp, 52, -112, 'Higher e_g (d_x²−y², d_z²)', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('line', { x1: -12, y1: -84, x2: 40, y2: -84, stroke: '#FF6B6B', 'stroke-width': 6, 'stroke-linecap': 'round' }, egGrp);
  E('line', { x1: 64, y1: -84, x2: 116, y2: -84, stroke: '#FF6B6B', 'stroke-width': 6, 'stroke-linecap': 'round' }, egGrp);

  // Lower t_2g set (3 orbitals)
  const t2gGrp = G(splG);
  E('line', { x1: -28, y1: 68, x2: 18, y2: 68, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, t2gGrp);
  E('line', { x1: 30, y1: 68, x2: 76, y2: 68, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, t2gGrp);
  E('line', { x1: 88, y1: 68, x2: 134, y2: 68, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, t2gGrp);
  T(t2gGrp, 53, 102, 'Lower t_2g (d_xy, d_xz, d_yz)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Double-headed ΔE bracket on right + jumping electron + incoming photon sineWave
  E('line', { x1: 156, y1: -80, x2: 156, y2: 64, stroke: '#FFE45C', 'stroke-width': 3 }, splG);
  T(splG, 240, -18, 'ΔE = hν = hc/λ', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const photW = sineWave(splG, { w: 118, amp: 14, wl: 34, color: '#FB923C', width: 4 });
  tr(photW, 180, 20);
  const jumpEl = G(splG);
  E('circle', { r: 10, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, jumpEl);
  T(jumpEl, 0, 5, 'e⁻', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Bottom 4-step strip (updates on 'dd')
  E('rect', { x: -328, y: 124, width: 656, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#64748B', 'stroke-width': 2 }, splG);
  const splBot1 = T(splG, 0, 156, '6 ligands on ±x, ±y, ±z axes repel e_g directly (↑) vs t_2g between axes (↓)', { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const splBot2 = T(splG, 0, 188, 'Visible light gap ΔE ≈ 150–300 kJ mol⁻¹', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Colourless d⁰ / d¹⁰ + KMnO₄ LMCT Bonus ('nocol')
  const cNocol = ibchmCard(d.fg,
    '**[HL] WHY d⁰ AND d¹⁰ COMPLEXES ARE COLOURLESS:**\n• **d⁰ (Sc³⁺, Ti⁴⁺):** NO d electrons to promote!\n• **d¹⁰ (Cu⁺, Zn²⁺):** NO vacant upper d orbital to jump into!\n• **Bonus:** **KMnO₄** (Mn +7, **3d⁰**) is intense purple via **ligand-to-metal charge transfer (LMCT)**, NOT d–d!',
    { w: 715, size: 22.5, tab: 'COLOURLESS EXCEPTIONS', tabCol: '#6D28D9', stroke: IBCHM.violet, boldFill: '#FFE45C' });

  // 4. SHOWPIECE 2: 6-Sector IB Complementary Colour Wheel ('wheel')
  const whG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, whG);
  T(whG, 0, -188, '[HL] IB COMPLEMENTARY COLOUR WHEEL — CROSS THE CENTRE!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wheelC = G(whG);
  tr(wheelC, -110, 16);
  const R = 148;
  const sectors = [
    ['Red', '647–700', -90, -30, '#EF4444', '#FFFFFF'],
    ['Orange', '585–647', -30, 30, '#F97316', '#FFFFFF'],
    ['Yellow', '575–585', 30, 90, '#FACC15', '#1E293B'],
    ['Green', '491–575', 90, 150, '#22C55E', '#FFFFFF'],
    ['Blue', '424–491', 150, 210, '#3B82F6', '#FFFFFF'],
    ['Violet', '400–424', 210, 270, '#8B5CF6', '#FFFFFF'],
  ];
  sectors.forEach(([nm, wl, a0, a1, fill, ink]) => {
    const r0 = a0 * Math.PI / 180, r1 = a1 * Math.PI / 180, rm = (r0 + r1) / 2;
    const x0 = Math.cos(r0) * R, y0 = Math.sin(r0) * R, x1 = Math.cos(r1) * R, y1 = Math.sin(r1) * R;
    E('path', { d: `M0,0 L${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 0,1 ${x1.toFixed(1)},${y1.toFixed(1)} Z`, fill, stroke: '#0F172A', 'stroke-width': 3 }, wheelC);
    const lx = Math.cos(rm) * (R * 0.68), ly = Math.sin(rm) * (R * 0.68);
    T(wheelC, lx, ly - 3, nm, { size: 17, weight: 800, anchor: 'middle', fill: ink });
    T(wheelC, lx, ly + 15, wl, { size: 12.5, weight: 700, anchor: 'middle', fill: ink, font: FB });
  });
  E('circle', { r: 38, fill: '#0F172A', stroke: '#FFFFFF', 'stroke-width': 3 }, wheelC);
  T(wheelC, 0, -3, 'OPPOSITE', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wheelC, 0, 13, '= SEEN', { size: 12, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Animated diameter arrow Orange (0 deg) -> Blue (180 deg)
  const wheelLaser = arrow(wheelC, 118, 0, -118, 0, { color: '#FFE45C', width: 6 });

  // Right legend panel inside whG
  E('rect', { x: 64, y: -136, width: 266, height: 300, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#64748B', 'stroke-width': 2 }, whG);
  T(whG, 197, -96, 'OPPOSITE PAIRS', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(whG, 197, -50, 'Red  ↔  Green\nOrange  ↔  Blue\nYellow  ↔  Violet', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 36 });
  E('rect', { x: 82, y: 66, width: 230, height: 80, rx: 12, fill: 'rgba(37,99,235,0.35)', stroke: '#38BDF8', 'stroke-width': 2.5 }, whG);
  T(whG, 197, 98, 'Absorb 610 nm Orange', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDBA74', font: FB });
  T(whG, 197, 128, '→ Observe BLUE!', { size: 20, weight: 800, anchor: 'middle', fill: '#93C5FD' });

  // 5. Worked Calculation [Ti(H₂O)₆]³⁺ ('tiwork')
  const tiSteps = ibchmSteps(d.fg, '[HL] WORKED ΔE: PURPLE [Ti(H₂O)₆]³⁺ (λ = 510 nm)', [
    ['λ → m', '510 nm (green)  =  **5.10 × 10⁻⁷ m**'],
    ['1 PHOTON', 'E = hc / λ  =  **3.90 × 10⁻¹⁹ J**'],
    ['1 MOLE', '× N_A (6.02×10²³) ÷ 1000  =  **235 kJ mol⁻¹**'],
    ['CHECK', 'Quick check: **119,700 / 510 = 235 kJ mol⁻¹**'],
  ], { w: 725, stroke: IBCHM.gold });

  // 6. Spectrochemical Series Ladder ('specser')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, spG);
  T(spG, 0, -172, '[HL] SPECTROCHEMICAL SERIES — LARGER ΔE ↔ SHORTER λ!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ligs = ['I⁻', 'Br⁻', 'Cl⁻', 'F⁻', 'OH⁻', 'H₂O', 'NH₃', 'en', 'CO≈CN⁻'];
  ligs.forEach((lg, i) => {
    const x = -290 + i * 71;
    const isKey = lg === 'H₂O' || lg === 'NH₃' || lg === 'CO≈CN⁻';
    const w = lg === 'CO≈CN⁻' ? 84 : 58;
    E('rect', { x: x - w / 2, y: -92, width: w, height: 52, rx: 10, fill: isKey ? 'rgba(56,189,248,0.28)' : 'rgba(255,255,255,0.08)', stroke: isKey ? '#38BDF8' : '#64748B', 'stroke-width': isKey ? 3 : 2 }, spG);
    T(spG, x, -60, lg, { size: lg === 'CO≈CN⁻' ? 15 : 18, weight: 800, anchor: 'middle', fill: isKey ? '#FFE45C' : '#FFFFFF' });
  });
  const spArr = arrow(spG, -310, -10, 310, -10, { color: '#56D69B', width: 6 });
  T(spG, -210, 26, 'Weak-field (small ΔE, long λ)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(spG, 200, 26, 'Strong-field (large ΔE, SHORT λ!)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('rect', { x: -322, y: 54, width: 644, height: 126, rx: 14, fill: 'rgba(30,58,138,0.42)', stroke: '#38BDF8', 'stroke-width': 2.5 }, spG);
  T(spG, 0, 90, 'Cu²⁺ LIGAND SWAP:   H₂O  →  NH₃ (stronger field)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, 0, 126, 'ΔE INCREASES  →  absorbs shorter yellow-orange λ (~600 nm)', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(spG, 0, 158, 'Transmitted colour shifts: Pale blue → DEEP ROYAL BLUE!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#93C5FD', font: FB });

  // 7. Four Factors Controlling ΔE ('factors')
  const facG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, facG);
  T(facG, 0, -180, '[HL] ALL FOUR FACTORS CONTROLLING ΔE (& COLOUR)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const facs = [
    ['1. LIGAND IDENTITY', 'Spectrochemical series:\nCl⁻ < H₂O < NH₃ < CN⁻\nStronger field ⇒ larger ΔE', -168, -68, '#38BDF8'],
    ['2. OXIDATION STATE', 'Higher OS pulls ligands closer:\nFe²⁺(aq) pale green vs\nFe³⁺(aq) yellow-brown (ΔE ↑)', 168, -68, '#F5B731'],
    ['3. METAL IDENTITY', 'Nuclear charge & period:\nMn²⁺ pink · Ni²⁺ green · Cu²⁺ blue\nRuby vs Emerald: same Cr³⁺!', -168, 102, '#A78BFA'],
    ['4. GEOMETRY / CN', 'Octahedral splits MORE than\ntetrahedral (Δ_t ≈ 4/9 Δ_o):\n[Co(H₂O)₆]²⁺ pink vs [CoCl₄]²⁻ blue', 168, 102, '#56D69B'],
  ];
  const fCards = facs.map(([hd, body, cx, cy, col]) => {
    const cg = G(facG);
    tr(cg, cx, cy);
    E('rect', { x: -160, y: -74, width: 320, height: 150, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -40, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -4, body, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });
    return cg;
  });

  d.shot(0, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('split') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('dd') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('nocol') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('wheel') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('tiwork') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('specser') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('factors') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cuG, at('cucase') + 0.05, end('cucase') + 0.2, 780, 385);
  d.pop(splG, at('split') + 0.05, end('dd') + 0.2, 780, 385);
  d.pop(cNocol, at('nocol') + 0.05, end('nocol') + 0.2, 780, 380);
  d.pop(whG, at('wheel') + 0.05, end('wheel') + 0.2, 780, 385);
  d.pop(tiSteps, at('tiwork') + 0.05, end('tiwork') + 0.2, 780, 385);
  d.pop(spG, at('specser') + 0.05, end('specser') + 0.2, 780, 385);
  d.pop(facG, at('factors') + 0.05, end('factors') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('cucase') && t <= end('cucase') + 0.3) {
      cuEls.forEach((tg, i) => op(tg, P(t, at('cucase') + 0.1 + i * 0.45, 0.35, pop)));
    }
    if (t >= at('split') && t <= end('dd') + 0.3) {
      const pSplit = P(t, at('split') + 0.3, 1.1, easeOut);
      tr(egGrp, 0, lerp(88, 0, pSplit));
      tr(t2gGrp, 0, lerp(-64, 0, pSplit));
      op(gTop, pSplit); op(gBot, pSplit);
      const onDD = t >= at('dd') - 0.05;
      op(photW, onDD ? 1 : 0);
      if (onDD) {
        photW.set({ phase: t * 2.2 });
        const pj = wave(t - at('dd'), 2.2);
        tr(jumpEl, 14, lerp(68, -84, pj));
        setText(splHead, '[HL] 4-STEP d–d TRANSITION — ABSORB & TRANSMIT (NEVER EMIT!)');
        setText(splBot1, '1. Incomplete d¹–d⁹  ·  2. Ligands split d (ΔE)  ·  3. e⁻ ABSORBS visible photon');
        setText(splBot2, '4. COMPLEMENTARY colour is TRANSMITTED — writing "emits" = 0 marks!');
      } else {
        tr(jumpEl, 14, lerp(4, 68, pSplit));
        setText(splHead, '[HL] OCTAHEDRAL CRYSTAL FIELD SPLITTING (ΔE)');
        setText(splBot1, '6 ligands on ±x, ±y, ±z axes repel e_g directly (↑) vs t_2g between axes (↓)');
        setText(splBot2, 'Visible light gap ΔE ≈ 150–300 kJ mol⁻¹');
      }
    }
    if (t >= at('wheel') && t <= end('wheel') + 0.3) {
      wheelLaser.set(P(t, at('wheel') + 1.2, 0.9, easeOut));
    }
    if (t >= at('tiwork') && t <= end('tiwork') + 0.3) {
      const f = clamp((t - at('tiwork')) / Math.max(1, end('tiwork') - at('tiwork')));
      tiSteps.step(1 + f * 4.5);
    }
    if (t >= at('specser') && t <= end('specser') + 0.3) {
      spArr.set(P(t, at('specser') + 0.25, 1.1, easeOut));
    }
    if (t >= at('factors')) {
      fCards.forEach((cg, i) => op(cg, P(t, at('factors') + 0.1 + i * 0.65, 0.35, pop)));
    }
  };
});
