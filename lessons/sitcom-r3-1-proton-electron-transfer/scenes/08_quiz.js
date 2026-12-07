/* Scene 8: Quick-fire quiz + callback stinger.
   Uses ibchmQuizScene (which cleanly hides outro before sting1) plus bespoke
   AN OX · RED CAT CERTIFIED panel celebrating Aaron's transfer-reaction redemption! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'ZERO ELECTRONS IN THE SALT BRIDGE  ·  IB CHEM LAB C1', { size: 20, weight: 800, anchor: 'middle', fill: IBCHM.gold, ls: 0.6 });
  const pass = T(panel, 0, -24, 'AN OX · RED CAT CLUB', { size: 46, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  IONS ONLY  ·  NEVER MULTIPLY E⊖!', { size: 20.5, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 128, '"Hitting PANIC and running straight to the SHE!" — Aaron', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = ibchmQuizScene(S, {
    accent: IBCHM.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ibchmPop(panel, t, at('sting1'), 760, 395);
      op(pass, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.3), 0.35, linear));
    },
  });
  return base;
});
