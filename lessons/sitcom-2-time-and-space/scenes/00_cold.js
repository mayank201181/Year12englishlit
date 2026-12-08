/* Scene 0: Cold open (no card). IB Lit Seminar L1: Claire's 4 AoE 2 blunders ->
   Dr Rao CONTEXT DUMP stamp + shake -> Motif animated Dual-Horizon Model preview ->
   Voice Translation Bridge teaser -> Folio SL/HL & AoE 2 roadmap -> Claire red-pen panic ->
   CLOSE READING CRISIS Episode 2 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = iblitDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(26,18,36,0.95)', stroke: o.stroke || IBLIT.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', iblitRoom(d.bg));
  d.add('title', iblitTitle(d.bg, 'Episode 2: Out of Context'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const cLoc = pill('IB Lit Seminar L1 · Singapore · AoE 2: Time & Space (SL & HL)', { stroke: IBLIT.accent });

  const cClaire = iblitCard(d.fg,
    '1. **150-word Victorian history dump** before mentioning the text\n2. Guessed **what the author wanted** (intentional fallacy)\n3. Treated a **translated play** as native English\n4. "The house is dark and sad" (literal backdrop!)',
    { w: 710, size: 22.5, tab: "CLAIRE'S AOE 2 DRAFT", tabCol: '#BE185D', stroke: IBLIT.accent, boldFill: '#FFE45C' });

  const stmp = iblitStamp(d.fg, 'CONTEXT DUMP!', '#EF4444');

  // Showpiece preview: Animated Mini Dual-Horizon Pipeline
  const dhG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, dhG);
  T(dhG, 0, -158, 'THE DUAL-HORIZON MODEL (AOE 2 CORE)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const dhBoxes = [
    ['PRODUCTION', 'Era · Norms\nCensorship\nGenre codes', '#F06A8A', -232],
    ['FIXED TEXT', 'Diction · Irony\nForm · Silences\n(Anchor here!)', '#F5B731', 0],
    ['RECEPTION', 'Diachronic (eras)\nSynchronic (places)\nNew lenses', '#38BDF8', 232],
  ].map(([head, body, col, cx]) => {
    const bg = G(dhG); tr(bg, cx, -12);
    E('rect', { x: -96, y: -104, width: 192, height: 208, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, bg);
    T(bg, 0, -64, head, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, -16, body, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 27 });
    return bg;
  });
  const dhArr1 = arrow(dhG, -130, -12, -100, -12, { color: '#F06A8A', width: 5, head: 13 });
  const dhArr2 = arrow(dhG, 100, -12, 130, -12, { color: '#38BDF8', width: 5, head: 13 });
  T(dhG, 0, 152, 'Meaning emerges where **historical horizons** meet **textual craft**!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const cVoice = iblitCard(d.fg,
    '**TRANSLATION IS INTERPRETIVE CRAFT:**\n• Never treat a translated work as transparent glass!\n• Weigh Lawrence Venuti\'s spectrum: **Foreignisation** (source texture) ⟷ **Domestication** (target fluency).',
    { w: 710, size: 23, tab: "VOICE'S WARNING", tabCol: '#6D28D9', stroke: IBLIT.violet, boldFill: '#FFE45C' });

  const cFolio = iblitCard(d.fg,
    '**AOE 2 ROADMAP + TRANSLATION COUNTS:**\n• **SL:** min **2 translated** (of 7) · **HL [HL]:** min **3 translated** (of 10)\n• **Dual Horizons** · **Symbolic Space** · **Translation Nuance**\n• **Zero Fallacy:** Anchor every contextual claim in textual craft!',
    { w: 710, size: 22.5, tab: "FOLIO'S SHIELD", tabCol: '#0F766E', stroke: IBLIT.teal, boldFill: '#56D69B' });

  const cErase = pill('EMERGENCY RED PEN · DELETE HISTORY DUMP!', { size: 23, fill: '#881337', stroke: '#F06A8A' });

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

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cClaire, at('claire1') + 0.08, end('claire1') + 0.2, 775, 355);
  d.pop(stmp, at('rao1') + 0.12, end('rao1') + 0.25, 615, 295);
  d.pop(dhG, at('motif1') + 0.06, end('motif1') + 0.2, 785, 370);
  d.pop(cVoice, at('voice1') + 0.08, end('voice1') + 0.2, 785, 355);
  d.pop(cFolio, at('folio1') + 0.08, end('folio1') + 0.2, 785, 355);
  d.pop(cErase, at('claire2') + 0.08, end('claire2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('rao1') && t < at('motif1')) stmp.set(P(t, at('rao1') + 0.12, 0.35, linear));
    if (t >= at('motif1') && t < at('voice1')) {
      dhBoxes.forEach((bg, i) => op(bg, P(t, at('motif1') + 0.15 + i * 0.55, 0.4, pop)));
      dhArr1.set(P(t, at('motif1') + 0.55, 0.4, easeOut));
      dhArr2.set(P(t, at('motif1') + 1.15, 0.4, easeOut));
    }
  };
});
