/* Scene 5: 2.5 Integrating Context Without Fallacy.
   Covers 4 Contextual Fallacies (Intentional Wimsatt & Beardsley 1946, Biographical, History Dump,
   Presentism), Context-Dump vs Text-Anchored Analysis Comparator (1919 elegy Draft A vs Draft B),
   Band 5 Anchor-in-Craft 3-Stage Pipeline (+ Mary Shelley's Frankenstein), verbatim Industrial
   Foundry Whistle extract rescue with live red strike-through, and Verb Audit + C.R.A.F.T. over B.I.H. */
scene('fallacies', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('claire'); d.who('motif'); d.who('voice'); d.who('folio');

  // 1. Four Contextual Fallacies 2x2 Grid ('four')
  const fourG = G(d.fg);
  E('rect', { x: -358, y: -220, width: 716, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, fourG);
  T(fourG, 0, -174, 'FOUR CONTEXTUAL FALLACIES (P1 · P2 · IO · HL ESSAY [HL])', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const fBoxes = [
    ['1. INTENTIONAL FALLACY', 'Wimsatt & Beardsley (1946)\nClaiming meaning = what the\nauthor privately "wanted"', '#EF4444', -168, -68],
    ['2. BIOGRAPHICAL FALLACY', 'Collapsing speaker, narrator\nor memoir persona into the\nauthor\'s private diary', '#F97316', 168, -68],
    ['3. HISTORY-ESSAY DUMP', 'Standalone textbook summary\ndetached from literary craft\n(drops Criterion B & C!)', '#F59E0B', -168, 102],
    ['4. PRESENTISM', 'Anachronistic moralising:\nscolding older texts purely by\n21st-century norms', '#F06A8A', 168, 102],
  ].map(([head, body, col, cx, cy]) => {
    const fg = G(fourG); tr(fg, cx, cy);
    E('rect', { x: -156, y: -74, width: 312, height: 148, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, fg);
    T(fg, 0, -40, head, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(fg, 0, -4, body, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });
    return fg;
  });

  // 2. Showpiece: Context-Dump vs Text-Anchored Analysis Comparator ('elegy')
  const elgG = G(d.fg);
  E('rect', { x: -358, y: -224, width: 716, height: 448, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, elgG);
  T(elgG, 0, -180, 'CONTEXT-DUMP vs TEXT-ANCHORED ANALYSIS (1919 ELEGY)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -152, width: 656, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: IBLIT.gold, 'stroke-width': 2 }, elgG);
  T(elgG, 0, -112, '"We filed our dead in **alphabetised ledgers** / and **called the silence peace**"', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const drA = G(elgG); tr(drA, -166, 46);
  E('rect', { x: -158, y: -116, width: 316, height: 232, rx: 14, fill: 'rgba(239,68,68,0.13)', stroke: '#FF6B6B', 'stroke-width': 3 }, drA);
  T(drA, 0, -80, '✗  DRAFT A (BAND 2)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(drA, 0, -42, '• Dumps WWI trench history\n• Equates speaker with author\n• Guesses what poet "wanted\n  to express"\n• Zero close reading of words!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });

  const drB = G(elgG); tr(drB, 166, 46);
  E('rect', { x: -158, y: -116, width: 316, height: 232, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, drB);
  T(drB, 0, -80, '✓  DRAFT B (BAND 5)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(drB, 0, -42, '• Sterile bureaucratic diction:\n  **"alphabetised ledgers"**\n• Clipped euphemism:\n  **"called the silence peace"**\n• Context lives inside craft!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });

  // 3. Showpiece: Band 5 Anchor-in-Craft 3-Stage Pipeline ('chain')
  const chnG = G(d.fg);
  E('rect', { x: -358, y: -218, width: 716, height: 436, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, chnG);
  T(chnG, 0, -172, 'THE BAND 5 ANCHOR-IN-CRAFT CHAIN', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const chSteps = [
    ['1. MICRO CHOICE', 'Embedded quote,\nform, staging or\nstructural shift', '#F06A8A', -226],
    ['2. CRAFT EFFECT', 'Irony, tone,\nfocalisation or\ndissonance', '#F5B731', 0],
    ['3. CULTURAL TENSION', 'How work reflects,\nnegotiates or\ncritiques its era', '#56D69B', 226],
  ].map(([head, body, col, cx]) => {
    const sg = G(chnG); tr(sg, cx, -40);
    E('rect', { x: -96, y: -88, width: 192, height: 176, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, sg);
    T(sg, 0, -50, head, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(sg, 0, -4, body, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 25 });
    return sg;
  });
  const chA1 = arrow(chnG, -128, -40, -98, -40, { color: '#FFE45C', width: 4.5, head: 12 });
  const chA2 = arrow(chnG, 98, -40, 128, -40, { color: '#56D69B', width: 4.5, head: 12 });

  const frankBox = G(chnG); tr(frankBox, 0, 128);
  E('rect', { x: -326, y: -56, width: 652, height: 112, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: IBLIT.sky, 'stroke-width': 2.5 }, frankBox);
  T(frankBox, 0, -24, 'EXAMPLE: MARY SHELLEY\'S FRANKENSTEIN (EXAMPLE TEXT)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(frankBox, 0, 6, 'Skip family biography! Link **nested frame narratives** & **sublime Arctic imagery**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(frankBox, 0, 32, '→ Romantic anxieties over unchecked Enlightenment ambition & scientific isolation!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. Worked Example Rescue: Foundry Whistle ('foundry' & 'rescue')
  const fndG = G(d.fg);
  E('rect', { x: -358, y: -224, width: 716, height: 448, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, fndG);
  T(fndG, 0, -180, 'RESCUING A FALLACY-RIDDEN DRAFT (VERBATIM EXTRACT)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -152, width: 656, height: 102, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2 }, fndG);
  T(fndG, -304, -120, '"The **foundry whistle divided** the morning into **six-minute wages**;', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(fndG, -304, -88, '**even the sparrows paused** on the **soot-blackened lintel**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(fndG, -304, -56, 'until the steam cleared."', { size: 17.5, weight: 700, fill: '#FFFFFF', font: FB });

  // Bad draft box with animated strike-through
  const badF = G(fndG); tr(badF, 0, -2);
  E('rect', { x: -328, y: -36, width: 656, height: 72, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, badF);
  T(badF, 0, -8, '✗  "In the Industrial Revolution, factory owners exploited workers terribly…', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(badF, 0, 18, 'The author grew up near factories and hated capitalism, so he wanted to make us angry."', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const fStrike1 = strike(badF, -295, -12, 295, '#EF4444');
  const fStrike2 = strike(badF, -295, 14, 295, '#EF4444');

  // Rescued craft chips below (reveal on 'rescue')
  const rescBox = G(fndG); tr(rescBox, 0, 118);
  E('rect', { x: -328, y: -64, width: 656, height: 128, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, rescBox);
  T(rescBox, 0, -34, '✓  BAND 5 RESCUE — ANCHORED IN CRAFT', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rescBox, -304, -4, '• **Metonymy:** "six-minute wages" monetises lived morning time', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rescBox, -304, 22, '• **Personified authority:** "the foundry whistle divided" enforces discipline', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rescBox, -304, 48, '• **Semicolon + nature:** "even the sparrows paused" on "soot-blackened lintel"', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 5. Verb Audit + C.R.A.F.T. over B.I.H. ('verbs')
  const vrbG = iblitCompare(d.fg,
    { title: '✗  CUT B.I.H. FALLACIES', col: '#FF6B6B',
      body: '• Cut **B**io, **I**ntentional & **H**istory dumps!\n• Ban: **"wanted to"**, **"meant to"**, **"felt"**, **"because the author…"**\n• Unseen **Paper 1** needs ZERO biography!' },
    { title: '✓  C.R.A.F.T. VERBS', col: '#56D69B',
      body: '• **enacts** · **interrogates** · **dramatises**\n• **unsettles** · **complicates** · **registers** · **subverts**\n• Cap context framing to **one subordinate clause** attached to a quote!' },
    { w: 730 });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('elegy') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'sad', sweat: 0.5 } } })
    .shot(at('chain') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('foundry') - 0.05, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('rescue') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('verbs') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(fourG, at('four') + 0.06, end('four') + 0.2, 780, 385);
  d.pop(elgG, at('elegy') + 0.06, end('elegy') + 0.2, 780, 385);
  d.pop(chnG, at('chain') + 0.06, end('chain') + 0.2, 780, 385);
  d.pop(fndG, at('foundry') + 0.06, end('rescue') + 0.2, 780, 385);
  d.pop(vrbG, at('verbs') + 0.06, end('verbs') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('four') && t <= end('four') + 0.3) {
      fBoxes.forEach((fg, i) => op(fg, P(t, at('four') + 0.2 + i * 0.65, 0.35, pop)));
    }
    if (t >= at('elegy') && t <= end('elegy') + 0.3) {
      op(drA, P(t, mid('elegy', 0.28), 0.35, pop));
      op(drB, P(t, mid('elegy', 0.6), 0.35, pop));
    }
    if (t >= at('chain') && t <= end('chain') + 0.3) {
      chSteps.forEach((sg, i) => op(sg, P(t, at('chain') + 0.15 + i * 0.5, 0.35, pop)));
      chA1.set(P(t, at('chain') + 0.5, 0.35, easeOut));
      chA2.set(P(t, at('chain') + 1.0, 0.35, easeOut));
      op(frankBox, P(t, mid('chain', 0.52), 0.35, pop));
    }
    if (t >= at('foundry') && t <= end('rescue') + 0.3) {
      fStrike1.set(P(t, mid('foundry', 0.62), 0.45, easeOut));
      fStrike2.set(P(t, mid('foundry', 0.72), 0.45, easeOut));
      op(rescBox, P(t, at('rescue') + 0.15, 0.4, pop));
    }
  };
});
