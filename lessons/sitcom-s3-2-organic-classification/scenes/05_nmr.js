/* Scene 5: S3.2 ¹H NMR Spectroscopy & Combined Structure Elucidation [HL].
   TMS reference (δ = 0.0 ppm) & hospital MRI link, 4 pillars + symmetry signal counter,
   D-D-L chemical shift ruler, n + 1 Pascal's triangle splitting, Ethyl vs Isopropyl golden motifs
   (propan-2-ol), 5-Step Compound Y setup, SHOWPIECE: Animated High-Resolution ¹H NMR of Ethyl
   Ethanoate (2H quartet 4.1, 3H singlet 2.0, 3H triplet 1.25 ppm), and 3-second Ester Swap! */
scene('nmr', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('stage', ibchmStageBg(d.bg));
  d.who('dr_siva'); d.who('orbital'); d.who('mech'); d.who('enthalpy'); d.who('aaron');

  // 1. ¹H NMR & TMS Reference ('tms')
  const tmsG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, tmsG);
  T(tmsG, 0, -180, '[HL] ¹H NMR & TETRAMETHYLSILANE (TMS) REFERENCE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tmsG, 0, -142, 'Radio waves + strong magnetic field B₀ probe every H environment (powers hospital MRI!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // TMS star badge
  E('rect', { x: -326, y: -112, width: 224, height: 220, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, tmsG);
  T(tmsG, -214, -68, 'TMS', { size: 32, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(tmsG, -214, -26, 'Si(CH₃)₄', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const tmsBadge = chip(tmsG, 'δ = 0.0 ppm', { size: 20, fill: '#1E3A8A', stroke: '#38BDF8', sw: 2.5, color: '#FFE45C' });
  tr(tmsBadge, -214, 42);

  // 3 TMS reasons
  const tmsReasons = [
    ['1. 12 EQUIVALENT H', 'One intense sharp reference peak at tiny concentration'],
    ['2. STRONGLY SHIELDED', 'Si is less electronegative than C → far right (upfield)'],
    ['3. INERT & VOLATILE', 'Unreactive, soluble, volatile (bp 27 °C, evaporates cleanly)'],
  ];
  tmsReasons.forEach(([head, sub], i) => {
    const y = -84 + i * 74;
    E('rect', { x: -82, y: y - 28, width: 410, height: 62, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#56D69B', 'stroke-width': 2 }, tmsG);
    T(tmsG, -64, y - 2, head, { size: 17, weight: 800, fill: '#56D69B' });
    T(tmsG, -64, y + 22, sub, { size: 13.5, weight: 700, fill: '#E2E8F0', font: FB });
  });
  T(tmsG, 0, 174, 'MRI = medical ¹H NMR of water & lipid protons with zero ionizing radiation!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Four Pillars & Symmetry Signal Counter ('pillars')
  const pilG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, pilG);
  T(pilG, 0, -180, '[HL] FOUR PILLARS & SYMMETRY ENVIRONMENT CHECK', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pilTop = [
    [-246, '1. SIGNALS', 'Distinct H envs'],
    [-82, '2. AREA', 'Relative H ratio'],
    [82, '3. SHIFT δ', 'Deshielding ppm'],
    [246, '4. n + 1', 'Adjacent H count'],
  ];
  pilTop.forEach(([x, h, s]) => {
    E('rect', { x: x - 76, y: -146, width: 152, height: 84, rx: 12, fill: 'rgba(167,139,250,0.2)', stroke: '#A78BFA', 'stroke-width': 2.5 }, pilG);
    T(pilG, x, -110, h, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(pilG, x, -80, s, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  });

  // 4 molecules signal count
  const envData = [
    ['Propanone', 'CH₃−CO−CH₃', '1 signal', 'Symmetric (all 6 H equiv.)', '#2DD4BF'],
    ['Ethoxyethane', 'CH₃CH₂−O−CH₂CH₃', '2 signals', 'Symmetric ether', '#38BDF8'],
    ['Ethanol', 'CH₃−CH₂−OH', '3 signals', 'CH₃ · CH₂ · OH', '#F5B731'],
    ['Butanone', 'CH₃−CO−CH₂−CH₃', '3 signals', 'Unsymmetric: 3H s, 2H q, 3H t', '#F06A8A'],
  ];
  envData.forEach(([name, form, cnt, note, col], i) => {
    const y = -28 + i * 58;
    E('rect', { x: -328, y: y - 16, width: 656, height: 48, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, pilG);
    T(pilG, -310, y + 14, name, { size: 17, weight: 800, fill: col });
    T(pilG, -176, y + 14, form, { size: 16.5, weight: 800, fill: '#FFFFFF', font: FB });
    T(pilG, 36, y + 14, cnt, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(pilG, 314, y + 14, note, { size: 14, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });

  // 3. D-D-L Chemical Shift Ruler ('shift')
  const shG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, shG);
  T(shG, 0, -180, '[HL] D-D-L: DESHIELDED → DOWNFIELD → LEFT (HIGHER δ)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axis arrow
  const shArr = arrow(shG, 290, -138, -290, -138, { color: '#FF6B6B', width: 5 });
  T(shG, -280, -112, '← Electronegative O, Cl, C=O pull e⁻', { size: 15.5, weight: 800, fill: '#FCA5A5', font: FB });
  T(shG, 280, -112, 'Shielded (TMS 0.0) →', { size: 15.5, weight: 800, anchor: 'end', fill: '#56D69B', font: FB });

  const shRows = [
    ['0.9–1.0', 'R−CH₃', 'Terminal methyl', '#2DD4BF'],
    ['1.3–1.5', 'R−CH₂−R', 'Internal alkyl', '#2DD4BF'],
    ['2.0–2.7', '−CO−CHₙ', 'Next to C=O', '#38BDF8'],
    ['3.3–3.7', 'R−O−CHₙ', 'Ether / alcohol', '#38BDF8'],
    ['3.7–4.8', '−COO−CH₂−', 'Ester O-side!', '#FFE45C'],
    ['4.5–6.0', 'C=C−H', 'Alkene proton', '#A78BFA'],
    ['6.9–9.0', 'Ar−H', 'Benzene (~7.2)', '#A78BFA'],
    ['9.4–10.0', 'R−CHO', 'Aldehyde H', '#F06A8A'],
    ['9.0–13.0', 'R−COOH', 'Acid (broad s)', '#FF6B6B'],
    ['1.0–6.0', 'R−OH', 'Variable broad s', '#94A3B8'],
  ];
  shRows.forEach(([ppm, grp, note, col], i) => {
    const colI = i < 5 ? 0 : 1, rowI = i < 5 ? i : i - 5;
    const x0 = colI === 0 ? -330 : 12, y = -76 + rowI * 54;
    E('rect', { x: x0, y: y - 16, width: 318, height: 44, rx: 9, fill: ppm === '3.7–4.8' ? 'rgba(245,183,49,0.22)' : 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 1.8 }, shG);
    T(shG, x0 + 10, y + 12, ppm, { size: 14.5, weight: 800, fill: col, font: FB });
    T(shG, x0 + 86, y + 12, grp, { size: 14.5, weight: 800, fill: '#FFFFFF', font: FB });
    T(shG, x0 + 308, y + 12, note, { size: 13, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });

  // 4. n + 1 Pascal's Triangle Splitting ('split')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, spG);
  T(spG, 0, -180, '[HL] SPIN–SPIN SPLITTING:  n + 1  RULE (ADJACENT C ONLY!)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, 0, -144, 'n = non-equivalent H on directly adjacent carbons (H−C−C−H) → Pascal\'s triangle ratios!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Draw 5 multiplet stick icons
  const mults = [
    [-256, 'n = 0', 'Singlet', '1', [1], '#2DD4BF'],
    [-128, 'n = 1', 'Doublet', '1:1', [0.85, 0.85], '#38BDF8'],
    [0, 'n = 2', 'Triplet', '1:2:1', [0.5, 1, 0.5], '#A78BFA'],
    [128, 'n = 3', 'Quartet', '1:3:3:1', [0.33, 1, 1, 0.33], '#F5B731'],
    [256, 'n = 6', 'Septet', '1:6:15:20…', [0.1, 0.35, 0.75, 1, 0.75, 0.35, 0.1], '#F06A8A'],
  ];
  mults.forEach(([cx, nv, name, rat, hs, col]) => {
    E('rect', { x: cx - 58, y: -116, width: 116, height: 186, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, spG);
    T(spG, cx, -88, nv, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    const sp = hs.length > 4 ? 11 : 16;
    const xStart = cx - ((hs.length - 1) * sp) / 2;
    E('line', { x1: cx - 44, y1: 12, x2: cx + 44, y2: 12, stroke: '#64748B', 'stroke-width': 2 }, spG);
    hs.forEach((h, k) => E('line', { x1: xStart + k * sp, y1: 12, x2: xStart + k * sp, y2: 12 - h * 76, stroke: col, 'stroke-width': 4, 'stroke-linecap': 'round' }, spG));
    T(spG, cx, 36, name, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(spG, cx, 58, rat, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });

  E('rect', { x: -328, y: 94, width: 656, height: 100, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, spG);
  T(spG, 0, 128, '• Equivalent protons NEVER split each other:  ClCH₂−CH₂Cl = ONE singlet!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(spG, 0, 162, '• Rapidly exchanging −OH & −NH protons stay broad SINGLETS (no splitting)!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Two Golden Motifs + Propan-2-ol Worked Example ('motifs')
  const motG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, motG);
  T(motG, 0, -180, '[HL] TWO GOLDEN NMR FINGERPRINTS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -146, width: 314, height: 168, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, motG);
  T(motG, -171, -110, 'ETHYL  (−CH₂−CH₃)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(motG, -171, -68, '3H TRIPLET  (n = 2)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(motG, -171, -34, '+  2H QUARTET  (n = 3)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(motG, -171, 2, 'Classic pair of coupled peaks!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: 14, y: -146, width: 314, height: 168, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 3 }, motG);
  T(motG, 171, -110, 'ISOPROPYL  (−CH(CH₃)₂)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(motG, 171, -68, '6H DOUBLET  (n = 1)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(motG, 171, -34, '+  1H SEPTET  (n = 6)', { size: 21, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(motG, 171, 2, 'Two equivalent methyls!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Propan-2-ol worked box
  E('rect', { x: -328, y: 42, width: 656, height: 152, rx: 16, fill: 'rgba(20,83,45,0.4)', stroke: '#56D69B', 'stroke-width': 3 }, motG);
  T(motG, 0, 76, 'WORKED EXAMPLE (C₃H₈O):  PROPAN-2-OL  (CH₃)₂CHOH  (3 signals)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(motG, 0, 112, '• 1.2 ppm: 6H doublet (2 equiv. CH₃, n = 1)   ·   4.0 ppm: 1H septet (−CH(OH)−, n = 6)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(motG, 0, 144, '• 2.4 ppm: 1H broad −OH singlet (no splitting)   ·   (Propan-1-ol would show 4 signals!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. 5-Step Compound Y Setup ('compy1')
  const cySteps = ibchmSteps(d.fg, '[HL] 5-STEP COMBINED ELUCIDATION — COMPOUND Y', [
    ['1. FORMULA', 'Empirical C₂H₄O (44) + M⁺ = 88 → 88/44 = 2 → **C₄H₈O₂**'],
    ['2. IHD', '(2×4 + 2 − 8) / 2 = **1**  (one C=O or ring)'],
    ['3. IR SPEC', 'Sharp **1740 cm⁻¹ (C=O)** + NO broad O−H → **ESTER!**'],
    ['4. ¹H NMR', 'Read environments, integration, shift δ & n + 1 next →'],
    ['5. MS CHECK', 'Cross-check fragments: **m/z = 43 (CH₃CO⁺)**!'],
  ], { w: 715, stroke: IBCHM.gold });

  // 7. SHOWPIECE: Animated High-Resolution ¹H NMR of Ethyl Ethanoate ('compy2')
  const nmrG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, nmrG);
  T(nmrG, 0, -190, '[HL] HIGH-RES ¹H NMR: ETHYL ETHANOATE (CH₃COOCH₂CH₃)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Spectrum plot: x = -300..300 (δ = 5 down to 0 ppm), y baseline = 112
  E('rect', { x: -316, y: -158, width: 632, height: 296, rx: 10, fill: 'rgba(255,255,255,0.03)', stroke: '#475569', 'stroke-width': 2 }, nmrG);
  E('line', { x1: -295, y1: 102, x2: 295, y2: 102, stroke: '#E2E8F0', 'stroke-width': 3 }, nmrG);
  const xPPM = ppm => 275 - (ppm / 5) * 540;
  [0, 1, 2, 3, 4, 5].forEach(p => {
    const x = xPPM(p);
    E('line', { x1: x, y1: 102, x2: x, y2: 110, stroke: '#94A3B8', 'stroke-width': 2 }, nmrG);
    T(nmrG, x, 130, String(p), { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  });
  T(nmrG, 0, 160, '← Downfield (deshielded)     Chemical Shift δ (ppm)     Upfield (shielded) →', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Helper to create animated multiplet sticks
  const makePeak = (ppm, hs, col, dx) => {
    const cx = xPPM(ppm);
    const x0 = cx - ((hs.length - 1) * dx) / 2;
    return hs.map((h, i) => {
      const ln = E('line', { x1: x0 + i * dx, y1: 102, x2: x0 + i * dx, y2: 102, stroke: col, 'stroke-width': 4, 'stroke-linecap': 'round' }, nmrG);
      return { ln, h };
    });
  };
  const pkTMS = makePeak(0.0, [48], '#94A3B8', 8);
  const pkTrip = makePeak(1.25, [76, 152, 76], '#56D69B', 10);
  const pkSing = makePeak(2.0, [175], '#FF6B6B', 8);
  const pkQuar = makePeak(4.1, [48, 136, 136, 48], '#38BDF8', 10);

  T(nmrG, xPPM(0.0), 44, 'TMS', { size: 14, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const lblTrip = G(nmrG);
  T(lblTrip, xPPM(1.25) + 34, -84, 'Triplet (3H)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lblTrip, xPPM(1.25) + 34, -64, '−CH₂−CH₃ · 1.25', { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const lblSing = G(nmrG);
  T(lblSing, xPPM(2.0) - 24, -128, 'Singlet (3H)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(lblSing, xPPM(2.0) - 24, -108, 'CH₃−C=O · 2.0', { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const lblQuar = G(nmrG);
  T(lblQuar, xPPM(4.1), -68, 'Quartet (2H)', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(lblQuar, xPPM(4.1), -48, '−O−CH₂− · 4.1 ppm!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const nmrVerdict = chip(nmrG, 'Ratio 2 : 3 : 3 (8 H) + MS m/z 43 (CH₃CO⁺, loss 45)  →  ETHYL ETHANOATE!', { size: 16.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(nmrVerdict, 0, 200);

  // 8. 3-Second Ester Swap Showdown ('esterswap')
  const swG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, swG);
  T(swG, 0, -172, '[HL] SOLVE THE ESTER SWAP IN THREE SECONDS!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(swG, 0, -136, 'Both are C₄H₈O₂ with 1 singlet, 1 quartet, 1 triplet — check WHICH peak sits at 3.7–4.8 ppm!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Left: Ethyl ethanoate
  E('rect', { x: -328, y: -106, width: 314, height: 248, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, swG);
  T(swG, -171, -68, 'ETHYL ETHANOATE', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(swG, -171, -36, 'CH₃CO−O−CH₂CH₃', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -304, y: -12, width: 266, height: 56, rx: 10, fill: 'rgba(20,83,45,0.5)', stroke: '#56D69B', 'stroke-width': 2.5 }, swG);
  T(swG, -171, 22, '2H QUARTET = 4.1 ppm', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(swG, -171, 78, '3H singlet (CH₃CO−) = 2.0 ppm', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(swG, -171, 114, '−CH₂− is glued to −O−!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Methyl propanoate
  E('rect', { x: 14, y: -106, width: 314, height: 248, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 3 }, swG);
  T(swG, 171, -68, 'METHYL PROPANOATE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(swG, 171, -36, 'CH₃CH₂CO−O−CH₃', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 38, y: -12, width: 266, height: 56, rx: 10, fill: 'rgba(154,52,18,0.55)', stroke: '#FDBA74', 'stroke-width': 2.5 }, swG);
  T(swG, 171, 22, '3H SINGLET = 3.7 ppm', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(swG, 171, 78, '2H quartet (−CH₂CO−) = 2.3 ppm', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(swG, 171, 114, '−CH₃ is glued to −O−!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  T(swG, 0, 180, 'Paper 2 Shortcut: Find the 3.7–4.8 ppm peak FIRST to lock in −O−R\'!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('pillars') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('shift') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('split') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('motifs') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('compy1') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('compy2') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('esterswap') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(tmsG, at('tms') + 0.05, end('tms') + 0.2, 780, 385);
  d.pop(pilG, at('pillars') + 0.05, end('pillars') + 0.2, 780, 385);
  d.pop(shG, at('shift') + 0.05, end('shift') + 0.2, 780, 385);
  d.pop(spG, at('split') + 0.05, end('split') + 0.2, 780, 385);
  d.pop(motG, at('motifs') + 0.05, end('motifs') + 0.2, 780, 385);
  d.pop(cySteps, at('compy1') + 0.05, end('compy1') + 0.2, 780, 385);
  d.pop(nmrG, at('compy2') + 0.05, end('compy2') + 0.2, 780, 385);
  d.pop(swG, at('esterswap') + 0.05, end('esterswap') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('shift') && t <= end('shift') + 0.3) {
      shArr.set(P(t, at('shift') + 0.15, 0.9, easeOut));
    }
    if (t >= at('compy1') && t <= end('compy1') + 0.3) {
      const n = 1 + 4 * P(t, at('compy1') + 0.2, Math.max(2, end('compy1') - at('compy1') - 0.6), linear);
      cySteps.step(n);
    }
    if (t >= at('compy2') && t <= end('compy2') + 0.3) {
      const grow = (arr, t0) => {
        const p = P(t, t0, 0.55, easeOut);
        arr.forEach(({ ln, h }) => attr(ln, 'y2', 102 - h * p));
      };
      grow(pkTMS, at('compy2') + 0.1);
      grow(pkQuar, at('compy2') + 0.35);
      grow(pkTrip, at('compy2') + 0.9);
      grow(pkSing, at('compy2') + 1.5);
      op(lblQuar, P(t, at('compy2') + 0.55, 0.35, pop));
      op(lblTrip, P(t, at('compy2') + 1.1, 0.35, pop));
      op(lblSing, P(t, at('compy2') + 1.7, 0.35, pop));
      op(nmrVerdict, P(t, at('compy2') + 2.3, 0.4, pop));
    }
  };
});
