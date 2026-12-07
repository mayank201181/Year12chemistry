/* Scene 8: Quick-fire quiz (5 IB Structure 2 questions + Practise outro + 2-line sitcom callback stinger).
   Uses ibchmQuizScene(S), which automatically hides the outro card before sting1. */
scene('quiz', S => {
  const { at } = S;
  let cSting1 = null, cSting2 = null;

  const base = ibchmQuizScene(S, {
    title: 'QUICK-FIRE QUIZ',
    extra: t => {
      if (!cSting1) return;
      if (t >= at('sting1') - 0.04 && t < at('sting2') - 0.04) {
        ibchmPop(cSting1, t, at('sting1'), 760, 395);
        op(cSting2, 0);
      } else if (t >= at('sting2') - 0.04) {
        op(cSting1, 0);
        ibchmPop(cSting2, t, at('sting2'), 760, 395);
      } else {
        op(cSting1, 0);
        op(cSting2, 0);
      }
    },
  });

  const stgG = G(S.root);
  cSting1 = ibchmCard(stgG,
    '**EQUATORIAL CAFETERIA POLICY:**\n1 lone pair = **120° spacious waist**!',
    { w: 660, size: 28, tab: 'AARON LOGIC', tabCol: '#4F46E5', stroke: IBCHM.accent, boldFill: '#FFE45C' });
  cSting2 = ibchmCard(stgG,
    '**DR SIVA VERDICT:**\nMolten NaCl = **MOBILE IONS** — deal?',
    { w: 660, size: 28, tab: 'ENTROPY CENTRAL · EP 2', tabCol: '#0F766E', stroke: IBCHM.good, boldFill: '#56D69B' });
  op(cSting1, 0); op(cSting2, 0);

  return base;
});
