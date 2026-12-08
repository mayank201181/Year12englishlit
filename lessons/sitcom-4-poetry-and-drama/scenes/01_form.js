/* Scene 1: 4.1 Form, metre, lineation & volta.
   Covers Version A vs B discovery (enjambment & caesura), Interactive Scansion Meter Pulse
   (iambic pentameter cracking at trochee & spondee + anapest/dactyl), Petrarchan vs Shakespearean
   sonnet architecture with glowing volta pivots, Fixed Forms vs Free Verse, unseen sonnet
   "The Cartographer's Widow" (octave enjambment + Line-9 "Still—salt" spondaic volta), and F-M-L-V. */
scene('form', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('motif'); d.who('folio'); d.who('voice'); d.who('claire');

  // 1. Discovery Version A vs Version B ('pulse')
  const abG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, abG);
  T(abG, 0, -180, 'SAME 15 WORDS · DIFFERENT LINEATION & BREATH', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Version A
  E('rect', { x: -326, y: -152, width: 652, height: 122, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: IBLIT.sky, 'stroke-width': 2.5 }, abG);
  T(abG, -304, -122, 'VERSION A · END-STOPPED IAMBIC PENTAMETER', { size: 16.5, weight: 800, fill: '#38BDF8' });
  T(abG, -304, -88, '"The harbour froze before the ferries left,', { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
  T(abG, -304, -56, 'And winter locked the iron chains in place."', { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
  T(abG, 304, -56, 'Orderly, inevitable calm', { size: 14.5, weight: 700, anchor: 'end', fill: '#7DD3FC', font: FB });

  // Version B
  E('rect', { x: -326, y: -12, width: 652, height: 158, rx: 14, fill: 'rgba(240,106,138,0.12)', stroke: IBLIT.rose, 'stroke-width': 3 }, abG);
  T(abG, -304, 18, 'VERSION B · ENJAMBMENT + MID-LINE CAESURA', { size: 16.5, weight: 800, fill: '#F06A8A' });
  T(abG, -304, 52, '"The harbour froze before the **ferries**', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(abG, -304, 82, '**left—**and winter locked / the iron chains', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(abG, -304, 112, 'in place."', { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
  const enjTag = chip(abG, 'ENJAMBMENT (spill)', { size: 15, fill: 'rgba(245,183,49,0.22)', stroke: '#FFE45C', sw: 2, color: '#FFE45C' });
  tr(enjTag, 195, 50);
  const caeTag = chip(abG, 'CAESURA (dash pause)', { size: 15, fill: 'rgba(240,106,138,0.24)', stroke: '#F06A8A', sw: 2, color: '#FECDD3' });
  tr(caeTag, 195, 100);

  T(abG, 0, 188, 'Form is never decoration — it choreographs how the mind breathes!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. SHOWPIECE 1: Interactive Scansion Meter Pulse ('feet')
  const scanG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, scanG);
  T(scanG, 0, -184, 'INTERACTIVE SCANSION PULSE · BASELINE VS BREAK', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Baseline: 5 iambs (10 syllables)
  E('rect', { x: -328, y: -158, width: 656, height: 126, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: '#38BDF8', 'stroke-width': 2.5 }, scanG);
  T(scanG, -308, -132, 'IAMBIC PENTAMETER BASELINE (5 IAMBS = 10 SYLLABLES · ˘ /)', { size: 15, weight: 800, fill: '#38BDF8' });
  const syls = ['da', 'DUM', 'da', 'DUM', 'da', 'DUM', 'da', 'DUM', 'da', 'DUM'];
  const scanNodes = syls.map((lab, i) => {
    const x = -282 + i * 62;
    const strong = i % 2 === 1;
    const ng = G(scanG); tr(ng, x, -74);
    const circ = E('circle', { r: strong ? 22 : 14, fill: strong ? '#F5B731' : '#334155', stroke: strong ? '#FFF7C2' : '#94A3B8', 'stroke-width': 2.5 }, ng);
    T(ng, 0, -26, strong ? '/' : '˘', { size: 17, weight: 800, anchor: 'middle', fill: strong ? '#FFE45C' : '#94A3B8' });
    T(ng, 0, 6, lab, { size: strong ? 13 : 12, weight: 800, anchor: 'middle', fill: strong ? '#0F172A' : '#E2E8F0' });
    if (strong && i < 9) E('line', { x1: 31, y1: -36, x2: 31, y2: 26, stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, ng);
    return { ng, circ, strong, i };
  });

  // Disruption cards: Trochee & Spondee
  const troBox = G(scanG); tr(troBox, -165, 38);
  E('rect', { x: -162, y: -56, width: 324, height: 112, rx: 14, fill: 'rgba(245,158,11,0.14)', stroke: '#F59E0B', 'stroke-width': 3 }, troBox);
  T(troBox, 0, -24, 'TROCHEE  (/ ˘ · DUM-da)', { size: 18, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  T(troBox, 0, 6, 'Falling beat: BREAK-ing, SIL-ence', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(troBox, 0, 32, 'Trochaic inversion → jolt, shock, command', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  const spoBox = G(scanG); tr(spoBox, 165, 38);
  E('rect', { x: -162, y: -56, width: 324, height: 112, rx: 14, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 3 }, spoBox);
  T(spoBox, 0, -24, 'SPONDEE  (/ / · DUM-DUM)', { size: 18, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(spoBox, 0, 6, 'Two heavy stresses: COLD STONE, STOP NOW', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(spoBox, 0, 32, 'Slams tempo → weight, resistance, shock', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  // Triple-time bar: Anapest & Dactyl
  const tripBox = G(scanG); tr(tripBox, 0, 148);
  E('rect', { x: -328, y: -36, width: 656, height: 72, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: IBLIT.teal, 'stroke-width': 2.5 }, tripBox);
  T(tripBox, -164, -6, 'ANAPEST (˘ ˘ /)', { size: 17, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(tripBox, -164, 20, 'Surging triple-time momentum', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('line', { x1: 0, y1: -24, x2: 0, y2: 24, stroke: 'rgba(94,234,212,0.4)', 'stroke-width': 2 }, tripBox);
  T(tripBox, 164, -6, 'DACTYL (/ ˘ ˘)', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(tripBox, 164, 20, 'Mournful, cascading descent', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. SHOWPIECE 2: Petrarchan vs Shakespearean Sonnet Architecture ('sonnets')
  const sonG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, sonG);
  T(sonG, 0, -188, 'SONNET ARCHITECTURE & VOLTA PIVOTS (14 LINES)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Petrarchan column
  E('rect', { x: -332, y: -162, width: 320, height: 372, rx: 16, fill: 'rgba(240,106,138,0.09)', stroke: '#F06A8A', 'stroke-width': 2.5 }, sonG);
  T(sonG, -172, -132, 'PETRARCHAN (ITALIAN)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  E('rect', { x: -314, y: -114, width: 284, height: 122, rx: 12, fill: 'rgba(240,106,138,0.18)', stroke: '#F06A8A', 'stroke-width': 2 }, sonG);
  T(sonG, -172, -82, 'OCTAVE (Lines 1–8)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sonG, -172, -54, 'Rhyme: ABBA ABBA', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(sonG, -172, -26, 'Sets up dilemma, tension', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(sonG, -172, -4, 'or longing in enclosed rhyme', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const vPet = G(sonG); tr(vPet, -172, 34);
  E('rect', { x: -142, y: -20, width: 284, height: 40, rx: 10, fill: '#D97706', stroke: '#FFE45C', 'stroke-width': 2.5 }, vPet);
  T(vPet, 0, 7, '⚡ VOLTA (Turn) at Line 9', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: -314, y: 66, width: 284, height: 126, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 2 }, sonG);
  T(sonG, -172, 98, 'SESTET (Lines 9–14)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sonG, -172, 126, 'CDECDE or CDCDCD', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sonG, -172, 154, 'Reframes, answers, or', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(sonG, -172, 176, 'complicates the octave', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Shakespearean column
  E('rect', { x: 12, y: -162, width: 320, height: 372, rx: 16, fill: 'rgba(56,189,248,0.09)', stroke: '#38BDF8', 'stroke-width': 2.5 }, sonG);
  T(sonG, 172, -132, 'SHAKESPEAREAN (ENGLISH)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  [
    ['QUATRAIN 1 (L1–4): ABAB', 'Introduces central motif', -114],
    ['QUATRAIN 2 (L5–8): CDCD', 'Develops or intensifies', -44],
    ['QUATRAIN 3 (L9–12): EFEF', 'Often subtle early turn', 26],
  ].forEach(([hd, sub, yy]) => {
    E('rect', { x: 30, y: yy, width: 284, height: 60, rx: 10, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 1.8 }, sonG);
    T(sonG, 172, yy + 24, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(sonG, 172, yy + 47, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  });
  const vSha = G(sonG); tr(vSha, 172, 114);
  E('rect', { x: -142, y: -18, width: 284, height: 36, rx: 8, fill: '#D97706', stroke: '#FFE45C', 'stroke-width': 2.5 }, vSha);
  T(vSha, 0, 6, '⚡ Epigrammatic VOLTA · L13', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: 30, y: 142, width: 284, height: 50, rx: 10, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 2.5 }, sonG);
  T(sonG, 172, 173, 'RHYMING COUPLET (L13–14): GG', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 4. Fixed Forms vs Free Verse 4-tile grid ('fixed')
  const fixG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, fixG);
  T(fixG, 0, -180, 'FIXED FORMS VS OPEN FORMS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fixTiles = [
    ['VILLANELLE (19 LINES)', '5 ABA tercets + 1 ABAA quatrain\nL1 & L3 refrains · obsession / grief\nBishop, "One Art" [Example]', '#F06A8A', -168, -68],
    ['ELEGY & ANTI-ELEGY', 'Lament → praise → consolation\nModern anti-elegies deliberately\nwithhold neat comfort', '#A78BFA', 168, -68],
    ['DRAMATIC MONOLOGUE', 'Single persona to silent auditor\nGap between projection & exposure\nBrowning, "My Last Duchess" [Ex.]', '#F5B731', -168, 102],
    ['FREE VERSE (NEVER FORMLESS)', 'No fixed metre or rhyme scheme\nGoverned by cadence, stanza shape,\nlineation & visual white space', '#56D69B', 168, 102],
  ].map(([hd, body, col, cx, cy]) => {
    const tg = G(fixG); tr(tg, cx, cy);
    E('rect', { x: -160, y: -76, width: 320, height: 152, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, tg);
    T(tg, 0, -44, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, -10, body, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 25 });
    return tg;
  });

  // 5. Worked Example: Cartographer's Widow Octave ('widow1')
  const w1G = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.sky, 'stroke-width': 4 }, w1G);
  T(w1G, 0, -176, 'UNSEEN PETRARCHAN SONNET · "THE CARTOGRAPHER\'S WIDOW"', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -146, width: 652, height: 186, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: '#38BDF8', 'stroke-width': 2.5 }, w1G);
  T(w1G, -304, -112, '"She traces coastlines fading on the wall,', { size: 18.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(w1G, -304, -80, 'Where indigo meridians **unthread**', { size: 18.5, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(w1G, -304, -48, '**Across** the plaster, silent as the dead…', { size: 18.5, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(w1G, -304, -10, 'Of autumn dust**;** she counts the years **instead**', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(w1G, -304, 22, '**Of** counting footsteps never meant to fall."', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });

  const w1Notes = [
    ['ABBAABBA Octave', 'Enclosed rhymes trap\ngrief indoors', '#38BDF8', -216],
    ['Enjambment', '"unthread / Across"\nbleeds absence', '#FFE45C', 0],
    ['L7 Caesura (;)', 'Halts at decay →\nstagnant routine', '#F06A8A', 216],
  ].map(([h, b, col, cx]) => {
    const ng = G(w1G); tr(ng, cx, 126);
    E('rect', { x: -102, y: -56, width: 204, height: 112, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, ng);
    T(ng, 0, -24, h, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 6, b, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
    return ng;
  });

  // 6. Worked Example: Line-9 Volta & Spondee Zoom ('widow2')
  const w2G = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#F59E0B', 'stroke-width': 4 }, w2G);
  T(w2G, 0, -176, 'LINE-9 VOLTA + SPONDAIC CAESURA ("STILL—SALT")', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -144, width: 652, height: 146, rx: 14, fill: 'rgba(245,158,11,0.14)', stroke: '#F59E0B', 'stroke-width': 3 }, w2G);
  T(w2G, -276, -108, '/       /', { size: 22, weight: 800, fill: '#F06A8A' });
  T(w2G, -304, -74, '"**Still—salt** endures beneath her wedding ring,', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(w2G, -304, -40, 'A stubborn tide no parchment map can keep;', { size: 19, weight: 700, fill: '#E2E8F0', font: FB });
  T(w2G, -304, -8, '… Unlocking **harbours from their winter sleep**…"', { size: 18.5, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  const vLeft = G(w2G); tr(vLeft, -166, 102);
  E('rect', { x: -158, y: -74, width: 316, height: 148, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 2.5 }, vLeft);
  T(vLeft, 0, -38, 'SPONDEE + EM-DASH', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(vLeft, 0, -4, '"Still" = BOTH "yet" & "motionless"', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(vLeft, 0, 26, 'Jolts steady iambic octave out', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(vLeft, 0, 50, 'of museum-like paralysis', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const vRight = G(w2G); tr(vRight, 166, 102);
  E('rect', { x: -158, y: -74, width: 316, height: 148, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, vRight);
  T(vRight, 0, -38, 'SESTET (CDCDCD) OPENS OUT', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vRight, 0, -4, 'Alternating rhymes unlock motion', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(vRight, 0, 26, 'Indoor plaster → open casement', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(vRight, 0, 50, 'Grief = active navigation', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 7. F-M-L-V Mnemonic + Paper 1 Conceptual Movements ('fmlv')
  const fmlvG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, fmlvG);
  T(fmlvG, 0, -168, 'POETIC STRUCTURAL AUDIT: F-M-L-V', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fBadges = [
    ['F', 'FORM', 'Fixed vs\nOpen', '#F06A8A', -246],
    ['M', 'METRE', 'Pulse &\n2–3 Breaks', '#F5B731', -82],
    ['L', 'LINEATION', 'Enjambment\n& Caesura', '#38BDF8', 82],
    ['V', 'VOLTA', 'Structural\n& Tonal Turn', '#56D69B', 246],
  ].map(([ltr, hd, sub, col, cx]) => {
    const bg = G(fmlvG); tr(bg, cx, -42);
    E('rect', { x: -72, y: -88, width: 144, height: 176, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, bg);
    T(bg, 0, -34, ltr, { size: 42, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, 4, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(bg, 0, 34, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 21 });
    return bg;
  });
  E('rect', { x: -322, y: 84, width: 644, height: 96, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, fmlvG);
  T(fmlvG, 0, 116, 'PAPER 1 STRATEGY · NEVER GO STANZA-BY-STANZA', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fmlvG, 0, 148, 'Build 3 conceptual movements: Containment → Rupture → Reframed Resolution', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('feet') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('sonnets') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('fixed') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('widow1') - 0.05, { set: 'stage', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('widow2') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('fmlv') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(abG, at('pulse') + 0.06, end('pulse') + 0.2, 780, 385);
  d.pop(scanG, at('feet') + 0.06, end('feet') + 0.2, 780, 385);
  d.pop(sonG, at('sonnets') + 0.06, end('sonnets') + 0.2, 780, 385);
  d.pop(fixG, at('fixed') + 0.06, end('fixed') + 0.2, 780, 385);
  d.pop(w1G, at('widow1') + 0.06, end('widow1') + 0.2, 780, 385);
  d.pop(w2G, at('widow2') + 0.06, end('widow2') + 0.2, 780, 385);
  d.pop(fmlvG, at('fmlv') + 0.06, end('fmlv') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('pulse') && t <= end('pulse') + 0.3) {
      op(enjTag, P(t, mid('pulse', 0.55), 0.35, pop));
      op(caeTag, P(t, mid('pulse', 0.72), 0.35, pop));
    }
    if (t >= at('feet') && t <= end('feet') + 0.3) {
      const activeIdx = Math.floor((t - at('feet')) * 3.2) % 10;
      scanNodes.forEach(({ ng, circ, strong, i }) => {
        const hit = i === activeIdx;
        tr(ng, -282 + i * 62, -74, hit ? 1.18 : 1);
        attr(circ, 'fill', hit ? '#F06A8A' : (strong ? '#F5B731' : '#334155'));
      });
      op(troBox, P(t, mid('feet', 0.30), 0.35, pop));
      op(spoBox, P(t, mid('feet', 0.45), 0.35, pop));
      op(tripBox, P(t, mid('feet', 0.58), 0.35, pop));
    }
    if (t >= at('sonnets') && t <= end('sonnets') + 0.3) {
      const p1 = 1 + 0.04 * wave(t, 0.9);
      tr(vPet, -172, 34, p1);
      tr(vSha, 172, 114, 1 + 0.04 * wave(t, 0.9, 0.5));
    }
    if (t >= at('fixed') && t <= end('fixed') + 0.3) {
      fixTiles.forEach((tg, i) => op(tg, P(t, at('fixed') + 0.15 + i * 0.55, 0.35, pop)));
    }
    if (t >= at('widow1') && t <= end('widow1') + 0.3) {
      w1Notes.forEach((ng, i) => op(ng, P(t, at('widow1') + 0.35 + i * 0.55, 0.35, pop)));
    }
    if (t >= at('widow2') && t <= end('widow2') + 0.3) {
      op(vLeft, P(t, mid('widow2', 0.32), 0.35, pop));
      op(vRight, P(t, mid('widow2', 0.62), 0.35, pop));
    }
    if (t >= at('fmlv') && t <= end('fmlv') + 0.3) {
      fBadges.forEach((bg, i) => op(bg, P(t, at('fmlv') + 0.15 + i * 0.32, 0.35, pop)));
    }
  };
});
