/* Scene 0: Cold open (no card). IB Lit Seminar L1: Claire's 4-error Poetry & Drama draft ->
   Dr Rao red BAND 2 stamp -> Motif animated Heard vs Embodied Dual-Medium Blueprint ->
   Voice Persona & Soundscape rule -> Folio Ep 4 roadmap -> Claire red-pen panic ->
   CLOSE READING CRISIS Episode 4 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = iblitDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(26,18,36,0.95)', stroke: o.stroke || IBLIT.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', iblitRoom(d.bg));
  d.add('title', iblitTitle(d.bg, 'Episode 4: Heard and Embodied'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const cLoc = pill('IB Lit Seminar L1 · Literary Forms I: Poetry & Drama Craft (SL & HL Core)', { size: 21, stroke: IBLIT.accent });

  const cClaire = iblitCard(d.fg,
    '1. "Iambic pentameter **makes it flow**"\n2. "**Sibilance** creates a **sinister** atmosphere"\n3. "The **play\'s narrator** says he is **alone in a monologue**!"',
    { w: 700, size: 23.5, tab: "CLAIRE'S DRAFT SLIP", tabCol: '#BE185D', stroke: IBLIT.accent, boldFill: '#FFE45C' });

  const stmp = iblitStamp(d.fg, 'BAND 2 · HEARD & EMBODIED!', '#EF4444');

  // Showpiece: Animated Heard vs Embodied Dual-Medium Blueprint
  const dualG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, dualG);
  T(dualG, 0, -168, 'TWO FORMS BUILT TO BE HEARD & EMBODIED', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: Poetry (Heard)
  const poeG = G(dualG);
  E('rect', { x: -326, y: -134, width: 312, height: 274, rx: 16, fill: 'rgba(240,106,138,0.12)', stroke: IBLIT.rose, 'stroke-width': 3 }, poeG);
  T(poeG, -170, -98, 'POETRY · HEARD', { size: 21, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  const waveBars = [];
  for (let i = 0; i < 10; i++) {
    const bx = -296 + i * 26;
    const isStrong = i % 2 === 1;
    const bh = isStrong ? 54 : 24;
    const bar = E('rect', { x: bx, y: -32 - bh / 2, width: 16, height: bh, rx: 6, fill: isStrong ? '#FFE45C' : '#F06A8A' }, poeG);
    waveBars.push({ bar, baseH: bh, i });
  }
  T(poeG, -170, 32, '• **Rhythmic pulse** & metre', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(poeG, -170, 62, '• **Line breaks** & volta', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(poeG, -170, 92, '• **Acoustic echoes** & voice', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(poeG, -170, 122, '(Compresses meaning in sound)', { size: 14.5, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right box: Drama (Embodied)
  const draG = G(dualG);
  E('rect', { x: 14, y: -134, width: 312, height: 274, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: IBLIT.sky, 'stroke-width': 3 }, draG);
  T(draG, 170, -98, 'DRAMA · EMBODIED', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Mini 3D stage spotlight graphic
  E('rect', { x: 64, y: -74, width: 212, height: 76, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: '#38BDF8', 'stroke-width': 2 }, draG);
  const spotBeam = E('polygon', { points: '170,-74 114,2 226,2', fill: '#FFE45C', opacity: 0.25 }, draG);
  E('circle', { cx: 122, cy: -22, r: 10, fill: '#F06A8A' }, draG);
  E('circle', { cx: 218, cy: -14, r: 10, fill: '#56D69B' }, draG);
  E('line', { x1: 132, y1: -20, x2: 208, y2: -15, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, draG);
  T(draG, 170, 32, '• **3D space** & proxemics', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });
  T(draG, 170, 62, '• **Lighting**, props & silence', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });
  T(draG, 170, 92, '• **Subtext** & tragic/comic arcs', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });
  T(draG, 170, 122, '(Live performance blueprint)', { size: 14.5, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(dualG, 0, 176, 'Never read a poem or play as silent flat prose!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const cVoice = iblitCard(d.fg,
    '**VOICE & CONTEXT RULES:**\n• **Biographical Poet** ≠ **Constructed Speaker (Persona)**\n• Sound devices have **zero fixed meaning** — always read sibilance, plosives & rhyme alongside diction and tone!',
    { w: 700, size: 23, tab: "VOICE'S RULE", tabCol: '#6D28D9', stroke: IBLIT.violet, boldFill: '#FFE45C' });

  const cFolio = iblitCard(d.fg,
    '**EPISODE 4 ROADMAP (NON-PRESCRIPTIVE SL & HL):**\n• **4.1** Form, Metre, Lineation & Volta\n• **4.2** Imagery, Soundscapes & Lyrical Persona\n• **4.3** Drama as 3D Performance (Stagecraft & Proxemics)\n• **4.4** Subtext, Interior Speech & Irony · **4.5** Tragedy & Comedy',
    { w: 710, size: 21.5, tab: "FOLIO'S BLUEPRINT", tabCol: '#0F766E', stroke: IBLIT.teal, boldFill: '#56D69B' });

  const cErase = pill('RED PEN ALERT · BAN "THE NARRATOR OF THE PLAY"!', { size: 22, fill: '#881337', stroke: '#F06A8A' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('claire1') - 0.05, { set: 'room', cast: { claire: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('rao1') - 0.05, { set: 'room', cast: { dr_rao: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, claire: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('motif1') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 435, s: 1.0, mood: 'happy' } } })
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
  d.pop(stmp, at('rao1') + 0.12, end('rao1') + 0.25, 615, 290);
  d.pop(dualG, at('motif1') + 0.06, end('motif1') + 0.2, 780, 375);
  d.pop(cVoice, at('voice1') + 0.08, end('voice1') + 0.2, 780, 360);
  d.pop(cFolio, at('folio1') + 0.08, end('folio1') + 0.2, 780, 365);
  d.pop(cErase, at('claire2') + 0.08, end('claire2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('rao1') && t < at('motif1')) stmp.set(P(t, at('rao1') + 0.12, 0.35, linear));
    if (t >= at('motif1') && t < at('voice1')) {
      waveBars.forEach(({ bar, baseH, i }) => {
        const k = 0.72 + 0.42 * wave(t, 0.9, i * 0.12);
        const h = baseH * k;
        attr(bar, 'height', h);
        attr(bar, 'y', -32 - h / 2);
      });
      op(spotBeam, 0.18 + 0.16 * wave(t, 1.4));
    }
  };
});
