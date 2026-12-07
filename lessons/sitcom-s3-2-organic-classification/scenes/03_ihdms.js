/* Scene 3: S3.2 Index of Hydrogen Deficiency [SL] & Mass Spectrometry [HL].
   IHD formula hero with invisible oxygen, IHD contributions & paracetamol worked check (IHD = 5),
   MS ionization & fragmentation schematic, 10 diagnostic MS m/z clues, SHOWPIECE: Animated Dual
   Mass Spectrum Stick Plot distinguishing Butanone (m/z 57 & 43) vs Butanal (m/z 44 & 29) + Cl/Br
   isotopes, and Paper 2 "+" charge survival rule. */
scene('ihdms', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('stage', ibchmStageBg(d.bg));
  d.who('enthalpy'); d.who('aaron'); d.who('dr_siva'); d.who('mech'); d.who('orbital');

  // 1. IHD Formula Hero ('ihddef')
  const ihdG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, ihdG);
  T(ihdG, 0, -172, 'INDEX OF HYDROGEN DEFICIENCY (IHD) = RINGS + π BONDS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -310, y: -140, width: 620, height: 78, rx: 16, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', 'stroke-width': 3 }, ihdG);
  T(ihdG, 0, -90, 'IHD  =  (2C + 2 + N − H − X) / 2', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const ihdTiles = [
    [-226, 'O & S = 0', 'Divalent (−O−)\nINVISIBLE!', '#94A3B8', 'rgba(148,163,184,0.16)'],
    [0, '+ N', 'Trivalent (−NH−)\nADDS 1 H!', '#56D69B', 'rgba(20,184,166,0.18)'],
    [226, '− H & − X', 'Monovalent F,Cl,Br,I\nSUBTRACT 1!', '#FF6B6B', 'rgba(239,68,68,0.18)'],
  ];
  ihdTiles.forEach(([x, head, body, col, fill]) => {
    E('rect', { x: x - 102, y: -36, width: 204, height: 158, rx: 14, fill, stroke: col, 'stroke-width': 2.5 }, ihdG);
    T(ihdG, x, 6, head, { size: 24, weight: 800, anchor: 'middle', fill: col });
    T(ihdG, x, 50, body, { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 28 });
  });
  T(ihdG, 0, 168, 'Every ring or π bond removes 2 H vs saturated CₙH₂ₙ₊₂  ·  CH₃NH₂ (CH₅N): IHD = 0!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // 2. IHD Structural Contributions + Paracetamol Worked Check ('ihdtab')
  const tabG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, tabG);
  T(tabG, 0, -180, 'IHD CONTRIBUTIONS & PARACETAMOL CHECK', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const feats = [
    [-248, '1 Ring', '+1', '#38BDF8'],
    [-82, 'Double (C=C/O)', '+1', '#2DD4BF'],
    [82, 'Triple (C≡C/N)', '+2', '#A78BFA'],
    [248, 'Benzene C₆H₆', '+4', '#F5B731'],
  ];
  feats.forEach(([x, lbl, val, col]) => {
    E('rect', { x: x - 76, y: -146, width: 152, height: 112, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, tabG);
    T(tabG, x, -108, lbl, { size: 16.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(tabG, x, -58, val, { size: 34, weight: 800, anchor: 'middle', fill: col });
  });
  T(tabG, 0, -6, 'Benzene C₆H₆ vs Hexane C₆H₁₄: missing 8 H → 8 / 2 = 4 (1 ring + 3 π bonds!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Paracetamol calculation box
  E('rect', { x: -326, y: 22, width: 652, height: 170, rx: 16, fill: 'rgba(20,83,45,0.38)', stroke: '#56D69B', 'stroke-width': 3 }, tabG);
  T(tabG, 0, 56, 'WORKED CHECK:  PARACETAMOL  (C₈H₉NO₂)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tabG, 0, 98, 'IHD  =  (2×8 + 2 + 1 − 9 − 0) / 2  =  10 / 2  =  5', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const paraAns = chip(tabG, '1 Benzene Ring (4) + 1 Amide C=O (1) = 5  ·  O IGNORED!', { size: 18, fill: '#15803D', stroke: '#86EFAC', sw: 2.5, color: '#FFFFFF' });
  tr(paraAns, 0, 152);

  // 3. MS Mechanism ('msmech')
  const msG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, msG);
  T(msG, 0, -172, '[HL] MASS SPECTROMETRY — IONIZATION & FRAGMENTATION', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -316, y: -140, width: 632, height: 64, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 2.5 }, msG);
  T(msG, 0, -99, 'M(g)  +  e⁻  →  M⁺•(g)  +  2e⁻', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Fragmentation split arrows
  const arrIon = arrow(msG, -40, -64, -172, -10, { color: '#56D69B', width: 5 });
  const arrRad = arrow(msG, 40, -64, 172, -10, { color: '#94A3B8', width: 4 });
  E('rect', { x: -326, y: -4, width: 306, height: 100, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, msG);
  T(msG, -173, 34, 'FRAGMENT ION (+)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(msG, -173, 68, 'Accelerated & DETECTED!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 20, y: -4, width: 306, height: 100, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#64748B', 'stroke-width': 2.5 }, msG);
  T(msG, 173, 34, 'NEUTRAL RADICAL (•)', { size: 20, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(msG, 173, 68, 'Uncharged → NOT detected!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -326, y: 118, width: 652, height: 74, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, msG);
  T(msG, 0, 148, '• Molecular ion (M⁺) = M_r (ignore tiny M+1 from 1.1% ¹³C)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(msG, 0, 176, '• Base peak = tallest 100% peak (most stable/abundant fragment ion)', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. Diagnostic MS Fragments Grid ('msfrags')
  const frG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, frG);
  T(frG, 0, -180, '[HL] DIAGNOSTIC MS FRAGMENTS & NEUTRAL LOSSES', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const frRows = [
    ['15', 'CH₃⁺ / CH₃•', 'Methyl group'],
    ['17', 'OH⁺ / OH•', 'Alcohol / acid'],
    ['18', 'H₂O loss', 'Dehydration'],
    ['28', 'CO or C₂H₄', 'Carbonyl / ethyl'],
    ['29', 'C₂H₅⁺ / CHO⁺', 'Ethyl / aldehyde'],
    ['31', 'CH₃O•/CH₂OH•', 'Me ester / 1° alc'],
    ['43', 'CH₃CO⁺/C₃H₇⁺', 'Me ketone / propyl'],
    ['45', 'COOH⁺/C₂H₅O⁺', 'Acid / Et ester'],
    ['57', 'C₂H₅CO⁺/C₄H₉⁺', 'Propanoyl / butyl'],
    ['77', 'C₆H₅⁺', 'Phenyl ring'],
  ];
  frRows.forEach(([mz, sp, clue], i) => {
    const col = i < 5 ? 0 : 1, row = i < 5 ? i : i - 5;
    const x0 = col === 0 ? -330 : 12, y = -134 + row * 58;
    const hi = mz === '43' || mz === '45' || mz === '57' || mz === '77';
    E('rect', { x: x0, y: y - 16, width: 318, height: 46, rx: 10, fill: hi ? 'rgba(56,189,248,0.16)' : 'rgba(255,255,255,0.06)', stroke: hi ? '#38BDF8' : '#475569', 'stroke-width': 1.8 }, frG);
    T(frG, x0 + 24, y + 14, mz, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(frG, x0 + 48, y + 14, sp, { size: 14.5, weight: 800, fill: '#56D69B', font: FB });
    T(frG, x0 + 310, y + 14, clue, { size: 12.5, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });
  T(frG, 0, 192, 'Real-world: Olympic anti-doping GC–MS matches exact M⁺ & fragmentation fingerprints!', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // 5 & 6. SHOWPIECE: Animated Dual Stick Mass Spectrum — Butanone vs Butanal ('mswork1' + 'mswork2')
  const specG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, specG);
  const specHead = T(specG, 0, -188, '[HL] MASS SPECTRUM: BUTANONE (CH₃COCH₂CH₃) · M⁺ = 72', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: x = -280..290 (m/z 10..80), y = 96 baseline, top = -132 (100%)
  E('line', { x1: -280, y1: 96, x2: 295, y2: 96, stroke: '#94A3B8', 'stroke-width': 3 }, specG);
  E('line', { x1: -280, y1: 96, x2: -280, y2: -136, stroke: '#94A3B8', 'stroke-width': 3 }, specG);
  T(specG, -292, -124, '100%', { size: 13.5, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(specG, -292, -16, '50%', { size: 13.5, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(specG, 295, 126, 'm/z', { size: 16, weight: 800, anchor: 'end', fill: '#94A3B8' });

  const xOf = mz => -280 + ((mz - 10) / 72) * 555;
  [15, 29, 43, 44, 57, 72].forEach(mz => {
    const x = xOf(mz);
    E('line', { x1: x, y1: 96, x2: x, y2: 104, stroke: '#94A3B8', 'stroke-width': 2 }, specG);
    T(specG, x, 124, String(mz), { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  });

  // Animated sticks: heights interpolate between Butanone and Butanal!
  const sticks = [
    { mz: 15, h1: 24, h2: 16, col1: '#64748B', col2: '#64748B' },
    { mz: 29, h1: 30, h2: 68, col1: '#64748B', col2: '#38BDF8' },
    { mz: 43, h1: 100, h2: 86, col1: '#56D69B', col2: '#56D69B' },
    { mz: 44, h1: 8, h2: 100, col1: '#475569', col2: '#F5B731' },
    { mz: 57, h1: 72, h2: 6, col1: '#FF6B6B', col2: '#475569' },
    { mz: 72, h1: 38, h2: 34, col1: '#A78BFA', col2: '#A78BFA' },
  ].map(s => {
    const x = xOf(s.mz);
    const bar = E('rect', { x: x - 7, y: 96, width: 14, height: 0, rx: 3, fill: s.col1 }, specG);
    return Object.assign(s, { bar, x });
  });

  // Peak annotations (toggle cleanly between mswork1 & mswork2)
  const ann1 = G(specG);
  T(ann1, xOf(43), -142, '43: CH₃CO⁺ (M−29)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ann1, xOf(57), -78, '57: C₂H₅CO⁺ (M−15)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(ann1, xOf(72), -2, 'M⁺ = 72', { size: 16, weight: 800, anchor: 'middle', fill: '#C4B5FD' });

  const ann2 = G(specG);
  T(ann2, xOf(29), -72, '29: CHO⁺', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ann2, xOf(44) + 46, -148, '44: M−28 (McLafferty) & 43: C₃H₇⁺', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ann2, xOf(57), 62, 'No strong 57!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(ann2, xOf(72), 4, 'M⁺ = 72', { size: 16, weight: 800, anchor: 'middle', fill: '#C4B5FD' });

  const specFoot = T(specG, 0, 168, 'Butanone: strong m/z = 57 (C₂H₅CO⁺) + base peak m/z = 43 (CH₃CO⁺)!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const isoBadge = chip(specG, 'Halogen isotopes:  ³⁵Cl:³⁷Cl = 3:1 (50, 52)  ·  ⁷⁹Br:⁸¹Br = 1:1 (94, 96)', { size: 15.5, fill: 'rgba(167,139,250,0.22)', stroke: '#A78BFA', sw: 2, color: '#E9D5FF' });
  tr(isoBadge, 0, 206);

  // 7. Paper 2 "+" charge survival rule ('mscharge')
  const cChg = ibchmCard(d.fg,
    '**PAPER 2 MS SURVIVAL RULES [HL]:**\n• Always compute **M⁺ − m/z** to spot neutral radical losses!\n• **ALWAYS write the + charge** on detected fragment ions:\n  ✓  **CH₃CO⁺**   or   **[CH₃CO]⁺**      ✗  CH₃CO  (loses marks!)',
    { w: 700, size: 24, tab: 'DON\'T DROP THE +', tabCol: '#B91C1C', stroke: IBCHM.rose, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ihdtab') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('msmech') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('msfrags') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('mswork1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('mswork2') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('mscharge') - 0.05, { conf: 'aaron', cast: { aaron: { x: 245, y: 455, s: 1.0, mood: 'shock' } } });

  d.pop(ihdG, at('ihddef') + 0.05, end('ihddef') + 0.2, 780, 385);
  d.pop(tabG, at('ihdtab') + 0.05, end('ihdtab') + 0.2, 780, 385);
  d.pop(msG, at('msmech') + 0.05, end('msmech') + 0.2, 780, 385);
  d.pop(frG, at('msfrags') + 0.05, end('msfrags') + 0.2, 780, 385);
  d.pop(specG, at('mswork1') + 0.05, end('mswork2') + 0.2, 780, 385);
  d.pop(cChg, at('mscharge') + 0.05, end('mscharge') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('msmech') && t <= end('msmech') + 0.3) {
      arrIon.set(P(t, at('msmech') + 0.4, 0.7, easeOut));
      arrRad.set(P(t, at('msmech') + 0.7, 0.7, easeOut));
    }
    if (t >= at('mswork1') && t <= end('mswork2') + 0.3) {
      const pGrow = P(t, at('mswork1') + 0.15, 0.9, easeOut);
      const pSwap = P(t, at('mswork2') + 0.05, 0.65, ease);
      const is2 = t >= at('mswork2') - 0.05;
      sticks.forEach(s => {
        const pct = lerp(s.h1, s.h2, pSwap) * pGrow;
        const h = (pct / 100) * 224;
        attr(s.bar, 'y', 96 - h);
        attr(s.bar, 'height', Math.max(2, h));
        s.bar.setAttribute('fill', pSwap > 0.5 ? s.col2 : s.col1);
      });
      op(ann1, 1 - pSwap);
      op(ann2, pSwap);
      op(isoBadge, is2 ? P(t, at('mswork2') + 0.8, 0.35, pop) : 0);
      setText(specHead, is2
        ? '[HL] MASS SPECTRUM: BUTANAL (CH₃CH₂CH₂CHO) · M⁺ = 72'
        : '[HL] MASS SPECTRUM: BUTANONE (CH₃COCH₂CH₃) · M⁺ = 72');
      setText(specFoot, is2
        ? 'Butanal: strong m/z = 44 (M−28), 43 (C₃H₇⁺), 29 (CHO⁺) — NO strong 57!'
        : 'Butanone: strong m/z = 57 (C₂H₅CO⁺) + base peak m/z = 43 (CH₃CO⁺)!');
    }
  };
});
