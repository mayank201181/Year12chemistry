/* Scene 4: S3.1 Transition metals & complex ions [HL].
   IB incomplete-d definition, SHOWPIECE 1: Transition-Element VIP Bouncer (Zn²⁺ 3d¹⁰ & Sc³⁺ 3d⁰
   rejected vs Cu²⁺ 3d⁹ admitted), animated FIFO-4s orbital boxes (Cr, Fe, Cu), variable oxidation
   states (Ti–Cu +2, Mn +7 vs Ca³⁺ cliff), Heterogeneous vs Homogeneous catalysis, 3-tier Magnetism
   gauge with kit magnet, Lewis acid-base coordinate bonding, SHOWPIECE 2: 3-Panel Complex Geometries
   + Denticity/EDTA chelate effect, and worked [Cr(en)₂Cl₂]⁺ step card. */
scene('transition', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('stage', ibchmStageBg(d.bg));
  d.add('room', ibchmRoom(d.bg));
  d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech'); d.who('aaron');

  // 1. IB Definition ('def')
  const cDef = ibchmCard(d.fg,
    '**[HL] IB DEFINITION OF A TRANSITION ELEMENT:**\nAn element whose atom has an **incomplete d sublevel**, OR which can give rise to **cations with an incomplete d sublevel (d¹–d⁹)**.\n• Explains colour, variable OS, catalysis, and paramagnetism!',
    { w: 710, size: 23.5, tab: 'HL IB DEFINITION', tabCol: '#6D28D9', stroke: IBCHM.violet, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 1: VIP Bouncer — Zn²⁺ & Sc³⁺ vs Cu²⁺ ('znsc')
  const bncG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, bncG);
  T(bncG, 0, -172, '[HL] TRANSITION CLUB CHECKLIST — INCOMPLETE d ONLY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = [
    ['Zn / Zn²⁺', '[Ar] 3d¹⁰ 4s²\nZn²⁺: [Ar] 3d¹⁰', '✗ NOT INVITED', 'Full 3d¹⁰ · colourless\ndiamagnetic · only +2', '#7F1D1D', '#FF6B6B'],
    ['Sc³⁺ ION', 'Sc: [Ar] 3d¹ 4s²\nSc³⁺: [Ar] 3d⁰', '✗ NO d-PROPS', 'Empty 3d⁰ · colourless\ndiamagnetic · only +3', '#78350F', '#F5B731'],
    ['Cu / Cu²⁺', 'Cu: [Ar] 3d¹⁰ 4s¹\nCu²⁺: [Ar] 3d⁹', '✓ INVITED!', 'Incomplete 3d⁹ cation!\nColoured & paramagnetic', '#14532D', '#56D69B'],
  ];
  const bncCards = cols.map(([h, cfg, st, note, bg, str], i) => {
    const x = -224 + i * 224;
    const cg = G(bncG);
    tr(cg, x, 10);
    E('rect', { x: -104, y: -150, width: 208, height: 325, rx: 16, fill: bg, stroke: str, 'stroke-width': 3.5 }, cg);
    T(cg, 0, -112, h, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, -64, cfg, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 28 });
    const pill = chip(cg, st, { size: 17, fill: 'rgba(15,23,42,0.85)', stroke: str, sw: 2.5, color: str });
    tr(pill, 0, 26);
    T(cg, 0, 82, note, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });
    return cg;
  });

  // 3. FIFO-4s Configurations & Aufbau Exceptions ('fifo')
  const fifoG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, fifoG);
  T(fifoG, 0, -172, '[HL] FIFO-4s: 4s ELECTRONS ALWAYS LEAVE BEFORE 3d!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fRows = [
    ['Cr (Z=24)†', '[Ar] 3d⁵ 4s¹', '→   Cr³⁺:  [Ar] 3d³', '#A78BFA'],
    ['Fe (Z=26)', '[Ar] 3d⁶ 4s²', '→   Fe²⁺:  [Ar] 3d⁶   →   Fe³⁺: [Ar] 3d⁵', '#56D69B'],
    ['Cu (Z=29)†', '[Ar] 3d¹⁰ 4s¹', '→   Cu⁺:   [Ar] 3d¹⁰  →   Cu²⁺: [Ar] 3d⁹', '#38BDF8'],
  ];
  const fEls = fRows.map(([el, neut, ions, col], i) => {
    const y = -98 + i * 90;
    const rg = G(fifoG);
    E('rect', { x: -325, y: y - 34, width: 650, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -304, y + 8, el, { size: 20, weight: 800, fill: col });
    T(rg, -162, y + 8, neut, { size: 20, weight: 800, fill: '#E2E8F0', font: FB });
    T(rg, 16, y + 8, ions, { size: 19, weight: 800, fill: '#FFE45C', font: FB });
    return rg;
  });
  T(fifoG, 0, 174, '†Cr and Cu are the two IB Aufbau exceptions (half-filled 3d⁵ / full 3d¹⁰)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. Variable Oxidation States ('varos')
  const osG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, osG);
  T(osG, 0, -166, '[HL] VARIABLE OXIDATION STATES — 4s & 3d CLOSE IN ENERGY', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const metals = [
    ['Ti', '+2,+3,+4', 4, '#38BDF8'],
    ['V', '+2..+5', 5, '#60A5FA'],
    ['Cr', '+2,+3,+6', 6, '#A78BFA'],
    ['Mn', '+2..+7', 7, '#F5B731'],
    ['Fe', '+2,+3', 3, '#56D69B'],
    ['Co', '+2,+3', 3, '#2DD4BF'],
    ['Ni', '+2', 2, '#34D399'],
    ['Cu', '+1,+2', 2, '#FB923C'],
  ];
  const osBars = metals.map(([sym, states, maxO, col], i) => {
    const x = -280 + i * 80;
    const hMax = maxO * 28;
    const bar = E('rect', { x: x - 22, y: 76 - hMax, width: 44, height: hMax, rx: 8, fill: col }, osG);
    T(osG, x, 104, sym, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(osG, x, 76 - hMax - 12, `+${maxO}`, { size: 17, weight: 800, anchor: 'middle', fill: col });
    return { bar, hMax };
  });
  T(osG, 0, 144, 'All Ti–Cu show +2 · Maximum peaks at Mn (+7) in MnO₄⁻ ([Ar] 3d⁵ 4s²)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(osG, 0, 178, 'Contrast Ca: Ca³⁺ must rip a 3p core electron → huge IE cliff!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 5. Catalysis Compare ('cat')
  const cmpCat = ibchmCompare(d.fg,
    { title: 'HETEROGENEOUS', col: '#2DD4BF',
      body: 'Different phase: **3d orbitals** **adsorb** reactants & weaken bonds:\n• **Fe(s)**: Haber (NH₃)\n• **V₂O₅(s)**: Contact (SO₃)\n• **Ni(s)**, **Pt/Pd/Rh**, **MnO₂(s)**' },
    { title: 'HOMOGENEOUS', col: '#A78BFA',
      body: 'Same phase: cycles through **variable oxidation states** (lower **E_a**):\n• **Fe²⁺ / Fe³⁺** (S₂O₈²⁻ + 2I⁻)\n• **Fe²⁺** in haemoglobin\n• **Co** in vitamin B₁₂' },
    { w: 725 });

  // 6. Magnetism 3-Tier Gauge with kit magnet ('mag')
  const magG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.rose, 'stroke-width': 4 }, magG);
  T(magG, 0, -172, '[HL] MAGNETIC PROPERTIES OF d-BLOCK SPECIES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const barM = magnet(magG, 190, 48); tr(barM, 0, -116);
  const mTiers = [
    ['DIAMAGNETIC', 'All e⁻ paired (0 unpaired)\nWeakly REPELLED', 'Sc³⁺ · Cu⁺ · Zn²⁺', '#64748B', '#E2E8F0'],
    ['PARAMAGNETIC', 'Unpaired d electrons\nAttracted; peaks at d⁵!', 'Mn²⁺, Fe³⁺ (5) · Cr (6)', '#38BDF8', '#BAE6FD'],
    ['FERROMAGNETIC', 'Permanent aligned domains\nRemains magnetic!', 'Uniquely Fe, Co, Ni', '#FF6B6B', '#FECACA'],
  ];
  mTiers.forEach(([hd, desc, ex, str, fg], i) => {
    const x = -222 + i * 222;
    E('rect', { x: x - 103, y: -64, width: 206, height: 244, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: str, 'stroke-width': 3 }, magG);
    T(magG, x, -28, hd, { size: 18, weight: 800, anchor: 'middle', fill: str });
    T(magG, x, 14, desc, { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });
    const c = chip(magG, ex, { size: 14.5, fill: 'rgba(15,23,42,0.9)', stroke: str, sw: 2, color: fg });
    tr(c, x, 134);
  });

  // 7. Complex Ions & Lewis Acid-Base Rule ('lewis')
  const lewG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, lewG);
  T(lewG, 0, -162, '[HL] COMPLEX IONS = LEWIS ACID–BASE COORDINATE BONDS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Ligand lone pair donating arrow into metal cation
  E('circle', { cx: -220, cy: -34, r: 52, fill: ball('#2DD4BF', '#0F766E'), stroke: '#FFFFFF', 'stroke-width': 3 }, lewG);
  T(lewG, -220, -36, ':NH₃', { size: 26, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(lewG, -220, -10, 'Ligand', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
  const datArr = arrow(lewG, -152, -34, 142, -34, { color: '#FFE45C', width: 7 });
  T(lewG, -5, -60, 'Lone pair → coordinate bond', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('circle', { cx: 215, cy: -34, r: 56, fill: ball('#A78BFA', '#5B21B6'), stroke: '#FFFFFF', 'stroke-width': 3 }, lewG);
  T(lewG, 215, -34, 'Mⁿ⁺', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(lewG, 215, -6, 'Metal ion', { size: 16, weight: 800, anchor: 'middle', fill: '#EDE9FE', font: FB });

  T(lewG, -220, 56, 'LEWIS BASE\n(e⁻ pair donor)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 26 });
  T(lewG, 215, 56, 'LEWIS ACID\n(e⁻ pair acceptor)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#C4B5FD', lh: 26 });

  const cnBadge = chip(lewG, 'CN = TOTAL COORDINATE BONDS (Σ count × denticity) — NOT LIGAND COUNT!', { size: 14.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(cnBadge, 0, 154);

  // 8. SHOWPIECE 2: 3-Panel Geometries + Denticity & EDTA Chelate ('dent')
  const geoG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, geoG);
  T(geoG, 0, -180, '[HL] LIGAND DENTICITY & COMPLEX GEOMETRIES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Panel 1: Octahedral CN=6
  E('rect', { x: -332, y: -150, width: 212, height: 222, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, geoG);
  T(geoG, -226, -120, 'OCTAHEDRAL · CN 6', { size: 16, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  E('line', { x1: -226, y1: -88, x2: -226, y2: 4, stroke: '#2DD4BF', 'stroke-width': 3 }, geoG);
  E('line', { x1: -278, y1: -42, x2: -174, y2: -42, stroke: '#2DD4BF', 'stroke-width': 3 }, geoG);
  E('line', { x1: -258, y1: -64, x2: -194, y2: -20, stroke: '#2DD4BF', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, geoG);
  E('circle', { cx: -226, cy: -42, r: 16, fill: '#0D9488', stroke: '#FFFFFF', 'stroke-width': 2 }, geoG);
  [[-226, -92], [-226, 8], [-282, -42], [-170, -42], [-262, -68], [-190, -16]].forEach(([x, y]) =>
    E('circle', { cx: x, cy: y, r: 9, fill: '#99F6E4', stroke: '#0D9488', 'stroke-width': 2 }, geoG));
  T(geoG, -226, 46, '90° · [Fe(H₂O)₆]²⁺\n[Fe(EDTA)]⁻ (hexadentate)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 20 });

  // Panel 2: Tetrahedral / Square Planar CN=4
  E('rect', { x: -106, y: -150, width: 212, height: 222, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, geoG);
  T(geoG, 0, -120, 'CN 4 · TETRA / SQ PL', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: 0, y1: -42, x2: 0, y2: -92, stroke: '#38BDF8', 'stroke-width': 3 }, geoG);
  E('line', { x1: 0, y1: -42, x2: -48, y2: -6, stroke: '#38BDF8', 'stroke-width': 3 }, geoG);
  E('line', { x1: 0, y1: -42, x2: 48, y2: -6, stroke: '#38BDF8', 'stroke-width': 3 }, geoG);
  E('line', { x1: 0, y1: -42, x2: 34, y2: -68, stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, geoG);
  E('circle', { cx: 0, cy: -42, r: 16, fill: '#2563EB', stroke: '#FFFFFF', 'stroke-width': 2 }, geoG);
  [[0, -94], [-50, -4], [50, -4], [36, -70]].forEach(([x, y]) =>
    E('circle', { cx: x, cy: y, r: 9, fill: '#BAE6FD', stroke: '#2563EB', 'stroke-width': 2 }, geoG));
  T(geoG, 0, 46, '109.5° [CuCl₄]²⁻ (tetra)\n90° cisplatin [Pt(NH₃)₂Cl₂]', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 20 });

  // Panel 3: Linear CN=2
  E('rect', { x: 120, y: -150, width: 212, height: 222, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2.5 }, geoG);
  T(geoG, 226, -120, 'LINEAR · CN 2', { size: 16, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('line', { x1: 164, y1: -42, x2: 288, y2: -42, stroke: '#A78BFA', 'stroke-width': 4 }, geoG);
  E('circle', { cx: 226, cy: -42, r: 16, fill: '#7C3AED', stroke: '#FFFFFF', 'stroke-width': 2 }, geoG);
  [[160, -42], [292, -42]].forEach(([x, y]) =>
    E('circle', { cx: x, cy: y, r: 11, fill: '#EDE9FE', stroke: '#7C3AED', 'stroke-width': 2 }, geoG));
  T(geoG, 226, 46, '180° · [Ag(NH₃)₂]⁺\nMonodentate: H₂O, NH₃, Cl⁻', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 20 });

  // Bottom denticity & chelate bar
  E('rect', { x: -332, y: 92, width: 664, height: 108, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, geoG);
  T(geoG, 0, 126, 'DENTICITY: Mono (H₂O, NH₃, Cl⁻, CN⁻) · Bi (en, C₂O₄²⁻) · Hexa (EDTA⁴⁻)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(geoG, 0, 162, 'CHELATE EFFECT: [Fe(H₂O)₆]³⁺ + EDTA⁴⁻ ⇌ [Fe(EDTA)]⁻ + 6H₂O (2→7, ΔS >> 0)', { size: 14.8, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 9. Worked Example [Cr(en)₂Cl₂]⁺ ('crwork')
  const crSteps = ibchmSteps(d.fg, '[HL] WORKED EXAMPLE: [Cr(en)₂Cl₂]⁺', [
    ['CN', '2 en (bidentate) + 2 Cl⁻  →  **2(2) + 2(1) = 6**'],
    ['CHARGE', '**x + 2(0) + 2(−1) = +1**   →   **Cr = +3**'],
    ['CONFIG', 'Cr (3d⁵ 4s¹) → drop **4s¹ + two 3d** → **3d³**'],
  ], { w: 725, stroke: IBCHM.gold });

  d.shot(0, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('znsc') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('fifo') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('varos') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('cat') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('mag') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('lewis') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('dent') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('crwork') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cDef, at('def') + 0.05, end('def') + 0.2, 780, 380);
  d.pop(bncG, at('znsc') + 0.05, end('znsc') + 0.2, 785, 385);
  d.pop(fifoG, at('fifo') + 0.05, end('fifo') + 0.2, 780, 385);
  d.pop(osG, at('varos') + 0.05, end('varos') + 0.2, 780, 385);
  d.pop(cmpCat, at('cat') + 0.05, end('cat') + 0.2, 780, 385);
  d.pop(magG, at('mag') + 0.05, end('mag') + 0.2, 780, 385);
  d.pop(lewG, at('lewis') + 0.05, end('lewis') + 0.2, 780, 385);
  d.pop(geoG, at('dent') + 0.05, end('dent') + 0.2, 780, 385);
  d.pop(crSteps, at('crwork') + 0.05, end('crwork') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('znsc') && t <= end('znsc') + 0.3) {
      bncCards.forEach((cg, i) => op(cg, P(t, at('znsc') + 0.1 + i * 0.6, 0.35, pop)));
    }
    if (t >= at('fifo') && t <= end('fifo') + 0.3) {
      fEls.forEach((rg, i) => op(rg, P(t, at('fifo') + 0.1 + i * 0.55, 0.35, pop)));
    }
    if (t >= at('varos') && t <= end('varos') + 0.3) {
      osBars.forEach(({ bar, hMax }, i) => {
        const p = P(t, at('varos') + 0.1 + i * 0.15, 0.45, easeOut);
        const h = Math.max(4, hMax * p);
        attr(bar, 'y', 76 - h);
        attr(bar, 'height', h);
      });
    }
    if (t >= at('lewis') && t <= end('lewis') + 0.3) {
      datArr.set(P(t, at('lewis') + 0.2, 0.8, easeOut));
    }
    if (t >= at('crwork')) {
      const f = clamp((t - at('crwork')) / Math.max(1, end('crwork') - at('crwork')));
      crSteps.step(1 + f * 3.5);
    }
  };
});
