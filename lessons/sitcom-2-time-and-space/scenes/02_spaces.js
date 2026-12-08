/* Scene 2: 2.2 Cultural Values, Space, Place & Power Dynamics.
   Showpieces: Symbolic Setting vs Literal Backdrop Comparator + Cultural Stance Spectrum,
   Mei-Ling Vertical Staircase Cutaway (verbatim), 4-Quadrant D.U.C.B. Spatial Power Compass,
   Grandmother Borderland Footbridge Stanza (verbatim), and 3-Question Spatial Power Audit. */
scene('spaces', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('motif'); d.who('claire'); d.who('dr_rao'); d.who('folio'); d.who('voice');

  // 1. Showpiece: Literal Backdrop vs Symbolic Setting + Cultural Stance Spectrum ('backdrop')
  const backG = G(d.fg);
  E('rect', { x: -358, y: -218, width: 716, height: 436, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, backG);
  T(backG, 0, -172, 'LITERAL BACKDROP vs SYMBOLIC SPACE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -136, width: 304, height: 170, rx: 16, fill: 'rgba(239,68,68,0.13)', stroke: '#FF6B6B', 'stroke-width': 3 }, backG);
  T(backG, -174, -98, '✗  LITERAL BACKDROP', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(backG, -174, -58, 'Treats setting as passive\nwallpaper: "dark and rainy,\nwhich creates a sad mood"\n(Band 2 summary!)', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 25 });

  E('rect', { x: 22, y: -136, width: 304, height: 170, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, backG);
  T(backG, 174, -98, '✓  SYMBOLIC ARENA', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(backG, 174, -58, 'Encodes class, gender,\nempire, memory & access:\nwho enters, who sees,\nwho is excluded!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 25 });

  // Cultural stance spectrum bar
  E('rect', { x: -326, y: 66, width: 652, height: 118, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: IBLIT.violet, 'stroke-width': 2.5 }, backG);
  T(backG, 0, 96, 'CULTURAL STANCE SPECTRUM (AVOID CRUDE BINARIES!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('line', { x1: -260, y1: 132, x2: 260, y2: 132, stroke: '#94A3B8', 'stroke-width': 5, 'stroke-linecap': 'round' }, backG);
  const stanceDot = E('circle', { cx: -220, cy: 132, r: 13, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, backG);
  T(backG, -260, 166, 'ENDORSE', { size: 15.5, weight: 800, anchor: 'start', fill: '#94A3B8' });
  T(backG, 0, 166, 'NEGOTIATE FRICTION (Rich Works!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(backG, 260, 166, 'SUBVERT', { size: 15.5, weight: 800, anchor: 'end', fill: '#56D69B' });

  // 2. Showpiece: Mei-Ling Vertical Staircase Cutaway ('staircase' & 'vertical')
  const stG = G(d.fg);
  E('rect', { x: -358, y: -226, width: 716, height: 452, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, stG);
  T(stG, 0, -184, 'VERTICAL DIAGRAM OF CLASS POWER (VERBATIM)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Verbatim quote box at top
  E('rect', { x: -330, y: -158, width: 660, height: 122, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#64748B', 'stroke-width': 2 }, stG);
  T(stG, -310, -128, '"From the service staircase, Mei-Ling could hear only the silver', { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(stG, -310, -102, 'cutlery and the laugh that stopped whenever the **baize door** swung', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(stG, -310, -76, 'open. Upstairs, the **map of the harbour** hung framed in teak;', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(stG, -310, -50, 'downstairs, the **tide-mark** climbed the damp plaster in silence."', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });

  // Vertical cutaway layers below
  const upBox = G(stG); tr(upBox, 0, 12);
  E('rect', { x: -322, y: -32, width: 644, height: 64, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: IBLIT.gold, 'stroke-width': 2.5 }, upBox);
  T(upBox, -298, -4, 'UPSTAIRS', { size: 16, weight: 800, fill: '#FFE45C' });
  T(upBox, -165, -4, '**"map of the harbour"** framed in teak', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(upBox, -165, 20, 'Abstract ownership, wealth & aesthetic distance', { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });

  const midDoor = G(stG); tr(midDoor, 0, 74);
  E('rect', { x: -245, y: -18, width: 490, height: 36, rx: 18, fill: '#881337', stroke: IBLIT.accent, 'stroke-width': 2.5 }, midDoor);
  T(midDoor, 0, 6, 'BAIZE DOOR — Acoustic & Social Filter (laughter halts!)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const dnBox = G(stG); tr(dnBox, 0, 138);
  E('rect', { x: -322, y: -32, width: 644, height: 64, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: IBLIT.sky, 'stroke-width': 2.5 }, dnBox);
  T(dnBox, -298, -4, 'DOWNSTAIRS', { size: 16, weight: 800, fill: '#38BDF8' });
  T(dnBox, -165, -4, '**"tide-mark"** climbing damp plaster in silence', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(dnBox, -165, 20, 'Working bodies absorb the physical reality of the water', { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });

  // 3. Showpiece: 4-Quadrant D.U.C.B. Spatial Power Compass ('compass1' & 'compass2')
  const cmpG = G(d.fg);
  E('rect', { x: -360, y: -222, width: 720, height: 444, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, cmpG);
  T(cmpG, 0, -178, 'D.U.C.B. — FOUR SYMBOLIC SPATIAL ARCHETYPES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const quadSpec = [
    ['D · DOMESTIC', 'Parlours · Attics · Doors\nHansberry: Raisin in the Sun\n(cramped Chicago flat)', '#F06A8A', -192, -74],
    ['U · URBAN', 'Crowds · Transit · Alienation\nSingapore, Mumbai, Nairobi\n(historical palimpsests)', '#38BDF8', 192, -74],
    ['C · COLONIAL', 'Clubs · Maps · Plantations\nJean Rhys: Wide Sargasso Sea\n(Caribbean vs English attic)', '#F5B731', -192, 114],
    ['B · BORDERLAND', 'Liminal (Latin: limen)\nBridges · Frontiers · Exile\n(hybrid identity & transit)', '#56D69B', 192, 114],
  ];
  // Dashed connectors from hub to quadrants
  [[-54, -20], [54, -20], [-54, 60], [54, 60]].forEach(([x2, y2]) => {
    E('line', { x1: 0, y1: 20, x2, y2, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '5 4', opacity: 0.7 }, cmpG);
  });
  const quads = quadSpec.map(([head, body, col, cx, cy]) => {
    const qg = G(cmpG); tr(qg, cx, cy);
    E('rect', { x: -138, y: -66, width: 276, height: 132, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, qg);
    T(qg, 0, -36, head, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(qg, 0, -4, body, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });
    return qg;
  });
  // Centre hub (cleanly clears all 4 quadrants: gap is 108px vs hub diameter 76px)
  const hub = G(cmpG); tr(hub, 0, 20);
  E('circle', { r: 38, fill: '#1A1224', stroke: '#FFE45C', 'stroke-width': 3.5 }, hub);
  T(hub, 0, -4, 'CRAFT', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hub, 0, 15, 'POWER', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 4. Verbatim Borderland Footbridge Stanza ('footbridge' & 'erasure')
  const brG = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, brG);
  T(brG, 0, -178, 'LIMINAL BORDERLAND STANZA (VERBATIM)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -328, y: -150, width: 656, height: 146, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: IBLIT.emerald, 'stroke-width': 2.5 }, brG);
  T(brG, -304, -116, '"Our **passports** carry ink from two dead seasons;', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(brG, -304, -86, 'on the **iron footbridge between the customs sheds**,', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(brG, -304, -56, 'my grandmother keeps her **keys tied inside a handkerchief**', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(brG, -304, -26, 'to a courtyard **no street-sign remembers**."', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });

  const brL = G(brG); tr(brL, -166, 90);
  E('rect', { x: -158, y: -64, width: 316, height: 128, rx: 14, fill: 'rgba(239,68,68,0.13)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, brL);
  T(brL, 0, -32, 'BUREAUCRATIC ERASURE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(brL, 0, 0, '"iron" · "passports" · "customs sheds"\nMissing "street-sign" wipes places\noff official state maps', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });

  const brR = G(brG); tr(brR, 166, 90);
  E('rect', { x: -158, y: -64, width: 316, height: 128, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, brR);
  T(brR, 0, -32, 'INTIMATE MEMORY', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(brR, 0, 0, '"keys tied inside a handkerchief"\nTactile domestic belonging outlasts\npolitical renaming & borders!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });

  // 5. 3-Question Spatial Power Audit + Form Cues ('audit')
  const audG = G(d.fg);
  E('rect', { x: -358, y: -215, width: 716, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, audG);
  T(audG, 0, -168, '3-QUESTION SPATIAL POWER AUDIT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const aRows = [
    ['1. ACCESS', 'Who crosses thresholds freely — and who is excluded?', '#F06A8A', -96],
    ['2. FOCALISATION', 'Map-maker\'s bird\'s-eye gaze or inhabitant\'s lived view?', '#38BDF8', -12],
    ['3. TRAJECTORY', 'Does the space stay static, decay, fracture, or shift?', '#56D69B', 72],
  ].map(([tag, desc, col, yy]) => {
    const rg = G(audG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -32, width: 652, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('rect', { x: -312, y: -20, width: 172, height: 40, rx: 8, fill: col }, rg);
    T(rg, -226, 7, tag, { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -122, 7, desc, { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });
    return rg;
  });

  const formChip = chip(audG, 'Drama: proxemics & lighting · Prose: focalisation & motif · Poetry: imagery', { size: 14.5, fill: 'rgba(245,183,49,0.16)', stroke: IBLIT.gold, sw: 2, color: '#FFE45C' });
  tr(formChip, 0, 158);

  d.shot(0, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('staircase') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'neutral' } } })
    .shot(at('vertical') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('compass1') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('compass2') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('footbridge') - 0.05, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('erasure') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('audit') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(backG, at('backdrop') + 0.06, end('backdrop') + 0.2, 780, 385);
  d.pop(stG, at('staircase') + 0.06, end('vertical') + 0.2, 780, 385);
  d.pop(cmpG, at('compass1') + 0.06, end('compass2') + 0.2, 780, 385);
  d.pop(brG, at('footbridge') + 0.06, end('erasure') + 0.2, 780, 385);
  d.pop(audG, at('audit') + 0.06, end('audit') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('backdrop') && t <= end('backdrop') + 0.3) {
      const pS = P(t, mid('backdrop', 0.35), 1.4, easeOut);
      attr(stanceDot, 'cx', lerp(-220, 0, pS));
    }
    if (t >= at('staircase') && t <= end('vertical') + 0.3) {
      op(upBox, P(t, at('vertical') + 0.15, 0.35, pop));
      op(midDoor, P(t, at('vertical') + 0.45, 0.35, pop));
      op(dnBox, P(t, mid('vertical', 0.55), 0.35, pop));
    }
    if (t >= at('compass1') && t <= end('compass2') + 0.3) {
      op(quads[0], P(t, at('compass1') + 0.15, 0.35, pop));
      op(quads[1], P(t, mid('compass1', 0.52), 0.35, pop));
      op(quads[2], P(t, at('compass2') + 0.15, 0.35, pop));
      op(quads[3], P(t, mid('compass2', 0.52), 0.35, pop));
    }
    if (t >= at('footbridge') && t <= end('erasure') + 0.3) {
      op(brL, P(t, at('erasure') + 0.15, 0.35, pop));
      op(brR, P(t, mid('erasure', 0.45), 0.35, pop));
    }
    if (t >= at('audit') && t <= end('audit') + 0.3) {
      aRows.forEach((rg, i) => op(rg, P(t, at('audit') + 0.15 + i * 0.55, 0.35, pop)));
      op(formChip, P(t, mid('audit', 0.65), 0.35, pop));
    }
  };
});
