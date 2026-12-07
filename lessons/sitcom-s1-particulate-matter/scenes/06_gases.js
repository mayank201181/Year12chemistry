/* Scene 6: S1.5 Ideal gases & real gas deviations (SL).
   SHOWPIECE 1: Twin 22.7 dm³ Balloons (2.02 g H₂ fast vs 44.01 g CO₂ slow -> same 1.00 mol & avg KE),
   IB 2025 STP (22.7 vs crossed-out 22.4) & Combined Gas Law, pV = nRT Golden Unit Box,
   Molar Mass worked steps (44.0 g mol⁻¹), Ideal assumptions + PLIGHT badge,
   SHOWPIECE 2: Animated Real vs Ideal Gas Graph (pV/nRT vs P for Ideal, H₂, N₂, CO₂). */
scene('gases', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. SHOWPIECE 1: Twin 22.7 dm³ Balloons ('ball')
  const balG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, balG);
  T(balG, 0, -186, 'AVOGADRO\'S LAW — IDENTICAL 22.7 dm³ BALLOONS AT STP', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left balloon: H2 (fast tiny dots)
  E('ellipse', { cx: -172, cy: -34, rx: 112, ry: 118, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 4 }, balG);
  E('polygon', { points: '-172,84 -184,102 -160,102', fill: '#38BDF8' }, balG);
  T(balG, -172, -110, 'H₂  (2.02 g)', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(balG, -172, 128, '1.00 mol · FAST!', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  // Right balloon: CO2 (slower heavier dots)
  E('ellipse', { cx: 172, cy: -34, rx: 112, ry: 118, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 4 }, balG);
  E('polygon', { points: '172,84 160,102 184,102', fill: '#F5B731' }, balG);
  T(balG, 172, -110, 'CO₂  (44.01 g)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(balG, 172, 128, '1.00 mol · SLOWER', { size: 19, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  // Deterministic animated gas molecules inside both balloons
  const rGen = rng(91);
  const h2Dots = [], co2Dots = [];
  for (let i = 0; i < 10; i++) {
    const ang = rGen() * TAU, rad = 20 + rGen() * 62;
    h2Dots.push({ el: E('circle', { r: 5.5, fill: '#7DD3FC' }, balG), a: ang, rad, sp: 3.6 + rGen() * 2.2, ph: rGen() * TAU });
    co2Dots.push({ el: E('circle', { r: 9.5, fill: '#F5B731', stroke: '#B45309', 'stroke-width': 2 }, balG), a: ang + 1, rad, sp: 1.0 + rGen() * 0.7, ph: rGen() * TAU });
  }
  const balChip = chip(balG, 'BOTH HOLD 6.02×10²³ MOLECULES  &  IDENTICAL AVERAGE KE (same T)!', { size: 16.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFE45C' });
  tr(balChip, 0, 184);

  // 2. IB 2025 STP & Combined Gas Law ('stp')
  const stpG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, stpG);
  T(stpG, 0, -168, 'IB FA2025 STP & COMBINED GAS LAW', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -318, y: -132, width: 636, height: 122, rx: 16, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, stpG);
  T(stpG, 0, -90, 'STP = 273 K (0 °C)  and  100 kPa', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(stpG, -88, -36, 'V_m  =  22.7 dm³ mol⁻¹', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(stpG, 210, -36, '22.4', { size: 30, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const x224 = strike(stpG, 166, -44, 254, '#FF6B6B');
  // Combined gas law box
  E('rect', { x: -318, y: 18, width: 636, height: 158, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, stpG);
  T(stpG, 0, 62, 'p₁ V₁ / T₁   =   p₂ V₂ / T₂     (T strictly in KELVIN!)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stpG, 0, 108, 'Boyle: p ∝ 1/V (const T)   ·   Charles: V ∝ T (const p)', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(stpG, 0, 144, 'Gay-Lussac: p ∝ T (const V)', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 3. pV = nRT Golden Unit-Check Box ('pvunit')
  const pvG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, pvG);
  T(pvG, 0, -162, 'IDEAL GAS EQUATION — GOLDEN UNIT-CHECK BOX', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pvG, 0, -108, 'p V  =  n R T      (R = 8.31 J K⁻¹ mol⁻¹)', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Two valid unit pairs side by side
  E('rect', { x: -318, y: -68, width: 298, height: 148, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, pvG);
  T(pvG, -169, -28, 'STANDARD SI SET', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(pvG, -169, 12, 'p in Pa\nV in m³\nT in K', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 20, y: -68, width: 298, height: 148, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, pvG);
  T(pvG, 169, -28, 'IB SHORTCUT SET', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pvG, 169, 12, 'p in kPa\nV in dm³\nT in K', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(pvG, 0, 118, 'Why?  1 kPa × 1 dm³ = 10³ Pa × 10⁻³ m³ = 1 J !', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const pvWarn = chip(pvG, '✗ NEVER MIX kPa WITH cm³ OR TEMPERATURE IN °C!', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(pvWarn, 0, 166);

  // 4. Worked Molar Mass Steps ('molar')
  const molSteps = ibchmSteps(d.fg, 'MOLAR MASS FROM pV = nRT   (M = mRT / pV)', [
    ['UNITS', 'p = **100.0 kPa** · V = **0.496 dm³** · T = **298.15 K**'],
    ['MOLES n', 'n = (100.0 × 0.496) ÷ (8.31 × 298.15)'],
    ['EVALUATE', 'n = 49.6 ÷ 2477.63  =  **0.02002 mol**'],
    ['MOLAR MASS', 'M = 0.880 ÷ 0.02002  =  **44.0 g mol⁻¹** (CO₂!)'],
  ], { w: 720, stroke: IBCHM.accent });

  // 5. Ideal Gas Assumptions + PLIGHT ('ideal')
  const cIdeal = ibchmCard(d.fg,
    '**TWO IDEAL GAS ASSUMPTIONS:**\n1. Gas particles have **negligible volume** vs the container\n2. **Zero intermolecular forces** (perfectly elastic collisions)\n\n**PLIGHT:** **P**ressure **L**ow · **I**deal **G**as · **H**igh **T**emperature!',
    { w: 710, size: 24, tab: 'WHEN GASES ACT IDEAL', tabCol: '#0F766E', stroke: IBCHM.good, boldFill: '#FFE45C' });

  // 6. SHOWPIECE 2: Animated Real vs Ideal Gas Graph ('real1' + 'real2')
  const realG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.rose, 'stroke-width': 4 }, realG);
  const realHead = T(realG, 0, -188, 'REAL vs IDEAL GAS — pV / nRT AGAINST PRESSURE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: x = -275..285, y = -135..125; Ideal Z=1.0 at y = 0
  E('line', { x1: -275, y1: 125, x2: 295, y2: 125, stroke: '#94A3B8', 'stroke-width': 3 }, realG);
  E('line', { x1: -275, y1: 125, x2: -275, y2: -135, stroke: '#94A3B8', 'stroke-width': 3 }, realG);
  T(realG, 10, 156, 'Pressure p (increasing →)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(realG, -290, 6, '1.0', { size: 18, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  T(realG, -290, -110, 'pV/nRT', { size: 15, weight: 800, anchor: 'end', fill: '#94A3B8', font: FB });

  // Ideal dashed line at y = 0
  E('line', { x1: -275, y1: 0, x2: 290, y2: 0, stroke: '#94A3B8', 'stroke-width': 3, 'stroke-dasharray': '10 6' }, realG);
  T(realG, 240, -12, 'Ideal gas', { size: 17, weight: 800, fill: '#CBD5E1' });

  // Curves (matching guide.ts geometry scaled cleanly to our axes!)
  const pH2 = E('path', { d: 'M-275,0 Q-20,-24 265,-106', fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, realG);
  const pN2 = E('path', { d: 'M-275,0 C-175,24 -35,2 265,-74', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, realG);
  const pCO2 = E('path', { d: 'M-275,0 C-155,78 15,72 265,-38', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, realG);

  const lH2 = T(realG, 276, -102, 'H₂', { size: 19, weight: 800, fill: '#56D69B' });
  const lN2 = T(realG, 276, -68, 'N₂', { size: 19, weight: 800, fill: '#38BDF8' });
  const lCO2 = T(realG, 276, -32, 'CO₂', { size: 19, weight: 800, fill: '#FF6B6B' });

  // Region callout pills
  const dipPill = chip(realG, 'LOW T / MOD P: IMFs pull inward → pV/nRT < 1 (NH₃, CO₂)', { size: 15, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(dipPill, 0, 100);
  const risePill = chip(realG, 'HIGH P: Finite particle volume → pV/nRT > 1 (He Trimix near ideal)', { size: 14.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(risePill, -4, -148);

  const realBot = T(realG, 0, 198, 'Deviate MOST at HIGH pressure & LOW temperature!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('stp') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('pvunit') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('molar') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ideal') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('real1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('real2') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(balG, at('ball') + 0.05, end('ball') + 0.2, 780, 385);
  d.pop(stpG, at('stp') + 0.05, end('stp') + 0.2, 780, 385);
  d.pop(pvG, at('pvunit') + 0.05, end('pvunit') + 0.2, 780, 385);
  d.pop(molSteps, at('molar') + 0.05, end('molar') + 0.2, 780, 385);
  d.pop(cIdeal, at('ideal') + 0.05, end('ideal') + 0.2, 785, 380);
  d.pop(realG, at('real1') + 0.05, end('real2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('ball') && t <= end('ball') + 0.3) {
      h2Dots.forEach(p => {
        const x = -172 + Math.cos(t * p.sp + p.ph) * p.rad;
        const y = -34 + Math.sin(t * p.sp * 1.15 + p.a) * (p.rad * 0.88);
        attr(p.el, 'cx', x); attr(p.el, 'cy', y);
      });
      co2Dots.forEach(p => {
        const x = 172 + Math.cos(t * p.sp + p.ph) * p.rad;
        const y = -34 + Math.sin(t * p.sp * 1.1 + p.a) * (p.rad * 0.88);
        attr(p.el, 'cx', x); attr(p.el, 'cy', y);
      });
    }
    if (t >= at('stp') && t <= end('stp') + 0.3) {
      x224.set(P(t, at('stp') + 0.8, 0.4, easeOut));
    }
    if (t >= at('molar') && t <= end('molar') + 0.3) {
      const f = clamp((t - at('molar')) / Math.max(1, end('molar') - at('molar')));
      molSteps.step(1 + f * 4.5);
    }
    if (t >= at('real1')) {
      const on2 = t >= at('real2') - 0.05;
      const pDraw = P(t, at('real1') + 0.2, 2.0, easeOut);
      attr(pCO2, 'stroke-dashoffset', (1 - pDraw).toFixed(4));
      attr(pN2, 'stroke-dashoffset', (1 - clamp(pDraw * 1.1)).toFixed(4));
      attr(pH2, 'stroke-dashoffset', (1 - clamp(pDraw * 1.2)).toFixed(4));
      const lblOp = P(t, at('real1') + 1.6, 0.35);
      op(lH2, lblOp); op(lN2, lblOp); op(lCO2, lblOp);
      op(dipPill, on2 ? 0.35 : P(t, at('real1') + 0.8, 0.4));
      op(risePill, on2 ? P(t, at('real2') + 0.1, 0.4) : 0);
      setText(realHead, on2 ? 'VERY HIGH PRESSURE: FINITE PARTICLE VOLUME → pV/nRT > 1'
        : 'LOW TEMP / MOD P: ATTRACTIONS PULL INWARD → pV/nRT < 1');
      setText(realBot, on2 ? 'Deep-sea Trimix uses tiny non-polar He to stay closer to ideal at 1100 kPa!'
        : 'Real gases deviate MOST at HIGH pressure & LOW temperature!');
    }
  };
});
