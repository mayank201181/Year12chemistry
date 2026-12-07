/* Scene 4: S3.2 Infrared spectroscopy [HL] & Combined IHD + IR + MS Detective Case X.
   Vibrating quantum-spring bond & dipole-moment selection rule, SHOWPIECE: Animated Multi-Trace
   IR Transmittance Spectrum (ethanol O−H, propanoic acid O−H, propanone sharp C=O, triple/alkene
   bands, shaded fingerprint region < 1500 cm⁻¹), and Compound X (C₃H₆O₂ -> methyl ethanoate) solve. */
scene('irspec', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('stage', ibchmStageBg(d.bg));
  d.who('orbital'); d.who('dr_siva'); d.who('mech'); d.who('enthalpy'); d.who('aaron');

  // 1. IR Selection Rule & Bond Vibrations ('irrule')
  const ruleG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, ruleG);
  T(ruleG, 0, -180, '[HL] INFRARED SPECTROSCOPY (400–4000 cm⁻¹)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ruleG, 0, -142, 'IR photons excite covalent bond stretching & bending (stronger bond / lighter atom → higher cm⁻¹)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Animated vibrating polar bond (C=O spring)
  const vibG = G(ruleG); tr(vibG, 0, -74);
  const sprLine = E('line', { x1: -76, y1: 0, x2: 76, y2: 0, stroke: '#38BDF8', 'stroke-width': 7, 'stroke-dasharray': '10,6' }, vibG);
  const atC = G(vibG); E('circle', { r: 26, fill: ball('#8F9CAB', '#334155'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, atC); T(atC, 0, 8, 'C δ+', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const atO = G(vibG); E('circle', { r: 26, fill: ball('#FF6B5C', '#991B1B'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, atO); T(atO, 0, 8, 'O δ−', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ruleG, 0, -22, 'SELECTION RULE: Vibration MUST cause a CHANGE IN DIPOLE MOMENT!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Active vs Inactive boxes
  E('rect', { x: -328, y: 8, width: 314, height: 178, rx: 14, fill: 'rgba(20,83,45,0.4)', stroke: '#56D69B', 'stroke-width': 3 }, ruleG);
  T(ruleG, -171, 44, '✓  IR-ACTIVE', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ruleG, -171, 82, 'Dipole changes during stretch/bend\n\nCO₂ · H₂O · CH₄\n(Greenhouse gases!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });

  E('rect', { x: 14, y: 8, width: 314, height: 178, rx: 14, fill: 'rgba(127,29,29,0.42)', stroke: '#FF6B6B', 'stroke-width': 3 }, ruleG);
  T(ruleG, 171, 44, '✗  IR-INACTIVE', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ruleG, 171, 82, 'Homonuclear diatomics\n(zero dipole change!)\n\nN₂  ·  O₂  ·  H₂', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });

  // 2–4. SHOWPIECE: Animated Multi-Trace IR Transmittance Spectrum ('iroh' + 'irco' + 'irfp')
  const irG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, irG);
  const irHead = T(irG, 0, -196, '[HL] IR TRANSMITTANCE: ALCOHOL O−H vs ACID O−H', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Plot area: x = -295..310 (4000 down to 500 cm⁻¹), y = -142 (100% T) down to 108 (0% T)
  E('rect', { x: -295, y: -142, width: 605, height: 250, rx: 8, fill: 'rgba(255,255,255,0.03)', stroke: '#475569', 'stroke-width': 2 }, irG);
  const xWN = wn => -295 + ((4000 - wn) / 3500) * 605;

  // Fingerprint region shading (< 1500 cm⁻¹)
  const fpShade = G(irG);
  const fpX = xWN(1500);
  E('rect', { x: fpX, y: -141, width: 310 - fpX, height: 248, fill: 'rgba(245,183,49,0.16)' }, fpShade);
  E('line', { x1: fpX, y1: -142, x2: fpX, y2: 108, stroke: '#F5B731', 'stroke-width': 2.5, 'stroke-dasharray': '6,5' }, fpShade);
  T(fpShade, (fpX + 310) / 2, 54, 'FINGERPRINT\n(< 1500 cm⁻¹)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 18 });

  // Wavenumber axis ticks
  [4000, 3500, 3000, 2500, 2000, 1500, 1000, 500].forEach(wn => {
    const x = xWN(wn);
    E('line', { x1: x, y1: 108, x2: x, y2: 115, stroke: '#94A3B8', 'stroke-width': 2 }, irG);
    T(irG, x, 134, String(wn), { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  T(irG, 8, 158, 'Wavenumber (cm⁻¹)  ← higher energy  (transmittance dips downward)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Trace 1 (Alcohol O−H, teal): broad rounded U at 3200–3600 (x ~ -226..-157) + C−H at ~2950
  const dAlc = `M -292,-132 L ${xWN(3650).toFixed(1)},-132 Q ${xWN(3400).toFixed(1)},-8 ${xWN(3150).toFixed(1)},-132 L ${xWN(3020).toFixed(1)},-132 L ${xWN(2950).toFixed(1)},-68 L ${xWN(2880).toFixed(1)},-132 L ${xWN(1450).toFixed(1)},-132 L ${xWN(1050).toFixed(1)},-36 L ${xWN(950).toFixed(1)},-132 L 306,-132`;
  const pAlc = E('path', { d: dAlc, fill: 'none', stroke: '#2DD4BF', 'stroke-width': 3.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, irG);

  // Trace 2 (Carboxylic Acid O−H + C=O, rose dashed): very broad 2500–3000 + sharp C=O at 1720
  const dAcid = `M -292,-100 L ${xWN(3300).toFixed(1)},-100 Q ${xWN(2800).toFixed(1)},42 ${xWN(2450).toFixed(1)},-100 L ${xWN(1780).toFixed(1)},-100 L ${xWN(1720).toFixed(1)},92 L ${xWN(1660).toFixed(1)},-100 L ${xWN(1260).toFixed(1)},-100 L ${xWN(1200).toFixed(1)},12 L ${xWN(1140).toFixed(1)},-100 L 306,-100`;
  const pAcid = E('path', { d: dAcid, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.2, 'stroke-dasharray': '8,4', pathLength: 1 }, irG);

  // Trace 3 (Sharp C=O ketone/ester, sky blue): strong spike at 1720 cm⁻¹
  const dCO = `M -292,-116 L ${xWN(3000).toFixed(1)},-116 L ${xWN(2950).toFixed(1)},-80 L ${xWN(2900).toFixed(1)},-116 L ${xWN(1780).toFixed(1)},-116 L ${xWN(1725).toFixed(1)},96 L ${xWN(1670).toFixed(1)},-116 L 306,-116`;
  const pCO = E('path', { d: dCO, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.8, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, irG);

  // Callout labels inside spectrum
  const lblOH = G(irG);
  T(lblOH, xWN(3400), -52, 'Alcohol O−H\n3200–3600 (broad)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 18 });
  T(lblOH, xWN(2760), 46, 'Acid O−H 2500–3000\n(very broad, overlaps C−H)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 18 });

  const lblCO = G(irG);
  T(lblCO, xWN(1725) - 18, 76, 'Sharp C=O\n1700–1750', { size: 15, weight: 800, anchor: 'end', fill: '#38BDF8', lh: 18 });
  const extraBands = chip(lblCO, 'N−H 3300–3500 · C≡C 2100–2260 · C≡N 2220–2260 · C=C 1620–1680', { size: 13.5, fill: 'rgba(15,23,42,0.94)', stroke: '#A78BFA', sw: 2, color: '#E9D5FF' });
  tr(extraBands, 0, -166);

  const irFoot = T(irG, 0, 198, 'Alcohol O−H sits higher (3200–3600) than very broad carboxylic acid O−H (2500–3000)!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5 & 6. Compound X (C₃H₆O₂) Detective Board ('compx1' + 'compx2')
  const cxG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, cxG);
  const cxHead = T(cxG, 0, -180, '[HL] DETECTIVE CASE X:  C₃H₆O₂  (IHD + IR + MS)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cxRows = [
    ['1. IHD', '(2×3 + 2 − 6) / 2 = 1  →  one C=O (or C=C / ring)', '#38BDF8'],
    ['2. IR', 'Sharp 1740 (C=O) + 1240 (C−O) · NO broad O−H > 2500 → ESTER!', '#56D69B'],
    ['3. ESTERS', 'Methyl ethanoate (CH₃COOCH₃) vs Ethyl methanoate (HCOOCH₂CH₃)', '#F5B731'],
    ['4. MS (74)', 'm/z 59 (loss 15, CH₃•) · m/z 43 = CH₃CO⁺ (loss 31, CH₃O•)!', '#A78BFA'],
  ].map(([tag, desc, col], i) => {
    const r = G(cxG);
    const y = -114 + i * 70;
    tr(r, 0, y);
    E('rect', { x: -328, y: -24, width: 130, height: 48, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -263, 7, tag, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(r, -184, 7, desc, { size: 15, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  const cxVerdict = G(cxG);
  E('rect', { x: -326, y: 128, width: 652, height: 70, rx: 14, fill: 'rgba(20,83,45,0.52)', stroke: '#56D69B', 'stroke-width': 3 }, cxVerdict);
  T(cxVerdict, 0, 158, '✓  X = METHYL ETHANOATE  (CH₃COOCH₃)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cxVerdict, 0, 186, '(Ethyl methanoate would give m/z = 45 HCOO⁺ & 29 C₂H₅⁺, NOT 43!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('iroh') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('irco') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('irfp') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('compx1') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('compx2') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'smug' } } });

  d.pop(ruleG, at('irrule') + 0.05, end('irrule') + 0.2, 780, 385);
  d.pop(irG, at('iroh') + 0.05, end('irfp') + 0.2, 780, 385);
  d.pop(cxG, at('compx1') + 0.05, end('compx2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('irrule') && t <= end('irrule') + 0.3) {
      const dx = Math.sin(t * 7) * 18;
      tr(atC, -76 - dx, 0);
      tr(atO, 76 + dx, 0);
      attr(sprLine, 'x1', -76 - dx);
      attr(sprLine, 'x2', 76 + dx);
    }
    if (t >= at('iroh') && t <= end('irfp') + 0.3) {
      const pAlcDraw = P(t, at('iroh') + 0.15, 1.2, easeOut);
      attr(pAlc, 'stroke-dashoffset', (1 - pAlcDraw).toFixed(4));
      op(pAcid, P(t, at('iroh') + 1.4, 0.6, linear));
      op(lblOH, P(t, at('iroh') + 0.7, 0.4, linear));

      const onCO = t >= at('irco') - 0.05;
      const onFP = t >= at('irfp') - 0.05;
      const pCODraw = onCO ? P(t, at('irco') + 0.1, 1.0, easeOut) : 0;
      attr(pCO, 'stroke-dashoffset', (1 - pCODraw).toFixed(4));
      op(pCO, onCO ? 1 : 0);
      op(lblCO, onCO && !onFP ? P(t, at('irco') + 0.6, 0.35, pop) : 0);
      op(fpShade, onFP ? P(t, at('irfp') + 0.15, 0.45, easeOut) : 0);

      if (onFP) {
        setText(irHead, '[HL] FINGERPRINT REGION (< 1500 cm⁻¹) & PRESENCE + ABSENCE');
        setText(irFoot, 'Cite present + absent bands (no O−H ≠ acid) · Breathalyser: C−H 2950, C−O 1050!');
      } else if (onCO) {
        setText(irHead, '[HL] DIAGNOSTIC IR BANDS: SHARP C=O (1700–1750 cm⁻¹) & MORE');
        setText(irFoot, 'Very strong sharp C=O spike (1700–1750) confirms aldehyde, ketone, acid, or ester!');
      } else {
        setText(irHead, '[HL] IR TRANSMITTANCE: ALCOHOL O−H vs ACID O−H');
        setText(irFoot, 'Alcohol O−H sits higher (3200–3600) than very broad carboxylic acid O−H (2500–3000)!');
      }
    }
    if (t >= at('compx1') && t <= end('compx2') + 0.3) {
      const onX2 = t >= at('compx2') - 0.05;
      op(cxRows[0], P(t, at('compx1') + 0.15, 0.35, pop));
      op(cxRows[1], P(t, at('compx1') + 1.1, 0.35, pop));
      op(cxRows[2], onX2 ? P(t, at('compx2') + 0.15, 0.35, pop) : 0);
      op(cxRows[3], onX2 ? P(t, at('compx2') + 1.2, 0.35, pop) : 0);
      op(cxVerdict, onX2 ? P(t, at('compx2') + 2.4, 0.4, pop) : 0);
      setText(cxHead, onX2
        ? '[HL] SOLVING CASE X WITH MS → METHYL ETHANOATE!'
        : '[HL] DETECTIVE CASE X:  C₃H₆O₂  (IHD + IR)');
    }
  };
});
