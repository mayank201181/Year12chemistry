/* Scene 2: S2.2 Covalent, VSEPR (2–4) & polarity.
   Covalent & animated coordinate (dative) bond (NH3 -> H+ -> NH4+),
   Bond order length/enthalpy ruler (C-C / C=C / C≡C),
   VSEPR rules + LP-LP > LP-BP > BP-BP, 2- & 3-domain geometry gallery,
   SHOWPIECE 1: Animated 4-Domain Lone-Pair Compressor (CH4 109.5° -> NH3 107° -> H2O 104.5°),
   PCl3 4-step worked walkthrough, Polarity 2-gate filter,
   SHOWPIECE 2: CO2 dipole cancellation vs H2O dipole reinforcement, and domain vs molecular geometry trap. */
scene('vsepr', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Covalent & Coordinate (Dative) Bond ('cov1')
  const covG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, covG);
  T(covG, 0, -158, 'S2.2 COVALENT & COORDINATE (DATIVE) BONDS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(covG, 0, -122, 'Shared e⁻ pair attracted to both nuclei · Coordinate = ONE atom donates both e⁻', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // NH3 donor
  E('circle', { cx: -165, cy: 10, r: 30, fill: ball('#3B82F6', '#1D4ED8') }, covG);
  T(covG, -165, 19, 'N', { size: 26, weight: 800, anchor: 'middle', fill: '#FFF' });
  [[-225, -45], [-235, 22], [-195, 76]].forEach(([hx, hy]) => {
    E('line', { x1: -165, y1: 10, x2: hx, y2: hy, stroke: '#CBD5E1', 'stroke-width': 4.5 }, covG);
    E('circle', { cx: hx, cy: hy, r: 16, fill: ball('#F8FAFC', '#94A3B8') }, covG);
    T(covG, hx, hy + 6, 'H', { size: 16, weight: 800, anchor: 'middle', fill: '#1E293B' });
  });
  // Glowing lone pair donating into H+
  const lpDot = G(covG);
  E('ellipse', { rx: 24, ry: 15, fill: 'rgba(245,183,49,0.28)', stroke: '#F5B731', 'stroke-width': 2.5 }, lpDot);
  E('circle', { cx: -7, cy: 0, r: 4.5, fill: '#FFE45C' }, lpDot);
  E('circle', { cx: 7, cy: 0, r: 4.5, fill: '#FFE45C' }, lpDot);
  tr(lpDot, -108, 10);
  const dativeArr = arrow(covG, -78, 10, 48, 10, { color: '#F5B731', width: 6, head: 18 });
  T(covG, -15, -16, 'donates 2 e⁻', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // H+ acceptor & NH4+ product chip
  const hPlus = G(covG);
  E('circle', { r: 22, fill: ball('#F8FAFC', '#94A3B8'), stroke: '#38BDF8', 'stroke-width': 3 }, hPlus);
  T(hPlus, 0, 8, 'H⁺', { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
  tr(hPlus, 82, 10);
  const prodBox = G(covG);
  E('rect', { x: 136, y: -56, width: 188, height: 132, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, prodBox);
  T(prodBox, 230, -14, 'NH₄⁺', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(prodBox, 230, 22, 'All 4 N–H bonds\nidentical once formed!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const datEx = chip(covG, 'Other IB examples: CO (triple bond with 1 dative) · Al₂Cl₆ dimer bridges', { size: 18, fill: '#1E293B', stroke: '#A78BFA', sw: 2, color: '#E9D5FF' });
  tr(datEx, 0, 152);

  // 2. Bond Order Length & Strength Ruler ('order1')
  const ordG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, ordG);
  T(ordG, 0, -158, 'BOND ORDER: SHORTER LENGTH & HIGHER ENTHALPY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ordRows = [
    { y: -82, lbl: 'SINGLE  C−C', lenPx: 154, pm: '154 pm', kj: '346 kJ mol⁻¹', lines: 1, col: '#38BDF8', wBar: 74 },
    { y: 12, lbl: 'DOUBLE  C=C', lenPx: 134, pm: '134 pm', kj: '614 kJ mol⁻¹', lines: 2, col: '#2DD4BF', wBar: 132 },
    { y: 106, lbl: 'TRIPLE  C≡C', lenPx: 120, pm: '120 pm', kj: '839 kJ mol⁻¹', lines: 3, col: '#F5B731', wBar: 180 },
  ].map(r => {
    T(ordG, -326, r.y + 8, r.lbl, { size: 20, weight: 800, fill: r.col });
    const cx = -76, half = r.lenPx * 0.40;
    for (let k = 0; k < r.lines; k++) {
      const dy = (k - (r.lines - 1) / 2) * 9;
      E('line', { x1: cx - half, y1: r.y + dy, x2: cx + half, y2: r.y + dy, stroke: '#E2E8F0', 'stroke-width': 4 }, ordG);
    }
    E('circle', { cx: cx - half, cy: r.y, r: 15, fill: ball('#64748B', '#1E293B') }, ordG);
    E('circle', { cx: cx + half, cy: r.y, r: 15, fill: ball('#64748B', '#1E293B') }, ordG);
    T(ordG, cx, r.y + 38, r.pm, { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
    const bar = E('rect', { x: 20, y: r.y - 15, width: 0, height: 30, rx: 8, fill: r.col }, ordG);
    const kjT = T(ordG, 20 + r.wBar + 12, r.y + 7, r.kj, { size: 18, weight: 800, fill: '#FFFFFF' });
    return { ...r, bar, kjT };
  });

  // 3. VSEPR Golden Rules ('vrule1')
  const cVrule = ibchmCard(d.fg,
    '**VSEPR ELECTRON DOMAIN RULES:**\n• Single, double, OR triple bond = **ONE** bonding domain\n• Each lone pair = **ONE** non-bonding domain\n• Repulsion hierarchy: **LP–LP > LP–BP > BP–BP**\n• Mnemonic: **Lonely Pairs Push Hardest!**',
    { w: 695, size: 24, tab: 'VSEPR FOUNDATION', tabCol: '#6D28D9', stroke: IBCHM.violet, boldFill: '#FFE45C' });

  // 4. 2- & 3-Domain Geometry Gallery ('dom23')
  const d23G = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, d23G);
  T(d23G, 0, -158, 'VSEPR GEOMETRIES: 2 & 3 ELECTRON DOMAINS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Card 1: 2 domains Linear
  E('rect', { x: -332, y: -116, width: 210, height: 286, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, d23G);
  T(d23G, -227, -82, '2 DOMAINS (2:0)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(d23G, -227, -54, 'Linear · 180°', { size: 20, weight: 800, anchor: 'middle', fill: '#FFF' });
  E('line', { x1: -292, y1: 12, x2: -162, y2: 12, stroke: '#E2E8F0', 'stroke-width': 4 }, d23G);
  E('line', { x1: -292, y1: 20, x2: -162, y2: 20, stroke: '#E2E8F0', 'stroke-width': 4 }, d23G);
  E('circle', { cx: -292, cy: 16, r: 16, fill: '#EF4444' }, d23G);
  E('circle', { cx: -227, cy: 16, r: 18, fill: '#475569' }, d23G);
  E('circle', { cx: -162, cy: 16, r: 16, fill: '#EF4444' }, d23G);
  T(d23G, -227, 96, 'CO₂, HCN,\nBeCl₂, C₂H₂', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Card 2: 3 domains (3:0) Trigonal Planar
  E('rect', { x: -105, y: -116, width: 210, height: 286, rx: 14, fill: 'rgba(45,212,191,0.10)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, d23G);
  T(d23G, 0, -82, '3 DOMAINS (3:0)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(d23G, 0, -54, 'Trig. Planar · 120°', { size: 19, weight: 800, anchor: 'middle', fill: '#FFF' });
  [[0, -24], [-46, 46], [46, 46]].forEach(([x, y]) => E('line', { x1: 0, y1: 18, x2: x, y2: y, stroke: '#E2E8F0', 'stroke-width': 4.5 }, d23G));
  E('circle', { cx: 0, cy: 18, r: 17, fill: '#8B5CF6' }, d23G);
  [[0, -24], [-46, 46], [46, 46]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 13, fill: '#10B981' }, d23G));
  T(d23G, 0, 96, 'BF₃, H₂CO,\nCO₃²⁻, NO₃⁻', { size: 18, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });

  // Card 3: 3 domains (2:1) Bent
  E('rect', { x: 122, y: -116, width: 210, height: 286, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, d23G);
  T(d23G, 227, -82, '3 DOMAINS (2:1)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(d23G, 227, -54, 'Bent · ~117°', { size: 20, weight: 800, anchor: 'middle', fill: '#FFF' });
  E('ellipse', { cx: 227, cy: -16, rx: 22, ry: 13, fill: 'rgba(245,183,49,0.32)', stroke: '#F5B731', 'stroke-width': 2 }, d23G);
  E('circle', { cx: 221, cy: -16, r: 3.5, fill: '#FFE45C' }, d23G);
  E('circle', { cx: 233, cy: -16, r: 3.5, fill: '#FFE45C' }, d23G);
  E('line', { x1: 227, y1: 18, x2: 178, y2: 52, stroke: '#E2E8F0', 'stroke-width': 4.5 }, d23G);
  E('line', { x1: 227, y1: 18, x2: 276, y2: 52, stroke: '#E2E8F0', 'stroke-width': 4.5 }, d23G);
  E('circle', { cx: 227, cy: 18, r: 17, fill: '#EAB308' }, d23G);
  E('circle', { cx: 178, cy: 52, r: 14, fill: '#EF4444' }, d23G);
  E('circle', { cx: 276, cy: 52, r: 14, fill: '#EF4444' }, d23G);
  T(d23G, 227, 96, 'SO₂, O₃, NO₂⁻\n(e⁻ geom: trig. planar)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 5. SHOWPIECE 1: Animated 4-Domain Lone-Pair Compressor ('dom4')
  const d4G = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, d4G);
  T(d4G, 0, -172, '4 ELECTRON DOMAINS — LONE-PAIR ANGLE COMPRESSION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(d4G, 0, -138, 'Electron domain geometry stays TETRAHEDRAL · Each LP trims ~2.5°', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const d4Cols = [
    { cx: -222, mol: 'CH₄', ratio: '4 BP : 0 LP', shape: 'Tetrahedral', ang: '109.5°', col: '#38BDF8', atom: 'C', atomCol: '#475569', lps: 0 },
    { cx: 0, mol: 'NH₃', ratio: '3 BP : 1 LP', shape: 'Trig. Pyramidal', ang: '107°', col: '#2DD4BF', atom: 'N', atomCol: '#3B82F6', lps: 1 },
    { cx: 222, mol: 'H₂O', ratio: '2 BP : 2 LP', shape: 'Bent (V-shaped)', ang: '104.5°', col: '#F06A8A', atom: 'O', atomCol: '#EF4444', lps: 2 },
  ].map(item => {
    const box = G(d4G);
    const frame = E('rect', { x: item.cx - 104, y: -108, width: 208, height: 288, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: item.col, 'stroke-width': 3 }, box);
    T(box, item.cx, -76, `${item.mol}  (${item.ratio})`, { size: 19, weight: 800, anchor: 'middle', fill: item.col });
    // Draw molecule schematic
    const my = 14;
    if (item.lps === 0) {
      [[0, -48], [-50, 34], [50, 34], [38, -14]].forEach(([dx, dy], k) => {
        E('line', { x1: item.cx, y1: my, x2: item.cx + dx, y2: my + dy, stroke: k === 3 ? '#94A3B8' : '#E2E8F0', 'stroke-width': 4, 'stroke-dasharray': k === 3 ? '5 4' : '' }, box);
        E('circle', { cx: item.cx + dx, cy: my + dy, r: 12, fill: '#F8FAFC' }, box);
      });
    } else if (item.lps === 1) {
      E('ellipse', { cx: item.cx, cy: my - 42, rx: 24, ry: 14, fill: 'rgba(245,183,49,0.34)', stroke: '#F5B731', 'stroke-width': 2.2 }, box);
      E('circle', { cx: item.cx - 6, cy: my - 42, r: 3.5, fill: '#FFE45C' }, box);
      E('circle', { cx: item.cx + 6, cy: my - 42, r: 3.5, fill: '#FFE45C' }, box);
      [[-48, 38], [48, 38], [14, 46]].forEach(([dx, dy], k) => {
        E('line', { x1: item.cx, y1: my, x2: item.cx + dx, y2: my + dy, stroke: k === 2 ? '#94A3B8' : '#E2E8F0', 'stroke-width': 4, 'stroke-dasharray': k === 2 ? '5 4' : '' }, box);
        E('circle', { cx: item.cx + dx, cy: my + dy, r: 12, fill: '#F8FAFC' }, box);
      });
    } else {
      [[-32, -34, -32], [32, -34, 32]].forEach(([dx, dy, rot]) => {
        const lg = G(box);
        E('ellipse', { rx: 22, ry: 13, fill: 'rgba(245,183,49,0.36)', stroke: '#F5B731', 'stroke-width': 2.2 }, lg);
        E('circle', { cx: -6, cy: 0, r: 3.2, fill: '#FFE45C' }, lg);
        E('circle', { cx: 6, cy: 0, r: 3.2, fill: '#FFE45C' }, lg);
        tr(lg, item.cx + dx, my + dy, 1, rot);
      });
      [[-44, 44], [44, 44]].forEach(([dx, dy]) => {
        E('line', { x1: item.cx, y1: my, x2: item.cx + dx, y2: my + dy, stroke: '#E2E8F0', 'stroke-width': 4.5 }, box);
        E('circle', { cx: item.cx + dx, cy: my + dy, r: 12, fill: '#F8FAFC' }, box);
      });
    }
    E('circle', { cx: item.cx, cy: my, r: 18, fill: item.atomCol }, box);
    T(box, item.cx, my + 7, item.atom, { size: 18, weight: 800, anchor: 'middle', fill: '#FFF' });
    T(box, item.cx, 114, item.shape, { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(box, item.cx, 152, item.ang, { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return { box, frame };
  });

  // 6. Worked Example: PCl3 ('pcl3')
  const pclSteps = ibchmSteps(d.fg, 'WORKED VSEPR & POLARITY: PCl₃', [
    ['1. VALENCE', 'P (5) + 3 × Cl (21) = **26 valence e⁻**'],
    ['2. LEWIS', '3 P−Cl bonds + outer octets + **1 lone pair on P**'],
    ['3. DOMAINS', '**4 domains (3 BP, 1 LP)** → tetrahedral e⁻ · **trig. pyramidal**'],
    ['4. POLARITY', 'Angle **~107°** (<109.5°) · **Δχ = 3.2 − 2.2 = 1.0** → **POLAR**'],
  ], { w: 720, stroke: IBCHM.teal });

  // 7. Two-Condition Polarity Filter ('pol1')
  const cPol = ibchmCard(d.fg,
    '**TWO CONDITIONS FOR A POLAR MOLECULE:**\n1. Contains **polar covalent bonds** (**Δχ > 0**)\n2. Has an **asymmetric 3D geometry** so individual bond dipoles do **NOT** cancel!',
    { w: 690, size: 26, tab: 'POLARITY GATE', tabCol: '#0F766E', stroke: IBCHM.accent2, boldFill: '#FFE45C' });

  // 8. SHOWPIECE 2: CO2 vs H2O Dipole Duel ('co2h2o')
  const duelG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, duelG);
  T(duelG, 0, -166, 'BOND DIPOLES: SYMMETRIC CANCEL vs ASYMMETRIC SUM', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: CO2
  E('rect', { x: -330, y: -132, width: 314, height: 298, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, duelG);
  T(duelG, -173, -96, 'CO₂ (Δχ = 0.8 · Linear)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -265, y1: -10, x2: -81, y2: -10, stroke: '#CBD5E1', 'stroke-width': 4 }, duelG);
  E('line', { x1: -265, y1: 0, x2: -81, y2: 0, stroke: '#CBD5E1', 'stroke-width': 4 }, duelG);
  E('circle', { cx: -268, cy: -5, r: 20, fill: '#EF4444' }, duelG); T(duelG, -268, 2, 'O', { size: 19, weight: 800, anchor: 'middle', fill: '#FFF' });
  E('circle', { cx: -173, cy: -5, r: 22, fill: '#475569' }, duelG); T(duelG, -173, 2, 'C', { size: 19, weight: 800, anchor: 'middle', fill: '#FFF' });
  E('circle', { cx: -78, cy: -5, r: 20, fill: '#EF4444' }, duelG); T(duelG, -78, 2, 'O', { size: 19, weight: 800, anchor: 'middle', fill: '#FFF' });
  const dArrL = arrow(duelG, -196, -42, -278, -42, { color: '#FF6B6B', width: 5, head: 15 });
  const dArrR = arrow(duelG, -150, -42, -68, -42, { color: '#FF6B6B', width: 5, head: 15 });
  T(duelG, -173, 56, 'Net dipole = 0 (NON-POLAR)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(duelG, -173, 92, 'Sublimes −78.5 °C\nAlso non-polar: BF₃, CCl₄', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: H2O
  E('rect', { x: 16, y: -132, width: 314, height: 298, rx: 14, fill: 'rgba(240,106,138,0.12)', stroke: '#F06A8A', 'stroke-width': 2.5 }, duelG);
  T(duelG, 173, -96, 'H₂O (Δχ = 1.2 · Bent 104.5°)', { size: 19, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  E('line', { x1: 173, y1: -12, x2: 112, y2: 44, stroke: '#E2E8F0', 'stroke-width': 5 }, duelG);
  E('line', { x1: 173, y1: -12, x2: 234, y2: 44, stroke: '#E2E8F0', 'stroke-width': 5 }, duelG);
  E('circle', { cx: 173, cy: -12, r: 22, fill: '#EF4444' }, duelG); T(duelG, 173, -5, 'O', { size: 19, weight: 800, anchor: 'middle', fill: '#FFF' });
  E('circle', { cx: 112, cy: 44, r: 15, fill: '#F8FAFC' }, duelG); T(duelG, 112, 50, 'H', { size: 16, weight: 800, anchor: 'middle', fill: '#1E293B' });
  E('circle', { cx: 234, cy: 44, r: 15, fill: '#F8FAFC' }, duelG); T(duelG, 234, 50, 'H', { size: 16, weight: 800, anchor: 'middle', fill: '#1E293B' });
  const netDip = arrow(duelG, 173, 46, 173, -68, { color: '#FFE45C', width: 7, head: 18 });
  T(duelG, 250, -48, 'NET μ ↑', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(duelG, 173, 96, 'STRONGLY POLAR\nBoils +100 °C (H-bonds!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 9. Electron Domain vs Molecular Geometry Trap ('edtrap')
  const cEd = ibchmCompare(d.fg,
    { title: 'ELECTRON DOMAIN GEOM.', col: '#A78BFA', body: 'Counts **ALL** domains\n(bonds + lone pairs)\n• NH₃ → **Tetrahedral**\n• H₂O → **Tetrahedral**' },
    { title: 'MOLECULAR GEOMETRY', col: '#56D69B', body: 'Positions of **ATOMS** only\n(what Paper 2 usually asks!)\n• NH₃ → **Trig. Pyramidal**\n• H₂O → **Bent (104.5°)**' },
    { w: 710 });

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('order1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('vrule1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('dom23') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('dom4') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('pcl3') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('pol1') - 0.05, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('co2h2o') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('edtrap') - 0.05, { conf: 'aaron', cast: { aaron: { x: 245, y: 445, s: 0.98, mood: 'happy' } } });

  d.pop(covG, at('cov1') + 0.05, end('cov1') + 0.2, 780, 380);
  d.pop(ordG, at('order1') + 0.05, end('order1') + 0.2, 780, 380);
  d.pop(cVrule, at('vrule1') + 0.05, end('vrule1') + 0.2, 780, 380);
  d.pop(d23G, at('dom23') + 0.05, end('dom23') + 0.2, 780, 380);
  d.pop(d4G, at('dom4') + 0.05, end('dom4') + 0.2, 780, 380);
  d.pop(pclSteps, at('pcl3') + 0.05, end('pcl3') + 0.2, 780, 380);
  d.pop(cPol, at('pol1') + 0.05, end('pol1') + 0.2, 780, 380);
  d.pop(duelG, at('co2h2o') + 0.05, end('co2h2o') + 0.2, 780, 380);
  d.pop(cEd, at('edtrap') + 0.05, end('edtrap') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('cov1') && t <= end('cov1') + 0.3) {
      const p = P(t, at('cov1') + 1.2, 1.4, easeOut);
      dativeArr.set(p);
      op(prodBox, clamp((p - 0.5) * 2.5));
    }
    if (t >= at('order1') && t <= end('order1') + 0.3) {
      ordRows.forEach((r, i) => {
        const p = P(t, at('order1') + 0.25 + i * 0.55, 0.85, easeOut);
        attr(r.bar, 'width', r.wBar * p);
        op(r.kjT, clamp((p - 0.3) * 2));
      });
    }
    if (t >= at('dom4') && t <= end('dom4') + 0.3) {
      const dur = Math.max(1, end('dom4') - at('dom4'));
      const f = clamp((t - at('dom4')) / dur);
      d4Cols.forEach((c, i) => {
        const active = f >= i * 0.31;
        op(c.box, active ? 1 : 0.32);
        attr(c.frame, 'stroke-width', (f >= i * 0.31 && f < (i + 1) * 0.35) ? 5 : 2.5);
      });
    }
    if (t >= at('pcl3') && t <= end('pcl3') + 0.3) {
      const f = clamp((t - at('pcl3')) / Math.max(1, end('pcl3') - at('pcl3')));
      pclSteps.step(1 + f * 4.5);
    }
    if (t >= at('co2h2o') && t <= end('co2h2o') + 0.3) {
      const p1 = P(t, at('co2h2o') + 0.25, 1.0, easeOut);
      const p2 = P(t, at('co2h2o') + 2.2, 1.0, easeOut);
      dArrL.set(p1); dArrR.set(p1);
      netDip.set(p2);
    }
  };
});
