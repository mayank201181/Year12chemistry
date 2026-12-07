/* Scene 5: R1.4 Entropy & Gibbs free energy [HL].
   Endothermic cold-pack NH₄NO₃ & melting ice with live ordered-to-dispersed particleBox,
   Entropy definition (J K⁻¹ mol⁻¹, S⊖(element) > 0), 4-rule ΔS predictor, Second Law ->
   ΔG = ΔH - TΔS, SHOWPIECE #1 HL Unit-Trap Alarm (÷ 1000 & Kelvin), Limestone worked
   calculator (298 K + crossover 1106 K), and ΔG_f⊖ methane combustion worked board. */
scene('entropy', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Cold-Pack Mystery & Live Entropy Particle Box ('coldpk')
  const cpG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, cpG);
  T(cpG, 0, -168, 'ENDOTHERMIC YET SPONTANEOUS?  [HL]', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pbOrd = particleBox(cpG, 210, 175, { n: 20, r: 10, color: '#38BDF8', dark: '#0369A1', state: 'solid', seed: 41 });
  tr(pbOrd, -285, -108);
  const pbDis = particleBox(cpG, 210, 175, { n: 16, r: 10, color: '#A78BFA', dark: '#6D28D9', state: 'gas', seed: 52 });
  tr(pbDis, 75, -108);
  arrow(cpG, -52, -20, 52, -20, { color: '#FFE45C', width: 5, head: 15 });
  T(cpG, 0, -38, 'ΔS > 0', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cpG, -180, 96, 'Ordered solid crystal', { size: 18, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(cpG, 180, 96, 'Dispersed particles!', { size: 18, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });
  const cpNote = chip(cpG, 'Ice melting (+6.0) & Cold-pack NH₄NO₃ (+25.7 kJ mol⁻¹) — driven by ENTROPY!', { size: 17, fill: '#1E293B', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(cpNote, 0, 158);

  // 2. Entropy Definition & Non-Zero Elements ('ent1')
  const entCard = ibchmCard(d.fg,
    '**ENTROPY (S) [HL] — Units: J K⁻¹ mol⁻¹ (JOULES!)**\nMeasures dispersal of energy & matter (accessible microstates).\n**ΔS⊖ = Σ S⊖(products) − Σ S⊖(reactants)**\n• **Elements DO NOT have S⊖ = 0 at 298 K!** (0 only for a perfect crystal at 0 K)',
    { w: 715, size: 22, tab: 'ENTROPY DEFINITION', tabCol: '#6D28D9', stroke: IBCHM.violet, boldFill: '#FFE45C' });

  // 3. Predicting Sign of ΔS⊖ ('pred1')
  const predSteps = ibchmSteps(d.fg, 'PREDICTING THE SIGN OF ΔS⊖ WITHOUT DATA [HL]', [
    ['1. Δn_gas', '**Dominates!** CaCO₃ (ΔS > 0); Haber 4→2 (< 0)'],
    ['2. STATE', '**S(gas) ≫ S(liquid) > S(solid)**'],
    ['3. DISSOLVE', 'Usually **ΔS > 0** (except tiny **Mg²⁺ / Al³⁺**)'],
    ['4. T & SIZE', 'Higher **T** & larger flexible molecules → ↑S'],
  ], { w: 720, stroke: IBCHM.accent });

  // 4. Second Law -> Gibbs Free Energy ('gibbs1')
  const gbG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, gbG);
  T(gbG, 0, -162, 'GIBBS FREE ENERGY — SECOND LAW IN ONE EQUATION [HL]', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -245, y: -128, width: 490, height: 80, rx: 16, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', 'stroke-width': 3.5 }, gbG);
  T(gbG, 0, -76, 'ΔG⊖  =  ΔH⊖  −  T ΔS⊖', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gbG, 0, -18, 'From 2nd Law:   −T ΔS_universe = ΔH − TΔS = ΔG', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Three outcome boxes
  [[-222, 'ΔG < 0', 'SPONTANEOUS\n(feasible forward)', '#56D69B', 'rgba(20,83,45,0.45)'],
   [0, 'ΔG = 0', 'EQUILIBRIUM\nT = ΔH / ΔS', '#FFE45C', 'rgba(120,53,15,0.45)'],
   [222, 'ΔG > 0', 'NON-SPONT.\n(reverse feasible)', '#FCA5A5', 'rgba(127,29,29,0.45)']].forEach(([cx, head, sub, col, fill]) => {
    E('rect', { x: cx - 100, y: 12, width: 200, height: 152, rx: 14, fill, stroke: col, 'stroke-width': 3 }, gbG);
    T(gbG, cx, 56, head, { size: 26, weight: 800, anchor: 'middle', fill: col });
    T(gbG, cx, 102, sub, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  // 5. SHOWPIECE: #1 HL Unit-Trap Alarm ('unit1')
  const trapG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#EF4444', 'stroke-width': 4.5 }, trapG);
  T(trapG, 0, -166, '⚠  #1 HL IB EXAM TRAP — UNIT MISMATCH  ⚠', { size: 24, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Three unit boxes
  E('rect', { x: -315, y: -120, width: 185, height: 118, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, trapG);
  T(trapG, -222, -78, 'ΔH⊖', { size: 30, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(trapG, -222, -32, 'kJ mol⁻¹', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: -95, y: -120, width: 190, height: 118, rx: 14, fill: 'rgba(245,183,49,0.2)', stroke: '#F5B731', 'stroke-width': 3.5 }, trapG);
  T(trapG, 0, -78, 'T', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trapG, 0, -32, 'KELVIN!\n(°C + 273)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: 125, y: -120, width: 190, height: 118, rx: 14, fill: 'rgba(239,68,68,0.25)', stroke: '#EF4444', 'stroke-width': 3.5 }, trapG);
  T(trapG, 220, -78, 'ΔS⊖', { size: 30, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(trapG, 220, -32, 'J K⁻¹ mol⁻¹\nMUST ÷ 1000!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const divGate = chip(trapG, 'ΔG  =  ΔH  −  T × (ΔS ÷ 1000)', { size: 26, fill: '#78350F', stroke: '#FFE45C', sw: 3.5, color: '#FFFFFF' });
  tr(divGate, 0, 58);

  const mnem = chip(trapG, 'Good Honey Tastes Sweet — and Divide S by 1000!', { size: 21, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFE45C' });
  tr(mnem, 0, 146);

  // 6. Worked Example: Limestone Thermal Decomposition ('lime1')
  const limeSteps = ibchmSteps(d.fg, 'LIMESTONE REDEMPTION [HL]: CaCO₃ → CaO + CO₂', [
    ['1. FIND ΔS', '(40 + 214) − 93 = **+161 J K⁻¹ mol⁻¹**'],
    ['2. ÷ 1000!', 'ΔS = 161 / 1000 = **+0.161 kJ K⁻¹ mol⁻¹**'],
    ['3. AT 298 K', 'ΔG = +178 − 47.98 = **+130 kJ mol⁻¹** (no!)'],
    ['4. CROSSOVER', 'T = 178 / 0.161 = **1106 K ≈ 1110 K** (833 °C)'],
  ], { w: 720, stroke: IBCHM.gold });

  // 7. Worked Example: ΔG⊖ from ΔG_f⊖ ('dgf1')
  const dgfSteps = ibchmSteps(d.fg, 'GIBBS FORMATION [HL]: CH₄ + 2O₂ → CO₂ + 2H₂O(l)', [
    ['ELEMENTS', 'Like ΔH_f⊖: **ΔG_f⊖[O₂(g)] = 0 kJ mol⁻¹**!'],
    ['PRODUCTS', '−394 + 2(−237) = **−868 kJ mol⁻¹**'],
    ['REACTANTS', 'CH₄ (−51) + 2(0) = **−51 kJ mol⁻¹**'],
    ['P − R', 'ΔG⊖ = −868 − (−51) = **−817 kJ mol⁻¹**!'],
  ], { w: 720, stroke: IBCHM.teal });

  d.shot(0, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('ent1') - 0.05, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('pred1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('gibbs1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('unit1') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('lime1') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('dgf1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.shake(at('unit1') + 0.15, 7);

  d.pop(cpG, at('coldpk') + 0.05, end('coldpk') + 0.2, 780, 380);
  d.pop(entCard, at('ent1') + 0.05, end('ent1') + 0.2, 780, 375);
  d.pop(predSteps, at('pred1') + 0.05, end('pred1') + 0.2, 780, 385);
  d.pop(gbG, at('gibbs1') + 0.05, end('gibbs1') + 0.2, 780, 380);
  d.pop(trapG, at('unit1') + 0.05, end('unit1') + 0.2, 785, 380);
  d.pop(limeSteps, at('lime1') + 0.05, end('lime1') + 0.2, 780, 385);
  d.pop(dgfSteps, at('dgf1') + 0.05, end('dgf1') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('coldpk') && t <= end('coldpk') + 0.3) {
      pbOrd.set('solid', t, 0.3);
      pbDis.set('gas', t, 0.75);
    }
    if (t >= at('pred1') && t <= end('pred1') + 0.3) {
      const f = clamp((t - at('pred1')) / Math.max(1, end('pred1') - at('pred1')));
      predSteps.step(1 + f * 4.5);
    }
    if (t >= at('unit1') && t <= end('unit1') + 0.3) {
      const pulse = 1 + 0.04 * Math.sin(t * 9);
      tr(divGate, 0, 58, pulse);
    }
    if (t >= at('lime1') && t <= end('lime1') + 0.3) {
      const f = clamp((t - at('lime1')) / Math.max(1, end('lime1') - at('lime1')));
      limeSteps.step(1 + f * 4.5);
    }
    if (t >= at('dgf1') && t <= end('dgf1') + 0.3) {
      const f = clamp((t - at('dgf1')) / Math.max(1, end('dgf1') - at('dgf1')));
      dgfSteps.step(1 + f * 4.5);
    }
  };
});
