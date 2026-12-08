/* Scene 7: Quick-fire quiz + callback stinger (outro card hidden cleanly before sting1;
   Folio certifies Claire's integrated Paper 2 synthesis while Claire catches one last
   "Similarly, in Work B" slip and teases Episode 4: Poetry and Drama!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'IB LIT SEMINAR L1 · AOE 3 DIAGNOSTIC', { size: 23, weight: 800, anchor: 'middle', fill: IBLIT.gold, ls: 1 });
  const pass = T(panel, 0, -24, 'INTEGRATED SYNTHESIS', { size: 44, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  ZERO BLOCK SILOS · 50/50 BALANCE', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 126, '"Fixing \'Similarly, in Work B\' — see you in Poetry and Drama!"', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = iblitQuizScene(S, {
    accent: IBLIT.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      iblitPop(panel, t, at('sting1'), 760, 395);
      op(pass, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.3), 0.35, linear));
    },
  });
  return base;
});
