/* Scene 2: 6.2 The 5 IB Fields of Inquiry for Framing Global Issues.
   Covers Field ≠ Global Issue opening trap, SHOWPIECE Animated 5 Fields of Inquiry Compass
   with sweeping compass needle (Fields 1-3 then 4-5), Hybrid Field 5 ∩ Field 3 intersection
   (Henrik Ibsen's An Enemy of the People [Example text]), Primary Field diagnostic (Field 2 vs
   Field 4), Learner Portfolio F1-F5 tagging strategy, and C-B-P-A-S mnemonic lock. */
scene('fields', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('folio'); d.who('motif'); d.who('voice'); d.who('claire');

  // 1. Opening Trap: Field ≠ Global Issue ('trap')
  const trapG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, trapG);
  T(trapG, 0, -150, 'EXAMINER ALARM: FIELD OF INQUIRY ≠ GLOBAL ISSUE', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -318, y: -112, width: 636, height: 108, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 3 }, trapG);
  T(trapG, 0, -68, '"My Global Issue today is Politics, power and justice."', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const tStrike = strike(trapG, -278, -74, 278, '#EF4444');
  T(trapG, 0, -28, 'Instant Criteria A & C ceiling before quoting a single line!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -318, y: 22, width: 636, height: 136, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, trapG);
  T(trapG, 0, 58, '✓  WHAT THE 5 FIELDS ACTUALLY ARE:', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(trapG, 0, 96, 'Broad **brainstorming compass points** to locate a shared tension —', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(trapG, 0, 128, 'NEVER ready-made Individual Oral Global Issues on their own!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. SHOWPIECE: Animated 5 Fields of Inquiry Compass ('compass1' + 'compass2')
  const cmpG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: IBLIT.gold, 'stroke-width': 4 }, cmpG);
  T(cmpG, 0, -198, 'THE 5 OFFICIAL IB FIELDS OF INQUIRY COMPASS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const nonExChip = chip(cmpG, 'Non-exhaustive · Fields frequently OVERLAP!', { size: 14.5, fill: '#1E1B4B', stroke: '#A78BFA', sw: 2.5, color: '#FFE45C' });
  tr(nonExChip, 0, -162);

  // Central compass rose
  const rose = G(cmpG); tr(rose, 0, 26);
  E('circle', { r: 68, fill: 'rgba(15,23,42,0.95)', stroke: IBLIT.gold, 'stroke-width': 3.5 }, rose);
  E('circle', { r: 54, fill: 'none', stroke: 'rgba(245,183,49,0.35)', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, rose);
  const needle = G(rose);
  E('polygon', { points: '0,-48 10,0 0,12 -10,0', fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 1.5 }, needle);
  E('polygon', { points: '0,48 10,0 0,-12 -10,0', fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, needle);
  E('circle', { r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, rose);

  const FIELDS = [
    ['FIELD 1', 'Culture, Identity & Community', 'Who belongs? Migration, class, gender', '#F06A8A', -216, -84, -52],
    ['FIELD 2', 'Beliefs, Values & Education', 'Conscience? Faith, hypocrisy, schooling', '#F5B731', 216, -84, 52],
    ['FIELD 3', 'Politics, Power & Justice', 'Who holds power? Censorship, rights', '#38BDF8', 220, 62, 114],
    ['FIELD 4', 'Art, Creativity & Imagination', 'Why art matters? Dissent, storytelling', '#A78BFA', 0, 178, 180],
    ['FIELD 5', 'Science, Tech & Environment', 'At what cost? Ecology, surveillance', '#22C55E', -220, 62, -114],
  ];

  const fBoxes = FIELDS.map(([num, title, sub, col, cx, cy, ang]) => {
    const fg = G(cmpG); tr(fg, cx, cy);
    E('rect', { x: -116, y: -39, width: 232, height: 78, rx: 14, fill: 'rgba(15,23,42,0.96)', stroke: col, 'stroke-width': 3 }, fg);
    T(fg, 0, -15, num, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    T(fg, 0, 7, title, { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(fg, 0, 26, sub, { size: 11.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { fg, ang };
  });

  // 3. Hybrid Field Intersection ('hybrid')
  const hybG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, hybG);
  T(hybG, 0, -172, 'WORKED EXAMPLE: HYBRID FIELD INTERSECTION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hybG, 0, -142, 'English dystopia + translated river drama (cf. Ibsen\'s An Enemy of the People [Example])', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Venn Circles
  E('circle', { cx: -74, cy: -16, r: 98, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 3.5 }, hybG);
  E('circle', { cx: 74, cy: -16, r: 98, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3.5 }, hybG);
  T(hybG, -108, -36, 'FIELD 5', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hybG, -108, -10, 'Science, Tech\n& Environment', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 19 });
  T(hybG, 108, -36, 'FIELD 3', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(hybG, 108, -10, 'Politics, Power\n& Justice', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 19 });
  T(hybG, 0, -14, 'HYBRID\nGI', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 16 });

  E('rect', { x: -322, y: 100, width: 644, height: 92, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: IBLIT.teal, 'stroke-width': 3 }, hybG);
  T(hybG, 0, 126, 'NARROWED GLOBAL ISSUE:', { size: 15, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(hybG, 0, 152, 'How economic self-interest suppresses environmental and', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hybG, 0, 176, 'technological warnings at the expense of ordinary local communities.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Primary Field Diagnostic: Field 2 vs Field 4 ('field24')
  const f24G = iblitCompare(d.fg,
    { title: 'FIELD 2 · BELIEFS & ED.', col: '#F5B731',
      body: '• Patriarchal schooling equating girls\' silence with moral virtue\n• Primary: **Field 2** (schooling + moral codes)\n• Intersects **Field 1** (gender & community)' },
    { title: 'FIELD 4 · ART & IMAGINATION', col: '#A78BFA',
      body: '• English banned-journalist memoir + translated exiled poetry\n• Focuses on **creative storytelling** preserving memory\n• Primes **Crit B** on metaphor & poetic form!' },
    { w: 720 });

  // 5. Practical Portfolio Strategy ('strategy')
  const stratG = iblitCard(d.fg,
    '**LEARNER PORTFOLIO & IO FIELD TACTICS:**\n• Tag every studied text **F1–F5** across DP1–DP2 so transnational pairings emerge organically\n• **Zero bonus marks** for reciting Field names aloud!\n• Never waste **45 seconds** of your 10-minute IO listing a Field — launch straight into your sharpened Global Issue!',
    { w: 700, size: 21, tab: 'SMART IO STRATEGY', tabCol: '#BE185D', stroke: IBLIT.accent, boldFill: '#FFE45C' });

  // 6. C-B-P-A-S Mnemonic Lock ('hook')
  const hkG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, hkG);
  T(hkG, 0, -134, 'MEMORY HOOK: THE 5 IB FIELDS OF INQUIRY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hkG, 0, -88, 'C  ·  B  ·  P  ·  A  ·  S', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B', ls: 4 });
  const cbItems = [
    ['C', 'Culture', '#F06A8A', -256],
    ['B', 'Beliefs', '#F5B731', -128],
    ['P', 'Politics', '#38BDF8', 0],
    ['A', 'Art', '#A78BFA', 128],
    ['S', 'Science', '#22C55E', 256],
  ];
  const cbTiles = cbItems.map(([lt, nm, col, cx]) => {
    const tg = G(hkG); tr(tg, cx, 18);
    E('rect', { x: -56, y: -50, width: 112, height: 108, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, 2, lt, { size: 42, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 38, nm, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return tg;
  });
  T(hkG, 0, 134, 'Launchpads only — ALWAYS narrow down through the 3 IB Global Issue Gates!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('compass1') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('compass2') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('hybrid') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('field24') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('strategy') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('hook') - 0.05, { set: 'room', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(trapG, at('trap') + 0.06, end('trap') + 0.15, 780, 385);
  d.pop(cmpG, at('compass1') + 0.06, end('compass2') + 0.15, 780, 388);
  d.pop(hybG, at('hybrid') + 0.06, end('hybrid') + 0.15, 780, 385);
  d.pop(f24G, at('field24') + 0.06, end('field24') + 0.15, 785, 385);
  d.pop(stratG, at('strategy') + 0.06, end('strategy') + 0.15, 785, 380);
  d.pop(hkG, at('hook') + 0.06, S.D + 10, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('trap') && t <= end('trap') + 0.3) {
      tStrike.set(P(t, mid('trap', 0.38), 0.5, easeOut));
    }
    if (t >= at('compass1') - 0.05 && t <= end('compass2') + 0.3) {
      let targetAng = -52;
      fBoxes.forEach(({ fg, ang }, i) => {
        const t0 = i < 3 ? at('compass1') + 0.3 + i * 2.2 : at('compass2') + 0.25 + (i - 3) * 2.4;
        const p = P(t, t0, 0.4, pop);
        op(fg, clamp(p * 2.5));
        if (t >= t0) targetAng = ang;
      });
      tr(needle, 0, 0, 1, targetAng);
      op(nonExChip, P(t, mid('compass2', 0.55), 0.4, pop));
    }
    if (t >= at('hook')) {
      cbTiles.forEach((tg, i) => op(tg, P(t, at('hook') + 0.18 + i * 0.32, 0.3, pop)));
    }
  };
});
