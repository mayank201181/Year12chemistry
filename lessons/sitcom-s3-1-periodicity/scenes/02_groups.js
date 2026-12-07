/* Scene 2: S3.1 Groups 1, 17 & oxidation states.
   Opposite electronic directions (G1 lose e⁻ vs G17 gain e⁻), G1 + water with bubbling beaker,
   G17 physical state strip at 298 K + London dispersion forces, SHOWPIECE: Halogen displacement
   3 test tubes (orange Br₂, brown/violet I₂, NO REACTION red X), Oxidation state hierarchy,
   3 override alerts (hydrides, peroxides, OF₂), worked OS steps (S₂O₃²⁻, Na₂O₂, Cr₂O₇²⁻),
   and sign-before-digit IUPAC Stock nomenclature. */
scene('groups', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('stage', ibchmStageBg(d.bg));
  d.add('room', ibchmRoom(d.bg));
  d.who('dr_siva'); d.who('enthalpy'); d.who('mech'); d.who('aaron');

  // 1. Opposite Electronic Directions ('dir')
  const cmpDir = ibchmCompare(d.fg,
    { title: 'GROUP 1 METALS (↓ ↑)', col: '#F5B731',
      body: 'React by **LOSING 1 e⁻**\nM → M⁺ + e⁻\nDown group: radius & shielding ↑ → **IE₁ ↓**\nReactivity **INCREASES**!' },
    { title: 'GROUP 17 HALOGENS (↓ ↓)', col: '#38BDF8',
      body: 'React by **GAINING 1 e⁻**\nX₂ + 2e⁻ → 2X⁻\nDown group: radius & shielding ↑ → pull ↓\nOxidizing power **DECREASES**!' },
    { w: 720 });

  // 2. Group 1 + Water with animated bubbling beaker ('g1')
  const g1G = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, g1G);
  T(g1G, 0, -166, 'GROUP 1 ALKALI METALS + WATER', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -320, y: -136, width: 640, height: 64, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, g1G);
  T(g1G, 0, -95, '2M(s) + 2H₂O(l)  →  2MOH(aq) + H₂(g)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Kit beaker with bubbling alkaline solution
  const bk = beaker(g1G, 140, 150, { level: 0.65, liquid: '#8B5CF6', opacity: 0.72 });
  tr(bk, -210, 32);
  const bub = bubbles(g1G, -262, -16, 104, 110, { n: 10, r: 6, color: '#FFE45C', seed: 21 });
  T(g1G, -210, 134, 'pH 12–14 · H₂(g)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Right info block
  E('rect', { x: -108, y: -48, width: 426, height: 220, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#64748B', 'stroke-width': 2 }, g1G);
  T(g1G, 105, -10, 'Reactivity:  Li < Na < K < Rb < Cs', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(g1G, 105, 30, '• Ionic: 2M + 2H₂O → 2M⁺ + 2OH⁻ + H₂\n• Na fizzes vigorously; K burns lilac flame!\n• Melting point DECREASES down Group 1\n  (larger M⁺ cations weaken metallic bond)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 32 });

  // 3. Group 17 Physical States at 298 K ('g17phys')
  const g17pG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, g17pG);
  T(g17pG, 0, -162, 'GROUP 17 HALOGENS AT 298 K — BOILING POINT ↑', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const halCols = [
    ['F₂', 'Pale yellow', 'GAS', '#FEF08A', '#854D0E'],
    ['Cl₂', 'Pale green', 'GAS', '#BBF7D0', '#166534'],
    ['Br₂', 'Red-brown', 'LIQUID', '#FB923C', '#7C2D12'],
    ['I₂', 'Grey-black', 'SOLID†', '#A78BFA', '#3B0764'],
  ];
  const halCards = halCols.map(([sym, colTxt, st, bg, fg], i) => {
    const x = -240 + i * 160;
    const cg = G(g17pG);
    tr(cg, x, -25);
    E('rect', { x: -68, y: -88, width: 136, height: 178, rx: 16, fill: bg, stroke: '#FFFFFF', 'stroke-width': 3 }, cg);
    T(cg, 0, -34, sym, { size: 36, weight: 800, anchor: 'middle', fill: fg });
    T(cg, 0, 12, colTxt, { size: 17.5, weight: 800, anchor: 'middle', fill: fg, font: FB });
    T(cg, 0, 52, st, { size: 20, weight: 800, anchor: 'middle', fill: fg });
    return cg;
  });
  const ldfArr = arrow(g17pG, -295, 98, 295, 98, { color: '#38BDF8', width: 5 });
  T(g17pG, 0, 134, 'Larger electron cloud → stronger London dispersion forces → b.p. ↑', { size: 18.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(g17pG, 0, 168, '†I₂ sublimes to violet vapour on gentle warming', { size: 16.5, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });

  // 4. SHOWPIECE: Halogen Displacement Test Tubes ('g17disp')
  const dispG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, dispG);
  T(dispG, 0, -172, 'HALOGEN DISPLACEMENT — F₂ > Cl₂ > Br₂ > I₂', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tt1 = testTube(dispG, 58, 175, { level: 0.65, liquid: '#FB923C' }); tr(tt1, -210, -28);
  const tt2 = testTube(dispG, 58, 175, { level: 0.65, liquid: '#92400E' }); tr(tt2, 0, -28);
  const tt3 = testTube(dispG, 58, 175, { level: 0.65, liquid: '#94A3B8', opacity: 0.45 }); tr(tt3, 210, -28);
  const xMark = cross(dispG, 26, '#FF6B6B'); tr(xMark, 210, -28);

  T(dispG, -210, 92, 'Cl₂ + 2Br⁻ → Br₂', { size: 18, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(dispG, -210, 118, 'Orange solution', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  T(dispG, 0, 92, 'Cl₂ + 2I⁻ → I₂', { size: 18, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(dispG, 0, 118, 'Brown aq / violet hexane', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  T(dispG, 210, 92, 'I₂ + 2Br⁻ → ✗', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(dispG, 210, 118, 'NO REACTION!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const dispFoot = chip(dispG, 'HIGHER HALOGEN OXIDIZES LOWER HALIDE ION (Br₂ + 2I⁻ → I₂ TOO!)', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFE45C' });
  tr(dispFoot, 0, 168);

  // 5. Oxidation State Rules ('osrules')
  const osSteps = ibchmSteps(d.fg, 'OXIDATION STATE RULES & FIXED BENCHMARKS', [
    ['ELEMENT', 'Uncombined element (O₂, S₈, Fe) = **0**'],
    ['ION', 'Monoatomic ion (Fe³⁺, S²⁻) = **ion charge (+3, −2)**'],
    ['SUM', 'Sum of OS = **0** (neutral) or **ion charge**'],
    ['FIXED', 'G1 **+1** · G2 **+2** · Al **+3** · **F = −1 ALWAYS!**'],
  ], { w: 720, stroke: IBCHM.accent });

  // 6. Three IB Overrides ('oserr')
  const cErr = ibchmCard(d.fg,
    '**THREE OXIDATION-STATE OVERRIDES:**\n• **H = −1** in metal hydrides (**NaH, CaH₂, LiAlH₄**) (else +1)\n• **O = −1** in peroxides (**H₂O₂, Na₂O₂, BaO₂**) (else −2)\n• **O = +2** in **OF₂** (because χ(F) = 4.0 > χ(O) = 3.4!)',
    { w: 710, size: 23.5, tab: 'OVERRIDE ALERT', tabCol: '#B91C1C', stroke: IBCHM.rose, boldFill: '#FFE45C' });

  // 7. Worked OS Examples ('oswork')
  const osWork = ibchmSteps(d.fg, 'WORKED OXIDATION STATE SOLVES (FROM GUIDE)', [
    ['S₂O₃²⁻', '2x + 3(−2) = −2  →  2x = +4  →  **S = +2**'],
    ['Na₂O₂', '2(+1) + 2y = 0  →  2y = −2  →  **O = −1** (peroxide!)'],
    ['Cr₂O₇²⁻', '2x + 7(−2) = −2  →  2x = +12  →  **Cr = +6**'],
  ], { w: 720, stroke: IBCHM.gold });

  // 8. Sign Convention & IUPAC Stock Names ('iupac')
  const cmpIupac = ibchmCompare(d.fg,
    { title: 'OXIDATION STATE', col: '#56D69B',
      body: 'Sign **BEFORE** digit:\n**+6**, **−2**, **+3**\nRoman numerals in IUPAC:\n**K₂Cr₂O₇** = potassium\ndichromate(**VI**)' },
    { title: 'IONIC CHARGE', col: '#38BDF8',
      body: 'Sign **AFTER** digit:\n**2+**, **3−**, **Fe³⁺**\nStock halide example:\n**FeCl₃** = iron(**III**)\nchloride' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('g1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('g17phys') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('g17disp') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('osrules') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('oserr') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('oswork') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('iupac') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(cmpDir, at('dir') + 0.05, end('dir') + 0.2, 780, 385);
  d.pop(g1G, at('g1') + 0.05, end('g1') + 0.2, 780, 385);
  d.pop(g17pG, at('g17phys') + 0.05, end('g17phys') + 0.2, 780, 385);
  d.pop(dispG, at('g17disp') + 0.05, end('g17disp') + 0.2, 780, 385);
  d.pop(osSteps, at('osrules') + 0.05, end('osrules') + 0.2, 780, 385);
  d.pop(cErr, at('oserr') + 0.05, end('oserr') + 0.2, 785, 380);
  d.pop(osWork, at('oswork') + 0.05, end('oswork') + 0.2, 780, 385);
  d.pop(cmpIupac, at('iupac') + 0.05, end('iupac') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('g1') && t <= end('g1') + 0.3) bub.upd(t, 1);
    if (t >= at('g17phys') && t <= end('g17phys') + 0.3) {
      halCards.forEach((cg, i) => op(cg, P(t, at('g17phys') + 0.1 + i * 0.35, 0.35, pop)));
      ldfArr.set(P(t, at('g17phys') + 1.0, 1.0, easeOut));
    }
    if (t >= at('g17disp') && t <= end('g17disp') + 0.3) {
      op(xMark, P(t, at('g17disp') + 2.4, 0.35, pop));
    }
    if (t >= at('osrules') && t <= end('osrules') + 0.3) {
      const f = clamp((t - at('osrules')) / Math.max(1, end('osrules') - at('osrules')));
      osSteps.step(1 + f * 4.2);
    }
    if (t >= at('oswork') && t <= end('oswork') + 0.3) {
      const f = clamp((t - at('oswork')) / Math.max(1, end('oswork') - at('oswork')));
      osWork.step(1 + f * 3.5);
    }
  };
});
