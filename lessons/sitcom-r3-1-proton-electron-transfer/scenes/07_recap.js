/* Scene 7: Save yourself some marks (4 high-yield R3.1-R3.2 memory hooks +
   6 rapid confessional IB examiner traps covering SL & HL). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  const banner = ibchmCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB Reactivity 3.1–3.2 hooks + six SL/HL examiner traps',
    { w: 720, size: 28, stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const hk1 = ibchmCard(d.fg, '**OIL RIG:** Oxidation Is Loss (of e⁻); Reduction Is Gain (of e⁻)!', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.violet, boldFill: '#C4B5FD' });
  const hk2 = ibchmCard(d.fg, '**AN OX · RED CAT:** Anode = Oxidation, Cathode = Reduction in EVERY cell!', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.sky, boldFill: '#38BDF8' });
  const hk3 = ibchmCard(d.fg, '**PANIC (Electrolytic ONLY):** Positive is Anode, Negative Is Cathode!', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.teal, boldFill: '#56D69B' });
  const hk4 = ibchmCard(d.fg, '**[HL] HALF = pKₐ:** At half-equivalence, [HA] = [A⁻] so pH = pKₐ directly!', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SL', '✗  Hot water acidic, weak acid needs less NaOH, 1× Ba(OH)₂, H₂CO₃/CO₃²⁻\n✓  **Neutral = [H⁺] = [OH⁻]** · **2× [Ba(OH)₂]** · conjugate pairs differ by **1 H⁺**!'],
    ['t2', 'TRAP 2 · HL', '✗  Equivalence is always pH 7.00, or using initial acid volume at equivalence\n✓  **Salt hydrolysis** shifts equivalence pH · divide by **COMBINED (V_acid + V_base)**!'],
    ['t3', 'TRAP 3 · SL', '✗  Calling an oxidising agent "the species oxidised", or 1:1 Winkler ratio\n✓  Oxidising agent is **ITSELF REDUCED** · Winkler **n(O₂) = ¼ n(S₂O₃²⁻)**!'],
    ['t4', 'TRAP 4 · SL', '✗  Electrons swimming through salt bridge, or anode always negative\n✓  Only **IONS** cross salt bridges · electrolytic cells obey **PANIC (+ Anode)**!'],
    ['t5', 'TRAP 5 · HL', '✗  Multiplying E⊖, dropping minus or ÷ 1000 in ΔG⊖, or missing SHE specs\n✓  **E⊖ is intensive** · **ΔG⊖ = −nFE⊖ ÷ 1000** · **1.0 M H⁺, 100 kPa H₂, 298 K, Pt**!'],
    ['t6', 'TRAP 6 · HL', '✗  Predicting Na(s) from aqueous NaCl(aq), or using minutes in Q = I × t\n✓  **H₂(g)** beats Na⁺ in water · always convert time to **SECONDS** in Q = It!'],
  ].map(([id, tab, text]) => [id, ibchmCard(d.fg, text, { w: 715, size: 22, tab, tabCol: '#B91C1C', stroke: IBCHM.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.18), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.36), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.54), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
