/* Scene 5: 8.5 Word Budget, Rubric & 3-Pass Redraft [HL ONLY].
   Covers 1,500-Word Examiner Stop-Reading Cliff (1,690w -> 190w unread!),
   Included vs Excluded Word Accounting (1,560 - 115 = 1,445 counted words),
   SHOWPIECE Animated ~1,400-Word Budget Blueprint Bar (150w + 1,100w [78%] + 150w),
   Worked Example: Surgical Trim 1,620w -> 1,400w, 20-Mark Rubric Band 3 vs Band 5 (A5/B5/C5/D5),
   Worked Example: Kafka's The Metamorphosis Band 5 Upgrade, and A-V-W Protocol + 1-Draft Teacher Rule. */
scene('budget', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('folio'); d.who('motif'); d.who('claire'); d.who('voice');

  // 1. 1,500-Word Stop-Reading Cliff ('wall')
  const wlG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: '#EF4444', 'stroke-width': 4 }, wlG);
  T(wlG, 0, -166, 'THE 1,500-WORD EXAMINER STOP-READING WALL [HL]', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // 1,690-word bar sliced at 1,500
  E('rect', { x: -324, y: -112, width: 520, height: 76, rx: 10, fill: '#1E3A8A', stroke: '#38BDF8', 'stroke-width': 2.5 }, wlG);
  T(wlG, -64, -78, 'WORDS 1 – 1,500 (GRADED)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(wlG, -64, -52, 'Intro + Body Movements', { size: 14, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const deadBox = G(wlG);
  E('rect', { x: 204, y: -112, width: 120, height: 76, rx: 10, fill: 'rgba(239,68,68,0.25)', stroke: '#EF4444', 'stroke-width': 2.5, 'stroke-dasharray': '5 3' }, deadBox);
  T(deadBox, 264, -78, 'UNREAD!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(deadBox, 264, -54, '190 words', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Red vertical wall line at x=200
  E('line', { x1: 200, y1: -132, x2: 200, y2: -14, stroke: '#EF4444', 'stroke-width': 6 }, wlG);
  T(wlG, 200, 10, '1,500w HARD WALL', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  E('rect', { x: -324, y: 38, width: 648, height: 136, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, wlG);
  T(wlG, 0, 74, 'Submit **1,690 words** → Examiner **STOPS READING at 1,500**!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(wlG, 0, 108, 'Your culminating synthesis & conclusion vanish completely —', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(wlG, 0, 138, 'damaging **Criterion C** and robbing **Criteria A & B** simultaneously!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FF6B6B', font: FB });

  // 2. Included vs Excluded Word Accounting ('count')
  const cnG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, cnG);
  T(cnG, 0, -172, 'OFFICIAL IB WORD-COUNT ACCOUNTING RULES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -140, width: 310, height: 154, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.5 }, cnG);
  T(cnG, -169, -110, '✓  INCLUDED IN COUNT', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cnG, -169, -76, '• Introduction & Conclusion', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cnG, -169, -48, '• All body paragraphs', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cnG, -169, -16, '• ALL EMBEDDED QUOTES!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 14, y: -140, width: 310, height: 154, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cnG);
  T(cnG, 169, -110, '⊘  EXCLUDED FROM COUNT', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(cnG, 169, -76, '• Essay title', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cnG, 169, -48, '• In-text citations (Shelley 114)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cnG, 169, -16, '• Works Cited / Bibliography', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Worked calculation strip
  E('rect', { x: -324, y: 38, width: 648, height: 144, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#FFE45C', 'stroke-width': 2.5 }, cnG);
  T(cnG, 0, 72, 'WORKED WORD-COUNT CHECK:', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cnG, 0, 106, '1,560 file words − (18 title + 22 citations + 75 Works Cited)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(cnG, 0, 140, '1,560 − 115 = **1,445 COUNTED WORDS** (Sweet Spot: **1,350–1,480w**!)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 3. SHOWPIECE: Animated ~1,400-Word Budget Blueprint ('split')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: IBLIT.gold, 'stroke-width': 4 }, spG);
  T(spG, 0, -184, 'BAND 5 WORD-BUDGET BLUEPRINT (~1,400 WORDS)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, 0, -154, 'Target Sweet Spot: 1,350–1,480w  ·  Safe margin under 1,500w cliff!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Track width = 648px representing 1,650w -> 1,500w is at +265 (589px from -324)
  E('rect', { x: -324, y: -112, width: 648, height: 68, rx: 10, fill: 'rgba(255,255,255,0.08)' }, spG);
  const segs = [
    [-324, 59, 'Intro', '~150w', '#475569'],
    [-263, 110, 'Move 1', '~280w', '#BE185D'],
    [-151, 110, 'Move 2', '~280w', '#E11D48'],
    [-39, 110, 'Move 3', '~280w', '#BE185D'],
    [73, 102, 'Move 4', '~260w', '#9F1239'],
    [177, 59, 'Concl.', '~150w', '#059669'],
  ];
  const segEls = segs.map(([x0, w, lbl, sub, col]) => {
    const sg = G(spG);
    const rc = E('rect', { x: x0, y: -112, width: 0, height: 68, rx: 6, fill: col }, sg);
    const t1 = T(sg, x0 + w / 2, -84, lbl, { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    const t2 = T(sg, x0 + w / 2, -62, sub, { size: 12, weight: 700, anchor: 'middle', fill: '#FFE4E6', font: FB });
    return { rc, t1, t2, w };
  });

  // 1,500w hard wall marker at x = 264
  E('rect', { x: 266, y: -112, width: 58, height: 68, rx: 6, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-dasharray': '4 3' }, spG);
  T(spG, 295, -84, 'STOP', { size: 13, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(spG, 295, -64, '1,500+', { size: 12, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  E('line', { x1: 265, y1: -124, x2: 265, y2: -28, stroke: '#EF4444', 'stroke-width': 4 }, spG);

  // Breakdown callouts
  const bCards = [
    ['INTRO (~11%)', '~150w · Hook tension + thesis (no "Since the dawn of time...")', '#94A3B8', 8],
    ['BODY (~78%)', '~1,100w · 3–4 progressive movements (open → turn → counter → end)', '#F06A8A', 76],
    ['CONCL. (~11%)', '~150w · Reflective synthesis (never copy topic sentences!)', '#22C55E', 144],
  ];
  bCards.forEach(([tag, desc, col, yy]) => {
    E('rect', { x: -324, y: yy - 24, width: 648, height: 52, rx: 11, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.2 }, spG);
    E('rect', { x: -310, y: yy - 15, width: 138, height: 32, rx: 7, fill: col }, spG);
    T(spG, -241, yy + 6, tag, { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(spG, -158, yy + 6, desc, { size: 13.8, weight: 700, fill: '#FFFFFF', font: FB });
  });

  // 4. Worked Example: Surgical Trim 1,620w -> 1,400w ('trim')
  const tmG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, tmG);
  T(tmG, 0, -172, 'SURGICAL CUT PLAN: 1,620 WORDS → 1,400 WORDS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tSteps = [
    ['START', '1,620w', '245w Intro + 165w Plot Para + 1,020w Body + 190w Concl.', '#EF4444', -108],
    ['CUT 1', '1,455w', 'Delete standalone 165w plot-summary paragraph (−165w)', '#F5B731', -38],
    ['CUT 2', '1,370w', 'Tighten bloated biographical Intro (−85w → 160w)', '#38BDF8', 32],
    ['POLISH', '1,400w', 'Trim Concl. (−35w) + Reinvest +65w in M3 counter-view!', '#22C55E', 102],
  ];
  const tmEls = tSteps.map(([tag, tot, desc, col, yy]) => {
    const rg = G(tmG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -27, width: 652, height: 54, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, rg);
    E('rect', { x: -312, y: -17, width: 82, height: 34, rx: 8, fill: col }, rg);
    T(rg, -271, 5, tag, { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -216, 6, desc, { size: 13.5, weight: 700, fill: '#FFFFFF', font: FB });
    T(rg, 310, 6, tot, { size: 17, weight: 800, anchor: 'end', fill: col === '#EF4444' ? '#FCA5A5' : col });
    return rg;
  });
  T(tmG, 0, 174, 'Result: **−220 net words** AND higher analytical density across Criteria B, C & D!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 5. 20-Mark Rubric: Band 3 vs Band 5 ('rubric')
  const rbG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, rbG);
  T(rbG, 0, -172, '20-MARK RUBRIC: BAND 3 VS BAND 5 (A5 · B5 · C5 · D5)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rRows = [
    ['CRIT A (5)', 'Literal + plot summary', 'Perceptive whole-work ambiguity', '#38BDF8', -106],
    ['CRIT B (5)', 'Technique-spotting', 'Insightful evaluation of craft', '#F06A8A', -34],
    ['CRIT C (5)', 'Mechanical / repetitive', 'Cohesive progressive arc ≤1,500w', '#F5B731', 38],
    ['CRIT D (5)', 'Repetitive "shows / uses"', 'Concise scholarly prose & MLA', '#A78BFA', 110],
  ];
  const rbEls = rRows.map(([tag, b3, b5, col, yy]) => {
    const rg = G(rbG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -28, width: 652, height: 56, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, rg);
    E('rect', { x: -312, y: -18, width: 104, height: 36, rx: 8, fill: col }, rg);
    T(rg, -260, 5, tag, { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -194, 5, '✗ ' + b3, { size: 13.5, weight: 700, fill: '#FCA5A5', font: FB });
    T(rg, 28, 5, '→  ✓ ' + b5, { size: 13.5, weight: 800, fill: '#56D69B', font: FB });
    return rg;
  });
  T(rbG, 0, 178, 'All 4 criteria carry equal weight: **5 + 5 + 5 + 5 = 20 Marks (20% HL)**', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 6. Worked Example: Kafka The Metamorphosis ('kafka')
  const kfG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, kfG);
  T(kfG, 0, -172, "BAND 3 → BAND 5: KAFKA'S THE METAMORPHOSIS [EXAMPLE]", { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -140, width: 648, height: 104, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, kfG);
  T(kfG, -304, -112, '✗  BAND 3 (WEAK VERBS + PLOT SUMMARY):', { size: 14, weight: 800, fill: '#FCA5A5' });
  const kBad = iblitWrap('"Kafka uses dark imagery and short sentences to show that Gregor\'s family does not care about him anymore. For example, his father throws apples at him..."', 14.5, 610, FB, 700);
  kBad.forEach((l, i) => T(kfG, -304, -84 + i * 21, l, { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB }));

  E('rect', { x: -324, y: -20, width: 648, height: 156, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.5 }, kfG);
  T(kfG, -304, 8, '✓  BAND 5 (PRECISION VERBS + EMBEDDED MICRO-CRAFT):', { size: 14, weight: 800, fill: '#56D69B' });
  const kGood = iblitWrap('"By weaponising an ordinary domestic \'apple\' that lodges and festers in Gregor\'s back, Kafka literalises bourgeois resentment as permanent bodily corruption; the narrator\'s eerily clinical detachment strips away tragic pathos..."', 15, 610, FB, 700);
  kGood.forEach((l, i) => T(kfG, -304, 36 + i * 22, l, { size: 15, weight: 700, fill: '#FFE45C', font: FB }));

  T(kfG, 0, 174, 'Not a set text — Notice: **weaponising · literalises · clinical detachment**!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // 7. A-V-W 3-Pass Protocol & Teacher Feedback Rule ('avw')
  const avG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#22C55E', 'stroke-width': 4 }, avG);
  T(avG, 0, -172, 'A-V-W 3-PASS REDRAFTING & TEACHER FEEDBACK RULE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const passes = [
    ['PASS 1 · A', 'Architecture Audit', 'Read thesis + topic sentences only: progressive argument arc?', '#38BDF8', -108],
    ['PASS 2 · V', 'Surgical Verb Upgrade', 'Swap shows/uses → destabilises, fractures, ironises, undercuts', '#F06A8A', -34],
    ['PASS 3 · W', 'Word Wall & Citations', 'Cut filler ("in order to" → "to") · verify 1,350–1,480w · MLA', '#56D69B', 40],
  ];
  const psEls = passes.map(([tag, hd, desc, col, yy]) => {
    const pg = G(avG); tr(pg, 0, yy);
    E('rect', { x: -326, y: -30, width: 652, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, pg);
    E('rect', { x: -314, y: -18, width: 110, height: 36, rx: 8, fill: col }, pg);
    T(pg, -259, 5, tag, { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(pg, -188, -5, hd, { size: 16, weight: 800, fill: '#FFFFFF' });
    T(pg, -188, 17, desc, { size: 13.5, weight: 700, fill: '#CBD5E1', font: FB });
    return pg;
  });

  E('rect', { x: -326, y: 102, width: 652, height: 76, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, avG);
  T(avG, 0, 132, 'IB TEACHER FEEDBACK RULE: **ONE COMPLETE DRAFT ONLY!**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });
  T(avG, 0, 160, 'General, holistic guidance only — ZERO teacher line-editing or rewriting!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('count') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('split') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('trim') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rubric') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('kafka') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('avw') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.shake(at('wall') + 0.25, 7);

  d.pop(wlG, at('wall') + 0.06, end('wall') + 0.15, 780, 385);
  d.pop(cnG, at('count') + 0.06, end('count') + 0.15, 780, 385);
  d.pop(spG, at('split') + 0.06, end('split') + 0.15, 780, 388);
  d.pop(tmG, at('trim') + 0.06, end('trim') + 0.15, 780, 385);
  d.pop(rbG, at('rubric') + 0.06, end('rubric') + 0.15, 780, 385);
  d.pop(kfG, at('kafka') + 0.06, end('kafka') + 0.15, 785, 385);
  d.pop(avG, at('avw') + 0.06, S.D + 10, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('wall') && t <= end('wall') + 0.3) {
      op(deadBox, 0.35 + 0.65 * Math.abs(Math.sin((t - at('wall')) * 4)));
    }
    if (t >= at('split') && t <= end('split') + 0.3) {
      segEls.forEach(({ rc, t1, t2, w }, i) => {
        const p = P(t, at('split') + 0.15 + i * 0.48, 0.45, easeOut);
        attr(rc, 'width', Math.max(0, w * p));
        op(t1, p > 0.5 ? 1 : 0);
        op(t2, p > 0.5 ? 1 : 0);
      });
    }
    if (t >= at('trim') && t <= end('trim') + 0.3) {
      tmEls.forEach((rg, i) => op(rg, P(t, at('trim') + 0.15 + i * 1.15, 0.38, pop)));
    }
    if (t >= at('rubric') && t <= end('rubric') + 0.3) {
      rbEls.forEach((rg, i) => op(rg, P(t, at('rubric') + 0.15 + i * 0.85, 0.38, pop)));
    }
    if (t >= at('avw') && t <= S.D + 2) {
      psEls.forEach((pg, i) => op(pg, P(t, at('avw') + 0.15 + i * 0.95, 0.38, pop)));
    }
  };
});
