/* Scene 4: 2.4 Four Translation Trade-Off Pillars & Courtyard Drama.
   Covers Register/Honorifics (vous/tu, usted/tú), Culturally Loaded Terms (saudade, mono no aware,
   hiraeth) + Camus's L'Étranger ("Mother died today" vs "Maman died today"), Acoustic Craft &
   Emily Wilson's 2017 Odyssey ("a complicated man"), Paratext + Vital IB Exam Rule, and the
   verbatim Courtyard Drama Translation A vs Translation B comparator. */
scene('nuance', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('voice'); d.who('dr_rao'); d.who('motif'); d.who('folio'); d.who('claire');

  // 1. Pillar 1: Register, Address & Honorifics ('register')
  const regG = G(d.fg);
  E('rect', { x: -358, y: -212, width: 716, height: 424, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, regG);
  T(regG, 0, -164, 'PILLAR 1 · REGISTER, ADDRESS & HONORIFICS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -124, width: 292, height: 176, rx: 16, fill: 'rgba(167,139,250,0.14)', stroke: IBLIT.violet, 'stroke-width': 2.5 }, regG);
  T(regG, -180, -86, 'SOURCE LANGUAGES', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(regG, -180, -48, '• French: **vous** vs **tu**\n• Spanish: **usted** vs **tú**\n• Status & age-marked\n  kinship titles', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 27 });

  const regArr = arrow(regG, -28, -36, 28, -36, { color: '#FFE45C', width: 5, head: 13 });

  E('rect', { x: 34, y: -124, width: 292, height: 176, rx: 16, fill: 'rgba(240,106,138,0.14)', stroke: IBLIT.accent, 'stroke-width': 2.5 }, regG);
  T(regG, 180, -86, 'MODERN ENGLISH "YOU"', { size: 18, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(regG, 180, -48, 'Flattens formal vs intimate\nshifts into one pronoun!\n\nTranslators compensate via\ndiction, tone or titles.', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });

  T(regG, 0, 118, 'Spot how **honorifics & register shifts** signal respect, intimacy, or irony!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 2. Pillar 2: Culturally Loaded Terms + Camus's L'Étranger ('idioms')
  const idiG = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, idiG);
  T(idiG, 0, -176, 'PILLAR 2 · CULTURALLY LOADED TERMS & IDIOMS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const idChips = [
    ['saudade (Portuguese)', 'Melancholic longing for\nan absent presence', '#38BDF8', -226, 198],
    ['mono no aware (Japanese)', 'Tender pathos at\nimpermanence', '#F06A8A', 0, 224],
    ['hiraeth (Welsh)', 'Ache for a home as\nremembered', '#56D69B', 226, 198],
  ].map(([head, desc, col, cx, bw]) => {
    const cg = G(idiG); tr(cg, cx, -88);
    E('rect', { x: -bw / 2, y: -54, width: bw, height: 108, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, 0, -22, head, { size: 13, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(cg, 0, 8, desc, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
    return cg;
  });

  // Camus L'Étranger case study below
  const camG = G(idiG); tr(camG, 0, 92);
  E('rect', { x: -328, y: -96, width: 656, height: 192, rx: 16, fill: 'rgba(245,183,49,0.1)', stroke: IBLIT.gold, 'stroke-width': 2.5 }, camG);
  T(camG, 0, -64, 'CAMUS\'S L\'ÉTRANGER (EXAMPLE TEXT): "Aujourd\'hui, maman est morte"', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('rect', { x: -304, y: -42, width: 288, height: 112, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2 }, camG);
  T(camG, -160, -12, 'Stuart Gilbert (1946)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(camG, -160, 16, '**"Mother died today"**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(camG, -160, 44, 'Sounds starkly clinical & formal', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 16, y: -42, width: 288, height: 112, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, camG);
  T(camG, 160, -12, 'Later Translators', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(camG, 160, 16, '**"Maman died today"**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(camG, 160, 44, 'Intimate register complicates Meursault!', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Pillar 3: Acoustic Craft, Wordplay & Metre ('metre')
  const metG = G(d.fg);
  E('rect', { x: -358, y: -206, width: 716, height: 412, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.sky, 'stroke-width': 4 }, metG);
  T(metG, 0, -158, 'PILLAR 3 · ACOUSTIC CRAFT, WORDPLAY & METRE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(metG, 0, -118, 'Rhyme schemes, syllable counts, puns & metre rarely map 1:1 across languages!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -326, y: -84, width: 652, height: 186, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: IBLIT.sky, 'stroke-width': 2.5 }, metG);
  T(metG, 0, -48, 'CASE STUDY: HOMER\'S THE ODYSSEY (EXAMPLE TEXT)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(metG, 0, -10, 'Emily Wilson\'s **2017** translation rendered Greek **polytropos** as', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  const wPill = chip(metG, '"a complicated man" · Brisk Iambic Pentameter', { size: 19, fill: '#0F172A', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(wPill, 0, 38);
  T(metG, 0, 82, 'Chose brisk contemporary cadence over Victorian archaism — reshaping heroism!', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  T(metG, 0, 152, 'Translators choose between **metrical cadence**, **vivid speech**, or **archaic grandeur**.', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 4. Pillar 4: Paratext & Vital IB Exam Rule ('paratext')
  const parG = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, parG);
  T(parG, 0, -166, 'PILLAR 4 · PARATEXT & VITAL IB EXAM RULE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const parItems = [
    ['Preface', -234], ['Introduction', -78], ['Footnotes', 78], ['Glossary', 234],
  ].map(([txt, cx]) => {
    const ch = chip(parG, txt, { size: 18, fill: 'rgba(20,184,166,0.2)', stroke: IBLIT.teal, sw: 2.5, color: '#5EEAD4', w: 142 });
    tr(ch, cx, -96);
    return ch;
  });
  T(parG, 0, -34, 'Log the translator\'s name, date & 2–3 preface notes in your Learner Portfolio!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  E('rect', { x: -326, y: 2, width: 306, height: 168, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, parG);
  T(parG, -173, 36, '✗  NEVER SPECULATE', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(parG, -173, 72, '"In the original Russian\nthis word is probably harsher"\n(Never guess languages\nyou cannot read!)', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });

  E('rect', { x: 20, y: 2, width: 306, height: 168, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, parG);
  T(parG, 173, 36, '✓  ANALYSE YOUR EDITION', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(parG, 173, 72, 'Cite visible cultural idioms,\nretained source terms,\nregister shifts & documented\ntranslator footnotes!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });

  // 5. Showpiece: Verbatim Courtyard Drama Translation A vs B ('courtyard' & 'subtext')
  const crtG = G(d.fg);
  E('rect', { x: -358, y: -226, width: 716, height: 452, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, crtG);
  T(crtG, 0, -184, 'COURTYARD DRAMA: TRANSLATION A vs B (VERBATIM)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -158, width: 656, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2 }, crtG);
  T(crtG, 0, -132, 'LITERAL GLOSS', { size: 13.5, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(crtG, 0, -104, '"Elder-brother, your roof holds much rain, yet no tea warms my hands."', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const trA = G(crtG); tr(trA, 0, -34);
  E('rect', { x: -328, y: -44, width: 656, height: 88, rx: 12, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, trA);
  T(trA, -304, -16, 'TRANSLATION A — DOMESTICATED', { size: 15, weight: 800, fill: '#FCA5A5' });
  T(trA, -304, 12, '"Brother, you\'re a rich man, yet you never show me any kindness."', { size: 17, weight: 700, fill: '#FFFFFF', font: FB });
  T(trA, -304, 34, 'Spells out blunt accusation — flattens restrained politeness & subtext', { size: 14, weight: 700, fill: '#CBD5E1', font: FB });

  const trB = G(crtG); tr(trB, 0, 74);
  E('rect', { x: -328, y: -48, width: 656, height: 96, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, trB);
  T(trB, -304, -20, 'TRANSLATION B — DEFT FOREIGNISATION', { size: 15, weight: 800, fill: '#56D69B' });
  T(trB, -304, 8, '"**Elder Brother**, your **wide eaves** shelter the rain, yet **no bowl warms my palms**."', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(trB, -304, 34, 'Hierarchical deference + household hospitality codes sharpen dramatic rebuke!', { size: 14, weight: 700, fill: '#E2E8F0', font: FB });

  const crtTags = [
    ['"Elder Brother" · Status', -224],
    ['"wide eaves" · Wealth', 0],
    ['"no bowl warms my palms"', 224],
  ].map(([txt, cx]) => {
    const ch = chip(crtG, txt, { size: 14.5, fill: 'rgba(245,183,49,0.16)', stroke: IBLIT.gold, sw: 2, color: '#FFE45C' });
    tr(ch, cx, 168);
    return ch;
  });

  d.shot(0, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('idioms') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('metre') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('paratext') - 0.05, { set: 'room', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('courtyard') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'neutral' } } })
    .shot(at('subtext') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'smug' } } });

  d.pop(regG, at('register') + 0.06, end('register') + 0.2, 780, 385);
  d.pop(idiG, at('idioms') + 0.06, end('idioms') + 0.2, 780, 385);
  d.pop(metG, at('metre') + 0.06, end('metre') + 0.2, 780, 385);
  d.pop(parG, at('paratext') + 0.06, end('paratext') + 0.2, 780, 385);
  d.pop(crtG, at('courtyard') + 0.06, end('subtext') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('register') && t <= end('register') + 0.3) {
      regArr.set(P(t, mid('register', 0.35), 0.5, easeOut));
    }
    if (t >= at('idioms') && t <= end('idioms') + 0.3) {
      idChips.forEach((cg, i) => op(cg, P(t, at('idioms') + 0.15 + i * 0.45, 0.35, pop)));
      op(camG, P(t, mid('idioms', 0.45), 0.4, pop));
    }
    if (t >= at('metre') && t <= end('metre') + 0.3) {
      op(wPill, P(t, mid('metre', 0.42), 0.4, pop));
    }
    if (t >= at('paratext') && t <= end('paratext') + 0.3) {
      parItems.forEach((ch, i) => op(ch, P(t, at('paratext') + 0.12 + i * 0.25, 0.3, pop)));
    }
    if (t >= at('courtyard') && t <= end('subtext') + 0.3) {
      op(trA, P(t, mid('courtyard', 0.3), 0.35, pop));
      op(trB, P(t, mid('courtyard', 0.62), 0.35, pop));
      crtTags.forEach((ch, i) => op(ch, P(t, at('subtext') + 0.25 + i * 0.45, 0.35, pop)));
    }
  };
});
