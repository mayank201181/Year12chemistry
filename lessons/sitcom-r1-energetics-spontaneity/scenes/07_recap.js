/* Scene 7: Save yourself some marks (4 high-yield Reactivity 1 memory hooks +
   6 rapid confessional IB examiner traps covering SL & HL). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibchmDirector(S);

  d.add('room', ibchmRoom(d.bg));
  d.who('aaron'); d.who('dr_siva'); d.who('orbital'); d.who('enthalpy'); d.who('mech');

  const banner = ibchmCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB Reactivity 1 memory hooks + six SL/HL examiner traps',
    { w: 720, size: 28, stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const hk1 = ibchmCard(d.fg, '**BENDO & MEXO:** Breaking bonds is ENDO (+); Making bonds is EXO (−)!', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.violet, boldFill: '#C4B5FD' });
  const hk2 = ibchmCard(d.fg, '**B − F (Be First!):** ΔH ≈ **Σ(Bonds Broken) − Σ(Bonds Formed)**', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.sky, boldFill: '#38BDF8' });
  const hk3 = ibchmCard(d.fg, '**Formation = P − R** (arrows UP)  ·  **Combustion = R − P** (arrows DOWN)!', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.teal, boldFill: '#56D69B' });
  const hk4 = ibchmCard(d.fg, '**Good Honey Tastes Sweet:** ΔG = ΔH − TΔS — **AND DIVIDE S BY 1000!**', { w: 720, size: 19, icon: 'tick', stroke: IBCHM.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SL', '✗  Fuel mass in q = mcΔT, one volume only, or excess moles\n✓  **m = water/total solution mass** · divide q(kJ) by **limiting n**!'],
    ['t2', 'TRAP 2 · SL', '✗  Using Products − Reactants on a combustion Hess cycle\n✓  Arrows point DOWN: **ΣΔH_c(R) − ΣΔH_c(P)** with brackets!'],
    ['t3', 'TRAP 3 · SL', '✗  Missing CO₂ = 2×C=O or forgetting liquid H₂O(l) state\n✓  Bond enthalpies are **average gaseous** values only!'],
    ['t4', 'TRAP 4 · HL', '✗  Negative lattice enthalpy or doubling E(Cl−Cl) in MgCl₂\n✓  IB **ΔH_lat⊖ > 0 (endo)** · double **EA₁(Cl)** & **ΔH_hyd(Cl⁻)**, NOT E(Cl−Cl)!'],
    ['t5', 'TRAP 5 · HL', '✗  Plugging ΔS in J straight into ΔG, °C, or S⊖(element) = 0\n✓  **ΔS ÷ 1000 (kJ)** · **T in Kelvin** · **S⊖(element) > 0 at 298 K**!'],
    ['t6', 'TRAP 6 · HL', '✗  Reading ΔG vs T slope as +ΔS, or thinking ΔG < 0 means fast\n✓  **Gradient = −ΔS** · speed depends on **activation energy E_a**!'],
  ].map(([id, tab, text]) => [id, ibchmCard(d.fg, text, { w: 715, size: 22.5, tab, tabCol: '#B91C1C', stroke: IBCHM.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'mech', cast: { mech: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'orbital', cast: { orbital: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'enthalpy', cast: { enthalpy: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.40), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.60), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
