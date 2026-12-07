/* Scene 1: R3.1 Bronsted-Lowry, pH & strength (SL).
   Animated H+ transfer & conjugate pairs, Amphiprotic vs Amphoteric comparison,
   Endothermic Kw & log pH scale, Hot-water 323 K (pH 6.63 neutral) worked board + thermometer,
   Ba(OH)2 diprotic worked steps, SHOWPIECE Strong HCl vs Weak CH3COOH animated beakers +
   conductivity meters, and Acid Rain (< 5.6) & Ocean Acidification pH spectrum. */
scene('acids', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Bronsted-Lowry Proton Transfer & Conjugate Pairs ('bl1')
  const blG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, blG);
  T(blG, 0, -172, 'BRØNSTED–LOWRY PROTON TRANSFER & CONJUGATE PAIRS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(blG, 0, -140, 'Acid = H⁺ Donor   ·   Base = H⁺ Acceptor   ·   Pairs differ by ONE H⁺', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Equation boxes
  const boxEq = (x, y, txt, sub, col) => {
    E('rect', { x: x - 76, y: y - 34, width: 152, height: 68, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: col, 'stroke-width': 3 }, blG);
    T(blG, x, y - 4, txt, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(blG, x, y + 22, sub, { size: 15, weight: 700, anchor: 'middle', fill: col, font: FB });
  };
  boxEq(-240, -24, 'CH₃COOH', 'Acid 1', '#F43F5E');
  T(blG, -142, -18, '+', { size: 28, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  boxEq(-44, -24, 'H₂O', 'Base 2', '#38BDF8');
  T(blG, 56, -18, '⇌', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  boxEq(154, -24, 'CH₃COO⁻', 'Conj. Base 1', '#FB7185');
  T(blG, 246, -18, '+', { size: 26, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // Put H3O+ neatly inside right margin
  E('rect', { x: 260, y: -58, width: 84, height: 68, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#7DD3FC', 'stroke-width': 3 }, blG);
  T(blG, 302, -28, 'H₃O⁺', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(blG, 302, -2, 'Conj. A2', { size: 14, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Proton transfer arrow from CH3COOH to H2O
  const hArr = arrow(blG, -220, -64, -60, -64, { color: '#FFE45C', width: 4, head: 13, bend: -22 });
  T(blG, -140, -96, 'H⁺ transferred', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Conjugate pair brackets underneath
  E('path', { d: 'M-240,12 L-240,56 L154,56 L154,12', fill: 'none', stroke: '#FB7185', 'stroke-width': 3 }, blG);
  T(blG, -43, 48, 'Pair 1 (differs by 1 H⁺)', { size: 16, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  E('path', { d: 'M-44,12 L-44,94 L302,94 L302,12', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3 }, blG);
  T(blG, 129, 86, 'Pair 2 (differs by 1 H⁺)', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  const blTrap = chip(blG, '✗ TRAP: H₂CO₃ / CO₃²⁻ is NOT a conjugate pair (differs by 2 H⁺)!', { size: 18, fill: '#7F1D1D', stroke: '#EF4444', sw: 2.5, color: '#FFE45C' });
  tr(blTrap, 0, 158);

  // 2. Amphiprotic vs Amphoteric ('amph1')
  const cAmph = ibchmCompare(d.fg,
    { title: 'AMPHIPROTIC (Narrower)', col: '#A78BFA', body: 'Can BOTH **donate** AND **accept** a proton (**H⁺**).\nNeeds removable **H** + **lone pair**.\nExamples:\n**H₂O, HCO₃⁻, HSO₄⁻, H₂PO₄⁻**' },
    { title: 'AMPHOTERIC (Broader)', col: '#56D69B', body: 'Reacts with BOTH **acids** and **bases**.\nEvery amphiprotic species is amphoteric — NOT vice versa!\nMetal oxides **Al₂O₃, ZnO**: amphoteric, **no H⁺**!' },
    { w: 720 });

  // 3. Kw & Logarithmic pH Scale ('kw1')
  const kwG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, kwG);
  T(kwG, 0, -162, 'IONIC PRODUCT OF WATER & THE LOGARITHMIC pH SCALE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -128, width: 630, height: 74, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.8 }, kwG);
  T(kwG, 0, -96, 'H₂O(l) ⇌ H⁺(aq) + OH⁻(aq)   (Endothermic, ΔH > 0)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kwG, 0, -68, 'K_w = [H⁺][OH⁻] = 1.00 × 10⁻¹⁴  at 298 K   ·   pK_w = 14.00', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -315, y: -34, width: 302, height: 122, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.8 }, kwG);
  T(kwG, -164, 4, 'pH = −log₁₀[H⁺]', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kwG, -164, 38, '[H⁺] = 10^(−pH)', { size: 21, weight: 700, anchor: 'middle', fill: '#DDD6FE' });
  T(kwG, -164, 68, 'pH + pOH = 14.00 (298 K)', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 13, y: -34, width: 302, height: 122, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.8 }, kwG);
  T(kwG, 164, 4, 'BASE-10 LOG SCALE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kwG, 164, 38, '−1.0 pH unit  =  10× [H⁺]', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kwG, 164, 68, '−2.0 pH units = 100× [H⁺]', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  const kwFoot = chip(kwG, '10× dilution shifts strong acid/base pH by 1.0 toward 7 (never past 7!)', { size: 18, fill: '#1E293B', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(kwFoot, 0, 148);

  // 4. Hot Pure Water at 323 K (50 C) Worked Board ('hot1')
  const hotG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.rose, 'stroke-width': 4 }, hotG);
  T(hotG, 0, -162, 'WORKED EXAMPLE: PURE WATER AT 323 K (50 °C)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hotTherm = thermometer(hotG, 185, '#EF4444'); tr(hotTherm, -268, 92);
  T(hotG, -268, 134, '50 °C', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  E('rect', { x: -190, y: -120, width: 505, height: 222, rx: 16, fill: 'rgba(30,41,59,0.75)', stroke: '#475569', 'stroke-width': 2.5 }, hotG);
  T(hotG, -166, -78, '1. Pure water ⇒ **[H⁺] = [OH⁻]**', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(hotG, -166, -32, '2. At 323 K, K_w rises to **5.48 × 10⁻¹⁴** (endo!)', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#F5B731', font: FB });
  T(hotG, -166, 14, '3. [H⁺] = √(5.48 × 10⁻¹⁴) = **2.341 × 10⁻⁷ M**', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#A78BFA', font: FB });
  T(hotG, -166, 60, '4. pH = −log₁₀(2.341 × 10⁻⁷) = **6.63**', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const hotBadge = chip(hotG, '✓ STRICTLY NEUTRAL: Neutrality means [H⁺] = [OH⁻], NOT pH = 7!', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(hotBadge, 28, 152);

  // 5. Diprotic Strong Base Ba(OH)2 Worked Steps ('baoh1')
  const baSteps = ibchmSteps(d.fg, 'WORKED EXAMPLE: 0.0250 mol dm⁻³ Ba(OH)₂ AT 298 K', [
    ['DISSOCIATE', '**Ba(OH)₂ → Ba²⁺ + 2OH⁻** (2 mol OH⁻!)'],
    ['2 × OH⁻', '[OH⁻] = 2 × 0.0250 = **0.0500 mol dm⁻³**'],
    ['FIND pOH', 'pOH = −log₁₀(0.0500) = **1.301**'],
    ['CONVERT pH', 'pH = 14.00 − 1.301 = **12.70** (2 d.p.)'],
    ['MEMORISE', 'Strong: **LiOH, NaOH, KOH, Ba(OH)₂** · Weak: **NH₃**'],
  ], { w: 720, stroke: IBCHM.sky });

  // 6. SHOWPIECE: Strong HCl vs Weak CH3COOH Animated Beakers ('str1')
  const strG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, strG);
  T(strG, 0, -176, 'STRONG vs WEAK ACID (BOTH 0.10 mol dm⁻³, 25.0 cm³)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Strong HCl beaker
  E('rect', { x: -332, y: -146, width: 320, height: 298, rx: 16, fill: 'rgba(244,63,94,0.12)', stroke: '#FB7185', 'stroke-width': 2.5 }, strG);
  T(strG, -172, -116, 'STRONG: HCl → H⁺ + Cl⁻ (~100%)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const bkS = beaker(strG, 154, 148, { level: 0.72, liquid: '#E11D48', opacity: 0.45 }); tr(bkS, -224, -14);
  const bubS = bubbles(strG, -284, -74, 120, 118, { n: 12, r: 5, speed: 0.75, color: '#FFE45C', seed: 3 });
  // Ion dots inside strong beaker
  const sIons = [[-254, -22, 'H⁺', '#F43F5E'], [-214, 14, 'Cl⁻', '#64748B'], [-192, -32, 'H⁺', '#F43F5E'], [-248, 32, 'Cl⁻', '#64748B'], [-184, 24, 'H⁺', '#F43F5E']].map(([x, y, lb, col]) => {
    const ig = G(strG); tr(ig, x, y);
    E('circle', { r: 12, fill: col, stroke: '#FFFFFF', 'stroke-width': 1.5 }, ig);
    T(ig, 0, 4, lb, { size: 11, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { ig, x, y };
  });
  const mS = meter(strG, { w: 105, h: 18, color: '#56D69B', label: 'Conductivity', labelSize: 14 }); tr(mS, -132, -46);
  T(strG, -80, 10, 'pH = 1.00', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(strG, -80, 38, 'Fast Mg fizz!', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(strG, -172, 116, 'ΔH_neut⊖ ≈ −57.3 kJ mol⁻¹', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Right: Weak CH3COOH beaker
  E('rect', { x: 12, y: -146, width: 320, height: 298, rx: 16, fill: 'rgba(245,158,11,0.12)', stroke: '#FBBF24', 'stroke-width': 2.5 }, strG);
  T(strG, 172, -116, 'WEAK: CH₃COOH ⇌ H⁺ + A⁻ (<5%)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCD34D' });
  const bkW = beaker(strG, 154, 148, { level: 0.72, liquid: '#D97706', opacity: 0.4 }); tr(bkW, 120, -14);
  const bubW = bubbles(strG, 60, -74, 120, 118, { n: 4, r: 4, speed: 0.22, color: '#FDE68A', seed: 9 });
  const wMols = [[88, -24, 'HA', '#D97706'], [134, 8, 'HA', '#D97706'], [94, 30, 'HA', '#D97706'], [156, -26, 'H⁺', '#F43F5E'], [152, 34, 'A⁻', '#64748B']].map(([x, y, lb, col]) => {
    const ig = G(strG); tr(ig, x, y);
    E('circle', { r: 13, fill: col, stroke: '#FFFFFF', 'stroke-width': 1.5 }, ig);
    T(ig, 0, 4, lb, { size: 11, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { ig, x, y };
  });
  const mW = meter(strG, { w: 105, h: 18, color: '#F59E0B', label: 'Conductivity', labelSize: 14 }); tr(mW, 212, -46);
  T(strG, 264, 10, 'pH = 2.88', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(strG, 264, 38, 'Slow Mg fizz', { size: 16, weight: 700, anchor: 'middle', fill: '#FCD34D', font: FB });
  T(strG, 172, 116, 'Slightly less exothermic ΔH_neut', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  const strFoot = chip(strG, 'BOTH NEED 25.0 cm³ NaOH — NEVER TITRATE TO DISTINGUISH!', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(strFoot, 0, 184);

  // 7. Acid Rain (< 5.6) & Ocean Acidification ('rain1')
  const rainG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, rainG);
  T(rainG, 0, -162, 'ACID DEPOSITION (pH < 5.6) & OCEAN ACIDIFICATION', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Spectrum bar 0..14 across x = -290..290 (width 580)
  const spBar = E('rect', { x: -290, y: -112, width: 580, height: 30, rx: 15, fill: linGrad('#DC2626', '#7C3AED', false) }, rainG);
  T(rainG, -290, -122, 'pH 0', { size: 16, weight: 800, fill: '#FCA5A5' });
  T(rainG, 0, -122, 'pH 7.0 Neutral', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rainG, 290, -122, 'pH 14', { size: 16, weight: 800, anchor: 'end', fill: '#C4B5FD' });
  // 5.6 marker: -290 + (5.6/14)*580 = -58
  E('line', { x1: -58, y1: -118, x2: -58, y2: -72, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '4 3' }, rainG);
  T(rainG, -58, -52, 'Natural Rain ≈ 5.6 (CO₂ + H₂O ⇌ H₂CO₃)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -315, y: -24, width: 302, height: 196, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.8 }, rainG);
  T(rainG, -164, 12, 'ACID RAIN (pH < 5.6)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(rainG, -164, 48, '• Coal: SO₂ / SO₃ →\n   H₂SO₃ / H₂SO₄\n• Engines: NO / NO₂ →\n   HNO₂ / HNO₃', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 13, y: -24, width: 302, height: 196, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.8 }, rainG);
  T(rainG, 164, 12, 'OCEAN ACIDIFICATION', { size: 19.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(rainG, 164, 48, 'Excess atmospheric CO₂\nlowers seawater pH &\nreduces [CO₃²⁻] needed\nby corals for CaCO₃!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('amph1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('kw1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('hot1') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('baoh1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('str1') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rain1') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'neutral' } } });

  d.pop(blG, at('bl1') + 0.05, end('bl1') + 0.2, 780, 380);
  d.pop(cAmph, at('amph1') + 0.05, end('amph1') + 0.2, 780, 380);
  d.pop(kwG, at('kw1') + 0.05, end('kw1') + 0.2, 780, 380);
  d.pop(hotG, at('hot1') + 0.05, end('hot1') + 0.2, 780, 380);
  d.pop(baSteps, at('baoh1') + 0.05, end('baoh1') + 0.2, 780, 385);
  d.pop(strG, at('str1') + 0.05, end('str1') + 0.25, 780, 382);
  d.pop(rainG, at('rain1') + 0.05, end('rain1') + 0.25, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('bl1') && t <= end('bl1') + 0.3) {
      hArr.set(P(t, at('bl1') + 0.3, 0.9, easeOut));
    }
    if (t >= at('hot1') && t <= end('hot1') + 0.3) {
      hotTherm.set(lerp(0.32, 0.84, P(t, at('hot1') + 0.3, 1.8, easeOut)));
    }
    if (t >= at('baoh1') && t <= end('baoh1') + 0.3) {
      const f = clamp((t - at('baoh1')) / Math.max(1, end('baoh1') - at('baoh1')));
      baSteps.step(1 + f * 5.2);
    }
    if (t >= at('str1') && t <= end('str1') + 0.3) {
      const f = P(t, at('str1') + 0.3, 1.5, easeOut);
      mS.set(0.92 * f); mW.set(0.16 * f);
      bubS.upd(t); bubW.upd(t);
      sIons.forEach((o, i) => tr(o.ig, o.x + Math.sin(t * 2.5 + i) * 4, o.y + Math.cos(t * 2.2 + i) * 4));
      wMols.forEach((o, i) => tr(o.ig, o.x + Math.sin(t * 1.4 + i) * 3, o.y + Math.cos(t * 1.6 + i) * 3));
    }
  };
});
