/* Scene 7: Save yourself some marks (Recap).
   Four Structure 2 memory hooks + five slamming Paper 1/2 IB exam trap alerts + ready beat. */
scene('recap', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.add('stage', ibchmStageBg(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  // 1. Four Memory Hooks ('mnem')
  const mnemG = ibchmSteps(d.fg, 'FOUR STRUCTURE 2 MEMORY HOOKS', [
    ['H-BONDING', '**H loves FON** — H bonded directly to F, O, or N'],
    ['VSEPR ANGLES', '**Lonely Pairs Push Hardest** (109.5 → 107 → 104.5°)'],
    ['[HL] FC', '**FC = Valence − Dots − Sticks** (ΣFC = charge)'],
    ['[HL] 5-DOM', '**Equatorial is Spacious** (LPs take 120° waist!)'],
  ], { w: 720, stroke: IBCHM.gold });

  // 2..6. Five IB Exam Traps
  const makeTrap = (tab, text, stroke) => ibchmCard(d.fg, text, {
    w: 690, size: 25, tab, tabCol: '#B91C1C', stroke: stroke || IBCHM.bad, boldFill: '#FFE45C',
  });
  const cT1 = makeTrap('EXAM TRAP 1 · CARRIERS & LATTICES',
    'Molten & aqueous salts conduct via **mobile ions**, NEVER free electrons!\nNever write "intermolecular forces" for **NaCl**, **Mg**, or **SiO₂**!', IBCHM.gold);
  const cT2 = makeTrap('EXAM TRAP 2 · GEOMETRY & LEWIS',
    'Don\'t give **electron domain geometry** ("tetrahedral") when asked for **molecular geometry** of **NH₃** (trig. pyramidal) or **H₂O** (bent)!\nALWAYS draw outer **lone pairs** on Lewis formulas!', IBCHM.violet);
  const cT3 = makeTrap('EXAM TRAP 3 · BOILING & C₆₀',
    'Boiling water overcomes **intermolecular hydrogen bonds**, NEVER covalent O–H bonds!\n**C₆₀ fullerene** is discrete **molecular**, NOT a giant covalent network!', IBCHM.sky);
  const cT4 = makeTrap('EXAM TRAP 4 · [HL] PAPER 1 & 2',
    'Put 5-domain lone pairs **equatorial**; resonance is a **single hybrid** (never flipping); sketch every **C−H σ bond** before counting!', IBCHM.teal);
  const cT5 = makeTrap('EXAM TRAP 5 · ALLOYS & POLYMERS',
    '**Alloys** are homogeneous **mixtures**, NEVER chemical compounds!\nPolymer repeat units MUST show **continuation bonds** through brackets **−[ ... ]−**!', IBCHM.rose);

  const cReady = ibchmCard(d.fg,
    '**ALL 5 STRUCTURE 2 TRAPS DISARMED!**\nZero myths left on the board — time for the **Quick-fire Quiz**!',
    { w: 660, size: 27, tab: 'READY FOR PAPER 2', tabCol: '#047857', stroke: IBCHM.good, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('trap1') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('trap2') - 0.05, { set: 'stage', cast: { orbital: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('trap3') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('trap4') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('trap5') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ready') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(mnemG, at('mnem') + 0.05, end('mnem') + 0.2, 780, 380);
  d.pop(cT1, at('trap1') + 0.05, end('trap1') + 0.2, 780, 380);
  d.pop(cT2, at('trap2') + 0.05, end('trap2') + 0.2, 780, 380);
  d.pop(cT3, at('trap3') + 0.05, end('trap3') + 0.2, 780, 380);
  d.pop(cT4, at('trap4') + 0.05, end('trap4') + 0.2, 780, 380);
  d.pop(cT5, at('trap5') + 0.05, end('trap5') + 0.2, 780, 380);
  d.pop(cReady, at('ready') + 0.05, end('ready') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('mnem') && t <= end('mnem') + 0.3) {
      const f = clamp((t - at('mnem')) / Math.max(1, end('mnem') - at('mnem')));
      mnemG.step(1 + f * 4.5);
    }
  };
});
