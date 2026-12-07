/* Scene 1: S3.1 Effective nuclear charge & periodic trends.
   s/p/d/f block architecture, Z_eff ≈ Z − S, SHOWPIECE 1: Animated Period 3 contracting covalent
   radii (Na 160 → Cl 100 pm) + Isoelectronic 10 e⁻ contraction bar, SHOWPIECE 2: Animated Period 3
   IE₁ line graph with glowing HL dip beacons at Al (578, 3p¹) and S (1000, 3p⁴ spin-pair repulsion),
   EA₁ F vs Cl exception, and Electronegativity vs Metallic Character diagonal grid. */
scene('trends', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('stage', ibchmStageBg(d.bg));
  d.add('room', ibchmRoom(d.bg));
  d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Periodic Table Blocks ('blocks')
  const blkG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, blkG);
  T(blkG, 0, -166, 'PERIODIC TABLE ARCHITECTURE — ORDERED BY Z', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stylized s, d, p, f blocks
  const drawBlk = (x, y, w, h, fill, stroke, lbl, sub) => {
    E('rect', { x, y, width: w, height: h, rx: 10, fill, stroke, 'stroke-width': 3 }, blkG);
    T(blkG, x + w / 2, y + h / 2 - 4, lbl, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(blkG, x + w / 2, y + h / 2 + 22, sub, { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  };
  drawBlk(-315, -124, 96, 178, 'rgba(20,184,166,0.35)', '#2DD4BF', 's-block', 'G1–2');
  drawBlk(-206, -54, 240, 108, 'rgba(167,139,250,0.32)', '#A78BFA', 'd-block', 'Transition (3d–5d)');
  drawBlk(48, -124, 267, 178, 'rgba(245,183,49,0.28)', '#F5B731', 'p-block', 'G13–18 (non-metals)');
  drawBlk(-180, 72, 360, 56, 'rgba(240,106,138,0.30)', '#F06A8A', 'f-block', 'Lanthanoids & Actinoids');
  T(blkG, -155, 162, '→ PERIODS = highest shell n', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(blkG, 165, 162, '↓ GROUPS = same valence e⁻', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // 2. Z_eff ≈ Z − S compare ('zeff')
  const zeffG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, zeffG);
  T(zeffG, 0, -166, 'EFFECTIVE NUCLEAR CHARGE & SHIELDING', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -240, y: -136, width: 480, height: 64, rx: 14, fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 3 }, zeffG);
  T(zeffG, 0, -94, 'Z_eff  ≈  Z  −  S', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Left box: across period
  E('rect', { x: -325, y: -48, width: 310, height: 228, rx: 16, fill: 'rgba(20,83,45,0.35)', stroke: '#56D69B', 'stroke-width': 3 }, zeffG);
  T(zeffG, -170, -12, 'ACROSS A PERIOD (→)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(zeffG, -170, 28, '• Nuclear charge Z ↑ (+1/step)\n• Same main energy level (n)\n• Core shielding S ≈ constant\n• Z_eff ↑ → stronger pull!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 34 });
  // Right box: down group
  E('rect', { x: 15, y: -48, width: 310, height: 228, rx: 16, fill: 'rgba(124,45,18,0.35)', stroke: '#F5B731', 'stroke-width': 3 }, zeffG);
  T(zeffG, 170, -12, 'DOWN A GROUP (↓)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(zeffG, 170, 28, '• New principal shell n added\n• Distance r ↑ dramatically\n• Inner-shell shielding S ↑\n• Weaker valence attraction!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 34 });

  // 3. SHOWPIECE 1: Animated Period 3 Atomic Radius Contraction ('rad')
  const radG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, radG);
  T(radG, 0, -170, 'PERIOD 3 COVALENT RADIUS (pm) — F ∝ Z_eff / r²', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const radData = [
    ['Na', 160, 44, -274, '#2DD4BF'],
    ['Mg', 140, 38.5, -180, '#34D399'],
    ['Al', 124, 34, -92, '#38BDF8'],
    ['Si', 114, 31, -8, '#60A5FA'],
    ['P', 109, 29.5, 72, '#A78BFA'],
    ['S', 104, 28, 150, '#F472B6'],
    ['Cl', 100, 26.5, 226, '#F5B731'],
  ];
  const radSpheres = radData.map(([sym, pm, r, x, col]) => {
    const sg = G(radG);
    tr(sg, x, -42);
    E('circle', { r, fill: ball(col, '#0F172A'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, sg);
    T(sg, 0, 5, sym, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(sg, 0, r + 26, `${pm}`, { size: 18, weight: 800, anchor: 'middle', fill: col });
    return sg;
  });
  const radArr = arrow(radG, -295, 58, 280, 58, { color: '#2DD4BF', width: 5 });
  T(radG, 0, 92, 'Same n = 3 shell (10 core e⁻)  ·  Z rises +11 → +17  ⇒  Shell pulled inward!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: -320, y: 118, width: 640, height: 74, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2 }, radG);
  T(radG, 0, 148, '↓ Down a group: new shell added → radius INCREASES sharply', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(radG, 0, 176, '→ Across 3d metals (Sc–Zn): inner 3d shielding keeps radius nearly flat!', { size: 16, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  // 4. Ionic Radius & Isoelectronic 10 e⁻ Series ('ions')
  const ionG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, ionG);
  T(ionG, 0, -178, 'IONIC RADIUS & ISOELECTRONIC SERIES (10 e⁻)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top split: Cation smaller vs Anion larger + Al³⁺ → P³⁻ jump
  E('rect', { x: -325, y: -152, width: 312, height: 92, rx: 12, fill: 'rgba(20,83,45,0.4)', stroke: '#56D69B', 'stroke-width': 2.5 }, ionG);
  T(ionG, -169, -120, 'CATIONS SMALLER (lose shell)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ionG, -169, -84, 'Na (160) → Na⁺ (102 pm)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 13, y: -152, width: 312, height: 92, rx: 12, fill: 'rgba(127,29,29,0.4)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, ionG);
  T(ionG, 169, -120, 'ANIONS LARGER (extra repulsion)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ionG, 169, -84, 'Cl 100→181 · Al³⁺ 54→P³⁻ 212 pm', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Bottom bar chart: 10 e⁻ isoelectronic ions
  T(ionG, 0, -28, 'All 6 ions share 1s² 2s² 2p⁶ (10 e⁻) — higher Z pulls closer!', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  const isoData = [
    ['N³⁻', '+7', 146, '#FF6B6B'],
    ['O²⁻', '+8', 140, '#FB923C'],
    ['F⁻', '+9', 133, '#F5B731'],
    ['Na⁺', '+11', 102, '#34D399'],
    ['Mg²⁺', '+12', 72, '#38BDF8'],
    ['Al³⁺', '+13', 54, '#A78BFA'],
  ];
  const isoBars = isoData.map(([ion, z, pm, col], i) => {
    const y = 6 + i * 32;
    T(ionG, -270, y + 8, `${ion} (${z})`, { size: 17, weight: 800, anchor: 'end', fill: col });
    const wMax = (pm / 160) * 410;
    const bar = E('rect', { x: -252, y: y - 10, width: wMax, height: 22, rx: 6, fill: col }, ionG);
    T(ionG, -242 + wMax, y + 7, `${pm} pm`, { size: 16, weight: 800, fill: '#FFFFFF', font: FB });
    return { bar, wMax };
  });

  // 5. SHOWPIECE 2: Animated Period 3 First Ionization Energy Graph ('ie1' + 'dip1' + 'dip2')
  const p3G = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, p3G);
  const p3Head = T(p3G, 0, -188, 'PERIOD 3 FIRST IONIZATION ENERGY: X(g) → X⁺(g) + e⁻', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: x = -280..120, y = -135..118 (IE 0..1600)
  E('line', { x1: -280, y1: 118, x2: 120, y2: 118, stroke: '#94A3B8', 'stroke-width': 3 }, p3G);
  E('line', { x1: -280, y1: 118, x2: -280, y2: -140, stroke: '#94A3B8', 'stroke-width': 3 }, p3G);
  T(p3G, -292, 58, '400', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(p3G, -292, -6, '800', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(p3G, -292, -70, '1200', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(p3G, -292, -132, '1600', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });

  // Period 3 IE₁ values from guide.ts: Na 496, Mg 738, Al 578, Si 787, P 1012, S 1000, Cl 1251, Ar 1521
  const p3Data = [
    ['Na', 496, -245], ['Mg', 738, -196], ['Al', 578, -147], ['Si', 787, -98],
    ['P', 1012, -49], ['S', 1000, 0], ['Cl', 1251, 49], ['Ar', 1521, 98],
  ].map(([sym, val, x]) => ({ sym, val, x, y: 118 - (val / 1600) * 252 }));

  const p3D = 'M' + p3Data.map(q => `${q.x},${q.y.toFixed(1)}`).join(' L');
  const p3Line = E('path', { d: p3D, fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, p3G);
  const p3Dots = p3Data.map(q => {
    const isDip = q.sym === 'Al' || q.sym === 'S';
    const c = E('circle', { cx: q.x, cy: q.y, r: isDip ? 8 : 6, fill: isDip ? '#FF6B6B' : '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, p3G);
    T(p3G, q.x, 142, q.sym, { size: 17, weight: 800, anchor: 'middle', fill: isDip ? '#FF6B6B' : '#E2E8F0' });
    return { c, q };
  });
  const beaconAl = E('circle', { cx: p3Data[2].x, cy: p3Data[2].y, r: 22, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, p3G);
  const beaconS = E('circle', { cx: p3Data[5].x, cy: p3Data[5].y, r: 22, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4 }, p3G);

  // Side explanation panel inside p3G
  E('rect', { x: 138, y: -140, width: 198, height: 282, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#64748B', 'stroke-width': 2 }, p3G);
  const p3SideTitle = T(p3G, 237, -106, 'GENERAL TREND', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const p3SideA = T(p3G, 237, -68, 'Z rises +11 → +18', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const p3SideB = T(p3G, 237, -36, 'Same shell (n = 3)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const p3SideC = T(p3G, 237, -4, 'Constant shielding', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const p3SideD = T(p3G, 237, 28, 'Smaller radius →', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  const p3SideE = T(p3G, 237, 60, 'IE₁ rises sharply!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Mini 3p⁴ spin-pair orbital boxes (shown on 'dip2')
  const pairMini = G(p3G);
  tr(pairMini, 237, 108);
  ['↑↓', '↑', '↑'].forEach((s, i) => {
    const bx = -72 + i * 50;
    E('rect', { x: bx, y: -22, width: 44, height: 40, rx: 6, fill: i === 0 ? 'rgba(239,68,68,0.3)' : 'rgba(56,189,248,0.14)', stroke: i === 0 ? '#FF6B6B' : '#38BDF8', 'stroke-width': 2 }, pairMini);
    T(pairMini, bx + 22, 7, s, { size: 22, weight: 800, anchor: 'middle', fill: i === 0 ? '#FFE45C' : '#38BDF8' });
  });
  const p3Bot = T(p3G, 0, 198, 'Na (496) → Ar (1521 kJ mol⁻¹): higher Z_eff, smaller radius · Down group: IE₁ ↓', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Electron Affinity ('ea1')
  const cEA = ibchmCard(d.fg,
    '**FIRST ELECTRON AFFINITY (EA₁):**   **X(g) + e⁻ → X⁻(g)**\n• More exothermic (negative) across a period as **Z_eff ↑**\n• **KEY EXCEPTION:** **F (−328)** is LESS exothermic than **Cl (−349 kJ mol⁻¹)** — tiny **2p** shell repels incoming e⁻!\n• **2nd EA** (**O⁻ + e⁻ → O²⁻**) is ALWAYS **endothermic**!',
    { w: 710, size: 22.5, tab: 'ELECTRON AFFINITY', tabCol: '#C2410C', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  // 7. Electronegativity vs Metallic Character Diagonal Grid ('chi')
  const chiG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, chiG);
  T(chiG, 0, -162, 'ELECTRONEGATIVITY (χ) vs METALLIC CHARACTER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -280, y: -120, width: 560, height: 240, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#475569', 'stroke-width': 2.5 }, chiG);
  // Diagonal arrow up-right for χ
  const arrChi = arrow(chiG, -220, 72, 220, -72, { color: '#38BDF8', width: 6 });
  const arrMet = arrow(chiG, 210, -48, -210, 92, { color: '#F5B731', width: 6 });
  // Corner badges
  const bF = chip(chiG, 'F  (χ = 4.0)  MAX χ · NON-METAL', { size: 18, fill: '#1E3A8A', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(bF, 128, -90);
  const bCs = chip(chiG, 'Cs  (low IE₁)  MAX METALLIC', { size: 18, fill: '#78350F', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(bCs, -125, 92);
  T(chiG, 0, 162, 'χ pulls shared covalent e⁻ pair (↑ across, ↓ down)  ·  Metallic character runs OPPOSITE!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('zeff') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('rad') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ions') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ie1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('dip1') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('dip2') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('ea1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('chi') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(blkG, at('blocks') + 0.05, end('blocks') + 0.2, 780, 385);
  d.pop(zeffG, at('zeff') + 0.05, end('zeff') + 0.2, 780, 385);
  d.pop(radG, at('rad') + 0.05, end('rad') + 0.2, 780, 385);
  d.pop(ionG, at('ions') + 0.05, end('ions') + 0.2, 780, 385);
  d.pop(p3G, at('ie1') + 0.05, end('dip2') + 0.2, 780, 385);
  d.pop(cEA, at('ea1') + 0.05, end('ea1') + 0.2, 780, 380);
  d.pop(chiG, at('chi') + 0.05, end('chi') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('rad') && t <= end('rad') + 0.3) {
      radSpheres.forEach((sg, i) => op(sg, P(t, at('rad') + 0.1 + i * 0.22, 0.3, pop)));
      radArr.set(P(t, at('rad') + 0.3, 1.4, easeOut));
    }
    if (t >= at('ions') && t <= end('ions') + 0.3) {
      isoBars.forEach(({ bar, wMax }, i) => {
        const p = P(t, at('ions') + 0.25 + i * 0.18, 0.5, easeOut);
        attr(bar, 'width', Math.max(4, wMax * p));
      });
    }
    if (t >= at('ie1') && t <= end('dip2') + 0.3) {
      const pDraw = P(t, at('ie1') + 0.15, 2.0, easeOut);
      attr(p3Line, 'stroke-dashoffset', (1 - pDraw).toFixed(4));
      p3Dots.forEach(({ c }, i) => op(c, P(t, at('ie1') + 0.15 + i * 0.22, 0.25)));
      const onD1 = t >= at('dip1') - 0.05 && t < at('dip2') - 0.05;
      const onD2 = t >= at('dip2') - 0.05;
      op(beaconAl, onD1 ? 1 : 0);
      op(beaconS, onD2 ? 1 : 0);
      if (onD1) tr(beaconAl, 0, 0, 1 + 0.08 * Math.sin(t * 6));
      if (onD2) tr(beaconS, 0, 0, 1 + 0.08 * Math.sin(t * 6));
      op(pairMini, onD2 ? 1 : 0);
      if (onD1) {
        setText(p3Head, '[HL] DIP 1: Mg (738) → Al (578 kJ mol⁻¹)  (ALSO Be → B)');
        setText(p3SideTitle, 'DIP 1: 3s² → 3p¹');
        setText(p3SideA, 'Al enters 3p¹');
        setText(p3SideB, 'Higher energy');
        setText(p3SideC, 'Partially shielded');
        setText(p3SideD, 'by filled 3s² →');
        setText(p3SideE, 'Easier to remove!');
        setText(p3Bot, 'Group 2 → 13 dip (Mg → Al, Be → B): outer e⁻ in higher-energy p sublevel!');
      } else if (onD2) {
        setText(p3Head, '[HL] DIP 2: P (1012) → S (1000 kJ mol⁻¹)  (ALSO N → O)');
        setText(p3SideTitle, 'DIP 2: 3p³ → 3p⁴');
        setText(p3SideA, 'S pairs 2 e⁻');
        setText(p3SideB, 'in ONE 3p box');
        setText(p3SideC, '→ Spin–pair');
        setText(p3SideD, 'REPULSION!');
        setText(p3SideE, 'Lowers IE₁!');
        setText(p3Bot, 'Group 15 → 16 dip: cite spin–pair electron repulsion in occupied 3p orbital!');
      } else {
        setText(p3Head, 'PERIOD 3 FIRST IONIZATION ENERGY: X(g) → X⁺(g) + e⁻');
        setText(p3SideTitle, 'GENERAL TREND');
        setText(p3SideA, 'Z rises +11 → +18');
        setText(p3SideB, 'Same shell (n = 3)');
        setText(p3SideC, 'Constant shielding');
        setText(p3SideD, 'Smaller radius →');
        setText(p3SideE, 'IE₁ rises sharply!');
        setText(p3Bot, 'Na (496) → Ar (1521 kJ mol⁻¹): higher Z_eff, smaller radius · Down group: IE₁ ↓');
      }
    }
    if (t >= at('chi')) {
      arrChi.set(P(t, at('chi') + 0.15, 0.8, easeOut));
      arrMet.set(P(t, at('chi') + 0.65, 0.8, easeOut));
    }
  };
});
