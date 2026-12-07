/* Scene 5: R3.4 [HL] Multi-Step Organic Synthesis & Retrosynthesis Pathways.
   Animated backwards Retrosynthesis chain (propan-1-ol -> propanone),
   SHOWPIECE 1: Master Organic Synthesis Roadmap centered on Alcohol hub,
   1° Alcohol Oxidation Control (Distillation vs Reflux),
   SHOWPIECE 2: NaBH₄ vs LiAlH₄ Selectivity Matrix,
   Worked 3-Step Ethene -> Ethyl Ethanoate, Worked 2-Step Benzene -> Phenylamine (+ NaOH(aq)!),
   and 4-Check Synthesis Audit card. */
scene('synthesis', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('stage', ibchmStageBg(d.bg));
  d.add('room', ibchmRoom(d.bg));
  d.who('dr_siva'); d.who('mech'); d.who('enthalpy'); d.who('aaron'); d.who('orbital');

  // 1. Retrosynthesis Backwards Chain ('retro')
  const retG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, retG);
  T(retG, 0, -180, 'RETROSYNTHESIS: WALK BACKWARDS (⇒) FROM TARGET [HL]', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(retG, 0, -144, 'Challenge: synthesize PROPANONE from PROPAN-1-OL (move oxygen C-1 → C-2!)', { size: 16, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });

  // Four animated retrosynthetic nodes stepping LEFT-TO-RIGHT: TARGET ⇒ PRECURSORS ⇒ START!
  const rNodes = [
    [-238, 'PROPANONE', 'CH₃COCH₃', 'TARGET (TM)', '#F5B731'],
    [-78, 'PROPAN-2-OL', 'CH₃CH(OH)CH₃', '2° Alcohol', '#2DD4BF'],
    [80, 'PROPENE', 'CH₃CH=CH₂', 'Alkene', '#A78BFA'],
    [238, 'PROPAN-1-OL', 'CH₃CH₂CH₂OH', 'START', '#38BDF8'],
  ];
  const rBoxes = [];
  rNodes.forEach(([cx, name, form, sub, col], i) => {
    const ng = G(retG);
    E('rect', { x: cx - 68, y: -96, width: 136, height: 122, rx: 13, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2.8 }, ng);
    T(ng, cx, -64, name, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(ng, cx, -32, form, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(ng, cx, 4, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    if (i < 3) T(ng, cx + 80, -28, '⇒', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    rBoxes.push(ng);
  });

  // Forward reagents strip below
  E('rect', { x: -328, y: 52, width: 656, height: 142, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, retG);
  T(retG, 0, 84, 'FORWARD 3-STEP SYNTHESIS ROUTE:', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(retG, -306, 118, '1. Dehydrate propan-1-ol:  conc. H₂SO₄ (or H₃PO₄), heat ~170 °C  →  propene', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(retG, -306, 148, '2. Markovnikov hydrate propene:  steam, H₃PO₄, 300 °C, 60 atm  →  propan-2-ol', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(retG, -306, 178, '3. Oxidize propan-2-ol:  K₂Cr₂O₇ / H⁺, heat under reflux  →  propanone!', { size: 15.5, weight: 800, fill: '#FFE45C', font: FB });

  // 2. SHOWPIECE 1: Master Organic Synthesis Roadmap ('hub')
  const hubG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, hubG);
  T(hubG, 0, -182, 'MASTER IB ORGANIC SYNTHESIS ROADMAP [HL]', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const drawNode = (cx, cy, w, h, lbl, col, bg) => {
    E('rect', { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 11, fill: bg || 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.5 }, hubG);
    T(hubG, cx, cy + 6, lbl, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  };
  // Top row: Alkane, Alkene, Halogenoalkane
  drawNode(-238, -116, 130, 44, 'Alkane', '#94A3B8');
  drawNode(-44, -116, 146, 44, 'Alkene (C=C)', '#A78BFA');
  drawNode(206, -116, 174, 44, 'Halogenoalkane', '#38BDF8');

  // Middle HUB: Alcohol (glowing) + Ester
  const hubGlow = E('rect', { x: -120, y: -40, width: 220, height: 62, rx: 14, fill: 'rgba(45,212,191,0.22)', stroke: '#2DD4BF', 'stroke-width': 3.5 }, hubG);
  T(hubG, -10, -3, 'ALCOHOL (1° / 2°)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  drawNode(220, -10, 162, 50, 'Ester (RCOOR\')', '#F5B731');

  // Bottom row: Aldehyde, Carboxylic Acid, Ketone
  drawNode(-230, 96, 136, 44, 'Aldehyde', '#2DD4BF');
  drawNode(-42, 96, 176, 44, 'Carboxylic Acid', '#F06A8A');
  drawNode(162, 96, 136, 44, 'Ketone', '#38BDF8');

  // Connecting arrows
  arrow(hubG, -120, -116, -168, -116, { color: '#94A3B8', width: 2.5, head: 9 });
  arrow(hubG, 32, -116, 114, -116, { color: '#A78BFA', width: 2.8, head: 9 });
  arrow(hubG, -36, -92, -24, -42, { color: '#56D69B', width: 3, head: 9 });
  arrow(hubG, 158, -92, 74, -42, { color: '#38BDF8', width: 3, head: 9 });
  arrow(hubG, 104, -10, 134, -10, { color: '#F5B731', width: 3, head: 9 });
  arrow(hubG, -76, 24, -196, 72, { color: '#2DD4BF', width: 2.8, head: 9 });
  arrow(hubG, -24, 24, -40, 72, { color: '#F06A8A', width: 2.8, head: 9 });
  arrow(hubG, 46, 24, 138, 72, { color: '#38BDF8', width: 2.8, head: 9 });

  // Compact edge annotations cleanly offset from boxes and arrows
  T(hubG, 74, -138, 'HX (Markov.)', { size: 13, weight: 800, anchor: 'middle', fill: '#C4B5FD', font: FB });
  T(hubG, -116, -64, 'H₂O(g) / H₃PO₄', { size: 13, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(hubG, 214, -64, 'NaOH(aq) reflux', { size: 13, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(hubG, -222, 46, 'distil / NaBH₄', { size: 13, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });
  T(hubG, 26, 52, 'reflux / LiAlH₄', { size: 13, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });
  T(hubG, 212, 54, '2° Cr₂O₇²⁻ / NaBH₄', { size: 13, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Bottom warning + aromatic strip
  E('rect', { x: -328, y: 140, width: 656, height: 56, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, hubG);
  T(hubG, 0, 174, 'Alcohols = Master Hub! Avoid messy Alkane + Cl₂/UV when Alkene + HX works cleanly!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Oxidation Control: Distillation vs Reflux ('oxctrl')
  const oxG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, oxG);
  T(oxG, 0, -180, 'CONTROLLING ALCOHOL OXIDATION (K₂Cr₂O₇ / H⁺) [HL]', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const colShift = chip(oxG, 'Colour change:  ORANGE Cr₂O₇²⁻ (aq)   →   GREEN Cr³⁺ (aq)', { size: 17, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', sw: 2, color: '#FFFFFF' });
  tr(colShift, 0, -132);

  E('rect', { x: -328, y: -92, width: 318, height: 196, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, oxG);
  T(oxG, -169, -58, '1° → ALDEHYDE', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(oxG, -169, -22, 'WARM & DISTIL IMMEDIATELY', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(oxG, -169, 18, 'Aldehyde lacks H-bonding →\nmuch lower boiling point →\nescapes before further oxidation!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });

  E('rect', { x: 10, y: -92, width: 318, height: 196, rx: 14, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 2.5 }, oxG);
  T(oxG, 169, -58, '1° → CARBOXYLIC ACID', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(oxG, 169, -22, 'EXCESS OXIDANT + REFLUX', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(oxG, 169, 18, 'Vertical condenser traps vapour\nin flask until complete oxidation\nto R−COOH!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });

  E('rect', { x: -328, y: 122, width: 656, height: 72, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#A78BFA', 'stroke-width': 2 }, oxG);
  T(oxG, 0, 164, '2° Alcohol + K₂Cr₂O₇/H⁺ (reflux) → KETONE    ·    3° Alcohol → NO OXIDATION!', { size: 17, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });

  // 4. SHOWPIECE 2: NaBH4 vs LiAlH4 Selectivity Matrix ('hydrides')
  const hyG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.rose, 'stroke-width': 4 }, hyG);
  T(hyG, 0, -180, 'REDUCING AGENTS: NaBH₄  vs  LiAlH₄  [HL]', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Column headers
  T(hyG, -185, -124, 'TARGET GROUP', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(hyG, 20, -124, 'NaBH₄ (aq. EtOH)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(hyG, 224, -124, 'LiAlH₄ (dry ether)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const hRows = [
    ['Aldehyde → 1° Alcohol', true, true],
    ['Ketone → 2° Alcohol', true, true],
    ['Carboxylic acid → 1° Alcohol', false, true],
  ];
  const hIcons = [];
  hRows.forEach(([lbl, okNa, okLi], i) => {
    const y = -68 + i * 64;
    E('rect', { x: -328, y: y - 24, width: 656, height: 52, rx: 11, fill: i === 2 ? 'rgba(239,68,68,0.14)' : 'rgba(255,255,255,0.06)', stroke: i === 2 ? '#FF6B6B' : '#475569', 'stroke-width': 2 }, hyG);
    T(hyG, -308, y + 8, lbl, { size: 17.5, weight: 800, fill: '#FFFFFF', font: FB });
    const ic1 = okNa ? tick(hyG, 13) : cross(hyG, 11); tr(ic1, 20, y + 2);
    const ic2 = okLi ? tick(hyG, 13) : cross(hyG, 11); tr(ic2, 224, y + 2);
    hIcons.push(ic1, ic2);
  });

  E('rect', { x: -328, y: 102, width: 656, height: 94, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.2 }, hyG);
  T(hyG, 0, 136, 'LiAlH₄ reacts VIOLENTLY with water → MUST use DRY ETHER, then H⁺(aq) work-up!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(hyG, 0, 170, '2-Step Acid → Aldehyde:  LiAlH₄ → 1° Alcohol  →  K₂Cr₂O₇/H⁺ + distil!', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Worked 3-Step Ethene -> Ethyl Ethanoate ('esterwork')
  const estSteps = ibchmSteps(d.fg, '3-STEP: ETHENE → ETHYL ETHANOATE [HL]', [
    ['RETRO ⇒', '**Ester** ⇒ ethanoic acid + ethanol (2+2 C)'],
    ['STEP 1', 'H₂O(g), **H₃PO₄ 300 °C 60 atm** → **ethanol**'],
    ['STEP 2', 'Excess **K₂Cr₂O₇/H⁺, reflux** → **ethanoic acid**'],
    ['STEP 3', 'Combine + **conc. H₂SO₄, reflux** → **ester**!'],
  ], { w: 710, stroke: IBCHM.teal });

  // 6. Worked 2-Step Benzene -> Phenylamine ('aniline')
  const anG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, anG);
  T(anG, 0, -180, '2-STEP AROMATIC SYNTHESIS: BENZENE → PHENYLAMINE [HL]', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -146, width: 656, height: 84, rx: 13, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2.4 }, anG);
  T(anG, -306, -112, 'STEP 1 (Nitration):   Benzene (C₆H₆)   →   Nitrobenzene (C₆H₅NO₂)', { size: 18, weight: 800, fill: '#FFFFFF' });
  T(anG, -306, -78, 'Reagents & Conditions:  conc. HNO₃ + conc. H₂SO₄ at 50 °C', { size: 16, weight: 700, fill: '#E9D5FF', font: FB });

  E('rect', { x: -328, y: -44, width: 656, height: 102, rx: 13, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.4 }, anG);
  T(anG, -306, -10, 'STEP 2a (Reduction):   Nitrobenzene   →   Phenylammonium ion (C₆H₅NH₃⁺)', { size: 17.5, weight: 800, fill: '#FFE45C' });
  T(anG, -306, 22, 'Reagents & Conditions:  Sn + conc. HCl, heat under reflux', { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
  T(anG, -306, 48, 'Because phenylamine is a weak base, strong HCl protonates it to C₆H₅NH₃⁺!', { size: 15, weight: 700, fill: '#FDE68A', font: FB });

  E('rect', { x: -328, y: 76, width: 656, height: 112, rx: 13, fill: 'rgba(20,184,166,0.2)', stroke: '#56D69B', 'stroke-width': 3 }, anG);
  T(anG, -306, 112, 'STEP 2b (MANDATORY WORK-UP!):   Add NaOH(aq)!', { size: 19, weight: 800, fill: '#56D69B' });
  T(anG, -306, 146, 'C₆H₅NH₃⁺  +  OH⁻   →   C₆H₅NH₂ (free phenylamine!)  +  H₂O', { size: 18, weight: 800, fill: '#FFFFFF' });
  T(anG, -306, 174, 'NEVER stop at Sn / conc. HCl — missing NaOH(aq) drops a Paper 2 mark!', { size: 15.5, weight: 800, fill: '#FCA5A5', font: FB });

  // 7. 4-Check Synthesis Audit ('audit')
  const audSteps = ibchmSteps(d.fg, 'THE 4-CHECK IB SYNTHESIS AUDIT [HL]', [
    ['1. SPECIES', 'Name / formula of EVERY intermediate'],
    ['2. REAGENT', 'Exact formula (**K₂Cr₂O₇/H⁺**, **LiAlH₄**, **Sn/HCl**)'],
    ['3. COND.', '**Reflux / distil**, **UV**, **50 °C**, catalyst'],
    ['4. WORK-UP', '**H⁺(aq)** (LiAlH₄) · **NaOH(aq)** (Sn/HCl) · **C count**'],
  ], { w: 710, stroke: IBCHM.gold });

  d.shot(0, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hub') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('oxctrl') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('hydrides') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('esterwork') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('aniline') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('audit') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(retG, at('retro') + 0.05, end('retro') + 0.2, 780, 385);
  d.pop(hubG, at('hub') + 0.05, end('hub') + 0.2, 785, 385);
  d.pop(oxG, at('oxctrl') + 0.05, end('oxctrl') + 0.2, 780, 385);
  d.pop(hyG, at('hydrides') + 0.05, end('hydrides') + 0.2, 785, 385);
  d.pop(estSteps, at('esterwork') + 0.05, end('esterwork') + 0.2, 780, 385);
  d.pop(anG, at('aniline') + 0.05, end('aniline') + 0.2, 780, 385);
  d.pop(audSteps, at('audit') + 0.05, end('audit') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('retro') && t <= end('retro') + 0.3) {
      rBoxes.forEach((b, i) => op(b, P(t, at('retro') + 0.2 + i * 0.55, 0.4, pop)));
    }
    if (t >= at('hub') && t <= end('hub') + 0.3) {
      attr(hubGlow, 'stroke-width', (3.2 + 1.5 * wave(t, 1.3)).toFixed(2));
    }
    if (t >= at('hydrides') && t <= end('hydrides') + 0.3) {
      hIcons.forEach((ic, i) => op(ic, P(t, at('hydrides') + 0.3 + i * 0.35, 0.35, pop)));
    }
    if (t >= at('esterwork') && t <= end('esterwork') + 0.3) {
      estSteps.step(1 + (t - at('esterwork')) / 2.2);
    }
    if (t >= at('audit') && t <= end('audit') + 0.3) {
      audSteps.step(1 + (t - at('audit')) / 1.8);
    }
  };
});
