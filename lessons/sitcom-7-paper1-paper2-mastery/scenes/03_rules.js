/* Scene 3: 7.3 Paper 2 — Blueprint, May 2026 25-Mark Grid, Non-Overlap Firewall, C-A-F-E & Closed-Book Toolkit.
   Covers Paper 2 Blueprint (105m, 1 of 4 prompts, 2 works, closed book, SL 35% / HL 25%),
   May 2026 25-Mark Rubric (A5, B1 5, B2 5, C5, D5 -> B1+B2 = 40%), SHOWPIECE Animated Non-Overlap
   Firewall & Eligible-Works Calculator (SL 7-2=5, HL 13-2-1=10), C-A-F-E Prompt Deconstruction,
   Claire's closed-book panic, and Closed-Book Evidence Toolkit + 15/80/10 pacing strip. */
scene('rules', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('folio'); d.who('motif'); d.who('claire'); d.who('voice');

  // 1. Paper 2 Official Blueprint ('p2blue')
  const p2G = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, p2G);
  T(p2G, 0, -166, 'PAPER 2 BLUEPRINT (SL & HL · STRICTLY CLOSED BOOK)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bStats = [
    ['TIME', '1h 45m', '105 minutes', '#38BDF8', -222],
    ['TASK', '1 of 4', 'Unseen prompts', '#A78BFA', 0],
    ['TEXTS', '2 Works', 'No books / notes!', '#F06A8A', 222],
  ];
  bStats.forEach(([k, big, sub, col, cx]) => {
    const sg = G(p2G); tr(sg, cx, -74);
    E('rect', { x: -102, y: -56, width: 204, height: 112, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, sg);
    T(sg, 0, -28, k, { size: 14, weight: 800, anchor: 'middle', fill: col });
    T(sg, 0, 12, big, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(sg, 0, 38, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });

  // SL vs HL weight bar
  E('rect', { x: -324, y: 12, width: 312, height: 96, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, p2G);
  T(p2G, -168, 44, 'STANDARD LEVEL (SL)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(p2G, -168, 84, '35% of Final Grade', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: 12, y: 12, width: 312, height: 96, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 2.5 }, p2G);
  T(p2G, 168, 44, 'HIGHER LEVEL (HL)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(p2G, 168, 76, '25% of Final Grade', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(p2G, 168, 99, '(+ 20% HL Essay coursework)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(p2G, 0, 158, 'Both SL & HL sit the exact same 105-minute comparative essay!', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. May 2026 25-Mark Rubric Grid ('marks25')
  const m25G = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, m25G);
  T(m25G, 0, -172, 'PAPER 2 RUBRIC (FROM MAY 2026): 25 MARKS TOTAL', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const crRows = [
    ['CRIT A', '5 m', 'Knowledge, understanding & interpretation', '#38BDF8', -122],
    ['CRIT B1', '5 m', 'Analysis & evaluation of authorial choices', '#F06A8A', -68],
    ['CRIT B2', '5 m', 'Comparative analysis of craft across both works', '#F5B731', -14],
    ['CRIT C', '5 m', 'Focus, balance & conceptual organisation', '#14B8A6', 40],
    ['CRIT D', '5 m', 'Clear, accurate, precise academic language', '#A78BFA', 94],
  ];
  const crEls = crRows.map(([tag, mk, desc, col, yy]) => {
    const rg = G(m25G); tr(rg, 0, yy);
    E('rect', { x: -326, y: -22, width: 652, height: 44, rx: 11, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, rg);
    E('rect', { x: -314, y: -15, width: 88, height: 30, rx: 7, fill: col }, rg);
    T(rg, -270, 5, tag, { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -210, 6, desc, { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
    T(rg, 304, 6, mk, { size: 17, weight: 800, anchor: 'end', fill: '#FFE45C' });
    return rg;
  });
  const bBadge = chip(m25G, 'CRITERIA B1 + B2 = 10 / 25 = 40% OF PAPER 2!', { size: 16, fill: '#881337', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(bBadge, 0, 166);

  // 3. SHOWPIECE: Animated Non-Overlap Firewall & Eligible-Works Calculator ('firewall')
  const fwG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: '#EF4444', 'stroke-width': 4 }, fwG);
  T(fwG, 0, -184, 'THE STRICT IB NON-OVERLAP FIREWALL', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fwG, 0, -154, 'Zero literary works may repeat across IO, HL Essay [HL], and Paper 2!', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 3 vaults side by side
  const vaults = [
    ['INDIVIDUAL ORAL', '2 Works', '1 Eng + 1 Trans\nLOCKED', '#EF4444', -222],
    ['HL ESSAY [HL]', '1 Work', '1,200–1,500w\nLOCKED', '#A78BFA', 0],
    ['PAPER 2', '2 FRESH', 'Prep 3 versatile\nworks!', '#22C55E', 222],
  ];
  const vBoxes = vaults.map(([hd, midT, sub, col, cx]) => {
    const vg = G(fwG); tr(vg, cx, -54);
    E('rect', { x: -102, y: -72, width: 204, height: 144, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, vg);
    T(vg, 0, -44, hd, { size: 14, weight: 800, anchor: 'middle', fill: col });
    T(vg, 0, -4, midT, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(vg, 0, 30, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 20 });
    return vg;
  });

  // Firewall divider bars
  E('line', { x1: -111, y1: -120, x2: -111, y2: 14, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '6 4' }, fwG);
  E('line', { x1: 111, y1: -120, x2: 111, y2: 14, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '6 4' }, fwG);

  // Eligible works calculator rows
  E('rect', { x: -324, y: 40, width: 648, height: 62, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.2 }, fwG);
  T(fwG, -304, 67, 'SL FORMULA:', { size: 14, weight: 800, fill: '#7DD3FC' });
  T(fwG, -196, 67, 'Total − 2 (IO)  →  min 7 − 2 = **5 eligible works**', { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(fwG, -304, 90, 'Never reuse either IO work in Paper 2!', { size: 13.5, weight: 700, fill: '#CBD5E1', font: FB });

  E('rect', { x: -324, y: 114, width: 648, height: 68, rx: 12, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 2.2 }, fwG);
  T(fwG, -304, 142, 'HL FORMULA:', { size: 14, weight: 800, fill: '#F9A8D4' });
  T(fwG, -196, 142, 'Total − 2 (IO) − 1 (HL Essay)  →  min 10 − 3 = **7 eligible**', { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(fwG, -304, 168, 'Worked Example: **13 studied − 2 IO − 1 HL Essay = 10 eligible works!**', { size: 14.5, weight: 700, fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 4. C-A-F-E Step 1 & 2 ('cafe1')
  const cf1G = iblitCard(d.fg,
    '**C-A-F-E UNSEEN PROMPT DECONSTRUCTION (MIN 0–15):**\n• **C — Command Term:** "To what extent..." weighs limits (never yes/no!); "Discuss how and to what effect..." links craft → impact\n• **A — Assumptions:** unpack abstract nouns (**power, home, memory, endings**) & contest value words (**often, only, inevitably**)!',
    { w: 710, size: 20.5, tab: 'C-A-F-E · PART 1 (C & A)', tabCol: '#B45309', stroke: IBLIT.gold, boldFill: '#FFE45C' });

  // 5. C-A-F-E Step 3 & 4 ('cafe2')
  const cf2G = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, cf2G);
  T(cf2G, 0, -158, 'C-A-F-E · PART 2: COMPARATIVE T-MATRIX (F & E)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mini T-matrix
  E('rect', { x: -324, y: -126, width: 648, height: 224, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#14B8A6', 'stroke-width': 2.5 }, cf2G);
  E('line', { x1: -116, y1: -126, x2: -116, y2: 98, stroke: '#14B8A6', 'stroke-width': 2 }, cf2G);
  E('line', { x1: 104, y1: -126, x2: 104, y2: 98, stroke: '#14B8A6', 'stroke-width': 2 }, cf2G);
  E('line', { x1: -324, y1: -84, x2: 324, y2: -84, stroke: '#14B8A6', 'stroke-width': 2 }, cf2G);
  T(cf2G, -220, -99, 'CONCEPTUAL ANGLE', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cf2G, -6, -99, 'WORK 1 CRAFT', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(cf2G, 214, -99, 'WORK 2 DIVERGENCE', { size: 14, weight: 800, anchor: 'middle', fill: '#F9A8D4' });

  const tRows = [
    ['1. Shared Tension', 'Convergence + craft choice', 'Contrasting form & tone', -48],
    ['2. Form Divergence', 'Staging / poetic lineation', 'Focalisation / prose voice', 8],
    ['3. Resolution Shift', 'Public rupture / climax', 'Ambiguous / elegiac end', 64],
  ];
  tRows.forEach(([a, b, c, yy]) => {
    T(cf2G, -220, yy, a, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(cf2G, -6, yy, b, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(cf2G, 214, yy, c, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  T(cf2G, 0, 144, '**F — Form Divergence** + **E — Closed-Book Evidence** mapped BEFORE paragraph 1!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 6. Claire Closed-Book Panic ('closed')
  const clPan = iblitCard(d.fg,
    '**"CLOSED BOOK?! DO I HAVE TO MEMORISE ENTIRE SOLILOQUIES WORD-FOR-WORD?!"**\nMyth alert! Examiners know Paper 2 is closed book — giant dumped block quotes without evaluation never earn Band 5!',
    { w: 700, size: 21, tab: 'CLOSED-BOOK MYTH BUSTED', tabCol: '#BE185D', stroke: IBLIT.accent, boldFill: '#FFE45C' });

  // 7. Closed-Book Evidence Toolkit + 15/80/10 Pacing ('toolkit')
  const tk2G = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, tk2G);
  T(tk2G, 0, -172, 'COMPACT CLOSED-BOOK EVIDENCE TOOLKIT (PER WORK)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pillars = [
    ['12–15 MICRO-QUOTES', '2–6 words each · rich connotation,\nirony or motif · embeds cleanly!', '#38BDF8', -96],
    ['STRUCTURAL PIVOTS', 'Exact opening scene/line, turning\npoints, climax & ending frame', '#F5B731', -18],
    ['CRAFT SIGNATURES', 'Drama props/lighting vs prose free\nindirect discourse vs poetic volta', '#56D69B', 60],
  ];
  const pilEls = pillars.map(([tag, desc, col, yy]) => {
    const pg = G(tk2G); tr(pg, 0, yy);
    E('rect', { x: -326, y: -32, width: 652, height: 64, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, pg);
    E('rect', { x: -312, y: -20, width: 194, height: 40, rx: 9, fill: col }, pg);
    T(pg, -215, 5, tag, { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(pg, -100, -4, desc, { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB, lh: 20 });
    return pg;
  });

  // 105-min pacing bar at bottom (15 + 80 + 10)
  T(tk2G, -326, 126, 'PAPER 2 PACING (105 MIN):', { size: 14, weight: 800, fill: '#FFE45C' });
  // 15/105 = 93px | 80/105 = 494px | 10/105 = 61px -> 648px
  E('rect', { x: -326, y: 140, width: 92, height: 40, rx: 8, fill: '#3B82F6' }, tk2G);
  T(tk2G, -280, 165, '15m Plan', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -230, y: 140, width: 490, height: 40, rx: 8, fill: '#BE185D' }, tk2G);
  T(tk2G, 15, 165, '80m Integrated Comparative Essay', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 264, y: 140, width: 62, height: 40, rx: 8, fill: '#059669' }, tk2G);
  T(tk2G, 295, 165, '10m', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  d.shot(0, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('marks25') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('firewall') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('cafe1') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('cafe2') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('closed') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'shock', sweat: 1 } } })
    .shot(at('toolkit') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(p2G, at('p2blue') + 0.06, end('p2blue') + 0.15, 780, 385);
  d.pop(m25G, at('marks25') + 0.06, end('marks25') + 0.15, 780, 385);
  d.pop(fwG, at('firewall') + 0.06, end('firewall') + 0.15, 780, 388);
  d.pop(cf1G, at('cafe1') + 0.06, end('cafe1') + 0.15, 785, 385);
  d.pop(cf2G, at('cafe2') + 0.06, end('cafe2') + 0.15, 785, 385);
  d.pop(clPan, at('closed') + 0.06, end('closed') + 0.15, 780, 385);
  d.pop(tk2G, at('toolkit') + 0.06, S.D + 10, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('marks25') && t <= end('marks25') + 0.3) {
      crEls.forEach((rg, i) => op(rg, P(t, at('marks25') + 0.18 + i * 0.75, 0.35, pop)));
      op(bBadge, P(t, mid('marks25', 0.72), 0.35, pop));
    }
    if (t >= at('firewall') && t <= end('firewall') + 0.3) {
      vBoxes.forEach((vg, i) => op(vg, P(t, at('firewall') + 0.15 + i * 0.65, 0.35, pop)));
    }
    if (t >= at('toolkit') && t <= S.D + 2) {
      pilEls.forEach((pg, i) => op(pg, P(t, at('toolkit') + 0.2 + i * 0.85, 0.35, pop)));
    }
  };
});
