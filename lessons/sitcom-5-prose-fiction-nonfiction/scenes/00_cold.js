/* Scene 0: Cold open (no card). IB Lit Seminar L1: Claire's 4-error prose draft ->
   Dr Rao red BAND 2 stamp -> Motif animated Dual-Form Blueprint (Prose Fiction vs
   Literary Non-Fiction) -> Voice core rules -> Folio Ep 5 roadmap -> Claire red-pen panic ->
   CLOSE READING CRISIS Episode 5 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = iblitDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(26,18,36,0.95)', stroke: o.stroke || IBLIT.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', iblitRoom(d.bg));
  d.add('title', iblitTitle(d.bg, 'Episode 5: Behind the Camera'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const cLoc = pill('IB Lit Seminar L1 · Literary Forms II: Prose Fiction & Literary Non-Fiction (SL & HL Core)', { size: 19.5, stroke: IBLIT.accent });

  const cClaire = iblitCard(d.fg,
    '1. "**Third-person** narration is always **objective**"\n2. "This **personal essay** is a story with **no literary devices**"\n3. "**Ellipsis** means three dots (…) & **compass = direction**!"',
    { w: 700, size: 22.5, tab: "CLAIRE'S DRAFT SLIP", tabCol: '#BE185D', stroke: IBLIT.accent, boldFill: '#FFE45C' });

  const stmp = iblitStamp(d.fg, 'BAND 2 · PROSE SLIP!', '#EF4444');

  // Showpiece: Animated Dual-Form Blueprint (Prose Fiction vs Literary Non-Fiction)
  const dualG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, dualG);
  T(dualG, 0, -168, 'PROSE MACHINERY · TWO CORE IB LITERATURE FORMS', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: Prose Fiction (Narrative Camera)
  const ficG = G(dualG);
  E('rect', { x: -326, y: -134, width: 312, height: 274, rx: 16, fill: 'rgba(240,106,138,0.12)', stroke: IBLIT.rose, 'stroke-width': 3 }, ficG);
  T(ficG, -170, -98, 'PROSE FICTION', { size: 20.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  // Animated mini narrative camera aperture
  const camOuter = E('circle', { cx: -170, cy: -36, r: 36, fill: 'rgba(15,23,42,0.9)', stroke: '#F06A8A', 'stroke-width': 3 }, ficG);
  const camRing = E('circle', { cx: -170, cy: -36, r: 24, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, ficG);
  const camIris = E('circle', { cx: -170, cy: -36, r: 12, fill: '#F06A8A', opacity: 0.75 }, ficG);
  T(ficG, -170, 32, '• **Focalisation** & FID lens', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(ficG, -170, 62, '• **Fabula vs Syuzhet** & pace', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(ficG, -170, 92, '• **Setting**, foils & symbols', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(ficG, -170, 122, '(Invisible narrative camera)', { size: 14.5, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right box: Literary Non-Fiction (4th IB Form)
  const nfG = G(dualG);
  E('rect', { x: 14, y: -134, width: 312, height: 274, rx: 16, fill: 'rgba(20,184,166,0.12)', stroke: IBLIT.teal, 'stroke-width': 3 }, nfG);
  T(nfG, 170, -98, 'LITERARY NON-FICTION', { size: 19.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  // Animated rising essay arc graphic
  E('rect', { x: 66, y: -74, width: 208, height: 74, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: '#14B8A6', 'stroke-width': 2 }, nfG);
  E('path', { d: 'M82,-16 C126,-20 156,-44 192,-50 C222,-55 240,-60 258,-64', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, nfG);
  const arcDot = E('circle', { cx: 82, cy: -16, r: 7, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2 }, nfG);
  T(nfG, 170, 32, '• **4th official IB form**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#5EEAD4', font: FB });
  T(nfG, 170, 62, '• **Essay**, memoir & speech', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#5EEAD4', font: FB });
  T(nfG, 170, 92, '• **Persona**, rhetoric & syntax', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#5EEAD4', font: FB });
  T(nfG, 170, 122, '(Lived fact shaped as art)', { size: 14.5, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(dualG, 0, 176, 'Look THROUGH the story to the craft shaping perception!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const cVoice = iblitCard(d.fg,
    '**CORE PROSE DISCIPLINE:**\n• Separate **Voice (who speaks)** from **Focalisation (who sees)**\n• Non-fiction **"I"** is a crafted **persona**, never raw reality\n• Track **shifts** in distance, pace, tone & syntax!',
    { w: 700, size: 22.5, tab: "VOICE'S RULE", tabCol: '#6D28D9', stroke: IBLIT.violet, boldFill: '#FFE45C' });

  const cFolio = iblitCard(d.fg,
    '**EPISODE 5 ROADMAP (NON-PRESCRIPTIVE SL & HL):**\n• **5.1** Perspective, Focalisation & FID  ·  **5.2** Narrative Time & Pace\n• **5.3** Setting, Foils & Evolving Symbols\n• **5.4** Literary Non-Fiction Arc  ·  **5.5** Persona, Rhetoric & Syntax',
    { w: 710, size: 21.5, tab: "FOLIO'S BLUEPRINT", tabCol: '#0F766E', stroke: IBLIT.teal, boldFill: '#56D69B' });

  const cErase = pill('RED PEN ALERT · BAN "3RD-PERSON = OBJECTIVE" & "COMPASS = DIRECTION"!', { size: 19.5, fill: '#881337', stroke: '#F06A8A' });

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
      const ang = ((t - at('motif1')) * 45) % 360;
      attr(camRing, 'transform', `rotate(${ang.toFixed(1)} -170 -36)`);
      attr(camIris, 'r', 9 + 6 * wave(t, 1.3));
      attr(camOuter, 'stroke-width', 2.5 + 1.2 * wave(t, 1.3));
      const f = ((t - at('motif1')) * 0.35) % 1;
      attr(arcDot, 'cx', lerp(82, 258, f));
      attr(arcDot, 'cy', lerp(-16, -64, ease(f)));
    }
  };
});
