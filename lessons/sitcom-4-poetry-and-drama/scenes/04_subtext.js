/* Scene 4: 4.4 Subtext, dialogue dynamics & interior speech.
   Covers Naomi & David post-funeral discovery, SHOWPIECE Animated Subtext Iceberg
   (stichomythia, interruptions vs ellipses, Pinteresque beat/pause/silence), SHOWPIECE
   Stage Spotlight Comparator (Soliloquy vs Aside vs Dramatic Monologue), Three Irony Modes,
   unseen extract "The Ledger" (stichomythia + dramatic irony + fountain pen pause + downstage
   murmured aside), and the Subtext Translation Formula. */
scene('subtext', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('voice'); d.who('motif'); d.who('dr_rao'); d.who('claire'); d.who('folio');

  // 1. Naomi & David Discovery ('funeral')
  const funG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, funG);
  T(funG, 0, -180, 'SURFACE TRIVIA VS UNSPOKEN BATTLEFIELD (SUBTEXT)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -152, width: 652, height: 196, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: '#A78BFA', 'stroke-width': 2.5 }, funG);
  T(funG, -304, -118, '**NAOMI:** "You folded the programmes very neatly."', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(funG, -304, -84, '**DAVID:** (pause) "Someone had to."', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(funG, -304, -50, '**NAOMI:** "You **always** did love an orderly drawer."', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(funG, -304, -16, '**DAVID:** (longer pause) "At least nothing gets lost in mine."', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(funG, -304, 22, 'Literal topic: paper & drawers.  Actual war: coldness vs family duty!', { size: 15.5, weight: 800, fill: '#56D69B', font: FB });

  const subTags = [
    ['Loaded Qualifier', '"always" = recurring\naccusation', '#FFE45C', -216],
    ['Elliptical Reply', '"Someone had to"\n= clipped resentment', '#38BDF8', 0],
    ['Pinteresque Pause', 'Unspoken hostility\nfills the room', '#F06A8A', 216],
  ].map(([hd, bd, col, cx]) => {
    const tg = G(funG); tr(tg, cx, 130);
    E('rect', { x: -102, y: -54, width: 204, height: 108, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, tg);
    T(tg, 0, -24, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 4, bd, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 20 });
    return tg;
  });

  // 2. SHOWPIECE: Animated Subtext Iceberg & Dialogue Dynamics ('iceberg')
  const iceG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.sky, 'stroke-width': 4 }, iceG);
  T(iceG, 0, -186, 'THE SUBTEXT ICEBERG & DIALOGUE DYNAMICS', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Iceberg visual (x around -190)
  E('rect', { x: -332, y: -158, width: 278, height: 356, rx: 14, fill: 'rgba(2,132,199,0.12)', stroke: '#38BDF8', 'stroke-width': 2 }, iceG);
  // Tip above waterline
  E('polygon', { points: '-193,-138 -248,-46 -138,-46', fill: '#E0F2FE', stroke: '#38BDF8', 'stroke-width': 2.5 }, iceG);
  T(iceG, -193, -78, 'SPOKEN', { size: 14, weight: 800, anchor: 'middle', fill: '#0C4A6E' });
  T(iceG, -193, -58, 'SURFACE', { size: 13, weight: 800, anchor: 'middle', fill: '#0369A1' });
  // Waterline
  const waterL = E('line', { x1: -322, y1: -42, x2: -64, y2: -42, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, iceG);
  // Deep underwater mass
  E('polygon', { points: '-248,-38 -138,-38 -94,174 -292,174', fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 2.5 }, iceG);
  T(iceG, -193, 6, 'UNSPOKEN SUBTEXT', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(iceG, -193, 38, '• Concealed hostility', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(iceG, -193, 66, '• Guilt & evasion', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(iceG, -193, 94, '• Status & power bids', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(iceG, -193, 122, '• Body vs words clash', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(iceG, -193, 150, '• Dramatic irony gap', { size: 14, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Right: Three Dialogue Mechanics cards
  const dynCards = [
    ['STICHOMYTHIA', 'Rapid alternating single lines\n→ verbal fencing, rivalry, panic', '#F06A8A', -104],
    ['INTERRUPTIONS vs ELLIPSES', 'Dashes (— / /) = power dominance\nEllipses (...) = hesitation, collapse', '#F5B731', 16],
    ['PINTERESQUE PAUSES', 'Harold Pinter ("The Homecoming" [Ex.]):\nBeat → Pause → Oppressive Silence', '#56D69B', 136],
  ].map(([hd, bd, col, cy]) => {
    const cg = G(iceG); tr(cg, 146, cy);
    E('rect', { x: -186, y: -50, width: 372, height: 100, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, 0, -20, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 10, bd, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });
    return cg;
  });

  // 3. SHOWPIECE: Stage Spotlight Comparator (Soliloquy vs Aside vs Dramatic Monologue) ('speech')
  const spcG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, spcG);
  T(spcG, 0, -186, 'INTERIOR SPEECH · NEVER CONFUSE THESE THREE!', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const spCols = [
    ['SOLILOQUY', 'ALONE ON STAGE', 'Audience only hears', 'Unfiltered internal\ndeliberation or\nmoral conflict', '#F06A8A', -222],
    ['ASIDE', 'OTHERS ON STAGE', 'Audience only (unheard)', 'Instant conspiracy,\nsharp irony or\ncomic commentary', '#38BDF8', 0],
    ['DRAMATIC MONOLOGUE', 'SILENT AUDITOR', 'Auditor + audience hear', 'One-sided persuasion,\npower play or\nself-exposure', '#56D69B', 222],
  ];
  const spPanels = spCols.map(([hd, whoOn, hears, fn, col, cx], idx) => {
    const pg = G(spcG); tr(pg, cx, 10);
    E('rect', { x: -104, y: -158, width: 208, height: 320, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.8 }, pg);
    T(pg, 0, -126, hd, { size: idx === 2 ? 14 : 17, weight: 800, anchor: 'middle', fill: col });
    // Mini stage spotlight box
    E('rect', { x: -86, y: -106, width: 172, height: 88, rx: 10, fill: '#0F172A', stroke: 'rgba(255,255,255,0.18)', 'stroke-width': 1.5 }, pg);
    const cone = E('polygon', { points: idx === 0 ? '0,-106 -44,-18 44,-18' : (idx === 1 ? '32,-106 -14,-18 76,-18' : '-28,-106 -72,-18 18,-18'), fill: col, opacity: 0.28 }, pg);
    if (idx === 0) {
      E('circle', { cx: 0, cy: -44, r: 13, fill: col }, pg);
      T(pg, 0, -39, 'S', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });
    } else if (idx === 1) {
      E('circle', { cx: -46, cy: -68, r: 11, fill: '#64748B' }, pg);
      E('circle', { cx: -18, cy: -68, r: 11, fill: '#64748B' }, pg);
      E('circle', { cx: 36, cy: -34, r: 13, fill: col }, pg);
      T(pg, 36, -29, 'S', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });
    } else {
      E('circle', { cx: -28, cy: -48, r: 13, fill: col }, pg);
      T(pg, -28, -43, 'S', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });
      E('circle', { cx: 38, cy: -48, r: 12, fill: '#CBD5E1' }, pg);
      T(pg, 38, -43, 'L', { size: 11, weight: 800, anchor: 'middle', fill: '#0F172A' });
    }
    E('rect', { x: -86, y: -4, width: 172, height: 28, rx: 7, fill: col }, pg);
    T(pg, 0, 15, whoOn, { size: 12.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(pg, 0, 48, hears, { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(pg, 0, 82, fn, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 21 });
    return { pg, cone };
  });

  // 4. Three Irony Modes ('irony')
  const irnG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, irnG);
  T(irnG, 0, -168, 'DRAMATIC IRONY VS VERBAL & SITUATIONAL IRONY', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -136, width: 652, height: 142, rx: 16, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 3 }, irnG);
  T(irnG, 0, -96, 'DRAMATIC IRONY: AUDIENCE KNOWLEDGE > CHARACTER KNOWLEDGE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(irnG, -162, -46, 'In TRAGEDY → Dread & helplessness', { size: 16, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(irnG, 162, -46, 'In COMEDY → Satirical exposure', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(irnG, 0, -12, 'Spectators decode every blind boast or evasive assurance in real time!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -326, y: 26, width: 314, height: 144, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, irnG);
  T(irnG, -169, 64, 'VERBAL IRONY', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(irnG, -169, 102, 'Speaker deliberately says\nthe opposite of what they mean', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });

  E('rect', { x: 12, y: 26, width: 314, height: 144, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, irnG);
  T(irnG, 169, 64, 'SITUATIONAL IRONY', { size: 18, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(irnG, 169, 102, 'Actual outcome sharply\ninverts expected result', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });

  // 5. Worked Example: "The Ledger" Stichomythia + Dramatic Irony ('ledger1')
  const l1G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.rose, 'stroke-width': 4 }, l1G);
  T(l1G, 0, -182, 'UNSEEN DRAMA · "THE LEDGER" (STICHOMYTHIA + IRONY)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const ironBan = chip(l1G, 'DRAMATIC IRONY: Audience knows Julian transferred the deeds yesterday!', { size: 15.5, fill: '#9F1239', stroke: '#F06A8A', sw: 2.5, color: '#FFFFFF' });
  tr(ironBan, 0, -138);

  const stichRows = [
    ['VERA:', '"You signed the renewal with Harbour Trust?"', '#38BDF8', -72],
    ['JULIAN:', '"Every signature was dry before noon."', '#F06A8A', -10],
    ['VERA:', '"And the warehouse lease stays intact?"', '#38BDF8', 52],
    ['JULIAN:', '"Intact as the day Father drew it."', '#F06A8A', 114],
  ].map(([spk, line, col, yy]) => {
    const rg = G(l1G); tr(rg, 0, yy);
    E('rect', { x: -322, y: -24, width: 644, height: 48, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, -304, 6, spk, { size: 16, weight: 800, fill: col });
    T(rg, -214, 6, line, { size: 17, weight: 700, fill: '#FFFFFF', font: FB });
    return rg;
  });
  T(l1G, 0, 180, 'Rapid 4-line fencing + evasive legalism (never names the buyer!)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. "The Ledger" Pause + Silver Pen + Vera's Murmured Aside ('ledger2')
  const l2G = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.sky, 'stroke-width': 4 }, l2G);
  T(l2G, 0, -176, 'PAUSE, MICRO-ACTION & STRATEGIC DOWNSTAGE ASIDE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -144, width: 652, height: 130, rx: 14, fill: 'rgba(240,106,138,0.13)', stroke: '#F06A8A', 'stroke-width': 2.5 }, l2G);
  T(l2G, -304, -112, 'JULIAN (Pause. Straightens silver fountain pen parallel to blotter):', { size: 15.5, weight: 800, fill: '#FDA4AF', font: FB });
  T(l2G, -304, -76, '"You worry too much about paper, Vera."', { size: 20, weight: 800, fill: '#FFFFFF', font: FB });
  T(l2G, -304, -40, '→ Pinteresque pause + nervous prop-fiddling + condescending deflection!', { size: 15, weight: 700, fill: '#FFE45C', font: FB });

  const asideCard = G(l2G); tr(asideCard, 0, 96);
  E('rect', { x: -326, y: -88, width: 652, height: 176, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, asideCard);
  T(asideCard, -304, -54, 'VERA (turning slightly downstage, murmured ASIDE to audience):', { size: 15.5, weight: 800, fill: '#7DD3FC', font: FB });
  T(asideCard, -304, -16, '"And you have never once looked at my face while lying."', { size: 19.5, weight: 800, fill: '#FFFFFF', font: FB });
  T(asideCard, -304, 24, '✓  Julian stays onstage (unheard) → ASIDE, not soliloquy!', { size: 15.5, weight: 800, fill: '#56D69B', font: FB });
  T(asideCard, -304, 54, '✓  Reframes Vera from naive victim into watchful tactician!', { size: 15.5, weight: 700, fill: '#BAE6FD', font: FB });

  // 7. Subtext Translation Formula ('decode')
  const decG = iblitCard(d.fg,
    '**SUBTEXT TRANSLATION FORMULA (CRITERION A & B):**\n\n**Subtext** = Unspoken Motive / Status Bid − Literal Surface Utterance\n\n• **Essay stem:** "On the surface this polite inquiry suggests…, yet the accompanying **pause** and **deflection** expose…"\n• Audiences lean forward when they decode concealed truth themselves!',
    { w: 710, size: 22, tab: 'FOLIO EXAM ENGINE', tabCol: '#0F766E', stroke: IBLIT.teal, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('iceberg') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('speech') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('irony') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('ledger1') - 0.05, { set: 'stage', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ledger2') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('decode') - 0.05, { set: 'room', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(funG, at('funeral') + 0.06, end('funeral') + 0.2, 780, 385);
  d.pop(iceG, at('iceberg') + 0.06, end('iceberg') + 0.2, 780, 385);
  d.pop(spcG, at('speech') + 0.06, end('speech') + 0.2, 780, 385);
  d.pop(irnG, at('irony') + 0.06, end('irony') + 0.2, 780, 385);
  d.pop(l1G, at('ledger1') + 0.06, end('ledger1') + 0.2, 780, 385);
  d.pop(l2G, at('ledger2') + 0.06, end('ledger2') + 0.2, 780, 385);
  d.pop(decG, at('decode') + 0.06, end('decode') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('funeral') && t <= end('funeral') + 0.3) {
      subTags.forEach((tg, i) => op(tg, P(t, mid('funeral', 0.45) + i * 0.4, 0.35, pop)));
    }
    if (t >= at('iceberg') && t <= end('iceberg') + 0.3) {
      attr(waterL, 'stroke-dashoffset', (t * 18) % 26);
      dynCards.forEach((cg, i) => op(cg, P(t, at('iceberg') + 0.2 + i * 0.65, 0.35, pop)));
    }
    if (t >= at('speech') && t <= end('speech') + 0.3) {
      spPanels.forEach(({ pg, cone }, i) => {
        op(pg, P(t, at('speech') + 0.15 + i * 0.6, 0.35, pop));
        op(cone, 0.2 + 0.15 * wave(t, 1.3, i * 0.33));
      });
    }
    if (t >= at('ledger1') && t <= end('ledger1') + 0.3) {
      stichRows.forEach((rg, i) => op(rg, P(t, at('ledger1') + 0.45 + i * 0.45, 0.3, pop)));
    }
    if (t >= at('ledger2') && t <= end('ledger2') + 0.3) {
      op(asideCard, P(t, mid('ledger2', 0.48), 0.4, pop));
    }
  };
});
