/* Scene 5: R3.2 Voltaic vs electrolytic cells (SL).
   SHOWPIECE Live Animated Daniell Voltaic Cell (Zn/Zn2+ || Cu2+/Cu, +1.10 V) with moving e- wire dots
   and migrating NO3-/K+ ions across KNO3 salt bridge (persists dan1 -> saltb1 with live salt-bridge zoom/callout!),
   Alphabetical Cell Notation Decoder (not1), Animated Molten PbBr2(l) Electrolytic Cell with DC battery & PANIC (elec1),
   Voltaic vs Electrolytic SAME vs FLIPS comparison (comp1), and Batteries & Fuel Cells triad (bat1). */
scene('cells', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1 & 2. SHOWPIECE: Live Animated Daniell Voltaic Cell (dan1 -> saltb1)
  const danG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, danG);
  T(danG, 0, -190, 'DANIELL VOLTAIC CELL · Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left & Right beakers
  const bkZn = beaker(danG, 185, 152, { level: 0.72, liquid: '#64748B', opacity: 0.42 }); tr(bkZn, -185, 48);
  const bkCu = beaker(danG, 185, 152, { level: 0.72, liquid: '#2563EB', opacity: 0.52 }); tr(bkCu, 185, 48);

  // Electrodes: Zn (grey) on left, Cu (copper-amber) on right
  E('rect', { x: -242, y: -44, width: 32, height: 138, rx: 4, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2 }, danG);
  T(danG, -226, 26, 'Zn', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  E('rect', { x: 210, y: -44, width: 32, height: 138, rx: 4, fill: '#D97706', stroke: '#FDE68A', 'stroke-width': 2 }, danG);
  T(danG, 226, 26, 'Cu', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // External wire carrying moving electron dots from Zn anode (-) -> voltmeter -> Cu cathode (+)
  const extW1 = wire(danG, [[-226, -44], [-226, -104], [-42, -104]], { color: '#F8FAFC', width: 4.5, dotColor: '#FFE45C', spacing: 48 });
  const extW2 = wire(danG, [[42, -104], [226, -104], [226, -44]], { color: '#F8FAFC', width: 4.5, dotColor: '#FFE45C', spacing: 48 });
  const vm = meterSym(danG, 'V'); tr(vm, 0, -104); vm.set('+1.10 V');
  T(danG, -134, -118, 'e⁻ flow →', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(danG, 134, -118, 'e⁻ flow →', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Purple U-tube Salt Bridge KNO3(aq)
  const sbGlow = E('path', { d: 'M-136,52 L-136,-22 Q-136,-46 -110,-46 L110,-46 Q136,-46 136,-22 L136,52', fill: 'none', stroke: '#A855F7', 'stroke-width': 20, 'stroke-linecap': 'round' }, danG);
  E('path', { d: 'M-136,52 L-136,-22 Q-136,-46 -110,-46 L110,-46 Q136,-46 136,-22 L136,52', fill: 'none', stroke: '#3B0764', 'stroke-width': 13, 'stroke-linecap': 'round' }, danG);
  T(danG, 0, -64, 'Salt bridge: KNO₃(aq)', { size: 15, weight: 800, anchor: 'middle', fill: '#E9D5FF' });

  // Animated moving ions cleanly below salt bridge arch
  const ionNO3 = chip(danG, '← NO₃⁻', { size: 13.5, fill: '#7E22CE', stroke: '#E9D5FF', sw: 1.5, color: '#FFFFFF', h: 24, padX: 8 });
  const ionK = chip(danG, 'K⁺ →', { size: 13.5, fill: '#1D4ED8', stroke: '#BAE6FD', sw: 1.5, color: '#FFFFFF', h: 24, padX: 8 });
  tr(ionNO3, -54, -16); tr(ionK, 54, -16);

  // Solution & half-equation labels
  T(danG, -185, 112, 'Zn²⁺(aq)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(danG, 185, 112, 'Cu²⁺(aq)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#BFDBFE' });
  T(danG, -185, 150, 'ANODE (−): Oxidation', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(danG, -185, 174, 'Zn(s) → Zn²⁺ + 2e⁻', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(danG, 185, 150, 'CATHODE (+): Reduction', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(danG, 185, 174, 'Cu²⁺ + 2e⁻ → Cu(s)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Salt-bridge warning chip (appears during saltb1)
  const sbWarn = chip(danG, '✗ NO ELECTRONS IN SOLUTION!  KNO₃ avoids white AgCl precipitate!', { size: 15.5, fill: '#7F1D1D', stroke: '#EF4444', sw: 2.5, color: '#FFE45C' });
  tr(sbWarn, 0, 206);
  op(sbWarn, 0);

  // 3. Alphabetical Cell Notation Decoder ('not1')
  const notG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, notG);
  T(notG, 0, -148, 'VOLTAIC CELL NOTATION — READ ALPHABETICALLY (A → C)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -96, width: 630, height: 84, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: '#38BDF8', 'stroke-width': 3 }, notG);
  T(notG, 0, -44, 'Zn(s)  |  Zn²⁺(aq)  ||  Cu²⁺(aq)  |  Cu(s)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: -315, y: 12, width: 196, height: 122, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#FCA5A5', 'stroke-width': 2.2 }, notG);
  T(notG, -217, 48, 'LEFT = ANODE', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(notG, -217, 82, 'Oxidation (−)\nZn → Zn²⁺', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -98, y: 12, width: 196, height: 122, rx: 12, fill: 'rgba(168,85,247,0.16)', stroke: '#C084FC', 'stroke-width': 2.2 }, notG);
  T(notG, 0, 48, '|  AND  ||', { size: 17, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(notG, 0, 82, '| = phase boundary\n|| = salt bridge', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 119, y: 12, width: 196, height: 122, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.2 }, notG);
  T(notG, 217, 48, 'RIGHT = CATHODE', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(notG, 217, 82, 'Reduction (+)\nCu²⁺ → Cu', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Animated Molten PbBr2(l) Electrolytic Cell ('elec1')
  const elG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.rose, 'stroke-width': 4 }, elG);
  T(elG, 0, -188, 'ELECTROLYTIC CELL · MOLTEN PbBr₂(l) · REMEMBER PANIC!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Molten crucible bath
  const bkMol = beaker(elG, 360, 168, { level: 0.78, liquid: '#D97706', opacity: 0.48 }); tr(bkMol, 0, 48);
  // Inert graphite electrodes
  E('rect', { x: -116, y: -44, width: 28, height: 140, rx: 4, fill: '#334155', stroke: '#CBD5E1', 'stroke-width': 2 }, elG);
  E('rect', { x: 88, y: -44, width: 28, height: 140, rx: 4, fill: '#334155', stroke: '#CBD5E1', 'stroke-width': 2 }, elG);

  // External DC battery + wires pushing e- from (+) anode -> (-) cathode
  const eW1 = wire(elG, [[-102, -44], [-102, -100], [-46, -100]], { color: '#F8FAFC', width: 4.5, dotColor: '#FFE45C', spacing: 44 });
  const eW2 = wire(elG, [[46, -100], [102, -100], [102, -44]], { color: '#F8FAFC', width: 4.5, dotColor: '#FFE45C', spacing: 44 });
  const bat = cellSym(elG, { cells: 2 }); tr(bat, 0, -100);
  T(elG, -102, -116, 'e⁻ →', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(elG, 102, -116, 'e⁻ →', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Migrating Br- (to + anode) and Pb2+ (to - cathode)
  const ionBr = chip(elG, '← Br⁻', { size: 15, fill: '#92400E', stroke: '#FBBF24', sw: 2, color: '#FFFFFF', h: 28, padX: 10 });
  const ionPb = chip(elG, 'Pb²⁺ →', { size: 15, fill: '#1E3A8A', stroke: '#60A5FA', sw: 2, color: '#FFFFFF', h: 28, padX: 10 });
  tr(ionBr, -42, 22); tr(ionPb, 42, 62);
  const brBub = bubbles(elG, -124, -40, 44, 90, { n: 7, r: 4.5, speed: 0.65, color: '#F97316', seed: 5 });

  // PANIC callout boxes
  T(elG, -248, -14, 'ANODE (+)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(elG, -248, 16, 'Oxidation\n2Br⁻ → Br₂ + 2e⁻', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(elG, 248, -14, 'CATHODE (−)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(elG, 248, 16, 'Reduction\nPb²⁺ + 2e⁻ → Pb', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const panChip = chip(elG, 'Solid salts insulate (locked lattice) → melting frees mobile ions · PANIC!', { size: 16.5, fill: '#7F1D1D', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(panChip, 0, 178);

  // 5. Voltaic vs Electrolytic SAME vs FLIPS ('comp1')
  const cComp = ibchmCompare(d.fg,
    { title: '✓ STAYS THE SAME', col: '#56D69B', body: '• **AN OX**: Oxidation ALWAYS at the **anode**\n• **RED CAT**: Reduction ALWAYS at the **cathode**\n• External wire **e⁻** flow:\n  **Anode → Cathode**' },
    { title: '⇄ WHAT FLIPS', col: '#F59E0B', body: '• **Voltaic**: Spontaneous (Chem → Elec); Anode **(−)**, Cathode **(+)**\n• **Electrolytic (PANIC)**: Driven (Elec → Chem); Anode **(+)**, Cathode **(−)**' },
    { w: 720 });

  // 6. Real-World Batteries & Fuel Cells ('bat1')
  const batSteps = ibchmSteps(d.fg, 'PRIMARY, SECONDARY RECHARGEABLE & FUEL CELLS', [
    ['PRIMARY', 'Single-use non-rechargeable voltaic cells'],
    ['SECONDARY', '**Li-ion**: discharge = **voltaic**, charge = **electrolytic**'],
    ['FUEL CELLS', 'Continuous **H₂ / CH₃OH + O₂** → clean **H₂O** exhaust'],
  ], { w: 720, stroke: IBCHM.teal });

  d.shot(0, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('saltb1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('not1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('elec1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('comp1') - 0.05, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('bat1') - 0.05, { conf: 'aaron', cast: { aaron: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(danG, at('dan1') + 0.05, end('saltb1') + 0.2, 780, 382);
  d.pop(notG, at('not1') + 0.05, end('not1') + 0.2, 780, 380);
  d.pop(elG, at('elec1') + 0.05, end('elec1') + 0.25, 780, 382);
  d.pop(cComp, at('comp1') + 0.05, end('comp1') + 0.2, 780, 380);
  d.pop(batSteps, at('bat1') + 0.05, end('bat1') + 0.25, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('dan1') && t <= end('saltb1') + 0.3) {
      extW1.upd(t, 65); extW2.upd(t, 65);
      const drift = Math.sin(t * 2.4) * 14;
      tr(ionNO3, -54 - drift * 0.5, -16);
      tr(ionK, 54 + drift * 0.5, -16);
      const onSb = t >= at('saltb1') - 0.05;
      attr(sbGlow, 'stroke', onSb ? '#E879F9' : '#A855F7');
      op(sbWarn, onSb ? P(t, at('saltb1') + 0.4, 0.4, pop) : 0);
    }
    if (t >= at('elec1') && t <= end('elec1') + 0.3) {
      eW1.upd(t, 65); eW2.upd(t, 65);
      brBub.upd(t);
      const sh = Math.sin(t * 2.6) * 12;
      tr(ionBr, -34 - sh * 0.5, 22);
      tr(ionPb, 34 + sh * 0.5, 62);
    }
    if (t >= at('bat1') && t <= end('bat1') + 0.3) {
      const f = clamp((t - at('bat1')) / Math.max(1, end('bat1') - at('bat1')));
      batSteps.step(1 + f * 3.5);
    }
  };
});
