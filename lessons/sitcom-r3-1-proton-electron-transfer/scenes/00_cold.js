/* Scene 0: Cold open (card: False). IB Chem Lab C1: Aaron's 4-trap R3.1-R3.2 sheet ->
   Dr Siva 0/4 IB Mark Alert -> Delta-G's animated Intensive E-Nought Lock (strikes +1.60 V,
   locks +0.80 V, confirms 50 C pure water neutral) -> Arrow's AN OX RED CAT + PANIC + Ions Only ->
   Orbital's Equal-Volume Neutralisation Flasks -> Aaron's emergency ->
   ENTROPY CENTRAL Episode 7: An Ox, Red Cat title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBCHM.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibchmRoom(d.bg));
  d.add('title', ibchmTitle(d.bg, 'Episode 7: An Ox, Red Cat'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  const cLoc = pill('IB Chem Lab C1 · Singapore · IB DP Chemistry 2025', { stroke: IBCHM.accent });

  const cAaron = ibchmCard(d.fg,
    '1. "Pure water at 50 °C (pH 6.63) is acidic!"\n2. "Weak CH₃COOH needs less NaOH than HCl!"\n3. "Electrons swim through the salt bridge!"\n4. "2Ag⁺ + 2e⁻ → 2Ag doubles E⊖ to +1.60 V!"',
    { w: 690, size: 23.5, tab: "AARON'S R3.1–R3.2 SHEET", tabCol: '#4F46E5', stroke: IBCHM.accent, boldFill: '#FFE45C' });

  const stmp = ibchmStamp(d.fg, '0 / 4  IB MARK ALERT', '#EF4444');

  // Showpiece preview: Intensive E-Nought Lock + Hot Water Neutrality ('enthalpy1')
  const intG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, intG);
  T(intG, 0, -162, 'HL ELECTROCHEMISTRY RULE — E⊖ IS INTENSIVE!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(intG, 0, -124, 'Doubling  Ag⁺(aq) + e⁻ ⇌ Ag(s)   →   2Ag⁺ + 2e⁻ ⇌ 2Ag', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const badRow = G(intG);
  E('rect', { x: -315, y: -96, width: 630, height: 82, rx: 14, fill: 'rgba(127,29,29,0.55)', stroke: '#EF4444', 'stroke-width': 3 }, badRow);
  T(badRow, -292, -64, '✗  DOUBLED VOLTAGE (WRONG!):', { size: 18.5, weight: 800, fill: '#FCA5A5' });
  T(badRow, -292, -32, 'E⊖ = 2 × (+0.80 V)  =  +1.60 V   (FORBIDDEN!)', { size: 21, weight: 800, fill: '#FFFFFF' });
  const badStrike = strike(badRow, -296, -39, 296, '#EF4444');

  const lockPill = chip(intG, 'E⊖ = −ΔG⊖ / nF  (J C⁻¹)   →   LOCKED AT +0.80 V!', { size: 19.5, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(lockPill, 0, 22);

  const watRow = G(intG);
  E('rect', { x: -315, y: 66, width: 630, height: 108, rx: 14, fill: 'rgba(30,58,138,0.45)', stroke: '#38BDF8', 'stroke-width': 3 }, watRow);
  T(watRow, -292, 102, '✓  SL NEUTRALITY RULE (50 °C PURE WATER):', { size: 18.5, weight: 800, fill: '#7DD3FC' });
  T(watRow, -292, 134, 'pH = 6.63  is STRICTLY NEUTRAL because  [H⁺] = [OH⁻]!', { size: 20, weight: 800, fill: '#FFFFFF' });
  T(watRow, -292, 160, 'Endothermic autoionization raises both ions equally.', { size: 16.5, weight: 700, fill: '#CBD5E1', font: FB });

  // Arrow confessional: AN OX RED CAT + PANIC + Ions Only ('mech1')
  const cMech = ibchmCard(d.fg,
    '**AN OX · RED CAT** holds in **EVERY** cell!\n• Voltaic: Anode **(−)**, Cathode **(+)**\n• Electrolytic (**PANIC**): **Positive Anode**, **Negative Cathode**\n• Salt bridge carries **IONS ONLY** — electrons NEVER swim!',
    { w: 700, size: 22.5, tab: 'CELL POLARITY & SALT BRIDGE', tabCol: '#0E7490', stroke: IBCHM.sky, boldFill: '#FFE45C' });

  // Orbital confessional: Equal NaOH flasks ('orbital1')
  const flkG = G(d.fg);
  E('rect', { x: -350, y: -200, width: 700, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, flkG);
  T(flkG, 0, -154, 'STRONG vs WEAK ACID — EQUAL MOLES, SAME NaOH!', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const f1 = flask(flkG, 0.78, { level: 0.55, liquid: '#F43F5E' }); tr(f1, -185, 2);
  const f2 = flask(flkG, 0.78, { level: 0.55, liquid: '#F59E0B' }); tr(f2, 185, 2);
  T(flkG, -185, -104, '25.0 cm³ 0.100 M HCl', { size: 19, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(flkG, -185, 106, 'pH 1.00 · Strong', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(flkG, 185, -104, '25.0 cm³ 0.100 M CH₃COOH', { size: 19, weight: 800, anchor: 'middle', fill: '#FCD34D' });
  T(flkG, 185, 106, 'pH 2.88 · Weak', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const eqMid = chip(flkG, 'BOTH NEED\n25.0 cm³ NaOH!', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF', h: 74, w: 192 });
  tr(eqMid, 0, 2);
  T(flkG, 0, 162, 'OH⁻ removes H⁺ → Le Chatelier pulls HA ⇌ H⁺ + A⁻ to 100%!', { size: 18.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const cPanic = ibchmCard(d.fg,
    '**STOP THE CLOCK!**\nRebuilding **R3.1 Proton Transfer** & **R3.2 Electron Transfer** (SL & HL)!',
    { w: 670, size: 25.5, tab: 'PAPER 2 EMERGENCY', tabCol: '#B91C1C', stroke: IBCHM.rose, boldFill: '#FFE45C' });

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
  d.pop(intG, at('enthalpy1') + 0.06, end('enthalpy1') + 0.2, 785, 375);
  d.pop(cMech, at('mech1') + 0.08, end('mech1') + 0.2, 785, 365);
  d.pop(flkG, at('orbital1') + 0.08, end('orbital1') + 0.2, 785, 375);
  d.pop(cPanic, at('aaron2') + 0.06, end('aaron2') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('siva1') && t < at('enthalpy1')) stmp.set(P(t, at('siva1') + 0.12, 0.35, linear));
    if (t >= at('enthalpy1') && t < at('mech1')) {
      badStrike.set(P(t, at('enthalpy1') + 0.35, 0.45, easeOut));
      op(lockPill, P(t, at('enthalpy1') + 0.75, 0.35, pop));
      op(watRow, P(t, at('enthalpy1') + 1.5, 0.45, pop));
    }
    if (t >= at('orbital1') && t < at('aaron2')) {
      op(eqMid, P(t, at('orbital1') + 0.65, 0.4, pop));
    }
  };
});
