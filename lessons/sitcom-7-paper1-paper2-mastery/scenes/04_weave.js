/* Scene 4: 7.4 Paper 2 — Integrated A↔B Comparative Weave.
   Covers Block-by-Block Trap vs Integrated Point-by-Point (50/50), Unseen Prompt + Ibsen/Ishiguro
   [Example texts — not set texts], Nuanced Comparative Thesis, SHOWPIECE Animated A↔B Comparative
   Weave across Move 1 (Curating the mask), Move 2 (Cracks under crisis), Move 3 (Divergent endings),
   and Precision Comparative Connectives & Cross-Form vs Same-Form Strategy. */
scene('weave', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('folio'); d.who('voice'); d.who('motif'); d.who('claire');

  // 1. Block-by-Block Trap vs Integrated Point-by-Point ('trap')
  const trG = iblitCompare(d.fg,
    { title: '✗  BLOCK-BY-BLOCK TRAP', col: '#FF6B6B',
      body: '• Pages 1–3: **Only Work 1**\n• One weak bridge: "Similarly, in Work 2..."\n• Pages 4–6: **Only Work 2** (or 70/30 split)\n• Caps Criteria **A, B2 & C**!' },
    { title: '✓  INTEGRATED A↔B WEAVE', col: '#56D69B',
      body: '• Every movement pairs **Work 1 ↔ Work 2**\n• ~**50/50 balance** on every single page\n• Evaluates & compares craft continuously\n• Unlocks **B1 + B2 (40%)** & Band 5!' },
    { w: 720 });

  // 2. Unseen Prompt & Cross-Form Example Pair ('prompt')
  const prG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, prG);
  T(prG, 0, -172, 'WORKED PAPER 2 PROMPT & CROSS-FORM PAIR', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -144, width: 648, height: 96, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#64748B', 'stroke-width': 2 }, prG);
  T(prG, 0, -112, '"In what ways and to what effect do two works you have studied', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(prG, 0, -84, 'explore the tension between public performance and private selfhood?"', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(prG, 0, -58, 'Example texts — not set texts (frameworks transfer to ANY two studied works)', { size: 13, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  const w1 = G(prG); tr(w1, -166, 56);
  E('rect', { x: -152, y: -82, width: 304, height: 164, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, w1);
  T(w1, 0, -50, 'WORK 1 · DRAMA (TRANSLATED)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(w1, 0, -12, "Henrik Ibsen's", { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(w1, 0, 18, "A Doll's House", { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(w1, 0, 54, 'Naturalist staging · props · sound', { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const w2 = G(prG); tr(w2, 166, 56);
  E('rect', { x: -152, y: -82, width: 304, height: 164, rx: 16, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 3 }, w2);
  T(w2, 0, -50, 'WORK 2 · PROSE FICTION', { size: 14.5, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(w2, 0, -12, "Kazuo Ishiguro's", { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(w2, 0, 18, 'The Remains of the Day', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(w2, 0, 54, 'Unreliable first-person retrospection', { size: 14, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  T(prG, 0, 56, '↔', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Nuanced Comparative Thesis ('thesis2')
  const th2G = iblitCard(d.fg,
    '**BAND 5 COMPARATIVE THESIS (SIMILARITY + FORM DIVERGENCE):**\nWhile **both** Ibsen and Ishiguro expose how rigid social roles hollow out authentic selfhood:\n• **Ibsen\'s naturalist staging** visibly fractures domestic performance toward **public rupture**\n• **Whereas Ishiguro\'s guarded narration** mirrors self-deception so emotional recognition arrives **too late to liberate** Stevens!',
    { w: 710, size: 19.5, tab: 'NUANCED COMPARATIVE THESIS', tabCol: '#6D28D9', stroke: IBLIT.violet, boldFill: '#FFE45C' });

  // 4. SHOWPIECE: Animated Integrated A↔B Comparative Loom (persists across move1 -> move2 -> move3!)
  const loomG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: IBLIT.teal, 'stroke-width': 4 }, loomG);
  T(loomG, 0, -184, 'INTEGRATED POINT-BY-POINT COMPARATIVE LOOM', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(loomG, -172, -150, "IBSEN · A Doll's House (Drama)", { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(loomG, 172, -150, 'ISHIGURO · Remains of the Day (Prose)', { size: 15, weight: 800, anchor: 'middle', fill: '#F9A8D4' });

  const moves = [
    ['MOVE 1 · CURATING THE MASK', 'Nora: playful diminutives &\nhidden macaroons (dramatic irony)', 'Stevens: formal diction &\n"dignity" euphemisms masking pain', '#38BDF8', -78],
    ['MOVE 2 · CRACKS UNDER CRISIS', 'Frantic tarantella dance\nexternalising panic on stage', 'Digressive narrative evasions\nwhile his father falls ill', '#F5B731', 34],
    ['MOVE 3 · DIVERGENT ENDINGS', 'Offstage slamming door →\nprovokes bourgeois critique', 'Quiet dusk bench reflection →\nelegiac (mournful) unease', '#56D69B', 146],
  ];
  const mRows = moves.map(([hd, leftT, rightT, col, yy]) => {
    const mg = G(loomG); tr(mg, 0, yy);
    const pillH = chip(mg, hd, { size: 13.5, fill: col, color: '#0F172A', h: 26, padX: 16 });
    tr(pillH, 0, -40);
    E('rect', { x: -326, y: -24, width: 294, height: 64, rx: 12, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2 }, mg);
    T(mg, -179, 0, leftT, { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });
    E('rect', { x: 32, y: -24, width: 294, height: 64, rx: 12, fill: 'rgba(240,106,138,0.12)', stroke: '#F06A8A', 'stroke-width': 2 }, mg);
    T(mg, 179, 0, rightT, { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });
    const bridge = arrow(mg, -28, 8, 28, 8, { color: '#FFE45C', width: 4, head: 11 });
    return { mg, bridge };
  });

  // 5. Precision Connectives & Cross-Form vs Same-Form ('pivots')
  const pvG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, pvG);
  T(pvG, 0, -166, 'PRECISION PIVOTS & FORM COMPARISON STRATEGY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const conns = [
    ['whereas', -240, -96], ['conversely', -82, -96], ['by contrast', 82, -96], ['analogously', 242, -96],
    ['yet while both writers...', -145, -34], ['diverges in form because...', 145, -34],
  ];
  const cnEls = conns.map(([w, cx, cy]) => {
    const ch = chip(pvG, w, { size: 16, fill: 'rgba(20,184,166,0.22)', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
    tr(ch, cx, cy);
    return ch;
  });

  E('rect', { x: -324, y: 20, width: 648, height: 156, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#A78BFA', 'stroke-width': 2.5 }, pvG);
  T(pvG, 0, 52, 'SAME-FORM vs CROSS-FORM ON PAPER 2?', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(pvG, 0, 84, 'Neither is privileged by the IB — exploit divergence consciously:', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pvG, 0, 114, '• **Same-form:** sharp contrast in convention-breaking (e.g. 2 plays)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });
  T(pvG, 0, 144, '• **Cross-form:** how medium itself shifts intimacy & distance!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('prompt') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('thesis2') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('move1') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('move2') - 0.05, { set: 'stage', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('move3') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('pivots') - 0.05, { conf: 'dr_rao', cast: { dr_rao: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(trG, at('trap') + 0.06, end('trap') + 0.15, 780, 385);
  d.pop(prG, at('prompt') + 0.06, end('prompt') + 0.15, 780, 385);
  d.pop(th2G, at('thesis2') + 0.06, end('thesis2') + 0.15, 785, 385);
  d.pop(loomG, at('move1') + 0.06, end('move3') + 0.15, 780, 388);
  d.pop(pvG, at('pivots') + 0.06, S.D + 10, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('prompt') && t <= end('prompt') + 0.3) {
      op(w1, P(t, at('prompt') + 0.3, 0.4, pop));
      op(w2, P(t, mid('prompt', 0.55), 0.4, pop));
    }
    if (t >= at('move1') && t <= end('move3') + 0.3) {
      const mTimes = [at('move1'), at('move2'), at('move3')];
      mRows.forEach(({ mg, bridge }, i) => {
        const p = P(t, mTimes[i] + 0.15, 0.45, pop);
        op(mg, clamp(p));
        bridge.set(P(t, mTimes[i] + 0.45, 0.5, easeOut));
      });
    }
    if (t >= at('pivots') && t <= S.D + 2) {
      cnEls.forEach((ch, i) => op(ch, P(t, at('pivots') + 0.15 + i * 0.4, 0.3, pop)));
    }
  };
});
