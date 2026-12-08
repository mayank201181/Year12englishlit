/* Scene 2: 7.2 HL Paper 1 Strategy — 65 + 65 + 5 Hard Stop & Form-Toolkit Switching [HL ONLY].
   Covers HL Blueprint (135m, BOTH passages, 40 marks, 35%), Candidate X (29/40) vs Candidate Y (33/40),
   SHOWPIECE Animated SL (75m) vs HL (135m) Time-Budget & 09:00–11:15 Clock Dashboard,
   4-Form Toolkit Switchboard, Worked Example Poetry -> Drama (Nora & Arjun), 3-Move Drama Plan,
   and Anti-Fatigue Exam Protocol. */
scene('hlswitch', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('claire'); d.who('folio'); d.who('motif'); d.who('voice');

  // 1. HL Paper 1 Official Blueprint ('hlblue')
  const hlG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, hlG);
  const hlTag = chip(hlG, 'HL ONLY · HIGHER LEVEL PAPER 1', { size: 17, fill: '#881337', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(hlTag, 0, -166);
  T(hlG, 0, -112, '2h 15m (135 min)  ·  NO CHOICE  ·  BOTH PASSAGES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const hCards = [
    ['PASSAGE 1 (FORM A)', '20 Marks', 'A5 · B5 · C5 · D5', '#38BDF8', -178],
    ['PASSAGE 2 (FORM B)', '20 Marks', 'Guaranteed different form!', '#F06A8A', 178],
  ];
  hCards.forEach(([title, mk, sub, col, cx]) => {
    const cg = G(hlG); tr(cg, cx, 6);
    E('rect', { x: -142, y: -74, width: 284, height: 148, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -38, title, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 10, mk, { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(cg, 0, 44, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  T(hlG, 0, 14, '+', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hlG, 0, 134, 'Combined Total: **40 Marks (2 × 20)**  ·  Weighting: **35% of HL Grade**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(hlG, 0, 168, 'Both essays are marked independently — zero bonus marks for extra pages on Essay 1!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // 2. Diminishing Returns: Candidate X vs Candidate Y ('diminish')
  const dmG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, dmG);
  T(dmG, 0, -170, 'DIMINISHING RETURNS: CANDIDATE X vs CANDIDATE Y', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Candidate X row
  E('rect', { x: -326, y: -136, width: 652, height: 126, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.5 }, dmG);
  T(dmG, -306, -104, '✗  CANDIDATE X (OVERRUNS ESSAY 1)', { size: 16.5, weight: 800, fill: '#FCA5A5' });
  T(dmG, 306, -104, 'TOTAL: 29 / 40', { size: 18, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  const xB1 = E('rect', { x: -306, y: -86, width: 0, height: 34, rx: 8, fill: '#F59E0B' }, dmG);
  const xB2 = E('rect', { x: 60, y: -86, width: 0, height: 34, rx: 8, fill: '#DC2626' }, dmG);
  T(dmG, -126, -64, 'Essay 1: 85m → 18 / 20', { size: 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(dmG, 183, -64, 'E2: 50m (0 plan) → 11 / 20', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dmG, -306, -26, 'Chasing +2 extra marks on Poetry destroys Drama planning (-7 marks!)', { size: 14, weight: 700, fill: '#FCA5A5', font: FB });

  // Candidate Y row
  E('rect', { x: -326, y: 12, width: 652, height: 126, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 2.5 }, dmG);
  T(dmG, -306, 44, '✓  CANDIDATE Y (HARD STOP AT MINUTE 65)', { size: 16.5, weight: 800, fill: '#56D69B' });
  T(dmG, 306, 44, 'TOTAL: 33 / 40', { size: 18, weight: 800, anchor: 'end', fill: '#56D69B' });
  const yB1 = E('rect', { x: -306, y: 62, width: 0, height: 34, rx: 8, fill: '#3B82F6' }, dmG);
  const yB2 = E('rect', { x: -12, y: 62, width: 0, height: 34, rx: 8, fill: '#10B981' }, dmG);
  const yBuf = E('rect', { x: 282, y: 62, width: 0, height: 34, rx: 6, fill: '#FFE45C' }, dmG);
  T(dmG, -162, 84, 'Essay 1: 65m → 16 / 20', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dmG, 132, 84, 'Essay 2: 65m → 17 / 20', { size: 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(dmG, -306, 122, 'Full 15-min conceptual plan on Essay 2 + 5m buffer wins by +4 marks!', { size: 14, weight: 700, fill: '#A7F3D0', font: FB });
  T(dmG, 0, 178, 'Even two balanced **16 / 20** essays (**32 / 40**) outscore 18 + 11 (**29 / 40**)!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. SHOWPIECE: Animated SL vs HL Exam Stopwatch & 09:00–11:15 Budget ('budget')
  const bgG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: IBLIT.teal, 'stroke-width': 4 }, bgG);
  T(bgG, 0, -190, 'HL 65 · 65 · 5 STOPWATCH & WALL-CLOCK CHECKPOINTS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated top clock readout + sweeping dial
  const hlDial = G(bgG); tr(hlDial, -264, -112);
  E('circle', { r: 42, fill: 'rgba(15,23,42,0.95)', stroke: '#FFE45C', 'stroke-width': 4 }, hlDial);
  const hlArc = E('circle', { r: 32, fill: 'none', stroke: '#38BDF8', 'stroke-width': 7, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', transform: 'rotate(-90)' }, hlDial);
  const hlHand = E('line', { x1: 0, y1: 0, x2: 0, y2: -24, stroke: '#F06A8A', 'stroke-width': 4, 'stroke-linecap': 'round' }, hlDial);
  E('circle', { r: 4.5, fill: '#FFE45C' }, hlDial);
  const hlClockTxt = T(bgG, -142, -116, '09:00', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hlMinTxt = T(bgG, -142, -86, 'Min 0 / 135', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Checkpoint box (top right)
  E('rect', { x: -58, y: -156, width: 386, height: 88, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F06A8A', 'stroke-width': 2.5 }, bgG);
  T(bgG, 135, -130, 'EXAM-ROOM CHECKPOINTS (09:00 START)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(bgG, 135, -104, 'Hard Stop E1: 10:05 (65m) · E2 Plan: 10:20 (80m)', { size: 13, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bgG, 135, -80, 'Stop E2 Write: 11:10 (130m) · End: 11:15 (135m)', { size: 13, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // SL comparison strip
  T(bgG, -326, -36, 'SL · 75 min (1 Passage · 20 marks)', { size: 14, weight: 800, fill: '#94A3B8' });
  E('rect', { x: -326, y: -24, width: 72, height: 32, rx: 6, fill: '#3B82F6' }, bgG);
  T(bgG, -290, -3, '15m', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -251, y: -24, width: 266, height: 32, rx: 6, fill: '#BE185D' }, bgG);
  T(bgG, -118, -3, 'Write Essay · 55 min', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 18, y: -24, width: 28, height: 32, rx: 6, fill: '#059669' }, bgG);
  T(bgG, 32, -3, '5m', { size: 11, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // HL 135-min strip (total width = 652px, x: -326 to +326, ~4.83px/min)
  // 15m=72 | 50m=242 | 15m=72 | 50m=242 | 5m=24 (sum = 652px)
  T(bgG, -326, 36, 'HL · 135 min (BOTH Passages · 40 marks)', { size: 14.5, weight: 800, fill: '#FFE45C' });
  const hlSegs = [
    [-326, 72, '#3B82F6', 'Plan', '15m'],
    [-254, 242, '#BE185D', 'Essay 1 Write', '50m'],
    [-12, 72, '#7C3AED', 'Plan', '15m'],
    [60, 242, '#9F1239', 'Essay 2 Write', '50m'],
    [302, 24, '#059669', '5m', ''],
  ];
  hlSegs.forEach(([sx, sw, fill, l1, l2]) => {
    E('rect', { x: sx + 1, y: 48, width: sw - 2, height: 56, rx: 7, fill, stroke: '#0F172A', 'stroke-width': 2 }, bgG);
    T(bgG, sx + sw / 2, l2 ? 72 : 81, l1, { size: sw < 30 ? 11 : 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    if (l2) T(bgG, sx + sw / 2, 92, l2, { size: 12, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  });
  // Hard stop vertical wall at x = -12 (minute 65)
  E('line', { x1: -12, y1: 38, x2: -12, y2: 122, stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-dasharray': '5 4' }, bgG);
  const stopPill = chip(bgG, 'HARD STOP: 65m (10:05)', { size: 14, fill: '#B91C1C', stroke: '#FFE45C', sw: 2, color: '#FFFFFF' });
  tr(stopPill, -12, 140);
  const hlPlay = E('line', { x1: -326, y1: 42, x2: -326, y2: 110, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, bgG);
  T(bgG, 0, 184, '65m (Essay 1)  +  65m (Essay 2)  +  5m (Buffer)  =  **135 minutes**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 4. 4-Form Toolkit Switch Matrix ('toolkits')
  const tkG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, tkG);
  T(tkG, 0, -172, 'MINUTE-65 FORM-TOOLKIT SWITCHBOARD', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const forms = [
    ['POETRY', 'Form/metre · caesura (pause)\nenjambment (run-on) · volta (turn)\nsibilance/plosives · lyrical persona', '#38BDF8', -164, -56],
    ['DRAMA', 'Stage directions · proxemics\n(actor spacing) · lighting/sound\nprops · subtext · dramatic irony', '#F06A8A', 164, -56],
    ['PROSE FICTION', 'Focalisation (viewpoint) · free\nindirect discourse (inner voice)\npsychic distance · motif · pacing', '#A78BFA', -164, 96],
    ['NON-FICTION', 'Experiencing vs retrospective\npersona · ethos/pathos/logos\nanecdote · parataxis · truth-claims', '#56D69B', 164, 96],
  ];
  const fEls = forms.map(([hd, bd, col, cx, cy]) => {
    const fg = G(tkG); tr(fg, cx, cy);
    E('rect', { x: -154, y: -64, width: 308, height: 128, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, fg);
    E('rect', { x: -138, y: -50, width: 158, height: 30, rx: 8, fill: col }, fg);
    T(fg, -59, -30, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(fg, -138, 0, bd, { size: 14, weight: 700, fill: '#FFFFFF', font: FB, lh: 20 });
    return fg;
  });
  T(tkG, 0, 186, 'Shed Essay 1\'s vocabulary completely — read Drama as **live 3D theatre**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 5. Worked Example: Nora & Arjun Drama Extract ('drama1')
  const dr1G = iblitCard(d.fg,
    '**[Stage cue]:** Fluorescent strip flickers; **NORA** folds laminated ferry timetable smaller; **ARJUN** stops **"two metres short"** with unsealed box.\n**ARJUN:** "The landlord signed the release."\n**NORA:** (not looking up) "Good. Then the kettle won\'t need descaling."\n**[Pause. The fluorescent tube hums louder.]**',
    { w: 710, size: 19.5, tab: 'HL PASSAGE 2: POETRY → DRAMA', tabCol: '#BE185D', stroke: IBLIT.accent, boldFill: '#FFE45C' });

  // 6. 3-Movement Drama Plan ('drama2')
  const dr2G = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, dr2G);
  T(dr2G, 0, -166, '3-MOVEMENT DRAMA PLAN (MINUTES 65–80)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dMoves = [
    ['MOVE 1', 'Spatial Alienation & Exposure', 'Proxemics ("two metres short") + stark flickering fluorescent light', '#38BDF8', -86],
    ['MOVE 2', 'Props as Displaced Anxiety', 'Shrinking folded timetable (lost mobility) vs unsealed box', '#F5B731', 4],
    ['MOVE 3', 'Subtextual Evasion & Silence', 'Kettle trivia + louder humming pause dramatising unspoken rupture', '#F06A8A', 94],
  ];
  const dmEls = dMoves.map(([tag, hd, desc, col, yy]) => {
    const mg = G(dr2G); tr(mg, 0, yy);
    E('rect', { x: -326, y: -36, width: 652, height: 72, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, mg);
    E('rect', { x: -312, y: -22, width: 96, height: 44, rx: 9, fill: col }, mg);
    T(mg, -264, 6, tag, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(mg, -200, -5, hd, { size: 18, weight: 800, fill: '#FFFFFF' });
    T(mg, -200, 20, desc, { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
    return mg;
  });
  T(dr2G, 0, 174, 'Write **Min 80–130** · Final **5 min (130–135)**: polish BOTH HL essays!', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 7. Anti-Fatigue Protocol ('fatigue')
  const fatG = iblitCard(d.fg,
    '**PREVENTING MINUTE-80 FATIGUE COLLAPSE [HL]:**\n• **1. Strategic order:** glance 60s at both passages; commit your order in mocks\n• **2. 30-second reset at minute 65:** stretch fingers, breathe, load Passage 2\'s form\n• **3. Protect Essay 2\'s 15-min plan:** 3 dense conceptual movements outscore 5 thin ones — **16 + 16 = 32/40** beats **18 + 11 = 29/40**!',
    { w: 710, size: 20, tab: 'HL ANTI-FATIGUE PROTOCOL', tabCol: '#0F766E', stroke: IBLIT.teal, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('diminish') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('budget') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('toolkits') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 460, s: 0.96, mood: 'smug' } } })
    .shot(at('drama1') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('drama2') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fatigue') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(hlG, at('hlblue') + 0.06, end('hlblue') + 0.15, 780, 385);
  d.pop(dmG, at('diminish') + 0.06, end('diminish') + 0.15, 785, 385);
  d.pop(bgG, at('budget') + 0.06, end('budget') + 0.15, 780, 388);
  d.pop(tkG, at('toolkits') + 0.06, end('toolkits') + 0.15, 780, 385);
  d.pop(dr1G, at('drama1') + 0.06, end('drama1') + 0.15, 785, 385);
  d.pop(dr2G, at('drama2') + 0.06, end('drama2') + 0.15, 780, 385);
  d.pop(fatG, at('fatigue') + 0.06, S.D + 10, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('diminish') && t <= end('diminish') + 0.3) {
      const p1 = P(t, at('diminish') + 0.2, 0.9, easeOut);
      const p2 = P(t, mid('diminish', 0.45), 0.9, easeOut);
      attr(xB1, 'width', 360 * p1);
      attr(xB2, 'width', 246 * p1);
      attr(yB1, 'width', 288 * p2);
      attr(yB2, 'width', 288 * p2);
      attr(yBuf, 'width', 24 * p2);
    }
    if (t >= at('budget') && t <= end('budget') + 0.3) {
      const p = P(t, at('budget') + 0.2, Math.max(2, end('budget') - at('budget') - 0.4), linear);
      const totalM = Math.round(p * 135);
      const hh = 9 + Math.floor(totalM / 60), mm = totalM % 60;
      setText(hlClockTxt, `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`);
      setText(hlMinTxt, `Min ${totalM} / 135`);
      hlArc.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      tr(hlHand, 0, 0, 1, p * 360);
      const px = lerp(-326, 326, p);
      attr(hlPlay, 'x1', px); attr(hlPlay, 'x2', px);
    }
    if (t >= at('toolkits') && t <= end('toolkits') + 0.3) {
      fEls.forEach((fg, i) => op(fg, P(t, at('toolkits') + 0.2 + i * 1.1, 0.35, pop)));
    }
    if (t >= at('drama2') && t <= end('drama2') + 0.3) {
      dmEls.forEach((mg, i) => op(mg, P(t, at('drama2') + 0.2 + i * 0.9, 0.35, pop)));
    }
  };
});
