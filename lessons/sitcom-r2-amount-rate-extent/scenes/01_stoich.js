/* Scene 1: R2.1 Stoichiometry, yield & titrations [SL].
   Animated Stoichiometry Mole Bridge (m/M, cV, V/22.7 at IB STP + net ionic),
   Ammonia 10g+10g limiting puzzle, Blast Furnace M-D-S & 85.0% yield worked board,
   % Yield vs Atom Economy animated comparison bars (Fe 45.8%, Ferm 51.1%, Add 100%, Ibuprofen),
   Direct Titration check (concordant <=0.10 cm3, cm3/1000, H2SO4 0.0800 M), and
   SHOWPIECE Animated Back-Titration Bar Model splitting excess HCl for 85.5% CaCO3 limestone! */
scene('stoich', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Stoichiometry Mole Bridge + Net Ionic + Avogadro's Law ('bridge')
  const brG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, brG);
  T(brG, 0, -170, 'THE STOICHIOMETRY MOLE BRIDGE  ·  R2.1', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 connected boxes: Known A -> Mole Bridge -> Target B
  E('rect', { x: -328, y: -130, width: 184, height: 124, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, brG);
  T(brG, -236, -98, 'KNOWN A', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(brG, -236, -66, 'n = m / M\nn = c × V(dm³)\nn = V / 22.7 (STP)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const brA1 = arrow(brG, -142, -68, -94, -68, { color: '#38BDF8', width: 4, head: 13 });

  E('rect', { x: -92, y: -124, width: 184, height: 112, rx: 14, fill: 'rgba(245,183,49,0.2)', stroke: '#F5B731', 'stroke-width': 3 }, brG);
  T(brG, 0, -90, 'MOLE BRIDGE', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brG, 0, -56, 'n(A) × (b / a)\n→ n(B)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const brA2 = arrow(brG, 94, -68, 142, -68, { color: '#56D69B', width: 4, head: 13 });

  E('rect', { x: 144, y: -130, width: 184, height: 124, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 3 }, brG);
  T(brG, 236, -98, 'TARGET B', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(brG, 236, -66, 'm = n × M\nc = n / V(dm³)\n% Yield = exp/theor', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Lower two info panels: Net Ionic + IB STP Avogadro
  E('rect', { x: -328, y: 18, width: 316, height: 112, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, brG);
  T(brG, -170, 50, 'NET IONIC EQUATION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(brG, -170, 82, 'Cancel spectator ions:\nH⁺(aq) + OH⁻(aq) → H₂O(l)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 12, y: 18, width: 316, height: 112, rx: 14, fill: 'rgba(45,212,191,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, brG);
  T(brG, 170, 50, "AVOGADRO'S LAW (V ∝ n)", { size: 17.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(brG, 170, 82, 'Gas volume ratio = mole ratio\nIB STP (273 K, 100 kPa): 22.7 dm³', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const brFoot = chip(brG, 'Balanced equations conserve BOTH atoms and total charge!', { size: 18, fill: '#1E293B', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(brFoot, 0, 172);

  // 2. Ammonia 10 g + 10 g Discovery Puzzle ('nh3')
  const nhG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, nhG);
  T(nhG, 0, -162, 'MOLES, NOT GRAMS!  ·  N₂(g) + 3H₂(g) → 2NH₃(g)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -316, y: -124, width: 298, height: 138, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, nhG);
  T(nhG, -167, -90, 'N₂  (LIMITING!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(nhG, -167, -56, '10.0 g ÷ 28.02 g mol⁻¹\n= **0.357 mol N₂**\nRuns out FIRST!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  E('rect', { x: 18, y: -124, width: 298, height: 138, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, nhG);
  T(nhG, 167, -90, 'H₂  (MASSIVE EXCESS)', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(nhG, 167, -56, '10.0 g ÷ 2.02 g mol⁻¹\n= **4.95 mol H₂**\nOnly 3 × 0.357 = 1.07 mol used!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  E('rect', { x: -316, y: 34, width: 632, height: 84, rx: 14, fill: 'rgba(20,83,45,0.52)', stroke: '#56D69B', 'stroke-width': 3 }, nhG);
  T(nhG, 0, 68, 'Max NH₃ = 2 × 0.357 = 0.714 mol × 17.04 = **12.2 g NH₃**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(nhG, 0, 100, '(3.88 mol excess H₂ left unreacted — NEVER 20.0 g!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  const nhFoot = chip(nhG, 'Smallest mass in grams does NOT guarantee limiting reactant!', { size: 18, fill: '#7F1D1D', stroke: '#EF4444', sw: 2.5, color: '#FFE45C' });
  tr(nhFoot, 0, 166);

  // 3. Blast Furnace Worked Example — M-D-S & % Yield ('iron')
  const feSteps = ibchmSteps(d.fg, 'M-D-S WORKED: Fe₂O₃ + 3CO → 2Fe + 3CO₂', [
    ['MOLES', 'Fe₂O₃ = **0.2000 mol** · CO = **0.5002 mol**'],
    ['DIVIDE', '0.2000/1 = 0.200 · CO: **0.5002/3 = 0.1667**'],
    ['LIMITING', '**CO limiting** → n(Fe) = **0.3335 mol**'],
    ['% YIELD', 'm = **18.62 g** → 15.83/18.62 = **85.0%**'],
  ], { w: 720, stroke: IBCHM.gold });

  // 4. % Yield vs Atom Economy Animated Bars ('atom')
  const aeG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, aeG);
  T(aeG, 0, -178, '% YIELD vs % ATOM ECONOMY — GREEN CHEMISTRY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(aeG, 0, -142, '% Atom Economy = [ ΣM(desired product) / ΣM(all reactants) ] × 100%', { size: 17.5, weight: 800, anchor: 'middle', fill: '#DDD6FE', font: FB });

  const bars = [
    [-92, 'Blast Furnace Fe (2Fe / Fe₂O₃+3CO)', 0.458, '45.8%', '#F97316'],
    [-32, 'Glucose Fermentation (2C₂H₅OH / C₆H₁₂O₆)', 0.511, '51.1%', '#F5B731'],
    [28,  'BHC Catalytic Ibuprofen (40% → 77%)', 0.770, '77% (99% rec.)', '#38BDF8'],
    [88,  'Addition: CH₂=CH₂ + H₂O → C₂H₅OH', 1.000, '100%!', '#56D69B'],
  ].map(([y, lbl, val, tag, col]) => {
    T(aeG, -318, y - 8, lbl, { size: 16.5, weight: 700, fill: '#E2E8F0', font: FB });
    const m = meter(aeG, { w: 465, h: 22, color: col, track: '#1E293B' });
    tr(m, -318, y + 4);
    T(aeG, 162, y + 22, tag, { size: 18, weight: 800, fill: col });
    return { m, val };
  });

  const aeNote = chip(aeG, '100% yield can STILL have low atom economy if co-products form!', { size: 17.5, fill: '#1E293B', stroke: '#A78BFA', sw: 2.5, color: '#FFE45C' });
  tr(aeNote, 0, 174);

  // 5. Direct Titration Panel ('titr')
  const tiG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, tiG);
  T(tiG, 0, -168, 'VOLUMETRIC ANALYSIS — DIRECT TITRATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Burette + Conical Flask using kit.js flask()
  const fl = flask(tiG, 0.82, { level: 0.45, liquid: '#38BDF8' });
  tr(fl, -210, 56);
  // Burette stem above flask
  E('rect', { x: -222, y: -130, width: 24, height: 112, rx: 4, fill: 'rgba(200,230,250,0.14)', stroke: '#CFE7F5', 'stroke-width': 3 }, tiG);
  const burLiq = E('rect', { x: -219, y: -112, width: 18, height: 90, fill: '#F472B6', opacity: 0.78 }, tiG);
  E('polygon', { points: '-216,-18 -204,-18 -210,-2', fill: '#CFE7F5' }, tiG);
  const drop = E('circle', { cx: -210, cy: 4, r: 4.5, fill: '#F472B6' }, tiG);
  T(tiG, -210, 162, 'Standard solution\nfrom burette', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right: Rules + Direct H2SO4 worked check
  E('rect', { x: -95, y: -126, width: 416, height: 132, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.8 }, tiG);
  T(tiG, 113, -94, 'GOLDEN TITRATION HABITS', { size: 18.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(tiG, -76, -60, '• Average ONLY **concordant titres (≤ 0.10 cm³)**\n• ALWAYS convert **cm³ ÷ 1000 → dm³**\n• Formula: **n = c × V** (mol dm⁻³ × dm³)', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -95, y: 24, width: 416, height: 148, rx: 14, fill: 'rgba(30,41,59,0.8)', stroke: '#F5B731', 'stroke-width': 2.8 }, tiG);
  T(tiG, 113, 56, 'DIRECT CHECK: H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tiG, -76, 90, 'n(NaOH) = 0.125 × 0.0320 = **0.00400 mol**\n1 : 2 ratio → n(H₂SO₄) = **0.00200 mol**\nc = 0.00200 / 0.0250 = **0.0800 mol dm⁻³**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 6 & 7. SHOWPIECE: Animated Back-Titration Bar Model & Limestone Purity ('back1' + 'back2')
  const btG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, btG);
  const btHead = T(btG, 0, -180, 'BACK-TITRATION BAR MODEL — INSOLUBLE CaCO₃', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(btG, 0, -146, 'Use when sample is insoluble (CaCO₃), slow, or volatile — SUBTRACT BEFORE RATIO!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Full excess HCl bar (x = -310..310, width = 620, y = -112.. -48)
  E('rect', { x: -310, y: -112, width: 620, height: 64, rx: 10, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 2.5 }, btG);
  // Reacted portion: 0.01025 / 0.01250 = 82% -> 508 px; Excess portion: 18% -> 112 px (visual split 430 + 190 for legibility!)
  const barReact = E('rect', { x: -310, y: -112, width: 0, height: 64, rx: 10, fill: '#2563EB' }, btG);
  const barExcess = E('rect', { x: 120, y: -112, width: 0, height: 64, rx: 10, fill: '#F97316' }, btG);
  const lblReact = T(btG, -95, -73, 'n_reacted = 0.01025 mol', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const lblExcess = T(btG, 215, -73, 'excess: 0.00225', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Formula strip right beneath bar
  const subChip = chip(btG, 'n_reacted(HCl) = n_total (0.01250) − n_excess (0.002250) = 0.01025 mol', { size: 17.5, fill: '#1E3A8A', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(subChip, 0, -6);

  // Worked limestone steps panel (reveals on back2)
  const btSteps = G(btG);
  E('rect', { x: -315, y: 36, width: 630, height: 158, rx: 14, fill: 'rgba(20,83,45,0.42)', stroke: '#56D69B', 'stroke-width': 3 }, btSteps);
  T(btSteps, 0, 68, 'LIMESTONE (0.600 g)  ·  CaCO₃(s) + 2HCl(aq) → CaCl₂ + H₂O + CO₂', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(btSteps, -290, 102, '1. 1 : 2 ratio → n(CaCO₃) = 0.01025 ÷ 2 = **0.005125 mol**', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(btSteps, -290, 136, '2. Mass CaCO₃ = 0.005125 × 100.09 = **0.5130 g**', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(btSteps, -290, 172, '3. % Purity = (0.5130 / 0.600) × 100 = **85.5% CaCO₃**!', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('nh3') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('iron') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('atom') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('titr') - 0.05, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('back1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('back2') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(brG, at('bridge') + 0.05, end('bridge') + 0.2, 780, 380);
  d.pop(nhG, at('nh3') + 0.05, end('nh3') + 0.2, 780, 380);
  d.pop(feSteps, at('iron') + 0.05, end('iron') + 0.2, 780, 385);
  d.pop(aeG, at('atom') + 0.05, end('atom') + 0.2, 780, 385);
  d.pop(tiG, at('titr') + 0.05, end('titr') + 0.2, 780, 380);
  d.pop(btG, at('back1') + 0.05, end('back2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('bridge') && t <= end('bridge') + 0.3) {
      brA1.set(P(t, at('bridge') + 0.3, 0.7, easeOut));
      brA2.set(P(t, at('bridge') + 0.9, 0.7, easeOut));
    }
    if (t >= at('iron') && t <= end('iron') + 0.3) {
      const f = clamp((t - at('iron')) / Math.max(1, end('iron') - at('iron')));
      feSteps.step(1 + f * 4.5);
    }
    if (t >= at('atom') && t <= end('atom') + 0.3) {
      bars.forEach((b, i) => b.m.set(b.val * P(t, at('atom') + 0.3 + i * 0.45, 0.9, easeOut)));
    }
    if (t >= at('titr') && t <= end('titr') + 0.3) {
      const ph = (t * 1.4) % 1;
      attr(drop, 'cy', lerp(-2, 54, ph));
      op(drop, ph < 0.9 ? 1 : 0);
      const lvl = 0.45 + 0.14 * P(t, at('titr') + 0.5, 4.0, linear);
      fl.set(lvl, lvl > 0.54 ? '#F472B6' : '#38BDF8');
      attr(burLiq, 'height', lerp(90, 56, P(t, at('titr') + 0.5, 4.0, linear)));
      attr(burLiq, 'y', lerp(-112, -78, P(t, at('titr') + 0.5, 4.0, linear)));
    }
    if (t >= at('back1') && t <= end('back2') + 0.35) {
      const pR = P(t, at('back1') + 0.3, 1.0, easeOut);
      const pE = P(t, mid('back1', 0.35), 0.9, easeOut);
      attr(barReact, 'width', 430 * pR);
      attr(barExcess, 'width', 190 * pE);
      op(lblReact, pR > 0.6 ? 1 : 0);
      op(lblExcess, pE > 0.6 ? 1 : 0);
      op(subChip, P(t, mid('back1', 0.55), 0.4, pop));
      const onB2 = t >= at('back2') - 0.05;
      op(btSteps, onB2 ? P(t, at('back2') + 0.15, 0.5, pop) : 0);
      setText(btHead, onB2 ? 'WORKED BACK-TITRATION: 85.5% CaCO₃ PURITY!'
        : 'BACK-TITRATION BAR MODEL — INSOLUBLE CaCO₃');
    }
  };
});
