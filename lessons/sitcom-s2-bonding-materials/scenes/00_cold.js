/* Scene 0: Cold open (card: False). IB Chem Lab C1: Aaron's 4-myth Structure 2 pitch ->
   Dr Siva 0/4 IB Mark Alert -> Orbital's animated CO₂ dipole cancel & H₂O lone-pair squeeze ->
   Delta-G's mobile-ion vs H-bond card -> Arrow's mini Van Arkel-Ketelaar triangle ->
   Aaron's Paper 2 panic -> ENTROPY CENTRAL Episode 2: Lone Pairs Push Hardest title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBCHM.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibchmRoom(d.bg));
  d.add('title', ibchmTitle(d.bg, 'Episode 2: Lone Pairs Push Hardest'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  const cLoc = pill('IB Chem Lab C1 · Singapore · Structure 2: Bonding & Materials', { stroke: IBCHM.accent });

  const cAaron = ibchmCard(d.fg,
    '1. "Molten NaCl conducts via free electrons"\n2. "Boiling water breaks O–H covalent bonds"\n3. "CO₂ has polar bonds, so CO₂ is polar"\n4. "Metal + non-metal = 100% ionic (AlCl₃)"',
    { w: 690, size: 24, tab: "AARON'S S2 CHEAT SHEET", tabCol: '#4F46E5', stroke: IBCHM.accent, boldFill: '#FFE45C' });

  const stmp = ibchmStamp(d.fg, '0 / 4  IB MARK ALERT', '#EF4444');

  // Bespoke animated preview for Orbital ('orbital1'): CO2 cancellation + H2O lone-pair squeeze
  const orbG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, orbG);
  T(orbG, 0, -148, 'VSEPR GEOMETRY & LONE-PAIR SQUEEZE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: CO2 linear 180° cancellation
  E('rect', { x: -318, y: -116, width: 300, height: 276, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, orbG);
  T(orbG, -168, -80, 'CO₂ · LINEAR 180°', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -262, y1: -4, x2: -74, y2: -4, stroke: '#CBD5E1', 'stroke-width': 4 }, orbG);
  E('line', { x1: -262, y1: 6, x2: -74, y2: 6, stroke: '#CBD5E1', 'stroke-width': 4 }, orbG);
  const co2L = arrow(orbG, -190, -34, -270, -34, { color: '#FF6B6B', width: 4.5, head: 14 });
  const co2R = arrow(orbG, -146, -34, -66, -34, { color: '#FF6B6B', width: 4.5, head: 14 });
  E('circle', { cx: -266, cy: 1, r: 22, fill: ball('#EF4444', '#991B1B') }, orbG);
  T(orbG, -266, 9, 'O', { size: 22, weight: 800, anchor: 'middle', fill: '#FFF' });
  E('circle', { cx: -168, cy: 1, r: 24, fill: ball('#64748B', '#1E293B') }, orbG);
  T(orbG, -168, 9, 'C', { size: 22, weight: 800, anchor: 'middle', fill: '#FFF' });
  E('circle', { cx: -70, cy: 1, r: 22, fill: ball('#EF4444', '#991B1B') }, orbG);
  T(orbG, -70, 9, 'O', { size: 22, weight: 800, anchor: 'middle', fill: '#FFF' });
  T(orbG, -168, 72, 'Equal opposite dipoles', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(orbG, -168, 108, 'CANCEL → NON-POLAR!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right half: H2O lone-pair angle squeeze
  E('rect', { x: 18, y: -116, width: 300, height: 276, rx: 16, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2.5 }, orbG);
  T(orbG, 168, -80, 'H₂O · BENT 104.5°', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lpL = G(orbG), lpR = G(orbG);
  E('ellipse', { cx: 0, cy: 0, rx: 28, ry: 17, fill: 'rgba(245,183,49,0.28)', stroke: '#F5B731', 'stroke-width': 2.5 }, lpL);
  E('circle', { cx: -7, cy: 0, r: 4, fill: '#FFE45C' }, lpL);
  E('circle', { cx: 7, cy: 0, r: 4, fill: '#FFE45C' }, lpL);
  E('ellipse', { cx: 0, cy: 0, rx: 28, ry: 17, fill: 'rgba(245,183,49,0.28)', stroke: '#F5B731', 'stroke-width': 2.5 }, lpR);
  E('circle', { cx: -7, cy: 0, r: 4, fill: '#FFE45C' }, lpR);
  E('circle', { cx: 7, cy: 0, r: 4, fill: '#FFE45C' }, lpR);
  tr(lpL, 128, -28, 1, -35);
  tr(lpR, 208, -28, 1, 35);
  const hBondL = E('line', { x1: 168, y1: 14, x2: 102, y2: 72, stroke: '#F8FAFC', 'stroke-width': 5 }, orbG);
  const hBondR = E('line', { x1: 168, y1: 14, x2: 234, y2: 72, stroke: '#F8FAFC', 'stroke-width': 5 }, orbG);
  E('circle', { cx: 168, cy: 14, r: 23, fill: ball('#EF4444', '#991B1B') }, orbG);
  T(orbG, 168, 22, 'O', { size: 22, weight: 800, anchor: 'middle', fill: '#FFF' });
  const hAtomL = G(orbG), hAtomR = G(orbG);
  E('circle', { r: 16, fill: ball('#F8FAFC', '#94A3B8') }, hAtomL);
  T(hAtomL, 0, 6, 'H', { size: 17, weight: 800, anchor: 'middle', fill: '#1E293B' });
  E('circle', { r: 16, fill: ball('#F8FAFC', '#94A3B8') }, hAtomR);
  T(hAtomR, 0, 6, 'H', { size: 17, weight: 800, anchor: 'middle', fill: '#1E293B' });
  const angTxt = T(orbG, 168, 108, '109.5° → 104.5°', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(orbG, 168, 138, '2 lone pairs push hardest!', { size: 18, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  const cEnth = ibchmCard(d.fg,
    '**MOLTEN NaCl CONDUCTIVITY:**\nCarried by **mobile Na⁺ & Cl⁻ ions** — NEVER free electrons!\n**BOILING LIQUID WATER:**\nOvercomes **intermolecular H-bonds** — O–H covalent bonds stay intact!',
    { w: 690, size: 23, tab: 'CHARGE CARRIERS & IMFs', tabCol: '#C2410C', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  // Mini Van Arkel-Ketelaar preview for Arrow ('mech1')
  const triPrev = G(d.fg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, triPrev);
  T(triPrev, 0, -140, 'BONDING IS A CONTINUUM — VAN ARKEL–KETELAAR', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('polygon', { points: '-210,108 210,108 0,-102', fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, triPrev);
  E('polygon', { points: '0,-102 -84,-18 84,-18', fill: 'rgba(167,139,250,0.28)' }, triPrev);
  T(triPrev, 0, -44, 'IONIC (Δχ > 1.8)', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(triPrev, -148, 92, 'METALLIC', { size: 18, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(triPrev, 145, 92, 'COVALENT', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(triPrev, 26, 48, 'POLAR COVALENT', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const alPin = G(triPrev);
  E('circle', { r: 22, fill: glow('#FFE45C') }, alPin);
  E('circle', { r: 8, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, alPin);
  tr(alPin, 24, 2);
  const alTag = chip(triPrev, 'AlCl₃ (χ_avg 2.4, Δχ 1.6) → POLAR COVALENT!', { size: 19, fill: '#0F172A', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(alTag, 0, 146);

  const cPanic = ibchmCard(d.fg,
    '**PAPER 2 MOCK TOMORROW!**\nRebuilding **S2.1–S2.4** (SL & HL) from ionic lattices to condensation polymers!',
    { w: 660, size: 26, tab: 'BONDING RESCUE', tabCol: '#B91C1C', stroke: IBCHM.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('aaron1') - 0.05, { set: 'room', cast: { aaron: { x: 210, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('siva1') - 0.05, { set: 'room', cast: { dr_siva: { x: 210, y: 490, s: 0.95, mood: 'deadpan' }, aaron: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('orbital1') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('enthalpy1') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('mech1') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 430, s: 1.0, mood: 'happy' } } })
    .shot(at('aaron2') - 0.05, { set: 'room', cast: { aaron: { x: 210, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      aaron: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_siva: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      orbital: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      enthalpy: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      mech: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('aaron', at('aaron1') + 0.1, 2.7);
  d.lower('dr_siva', at('siva1') + 0.1, 2.6);
  d.lower('orbital', at('orbital1') + 0.1, 2.7);
  d.lower('enthalpy', at('enthalpy1') + 0.1, 2.7);
  d.lower('mech', at('mech1') + 0.1, 2.7);
  d.shake(at('siva1') + 0.12, 9);
  d.shake(at('orbital1') + 0.25, 5);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cAaron, at('aaron1') + 0.08, end('aaron1') + 0.2, 780, 355);
  d.pop(stmp, at('siva1') + 0.12, end('siva1') + 0.25, 615, 290);
  d.pop(orbG, at('orbital1') + 0.06, end('orbital1') + 0.2, 785, 365);
  d.pop(cEnth, at('enthalpy1') + 0.08, end('enthalpy1') + 0.2, 785, 365);
  d.pop(triPrev, at('mech1') + 0.06, end('mech1') + 0.2, 785, 365);
  d.pop(cPanic, at('aaron2') + 0.06, end('aaron2') + 0.2, 780, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('siva1') && t < at('orbital1')) stmp.set(P(t, at('siva1') + 0.12, 0.35, linear));
    if (t >= at('orbital1') && t < at('enthalpy1')) {
      const p = P(t, at('orbital1') + 0.25, 1.4, easeOut);
      co2L.set(clamp(p * 1.4)); co2R.set(clamp(p * 1.4));
      const sq = P(t, at('orbital1') + 1.4, 1.6, ease);
      const halfRad = (lerp(56, 52.25, sq)) * Math.PI / 180;
      const len = 82;
      const lx = 168 - Math.sin(halfRad) * len, ly = 14 + Math.cos(halfRad) * len;
      const rx = 168 + Math.sin(halfRad) * len, ry = 14 + Math.cos(halfRad) * len;
      attr(hBondL, 'x2', lx); attr(hBondL, 'y2', ly);
      attr(hBondR, 'x2', rx); attr(hBondR, 'y2', ry);
      tr(hAtomL, lx, ly); tr(hAtomR, rx, ry);
      const lpScale = 0.92 + 0.16 * sq;
      tr(lpL, 128, -28, lpScale, -35);
      tr(lpR, 208, -28, lpScale, 35);
      setText(angTxt, `${lerp(109.5, 104.5, sq).toFixed(1)}°`);
    }
    if (t >= at('mech1') && t < at('aaron2')) {
      const pulse = 1 + 0.14 * wave(t, 1.0);
      tr(alPin, 24, 2, pulse);
    }
  };
});
