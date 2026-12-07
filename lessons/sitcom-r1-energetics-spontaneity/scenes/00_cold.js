/* Scene 0: Cold open (card: False). IB Chem Lab C1: Aaron's 4-trap Reactivity 1 sheet ->
   Dr Siva 0/4 IB Mark Alert -> Delta-G's animated J-to-kJ Unit Disaster Meter flipping
   -47,800 to +130 -> Arrow's Combustion Down-Arrow & Cl-Cl Stoichiometry card ->
   Orbital's Thermometer = Surroundings card -> Aaron's emergency ->
   ENTROPY CENTRAL Episode 5: Divide by a Thousand title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBCHM.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibchmRoom(d.bg));
  d.add('title', ibchmTitle(d.bg, 'Episode 5: Divide by a Thousand'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  const cLoc = pill('IB Chem Lab C1 · Singapore · IB DP Chemistry 2025', { stroke: IBCHM.accent });

  const cAaron = ibchmCard(d.fg,
    '1. "Warming NaOH cup ⇒ ΔH > 0"\n2. "Combustion cycle = P − R"\n3. "MgCl₂ Born–Haber doubles E(Cl−Cl)"\n4. "CaCO₃ at 298 K: ΔG = −47,800!"',
    { w: 690, size: 24, tab: "AARON'S ENERGETICS SHEET", tabCol: '#4F46E5', stroke: IBCHM.accent, boldFill: '#FFE45C' });

  const stmp = ibchmStamp(d.fg, '0 / 4  IB MARK ALERT', '#EF4444');

  // Bespoke animated J -> kJ Unit Disaster Meter for Delta-G ('enthalpy1')
  const unitG = G(d.fg);
  E('rect', { x: -345, y: -200, width: 690, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, unitG);
  T(unitG, 0, -152, 'THE #1 HL EXAM TRAP — UNIT MISMATCH (J vs kJ)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(unitG, 0, -112, 'CaCO₃(s) → CaO(s) + CO₂(g)   at  298 K   (ΔH = +178 kJ mol⁻¹)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Wrong row (fades & strikes through)
  const badRow = G(unitG);
  E('rect', { x: -312, y: -82, width: 624, height: 84, rx: 14, fill: 'rgba(127,29,29,0.55)', stroke: '#EF4444', 'stroke-width': 3 }, badRow);
  T(badRow, -290, -48, '✗  NO CONVERSION:', { size: 19, weight: 800, fill: '#FCA5A5' });
  T(badRow, -290, -16, '178 − 298 × 161  =  −47,800 kJ mol⁻¹   (IMPOSSIBLE!)', { size: 21, weight: 800, fill: '#FFFFFF' });
  const badStrike = strike(badRow, -295, -24, 295, '#EF4444');

  // Golden ÷ 1000 divider pill
  const divPill = chip(unitG, '÷ 1000   →   ΔS = +161 J K⁻¹ mol⁻¹  =  +0.161 kJ K⁻¹ mol⁻¹', { size: 19.5, fill: '#78350F', stroke: '#F5B731', sw: 3, color: '#FFE45C' });
  tr(divPill, 0, 36);

  // Correct row
  const okRow = G(unitG);
  E('rect', { x: -312, y: 78, width: 624, height: 92, rx: 14, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 3 }, okRow);
  T(okRow, -290, 114, '✓  CONVERTED TO kJ:', { size: 19, weight: 800, fill: '#56D69B' });
  T(okRow, -290, 148, '178 − (298 × 0.161) = +130 kJ mol⁻¹  (NON-SPONTANEOUS!)', { size: 18.5, weight: 800, fill: '#FFFFFF' });

  const cMech = ibchmCard(d.fg,
    '**COMBUSTION CYCLE (ARROWS DOWN):**\nΔH_r = **ΣΔH_c(Reactants) − ΣΔH_c(Products)**\n**DOUBLE-HALIDE STOICHIOMETRY [HL]:**\n1 mol **Cl−Cl** already makes **2 mol Cl(g)** — never double E(Cl−Cl)!',
    { w: 700, size: 22.5, tab: 'CYCLE & BOND FIX', tabCol: '#0E7490', stroke: IBCHM.sky, boldFill: '#FFE45C' });

  const cOrb = ibchmCard(d.fg,
    '**THERMOMETER = SURROUNDINGS!**\nWater warmed **22.0 → 32.5 °C** because heat **LEFT** the chemical system:\n**Exothermic ⇒ ΔH < 0** (negative!)',
    { w: 690, size: 24, tab: 'SYSTEM VS SURROUNDINGS', tabCol: '#6D28D9', stroke: IBCHM.violet, boldFill: '#56D69B' });

  const cPanic = ibchmCard(d.fg,
    '**STOP THE CLOCK!**\nRebuilding **R1.1–R1.4** (SL & HL) before the bell!',
    { w: 650, size: 27, tab: 'PAPER 2 EMERGENCY', tabCol: '#B91C1C', stroke: IBCHM.rose, boldFill: '#FFE45C' });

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
  d.pop(unitG, at('enthalpy1') + 0.06, end('enthalpy1') + 0.2, 785, 370);
  d.pop(cMech, at('mech1') + 0.08, end('mech1') + 0.2, 785, 365);
  d.pop(cOrb, at('orbital1') + 0.08, end('orbital1') + 0.2, 785, 365);
  d.pop(cPanic, at('aaron2') + 0.06, end('aaron2') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('siva1') && t < at('enthalpy1')) stmp.set(P(t, at('siva1') + 0.12, 0.35, linear));
    if (t >= at('enthalpy1') && t < at('mech1')) {
      const p1 = P(t, at('enthalpy1') + 0.35, 0.45, easeOut);
      badStrike.set(p1);
      op(divPill, P(t, at('enthalpy1') + 0.65, 0.35, pop));
      op(okRow, P(t, at('enthalpy1') + 1.25, 0.45, pop));
    }
  };
});
