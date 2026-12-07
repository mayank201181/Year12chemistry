/* Scene 6: Save yourself some marks (4 high-yield IB Structure 3.2 memory hooks +
   6 rapid confessional IB examiner traps covering SL & HL). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  const banner = ibchmCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB Structure 3.2 memory hooks + six SL/HL examiner traps',
    { w: 720, size: 28, stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const hk1 = ibchmCard(d.fg, '**Alkyl First, Alkanoate Second:** Slice R−C(=O) | O−R\' — alcohol side first, acid side second!', { w: 720, size: 18.5, icon: 'tick', stroke: IBCHM.teal, boldFill: '#56D69B' });
  const hk2 = ibchmCard(d.fg, '**O is invisible, N adds, X subtracts:** IHD = (2C + 2 + N − H − X) / 2 (rings + π bonds)!', { w: 720, size: 18.5, icon: 'tick', stroke: IBCHM.sky, boldFill: '#38BDF8' });
  const hk3 = ibchmCard(d.fg, '**Z = Zame Zide · E = Enemies [HL]:** Rank each C=C carbon by atomic number **Z**!', { w: 720, size: 18.5, icon: 'tick', stroke: IBCHM.violet, boldFill: '#C4B5FD' });
  const hk4 = ibchmCard(d.fg, '**D-D-L [HL]:** **D**eshielded → **D**ownfield → **L**eft (higher δ ppm from TMS = 0)!', { w: 720, size: 18.5, icon: 'tick', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SL', '✗  Writing class ("alcohol") for functional group, skipping C in CH₃CN, or dropping H on −OH\n✓  Write **hydroxyl** / **carboxyl** · **ethanenitrile (2 C)** · keep H on **−OH, −NH₂, −CHO**!'],
    ['t2', 'TRAP 2 · SL', '✗  Calling (CH₃)₃C−NH₂ tertiary OR naming CH₃CH₂COOCH₃ "propyl ethanoate"\n✓  Count C on **N** → **1° amine** · Slice after C=O → **methyl propanoate**!'],
    ['t3', 'TRAP 3 · HL', '✗  Ranking CIP by molar mass, assuming cis = (Z), or distilling enantiomers apart\n✓  Rank by **atomic number Z** (**−OH > propyl**) · **cis ≠ (Z)** · enantiomers share identical bp!'],
    ['t4', 'TRAP 4 · SL/HL', '✗  Subtracting O in IHD OR omitting the + sign on MS fragment ions (bare CH₃CO)\n✓  **O is excluded** from IHD · ALWAYS write **+** on MS ions (**CH₃CO⁺**)!'],
    ['t5', 'TRAP 5 · HL', '✗  Calling 1720 + 2950 cm⁻¹ an acid without the very broad 2500–3000 cm⁻¹ O−H trough\n✓  State **wavenumber + bond** AND cite key **ABSENT** peaks (no broad O−H ≠ acid)!'],
    ['t6', 'TRAP 6 · HL', '✗  Counting protons on the SAME C for n + 1, or splitting symmetric ClCH₂−CH₂Cl\n✓  Count **ADJACENT** non-equivalent H only · state **δ, integration, AND splitting**!'],
  ].map(([id, tab, text]) => [id, ibchmCard(d.fg, text, { w: 715, size: 21.5, tab, tabCol: '#B91C1C', stroke: IBCHM.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 360);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 172);
  d.pop(hk2, mid('hooks', 0.25), end('hooks') + 0.25, 775, 304);
  d.pop(hk3, mid('hooks', 0.50), end('hooks') + 0.25, 775, 436);
  d.pop(hk4, mid('hooks', 0.75), end('hooks') + 0.25, 775, 568);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
