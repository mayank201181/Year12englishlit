/* Scene 0: Cold open (no card). IB Lit Seminar L1: Claire's 4-error Paper 2 draft ->
   Dr Rao red stamp "TWO SILOS · NO SYNTHESIS!" -> Motif Jauss Horizon contract card ->
   Voice Kristeva "mosaic of quotations" card -> Folio Paper 2 Blueprint & Integrated Weave preview ->
   Claire drops the glue stick -> CLOSE READING CRISIS Episode 3 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = iblitDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(26,18,36,0.95)', stroke: o.stroke || IBLIT.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', iblitRoom(d.bg));
  d.add('title', iblitTitle(d.bg, 'Episode 3: Talking Back'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const cLoc = pill('IB Lit Seminar L1 · Singapore · AoE 3: Intertextuality (SL & HL)', { stroke: IBLIT.accent });

  const cClaire = iblitCard(d.fg,
    '1. Two paragraphs Work A, two Work B (**block silos**)\n2. Conclusion: "Both texts are about power" (**flat**)\n3. Called an affectionate **pastiche** a **parody**\n4. Refused to compare a **play** with a **poem**!',
    { w: 700, size: 22.5, tab: "CLAIRE'S PAPER 2 DRAFT", tabCol: '#BE185D', stroke: IBLIT.accent, boldFill: '#FFE45C' });

  const stmp = iblitStamp(d.fg, 'TWO SILOS · NO SYNTHESIS!', '#EF4444');

  const cMotif = iblitCard(d.fg,
    '**HANS ROBERT JAUSS · HORIZON OF EXPECTATIONS:**\n• Every genre signs an unwritten contract with the reader\n• **Subversion** shocks ONLY once the reader feels the pull of the rules being broken!',
    { w: 700, size: 23, tab: "MOTIF'S CONTRACT", tabCol: '#B45309', stroke: IBLIT.gold, boldFill: '#FFE45C' });

  const cVoice = iblitCard(d.fg,
    '**JULIA KRISTEVA (1966) · "MOSAIC OF QUOTATIONS":**\n• **Explicit (local)** vs **Structural allusion**\n• **Parody** (ironic critique) ≠ **Pastiche** (affectionate homage)\n• Revisionary **writing back** reshapes the canonical original!',
    { w: 700, size: 22.5, tab: "VOICE'S WEB", tabCol: '#6D28D9', stroke: IBLIT.violet, boldFill: '#FFE45C' });

  // Showpiece preview: Animated Paper 2 Synthesis Card
  const folG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, folG);
  T(folG, 0, -150, 'PAPER 2 SYNTHESIS ROADMAP (SL & HL)', { size: 22, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(folG, 0, -118, 'SL 35%  |  HL 25%  ·  1h 45m  ·  25 Marks (May 2026: A5 · B1 5 · B2 5 · C5 · D5)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const fRows = [
    ['CROSS-FORM', 'Match medium-specific craft (Play ⇄ Poem / Novel)', '#38BDF8', -64],
    ['WEAVE', 'Integrated point-by-point braiding — ZERO isolated silos!', '#22C55E', 14],
    ['BALANCE', 'Divergence within similarity + 50/50 text equilibrium', '#F06A8A', 92],
  ].map(([tag, desc, col, yy]) => {
    const rg = G(folG); tr(rg, 0, yy);
    E('rect', { x: -322, y: -30, width: 644, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('rect', { x: -308, y: -20, width: 132, height: 40, rx: 9, fill: col }, rg);
    T(rg, -242, 7, tag, { size: 15.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -162, 6, desc, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });
  T(folG, 0, 162, 'No literary text exists in isolation — make your two texts converse!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const cGlue = pill('DROP THE GLUE STICK · BRAID BOTH WORKS!', { size: 23, fill: '#881337', stroke: '#F06A8A' });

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
  d.pop(cClaire, at('claire1') + 0.08, end('claire1') + 0.2, 775, 340);
  d.pop(stmp, at('rao1') + 0.12, end('rao1') + 0.25, 615, 290);
  d.pop(cMotif, at('motif1') + 0.08, end('motif1') + 0.2, 785, 345);
  d.pop(cVoice, at('voice1') + 0.08, end('voice1') + 0.2, 785, 345);
  d.pop(folG, at('folio1') + 0.06, end('folio1') + 0.2, 785, 350);
  d.pop(cGlue, at('claire2') + 0.08, end('claire2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('rao1') && t < at('motif1')) stmp.set(P(t, at('rao1') + 0.12, 0.35, linear));
    if (t >= at('folio1') && t < at('claire2')) {
      fRows.forEach((rg, i) => op(rg, P(t, at('folio1') + 0.2 + i * 0.65, 0.45, pop)));
    }
  };
});
