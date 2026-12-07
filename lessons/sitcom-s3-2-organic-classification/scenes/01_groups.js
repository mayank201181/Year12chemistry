/* Scene 1: S3.2 Homologous series, functional groups & IUPAC naming (SL).
   Boiling-point duel (ethanol 78 °C vs methoxymethane −24 °C), homologous trends & general formulas,
   5 molecular representations + animated skeletal butan-2-ol, Class vs Functional Group table,
   4 carbonyl families, SHOWPIECE: 1°/2°/3° Alcohol vs Amine Trap, IUPAC bent-chain tracer
   (2-bromo-3-ethylpentane), and Ester Slicer worked examples. */
scene('groups', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('stage', ibchmStageBg(d.bg));
  d.add('room', ibchmRoom(d.bg));
  d.who('dr_siva'); d.who('enthalpy'); d.who('mech'); d.who('orbital'); d.who('aaron');

  // 1. Boiling-point duel: ethanol vs methoxymethane ('ethanol')
  const ethG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, ethG);
  T(ethG, 0, -172, 'SAME FORMULA C₂H₆O (M_r = 46) — OVER 100 °C APART!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left card: Ethanol
  E('rect', { x: -328, y: -140, width: 308, height: 278, rx: 16, fill: 'rgba(20,184,166,0.18)', stroke: '#2DD4BF', 'stroke-width': 3 }, ethG);
  T(ethG, -174, -104, 'ETHANOL', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ethG, -174, -72, 'CH₃CH₂−OH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const thEth = thermometer(ethG, 125, '#2DD4BF'); tr(thEth, -264, 112);
  T(ethG, -138, -22, 'bp = 78 °C', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ethG, -138, 16, 'Water-miscible liquid', { size: 17, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });
  T(ethG, -138, 52, 'Hydroxyl (−OH) forms', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(ethG, -138, 80, 'strong H-BONDING!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right card: Methoxymethane
  E('rect', { x: 20, y: -140, width: 308, height: 278, rx: 16, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 3 }, ethG);
  T(ethG, 174, -104, 'METHOXYMETHANE', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ethG, 174, -72, 'CH₃−O−CH₃', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const thMet = thermometer(ethG, 125, '#F06A8A'); tr(thMet, 82, 112);
  T(ethG, 210, -22, 'bp = −24 °C', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ethG, 210, 16, 'Gas at room temp', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE4E6', font: FB });
  T(ethG, 210, 52, 'Ether (−O−): no O−H', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(ethG, 210, 80, 'Dipole + LDFs only!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  T(ethG, 0, 180, 'Functional groups dictate BOTH physical properties AND chemical reactivity!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // 2. Homologous series & physical trends ('homolog')
  const homG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, homG);
  T(homG, 0, -178, 'HOMOLOGOUS SERIES — STEP BY −CH₂− (ΔM = 14.03 g mol⁻¹)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 trend tiles
  const drawTrend = (x, title, body, col) => {
    E('rect', { x: x - 104, y: -146, width: 208, height: 158, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, homG);
    T(homG, x, -112, title, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(homG, x, -76, body, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });
  };
  drawTrend(-222, 'CHAIN LENGTH ↑', 'Larger e⁻ cloud\nStronger LDFs\n→ Boiling pt RISES', '#56D69B');
  drawTrend(0, 'BRANCHING ↑', 'Less surface contact\nWeaker LDFs → bp ↓\n138 °C → 102 °C!', '#F5B731');
  drawTrend(222, 'SOLUBILITY ↓', 'C1–C3 miscible\n(H-bonds w/ water)\nLonger chain → insol.', '#38BDF8');

  // Branching example strip
  E('rect', { x: -326, y: 30, width: 652, height: 56, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, homG);
  T(homG, 0, 65, 'C₅H₁₂O:  pentan-1-ol (138 °C)  >  2-methylbutan-2-ol (102 °C)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Core SL general formulas strip
  E('rect', { x: -326, y: 102, width: 652, height: 96, rx: 12, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2 }, homG);
  T(homG, 0, 134, 'CORE GENERAL FORMULAS:   Alkane CₙH₂ₙ₊₂  ·  Alkene CₙH₂ₙ  ·  Alkyne CₙH₂ₙ₋₂', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(homG, 0, 170, 'Alcohol / Ether CₙH₂ₙ₊₂O  ·  Aldehyde / Ketone CₙH₂ₙO  ·  Acid / Ester CₙH₂ₙO₂', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 3. Five representations of butan-2-ol ('reps')
  const repG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, repG);
  T(repG, 0, -178, 'FIVE WAYS TO REPRESENT BUTAN-2-OL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const repRows = [
    ['EMPIRICAL', 'C₄H₁₀O', 'Simplest whole-number ratio', '#38BDF8'],
    ['MOLECULAR', 'C₄H₁₀O', 'Actual atoms in one molecule', '#A78BFA'],
    ['CONDENSED', 'CH₃CH(OH)CH₂CH₃', 'Atom-by-atom chain connectivity', '#2DD4BF'],
    ['FULL STRUCT.', 'Every C, H, O & bond', 'Complete 2D layout (4 bonds/C)', '#F5B731'],
  ];
  repRows.forEach(([tag, ex, note, col], i) => {
    const y = -132 + i * 56;
    E('rect', { x: -328, y: y - 20, width: 158, height: 42, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2 }, repG);
    T(repG, -249, y + 7, tag, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(repG, -152, y + 7, ex, { size: 19, weight: 800, fill: '#FFFFFF', font: FB });
    T(repG, 82, y + 7, note, { size: 16.5, weight: 700, fill: '#CBD5E1', font: FB });
  });

  // Bottom skeletal showcase with animated zig-zag
  E('rect', { x: -328, y: 84, width: 656, height: 116, rx: 14, fill: 'rgba(20,83,45,0.35)', stroke: '#56D69B', 'stroke-width': 2.5 }, repG);
  T(repG, -214, 120, 'SKELETAL FORMULA', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(repG, -214, 152, 'Vertices = C atoms\nOmit C−H hydrogens', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });

  // Zig-zag path: C1(-55,165) -> C2(-5,130) -> C3(45,165) -> C4(95,130), plus C2 -> OH(-5,98)
  const skelPath = E('path', { d: 'M-55,168 L-5,132 L45,168 L95,132 M-5,132 L-5,104', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, repG);
  const skelOH = T(repG, -5, 97, 'OH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const skelRule = chip(repG, 'KEEP H on −OH, −NH₂, −CHO!', { size: 17, fill: '#991B1B', stroke: '#FCA5A5', sw: 2, color: '#FFFFFF' });
  tr(skelRule, 212, 144);

  // 4. Compound Class vs Functional Group Table ('classes')
  const clsG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, clsG);
  T(clsG, 0, -180, 'COMPOUND CLASS  vs  FUNCTIONAL GROUP NAME', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const clsData = [
    ['Alkene', 'Alkenyl', 'C=C (-ene)'],
    ['Alkyne', 'Alkynyl', 'C≡C (-yne)'],
    ['Halogenoalkane', 'Halogeno', '−F, Cl, Br, I'],
    ['Alcohol', 'Hydroxyl', '−OH (-ol)'],
    ['Ether', 'Alkoxy', 'R−O−R\''],
    ['Amine', 'Amino', '−NH₂ / −NHR'],
    ['Amide', 'Amido', '−CONH₂'],
    ['Nitrile', 'Nitrile', '−C≡N'],
    ['Arene', 'Phenyl', '−C₆H₅ ring'],
  ];
  clsData.forEach(([cl, fg, st], i) => {
    const col = i < 5 ? 0 : 1, row = i < 5 ? i : i - 5;
    const x0 = col === 0 ? -330 : 12, y = -134 + row * 62;
    E('rect', { x: x0, y: y - 16, width: 318, height: 50, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: '#475569', 'stroke-width': 1.8 }, clsG);
    T(clsG, x0 + 12, y + 15, cl, { size: 15.5, weight: 800, fill: '#E2E8F0', font: FB });
    T(clsG, x0 + 138, y + 15, fg, { size: 16, weight: 800, fill: '#56D69B' });
    T(clsG, x0 + 308, y + 15, st, { size: 14, weight: 700, anchor: 'end', fill: '#FFE45C', font: FB });
  });
  T(clsG, 0, 192, 'IB Examiner Rule: Never write "alcohol" when asked for the "hydroxyl" functional group!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 5. Four Carbonyl Families ('carbonyl')
  const cbG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, cbG);
  T(cbG, 0, -180, 'FOUR CARBONYL (C=O) FAMILIES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cbCards = [
    [-168, -72, 'ALDEHYDE (-al)', 'R−CH=O', 'Terminal C=O (C-1) · e.g. propanal', '#2DD4BF'],
    [168, -72, 'KETONE (-one)', 'R−CO−R\'', 'Internal C=O (min C3) · propanone', '#38BDF8'],
    [-168, 72, 'CARBOXYLIC ACID', 'R−COOH', 'Carboxyl (-oic acid) · ethanoic acid', '#F06A8A'],
    [168, 72, 'ESTER', 'R−COO−R\'', 'Alkyl alkanoate · ethyl propanoate', '#F5B731'],
  ];
  cbCards.forEach(([cx, cy, title, form, sub, col]) => {
    E('rect', { x: cx - 156, y: cy - 62, width: 312, height: 124, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, cbG);
    T(cbG, cx, cy - 28, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(cbG, cx, cy + 10, form, { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cbG, cx, cy + 44, sub, { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  E('rect', { x: -324, y: 152, width: 648, height: 48, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: '#FF6B6B', 'stroke-width': 2 }, cbG);
  T(cbG, 0, 183, 'ALWAYS count the carbonyl / nitrile C:   CH₃CN = ETHANENITRILE (2 C)!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. SHOWPIECE: 1° / 2° / 3° Alcohol vs Amine Trap ('deg')
  const degG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.rose, 'stroke-width': 4 }, degG);
  T(degG, 0, -180, '1° / 2° / 3° CLASSIFICATION TRAP — COUNT CAREFULLY!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Alcohols & Halogenoalkanes
  E('rect', { x: -332, y: -152, width: 320, height: 344, rx: 16, fill: 'rgba(20,184,166,0.14)', stroke: '#2DD4BF', 'stroke-width': 3 }, degG);
  T(degG, -172, -118, 'ALCOHOLS & R−X', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(degG, -172, -88, 'Count C bonded to α-CARBON', { size: 16.5, weight: 800, anchor: 'middle', fill: '#CCFBF1', font: FB });
  T(degG, -172, -48, '1°: CH₃CH₂OH  (1 C on α-C)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(degG, -172, -16, '2°: (CH₃)₂CHOH  (2 C on α-C)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const alcRing = E('circle', { cx: -195, cy: 62, r: 30, fill: 'rgba(86,214,155,0.22)', stroke: '#56D69B', 'stroke-width': 3.5 }, degG);
  T(degG, -172, 68, '(CH₃)₃C — OH', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(degG, -172, 114, '3 carbons on α-C', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const alcRes = chip(degG, '3° TERTIARY ALCOHOL', { size: 17.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(alcRes, -172, 158);

  // Right: Amines
  E('rect', { x: 12, y: -152, width: 320, height: 344, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 3 }, degG);
  T(degG, 172, -118, 'AMINES', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(degG, 172, -88, 'Count C DIRECTLY on NITROGEN!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE4E6', font: FB });
  T(degG, 172, -48, '1°: R−NH₂  (1 C on N)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(degG, 172, -16, '2°: R₂NH  ·  3°: R₃N', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const amRing = E('circle', { cx: 230, cy: 62, r: 30, fill: 'rgba(255,107,107,0.28)', stroke: '#FF6B6B', 'stroke-width': 3.5 }, degG);
  T(degG, 172, 68, '(CH₃)₃C — NH₂', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(degG, 172, 114, 'Only 1 carbon bonded to N!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const amRes = chip(degG, '1° PRIMARY AMINE!', { size: 17.5, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(amRes, 172, 158);

  // 7. IUPAC Checklist + Bent-Chain Tracer ('iupac')
  const iupG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, iupG);
  T(iupG, 0, -180, 'IUPAC NAMING CHECKLIST (C1–C6)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -328, y: -152, width: 656, height: 84, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#A78BFA', 'stroke-width': 2 }, iupG);
  T(iupG, 0, -120, 'Priority: acid > ester > amide > nitrile > aldehyde > ketone > alcohol > amine > alkene', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });
  T(iupG, 0, -86, 'Roots: meth(1) · eth(2) · prop(3) · but(4) · pent(5) · hex(6)  ·  Alphabetical (ignore di/tri)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Worked bent chain: CH₃(1) - CH(Br)(2) - CH(3)[branch C₂H₅] - CH₂(4) - CH₃(5)
  T(iupG, 0, -34, 'WORKED EXAMPLE:   CH₃CH(Br)CH(CH₂CH₃)CH₂CH₃', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  const chainPath = E('path', { d: 'M-240,26 L-120,26 L0,26 L120,26 L230,26', fill: 'none', stroke: '#56D69B', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.45, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, iupG);
  // Substituent bonds
  E('line', { x1: -120, y1: 26, x2: -120, y2: 88, stroke: '#FF6B6B', 'stroke-width': 4 }, iupG);
  E('line', { x1: 0, y1: 26, x2: 0, y2: 88, stroke: '#F5B731', 'stroke-width': 4 }, iupG);
  const cNodes = [[-240, 'CH₃', 'C1'], [-120, 'CH', 'C2'], [0, 'CH', 'C3'], [120, 'CH₂', 'C4'], [230, 'CH₃', 'C5']];
  cNodes.forEach(([x, lbl, num]) => {
    E('circle', { cx: x, cy: 26, r: 24, fill: '#1E293B', stroke: '#56D69B', 'stroke-width': 3 }, iupG);
    T(iupG, x, 33, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(iupG, x, -8, num, { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  });
  T(iupG, -120, 114, 'Br  (2-bromo)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(iupG, 0, 114, 'C₂H₅  (3-ethyl)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const iupAns = chip(iupG, 'Locants (2, 3) < (3, 4) · b before e  →  2-BROMO-3-ETHYLPENTANE', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(iupAns, 0, 168);

  // 8. Ester Slicer Worked Examples ('ester')
  const estG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, estG);
  T(estG, 0, -180, 'NAMING ESTERS: SLICE  R−C(=O)  |  O−R\'', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(estG, 0, -144, 'Alkyl from alcohol (−O−R\') FIRST  ·  Alkanoate from acid (incl. C=O) SECOND', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const estRows = [
    ['CH₃CH₂C(=O) | O−CH₃', 'methyl propanoate', '1 C alcohol + 3 C acid'],
    ['CH₃C(=O) | O−CH₂CH₂CH₃', 'propyl ethanoate', '3 C alcohol + 2 C acid'],
    ['CH₃CH₂C(=O) | O−CH(CH₃)₂', 'propan-2-yl propanoate', 'branched 1-methylethyl + 3 C acid'],
  ];
  estRows.forEach(([form, name, note], i) => {
    const y = -88 + i * 82;
    E('rect', { x: -328, y: y - 26, width: 656, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: i === 0 ? '#56D69B' : '#38BDF8', 'stroke-width': 2.5 }, estG);
    T(estG, -308, y + 6, form, { size: 19, weight: 800, fill: '#FFFFFF', font: FB });
    T(estG, 308, y - 2, name, { size: 20, weight: 800, anchor: 'end', fill: '#FFE45C' });
    T(estG, 308, y + 26, note, { size: 15, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });
  const fruitChip = chip(estG, 'Fruit aromas: 3-methylbutyl ethanoate (banana) · ethyl butanoate (pineapple)', { size: 16.5, fill: 'rgba(245,183,49,0.2)', stroke: '#F5B731', sw: 2, color: '#FFE45C' });
  tr(fruitChip, 0, 174);

  d.shot(0, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('homolog') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('reps') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('classes') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('carbonyl') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('deg') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('iupac') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ester') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(ethG, at('ethanol') + 0.05, end('ethanol') + 0.2, 780, 385);
  d.pop(homG, at('homolog') + 0.05, end('homolog') + 0.2, 780, 385);
  d.pop(repG, at('reps') + 0.05, end('reps') + 0.2, 780, 385);
  d.pop(clsG, at('classes') + 0.05, end('classes') + 0.2, 780, 385);
  d.pop(cbG, at('carbonyl') + 0.05, end('carbonyl') + 0.2, 780, 385);
  d.pop(degG, at('deg') + 0.05, end('deg') + 0.2, 785, 385);
  d.pop(iupG, at('iupac') + 0.05, end('iupac') + 0.2, 780, 385);
  d.pop(estG, at('ester') + 0.05, end('ester') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('ethanol') && t <= end('ethanol') + 0.3) {
      const p = P(t, at('ethanol') + 0.2, 1.2, easeOut);
      thEth.set(lerp(0.15, 0.88, p));
      thMet.set(lerp(0.15, 0.22, p));
    }
    if (t >= at('reps') && t <= end('reps') + 0.3) {
      const p = P(t, at('reps') + 0.4, 1.4, easeOut);
      attr(skelPath, 'stroke-dashoffset', (1 - p).toFixed(4));
      op(skelOH, P(t, at('reps') + 1.5, 0.35, pop));
    }
    if (t >= at('deg') && t <= end('deg') + 0.3) {
      const sPulse = 1 + 0.08 * Math.sin(t * 6);
      tr(alcRing, 0, 0, sPulse);
      tr(amRing, 0, 0, sPulse);
    }
    if (t >= at('iupac') && t <= end('iupac') + 0.3) {
      const p = P(t, at('iupac') + 0.5, 1.5, easeOut);
      attr(chainPath, 'stroke-dashoffset', (1 - p).toFixed(4));
    }
  };
});
