/* Scene 3: 6.3 The Global Issue Narrowing Funnel & 3 Mandatory IB Properties.
   Covers 3 Mandatory IB Gates (Wide-Scale, Transnational, Everyday Local), 3-Candidate Discovery
   Audit, SHOWPIECE Animated 4-Stage Global Issue Narrowing Funnel + 3 Live Gate Badges, Diagnose &
   Repair 3 Flawed Drafts, Band-5 Blueprint + Two-Continent & Kitchen-Table Tests, Goldilocks
   Over-Narrowing Warning (Ibsen / Atwood × Sophocles [Example texts]), Goldilocks Winner
   (García Márquez [Example text]), and Productive Contrast Beam (Works don't need to agree!). */
scene('funnel', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('claire'); d.who('motif'); d.who('folio'); d.who('voice');

  // 1. Three Mandatory IB Properties ('gates')
  const gateG = iblitSteps(d.fg, '3 MANDATORY IB GLOBAL ISSUE PROPERTIES (W-T-L)', [
    ['1. WIDE-SCALE', '**Large populations**, never a private missing watch'],
    ['2. TRANSNATIONAL', '**Crosses borders & eras**, never one country/date'],
    ['3. LOCAL IMPACT', 'Felt daily in **homes, schools & conversations**'],
  ], { w: 720, stroke: IBLIT.emerald });

  // 2. 3-Candidate Discovery Test ('test3')
  const t3G = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, t3G);
  T(t3G, 0, -170, 'STRESS-TEST 3 CANDIDATE GLOBAL ISSUES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cands = [
    ['✗  TOO BROAD', '"Gender inequality"', 'No mechanism · too vague to analyse sharply in 10 minutes', '#EF4444', -92],
    ['✗  NOT TRANSNATIONAL', '"The collapse of the 1929 Wall Street stock market in New York"', 'Locked to ONE country and ONE historical date', '#F59E0B', 16],
    ['✓  PASSES ALL 3 GATES', '"How expectations of domestic self-sacrifice pressure women into\nsilencing personal ambition within ordinary households"', 'Wide-scale · Transnational · Everyday local!', '#22C55E', 132],
  ];
  const candEls = cands.map(([tag, quote, note, col, yy], i) => {
    const cg = G(t3G); tr(cg, 0, yy);
    const bh = i === 2 ? 108 : 88;
    E('rect', { x: -326, y: -bh / 2, width: 652, height: bh, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.8 }, cg);
    T(cg, -304, -bh / 2 + 24, tag, { size: 15, weight: 800, fill: col });
    T(cg, -304, -bh / 2 + 48, quote, { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB, lh: 21 });
    T(cg, -304, bh / 2 - 12, note, { size: 13.5, weight: 700, fill: col === '#22C55E' ? '#56D69B' : '#CBD5E1', font: FB });
    return cg;
  });

  // 3. SHOWPIECE: Animated 4-Stage Narrowing Funnel + 3 Live Gate Checks ('funnel')
  const funG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: IBLIT.accent, 'stroke-width': 4 }, funG);
  T(funG, 0, -188, '4-STAGE GLOBAL ISSUE FUNNEL & 3 LIVE IB GATES', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const stages = [
    ['-330,-156 104,-156 80,-86 -306,-86', '#94A3B8', 'rgba(148,163,184,0.14)', 'STAGE 1 · FIELD OF INQUIRY (Too Vast)', 'Politics, Power & Justice', -126],
    ['-304,-74 78,-74 56,-4 -282,-4', '#F59E0B', 'rgba(245,158,11,0.14)', 'STAGE 2 · BROAD THEME (Still Vague)', 'Authoritarian control & censorship', -44],
    ['-280,8 54,8 34,78 -260,78', '#38BDF8', 'rgba(56,189,248,0.14)', 'STAGE 3 · SPECIFIC MECHANISM', 'State surveillance in private homes', 38],
    ['-262,90 36,90 16,196 -242,196', '#22C55E', 'rgba(34,197,94,0.28)', 'STAGE 4 · SHARP IO GLOBAL ISSUE', 'How institutional surveillance erodes\ntrust & speech inside everyday families', 120],
  ];
  const stageEls = stages.map(([pts, stroke, fill, head, body, ty], i) => {
    const sg = G(funG);
    E('polygon', { points: pts, fill, stroke, 'stroke-width': 3 }, sg);
    T(sg, -113, ty, head, { size: 13.2, weight: 800, anchor: 'middle', fill: stroke });
    T(sg, -113, ty + 23, body, { size: i === 3 ? 12.6 : 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 19 });
    return sg;
  });

  const liveGates = [
    ['GATE 1 · WIDE-SCALE', 'Large societies, not\na private quirk', -106],
    ['GATE 2 · TRANSNATIONAL', 'Crosses borders &\nhistorical eras', 12],
    ['GATE 3 · EVERYDAY LOCAL', 'Felt in daily speech,\nhomes & families', 130],
  ].map(([head, sub, cy]) => {
    const gg = G(funG); tr(gg, 224, cy);
    E('rect', { x: -108, y: -48, width: 216, height: 96, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, gg);
    T(gg, 0, -18, '✓ ' + head, { size: 13.2, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(gg, 0, 10, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 19 });
    return gg;
  });

  // 4. Diagnose & Repair 3 Flawed Drafts ('diagnose')
  const diagG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.sky, 'stroke-width': 4 }, diagG);
  T(diagG, 0, -176, 'DIAGNOSE & REPAIR 3 FLAWED GLOBAL ISSUES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const flaws = [
    ['A', '"Power and corruption"', '✗ Too broad / no local tension', '#EF4444', -126],
    ['B', '"Apartheid pass-book laws in 1960s Johannesburg"', '✗ Fails TRANSNATIONAL (one city & decade)', '#F59E0B', -58],
    ['C', '"Global diplomatic summits… multilateral trade imbalances"', '✗ Fails EVERYDAY LOCAL impact', '#F59E0B', 10],
  ];
  flaws.forEach(([lt, q, err, col, yy]) => {
    E('rect', { x: -326, y: yy - 24, width: 652, height: 56, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2 }, diagG);
    T(diagG, -308, yy - 2, 'DRAFT ' + lt + ': ' + q, { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB });
    T(diagG, -308, yy + 20, err, { size: 13.5, weight: 800, fill: col, font: FB });
  });

  const repBox = G(diagG);
  E('rect', { x: -326, y: 66, width: 652, height: 128, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3 }, repBox);
  T(repBox, -304, 94, '✓  REPAIRED DRAFT B (PASSES ALL 3 IB GATES):', { size: 15.5, weight: 800, fill: '#56D69B' });
  T(repBox, -304, 124, '"How state-enforced bureaucracy and movement controls strip', { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
  T(repBox, -304, 150, 'marginalised individuals of dignity and freedom in everyday', { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
  T(repBox, -304, 176, 'public and domestic spaces."', { size: 16, weight: 700, fill: '#FFFFFF', font: FB });

  // 5. Blueprint + Two-Continent & Kitchen-Table Tests ('blueprint')
  const bpG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, bpG);
  T(bpG, 0, -162, 'BAND-5 GLOBAL ISSUE BLUEPRINT (15–25 WORDS)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -124, width: 648, height: 96, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: IBLIT.teal, 'stroke-width': 3 }, bpG);
  T(bpG, 0, -86, '**How [specific mechanism]** + **[active verb]**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4' });
  T(bpG, 0, -52, '+ **[concrete human impact]** + **[in everyday local contexts]**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  E('rect', { x: -324, y: -2, width: 312, height: 174, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, bpG);
  T(bpG, -168, 34, 'TWO-CONTINENT SWAP', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(bpG, -168, 70, 'Fits a work from East Asia', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bpG, -168, 98, 'AND South America / Europe?', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bpG, -168, 134, '→ Guarantees TRANSNATIONAL!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 12, y: -2, width: 312, height: 174, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 3 }, bpG);
  T(bpG, 168, 34, 'KITCHEN-TABLE TEST', { size: 18, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(bpG, 168, 70, 'Visible in one daily dialogue,', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bpG, 168, 98, 'bedroom, street or classroom?', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bpG, 168, 134, '→ Guarantees LOCAL IMPACT!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Goldilocks Over-Narrowing Warning ('goldilocks')
  const goldG = iblitCompare(d.fg,
    { title: '✗  PLOT-LOCK TRAP', col: '#FF6B6B',
      body: '• "Forging a loan signature in winter 1879 Norway"\n• Plot summary of Ibsen\'s A Doll\'s House [Example text]\n• **Breaks transnational reach** & kills Work 2!' },
    { title: '✓  LOCAL + TRANSNATIONAL', col: '#56D69B',
      body: '• Hidden macaroons & pet names enact living-room power\n• Atwood\'s The Handmaid\'s Tale + Sophocles\' Antigone [Example texts]\n• **2,400 years apart** · one shared tension!' },
    { w: 720 });

  // 7. Goldilocks Stress-Test Winner ('stress')
  const strG = iblitCard(d.fg,
    '**"How social pressure to maintain outward moral respectability drives individuals to conceal trauma within tight-knit communities."**\n• **Wide-scale:** Honour norms & stigma affect societies globally\n• **Transnational:** Fits European tragedy, García Márquez\'s Chronicle of a Death Foretold [Example text], or modern English fiction\n• **Everyday Local:** Alive in gossip, euphemism & dinner-table silence!',
    { w: 710, size: 19.5, tab: 'GOLDILOCKS BAND-5 WINNER', tabCol: '#15803D', stroke: '#22C55E', boldFill: '#FFE45C' });

  // 8. Productive Contrast Beam ('disagree')
  const disG = iblitCompare(d.fg,
    { title: 'WORK 1 · ORIGINAL ENGLISH', col: '#38BDF8',
      body: '• Explores the SAME Global Issue\n• Responds with **tragic resignation**\n• Distinct literary form & cultural lens' },
    { title: 'WORK 2 · IN TRANSLATION', col: '#F5B731',
      body: '• Explores the SAME Global Issue\n• Responds with **satiric defiance** or ironic ambiguity\n• Contrasting stances unlock **Band 5**!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('test3') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('funnel') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('diagnose') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('blueprint') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('goldilocks') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('stress') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('disagree') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(gateG, at('gates') + 0.06, end('gates') + 0.15, 780, 385);
  d.pop(t3G, at('test3') + 0.06, end('test3') + 0.15, 785, 385);
  d.pop(funG, at('funnel') + 0.06, end('funnel') + 0.15, 780, 388);
  d.pop(diagG, at('diagnose') + 0.06, end('diagnose') + 0.15, 780, 388);
  d.pop(bpG, at('blueprint') + 0.06, end('blueprint') + 0.15, 780, 385);
  d.pop(goldG, at('goldilocks') + 0.06, end('goldilocks') + 0.15, 785, 385);
  d.pop(strG, at('stress') + 0.06, end('stress') + 0.15, 785, 385);
  d.pop(disG, at('disagree') + 0.06, S.D + 10, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('gates') && t <= end('gates') + 0.3) {
      gateG.step(1 + 2.5 * P(t, at('gates') + 0.3, end('gates') - at('gates') - 0.7, linear));
    }
    if (t >= at('test3') && t <= end('test3') + 0.3) {
      candEls.forEach((cg, i) => op(cg, P(t, at('test3') + 0.15 + i * 2.1, 0.38, pop)));
    }
    if (t >= at('funnel') && t <= end('funnel') + 0.3) {
      stageEls.forEach((sg, i) => op(sg, P(t, at('funnel') + 0.18 + i * 1.45, 0.4, pop)));
      liveGates.forEach((gg, i) => op(gg, P(t, mid('funnel', 0.42) + i * 0.65, 0.35, pop)));
    }
    if (t >= at('diagnose') && t <= end('diagnose') + 0.3) {
      op(repBox, P(t, mid('diagnose', 0.48), 0.4, pop));
    }
  };
});
