/* Scene 0: Cold open (card: False). IB Chem Lab C1: Aaron's 4-blunder R3.3-R3.4 sheet ->
   Dr Siva 0/4 Arrow Alert -> Arrow's animated Pair-to-Poor Arrow Direction Fixer (Showpiece) ->
   Delta-G's bond-enthalpy reality check -> Orbital's HL SN1/SN2 & LiAlH4 check ->
   Aaron's Paper 2 panic -> ENTROPY CENTRAL Episode 8: Pair to Poor title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBCHM.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibchmRoom(d.bg));
  d.add('title', ibchmTitle(d.bg, 'Episode 8: Pair to Poor'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  const cLoc = pill('IB Chem Lab C1 · Singapore · Reactivity 3.3–3.4 Mechanisms', { stroke: IBCHM.accent });

  const cAaron = ibchmCard(d.fg,
    '1. "Draw the curly arrow from Cδ⁺ to OH⁻"\n2. "CH₄ + Cl• → CH₃Cl + H• (hydrogen radical)"\n3. "R−F hydrolyses fastest via a 2-step SN2"\n4. "Use NaBH₄ to reduce carboxylic acids"',
    { w: 690, size: 24, tab: "AARON'S MECHANISM SHEET", tabCol: '#4F46E5', stroke: IBCHM.accent, boldFill: '#FFE45C' });

  const stmp = ibchmStamp(d.fg, '0 / 4  ARROW ALERT', '#EF4444');

  // SHOWPIECE: Bespoke animated Arrow Direction Fixer for Arrow ('mech1')
  const fixG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, fixG);
  T(fixG, 0, -168, 'CURLY-ARROW LAW: PAIR TO POOR (NEVER PLUS TO MINUS!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top box: Wrong vs Right full curly arrow
  E('rect', { x: -322, y: -142, width: 644, height: 186, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, fixG);

  // Reactant molecules inside top box
  T(fixG, -225, -44, 'HO:⁻', { size: 30, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(fixG, -225, -14, 'Lone pair (e⁻ rich)', { size: 15, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });

  T(fixG, 6, -44, 'R₃Cδ⁺', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: 58, y1: -54, x2: 138, y2: -54, stroke: '#FFFFFF', 'stroke-width': 4 }, fixG);
  T(fixG, 188, -44, 'Brδ⁻', { size: 28, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(fixG, 100, -14, 'Polar C−Br bond', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Wrong red backwards arrow (fades out / gets crossed)
  const wrongG = G(fixG);
  const wrongArc = E('path', { d: 'M-18,-74 Q-115,-130 -200,-74', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4.5, 'stroke-dasharray': '8,6' }, wrongG);
  E('polygon', { points: '-204,-70 -188,-72 -195,-84', fill: '#FF6B6B' }, wrongG);
  T(wrongG, -108, -118, '✗  PLUS TO MINUS', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Correct cyan full double-headed curly arrow (Pair to Poor)
  const goodArr1 = arrow(fixG, -192, -72, -16, -72, { color: '#2DD4BF', width: 5, bend: -52 });
  const goodArr2 = arrow(fixG, 98, -60, 180, -74, { color: '#38BDF8', width: 4.5, bend: -30 });
  const goodLbl = chip(fixG, '✓  FULL CURLY ARROW = 2 e⁻ PAIR  (Lone pair / bond → δ⁺)', { size: 15.5, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#FFFFFF' });
  tr(goodLbl, 0, 22);

  // Bottom box: Fish-hook half-arrows for 1 e- homolytic fission
  E('rect', { x: -322, y: 66, width: 644, height: 118, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, fixG);
  T(fixG, -190, 114, 'Cl — Cl', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two single-headed fish-hooks
  const fh1 = E('path', { d: 'M-194,95 Q-212,68 -230,86', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, fixG);
  E('path', { d: 'M-230,86 L-220,78', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, fixG);
  const fh2 = E('path', { d: 'M-186,95 Q-168,68 -150,86', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, fixG);
  E('path', { d: 'M-150,86 L-160,78', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, fixG);
  T(fixG, -190, 152, '→  Cl•  +  Cl•  (UV)', { size: 20, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  const fhBadge = chip(fixG, 'FISH-HOOK HALF-ARROW = 1 e⁻ RADICAL!', { size: 17.5, fill: '#9A3412', stroke: '#FDBA74', sw: 2.5, color: '#FFFFFF' });
  tr(fhBadge, 115, 125);

  const cEnth = ibchmCard(d.fg,
    '**BOND-ENTHALPY REALITY CHECK:**\n• Propagation: **CH₄ + Cl• → •CH₃ + HCl** (**−17 kJ mol⁻¹** exothermic) — NEVER **H•** (**+90 kJ mol⁻¹** endothermic)!\n• Hydrolysis rate: **R−I > R−Br > R−Cl > R−F**\n  Weak **C−I (228)** breaks fastest vs strong **C−F (492 kJ mol⁻¹)**!',
    { w: 695, size: 22.5, tab: 'BOND ENTHALPY CHECK', tabCol: '#C2410C', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const cOrb = ibchmCard(d.fg,
    '**HL MECHANISM & REDUCTION CHECK:**\n• **SN2 (1° RX)**: **1 concerted step**, 2 molecules, **Walden inversion**!\n• **SN1 (3° RX)**: **2 steps** via planar **sp² R₃C⁺**, **racemic 50:50**!\n• **NaBH₄** reduces aldehydes/ketones ONLY — acids need **LiAlH₄ in dry ether**!',
    { w: 695, size: 22.5, tab: 'HL MECHANISM CHECK', tabCol: '#6D28D9', stroke: IBCHM.violet, boldFill: '#56D69B' });

  const cPanic = ibchmCard(d.fg,
    '**PAPER 2 MOCK EMERGENCY!**\nRebuilding **Reactivity 3.3–3.4 (SL & HL)** from free radicals to retrosynthesis!',
    { w: 660, size: 25, tab: 'STOP THE TAPE', tabCol: '#B91C1C', stroke: IBCHM.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('aaron1') - 0.05, { set: 'room', cast: { aaron: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('siva1') - 0.05, { set: 'room', cast: { dr_siva: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, aaron: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('mech1') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('enthalpy1') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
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
  d.lower('mech', at('mech1') + 0.1, 2.7);
  d.lower('enthalpy', at('enthalpy1') + 0.1, 2.7);
  d.lower('orbital', at('orbital1') + 0.1, 2.7);
  d.shake(at('siva1') + 0.12, 9);
  d.shake(at('mech1') + 0.3, 5);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cAaron, at('aaron1') + 0.08, end('aaron1') + 0.2, 775, 360);
  d.pop(stmp, at('siva1') + 0.12, end('siva1') + 0.25, 615, 290);
  d.pop(fixG, at('mech1') + 0.06, end('mech1') + 0.2, 785, 380);
  d.pop(cEnth, at('enthalpy1') + 0.08, end('enthalpy1') + 0.2, 785, 375);
  d.pop(cOrb, at('orbital1') + 0.08, end('orbital1') + 0.2, 785, 375);
  d.pop(cPanic, at('aaron2') + 0.06, end('aaron2') + 0.2, 775, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('siva1') && t < at('mech1')) stmp.set(P(t, at('siva1') + 0.12, 0.35, linear));
    if (t >= at('mech1') && t < at('enthalpy1')) {
      const pFlip = P(t, at('mech1') + 0.7, 0.7, easeOut);
      op(wrongG, 1 - 0.8 * pFlip);
      goodArr1.set(P(t, at('mech1') + 0.9, 0.7, easeOut));
      goodArr2.set(P(t, at('mech1') + 1.35, 0.6, easeOut));
      op(goodLbl, P(t, at('mech1') + 1.5, 0.35, pop));
      op(fh1, 0.6 + 0.4 * wave(t, 1.2));
      op(fh2, 0.6 + 0.4 * wave(t, 1.2, 0.5));
    }
  };
});
