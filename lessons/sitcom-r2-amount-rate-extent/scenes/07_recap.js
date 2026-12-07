/* Scene 7: Save yourself some marks (4 high-yield Reactivity 2 memory hooks +
   6 rapid confessional IB examiner traps covering SL & HL). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  const banner = ibchmCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB Reactivity 2 memory hooks + six SL/HL examiner traps',
    { w: 720, size: 28, stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const hk1 = ibchmCard(d.fg, '**M-D-S:** Moles → Divide by balanced coeff → Smallest wins (limiting)!', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.sky, boldFill: '#38BDF8' });
  const hk2 = ibchmCard(d.fg, '**F-E-O:** Frequency of collisions · Energy ≥ E_a · Steric Orientation!', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.violet, boldFill: '#C4B5FD' });
  const hk3 = ibchmCard(d.fg, '**T-Rex Controls K:** ONLY Temperature changes K_c (not P, conc, or catalyst)!', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.gold, boldFill: '#FFE45C' });
  const hk4 = ibchmCard(d.fg, '**Alphabetical Pac-Man [HL]:** Q < K shifts RIGHT · Q > K shifts LEFT!', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.teal, boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SL', '✗  Comparing raw grams, missing cm³ ÷ 1000, or averaging rough titres\n✓  Use **n / coeff**, convert **cm³ → dm³**, average **≤ 0.10 cm³** concordant titres!'],
    ['t2', 'TRAP 2 · SL', '✗  Writing "more collisions" or drawing a hotter Maxwell–Boltzmann peak taller\n✓  Write **frequency of successful collisions** · hotter peak **lower & right**!'],
    ['t3', 'TRAP 3 · HL', '✗  Reading orders from overall equations, changing k with [conc], or leaving intermediates\n✓  Orders are **experimental** · eliminate **intermediates** via pre-equilibrium!'],
    ['t4', 'TRAP 4 · HL', '✗  Plugging °C into Arrhenius or mixing J and kJ with R = 8.31\n✓  **T in Kelvin (°C + 273)** · **E_a in J mol⁻¹** (÷ 1000 for kJ mol⁻¹)!'],
    ['t5', 'TRAP 5 · SL', '✗  Saying concentrations are equal at equilibrium or catalysts increase yield\n✓  Concentrations are **CONSTANT** · **ONLY T changes K_c**!'],
    ['t6', 'TRAP 6 · HL', '✗  Plugging moles instead of c = n/V into ICE K_c, or forgetting × 1000 in ΔG⊖\n✓  Divide by **V (dm³)** first · convert **ΔG⊖ kJ → J (× 1000)** in −RT ln K!'],
  ].map(([id, tab, text]) => [id, ibchmCard(d.fg, text, { w: 715, size: 22, tab, tabCol: '#B91C1C', stroke: IBCHM.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.25), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.50), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.75), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
