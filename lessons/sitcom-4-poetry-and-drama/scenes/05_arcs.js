/* Scene 5: 4.5 Aristotelian tragedy & critical comedy.
   Covers Aristotle's Poetics bridge (Oedipus Rex & Death of a Salesman), SHOWPIECE 4 Animated
   Aristotelian Tragic Trajectory (Hubris -> Hamartia [striking out "bad personality flaw"] ->
   Peripeteia -> Anagnorisis -> Catastrophe & Catharsis; H-H-P-A-C), Modern Tragedy subversion
   for Paper 2 & HL Essay [HL], Satirical Comedy / Comedy of Manners (Wilde), Theatre of the
   Absurd cyclical loop & bathos (Beckett), and Unified Literary Forms Thesis. */
scene('arcs', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio'); d.who('claire');

  // 1. Aristotle's Poetics Bridge ('aristotle')
  const ariG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, ariG);
  T(ariG, 0, -160, 'ARISTOTLE\'S "POETICS" · 5 TRAGIC PILLARS', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ariG, 0, -126, 'Analytical blueprint spanning 2,400 years of tragedy [Example texts]', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -326, y: -92, width: 300, height: 186, rx: 16, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 3 }, ariG);
  T(ariG, -176, -54, 'CLASSICAL TRAGEDY', { size: 18, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(ariG, -176, -18, 'Sophocles, "Oedipus Rex"', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ariG, -176, 14, 'Royal house, cosmic fate,', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(ariG, -176, 42, 'ironic self-investigation', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(ariG, -176, 72, '& devastating recognition', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const brArr = arrow(ariG, -20, 0, 20, 0, { color: '#FFE45C', width: 5, head: 13 });

  E('rect', { x: 26, y: -92, width: 300, height: 186, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, ariG);
  T(ariG, 176, -54, 'MODERN DOMESTIC TRAGEDY', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ariG, 176, -18, 'Arthur Miller, "Death of a Salesman"', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ariG, 176, 14, 'Kitchens & offices, economic', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(ariG, 176, 42, 'or familial illusions replacing', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(ariG, 176, 72, 'ancient royal destiny', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  T(ariG, 0, 148, 'Track H-H-P-A-C: Hubris → Hamartia → Peripeteia → Anagnorisis → Catharsis', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. SHOWPIECE 4 (Part 1 & 2): Shared Animated Aristotelian Tragic Trajectory ('hhpac' + 'anag')
  const arcG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.rose, 'stroke-width': 4 }, arcG);
  T(arcG, 0, -190, 'ARISTOTELIAN TRAGIC TRAJECTORY (H-H-P-A-C)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Curve drawing left to right across the panel
  const arcPath = E('path', {
    d: 'M -292 86 Q -200 -24 -102 -84 Q -2 -134 86 -26 T 274 114',
    fill: 'none', stroke: '#F06A8A', 'stroke-width': 5.5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, arcG);

  // 5 Nodes along the arc
  const nodes = [
    [-274, 62, '1. HUBRIS', 'excessive pride', '#94A3B8', -274, 108],
    [-162, -46, '2. HAMARTIA', 'tragic error of judgement', '#F5B731', -188, -110],
    [-12, -104, '3. PERIPETEIA', 'reversal of fortune', '#F06A8A', -12, -144],
    [118, 4, '4. ANAGNORISIS', 'shock of recognition', '#38BDF8', 206, -24],
    [264, 108, '5. CATHARSIS', 'pity, fear & clarity', '#56D69B', 222, 152],
  ].map(([nx, ny, hd, sub, col, lx, ly]) => {
    const ng = G(arcG);
    E('circle', { cx: nx, cy: ny, r: 12, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, ng);
    T(ng, lx, ly, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(ng, lx, ly + 20, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return ng;
  });

  // Hamartia misconception strike banner (visible during hhpac)
  const hamWarn = G(arcG); tr(hamWarn, 0, 178);
  E('rect', { x: -326, y: -32, width: 652, height: 64, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2 }, hamWarn);
  T(hamWarn, -308, -2, '✗ "Just a fatal personality flaw"', { size: 15, weight: 800, fill: '#FCA5A5', font: FB });
  const hamStrike = strike(hamWarn, -310, -7, -64, '#EF4444');
  T(hamWarn, -34, -2, '✓ HAMARTIA = error ("missing the mark")!', { size: 15, weight: 800, fill: '#56D69B', font: FB });
  T(hamWarn, 0, 22, 'Triggers Peripeteia when a character\'s precaution sparks catastrophe.', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Anagnorisis + Catharsis banner (swaps in during anag)
  const cathNote = G(arcG); tr(cathNote, -124, 178);
  E('rect', { x: -202, y: -32, width: 404, height: 64, rx: 12, fill: 'rgba(34,197,94,0.15)', stroke: '#56D69B', 'stroke-width': 2.5 }, cathNote);
  T(cathNote, 0, -4, 'LOCK H-H-P-A-C IN EXACT ORDER!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cathNote, 0, 20, 'Recognition arrives too late → audience purgation', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Modern Tragedy Subversion ('modern')
  const modT = iblitCompare(d.fg,
    { title: 'CLASSICAL MODEL', col: '#F5B731',
      body: '• Royal palaces & cosmic fate\n• Complete **H-H-P-A-C** cycle\n• Protagonist achieves painful **anagnorisis**\n• Audience receives **catharsis**' },
    { title: 'MODERN SUBVERSION [P2 / HLE]', col: '#56D69B',
      body: '• Kitchens, offices & social systems\n• **Hamartia** in economic/familial illusions\n• Ask: is **anagnorisis** tragically withheld?\n• Is **catharsis** deliberately denied?' },
    { w: 720 });

  // 4. Satirical Comedy / Comedy of Manners ('satire')
  const satG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, satG);
  T(satG, 0, -168, 'SATIRICAL COMEDY & COMEDY OF MANNERS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(satG, 0, -134, 'Comedy is serious social critique — never "light entertainment"!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -326, y: -102, width: 652, height: 84, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, satG);
  T(satG, 0, -64, 'Oscar Wilde, "The Importance of Being Earnest" [Example text]', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(satG, 0, -34, 'Razor-sharp comedic craft exposing Victorian hypocrisy & class pretension', { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  const satCards = [
    ['WITTY REPARTEE', 'Rapid verbal sparring\nundercutting status', '#38BDF8', -216],
    ['EPIGRAMMATIC INVERSION', 'Flipping solemn pieties\nupside down in one line', '#F06A8A', 0],
    ['ABSURD ETIQUETTE', 'Polite manners unmasking\nperformative morality', '#56D69B', 216],
  ].map(([hd, bd, col, cx]) => {
    const cg = G(satG); tr(cg, cx, 88);
    E('rect', { x: -102, y: -76, width: 204, height: 152, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, 0, -38, hd, { size: 14, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 4, bd, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });
    return cg;
  });

  // 5. Theatre of the Absurd Cyclical Loop & Bathos ('absurd')
  const absG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, absG);
  T(absG, 0, -176, 'THEATRE OF THE ABSURD · CYCLICAL STASIS & BATHOS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(absG, 0, -142, 'Samuel Beckett, "Waiting for Godot" [Example text]', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD', font: FB });

  // Left: Animated cyclical loop
  const loopC = G(absG); tr(loopC, -170, 24);
  E('circle', { r: 102, fill: 'rgba(167,139,250,0.1)', stroke: '#A78BFA', 'stroke-width': 4, 'stroke-dasharray': '16 10' }, loopC);
  const loopDot = E('circle', { cx: 102, cy: 0, r: 11, fill: '#FFE45C' }, loopC);
  T(absG, -170, 6, 'NO LINEAR', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(absG, -170, 30, 'RESOLUTION', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(absG, -170, 58, '(cyclical repetition)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Bathos & Linguistic Stalemate
  E('rect', { x: -16, y: -102, width: 342, height: 122, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 2.5 }, absG);
  T(absG, 155, -68, 'VAUDEVILLIAN BATHOS', { size: 17, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(absG, 155, -36, 'Sudden plunge from elevated', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(absG, 155, -10, 'seriousness → trivial absurdity', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -16, y: 38, width: 342, height: 122, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, absG);
  T(absG, 155, 72, 'LINGUISTIC STALEMATE', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(absG, 155, 104, 'Dialogue breaks down to confront', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(absG, 155, 130, 'existential uncertainty head-on', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 6. Unified IB Literary Forms Thesis ('compare')
  const cmpG = iblitCard(d.fg,
    '**UNIFIED IB LITERARY FORMS CORE (SL & HL):**\n• **Poetry:** Form, metre, lineation, volta, figurative craft, soundscapes & speaker\n• **Drama:** 3D stagecraft, proxemics, lighting, props, subtext, speech modes & tragic/comic arcs\n• Across **Paper 1, Paper 2, IO & HL Essay [HL]**, always evaluate **HOW** medium-specific choices generate conceptual tension!',
    { w: 710, size: 21.5, tab: 'BAND 5 SYNTHESIS', tabCol: '#15803D', stroke: IBLIT.emerald, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('hhpac') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('anag') - 0.05, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('modern') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('satire') - 0.05, { set: 'stage', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('absurd') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'deadpan' } } })
    .shot(at('compare') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(ariG, at('aristotle') + 0.06, end('aristotle') + 0.2, 780, 385);
  d.pop(arcG, at('hhpac') + 0.06, end('anag') + 0.2, 780, 385);
  d.pop(modT, at('modern') + 0.06, end('modern') + 0.2, 780, 385);
  d.pop(satG, at('satire') + 0.06, end('satire') + 0.2, 780, 385);
  d.pop(absG, at('absurd') + 0.06, end('absurd') + 0.2, 780, 385);
  d.pop(cmpG, at('compare') + 0.06, end('compare') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('aristotle') && t <= end('aristotle') + 0.3) {
      brArr.set(P(t, mid('aristotle', 0.35), 0.5, easeOut));
    }
    if (t >= at('hhpac') && t <= end('anag') + 0.3) {
      const p1 = P(t, at('hhpac') + 0.15, end('hhpac') - at('hhpac') - 0.3, easeOut);
      const p2 = P(t, at('anag') + 0.15, end('anag') - at('anag') - 0.4, easeOut);
      const frac = t < at('anag') ? 0.54 * p1 : 0.54 + 0.46 * p2;
      attr(arcPath, 'stroke-dashoffset', (1 - clamp(frac)).toFixed(4));
      op(nodes[0], P(t, at('hhpac') + 0.15, 0.35, pop));
      op(nodes[1], P(t, mid('hhpac', 0.32), 0.35, pop));
      op(nodes[2], P(t, mid('hhpac', 0.56), 0.35, pop));
      op(nodes[3], P(t, at('anag') + 0.15, 0.35, pop));
      op(nodes[4], P(t, mid('anag', 0.48), 0.35, pop));
      const inHhpac = t < at('anag') - 0.05;
      op(hamWarn, inHhpac ? P(t, mid('hhpac', 0.28), 0.35, pop) : 0);
      hamStrike.set(inHhpac ? P(t, mid('hhpac', 0.45), 0.45, easeOut) : 0);
      op(cathNote, inHhpac ? 0 : P(t, mid('anag', 0.65), 0.35, pop));
    }
    if (t >= at('satire') && t <= end('satire') + 0.3) {
      satCards.forEach((cg, i) => op(cg, P(t, at('satire') + 0.25 + i * 0.45, 0.35, pop)));
    }
    if (t >= at('absurd') && t <= end('absurd') + 0.3) {
      const ang = (t - at('absurd')) * 1.4;
      attr(loopDot, 'cx', Math.cos(ang) * 102);
      attr(loopDot, 'cy', Math.sin(ang) * 102);
    }
  };
});
