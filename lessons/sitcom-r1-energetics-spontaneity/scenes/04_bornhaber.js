/* Scene 4: R1.2 Born-Haber, lattice & solution [HL].
   IB endothermic dissociation lattice convention, SHOWPIECE Animated NaCl Born-Haber Energy
   Ladder, MgO worked board with endothermic EA₂(O), CaCl₂ Double-Halide Trap, Coulomb's Law
   factors, Animated Polarisation / Covalent Character (Ag⁺ vs I⁻), and Animated Enthalpy of
   Solution Cycle (NaCl +7 & MgCl₂ -141 + CuSO₄ anhydrous vs hydrated). */
scene('bornhaber', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. IB Endothermic Dissociation Lattice Enthalpy Convention ('lat1')
  const latCard = ibchmCard(d.fg,
    '**IB DATA BOOKLET CONVENTION [HL]:**\n**MX(s)  →  M⁺(g) + X⁻(g)      ΔH_lat⊖ > 0  (ENDOTHERMIC!)**\n• Separating 1 mol ionic solid into gaseous ions\n• Moving DOWN from gaseous ions to solid uses **−ΔH_lat⊖**!',
    { w: 710, size: 22.5, tab: 'LATTICE ENTHALPY SIGN', tabCol: '#B91C1C', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Animated Born-Haber Energy Ladder for NaCl(s) ('bh1')
  const bhG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, bhG);
  T(bhG, 0, -186, 'BORN–HABER LADDER FOR NaCl(s)  [HL · STATE SYMBOLS!]', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Energy rungs (left x=-305..-15, labels right-aligned cleanly clear of arrows at x=-292)
  const rung = (x1, x2, y, lbl, col, lx) => {
    const rg = G(bhG);
    E('line', { x1, y1: y, x2, y2: y, stroke: col, 'stroke-width': 4 }, rg);
    T(rg, lx !== undefined ? lx : (x1 + x2) / 2, y - 9, lbl, { size: 15, weight: 800, anchor: lx !== undefined ? 'end' : 'middle', fill: col });
    return rg;
  };
  rung(-305, -20, 78, 'Na(s) + ½Cl₂(g)', '#38BDF8', -24);
  const rAtNa = rung(-305, -20, 22, 'Na(g) + ½Cl₂(g)', '#CBD5E1', -24);
  const rAtCl = rung(-305, -20, -34, 'Na(g) + Cl(g)', '#CBD5E1', -24);
  const rTop = rung(-305, 18, -130, 'Na⁺(g) + e⁻ + Cl(g)', '#FFE45C', 10);
  const rIons = rung(55, 310, -56, 'Na⁺(g) + Cl⁻(g)', '#C4B5FD');
  rung(-305, 310, 152, 'NaCl(s)', '#56D69B');

  // Step arrows
  const aAtNa = arrow(bhG, -292, 76, -292, 26, { color: '#F5B731', width: 3.5, head: 11 });
  T(bhG, -280, 56, '+108 ΔH_at', { size: 13.5, weight: 800, fill: '#FDBA74' });
  const aAtCl = arrow(bhG, -292, 20, -292, -30, { color: '#F5B731', width: 3.5, head: 11 });
  T(bhG, -280, 0, '+121 ΔH_at', { size: 13.5, weight: 800, fill: '#FDBA74' });
  const aIE = arrow(bhG, -292, -36, -292, -126, { color: '#F5B731', width: 3.5, head: 11 });
  T(bhG, -280, -76, '+496 IE₁(Na)', { size: 14, weight: 800, fill: '#FDBA74' });
  const aEA = arrow(bhG, 82, -128, 82, -60, { color: '#56D69B', width: 4, head: 12 });
  T(bhG, 98, -90, '−349 EA₁(Cl)', { size: 15, weight: 800, fill: '#56D69B' });
  const aHf = arrow(bhG, -210, 80, -210, 148, { color: '#38BDF8', width: 4, head: 12 });
  T(bhG, -195, 122, 'ΔH_f = −411', { size: 15, weight: 800, fill: '#7DD3FC' });
  const aLat = arrow(bhG, 215, 148, 215, -50, { color: '#EF4444', width: 5, head: 15 });
  T(bhG, 228, 42, 'ΔH_lat\n+787\n(endo ↑)', { size: 16, weight: 800, fill: '#FCA5A5' });

  const bhFoot = chip(bhG, '+108 + 121 + 496 − 349 − ΔH_lat = −411  →  ΔH_lat = +787 kJ mol⁻¹', { size: 17.5, fill: '#1E293B', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(bhFoot, 0, 198);

  // 3. MgO Worked Example with Endothermic EA₂ ('mgo1')
  const mgoSteps = ibchmSteps(d.fg, 'MgO(s) BORN–HABER [HL] — ENDOTHERMIC EA₂(O)', [
    ['Mg → Mg²⁺', 'ΔH_at (+147) + **IE₁ (+738)** + **IE₂ (+1451)**'],
    ['O → O²⁻', 'ΔH_at (+249) + EA₁ (−141) + **EA₂ (+753!)**'],
    ['WHY EA₂ > 0', 'Repulsion between **O⁻** and incoming **e⁻**!'],
    ['LATTICE ΔH', '+3197 − (−602) = **+3799 kJ mol⁻¹** (2+/2−)'],
  ], { w: 720, stroke: IBCHM.violet });

  // 4. CaCl₂ Double-Halide Trap ('cacl1')
  const caG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.rose, 'stroke-width': 4 }, caG);
  T(caG, 0, -168, 'DOUBLE-HALIDE TRAP [HL] — Ca(s) + Cl₂(g) → CaCl₂(s)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -320, y: -124, width: 304, height: 154, rx: 14, fill: 'rgba(127,29,29,0.38)', stroke: '#EF4444', 'stroke-width': 3 }, caG);
  T(caG, -168, -88, '✗ DO NOT DOUBLE E(Cl−Cl)!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(caG, -168, -42, 'Cl₂(g) → 2Cl(g)\n1 mol Cl−Cl = +242 kJ mol⁻¹\nALREADY makes 2 Cl atoms!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 16, y: -124, width: 304, height: 154, rx: 14, fill: 'rgba(20,83,45,0.38)', stroke: '#56D69B', 'stroke-width': 3 }, caG);
  T(caG, 168, -88, '✓ DO DOUBLE EA₁(Cl)!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(caG, 168, -42, '2Cl(g) + 2e⁻ → 2Cl⁻(g)\n2 × (−349) = −698 kJ mol⁻¹\n(And double ΔH_at(Cl) if given!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -320, y: 52, width: 640, height: 128, rx: 14, fill: 'rgba(30,41,59,0.75)', stroke: '#F5B731', 'stroke-width': 2.5 }, caG);
  T(caG, 0, 92, 'ΔH_f⊖ = 178 + 590 + 1145 + 242 + (−698) − 2255', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(caG, 0, 144, '= 1457 − 2255  =  −798 kJ mol⁻¹', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 5. Coulomb's Law Factors ('coul1')
  const coulG = G(d.fg);
  E('rect', { x: -350, y: -200, width: 700, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, coulG);
  T(coulG, 0, -152, "COULOMB'S LAW — WHAT CONTROLS ΔH_lat⊖ [HL]", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -240, y: -116, width: 480, height: 74, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3 }, coulG);
  T(coulG, 0, -68, 'ΔH_lat⊖  ∝  (q₊ × q₋) / (r₊ + r₋)', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(coulG, -170, 14, 'HIGHER CHARGE\nMgO (2+/2−): +3791\nvs NaF (1+/1−): +930', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(coulG, 170, 14, 'SMALLER RADII\nShorter distance:\nLiF > NaF > KF > RbF', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const cFoot = chip(coulG, 'Higher charge density ⇒ stronger electrostatic attraction ⇒ larger ΔH_lat⊖!', { size: 17.5, fill: '#1E293B', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(cFoot, 0, 148);

  // 6. Animated Polarisation & Covalent Character ('cov1')
  const covG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, covG);
  T(covG, 0, -162, 'EXPERIMENTAL vs THEORETICAL ΔH_lat⊖ — COVALENT CHARACTER', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Pure Ionic NaCl
  E('rect', { x: -320, y: -118, width: 295, height: 225, rx: 16, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 2.5 }, covG);
  T(covG, -172, -84, 'NaCl / KF (~1% match)', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('circle', { cx: -222, cy: -8, r: 30, fill: ball('#38BDF8', '#0369A1'), stroke: '#FFFFFF', 'stroke-width': 2 }, covG);
  T(covG, -222, -2, 'Na⁺', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: -125, cy: -8, r: 44, fill: ball('#56D69B', '#047857'), stroke: '#FFFFFF', 'stroke-width': 2 }, covG);
  T(covG, -125, -2, 'Cl⁻', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(covG, -172, 74, 'Spherical ions · pure ionic', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Polarised AgI (soft I⁻ distorted toward Ag⁺!)
  E('rect', { x: 25, y: -118, width: 295, height: 225, rx: 16, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 3 }, covG);
  T(covG, 172, -84, 'AgI / MgI₂ (Exp ≫ Theor!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('circle', { cx: 102, cy: -8, r: 30, fill: ball('#F5B731', '#B45309'), stroke: '#FFFFFF', 'stroke-width': 2 }, covG);
  T(covG, 102, -2, 'Ag⁺', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const iCloud = E('path', { d: 'M140,-8 C156,-48 258,-58 260,-8 C258,42 156,32 140,-8 Z', fill: ball('#A855F7', '#581C87'), stroke: '#E9D5FF', 'stroke-width': 2.5 }, covG);
  T(covG, 210, -2, 'I⁻', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(covG, 172, 74, 'Cation polarises soft anion!', { size: 17, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  const covFoot = chip(covG, 'Polarisation introduces COVALENT CHARACTER → extra bond strength!', { size: 18.5, fill: '#3B0764', stroke: '#A78BFA', sw: 2.5, color: '#FFE45C' });
  tr(covFoot, 0, 156);

  // 7. Animated Enthalpy of Solution Cycle ('sol1' + 'sol2')
  const solG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, solG);
  const solHead = T(solG, 0, -180, 'ENTHALPY OF SOLUTION CYCLE [HL] — ΔH_sol⊖ = ΔH_lat⊖ + ΣΔH_hyd⊖', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Cycle triangle (top-left MX(s), top-right M+(aq)+X-(aq), bottom M+(g)+X-(g))
  E('rect', { x: -315, y: -140, width: 175, height: 50, rx: 12, fill: '#1E3A8A', stroke: '#38BDF8', 'stroke-width': 3 }, solG);
  const sBoxL = T(solG, -227, -108, 'NaCl(s)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 115, y: -140, width: 205, height: 50, rx: 12, fill: '#065F46', stroke: '#56D69B', 'stroke-width': 3 }, solG);
  const sBoxR = T(solG, 217, -108, 'Na⁺(aq) + Cl⁻(aq)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(solG, -135, -115, 110, -115, { color: '#FFE45C', width: 4.5, head: 14 });
  const sTopLbl = T(solG, -12, -128, 'ΔH_sol = +7 kJ mol⁻¹', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -120, y: 12, width: 240, height: 50, rx: 12, fill: '#7F1D1D', stroke: '#EF4444', 'stroke-width': 3 }, solG);
  const sBoxB = T(solG, 0, 44, 'Na⁺(g) + Cl⁻(g)', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const sArrL = arrow(solG, -225, -86, -86, 10, { color: '#EF4444', width: 4.5, head: 14 });
  T(solG, -238, -32, '+ΔH_lat', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const sLblL = T(solG, -238, -10, '+790', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sArrR = arrow(solG, 86, 10, 210, -86, { color: '#56D69B', width: 4.5, head: 14 });
  T(solG, 224, -32, 'ΣΔH_hyd', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sLblR = T(solG, 224, -10, '−424 − 359 = −783', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom dynamic calculation / note box
  E('rect', { x: -325, y: 92, width: 650, height: 108, rx: 14, fill: 'rgba(30,41,59,0.85)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, solG);
  const sBot1 = T(solG, 0, 130, 'NaCl: +790 + (−424) + (−359) = +7 kJ mol⁻¹ (entropy drives it!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const sBot2 = T(solG, 0, 170, 'Hydration is MORE exothermic for higher charge & smaller radius!', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('bh1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('mgo1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('cacl1') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('coul1') - 0.05, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('cov1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('sol1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('sol2') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(latCard, at('lat1') + 0.05, end('lat1') + 0.2, 780, 375);
  d.pop(bhG, at('bh1') + 0.05, end('bh1') + 0.2, 780, 385);
  d.pop(mgoSteps, at('mgo1') + 0.05, end('mgo1') + 0.2, 780, 385);
  d.pop(caG, at('cacl1') + 0.05, end('cacl1') + 0.2, 785, 380);
  d.pop(coulG, at('coul1') + 0.05, end('coul1') + 0.2, 780, 380);
  d.pop(covG, at('cov1') + 0.05, end('cov1') + 0.2, 780, 380);
  d.pop(solG, at('sol1') + 0.05, end('sol2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('bh1') && t <= end('bh1') + 0.3) {
      const f = clamp((t - at('bh1')) / Math.max(1, end('bh1') - at('bh1')));
      aAtNa.set(clamp(f * 5)); op(rAtNa, clamp(f * 5));
      aAtCl.set(clamp((f - 0.16) * 5)); op(rAtCl, clamp((f - 0.16) * 5));
      aIE.set(clamp((f - 0.32) * 5)); op(rTop, clamp((f - 0.32) * 5));
      aEA.set(clamp((f - 0.48) * 5)); op(rIons, clamp((f - 0.48) * 5));
      aHf.set(clamp((f - 0.62) * 5));
      aLat.set(clamp((f - 0.72) * 4));
    }
    if (t >= at('mgo1') && t <= end('mgo1') + 0.3) {
      const f = clamp((t - at('mgo1')) / Math.max(1, end('mgo1') - at('mgo1')));
      mgoSteps.step(1 + f * 4.5);
    }
    if (t >= at('cov1') && t <= end('cov1') + 0.3) {
      const pull = 1 + 0.05 * Math.sin(t * 4);
      tr(iCloud, 0, 0, pull);
    }
    if (t >= at('sol1')) {
      const on2 = t >= at('sol2') - 0.05;
      sArrL.set(P(t, at('sol1') + 0.3, 0.8, easeOut));
      sArrR.set(P(t, mid('sol1', 0.45), 0.8, easeOut));
      if (!on2) {
        setText(sBoxL, 'NaCl(s)');
        setText(sBoxR, 'Na⁺(aq) + Cl⁻(aq)');
        setText(sBoxB, 'Na⁺(g) + Cl⁻(g)');
        setText(sTopLbl, 'ΔH_sol = +7 kJ mol⁻¹');
        setText(sLblL, '+790');
        setText(sLblR, '−424 − 359 = −783');
        setText(sBot1, 'NaCl: +790 + (−424) + (−359) = +7 kJ mol⁻¹ (entropy drives it!)');
        setText(sBot2, 'Hydration pays back almost all of the +790 lattice energy!');
      } else {
        setText(sBoxL, 'MgCl₂(s)');
        setText(sBoxR, 'Mg²⁺(aq) + 2Cl⁻(aq)');
        setText(sBoxB, 'Mg²⁺(g) + 2Cl⁻(g)');
        setText(sTopLbl, 'ΔH_sol = −141 kJ mol⁻¹');
        setText(sLblL, '+2540');
        setText(sLblR, '−1963 + 2(−359)');
        setText(sBot1, 'MgCl₂: +2540 − 1963 − 718 = −141 kJ mol⁻¹ (COUNT TWO Cl⁻!)');
        setText(sBot2, 'Anhydrous CuSO₄ (−66) beats hydrated CuSO₄·5H₂O (+11 kJ mol⁻¹)!');
      }
    }
  };
});
