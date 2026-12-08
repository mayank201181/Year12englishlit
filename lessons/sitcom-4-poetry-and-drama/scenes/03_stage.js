/* Scene 3: 4.3 Drama as 3D live performance.
   Covers Elena & Marcus Staging 1 vs 2 discovery, Four Functions of Stage Directions
   (Spatial, Kinesic/Proxemic, Vocal/Temporal, Chiaroscuro & Diegetic/Non-Diegetic sound),
   Entrances/Exits & Symbolic Props (Ibsen's A Doll's House), Naturalism vs Expressionism vs
   Brechtian Verfremdungseffekt, SHOWPIECE Proscenium Stage Blueprint ("The Auction Room"),
   Proxemic Vector & Brass Key acoustics, and S-P-L-P-S + active theatrical verbs. */
scene('stage', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('motif'); d.who('folio'); d.who('voice'); d.who('claire');

  // 1. Elena & Marcus Staging 1 vs Staging 2 ('key')
  const keyG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, keyG);
  T(keyG, 0, -184, 'SAME 10 SPOKEN WORDS · STAGECRAFT REWRITES MEANING', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -158, width: 652, height: 64, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: '#94A3B8', 'stroke-width': 2 }, keyG);
  T(keyG, 0, -130, 'ELENA: "Did you bring the key?"   ·   MARCUS: "It\'s on the sideboard."', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(keyG, 0, -106, '(Not a single spoken word changes between Staging 1 and Staging 2!)', { size: 13.5, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Staging 1 (Warm)
  E('rect', { x: -326, y: -78, width: 314, height: 240, rx: 14, fill: 'rgba(245,183,49,0.13)', stroke: '#F5B731', 'stroke-width': 2.5 }, keyG);
  T(keyG, -169, -46, 'STAGING 1 · INTIMATE WARMTH', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('ellipse', { cx: -169, cy: 20, rx: 92, ry: 42, fill: glow('#F5B731'), opacity: 0.45 }, keyG);
  E('circle', { cx: -206, cy: 18, r: 16, fill: '#F06A8A' }, keyG);
  T(keyG, -206, 23, 'E', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: -132, cy: 18, r: 16, fill: '#38BDF8' }, keyG);
  T(keyG, -132, 23, 'M', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -182, y: 12, width: 26, height: 12, rx: 4, fill: '#FFE45C' }, keyG);
  T(keyG, -169, 92, '• Warm kitchen lamp · 0.5m apart', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(keyG, -169, 118, '• Brass key slid across table', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(keyG, -169, 144, '→ Domestic trust & closeness', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Staging 2 (Cold estrangement)
  E('rect', { x: 12, y: -78, width: 314, height: 240, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 2.5 }, keyG);
  T(keyG, 169, -46, 'STAGING 2 · COLD ESTRANGEMENT', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('rect', { x: 108, y: -26, width: 122, height: 8, rx: 4, fill: '#E2E8F0' }, keyG);
  E('circle', { cx: 68, cy: -2, r: 15, fill: '#F06A8A' }, keyG);
  T(keyG, 68, 3, 'E', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: 270, cy: 52, r: 15, fill: '#38BDF8' }, keyG);
  T(keyG, 270, 57, 'M', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: 84, y1: 4, x2: 254, y2: 46, stroke: '#F06A8A', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, keyG);
  E('rect', { x: 154, y: 18, width: 30, height: 14, rx: 4, fill: '#B45309', stroke: '#FFE45C', 'stroke-width': 1.5 }, keyG);
  T(keyG, 169, 92, '• Harsh strip-light · back turned', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(keyG, 169, 118, '• Rusted key isolated centre stage', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(keyG, 169, 144, '→ Power rift via proxemics!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#F06A8A', font: FB });

  T(keyG, 0, 198, 'Drama = Spoken Dialogue + Stagecraft (Never read it like a novel!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Four Functions of Stage Directions ('dirs')
  const dirG = iblitSteps(d.fg, 'STAGE DIRECTIONS · 4 SILENT ARCHITECTURAL CUES', [
    ['SPATIAL', 'Set, walls, locked doors → entrapment / class'],
    ['PROXEMICS', 'Distance, kinesic posture & gaze aversion'],
    ['VOCAL / TIME', 'Softly, pauses → body betrays spoken words'],
    ['LIGHT & SOUND', '**Chiaroscuro** · **diegetic** vs **non-diegetic**'],
  ], { w: 720, stroke: IBLIT.accent });

  // 3. Entrances, Exits & Symbolic Props ('props')
  const prpG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, prpG);
  T(prpG, 0, -168, 'ENTRANCES, EXITS, OFFSTAGE & SYMBOLIC PROPS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Threshold & Offstage
  E('rect', { x: -326, y: -132, width: 314, height: 284, rx: 14, fill: 'rgba(20,184,166,0.12)', stroke: '#14B8A6', 'stroke-width': 2.5 }, prpG);
  T(prpG, -169, -98, 'THRESHOLDS & OFFSTAGE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  // Door visual + shockwave
  E('rect', { x: -210, y: -74, width: 82, height: 112, rx: 6, fill: '#334155', stroke: '#5EEAD4', 'stroke-width': 3 }, prpG);
  E('circle', { cx: -142, cy: -18, r: 5, fill: '#FFE45C' }, prpG);
  const knock1 = E('circle', { cx: -169, cy: -18, r: 24, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, prpG);
  const knock2 = E('circle', { cx: -169, cy: -18, r: 44, fill: 'none', stroke: '#F06A8A', 'stroke-width': 2 }, prpG);
  T(prpG, -169, 70, '• Who enters unannounced?', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(prpG, -169, 98, '• Abrupt exit denies closure', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(prpG, -169, 126, '• Offstage knocks expand world', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Right: Symbolic Props
  E('rect', { x: 12, y: -132, width: 314, height: 284, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, prpG);
  T(prpG, 169, -98, 'SYMBOLIC STAGE PROPS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(prpG, 169, -56, 'Physical objects handled live', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(prpG, 169, -28, 'carry immediate material weight:', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(prpG, 169, 8, '• Unopened letter in a coat pocket', { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(prpG, 169, 36, '• Fragile heirloom gripped / broken', { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  E('rect', { x: 32, y: 60, width: 274, height: 74, rx: 10, fill: 'rgba(240,106,138,0.18)', stroke: '#F06A8A', 'stroke-width': 2 }, prpG);
  T(prpG, 169, 90, 'Henrik Ibsen, "A Doll\'s House" [Ex.]', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(prpG, 169, 116, 'Iconic closing door → autonomy!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(prpG, 0, 184, 'Concrete objects anchor abstract themes of autonomy, legacy & guilt.', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. Three Theatrical Modes & The Fourth Wall ('modes')
  const modG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, modG);
  T(modG, 0, -180, 'STAGING AESTHETICS & THE FOURTH WALL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mCols = [
    ['NATURALISM', 'INTACT 4th WALL', 'Lifelike domestic\nbox-set & props\n\nEmpathetic\nimmersion', '#38BDF8', -222],
    ['EXPRESSIONISM', 'PLASTIC THEATRE', 'Distorted light,\nprojections & walls\nWilliams, "Glass\nMenagerie" [Ex.]', '#A78BFA', 0],
    ['BRECHTIAN EPIC', 'BROKEN 4th WALL', 'Placards, visible\nrigs & songs\nVerfremdungseffekt\n"Mother Courage"', '#F06A8A', 222],
  ].map(([hd, tag, body, col, cx]) => {
    const cg = G(modG); tr(cg, cx, 8);
    E('rect', { x: -102, y: -148, width: 204, height: 300, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, 0, -114, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -88, y: -96, width: 176, height: 30, rx: 8, fill: col }, cg);
    T(cg, 0, -76, tag, { size: 12.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(cg, 0, -34, body, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
    return cg;
  });

  // 5. SHOWPIECE 3: Animated Proscenium Stage Blueprint ("The Auction Room") ('auction1')
  const stgG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, stgG);
  T(stgG, 0, -190, 'PROSCENIUM STAGE BLUEPRINT · "THE AUCTION ROOM"', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 9-zone grid: x from -310 to +310 (w=620), y from -166 to +62 (h=228)
  E('rect', { x: -310, y: -166, width: 620, height: 228, rx: 10, fill: '#141927', stroke: '#F06A8A', 'stroke-width': 3 }, stgG);
  [-103, 103].forEach(gx => E('line', { x1: gx, y1: -166, x2: gx, y2: 62, stroke: 'rgba(255,255,255,0.18)', 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }, stgG));
  [-90, -14].forEach(gy => E('line', { x1: -310, y1: gy, x2: 310, y2: gy, stroke: 'rgba(255,255,255,0.18)', 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }, stgG));

  // Zone labels (actor perspective)
  [
    ['UPSTAGE RIGHT (UR)', -206, -146], ['UPSTAGE CENTRE (UC)', 0, -146], ['UPSTAGE LEFT (UL)', 206, -146],
    ['CENTRE RIGHT (CR)', -206, -70], ['CENTRE STAGE (CS)', 0, -70], ['CENTRE LEFT (CL)', 206, -70],
    ['DOWNSTAGE RIGHT (DR)', -206, 0], ['DOWNSTAGE CENTRE (DC)', 0, 0], ['DOWNSTAGE LEFT (DL)', 206, 0],
  ].forEach(([lbl, lx, ly]) => T(stgG, lx, ly, lbl, { size: 11.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB }));

  // Harsh winter daylight pool at Upstage Centre
  const lightPool = E('ellipse', { cx: 0, cy: -102, rx: 118, ry: 46, fill: '#FEF3C7', opacity: 0.25, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '5 3' }, stgG);
  // Pendulum clock prop
  E('rect', { x: -56, y: -130, width: 60, height: 34, rx: 6, fill: '#B45309', stroke: '#FFE45C', 'stroke-width': 2 }, stgG);
  E('line', { x1: -48, y1: -124, x2: -6, y2: -102, stroke: '#EF4444', 'stroke-width': 2.5 }, stgG);
  T(stgG, -26, -108, 'CLOCK', { size: 11, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Arthur (UC) & Clara (DL)
  E('circle', { cx: 46, cy: -120, r: 17, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2.5 }, stgG);
  T(stgG, 46, -114, 'A', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(stgG, 46, -93, 'ARTHUR (rigid)', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FDA4AF', font: FB });

  // Clara in slate shadow DL
  E('rect', { x: 118, y: 15, width: 184, height: 43, rx: 8, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 1.5 }, stgG);
  E('circle', { cx: 158, cy: 36, r: 17, fill: '#0284C7', stroke: '#FFFFFF', 'stroke-width': 2.5 }, stgG);
  T(stgG, 158, 42, 'C', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(stgG, 238, 33, 'CLARA (DL door)', { size: 12, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(stgG, 238, 49, '"slate shadow"', { size: 11.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Diagonal Proxemic tension line
  const proxLine = arrow(stgG, 62, -96, 144, 18, { color: '#FFE45C', width: 3.5, head: 11 });

  // Fourth wall & Audience bar
  E('line', { x1: -326, y1: 86, x2: 326, y2: 86, stroke: '#D97706', 'stroke-width': 3.5, 'stroke-dasharray': '12 6' }, stgG);
  const fwChip = chip(stgG, 'THE FOURTH WALL (INVISIBLE / BROKEN)', { size: 13.5, fill: '#D97706', stroke: '#FFE45C', sw: 2, color: '#FFFFFF' });
  tr(fwChip, 0, 86);

  // Audience sightlines + bar
  E('line', { x1: -160, y1: 154, x2: -10, y2: -86, stroke: 'rgba(148,163,184,0.35)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, stgG);
  E('line', { x1: 160, y1: 154, x2: 158, y2: 56, stroke: 'rgba(56,189,248,0.55)', 'stroke-width': 2 }, stgG);
  E('rect', { x: -250, y: 146, width: 500, height: 42, rx: 14, fill: 'rgba(255,255,255,0.08)', stroke: '#94A3B8', 'stroke-width': 2 }, stgG);
  T(stgG, 0, 173, 'AUDIENCE · ROW 5 SIGHTLINES & INTERPRETIVE WITNESS', { size: 15, weight: 800, anchor: 'middle', fill: '#E2E8F0' });

  // 6. Auction Room Proxemics & Brass Key Zoom ('auction2')
  const a2G = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.rose, 'stroke-width': 4 }, a2G);
  T(a2G, 0, -168, 'PROXEMIC GULF & SYMBOLIC PROP IN ACTION', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -136, width: 652, height: 94, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 2.5 }, a2G);
  T(a2G, 0, -98, 'ARTHUR (tapping brass clock key on his knee):', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(a2G, 0, -64, '"Men who sell a house do not need heating."', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const a2Cards = [
    ['LIGHTING BORDER', 'Clara stops **"short of the light"**\n— refusing his moral terrain', '#38BDF8', -166],
    ['ACOUSTIC WEAPON', 'Cracked clock + rhythmic key tap\nconvert inheritance into guilt', '#FFE45C', 166],
  ].map(([hd, bd, col, cx]) => {
    const cg = G(a2G); tr(cg, cx, 78);
    E('rect', { x: -158, y: -82, width: 316, height: 164, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, 0, -44, hd, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -2, bd, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });
    return cg;
  });

  // 7. S-P-L-P-S Mnemonic + Theatrical Verbs ('splps')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, spG);
  T(spG, 0, -168, 'DRAMA AS 3D PERFORMANCE: S-P-L-P-S', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const spBadges = [
    ['S', 'SPACE', '#F06A8A', -260],
    ['P', 'PROXEMICS', '#F5B731', -130],
    ['L', 'LIGHTING', '#38BDF8', 0],
    ['P', 'PROPS', '#A78BFA', 130],
    ['S', 'SILENCE', '#56D69B', 260],
  ].map(([ltr, hd, col, cx]) => {
    const bg = G(spG); tr(bg, cx, -48);
    E('rect', { x: -58, y: -76, width: 116, height: 152, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, bg);
    T(bg, 0, -18, ltr, { size: 42, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, 32, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return bg;
  });

  E('rect', { x: -322, y: 66, width: 644, height: 114, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, spG);
  T(spG, 0, 98, 'ASK: "WHAT DOES AN AUDIENCE IN ROW 5 SEE AND HEAR?"', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, 0, 132, 'Active theatrical verbs: **stages · blocks · isolates · frames · externalises**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(spG, 0, 160, '(Never write "the narrator tells us" — write "the playwright stages"!)', { size: 14.5, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('dirs') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('props') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('modes') - 0.05, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('auction1') - 0.05, { set: 'stage', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('auction2') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('splps') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(keyG, at('key') + 0.06, end('key') + 0.2, 780, 385);
  d.pop(dirG, at('dirs') + 0.06, end('dirs') + 0.2, 780, 385);
  d.pop(prpG, at('props') + 0.06, end('props') + 0.2, 780, 385);
  d.pop(modG, at('modes') + 0.06, end('modes') + 0.2, 780, 385);
  d.pop(stgG, at('auction1') + 0.06, end('auction1') + 0.2, 780, 385);
  d.pop(a2G, at('auction2') + 0.06, end('auction2') + 0.2, 780, 385);
  d.pop(spG, at('splps') + 0.06, end('splps') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('dirs') && t <= end('dirs') + 0.3) {
      dirG.step(1 + 3.5 * P(t, at('dirs') + 0.25, end('dirs') - at('dirs') - 0.8, linear));
    }
    if (t >= at('props') && t <= end('props') + 0.3) {
      const w1 = wave(t, 1.2);
      attr(knock1, 'r', 16 + 26 * w1); op(knock1, 0.85 * (1 - w1));
      const w2 = wave(t, 1.2, 0.5);
      attr(knock2, 'r', 16 + 34 * w2); op(knock2, 0.85 * (1 - w2));
    }
    if (t >= at('modes') && t <= end('modes') + 0.3) {
      mCols.forEach((cg, i) => op(cg, P(t, at('modes') + 0.15 + i * 0.65, 0.35, pop)));
    }
    if (t >= at('auction1') && t <= end('auction1') + 0.3) {
      op(lightPool, 0.2 + 0.14 * wave(t, 1.4));
      proxLine.set(P(t, mid('auction1', 0.45), 0.7, easeOut));
    }
    if (t >= at('auction2') && t <= end('auction2') + 0.3) {
      a2Cards.forEach((cg, i) => op(cg, P(t, at('auction2') + 0.25 + i * 0.55, 0.35, pop)));
    }
    if (t >= at('splps') && t <= end('splps') + 0.3) {
      spBadges.forEach((bg, i) => op(bg, P(t, at('splps') + 0.12 + i * 0.28, 0.32, pop)));
    }
  };
});
