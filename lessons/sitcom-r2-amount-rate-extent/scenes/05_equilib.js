/* Scene 5: R2.3 Dynamic equilibrium & Le Chatelier [SL].
   Dynamic Equilibrium balance visual (equal rates, constant unequal concentrations),
   Kc law & algebra board (omit s/l, 1/Kc, Kc^n, K1*K2), SHOWPIECE Live Animated Le Chatelier
   N2-Spike Concentration vs Time Graph (t1 vertical spike -> -x,-3x,+2x -> same Kc!),
   Pressure & Inert Gas rules, T-REX CONTROLS K Temperature vs Catalyst dashboard,
   Haber-Bosch 450°C / 20 MPa / Fe compromise, and Haemoglobin-O2 equilibrium card. */
scene('equilib', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Dynamic Equilibrium Visual ('dyn1')
  const dyG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent, 'stroke-width': 4 }, dyG);
  T(dyG, 0, -162, 'DYNAMIC EQUILIBRIUM IN A CLOSED SYSTEM  ·  R2.3', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated reversible arrows between Reactants & Products
  E('rect', { x: -315, y: -118, width: 205, height: 112, rx: 16, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3 }, dyG);
  T(dyG, -212, -74, 'REACTANTS', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(dyG, -212, -36, '[R] = CONSTANT', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const fwdA = arrow(dyG, -95, -78, 95, -78, { color: '#56D69B', width: 5, head: 15 });
  T(dyG, 0, -96, 'rate(forward)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const revA = arrow(dyG, 95, -44, -95, -44, { color: '#F97316', width: 5, head: 15 });
  T(dyG, 0, -18, 'rate(reverse)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });

  E('rect', { x: 110, y: -118, width: 205, height: 112, rx: 16, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 3 }, dyG);
  T(dyG, 212, -74, 'PRODUCTS', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dyG, 212, -36, '[P] = CONSTANT', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -315, y: 20, width: 630, height: 118, rx: 14, fill: 'rgba(30,41,59,0.82)', stroke: '#F5B731', 'stroke-width': 2.8 }, dyG);
  T(dyG, -290, 56, '1. **rate(forward) = rate(reverse)** — both still occur microscopically!', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(dyG, -290, 92, '2. Macroscopic **[conc], pressure, colour** stay **CONSTANT** (rarely equal!)', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(dyG, -290, 124, '3. Requires a **CLOSED system** (no matter escapes or enters).', { size: 17.5, weight: 700, fill: '#CBD5E1', boldFill: '#7DD3FC', font: FB });

  const dyFoot = chip(dyG, 'Equal RATES · Constant (NOT equal!) CONCENTRATIONS!', { size: 18.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(dyFoot, 0, 174);

  // 2. Equilibrium Constant Kc & Algebra ('kc1')
  const kcSteps = ibchmSteps(d.fg, 'EQUILIBRIUM LAW: K_c = ([C]ᶜ [D]ᵈ) / ([A]ᵃ [B]ᵇ)', [
    ['OMIT s & l', 'Include **(g) & (aq)** ONLY — omit pure (s), (l)!'],
    ['MAGNITUDE', '**K_c ≫ 1** → products · **K_c ≪ 1** → reactants'],
    ['REV / ×n', 'Reverse ⇒ **1/K_c** · Scale ×n ⇒ **(K_c)ⁿ**'],
    ['ADD EQS', 'Add equilibria ⇒ **K_total = K₁ × K₂**'],
  ], { w: 720, stroke: IBCHM.gold });

  // 3. SHOWPIECE: Animated Le Chatelier N2-Spike Concentration vs Time Graph ('lechat')
  const lcG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, lcG);
  T(lcG, 0, -188, 'LE CHATELIER: INJECTING N₂ INTO N₂ + 3H₂ ⇌ 2NH₃', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: origin at (-295, 130), x goes to 305, y goes to -130
  E('line', { x1: -295, y1: 130, x2: 315, y2: 130, stroke: '#CBD5E1', 'stroke-width': 3 }, lcG);
  E('line', { x1: -295, y1: 130, x2: -295, y2: -135, stroke: '#CBD5E1', 'stroke-width': 3 }, lcG);
  T(lcG, 10, 166, 'Time →', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(lcG, -326, 0, '[c]', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // Vertical dashed t1 (-115) and t2 (125)
  E('line', { x1: -115, y1: -124, x2: -115, y2: 130, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, lcG);
  E('line', { x1: 125, y1: -124, x2: 125, y2: 130, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, lcG);
  T(lcG, -205, -134, 'Equilibrium 1', { size: 15, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(lcG, 5, -134, 'Shift right (Q < K_c)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lcG, 215, -134, 'Equilibrium 2', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lcG, -115, 150, 't₁ (N₂ spike)', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(lcG, 125, 150, 't₂ (new eq.)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Animated curves (pathLength = 1):
  // [N2]: flat at y = -10, vertical spike up to y = -98 at x = -115, then drops (-x) to y = -46 at x = 125, flat to 290
  const n2P = E('path', { d: 'M-295,-10 L-115,-10 L-115,-98 C-60,-68 30,-48 125,-46 L290,-46', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, lcG);
  // [H2]: flat at y = -54, drops smoothly (-3x) to y = 32 at x = 125, flat to 290
  const h2P = E('path', { d: 'M-295,-54 L-115,-54 C-50,-32 30,24 125,32 L290,32', fill: 'none', stroke: '#EF4444', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, lcG);
  // [NH3]: flat at y = 84, rises smoothly (+2x) to y = -12 at x = 125, flat to 290
  const nh3P = E('path', { d: 'M-295,84 L-115,84 C-50,62 30,-4 125,-12 L290,-12', fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, lcG);

  const lN2 = T(lcG, 294, -54, '[N₂] (−x)', { size: 15, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  const lNH3 = T(lcG, 294, -20, '[NH₃] (+2x)', { size: 15, weight: 800, anchor: 'end', fill: '#56D69B' });
  const lH2 = T(lcG, 294, 52, '[H₂] (−3x)', { size: 15, weight: 800, anchor: 'end', fill: '#FCA5A5' });

  const lcFoot = chip(lcG, 'Partially opposes the spike — new equilibrium has the EXACT SAME K_c!', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(lcFoot, 0, 198);

  // 4. Pressure, Volume & Inert Gas ('press')
  const prCard = ibchmCard(d.fg,
    '**PRESSURE / VOLUME (GASES ONLY):**\n• **↑ Pressure (↓ V)** shifts toward **FEWER moles of gas (g)**\n• Ignore pure **solids (s)** and **liquids (l)** when counting moles!\n• **Inert gas** at constant volume ⇒ **NO SHIFT** (partial pressures unchanged)\n• Pressure NEVER changes **K_c**!',
    { w: 710, size: 22.5, tab: 'PRESSURE & VOLUME RULES', tabCol: '#6D28D9', stroke: IBCHM.violet, boldFill: '#FFE45C' });

  // 5. T-REX CONTROLS K — Temperature vs Catalyst ('trex')
  const trCmp = ibchmCompare(d.fg,
    { title: 'TEMPERATURE (T-REX!)', col: '#F5B731', body: '• **↑ T** shifts **endothermic**\n• **Exo forward (ΔH < 0):** ↑ T **decreases K_c**\n• **Endo forward (ΔH > 0):** ↑ T **increases K_c**\n• **ONLY T changes K_c!**' },
    { title: 'CATALYST', col: '#56D69B', body: '• Lowers **E_a** for BOTH directions equally\n• Equilibrium reached **FASTER**\n• **NO shift** in position\n• **NO change in K_c or yield!**' },
    { w: 720 });

  // 6. Industrial Haber–Bosch Compromise ('haber')
  const habSteps = ibchmSteps(d.fg, 'HABER–BOSCH: N₂(g) + 3H₂(g) ⇌ 2NH₃(g)  (ΔH⊖ = −92)', [
    ['DILEMMA', 'Low T boosts **K_c**, but **N≡N** stalls rate!'],
    ['450 °C', 'Compromise T: fast **rate** + workable yield'],
    ['20 MPa + Fe', 'High P favours **4→2 gas** · **Fe** speeds eq.'],
    ['RECYCLE', 'Liquefy **NH₃** (shifts right) + recycle N₂ & H₂!'],
  ], { w: 720, stroke: IBCHM.gold });

  // 7. Biological Haemoglobin-O2 Equilibrium ('hb')
  const hbCard = ibchmCard(d.fg,
    '**HAEMOGLOBIN–OXYGEN EQUILIBRIUM:**\n**Hb(aq) + 4O₂(g)  ⇌  Hb(O₂)₄(aq)**\n• **Lung alveoli** (high O₂ partial pressure) ⇒ shifts **RIGHT** (loads O₂)\n• **Respiring muscle** (low O₂ partial pressure) ⇒ shifts **LEFT** (releases O₂)',
    { w: 710, size: 22.5, tab: 'BIOLOGY MEETS LE CHATELIER', tabCol: '#B91C1C', stroke: IBCHM.rose, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('kc1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('lechat') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('press') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('trex') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('haber') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hb') - 0.05, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(dyG, at('dyn1') + 0.05, end('dyn1') + 0.2, 780, 380);
  d.pop(kcSteps, at('kc1') + 0.05, end('kc1') + 0.2, 780, 385);
  d.pop(lcG, at('lechat') + 0.05, end('lechat') + 0.2, 780, 385);
  d.pop(prCard, at('press') + 0.05, end('press') + 0.2, 785, 380);
  d.pop(trCmp, at('trex') + 0.05, end('trex') + 0.2, 780, 380);
  d.pop(habSteps, at('haber') + 0.05, end('haber') + 0.2, 780, 385);
  d.pop(hbCard, at('hb') + 0.05, end('hb') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('dyn1') && t <= end('dyn1') + 0.3) {
      const p = P(t, at('dyn1') + 0.25, 0.8, easeOut);
      fwdA.set(p); revA.set(p);
    }
    if (t >= at('kc1') && t <= end('kc1') + 0.3) {
      const f = clamp((t - at('kc1')) / Math.max(1, end('kc1') - at('kc1')));
      kcSteps.step(1 + f * 4.5);
    }
    if (t >= at('lechat') && t <= end('lechat') + 0.3) {
      const p = P(t, at('lechat') + 0.25, 2.5, easeOut);
      attr(n2P, 'stroke-dashoffset', (1 - p).toFixed(4));
      attr(h2P, 'stroke-dashoffset', (1 - p).toFixed(4));
      attr(nh3P, 'stroke-dashoffset', (1 - p).toFixed(4));
      op(lN2, p > 0.85 ? 1 : 0);
      op(lH2, p > 0.85 ? 1 : 0);
      op(lNH3, p > 0.85 ? 1 : 0);
    }
    if (t >= at('haber') && t <= end('haber') + 0.3) {
      const f = clamp((t - at('haber')) / Math.max(1, end('haber') - at('haber')));
      habSteps.step(1 + f * 4.5);
    }
  };
});
