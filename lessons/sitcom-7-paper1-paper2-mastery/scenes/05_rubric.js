/* Scene 5: 7.5 Mastering IB Criteria A, B, C & D (Band 3 -> Band 5).
   Covers Paper 1 vs Paper 2 Rubric Matrix (20/40 vs 25, Band 3 vs Band 5 score ranges),
   Porcelain Clock Band 3 vs Band 5 Showdown, SHOWPIECE Animated Criteria A–D Band 3 -> Band 5
   Upgrade Ladder, C-M-E & Analysis vs Evaluation, Surgical Analytical Verb Swapboard, and
   Worked Example The Cartographer's Daughter (Band 3 Draft -> Band 5 Live Revision). */
scene('rubric', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('motif'); d.who('folio'); d.who('voice'); d.who('claire');

  // 1. Paper 1 vs Paper 2 Rubric Matrix ('grid')
  const gdG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, gdG);
  T(gdG, 0, -174, 'EXTERNAL EXAM CRITERIA MATRIX: PAPER 1 vs PAPER 2', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Table header
  E('rect', { x: -326, y: -146, width: 652, height: 34, rx: 8, fill: 'rgba(245,183,49,0.22)' }, gdG);
  T(gdG, -310, -123, 'CRITERION', { size: 13.5, weight: 800, fill: '#FFE45C' });
  T(gdG, -180, -123, 'BAND 5 FOCUS', { size: 13.5, weight: 800, fill: '#FFE45C' });
  T(gdG, 184, -123, 'PAPER 1', { size: 13.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(gdG, 276, -123, 'PAPER 2', { size: 13.5, weight: 800, anchor: 'middle', fill: '#F9A8D4' });

  const gRows = [
    ['Crit A', 'Implications & subtleties', '5', '5', '#38BDF8', -86],
    ['Crit B / B1', 'Evaluate craft choices', '5', '5 (B1)', '#F06A8A', -40],
    ['Crit B2', 'Comparative craft (P2 only)', '—', '5 (B2)', '#F5B731', 6],
    ['Crit C', 'Cohesive conceptual arc', '5', '5', '#14B8A6', 52],
    ['Crit D', 'Concise scholarly control', '5', '5', '#A78BFA', 98],
  ];
  gRows.forEach(([cr, foc, p1, p2, col, yy]) => {
    E('rect', { x: -326, y: yy - 18, width: 652, height: 38, rx: 8, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 1.5 }, gdG);
    T(gdG, -310, yy + 6, cr, { size: 14.5, weight: 800, fill: col });
    T(gdG, -180, yy + 6, foc, { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB });
    T(gdG, 184, yy + 6, p1, { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
    T(gdG, 276, yy + 6, p2, { size: 15, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  });
  T(gdG, 0, 146, 'Totals: **P1 = 20 (SL) / 40 (HL)**  ·  **P2 = 25** (May 2026)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gdG, 0, 178, 'Band 3 (~12–13/20 · 14–16/25)  →  **Band 5 (17–20/20 · 21–25/25)**!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // 2. Porcelain Clock Showdown ('porcelain')
  const pcG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, pcG);
  T(pcG, 0, -172, '"The porcelain clock ticked louder than the guests."', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -136, width: 652, height: 130, rx: 14, fill: 'rgba(239,68,68,0.13)', stroke: '#EF4444', 'stroke-width': 2.5 }, pcG);
  T(pcG, -304, -104, '✗  BAND 3 · TECHNIQUE-SPOTTING & GENERIC FILLER', { size: 15.5, weight: 800, fill: '#FCA5A5' });
  T(pcG, -304, -74, '"Uses hyperbole and auditory imagery... creates a tense', { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
  T(pcG, -304, -48, 'atmosphere and makes the reader want to read on."', { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
  T(pcG, -304, -20, 'Labels devices + empty filler → zero conceptual yield!', { size: 14, weight: 700, fill: '#FCA5A5', font: FB });

  E('rect', { x: -326, y: 14, width: 652, height: 164, rx: 14, fill: 'rgba(34,197,94,0.13)', stroke: '#22C55E', 'stroke-width': 2.5 }, pcG);
  T(pcG, -304, 46, '✓  BAND 5 · EVALUATIVE CRAFT SYNTHESIS', { size: 15.5, weight: 800, fill: '#56D69B' });
  T(pcG, -304, 78, 'Magnifying mechanical "ticked" above human speech', { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
  T(pcG, -304, 104, 'externalises unspoken hostility; pairing it with fragile', { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
  T(pcG, -304, 130, '"porcelain" implies polite social ritual is close to shattering!', { size: 16, weight: 700, fill: '#FFE45C', font: FB });
  T(pcG, -304, 160, 'Two interlocking details → psychological & social implication!', { size: 14, weight: 700, fill: '#A7F3D0', font: FB });

  // 3. SHOWPIECE: Animated Criteria A–D Band 3 -> Band 5 Upgrade Ladder ('ladder')
  const ldG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: IBLIT.emerald, 'stroke-width': 4 }, ldG);
  T(ldG, 0, -184, 'CRITERIA A–D: EXACT BAND 3 → BAND 5 SEPARATORS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ldG, -116, -150, 'BAND 3 (Mid-Range)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(ldG, 182, -150, 'BAND 5 (Top-Band)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const rungs = [
    ['CRIT A', 'Literal paraphrase\n& obvious surface', 'Subtle implications,\ntension & ambiguity', '#F06A8A', -94],
    ['CRIT B', 'Technique-spotting\n& generic effects', 'Evaluative synthesis\n(Choice→Mech→Effect)', '#F5B731', -8],
    ['CRIT C', 'Chronological tour\nor block essays', 'Cumulative conceptual\narc & 50/50 balance', '#38BDF8', 78],
    ['CRIT D', 'Vague verbs ("shows")\n& hedging filler', 'Surgical verbs &\nseamless micro-quotes', '#A78BFA', 164],
  ];
  const rEls = rungs.map(([k, b3, b5, col, yy]) => {
    const rg = G(ldG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -32, width: 84, height: 64, rx: 12, fill: col }, rg);
    T(rg, -284, 6, k, { size: 15.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    E('rect', { x: -232, y: -32, width: 230, height: 64, rx: 12, fill: 'rgba(245,158,11,0.12)', stroke: '#F59E0B', 'stroke-width': 2 }, rg);
    T(rg, -117, -4, b3, { size: 14, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB, lh: 20 });
    const ar = arrow(rg, 6, 0, 42, 0, { color: '#56D69B', width: 4.5, head: 12 });
    E('rect', { x: 48, y: -32, width: 278, height: 64, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.2 }, rg);
    T(rg, 187, -4, b5, { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });
    return { rg, ar };
  });

  // 4. C-M-E & Analysis vs Evaluation ('eval')
  const evG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, evG);
  T(evG, 0, -162, 'CRITERION B ENGINE: C-M-E & EVALUATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cmeNodes = [
    ['1. CHOICE', 'Embedded 2–5w\nmicro-quote', '#38BDF8', -222],
    ['2. MECHANISM', 'How phrasing /\nform operates', '#A78BFA', 0],
    ['3. EFFECT', 'Conceptual /\nreader impact', '#56D69B', 222],
  ];
  cmeNodes.forEach(([hd, bd, col, cx]) => {
    const ng = G(evG); tr(ng, cx, -66);
    E('rect', { x: -94, y: -56, width: 188, height: 112, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, -24, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 10, bd, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });
  });
  arrow(evG, -124, -66, -98, -66, { color: '#FFE45C', width: 4, head: 10 });
  arrow(evG, 98, -66, 124, -66, { color: '#FFE45C', width: 4, head: 10 });

  E('rect', { x: -324, y: 20, width: 648, height: 148, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#F06A8A', 'stroke-width': 2.5 }, evG);
  T(evG, 0, 52, 'ANALYSIS vs EVALUATION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(evG, 0, 84, '• **Analysis:** explains how a device works mechanically', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(evG, 0, 114, '• **Evaluation:** judges its aesthetic, ethical or psychological effectiveness', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(evG, 0, 146, '3 interlocking evaluated choices crush 20 unanalysed rhetorical labels!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. High-Impact Analytical Verb Swapboard ('verbs')
  const vbG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, vbG);
  T(vbG, 0, -166, 'CRITERION D: HIGH-IMPACT ANALYTICAL VERB UPGRADE', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const swaps = [
    ['"shows / highlights"', 'exposes · dramatises · externalises · crystallises', -86],
    ['"makes reader feel"', 'positions to question · implicates · unsettles', 8],
    ['"contrasts with"', 'juxtaposes · counterpoints · destabilises · ironises', 102],
  ];
  const swEls = swaps.map(([bad, good, yy]) => {
    const sg = G(vbG); tr(sg, 0, yy);
    E('rect', { x: -326, y: -32, width: 222, height: 64, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2 }, sg);
    T(sg, -215, 6, bad, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
    const st = strike(sg, -306, 0, -124, '#EF4444');
    arrow(sg, -96, 0, -58, 0, { color: '#56D69B', width: 4.5, head: 12 });
    E('rect', { x: -50, y: -32, width: 376, height: 64, rx: 12, fill: 'rgba(34,197,94,0.15)', stroke: '#22C55E', 'stroke-width': 2.5 }, sg);
    T(sg, 138, 6, good, { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return { sg, st };
  });
  T(vbG, 0, 174, 'Ban **"a lot of"**, **"kind of"**, & **"makes the reader want to read on"** during proofreading!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 6. Cartographer's Daughter Band 3 Draft ('cart1')
  const ct1G = iblitCard(d.fg,
    '**"My father drew coastlines in steady violet ink, yet whenever the ferry horn echoed across the estuary, he ruled an extra border around the harbour as if ink could keep water from rising."**\n✗ **Band 3 Draft:** "In this sentence, the author uses imagery and a simile to show the father\'s fear... This makes the reader feel sympathy."',
    { w: 710, size: 19, tab: "THE CARTOGRAPHER'S DAUGHTER · BAND 3", tabCol: '#B91C1C', stroke: '#EF4444', boldFill: '#FFE45C' });

  // 7. Cartographer's Daughter Band 5 Revision ('cart2')
  const ct2G = iblitCard(d.fg,
    '**BAND 5 REVISION (CRITERIA A, B, C & D ALIGNED):**\n• **"steady violet ink"** projects disciplined authority — breached by syntactic pivot **"yet whenever"** and auditory **"ferry horn"**\n• Ironic conditional simile — **"as if ink could keep water from rising"** — evaluates precision with tender scepticism, exposing the **pathos** of arresting fluid reality through flat geometric lines!',
    { w: 710, size: 19.5, tab: 'BAND 5 LIVE REVISION', tabCol: '#047857', stroke: IBLIT.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('porcelain') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('ladder') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('eval') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('verbs') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('cart1') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('cart2') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(gdG, at('grid') + 0.06, end('grid') + 0.15, 780, 385);
  d.pop(pcG, at('porcelain') + 0.06, end('porcelain') + 0.15, 785, 385);
  d.pop(ldG, at('ladder') + 0.06, end('ladder') + 0.15, 780, 388);
  d.pop(evG, at('eval') + 0.06, end('eval') + 0.15, 780, 385);
  d.pop(vbG, at('verbs') + 0.06, end('verbs') + 0.15, 785, 385);
  d.pop(ct1G, at('cart1') + 0.06, end('cart1') + 0.15, 780, 385);
  d.pop(ct2G, at('cart2') + 0.06, S.D + 10, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('ladder') && t <= end('ladder') + 0.3) {
      rEls.forEach(({ rg, ar }, i) => {
        op(rg, P(t, at('ladder') + 0.15 + i * 0.9, 0.35, pop));
        ar.set(P(t, at('ladder') + 0.45 + i * 0.9, 0.45, easeOut));
      });
    }
    if (t >= at('verbs') && t <= end('verbs') + 0.3) {
      swEls.forEach(({ sg, st }, i) => {
        op(sg, P(t, at('verbs') + 0.15 + i * 1.1, 0.35, pop));
        st.set(P(t, at('verbs') + 0.5 + i * 1.1, 0.4, easeOut));
      });
    }
  };
});
