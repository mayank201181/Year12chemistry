/* Scene 0: Cold open (card: False). IB Chem Lab C1: Aaron's 4-trap S3.2 sheet ->
   Dr Siva 0/4 IB Mark Alert -> Arrow's animated Ester Slicer & 1° Amine Check (Showpiece) ->
   Orbital's IHD O-invisible & HL stereochemistry card -> Delta-G's HL ¹H NMR n+1 & 4.1 ppm card ->
   Aaron's Paper 2 panic -> ENTROPY CENTRAL Episode 4: Wrong Side of the Ester title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBCHM.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibchmRoom(d.bg));
  d.add('title', ibchmTitle(d.bg, 'Episode 4: Wrong Side of the Ester'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  const cLoc = pill('IB Chem Lab C1 · Singapore · Structure 3.2 Organic Analysis', { stroke: IBCHM.accent });

  const cAaron = ibchmCard(d.fg,
    '1. "CH₃CH₂COOCH₃ is propyl ethanoate"\n2. "(CH₃)₃C−NH₂ is a tertiary (3°) amine"\n3. "Subtract oxygen in the IHD formula"\n4. "A −CH₂− group always splits into a triplet"',
    { w: 690, size: 24, tab: "AARON'S ORGANIC SHEET", tabCol: '#4F46E5', stroke: IBCHM.accent, boldFill: '#FFE45C' });

  const stmp = ibchmStamp(d.fg, '0 / 4  IB MARK ALERT', '#EF4444');

  // SHOWPIECE: Bespoke animated Ester Slicer & 1° Amine Check for Arrow ('mech1')
  const sliceG = G(d.fg);
  E('rect', { x: -348, y: -205, width: 696, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, sliceG);
  T(sliceG, 0, -162, 'ESTER SLICER & AMINE DEGREE CHECK', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.5 });

  // Top box: Ester CH₃CH₂C(=O) | O−CH₃
  E('rect', { x: -318, y: -136, width: 636, height: 162, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, sliceG);
  // Left (Acid) half
  const acidBox = G(sliceG);
  E('rect', { x: -298, y: -116, width: 324, height: 122, rx: 12, fill: 'rgba(167,139,250,0.22)', stroke: '#A78BFA', 'stroke-width': 2.5 }, acidBox);
  T(acidBox, -136, -74, 'CH₃CH₂−C(=O)−', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(acidBox, -136, -38, '3 C acid half (incl. C=O)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });
  T(acidBox, -136, -8, '2nd: PROPANOATE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right (Alcohol) half
  const alcBox = G(sliceG);
  E('rect', { x: 52, y: -116, width: 248, height: 122, rx: 12, fill: 'rgba(20,184,166,0.24)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, alcBox);
  T(alcBox, 176, -74, '−O−CH₃', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(alcBox, 176, -38, '1 C alcohol half on −O−', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });
  T(alcBox, 176, -8, '1st: METHYL', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Animated laser cut line at x = 39
  const shearLine = E('line', { x1: 39, y1: -130, x2: 39, y2: 20, stroke: '#FF6B6B', 'stroke-width': 5, 'stroke-dasharray': '10,6', 'stroke-linecap': 'round' }, sliceG);
  const resChip = chip(sliceG, '✓  METHYL PROPANOATE  (Alkyl first, Alkanoate second!)', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(resChip, 0, 56);

  // Bottom box: (CH₃)₃C−NH₂ is 1° primary amine
  E('rect', { x: -318, y: 94, width: 636, height: 86, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, sliceG);
  T(sliceG, -172, 134, '(CH₃)₃C — NH₂', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sliceG, -172, 162, 'Count C directly on N!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const amBadge = chip(sliceG, '1 C on N  →  1° PRIMARY AMINE!', { size: 19, fill: '#9A3412', stroke: '#FDBA74', sw: 2.5, color: '#FFFFFF' });
  tr(amBadge, 145, 137);

  const cOrb = ibchmCard(d.fg,
    '**IHD & HL STEREO REALITY CHECK:**\n• **IHD = (2C + 2 + N − H − X) / 2** — divalent **O is invisible**!\n• **[HL]** **cis** does **NOT** automatically mean **(Z)**!\n• Mirror-image **enantiomers**: **(+)-carvone** (caraway) vs **(−)-carvone** (spearmint)!',
    { w: 695, size: 23, tab: 'IHD & STEREO CHECK', tabCol: '#6D28D9', stroke: IBCHM.violet, boldFill: '#FFE45C' });

  const cEnth = ibchmCard(d.fg,
    '**HL ¹H NMR REALITY CHECK:**\n• **n + 1** counts non-equivalent H on **ADJACENT** carbons, NEVER the same C!\n• In **CH₃COO−CH₂CH₃**, the **−O−CH₂−** group has **n = 3** neighbours:\n  → **4.1 ppm QUARTET** solves the ester swap in 3 seconds!',
    { w: 695, size: 23, tab: '¹H NMR CHECK', tabCol: '#C2410C', stroke: IBCHM.gold, boldFill: '#56D69B' });

  const cPanic = ibchmCard(d.fg,
    '**PAPER 2 MOCK EMERGENCY!**\nRebuilding **Structure 3.2 (SL & HL)** from IUPAC naming to ¹H NMR!',
    { w: 660, size: 26, tab: 'STOP THE TAPE', tabCol: '#B91C1C', stroke: IBCHM.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('aaron1') - 0.05, { set: 'room', cast: { aaron: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('siva1') - 0.05, { set: 'room', cast: { dr_siva: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, aaron: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('mech1') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('orbital1') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('enthalpy1') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 430, s: 1.0, mood: 'happy' } } })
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
  d.lower('orbital', at('orbital1') + 0.1, 2.7);
  d.lower('enthalpy', at('enthalpy1') + 0.1, 2.7);
  d.shake(at('siva1') + 0.12, 9);
  d.shake(at('mech1') + 0.3, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cAaron, at('aaron1') + 0.08, end('aaron1') + 0.2, 775, 360);
  d.pop(stmp, at('siva1') + 0.12, end('siva1') + 0.25, 615, 290);
  d.pop(sliceG, at('mech1') + 0.06, end('mech1') + 0.2, 785, 375);
  d.pop(cOrb, at('orbital1') + 0.08, end('orbital1') + 0.2, 785, 370);
  d.pop(cEnth, at('enthalpy1') + 0.08, end('enthalpy1') + 0.2, 785, 370);
  d.pop(cPanic, at('aaron2') + 0.06, end('aaron2') + 0.2, 775, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('siva1') && t < at('mech1')) stmp.set(P(t, at('siva1') + 0.12, 0.35, linear));
    if (t >= at('mech1') && t < at('orbital1')) {
      const pCut = P(t, at('mech1') + 0.35, 0.6, easeOut);
      attr(shearLine, 'y2', lerp(-130, 20, pCut));
      tr(acidBox, -10 * pCut, 0);
      tr(alcBox, 10 * pCut, 0);
      op(resChip, P(t, at('mech1') + 0.9, 0.35, pop));
    }
  };
});
