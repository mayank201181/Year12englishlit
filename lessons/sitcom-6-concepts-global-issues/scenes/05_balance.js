/* Scene 5: 6.5 15-Minute Individual Oral Architecture, Double Balance & Teacher Q&A.
   Covers 40-Mark Equal Criteria Dashboard (A10/B10/C10/D10), SHOWPIECE Animated 15-Minute
   Individual Oral Stopwatch & Balance Timeline (0:45 Intro + 4:15 W1 + 4:15 W2 + 0:45 End +
   5:00 Q&A), Double Balance Meter (50/50 Work Parity + 60/40 Micro/Macro), Student X (~23/40) vs
   Student Y (~37/40), Symmetrical 10-Bullet Blueprint (1+3+1+3+1+1), IO ≠ Paper 2 Myth-Buster,
   and 5-Minute Teacher Q&A Bonus Round. */
scene('balance', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('folio'); d.who('motif'); d.who('claire'); d.who('voice');

  // 1. 40-Mark Equal Criteria Dashboard ('marks')
  const mkG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, mkG);
  T(mkG, 0, -170, 'INDIVIDUAL ORAL RUBRIC: 40 MARKS (25% EACH)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const crits = [
    ['CRIT A', '10 MARKS', 'Knowledge, understanding\n& interpretation', '#F06A8A', -164, -54],
    ['CRIT B', '10 MARKS', 'Analysis & evaluation\nof authorial choices', '#F5B731', 164, -54],
    ['CRIT C', '10 MARKS', 'Focus, balance\n& organisation', '#14B8A6', -164, 92],
    ['CRIT D', '10 MARKS', 'Clear, accurate, persuasive\nspoken register', '#38BDF8', 164, 92],
  ];
  const critEls = crits.map(([k, pts, desc, col, cx, cy]) => {
    const cg = G(mkG); tr(cg, cx, cy);
    E('rect', { x: -152, y: -62, width: 304, height: 124, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, cg);
    E('rect', { x: -136, y: -46, width: 112, height: 34, rx: 8, fill: col }, cg);
    T(cg, -80, -23, k, { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(cg, 62, -22, pts, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(cg, 0, 14, desc, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });
    return cg;
  });
  T(mkG, 0, 184, 'Weighting: **SL = 30%** of final grade  ·  **HL = 20%** of final grade (+ 20% HL Essay)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // 2. SHOWPIECE: Animated 15-Minute IO Stopwatch & Timeline ('stopwatch')
  const swG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: IBLIT.teal, 'stroke-width': 4 }, swG);
  T(swG, 0, -190, '15-MINUTE INDIVIDUAL ORAL STOPWATCH & TIMELINE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Stopwatch dial (top centre) + crisp digital readout pill below dial
  const dialG = G(swG); tr(dialG, 0, -112);
  E('circle', { r: 46, fill: 'rgba(15,23,42,0.95)', stroke: '#FFE45C', 'stroke-width': 4 }, dialG);
  E('rect', { x: -12, y: -57, width: 24, height: 10, rx: 4, fill: '#FFE45C' }, dialG);
  const swArc = E('circle', { r: 36, fill: 'none', stroke: '#56D69B', 'stroke-width': 7, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', transform: 'rotate(-90)' }, dialG);
  const swHand = E('line', { x1: 0, y1: 0, x2: 0, y2: -28, stroke: '#F06A8A', 'stroke-width': 4, 'stroke-linecap': 'round' }, dialG);
  E('circle', { r: 5, fill: '#FFE45C' }, dialG);
  E('rect', { x: -56, y: 52, width: 112, height: 26, rx: 8, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 2 }, dialG);
  const swRead = T(dialG, 0, 70, '0:00 / 15:00', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left & Right summary pills beside stopwatch
  E('rect', { x: -326, y: -136, width: 230, height: 76, rx: 14, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 2.5 }, swG);
  T(swG, -211, -104, '10:00 UNINTERRUPTED', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(swG, -211, -78, 'Finish cleanly 9:30–10:00', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 96, y: -136, width: 230, height: 76, rx: 14, fill: 'rgba(167,139,250,0.15)', stroke: '#A78BFA', 'stroke-width': 2.5 }, swG);
  T(swG, 211, -104, '5:00 TEACHER Q&A', { size: 15.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(swG, 211, -78, 'Deepens Crit A & B live!', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Timeline segments (total 652px = 15 min: 43.47px/min, x from -326 to +326)
  // 0:45 = 32px | 2:30 = 109px | 1:45 = 76px | 2:30 = 109px | 1:45 = 76px | 0:45 = 32px | 5:00 = 218px (sum = 652!)
  const segs = [
    [-326, 32, '#6D28D9', 'In', '0:45'],
    [-294, 109, '#0284C7', 'W1 Ext', '2:30'],
    [-185, 76, '#0369A1', 'W1 Wh', '1:45'],
    [-109, 109, '#BE185D', 'W2 Ext', '2:30'],
    [0, 76, '#9D174D', 'W2 Wh', '1:45'],
    [76, 32, '#6D28D9', 'End', '0:45'],
    [108, 218, '#334155', 'Teacher Q&A', '5:00'],
  ];
  segs.forEach(([sx, sw, fill, lbl, dur]) => {
    E('rect', { x: sx + 1, y: 12, width: sw - 2, height: 64, rx: 8, fill, stroke: '#0F172A', 'stroke-width': 2 }, swG);
    T(swG, sx + sw / 2, 40, lbl, { size: sw < 40 ? 11.5 : 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(swG, sx + sw / 2, 62, dur, { size: 12, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  });
  // Animated timeline playhead
  const playhead = E('line', { x1: -326, y1: 2, x2: -326, y2: 86, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, swG);

  // Brackets below timeline
  E('line', { x1: -294, y1: 98, x2: -109, y2: 98, stroke: '#38BDF8', 'stroke-width': 3.5 }, swG);
  T(swG, -201, 122, 'Work 1: English (~4:15)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -109, y1: 98, x2: 76, y2: 98, stroke: '#F06A8A', 'stroke-width': 3.5 }, swG);
  T(swG, -16, 122, 'Work 2: Translated (~4:15)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  E('line', { x1: 108, y1: 98, x2: 326, y2: 98, stroke: '#A78BFA', 'stroke-width': 3.5 }, swG);
  T(swG, 217, 122, 'Open Discussion (5:00)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });

  T(swG, 0, 174, '0:45 + 4:15 + 4:15 + 0:45 = **10:00**  (+ 5:00 Q&A = **15:00 Total**)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 3. Double Balance Meter ('double')
  const dbG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, dbG);
  T(dbG, 0, -170, 'GUARD DOUBLE BALANCE (CRITERIA A, B & C)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Balance 1: 50/50 Work-to-Work
  T(dbG, -320, -122, '1. WORK-TO-WORK PARITY (~50% / ~50%)', { size: 17.5, weight: 800, fill: '#7DD3FC' });
  E('rect', { x: -320, y: -104, width: 640, height: 46, rx: 12, fill: 'rgba(255,255,255,0.08)' }, dbG);
  const bW1 = E('rect', { x: -320, y: -104, width: 0, height: 46, rx: 12, fill: '#0284C7' }, dbG);
  const bW2 = E('rect', { x: 0, y: -104, width: 0, height: 46, rx: 12, fill: '#BE185D' }, dbG);
  T(dbG, -160, -75, 'Work 1 English (~4:15)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dbG, 160, -75, 'Work 2 Translated (~4:15)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dbG, 0, -34, 'Stopwatch Rule: past **5:05** still inside Work 1? Cut Work 1 immediately!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // Balance 2: 60/40 Extract vs Whole Work (inside EACH work)
  T(dbG, -320, 22, '2. MICRO / MACRO PARITY INSIDE EACH WORK (~60% / ~40%)', { size: 17.5, weight: 800, fill: '#56D69B' });
  E('rect', { x: -320, y: 40, width: 640, height: 46, rx: 12, fill: 'rgba(255,255,255,0.08)' }, dbG);
  const bExt = E('rect', { x: -320, y: 40, width: 0, height: 46, rx: 12, fill: '#14B8A6' }, dbG);
  const bWh = E('rect', { x: 64, y: 40, width: 0, height: 46, rx: 12, fill: '#F59E0B' }, dbG);
  T(dbG, -128, 69, '≤40-Line Extract Close-Reading (~2:30)', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(dbG, 192, 69, 'Whole Work (~1:45)', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(dbG, 0, 122, 'Zoom out to structural arcs, contrasting earlier/later scenes & evolving motifs!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Student X vs Student Y ('studentxy')
  const xyG = iblitCompare(d.fg,
    { title: '✗  STUDENT X · ~23 / 40', col: '#FF6B6B',
      body: '• 45-line plot passages (>40 ceiling!)\n• **7 min** Work 1 / **2.5 min** Work 2\n• Barely mentions whole works\n• Collapses Crit A, B & C at once!' },
    { title: '✓  STUDENT Y · ~37 / 40', col: '#56D69B',
      body: '• Stylistically dense **36-line** extracts\n• **4:15 / 4:15** (2:30 Ext + 1:45 Whole)\n• Finishes cleanly at **9:50**\n• Lively 5-min Q&A boosts A & B!' },
    { w: 720 });

  // 5. Symmetrical 10-Bullet Blueprint ('outline')
  const outG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, outG);
  T(outG, 0, -162, 'SYMMETRICAL 10-BULLET IO OUTLINE BLUEPRINT', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(outG, 0, -124, '1  +  3  +  1  +  3  +  1  +  1  =  10 Bullets', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const bRows = [
    ['BULLET 1', '0:00–0:45 · Narrowed Global Issue + framing thesis', '#A78BFA', -74],
    ['BULLETS 2–4', '0:45–3:15 · Work 1 (English) Extract — 3 craft cues + line nos.', '#38BDF8', -20],
    ['BULLET 5', '3:15–5:00 · Work 1 Whole Work — 2–3 structural touchpoints', '#0284C7', 34],
    ['BULLETS 6–8', '5:00–7:30 · Work 2 (Translated) Extract — 3 craft/register cues', '#F06A8A', 88],
    ['BULLETS 9–10', '7:30–10:00 · W2 Whole Work (B9) + Closing Synthesis (B10)', '#22C55E', 142],
  ];
  const bRowEls = bRows.map(([tag, desc, col, yy]) => {
    const rg = G(outG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -21, width: 652, height: 42, rx: 10, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2 }, rg);
    E('rect', { x: -316, y: -15, width: 130, height: 30, rx: 7, fill: col }, rg);
    T(rg, -251, 5, tag, { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -172, 6, desc, { size: 14.8, weight: 700, fill: '#FFFFFF', font: FB });
    return rg;
  });

  // 6. IO ≠ Paper 2 Myth-Buster ('notp2')
  const npG = iblitCompare(d.fg,
    { title: '✗  FORCED PING-PONG', col: '#FF6B6B',
      body: '• Alternating Work 1 & Work 2 every single minute like Paper 2\n• Fractures micro close-reading depth\n• Muddies timing & Criterion C flow' },
    { title: '✓  BAND-5 IO STRUCTURE', col: '#56D69B',
      body: '• Clean symmetrical **Work 1 → Work 2**\n• Sharp conceptual framing in **Intro**, **Transition** & **Synthesis**\n• Scores Band 5 cleanly on Criterion C!' },
    { w: 720 });

  // 7. 5-Minute Teacher Q&A Bonus Round ('qa')
  const qaG = iblitCard(d.fg,
    '**THE 5-MINUTE TEACHER Q&A = LIVE MARK-BOOSTING ROUND!**\n• NOT an interrogation or trick ambush\n• Teachers ask **open probing questions** to help you unlock Criteria A & B points you ran out of time to cover\n• **Winning tactic:** Weave in a missed ending, contrasting motif, counter-reading, or Work 2 translation nuance live!',
    { w: 710, size: 20, tab: '5-MINUTE Q&A STRATEGY', tabCol: '#6D28D9', stroke: IBLIT.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('stopwatch') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('double') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 460, s: 0.96, mood: 'smug' } } })
    .shot(at('studentxy') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('outline') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('notp2') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('qa') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(mkG, at('marks') + 0.06, end('marks') + 0.15, 780, 385);
  d.pop(swG, at('stopwatch') + 0.06, end('stopwatch') + 0.15, 780, 388);
  d.pop(dbG, at('double') + 0.06, end('double') + 0.15, 780, 385);
  d.pop(xyG, at('studentxy') + 0.06, end('studentxy') + 0.15, 785, 385);
  d.pop(outG, at('outline') + 0.06, end('outline') + 0.15, 780, 385);
  d.pop(npG, at('notp2') + 0.06, end('notp2') + 0.15, 780, 385);
  d.pop(qaG, at('qa') + 0.06, S.D + 10, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('marks') && t <= end('marks') + 0.3) {
      critEls.forEach((cg, i) => op(cg, P(t, at('marks') + 0.18 + i * 0.85, 0.35, pop)));
    }
    if (t >= at('stopwatch') && t <= end('stopwatch') + 0.3) {
      const p = P(t, at('stopwatch') + 0.2, Math.max(2, end('stopwatch') - at('stopwatch') - 0.5), linear);
      const mins = Math.floor(p * 15), secs = Math.floor((p * 15 - mins) * 60);
      setText(swRead, `${mins}:${String(secs).padStart(2, '0')} / 15:00`);
      swArc.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      tr(swHand, 0, 0, 1, p * 360);
      const px = lerp(-326, 326, p);
      attr(playhead, 'x1', px); attr(playhead, 'x2', px);
    }
    if (t >= at('double') && t <= end('double') + 0.3) {
      const p1 = P(t, at('double') + 0.25, 0.9, easeOut);
      const p2 = P(t, mid('double', 0.45), 0.9, easeOut);
      attr(bW1, 'width', 320 * p1);
      attr(bW2, 'width', 320 * p1);
      attr(bExt, 'width', 384 * p2);
      attr(bWh, 'width', 256 * p2);
    }
    if (t >= at('outline') && t <= end('outline') + 0.3) {
      bRowEls.forEach((rg, i) => op(rg, P(t, at('outline') + 0.2 + i * 0.7, 0.35, pop)));
    }
  };
});
