/* Scene 2: 5.2 Narrative time, pace & framing.
   Covers Bridge Collapse 3-opening discovery (Fabula vs Syuzhet),
   SHOWPIECE Animated Nonlinear Timeline (in medias res + analepsis + prolepsis loops),
   Frame Narrative concentric nesting (Frankenstein / Wuthering Heights),
   Genette's 4 Pacing Speeds (E-S-S-P), Dev Crane Summary->Stretch worked example,
   and Paper 1 3-step margin timeline strategy. */
scene('time', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('motif'); d.who('folio'); d.who('voice'); d.who('claire');

  // 1. Discovery: Bridge Collapse 3 Openings ('bridge')
  const brG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, brG);
  T(brG, 0, -184, 'SAME FABULA (BRIDGE COLLAPSE) · THREE SYUZHETS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brG, 0, -152, 'Fabula = chronological story events  ·  Syuzhet = how the text orders & frames them', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const brRows = [
    ['1. CHRONOLOGICAL', 'Starts 20 years earlier signing blueprints', 'Linear causal build-up', '#38BDF8', -96],
    ['2. IN MEDIAS RES', 'Opens mid-storm as iron cables sing & snap', 'Immediate sensory urgency', '#F06A8A', 2],
    ['3. FRAME NARRATIVE', 'Archivist hands sealed notebook 40 yrs later', 'Truth & memory on trial', '#56D69B', 100],
  ].map(([hd, desc, eff, col, yy]) => {
    const rg = G(brG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -40, width: 652, height: 82, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -304, -8, hd, { size: 17, weight: 800, fill: col });
    T(rg, -304, 22, desc, { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
    const pill = chip(rg, eff, { size: 13.5, fill: 'rgba(15,23,42,0.9)', stroke: col, sw: 2, color: col });
    tr(pill, 200, 2);
    return rg;
  });

  T(brG, 0, 192, 'Literary meaning lives in the SYUZHET — order, framing & pace!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. SHOWPIECE 2: Animated Nonlinear Timeline ('timeline')
  const tlG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.rose, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -186, 'NONLINEAR TIMELINE · FABULA VS SYUZHET LOOPS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Chronological spine
  T(tlG, -320, -142, 'CHRONOLOGICAL STORY (FABULA)', { size: 14, weight: 800, fill: '#94A3B8' });
  E('line', { x1: -290, y1: -20, x2: 290, y2: -20, stroke: '#64748B', 'stroke-width': 4 }, tlG);

  const nodes = [
    [-255, 'A: Childhood', '#94A3B8'],
    [-85, 'B: Betrayal', '#94A3B8'],
    [95, 'C: CRISIS', '#F06A8A'],
    [265, 'D: Aftermath', '#14B8A6'],
  ];
  nodes.forEach(([nx, lab, col], i) => {
    E('circle', { cx: nx, cy: -20, r: i === 2 ? 15 : 11, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, tlG);
    T(tlG, i === 2 ? nx - 28 : nx, 22, lab, { size: 14, weight: 800, anchor: 'middle', fill: col === '#94A3B8' ? '#E2E8F0' : col });
  });

  // In medias res glowing pin
  const imrPin = G(tlG); tr(imrPin, 95, -20);
  E('circle', { r: 24, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3, opacity: 0.7 }, imrPin);
  const imrTag = chip(tlG, 'OPENING: IN MEDIAS RES (AT C)', { size: 13.5, fill: '#881337', stroke: '#F06A8A', sw: 2.5, color: '#FFE45C' });
  tr(imrTag, -124, 72);

  // Animated Analepsis arc (C -> A)
  const anaPath = E('path', {
    d: 'M 95,-36 C 55,-138 -205,-138 -250,-36',
    fill: 'none', stroke: '#F06A8A', 'stroke-width': 4, 'stroke-dasharray': '10 6', pathLength: 1
  }, tlG);
  const anaHead = E('polygon', { points: '-254,-32 -238,-38 -247,-50', fill: '#F06A8A' }, tlG);
  const anaLab = chip(tlG, 'ANALEPSIS (Flashback C → A)', { size: 14.5, fill: 'rgba(136,19,55,0.92)', stroke: '#F06A8A', sw: 2, color: '#FECDD3' });
  tr(anaLab, -78, -116);

  // Animated Prolepsis arc (C -> D)
  const proPath = E('path', {
    d: 'M 106,-8 C 146,56 220,56 260,-8',
    fill: 'none', stroke: '#14B8A6', 'stroke-width': 4, 'stroke-dasharray': '10 6', pathLength: 1
  }, tlG);
  const proHead = E('polygon', { points: '264,-12 248,-6 258,4', fill: '#14B8A6' }, tlG);
  const proLab = chip(tlG, 'PROLEPSIS (Flashforward C → D)', { size: 13.5, fill: 'rgba(15,118,110,0.92)', stroke: '#14B8A6', sw: 2, color: '#CCFBF1' });
  tr(proLab, 178, 86);

  // Bottom analytical takeaway
  E('rect', { x: -326, y: 126, width: 652, height: 82, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#FFE45C', 'stroke-width': 2 }, tlG);
  T(tlG, 0, 156, 'ASK WHY THIS MEMORY ERUPTS HERE (NOT JUST "GIVES BACKSTORY")', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tlG, 0, 186, 'Prolepsis shifts suspense from WHAT happens → HOW & WHY the inevitable unfolds.', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Frame Narrative Nested Box ('frame')
  const frG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, frG);
  T(frG, 0, -180, 'FRAME NARRATIVE (EMBEDDED NARRATION)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Outer Frame
  E('rect', { x: -320, y: -146, width: 640, height: 266, rx: 18, fill: 'rgba(20,184,166,0.12)', stroke: '#14B8A6', 'stroke-width': 3 }, frG);
  T(frG, -296, -114, 'OUTER FRAME · WITNESS / ARCHIVIST / LISTENER', { size: 16.5, weight: 800, fill: '#5EEAD4' });
  T(frG, -296, -86, 'Filters the tale through hearsay, bias & historical distance', { size: 15, weight: 700, fill: '#E2E8F0', font: FB });

  // Inner Story
  const innerBox = G(frG);
  E('rect', { x: -268, y: -62, width: 536, height: 154, rx: 14, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 3 }, innerBox);
  T(innerBox, 0, -24, 'INNER EMBEDDED TESTIMONY', { size: 18, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(innerBox, 0, 10, 'e.g. Mary Shelley, "Frankenstein" [Example text]', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(innerBox, 0, 38, 'Emily Brontë, "Wuthering Heights" [Example text]', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(innerBox, 0, 68, 'Foregrounds mediation & competing versions of truth!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -320, y: 138, width: 640, height: 64, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, frG);
  T(frG, 0, 177, 'PAPER 2 & HL ESSAY [HL] · Compare how two frames question truth & reliability!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Four Pacing Speeds E-S-S-P ('pace')
  const pcG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, pcG);
  T(pcG, 0, -184, 'FOUR NARRATIVE PACING SPEEDS (DURATION): E–S–S–P', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pcG, 0, -154, 'Pacing Speed = Story Time Elapsed ÷ Discourse Space Spent', { size: 15, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const paceCols = [
    ['E', 'ELLIPSIS', '0 pages / Years', 'Unspoken leap;\nNOT "..." dots!', '#94A3B8', -246],
    ['S', 'SUMMARY', '1 para / Months', 'Compresses span;\nroutine / distance', '#F59E0B', -82],
    ['S', 'SCENE', 'Real-time 1 : 1', 'Live dialogue &\ndramatic crisis', '#14B8A6', 82],
    ['P', 'STRETCH', 'Pages / Seconds', 'Time dilates for\nshock or memory', '#F06A8A', 246],
  ].map(([ltr, hd, ratio, desc, col, cx]) => {
    const cg = G(pcG); tr(cg, cx, -8);
    E('rect', { x: -76, y: -118, width: 152, height: 236, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, cg);
    T(cg, 0, -74, ltr, { size: 36, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -40, hd, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, -10, ratio, { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(cg, 0, 26, desc, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 21 });
    return cg;
  });

  // Speed bar at bottom (Fastest -> Slowest)
  E('rect', { x: -322, y: 134, width: 644, height: 64, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 2 }, pcG);
  T(pcG, -296, 173, 'FASTEST CLOCK (SKIPPED)', { size: 14.5, weight: 800, fill: '#94A3B8' });
  const speedDot = E('circle', { cx: -110, cy: 166, r: 9, fill: '#FFE45C' }, pcG);
  E('line', { x1: -110, y1: 166, x2: 95, y2: 166, stroke: '#F06A8A', 'stroke-width': 4, 'stroke-linecap': 'round' }, pcG);
  T(pcG, 296, 173, 'SLOWEST (DILATED)', { size: 14.5, weight: 800, anchor: 'end', fill: '#F06A8A' });

  // 5. Dev Crane Part 1: Compressed Summary ('dev1')
  const d1G = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#F59E0B', 'stroke-width': 4 }, d1G);
  T(d1G, 0, -176, 'WORKED EXAMPLE · COMPRESSED SUMMARY → HINGE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -144, width: 652, height: 152, rx: 14, fill: 'rgba(245,158,11,0.14)', stroke: '#F59E0B', 'stroke-width': 2.5 }, d1G);
  T(d1G, -304, -108, '"**For seven quiet years** the ledger balanced to the halfpenny,', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(d1G, -304, -76, 'and **every October** the harbour fog thinned on cue.', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(d1G, -304, -36, '**Then came the Tuesday the crane snapped.**"', { size: 19.5, weight: 800, fill: '#F06A8A', boldFill: '#F06A8A', font: FB });

  // Compressed 7-year bar
  E('rect', { x: -326, y: 34, width: 652, height: 148, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 2 }, d1G);
  T(d1G, -302, 68, '7 YEARS COMPRESSED INTO 1 SENTENCE (SUMMARY)', { size: 16, weight: 800, fill: '#FBBF24' });
  const sumBar = E('rect', { x: -302, y: 84, width: 604, height: 24, rx: 12, fill: '#F59E0B' }, d1G);
  T(d1G, -302, 136, 'Effect: Builds habitual institutional security — before a 7-word hinge shatters it!', { size: 15, weight: 700, fill: '#E2E8F0', font: FB });
  T(d1G, -302, 162, 'Watch what happens to clock speed in the very next sentence…', { size: 14.5, weight: 700, fill: '#56D69B', font: FB });

  // 6. Dev Crane Part 2: 3-Second Stretch ('dev2')
  const d2G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.rose, 'stroke-width': 4 }, d2G);
  T(d2G, 0, -180, 'INSTANT DILATION · 3 SECONDS EXPANDED (STRETCH)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -150, width: 652, height: 140, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 2.5 }, d2G);
  T(d2G, -304, -118, '"**In the three seconds** before the steel cable struck the pier,', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(d2G, -304, -86, 'Dev **counted four rusted rivets** on the boom, **heard a gull**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(d2G, -304, -54, '**cough** over the breakwater, and saw the **bruised sky lean low**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(d2G, -304, -22, 'as though eager to witness the wreck."', { size: 17.5, weight: 700, fill: '#FFFFFF', font: FB });

  const sensCards = [
    ['VISUAL ZOOM', '"four rusted rivets"\nHyper-vigilant trauma', '#FFE45C', -216],
    ['ACOUSTIC DETAIL', '"heard a gull cough"\nAcute sensory shock', '#38BDF8', 0],
    ['PATHETIC FALLACY', '"bruised sky lean low"\nMenacing spectator', '#F06A8A', 216],
  ].map(([hd, bd, col, cx]) => {
    const cg = G(d2G); tr(cg, cx, 98);
    E('rect', { x: -102, y: -64, width: 204, height: 128, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, 0, -28, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 6, bd, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });
    return cg;
  });

  // 7. Paper 1 Margin Timeline ('margin')
  const marG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, marG);
  T(marG, 0, -162, 'PAPER 1 MARGIN HACK · 3-STEP TIMELINE', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const marSteps = [
    ['1. ENTRY', 'Where does discourse\nopen? (In medias res?)', '#38BDF8', -216],
    ['2. JUMPS / STALLS', 'Mark every analepsis,\nellipsis or stretch', '#F06A8A', 0],
    ['3. LANDING', 'How has the final\nmoment reframed time?', '#56D69B', 216],
  ].map(([hd, bd, col, cx]) => {
    const sg = G(marG); tr(sg, cx, -24);
    E('rect', { x: -102, y: -82, width: 204, height: 164, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, sg);
    T(sg, 0, -34, hd, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(sg, 0, 8, bd, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });
    return sg;
  });
  E('rect', { x: -322, y: 90, width: 644, height: 84, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, marG);
  T(marG, 0, 124, 'CRITERION C PAYOFF · ORGANISE BY TEMPORAL PIVOTS', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(marG, 0, 154, 'Never summarise plot chronologically — build body paragraphs around pacing shifts!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('timeline') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('frame') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('pace') - 0.05, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('dev1') - 0.05, { set: 'stage', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('dev2') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'shock' } } })
    .shot(at('margin') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(brG, at('bridge') + 0.06, end('bridge') + 0.2, 780, 385);
  d.pop(tlG, at('timeline') + 0.06, end('timeline') + 0.2, 780, 385);
  d.pop(frG, at('frame') + 0.06, end('frame') + 0.2, 780, 385);
  d.pop(pcG, at('pace') + 0.06, end('pace') + 0.2, 780, 385);
  d.pop(d1G, at('dev1') + 0.06, end('dev1') + 0.2, 780, 385);
  d.pop(d2G, at('dev2') + 0.06, end('dev2') + 0.2, 780, 385);
  d.pop(marG, at('margin') + 0.06, end('margin') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('bridge') && t <= end('bridge') + 0.3) {
      brRows.forEach((rg, i) => op(rg, P(t, at('bridge') + 0.2 + i * 0.55, 0.35, pop)));
    }
    if (t >= at('timeline') && t <= end('timeline') + 0.3) {
      tr(imrPin, 95, -20, 0.9 + 0.22 * wave(t, 1.1));
      const pAna = P(t, mid('timeline', 0.28), 0.75, ease);
      attr(anaPath, 'stroke-dashoffset', (1 - pAna).toFixed(3));
      op(anaHead, clamp((pAna - 0.75) * 4));
      op(anaLab, P(t, mid('timeline', 0.32), 0.35, pop));
      const pPro = P(t, mid('timeline', 0.62), 0.75, ease);
      attr(proPath, 'stroke-dashoffset', (1 - pPro).toFixed(3));
      op(proHead, clamp((pPro - 0.75) * 4));
      op(proLab, P(t, mid('timeline', 0.65), 0.35, pop));
    }
    if (t >= at('frame') && t <= end('frame') + 0.3) {
      op(innerBox, P(t, mid('frame', 0.22), 0.4, pop));
    }
    if (t >= at('pace') && t <= end('pace') + 0.3) {
      paceCols.forEach((cg, i) => op(cg, P(t, at('pace') + 0.15 + i * 0.55, 0.35, pop)));
      const f = clamp((t - at('pace')) / Math.max(1, end('pace') - at('pace')));
      attr(speedDot, 'cx', lerp(-110, 95, ease(f)));
    }
    if (t >= at('dev1') && t <= end('dev1') + 0.3) {
      const shrink = P(t, mid('dev1', 0.4), 0.9, ease);
      attr(sumBar, 'width', lerp(604, 150, shrink));
    }
    if (t >= at('dev2') && t <= end('dev2') + 0.3) {
      sensCards.forEach((cg, i) => op(cg, P(t, at('dev2') + 0.25 + i * 0.6, 0.35, pop)));
    }
    if (t >= at('margin') && t <= end('margin') + 0.3) {
      marSteps.forEach((sg, i) => op(sg, P(t, at('margin') + 0.15 + i * 0.4, 0.35, pop)));
    }
  };
});
