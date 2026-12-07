/* Scene 2: R3.4 Heterolytic Fission, Nucleophiles, Electrophiles & Core Reactions (SL + HL Lewis).
   2-Carbon reactivity trio, SHOWPIECE 1: Pair-to-Poor Curly-Arrow Mastery,
   Nucleophile vs Electrophile + HL Lewis acid/base classification board,
   Core SL Reaction 1 (Nucleophilic Substitution of R-X),
   SHOWPIECE 2: Animated Induced-Dipole Electrophilic Addition of Br2 to Ethene,
   5-reaction Alkene Addition Toolkit, and Acid-Catalyst / Conditions Flash-Check. */
scene('nucleo', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('stage', ibchmStageBg(d.bg));
  d.add('room', ibchmRoom(d.bg));
  d.who('dr_siva'); d.who('mech'); d.who('orbital'); d.who('aaron');

  // 1. 2-Carbon Reactivity Trio ('targets')
  const triG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, triG);
  T(triG, 0, -172, 'SAME TWO CARBONS — THREE COMPLETELY DIFFERENT TARGETS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const drawMolCol = (cx, title, form, feat, target, col) => {
    E('rect', { x: cx - 104, y: -138, width: 208, height: 298, rx: 15, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, triG);
    T(triG, cx, -104, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(triG, cx, -58, form, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(triG, cx, -10, feat, { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 23 });
    E('rect', { x: cx - 90, y: 84, width: 180, height: 56, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: col, 'stroke-width': 2 }, triG);
    T(triG, cx, 118, target, { size: 15.5, weight: 800, anchor: 'middle', fill: col, font: FB });
  };
  drawMolCol(-222, 'ETHANE', 'CH₃−CH₃', 'Non-polar σ\nbonds only\n(no target)', 'IGNORES IONS', '#94A3B8');
  drawMolCol(0, 'ETHENE', 'CH₂=CH₂', 'Exposed e⁻-rich\nπ cloud above\n& below plane', 'ELECTROPHILES', '#A78BFA');
  drawMolCol(222, 'BROMOETHANE', 'CH₃CH₂−Br', 'Polar Cδ⁺−Brδ⁻\ne⁻-deficient\ncarbon atom', 'NUCLEOPHILES', '#2DD4BF');

  T(triG, 0, 190, 'Spot electron-rich vs electron-poor sites and organic chemistry becomes predictable!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // 2. SHOWPIECE 1: Curly-Arrow Law — Pair to Poor ('arrows')
  const arrG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, arrG);
  T(arrG, 0, -180, 'CURLY-ARROW MASTER RULES  ("PAIR TO POOR")', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -148, width: 312, height: 220, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: '#56D69B', 'stroke-width': 2.8 }, arrG);
  T(arrG, -170, -114, 'ARROW TAIL (START)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(arrG, -170, -76, '• Lone pair  (:OH⁻, :NH₃)\n• Negative charge\n• Covalent bond\n  (π bond or breaking σ)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });

  E('rect', { x: 14, y: -148, width: 312, height: 220, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.8 }, arrG);
  T(arrG, 170, -114, 'ARROW HEAD (END)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(arrG, 170, -76, '• Electron-poor atom\n  (δ⁺ or full + charge)\n• Or space between two\n  atoms forming a bond', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });

  const bridgeArr = arrow(arrG, -34, -44, 34, -44, { color: '#FFE45C', width: 6, bend: -26 });

  E('rect', { x: -326, y: 92, width: 652, height: 102, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, arrG);
  T(arrG, 0, 130, '✗  NEVER start a curly arrow from a + or δ⁺ charge!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(arrG, 0, 168, '✓  CHARGE CONSERVATION: net charge on left MUST equal net charge on right!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Nucleophiles vs Electrophiles + HL Lewis Acids/Bases ('classify')
  const clsG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, clsG);
  T(clsG, 0, -180, 'NUCLEOPHILES vs ELECTROPHILES  (+ [HL] LEWIS LINK)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -152, width: 318, height: 222, rx: 14, fill: 'rgba(20,184,166,0.15)', stroke: '#2DD4BF', 'stroke-width': 2.6 }, clsG);
  T(clsG, -169, -118, 'NUCLEOPHILE', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(clsG, -169, -88, '"Nucleus-loving" · e⁻-pair DONOR', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CCFBF1', font: FB });
  T(clsG, -169, -56, '[HL] LEWIS BASE', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(clsG, -169, -20, 'OH⁻, CN⁻, NH₃, H₂O,\nCl⁻, Br⁻, I⁻, RO⁻\nAttacks polar R−X / C=O', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 25 });

  E('rect', { x: 10, y: -152, width: 318, height: 222, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2.6 }, clsG);
  T(clsG, 169, -118, 'ELECTROPHILE', { size: 20, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(clsG, 169, -88, '"Electron-loving" · e⁻-pair ACCEPTOR', { size: 15.5, weight: 800, anchor: 'middle', fill: '#EDE9FE', font: FB });
  T(clsG, 169, -56, '[HL] LEWIS ACID', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(clsG, 169, -20, 'H⁺, Hδ⁺, Brδ⁺, NO₂⁺, R₃C⁺,\nBF₃, AlCl₃, Fe³⁺ / Cu²⁺ ions\nAttacks alkene π / benzene', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 25 });

  // Worked classification strip
  E('rect', { x: -328, y: 86, width: 656, height: 110, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.2 }, clsG);
  T(clsG, 0, 118, 'WORKED CLASSIFICATION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(clsG, 0, 150, 'NH₃ & CN⁻ → Nucleophiles (lone pair)   ·   •CH₂CH₃ → Free radical', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(clsG, 0, 178, 'NO₂⁺ & BF₃ (6 valence e⁻, empty 2p orbital!) → Electrophiles (Lewis acids)', { size: 16, weight: 800, anchor: 'middle', fill: '#C4B5FD', font: FB });

  // 4. Core Reaction 1: Nucleophilic Substitution ('nucsub')
  const subG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, subG);
  T(subG, 0, -172, 'CORE SL REACTION 1: NUCLEOPHILIC SUBSTITUTION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(subG, 0, -138, 'R−X  +  OH⁻(aq)   —(warm NaOH(aq) / KOH(aq), reflux)→   R−OH  +  X⁻', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Mechanism stage inside box
  E('rect', { x: -326, y: -114, width: 652, height: 208, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, subG);
  T(subG, -252, -4, 'HO:⁻', { size: 28, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(subG, -252, 30, 'Nucleophile', { size: 15, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });
  T(subG, -88, -4, 'CH₃CH₂δ⁺', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -28, y1: -14, x2: 32, y2: -14, stroke: '#FFFFFF', 'stroke-width': 4 }, subG);
  T(subG, 64, -4, 'Brδ⁻', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const subA1 = arrow(subG, -220, -28, -96, -30, { color: '#2DD4BF', width: 4.8, bend: -52 });
  const subA2 = arrow(subG, 2, -20, 62, -34, { color: '#38BDF8', width: 4.5, bend: -32 });
  T(subG, 122, -4, '→', { size: 30, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const subProd = T(subG, 232, -4, 'CH₃CH₂OH\n+  :Br⁻', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 32 });

  E('rect', { x: -326, y: 112, width: 652, height: 74, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, subG);
  T(subG, 0, 146, 'Paper 2 Checklist:  draw lone pair (:OH⁻), dipoles (Cδ⁺−Brδ⁻), and BOTH curly arrows!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(subG, 0, 174, 'CH₃CH₂Br + NaOH(aq) → CH₃CH₂OH + NaBr   (warm, reflux)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 5. SHOWPIECE 2: Induced-Dipole Electrophilic Addition of Br2 to Ethene ('addmech')
  const addG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, addG);
  T(addG, 0, -180, 'CORE SL REACTION 2: ELECTROPHILIC ADDITION (Br₂ + ETHENE)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Step 1 panel: Induced dipole & pi attack
  E('rect', { x: -328, y: -152, width: 320, height: 226, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, addG);
  T(addG, -168, -120, 'STEP 1: INDUCED DIPOLE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Ethene C=C
  T(addG, -238, -56, 'H₂C', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -206, y1: -68, x2: -136, y2: -68, stroke: '#A78BFA', 'stroke-width': 5 }, addG);
  E('line', { x1: -206, y1: -58, x2: -136, y2: -58, stroke: '#FFFFFF', 'stroke-width': 4 }, addG);
  T(addG, -104, -56, 'CH₂', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Approaching Br-Br vertically underneath
  const brMol = G(addG);
  T(brMol, -170, 0, 'Brδ⁺', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -170, y1: 10, x2: -170, y2: 34, stroke: '#FFFFFF', 'stroke-width': 3.5 }, brMol);
  T(brMol, -170, 58, 'Brδ⁻', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const addA1 = arrow(addG, -170, -54, -170, -18, { color: '#A78BFA', width: 4.5, bend: -28 });
  const addA2 = arrow(addG, -164, 22, -148, 50, { color: '#38BDF8', width: 3.8, bend: -18 });

  // Step 2 panel: Carbocation + :Br- -> 1,2-dibromoethane
  E('rect', { x: 8, y: -152, width: 320, height: 226, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, addG);
  T(addG, 168, -120, 'STEP 2: CARBOCATION CAPTURE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(addG, 168, -62, 'BrCH₂ − C⁺H₂', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(addG, 168, -2, ':Br⁻', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const addA3 = arrow(addG, 190, -12, 206, -48, { color: '#38BDF8', width: 4.2, bend: 24 });
  const addProd = chip(addG, '→  CH₂BrCH₂Br  (1,2-dibromo)', { size: 15.5, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#FFFFFF' });
  tr(addProd, 168, 48);

  // Bottom thermodynamics strip
  E('rect', { x: -328, y: 92, width: 656, height: 100, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.2 }, addG);
  T(addG, 0, 128, '100% ATOM ECONOMY  (Single saturated product!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(addG, 0, 164, 'Breaks weaker π (~266 kJ mol⁻¹) → forms TWO strong C−Br σ (570 kJ mol⁻¹)!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 6. Five SL Alkene Addition Toolkit ('alkrxns')
  const kitG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, kitG);
  T(kitG, 0, -180, 'FIVE CORE SL ALKENE ADDITION REACTIONS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const alkRows = [
    ['1. Halogenation', '+ Br₂ (dark, r.t.)', 'CH₂BrCH₂Br (orange → colourless)', '#F59E0B'],
    ['2. Hydrohalogenation', '+ HBr (r.t.)', 'CH₃CH₂Br (bromoethane)', '#38BDF8'],
    ['3. Hydrogenation', '+ H₂ · Ni, 150 °C', 'CH₃CH₃ (hardens oils → margarine)', '#56D69B'],
    ['4. Hydration', '+ H₂O(g) · H₃PO₄, 300 °C, 60 atm', 'CH₃CH₂OH (ethanol)', '#A78BFA'],
    ['5. Polymerization', 'n CH₂=CH₂', '−(CH₂−CH₂)ₙ− (poly(ethene))', '#F06A8A'],
  ];
  alkRows.forEach(([name, cond, prod, col], i) => {
    const y = -124 + i * 68;
    E('rect', { x: -328, y: y - 22, width: 656, height: 56, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, kitG);
    T(kitG, -310, y + 10, name, { size: 16.5, weight: 800, fill: col });
    T(kitG, -134, y + 10, cond, { size: 14.5, weight: 800, fill: '#FFFFFF', font: FB });
    T(kitG, 314, y + 10, prod, { size: 14.5, weight: 700, anchor: 'end', fill: '#FFE45C', font: FB });
  });

  // 7. Conditions & Acid Catalyst Flash-Check ('condcheck')
  const cCond = ibchmCard(d.fg,
    '**EXAMINER CONDITION FLASH-CHECK:**\n• Always pair reactions with exact conditions (**Ni 150 °C**; **H₃PO₄ 300 °C 60 atm**; **warm NaOH(aq) reflux**).\n• Why won\'t pure **H₂O** add rapidly to ethene alone?\n  Both **H₂O** (lone pairs) and **C=C** (π bond) are **electron-rich** — you MUST add an **acid catalyst (H⁺)** to protonate the π bond first!',
    { w: 700, size: 22, tab: 'THINK DEEPER · H⁺ CATALYST', tabCol: '#0F766E', stroke: IBCHM.teal, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('arrows') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('classify') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('nucsub') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('addmech') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('alkrxns') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('condcheck') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(triG, at('targets') + 0.05, end('targets') + 0.2, 780, 385);
  d.pop(arrG, at('arrows') + 0.05, end('arrows') + 0.2, 785, 385);
  d.pop(clsG, at('classify') + 0.05, end('classify') + 0.2, 780, 385);
  d.pop(subG, at('nucsub') + 0.05, end('nucsub') + 0.2, 780, 385);
  d.pop(addG, at('addmech') + 0.05, end('addmech') + 0.2, 780, 385);
  d.pop(kitG, at('alkrxns') + 0.05, end('alkrxns') + 0.2, 780, 385);
  d.pop(cCond, at('condcheck') + 0.05, end('condcheck') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('arrows') && t <= end('arrows') + 0.3) {
      bridgeArr.set(P(t, at('arrows') + 0.4, 0.9, easeOut));
    }
    if (t >= at('nucsub') && t <= end('nucsub') + 0.3) {
      subA1.set(P(t, at('nucsub') + 1.0, 0.85, easeOut));
      subA2.set(P(t, at('nucsub') + 1.65, 0.75, easeOut));
      op(subProd, P(t, at('nucsub') + 2.3, 0.4, pop));
    }
    if (t >= at('addmech') && t <= end('addmech') + 0.3) {
      const pApp = P(t, at('addmech') + 0.3, 0.9, easeOut);
      tr(brMol, 0, lerp(16, 0, pApp));
      addA1.set(P(t, at('addmech') + 1.2, 0.75, easeOut));
      addA2.set(P(t, at('addmech') + 1.85, 0.65, easeOut));
      addA3.set(P(t, at('addmech') + 2.7, 0.75, easeOut));
      op(addProd, P(t, at('addmech') + 3.4, 0.4, pop));
    }
  };
});
