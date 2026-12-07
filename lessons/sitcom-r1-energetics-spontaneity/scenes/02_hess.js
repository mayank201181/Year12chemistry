/* Scene 2: R1.2 Hess's Law & bond enthalpies.
   C -> CO -> CO₂ Hess triangle, SHOWPIECE Side-by-side Formation (UP, P-R) vs Combustion
   (DOWN, R-P) vector cycles, Ethanol ΔH_f⊖ combustion-cycle worked card, BENDO/MEXO
   Gaseous-Atoms Bond Shelf, Ethene hydrogenation displayed-bond cancellation,
   Average/Gas Limitations card, and Benzene 152 kJ mol⁻¹ delocalisation proof. */
scene('hess', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. C -> CO -> CO₂ Hess Triangle ('hess1')
  const hTri = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, hTri);
  T(hTri, 0, -168, "HESS'S LAW — ENTHALPY IS PATH-INDEPENDENT", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top-left box: C(s) + O₂(g)
  E('rect', { x: -310, y: -122, width: 225, height: 58, rx: 12, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3 }, hTri);
  T(hTri, -197, -86, 'C(s) + O₂(g)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Top-right box: CO(g) + ½O₂(g)
  E('rect', { x: 75, y: -122, width: 235, height: 58, rx: 12, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 3 }, hTri);
  T(hTri, 192, -86, 'CO(g) + ½O₂(g)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Bottom box: CO₂(g)
  E('rect', { x: -105, y: 20, width: 210, height: 56, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 3 }, hTri);
  T(hTri, 0, 56, 'CO₂(g)', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const hTopA = arrow(hTri, -82, -93, 70, -93, { color: '#FFE45C', width: 5, head: 15 });
  T(hTri, -6, -106, 'ΔH = ?', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hLeftA = arrow(hTri, -180, -60, -72, 16, { color: '#56D69B', width: 4.5, head: 14 });
  T(hTri, -210, -10, '−394 kJ mol⁻¹', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const hRightA = arrow(hTri, 178, -60, 72, 16, { color: '#F06A8A', width: 4.5, head: 14 });
  T(hTri, 210, -10, '−283 kJ mol⁻¹', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const hAns = chip(hTri, 'ΔH = −394 − (−283) = −111 kJ mol⁻¹   (Reverse ⇒ flip sign!)', { size: 19.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(hAns, 0, 146);

  // 2. SHOWPIECE: Formation (UP) vs Combustion (DOWN) Vector Cycles ('cyc1')
  const cycG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, cycG);
  T(cycG, 0, -178, 'WATCH THE ARROW FLIP — FORMATION vs COMBUSTION', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // LEFT HALF: Formation Cycle (UP)
  T(cycG, -178, -138, 'FORMATION (Arrows UP)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -332, y: -112, width: 120, height: 44, rx: 10, fill: '#1E3A8A', stroke: '#38BDF8', 'stroke-width': 2.5 }, cycG);
  T(cycG, -272, -83, 'Reactants', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -144, y: -112, width: 120, height: 44, rx: 10, fill: '#065F46', stroke: '#56D69B', 'stroke-width': 2.5 }, cycG);
  T(cycG, -84, -83, 'Products', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(cycG, -210, -90, -148, -90, { color: '#FFFFFF', width: 3.5, head: 12 });
  T(cycG, -179, -100, 'ΔH_r', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -274, y: 42, width: 192, height: 44, rx: 10, fill: '#78350F', stroke: '#F5B731', 'stroke-width': 2.5 }, cycG);
  T(cycG, -178, 70, 'Elements (std.)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fUpL = arrow(cycG, -214, 40, -270, -64, { color: '#EF4444', width: 4, head: 13 });
  T(cycG, -288, -8, '−ΔH_f(R)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const fUpR = arrow(cycG, -142, 40, -86, -64, { color: '#56D69B', width: 4, head: 13 });
  T(cycG, -68, -8, '+ΔH_f(P)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -332, y: 112, width: 308, height: 74, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cycG);
  T(cycG, -178, 144, 'ΔH_r = ΣΔH_f(P) − ΣΔH_f(R)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cycG, -178, 172, 'Final − Initial  (P − R)', { size: 17, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Center divider
  E('line', { x1: 0, y1: -145, x2: 0, y2: 196, stroke: '#334155', 'stroke-width': 2.5 }, cycG);

  // RIGHT HALF: Combustion Cycle (DOWN)
  T(cycG, 178, -138, 'COMBUSTION (Arrows DOWN)', { size: 20, weight: 800, anchor: 'middle', fill: '#F5B731' });
  E('rect', { x: 24, y: -112, width: 120, height: 44, rx: 10, fill: '#1E3A8A', stroke: '#38BDF8', 'stroke-width': 2.5 }, cycG);
  T(cycG, 84, -83, 'Reactants', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 212, y: -112, width: 120, height: 44, rx: 10, fill: '#065F46', stroke: '#56D69B', 'stroke-width': 2.5 }, cycG);
  T(cycG, 272, -83, 'Products', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(cycG, 146, -90, 208, -90, { color: '#FFFFFF', width: 3.5, head: 12 });
  T(cycG, 177, -100, 'ΔH_r', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 82, y: 42, width: 192, height: 44, rx: 10, fill: '#7F1D1D', stroke: '#EF4444', 'stroke-width': 2.5 }, cycG);
  T(cycG, 178, 70, 'CO₂(g) + H₂O(l)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const cDnL = arrow(cycG, 86, -66, 142, 38, { color: '#56D69B', width: 4, head: 13 });
  T(cycG, 68, -8, '+ΔH_c(R)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cDnR = arrow(cycG, 270, -66, 214, 38, { color: '#EF4444', width: 4, head: 13 });
  T(cycG, 286, -8, '−ΔH_c(P)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: 24, y: 112, width: 308, height: 74, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, cycG);
  T(cycG, 178, 144, 'ΔH_r = ΣΔH_c(R) − ΣΔH_c(P)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cycG, 178, 172, 'Combustion = R − P!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Ethanol Formation Worked Example ('eth1')
  const ethSteps = ibchmSteps(d.fg, 'COMBUSTION CYCLE: 2C + 3H₂ + ½O₂ → C₂H₅OH(l)', [
    ['DATA', 'C −394 · H₂ −286 · C₂H₅OH −1367 · **O₂ = 0**'],
    ['ΣΔH_c(R)', '2(−394) + 3(−286) = **−1646 kJ mol⁻¹**'],
    ['ΣΔH_c(P)', '1 × (−1367) = **−1367 kJ mol⁻¹**'],
    ['BRACKETS!', 'ΔH_f⊖ = −1646 − (−1367) = **−279 kJ mol⁻¹**'],
  ], { w: 720, stroke: IBCHM.gold });

  // 4. BENDO / MEXO Gaseous-Atoms Bond Shelf ('bond1')
  const bndG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, bndG);
  T(bndG, 0, -168, 'AVERAGE BOND ENTHALPIES — GASEOUS ATOMS SHELF', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top shelf: Separated Gaseous Atoms
  E('rect', { x: -185, y: -126, width: 370, height: 50, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: '#F5B731', 'stroke-width': 3 }, bndG);
  T(bndG, 0, -94, 'SEPARATED GASEOUS ATOMS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Reactants(g) -> UP (+Broken)
  E('rect', { x: -310, y: 26, width: 175, height: 52, rx: 12, fill: '#1E3A8A', stroke: '#38BDF8', 'stroke-width': 3 }, bndG);
  T(bndG, -222, 59, 'Reactants(g)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const bUp = arrow(bndG, -222, 22, -125, -72, { color: '#EF4444', width: 5, head: 15 });
  T(bndG, -264, -30, 'BENDO (+)\nBreak bonds', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right: DOWN (-Formed) -> Products(g)
  E('rect', { x: 135, y: 66, width: 175, height: 52, rx: 12, fill: '#065F46', stroke: '#56D69B', 'stroke-width': 3 }, bndG);
  T(bndG, 222, 99, 'Products(g)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const bDn = arrow(bndG, 125, -72, 222, 62, { color: '#56D69B', width: 5, head: 15 });
  T(bndG, 260, -14, 'MEXO (−)\nMake bonds', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const bForm = chip(bndG, 'ΔH ≈ ΣE(bonds broken) − ΣE(bonds formed)   [B − F = R − P!]', { size: 19, fill: '#3B0764', stroke: '#A78BFA', sw: 3, color: '#FFE45C' });
  tr(bForm, 0, 166);

  // 5. Ethene Hydrogenation Worked Example ('ethn1')
  const etG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, etG);
  T(etG, 0, -168, 'HYDROGENATION: C₂H₄(g) + H₂(g) → C₂H₆(g)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(etG, 0, -130, 'Cancel 4 unchanged C−H bonds!  (Also watch: CO₂ = 2×C=O, O₂ = O=O)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Left: Net Broken
  E('rect', { x: -322, y: -96, width: 302, height: 196, rx: 14, fill: 'rgba(127,29,29,0.35)', stroke: '#EF4444', 'stroke-width': 3 }, etG);
  T(etG, -171, -58, 'NET BONDS BROKEN (+)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(etG, -171, -14, '1 × C=C   =  614\n1 × H−H   =  436', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(etG, -171, 68, 'Total = +1050 kJ mol⁻¹', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right: Net Formed
  E('rect', { x: 20, y: -96, width: 302, height: 196, rx: 14, fill: 'rgba(20,83,45,0.35)', stroke: '#56D69B', 'stroke-width': 3 }, etG);
  T(etG, 171, -58, 'NET BONDS FORMED (−)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(etG, 171, -14, '1 × C−C   =  346\n2 × C−H   =  2(414) = 828', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(etG, 171, 68, 'Total = −1174 kJ mol⁻¹', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const etAns = chip(etG, 'ΔH = 1050 − 1174 = −124 kJ mol⁻¹   (Exothermic!)', { size: 21, fill: '#065F46', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(etAns, 0, 152);

  // 6. Two Bond-Enthalpy Limitations ('lim1')
  const cLim = ibchmCompare(d.fg,
    { title: '1. AVERAGE VALUES', col: '#38BDF8', body: 'Data Booklet bond enthalpies are **means** across many compounds (only diatomics like **H−H** or **Cl−Cl** are exact).' },
    { title: '2. GASEOUS STATE ONLY', col: '#F5B731', body: 'Ignores phase changes! If **H₂O(l)** forms instead of **H₂O(g)**, true ΔH is **~44 kJ mol⁻¹** more exothermic per mol H₂O.' },
    { w: 720 });

  // 7. Benzene Resonance Proof ('benz1')
  const bzG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, bzG);
  T(bzG, 0, -162, 'THINK DEEPER: BENZENE π-DELOCALISATION PROOF', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Energy levels: Hypothetical triene (-360) high, Real Benzene (-208) lower, Cyclohexane baseline
  E('rect', { x: -305, y: -116, width: 255, height: 48, rx: 10, fill: 'rgba(239,68,68,0.28)', stroke: '#EF4444', 'stroke-width': 3 }, bzG);
  T(bzG, -177, -85, '3× Cyclohexene: −360', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('line', { x1: -50, y1: -92, x2: 18, y2: -92, stroke: '#EF4444', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, bzG);

  E('rect', { x: 50, y: -22, width: 255, height: 48, rx: 10, fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 3 }, bzG);
  T(bzG, 177, 9, 'Real Benzene: −208', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -18, y1: 2, x2: 50, y2: 2, stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, bzG);

  const bzGap = arrow(bzG, 0, -90, 0, -2, { color: '#FFE45C', width: 5, head: 14 });
  T(bzG, -108, -32, '152 kJ mol⁻¹\nstabilisation', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -305, y: 66, width: 610, height: 46, rx: 10, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 2.5 }, bzG);
  T(bzG, 0, 96, 'Cyclohexane (same hydrogenation product baseline)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD' });
  const bzChip = chip(bzG, 'Benzene is 152 kJ mol⁻¹ MORE STABLE via π-electron delocalisation!', { size: 18, fill: '#3B0764', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(bzChip, 0, 160);

  d.shot(0, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('cyc1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('eth1') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('bond1') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('ethn1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('lim1') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('benz1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(hTri, at('hess1') + 0.05, end('hess1') + 0.2, 780, 380);
  d.pop(cycG, at('cyc1') + 0.05, end('cyc1') + 0.2, 780, 385);
  d.pop(ethSteps, at('eth1') + 0.05, end('eth1') + 0.2, 780, 385);
  d.pop(bndG, at('bond1') + 0.05, end('bond1') + 0.2, 785, 380);
  d.pop(etG, at('ethn1') + 0.05, end('ethn1') + 0.2, 780, 380);
  d.pop(cLim, at('lim1') + 0.05, end('lim1') + 0.2, 785, 380);
  d.pop(bzG, at('benz1') + 0.05, end('benz1') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('hess1') && t <= end('hess1') + 0.3) {
      hLeftA.set(P(t, at('hess1') + 0.4, 0.8, easeOut));
      hRightA.set(P(t, mid('hess1', 0.35), 0.8, easeOut));
      hTopA.set(P(t, mid('hess1', 0.55), 0.7, easeOut));
    }
    if (t >= at('cyc1') && t <= end('cyc1') + 0.3) {
      const pF = P(t, at('cyc1') + 0.3, 0.9, easeOut);
      fUpL.set(pF); fUpR.set(pF);
      const pC = P(t, mid('cyc1', 0.48), 0.9, easeOut);
      cDnL.set(pC); cDnR.set(pC);
    }
    if (t >= at('eth1') && t <= end('eth1') + 0.3) {
      const f = clamp((t - at('eth1')) / Math.max(1, end('eth1') - at('eth1')));
      ethSteps.step(1 + f * 4.5);
    }
    if (t >= at('bond1') && t <= end('bond1') + 0.3) {
      bUp.set(P(t, at('bond1') + 0.35, 0.8, easeOut));
      bDn.set(P(t, mid('bond1', 0.45), 0.8, easeOut));
    }
    if (t >= at('benz1') && t <= end('benz1') + 0.3) {
      bzGap.set(P(t, mid('benz1', 0.35), 0.8, easeOut));
    }
  };
});
