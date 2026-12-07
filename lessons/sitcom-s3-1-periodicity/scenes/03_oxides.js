/* Scene 3: S3.1 Period 3 oxides & acid rain.
   SHOWPIECE: Interactive Period 3 Oxide pH Spectrum Bar (Na₂O blue pH 13–14 → MgO 9–10 →
   Al₂O₃ green amphoteric → SiO₂ amber acidic → P₄O₁₀ 1–2 → SO₂ 2–3 → SO₃ red 0–1) with
   animated highlight cursor and live equations across lines 'spec'..'sox', plus Acid Rain
   pH 5.6 threshold & CaO/CaCO₃ flue-gas scrubber diagram on 'rain'. */
scene('oxides', S => {
  const { at, end } = S;
  const d = ibchmDirector(S);

  d.add('stage', ibchmStageBg(d.bg));
  d.add('room', ibchmRoom(d.bg));
  d.who('enthalpy'); d.who('dr_siva'); d.who('mech'); d.who('aaron');

  // SHOWPIECE: Interactive Period 3 Oxide Spectrum Board ('spec' through 'sox')
  const oxG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.gold, 'stroke-width': 4 }, oxG);
  const oxHead = T(oxG, 0, -190, 'PERIOD 3 OXIDES: BASIC → AMPHOTERIC → ACIDIC', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Gradient bar across the 7 oxides
  const pHBarGrad = E('linearGradient', { id: 'ibp3ph', x1: '0', y1: '0', x2: '1', y2: '0' }, defs());
  [['0%', '#2563EB'], ['28%', '#38BDF8'], ['44%', '#10B981'], ['60%', '#F59E0B'], ['100%', '#DC2626']].forEach(([off, col]) =>
    E('stop', { offset: off, 'stop-color': col }, pHBarGrad));
  E('rect', { x: -322, y: -50, width: 644, height: 26, rx: 13, fill: 'url(#ibp3ph)' }, oxG);
  T(oxG, -304, -32, 'BASIC', { size: 15, weight: 800, fill: '#FFFFFF' });
  T(oxG, -32, -32, 'AMPHOTERIC / INSOL', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(oxG, 304, -32, 'ACIDIC', { size: 15, weight: 800, anchor: 'end', fill: '#FFFFFF' });

  const OX = [
    ['Na₂O', 'Ionic', 'pH 13–14', '#2563EB'],
    ['MgO', 'Ionic', 'pH 9–10', '#0284C7'],
    ['Al₂O₃', 'Ionic/Cov', 'Amph.', '#10B981'],
    ['SiO₂', 'Giant Cov', 'Acidic', '#D97706'],
    ['P₄O₁₀', 'Mol. Cov', 'pH 1–2', '#EA580C'],
    ['SO₂', 'Mol. Cov', 'pH 2–3', '#DC2626'],
    ['SO₃', 'Mol. Cov', 'pH 0–1', '#991B1B'],
  ];
  const oxTiles = OX.map(([f, b, ph, col], i) => {
    const x = -276 + i * 92;
    const tg = G(oxG);
    tr(tg, x, -116);
    const box = E('rect', { x: -42, y: -44, width: 84, height: 92, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.5 }, tg);
    T(tg, 0, -14, f, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(tg, 0, 12, b, { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(tg, 0, 34, ph, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    return { tg, box, col };
  });

  // Dynamic lower detail box inside oxG (switches cleanly per narration beat!)
  E('rect', { x: -322, y: -4, width: 644, height: 210, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#64748B', 'stroke-width': 2.5 }, oxG);
  const detTag = T(oxG, 0, 30, 'MNEMONIC: Nice Metals Are Suddenly Producing Strong Acids', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const detL1 = T(oxG, 0, 74, 'Electronegativity rises toward oxygen (χ = 3.4) across Period 3:', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const detL2 = T(oxG, 0, 114, 'Giant Ionic  →  Giant Covalent  →  Simple Molecular', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const detL3 = T(oxG, 0, 156, 'Na₂O, MgO (Basic)  →  Al₂O₃ (Amphoteric)  →  SiO₂, P₄O₁₀, SO₂, SO₃ (Acidic)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const detL4 = T(oxG, 0, 188, '', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Acid Rain & Flue-Gas Scrubber Card ('rain')
  const rainG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBCHM.sky, 'stroke-width': 4 }, rainG);
  T(rainG, 0, -172, 'NATURAL RAINWATER vs ACID RAIN (pH < 5.6)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: natural rain
  E('rect', { x: -325, y: -140, width: 306, height: 224, rx: 16, fill: 'rgba(14,116,144,0.32)', stroke: '#38BDF8', 'stroke-width': 3 }, rainG);
  T(rainG, -172, -104, 'NATURAL RAIN: pH ≈ 5.6', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(rainG, -172, -62, 'Dissolved atmospheric CO₂:\nCO₂ + H₂O ⇌ H₂CO₃(aq)\n(Weak carbonic acid —\nnormal rain is NOT pH 7!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 32 });
  // Right: acid rain
  E('rect', { x: 19, y: -140, width: 306, height: 224, rx: 16, fill: 'rgba(153,27,27,0.38)', stroke: '#FF6B6B', 'stroke-width': 3 }, rainG);
  T(rainG, 172, -104, 'ACID RAIN: pH < 5.6', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(rainG, 172, -62, 'Coal SO₂ / SO₃ → H₂SO₃, H₂SO₄\nEngine NO₂:\n2NO₂ + H₂O → HNO₂ + HNO₃\n(Stronger acids drop pH < 5.6!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 32 });
  // Bottom scrubber strip
  E('rect', { x: -325, y: 106, width: 650, height: 84, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, rainG);
  T(rainG, 0, 140, 'FLUE-GAS DESULFURIZATION (REAL-WORLD FIX):', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rainG, 0, 170, 'Basic CaO / CaCO₃ neutralizes acidic SO₂ → solid gypsum (CaSO₄·2H₂O)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('basic') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('insol') - 0.05, { conf: 'dr_siva', cast: { dr_siva: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('amph') - 0.05, { set: 'stage', cast: { mech: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('phos') - 0.05, { set: 'stage', cast: { aaron: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('sox') - 0.05, { set: 'stage', cast: { enthalpy: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('rain') - 0.05, { set: 'stage', cast: { dr_siva: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } });

  d.pop(oxG, at('spec') + 0.05, end('sox') + 0.2, 780, 385);
  d.pop(rainG, at('rain') + 0.05, end('rain') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('spec') && t <= end('sox') + 0.3) {
      let active = [0, 1, 2, 3, 4, 5, 6];
      if (t >= at('sox') - 0.05) {
        active = [5, 6];
        setText(oxHead, 'SULFUR OXIDES — WEAK H₂SO₃ vs STRONG H₂SO₄');
        setText(detTag, 'HIGHER OXIDATION STATE (+6 vs +4) ⇒ STRONGER ACID!');
        setText(detL1, 'SO₂(g) + H₂O(l) ⇌ H₂SO₃(aq)   (weak sulfurous acid, pH 2–3, S = +4)');
        setText(detL2, 'SO₃(l) + H₂O(l) → H₂SO₄(aq)   (strong sulfuric acid, pH 0–1, S = +6)');
        setText(detL3, 'More electronegative O atoms pull e⁻ away from O–H → easier H⁺ loss!');
        setText(detL4, '');
      } else if (t >= at('phos') - 0.05) {
        active = [4];
        setText(oxHead, 'PHOSPHORUS(V) OXIDE — MOLECULAR P₄O₁₀ (NOT P₂O₅!)');
        setText(detTag, 'HIGH-YIELD IB PAPER 2 STOICHIOMETRY ANCHOR');
        setText(detL1, 'P₄O₁₀(s)  +  6H₂O(l)   →   4H₃PO₄(aq)   (pH ≈ 1–2)');
        setText(detL2, 'Atom check:  4 P  ·  12 H (6×2 = 4×3)  ·  16 O (10+6 = 4×4)');
        setText(detL3, 'Simple molecular covalent oxide → acidic phosphoric(V) acid');
        setText(detL4, '✗ NEVER write empirical P₂O₅ in IB Period 3 equations!');
      } else if (t >= at('amph') - 0.05) {
        active = [2];
        setText(oxHead, 'ALUMINIUM OXIDE (Al₂O₃) — AMPHOTERIC CHAMPION');
        setText(detTag, 'REACTS WITH BOTH STRONG ACIDS AND STRONG ALKALIS!');
        setText(detL1, 'As BASE:  Al₂O₃(s) + 6HCl(aq) → 2AlCl₃(aq) + 3H₂O(l)');
        setText(detL2, 'As ACID:  Al₂O₃(s) + 2NaOH(aq) + 3H₂O(l) → 2NaAl(OH)₄(aq)');
        setText(detL3, 'Forms soluble tetrahydroxoaluminate ion [Al(OH)₄]⁻');
        setText(detL4, 'Check: 2 Al · 2 Na · 8 O (3+2+3) · 8 H (2+6) ✓');
      } else if (t >= at('insol') - 0.05) {
        active = [2, 3];
        setText(oxHead, 'THE pH 7 INSOLUBILITY TRAP — Al₂O₃ & SiO₂');
        setText(detTag, 'INSOLUBLE IN WATER (pH 7) DOES NOT MEAN NEUTRAL!');
        setText(detL1, 'Al₂O₃ (giant ionic + covalent character) = AMPHOTERIC');
        setText(detL2, 'SiO₂ (giant covalent network) = ACIDIC');
        setText(detL3, 'SiO₂(s) + 2NaOH(aq, hot conc.) → Na₂SiO₃(aq) + H₂O(l)');
        setText(detL4, '✗ Calling Al₂O₃ or SiO₂ "neutral" loses the mark immediately!');
      } else if (t >= at('basic') - 0.05) {
        active = [0, 1];
        setText(oxHead, 'BASIC METAL OXIDES — IONIC O²⁻ RIPS H⁺ OFF WATER');
        setText(detTag, 'MECHANISM:  O²⁻(s) + H₂O(l) → 2OH⁻(aq)');
        setText(detL1, 'Na₂O(s) + H₂O(l) → 2NaOH(aq)   (strongly basic, pH 13–14)');
        setText(detL2, 'MgO(s) + H₂O(l) → Mg(OH)₂(aq)   (sparingly soluble, pH 9–10)');
        setText(detL3, 'Large Δχ → giant ionic lattice with strongly basic oxide ions');
        setText(detL4, '✓ Remember coefficient 2 in front of NaOH!');
      } else {
        setText(oxHead, 'PERIOD 3 OXIDES: BASIC → AMPHOTERIC → ACIDIC');
        setText(detTag, 'MNEMONIC: Nice Metals Are Suddenly Producing Strong Acids');
        setText(detL1, 'Electronegativity rises toward oxygen (χ = 3.4) across Period 3:');
        setText(detL2, 'Giant Ionic  →  Giant Covalent  →  Simple Molecular');
        setText(detL3, 'Na₂O, MgO (Basic)  →  Al₂O₃ (Amphoteric)  →  SiO₂, P₄O₁₀, SO₂, SO₃ (Acidic)');
        setText(detL4, '');
      }
      oxTiles.forEach(({ tg, box, col }, i) => {
        const hit = active.includes(i);
        op(tg, hit ? 1 : 0.35);
        attr(box, 'stroke-width', hit ? 4 : 2);
        attr(box, 'fill', hit ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.04)');
      });
    }
  };
});
