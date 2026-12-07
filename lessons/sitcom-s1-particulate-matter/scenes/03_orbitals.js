/* Scene 3: S1.3 Emission spectra & electron configurations (SL).
   Continuous vs hydrogen 4-line visible spectrum, Emission vs Absorption compare,
   SHOWPIECE 1: Converging Hydrogen Energy-Level Ladder (Lyman/Balmer/Paschen + high-f convergence),
   Shell 2n² + s/p/d/f orbital shapes, Aufbau/Pauli/Hund rules,
   SHOWPIECE 2: Orbital-Box Stage for Cr, Cu exceptions & FIFO-4s (Fe -> Fe²⁺ -> Fe³⁺). */
scene('orbitals', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital');

  // 1. Continuous vs Hydrogen Line Spectrum ('spec1')
  const specG = G(d.fg);
  E('rect', { x: -350, y: -205, width: 700, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.violet, 'stroke-width': 4 }, specG);
  T(specG, 0, -158, 'CONTINUOUS RAINBOW vs HYDROGEN LINE SPECTRUM', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Continuous rainbow bar (built cleanly with 7 vertical strips)
  T(specG, -315, -110, 'Continuous (white sunlight — ALL wavelengths):', { size: 18, weight: 700, fill: '#E2E8F0', font: FB });
  const rCols = ['#7C3AED', '#4F46E5', '#2563EB', '#06B6D4', '#22C55E', '#EAB308', '#F97316', '#EF4444'];
  rCols.forEach((col, i) => E('rect', { x: -315 + i * 78.75, y: -96, width: 79.5, height: 46, fill: col }, specG));
  E('rect', { x: -315, y: -96, width: 630, height: 46, rx: 6, fill: 'none', stroke: '#CBD5E1', 'stroke-width': 2.5 }, specG);
  // Hydrogen emission barcode (4 sharp lines on black)
  T(specG, -315, -14, 'Hydrogen emission (4 discrete visible Balmer lines):', { size: 18, weight: 700, fill: '#E2E8F0', font: FB });
  E('rect', { x: -315, y: 0, width: 630, height: 68, rx: 8, fill: '#020617', stroke: '#64748B', 'stroke-width': 2.5 }, specG);
  const hLines = [
    [-264, '#8B5CF6', '410 nm\n(6→2)'],
    [-184, '#3B82F6', '434 nm\n(5→2)'],
    [-82, '#06B6D4', '486 nm\n(4→2)'],
    [220, '#EF4444', '656 nm\n(3→2)'],
  ];
  const hLineEls = hLines.map(([x, col, lbl]) => {
    const ln = G(specG);
    E('rect', { x: x - 4, y: 2, width: 8, height: 64, fill: col }, ln);
    T(ln, x, 92, lbl, { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
    return ln;
  });
  const specChip = chip(specG, 'c = fλ  (3.00 × 10⁸ m s⁻¹)   →   QUANTIZED ENERGY LEVELS!', { size: 19, fill: '#3B0764', stroke: '#A78BFA', sw: 2.5, color: '#FFE45C' });
  tr(specChip, 0, 162);

  // 2. Emission vs Absorption ('emabs')
  const cEmAbs = ibchmCompare(d.fg,
    { title: 'EMISSION SPECTRUM', col: '#56D69B', body: 'Excited electron **FALLS** to a lower shell\n• **Releases** photon (**ΔE = hf**)\n• **Bright coloured lines** on dark background' },
    { title: 'ABSORPTION SPECTRUM', col: '#F5B731', body: 'Electron **JUMPS UP** to a higher shell\n• **Absorbs** photon of exact **ΔE**\n• **Dark lines** on continuous rainbow' },
    { w: 710 });

  // 3. SHOWPIECE 1: Converging Hydrogen Energy-Level Ladder ('series' + 'conv')
  const ladG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, ladG);
  const ladHead = T(ladG, 0, -188, 'HYDROGEN ENERGY LEVELS — L-B-P = 1-2-3 = U-V-I', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Energy levels converging upward toward n=inf
  const levels = [
    ['n = ∞', -144, '#94A3B8', '6 4'],
    ['n = 5', -120, '#CBD5E1', null],
    ['n = 4', -96, '#CBD5E1', null],
    ['n = 3', -60, '#E2E8F0', null],
    ['n = 2', 14, '#FFFFFF', null],
    ['n = 1', 146, '#FFFFFF', null],
  ];
  levels.forEach(([lbl, y, col, dash]) => {
    E('line', { x1: -262, y1: y, x2: 295, y2: y, stroke: col, 'stroke-width': lbl === 'n = 1' ? 3.5 : 2, 'stroke-dasharray': dash || undefined }, ladG);
    T(ladG, -274, y + 6, lbl, { size: 17.5, weight: 800, anchor: 'end', fill: col });
  });
  T(ladG, 294, -152, 'convergence limit', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });

  // Lyman arrows (UV, -> n=1)
  const lyman1 = arrow(ladG, -210, 14, -210, 144, { color: '#A855F7', width: 4.5, head: 14 });
  const lyman2 = arrow(ladG, -172, -60, -172, 144, { color: '#A855F7', width: 4.5, head: 14 });
  const lyman3 = arrow(ladG, -134, -144, -134, 144, { color: '#C084FC', width: 4.5, head: 14 });
  T(ladG, -172, 174, 'Lyman (n=1 · UV)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C084FC' });

  // Balmer arrows (Visible, -> n=2)
  const balmRed = arrow(ladG, -34, -60, -34, 12, { color: '#EF4444', width: 5, head: 14 });
  const balmCyan = arrow(ladG, 18, -96, 18, 12, { color: '#06B6D4', width: 5, head: 14 });
  const balmBlue = arrow(ladG, 70, -120, 70, 12, { color: '#3B82F6', width: 5, head: 14 });
  T(ladG, 18, 42, 'Balmer (n=2 · Visible)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Paschen arrows (IR, -> n=3)
  const pasch1 = arrow(ladG, 196, -96, 196, -62, { color: '#F59E0B', width: 4.5, head: 13 });
  const pasch2 = arrow(ladG, 240, -120, 240, -62, { color: '#F59E0B', width: 4.5, head: 13 });
  T(ladG, 218, -32, 'Paschen (n=3 · IR)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FBBF24' });

  // Bottom convergence readout pill
  const convBar = chip(ladG, 'CONVERGENCE AT HIGH f / SHORT λ:  5→2 (blue)  vs  3→2 (red 656 nm)', { size: 16.5, fill: '#1E1B4B', stroke: '#38BDF8', sw: 2.5, color: '#FFE45C' });
  tr(convBar, 0, 206);

  // 4. Shells 2n² & Orbital Shapes ('shells')
  const shG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, shG);
  T(shG, 0, -170, 'MAIN SHELLS (2n²) & ATOMIC ORBITALS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(shG, 0, -134, 'n=1 → 2 e⁻   |   n=2 → 8 e⁻   |   n=3 → 18 e⁻   |   n=4 → 32 e⁻', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4 sublevel tiles (s, p, d, f)
  const subs = [
    [-250, 's', '1 orbital', 'max 2 e⁻', 'Sphere', '#38BDF8'],
    [-84, 'p', '3 orbitals', 'max 6 e⁻', 'Dumbbells', '#A78BFA'],
    [84, 'd', '5 orbitals', 'max 10 e⁻', 'Cloverleaf', '#2DD4BF'],
    [250, 'f', '7 orbitals', 'max 14 e⁻', 'Complex', '#F5B731'],
  ];
  subs.forEach(([cx, sym, orbs, cap, shape, col]) => {
    E('rect', { x: cx - 74, y: -102, width: 148, height: 228, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, shG);
    T(shG, cx, -66, sym + ' sublevel', { size: 22, weight: 800, anchor: 'middle', fill: col });
    if (sym === 's') {
      E('circle', { cx, cy: -14, r: 28, fill: ball('#38BDF8', '#0369A1') }, shG);
    } else if (sym === 'p') {
      E('ellipse', { cx: cx - 18, cy: -14, rx: 18, ry: 12, fill: ball('#A78BFA', '#5B21B6') }, shG);
      E('ellipse', { cx: cx + 18, cy: -14, rx: 18, ry: 12, fill: ball('#C4B5FD', '#6D28D9') }, shG);
    } else if (sym === 'd') {
      [[-14, -26], [14, -26], [-14, -2], [14, -2]].forEach(([dx, dy]) =>
        E('circle', { cx: cx + dx, cy: dy, r: 12, fill: ball('#2DD4BF', '#0F766E') }, shG));
    } else {
      for (let k = 0; k < 6; k++) {
        const a = k * TAU / 6;
        E('circle', { cx: cx + Math.cos(a) * 18, cy: -14 + Math.sin(a) * 18, r: 9, fill: ball('#F5B731', '#B45309') }, shG);
      }
    }
    T(shG, cx, 44, orbs, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(shG, cx, 72, cap, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(shG, cx, 102, shape, { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  const orbWarn = chip(shG, '1 ORBITAL = MAX 2 e⁻   ·   NEVER CONFUSE SUBLEVEL (2p = 6) WITH ORBITAL (2p_x = 2)!', { size: 15.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(orbWarn, 0, 168);

  // 5. Three Filling Rules ('rules')
  const ruleSteps = ibchmSteps(d.fg, 'THREE GROUND-STATE RULES (Z = 1 TO 36)', [
    ['AUFBAU', 'Fill lowest energy: **1s→2s→2p→3s→3p→4s→3d→4p**'],
    ['PAULI', 'Max **2 e⁻ per orbital**, **opposite spins (↑↓)**'],
    ['HUND', 'Degenerate orbitals: **singly, parallel spins** first!'],
  ], { w: 720, stroke: IBCHM.accent });

  // 6. SHOWPIECE 2: Animated Orbital-Box Stage ('excep' + 'fifo')
  const boxG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, boxG);
  const boxHead = T(boxG, 0, -184, 'MANDATORY IB EXCEPTIONS — Cr (Z=24) & Cu (Z=29)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Helper to draw a row of 5 3d boxes + 1 4s box
  const drawRow = (y, title, dArr, sStr, col, sub) => {
    const rg = G(boxG);
    T(rg, -320, y - 44, title, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(rg, 320, y - 44, sub, { size: 17.5, weight: 700, anchor: 'end', fill: col, font: FB });
    const dEls = dArr.map((sp, i) => {
      const bx = -320 + i * 84;
      E('rect', { x: bx, y: y - 28, width: 74, height: 64, rx: 8, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
      return T(rg, bx + 37, y + 16, sp, { size: 30, weight: 800, anchor: 'middle', fill: col });
    });
    T(rg, -110, y + 60, '3d', { size: 17, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: 185, y: y - 28, width: 88, height: 64, rx: 8, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5, 'stroke-dasharray': sStr ? undefined : '6 4' }, rg);
    const sEl = T(rg, 229, y + 16, sStr, { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, 229, y + 60, '4s', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return { rg, dEls, sEl };
  };

  // Exceptions layer ('excep')
  const exLayer = G(boxG);
  const crRow = drawRow(-82, 'Cr (Z=24):  [Ar] 3d⁵ 4s¹', ['↑', '↑', '↑', '↑', '↑'], '↑', '#38BDF8', 'Half-filled 3d · 6 unpaired!');
  const cuRow = drawRow(78, 'Cu (Z=29):  [Ar] 3d¹⁰ 4s¹', ['↑↓', '↑↓', '↑↓', '↑↓', '↑↓'], '↑', '#56D69B', 'Completely filled 3d¹⁰!');
  exLayer.appendChild(crRow.rg);
  exLayer.appendChild(cuRow.rg);

  // FIFO-4s layer ('fifo')
  const fiLayer = G(boxG);
  const fe2Row = drawRow(-82, 'Fe²⁺ (Z=26):  [Ar] 3d⁶', ['↑↓', '↑', '↑', '↑', '↑'], '↑↓', '#56D69B', '4s² removed FIRST → 4 unpaired');
  const fe3Row = drawRow(78, 'Fe³⁺ (Z=26):  [Ar] 3d⁵', ['↑', '↑', '↑', '↑', '↑'], '', '#C4B5FD', 'Then 1 from 3d → 5 unpaired');
  fiLayer.appendChild(fe2Row.rg);
  fiLayer.appendChild(fe3Row.rg);
  const cu2Pill = chip(fiLayer, 'Same FIFO-4s rule:  Cu ([Ar] 3d¹⁰ 4s¹)  →  Cu²⁺ = [Ar] 3d⁹!', { size: 18, fill: '#3B0764', stroke: '#A78BFA', sw: 2.5, color: '#FFE45C' });
  tr(cu2Pill, 0, 192);

  d.shot(0, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('emabs') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('series') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('conv') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('shells') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('rules') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('excep') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fifo') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(specG, at('spec1') + 0.05, end('spec1') + 0.2, 780, 380);
  d.pop(cEmAbs, at('emabs') + 0.05, end('emabs') + 0.2, 780, 380);
  d.pop(ladG, at('series') + 0.05, end('conv') + 0.2, 780, 385);
  d.pop(shG, at('shells') + 0.05, end('shells') + 0.2, 780, 380);
  d.pop(ruleSteps, at('rules') + 0.05, end('rules') + 0.2, 785, 380);
  d.pop(boxG, at('excep') + 0.05, end('fifo') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('spec1') && t <= end('spec1') + 0.3) {
      hLineEls.forEach((el, i) => op(el, P(t, at('spec1') + 0.4 + i * 0.28, 0.35)));
    }
    if (t >= at('series') && t <= end('conv') + 0.3) {
      const pL = P(t, at('series') + 0.2, 0.9, easeOut);
      const pB = P(t, at('series') + 1.1, 0.9, easeOut);
      const pP = P(t, at('series') + 2.0, 0.9, easeOut);
      lyman1.set(pL); lyman2.set(pL); lyman3.set(pL);
      balmRed.set(pB); balmCyan.set(pB); balmBlue.set(pB);
      pasch1.set(pP); pasch2.set(pP);
      const onConv = t >= at('conv') - 0.05;
      op(convBar, onConv ? P(t, at('conv') + 0.08, 0.35) : 0);
      setText(ladHead, onConv ? 'CONVERGENCE AT HIGH FREQUENCY / SHORT λ (−1/n²)'
        : 'HYDROGEN ENERGY LEVELS — L-B-P = 1-2-3 = U-V-I');
    }
    if (t >= at('rules') && t <= end('rules') + 0.3) {
      const f = clamp((t - at('rules')) / Math.max(1, end('rules') - at('rules')));
      ruleSteps.step(1 + f * 3.5);
    }
    if (t >= at('excep')) {
      const onFi = t >= at('fifo') - 0.05;
      op(exLayer, onFi ? 0 : 1);
      op(fiLayer, onFi ? 1 : 0);
      setText(boxHead, onFi ? 'FIFO-4s: REMOVE 4s ELECTRONS BEFORE 3d!'
        : 'MANDATORY IB EXCEPTIONS — Cr (Z=24) & Cu (Z=29)');
      if (onFi) {
        // Animate Fe 4s² flying upward out of the 4s box!
        const ej = P(t, at('fifo') + 0.25, 1.0, easeOut);
        tr(fe2Row.sEl, 0, -52 * ej);
        op(fe2Row.sEl, 1 - 0.85 * ej);
      } else {
        tr(fe2Row.sEl, 0, 0);
        op(fe2Row.sEl, 1);
      }
    }
  };
});
