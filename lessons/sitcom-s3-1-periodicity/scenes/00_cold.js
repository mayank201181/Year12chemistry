/* Scene 0: Cold open (card: False). IB Chem Lab C1: Aaron's 4-trap S3.1 sheet ->
   Dr Siva 0/4 IB Mark Alert -> Orbital's animated VIP Velvet Rope Gate (Cu²⁺ 3d⁹ IN, Zn²⁺ 3d¹⁰ OUT!) ->
   Delta-G's insoluble oxides & transmit-not-emit card -> Arrow's bidentate en & +6 notation card ->
   Aaron's Paper 2 panic -> ENTROPY CENTRAL Episode 3: Zinc Is Not Invited title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBCHM.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibchmRoom(d.bg));
  d.add('title', ibchmTitle(d.bg, 'Episode 3: Zinc Is Not Invited'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  const cLoc = pill('IB Chem Lab C1 · Singapore · Structure 3.1 Periodicity', { stroke: IBCHM.accent });

  const cAaron = ibchmCard(d.fg,
    '1. "Chlorine is larger than sodium"\n2. "Al₂O₃ leaves water at pH 7 → neutral"\n3. "Zinc is a transition metal (d-block!)"\n4. "Blue Cu²⁺(aq) emits blue light"',
    { w: 690, size: 24, tab: "AARON'S PERIODICITY SHEET", tabCol: '#4F46E5', stroke: IBCHM.accent, boldFill: '#FFE45C' });

  const stmp = ibchmStamp(d.fg, '0 / 4  IB MARK ALERT', '#EF4444');

  // Bespoke animated VIP Velvet Rope Gate for Orbital ('orbital1')
  const vipG = G(d.fg);
  E('rect', { x: -345, y: -205, width: 690, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, vipG);
  T(vipG, 0, -158, 'TRANSITION-METAL VIP CLUB — INCOMPLETE d ONLY!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.5 });

  // Top strip: Cl vs Na shrinking check
  E('rect', { x: -315, y: -132, width: 630, height: 64, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, vipG);
  E('circle', { cx: -248, cy: -100, r: 22, fill: '#2DD4BF', stroke: '#FFFFFF', 'stroke-width': 2 }, vipG);
  T(vipG, -248, -94, 'Na', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(vipG, -184, -93, '160 pm  →', { size: 20, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  E('circle', { cx: -102, cy: -100, r: 15, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2 }, vipG);
  T(vipG, -102, -95, 'Cl', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(vipG, 108, -93, '100 pm  (same n=3 shell, Z_eff ↑!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Velvet rope posts & sagging red rope
  E('rect', { x: -16, y: -44, width: 16, height: 155, rx: 4, fill: '#F5B731', stroke: '#92400E', 'stroke-width': 2 }, vipG);
  E('circle', { cx: -8, cy: -48, r: 12, fill: '#FFE45C', stroke: '#92400E', 'stroke-width': 2 }, vipG);
  E('path', { d: 'M-8,-20 Q145,25 298,-20', fill: 'none', stroke: '#EF4444', 'stroke-width': 9, 'stroke-linecap': 'round' }, vipG);
  E('rect', { x: 290, y: -44, width: 16, height: 155, rx: 4, fill: '#F5B731', stroke: '#92400E', 'stroke-width': 2 }, vipG);
  E('circle', { cx: 298, cy: -48, r: 12, fill: '#FFE45C', stroke: '#92400E', 'stroke-width': 2 }, vipG);

  // Left: Cu²⁺ admitted
  const cuVip = G(vipG);
  E('rect', { x: -308, y: -44, width: 266, height: 152, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, cuVip);
  T(cuVip, -175, -8, 'Cu²⁺  ([Ar] 3d⁹)', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cuVip, -175, 28, 'Incomplete d sublevel', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const cuBadge = chip(cuVip, '✓ VIP ADMITTED', { size: 18, fill: '#15803D', stroke: '#86EFAC', sw: 2, color: '#FFFFFF' });
  tr(cuBadge, -175, 74);

  // Right: Zn²⁺ bounced off rope
  const znBounce = G(vipG);
  E('rect', { x: 24, y: 12, width: 256, height: 112, rx: 14, fill: 'rgba(127,29,29,0.65)', stroke: '#FF6B6B', 'stroke-width': 3 }, znBounce);
  T(znBounce, 152, 48, 'Zn & Zn²⁺  (3d¹⁰)', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(znBounce, 152, 80, 'FULL d — NO ENTRY!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(znBounce, 152, 108, 'Not a transition element!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  T(vipG, 0, 174, 'IB Rule: Must have an INCOMPLETE d sublevel (d¹–d⁹) in atom or cation!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });

  const cEnth = ibchmCard(d.fg,
    '**OXIDES & COLOUR REALITY CHECK:**\n• **Al₂O₃** = **amphoteric** · **SiO₂** = **acidic** (just insoluble!)\n• Blue **Cu²⁺(aq)** **ABSORBS** orange light and **TRANSMITS**\n  complementary blue — **NEVER** write "emits"!',
    { w: 695, size: 23.5, tab: 'OXIDE & COLOUR CHECK', tabCol: '#C2410C', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const cMech = ibchmCard(d.fg,
    '**LIGAND & SIGN RULES:**\n• **[Co(en)₃]³⁺** has **CN = 3 × 2 = 6** (**en** is bidentate!)\n• Oxidation states put sign **BEFORE** digit: **+6**, never 6+!\n  (6+ / 2+ are **ionic charges** only!)',
    { w: 695, size: 23.5, tab: 'CN & NOTATION', tabCol: '#0E7490', stroke: IBCHM.sky, boldFill: '#56D69B' });

  const cPanic = ibchmCard(d.fg,
    '**PAPER 2 MOCK EMERGENCY!**\nRebuilding **Structure 3.1 (SL & HL)** from Z_eff to crystal-field colour!',
    { w: 660, size: 26, tab: 'STOP THE TAPE', tabCol: '#B91C1C', stroke: IBCHM.rose, boldFill: '#FFE45C' });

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
  d.shake(at('orbital1') + 0.35, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cAaron, at('aaron1') + 0.08, end('aaron1') + 0.2, 775, 360);
  d.pop(stmp, at('siva1') + 0.12, end('siva1') + 0.25, 615, 290);
  d.pop(vipG, at('orbital1') + 0.06, end('orbital1') + 0.2, 785, 375);
  d.pop(cEnth, at('enthalpy1') + 0.08, end('enthalpy1') + 0.2, 785, 370);
  d.pop(cMech, at('mech1') + 0.08, end('mech1') + 0.2, 785, 370);
  d.pop(cPanic, at('aaron2') + 0.06, end('aaron2') + 0.2, 775, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('siva1') && t < at('orbital1')) stmp.set(P(t, at('siva1') + 0.12, 0.35, linear));
    if (t >= at('orbital1') && t < at('enthalpy1')) {
      const b = Math.sin(clamp((t - at('orbital1') - 0.6) * 5, 0, Math.PI)) * 22;
      tr(znBounce, 0, b);
    } else {
      tr(znBounce, 0, 0);
    }
  };
});
