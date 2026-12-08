/* Scene 5: 1.5 IB Learner Portfolio & The Iron Non-Overlap Work Rule.
   Covers mandatory Learner Portfolio across DP1-DP2 (commonplace book heritage),
   Official May 2026 SL vs HL Minimum Work Counts, 3 Assessment Buckets (IO, HL Essay [HL ONLY], Paper 2),
   SHOWPIECE animated Iron Non-Overlap Audit on Claire's 13-work HL breach (W2 illegal -> 13-3=10, SL 7-2=5),
   4 Portfolio Entries (40 . G . C . Q), and 5 Fields of Inquiry + 7 Central Concepts + Conceptual Friction Note. */
scene('portfolio', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('folio'); d.who('dr_rao'); d.who('claire'); d.who('motif');

  // 1. Learner Portfolio Hub ('purpose')
  const purG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, purG);
  T(purG, 0, -168, 'THE IB LEARNER PORTFOLIO (DP1–DP2)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(purG, 0, -136, 'Ungraded by the IBO, yet MANDATORY — ancestor: Renaissance commonplace books', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Hub top
  E('rect', { x: -240, y: -112, width: 480, height: 74, rx: 14, fill: 'rgba(240,106,138,0.18)', stroke: IBLIT.accent, 'stroke-width': 3 }, purG);
  T(purG, 0, -78, 'LIVING CROSS-TEXT RESEARCH ENGINE', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(purG, 0, -52, 'Extract Vault · Global Issues · Concept Matrix · Micro-Quotes', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const pArrs = [
    arrow(purG, -120, -36, -216, 26, { color: '#14B8A6', width: 4, head: 12 }),
    arrow(purG, 0, -36, 0, 26, { color: '#A78BFA', width: 4, head: 12 }),
    arrow(purG, 120, -36, 216, 26, { color: '#F5B731', width: 4, head: 12 }),
  ];

  const pNodes = [
    ['INDIVIDUAL ORAL', 'Unmarked ≤40-line\nextracts + 10 bullets', '#14B8A6', -216],
    ['HL ESSAY [HL]', 'Original line of\ninquiry (1 work)', '#A78BFA', 0],
    ['PAPER 2', 'Closed-book micro-\nquotes & form arcs', '#F5B731', 216],
  ].map(([h, b, col, cx]) => {
    const ng = G(purG); tr(ng, cx, 102);
    E('rect', { x: -102, y: -64, width: 204, height: 128, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, -28, h, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 8, b, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });
    return ng;
  });

  // 2. Official SL vs HL Minimum Work Counts (from May 2026) ('counts')
  const cntG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, cntG);
  T(cntG, 0, -174, 'MINIMUM STUDIED WORKS (FROM MAY 2026)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // SL Column
  E('rect', { x: -326, y: -138, width: 312, height: 296, rx: 16, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 3 }, cntG);
  T(cntG, -170, -100, 'STANDARD LEVEL (SL)', { size: 20, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(cntG, -170, -50, '7 WORKS', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cntG, -170, -14, 'At least 5 from PRL:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(cntG, -170, 22, '• ≥ 2 Works in Translation', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(cntG, -170, 52, '• ≥ 3 Works in English', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(cntG, -170, 82, '• + 2 Free-Choice Works', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(cntG, -170, 128, 'Commits 4 distinct exam works', { size: 15, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // HL Column
  E('rect', { x: 14, y: -138, width: 312, height: 296, rx: 16, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 3 }, cntG);
  T(cntG, 170, -100, 'HIGHER LEVEL (HL)', { size: 20, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(cntG, 170, -50, '10 WORKS', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cntG, 170, -14, 'At least 7 from PRL:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(cntG, 170, 22, '• ≥ 3 Works in Translation', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(cntG, 170, 52, '• ≥ 4 Works in English', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(cntG, 170, 82, '• + 3 Free-Choice Works', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(cntG, 170, 128, 'Commits 5 distinct exam works', { size: 15, weight: 800, anchor: 'middle', fill: '#DDD6FE', font: FB });

  T(cntG, 0, 192, 'PRL = IB Prescribed Reading List  (Non-prescriptive school choice)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Three Assessment Buckets ('buckets')
  const bukG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, bukG);
  T(bukG, 0, -180, 'THREE ASSESSMENT BUCKETS (SL vs HL)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bRows = [
    ['INDIVIDUAL ORAL (IA)', 'SL 30% · HL 20%', '2 Works (1 Eng + 1 Trans) · 15 min (10 talk + 5 Q&A)\nUnmarked extracts ≤40 lines · Outline ≤10 bullets', '#14B8A6', -106],
    ['HL ESSAY [HL ONLY]', 'HL 20% (Ext.)', '1 Distinct Work (Eng OR Trans) · 1,200–1,500 words\n20 marks (A5/B5/C5/D5) · No credit past 1,500 words!', '#A78BFA', 14],
    ['PAPER 2 COMPARATIVE', 'SL 35% · HL 25%', '2 Other Works (Prep 3–4) · 1h 45m · 25 marks\nClosed-book comparative essay (4 unseen prompts)', '#F5B731', 134],
  ].map(([h, wt, desc, col, yy]) => {
    const rg = G(bukG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -50, width: 652, height: 100, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -306, -16, h, { size: 17.5, weight: 800, fill: col });
    E('rect', { x: 154, y: -38, width: 156, height: 32, rx: 8, fill: col }, rg);
    T(rg, 232, -16, wt, { size: 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -306, 14, desc, { size: 15, weight: 700, fill: '#F8FAFC', font: FB, lh: 22 });
    return rg;
  });

  // 4 & 5. Showpiece: Animated Iron Non-Overlap Audit ('nonoverlap' & 'audit')
  const ovlG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, ovlG);
  T(ovlG, 0, -180, 'THE IRON NON-OVERLAP WORK RULE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ovlG, 0, -148, 'IO (2)  ∩  HL Essay [HL] (1)  ∩  Paper 2 (2)  =  ∅   (ZERO SHARED WORKS!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Three bucket audit boxes for Claire's 13-work HL map
  E('rect', { x: -324, y: -118, width: 206, height: 164, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 3 }, ovlG);
  T(ovlG, -221, -86, 'IO (2 WORKS)', { size: 17, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  const w2A = chip(ovlG, 'W2 (Trans. Play)', { size: 15, w: 176, h: 36, fill: '#0F766E', stroke: '#5EEAD4', sw: 2, color: '#FFFFFF' });
  tr(w2A, -221, -38);
  const w7A = chip(ovlG, 'W7 (Eng. Novel)', { size: 15, w: 176, h: 36, fill: '#0F766E', stroke: '#5EEAD4', sw: 2, color: '#FFFFFF' });
  tr(w7A, -221, 10);

  E('rect', { x: -103, y: -118, width: 206, height: 164, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 3 }, ovlG);
  T(ovlG, 0, -86, 'HL ESSAY (1 WORK)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  const w9A = chip(ovlG, 'W9 (Eng. Poetry)', { size: 15, w: 176, h: 36, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2, color: '#FFFFFF' });
  tr(w9A, 0, -14);
  T(ovlG, 0, 32, '✓ Distinct from IO', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 118, y: -118, width: 206, height: 164, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 3 }, ovlG);
  T(ovlG, 221, -86, 'PAPER 2 RESERVE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const w2Bad = chip(ovlG, 'W2  ✗ BREACH!', { size: 15, w: 176, h: 36, fill: '#991B1B', stroke: '#FF6B6B', sw: 3, color: '#FFE45C' });
  tr(w2Bad, 221, -42);
  T(ovlG, 221, 2, 'W4 (Trans.) · W11 (Eng.)', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ovlG, 221, 28, 'Replace W2 from pool!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Animated collision arc from W2(IO) to W2(Paper 2)
  const breachLine = E('path', { d: 'M-133,-42 Q44,-142 133,-42', fill: 'none', stroke: '#EF4444', 'stroke-width': 4.5, 'stroke-dasharray': '8 5' }, ovlG);

  // Math summary box beneath
  const mathBox = G(ovlG);
  E('rect', { x: -324, y: 68, width: 648, height: 122, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, mathBox);
  T(mathBox, 0, 102, '**HL AUDIT (13 works):** 3 locked (W2, W7, W9) → **13 − 3 = 10 eligible works**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mathBox, 0, 136, '**SL CHECK (7 min works):** 2 locked for IO → **7 − 2 = 5 eligible works**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(mathBox, 0, 168, 'Best practice: reserve 3–4 non-overlapping works for Paper 2 prompt flexibility!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. Four Portfolio Entries: 40 . G . C . Q ('entries')
  const entG = iblitSteps(d.fg, 'FOUR PORTFOLIO ENTRIES PER WORK (40 · G · C · Q)', [
    ['40 · EXTRACTS', '**≤40-line Vault** (4+ craft moves)'],
    ['G · GLOBAL', '**Global Issue** + ≥2 of **5 Fields**'],
    ['C · CONCEPTS', '**7 Central Concepts** contrast pair'],
    ['Q · QUOTES', '**8–10 micro-quotes** (3–8w) · Paper 2'],
  ], { w: 720, stroke: IBLIT.gold });

  // 7. 5 Fields of Inquiry + 7 Central Concepts + Conceptual Friction Note ('habit')
  const habG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, habG);
  T(habG, 0, -182, '5 FIELDS OF INQUIRY · 7 CENTRAL CONCEPTS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 5 Fields box
  E('rect', { x: -324, y: -148, width: 312, height: 228, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, habG);
  T(habG, -168, -118, '5 IB FIELDS OF INQUIRY', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(habG, -304, -84, '1. Culture, identity & community', { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
  T(habG, -304, -52, '2. Beliefs, values & education', { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
  T(habG, -304, -20, '3. Politics, power & justice', { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
  T(habG, -304, 12, '4. Art, creativity & imagination', { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
  T(habG, -304, 44, '5. Science, tech & environment', { size: 15, weight: 700, fill: '#FFFFFF', font: FB });

  // 7 Concepts box
  E('rect', { x: 12, y: -148, width: 312, height: 228, rx: 14, fill: 'rgba(240,106,138,0.12)', stroke: '#F06A8A', 'stroke-width': 2.5 }, habG);
  T(habG, 168, -118, '7 CENTRAL CONCEPTS', { size: 17, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const c7 = ['Identity', 'Culture', 'Creativity', 'Communication', 'Perspective', 'Transformation', 'Representation'];
  c7.forEach((w, i) => {
    const col = i < 4 ? 32 : 178, row = (i < 4 ? i : i - 4);
    T(habG, col, -80 + row * 38, '• ' + w, { size: 15.5, weight: 800, fill: '#FFFFFF', font: FB });
  });

  // Conceptual Friction Note strip at bottom
  E('rect', { x: -324, y: 100, width: 648, height: 92, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, habG);
  T(habG, 0, 134, 'SEMINAR HABIT: 4-SENTENCE CONCEPTUAL FRICTION NOTE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(habG, 0, 166, 'Compare how two works treat one concept differently → instant Paper 2 paragraph!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { conf: 'folio', cast: { folio: { x: 245, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('counts') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('buckets') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('nonoverlap') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('audit') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'shock', sweat: 0.7 } } })
    .shot(at('entries') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('habit') - 0.05, { set: 'room', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(purG, at('purpose') + 0.06, end('purpose') + 0.2, 785, 380);
  d.pop(cntG, at('counts') + 0.06, end('counts') + 0.2, 780, 385);
  d.pop(bukG, at('buckets') + 0.06, end('buckets') + 0.2, 780, 385);
  d.pop(ovlG, at('nonoverlap') + 0.06, end('audit') + 0.2, 780, 385);
  d.pop(entG, at('entries') + 0.06, end('entries') + 0.2, 780, 385);
  d.pop(habG, at('habit') + 0.06, end('habit') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('purpose') && t <= end('purpose') + 0.3) {
      pArrs.forEach((a, i) => a.set(P(t, at('purpose') + 0.4 + i * 0.35, 0.45, easeOut)));
      pNodes.forEach((n, i) => op(n, P(t, at('purpose') + 0.65 + i * 0.35, 0.4, pop)));
    }
    if (t >= at('buckets') && t <= end('buckets') + 0.3) {
      bRows.forEach((rg, i) => op(rg, P(t, at('buckets') + 0.2 + i * 1.4, 0.4, pop)));
    }
    if (t >= at('nonoverlap') && t <= end('audit') + 0.3) {
      const inAudit = t >= at('audit') - 0.05;
      op(breachLine, inAudit ? 0.45 + 0.55 * wave(t, 0.7) : 0.3);
      op(mathBox, inAudit ? P(t, mid('audit', 0.35), 0.45, pop) : 0.25);
    }
    if (t >= at('entries') && t <= end('entries') + 0.3) {
      entG.step(1 + 3.5 * P(t, at('entries') + 0.25, end('entries') - at('entries') - 0.7, linear));
    }
  };
});
