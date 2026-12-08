/* Scene 4: 6.4 Pairing 1 Original English + 1 Translated Work, Extract Density & Non-Overlap.
   Covers Official IO Prompt verbatim + Mandatory Pairing, Clean ≤40-line & ≤10-bullet Compliance
   (Wisława Szymborska [Example text] poetry rule), Strict Non-Overlap Rule & SL vs HL Pool Math
   (SL 30% ≥7 works vs HL 20% ≥10 works; 13 − 2 − 1 = 10), SHOWPIECE Animated Extract Stylistic
   Density Scanner (38-line Exposition vs 34-line Silent Dinner Drama reminiscent of Lorca's
   The House of Bernarda Alba [Example text]), Extract Verdict, Translation Sensitivity Prism
   (Kafka's The Metamorphosis [Example text]: Ungeziefer), and Learner Portfolio Corkboard. */
scene('extracts', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('folio'); d.who('motif'); d.who('claire'); d.who('voice');

  // 1. Official IB IO Prompt + Mandatory Pairing ('prompt')
  const prG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, prG);
  T(prG, 0, -162, 'THE OFFICIAL IB INDIVIDUAL ORAL PROMPT', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -126, width: 648, height: 136, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: IBLIT.gold, 'stroke-width': 3 }, prG);
  T(prG, 0, -88, '"Examine the ways in which the **global issue** of your choice', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(prG, 0, -56, 'is presented through the **content and form** of **two of the**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });
  T(prG, 0, -24, '**works** that you have studied."', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });

  // Mandatory Pairing Boxes
  E('rect', { x: -324, y: 34, width: 296, height: 126, rx: 14, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 3 }, prG);
  T(prG, -176, 72, 'WORK 1', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(prG, -176, 104, 'Originally Written', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(prG, -176, 132, 'in English', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(prG, 0, 108, '+', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 28, y: 34, width: 296, height: 126, rx: 14, fill: 'rgba(240,106,138,0.15)', stroke: '#F06A8A', 'stroke-width': 3 }, prG);
  T(prG, 176, 72, 'WORK 2', { size: 18, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(prG, 176, 104, 'Studied Work', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(prG, 176, 132, 'in Translation', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. Clean Extracts & Outline Compliance + Poetry Rule ('rules')
  const rulG = iblitCard(d.fg,
    '**NON-NEGOTIABLE IO COMPLIANCE RULES:**\n• **Extracts:** Two completely **clean, unmarked** extracts of **≤ 40 lines each** (add line numbers for verbal signposting!)\n• **Outline:** Maximum **10 bullet points** (~15–25 word concise cues — NEVER scripted full paragraphs!)\n• **Collections (e.g. Wisława Szymborska [Example text]):** Extract = 1 complete ≤40-line poem; Whole work = 3–4 other studied poems by that author!',
    { w: 710, size: 19.5, tab: 'OFFICIAL IO LIMITS (SL & HL)', tabCol: '#0F766E', stroke: IBLIT.teal, boldFill: '#FFE45C' });

  // 3. Strict Non-Overlap Rule & SL vs HL Pool Audit ('nonoverlap')
  const ovG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, ovG);
  T(ovG, 0, -176, 'IRON NON-OVERLAP RULE & SL vs HL WORK POOLS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // SL Box
  E('rect', { x: -326, y: -140, width: 310, height: 162, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: IBLIT.teal, 'stroke-width': 3 }, ovG);
  T(ovG, -171, -104, 'SL · IO = 30% OF GRADE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(ovG, -171, -72, 'Minimum **7 works** studied', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ovG, -171, -44, '(including ≥2 in translation)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(ovG, -171, -10, '2 IO works ≠ Paper 2 works!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // HL Box
  E('rect', { x: 16, y: -140, width: 310, height: 162, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 3 }, ovG);
  T(ovG, 171, -104, 'HL · IO = 20% + HL ESSAY 20%', { size: 16.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(ovG, 171, -72, 'Minimum **10 works** studied', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ovG, 171, -44, '(including ≥3 in translation)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(ovG, 171, -10, 'IO (2) ∩ HL Essay (1) ∩ P2 (2) = ∅', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Worked HL Math Audit
  const mathBox = G(ovG);
  E('rect', { x: -326, y: 46, width: 652, height: 144, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, mathBox);
  T(mathBox, 0, 80, 'WORKED HL NON-OVERLAP AUDIT (13 STUDIED WORKS)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mathBox, 0, 122, '13 Total  −  2 (IO)  −  1 (HL Essay)  =  10 Works Left', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mathBox, 0, 160, 'Zero reuse allowed across Individual Oral, HL Essay [HL], and Paper 2!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. SHOWPIECE: Animated Extract Stylistic Density Scanner ('density' + 'density2')
  const denG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: IBLIT.accent, 'stroke-width': 4 }, denG);
  T(denG, 0, -190, 'EXTRACT STYLISTIC DENSITY SCANNER (CRITERION B)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(denG, 0, -158, 'GI: Domestic silence masking grief · cf. Lorca\'s The House of Bernarda Alba [Example text]', { size: 14.2, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Left: Extract 1 (38 lines — weak exposition)
  E('rect', { x: -328, y: -130, width: 312, height: 274, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 3 }, denG);
  T(denG, -172, -96, '✗  EXTRACT 1 · 38 LINES', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(denG, -172, -66, 'Plain Plot Exposition', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(denG, -172, -30, 'Two neighbours casually recap\nthe grandfather\'s past funeral\nin literal, flat dialogue.', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });
  E('rect', { x: -294, y: 62, width: 244, height: 54, rx: 10, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 2 }, denG);
  T(denG, -172, 86, 'CRIT B DENSITY: LOW', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(denG, -172, 106, 'Forces plot summary!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Right: Extract 2 (34 lines — high-density silent dinner)
  E('rect', { x: 16, y: -130, width: 312, height: 274, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, denG);
  T(denG, 172, -96, '✓  EXTRACT 2 · 34 LINES', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(denG, 172, -66, 'Silent Dinner Drama Cues', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cues = [
    ['PROXEMICS', 'Rigid seating distance', -34],
    ['AURAL CUE', 'Clinking cutlery in quiet', 8],
    ['SUBTEXT', 'Unanswered question', 50],
    ['LIGHTING', 'Abrupt visual shift', 92],
  ].map(([k, v, yy]) => {
    const cg = G(denG); tr(cg, 172, yy);
    E('rect', { x: -136, y: -16, width: 272, height: 34, rx: 8, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 1.8 }, cg);
    T(cg, -126, 6, k + ':', { size: 12.2, weight: 800, fill: '#FFE45C' });
    T(cg, -24, 6, v, { size: 12.2, weight: 700, fill: '#FFFFFF', font: FB });
    return cg;
  });

  // Animated scanner beam sweeping across Extract 2
  const scanBar = E('rect', { x: 24, y: -56, width: 296, height: 10, rx: 5, fill: '#56D69B', opacity: 0.7 }, denG);
  T(denG, 0, 184, 'Both are ≤40 lines — Extract 2 fuels **Band-5 Criterion B** & zooms out to the whole work!', { size: 15.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 5. Translation Sensitivity Prism: Kafka's Ungeziefer ('translate')
  const trG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, trG);
  T(trG, 0, -170, 'TRANSLATION SENSITIVITY LENS (WORK 2)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trG, 0, -138, 'Franz Kafka\'s The Metamorphosis [Example text — not a set text]', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Source German pill on left
  E('rect', { x: -322, y: -54, width: 196, height: 108, rx: 16, fill: 'rgba(167,139,250,0.2)', stroke: '#A78BFA', 'stroke-width': 3 }, trG);
  T(trG, -224, -12, 'SOURCE TERM', { size: 14, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(trG, -224, 24, 'Ungeziefer', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Three refracted translation renderings on right
  const trArrs = [
    arrow(trG, -122, -22, 18, -82, { color: '#F06A8A', width: 4, head: 11 }),
    arrow(trG, -122, 0, 18, 0, { color: '#38BDF8', width: 4, head: 11 }),
    arrow(trG, -122, 22, 18, 82, { color: '#56D69B', width: 4, head: 11 }),
  ];
  const trBoxes = [
    ["'monstrous vermin'", 'Moral / ritual repulsion', '#F06A8A', -82],
    ["'gigantic insect'", 'Clinical biological scale', '#38BDF8', 0],
    ["'monstrous cockroach'", 'Domestic urban disgust', '#56D69B', 82],
  ].map(([render, note, col, cy]) => {
    const bg = G(trG); tr(bg, 174, cy);
    E('rect', { x: -150, y: -32, width: 300, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, bg);
    T(bg, 0, -4, render, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, 20, note, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return bg;
  });
  T(trG, 0, 168, 'Never treat Work 2 as transparent English — analyse **diction, idiom & register**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 6. Learner Portfolio Corkboard ('portfolio')
  const pfG = iblitCard(d.fg,
    '**YOUR LEARNER PORTFOLIO AS AN INVESTIGATIVE CORKBOARD:**\n• Tag EVERY studied work with **1–2 Central Concepts** and **1–2 Fields (F1–F5)** across DP1–DP2\n• Save high-density **≤40-line** craft extracts as you study each book\n• Lock clean, **non-overlapping** choices for **IO**, **HL Essay [HL]**, and **Paper 2** early!',
    { w: 710, size: 20, tab: 'DP1–DP2 PORTFOLIO HABIT', tabCol: '#0F766E', stroke: IBLIT.teal, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('rules') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('nonoverlap') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('density') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('density2') - 0.05, { set: 'stage', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('translate') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('portfolio') - 0.05, { set: 'room', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(prG, at('prompt') + 0.06, end('prompt') + 0.15, 780, 385);
  d.pop(rulG, at('rules') + 0.06, end('rules') + 0.15, 780, 385);
  d.pop(ovG, at('nonoverlap') + 0.06, end('nonoverlap') + 0.15, 780, 385);
  d.pop(denG, at('density') + 0.06, end('density2') + 0.15, 780, 388);
  d.pop(trG, at('translate') + 0.06, end('translate') + 0.15, 785, 385);
  d.pop(pfG, at('portfolio') + 0.06, S.D + 10, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('nonoverlap') && t <= end('nonoverlap') + 0.3) {
      op(mathBox, P(t, mid('nonoverlap', 0.45), 0.4, pop));
    }
    if (t >= at('density') - 0.05 && t <= end('density2') + 0.3) {
      const scanP = wave(t - at('density'), 2.8);
      attr(scanBar, 'y', lerp(-52, 108, S.reduce ? 0.5 : scanP));
      cues.forEach((cg, i) => op(cg, P(t, mid('density', 0.35) + i * 0.75, 0.35, pop)));
    }
    if (t >= at('translate') && t <= end('translate') + 0.3) {
      trArrs.forEach((ar, i) => ar.set(P(t, at('translate') + 0.8 + i * 0.65, 0.4, easeOut)));
      trBoxes.forEach((bg, i) => op(bg, P(t, at('translate') + 1.0 + i * 0.65, 0.35, pop)));
    }
  };
});
