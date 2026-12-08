/* Scene 0: Cold open (no card). IB Lit Seminar L1: Claire's 4-error timed mock sheet ->
   Dr Rao slams PLAN BEFORE PEN! stamp -> Motif animated 15-Min C-A-M-T bars ->
   Voice HL 65+65+5 & Form Switch shield -> Folio Paper 2 Non-Overlap & Weave shield ->
   Claire stopwatch panic -> CLOSE READING CRISIS Episode 7 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = iblitDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 21, fill: o.fill || 'rgba(26,18,36,0.95)', stroke: o.stroke || IBLIT.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', iblitRoom(d.bg));
  d.add('title', iblitTitle(d.bg, 'Episode 7: Beat the Clock'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const cLoc = pill('External Exams: SL 70% (P1 35% + P2 35%)  ·  HL 60% (P1 35% + P2 25%)', { size: 20, stroke: IBLIT.accent });

  const cClaire = iblitCard(d.fg,
    '1. Started Paper 1 at **minute 2** (stanza-by-stanza summary!)\n2. Spent **85 min** on HL Passage 1 (panicked on Passage 2!)\n3. **Block Paper 2** reusing IO novel + **"This shows"** × 9!',
    { w: 700, size: 22.5, tab: "CLAIRE'S TIMED MOCK SLIP", tabCol: '#BE185D', stroke: IBLIT.accent, boldFill: '#FFE45C' });

  const stmp = iblitStamp(d.fg, 'PLAN BEFORE PEN!', '#EF4444');

  // Motif: Animated 15-Minute C-A-M-T Pipeline Bars
  const motG = G(d.fg);
  E('rect', { x: -350, y: -205, width: 700, height: 410, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, motG);
  T(motG, 0, -160, '15-MINUTE C-A-M-T PLANNING PIPELINE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mRows = [
    ['0–4m', 'C · Cold Read', 'Map central tension & tonal shift', '#38BDF8', -96, 0.27],
    ['4–9m', 'A · Annotate GQ', 'Tag 3–4 authorial craft clusters', '#A78BFA', -26, 0.60],
    ['9–13m', 'M · Map 3 Moves', 'Group conceptually (start ↔ end)', '#22C55E', 44, 0.87],
    ['13–15m', 'T · Thesis', 'Tension thesis + 3 topic claims', '#F06A8A', 114, 1.0],
  ];
  const mBars = mRows.map(([winTxt, head, desc, col, yy, frac]) => {
    const rg = G(motG); tr(rg, 0, yy);
    E('rect', { x: -320, y: -28, width: 640, height: 56, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.2 }, rg);
    E('rect', { x: -306, y: -18, width: 88, height: 36, rx: 8, fill: col }, rg);
    T(rg, -262, 6, winTxt, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -204, -3, head, { size: 17.5, weight: 800, fill: '#FFFFFF' });
    T(rg, -204, 17, desc, { size: 14, weight: 700, fill: '#CBD5E1', font: FB });
    E('rect', { x: 184, y: -9, width: 120, height: 18, rx: 9, fill: 'rgba(255,255,255,0.12)' }, rg);
    const fill = E('rect', { x: 184, y: -9, width: 0, height: 18, rx: 9, fill: col }, rg);
    return { rg, fill, maxW: 120 * frac };
  });
  T(motG, 0, 176, 'Never start writing at minute 2 — **15 minutes upfront** unlocks Band 5 Crit C!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // Voice: HL 65+65+5 & Form Switch card
  const cVoice = iblitCard(d.fg,
    '**HL PAPER 1 [HL ONLY]: 2h 15m (135m) · BOTH PASSAGES · 40 MARKS**\n• **65m Essay 1** (15m plan + 50m write) → **HARD STOP at minute 65!**\n• Switch **form toolkits** completely (Poetry · Drama · Prose · Non-Fiction)\n• **65m Essay 2** (full 15m plan + 50m write) + **5m final buffer**!',
    { w: 700, size: 21, tab: "VOICE'S HL 65+65+5 RULE", tabCol: '#6D28D9', stroke: IBLIT.violet, boldFill: '#FFE45C' });

  // Folio: Paper 2 Non-Overlap & Weave Shield
  const cFolio = iblitCard(d.fg,
    '**PAPER 2 (SL 35% / HL 25%): 1h 45m · CLOSED BOOK · 25 MARKS**\n• **May 2026 grid:** A (5) · B1 (5) · B2 (5) · C (5) · D (5) → **B1+B2 = 40%!**\n• **Non-Overlap Rule:** zero reuse of IO (2) or HL Essay [HL] (1) works\n• **Integrated Point-by-Point:** weave BOTH works ~50/50 every movement!',
    { w: 700, size: 20.5, tab: "FOLIO'S PAPER 2 SHIELD", tabCol: '#0F766E', stroke: IBLIT.teal, boldFill: '#56D69B' });

  const cTimer = pill('STOPWATCH ARMED  ·  PLAN FIRST, WRITE SECOND!', { size: 21, fill: '#881337', stroke: '#F06A8A' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('claire1') - 0.05, { set: 'room', cast: { claire: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('rao1') - 0.05, { set: 'room', cast: { dr_rao: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, claire: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('motif1') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('voice1') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('folio1') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('claire2') - 0.05, { set: 'room', cast: { claire: { x: 245, y: 495, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      claire: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_rao: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      motif: { x: 600, y: 635, s: 0.44, mood: 'happy' },
      voice: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      folio: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('claire', at('claire1') + 0.1, 2.7);
  d.lower('dr_rao', at('rao1') + 0.1, 2.7);
  d.lower('motif', at('motif1') + 0.1, 2.7);
  d.lower('voice', at('voice1') + 0.1, 2.7);
  d.lower('folio', at('folio1') + 0.1, 2.7);
  d.shake(at('rao1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.2, 600, 545);
  d.pop(cClaire, at('claire1') + 0.08, end('claire1') + 0.15, 775, 355);
  d.pop(stmp, at('rao1') + 0.12, end('rao1') + 0.2, 615, 290);
  d.pop(motG, at('motif1') + 0.06, end('motif1') + 0.15, 785, 380);
  d.pop(cVoice, at('voice1') + 0.08, end('voice1') + 0.15, 785, 365);
  d.pop(cFolio, at('folio1') + 0.08, end('folio1') + 0.15, 785, 365);
  d.pop(cTimer, at('claire2') + 0.08, end('claire2') + 0.15, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('rao1') && t < at('motif1')) stmp.set(P(t, at('rao1') + 0.12, 0.35, linear));
    if (t >= at('motif1') && t < at('voice1')) {
      mBars.forEach(({ rg, fill, maxW }, i) => {
        const p = P(t, at('motif1') + 0.15 + i * 0.45, 0.45, easeOut);
        op(rg, clamp(p * 2.5));
        attr(fill, 'width', Math.max(0, maxW * p));
      });
    }
  };
});
