/* Scene 1: R1.1 Enthalpy & calorimetry.
   System vs Surroundings NaOH cup + live thermometer, Exothermic vs Endothermic enthalpy-level
   profiles, Standard enthalpies (298 K, 100 kPa), q = mcΔT checklist, Coffee-cup neutralisation
   worked board, Spirit-burner ethanol worked board, SHOWPIECE Animated Cooling-Curve
   Back-Extrapolation to t_mix, and Paper 1B systematic error comparison. */
scene('calorimetry', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('enthalpy'); d.who('mech');

  // 1. System vs Surroundings Polystyrene Cup ('sys1')
  const sysG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, sysG);
  T(sysG, 0, -168, 'SYSTEM vs SURROUNDINGS — DISSOLVING 4.00 g NaOH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Polystyrene cup with beaker + rising thermometer + outward heat arrows
  const cup = beaker(sysG, 185, 195, { level: 0.68, liquid: '#38BDF8', opacity: 0.72 });
  tr(cup, -175, 10);
  E('circle', { cx: -175, cy: 38, r: 34, fill: 'rgba(249,115,22,0.28)', stroke: '#FB923C', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, sysG);
  T(sysG, -175, 34, 'NaOH', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sysG, -175, 54, 'SYSTEM', { size: 13, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const sysTherm = thermometer(sysG, 155, '#EF4444');
  tr(sysTherm, -110, 48, 0.85);
  const sysHw = heatWaves(sysG, { n: 3, h: 48, spacing: 18, color: '#FB923C', width: 4 });
  tr(sysHw, -175, -10);
  const sysTempLbl = T(sysG, -175, 136, '22.0 °C → 32.5 °C', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right: Two explanatory boxes
  E('rect', { x: -20, y: -125, width: 340, height: 112, rx: 14, fill: 'rgba(249,115,22,0.14)', stroke: '#FB923C', 'stroke-width': 2.8 }, sysG);
  T(sysG, 150, -90, 'SYSTEM (Chemical Bonds)', { size: 20, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(sysG, 150, -56, 'Loses heat OUT to the water\n⇒  Exothermic:  ΔH < 0', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -20, y: 6, width: 340, height: 118, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.8 }, sysG);
  T(sysG, 150, 42, 'SURROUNDINGS (Water + Bulb)', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(sysG, 150, 76, 'Thermometer measures WATER,\nNOT bonds! ΔT > 0 ⇒ ΔH = −q/n', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const sysChip = chip(sysG, 'Heat flows OUT of system → water warms → ΔH is NEGATIVE!', { size: 18.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(sysChip, 0, 178);

  // 2. Exothermic vs Endothermic Enthalpy-Level Diagrams ('prof1')
  const profG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, profG);
  T(profG, 0, -174, 'ENTHALPY PROFILES  ·  ΔH = H(products) − H(reactants)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: Exothermic
  T(profG, -175, -134, 'EXOTHERMIC  (ΔH < 0)', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('line', { x1: -310, y1: 120, x2: -310, y2: -110, stroke: '#94A3B8', 'stroke-width': 3 }, profG);
  E('line', { x1: -310, y1: 120, x2: -36, y2: 120, stroke: '#94A3B8', 'stroke-width': 3 }, profG);
  E('line', { x1: -292, y1: -20, x2: -210, y2: -20, stroke: '#38BDF8', 'stroke-width': 5 }, profG);
  T(profG, -251, -34, 'Reactants', { size: 16, weight: 700, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -135, y1: 78, x2: -46, y2: 78, stroke: '#56D69B', 'stroke-width': 5 }, profG);
  T(profG, -90, 64, 'Products', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B' });
  const exoCurve = E('path', { d: 'M-210,-20 C-185,-20 -185,-96 -170,-96 C-155,-96 -155,78 -135,78', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, profG);
  const exoArr = arrow(profG, -120, -20, -120, 74, { color: '#EF4444', width: 4, head: 14 });
  T(profG, -78, 28, 'ΔH < 0', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('line', { x1: -210, y1: -20, x2: -115, y2: -20, stroke: '#64748B', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, profG);
  T(profG, -175, 152, 'Products LOWER & MORE STABLE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(profG, -175, 178, 'Surroundings heat up (ΔT > 0)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Divider
  E('line', { x1: 0, y1: -140, x2: 0, y2: 192, stroke: '#334155', 'stroke-width': 2.5 }, profG);

  // Right panel: Endothermic
  T(profG, 175, -134, 'ENDOTHERMIC  (ΔH > 0)', { size: 21, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  E('line', { x1: 40, y1: 120, x2: 40, y2: -110, stroke: '#94A3B8', 'stroke-width': 3 }, profG);
  E('line', { x1: 40, y1: 120, x2: 314, y2: 120, stroke: '#94A3B8', 'stroke-width': 3 }, profG);
  E('line', { x1: 58, y1: 78, x2: 140, y2: 78, stroke: '#38BDF8', 'stroke-width': 5 }, profG);
  T(profG, 99, 102, 'Reactants', { size: 16, weight: 700, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: 215, y1: -20, x2: 304, y2: -20, stroke: '#56D69B', 'stroke-width': 5 }, profG);
  T(profG, 260, -34, 'Products', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B' });
  E('path', { d: 'M140,78 C165,78 165,-96 180,-96 C195,-96 195,-20 215,-20', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, profG);
  const endoArr = arrow(profG, 232, 78, 232, -16, { color: '#A78BFA', width: 4, head: 14 });
  T(profG, 276, 34, 'ΔH > 0', { size: 17, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  E('line', { x1: 140, y1: 78, x2: 238, y2: 78, stroke: '#64748B', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, profG);
  T(profG, 175, 152, 'Products HIGHER & LESS STABLE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(profG, 175, 178, 'Surroundings cool down (ΔT < 0)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Standard Enthalpies ('std1')
  const stdSteps = ibchmSteps(d.fg, 'STANDARD ⊖ (298 K · 100 kPa · 1.00 mol dm⁻³)', [
    ['ΔH_c⊖', 'Burn **1 mol substance** completely in excess O₂'],
    ['ΔH_f⊖', 'Form **1 mol compound** from elements (**el. = 0**!)'],
    ['ΔH_neut⊖', 'Form **1 mol H₂O** from acid + base (**~−57.3**!)'],
    ['WEAK ACID', 'CH₃COOH + NaOH (**~−55**): endo O−H break'],
  ], { w: 720, stroke: IBCHM.teal });

  // 4. Calorimetry Formulas & Two-Heading Rule ('qform')
  const qG = G(d.fg);
  E('rect', { x: -350, y: -200, width: 700, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, qG);
  T(qG, 0, -152, 'CALORIMETRY EQUATIONS — TWO-HEADING HABIT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -116, width: 300, height: 158, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, qG);
  T(qG, -165, -74, 'q = m c ΔT', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(qG, -165, -30, 'm = mass warming up (g)\nc = 4.18 J g⁻¹ K⁻¹\nΔT same in °C or K!', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('rect', { x: 15, y: -116, width: 300, height: 158, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 3 }, qG);
  T(qG, 165, -74, 'ΔH = −q / n', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(qG, 165, -30, '1. Convert q: J → kJ (÷ 1000)\n2. n = LIMITING reactant mol\n3. Flip sign from ΔT!', { size: 18, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  const qNote = chip(qG, '1 cm³ dilute aqueous solution ≈ 1.00 g  (ρ = 1.00 g cm⁻³)', { size: 19, fill: '#1E293B', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(qNote, 0, 122);

  // 5. Worked Example 1: Coffee-Cup Neutralisation ('neut1')
  const neutSteps = ibchmSteps(d.fg, 'WORKED: 50 cm³ 1.00 M HCl + 50 cm³ 1.20 M NaOH', [
    ['TOTAL MASS', 'm = 50.0 + 50.0 = **100.0 g** (BOTH volumes!)'],
    ['ΔT & HEAT q', 'ΔT = +6.8 K · q = 100×4.18×6.8 = **2.842 kJ**'],
    ['LIMITING n', 'HCl = **0.0500 mol** (limiting) vs NaOH 0.0600'],
    ['MOLAR ΔH', 'ΔH = −2.8424 / 0.0500 = **−56.8 kJ mol⁻¹**'],
  ], { w: 720, stroke: IBCHM.gold });

  // 6. Worked Example 2: Spirit-Burner Ethanol ('burn1')
  const burnG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.rose, 'stroke-width': 4 }, burnG);
  T(burnG, 0, -168, 'SPIRIT-BURNER CALORIMETRY — 0.920 g ETHANOL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fuelWarn = chip(burnG, '✗ NEVER PUT 0.920 g FUEL INTO q = mcΔT — USE 200.0 g WATER!', { size: 18, fill: '#7F1D1D', stroke: '#EF4444', sw: 3, color: '#FFE45C' });
  tr(fuelWarn, 0, -112);
  E('rect', { x: -315, y: -64, width: 630, height: 196, rx: 14, fill: 'rgba(30,41,59,0.7)', stroke: '#475569', 'stroke-width': 2.5 }, burnG);
  T(burnG, -290, -24, '1. Water heat:  q = 200.0 × 4.18 × (45.0 − 20.0) = **20.90 kJ**', { size: 19.5, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(burnG, -290, 22, '2. Ethanol burnt:  n = 0.920 / 46.08 = **0.019965 mol**', { size: 19.5, weight: 700, fill: '#FFFFFF', boldFill: '#F5B731', font: FB });
  T(burnG, -290, 68, '3. ΔH_c = −20.90 / 0.019965 = **−1050 kJ mol⁻¹** (3 s.f.)', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(burnG, -290, 110, '4. Data Booklet = **−1367 kJ mol⁻¹**  (heat loss + soot/CO)', { size: 18.5, weight: 700, fill: '#CBD5E1', boldFill: '#FCA5A5', font: FB });
  const burnBot = chip(burnG, 'Experimental |ΔH_c| is ALWAYS smaller than Data Booklet value!', { size: 18.5, fill: '#1E293B', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(burnBot, 0, 174);

  // 7. SHOWPIECE: Animated Cooling-Curve Back-Extrapolation ('cool1')
  const coolG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, coolG);
  T(coolG, 0, -184, 'COOLING-CURVE BACK-EXTRAPOLATION TO t_mix', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes (x = -275..155, y = -135..140)
  E('line', { x1: -275, y1: 140, x2: 165, y2: 140, stroke: '#94A3B8', 'stroke-width': 3 }, coolG);
  E('line', { x1: -275, y1: 140, x2: -275, y2: -140, stroke: '#94A3B8', 'stroke-width': 3 }, coolG);
  T(coolG, -55, 182, 'Time, t (every 30 s) →', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(coolG, -305, 0, 'T (°C)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // t_mix vertical line at x = -150
  E('line', { x1: -150, y1: -135, x2: -150, y2: 140, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, coolG);
  T(coolG, -150, 158, 't_mix', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Baseline points & line (-260.. -150 at y = 98)
  E('line', { x1: -265, y1: 98, x2: -150, y2: 98, stroke: '#38BDF8', 'stroke-width': 4 }, coolG);
  [-250, -216, -183, -150].forEach(px => E('circle', { cx: px, cy: 98, r: 5, fill: '#38BDF8' }, coolG));

  // Curved rise (-150,98 -> -85,-64) + linear cooling (-85,-64 -> 145,28)
  const risePath = E('path', { d: 'M-150,98 Q-122,-42 -85,-64 L145,28', fill: 'none', stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, coolG);
  const coolPts = [[-85, -64], [-28, -41], [30, -18], [88, 5], [145, 28]].map(([px, py]) => E('circle', { cx: px, cy: py, r: 5, fill: '#56D69B' }, coolG));

  // Back-extrapolation dashed red line (-85,-64 back to -150,-90)
  const extrapLine = E('line', { x1: -85, y1: -64, x2: -85, y2: -64, stroke: '#EF4444', 'stroke-width': 4.5, 'stroke-dasharray': '8 5' }, coolG);
  const tmaxDot = E('circle', { cx: -150, cy: -90, r: 8, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, coolG);
  const tmaxLbl = chip(coolG, 'Extrapolated T_max', { size: 16, fill: '#7F1D1D', stroke: '#EF4444', sw: 2.5, color: '#FFE45C' });
  tr(tmaxLbl, -18, -112);

  // Double-headed True ΔT span at x = -168
  const dtSpan = G(coolG);
  E('line', { x1: -168, y1: -88, x2: -168, y2: 96, stroke: '#FFE45C', 'stroke-width': 3.5 }, dtSpan);
  T(dtSpan, -224, 10, 'True\nΔT', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right-side live thermometer showing peak vs extrapolated T_max
  E('rect', { x: 190, y: -135, width: 138, height: 275, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, coolG);
  const coolTherm = thermometer(coolG, 185, '#EF4444');
  tr(coolTherm, 259, 98);
  T(coolG, 259, -112, 'LIVE TEMP', { size: 15, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  const coolFoot = T(coolG, 0, 206, 'Extrapolating cooling line to t_mix corrects for heat lost during mixing!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 8. Systematic Errors vs Vague Human Error ('err1')
  const cErr = ibchmCompare(d.fg,
    { title: '✗ NEVER WRITE THIS', col: '#EF4444', body: '**"Human error"**\n(Zero IB Paper 1B marks!)\nAlways name the **physical cause** and exact direction of shift on **|ΔH|**.' },
    { title: '✓ SYSTEMATIC ERRORS', col: '#56D69B', body: '• **Heat loss** to air & copper can\n• **Incomplete combustion** (soot C, CO)\n• **Alcohol evaporation** from wick\n• **Non-standard conditions**\nAll make **|ΔH_c| smaller**!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('prof1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('std1') - 0.05, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('qform') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('neut1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('burn1') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('cool1') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('err1') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } });

  d.pop(sysG, at('sys1') + 0.05, end('sys1') + 0.2, 780, 380);
  d.pop(profG, at('prof1') + 0.05, end('prof1') + 0.2, 780, 380);
  d.pop(stdSteps, at('std1') + 0.05, end('std1') + 0.2, 780, 385);
  d.pop(qG, at('qform') + 0.05, end('qform') + 0.2, 780, 380);
  d.pop(neutSteps, at('neut1') + 0.05, end('neut1') + 0.2, 780, 385);
  d.pop(burnG, at('burn1') + 0.05, end('burn1') + 0.2, 780, 380);
  d.pop(coolG, at('cool1') + 0.05, end('cool1') + 0.25, 780, 385);
  d.pop(cErr, at('err1') + 0.05, end('err1') + 0.25, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('sys1') && t <= end('sys1') + 0.3) {
      const f = P(t, at('sys1') + 0.4, 3.0, easeOut);
      sysTherm.set(lerp(0.25, 0.85, f));
      sysHw.upd(t);
    }
    if (t >= at('prof1') && t <= end('prof1') + 0.3) {
      exoArr.set(P(t, at('prof1') + 0.5, 0.9, easeOut));
      endoArr.set(P(t, mid('prof1', 0.45), 0.9, easeOut));
    }
    if (t >= at('std1') && t <= end('std1') + 0.3) {
      const f = clamp((t - at('std1')) / Math.max(1, end('std1') - at('std1')));
      stdSteps.step(1 + f * 4.2);
    }
    if (t >= at('neut1') && t <= end('neut1') + 0.3) {
      const f = clamp((t - at('neut1')) / Math.max(1, end('neut1') - at('neut1')));
      neutSteps.step(1 + f * 4.5);
    }
    if (t >= at('cool1') && t <= end('cool1') + 0.3) {
      const pCurve = P(t, at('cool1') + 0.3, 2.6, easeOut);
      attr(risePath, 'stroke-dashoffset', (1 - pCurve).toFixed(4));
      coolPts.forEach((pt, idx) => op(pt, pCurve > 0.35 + idx * 0.14 ? 1 : 0));
      const pEx = P(t, mid('cool1', 0.42), 1.2, easeOut);
      attr(extrapLine, 'x2', lerp(-85, -150, pEx));
      attr(extrapLine, 'y2', lerp(-64, -90, pEx));
      op(tmaxDot, pEx > 0.85 ? 1 : 0);
      op(tmaxLbl, pEx > 0.85 ? 1 : 0);
      op(dtSpan, pEx > 0.9 ? 1 : 0);
      coolTherm.set(lerp(0.25, pEx > 0.5 ? 0.92 : 0.78, Math.min(1, pCurve * 1.4)));
    }
  };
});
