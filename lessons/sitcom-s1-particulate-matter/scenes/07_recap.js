/* Scene 7: Save yourself some marks (4 high-yield IB Structure 1 memory hooks +
   6 rapid confessional IB examiner traps covering SL & HL). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  const banner = ibchmCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB Structure 1 memory hooks + six SL/HL examiner traps',
    { w: 720, size: 29, stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const hk1 = ibchmCard(d.fg, '**L-B-P = 1-2-3 = U-V-I:** Lyman UV · Balmer Vis · Paschen IR', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.violet, boldFill: '#C4B5FD' });
  const hk2 = ibchmCard(d.fg, '**FIFO-4s:** 4s fills before 3d AND leaves BEFORE 3d on ionization!', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.sky, boldFill: '#38BDF8' });
  const hk3 = ibchmCard(d.fg, '**Percent → Mass → Mole → Divide by Small → Multiply \'til Whole**', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.teal, boldFill: '#56D69B' });
  const hk4 = ibchmCard(d.fg, '**PLIGHT:** Real gases act ideal at **P**ressure **L**ow, **H**igh **T**emp!', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · HL', '✗  Writing X(s) → X⁺(g) + e⁻ or dropping state symbols\n✓  ALWAYS include **(g)**: **X(g) → X⁺(g) + e⁻**!'],
    ['t2', 'TRAP 2 · SL', '✗  Removing 3d electrons before 4s (Fe²⁺ = 3d⁴ 4s²)\n✓  **Fe²⁺ = [Ar] 3d⁶** · Cr = **[Ar] 3d⁵ 4s¹** · Cu = **[Ar] 3d¹⁰ 4s¹**!'],
    ['t3', 'TRAP 3 · SL', '✗  Using obsolete 22.4 dm³ or skipping cm³ → dm³ (÷ 1000)\n✓  IB STP = **273 K, 100 kPa** → **V_m = 22.7 dm³ mol⁻¹**!'],
    ['t4', 'TRAP 4 · SL', '✗  Saying H lines converge at red, or swapping emission/absorption\n✓  Converge at **HIGH frequency / SHORT λ** · **Emission = e⁻ FALLS**!'],
    ['t5', 'TRAP 5 · SL/HL', '✗  Adding 273 to ΔT, or skipping nm → m (× 10⁻⁹) & ÷ 1000\n✓  **ΔT (K) = ΔT (°C)** · **IE₁ = hcN_A / (1000λ)** in kJ mol⁻¹!'],
    ['t6', 'TRAP 6 · SL/HL', '✗  Saying "half-filled magic" alone, Group 3 for Al, or V₂ = water added\n✓  **Paired 2p e⁻ repulsion** · **Group 13** · **Water added = V₂ − V₁**!'],
  ].map(([id, tab, text]) => [id, ibchmCard(d.fg, text, { w: 710, size: 23, tab, tabCol: '#B91C1C', stroke: IBCHM.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 195);
  d.pop(hk2, mid('hooks', 0.18), end('hooks') + 0.25, 775, 310);
  d.pop(hk3, mid('hooks', 0.36), end('hooks') + 0.25, 775, 425);
  d.pop(hk4, mid('hooks', 0.54), end('hooks') + 0.25, 775, 540);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
