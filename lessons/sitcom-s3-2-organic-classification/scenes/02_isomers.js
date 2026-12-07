/* Scene 2: S3.2 Structural isomerism [SL/HL] & Stereoisomerism [HL].
   Structural isomer tree (chain, position, functional group), E/Z restricted rotation,
   CIP atomic-number priority ladder, SHOWPIECE 1: Animated CIP tie-breaker (Z)-isomer,
   Chiral carbon filter + Carvone enantiomers, SHOWPIECE 2: Animated 3D Wedge-Dash Mirror
   Reflection of chiral butan-2-ol + 2-chlorobutane & 2^(n+m), Polarimeter & Racemic mixture,
   and Enantiomers vs Diastereomers comparison. */
scene('isomers', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('stage', ibchmStageBg(d.bg));
  d.who('dr_siva'); d.who('orbital'); d.who('mech'); d.who('aaron'); d.who('enthalpy');

  // 1. Structural Isomer Tree ('struct')
  const strG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, strG);
  T(strG, 0, -180, 'STRUCTURAL ISOMERS [SL / HL] — DIFFERENT CONNECTIVITY', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const drawBranch = (x, title, items, col) => {
    E('rect', { x: x - 106, y: -146, width: 212, height: 332, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, strG);
    T(strG, x, -110, title, { size: 18.5, weight: 800, anchor: 'middle', fill: col });
    T(strG, x, -66, items, { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 29 });
  };
  drawBranch(-224, '1. CHAIN', 'Different branching\n\nbutane vs\n2-methylpropane\n\npentane vs\n2,2-dimethylpropane', '#2DD4BF');
  drawBranch(0, '2. POSITION', 'Group moved on chain\n\npropan-1-ol vs\npropan-2-ol\n\nbut-1-ene vs\nbut-2-ene', '#38BDF8');
  drawBranch(224, '3. FUNCTIONAL', 'Different family!\n\nAlcohol ↔ Ether\nAldehyde ↔ Ketone\nAcid ↔ Ester\nAlkene ↔ Cycloalkane', '#F5B731');

  // 2. Configurational Stereoisomers & E/Z Conditions ('config')
  const cfgG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, cfgG);
  T(cfgG, 0, -172, '[HL] CONFIGURATIONAL STEREOISOMERS & E / Z RULES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cfgG, 0, -134, 'Same connectivity · Different 3D space · Cannot interconvert without breaking a bond!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  // Two requirement boxes
  E('rect', { x: -326, y: -102, width: 312, height: 220, rx: 16, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 3 }, cfgG);
  T(cfgG, -170, -64, '1. RESTRICTED ROTATION', { size: 18.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Stylized C=C pi bond locked bar
  E('line', { x1: -222, y1: -12, x2: -118, y2: -12, stroke: '#FFFFFF', 'stroke-width': 5 }, cfgG);
  E('line', { x1: -222, y1: 2, x2: -118, y2: 2, stroke: '#F5B731', 'stroke-width': 5 }, cfgG);
  T(cfgG, -242, 4, 'C', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cfgG, -98, 4, 'C', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cfgG, -170, 52, 'π bond (~260 kJ mol⁻¹ barrier)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(cfgG, -170, 84, 'OR a cyclic ring\n(e.g. 1,2-dichlorocyclopropane)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });

  E('rect', { x: 14, y: -102, width: 312, height: 220, rx: 16, fill: 'rgba(20,184,166,0.16)', stroke: '#2DD4BF', 'stroke-width': 3 }, cfgG);
  T(cfgG, 170, -64, '2. TWO DIFFERENT GROUPS', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cfgG, 170, -24, 'On EACH C=C carbon:', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cfgG, 170, 14, '✓  (A ≠ B)  AND  (D ≠ E)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cfgG, 170, 58, '✗  CH₂=CHCH₃ has 2 H on C-1', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(cfgG, 170, 88, '→ NO cis–trans / E–Z isomerism!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  T(cfgG, 0, 166, 'Unlike conformational isomers (free C−C single-bond rotation), E and Z are locked apart!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // 3. CIP Priority Rules ('cip')
  const cipG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, cipG);
  T(cipG, 0, -180, '[HL] CAHN–INGOLD–PRELOG (CIP) PRIORITY RULES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cipG, 0, -142, 'Rank by ATOMIC NUMBER (Z) of the FIRST directly bonded atom — NEVER molar mass!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Atomic number ladder chips
  const zList = [['I', '53'], ['Br', '35'], ['Cl', '17'], ['S', '16'], ['F', '9'], ['O', '8'], ['N', '7'], ['C', '6'], ['H', '1']];
  zList.forEach(([el, z], i) => {
    const x = -288 + i * 72;
    const col = i < 3 ? '#F5B731' : (i < 6 ? '#38BDF8' : '#A78BFA');
    E('rect', { x: x - 28, y: -112, width: 56, height: 64, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.5 }, cipG);
    T(cipG, x, -82, el, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cipG, x, -56, 'Z=' + z, { size: 13.5, weight: 700, anchor: 'middle', fill: col, font: FB });
  });

  // Z vs E badges
  E('rect', { x: -326, y: -24, width: 310, height: 112, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, cipG);
  T(cipG, -171, 14, '(Z) — ZUSAMMEN', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cipG, -171, 48, 'Priority-1 groups on ZAME ZIDE', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(cipG, -171, 74, '(same side of C=C plane)', { size: 15, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  E('rect', { x: 16, y: -24, width: 310, height: 112, rx: 14, fill: 'rgba(127,29,29,0.45)', stroke: '#FF6B6B', 'stroke-width': 3 }, cipG);
  T(cipG, 171, 14, '(E) — ENTGEGEN', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(cipG, 171, 48, 'Priority-1 groups = ENEMIES', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(cipG, 171, 74, '(opposite sides of C=C plane)', { size: 15, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Trap strip
  E('rect', { x: -326, y: 110, width: 652, height: 84, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, cipG);
  T(cipG, 0, 142, 'TRAP 1:  −OH (O = 8) BEATS −CH₂CH₂CH₃ (C = 6) despite lower molar mass (17 vs 43)!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(cipG, 0, 174, 'TRAP 2:  cis ≠ (Z) automatically! In 2-bromobut-2-ene, cis-CH₃ groups give (E)!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 4. SHOWPIECE 1: Animated CIP Tie-Breaker Worked Example ('cipwork')
  const cwG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.good, 'stroke-width': 4 }, cwG);
  T(cwG, 0, -180, '[HL] CIP TIE-BREAKER:  HOCH₂(CH₃)C=C(Cl)CH₂CH₃', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Central C=C bond
  E('line', { x1: -66, y1: -26, x2: 66, y2: -26, stroke: '#FFFFFF', 'stroke-width': 5 }, cwG);
  E('line', { x1: -66, y1: -12, x2: 66, y2: -12, stroke: '#FFFFFF', 'stroke-width': 5 }, cwG);
  T(cwG, -86, -10, 'C', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cwG, 86, -10, 'C', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Dashed horizontal mirror/plane reference
  E('line', { x1: -310, y1: -19, x2: 310, y2: -19, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '8,6', opacity: 0.6 }, cwG);

  // 4 bonds
  E('line', { x1: -102, y1: -36, x2: -162, y2: -94, stroke: '#56D69B', 'stroke-width': 5 }, cwG);
  E('line', { x1: -102, y1: 4, x2: -162, y2: 62, stroke: '#94A3B8', 'stroke-width': 3.5 }, cwG);
  E('line', { x1: 102, y1: -36, x2: 162, y2: -94, stroke: '#56D69B', 'stroke-width': 5 }, cwG);
  E('line', { x1: 102, y1: 4, x2: 162, y2: 62, stroke: '#94A3B8', 'stroke-width': 3.5 }, cwG);

  // Priority boxes
  const p1L = G(cwG);
  E('rect', { x: -328, y: -146, width: 214, height: 68, rx: 12, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 3 }, p1L);
  T(p1L, -221, -114, '−CH₂OH   (#1)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(p1L, -221, -88, 'C bonded to (O, H, H)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const p2L = G(cwG);
  E('rect', { x: -328, y: 42, width: 214, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#64748B', 'stroke-width': 2 }, p2L);
  T(p2L, -221, 70, '−CH₃   (#2)', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(p2L, -221, 96, 'C bonded to (H, H, H)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  const p1R = G(cwG);
  E('rect', { x: 114, y: -146, width: 214, height: 68, rx: 12, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 3 }, p1R);
  T(p1R, 221, -114, '−Cl   (#1)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(p1R, 221, -88, 'Cl has Z = 17 > C (6)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const p2R = G(cwG);
  E('rect', { x: 114, y: 42, width: 214, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#64748B', 'stroke-width': 2 }, p2R);
  T(p2R, 221, 70, '−CH₂CH₃   (#2)', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(p2R, 221, 96, 'Starts with C (Z = 6)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  const zGlow = chip(cwG, 'BOTH #1 ON TOP SIDE  →  (Z)-ISOMER!', { size: 20, fill: '#15803D', stroke: '#86EFAC', sw: 3, color: '#FFFFFF' });
  tr(zGlow, 0, 146);
  T(cwG, 0, 198, 'Double bonds count twice:  −COOH (O,O,O) > −CHO (O,O,H) > −CH₂OH (O,H,H)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 5. Chiral Carbon Filter & Carvone Discovery ('chiral')
  const chiG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, chiG);
  T(chiG, 0, -180, '[HL] CHIRAL CARBON (C∗) & ENANTIOMER SCENT RECEPTORS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -328, y: -152, width: 656, height: 84, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2.5 }, chiG);
  T(chiG, 0, -118, 'Chiral centre (C∗): tetrahedral sp³ carbon bonded to FOUR DIFFERENT groups!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(chiG, 0, -86, 'Quick filter: CROSS OUT every −CH₃, −CH₂−, and sp²/sp carbon immediately!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Caraway vs Spearmint enantiomers
  E('rect', { x: -328, y: -44, width: 314, height: 228, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 3 }, chiG);
  T(chiG, -171, -6, '(+)-CARVONE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chiG, -171, 28, 'Formula: C₁₀H₁₄O', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(chiG, -171, 68, 'CARAWAY SEEDS', { size: 22, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(chiG, -171, 108, 'Fits chiral receptor A\n(like right hand in right glove)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 24 });

  E('rect', { x: 14, y: -44, width: 314, height: 228, rx: 16, fill: 'rgba(20,184,166,0.16)', stroke: '#2DD4BF', 'stroke-width': 3 }, chiG);
  T(chiG, 171, -6, '(−)-CARVONE', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(chiG, 171, 28, 'Identical connectivity!', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(chiG, 171, 68, 'SPEARMINT LEAVES', { size: 22, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(chiG, 171, 108, 'Non-superimposable mirror\nimage → triggers receptor B!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 24 });

  // 6. SHOWPIECE 2: Animated 3D Wedge-Dash Mirror Reflection ('chiralwork')
  const mirG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, mirG);
  T(mirG, 0, -180, '[HL] 3D MIRROR ENANTIOMERS: BUTAN-2-OL & 2-CHLOROBUTANE', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Dashed gold mirror plane at x = 0
  E('line', { x1: 0, y1: -148, x2: 0, y2: 52, stroke: '#F5B731', 'stroke-width': 4, 'stroke-dasharray': '10,7' }, mirG);
  T(mirG, 0, 74, 'MIRROR PLANE', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const drawTet = (cx, dir) => {
    const tg = G(mirG);
    tr(tg, cx, -42);
    // Vertical C*-OH
    E('line', { x1: 0, y1: -18, x2: 0, y2: -76, stroke: '#FFFFFF', 'stroke-width': 4 }, tg);
    T(tg, 0, -86, 'OH', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
    // In-plane C*-H toward mirror
    E('line', { x1: dir * 18, y1: 6, x2: dir * 68, y2: 26, stroke: '#FFFFFF', 'stroke-width': 4 }, tg);
    T(tg, dir * 84, 34, 'H', { size: 22, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
    // Solid wedge C*-C2H5 away from mirror (down-out)
    E('polygon', { points: `${-dir * 14},12 ${-dir * 72},50 ${-dir * 62},64`, fill: '#2DD4BF' }, tg);
    T(tg, -dir * 92, 74, 'C₂H₅', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
    // Dashed bond C*-CH3 away from mirror (up-in)
    E('line', { x1: -dir * 16, y1: -8, x2: -dir * 74, y2: -32, stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-dasharray': '5,5' }, tg);
    T(tg, -dir * 98, -32, 'CH₃', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    // Central chiral carbon
    E('circle', { r: 22, fill: '#1E293B', stroke: '#FFE45C', 'stroke-width': 3 }, tg);
    T(tg, 0, 8, 'C∗', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return tg;
  };
  const tetL = drawTet(-158, 1);
  const tetR = drawTet(158, -1);

  // Bottom boxes: 2-chlorobutane & 2^(n+m)
  E('rect', { x: -328, y: 94, width: 656, height: 102, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2 }, mirG);
  T(mirG, 0, 126, 'C₄H₉Cl: ONLY 2-chlorobutane (CH₃−C∗H(Cl)−CH₂CH₃) has 4 different groups!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(mirG, 0, 158, 'Max stereoisomers = 2^(n + m):   pent-3-en-2-ol (1 E/Z + 1 C∗) → 2 × 2 = 4!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(mirG, 0, 184, '(Internal symmetry lowers count: meso-2,3-dichlorobutane has 3, not 4!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 7. Polarimeter & Racemic Mixture ('enprop')
  const polG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, polG);
  T(polG, 0, -172, '[HL] POLARIMETER, OPTICAL ACTIVITY & RACEMIC MIXTURE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 optical dials
  const drawDial = (cx, lbl, sub, col, ang) => {
    const dg = G(polG); tr(dg, cx, -64);
    E('circle', { r: 62, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3.5 }, dg);
    E('line', { x1: 0, y1: -50, x2: 0, y2: 50, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '4,4' }, dg);
    const needle = E('line', { x1: 0, y1: -48, x2: 0, y2: 48, stroke: col, 'stroke-width': 5, 'stroke-linecap': 'round' }, dg);
    T(dg, 0, 92, lbl, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(dg, 0, 118, sub, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return { needle, ang };
  };
  const dPlus = drawDial(-218, '(+) Enantiomer', 'Rotates +α clockwise', '#56D69B', 34);
  const dMinus = drawDial(0, '(−) Enantiomer', 'Rotates −α anticlock.', '#38BDF8', -34);
  const dRac = drawDial(218, '50:50 Racemate', '0° Optically INACTIVE!', '#F5B731', 0);

  E('rect', { x: -328, y: 84, width: 656, height: 104, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F06A8A', 'stroke-width': 2.5 }, polG);
  T(polG, 0, 118, '• Identical bp, mp, solubility, IR & NMR — CANNOT separate by distillation!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(polG, 0, 148, '• Identical reactions with achiral reagents; DIFFERENT with chiral receptors!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(polG, 0, 174, '• Thalidomide: (R) relieved morning sickness while (S) caused birth defects!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 8. Enantiomers vs Diastereomers ('diast')
  const diaC = ibchmCompare(d.fg,
    { title: 'ENANTIOMERS [HL]', col: '#38BDF8',
      body: '• **Non-superimposable mirror images**\n• **IDENTICAL** bp, mp, density & solubility\n• Opposite optical rotation (+α / −α)\n• **NO** standard distillation!' },
    { title: 'DIASTEREOMERS [HL]', col: '#56D69B',
      body: '• **NOT mirror images** (includes E/Z & partial multi-chiral inversions)\n• **DIFFERENT** bp, mp & solubility\n• **SEPARABLE** by distillation / recryst.!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('config') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('cip') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('cipwork') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('chiral') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('chiralwork') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('enprop') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 440, s: 1.0, mood: 'neutral' } } })
    .shot(at('diast') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(strG, at('struct') + 0.05, end('struct') + 0.2, 780, 385);
  d.pop(cfgG, at('config') + 0.05, end('config') + 0.2, 780, 385);
  d.pop(cipG, at('cip') + 0.05, end('cip') + 0.2, 785, 385);
  d.pop(cwG, at('cipwork') + 0.05, end('cipwork') + 0.2, 780, 385);
  d.pop(chiG, at('chiral') + 0.05, end('chiral') + 0.2, 780, 385);
  d.pop(mirG, at('chiralwork') + 0.05, end('chiralwork') + 0.2, 780, 385);
  d.pop(polG, at('enprop') + 0.05, end('enprop') + 0.2, 785, 385);
  d.pop(diaC, at('diast') + 0.05, end('diast') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('cipwork') && t <= end('cipwork') + 0.3) {
      op(p1L, P(t, at('cipwork') + 0.3, 0.35, pop));
      op(p2L, P(t, at('cipwork') + 0.5, 0.35, pop));
      op(p1R, P(t, at('cipwork') + 1.1, 0.35, pop));
      op(p2R, P(t, at('cipwork') + 1.25, 0.35, pop));
      op(zGlow, P(t, at('cipwork') + 1.8, 0.4, pop));
    }
    if (t >= at('chiralwork') && t <= end('chiralwork') + 0.3) {
      const pRef = P(t, at('chiralwork') + 0.35, 0.85, easeOut);
      tr(tetL, -158, -42);
      tr(tetR, lerp(0, 158, pRef), -42);
      op(tetR, pRef);
    }
    if (t >= at('enprop') && t <= end('enprop') + 0.3) {
      const p = P(t, at('enprop') + 0.3, 1.0, easeOut);
      dPlus.needle.setAttribute('transform', `rotate(${(dPlus.ang * p).toFixed(1)})`);
      dMinus.needle.setAttribute('transform', `rotate(${(dMinus.ang * p).toFixed(1)})`);
      dRac.needle.setAttribute('transform', 'rotate(0)');
    }
  };
});
