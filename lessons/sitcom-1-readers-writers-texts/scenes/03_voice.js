/* Scene 3: 1.3 Narrative voice, tone, irony & productive ambiguity.
   Covers Author != Implied Author != Speaker nested architecture, verbatim dramatic monologue
   ("shutters that latch from the corridor side" / "keep a bright bird from the glass"),
   Tone lexicon grid crossing out "sad"/"happy", animated Tonal Arc on Mother's books/cardamom,
   3 Modes of Irony (Verbal, Situational, Dramatic), Productive Ambiguity balance beam, and S-T-I-A. */
scene('voice', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('voice'); d.who('dr_rao'); d.who('claire'); d.who('motif');

  // 1. Showpiece: Nested Voice Separation Architecture ('triangle')
  const triG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, triG);
  T(triG, 0, -182, 'VOICE SEPARATION: AUTHOR ≠ SPEAKER', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const box1 = G(triG);
  E('rect', { x: -322, y: -150, width: 644, height: 342, rx: 18, fill: 'rgba(148,163,184,0.08)', stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '8 5' }, box1);
  T(box1, -300, -120, 'REAL AUTHOR  (Historical human being — outside the text)', { size: 17, weight: 800, fill: '#CBD5E1' });

  const box2 = G(triG);
  E('rect', { x: -292, y: -96, width: 584, height: 266, rx: 16, fill: 'rgba(240,106,138,0.12)', stroke: '#F06A8A', 'stroke-width': 3 }, box2);
  T(box2, -270, -66, 'IMPLIED AUTHOR  (Artistic design, structural ironies & critique)', { size: 17, weight: 800, fill: '#F06A8A' });

  const box3 = G(triG);
  E('rect', { x: -260, y: -42, width: 520, height: 190, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 3 }, box3);
  T(box3, -238, -12, 'NARRATOR / POETIC SPEAKER  (Constructed inside voice)', { size: 17, weight: 800, fill: '#5EEAD4' });
  T(box3, -238, 18, 'May be reliable, biased, naive, defensive, or self-deceiving.', { size: 15.5, weight: 700, fill: '#E2E8F0', font: FB });

  const gapPill = G(box3); tr(gapPill, 0, 86);
  const gapRect = E('rect', { x: -214, y: -36, width: 428, height: 72, rx: 12, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 3.5 }, gapPill);
  T(gapPill, 0, -6, 'THE IRONIC GAP', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gapPill, 0, 20, 'Speaker\'s claim  ≠  Text\'s craft evidence', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. Verbatim Dramatic Monologue ('bird')
  const brdG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, brdG);
  T(brdG, 0, -180, 'DRAMATIC MONOLOGUE: MASK vs INDICTMENT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brdG, 0, -148, 'Like Robert Browning\'s dramatic monologues [Example text — not a set text]', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -322, y: -120, width: 644, height: 170, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#C4B5FD', 'stroke-width': 2.5 }, brdG);
  T(brdG, -296, -82, '"I bought her the quietest room in the wing,', { size: 20, weight: 700, fill: '#F8FAFC', font: FB });
  T(brdG, -296, -46, 'with **shutters that latch from the corridor side**.', { size: 20, weight: 700, fill: '#F8FAFC', boldFill: '#FF6B6B', font: FB });
  T(brdG, -296, -10, 'People who whisper of cruelty never', { size: 20, weight: 700, fill: '#F8FAFC', font: FB });
  T(brdG, -296, 26, 'had to **keep a bright bird from the glass**."', { size: 20, weight: 700, fill: '#F8FAFC', boldFill: '#5EEAD4', font: FB });

  // Dual callout beneath
  E('rect', { x: -322, y: 72, width: 306, height: 120, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 2.5 }, brdG);
  T(brdG, -169, 104, 'SPEAKER\'S SELF-JUSTIFYING MASK', { size: 15.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(brdG, -169, 134, 'Frames confinement as care:', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(brdG, -169, 160, '"keep a bright bird from the glass"', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 16, y: 72, width: 306, height: 120, rx: 14, fill: 'rgba(239,68,68,0.15)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, brdG);
  T(brdG, 169, 104, 'AUTHOR\'S IRONIC EXPOSURE', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(brdG, 169, 134, 'Exterior latch signals captivity:', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(brdG, 169, 160, '"shutters that latch from the corridor side"', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Tone Lexicon Grid ('tone')
  const tonG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, tonG);
  T(tonG, 0, -180, 'PRECISE IB TONAL LEXICON (VOICE\'S ATTITUDE)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Crossed-out flat labels bar
  E('rect', { x: -240, y: -152, width: 480, height: 42, rx: 10, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2 }, tonG);
  T(tonG, 0, -124, 'BAN FLAT LABELS:  "sad"  ·  "happy"  ·  "angry"  ·  "negative"', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const flatStr = strike(tonG, -52, -130, 224, '#EF4444');

  const tFams = [
    ['GRIEF & MEMORY', 'elegiac · wistful · plangent\nstoic · restrained', '#38BDF8', -164, -34],
    ['CRITIQUE & DISTANCE', 'sardonic · caustic · wry\nclinical · detached · satirical', '#F06A8A', 164, -34],
    ['AWE & INTENSITY', 'reverent · impassioned\nurgent · feverish · foreboding', '#F5B731', -164, 92],
    ['SELF-PROTECTION', 'defensive · evasive · brisk\nconciliatory · self-mocking', '#A78BFA', 164, 92],
  ].map(([h, words, col, cx, cy]) => {
    const fg = G(tonG); tr(fg, cx, cy);
    E('rect', { x: -154, y: -54, width: 308, height: 108, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, fg);
    T(fg, 0, -22, h, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(fg, 0, 10, words, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
    return fg;
  });
  T(tonG, 0, 184, 'Pro move: pair qualifiers — **"quietly sardonic"**, **"elegiac yet unsentimental"**!', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 4. Tonal Arc Tracker on Mother's Books / Cardamom ('cardamom')
  const crdG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, crdG);
  T(crdG, 0, -180, 'MAPPING A TONAL ARC: MOTHER\'S BOOKS EXTRACT', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated tonal shift path
  E('line', { x1: -290, y1: 12, x2: 290, y2: 12, stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, crdG);
  const arcPath = E('path', { d: 'M-270,-60 L-20,-60 Q30,-60 72,18 L270,74', fill: 'none', stroke: '#5EEAD4', 'stroke-width': 5.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, crdG);
  const pivotDot = E('circle', { cx: -20, cy: -60, r: 10, fill: '#F5B731', stroke: '#0F172A', 'stroke-width': 3 }, crdG);

  // Opening tone card
  E('rect', { x: -322, y: -152, width: 292, height: 82, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, crdG);
  T(crdG, -176, -120, 'OPENING: BRISK & MANAGERIAL', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(crdG, -176, -92, '"congratulated ourselves" · "sensibly"', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(crdG, -176, -74, '"three neat crates for my brother…"', { size: 14, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Pivot chip
  const pivChip = chip(crdG, 'PIVOT: "Only on the stairwell"', { size: 16, fill: '#78350F', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(pivChip, 145, -104);

  // Closing tone card
  E('rect', { x: -24, y: 88, width: 346, height: 104, rx: 12, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 2.5 }, crdG);
  T(crdG, 149, 118, 'CLOSING: ARRESTED VULNERABILITY', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(crdG, 149, 146, 'Sensory breach: "the smell of cardamom still trapped"', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(crdG, 149, 172, 'Silence & distance: receding "lift doors"', { size: 14, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Verbal & Situational Irony ('irony1')
  const ir1G = iblitCompare(d.fg,
    { title: '1. VERBAL IRONY', col: '#A78BFA',
      body: '• **What is said ≠ what is meant**\n• Understatement, dry praise, or register clash\n• E.g. calling a leaking cellar **"our subterranean estate"**\n• Sarcasm is only one mocking subset' },
    { title: '2. SITUATIONAL IRONY', col: '#14B8A6',
      body: '• **Expected outcome ≠ actual reversal**\n• Action turns sharply back on intention\n• E.g. a locksmith fortifying his house for 30 years only to **lock himself out** in a storm!' },
    { w: 720 });

  // 6. Dramatic Irony ('irony2')
  const ir2G = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#F06A8A', 'stroke-width': 4 }, ir2G);
  T(ir2G, 0, -148, '3. DRAMATIC IRONY (AUDIENCE > CHARACTER)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -316, y: -110, width: 294, height: 154, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, ir2G);
  T(ir2G, -169, -72, 'AUDIENCE KNOWS', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ir2G, -169, -36, '• Oedipus\'s true fate (Sophocles,', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ir2G, -169, -12, '  Oedipus Rex [Example text])', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(ir2G, -169, 20, '• Deputy pocketed the spare key!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  T(ir2G, 0, -24, '>', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 22, y: -110, width: 294, height: 154, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 3 }, ir2G);
  T(ir2G, 169, -72, 'CHARACTER IGNORANCE', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ir2G, 169, -36, '• Speaks with blind confidence', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ir2G, 169, -6, '• Proudly boasts deputy will', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ir2G, 169, 20, '  guard the treasury all night', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(ir2G, 0, 110, 'Charges ordinary lines with **tragic dread**, **pathos**, or **biting comic tension**!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#F06A8A', font: FB });

  // 7. Productive Ambiguity Balance Beam ('ambiguity')
  const ambG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, ambG);
  T(ambG, 0, -168, 'BAND 5 CRITERION A: PRODUCTIVE AMBIGUITY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ambG, 0, -134, 'Reject reductive sermons ("greed is bad") — hold unresolved tension open!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Fulcrum & animated balance beam
  E('polygon', { points: '0,62 -36,112 36,112', fill: '#F5B731' }, ambG);
  const beam = G(ambG); tr(beam, 0, 56);
  E('rect', { x: -245, y: -8, width: 490, height: 14, rx: 7, fill: '#F8FAFC' }, beam);
  E('rect', { x: -292, y: -110, width: 228, height: 92, rx: 14, fill: 'rgba(20,184,166,0.2)', stroke: '#5EEAD4', 'stroke-width': 3 }, beam);
  T(beam, -178, -76, 'READING A', { size: 16, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(beam, -178, -48, 'Belated grief breaching\nemotional armour', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 21 });

  E('rect', { x: 64, y: -110, width: 228, height: 92, rx: 14, fill: 'rgba(167,139,250,0.2)', stroke: '#C4B5FD', 'stroke-width': 3 }, beam);
  T(beam, 178, -76, 'READING B', { size: 16, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(beam, 178, -48, 'Doubt whether inheritance\ncan ever be partitioned', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 21 });

  T(ambG, 0, 162, 'Use Band 5 stems: **"while … simultaneously …"**  ·  **"hovers between … and …"**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 8. S-T-I-A Lock ('stia')
  const stiaG = iblitSteps(d.fg, 'VOICE & TONE MEMORY HOOK: S-T-I-A', [
    ['S · SPEAKER', 'Separate **Speaker** from **Real Author**'],
    ['T · TONE', 'Map **tonal shifts** with paired qualifiers'],
    ['I · IRONY', 'Split **Verbal**, **Situational**, **Dramatic**'],
    ['A · AMBIGUITY', 'Hold **productive ambiguity** open'],
  ], { w: 720, stroke: IBLIT.violet });

  d.shot(0, { conf: 'voice', cast: { voice: { x: 245, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('bird') - 0.05, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('tone') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('cardamom') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('irony1') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('irony2') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('ambiguity') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('stia') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(triG, at('triangle') + 0.06, end('triangle') + 0.2, 785, 380);
  d.pop(brdG, at('bird') + 0.06, end('bird') + 0.2, 780, 385);
  d.pop(tonG, at('tone') + 0.06, end('tone') + 0.2, 780, 385);
  d.pop(crdG, at('cardamom') + 0.06, end('cardamom') + 0.2, 780, 385);
  d.pop(ir1G, at('irony1') + 0.06, end('irony1') + 0.2, 780, 385);
  d.pop(ir2G, at('irony2') + 0.06, end('irony2') + 0.2, 785, 380);
  d.pop(ambG, at('ambiguity') + 0.06, end('ambiguity') + 0.2, 780, 385);
  d.pop(stiaG, at('stia') + 0.06, end('stia') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('triangle') && t <= end('triangle') + 0.3) {
      op(box1, P(t, at('triangle') + 0.2, 0.35, pop));
      op(box2, P(t, mid('triangle', 0.32), 0.35, pop));
      op(box3, P(t, mid('triangle', 0.56), 0.35, pop));
      attr(gapRect, 'stroke-width', 3 + 2 * wave(t, 1.2));
    }
    if (t >= at('tone') && t <= end('tone') + 0.3) {
      flatStr.set(P(t, at('tone') + 0.8, 0.45, easeOut));
      tFams.forEach((fg, i) => op(fg, P(t, at('tone') + 1.0 + i * 0.4, 0.35, pop)));
    }
    if (t >= at('cardamom') && t <= end('cardamom') + 0.3) {
      const pArc = P(t, at('cardamom') + 0.5, end('cardamom') - at('cardamom') - 1.2, ease);
      arcPath.setAttribute('stroke-dashoffset', (1 - pArc).toFixed(4));
      op(pivChip, P(t, mid('cardamom', 0.46), 0.35, pop));
      op(pivotDot, P(t, mid('cardamom', 0.42), 0.3, pop));
    }
    if (t >= at('ambiguity') && t <= end('ambiguity') + 0.3) {
      const ang = S.reduce ? 0 : Math.sin(t * 2.1) * 4.5;
      tr(beam, 0, 56, 1, ang);
    }
    if (t >= at('stia') && t <= end('stia') + 0.35) {
      stiaG.step(1 + 3.5 * P(t, at('stia') + 0.25, end('stia') - at('stia') - 0.6, linear));
    }
  };
});
