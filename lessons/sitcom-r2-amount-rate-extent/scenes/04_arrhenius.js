/* Scene 4: R2.2 The Arrhenius equation [HL].
   Exponential k = A e^(-Ea/RT) anatomy (T in Kelvin, R = 8.31, Ea in J mol-1),
   y = mx + c linearisation, SHOWPIECE Live Animated Arrhenius Plot (ln k vs 1/T with
   gradient triangle -Ea/R, y-intercept ln A, and gentler catalysed slope), Two-Temperature
   formula eliminating A, Worked 300 K -> 330 K calculator (Ea = 57.0 kJ mol-1), and
   30–250 kJ mol-1 Sanity-Check Gauge. */
scene('arrhenius', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Exponential Arrhenius Anatomy ('exp1')
  const expG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, expG);
  T(expG, 0, -162, 'THE ARRHENIUS EQUATION  [HL]', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -245, y: -124, width: 490, height: 84, rx: 16, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', 'stroke-width': 3.5 }, expG);
  T(expG, 0, -68, 'k  =  A · e^(−E_a / R T)', { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: -318, y: -16, width: 304, height: 144, rx: 14, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 2.8 }, expG);
  T(expG, -166, 18, 'A  (Pre-exponential)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(expG, -166, 52, 'Collision frequency ×\nsteric orientation factor\n(same units as k!)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 14, y: -16, width: 304, height: 144, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.8 }, expG);
  T(expG, 166, 18, 'MANDATORY SI UNITS!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(expG, 166, 52, '• T in **KELVIN** (°C + 273)\n• R = **8.31 J K⁻¹ mol⁻¹**\n• E_a in **J mol⁻¹** (NOT kJ!)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const expFoot = chip(expG, 'e^(−E_a/RT) = fraction of collisions possessing E ≥ E_a!', { size: 18, fill: '#1E293B', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(expFoot, 0, 168);

  // 2 & 3. SHOWPIECE: Linearisation & Live Animated Arrhenius Plot ('lin1' + 'plot')
  const plG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, plG);
  const plHead = T(plG, 0, -188, 'LINEARISED ARRHENIUS:  ln k = (−E_a / R)(1 / T) + ln A', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // y = mx + c mapping pills along top (visible on lin1, stay compact on plot)
  const mapRow = G(plG);
  [['y = ln k', -235, '#38BDF8'], ['m = −E_a / R', -65, '#A78BFA'], ['x = 1 / T', 100, '#F5B731'], ['c = ln A', 245, '#56D69B']].forEach(([txt, cx, col]) => {
    const ch = chip(mapRow, txt, { size: 16, fill: 'rgba(30,41,59,0.9)', stroke: col, sw: 2.2, color: '#FFFFFF', padX: 12 });
    tr(ch, cx, -146);
  });

  // Plot axes: origin at (-275, 118), x goes to 135, y goes to -102
  E('line', { x1: -275, y1: 118, x2: 145, y2: 118, stroke: '#CBD5E1', 'stroke-width': 3 }, plG);
  E('line', { x1: -275, y1: 118, x2: -275, y2: -108, stroke: '#CBD5E1', 'stroke-width': 3 }, plG);
  T(plG, -65, 146, '1 / T  (K⁻¹) →', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(plG, -310, 6, 'ln k', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Uncatalysed steep violet line: (-275, -86) -> (120, 96)
  const uncatLine = E('path', { d: 'M-275,-86 L120,96', fill: 'none', stroke: '#A78BFA', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, plG);
  // Catalysed gentler green dashed line: (-275, -86) -> (120, 12)
  const catArrLine = E('path', { d: 'M-275,-86 L120,12', fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-dasharray': '9 6' }, plG);

  // Gradient triangle on uncatalysed line: (-140,-24) -> (-40,-24) -> (-40,22)
  const triG = G(plG);
  E('polygon', { points: '-140,-24 -40,-24 -40,22', fill: 'rgba(167,139,250,0.22)', stroke: '#A78BFA', 'stroke-width': 2.2 }, triG);
  T(triG, -195, 78, 'slope = −E_a / R', { size: 16.5, weight: 800, fill: '#DDD6FE' });

  // y-intercept glowing dot at (-275, -86)
  const intDot = E('circle', { cx: -275, cy: -86, r: 7.5, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, plG);
  const intLbl = T(plG, -258, -94, 'y-intercept = ln A', { size: 16, weight: 800, fill: '#FFE45C' });
  const catPlotLbl = T(plG, 18, -32, 'Catalysed\n(gentler slope!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right callout box (x = 160..338)
  const qkBox = G(plG);
  E('rect', { x: 158, y: -102, width: 178, height: 222, rx: 14, fill: 'rgba(20,83,45,0.42)', stroke: '#56D69B', 'stroke-width': 2.8 }, qkBox);
  T(qkBox, 247, -70, 'QUICK CHECK', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(qkBox, 247, -34, 'gradient =\n−6500 K\n\nE_a = −R × m\n= 6500 × 8.31\n= **54.0 kJ mol⁻¹**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const plFoot = chip(plG, 'Steeper downward slope = higher E_a = greater temperature sensitivity!', { size: 17, fill: '#1E293B', stroke: '#A78BFA', sw: 2.5, color: '#FFFFFF' });
  tr(plFoot, 0, 192);

  // 4. Two-Temperature Form ('twoT')
  const t2G = G(d.fg);
  E('rect', { x: -350, y: -200, width: 700, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, t2G);
  T(t2G, 0, -152, 'TWO-TEMPERATURE ARRHENIUS [HL] — ELIMINATING A', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -312, y: -108, width: 624, height: 90, rx: 16, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3.5 }, t2G);
  T(t2G, 0, -52, 'ln(k₂ / k₁)  =  (E_a / R) · (1/T₁ − 1/T₂)', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: -312, y: 8, width: 624, height: 112, rx: 14, fill: 'rgba(30,41,59,0.8)', stroke: '#56D69B', 'stroke-width': 2.5 }, t2G);
  T(t2G, 0, 44, 'SIGN CONSISTENCY CHECK:', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(t2G, 0, 80, 'When **T₂ > T₁**, **k₂ > k₁** ⇒ BOTH **ln(k₂/k₁) > 0** AND **(1/T₁ − 1/T₂) > 0**!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const t2Foot = chip(t2G, 'Factor A cancels cleanly — only two (T, k) pairs needed!', { size: 18, fill: '#1E293B', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(t2Foot, 0, 158);

  // 5. Worked Two-Temperature Example ('calc')
  const calcSteps = ibchmSteps(d.fg, 'WORKED ARRHENIUS [HL]: 300 K → 330 K', [
    ['DATA', '**1.20×10⁻³** (300 K) → **9.60×10⁻³ s⁻¹** (330 K)'],
    ['ln RATIO', 'ln(9.60 / 1.20) = ln(8) = **2.0794**'],
    ['1/T DIFF', '1/300 − 1/330 = **3.0303 × 10⁻⁴ K⁻¹**'],
    ['SOLVE E_a', '(2.0794×8.31)/3.0303×10⁻⁴ = **57.0 kJ mol⁻¹**'],
  ], { w: 720, stroke: IBCHM.gold });

  // 6. Sanity-Check Gauge ('check')
  const chkG = G(d.fg);
  E('rect', { x: -350, y: -200, width: 700, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.rose, 'stroke-width': 4 }, chkG);
  T(chkG, 0, -152, 'ARRHENIUS SANITY-CHECK GAUGE  [HL]', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Visual range bar from 0 to 300 kJ mol-1 (x = -300..300)
  E('rect', { x: -300, y: -74, width: 600, height: 52, rx: 12, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2.5 }, chkG);
  // Red trap zone (0..30 -> 60px)
  E('rect', { x: -300, y: -74, width: 60, height: 52, rx: 12, fill: '#EF4444', opacity: 0.78 }, chkG);
  // Green valid covalent zone (30..250 -> x = -240..200, width 440)
  E('rect', { x: -240, y: -74, width: 440, height: 52, fill: '#22C55E', opacity: 0.72 }, chkG);
  T(chkG, -20, -40, 'TYPICAL COVALENT E_a:  30 – 250 kJ mol⁻¹', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(chkG, -296, -2, '0', { size: 15, weight: 700, fill: '#FCA5A5' });
  T(chkG, -240, -2, '30', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(chkG, 200, -2, '250 kJ mol⁻¹', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Marker for 57.0 kJ mol-1 (valid) vs 0.057 (trap)
  const okPin = chip(chkG, '✓ 57.0 kJ mol⁻¹ (VALID!)', { size: 16.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(okPin, -120, -108);

  E('rect', { x: -310, y: 26, width: 620, height: 136, rx: 14, fill: 'rgba(127,29,29,0.45)', stroke: '#EF4444', 'stroke-width': 3 }, chkG);
  T(chkG, 0, 62, '✗  GOT  0.057 kJ mol⁻¹  OR  57,000 kJ mol⁻¹?', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(chkG, 0, 102, 'Check TWO usual suspects:\n1. Forgot J → kJ (÷ 1000)   ·   2. Used °C instead of Kelvin or flipped 1/T!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('lin1') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('plot') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('twoT') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('calc') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('check') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 450, s: 1.0, mood: 'deadpan' } } });

  d.pop(expG, at('exp1') + 0.05, end('exp1') + 0.2, 780, 380);
  d.pop(plG, at('lin1') + 0.05, end('plot') + 0.2, 780, 385);
  d.pop(t2G, at('twoT') + 0.05, end('twoT') + 0.2, 780, 380);
  d.pop(calcSteps, at('calc') + 0.05, end('calc') + 0.2, 780, 385);
  d.pop(chkG, at('check') + 0.05, end('check') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('lin1') && t <= end('plot') + 0.3) {
      const pL = P(t, at('lin1') + 0.3, 1.4, easeOut);
      attr(uncatLine, 'stroke-dashoffset', (1 - pL).toFixed(4));
      op(intDot, pL > 0.1 ? 1 : 0);
      op(intLbl, pL > 0.25 ? 1 : 0);

      const onPlot = t >= at('plot') - 0.05;
      op(triG, onPlot ? P(t, at('plot') + 0.2, 0.5, pop) : 0);
      op(catArrLine, onPlot ? P(t, mid('plot', 0.32), 0.7, linear) : 0);
      op(catPlotLbl, onPlot ? P(t, mid('plot', 0.42), 0.4, pop) : 0);
      op(qkBox, onPlot ? P(t, mid('plot', 0.6), 0.45, pop) : 0);
      setText(plHead, onPlot ? 'ARRHENIUS PLOT: GRADIENT = −E_a / R  ·  CATALYST = GENTLER SLOPE'
        : 'LINEARISED ARRHENIUS:  ln k = (−E_a / R)(1 / T) + ln A');
    }
    if (t >= at('calc') && t <= end('calc') + 0.3) {
      const f = clamp((t - at('calc')) / Math.max(1, end('calc') - at('calc')));
      calcSteps.step(1 + f * 4.5);
    }
  };
});
