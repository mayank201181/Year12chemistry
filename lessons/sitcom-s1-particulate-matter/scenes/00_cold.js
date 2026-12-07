/* Scene 0: Cold open (card: False). IB Chem Lab C1: Aaron's 4-trap Structure 1 sheet ->
   Dr Siva 0/4 IB Mark Alert -> Orbital's animated FIFO-4s Ejector Gate ->
   Delta-G's 22.7 dm³ STP & flat plateau card -> Arrow's Unit Box & (g) badge ->
   Aaron's IA panic -> ENTROPY CENTRAL Episode 1: 4s Leaves First title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBCHM.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibchmRoom(d.bg));
  d.add('title', ibchmTitle(d.bg, 'Episode 1: 4s Leaves First'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  const cLoc = pill('IB Chem Lab C1 · Singapore · IB DP Chemistry 2025', { stroke: IBCHM.accent });

  const cAaron = ibchmCard(d.fg,
    '1. "Melting ice warms steadily"\n2. "Fe²⁺ = [Ar] 3d⁴ 4s²"\n3. "Hydrogen lines converge at red"\n4. "STP molar volume = 22.4 dm³"',
    { w: 685, size: 25, tab: "AARON'S REVISION SHEET", tabCol: '#4F46E5', stroke: IBCHM.accent, boldFill: '#FFE45C' });

  const stmp = ibchmStamp(d.fg, '0 / 4  IB MARK ALERT', '#EF4444');

  // Bespoke animated FIFO-4s Ejector Gate preview for Orbital ('orbital1')
  const gateG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, gateG);
  T(gateG, 0, -148, 'FIFO-4s EJECTOR GATE — TRANSITION METAL IONS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.6 });
  T(gateG, 0, -110, 'Neutral Fe (Z = 26):  [Ar] 3d⁶ 4s²', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Five 3d boxes
  const dLabels = ['↑↓', '↑', '↑', '↑', '↑'];
  for (let i = 0; i < 5; i++) {
    const bx = -270 + i * 74;
    E('rect', { x: bx, y: -70, width: 64, height: 64, rx: 8, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, gateG);
    T(gateG, bx + 32, -26, dLabels[i], { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  }
  T(gateG, -90, 22, '3d⁶  (STAY SAFE!)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // One 4s box with ejecting pair
  E('rect', { x: 165, y: -70, width: 76, height: 64, rx: 8, fill: 'rgba(180,83,9,0.35)', stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, gateG);
  const e4s = T(gateG, 203, -26, '↑↓', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gateG, 203, 22, '4s²  → EJECTED FIRST!', { size: 19, weight: 800, anchor: 'middle', fill: '#F5B731' });
  // Bottom convergence bar
  E('rect', { x: -315, y: 58, width: 630, height: 106, rx: 14, fill: 'rgba(88,28,135,0.35)', stroke: '#A78BFA', 'stroke-width': 2.5 }, gateG);
  T(gateG, 0, 96, 'Fe²⁺  =  [Ar] 3d⁶    (NOT [Ar] 3d⁴ 4s²!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gateG, 0, 136, 'H lines converge at HIGH frequency / SHORT λ — never red!', { size: 20, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  const cEnth = ibchmCard(d.fg,
    '**FLAT MELTING PLATEAU:**\nHeat goes into **potential energy** (avg KE & temp stay flat!)\n**IB 2025 STP (273 K, 100 kPa):**\nMolar volume = **22.7 dm³ mol⁻¹** — retire 22.4!',
    { w: 690, size: 24, tab: 'THERMO & STP CHECK', tabCol: '#C2410C', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const cMech = ibchmCard(d.fg,
    '**UNIT-CHECK LOCKDOWN:**\n• Pair **kPa with dm³** (or Pa with m³) & **T in kelvin**\n• Every ionization energy equation NEEDS **(g)**:\n  **X(g) → X⁺(g) + e⁻**',
    { w: 690, size: 24, tab: 'MANDATORY UNITS', tabCol: '#0E7490', stroke: IBCHM.sky, boldFill: '#56D69B' });

  const cPanic = ibchmCard(d.fg,
    '**STOP THE TAPE!**\nRebuilding **S1.1–S1.5** (SL & HL) from zero before Paper 1!',
    { w: 650, size: 27, tab: 'IA EMERGENCY', tabCol: '#B91C1C', stroke: IBCHM.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('aaron1') - 0.05, { set: 'room', cast: { aaron: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('siva1') - 0.05, { set: 'room', cast: { dr_siva: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, aaron: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('orbital1') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('enthalpy1') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('mech1') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 430, s: 1.0, mood: 'happy' } } })
    .shot(at('aaron2') - 0.05, { set: 'room', cast: { aaron: { x: 215, y: 495, s: 0.95, mood: 'shock' } } })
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
  d.shake(at('orbital1') + 0.25, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cAaron, at('aaron1') + 0.08, end('aaron1') + 0.2, 775, 355);
  d.pop(stmp, at('siva1') + 0.12, end('siva1') + 0.25, 615, 290);
  d.pop(gateG, at('orbital1') + 0.06, end('orbital1') + 0.2, 785, 365);
  d.pop(cEnth, at('enthalpy1') + 0.08, end('enthalpy1') + 0.2, 785, 365);
  d.pop(cMech, at('mech1') + 0.08, end('mech1') + 0.2, 785, 365);
  d.pop(cPanic, at('aaron2') + 0.06, end('aaron2') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('siva1') && t < at('orbital1')) stmp.set(P(t, at('siva1') + 0.12, 0.35, linear));
    if (t >= at('orbital1') && t < at('enthalpy1')) {
      const p = P(t, at('orbital1') + 0.35, 1.1, easeOut);
      tr(e4s, 0, -65 * p);
      op(e4s, 1 - 0.85 * p);
    } else {
      tr(e4s, 0, 0);
      op(e4s, 1);
    }
  };
});
