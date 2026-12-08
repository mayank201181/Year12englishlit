/* Scene 5: 3.5 Integrated Paper 2 Architecture.
   Covers Paper 2 SL 35% / HL 25%, 1h 45m (15+80+10 min), 25 marks (May 2026: A5/B1 5/B2 5/C5/D5);
   Weak Block-by-Block Silos vs Strong Integrated Point-by-Point Weave Diagram; Band 2 -> Band 5
   Divergence Within Similarity W-W-W Thesis upgrade; C-A-P-B-S 5-stage animated pipeline;
   Precision Comparative Connectives Toolkit (with semicolon 'conversely' grammar rule);
   50/50 Equilibrium Animated Balance Audit (93%/7% weather fix); Closed-Book Micro-Quote Kit. */
scene('synthesis', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('folio'); d.who('dr_rao'); d.who('motif'); d.who('claire'); d.who('voice');

  // 1. Paper 2 Exam Blueprint (SL vs HL) ('blueprint')
  const bpG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, bpG);
  T(bpG, 0, -174, 'IB PAPER 2 · COMPARATIVE ESSAY BLUEPRINT', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bpG, 0, -142, 'Closed-Book Comparative Essay on 2 Studied Works (Same or Different Forms)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // SL vs HL cards
  E('rect', { x: -324, y: -116, width: 306, height: 76, rx: 13, fill: 'rgba(20,184,166,0.16)', stroke: IBLIT.teal, 'stroke-width': 2.8 }, bpG);
  T(bpG, -171, -82, 'SL WEIGHTING: 35%', { size: 19, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(bpG, -171, -54, '1 hour 45 minutes (105 min)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 18, y: -116, width: 306, height: 76, rx: 13, fill: 'rgba(167,139,250,0.16)', stroke: IBLIT.violet, 'stroke-width': 2.8 }, bpG);
  T(bpG, 171, -82, 'HL WEIGHTING: 25%', { size: 19, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(bpG, 171, -54, '1 hour 45 minutes (105 min)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 105-min workflow bar
  E('rect', { x: -324, y: -18, width: 648, height: 84, rx: 13, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, bpG);
  T(bpG, 0, 8, '105-MINUTE EXAM WORKFLOW', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tSegs = [
    [-306, 134, '15m Matrix Plan', '#38BDF8'],
    [-164, 344, '80m Integrated Writing (50/50)', '#22C55E'],
    [188, 118, '10m Proof', '#F5B731'],
  ].map(([x, w, lbl, col]) => {
    const sg = G(bpG);
    E('rect', { x, y: 20, width: w, height: 34, rx: 8, fill: col }, sg);
    T(sg, x + w / 2, 43, lbl, { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return sg;
  });

  // May 2026 25-mark rubric bar
  E('rect', { x: -324, y: 88, width: 648, height: 96, rx: 14, fill: 'rgba(240,106,138,0.12)', stroke: IBLIT.accent, 'stroke-width': 2.5 }, bpG);
  T(bpG, 0, 116, '25 MARKS TOTAL (FROM MAY 2026 ASSESSMENT)', { size: 16, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  const crits = ['A: 5', 'B1: 5', 'B2: 5', 'C: 5', 'D: 5'];
  crits.forEach((c, i) => {
    const cx = -240 + i * 120;
    E('rect', { x: cx - 48, y: 130, width: 96, height: 38, rx: 9, fill: 'rgba(15,23,42,0.9)', stroke: '#FFE45C', 'stroke-width': 2 }, bpG);
    T(bpG, cx, 155, c, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });

  // 2. SHOWPIECE 1: Weak Block-by-Block Silos vs Integrated Point-by-Point Weave ('weave')
  const wvG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, wvG);
  T(wvG, 0, -182, 'PAPER 2 STRUCTURE: SILOS VS INTEGRATED WEAVE', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Weak Block Silos
  E('rect', { x: -334, y: -152, width: 314, height: 344, rx: 16, fill: 'rgba(239,68,68,0.1)', stroke: '#FF6B6B', 'stroke-width': 3 }, wvG);
  T(wvG, -177, -120, '✗  WEAK: BLOCK SILOS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -314, y: -96, width: 274, height: 78, rx: 10, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 2 }, wvG);
  T(wvG, -177, -64, '45 min: Work A Only', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(wvG, -177, -38, 'Drifts into plot summary', { size: 14, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  T(wvG, -177, 10, '↓  "Meanwhile, in Work B..."  ↓', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: -314, y: 28, width: 274, height: 78, rx: 10, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 2 }, wvG);
  T(wvG, -177, 60, '45 min: Work B Only', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(wvG, -177, 86, 'Tacked-on back-references', { size: 14, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  T(wvG, -177, 156, 'Caps Criteria A, B & C!', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Right: Strong Integrated Weave
  E('rect', { x: 4, y: -152, width: 330, height: 344, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 3 }, wvG);
  T(wvG, 169, -120, '✓  INTEGRATED WEAVE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const wStrands = [
    ['Body 1 · Conceptual Angle 1', 'Work A  ⇄  whereas  ⇄  Work B', -62],
    ['Body 2 · Conceptual Angle 2', 'Work A  ⇄  analogously  ⇄  Work B', 18],
    ['Body 3 · Climax Divergence', 'Work A  ⇄  conversely  ⇄  Work B', 98],
  ].map(([h, sub, yy]) => {
    const sg = G(wvG); tr(sg, 169, yy);
    E('rect', { x: -148, y: -32, width: 296, height: 64, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: '#22C55E', 'stroke-width': 2 }, sg);
    T(sg, 0, -6, h, { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(sg, 0, 18, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    return sg;
  });
  T(wvG, 169, 164, 'Sustained Band 5 Synthesis!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 3. Band 2 Flat Thesis struck through ('thesis')
  const thG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, thG);
  T(thG, 0, -158, 'DIVERGENCE WITHIN SIMILARITY · W-W-W', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -120, width: 648, height: 118, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, thG);
  T(thG, -302, -88, '✗  BAND 2 FLAT SIMILARITY (REPEATS PROMPT)', { size: 15.5, weight: 800, fill: '#FCA5A5' });
  T(thG, -302, -52, '"Both Work A and Work B show that public duty conflicts', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });
  T(thG, -302, -22, 'with private desire, and the characters suffer because of it."', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });
  const thStrike = strike(thG, -306, -38, 290, '#EF4444');

  const wwwRow = [
    ['WHILE', 'Shared conceptual tension', '#38BDF8', -216],
    ['WHEREAS', 'Contrasting craft & tone', '#F06A8A', 0],
    ['WHY', 'Divergent moral vision!', '#56D69B', 216],
  ].map(([h, s, col, cx]) => {
    const wg = G(thG); tr(wg, cx, 94);
    E('rect', { x: -98, y: -48, width: 196, height: 96, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, wg);
    T(wg, 0, -10, h, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(wg, 0, 22, s, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return wg;
  });

  // 4. Band 5 Upgraded Thesis ('upgrade')
  const upG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, upG);
  T(upG, 0, -158, '✓  BAND 5 DIVERGENCE-WITHIN-SIMILARITY THESIS', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -324, y: -120, width: 648, height: 216, rx: 14, fill: 'rgba(34,197,94,0.13)', stroke: '#22C55E', 'stroke-width': 2.5 }, upG);
  T(upG, -302, -80, '"**While** both works expose public duty as an intrusive force', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(upG, -302, -46, 'that fractures private longing, Play A dramatises collision', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });
  T(upG, -302, -12, 'overtly through **public courtrooms and solitary soliloquies**,', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(upG, -302, 22, '**whereas** Novel B internalises the conflict through restrained,', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(upG, -302, 56, '**self-deceiving retrospective narration**…"', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(upG, 0, 146, 'Names BOTH texts, BOTH forms\' craft, AND why their effects diverge!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. SHOWPIECE 2: C-A-P-B-S 5-Stage Integrated Paragraph Pipeline ('capbs')
  const capG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, capG);
  T(capG, 0, -174, 'INTEGRATED PARAGRAPH ENGINE: C-A-P-B-S', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cRows = [
    ['C', 'Conceptual Claim (both works — pass the Two-Work Check!)', '#FFE45C', -112],
    ['A', 'Work A Close Craft + 2–6 word micro-quote + reader effect', '#38BDF8', -48],
    ['P', 'Precision Pivot (whereas · analogously · conversely)', '#F06A8A', 16],
    ['B', 'Work B Close Craft + equal analytical depth (~50/50!)', '#A78BFA', 80],
    ['S', 'Synthesis Sentence: why this similarity-with-difference matters', '#22C55E', 144],
  ].map(([ltr, desc, col, yy]) => {
    const rg = G(capG); tr(rg, 0, yy);
    E('rect', { x: -324, y: -24, width: 648, height: 48, rx: 11, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, rg);
    E('rect', { x: -312, y: -17, width: 46, height: 34, rx: 8, fill: col }, rg);
    T(rg, -289, 7, ltr, { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -248, 7, desc, { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });
    return rg;
  });

  // 6. Precision Comparative Connectives Toolkit ('pivots')
  const pvG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, pvG);
  T(pvG, 0, -174, 'PRECISION CONNECTIVES (BAN LAZY "ALSO"!) ', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pRows = [
    ['DIVERGENCE', 'whereas · while · although · yet · even as', '#38BDF8', -110],
    ['OPPOSITION', 'conversely · by contrast · in sharp counterpoint', '#F06A8A', -38],
    ['PARALLEL', 'analogously · correspondingly · in a parallel manoeuvre', '#22C55E', 34],
    ['ESCALATION', 'pushing this critique further · radicalising this motif', '#F5B731', 106],
  ].map(([tag, words, col, yy]) => {
    const rg = G(pvG); tr(rg, 0, yy);
    E('rect', { x: -324, y: -28, width: 648, height: 56, rx: 11, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.2 }, rg);
    E('rect', { x: -312, y: -19, width: 138, height: 38, rx: 9, fill: col }, rg);
    T(rg, -243, 6, tag, { size: 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -158, 6, words, { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });
    return rg;
  });
  E('rect', { x: -324, y: 150, width: 648, height: 48, rx: 10, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 2 }, pvG);
  T(pvG, 0, 180, 'GRAMMAR TIP: After a semicolon ( ; ), use adverb "conversely," — NOT "whereas"!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. 50/50 Equilibrium Animated Balance Audit ('balance')
  const balG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, balG);
  T(balG, 0, -174, 'COMPARATIVE BALANCE AUDIT · 93/7 → 50/50', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bad 93/7 bar
  T(balG, -320, -124, '✗  FLAWED WEATHER PARAGRAPH (TOKEN MENTION)', { size: 15.5, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: -320, y: -108, width: 595, height: 38, rx: 8, fill: '#EF4444' }, balG);
  E('rect', { x: 279, y: -108, width: 45, height: 38, rx: 8, fill: '#94A3B8' }, balG);
  T(balG, -22, -83, 'Play A storm: 140 words (93%)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(balG, 302, -83, '7%', { size: 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(balG, 0, -44, '"Similarly, Novel B also has rain when the grandfather dies." (11 words — plot!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Good 50/50 bar animated
  const goodWrap = G(balG);
  T(goodWrap, -320, 14, '✓  REPAIRED 50/50 CRAFT EQUILIBRIUM', { size: 15.5, weight: 800, fill: '#56D69B' });
  const barA = E('rect', { x: -320, y: 30, width: 318, height: 42, rx: 9, fill: '#38BDF8' }, goodWrap);
  const barB = E('rect', { x: 4, y: 30, width: 318, height: 42, rx: 9, fill: '#22C55E' }, goodWrap);
  T(goodWrap, -161, 57, 'Play A: 50% (Theatrical tempest)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(goodWrap, 163, 57, 'Novel B: 50% (Flat paratactic drizzle)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(goodWrap, 0, 114, 'Pivot via divergence within similarity:', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(goodWrap, 0, 146, 'Theatrical catharsis  ⇄  whereas  ⇄  numbed emotional paralysis!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 8. Closed-Book Micro-Quote Kit ('quotes')
  const qkG = iblitCard(d.fg,
    '**CLOSED-BOOK PAPER 2 EVIDENCE KIT:**\n• Memorise **8–12 ultra-short micro-quotations (2–6 words)** per work\n• Memorise **4–5 decisive structural or staging moments** per work\n• Skip clunky long block recitations — weave crisp evidence straight into **C-A-P-B-S**!',
    { w: 710, size: 22.5, tab: 'CLOSED-BOOK STRATEGY', tabCol: '#B45309', stroke: IBLIT.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('weave') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('thesis') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('upgrade') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('capbs') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('pivots') - 0.05, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('balance') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('quotes') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(bpG, at('blueprint') + 0.06, end('blueprint') + 0.2, 780, 385);
  d.pop(wvG, at('weave') + 0.06, end('weave') + 0.2, 780, 385);
  d.pop(thG, at('thesis') + 0.06, end('thesis') + 0.2, 780, 385);
  d.pop(upG, at('upgrade') + 0.06, end('upgrade') + 0.2, 785, 380);
  d.pop(capG, at('capbs') + 0.06, end('capbs') + 0.2, 780, 385);
  d.pop(pvG, at('pivots') + 0.06, end('pivots') + 0.2, 780, 385);
  d.pop(balG, at('balance') + 0.06, end('balance') + 0.2, 780, 385);
  d.pop(qkG, at('quotes') + 0.06, end('quotes') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('blueprint') && t <= end('blueprint') + 0.3) {
      tSegs.forEach((sg, i) => op(sg, P(t, mid('blueprint', 0.2) + i * 0.4, 0.35, pop)));
    }
    if (t >= at('weave') && t <= end('weave') + 0.3) {
      wStrands.forEach((sg, i) => op(sg, P(t, mid('weave', 0.45) + i * 0.4, 0.35, pop)));
    }
    if (t >= at('thesis') && t <= end('thesis') + 0.3) {
      thStrike.set(P(t, mid('thesis', 0.48), 0.45, easeOut));
      wwwRow.forEach((wg, i) => op(wg, P(t, mid('thesis', 0.15) + i * 0.35, 0.35, pop)));
    }
    if (t >= at('capbs') && t <= end('capbs') + 0.3) {
      cRows.forEach((rg, i) => op(rg, P(t, at('capbs') + 0.2 + i * 0.45, 0.35, pop)));
    }
    if (t >= at('pivots') && t <= end('pivots') + 0.3) {
      pRows.forEach((rg, i) => op(rg, P(t, at('pivots') + 0.2 + i * 0.45, 0.35, pop)));
    }
    if (t >= at('balance') && t <= end('balance') + 0.3) {
      const p = P(t, mid('balance', 0.52), 0.5, pop);
      op(goodWrap, p);
      attr(barA, 'width', Math.max(10, 318 * p));
      attr(barB, 'width', Math.max(10, 318 * p));
    }
  };
});
