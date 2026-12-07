/* Scene 2: R3.1 [HL] Ka, Kb, salts & buffers.
   Ka/Kb conjugate pair seesaw (Ka*Kb = Kw), Weak acid small-x worked CH3COOH (pH 2.73),
   4-row Salt Hydrolysis Matrix (NaCl, CH3COONa, NH4Cl, Fe3+/Al3+),
   SHOWPIECE Live Animated Acidic Buffer Shield (CH3COOH/CH3COO- intercepting H+ and OH-
   while live pH gauge barely budges), Henderson-Hasselbalch panel, Partial Neutralisation
   worked board (pH 4.58), and Real-world Human Arterial Blood Buffer (pH 7.35-7.45). */
scene('buffers', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Ka, Kb & Conjugate Pair Link ('kakb1')
  const kkG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, kkG);
  T(kkG, 0, -168, '[HL] WEAK ACID & BASE CONSTANTS — K_a, K_b, pK_a, pK_b', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -322, y: -130, width: 308, height: 152, rx: 14, fill: 'rgba(244,63,94,0.14)', stroke: '#FB7185', 'stroke-width': 2.8 }, kkG);
  T(kkG, -168, -94, 'WEAK ACID (K_a)', { size: 20, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(kkG, -168, -56, 'K_a = [H⁺][A⁻] / [HA]', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kkG, -168, -22, 'pK_a = −log₁₀(K_a)', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(kkG, -168, 8, 'Larger K_a (smaller pK_a) = stronger!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 14, y: -130, width: 308, height: 152, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.8 }, kkG);
  T(kkG, 168, -94, 'WEAK BASE (K_b)', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(kkG, 168, -56, 'K_b = [BH⁺][OH⁻] / [B]', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kkG, 168, -22, 'pK_b = −log₁₀(K_b)', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(kkG, 168, 8, 'Larger K_b (smaller pK_b) = stronger!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -322, y: 44, width: 644, height: 144, rx: 16, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, kkG);
  T(kkG, 0, 82, 'CONJUGATE PAIR LINK AT 298 K', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(kkG, 0, 118, 'K_a × K_b = K_w = 1.00 × 10⁻¹⁴    ·    pK_a + pK_b = 14.00', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kkG, 0, 158, 'Stronger acid  ⇒  weaker conjugate base!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Weak Acid Small-x Worked Example ('weak1')
  const wkSteps = ibchmSteps(d.fg, '[HL] WORKED: 0.200 M CH₃COOH (K_a = 1.74 × 10⁻⁵)', [
    ['ASSUME', '**[H⁺] = [A⁻] = x** & **[HA] ≈ 0.200** (< 5%)'],
    ['FORMULA', '**[H⁺] ≈ √(K_a × c)**  (base: **√(K_b × c)**)'],
    ['SOLVE x', '√(1.74×10⁻⁵ × 0.200) = **1.865 × 10⁻³ M** (0.93%)'],
    ['GET pH', 'pH = −log₁₀(1.865 × 10⁻³) = **2.73** (2 d.p.)'],
  ], { w: 720, stroke: IBCHM.gold });

  // 3. Salt Hydrolysis 4-Row Matrix ('salt1')
  const saltG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, saltG);
  T(saltG, 0, -174, '[HL] SALT HYDROLYSIS — WHY SALTS ARE NOT ALWAYS pH 7', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sRows = [
    ['Strong + Strong', 'NaCl, KNO₃', 'Neither ion hydrolyses water', 'NEUTRAL (7)', '#56D69B'],
    ['Weak A + Strong B', 'CH₃COONa', 'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻', 'BASIC (> 7)', '#38BDF8'],
    ['Strong A + Weak B', 'NH₄Cl', 'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺', 'ACIDIC (< 7)', '#FB7185'],
    ['High-charge M³⁺', 'FeCl₃, Al³⁺', '[Fe(H₂O)₆]³⁺ ⇌ [Fe(H₂O)₅OH]²⁺ + H⁺', 'ACIDIC (< 7)', '#F59E0B'],
  ].map(([par, ex, eq, res, col], i) => {
    const ry = -114 + i * 82;
    const rg = G(saltG);
    E('rect', { x: -332, y: ry - 28, width: 664, height: 68, rx: 12, fill: 'rgba(30,41,59,0.75)', stroke: col, 'stroke-width': 2.2 }, rg);
    T(rg, -318, ry - 4, par, { size: 15.5, weight: 800, fill: col });
    T(rg, -318, ry + 20, ex, { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });
    T(rg, -148, ry + 8, eq, { size: 16, weight: 700, fill: '#E2E8F0', font: FB });
    E('rect', { x: 200, y: ry - 18, width: 120, height: 44, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, 260, ry + 9, res, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    return rg;
  });

  // 4. SHOWPIECE: Animated Acidic Buffer Shield ('buf1')
  const bufG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, bufG);
  T(bufG, 0, -176, '[HL] BUFFER SOLUTION — TWO RESERVOIRS RESIST pH CHANGE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left reservoir: Conjugate Base CH3COO-
  E('rect', { x: -332, y: -136, width: 238, height: 226, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, bufG);
  T(bufG, -213, -102, 'CONJUGATE BASE', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(bufG, -213, -72, 'CH₃COO⁻ Reservoir', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const hDart = chip(bufG, '+ H⁺ (acid)', { size: 16, fill: '#991B1B', stroke: '#EF4444', sw: 2, color: '#FFFFFF' });
  tr(hDart, -213, -24);
  T(bufG, -213, 28, 'Mopped up:', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(bufG, -213, 56, 'CH₃COO⁻ + H⁺\n→ CH₃COOH', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Center live pH Shield Meter
  E('rect', { x: -78, y: -120, width: 156, height: 194, rx: 18, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3.5 }, bufG);
  T(bufG, 0, -84, 'LIVE pH', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const phRead = T(bufG, 0, -24, '4.76', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bufG, 0, 14, 'BARELY\nMOVES!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bufMeter = meter(bufG, { w: 120, h: 14, color: '#56D69B' }); tr(bufMeter, -60, 48);

  // Right reservoir: Weak Acid CH3COOH
  E('rect', { x: 94, y: -136, width: 238, height: 226, rx: 16, fill: 'rgba(245,158,11,0.14)', stroke: '#FBBF24', 'stroke-width': 3 }, bufG);
  T(bufG, 213, -102, 'WEAK ACID', { size: 17, weight: 800, anchor: 'middle', fill: '#FCD34D' });
  T(bufG, 213, -72, 'CH₃COOH Reservoir', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const ohDart = chip(bufG, '+ OH⁻ (base)', { size: 16, fill: '#1E3A8A', stroke: '#38BDF8', sw: 2, color: '#FFFFFF' });
  tr(ohDart, 213, -24);
  T(bufG, 213, 28, 'Neutralised:', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(bufG, 213, 56, 'CH₃COOH + OH⁻\n→ CH₃COO⁻ + H₂O', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Basic buffer strip at bottom
  E('rect', { x: -332, y: 112, width: 664, height: 86, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, bufG);
  T(bufG, 0, 146, 'BASIC BUFFER (NH₃ + NH₄Cl):   NH₃ + H⁺ → NH₄⁺   ·   NH₄⁺ + OH⁻ → NH₃ + H₂O', { size: 17, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(bufG, 0, 176, 'Make acidic buffer directly OR from excess weak acid + strong base!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Henderson-Hasselbalch Centerpiece ('hh1')
  const hhG = G(d.fg);
  E('rect', { x: -350, y: -205, width: 700, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, hhG);
  T(hhG, 0, -158, '[HL] HENDERSON–HASSELBALCH EQUATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -312, y: -118, width: 624, height: 92, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 3 }, hhG);
  T(hhG, 0, -68, 'pH = pK_a + log₁₀( [A⁻] / [HA] )', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hhG, 0, -36, 'Basic buffer:  pOH = pK_b + log₁₀([BH⁺] / [B])   →   pH = 14.00 − pOH', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  E('rect', { x: -312, y: -6, width: 300, height: 118, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, hhG);
  T(hhG, -162, 32, 'TOTAL VOLUME CANCELS', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(hhG, -162, 68, 'Plug in MOLES n(A⁻) / n(HA)\ndirectly after mixing!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 12, y: -6, width: 300, height: 118, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, hhG);
  T(hhG, 162, 32, 'MAX BUFFER CAPACITY', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hhG, 162, 68, '[HA] = [A⁻]  ⇒  pH = pK_a\nEffective zone: pK_a ± 1', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const hhChip = chip(hhG, 'Ratio [A⁻]/[HA] barely moves on small H⁺/OH⁻ additions → constant pH!', { size: 17.5, fill: '#1E293B', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(hhChip, 0, 152);

  // 6. Worked Partial Neutralisation Buffer ('part1')
  const partSteps = ibchmSteps(d.fg, '[HL] BUFFER BY PARTIAL NEUTRALISATION (pK_a = 4.76)', [
    ['INITIAL n', 'HA: **0.0100 mol**  ·  NaOH: **0.00400 mol**'],
    ['REACT OH⁻', 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O (100%)'],
    ['FINAL MOL', 'Left: **0.00600 mol HA** · Made: **0.00400 mol A⁻**'],
    ['H–H pH', '4.76 + log₁₀(0.004/0.006) = 4.76 − 0.176 = **4.58**'],
  ], { w: 720, stroke: IBCHM.teal });

  // 7. Human Arterial Blood Buffer ('blood1')
  const bldG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, bldG);
  T(bldG, 0, -148, '[HL] REAL-WORLD OPEN BUFFER — HUMAN ARTERIAL BLOOD', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const bldPill = chip(bldG, 'Arterial Blood pH = 7.35 – 7.45  (Target 7.40)', { size: 21, fill: '#7F1D1D', stroke: '#EF4444', sw: 3, color: '#FFE45C' });
  tr(bldPill, 0, -86);
  T(bldG, 0, -24, 'CO₂(g) + H₂O(l)  ⇌  H₂CO₃(aq)  ⇌  H⁺(aq) + HCO₃⁻(aq)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -310, y: 18, width: 292, height: 132, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, bldG);
  T(bldG, -164, 54, 'LUNGS (Seconds)', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(bldG, -164, 90, 'Rapidly exhale CO₂\nto adjust [H₂CO₃]', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 18, y: 18, width: 292, height: 132, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, bldG);
  T(bldG, 164, 54, 'KIDNEYS (Hours)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bldG, 164, 90, 'Regulate [HCO₃⁻] &\nprevent fatal acidosis!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('weak1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('salt1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('buf1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('hh1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('part1') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('blood1') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(kkG, at('kakb1') + 0.05, end('kakb1') + 0.2, 780, 380);
  d.pop(wkSteps, at('weak1') + 0.05, end('weak1') + 0.2, 780, 385);
  d.pop(saltG, at('salt1') + 0.05, end('salt1') + 0.2, 780, 382);
  d.pop(bufG, at('buf1') + 0.05, end('buf1') + 0.25, 780, 382);
  d.pop(hhG, at('hh1') + 0.05, end('hh1') + 0.2, 780, 380);
  d.pop(partSteps, at('part1') + 0.05, end('part1') + 0.2, 780, 385);
  d.pop(bldG, at('blood1') + 0.05, end('blood1') + 0.25, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('weak1') && t <= end('weak1') + 0.3) {
      const f = clamp((t - at('weak1')) / Math.max(1, end('weak1') - at('weak1')));
      wkSteps.step(1 + f * 4.5);
    }
    if (t >= at('salt1') && t <= end('salt1') + 0.3) {
      const f = clamp((t - at('salt1')) / Math.max(1, end('salt1') - at('salt1')));
      sRows.forEach((rg, i) => op(rg, clamp(f * 6.0 - i)));
    }
    if (t >= at('buf1') && t <= end('buf1') + 0.3) {
      const osc = Math.sin((t - at('buf1')) * 3.2);
      setText(phRead, (4.76 + osc * 0.02).toFixed(2));
      bufMeter.set(0.5 + osc * 0.04);
      tr(hDart, -213 + Math.sin(t * 4) * 5, -24);
      tr(ohDart, 213 - Math.sin(t * 4) * 5, -24);
    }
    if (t >= at('part1') && t <= end('part1') + 0.3) {
      const f = clamp((t - at('part1')) / Math.max(1, end('part1') - at('part1')));
      partSteps.step(1 + f * 4.5);
    }
  };
});
