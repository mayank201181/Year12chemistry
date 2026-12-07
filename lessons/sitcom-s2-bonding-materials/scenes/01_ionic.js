/* Scene 1: S2.1 & S2.3 Ionic & metallic lattices.
   Ionic bond 3D crystal definition, 7 IB polyatomic ions + Al2(SO4)3 & Ca3(PO4)2,
   Animated Coulomb Lattice Enthalpy bar chart (NaCl < NaF << MgO),
   Live Solid vs Molten conductivity circuit (mobile ions!),
   SHOWPIECE 1: Animated Ionic Lattice Shear-Fracture,
   SHOWPIECE 2: Animated Metallic Lattice & Delocalized Electron Sea,
   Period 3 & Group 1 metallic trends, [HL] Transition-metal 3d+4s delocalization, and carrier summary. */
scene('ionic', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Ionic Bond Definition ('def1')
  const defG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, defG);
  T(defG, 0, -146, 'S2.1 THE IONIC MODEL — 3D CRYSTAL LATTICE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Cation vs Anion size comparison
  E('rect', { x: -312, y: -108, width: 292, height: 185, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, defG);
  E('circle', { cx: -222, cy: -34, r: 30, fill: 'none', stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, defG);
  E('circle', { cx: -222, cy: -34, r: 19, fill: ball('#38BDF8', '#1D4ED8') }, defG);
  T(defG, -222, -27, '+', { size: 22, weight: 800, anchor: 'middle', fill: '#FFF' });
  T(defG, -124, -44, 'CATION (+)', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(defG, -124, -12, 'Loses e⁻ →\nSMALLER ion', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(defG, -166, 52, 'e.g. Na⁺ (102 pm)', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: 20, y: -108, width: 292, height: 185, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 2.5 }, defG);
  E('circle', { cx: 108, cy: -34, r: 22, fill: 'none', stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, defG);
  E('circle', { cx: 108, cy: -34, r: 34, fill: ball('#22C55E', '#15803D'), opacity: 0.9 }, defG);
  T(defG, 108, -26, '−', { size: 26, weight: 800, anchor: 'middle', fill: '#FFF' });
  T(defG, 212, -44, 'ANION (−)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(defG, 212, -12, 'Gains e⁻ →\nLARGER ion', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(defG, 166, 52, 'e.g. Cl⁻ (181 pm)', { size: 17, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  const noMol = chip(defG, 'Continuous 3D electrostatic lattice — NEVER say "ionic molecule"!', { size: 19, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(noMol, 0, 134);

  // 2. Seven Core IB Polyatomic Ions + Formula Balancing ('poly1')
  const polyG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, polyG);
  T(polyG, 0, -172, 'SEVEN CORE IB POLYATOMIC IONS (S2.1)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ions = [
    ['NH₄⁺', 'Ammonium', '+1', '#38BDF8'],
    ['OH⁻', 'Hydroxide', '−1', '#2DD4BF'],
    ['NO₃⁻', 'Nitrate', '−1', '#2DD4BF'],
    ['HCO₃⁻', 'Hydrogencarb.', '−1', '#2DD4BF'],
    ['CO₃²⁻', 'Carbonate', '−2', '#A78BFA'],
    ['SO₄²⁻', 'Sulfate', '−2', '#A78BFA'],
    ['PO₄³⁻', 'Phosphate', '−3', '#F06A8A'],
  ];
  ions.forEach(([form, name, chg, col], i) => {
    const colIdx = i < 4 ? 0 : 1, rowIdx = i < 4 ? i : i - 4;
    const bx = colIdx === 0 ? -328 : 14, by = -142 + rowIdx * 54;
    E('rect', { x: bx, y: by, width: 314, height: 44, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, polyG);
    T(polyG, bx + 16, by + 29, form, { size: 21, weight: 800, fill: col });
    T(polyG, bx + 114, by + 29, name, { size: 18, weight: 700, fill: '#F8FAFC', font: FB });
    T(polyG, bx + 296, by + 29, chg, { size: 20, weight: 800, anchor: 'end', fill: '#FFE45C' });
  });
  // Worked examples bottom bar
  E('rect', { x: -328, y: 84, width: 656, height: 108, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: IBCHM.gold, 'stroke-width': 2.5 }, polyG);
  T(polyG, 0, 122, '2 Al³⁺ (+6)  +  3 SO₄²⁻ (−6)  →  Al₂(SO₄)₃  (brackets for >1!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(polyG, 0, 162, 'Ca₃(PO₄)₂  =  3 Ca²⁺ + 2 PO₄³⁻  =  5 ions per formula unit', { size: 20, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Animated Coulomb Lattice Enthalpy Bar Chart ('coul1')
  const coulG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, coulG);
  T(coulG, 0, -170, 'LATTICE ENTHALPY:  F ∝ |q₊ · q₋| / r²', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coulG, 0, -134, 'Rule: Check IONIC CHARGE first, then IONIC RADIUS!', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('line', { x1: -300, y1: 118, x2: 300, y2: 118, stroke: '#94A3B8', 'stroke-width': 3 }, coulG);
  const bars = [
    { x: -195, maxH: 64, col: '#38BDF8', name: 'NaCl', mp: '801 °C', info: '+1 / −1 · Cl⁻ 181 pm' },
    { x: 0, maxH: 80, col: '#2DD4BF', name: 'NaF', mp: '993 °C', info: '+1 / −1 · F⁻ 133 pm' },
    { x: 195, maxH: 212, col: '#F5B731', name: 'MgO', mp: '2852 °C', info: '+2 / −2 · 72 / 140 pm' },
  ].map(b => {
    const r = E('rect', { x: b.x - 52, y: 118, width: 104, height: 0, rx: 10, fill: b.col }, coulG);
    const mpT = T(coulG, b.x, 108, b.mp, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(coulG, b.x, 148, b.name, { size: 24, weight: 800, anchor: 'middle', fill: b.col });
    T(coulG, b.x, 178, b.info, { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { ...b, r, mpT };
  });

  // 4. Conductivity Split Circuit ('cond1')
  const condG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, condG);
  T(condG, 0, -166, 'IONIC CONDUCTIVITY — MOBILE CHARGE CARRIERS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Solid NaCl
  E('rect', { x: -328, y: -130, width: 308, height: 255, rx: 14, fill: 'rgba(239,68,68,0.10)', stroke: '#EF4444', 'stroke-width': 2.5 }, condG);
  T(condG, -174, -96, 'SOLID NaCl(s) · OFF', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const bulbOff = bulbSym(condG); tr(bulbOff, -174, -44, 0.72); bulbOff.set(0);
  const fixedIons = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
    const pos = (r + c) % 2 === 0;
    const cx = -246 + c * 48, cy = 22 + r * 44;
    const g = G(condG);
    E('circle', { r: pos ? 13 : 16, fill: pos ? '#3B82F6' : '#10B981' }, g);
    T(g, 0, 5, pos ? '+' : '−', { size: 15, weight: 800, anchor: 'middle', fill: '#FFF' });
    tr(g, cx, cy);
    fixedIons.push({ g, cx, cy, ph: r * 3 + c });
  }
  T(condG, -174, 108, 'Ions fixed in lattice!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: Molten / Aqueous NaCl
  E('rect', { x: 20, y: -130, width: 308, height: 255, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 2.5 }, condG);
  T(condG, 174, -96, 'MOLTEN / (aq) · CONDUCTS!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const bulbOn = bulbSym(condG); tr(bulbOn, 174, -44, 0.72); bulbOn.set(1);
  // Electrodes
  E('rect', { x: 42, y: -2, width: 14, height: 84, rx: 4, fill: '#EF4444' }, condG);
  T(condG, 49, 102, '−', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: 292, y: -2, width: 14, height: 84, rx: 4, fill: '#38BDF8' }, condG);
  T(condG, 299, 102, '+', { size: 20, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  const mobIons = [
    { pos: true, y: 18, ph: 0.0 }, { pos: true, y: 60, ph: 0.5 },
    { pos: false, y: 38, ph: 0.25 }, { pos: false, y: 72, ph: 0.75 },
  ].map(m => {
    const g = G(condG);
    E('circle', { r: m.pos ? 13 : 16, fill: m.pos ? '#3B82F6' : '#10B981' }, g);
    T(g, 0, 5, m.pos ? '+' : '−', { size: 15, weight: 800, anchor: 'middle', fill: '#FFF' });
    return { ...m, g };
  });
  T(condG, 174, 108, 'MOBILE IONS migrate!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const hydChip = chip(condG, 'Polar water hydrates ions (ion–dipole); insoluble in non-polar hexane', { size: 17.5, fill: '#1E293B', stroke: '#38BDF8', sw: 2, color: '#E2E8F0' });
  tr(hydChip, 0, 166);

  // 5. SHOWPIECE 1: Animated Ionic Lattice Shear-Fracture ('brittle1')
  const britG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.bad, 'stroke-width': 4 }, britG);
  T(britG, 0, -158, 'WHY IONIC CRYSTALS ARE BRITTLE UNDER SHEAR', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const shearArr = arrow(britG, -295, -52, -168, -52, { color: '#EF4444', width: 7, head: 22 });
  T(britG, -238, -78, 'SHEAR FORCE', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const topPlane = G(britG), botPlane = G(britG);
  const drawIon = (parent, x, y, pos) => {
    const g = G(parent);
    E('circle', { r: pos ? 20 : 25, fill: pos ? ball('#3B82F6', '#1D4ED8') : ball('#10B981', '#047857'), stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    T(g, 0, 8, pos ? '+' : '−', { size: 24, weight: 800, anchor: 'middle', fill: '#FFF' });
    tr(g, x, y);
  };
  for (let c = 0; c < 5; c++) {
    drawIon(topPlane, -110 + c * 62, -52, c % 2 === 0);
    drawIon(botPlane, -110 + c * 62, 16, c % 2 === 1);
    drawIon(botPlane, -110 + c * 62, 84, c % 2 === 0);
  }
  const crackLine = E('line', { x1: -145, y1: -18, x2: 245, y2: -18, stroke: '#EF4444', 'stroke-width': 5, 'stroke-dasharray': '10 6' }, britG);
  const repTag = chip(britG, '+ FACES +  &  − FACES −  →  REPULSION CLEAVES CRYSTAL!', { size: 19.5, fill: '#7F1D1D', stroke: '#EF4444', sw: 3, color: '#FFE45C' });
  tr(repTag, 0, 152);

  // 6. SHOWPIECE 2: Animated Metallic Lattice & Delocalized Sea ('metal1')
  const metG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, metG);
  T(metG, 0, -164, 'S2.3 METALLIC BONDING — MALLEABLE & DUCTILE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -300, y: -120, width: 600, height: 226, rx: 22, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '8 5' }, metG);
  const mTopRow = G(metG), mBotRow = G(metG);
  for (let c = 0; c < 5; c++) {
    [mTopRow, mBotRow].forEach((row, ri) => {
      const g = G(row);
      E('circle', { r: 27, fill: ball('#F59E0B', '#B45309'), stroke: '#0F172A', 'stroke-width': 3 }, g);
      T(g, 0, 7, 'Mⁿ⁺', { size: 19, weight: 800, anchor: 'middle', fill: '#FFF' });
      tr(g, -210 + c * 102 + ri * 20, ri === 0 ? -54 : 38);
    });
  }
  const rr = rng(42), seaE = [];
  for (let i = 0; i < 16; i++) {
    const g = G(metG);
    E('circle', { r: 10, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, g);
    T(g, 0, 4, 'e⁻', { size: 11, weight: 800, anchor: 'middle', fill: '#0F172A' });
    seaE.push({ g, x0: -260 + rr() * 520, y0: -98 + rr() * 184, sp: 24 + rr() * 34, ph: rr() * TAU });
  }
  const metChip = chip(metG, 'Non-directional e⁻ sea cushions planes · Conducts solid & molten', { size: 18, fill: '#0F172A', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(metChip, 0, 154);

  // 7. Period 3 & Group 1 Metallic Strength Trends ('mtrend1')
  const mtG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, mtG);
  T(mtG, 0, -158, 'METALLIC BOND STRENGTH: CHARGE & RADIUS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -280, y1: 86, x2: 280, y2: 86, stroke: '#94A3B8', 'stroke-width': 3 }, mtG);
  const mBars = [
    { x: -180, maxH: 38, col: '#38BDF8', sym: 'Na⁺ (1 e⁻)', mp: '98 °C' },
    { x: 0, maxH: 138, col: '#2DD4BF', sym: 'Mg²⁺ (2 e⁻)', mp: '650 °C' },
    { x: 180, maxH: 150, col: '#F5B731', sym: 'Al³⁺ (3 e⁻)', mp: '660 °C' },
  ].map(b => {
    const r = E('rect', { x: b.x - 52, y: 86, width: 104, height: 0, rx: 10, fill: b.col }, mtG);
    const mpT = T(mtG, b.x, 76, b.mp, { size: 22, weight: 800, anchor: 'middle', fill: '#FFF' });
    T(mtG, b.x, 118, b.sym, { size: 20, weight: 800, anchor: 'middle', fill: b.col });
    return { ...b, r, mpT };
  });
  const g1Note = chip(mtG, 'Down Group 1 (larger radius): m.p. falls  Li > Na > K > Rb > Cs', { size: 19, fill: '#1E293B', stroke: '#A78BFA', sw: 2.5, color: '#E9D5FF' });
  tr(g1Note, 0, 162);

  // 8. [HL] Transition-Metal d-Electron Delocalization ('dblock1')
  const hlG = ibchmCard(d.fg,
    '**[HL] TRANSITION METALS (3d + 4s DELOCALIZATION):**\n• **Ca (842 °C):** delocalizes only two **4s** electrons\n• **Fe (1538 °C):** close 3d/4s energies delocalize **4s + unpaired 3d e⁻** → far stronger metallic bonding!\n• **Zn (420 °C):** full **3d¹⁰** stays localized → mainly 4s² delocalizes',
    { w: 695, size: 22.5, tab: 'HL · d-BLOCK METALS', tabCol: '#6D28D9', stroke: IBCHM.violet, boldFill: '#FFE45C' });

  // 9. Carrier Summary ('wrap1')
  const cWrap = ibchmCompare(d.fg,
    { title: 'IONIC (Molten / aq)', col: '#38BDF8', body: 'Charge carrier:\n**MOBILE IONS**\n(Solid = insulator)\nBrittle under shear' },
    { title: 'METALLIC (Solid / l)', col: '#56D69B', body: 'Charge carrier:\n**DELOCALIZED e⁻**\nConducts solid & molten\nMalleable & ductile' },
    { w: 710 });

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('poly1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('coul1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('cond1') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('brittle1') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('metal1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('mtrend1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('dblock1') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('wrap1') - 0.05, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(defG, at('def1') + 0.05, end('def1') + 0.2, 780, 380);
  d.pop(polyG, at('poly1') + 0.05, end('poly1') + 0.2, 780, 380);
  d.pop(coulG, at('coul1') + 0.05, end('coul1') + 0.2, 780, 380);
  d.pop(condG, at('cond1') + 0.05, end('cond1') + 0.2, 780, 380);
  d.pop(britG, at('brittle1') + 0.05, end('brittle1') + 0.2, 780, 380);
  d.pop(metG, at('metal1') + 0.05, end('metal1') + 0.2, 780, 380);
  d.pop(mtG, at('mtrend1') + 0.05, end('mtrend1') + 0.2, 780, 380);
  d.pop(hlG, at('dblock1') + 0.05, end('dblock1') + 0.2, 785, 375);
  d.pop(cWrap, at('wrap1') + 0.05, end('wrap1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('coul1') && t <= end('coul1') + 0.3) {
      bars.forEach((b, i) => {
        const p = P(t, at('coul1') + 0.3 + i * 0.6, 0.9, easeOut);
        const h = b.maxH * p;
        attr(b.r, 'y', 118 - h); attr(b.r, 'height', h);
        attr(b.mpT, 'y', 106 - h); op(b.mpT, clamp(p * 2));
      });
    }
    if (t >= at('cond1') && t <= end('cond1') + 0.3) {
      fixedIons.forEach(f => tr(f.g, f.cx + Math.sin(t * 22 + f.ph) * 2.2, f.cy + Math.cos(t * 19 + f.ph) * 2.2));
      mobIons.forEach(m => {
        const u = ((t * 0.35 + m.ph) % 1);
        const x = m.pos ? lerp(272, 74, u) : lerp(74, 272, u);
        tr(m.g, x, m.y + Math.sin(t * 3 + m.ph * 6) * 4);
      });
    }
    if (t >= at('brittle1') && t <= end('brittle1') + 0.3) {
      const sh = P(t, at('brittle1') + 0.4, 1.2, ease);
      const cl = P(t, at('brittle1') + 1.8, 0.7, easeOut);
      shearArr.set(clamp(sh * 1.4));
      tr(topPlane, 62 * sh, -28 * cl);
      op(crackLine, cl);
      op(repTag, clamp(cl * 2));
    }
    if (t >= at('metal1') && t <= end('metal1') + 0.3) {
      const sl = P(t, at('metal1') + 0.5, 2.2, ease);
      tr(mTopRow, 52 * Math.sin(sl * Math.PI * 0.85), 0);
      seaE.forEach(e => {
        const x = ((e.x0 + 280 + t * e.sp) % 560) - 280;
        const y = e.y0 + Math.sin(t * 2.6 + e.ph) * 12;
        tr(e.g, x, y);
      });
    }
    if (t >= at('mtrend1') && t <= end('mtrend1') + 0.3) {
      mBars.forEach((b, i) => {
        const p = P(t, at('mtrend1') + 0.25 + i * 0.45, 0.85, easeOut);
        const h = b.maxH * p;
        attr(b.r, 'y', 86 - h); attr(b.r, 'height', h);
        attr(b.mpT, 'y', 74 - h); op(b.mpT, clamp(p * 2));
      });
    }
  };
});
