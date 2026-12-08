/* Scene 4: 1.4 Textual gaps & reader positions (Reader Response).
   Covers Readers-Writers-Texts triangle, Wolfgang Iser's Textual Gaps (Leerstelle) & Louise Rosenblatt
   on verbatim newspaper/tea scene, Implied vs Resisting Reader (Judith Fetterley), SHOWPIECE dual-lens
   scanner on verbatim Grandfather's Orchard Wall extract, Three-Point Evidence Test rejecting "spaceship",
   and Interpretive Lenses + G-I-R-E memory hook. */
scene('readers', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('folio'); d.who('dr_rao'); d.who('voice'); d.who('claire'); d.who('motif');

  // 1. Dynamic Triangle: Readers, Writers & Texts ('triangle')
  const triG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, triG);
  T(triG, 0, -168, 'AOE 1: READERS, WRITERS & TEXTS TRIANGLE', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Triangle edges
  const a1 = arrow(triG, -150, 74, -22, -72, { color: '#F06A8A', width: 4.5, head: 13 });
  const a2 = arrow(triG, 22, -72, 150, 74, { color: '#38BDF8', width: 4.5, head: 13 });
  const a3 = arrow(triG, 130, 96, -130, 96, { color: '#56D69B', width: 4.5, head: 13 });

  const nodes = [
    ['THE WRITER', 'Crafts cues, silences & form', '#F06A8A', 0, -104],
    ['THE TEXT', 'Structured cues + gaps', '#F5B731', -190, 92],
    ['THE READER', 'Co-constructs meaning', '#56D69B', 190, 92],
  ].map(([h, sub, col, cx, cy]) => {
    const ng = G(triG); tr(ng, cx, cy);
    E('rect', { x: -116, y: -38, width: 232, height: 76, rx: 14, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, -6, h, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 20, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return ng;
  });
  T(triG, 0, 178, 'A literary work is NOT a traffic sign — meaning is an active **co-construction**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Wolfgang Iser's Textual Gaps (Leerstelle) on Newspaper/Tea ('iser')
  const isG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, isG);
  T(isG, 0, -180, 'WOLFGANG ISER\'S TEXTUAL GAPS (LEERSTELLE)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(isG, 0, -148, 'Reader-response theory (Wolfgang Iser & Louise Rosenblatt): reading is a transaction', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Verbatim quote box
  E('rect', { x: -324, y: -124, width: 648, height: 108, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F06A8A', 'stroke-width': 2.5 }, isG);
  T(isG, -300, -86, '"At nine o\'clock he folded the newspaper, rose without a word,', { size: 18.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(isG, -300, -54, 'and cleared **only his own plate**. She watched the steam fade', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(isG, -300, -26, 'from **her untouched tea**."', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });

  // Determinate vs Indeterminate Gap diagram
  E('rect', { x: -324, y: 6, width: 288, height: 146, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, isG);
  T(isG, -180, 38, 'DETERMINATE CUES', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(isG, -180, 68, 'Fixed concrete details:', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(isG, -180, 96, '• "only his own plate"', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  T(isG, -180, 124, '• "her untouched tea"', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  const gapBox = G(isG);
  E('rect', { x: 36, y: 6, width: 288, height: 146, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, gapBox);
  T(gapBox, 180, 38, 'TEXTUAL GAPS (LEERSTELLE)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(gapBox, 180, 68, 'Deliberately withheld:', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gapBox, 180, 96, '• Why silence at nine?', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });
  T(gapBox, 180, 124, '• Power, grief, fury or shock?', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  const trArr = arrow(isG, -34, 78, 34, 78, { color: '#56D69B', width: 4.5, head: 13 });
  T(isG, 0, 184, 'Active readers bridge gaps using cultural, historical & emotional horizons!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Implied Reader vs Resisting Reader ('implied')
  const impG = iblitCompare(d.fg,
    { title: 'IMPLIED READER', col: '#14B8A6',
      body: '• Imagined audience encoded in the text\'s assumptions\n• Reads **with the grain** of the text\n• Catches allusions & accepts invited sympathies' },
    { title: 'RESISTING READER', col: '#F5B731',
      body: '• Popularised by **Judith Fetterley**\n• Reads **against the grain** of invited sympathies\n• Interrogates silenced voices, privilege & colonial framing' },
    { w: 720 });

  // 4 & 5. Showpiece: Dual-Lens Scanner on Grandfather's Orchard Wall ('orchard' & 'synth')
  const orcG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, orcG);
  T(orcG, 0, -180, 'DUAL-LENS TEST: GRANDFATHER\'S ORCHARD WALL', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Verbatim extract card
  E('rect', { x: -324, y: -148, width: 648, height: 156, rx: 14, fill: '#FDF8F2', stroke: '#D6C5B3', 'stroke-width': 3 }, orcG);
  const hlRes = E('rect', { x: -306, y: -96, width: 612, height: 28, rx: 6, fill: 'rgba(245,158,11,0.38)' }, orcG);
  const hlImp = E('rect', { x: -306, y: -28, width: 612, height: 28, rx: 6, fill: 'rgba(20,184,166,0.34)' }, orcG);

  T(orcG, -302, -110, '"My grandfather **built** the orchard wall with stones hauled', { size: 18.5, weight: 700, fill: '#1E293B', boldFill: '#B45309', font: FB });
  T(orcG, -302, -76, 'from the river **by hired boys whose names nobody thought**', { size: 18.5, weight: 700, fill: '#1E293B', boldFill: '#B45309', font: FB });
  T(orcG, -302, -42, '**to record**. Whenever visitors praise the neat mortar, I feel', { size: 18.5, weight: 700, fill: '#1E293B', boldFill: '#B45309', font: FB });
  T(orcG, -302, -8, 'his **quiet pride** settle in my chest **like warm brick**."', { size: 18.5, weight: 700, fill: '#1E293B', boldFill: '#0F766E', font: FB });

  // Dual lens cards beneath
  const impCard = G(orcG);
  E('rect', { x: -324, y: 28, width: 312, height: 168, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 3 }, impCard);
  T(impCard, -168, 60, 'IMPLIED READER LENS', { size: 17, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(impCard, -168, 90, 'Drawn by **"quiet pride"** and', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(impCard, -168, 116, 'the tactile simile **"like warm**', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(impCard, -168, 142, '**brick"** → warmth & continuity', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(impCard, -168, 174, 'Reads WITH surface grain', { size: 14, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });

  const resCard = G(orcG);
  E('rect', { x: 12, y: 28, width: 312, height: 168, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 3 }, resCard);
  T(resCard, 168, 60, 'RESISTING READER LENS', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(resCard, 168, 90, 'Seizes **"by hired boys whose**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(resCard, 168, 114, '**names nobody thought to record"**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(resCard, 168, 142, 'Undercuts **"built"** → exposes', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(resCard, 168, 172, 'prestige erasing class labour!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 6. Three-Point Evidence Test ('evidence')
  const evG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, evG);
  T(evG, 0, -180, 'PLURALITY ≠ RELATIVISM: 3-POINT EVIDENCE TEST', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const eRows = [
    ['1. TEXTUAL ANCHORING', 'Diction, syntax & whole-extract patterns', '#56D69B', -112],
    ['2. COUNTER-EVIDENCE', 'Acknowledges limits ("Although X…")', '#38BDF8', -36],
    ['3. INTERPRETIVE YIELD', 'Illuminates silences missed literally', '#A78BFA', 40],
  ].map(([h, desc, col, yy]) => {
    const rg = G(evG); tr(rg, 0, yy);
    E('rect', { x: -322, y: -28, width: 644, height: 56, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -304, 6, h, { size: 16, weight: 800, fill: col });
    T(rg, -70, 6, desc, { size: 15, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });

  // Valid vs Invalid bottom bar
  E('rect', { x: -322, y: 92, width: 310, height: 96, rx: 12, fill: 'rgba(34,197,94,0.15)', stroke: '#22C55E', 'stroke-width': 2.5 }, evG);
  T(evG, -167, 122, '✓  BOTH VALID', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(evG, -167, 150, '• Entrenched domestic power', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(evG, -167, 174, '• Shared, unspoken grief', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const failBox = G(evG);
  E('rect', { x: 12, y: 92, width: 310, height: 96, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, failBox);
  T(failBox, 167, 122, '✗  INVALID (ZERO EVIDENCE)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(failBox, 167, 152, '"he is rushing to catch', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(failBox, 167, 174, 'a spaceship" (invented!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Interpretive Lenses + G-I-R-E Lock ('gire')
  const girG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, girG);
  T(girG, 0, -180, 'SIX INTERPRETIVE LENSES & G-I-R-E LOCK', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const lTags = [
    ['Psychological', '#F06A8A'], ['Feminist / Gender', '#A78BFA'], ['Socio-Economic', '#F5B731'],
    ['Postcolonial', '#14B8A6'], ['Ecocritical', '#22C55E'], ['Formalist', '#38BDF8'],
  ].map(([nm, col], i) => {
    const cx = -216 + (i % 3) * 216, cy = -114 + Math.floor(i / 3) * 58;
    const ch = chip(girG, nm, { size: 17, w: 196, h: 42, fill: 'rgba(255,255,255,0.07)', stroke: col, sw: 2.5, color: col });
    tr(ch, cx, cy);
    return ch;
  });

  E('rect', { x: -322, y: -12, width: 644, height: 64, rx: 12, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2 }, girG);
  T(girG, 0, 14, 'NEVER write monolithic "the reader feels…"', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(girG, 0, 38, 'WRITE: **"invites the reader to…"** · **"positions an attentive reader to question…"**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // G-I-R-E four badges
  const gireTiles = [
    ['G', 'Gaps (Iser)', '#F06A8A', -244],
    ['I', 'Implied reader', '#14B8A6', -81],
    ['R', 'Resisting reader', '#F5B731', 81],
    ['E', 'Evidence bound', '#22C55E', 244],
  ].map(([ltr, sub, col, cx]) => {
    const bg = G(girG); tr(bg, cx, 130);
    E('rect', { x: -74, y: -56, width: 148, height: 112, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, bg);
    T(bg, 0, -6, ltr, { size: 36, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, 32, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return bg;
  });

  d.shot(0, { conf: 'folio', cast: { folio: { x: 245, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('iser') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('implied') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('orchard') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('synth') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('evidence') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('gire') - 0.05, { set: 'room', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(triG, at('triangle') + 0.06, end('triangle') + 0.2, 785, 380);
  d.pop(isG, at('iser') + 0.06, end('iser') + 0.2, 780, 385);
  d.pop(impG, at('implied') + 0.06, end('implied') + 0.2, 785, 380);
  d.pop(orcG, at('orchard') + 0.06, end('synth') + 0.2, 780, 385);
  d.pop(evG, at('evidence') + 0.06, end('evidence') + 0.2, 780, 385);
  d.pop(girG, at('gire') + 0.06, end('gire') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('triangle') && t <= end('triangle') + 0.3) {
      nodes.forEach((ng, i) => op(ng, P(t, at('triangle') + 0.15 + i * 0.4, 0.35, pop)));
      const pa = P(t, mid('triangle', 0.35), 0.7, easeOut);
      a1.set(pa); a2.set(pa); a3.set(pa);
    }
    if (t >= at('iser') && t <= end('iser') + 0.3) {
      trArr.set(P(t, mid('iser', 0.45), 0.6, easeOut));
      op(gapBox, 0.35 + 0.65 * P(t, mid('iser', 0.52), 0.45, pop));
    }
    if (t >= at('orchard') && t <= end('synth') + 0.3) {
      const pImp = P(t, at('synth') + 0.15, 0.45, pop);
      const pRes = P(t, mid('synth', 0.42), 0.45, pop);
      op(hlImp, pImp); op(impCard, pImp);
      op(hlRes, pRes); op(resCard, pRes);
    }
    if (t >= at('evidence') && t <= end('evidence') + 0.3) {
      eRows.forEach((rg, i) => op(rg, P(t, at('evidence') + 0.25 + i * 0.45, 0.35, pop)));
      op(failBox, P(t, mid('evidence', 0.62), 0.35, pop));
    }
    if (t >= at('gire') && t <= end('gire') + 0.35) {
      lTags.forEach((ch, i) => op(ch, P(t, at('gire') + 0.1 + i * 0.18, 0.3, pop)));
      gireTiles.forEach((bg, i) => op(bg, P(t, mid('gire', 0.5) + i * 0.25, 0.35, pop)));
    }
  };
});
