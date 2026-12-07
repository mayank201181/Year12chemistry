/* Scene 7: Quick-fire quiz + callback stinger.
   Uses ibchmQuizScene (which cleanly hides outro before sting1) plus bespoke
   "Pair to Poor Certified" stinger panel calling back to curly arrows, zero H• radicals,
   LiAlH₄ in dry ether, and NaOH(aq) work-up! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.teal, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'IB CHEM LAB C1  ·  REACTIVITY 3.3–3.4 MECHANISMS', { size: 20.5, weight: 800, anchor: 'middle', fill: IBCHM.gold, ls: 1 });
  const pass = T(panel, 0, -28, 'PAIR TO POOR CERTIFIED', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  ZERO H• RADICALS  ·  DRY ETHER SAFE!', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 42);
  const sub = T(panel, 0, 126, '"Taping dry ether & NaOH(aq) onto my Paper 2 pencil case!" — Aaron', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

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
