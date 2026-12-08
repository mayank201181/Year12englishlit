/* Scene 0: Cold open (no card). IB Lit Seminar L1: Claire's 4-error practice draft ->
   Dr Rao Band 2 alert stamp -> Motif animated Feature-Spotting vs Rich-Point Analysis meter ->
   Voice separation badge -> Folio Non-Overlap shield & roadmap -> Claire red-pen panic ->
   CLOSE READING CRISIS Episode 1 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = iblitDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(26,18,36,0.95)', stroke: o.stroke || IBLIT.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', iblitRoom(d.bg));
  d.add('title', iblitTitle(d.bg, 'Episode 1: How, Not What'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const cLoc = pill('IB Lit Seminar L1 · Singapore · IB DP English A: Literature (SL & HL)', { stroke: IBLIT.accent });

  const cClaire = iblitCard(d.fg,
    '1. "Mira burns her father\'s letters" (**plot summary**)\n2. "The writer uses imagery, which shows the author feels sad"\n3. "Reusing my **IO play** for **Paper 2**!"',
    { w: 700, size: 24, tab: "CLAIRE'S DRAFT SLIP", tabCol: '#BE185D', stroke: IBLIT.accent, boldFill: '#FFE45C' });

  const stmp = iblitStamp(d.fg, 'BAND 2 · HOW, NOT WHAT!', '#EF4444');

  // Showpiece: Animated Feature-Spotting vs Rich-Point Analysis Upgrade Meter
  const meterG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, meterG);
  T(meterG, 0, -162, 'CLOSE-READING UPGRADE METER (CRITERIA A & B)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tiers = [
    ['BAND 1–2', 'Plot Summary', 'Retells what happens ("Mira burns letters")', '#EF4444', -92, 0.28],
    ['BAND 2–3', 'Technique-Spotting', 'Names a device + generic cliché ("uses imagery")', '#F59E0B', 4, 0.54],
    ['BAND 5', 'C-M-E Close Reading', 'Authorial Choice → Mechanism → Conceptual Effect', '#22C55E', 100, 1.0],
  ];
  const mBars = tiers.map(([band, label, desc, col, yy, frac]) => {
    const rg = G(meterG); tr(rg, 0, yy);
    E('rect', { x: -322, y: -38, width: 644, height: 76, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('rect', { x: -306, y: -24, width: 120, height: 48, rx: 10, fill: col }, rg);
    T(rg, -246, 7, band, { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -168, -6, label, { size: 19, weight: 800, fill: '#FFFFFF' });
    T(rg, -168, 20, desc, { size: 15, weight: 700, fill: '#CBD5E1', font: FB });
    // Mini horizontal progress bar on right
    E('rect', { x: 186, y: -12, width: 120, height: 22, rx: 11, fill: 'rgba(255,255,255,0.12)' }, rg);
    const fill = E('rect', { x: 186, y: -12, width: 0, height: 22, rx: 11, fill: col }, rg);
    return { rg, fill, maxW: 120 * frac };
  });
  T(meterG, 0, 178, 'One sharp **C-M-E** sentence outscores five unexplained device labels!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  const cVoice = iblitCard(d.fg,
    '**VOICE SEPARATION RULE:**\n• **Real Author** ≠ **Implied Author** ≠ **Speaker / Narrator**\n• Irony & subtle tone live in the **gap** between what a voice claims and what the text\'s craft exposes!',
    { w: 700, size: 24, tab: "VOICE'S WARNING", tabCol: '#6D28D9', stroke: IBLIT.violet, boldFill: '#FFE45C' });

  const cFolio = iblitCard(d.fg,
    '**AOE 1 ROADMAP + IRON NON-OVERLAP RULE:**\n• **Close Reading & C-M-E** · **5 Authorial Craft Levers**\n• **Voice, Tone, Irony & Ambiguity** · **Textual Gaps & Lenses**\n• **Learner Portfolio** (Zero overlap across IO, HL Essay & Paper 2!)',
    { w: 700, size: 23, tab: "FOLIO'S SHIELD", tabCol: '#0F766E', stroke: IBLIT.teal, boldFill: '#56D69B' });

  const cErase = pill('EMERGENCY RED PEN · BAN "THIS SHOWS"!', { size: 24, fill: '#881337', stroke: '#F06A8A' });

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
  d.pop(cClaire, at('claire1') + 0.08, end('claire1') + 0.2, 775, 350);
  d.pop(stmp, at('rao1') + 0.12, end('rao1') + 0.25, 615, 290);
  d.pop(meterG, at('motif1') + 0.06, end('motif1') + 0.2, 785, 370);
  d.pop(cVoice, at('voice1') + 0.08, end('voice1') + 0.2, 785, 355);
  d.pop(cFolio, at('folio1') + 0.08, end('folio1') + 0.2, 785, 355);
  d.pop(cErase, at('claire2') + 0.08, end('claire2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('rao1') && t < at('motif1')) stmp.set(P(t, at('rao1') + 0.12, 0.35, linear));
    if (t >= at('motif1') && t < at('voice1')) {
      mBars.forEach(({ rg, fill, maxW }, i) => {
        const p = P(t, at('motif1') + 0.2 + i * 0.65, 0.55, easeOut);
        op(rg, clamp(p * 2.5));
        attr(fill, 'width', Math.max(0, maxW * p));
      });
    }
  };
});
