/* Scene 0: Cold open (no card). IB Lit Seminar L1: Claire's 4-error IO prep sheet ->
   Dr Rao slams FOCUS THE LENS! stamp -> Motif Concept-to-Craft Ignition Bar ->
   Voice 3-Gate Global Issue Lens -> Folio 15-Minute IO Balance Shield ->
   Claire scissors panic -> CLOSE READING CRISIS Episode 6 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = iblitDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(26,18,36,0.95)', stroke: o.stroke || IBLIT.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', iblitRoom(d.bg));
  d.add('title', iblitTitle(d.bg, 'Episode 6: Focus the Lens'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const cLoc = pill('IB Lit Seminar L1 · Concepts, Global Issues & Individual Oral (SL 30% / HL 20%)', { size: 20, stroke: IBLIT.accent });

  const cClaire = iblitCard(d.fg,
    '1. "This poem explores the IB concepts of **Identity and Culture**..."\n2. Global Issue: "**Politics, power and justice**" (Field, not GI!)\n3. **46-line** highlighted extracts + **7 minutes** on Work 1!',
    { w: 700, size: 23, tab: "CLAIRE'S IO PREP SLIP", tabCol: '#BE185D', stroke: IBLIT.accent, boldFill: '#FFE45C' });

  const stmp = iblitStamp(d.fg, 'FOCUS THE LENS!', '#EF4444');

  // Motif: Animated Concept-to-Craft Ignition Bar
  const motG = G(d.fg);
  E('rect', { x: -350, y: -200, width: 700, height: 400, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, motG);
  T(motG, 0, -152, 'THE 7 CENTRAL CONCEPTS: VERBS IN DISGUISE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mRows = [
    ['BAND 2', 'Static Label', '"Explores Identity and Culture"', '#EF4444', -80, 0.30],
    ['BAND 3–4', 'Named Feature', '"Uses imagery to show culture"', '#F59E0B', 14, 0.62],
    ['BAND 5', 'Active How Lens', 'Choice + Verb + Concept + Tension', '#22C55E', 108, 1.0],
  ];
  const mBars = mRows.map(([band, head, desc, col, yy, frac]) => {
    const rg = G(motG); tr(rg, 0, yy);
    E('rect', { x: -320, y: -36, width: 640, height: 72, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('rect', { x: -304, y: -22, width: 112, height: 44, rx: 10, fill: col }, rg);
    T(rg, -248, 7, band, { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -176, -5, head, { size: 19, weight: 800, fill: '#FFFFFF' });
    T(rg, -176, 19, desc, { size: 15, weight: 700, fill: '#CBD5E1', font: FB });
    E('rect', { x: 184, y: -11, width: 118, height: 22, rx: 11, fill: 'rgba(255,255,255,0.12)' }, rg);
    const fill = E('rect', { x: 184, y: -11, width: 0, height: 22, rx: 11, fill: col }, rg);
    return { rg, fill, maxW: 118 * frac };
  });
  T(motG, 0, 174, 'Ask **HOW** craft constructs conceptual tension — never drop passive labels!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // Voice: 3-Gate Global Issue Lens preview
  const cVoice = iblitCard(d.fg,
    '**5 FIELDS = SPRINGBOARDS ONLY · 3 MANDATORY IB GATES:**\n• **Gate 1:** Wide-scale significance (not a private quirk)\n• **Gate 2:** Transnational (crosses borders, cultures & eras)\n• **Gate 3:** Felt intimately in **everyday local contexts**!',
    { w: 700, size: 23, tab: "VOICE'S 3-GATE LENS", tabCol: '#6D28D9', stroke: IBLIT.violet, boldFill: '#FFE45C' });

  // Folio: 15-Minute IO Balance Shield
  const cFolio = iblitCard(d.fg,
    '**INDIVIDUAL ORAL ARCHITECTURE (40 MARKS · A10 B10 C10 D10):**\n• **1 Original English + 1 Translated** · Zero overlap (P2 / HL Essay)\n• Clean extracts **≤40 lines** · **≤10 bullet** cues · **10m talk + 5m Q&A**\n• Weighting: **SL 30%** (≥7 works) · **HL 20%** (≥10 works + HL Essay)',
    { w: 700, size: 22, tab: "FOLIO'S IO SHIELD", tabCol: '#0F766E', stroke: IBLIT.teal, boldFill: '#56D69B' });

  const cSciss = pill('EMERGENCY TRIM · CLEAN UNMARKED ≤40-LINE EXTRACTS!', { size: 21, fill: '#881337', stroke: '#F06A8A' });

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
  d.pop(motG, at('motif1') + 0.06, end('motif1') + 0.15, 785, 375);
  d.pop(cVoice, at('voice1') + 0.08, end('voice1') + 0.15, 785, 365);
  d.pop(cFolio, at('folio1') + 0.08, end('folio1') + 0.15, 785, 365);
  d.pop(cSciss, at('claire2') + 0.08, end('claire2') + 0.15, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('rao1') && t < at('motif1')) stmp.set(P(t, at('rao1') + 0.12, 0.35, linear));
    if (t >= at('motif1') && t < at('voice1')) {
      mBars.forEach(({ rg, fill, maxW }, i) => {
        const p = P(t, at('motif1') + 0.15 + i * 0.55, 0.5, easeOut);
        op(rg, clamp(p * 2.5));
        attr(fill, 'width', Math.max(0, maxW * p));
      });
    }
  };
});
