/* Scene 5: S2.2 [HL] Resonance, ozone & hybridization.
   Carbonate CO3 2- delocalized resonance hybrid (129 pm, BO 1.33, never flips!),
   Bond-order cards (O3 1.5, RCOO- 1.5, Benzene C6H6 1.5 · 139 pm · 152 kJ/mol),
   SHOWPIECE 1: Animated Stratospheric UV Filter (O2 <242 nm vs O3 <330 nm UV-B),
   Catalytic Ozone Depletion Cycle (Cl• & NO• regeneration),
   Animated Sigma vs Pi orbital overlap + counting rule,
   Hybridization table (4->sp3, 3->sp2, 2->sp),
   SHOWPIECE 2: Live Acrylonitrile CH2=CH-C≡N σ/π Bond Counter & Hybridization Map, and C-H trap. */
scene('resonance', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Carbonate CO3 2- Resonance Hybrid ('res1')
  const res1G = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, res1G);
  T(res1G, 0, -164, '[HL] RESONANCE HYBRID: CO₃²⁻ (NEVER FLIPS!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Delocalized CO3 2- hybrid on left
  const cx = -158, cy = -6;
  [[0, -84], [-72, 42], [72, 42]].forEach(([dx, dy]) => {
    E('line', { x1: cx, y1: cy, x2: cx + dx, y2: cy + dy, stroke: '#E2E8F0', 'stroke-width': 5 }, res1G);
    E('line', { x1: cx + dy * 0.08, y1: cy - dx * 0.08, x2: cx + dx + dy * 0.08, y2: cy + dy - dx * 0.08, stroke: '#A78BFA', 'stroke-width': 3.5, 'stroke-dasharray': '6 5' }, res1G);
    E('circle', { cx: cx + dx, cy: cy + dy, r: 20, fill: ball('#EF4444', '#991B1B') }, res1G);
    T(res1G, cx + dx, cy + dy + 7, 'O', { size: 19, weight: 800, anchor: 'middle', fill: '#FFF' });
  });
  const piRing = E('circle', { cx, cy, r: 44, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '12 8' }, res1G);
  E('circle', { cx, cy, r: 22, fill: ball('#64748B', '#1E293B') }, res1G);
  T(res1G, cx, cy + 7, 'C', { size: 20, weight: 800, anchor: 'middle', fill: '#FFF' });
  T(res1G, cx + 92, cy - 68, '2−', { size: 24, weight: 800, fill: '#C4B5FD' });
  // Right specs
  E('rect', { x: -4, y: -116, width: 328, height: 226, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2.5 }, res1G);
  T(res1G, 160, -76, 'BO = 4 pairs / 3 sites', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(res1G, 160, -34, 'Bond Order = 1.33', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(res1G, 160, 18, 'All 3 C–O bonds = 129 pm\n(between C=O 122 pm\nand C−O 143 pm!)', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(res1G, 160, 88, 'Same BO = 1.33 in NO₃⁻!', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  const noFlip = chip(res1G, 'Single lower-energy hybrid with delocalized π electrons!', { size: 18.5, fill: '#1E293B', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(noFlip, 0, 156);

  // 2. Bond Order Trio: O3, RCOO-, Benzene ('res2')
  const res2G = ibchmSteps(d.fg, '[HL] KEY DELOCALIZED BOND ORDERS (BO = PAIRS / SITES)', [
    ['O₃ & RCOO⁻', '3 pairs / 2 sites → **BO = 1.50** (bent 117° in O₃)'],
    ['CO₃²⁻ & NO₃⁻', '4 pairs / 3 sites → **BO = 1.33** (trigonal planar 120°)'],
    ['BENZENE C₆H₆', '9 pairs / 6 links → **BO = 1.50** (all **139 pm** equal!)'],
    ['STABILITY', 'Benzene gains **~152 kJ mol⁻¹** → prefers **substitution**!'],
  ], { w: 720, stroke: IBCHM.violet });

  // 3. SHOWPIECE 1: Animated Stratospheric UV Filter ('oz1')
  const oz1G = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, oz1G);
  T(oz1G, 0, -166, '[HL] STRATOSPHERIC UV SHIELD: O₂ vs O₃', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top beam: Short-λ UV (<242 nm) absorbed by O2
  E('rect', { x: -328, y: -124, width: 656, height: 122, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, oz1G);
  const wO2 = sineWave(oz1G, { w: 230, amp: 20, wl: 34, color: '#A78BFA', width: 4 }); tr(wO2, -304, -64);
  T(oz1G, -189, -98, 'Higher-E UV (<242 nm)', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('rect', { x: -48, y: -104, width: 356, height: 84, rx: 12, fill: 'rgba(15,23,42,0.75)', stroke: '#38BDF8', 'stroke-width': 2 }, oz1G);
  T(oz1G, 130, -68, 'O₂  (O=O · BO = 2.0 · 498 kJ mol⁻¹)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(oz1G, 130, -34, 'Stronger double bond needs shorter-λ UV', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Bottom beam: Longer-λ UV-B (<330 nm) absorbed by O3
  E('rect', { x: -328, y: 18, width: 656, height: 122, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, oz1G);
  const wO3 = sineWave(oz1G, { w: 230, amp: 20, wl: 62, color: '#F5B731', width: 4 }); tr(wO3, -304, 78);
  T(oz1G, -189, 44, 'Lower-E UV-B (<330 nm)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -48, y: 38, width: 356, height: 84, rx: 12, fill: 'rgba(15,23,42,0.75)', stroke: '#F5B731', 'stroke-width': 2 }, oz1G);
  T(oz1G, 130, 74, 'O₃  (BO = 1.5 · ~364 kJ mol⁻¹)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(oz1G, 130, 108, 'Weaker delocalized bond blocks UV-B!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const uvNote = chip(oz1G, 'E = hc/λ : weaker bond in O₃ absorbs longer-wavelength UV-B!', { size: 18.5, fill: '#0F172A', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(uvNote, 0, 174);

  // 4. Catalytic Ozone Depletion ('oz2')
  const oz2G = ibchmCard(d.fg,
    '**[HL] CATALYTIC OZONE DEPLETION (Cl• & NO•):**\n• Step 1: **Cl• + O₃ → ClO• + O₂**\n• Step 2: **ClO• + O• → Cl• + O₂**  (Cl• regenerated!)\n• Net: **O₃ + O• → 2 O₂**  (same cycle for **NO•** / **NO₂•**!)',
    { w: 695, size: 24, tab: 'CFC & NO• CATALYSIS', tabCol: '#B91C1C', stroke: IBCHM.bad, boldFill: '#FFE45C' });

  // 5. Sigma vs Pi Orbital Overlap ('sigpi')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, spG);
  T(spG, 0, -166, '[HL] SIGMA (σ) vs PI (π) COVALENT BONDS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Sigma head-on
  E('rect', { x: -330, y: -130, width: 314, height: 244, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, spG);
  T(spG, -173, -94, 'SIGMA (σ) · HEAD-ON', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('ellipse', { cx: -212, cy: -20, rx: 52, ry: 22, fill: 'rgba(56,189,248,0.32)', stroke: '#38BDF8', 'stroke-width': 2.5 }, spG);
  E('ellipse', { cx: -134, cy: -20, rx: 52, ry: 22, fill: 'rgba(56,189,248,0.32)', stroke: '#38BDF8', 'stroke-width': 2.5 }, spG);
  E('circle', { cx: -232, cy: -20, r: 7, fill: '#FFF' }, spG);
  E('circle', { cx: -114, cy: -20, r: 7, fill: '#FFF' }, spG);
  T(spG, -173, 44, 'e⁻ density BETWEEN nuclei\nAllows FREE ROTATION!', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right: Pi sideways
  E('rect', { x: 16, y: -130, width: 314, height: 244, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2.5 }, spG);
  T(spG, 173, -94, 'PI (π) · SIDEWAYS p-p', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  [124, 222].forEach(px => {
    E('ellipse', { cx: px, cy: -48, rx: 16, ry: 26, fill: 'rgba(167,139,250,0.35)', stroke: '#A78BFA', 'stroke-width': 2 }, spG);
    E('ellipse', { cx: px, cy: 6, rx: 16, ry: 26, fill: 'rgba(240,106,138,0.32)', stroke: '#F06A8A', 'stroke-width': 2 }, spG);
    E('circle', { cx: px, cy: -21, r: 6.5, fill: '#FFF' }, spG);
  });
  E('path', { d: 'M124,-52 Q173,-70 222,-52 M124,10 Q173,28 222,10', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '5 4' }, spG);
  T(spG, 173, 66, 'Above & below axis\nRESTRICTS rotation (E/Z)!', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const cntBar = chip(spG, 'Single = 1 σ   ·   Double = 1 σ + 1 π   ·   Triple = 1 σ + 2 π', { size: 20, fill: '#0F172A', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(cntBar, 0, 156);

  // 6. Hybridization Table ('hyb1')
  const hybSteps = ibchmSteps(d.fg, '[HL] HYBRIDIZATION ↔ ELECTRON DOMAINS (LPs COUNT!)', [
    ['4 DOM → sp³', '109.5° · 0 p left · **CH₄, NH₃, H₂O, diamond**'],
    ['3 DOM → sp²', '120° · 1 unhyb. p (1 π) · **C₂H₄, C₆H₆, graphite, CO₃²⁻**'],
    ['2 DOM → sp', '180° · 2 unhyb. p (2 π) · **C₂H₂, CO₂, HCN**'],
  ], { w: 720, stroke: IBCHM.violet });

  // 7. SHOWPIECE 2: Live Acrylonitrile σ/π Counter & Hybridization Map ('acry1')
  const acG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, acG);
  T(acG, 0, -164, '[HL] ACRYLONITRILE (CH₂=CH−C≡N): σ/π & HYBRIDIZATION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Expanded skeletal diagram with explicit C-H bonds!
  // C1(-175,-20), C2(-30,-20), C3(115,-20), N(255,-20)
  // C-H bonds
  E('line', { x1: -175, y1: -20, x2: -245, y2: -76, stroke: '#56D69B', 'stroke-width': 4.5 }, acG);
  E('line', { x1: -175, y1: -20, x2: -245, y2: 36, stroke: '#56D69B', 'stroke-width': 4.5 }, acG);
  E('line', { x1: -30, y1: -20, x2: -30, y2: -94, stroke: '#56D69B', 'stroke-width': 4.5 }, acG);
  // C1=C2 double
  E('line', { x1: -175, y1: -26, x2: -30, y2: -26, stroke: '#38BDF8', 'stroke-width': 4.5 }, acG);
  E('line', { x1: -175, y1: -14, x2: -30, y2: -14, stroke: '#F06A8A', 'stroke-width': 4.5 }, acG);
  // C2-C3 single
  E('line', { x1: -30, y1: -20, x2: 115, y2: -20, stroke: '#38BDF8', 'stroke-width': 4.5 }, acG);
  // C3≡N triple
  E('line', { x1: 115, y1: -32, x2: 255, y2: -32, stroke: '#F06A8A', 'stroke-width': 4 }, acG);
  E('line', { x1: 115, y1: -20, x2: 255, y2: -20, stroke: '#38BDF8', 'stroke-width': 4.5 }, acG);
  E('line', { x1: 115, y1: -8, x2: 255, y2: -8, stroke: '#F06A8A', 'stroke-width': 4 }, acG);

  // Atom balls
  [[-245, -76, 'H', '#F8FAFC', '#1E293B'], [-245, 36, 'H', '#F8FAFC', '#1E293B'], [-30, -94, 'H', '#F8FAFC', '#1E293B'],
   [-175, -20, 'C1', '#475569', '#FFF'], [-30, -20, 'C2', '#475569', '#FFF'], [115, -20, 'C3', '#475569', '#FFF'], [255, -20, 'N', '#3B82F6', '#FFF']].forEach(([x, y, lb, bg, fg]) => {
    E('circle', { cx: x, cy: y, r: lb === 'H' ? 16 : 22, fill: bg, stroke: '#0F172A', 'stroke-width': 2.5 }, acG);
    T(acG, x, y + 6, lb, { size: lb === 'H' ? 15 : 18, weight: 800, anchor: 'middle', fill: fg });
  });
  // Hybridization badges under C1, C2, C3
  const hybBadges = [
    [-175, '3 dom → sp²', '#2DD4BF'],
    [-30, '3 dom → sp²', '#2DD4BF'],
    [115, '2 dom → sp', '#F5B731'],
  ].map(([x, txt, col]) => {
    const ch = chip(acG, txt, { size: 17, fill: '#1E293B', stroke: col, sw: 2.5, color: col });
    tr(ch, x, 54);
    return ch;
  });
  // Totals box
  E('rect', { x: -322, y: 102, width: 644, height: 82, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: IBCHM.gold, 'stroke-width': 2.5 }, acG);
  T(acG, 0, 138, 'σ bonds:  3 (C−H) + 1 (C=C) + 1 (C−C) + 1 (C≡N)  =  6 σ', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(acG, 0, 170, 'π bonds:  1 (C=C) + 2 (C≡N)  =  3 π', { size: 19, weight: 800, anchor: 'middle', fill: '#F06A8A' });

  // 8. C-H Hidden Sigma Bond Trap ('chtrap')
  const cCh = ibchmCard(d.fg,
    '**[HL] #1 PAPER 1 SIGMA-BOND TRAP:**\nAlways **expand every C−H single bond** in condensed formulas like **CH₃COCH₃** or **CH₃CN** before counting total σ bonds!',
    { w: 690, size: 25, tab: 'EXAM ALERT', tabCol: '#B91C1C', stroke: IBCHM.bad, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('res2') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('oz1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('oz2') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('sigpi') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('hyb1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('acry1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('chtrap') - 0.05, { conf: 'aaron', cast: { aaron: { x: 245, y: 445, s: 0.98, mood: 'happy' } } });

  d.pop(res1G, at('res1') + 0.05, end('res1') + 0.2, 780, 380);
  d.pop(res2G, at('res2') + 0.05, end('res2') + 0.2, 780, 380);
  d.pop(oz1G, at('oz1') + 0.05, end('oz1') + 0.2, 780, 380);
  d.pop(oz2G, at('oz2') + 0.05, end('oz2') + 0.2, 780, 380);
  d.pop(spG, at('sigpi') + 0.05, end('sigpi') + 0.2, 780, 380);
  d.pop(hybSteps, at('hyb1') + 0.05, end('hyb1') + 0.2, 780, 380);
  d.pop(acG, at('acry1') + 0.05, end('acry1') + 0.2, 780, 380);
  d.pop(cCh, at('chtrap') + 0.05, end('chtrap') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('res1') && t <= end('res1') + 0.3) {
      attr(piRing, 'stroke-dashoffset', (-t * 28).toFixed(1));
    }
    if (t >= at('res2') && t <= end('res2') + 0.3) {
      const f = clamp((t - at('res2')) / Math.max(1, end('res2') - at('res2')));
      res2G.step(1 + f * 4.4);
    }
    if (t >= at('oz1') && t <= end('oz1') + 0.3) {
      wO2.set({ phase: t * 1.4 });
      wO3.set({ phase: t * 0.9 });
    }
    if (t >= at('hyb1') && t <= end('hyb1') + 0.3) {
      const f = clamp((t - at('hyb1')) / Math.max(1, end('hyb1') - at('hyb1')));
      hybSteps.step(1 + f * 3.5);
    }
    if (t >= at('acry1') && t <= end('acry1') + 0.3) {
      hybBadges.forEach((b, i) => op(b, P(t, at('acry1') + 2.0 + i * 0.6, 0.5, easeOut)));
    }
  };
});
