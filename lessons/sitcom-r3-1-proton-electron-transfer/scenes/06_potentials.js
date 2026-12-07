/* Scene 6: R3.2 [HL] SHE, E-nought, Delta-G-nought & Faraday's laws.
   SHOWPIECE Animated Standard Hydrogen Electrode (SHE = 0.00 V) wired to Cu2+/Cu (+0.34 V)
   with bubbling H2(g), platinised Pt & all 4 Paper 2 conditions (she1), Data Booklet Reduction
   Ladder (series1), Intensive E-nought Zn/Ag+ worked board (int1), Delta-G = -nFE worked board
   (gibbs1), Aqueous Electrolysis Cathode Duel (aq1), Brine Conc/Dilute & Active Cu Electrorefining
   Anode Panel (brine1), Faraday's Laws + Series Cells (far1), and Worked Cu Electroplating (far2). */
scene('potentials', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. SHOWPIECE: Animated Standard Hydrogen Electrode (SHE = 0.00 V) ('she1')
  const sheG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, sheG);
  T(sheG, 0, -190, '[HL] STANDARD HYDROGEN ELECTRODE (SHE = 0.00 V)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: SHE beaker + glass hood + H2 inlet + platinised Pt + rising H2 bubbles
  const bkShe = beaker(sheG, 168, 152, { level: 0.74, liquid: '#FACC15', opacity: 0.34 }); tr(bkShe, -190, 46);
  // Glass bell hood inside SHE
  E('path', { d: 'M-222,-46 L-222,54 M-158,-46 L-158,54 M-222,-46 L-158,-46', fill: 'none', stroke: '#CFE7F5', 'stroke-width': 2.5 }, sheG);
  E('path', { d: 'M-282,-22 L-222,-22', stroke: '#38BDF8', 'stroke-width': 4 }, sheG);
  T(sheG, -314, -28, 'H₂(g)', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(sheG, -314, -10, '100 kPa', { size: 13, weight: 700, anchor: 'middle', fill: '#7DD3FC' });
  // Platinised Pt plate
  E('rect', { x: -200, y: 20, width: 20, height: 64, rx: 3, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 2 }, sheG);
  const sheBub = bubbles(sheG, -216, -16, 52, 92, { n: 8, r: 4, speed: 0.65, color: '#7DD3FC', seed: 12 });
  T(sheG, -190, 112, '1.0 M H⁺(aq)', { size: 15, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  // Right: Cu2+/Cu half-cell
  const bkCu = beaker(sheG, 152, 152, { level: 0.74, liquid: '#2563EB', opacity: 0.52 }); tr(bkCu, 66, 46);
  E('rect', { x: 84, y: -44, width: 24, height: 130, rx: 3, fill: '#D97706', stroke: '#FDE68A', 'stroke-width': 2 }, sheG);
  T(sheG, 96, 26, 'Cu', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sheG, 66, 112, '1.0 M Cu²⁺', { size: 15, weight: 800, anchor: 'middle', fill: '#BFDBFE' });

  // Salt bridge between SHE & Cu
  E('path', { d: 'M-132,48 L-132,-34 Q-132,-54 -112,-54 L-2,-54 Q18,-54 18,-34 L18,48', fill: 'none', stroke: '#A855F7', 'stroke-width': 16, 'stroke-linecap': 'round' }, sheG);
  E('path', { d: 'M-132,48 L-132,-34 Q-132,-54 -112,-54 L-2,-54 Q18,-54 18,-34 L18,48', fill: 'none', stroke: '#3B0764', 'stroke-width': 10, 'stroke-linecap': 'round' }, sheG);
  T(sheG, -57, -36, 'KNO₃', { size: 13, weight: 800, anchor: 'middle', fill: '#E9D5FF' });

  // Top external wire + voltmeter +0.34 V
  const sW1 = wire(sheG, [[-190, 20], [-190, -104], [-96, -104]], { color: '#F8FAFC', width: 4, dotColor: '#FFE45C', spacing: 44 });
  const sW2 = wire(sheG, [[-12, -104], [96, -104], [96, -44]], { color: '#F8FAFC', width: 4, dotColor: '#FFE45C', spacing: 44 });
  const sheV = meterSym(sheG, 'V'); tr(sheV, -54, -104); sheV.set('+0.34 V');

  // Right checklist: ALL 4 MANDATORY SHE CONDITIONS (x = 158..340)
  E('rect', { x: 158, y: -140, width: 182, height: 274, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#56D69B', 'stroke-width': 2.5 }, sheG);
  T(sheG, 249, -108, '4 SHE CONDITIONS', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sheConds = [
    '✓ 1.0 mol dm⁻³ H⁺',
    '✓ H₂(g) at 100 kPa',
    '✓ Temperature 298 K',
    '✓ Platinised Pt',
  ].map((txt, i) => T(sheG, 170, -64 + i * 44, txt, { size: 15, weight: 800, fill: '#FFFFFF', font: FB }));
  T(sheG, 249, 114, '2H⁺ + 2e⁻ ⇌ H₂', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sheFoot = chip(sheG, 'High-resistance voltmeter draws negligible current (keeps 1.0 M intact!)', { size: 15.5, fill: '#1E293B', stroke: '#38BDF8', sw: 2.2, color: '#BAE6FD' });
  tr(sheFoot, 0, 186);

  // 2. Data Booklet Reduction Ladder & Formula ('series1')
  const serG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, serG);
  T(serG, 0, -162, '[HL] IB DATA BOOKLET — REDUCTION POTENTIALS (Ox + ne⁻ ⇌ Red)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -318, y: -124, width: 304, height: 204, rx: 14, fill: 'rgba(244,63,94,0.14)', stroke: '#FB7185', 'stroke-width': 2.8 }, serG);
  T(serG, -166, -88, 'MORE POSITIVE E⊖', { size: 19, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(serG, -166, -50, 'Easily REDUCED →\nLeft species = stronger\n**OXIDISING AGENT**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(serG, -166, 48, 'e.g. MnO₄⁻, Cl₂, F₂', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  E('rect', { x: 14, y: -124, width: 304, height: 204, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.8 }, serG);
  T(serG, 166, -88, 'MORE NEGATIVE E⊖', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(serG, 166, -50, 'Easily OXIDISED →\nRight species = stronger\n**REDUCING AGENT**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(serG, 166, 48, 'e.g. Li, Mg, Zn', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  const emfBox = chip(serG, 'E⊖_cell  =  E⊖_cathode (reduction)  −  E⊖_anode (oxidation)', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(emfBox, 0, 142);

  // 3. Intensive E-nought Worked Zn / Ag+ ('int1')
  const intG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, intG);
  T(intG, 0, -162, '[HL] WORKED Zn / Ag⁺ CELL — NEVER MULTIPLY E⊖!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(intG, 0, -124, 'Zn²⁺/Zn = −0.76 V (Anode)   ·   Ag⁺/Ag = +0.80 V (Cathode)', { size: 18.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(intG, 0, -86, 'Balanced:  Zn(s) + 2Ag⁺(aq) → Zn²⁺(aq) + 2Ag(s)   (n = 2 mol e⁻)', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  const wRow = G(intG);
  E('rect', { x: -312, y: -54, width: 624, height: 74, rx: 14, fill: 'rgba(127,29,29,0.55)', stroke: '#EF4444', 'stroke-width': 2.8 }, wRow);
  T(wRow, 0, -10, '✗  WRONG:  2(+0.80) − (−0.76)  =  +2.36 V', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const intStrk = strike(wRow, -280, -18, 280, '#EF4444');

  const okBox = G(intG);
  E('rect', { x: -312, y: 42, width: 624, height: 84, rx: 14, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 3 }, okBox);
  T(okBox, 0, 78, '✓  CORRECT (INTENSIVE J C⁻¹):', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(okBox, 0, 110, 'E⊖_cell  =  (+0.80) − (−0.76)  =  +1.56 V!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  T(intG, 0, 168, 'Only n in ΔG⊖ = −nFE⊖ scales with stoichiometry — NEVER E⊖!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Gibbs Free Energy & Spontaneity ('gibbs1')
  const dgG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, dgG);
  T(dgG, 0, -162, '[HL] GIBBS FREE ENERGY & VOLTAGE: ΔG⊖ = −n F E⊖_cell', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -124, width: 630, height: 158, rx: 16, fill: 'rgba(30,41,59,0.75)', stroke: '#F5B731', 'stroke-width': 2.5 }, dgG);
  T(dgG, -292, -84, '1. Constants: **n = 2 mol e⁻**, **F = 96 500 C mol⁻¹**, **E⊖ = +1.56 V**', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(dgG, -292, -40, '2. ΔG⊖ = −(2)(96 500)(1.56) = **−301 080 J mol⁻¹**', { size: 19.5, weight: 800, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(dgG, -292, 6, '3. Divide by **1000** for kJ:  **ΔG⊖ = −301 kJ mol⁻¹** (3 s.f.)!', { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const spChip = chip(dgG, 'E⊖_cell > 0   ⇔   ΔG⊖ < 0   ⇔   K_c > 1   (Spontaneous!)', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.8, color: '#FFFFFF' });
  tr(spChip, 0, 90);
  T(dgG, 0, 158, 'Caveat: High activation energy (E_a) or non-1.0 M can still stall a spontaneous cell!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Aqueous Electrolysis Cathode Duel ('aq1')
  const aqG = ibchmCompare(d.fg,
    { title: '✓ Cu²⁺ BEATS WATER', col: '#56D69B', body: 'Cathode reduces **most positive E⊖**:\n• **Cu²⁺/Cu = +0.34 V**\n• H₂O/H₂ = −0.83 V (pH 14)\n⇒ **Cu(s)** plates at cathode!' },
    { title: '✗ Na⁺ LOSES TO WATER!', col: '#EF4444', body: '• **Na⁺/Na = −2.71 V** (far lower!)\n• H₂O reduces instead:\n  **2H₂O + 2e⁻ → H₂(g) + 2OH⁻**\nNEVER **Na(s)** from aqueous NaCl!' },
    { w: 720 });

  // 6. Brine Concentration & Active Cu Electrorefining ('brine1')
  const brG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, brG);
  T(brG, 0, -174, '[HL] ANODE SELECTIVITY: CONCENTRATION & ACTIVE ELECTRODES', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -332, y: -136, width: 320, height: 298, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.8 }, brG);
  T(brG, -172, -102, 'AQUEOUS NaCl(aq) ANODE', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(brG, -172, -62, 'O₂/H₂O (+1.23 V) vs Cl₂/Cl⁻ (+1.36 V)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(brG, -172, -16, 'CONCENTRATED BRINE:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brG, -172, 16, 'Evolves **Cl₂(g)**!\n(High [Cl⁻] + O₂ overpotential)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(brG, -172, 86, 'DILUTE NaCl(aq):', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(brG, -172, 118, 'Evolves **O₂(g)** from water!\n(Both give H₂ + OH⁻ at cathode)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#7DD3FC', font: FB });

  E('rect', { x: 12, y: -136, width: 320, height: 298, rx: 16, fill: 'rgba(245,158,11,0.12)', stroke: '#F59E0B', 'stroke-width': 2.8 }, brG);
  T(brG, 172, -102, 'CuSO₄(aq): INERT vs ACTIVE', { size: 18, weight: 800, anchor: 'middle', fill: '#FCD34D' });
  T(brG, 172, -56, 'INERT Pt / GRAPHITE ANODE:', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(brG, 172, -24, 'Water oxidises → **O₂(g) + 4H⁺**\nBlue fades · solution turns acidic!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(brG, 172, 54, 'ACTIVE COPPER ANODE:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(brG, 172, 88, '**Cu(s) → Cu²⁺ + 2e⁻** (+0.34 V!)\nBeats H₂O (+1.23 V) → blue stays\nconstant (**Electrorefining**!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 7. Faraday's Laws & Cells in Series ('far1')
  const farG = G(d.fg);
  E('rect', { x: -350, y: -205, width: 700, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, farG);
  T(farG, 0, -158, '[HL] QUANTITATIVE ELECTROLYSIS — FARADAY\'S LAWS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fBox = (cx, title, eq, note, col) => {
    E('rect', { x: cx - 102, y: -116, width: 204, height: 156, rx: 14, fill: 'rgba(30,41,59,0.85)', stroke: col, 'stroke-width': 2.8 }, farG);
    T(farG, cx, -82, title, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(farG, cx, -36, eq, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(farG, cx, 10, note, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  };
  fBox(-216, '1. CHARGE', 'Q = I × t', 'I in Amps\nt in SECONDS!', '#38BDF8');
  fBox(0, '2. ELECTRONS', 'n(e⁻) = Q / F', 'F = 96 500\nC mol⁻¹', '#F5B731');
  fBox(216, '3. PRODUCT', 'n = n(e⁻) / z', 'z = 1 Ag, 2 Cu/H₂\n3 Al, 4 O₂', '#56D69B');

  E('rect', { x: -318, y: 66, width: 636, height: 102, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2.8 }, farG);
  T(farG, 0, 102, 'CELLS CONNECTED IN SERIES (IDENTICAL Q & n(e⁻)):', { size: 17.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(farG, 0, 138, 'n₁ × z₁ = n₂ × z₂   ⇒   2 mol Ag (z=1)  :  1 mol Cu (z=2)!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 8. Worked Copper Electroplating ('far2')
  const f2Steps = ibchmSteps(d.fg, '[HL] WORKED ELECTROPLATING: 2.50 A FOR 32.0 MIN (CuSO₄)', [
    ['SECONDS!', 't = 32.0 × 60 = **1920 s** (never minutes!)'],
    ['CHARGE Q', 'Q = I × t = 2.50 × 1920 = **4800 C**'],
    ['MOLES e⁻', 'n(e⁻) = 4800 / 96 500 = **0.04974 mol**'],
    ['MASS Cu', 'z = 2 → **0.02487 mol** × 63.55 = **1.58 g Cu**'],
  ], { w: 720, stroke: IBCHM.gold });

  d.shot(0, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('series1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('int1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('gibbs1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('aq1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('brine1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('far1') - 0.05, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('far2') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(sheG, at('she1') + 0.05, end('she1') + 0.25, 780, 382);
  d.pop(serG, at('series1') + 0.05, end('series1') + 0.2, 780, 380);
  d.pop(intG, at('int1') + 0.05, end('int1') + 0.2, 780, 380);
  d.pop(dgG, at('gibbs1') + 0.05, end('gibbs1') + 0.2, 780, 380);
  d.pop(aqG, at('aq1') + 0.05, end('aq1') + 0.2, 780, 380);
  d.pop(brG, at('brine1') + 0.05, end('brine1') + 0.25, 780, 382);
  d.pop(farG, at('far1') + 0.05, end('far1') + 0.2, 780, 380);
  d.pop(f2Steps, at('far2') + 0.05, end('far2') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('she1') && t <= end('she1') + 0.3) {
      sW1.upd(t, 60); sW2.upd(t, 60);
      sheBub.upd(t);
      const f = clamp((t - at('she1')) / Math.max(1, end('she1') - at('she1')));
      sheConds.forEach((el, i) => op(el, clamp(f * 5 - i * 0.8)));
    }
    if (t >= at('int1') && t <= end('int1') + 0.3) {
      intStrk.set(P(t, mid('int1', 0.32), 0.45, easeOut));
      op(okBox, P(t, mid('int1', 0.55), 0.4, pop));
    }
    if (t >= at('far2') && t <= end('far2') + 0.3) {
      const f = clamp((t - at('far2')) / Math.max(1, end('far2') - at('far2')));
      f2Steps.step(1 + f * 4.5);
    }
  };
});
