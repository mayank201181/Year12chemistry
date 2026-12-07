/* Scene 3: R1.3 Fuels, energy density & fuel cells.
   Complete vs Incomplete combustion, Animated Specific Energy vs Energy Density dual bar gauges,
   Fossil fuels (H:C ratio) & Biofuels cards, and SHOWPIECE Live Animated Acidic PEM H₂-O₂
   Fuel Cell with moving H⁺ ions, glowing external electron circuit, and IB half-equations. */
scene('fuels', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Complete vs Incomplete Combustion ('comb1')
  const cComb = ibchmCompare(d.fg,
    { title: 'COMPLETE (Excess O₂)', col: '#56D69B', body: '• Products: **CO₂(g) + H₂O(l)**\n• **Maximum heat** released\n• Clean blue flame' },
    { title: 'INCOMPLETE (Limited O₂)', col: '#EF4444', body: '• Products: **CO(g)** + **C(s) soot**\n• **Lower heat** output\n• CO binds **haemoglobin** irreversibly!' },
    { w: 720 });

  // 2. Animated Specific Energy vs Energy Density Dashboard ('spec1' + 'dens1')
  const fuelG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, fuelG);
  const fuelHead = T(fuelG, 0, -176, 'FUEL METRICS — MASS (kJ g⁻¹) vs VOLUME (kJ dm⁻³)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: Specific Energy (per mass)
  E('rect', { x: -330, y: -138, width: 318, height: 266, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, fuelG);
  T(fuelG, -171, -104, 'SPECIFIC ENERGY', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(fuelG, -171, -76, '|ΔH_c| / M   (per MASS)', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const mH2Mass = meter(fuelG, { w: 260, h: 28, color: '#56D69B', label: 'H₂: ~142 kJ g⁻¹ (WINS!)', labelSize: 17, labelFill: '#56D69B' });
  tr(mH2Mass, -301, -24);
  const mJetMass = meter(fuelG, { w: 260, h: 28, color: '#F5B731', label: 'Jet fuel: ~46 kJ g⁻¹', labelSize: 17, labelFill: '#FFE45C' });
  tr(mJetMass, -301, 56);
  T(fuelG, -171, 112, 'Vital for rockets & aviation!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right box: Energy Density (per volume)
  E('rect', { x: 12, y: -138, width: 318, height: 266, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 3 }, fuelG);
  T(fuelG, 171, -104, 'ENERGY DENSITY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fuelG, 171, -76, 'Spec. Energy × ρ   (per VOLUME)', { size: 17, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  const mPetVol = meter(fuelG, { w: 260, h: 28, color: '#56D69B', label: 'Liquid Petrol (WINS!)', labelSize: 17, labelFill: '#56D69B' });
  tr(mPetVol, 41, -24);
  const mH2Vol = meter(fuelG, { w: 260, h: 28, color: '#EF4444', label: 'Compressed H₂ gas (low ρ)', labelSize: 17, labelFill: '#FCA5A5' });
  tr(mH2Vol, 41, 56);
  T(fuelG, 171, 112, 'Needs cryogenic / 70 MPa tank!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const fuelNote = chip(fuelG, 'H₂ wins per MASS (kJ g⁻¹)  ·  Liquid octane wins per VOLUME (kJ dm⁻³)', { size: 17.5, fill: '#1E293B', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(fuelNote, 0, 176);

  // 3. Fossil Fuels ('foss1')
  const cFoss = ibchmCard(d.fg,
    '**FOSSIL FUELS (Coal · Crude Oil · Natural Gas):**\n• Non-renewable — release ancient sequestered carbon\n• **Methane (CH₄)** emits **less CO₂ per kJ** than coal because it has a higher **H : C ratio**!',
    { w: 700, size: 23, tab: 'FOSSIL FUELS & H : C RATIO', tabCol: '#B45309', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  // 4. Biofuels ('bio1')
  const cBio = ibchmCompare(d.fg,
    { title: 'BIOFUELS PROS', col: '#56D69B', body: '• **Bioethanol** (fermented sugars)\n• **Biodiesel** (transesterified oils)\n• Plants absorb CO₂ via photosynthesis → closer to **carbon neutral**' },
    { title: 'SUSTAINABILITY LIMITS', col: '#F5B731', body: '• **Land use** & deforestation\n• **Fertiliser** & processing energy\n• **Food-vs-fuel** competition cuts net benefit' },
    { w: 720 });

  // 5. SHOWPIECE: Live Animated Acidic PEM H₂-O₂ Fuel Cell ('fc1' + 'fceq')
  const fcG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.accent2, 'stroke-width': 4 }, fcG);
  const fcHead = T(fcG, 0, -188, 'ACIDIC PEM H₂–O₂ FUEL CELL  (~50–60% EFFICIENCY)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // External circuit wire with moving electrons + glowing bulb
  const extWire = wire(fcG, [[-145, -75], [-145, -138], [145, -138], [145, -75]], { color: '#38BDF8', dotColor: '#FFE45C', width: 5, spacing: 42 });
  const fcBulb = bulbSym(fcG);
  tr(fcBulb, 0, -138, 0.85);
  T(fcG, -88, -150, 'e⁻ flow →', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Fuel cell body: Anode (-185..-95), PEM Membrane (-95..95), Cathode (95..185)
  E('rect', { x: -195, y: -75, width: 95, height: 175, rx: 10, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3 }, fcG);
  T(fcG, -147, -42, 'ANODE', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(fcG, -147, -18, '(Oxidation)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -95, y: -75, width: 190, height: 175, rx: 8, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, fcG);
  T(fcG, 0, -42, 'PEM MEMBRANE', { size: 16, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(fcG, 0, 74, 'H⁺ ions cross →', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: 100, y: -75, width: 95, height: 175, rx: 10, fill: 'rgba(86,214,155,0.22)', stroke: '#56D69B', 'stroke-width': 3 }, fcG);
  T(fcG, 147, -42, 'CATHODE', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fcG, 147, -18, '(Reduction)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Animated H⁺ protons drifting left -> right across PEM
  const hIons = [0, 1, 2].map(i => {
    const ig = G(fcG);
    E('circle', { r: 15, fill: ball('#56D69B', '#047857'), stroke: '#FFFFFF', 'stroke-width': 2 }, ig);
    T(ig, 0, 5, 'H⁺', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { g: ig, y: -6 + i * 28, ph: i / 3 };
  });

  // Gas inlets & H₂O exhaust
  arrow(fcG, -300, 12, -200, 12, { color: '#38BDF8', width: 4, head: 13 });
  T(fcG, -268, -6, 'H₂(g) IN', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  arrow(fcG, 300, -14, 200, -14, { color: '#EF4444', width: 4, head: 13 });
  T(fcG, 268, -32, 'O₂(g) IN', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  arrow(fcG, 200, 44, 300, 44, { color: '#56D69B', width: 4, head: 13 });
  T(fcG, 265, 76, 'H₂O(l) ONLY!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom equation / efficiency box (swaps from efficiency on fc1 -> exact half-equations on fceq!)
  const effBox = G(fcG);
  E('rect', { x: -325, y: 122, width: 650, height: 86, rx: 14, fill: 'rgba(30,41,59,0.85)', stroke: '#F5B731', 'stroke-width': 2.5 }, effBox);
  T(effBox, 0, 158, 'Direct chemical → electrical:  ~50–60% efficiency', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(effBox, 0, 190, 'vs combustion engines ~25–30%  ·  Zero CO₂ at tailpipe!', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const eqBox = G(fcG);
  E('rect', { x: -325, y: 122, width: 650, height: 86, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, eqBox);
  T(eqBox, 0, 155, 'Anode (Ox):  H₂(g) → 2H⁺(aq) + 2e⁻', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(eqBox, 0, 190, 'Cathode (Red):  O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('spec1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('dens1') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('foss1') - 0.05, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('bio1') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fc1') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('fceq') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(cComb, at('comb1') + 0.05, end('comb1') + 0.2, 780, 380);
  d.pop(fuelG, at('spec1') + 0.05, end('dens1') + 0.2, 780, 385);
  d.pop(cFoss, at('foss1') + 0.05, end('foss1') + 0.2, 780, 375);
  d.pop(cBio, at('bio1') + 0.05, end('bio1') + 0.2, 780, 380);
  d.pop(fcG, at('fc1') + 0.05, end('fceq') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('spec1') && t <= end('dens1') + 0.3) {
      const p1 = P(t, at('spec1') + 0.25, 1.2, easeOut);
      mH2Mass.set(0.95 * p1);
      mJetMass.set(0.32 * p1);
      const p2 = P(t, at('dens1') + 0.2, 1.2, easeOut);
      mPetVol.set(0.92 * p2);
      mH2Vol.set(0.22 * p2);
    }
    if (t >= at('fc1')) {
      extWire.upd(t, 68);
      fcBulb.set(0.75 + 0.2 * Math.sin(t * 5));
      hIons.forEach(h => {
        const u = ((t * 0.45) + h.ph) % 1;
        tr(h.g, lerp(-82, 82, u), h.y);
      });
      const showEq = t >= at('fceq') - 0.05;
      op(effBox, showEq ? 0 : 1);
      op(eqBox, showEq ? 1 : 0);
      setText(fcHead, showEq ? 'ACIDIC PEM FUEL CELL — MANDATORY IB HALF-EQUATIONS'
        : 'ACIDIC PEM H₂–O₂ FUEL CELL  (~50–60% EFFICIENCY)');
    }
  };
});
