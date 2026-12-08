/* Scene 1: 1.1 Close reading: authorial choices over plot summary.
   Covers non-prescriptive course (7+ SL / 10+ HL), Mira A vs B verbatim comparison with animated
   craft highlights, Three-Tier Ladder (Criteria A & B), 4-step C-M-E Engine pipeline,
   dropped brass-clock quote struck through -> seamless 1-6 word embedded micro-quotation,
   and Subject-Verb Audit + cliché ban. */
scene('ladder', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('motif'); d.who('claire');

  // 1. Literary Architect frame ('architect')
  const archG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, archG);
  T(archG, 0, -166, 'READ LIKE A LITERARY ARCHITECT', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(archG, 0, -132, 'IB English A: Literature is 100% non-prescriptive (First Assessment 2021)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // SL vs HL pills
  E('rect', { x: -322, y: -102, width: 300, height: 78, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: IBLIT.teal, 'stroke-width': 3 }, archG);
  T(archG, -172, -68, 'SL SYLLABUS: 7+ WORKS', { size: 19, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(archG, -172, -40, 'Every AoE 1 tool transfers cleanly', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  E('rect', { x: 22, y: -102, width: 300, height: 78, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: IBLIT.violet, 'stroke-width': 3 }, archG);
  T(archG, 172, -68, 'HL SYLLABUS: 10+ WORKS', { size: 19, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(archG, 172, -40, 'Same lens across P1, P2, IO & HL', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // Core contrast box
  E('rect', { x: -322, y: 6, width: 300, height: 150, rx: 16, fill: 'rgba(239,68,68,0.13)', stroke: '#FF6B6B', 'stroke-width': 3 }, archG);
  T(archG, -172, 46, '✗  WHAT HAPPENS', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(archG, -172, 82, 'Treats the text like a', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(archG, -172, 108, 'transparent window onto', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(archG, -172, 134, 'real-life events', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  E('rect', { x: 22, y: 6, width: 300, height: 150, rx: 16, fill: 'rgba(34,197,94,0.15)', stroke: '#56D69B', 'stroke-width': 3 }, archG);
  T(archG, 172, 46, '✓  HOW IT IS BUILT', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(archG, 172, 82, 'Treats the text as a', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(archG, 172, 108, '**crafted artefact** shaped', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(archG, 172, 134, 'by authorial choices', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 2. Showpiece: Mira (A) vs (B) verbatim with glowing highlights ('mira')
  const miraG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, miraG);
  T(miraG, 0, -180, 'SAME PLOT EVENT · DIFFERENT AUTHORIAL CRAFT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Version A box
  E('rect', { x: -326, y: -152, width: 652, height: 112, rx: 14, fill: 'rgba(148,163,184,0.12)', stroke: '#94A3B8', 'stroke-width': 2.5 }, miraG);
  T(miraG, -304, -122, '(A) POLICE-LOG SUMMARY', { size: 17.5, weight: 800, fill: '#94A3B8' });
  T(miraG, -304, -90, '"After the funeral, Mira walked into her father\'s study', { size: 19, weight: 700, fill: '#E2E8F0', font: FB });
  T(miraG, -304, -62, 'and threw away his old letters."', { size: 19, weight: 700, fill: '#E2E8F0', font: FB });

  // Version B box
  E('rect', { x: -326, y: -20, width: 652, height: 148, rx: 14, fill: 'rgba(240,106,138,0.12)', stroke: IBLIT.accent, 'stroke-width': 3 }, miraG);
  T(miraG, -304, 10, '(B) CRAFTED LITERARY PROSE (VERBATIM)', { size: 17.5, weight: 800, fill: '#F06A8A' });
  T(miraG, -304, 42, '"After the service, Mira **crossed the threshold** of her', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(miraG, -304, 72, 'father\'s study, lifted the twine-bound letters **one by one**,', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });
  T(miraG, -304, 102, 'and **fed** their **brittle** edges to the grate."', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });

  // Four craft tags popping below
  const mTags = [
    ['"crossed the threshold"', 'Spatial transgression', '#FFE45C', -246],
    ['"one by one"', 'Slow ceremonial pace', '#5EEAD4', -82],
    ['"brittle"', 'Paper → fragile memory', '#C4B5FD', 82],
    ['"fed"', 'Fire as appetite', '#F06A8A', 246],
  ].map(([q, note, col, cx]) => {
    const tg = G(miraG); tr(tg, cx, 174);
    E('rect', { x: -79, y: -32, width: 158, height: 64, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, tg);
    T(tg, 0, -6, q, { size: 12.2, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(tg, 0, 18, note, { size: 12.2, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return tg;
  });

  // 3. Three-Tier Commentary Ladder ('tiers')
  const tierG = iblitSteps(d.fg, 'THREE-TIER COMMENTARY LADDER (CRITERIA A & B)', [
    ['TIER 1 · B1–2', '**Plot Summary:** retells surface events'],
    ['TIER 2 · B2–3', '**Technique-Spotting:** device + cliché'],
    ['TIER 3 · B5', '**Close Reading:** Choice → Mechanism → Effect'],
  ], { w: 720, stroke: IBLIT.gold });

  // 4. Showpiece: 4-Stage C-M-E Engine Pipeline ('cme')
  const cmeG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, cmeG);
  T(cmeG, 0, -168, 'THE IB CLOSE-READING ENGINE: C-M-E', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cmeCols = [
    ['1. MICRO-QUOTE', '"one by one"\n"fed" · "brittle"', '#F06A8A', -246],
    ['2. CHOICE', 'Ceremonial pace\n+ predatory verb', '#F5B731', -82],
    ['3. MECHANISM', 'Slows tempo;\nfire as appetite', '#14B8A6', 82],
    ['4. EFFECT', 'Grief recast as\nsacrificial erasure', '#22C55E', 246],
  ];
  const cmeBoxes = cmeCols.map(([head, body, col, cx]) => {
    const bg = G(cmeG); tr(bg, cx, -32);
    E('rect', { x: -72, y: -86, width: 144, height: 172, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, bg);
    T(bg, 0, -52, head, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, 2, body, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });
    return bg;
  });
  const cmeArrs = [-164, 0, 164].map(ax => arrow(cmeG, ax - 10, -32, ax + 10, -32, { color: '#FFE45C', width: 4, head: 11 }));
  E('rect', { x: -322, y: 84, width: 644, height: 96, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, cmeG);
  T(cmeG, 0, 118, 'BAND 5 CRITERION B VERDICT', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cmeG, 0, 148, 'Recasts grief not as passive loss, but as intentional, sacrificial erasure!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Clunky dropped quote struck through ('drop')
  const dropG = G(d.fg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, dropG);
  T(dropG, 0, -138, '✗  CLUNKY DROPPED BLOCK QUOTE (STALLS FLOW)', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -316, y: -102, width: 632, height: 152, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.5 }, dropG);
  T(dropG, -294, -64, 'The narrator feels alienated in the room.', { size: 19, weight: 700, fill: '#E2E8F0', font: FB });
  T(dropG, -294, -30, '"The brass clock ticked like a magistrate tapping', { size: 19, weight: 700, fill: '#FFE45C', font: FB });
  T(dropG, -294, 0, 'a pencil against a ledger."', { size: 19, weight: 700, fill: '#FFE45C', font: FB });
  T(dropG, -294, 34, 'This shows she feels judged.', { size: 20, weight: 800, fill: '#FCA5A5', font: FB });
  const badStrike = strike(dropG, -298, 28, -28, '#EF4444');
  T(dropG, 0, 118, 'Long dropped quotes waste exam minutes & trigger empty **"This shows"** filler!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });

  // 6. Seamless 1-6 word embedded micro-quotation ('embed')
  const embG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, embG);
  T(embG, 0, -148, '✓  SEAMLESS 1–6 WORD MICRO-QUOTATION', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -316, y: -114, width: 632, height: 144, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.5 }, embG);
  T(embG, -294, -76, 'Comparing the clock\'s rhythm to', { size: 19, weight: 700, fill: '#E2E8F0', font: FB });
  T(embG, -294, -44, '**"a magistrate tapping a pencil"**', { size: 20, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(embG, -294, -12, '**transforms** domestic silence into a courtroom,', { size: 19.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(embG, -294, 20, 'casting time itself as an impersonal judge auditing her guilt.', { size: 18.5, weight: 700, fill: '#FFFFFF', font: FB });

  const uChips = [
    ['1. Grammatically woven', -216],
    ['2. Zero "This shows"', 0],
    ['3. Active verb: transforms', 216],
  ].map(([txt, cx]) => {
    const ch = chip(embG, txt, { size: 16, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', sw: 2, color: '#FFFFFF' });
    tr(ch, cx, 110);
    return ch;
  });

  // 7. Subject-Verb Audit & Cliché Ban ('audit')
  const audG = iblitCompare(d.fg,
    { title: '✗  BAN THESE CLICHÉS', col: '#FF6B6B',
      body: '• Character subjects ("Mira walked…")\n• "creates imagery"\n• "makes the reader want to read on"\n• "emphasises the point"' },
    { title: '✓  BAND 5 ANALYTICAL VERBS', col: '#56D69B',
      body: '• Writer/craft as subject!\n• **destabilises** · **ironises**\n• **domesticates** · **sanctifies**\n• **fractures** · **compresses**' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('mira') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('tiers') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('cme') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('drop') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'sad', sweat: 0.6 } } })
    .shot(at('embed') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('audit') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(archG, at('architect') + 0.06, end('architect') + 0.2, 780, 385);
  d.pop(miraG, at('mira') + 0.06, end('mira') + 0.2, 780, 385);
  d.pop(tierG, at('tiers') + 0.06, end('tiers') + 0.2, 780, 385);
  d.pop(cmeG, at('cme') + 0.06, end('cme') + 0.2, 780, 385);
  d.pop(dropG, at('drop') + 0.06, end('drop') + 0.2, 785, 375);
  d.pop(embG, at('embed') + 0.06, end('embed') + 0.2, 780, 380);
  d.pop(audG, at('audit') + 0.06, end('audit') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('mira') && t <= end('mira') + 0.3) {
      mTags.forEach((tg, i) => op(tg, P(t, mid('mira', 0.32) + i * 0.45, 0.35, pop)));
    }
    if (t >= at('tiers') && t <= end('tiers') + 0.3) {
      tierG.step(1 + 2.5 * P(t, at('tiers') + 0.4, end('tiers') - at('tiers') - 0.8, linear));
    }
    if (t >= at('cme') && t <= end('cme') + 0.3) {
      cmeBoxes.forEach((bg, i) => op(bg, P(t, at('cme') + 0.2 + i * 0.5, 0.4, pop)));
      cmeArrs.forEach((ar, i) => ar.set(P(t, at('cme') + 0.55 + i * 0.5, 0.35, easeOut)));
    }
    if (t >= at('drop') && t <= end('drop') + 0.3) {
      badStrike.set(P(t, mid('drop', 0.52), 0.5, easeOut));
    }
    if (t >= at('embed') && t <= end('embed') + 0.3) {
      uChips.forEach((ch, i) => op(ch, P(t, at('embed') + 0.4 + i * 0.45, 0.35, pop)));
    }
  };
});
