/* Scene 1: R3.3 Homolytic Fission & Free-Radical Substitution of Alkanes (SL).
   Alkane inertness card, SHOWPIECE 1: Animated Homolytic vs Heterolytic Bond Cleavage,
   UV initiation + 495 nm wavelength board, SHOWPIECE 2: Animated Propagation Chain Loop & NO H• stamp,
   Termination & smoking-gun dimers, Worked ethane bromination, Synthetic limits & dual testTube Bromine test,
   and CFC ozone depletion / Vitamin E & C antioxidant card. */
scene('radicals', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('stage', ibchmStageBg(d.bg));
  d.add('room', ibchmRoom(d.bg));
  d.who('dr_siva'); d.who('mech'); d.who('enthalpy'); d.who('orbital'); d.who('aaron');

  // 1. Why alkanes are kinetically unreactive ('alkanes')
  const alkG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, alkG);
  T(alkG, 0, -172, 'WHY ALKANES ARE KINETICALLY UNREACTIVE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const drawBox = (parent, x, y, w, h, title, lines, col) => {
    E('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, parent);
    T(parent, x, y - h / 2 + 34, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    lines.forEach((ln, i) => T(parent, x, y - h / 2 + 70 + i * 32, ln, { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
  };
  drawBox(alkG, -166, -34, 314, 178, 'STRONG σ BONDS', ['C−C  =  346 kJ mol⁻¹', 'C−H  =  414 kJ mol⁻¹', 'Single covalent σ bonds only'], '#2DD4BF');
  drawBox(alkG, 166, -34, 314, 178, 'NON-POLAR BONDS', ['C (χ = 2.6) vs H (χ = 2.2)', 'Δχ ≈ 0.4  →  no δ⁺ carbon', 'No π cloud or lone pairs'], '#38BDF8');

  E('rect', { x: -322, y: 78, width: 644, height: 108, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, alkG);
  T(alkG, 0, 114, 'Ignored by acids, alkalis, nucleophiles & electrophiles!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(alkG, 0, 152, 'Signature reactions:  Combustion   OR   Free-Radical Substitution (Cl₂ / Br₂ + UV)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. SHOWPIECE 1: Homolytic vs Heterolytic Fission ('fission')
  const fisG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, fisG);
  T(fisG, 0, -180, 'TWO WAYS TO CLEAVE A COVALENT BOND', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top panel: Homolytic fission
  E('rect', { x: -328, y: -152, width: 656, height: 158, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, fisG);
  T(fisG, -308, -120, 'HOMOLYTIC FISSION  (Equal split · 1 e⁻ each · UV light)', { size: 18, weight: 800, fill: '#FFE45C' });
  const hLeft = T(fisG, -222, -52, 'Cl', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const hBond = E('line', { x1: -194, y1: -62, x2: -126, y2: -62, stroke: '#FFFFFF', 'stroke-width': 4.5 }, fisG);
  const hRight = T(fisG, -98, -52, 'Cl', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const fishL = E('path', { d: 'M-164,-68 Q-184,-106 -214,-82', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, fisG);
  const fishLHead = E('path', { d: 'M-214,-82 L-200,-86', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, fisG);
  const fishR = E('path', { d: 'M-156,-68 Q-136,-106 -106,-82', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, fisG);
  const fishRHead = E('path', { d: 'M-106,-82 L-120,-86', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, fisG);
  T(fisG, -20, -52, '→', { size: 32, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const homRes = T(fisG, 155, -52, 'Cl•   +   Cl•', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fisG, 0, -10, 'Fish-hook HALF-ARROWS  ·  Forms two neutral FREE RADICALS (unpaired e⁻)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Bottom panel: Heterolytic fission
  E('rect', { x: -328, y: 24, width: 656, height: 168, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, fisG);
  T(fisG, -308, 56, 'HETEROLYTIC FISSION  (Unequal split · 2 e⁻ pair · Polar bond)', { size: 18, weight: 800, fill: '#38BDF8' });
  T(fisG, -225, 126, 'Cδ⁺', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -188, y1: 116, x2: -126, y2: 116, stroke: '#FFFFFF', 'stroke-width': 4.5 }, fisG);
  T(fisG, -92, 126, 'Brδ⁻', { size: 30, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const hetArr = arrow(fisG, -158, 104, -96, 90, { color: '#38BDF8', width: 4.5, bend: -32 });
  T(fisG, -18, 126, '→', { size: 32, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const hetRes = T(fisG, 158, 126, 'C⁺   +   :Br⁻', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fisG, 0, 172, 'Full DOUBLE-HEADED curly arrow  ·  Forms CATION + ANION (ions)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 3. Stage 1: Initiation + UV 495 nm calculation ('init')
  const initG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, initG);
  T(initG, 0, -180, 'STAGE 1: INITIATION  (0 → 2 RADICALS)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated UV wave + Cl2 cleavage
  const uvBolt = bolt(initG, 0.52, '#A78BFA'); tr(uvBolt, -225, -108);
  T(initG, -165, -102, 'UV light', { size: 20, weight: 800, fill: '#C4B5FD' });
  E('rect', { x: -55, y: -136, width: 375, height: 64, rx: 12, fill: 'rgba(167,139,250,0.2)', stroke: '#A78BFA', 'stroke-width': 2.5 }, initG);
  T(initG, 132, -96, 'Cl₂   —(UV)→   2 Cl•', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Worked bond-enthalpy wavelength box
  E('rect', { x: -326, y: -48, width: 652, height: 242, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.2 }, initG);
  T(initG, 0, -14, 'WHY Cl−Cl BREAKS BEFORE C−H (WORKED CHECK)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const initSteps = [
    '1. Bond enthalpies:  Cl−Cl = 242 kJ mol⁻¹   vs   C−H = 414 kJ mol⁻¹',
    '2. Energy for 1 Cl−Cl bond:  (242 × 10³) / (6.02 × 10²³) = 4.02 × 10⁻¹⁹ J',
    '3. λ_max = hc / E = (6.63×10⁻³⁴ × 3.00×10⁸) / (4.02×10⁻¹⁹) = 495 nm',
    '4. UV light (≤ 400 nm) easily splits Cl₂; C−H needs λ ≤ 289 nm!',
  ];
  initSteps.forEach((s, i) => T(initG, -304, 28 + i * 40, s, { size: 17, weight: 700, fill: i === 2 ? '#FFE45C' : '#F8FAFC', font: FB }));

  // 4. SHOWPIECE 2: Propagation Chain Loop + NO H• Stamp ('prop')
  const propG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, propG);
  T(propG, 0, -180, 'STAGE 2: PROPAGATION  (1 → 1 RADICAL CHAIN LOOP)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Two looping step boxes
  E('rect', { x: -328, y: -148, width: 656, height: 74, rx: 14, fill: 'rgba(20,184,166,0.18)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, propG);
  T(propG, -308, -118, 'STEP 1 (H abstraction):', { size: 16.5, weight: 800, fill: '#56D69B' });
  T(propG, -108, -102, 'CH₄  +  Cl•   →   •CH₃  +  HCl', { size: 24, weight: 800, fill: '#FFFFFF' });

  E('rect', { x: -328, y: -56, width: 656, height: 74, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, propG);
  T(propG, -308, -26, 'STEP 2 (Cl regeneration):', { size: 16.5, weight: 800, fill: '#38BDF8' });
  T(propG, -108, -10, '•CH₃  +  Cl₂   →   CH₃Cl  +  Cl•', { size: 24, weight: 800, fill: '#FFFFFF' });

  // Animated regeneration arc dot on right margin
  const loopPath = E('path', { d: 'M300,-18 C345,-18 345,-112 300,-112', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '7,5' }, propG);
  const loopDot = E('circle', { cx: 332, cy: -65, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, propG);

  // Sum bar
  E('rect', { x: -328, y: 34, width: 656, height: 50, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 2 }, propG);
  T(propG, 0, 66, 'SUM (radicals cancel):   CH₄  +  Cl₂   →   CH₃Cl  +  HCl', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Ban H• strip
  E('rect', { x: -328, y: 100, width: 656, height: 96, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, propG);
  const noHChip = chip(propG, 'NEVER WRITE H• !', { size: 16.5, fill: '#B91C1C', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(noHChip, -222, 148);
  T(propG, 104, 136, 'H−Cl (431) − C−H (414) = −17 kJ mol⁻¹ (EXOTHERMIC)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(propG, 104, 168, 'Fake H• route: +414 − 324 = +90 kJ mol⁻¹ (DISFAVOURED)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 5. Termination & smoking-gun dimers ('term')
  const termG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.rose, 'stroke-width': 4 }, termG);
  T(termG, 0, -180, 'STAGE 3: TERMINATION  (2 → 0 RADICALS)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tRows = [
    ['Cl•  +  Cl•   →   Cl₂', 'Halogen radicals recombine'],
    ['•CH₃  +  Cl•   →   CH₃Cl', 'Minor product route'],
    ['•CH₃  +  •CH₃   →   C₂H₆  (ethane!)', 'SMOKING-GUN PROOF of •CH₃!'],
  ];
  tRows.forEach(([eq, note], i) => {
    const y = -114 + i * 74;
    E('rect', { x: -326, y: y - 24, width: 652, height: 58, rx: 12, fill: i === 2 ? 'rgba(245,183,49,0.2)' : 'rgba(255,255,255,0.06)', stroke: i === 2 ? '#F5B731' : '#64748B', 'stroke-width': 2.2 }, termG);
    T(termG, -304, y + 12, eq, { size: 20, weight: 800, fill: i === 2 ? '#FFE45C' : '#FFFFFF' });
    T(termG, 306, y + 11, note, { size: 15.5, weight: 700, anchor: 'end', fill: i === 2 ? '#56D69B' : '#CBD5E1', font: FB });
  });

  E('rect', { x: -326, y: 100, width: 652, height: 96, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.2 }, termG);
  T(termG, 0, 134, 'TRACE DIMER EVIDENCE ACROSS IB ALKANES', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(termG, 0, 170, 'Hexane (C₆) → dodecane (C₁₂H₂₆)   ·   Propane (C₃) → hexane (C₆H₁₄, 6 C!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 6. Worked Ethane Bromination ('ethwork')
  const ethSteps = ibchmSteps(d.fg, 'WORKED: ETHANE + Br₂ (UV) · I-P-T COUNT', [
    ['INIT  0→2', '**Br₂ —(UV)→ 2 Br•**  (weak Br−Br)'],
    ['PROP 1  1→1', '**C₂H₆ + Br• → •C₂H₅ + HBr**  (no H•!)'],
    ['PROP 2  1→1', '**•C₂H₅ + Br₂ → C₂H₅Br + Br•**'],
    ['TERM  2→0', '**•C₂H₅ + •C₂H₅ → C₄H₁₀**  (butane!)'],
  ], { w: 710, stroke: IBCHM.gold });

  // 7. Synthetic limits & Bromine water test tubes ('limits')
  const limG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, limG);
  T(limG, 0, -180, 'SYNTHETIC LIMITS  &  THE BROMINE TEST', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top strip: Unselective mixture
  E('rect', { x: -328, y: -152, width: 656, height: 96, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#A78BFA', 'stroke-width': 2.2 }, limG);
  T(limG, 0, -118, 'Poly-substitution:  CH₃Cl → CH₂Cl₂ → CHCl₃ → CCl₄  (curb w/ excess alkane)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });
  T(limG, 0, -82, 'Positional isomers:  propane + Cl₂ → 1-chloropropane + 2-chloropropane', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bottom dual bromine test using kit.js testTube!
  E('rect', { x: -328, y: -38, width: 318, height: 234, rx: 14, fill: 'rgba(245,158,11,0.14)', stroke: '#F59E0B', 'stroke-width': 2.5 }, limG);
  T(limG, -169, -6, 'ALKANE + Br₂', { size: 19, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  const ttAlk = testTube(limG, 40, 128, { level: 0.65, liquid: '#EA580C' }); tr(ttAlk, -258, 92);
  T(limG, -112, 46, 'In DARK:\nstays orange-brown', { size: 16, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB, lh: 23 });
  T(limG, -112, 118, 'In UV LIGHT:\nslowly fades + HBr', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });

  E('rect', { x: 10, y: -38, width: 318, height: 234, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, limG);
  T(limG, 169, -6, 'ALKENE + Br₂', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const ttEne = testTube(limG, 40, 128, { level: 0.65, liquid: '#EA580C' }); tr(ttEne, 78, 92);
  T(limG, 212, 46, 'In DARK (r.t.):\nRAPIDLY COLOURLESS!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 23 });
  T(limG, 212, 118, 'Electrophilic addition\n(no HBr produced)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB, lh: 22 });

  // 8. Real-world CFCs & Antioxidants ('ozone')
  const ozComp = ibchmCompare(d.fg,
    { title: 'STRATOSPHERIC CFCs', col: IBCHM.bad, body: 'UV splits **C−Cl** homolytically:\n• **Cl• + O₃ → ClO• + O₂**\n• **ClO• + O• → Cl• + O₂**\nOne **Cl•** destroys thousands of **O₃** molecules!' },
    { title: 'ANTIOXIDANTS (VIT E & C)', col: IBCHM.good, body: 'UV & respiration generate damaging radicals.\n**Vitamins E & C** act as **radical scavengers** — terminating chains before lipids or DNA degrade!' },
    { w: 710 });

  d.shot(0, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('fission') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('init') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('prop') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('term') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ethwork') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('limits') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('ozone') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'neutral' } } });

  d.pop(alkG, at('alkanes') + 0.05, end('alkanes') + 0.2, 780, 385);
  d.pop(fisG, at('fission') + 0.05, end('fission') + 0.2, 780, 385);
  d.pop(initG, at('init') + 0.05, end('init') + 0.2, 780, 385);
  d.pop(propG, at('prop') + 0.05, end('prop') + 0.2, 785, 385);
  d.pop(termG, at('term') + 0.05, end('term') + 0.2, 780, 385);
  d.pop(ethSteps, at('ethwork') + 0.05, end('ethwork') + 0.2, 780, 385);
  d.pop(limG, at('limits') + 0.05, end('limits') + 0.2, 780, 385);
  d.pop(ozComp, at('ozone') + 0.05, end('ozone') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('fission') && t <= end('fission') + 0.3) {
      const p1 = P(t, at('fission') + 0.35, 0.9, easeOut);
      op(fishL, p1); op(fishLHead, p1); op(fishR, p1); op(fishRHead, p1);
      op(hBond, 1 - 0.55 * p1);
      tr(hLeft, -8 * p1, 0); tr(hRight, 8 * p1, 0);
      op(homRes, P(t, at('fission') + 0.8, 0.4, pop));
      hetArr.set(P(t, at('fission') + 2.2, 0.85, easeOut));
      op(hetRes, P(t, at('fission') + 2.8, 0.4, pop));
    }
    if (t >= at('prop') && t <= end('prop') + 0.3) {
      const ph = ((t - at('prop')) * 0.7) % 1;
      const ang = lerp(Math.PI / 2, -Math.PI / 2, ph);
      attr(loopDot, 'cx', 300 + Math.cos(ang) * 34);
      attr(loopDot, 'cy', -65 + Math.sin(ang) * 47);
      op(loopPath, 0.65 + 0.35 * wave(t, 1.4));
    }
    if (t >= at('ethwork') && t <= end('ethwork') + 0.3) {
      ethSteps.step(1 + (t - at('ethwork')) / 2.2);
    }
    if (t >= at('limits') && t <= end('limits') + 0.3) {
      const pCol = P(t, at('limits') + 3.4, 1.4, easeOut);
      ttAlk.set(0.65, '#EA580C');
      ttEne.set(0.65, pCol > 0.5 ? '#E2E8F0' : '#EA580C');
    }
  };
});
