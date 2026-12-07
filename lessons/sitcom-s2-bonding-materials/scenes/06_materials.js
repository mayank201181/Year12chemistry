/* Scene 6: S2.4 Bonding triangle, alloys & polymers.
   SHOWPIECE 1: Animated Van Arkel-Ketelaar Bonding Triangle (Cs vs F2 on tri1,
   then plotting MgO, SiO2, AlCl3, CuZn live on tri2),
   SHOWPIECE 2: Animated Alloy Slip Blocker (Substitutional vs Interstitial carbon steel),
   Addition polymerization (100% atom economy, HDPE/LDPE/PVC/PTFE),
   H-shape trick + mandatory bracket continuation bonds + 1-chloroprop-1-ene deduction,
   [HL] Condensation polymers (polyesters -COO- PET & polyamides -CONH- nylon-6,6 / Kevlar),
   [HL] Hydrolysis scissor recovering hexanedioic acid + hexane-1,6-diamine, and wrap-up. */
scene('materials', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('enthalpy'); d.who('mech');

  // 1 & 2. SHOWPIECE 1: Live Van Arkel-Ketelaar Bonding Triangle ('tri1' + 'tri2')
  const triG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, triG);
  const triTitle = T(triG, 0, -178, 'S2.4 VAN ARKEL–KETELAAR BONDING TRIANGLE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Triangle coordinates: χ_avg in [0.8, 4.0] -> x in [-265, +265]; Δχ in [0, 3.2] -> y in [+118, -142]
  const tx = xa => lerp(-265, 265, (xa - 0.8) / 3.2);
  const ty = dx => lerp(118, -142, dx / 3.2);
  // Outer triangle: Cs(0.8,0), F2(4.0,0), CsF(2.4,3.2)
  E('polygon', { points: `${tx(0.8)},${ty(0)} ${tx(4.0)},${ty(0)} ${tx(2.4)},${ty(3.2)}`, fill: 'rgba(56,189,248,0.12)', stroke: '#CBD5E1', 'stroke-width': 2.5 }, triG);
  // Zone shading: Ionic top (Δχ > 1.8)
  E('polygon', { points: `${tx(2.4)},${ty(3.2)} ${tx(1.7)},${ty(1.8)} ${tx(3.1)},${ty(1.8)}`, fill: 'rgba(167,139,250,0.28)' }, triG);
  E('line', { x1: tx(1.7), y1: ty(1.8), x2: tx(3.1), y2: ty(1.8), stroke: '#A78BFA', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, triG);
  // Metallic bottom-left
  E('polygon', { points: `${tx(0.8)},${ty(0)} ${tx(2.0)},${ty(0)} ${tx(1.65)},${ty(1.0)} ${tx(1.3)},${ty(1.0)}`, fill: 'rgba(245,183,49,0.22)' }, triG);
  // Covalent bottom-right
  E('polygon', { points: `${tx(2.9)},${ty(0)} ${tx(4.0)},${ty(0)} ${tx(3.65)},${ty(0.7)} ${tx(3.1)},${ty(0.7)}`, fill: 'rgba(34,197,94,0.22)' }, triG);

  T(triG, tx(2.4), ty(2.48), 'IONIC (Δχ > 1.8)', { size: 17, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(triG, tx(1.24), ty(0.26), 'METALLIC', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(triG, tx(3.48), ty(0.24), 'COVALENT', { size: 15.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(triG, tx(2.55), ty(0.90), 'POLAR COVALENT', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Axis labels
  T(triG, 0, 166, 'Average electronegativity  χ_avg = (χ_A + χ_B) / 2', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(triG, -314, -4, 'Δχ', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Corner pins for tri1: Cs(0.8, 0) & F2(4.0, 0)
  const makePin = (xa, dx, lbl, col, ox, oy, anch) => {
    const px = tx(xa), py = ty(dx), g = G(triG);
    E('circle', { cx: px, cy: py, r: 15, fill: glow(col) }, g);
    E('circle', { cx: px, cy: py, r: 7, fill: col, stroke: '#FFF', 'stroke-width': 2 }, g);
    T(g, px + (ox || 0), py + (oy || -12), lbl, { size: 15, weight: 800, anchor: anch || 'middle', fill: '#FFFFFF' });
    return g;
  };
  const pinCs = makePin(0.8, 0, 'Cs (0.8, 0)', '#F5B731', 10, 22, 'start');
  const pinF2 = makePin(4.0, 0, 'F₂ (4.0, 0)', '#56D69B', -10, 22, 'end');
  const pinMgO = makePin(2.35, 2.1, 'MgO (2.35, 2.1)', '#C4B5FD', 14, 5, 'start');
  const pinSiO2 = makePin(2.65, 1.5, 'SiO₂ (2.65, 1.5)', '#38BDF8', 14, 10, 'start');
  const pinAlCl3 = makePin(2.4, 1.6, 'AlCl₃ (2.4, 1.6)', '#FFE45C', -16, -6, 'end');
  const pinCuZn = makePin(1.75, 0.3, 'CuZn (1.75, 0.3)', '#F5B731', 12, -10, 'start');
  const triSub = T(triG, 0, 198, 'Δχ alone fails: Cs & F₂ both have Δχ = 0 — χ_avg separates them!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. SHOWPIECE 2: Animated Alloy Slip Blocker ('alloy1')
  const allG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, allG);
  T(allG, 0, -166, 'ALLOYS: HOMOGENEOUS MIXTURES BLOCK LAYER SLIP', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Substitutional
  E('rect', { x: -330, y: -128, width: 314, height: 294, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 2.5 }, allG);
  T(allG, -173, -94, 'SUBSTITUTIONAL ALLOY', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const subRow = G(allG);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const isForeign = (r === 1 && c === 1) || (r === 0 && c === 3);
    const cx = -255 + c * 54, cy = -44 + r * 50;
    const rad = isForeign ? 22 : 17;
    E('circle', { cx, cy: isForeign ? cy - 3 : cy, r: rad, fill: isForeign ? '#A78BFA' : '#F59E0B', stroke: '#0F172A', 'stroke-width': 2 }, r === 0 ? subRow : allG);
  }
  T(allG, -173, 108, 'Similar-radius atoms replace\nhost sites: **Brass, Bronze, Steel**', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right: Interstitial
  E('rect', { x: 16, y: -128, width: 314, height: 294, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, allG);
  T(allG, 173, -94, 'INTERSTITIAL ALLOY', { size: 18.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const intRow = G(allG);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const cx = 91 + c * 54, cy = -44 + r * 50;
    E('circle', { cx, cy, r: 19, fill: '#94A3B8', stroke: '#0F172A', 'stroke-width': 2 }, r === 0 ? intRow : allG);
  }
  // Tiny C atoms jammed in interstices
  [[118, -19], [226, -19], [172, 31]].forEach(([cx, cy]) => {
    E('circle', { cx, cy, r: 8, fill: '#EF4444', stroke: '#FFE45C', 'stroke-width': 2 }, allG);
  });
  T(allG, 173, 108, 'Tiny non-metal atoms jam gaps:\n**Carbon steel (C in Fe lattice)**', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. Addition Polymerization ('add1')
  const add1G = ibchmSteps(d.fg, 'ADDITION POLYMERS (C=C OPENS · 100% ATOM ECONOMY)', [
    ['POLY(ETHENE)', '−[CH₂−CH₂]− · **HDPE** (unbranched, strong) vs **LDPE** (branched)'],
    ['POLY(PROPENE)', '−[CH₂−CH(CH₃)]− · tough containers & fibres'],
    ['PVC', '−[CH₂−CHCl]− · polar C−Cl dipole–dipole → rigid pipes'],
    ['PTFE (TEFLON)', '−[CF₂−CF₂]− · ultra-inert non-stick coating'],
  ], { w: 720, stroke: IBCHM.teal });

  // 5. H-Shape Trick & Mandatory Extension Bonds ('add2')
  const add2G = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, add2G);
  T(add2G, 0, -158, 'H-SHAPE REPEAT UNIT & REVERSE MONOMER TRICK', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Monomer CH3CH=CHCl
  E('rect', { x: -330, y: -116, width: 280, height: 210, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, add2G);
  T(add2G, -190, -82, 'MONOMER (H-shape)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(add2G, -190, -40, 'CH₃        H', { size: 22, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(add2G, -190, -16, '|             |', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(add2G, -190, 10, 'C   =   C', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(add2G, -190, 34, '|             |', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(add2G, -190, 62, 'H          Cl', { size: 22, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(add2G, -190, 86, '1-chloroprop-1-ene', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const polArr = arrow(add2G, -36, -6, 36, -6, { color: '#FFE45C', width: 5, head: 16 });
  // Right: Repeat unit with glowing continuation bonds
  E('rect', { x: 50, y: -116, width: 280, height: 210, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, add2G);
  T(add2G, 190, -82, 'REPEAT UNIT', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(add2G, 190, -40, 'CH₃        H', { size: 22, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(add2G, 190, -16, '|             |', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(add2G, 190, 10, '—[ C  −  C ]—', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(add2G, 190, 34, '|             |', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(add2G, 190, 62, 'H          Cl', { size: 22, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  const extChip = chip(add2G, 'ALWAYS draw trailing bonds through brackets! · Inert C−C = non-biodegradable', { size: 16.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(extChip, 0, 146);

  // 6. [HL] Condensation Polymers ('cond1')
  const condG = ibchmCompare(d.fg,
    { title: '[HL] POLYESTERS (−COO−)', col: '#38BDF8', body: 'Diacid + Diol\n→ **−COO− + H₂O**\n• Example: **PET / Terylene**\n• Polar **ester** link\n• Cleaved by **hydrolysis**!' },
    { title: '[HL] POLYAMIDES (−CONH−)', col: '#56D69B', body: 'Diacid + Diamine\n→ **−CONH− + H₂O**\n• **Nylon-6,6, proteins, Kevlar**\n• Inter-chain **H-bonds**\n• Strong & **hydrolysable**!' },
    { w: 710 });

  // 7. [HL] Hydrolysis Scissor for Nylon-6,6 ('hyd1')
  const hydG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, hydG);
  T(hydG, 0, -158, '[HL] HYDROLYSIS (+H₂O): REVERSING NYLON-6,6', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -112, width: 652, height: 84, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, hydG);
  T(hydG, 0, -61, '−OC−(CH₂)₄−CO   |   NH−(CH₂)₆−NH−', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const snipLine = E('line', { x1: 6, y1: -116, x2: 6, y2: -24, stroke: '#EF4444', 'stroke-width': 5, 'stroke-dasharray': '7 5' }, hydG);
  T(hydG, 6, 4, '✂ Snip C−N bond · add −OH to C=O, −H to NH (+H₂O)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two recovered monomer boxes
  const m1Box = G(hydG), m2Box = G(hydG);
  E('rect', { x: -326, y: 36, width: 312, height: 126, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, m1Box);
  T(m1Box, -170, 76, 'MONOMER 1 (Diacid)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(m1Box, -170, 110, 'HOOC−(CH₂)₄−COOH', { size: 19, weight: 800, anchor: 'middle', fill: '#FFF' });
  T(m1Box, -170, 142, 'Hexanedioic acid', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: 14, y: 36, width: 312, height: 126, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, m2Box);
  T(m2Box, 170, 76, 'MONOMER 2 (Diamine)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(m2Box, 170, 110, 'H₂N−(CH₂)₆−NH₂', { size: 19, weight: 800, anchor: 'middle', fill: '#FFF' });
  T(m2Box, 170, 142, 'Hexane-1,6-diamine', { size: 17, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // 8. Wrap-up ('matwrap')
  const cWrap = ibchmCard(d.fg,
    '**ONE UNIFYING IDEA ACROSS STRUCTURE 2:**\nFrom **2852 °C MgO** furnace linings to **Kevlar** H-bonded armour — macroscopic properties flow straight from **electrostatic bonding & 3D structure**!',
    { w: 690, size: 25, tab: 'STRUCTURE 2 UNIFIED', tabCol: '#0F766E', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('tri2') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('alloy1') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('add1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('add2') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('cond1') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('hyd1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('matwrap') - 0.05, { conf: 'aaron', cast: { aaron: { x: 245, y: 445, s: 0.98, mood: 'happy' } } });

  d.pop(triG, at('tri1') + 0.05, end('tri2') + 0.2, 780, 380);
  d.pop(allG, at('alloy1') + 0.05, end('alloy1') + 0.2, 780, 380);
  d.pop(add1G, at('add1') + 0.05, end('add1') + 0.2, 780, 380);
  d.pop(add2G, at('add2') + 0.05, end('add2') + 0.2, 780, 380);
  d.pop(condG, at('cond1') + 0.05, end('cond1') + 0.2, 780, 380);
  d.pop(hydG, at('hyd1') + 0.05, end('hyd1') + 0.2, 780, 380);
  d.pop(cWrap, at('matwrap') + 0.05, end('matwrap') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('tri1') && t <= end('tri2') + 0.3) {
      const on2 = t >= at('tri2') - 0.05;
      op(pinCs, P(t, at('tri1') + 1.5, 0.5, easeOut));
      op(pinF2, P(t, at('tri1') + 1.9, 0.5, easeOut));
      op(pinMgO, on2 ? P(t, at('tri2') + 0.3, 0.5, easeOut) : 0);
      op(pinSiO2, on2 ? P(t, at('tri2') + 1.6, 0.5, easeOut) : 0);
      op(pinAlCl3, on2 ? P(t, at('tri2') + 2.3, 0.5, easeOut) : 0);
      op(pinCuZn, on2 ? P(t, at('tri2') + 3.6, 0.5, easeOut) : 0);
      setText(triSub, on2 ? 'AlCl₃ (2.4, 1.6) → Polar covalent (sublimes 180 °C as Al₂Cl₆ dimers!)'
        : 'Δχ alone fails: Cs & F₂ both have Δχ = 0 — χ_avg separates them!');
    }
    if (t >= at('alloy1') && t <= end('alloy1') + 0.3) {
      const j = Math.sin(t * 9) * 3;
      tr(subRow, j, 0);
      tr(intRow, -j, 0);
    }
    if (t >= at('add1') && t <= end('add1') + 0.3) {
      const f = clamp((t - at('add1')) / Math.max(1, end('add1') - at('add1')));
      add1G.step(1 + f * 4.5);
    }
    if (t >= at('add2') && t <= end('add2') + 0.3) {
      polArr.set(P(t, at('add2') + 0.3, 1.0, easeOut));
    }
    if (t >= at('hyd1') && t <= end('hyd1') + 0.3) {
      const p = P(t, at('hyd1') + 0.8, 0.8, easeOut);
      op(snipLine, clamp(p * 2));
      op(m1Box, p); op(m2Box, p);
      tr(m1Box, -10 * (1 - p), 0); tr(m2Box, 10 * (1 - p), 0);
    }
  };
});
