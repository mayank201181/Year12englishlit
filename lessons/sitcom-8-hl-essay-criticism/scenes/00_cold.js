/* Scene 0: Cold open (no card). IB Lit Seminar L1: Claire's disastrous 1,690-word HL Essay draft ->
   Dr Rao slams STOP AT 1,500! stamp -> Folio Non-Overlap Lock card ->
   Motif animated C-F-T-E Funnel bars -> Voice 6 Critical Lenses preview ->
   Claire grabs red pen + Learner Portfolio -> CLOSE READING CRISIS Episode 8 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = iblitDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 20, fill: o.fill || 'rgba(26,18,36,0.95)', stroke: o.stroke || IBLIT.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', iblitRoom(d.bg));
  d.add('title', iblitTitle(d.bg, 'Episode 8: Line of Inquiry (HL Only)'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const cLoc = pill('[HL ONLY] External Coursework · 20% HL · 1,200–1,500w · 20 Marks (A5/B5/C5/D5)', { size: 19, stroke: IBLIT.accent });

  const cClaire = iblitCard(d.fg,
    '1. Title: **"Power in My IO Novel"** (illegal overlap + static noun!)\n2. **1,690 words** (190 words past the 1,500-word ceiling!)\n3. **Six theorists** in Para 1 + **50-word block quotes** from **Ch. 1 only**!',
    { w: 700, size: 22, tab: "CLAIRE'S DRAFT 1 DISASTER [HL]", tabCol: '#BE185D', stroke: IBLIT.accent, boldFill: '#FFE45C' });

  const stmp = iblitStamp(d.fg, 'STOP AT 1,500!', '#EF4444');

  // Folio: Non-Overlap Lock preview
  const cFolio = iblitCard(d.fg,
    '**STRICT HL NON-OVERLAP LOCK (MIN 10 STUDIED WORKS)**\n• **Individual Oral (20%):** 2 works (1 English + 1 Translated) → LOCKED\n• **HL Essay (20% · HL):** **1 distinct work** (English OR Translated) → LOCKED\n• **Paper 2 Pool (25%):** 7+ fresh works → ZERO reuse of IO or HLE!',
    { w: 700, size: 20.5, tab: "FOLIO'S NON-OVERLAP LOCK", tabCol: '#0F766E', stroke: IBLIT.teal, boldFill: '#56D69B' });

  // Motif: Animated C-F-T-E Funnel Progress Bars
  const motG = G(d.fg);
  E('rect', { x: -350, y: -205, width: 700, height: 410, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, motG);
  T(motG, 0, -162, 'C-F-T-E BAND 5 LINE OF INQUIRY ENGINE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mRows = [
    ['C', 'Concept Anchor', 'One of 7 IB Concepts as diagnostic verb', '#38BDF8', -96, 0.35],
    ['F', 'Form & Craft', 'Authorial choices: syntax, props, voice', '#A78BFA', -26, 0.62],
    ['T', 'Arguable Tension', 'Productive friction (never yes / no!)', '#F06A8A', 44, 0.85],
    ['E', 'Entire Work Arc', 'Weave 2–8w micro-quotes start → end', '#22C55E', 114, 1.0],
  ];
  const mBars = mRows.map(([ltr, head, desc, col, yy, frac]) => {
    const rg = G(motG); tr(rg, 0, yy);
    E('rect', { x: -320, y: -28, width: 640, height: 56, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.2 }, rg);
    E('rect', { x: -306, y: -18, width: 52, height: 36, rx: 8, fill: col }, rg);
    T(rg, -280, 6, ltr, { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -238, -3, head, { size: 17.5, weight: 800, fill: '#FFFFFF' });
    T(rg, -238, 17, desc, { size: 14, weight: 700, fill: '#CBD5E1', font: FB });
    E('rect', { x: 184, y: -9, width: 120, height: 18, rx: 9, fill: 'rgba(255,255,255,0.12)' }, rg);
    const fill = E('rect', { x: 184, y: -9, width: 0, height: 18, rx: 9, fill: col }, rg);
    return { rg, fill, maxW: 120 * frac };
  });
  T(motG, 0, 176, 'Replace static themes with **Concept + Form + Tension + Entire Work**!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // Voice: 6 Critical Lenses (Optional Critics) card
  const cVoice = iblitCard(d.fg,
    '**GOLDEN IB RULE: SECONDARY CRITICS ARE OPTIONAL!**\n• Never write a jargon-heavy mini **Extended Essay** literature review\n• Use **6 lenses** (Feminist · Postcolonial · Marxist · Psychoanalytic · Ecocritical · Narratological) as sharp analytical questions!',
    { w: 700, size: 20.5, tab: "VOICE'S CRITICAL PRISM", tabCol: '#6D28D9', stroke: IBLIT.violet, boldFill: '#FFE45C' });

  const cRedPen = pill('RED PEN + LEARNER PORTFOLIO ARMED!', { size: 21, fill: '#881337', stroke: '#F06A8A' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('claire1') - 0.05, { set: 'room', cast: { claire: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('rao1') - 0.05, { set: 'room', cast: { dr_rao: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, claire: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('folio1') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('motif1') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('voice1') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 435, s: 1.0, mood: 'smug' } } })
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
  d.lower('folio', at('folio1') + 0.1, 2.7);
  d.lower('motif', at('motif1') + 0.1, 2.7);
  d.lower('voice', at('voice1') + 0.1, 2.7);
  d.shake(at('rao1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.2, 600, 545);
  d.pop(cClaire, at('claire1') + 0.08, end('claire1') + 0.15, 775, 355);
  d.pop(stmp, at('rao1') + 0.12, end('rao1') + 0.2, 615, 290);
  d.pop(cFolio, at('folio1') + 0.08, end('folio1') + 0.15, 785, 365);
  d.pop(motG, at('motif1') + 0.06, end('motif1') + 0.15, 785, 380);
  d.pop(cVoice, at('voice1') + 0.08, end('voice1') + 0.15, 785, 365);
  d.pop(cRedPen, at('claire2') + 0.08, end('claire2') + 0.15, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('rao1') && t < at('folio1')) stmp.set(P(t, at('rao1') + 0.12, 0.35, linear));
    if (t >= at('motif1') && t < at('voice1')) {
      mBars.forEach(({ rg, fill, maxW }, i) => {
        const p = P(t, at('motif1') + 0.12 + i * 0.42, 0.42, easeOut);
        op(rg, clamp(p * 2.5));
        attr(fill, 'width', Math.max(0, maxW * p));
      });
    }
  };
});
