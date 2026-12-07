/* Scene 0: Cold open (card: False). IB Chem Lab C1: Aaron's 4-disaster Reactivity 2 sheet ->
   Dr Siva 0/4 IB Mark Alert -> Delta-G's animated T-REX CONTROLS K Dashboard locking
   Conc/Pressure/Catalyst while Temperature unlocks K_c -> Arrow's Moles & Experimental Order
   fix -> Orbital's Catalyst Shifts Ea Left (Curve Unchanged) fix -> Aaron's emergency ->
   ENTROPY CENTRAL Episode 6: T-Rex Controls K title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBCHM.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibchmRoom(d.bg));
  d.add('title', ibchmTitle(d.bg, 'Episode 6: T-Rex Controls K'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  const cLoc = pill('IB Chem Lab C1 · Singapore · IB DP Chemistry 2025', { stroke: IBCHM.accent });

  const cAaron = ibchmCard(d.fg,
    '1. "10 g N₂ + 10 g H₂ → 20 g NH₃!"\n2. "Catalyst shifts Maxwell–Boltzmann curve right!"\n3. "2NO₂ + F₂ ⇒ rate = k[NO₂]²[F₂]!"\n4. "Adding N₂ or a catalyst raises K_c!"',
    { w: 700, size: 23.5, tab: "AARON'S REACTIVITY 2 SHEET", tabCol: '#4F46E5', stroke: IBCHM.accent, boldFill: '#FFE45C' });

  const stmp = ibchmStamp(d.fg, '0 / 4  IB MARK ALERT', '#EF4444');

  // Bespoke animated T-REX CONTROLS K Dashboard for Delta-G ('enthalpy1')
  const trexG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, trexG);
  T(trexG, 0, -162, 'T-REX CONTROLS K — WHAT CHANGES K_c?', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Three locked rows (Conc, Pressure, Catalyst)
  const locked = [
    [-108, 'CONCENTRATION', 'Shifts position only  ·  K_c UNCHANGED'],
    [-36,  'PRESSURE / VOL', 'Shifts gas moles only  ·  K_c UNCHANGED'],
    [36,   'CATALYST', 'Speeds fwd & rev equally  ·  K_c UNCHANGED'],
  ].map(([y, tag, desc]) => {
    const row = G(trexG);
    E('rect', { x: -318, y: y - 28, width: 636, height: 58, rx: 12, fill: 'rgba(127,29,29,0.45)', stroke: '#EF4444', 'stroke-width': 2.5 }, row);
    tr(cross(row, 11, '#FCA5A5'), -290, y + 1);
    T(row, -262, y + 7, tag, { size: 18, weight: 800, fill: '#FCA5A5' });
    T(row, -72, y + 7, desc, { size: 18, weight: 700, fill: '#E2E8F0', font: FB });
    return row;
  });

  // Glowing golden Temperature winner row
  const winRow = G(trexG);
  E('rect', { x: -318, y: 92, width: 636, height: 84, rx: 14, fill: 'rgba(20,83,45,0.62)', stroke: '#56D69B', 'stroke-width': 3.5 }, winRow);
  tr(tick(winRow, 14, '#56D69B'), -286, 134);
  T(winRow, -254, 126, 'TEMPERATURE  (T-REX!)', { size: 21, weight: 800, fill: '#FFE45C' });
  T(winRow, -254, 158, 'The ONLY factor that alters the value of K_c!', { size: 19, weight: 700, fill: '#FFFFFF', font: FB });

  const cMech = ibchmCard(d.fg,
    '**MOLES, NEVER GRAMS (R2.1):**\n10.0 g N₂ (**0.357 mol**) runs out first → max **12.2 g NH₃**!\n**EMPIRICAL RATE LAWS [HL] (R2.2):**\nRate orders come from **experiment**, NEVER overall coefficients!',
    { w: 700, size: 22.5, tab: 'MOLES & ORDERS FIX', tabCol: '#0E7490', stroke: IBCHM.sky, boldFill: '#FFE45C' });

  const cOrb = ibchmCard(d.fg,
    '**CATALYST ON MAXWELL–BOLTZMANN:**\n• Energy distribution curve stays **COMPLETELY UNCHANGED**\n• Alternative lower-barrier route shifts only **E_a LEFT**!',
    { w: 700, size: 23, tab: 'CATALYST RULE', tabCol: '#6D28D9', stroke: IBCHM.violet, boldFill: '#56D69B' });

  const cPanic = ibchmCard(d.fg,
    '**STOP THE CLOCK!**\nRebuilding **R2.1–R2.3** (How Much · How Fast · How Far) before the bell!',
    { w: 680, size: 25, tab: 'PAPER 2 EMERGENCY', tabCol: '#B91C1C', stroke: IBCHM.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('aaron1') - 0.05, { set: 'room', cast: { aaron: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('siva1') - 0.05, { set: 'room', cast: { dr_siva: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, aaron: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('enthalpy1') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('mech1') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('orbital1') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 430, s: 1.0, mood: 'happy' } } })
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
  d.lower('enthalpy', at('enthalpy1') + 0.1, 2.7);
  d.lower('mech', at('mech1') + 0.1, 2.7);
  d.lower('orbital', at('orbital1') + 0.1, 2.7);
  d.shake(at('siva1') + 0.12, 9);
  d.shake(at('enthalpy1') + 0.25, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cAaron, at('aaron1') + 0.08, end('aaron1') + 0.2, 775, 360);
  d.pop(stmp, at('siva1') + 0.12, end('siva1') + 0.25, 615, 290);
  d.pop(trexG, at('enthalpy1') + 0.06, end('enthalpy1') + 0.2, 785, 370);
  d.pop(cMech, at('mech1') + 0.08, end('mech1') + 0.2, 785, 365);
  d.pop(cOrb, at('orbital1') + 0.08, end('orbital1') + 0.2, 785, 365);
  d.pop(cPanic, at('aaron2') + 0.06, end('aaron2') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('siva1') && t < at('enthalpy1')) stmp.set(P(t, at('siva1') + 0.12, 0.35, linear));
    if (t >= at('enthalpy1') && t < at('mech1')) {
      locked.forEach((r, idx) => op(r, P(t, at('enthalpy1') + 0.25 + idx * 0.22, 0.35, pop)));
      op(winRow, P(t, at('enthalpy1') + 1.05, 0.45, pop));
    }
  };
});
