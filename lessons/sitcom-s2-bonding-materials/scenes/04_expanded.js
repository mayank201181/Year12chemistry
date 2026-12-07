/* Scene 4: S2.2 [HL] Expanded octets & formal charge.
   Period 2 strict octet vs Period 3+ expanded octets (SF6 yes, OF6 no),
   SHOWPIECE 1: 5-Domain Equatorial Explorer (TBP / Seesaw / T-shaped / Linear),
   6-Domain Octahedral trio (SF6 / BrF5 / Square Planar XeF4 trans LPs),
   Formal Charge formula card (FC = V - N - 1/2 B, "Valence - Dots - Sticks"),
   SHOWPIECE 2: Live N2O Formal Charge Face-Off (Structure A vs Structure B -> O wins!),
   SO4 2- quick formal charge check, and Formal Charge vs Oxidation State comparison. */
scene('expanded', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Period 2 vs Period 3+ Expanded Octets ('exp1')
  const cExp = ibchmCompare(d.fg,
    { title: 'PERIOD 2 (n = 2 · MAX 8 e⁻)', col: '#FF6B6B', body: 'Only 2s + three 2p orbitals\n**Strict octet maximum**\n• **OF₆** CANNOT exist!\n• C, N, O, F never expand' },
    { title: '[HL] PERIOD 3+ (10–12 e⁻)', col: '#56D69B', body: 'Larger shell (n ≥ 3) fits\n**5 or 6 electron domains**\n• **PCl₅** (10 e⁻), **SF₆** (12 e⁻)\n• P, S, Cl, Br, I, Xe expand!' },
    { w: 710 });

  // 2. SHOWPIECE 1: 5-Domain Equatorial Explorer ('dom5')
  const d5G = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, d5G);
  T(d5G, 0, -172, '[HL] 5 DOMAINS (TBP): "EQUATORIAL IS SPACIOUS!"', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(d5G, 0, -140, 'Equatorial sites have only TWO 90° neighbours (axial has 3) → LPs go equatorial!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  const d5Items = [
    { x: -245, r: '5:0 · TBP', mol: 'PCl₅', ang: '90°, 120°', lp: 0, col: '#38BDF8' },
    { x: -82, r: '4:1 · Seesaw', mol: 'SF₄', ang: '<90°, <120°', lp: 1, col: '#2DD4BF' },
    { x: 82, r: '3:2 · T-shaped', mol: 'ClF₃', ang: '<90° (~87.5°)', lp: 2, col: '#F5B731' },
    { x: 245, r: '2:3 · Linear', mol: 'XeF₂', ang: '180°', lp: 3, col: '#A78BFA' },
  ].map(it => {
    const g = G(d5G);
    const box = E('rect', { x: it.x - 76, y: -112, width: 152, height: 288, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: it.col, 'stroke-width': 2.5 }, g);
    T(g, it.x, -80, it.r, { size: 16.5, weight: 800, anchor: 'middle', fill: it.col });
    // Central atom + axial top & bottom (always bonds!)
    const cy = 12;
    E('line', { x1: it.x, y1: cy - 46, x2: it.x, y2: cy + 46, stroke: '#E2E8F0', 'stroke-width': 4 }, g);
    E('circle', { cx: it.x, cy: cy - 46, r: 9, fill: '#10B981' }, g);
    E('circle', { cx: it.x, cy: cy + 46, r: 9, fill: '#10B981' }, g);
    // 3 equatorial sites: left (-44, 0), front-right (+38, +16), back-right (+38, -16)
    const eq = [[-42, 0], [38, 16], [38, -16]];
    eq.forEach(([dx, dy], k) => {
      if (k < it.lp) {
        E('ellipse', { cx: it.x + dx * 0.78, cy: cy + dy * 0.85, rx: 15, ry: 9, fill: 'rgba(245,183,49,0.4)', stroke: '#F5B731', 'stroke-width': 2 }, g);
      } else {
        E('line', { x1: it.x, y1: cy, x2: it.x + dx, y2: cy + dy, stroke: '#E2E8F0', 'stroke-width': 3.5 }, g);
        E('circle', { cx: it.x + dx, cy: cy + dy, r: 9, fill: '#10B981' }, g);
      }
    });
    E('circle', { cx: it.x, cy, r: 14, fill: it.col }, g);
    T(g, it.x, 108, it.mol, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, it.x, 144, it.ang, { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    return { g, box };
  });

  // 3. 6-Domain Octahedral Trio ('dom6')
  const d6G = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, d6G);
  T(d6G, 0, -164, '[HL] 6 DOMAINS (OCTAHEDRAL · 90°, 180°)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const d6Cols = [
    { x: -222, t: '6:0 · Octahedral', mol: 'SF₆ (Non-polar)', ang: '90°, 180°', lp: 0, col: '#38BDF8' },
    { x: 0, t: '5:1 · Sq. Pyramidal', mol: 'BrF₅ (Polar)', ang: '<90° (~85°)', lp: 1, col: '#2DD4BF' },
    { x: 222, t: '4:2 · Sq. Planar', mol: 'XeF₄ (Non-polar!)', ang: '90° · trans LPs', lp: 2, col: '#A78BFA' },
  ];
  d6Cols.forEach(it => {
    E('rect', { x: it.x - 104, y: -122, width: 208, height: 294, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: it.col, 'stroke-width': 2.5 }, d6G);
    T(d6G, it.x, -88, it.t, { size: 18, weight: 800, anchor: 'middle', fill: it.col });
    const cy = 6;
    // 4 square planar bonds
    [[-46, 18], [46, 18], [-38, -16], [38, -16]].forEach(([dx, dy]) => {
      E('line', { x1: it.x, y1: cy, x2: it.x + dx, y2: cy + dy, stroke: '#E2E8F0', 'stroke-width': 3.5 }, d6G);
      E('circle', { cx: it.x + dx, cy: cy + dy, r: 9.5, fill: '#10B981' }, d6G);
    });
    // Top site: LP if lp==2, else bond
    if (it.lp >= 2) {
      E('ellipse', { cx: it.x, cy: cy - 42, rx: 18, ry: 11, fill: 'rgba(245,183,49,0.4)', stroke: '#F5B731', 'stroke-width': 2 }, d6G);
    } else {
      E('line', { x1: it.x, y1: cy, x2: it.x, y2: cy - 48, stroke: '#E2E8F0', 'stroke-width': 4 }, d6G);
      E('circle', { cx: it.x, cy: cy - 48, r: 9.5, fill: '#10B981' }, d6G);
    }
    // Bottom site: LP if lp>=1, else bond
    if (it.lp >= 1) {
      E('ellipse', { cx: it.x, cy: cy + 44, rx: 18, ry: 11, fill: 'rgba(245,183,49,0.4)', stroke: '#F5B731', 'stroke-width': 2 }, d6G);
    } else {
      E('line', { x1: it.x, y1: cy, x2: it.x, y2: cy + 48, stroke: '#E2E8F0', 'stroke-width': 4 }, d6G);
      E('circle', { cx: it.x, cy: cy + 48, r: 9.5, fill: '#10B981' }, d6G);
    }
    E('circle', { cx: it.x, cy, r: 15, fill: it.col }, d6G);
    T(d6G, it.x, 108, it.mol, { size: 19, weight: 800, anchor: 'middle', fill: '#FFF' });
    T(d6G, it.x, 142, it.ang, { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  });

  // 4. Formal Charge Formula Card ('fcdef')
  const fcCard = ibchmCard(d.fg,
    '**[HL] FORMAL CHARGE FORMULA:**\n**FC  =  V  −  N  −  ½B**\n• **V** = valence e⁻ of free neutral atom\n• **N** = non-bonding **dots** · **½B** = covalent bond **sticks**\n• Check: **ΣFC = overall charge** of molecule or ion!',
    { w: 695, size: 24, tab: 'VALENCE − DOTS − STICKS', tabCol: '#0E7490', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  // 5 & 6. SHOWPIECE 2: Live N2O Formal Charge Face-Off ('n2o1' + 'n2o2')
  const n2oG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, n2oG);
  T(n2oG, 0, -170, '[HL] FORMAL CHARGE FACE-OFF: N₂O (16 VALENCE e⁻)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Structure A box (top)
  const boxA = E('rect', { x: -328, y: -136, width: 656, height: 122, rx: 14, fill: 'rgba(34,197,94,0.10)', stroke: '#38BDF8', 'stroke-width': 3 }, n2oG);
  T(n2oG, -304, -96, 'STRUCTURE A', { size: 19, weight: 800, fill: '#38BDF8' });
  T(n2oG, -20, -88, ':N  ≡  N  −  O:', { size: 31, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(n2oG, 0, -34, 'FC:  5−2−3 = 0   ·   5−0−4 = +1   ·   6−6−1 = −1   (sum 0)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const winTag = chip(n2oG, '✓ PREFERRED!', { size: 18, fill: '#065F46', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(winTag, 228, -94);

  // Structure B box (middle)
  const boxB = E('rect', { x: -328, y: 4, width: 656, height: 122, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#94A3B8', 'stroke-width': 2.5 }, n2oG);
  T(n2oG, -304, 44, 'STRUCTURE B', { size: 19, weight: 800, fill: '#CBD5E1' });
  T(n2oG, -20, 52, ':N  =  N  =  O:', { size: 31, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(n2oG, 0, 104, 'FC:  5−4−2 = −1   ·   5−0−4 = +1   ·   6−4−2 = 0   (sum 0)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const loseTag = chip(n2oG, '✗ −1 on N', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' });
  tr(loseTag, 228, 46);

  const chiBar = chip(n2oG, 'O (χ = 3.4) > N (χ = 3.0) → Put negative FC (−1) on OXYGEN!', { size: 19, fill: '#1E293B', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(chiBar, 0, 168);

  // 7. SO4 2- Quick Formal Charge Check ('so4')
  const cSo4 = ibchmCard(d.fg,
    '**[HL] SULFATE ION (SO₄²⁻) CHECK:**\nDraw **two S=O** double bonds + **two S−O** single bonds (0 LPs on S):\n• **FC(S) = 6 − 0 − 6 = 0** ✓\n• Both singly bonded O atoms carry **−1** (sum = **−2** ✓)',
    { w: 690, size: 24, tab: 'SO₄²⁻ WORKED CHECK', tabCol: '#4F46E5', stroke: IBCHM.accent, boldFill: '#56D69B' });

  // 8. Formal Charge vs Oxidation State ('fcox')
  const cFcOx = ibchmCompare(d.fg,
    { title: 'FORMAL CHARGE [HL]', col: '#38BDF8', body: 'Splits bonding e⁻ **EQUALLY**\n(100% covalent assumption)\nUsed to choose the **preferred\nLewis structure**' },
    { title: 'OXIDATION STATE', col: '#F5B731', body: 'Gives ALL bonding e⁻ to\n**more electronegative atom**\n(100% ionic assumption)\nUsed for **redox** tracking' },
    { w: 710 });

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('dom5') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('dom6') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('fcdef') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('n2o1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('n2o2') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('so4') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fcox') - 0.05, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } });

  d.pop(cExp, at('exp1') + 0.05, end('exp1') + 0.2, 780, 380);
  d.pop(d5G, at('dom5') + 0.05, end('dom5') + 0.2, 780, 380);
  d.pop(d6G, at('dom6') + 0.05, end('dom6') + 0.2, 780, 380);
  d.pop(fcCard, at('fcdef') + 0.05, end('fcdef') + 0.2, 780, 380);
  d.pop(n2oG, at('n2o1') + 0.05, end('n2o2') + 0.2, 780, 380);
  d.pop(cSo4, at('so4') + 0.05, end('so4') + 0.2, 780, 380);
  d.pop(cFcOx, at('fcox') + 0.05, end('fcox') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('dom5') && t <= end('dom5') + 0.3) {
      const f = clamp((t - at('dom5')) / Math.max(1, end('dom5') - at('dom5')));
      d5Items.forEach((it, i) => {
        op(it.g, f >= i * 0.22 ? 1 : 0.35);
        attr(it.box, 'stroke-width', (f >= i * 0.22 && f < (i + 1) * 0.28) ? 5 : 2.5);
      });
    }
    if (t >= at('n2o1') && t <= end('n2o2') + 0.3) {
      const winP = P(t, at('n2o2') + 0.4, 0.7, easeOut);
      op(winTag, winP);
      op(loseTag, winP);
      op(chiBar, winP);
      attr(boxA, 'stroke', winP > 0.3 ? '#56D69B' : '#38BDF8');
      attr(boxA, 'stroke-width', winP > 0.3 ? 5 : 3);
      attr(boxB, 'opacity', lerp(1, 0.55, winP));
    }
  };
});
