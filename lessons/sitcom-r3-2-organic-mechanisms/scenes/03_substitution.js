/* Scene 3: R3.4 [HL] SN1 vs SN2 Nucleophilic Substitution Mechanisms.
   C4H9Br kinetics mystery bar chart, SHOWPIECE 1: Animated SN2 Backside Attack & Walden Umbrella Flip,
   SHOWPIECE 2: Animated SN1 Two-Step Planar Carbocation & 50:50 Attack,
   Animated Dual Potential-Energy Profiles (1-peak vs 2-peak), Stereochemistry & Chiral Ibuprofen,
   Polar Aprotic vs Protic Solvents, Leaving-Group AgX Precipitate Tubes (R-I > R-Br > R-Cl > R-F),
   and Worked SN2 & SN1 Rate-Law Calculations. */
scene('substitution', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('stage', ibchmStageBg(d.bg));
  d.add('room', ibchmRoom(d.bg));
  d.who('enthalpy'); d.who('mech'); d.who('orbital'); d.who('dr_siva'); d.who('aaron');

  // 1. Kinetics Mystery Bar Chart ('mystery')
  const mysG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, mysG);
  T(mysG, 0, -172, 'THE C₄H₉Br KINETICS MYSTERY  (TRIPLE [OH⁻]!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: 1° 1-bromobutane
  E('rect', { x: -326, y: -136, width: 310, height: 284, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, mysG);
  T(mysG, -171, -104, '1°  1-BROMOBUTANE', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mysG, -171, -76, 'CH₃CH₂CH₂CH₂−Br', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const bar1Base = E('rect', { x: -240, y: 58, width: 54, height: 42, rx: 6, fill: '#64748B' }, mysG);
  const bar1New = E('rect', { x: -156, y: 58, width: 54, height: 42, rx: 6, fill: '#2DD4BF' }, mysG);
  T(mysG, -213, 124, '1× [OH⁻]', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(mysG, -129, 124, '3× [OH⁻]', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const lbl1Rate = T(mysG, -129, -36, '3× RATE!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right: 3° 2-bromo-2-methylpropane
  E('rect', { x: 16, y: -136, width: 310, height: 284, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, mysG);
  T(mysG, 171, -104, '3°  2-BROMO-2-METHYLPROPANE', { size: 15.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(mysG, 171, -76, '(CH₃)₃C−Br', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: 102, y: 58, width: 54, height: 42, rx: 6, fill: '#64748B' }, mysG);
  E('rect', { x: 186, y: 58, width: 54, height: 42, rx: 6, fill: '#A78BFA' }, mysG);
  T(mysG, 129, 124, '1× [OH⁻]', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(mysG, 213, 124, '3× [OH⁻]', { size: 14.5, weight: 800, anchor: 'middle', fill: '#C4B5FD', font: FB });
  T(mysG, 213, 42, 'UNCHANGED!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  T(mysG, 0, 184, 'Same molecular formula — TWO completely different rate equations!', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // 2. SHOWPIECE 1: Animated SN2 Backside Attack & Walden Umbrella Flip ('sn2mech')
  const sn2G = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, sn2G);
  T(sn2G, 0, -180, 'SN2  (BIMOLECULAR · 1° RX · 1 CONCERTED STEP) [HL]', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Stage box for animated TS
  E('rect', { x: -328, y: -152, width: 656, height: 214, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, sn2G);
  // Brackets of 5-coordinate TS
  const tsBrack = G(sn2G);
  E('path', { d: 'M-158,-108 L-178,-108 L-178,24 L-158,24 M158,-108 L178,-108 L178,24 L158,24', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, tsBrack);
  T(tsBrack, 192, -92, '−', { size: 30, weight: 800, fill: '#FFE45C' });
  T(sn2G, 0, -124, '5-COORDINATE TRANSITION STATE  (NOT ISOLABLE · ~10⁻¹³ s)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Animated HO, C, Br and flipping H/R arms
  const sn2HO = T(sn2G, -205, -34, 'HO:⁻', { size: 23, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  const sn2DotL = E('line', { x1: -102, y1: -44, x2: -32, y2: -44, stroke: '#2DD4BF', 'stroke-width': 4, 'stroke-dasharray': '7,6' }, sn2G);
  const sn2C = T(sn2G, 0, -34, 'C', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const sn2DotR = E('line', { x1: 32, y1: -44, x2: 102, y2: -44, stroke: '#FCA5A5', 'stroke-width': 4, 'stroke-dasharray': '7,6' }, sn2G);
  const sn2Br = T(sn2G, 126, -34, 'Br', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Three umbrella arms that flip from left-leaning to flat to right-leaning!
  const armTop = E('line', { x1: 0, y1: -56, x2: -22, y2: -88, stroke: '#E2E8F0', 'stroke-width': 3.5 }, sn2G);
  const armBot = E('line', { x1: 0, y1: -26, x2: -22, y2: 8, stroke: '#E2E8F0', 'stroke-width': 3.5 }, sn2G);
  const sn2Arr = arrow(sn2G, -255, -44, -172, -44, { color: '#2DD4BF', width: 5 });
  T(sn2G, -252, -10, '180° backside', { size: 14.5, weight: 800, anchor: 'middle', fill: '#99F6E4', font: FB });
  T(sn2G, 0, 48, 'Dotted partial bonds [HO···C···Br]⁻ · Flat trigonal plane · NO full + on C!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bottom rate & summary strip
  E('rect', { x: -328, y: 78, width: 656, height: 114, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, sn2G);
  T(sn2G, 0, 118, 'rate = k [RX] [Nu⁻]   (2nd order overall)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sn2G, 0, 160, 'Minimal steric hindrance on 1° RX allows simultaneous backside attack & umbrella flip!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 3. SHOWPIECE 2: Animated SN1 Two-Step Planar Carbocation ('sn1mech')
  const sn1G = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, sn1G);
  T(sn1G, 0, -180, 'SN1  (UNIMOLECULAR · 3° RX · 2 STEPS) [HL]', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Step 1 box
  E('rect', { x: -328, y: -152, width: 318, height: 214, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, sn1G);
  T(sn1G, -169, -120, 'STEP 1: SLOW (RDS)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(sn1G, -169, -76, '(CH₃)₃C − Br', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sn1G, -169, -40, '↓  Heterolytic C−Br fission', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(sn1G, -169, -4, 'R₃C⁺  +  :Br⁻', { size: 23, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(sn1G, -169, 36, 'Bulky 3° blocks backside;\nthree +I groups stabilize C⁺!', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 21 });

  // Step 2 box: Trigonal planar 120° sp² carbocation with dual top/bottom attack arrows!
  E('rect', { x: 10, y: -152, width: 318, height: 214, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2.5 }, sn1G);
  T(sn1G, 169, -120, 'STEP 2: FAST (50:50 ATTACK)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Planar ellipse + C+
  E('ellipse', { cx: 169, cy: -34, rx: 86, ry: 22, fill: 'rgba(167,139,250,0.22)', stroke: '#A78BFA', 'stroke-width': 2.5 }, sn1G);
  T(sn1G, 169, -26, 'C⁺', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sn1G, 94, -28, 'R', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sn1G, 244, -28, 'R', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const sn1Top = arrow(sn1G, 169, -92, 169, -56, { color: '#2DD4BF', width: 4.5 });
  const sn1Bot = arrow(sn1G, 169, 24, 169, -12, { color: '#2DD4BF', width: 4.5 });
  T(sn1G, 232, -74, '50% top', { size: 14.5, weight: 800, fill: '#56D69B', font: FB });
  T(sn1G, 232, 14, '50% bottom', { size: 14.5, weight: 800, fill: '#56D69B', font: FB });
  T(sn1G, 169, 48, 'Trigonal planar (120°) sp²', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -328, y: 78, width: 656, height: 114, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#C4B5FD', 'stroke-width': 2.5 }, sn1G);
  T(sn1G, 0, 118, 'rate = k [RX]   (1st order · ZERO order in Nu⁻!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sn1G, 0, 160, 'Secondary (2°) halogenoalkanes react by a MIXTURE of SN1 and SN2!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 4. Dual Animated Energy Profiles ('profiles')
  const profG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, profG);
  T(profG, 0, -180, 'POTENTIAL-ENERGY PROFILES: SN2 vs SN1 [HL]', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left chart: SN2
  E('rect', { x: -330, y: -148, width: 320, height: 332, rx: 14, fill: 'rgba(20,184,166,0.1)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, profG);
  T(profG, -170, -116, 'SN2: 1 PEAK (NO WELL)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('path', { d: 'M-296,-88 L-296,112 L-32,112', fill: 'none', stroke: '#94A3B8', 'stroke-width': 2.5 }, profG);
  const cSn2 = E('path', { d: 'M-286,44 L-250,44 C-214,44 -198,-64 -166,-64 C-134,-64 -116,80 -80,80 L-42,80', fill: 'none', stroke: '#2DD4BF', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, profG);
  E('circle', { cx: -166, cy: -64, r: 6, fill: '#FFE45C' }, profG);
  T(profG, -166, -78, 'TS: [HO···C···X]⁻', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(profG, -170, 152, 'Single concerted barrier', { size: 16, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });

  // Right chart: SN1
  E('rect', { x: 10, y: -148, width: 320, height: 332, rx: 14, fill: 'rgba(167,139,250,0.1)', stroke: '#A78BFA', 'stroke-width': 2.5 }, profG);
  T(profG, 170, -116, 'SN1: 2 PEAKS + INTERMEDIATE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('path', { d: 'M44,-88 L44,112 L308,112', fill: 'none', stroke: '#94A3B8', 'stroke-width': 2.5 }, profG);
  const cSn1 = E('path', { d: 'M52,44 L80,44 C100,44 108,-66 130,-66 C152,-66 160,16 178,16 C196,16 206,-26 226,-26 C246,-26 256,82 280,82 L302,82', fill: 'none', stroke: '#A78BFA', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, profG);
  E('circle', { cx: 130, cy: -66, r: 6, fill: '#FF6B6B' }, profG);
  T(profG, 128, -78, 'TS1 (RDS)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('circle', { cx: 178, cy: 16, r: 6, fill: '#38BDF8' }, profG);
  T(profG, 178, 42, 'Planar R₃C⁺', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(profG, 232, -38, 'TS2', { size: 14.5, weight: 800, anchor: 'middle', fill: '#C4B5FD', font: FB });
  T(profG, 170, 152, 'E_a1 > E_a2 · Carbocation well', { size: 16, weight: 700, anchor: 'middle', fill: '#EDE9FE', font: FB });

  // 5. Stereochemistry & Chiral Drugs ('stereo')
  const stG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, stG);
  T(stG, 0, -172, 'STEREOCHEMISTRY AT A CHIRAL CARBON [HL]', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -140, width: 318, height: 204, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, stG);
  T(stG, -169, -104, 'SN2  →  INVERSION', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(stG, -169, -62, '180° backside attack\nflips 3D configuration\nlike an umbrella in wind!\n**100% Walden inversion**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 27 });

  E('rect', { x: 10, y: -140, width: 318, height: 204, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2.5 }, stG);
  T(stG, 169, -104, 'SN1  →  RACEMIC', { size: 20, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(stG, 169, -62, 'Planar sp² R₃C⁺ attacked\nequally from BOTH faces!\n**50:50 racemic mixture**\n(optically inactive)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 27 });

  E('rect', { x: -328, y: 84, width: 656, height: 100, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, stG);
  T(stG, 0, 122, 'PHARMACEUTICAL REAL-WORLD IMPACT', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stG, 0, 158, '(S)-ibuprofen relieves pain vs (R)-ibuprofen is inactive — SN2 preserves chiral purity!', { size: 15, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 6. Polar Aprotic vs Protic Solvents ('solvents')
  const solComp = ibchmCompare(d.fg,
    { title: 'SN2: POLAR APROTIC', col: IBCHM.teal, body: '**Propanone, DMSO, DMF**\nNo O−H or N−H H-bonds:\nleaves **Nu⁻ naked & reactive**!\nCharged **OH⁻** beats neutral **H₂O** (in rate law!).' },
    { title: 'SN1: POLAR PROTIC', col: IBCHM.violet, body: '**Water (H₂O), Ethanol**\nStabilizes **R₃C⁺** & **X⁻** via H-bonds / ion–dipole → lowers **E_a1**!\n**Nu⁻ strength** has **NO effect** on SN1 rate!' },
    { w: 710 });

  // 7. Leaving Group Reactivity + AgNO3 Test Tubes ('leaving')
  const lvG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, lvG);
  T(lvG, 0, -180, 'LEAVING-GROUP TREND (BOTH SN1 & SN2) [HL]', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ordChip = chip(lvG, 'R−I   >   R−Br   >   R−Cl   >   R−F', { size: 24, fill: 'rgba(20,184,166,0.22)', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(ordChip, 0, -124);
  T(lvG, 0, -72, 'C−X BOND ENTHALPY BEATS POLARITY:  C−I (228) < C−Cl (324) < C−F (492 kJ mol⁻¹)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Three AgNO3/ethanol test tubes
  const tubes = [
    [-210, 'R−I  →  AgI', 'YELLOW ppt', 'FASTEST!', '#FACC15'],
    [0, 'R−Br  →  AgBr', 'CREAM ppt', 'MEDIUM', '#FEF3C7'],
    [210, 'R−Cl  →  AgCl', 'WHITE ppt', 'SLOWEST', '#F8FAFC'],
  ];
  const pptLayers = [];
  tubes.forEach(([cx, lbl, colTxt, spd, hex]) => {
    const tt = testTube(lvG, 44, 134, { level: 0.7, liquid: 'rgba(148,163,184,0.28)' }); tr(tt, cx, 36);
    const ppt = E('rect', { x: cx - 18, y: 74, width: 36, height: 24, rx: 10, fill: hex }, lvG);
    pptLayers.push(ppt);
    T(lvG, cx, 130, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(lvG, cx, 156, colTxt, { size: 15.5, weight: 800, anchor: 'middle', fill: hex, font: FB });
    T(lvG, cx, 182, spd, { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  });

  // 8. Worked SN2 & SN1 Rate Checks ('snwork')
  const wrkG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, wrkG);
  T(wrkG, 0, -172, 'WORKED RATE & STEREOCHEMISTRY CHECKS [HL]', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -136, width: 656, height: 144, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, wrkG);
  T(wrkG, -306, -102, '1. (R)-2-bromobutane + NaOH in PROPANONE (SN2)', { size: 18, weight: 800, fill: '#56D69B' });
  T(wrkG, -306, -66, 'rate = k[C₄H₉Br][OH⁻]   →   2× [RX] and 3× [OH⁻]   ⇒   2 × 3 = 6× RATE!', { size: 17, weight: 800, fill: '#FFFFFF', font: FB });
  T(wrkG, -306, -28, 'Stereochemistry: Walden inversion  →  optically active (S)-butan-2-ol!', { size: 16.5, weight: 700, fill: '#FFE45C', font: FB });

  E('rect', { x: -328, y: 28, width: 656, height: 148, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, wrkG);
  T(wrkG, -306, 62, '2. 3° 2-chloro-2-methylpropane + NaOH(aq) (SN1)', { size: 18, weight: 800, fill: '#C4B5FD' });
  T(wrkG, -306, 98, 'rate = k[(CH₃)₃CCl]   →   3× [RX] and 4× [OH⁻]   ⇒   3× RATE ONLY!', { size: 17, weight: 800, fill: '#FFFFFF', font: FB });
  T(wrkG, -306, 136, 'Zero order in OH⁻: quadrupling [OH⁻] has ZERO effect on the slow RDS!', { size: 16.5, weight: 700, fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('sn2mech') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('sn1mech') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('profiles') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('stereo') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('solvents') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('leaving') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('snwork') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(mysG, at('mystery') + 0.05, end('mystery') + 0.2, 780, 385);
  d.pop(sn2G, at('sn2mech') + 0.05, end('sn2mech') + 0.2, 785, 385);
  d.pop(sn1G, at('sn1mech') + 0.05, end('sn1mech') + 0.2, 785, 385);
  d.pop(profG, at('profiles') + 0.05, end('profiles') + 0.2, 780, 385);
  d.pop(stG, at('stereo') + 0.05, end('stereo') + 0.2, 780, 385);
  d.pop(solComp, at('solvents') + 0.05, end('solvents') + 0.2, 780, 385);
  d.pop(lvG, at('leaving') + 0.05, end('leaving') + 0.2, 780, 385);
  d.pop(wrkG, at('snwork') + 0.05, end('snwork') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('mystery') && t <= end('mystery') + 0.3) {
      const p = P(t, at('mystery') + 0.8, 1.2, easeOut);
      const h = lerp(42, 122, p);
      attr(bar1New, 'y', 100 - h);
      attr(bar1New, 'height', h);
      op(lbl1Rate, P(t, at('mystery') + 1.6, 0.35, pop));
    }
    if (t >= at('sn2mech') && t <= end('sn2mech') + 0.3) {
      const p = P(t, at('sn2mech') + 0.4, 2.6, ease);
      sn2Arr.set(P(t, at('sn2mech') + 0.3, 0.8, easeOut));
      tr(sn2HO, lerp(-20, 68, p), 0);
      tr(sn2Br, lerp(0, 22, p), 0);
      // Umbrella flip from -22 -> 0 (flat TS) -> +20
      const flipX = lerp(-22, 20, p);
      attr(armTop, 'x2', flipX);
      attr(armBot, 'x2', flipX);
      op(tsBrack, 0.72 + 0.28 * Math.sin(clamp(p) * Math.PI));
      op(sn2DotL, clamp(p * 1.6));
      op(sn2DotR, clamp((1 - p) * 1.6 + 0.35));
      op(sn2C, 1);
    }
    if (t >= at('sn1mech') && t <= end('sn1mech') + 0.3) {
      sn1Top.set(P(t, at('sn1mech') + 1.6, 0.8, easeOut));
      sn1Bot.set(P(t, at('sn1mech') + 1.6, 0.8, easeOut));
    }
    if (t >= at('profiles') && t <= end('profiles') + 0.3) {
      attr(cSn2, 'stroke-dashoffset', (1 - P(t, at('profiles') + 0.3, 1.4, easeOut)).toFixed(4));
      attr(cSn1, 'stroke-dashoffset', (1 - P(t, at('profiles') + 1.4, 1.8, easeOut)).toFixed(4));
    }
    if (t >= at('leaving') && t <= end('leaving') + 0.3) {
      op(pptLayers[0], P(t, at('leaving') + 0.9, 0.4, pop));
      op(pptLayers[1], P(t, at('leaving') + 1.7, 0.5, pop));
      op(pptLayers[2], P(t, at('leaving') + 2.5, 0.6, pop));
    }
  };
});
