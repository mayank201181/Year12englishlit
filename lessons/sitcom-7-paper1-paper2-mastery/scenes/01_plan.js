/* Scene 1: 7.1 Paper 1 — SL Blueprint & 15-Minute C-A-M-T Planning.
   Covers SL Blueprint Dashboard (75m, 1 of 2 unseen passages, 20 marks, 35%, 15+55+5),
   Guiding Question Split (Craft Anchor + Conceptual Inquiry), SHOWPIECE Animated 15-Minute
   C-A-M-T Planning Clock, Harbour Clerk's Ledger unseen verse, Candidate A Chronological vs
   Candidate B Conceptual Architecture, Band 5 Thesis Formula, and Watchmaker's Apprentice 3-Move Map. */
scene('plan', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('motif'); d.who('folio'); d.who('claire'); d.who('voice');

  // 1. SL Paper 1 Blueprint Dashboard ('blueprint')
  const bpG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, bpG);
  T(bpG, 0, -170, 'SL PAPER 1 OFFICIAL BLUEPRINT (35% OF SL GRADE)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const stats = [
    ['DURATION', '1h 15m', '75 minutes total', '#38BDF8', -222],
    ['TASK', '1 of 2', '2 different forms', '#A78BFA', 0],
    ['MARKS', '20 Marks', 'A5 · B5 · C5 · D5', '#56D69B', 222],
  ];
  const statEls = stats.map(([k, big, sub, col, cx]) => {
    const sg = G(bpG); tr(sg, cx, -82);
    E('rect', { x: -102, y: -56, width: 204, height: 112, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, sg);
    T(sg, 0, -28, k, { size: 14, weight: 800, anchor: 'middle', fill: col });
    T(sg, 0, 12, big, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(sg, 0, 38, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return sg;
  });

  T(bpG, -324, 18, 'OPTIMAL 75-MINUTE SL TIME SPLIT (75 − 15 − 5 = 55 MIN WRITE)', { size: 15.5, weight: 800, fill: '#FFE45C' });
  E('rect', { x: -324, y: 34, width: 648, height: 50, rx: 12, fill: 'rgba(255,255,255,0.08)' }, bpG);
  // 15/75 = 130px, 55/75 = 475px, 5/75 = 43px -> sum = 648px
  const slP = E('rect', { x: -324, y: 34, width: 0, height: 50, rx: 10, fill: '#3B82F6' }, bpG);
  const slW = E('rect', { x: -190, y: 34, width: 0, height: 50, rx: 10, fill: '#BE185D' }, bpG);
  const slC = E('rect', { x: 289, y: 34, width: 0, height: 50, rx: 10, fill: '#059669' }, bpG);
  T(bpG, -259, 65, 'Plan 15m', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bpG, 48, 65, 'Write Conceptual Essay · 55 min', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bpG, 307, 65, '5m', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  T(bpG, 0, 128, 'Forms: **Poetry** · **Drama** · **Prose Fiction** · **Literary Non-Fiction**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(bpG, 0, 166, 'Unseen passages: never invent external biography — analyse what is on the page!', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // 2. Guiding Question Anatomy ('gqsplit')
  const gqG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.sky, 'stroke-width': 4 }, gqG);
  T(gqG, 0, -166, 'DECODING THE GUIDING QUESTION INTO TWO HALVES', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -140, width: 648, height: 82, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#64748B', 'stroke-width': 2 }, gqG);
  T(gqG, 0, -108, '"How do structural restraint and sensory imagery', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(gqG, 0, -78, 'convey the speaker\'s quiet resistance to bureaucratic erasure?"', { size: 18, weight: 800, anchor: 'middle', fill: '#F9A8D4' });

  const gqL = G(gqG); tr(gqL, -164, 34);
  E('rect', { x: -154, y: -74, width: 308, height: 148, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, gqL);
  T(gqL, 0, -40, '1. CRAFT ANCHOR (THE HOW)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(gqL, 0, -8, 'Formal & technical lens:', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gqL, 0, 18, 'structural restraint, sensory', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(gqL, 0, 44, 'imagery, stage space, syntax', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const gqR = G(gqG); tr(gqR, 164, 34);
  E('rect', { x: -154, y: -74, width: 308, height: 148, rx: 16, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 3 }, gqR);
  T(gqR, 0, -40, '2. CONCEPTUAL INQUIRY', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(gqR, 0, -8, 'Deeper meaning (the so what):', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gqR, 0, 18, 'quiet resistance to', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(gqR, 0, 44, 'bureaucratic erasure', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(gqG, 0, 152, 'IB FA2021 Rule: alternative technical entry points are allowed —', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(gqG, 0, 178, 'yet the printed Guiding Question saves minutes & secures **Criterion C**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. SHOWPIECE: Animated 15-Minute C-A-M-T Planning Clock ('clock')
  const ckG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: IBLIT.gold, 'stroke-width': 4 }, ckG);
  T(ckG, 0, -190, 'THE 15-MINUTE C-A-M-T CONCEPTUAL PLANNING CLOCK', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Sweeping clock dial (left side inside panel)
  const dialG = G(ckG); tr(dialG, -225, -48);
  E('circle', { r: 78, fill: 'rgba(15,23,42,0.95)', stroke: '#FFE45C', 'stroke-width': 4.5 }, dialG);
  E('rect', { x: -16, y: -92, width: 32, height: 12, rx: 5, fill: '#FFE45C' }, dialG);
  const ckArc = E('circle', { r: 64, fill: 'none', stroke: '#56D69B', 'stroke-width': 10, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', transform: 'rotate(-90)' }, dialG);
  const ckHand = E('line', { x1: 0, y1: 0, x2: 0, y2: -50, stroke: '#F06A8A', 'stroke-width': 5, 'stroke-linecap': 'round' }, dialG);
  E('circle', { r: 6, fill: '#FFE45C' }, dialG);
  E('rect', { x: -72, y: 92, width: 144, height: 32, rx: 9, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 2.5 }, dialG);
  const ckRead = T(dialG, 0, 113, '0:00 / 15:00', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4 C-A-M-T steps stacked neatly on right side (x: -105 to +330)
  const phases = [
    ['MIN 0–4', 'C · Cold Read', 'Read twice (no pen): map tension & shift', '#38BDF8', -132],
    ['MIN 4–9', 'A · Annotate GQ', 'Mark 3–4 craft clusters tied to GQ', '#A78BFA', -58],
    ['MIN 9–13', 'M · 3 Movements', 'Group by concept; link opening ↔ closing', '#22C55E', 16],
    ['MIN 13–15', 'T · Thesis & Claims', '1 tension thesis + 3 conceptual topics', '#F06A8A', 90],
  ];
  const phEls = phases.map(([tm, title, desc, col, yy]) => {
    const pg = G(ckG); tr(pg, 112, yy);
    E('rect', { x: -214, y: -29, width: 428, height: 58, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, pg);
    E('rect', { x: -202, y: -19, width: 92, height: 38, rx: 8, fill: col }, pg);
    T(pg, -156, 6, tm, { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(pg, -98, -4, title, { size: 16.5, weight: 800, fill: '#FFFFFF' });
    T(pg, -98, 17, desc, { size: 13.5, weight: 700, fill: '#CBD5E1', font: FB });
    return pg;
  });
  T(ckG, 0, 174, 'Zero chronological headings ("Beginning / Middle / End") — engineer concept first!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. Unseen Poem: The Harbour Clerk's Ledger ('harbour')
  const hbG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, hbG);
  T(hbG, 0, -172, "UNSEEN VERSE: THE HARBOUR CLERK'S LEDGER", { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const vLines = [
    ['L1', '"Four columns ruled in iron-gall: hull, tonnage, cargo, fee."', '#38BDF8', -108],
    ['L2', '"I press the nib until the brass clicks flat against the page."', '#38BDF8', -38],
    ['L3', '"Outside, salt-wind unspools the rope; a gull splits harbour fog;"', '#A78BFA', 32],
    ['L4', '"I fold a strip of cedar bark inside the margin\'s crease."', '#56D69B', 102],
  ];
  const vEls = vLines.map(([ln, txt, col, yy]) => {
    const lg = G(hbG); tr(lg, 0, yy);
    E('rect', { x: -326, y: -26, width: 652, height: 52, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2 }, lg);
    E('rect', { x: -314, y: -17, width: 46, height: 34, rx: 8, fill: col }, lg);
    T(lg, -291, 6, ln, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(lg, -254, 6, txt, { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
    return lg;
  });
  T(hbG, 0, 174, 'Notice how **L4** (secret organic cedar bark) directly answers **L1** (iron-gall columns)!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 5. Candidate A vs Candidate B Architecture ('arch')
  const arG = iblitCompare(d.fg,
    { title: '✗  CANDIDATE A · BAND 3 CAP', col: '#FF6B6B',
      body: '• Para 1: Line 1\n• Para 2: Line 2\n• Para 3: Line 3\n• Para 4: Line 4\n**Chronological tour** blocks cross-links & caps Criterion C!' },
    { title: '✓  CANDIDATE B · BAND 5 ARC', col: '#56D69B',
      body: '• **Move 1:** Clerical containment (L1–2)\n• **Move 2:** Maritime intrusion (L3)\n• **Move 3:** Subversion in the archive (**L4 answering L1**!)\nWhole-passage synthesis!' },
    { w: 720 });

  // 6. Band 5 Thesis & Topic Sentence Formula ('thesis')
  const thG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, thG);
  T(thG, 0, -162, 'BAND 5 THESIS & CONCEPTUAL TOPIC SENTENCE FORMULA', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -132, width: 648, height: 74, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, thG);
  T(thG, -304, -104, '✗  BAND 3 RESTATEMENT (NO TENSION):', { size: 14.5, weight: 800, fill: '#FCA5A5' });
  T(thG, -304, -76, '"The writer uses imagery and structure to show resistance."', { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });

  E('rect', { x: -324, y: -42, width: 648, height: 108, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.5 }, thG);
  T(thG, -304, -14, '✓  BAND 5 TENSION THESIS FORMULA:', { size: 14.5, weight: 800, fill: '#56D69B' });
  T(thG, -304, 14, 'While [surface order], the writer deploys [interlocking craft]', { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(thG, -304, 42, 'to expose [deeper tension], suggesting [nuanced implication].', { size: 16.5, weight: 700, fill: '#FFE45C', font: FB });

  E('rect', { x: -324, y: 82, width: 648, height: 96, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, thG);
  T(thG, -304, 110, '✓  BAND 5 TOPIC SENTENCE = CLAIM + MECHANISM + SHIFT:', { size: 14.5, weight: 800, fill: '#7DD3FC' });
  T(thG, -304, 138, 'Stark paratactic listing (short, unsubordinated clauses) mimics', { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
  T(thG, -304, 162, 'institutional control — yet physical strain exposes claustrophobia.', { size: 16, weight: 700, fill: '#CBD5E1', font: FB });

  // 7. Worked Example: The Watchmaker's Apprentice ('watch')
  const wtG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, wtG);
  T(wtG, 0, -172, "WORKED PLAN: THE WATCHMAKER'S APPRENTICE (PROSE)", { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wtG, 0, -140, 'GQ: Spatial details & dialogue restraint → guardianship vs grief', { size: 15, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });

  const wMoves = [
    ['MOVE 1', 'Ritualised discipline as emotional armour', '"strict clockwise order"  ·  "Precision outlives weather,"', '#38BDF8', -72],
    ['MOVE 2', 'Material fissures betraying repressed grief', '"grey smudge"  ·  "seventh clock above the cellar door"', '#F5B731', 18],
    ['MOVE 3', 'Spatial & acoustic boundary-making', '"dry snap" of bezel  ·  oil-can "like a border stone"', '#F06A8A', 108],
  ];
  const wEls = wMoves.map(([tag, head, quotes, col, yy]) => {
    const mg = G(wtG); tr(mg, 0, yy);
    E('rect', { x: -326, y: -36, width: 652, height: 72, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, mg);
    E('rect', { x: -312, y: -22, width: 96, height: 44, rx: 9, fill: col }, mg);
    T(mg, -264, 6, tag, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(mg, -200, -5, head, { size: 17.5, weight: 800, fill: '#FFFFFF' });
    T(mg, -200, 20, quotes, { size: 14.5, weight: 700, fill: '#FFE45C', font: FB });
    return mg;
  });
  T(wtG, 0, 180, 'Embed **2–5 word micro-quotations**  ·  Save final **5 min** for synthesis conclusion!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('gqsplit') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('clock') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('harbour') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('arch') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('thesis') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('watch') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(bpG, at('blueprint') + 0.06, end('blueprint') + 0.15, 780, 385);
  d.pop(gqG, at('gqsplit') + 0.06, end('gqsplit') + 0.15, 785, 385);
  d.pop(ckG, at('clock') + 0.06, end('clock') + 0.15, 780, 388);
  d.pop(hbG, at('harbour') + 0.06, end('harbour') + 0.15, 780, 385);
  d.pop(arG, at('arch') + 0.06, end('arch') + 0.15, 780, 385);
  d.pop(thG, at('thesis') + 0.06, end('thesis') + 0.15, 785, 385);
  d.pop(wtG, at('watch') + 0.06, S.D + 10, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('blueprint') && t <= end('blueprint') + 0.3) {
      statEls.forEach((sg, i) => op(sg, P(t, at('blueprint') + 0.12 + i * 0.45, 0.35, pop)));
      const pBar = P(t, mid('blueprint', 0.45), 0.9, easeOut);
      attr(slP, 'width', 130 * pBar);
      attr(slW, 'width', 475 * pBar);
      attr(slC, 'width', 35 * pBar);
    }
    if (t >= at('gqsplit') && t <= end('gqsplit') + 0.3) {
      op(gqL, P(t, at('gqsplit') + 0.25, 0.4, pop));
      op(gqR, P(t, mid('gqsplit', 0.38), 0.4, pop));
    }
    if (t >= at('clock') && t <= end('clock') + 0.3) {
      const p = P(t, at('clock') + 0.2, Math.max(2, end('clock') - at('clock') - 0.4), linear);
      const mins = Math.floor(p * 15), secs = Math.floor((p * 15 - mins) * 60);
      setText(ckRead, `${mins}:${String(secs).padStart(2, '0')} / 15:00`);
      ckArc.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      tr(ckHand, 0, 0, 1, p * 360);
      phEls.forEach((pg, i) => op(pg, P(t, at('clock') + 0.18 + i * 1.1, 0.35, pop)));
    }
    if (t >= at('harbour') && t <= end('harbour') + 0.3) {
      vEls.forEach((lg, i) => op(lg, P(t, at('harbour') + 0.2 + i * 1.2, 0.35, easeOut)));
    }
    if (t >= at('watch') && t <= S.D + 2) {
      wEls.forEach((mg, i) => op(mg, P(t, at('watch') + 0.2 + i * 1.3, 0.35, pop)));
    }
  };
});
