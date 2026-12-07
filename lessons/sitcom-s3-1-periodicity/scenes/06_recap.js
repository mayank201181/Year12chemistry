/* Scene 6: Save yourself some marks (4 high-yield IB Structure 3.1 memory hooks +
   6 rapid confessional IB examiner traps covering SL & HL). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  const banner = ibchmCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB Structure 3.1 memory hooks + six SL/HL examiner traps',
    { w: 720, size: 28, stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const hk1 = ibchmCard(d.fg, '**Nice Metals Are Suddenly Producing Strong Acids:** Na₂O→SO₃', { w: 720, size: 18, icon: 'tick', stroke: IBCHM.teal, boldFill: '#56D69B' });
  const hk2 = ibchmCard(d.fg, '**FIFO-4s:** 4s fills before 3d AND leaves BEFORE 3d on ionization!', { w: 720, size: 18, icon: 'tick', stroke: IBCHM.sky, boldFill: '#38BDF8' });
  const hk3 = ibchmCard(d.fg, '**IB Colour Wheel:** **R**ed ↔ **G**reen · **O**range ↔ **B**lue · **Y**ellow ↔ **V**iolet', { w: 720, size: 18, icon: 'tick', stroke: IBCHM.violet, boldFill: '#C4B5FD' });
  const hk4 = ibchmCard(d.fg, '**Halides Wash Ammonia Clean:** I⁻ < Br⁻ < Cl⁻ < H₂O < NH₃ < CN⁻', { w: 720, size: 18, icon: 'tick', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SL', '✗  Writing only "nuclear charge increases" across a period\n✓  MUST state BOTH **higher Z** AND **constant shielding / same main shell**!'],
    ['t2', 'TRAP 2 · SL', '✗  Calling Al₂O₃/SiO₂ neutral, Na₂O→NaOH unbalanced, or writing P₂O₅\n✓  **Al₂O₃** amphoteric · **SiO₂** acidic · **2NaOH** · **P₄O₁₀ + 6H₂O → 4H₃PO₄**!'],
    ['t3', 'TRAP 3 · SL', '✗  Writing 6+ for oxidation states, or assuming O is always −2 & H always +1\n✓  Sign **BEFORE** digit (**+6**) · **O = −1** (peroxide), **+2** (**OF₂**) · **H = −1** (hydrides)!'],
    ['t4', 'TRAP 4 · HL', '✗  "Half-filled magic" for P→S, stripping 3d first, or calling Zn a transition metal\n✓  **3p⁴ spin–pair repulsion** · **4s leaves first** · **Zn/Zn²⁺ = 3d¹⁰** (NOT invited)!'],
    ['t5', 'TRAP 5 · HL', '✗  Counting ligand molecules instead of coordinate bonds ([Co(en)₃]³⁺ CN = 3)\n✓  **CN = total coordinate bonds**: **[Co(en)₃]³⁺ = 6** and **[Fe(EDTA)]⁻ = 6**!'],
    ['t6', 'TRAP 6 · HL', '✗  Writing "emits" colour, mixing absorbed/seen, or larger ΔE = longer λ\n✓  **Absorbs + transmits complementary** · **nm → m** · **larger ΔE = SHORTER λ**!'],
  ].map(([id, tab, text]) => [id, ibchmCard(d.fg, text, { w: 715, size: 22, tab, tabCol: '#B91C1C', stroke: IBCHM.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 360);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 168);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 775, 292);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.25, 775, 416);
  d.pop(hk4, mid('hooks', 0.64), end('hooks') + 0.25, 775, 540);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
