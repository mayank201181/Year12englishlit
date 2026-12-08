/* Scene 7: Quick-fire quiz + callback stinger (outro card automatically hidden by iblitQuizScene
   before sting1; Voice certifies Claire's Band 5 Prose & Non-Fiction craft as she catches one last slip!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'IB LIT SEMINAR L1 · PROSE & NON-FICTION DIAGNOSTIC', { size: 21, weight: 800, anchor: 'middle', fill: IBLIT.gold, ls: 1 });
  const pass = T(panel, 0, -24, 'BAND 5 PROSE CRAFT', { size: 46, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  BEHIND THE CAMERA CERTIFIED', { size: 21, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 126, '"Crossing out rain = sadness — see you in Concepts & Global Issues!"', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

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
