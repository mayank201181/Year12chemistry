/* Scene 6: Save yourself some marks (4 high-yield IB Reactivity 3.3–3.4 memory hooks +
   6 rapid confessional IB examiner traps covering SL & HL). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  const banner = ibchmCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB Reactivity 3.3–3.4 memory hooks + six SL/HL examiner traps',
    { w: 720, size: 28, stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const hk1 = ibchmCard(d.fg, '**I-P-T Count [SL]:** Init **0→2** · Prop **1→1** · Term **2→0**!', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.teal, boldFill: '#56D69B' });
  const hk2 = ibchmCard(d.fg, '**Pair to Poor [SL]:** Full curly arrow: e⁻ **pair** → **δ⁺ / ⁺**!', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.sky, boldFill: '#38BDF8' });
  const hk3 = ibchmCard(d.fg, '**SN2 (1° Inv Aprotic) vs SN1 (3° Racemic Protic) [HL]**', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.violet, boldFill: '#C4B5FD' });
  const hk4 = ibchmCard(d.fg, '**Markovnikov [HL]:** **Hydrogen-Rich Get Richer** (**3° > 2° > 1°**)!', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SL', '✗  Full curly arrows for UV initiation, OR writing an H• radical in propagation\n✓  Use **fish-hook half-arrows** (1 e⁻) · Propagation ALWAYS gives **•CH₃ + HCl**!'],
    ['t2', 'TRAP 2 · SL', '✗  Starting curly arrows from + or δ⁺, OR omitting lone pairs and partial dipoles\n✓  **Pair to Poor** · ALWAYS draw **:OH⁻** lone pairs and **Cδ⁺−Brδ⁻** dipoles!'],
    ['t3', 'TRAP 3 · HL', '✗  Claiming R−F reacts fastest, OR dropping brackets / dotted bonds on SN2 TS\n✓  **R−I > R−Br > R−Cl > R−F** (bond enthalpy!) · Draw **[HO···C···X]⁻**!'],
    ['t4', 'TRAP 4 · HL', '✗  Drawing the SN1 carbocation tetrahedral instead of flat trigonal planar\n✓  Draw **trigonal planar (120°) sp² R₃C⁺** to explain **50:50 racemic** attack!'],
    ['t5', 'TRAP 5 · HL', '✗  Calling HNO₃ the acid in nitration, flipping/closing horseshoe, or omitting 50 °C\n✓  **HNO₃ acts as a BASE** · Open horseshoe faces **sp³ C(H, NO₂)** · Hold **50 °C**!'],
    ['t6', 'TRAP 6 · HL', '✗  NaBH₄ on acids, LiAlH₄ in water, distil/reflux swap, or stopping at Sn/HCl\n✓  **LiAlH₄ in dry ether + H⁺(aq)** · **distil → aldehyde** · **NaOH(aq)** after Sn/HCl!'],
  ].map(([id, tab, text]) => [id, ibchmCard(d.fg, text, { w: 715, size: 21, tab, tabCol: '#B91C1C', stroke: IBCHM.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 360);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 185);
  d.pop(hk2, mid('hooks', 0.25), end('hooks') + 0.25, 775, 295);
  d.pop(hk3, mid('hooks', 0.50), end('hooks') + 0.25, 775, 405);
  d.pop(hk4, mid('hooks', 0.75), end('hooks') + 0.25, 775, 515);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
