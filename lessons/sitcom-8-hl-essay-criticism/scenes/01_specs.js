/* Scene 1: 8.1 HL Essay Specs, Non-Overlap & Scope [HL ONLY].
   Covers Official Spec Dashboard (1,200-1,500w, 20% HL, 20 marks A5/B5/C5/D5, 1 distinct work),
   SHOWPIECE Animated 10-Work Non-Overlap Partition Vault (IO 2 + HLE 1 + P2 7+ & P1 unseen),
   13-2-1=10 Eligible-Works Calculator, Translated Work Permission, Collection Scoping (2-4 poems),
   and Worked Example: Szymborska View with a Grain of Sand (11 poems -> 3 poems word maths). */
scene('specs', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('folio'); d.who('claire'); d.who('motif'); d.who('voice');

  // 1. Official HL Essay Spec Dashboard ('dash')
  const dashG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, dashG);
  T(dashG, 0, -170, 'HL ESSAY OFFICIAL SPEC DASHBOARD [100% HL ONLY]', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const dStats = [
    ['WORD LIMIT', '1,200–1,500', 'Sweet spot: 1,350–1,480', '#F06A8A', -222],
    ['HL WEIGHT', '20% HL', 'External coursework', '#38BDF8', 0],
    ['TOTAL MARKS', '20 Marks', 'A5 · B5 · C5 · D5', '#56D69B', 222],
  ];
  const dStatEls = dStats.map(([k, big, sub, col, cx]) => {
    const sg = G(dashG); tr(sg, cx, -82);
    E('rect', { x: -102, y: -56, width: 204, height: 112, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, sg);
    T(sg, 0, -28, k, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    T(sg, 0, 12, big, { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(sg, 0, 38, sub, { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return sg;
  });

  // 4 equal criteria pills
  const crits = [
    ['Crit A · 5', 'Understanding', '#38BDF8', -246],
    ['Crit B · 5', 'Analysis', '#F06A8A', -82],
    ['Crit C · 5', 'Organisation', '#F5B731', 82],
    ['Crit D · 5', 'Language', '#A78BFA', 246],
  ];
  crits.forEach(([hd, sub, col, cx]) => {
    E('rect', { x: cx - 76, y: 12, width: 152, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, dashG);
    T(dashG, cx, 40, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(dashG, cx, 64, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  E('rect', { x: -324, y: 106, width: 648, height: 74, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 2.5 }, dashG);
  T(dashG, 0, 136, 'Focus: **ONE distinct studied literary work** from your HL course', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(dashG, 0, 164, 'Sustained formal literary inquiry — NOT a biography or Extended Essay!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. SHOWPIECE: Animated 10-Work Non-Overlap Partition Vault ('buckets')
  const bkG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: IBLIT.gold, 'stroke-width': 4 }, bkG);
  T(bkG, 0, -184, 'HL NON-OVERLAP WORK ALLOCATION MAP (MIN 10 WORKS)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bkG, 0, -154, 'Rule: Any work used in IO or HL Essay CANNOT be reused in Paper 2!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const bCols = [
    ['1. INDIVIDUAL ORAL', '20% HL', '2 Works', '1 Original English\n1 In Translation', 'LOCKED · No reuse', '#38BDF8', -222],
    ['2. HL ESSAY [HL]', '20% HL', '1 Work', 'English OR Translated\n1,200–1,500w · 20m', 'LOCKED · No reuse', '#F06A8A', 0],
    ['3. PAPER 2 POOL', '25% HL', '7+ Left', 'Prep 3–4 versatile\nCompare 2 on exam', 'ZERO overlap!', '#22C55E', 222],
  ];
  const bkBoxes = bCols.map(([hd, wt, big, sub, foot, col, cx]) => {
    const vg = G(bkG); tr(vg, cx, -12);
    E('rect', { x: -102, y: -116, width: 204, height: 232, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, vg);
    E('rect', { x: -102, y: -116, width: 204, height: 40, rx: 14, fill: col }, vg);
    T(vg, 0, -90, hd, { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(vg, 0, -54, wt, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(vg, 0, -16, big, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(vg, 0, 22, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 21 });
    E('rect', { x: -88, y: 74, width: 176, height: 28, rx: 8, fill: 'rgba(0,0,0,0.45)', stroke: col, 'stroke-width': 1.5 }, vg);
    T(vg, 0, 93, foot, { size: 12.5, weight: 800, anchor: 'middle', fill: col === '#22C55E' ? '#56D69B' : '#FCA5A5' });
    return vg;
  });

  E('line', { x1: -111, y1: -124, x2: -111, y2: 104, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, bkG);
  E('line', { x1: 111, y1: -124, x2: 111, y2: 104, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, bkG);

  E('rect', { x: -326, y: 128, width: 652, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#64748B', 'stroke-width': 2 }, bkG);
  T(bkG, 0, 156, 'Paper 1 (**35% HL**) uses **2 UNSEEN passages** — zero studied works needed!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bkG, 0, 181, 'Partition inside your **Learner Portfolio** early: 20% IO + 20% HLE + 25% P2 + 35% P1 = 100%', { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', boldFill: '#56D69B', font: FB });

  // 3. Eligible-Works Math Calculator ('math13')
  const m13G = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.sky, 'stroke-width': 4 }, m13G);
  T(m13G, 0, -156, 'NON-OVERLAP ELIGIBLE WORKS CHECK [HL]', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const eqBoxes = [
    ['13', 'Studied Works', '#38BDF8', -248],
    ['− 2', 'Locked in IO', '#EF4444', -86],
    ['− 1', 'Locked in HLE', '#F06A8A', 76],
    ['= 10', 'Paper 2 Pool', '#22C55E', 244],
  ];
  const eqEls = eqBoxes.map(([num, lbl, col, cx]) => {
    const eg = G(m13G); tr(eg, cx, -30);
    E('rect', { x: -72, y: -62, width: 144, height: 124, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, eg);
    T(eg, 0, 4, num, { size: 36, weight: 800, anchor: 'middle', fill: col });
    T(eg, 0, 40, lbl, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return eg;
  });

  E('rect', { x: -324, y: 66, width: 648, height: 96, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 2.2 }, m13G);
  T(m13G, 0, 102, 'Minimum HL course (10 works): **10 − 2 − 1 = 7 eligible works**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(m13G, 0, 136, 'Worked Example (13 works): **13 − 2 − 1 = 10 legally eligible for Paper 2!**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 4. Translation Permission Card ('trans')
  const trG = iblitCard(d.fg,
    '**YES — A WORK IN TRANSLATION IS 100% PERMITTED!**\n• Choose **either** an originally English work **or** a translated work\n• Must be **1 distinct studied work** (never reused in IO or Paper 2)\n• Always credit the **exact edition & translator** in Works Cited!',
    { w: 700, size: 21, tab: 'WORK IN TRANSLATION RULE', tabCol: '#0F766E', stroke: IBLIT.teal, boldFill: '#56D69B' });

  // 5. Shorter Texts Collection Scoping ('short')
  const shG = iblitCard(d.fg,
    '**SCOPING A COLLECTION OF SHORTER TEXTS (ONE AUTHOR)**\n• Poetry volume, short-story cycle, or essay collection = **1 studied work**\n• Select a **focused, cohesive cluster**: **2–4 poems** or **2–3 stories / essays**\n• Enables dense micro craft while framing the wider collection arc!',
    { w: 700, size: 21, tab: 'COHESIVE COLLECTION RULE', tabCol: '#B45309', stroke: IBLIT.gold, boldFill: '#FFE45C' });

  // 6. Szymborska Word-Maths Trap ('szym')
  const szG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, szG);
  T(szG, 0, -166, 'WORKED EXAMPLE: WISŁAWA SZYMBORSKA [EXAMPLE TEXT]', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(szG, 0, -136, 'View with a Grain of Sand (not a set text) · 1,400-word HL Essay on Perspective', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -324, y: -104, width: 648, height: 112, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, szG);
  T(szG, 0, -70, '✗  PLANNING 11 POEMS IN ONE 1,400-WORD ESSAY:', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(szG, 0, -34, '1,400w − 300w (intro + concl.) = **1,100 body words**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(szG, 0, -4, '1,100 ÷ 11 poems = **100 WORDS PER POEM** (barely 3 sentences!)', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FF6B6B', font: FB });

  // 11 tiny crowded bars visually illustrating superficiality
  for (let i = 0; i < 11; i++) {
    const bx = -310 + i * 57;
    E('rect', { x: bx, y: 34, width: 48, height: 56, rx: 7, fill: 'rgba(239,68,68,0.28)', stroke: '#EF4444', 'stroke-width': 1.8 }, szG);
    T(szG, bx + 24, 67, 'P' + (i + 1), { size: 13, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  }
  T(szG, 0, 128, 'Zero room for diction, lineation, tone shifts, or counter-readings!', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(szG, 0, 162, 'Skimming 10–12 poems guarantees **superficiality** on Criteria A & B!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 7. Cohesive 3-Poem Cluster Upgrade ('cluster')
  const clG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#22C55E', 'stroke-width': 4 }, clG);
  T(clG, 0, -166, '✓  COHESIVE 3-POEM CLUSTER (~365 BODY WORDS EACH)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(clG, 0, -134, '1,100 body words ÷ 3 linked poems ≈ **365 words per analytical movement!**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const p3 = [
    ['POEM 1', 'Non-Human Objecthood', '~365w · micro diction & irony', '#38BDF8', -216],
    ['POEM 2', 'Historical Detachment', '~365w · shifting tone & rhythm', '#A78BFA', 0],
    ['POEM 3', 'Domestic Mortality', '~365w · synthesis & counter-view', '#56D69B', 216],
  ];
  const p3Els = p3.map(([tag, hd, sub, col, cx]) => {
    const pg = G(clG); tr(pg, cx, -10);
    E('rect', { x: -98, y: -86, width: 196, height: 172, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, pg);
    E('rect', { x: -64, y: -70, width: 128, height: 32, rx: 8, fill: col }, pg);
    T(pg, 0, -49, tag, { size: 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(pg, 0, 2, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(pg, 0, 42, sub, { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return pg;
  });

  E('rect', { x: -324, y: 108, width: 648, height: 68, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.2 }, clG);
  T(clG, 0, 138, 'United by ONE inquiry on ironic estrangement & **Perspective**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(clG, 0, 162, '+ brief framing gestures to the collection\'s wider philosophical arc!', { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('buckets') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('math13') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('trans') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('short') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('szym') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('cluster') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(dashG, at('dash') + 0.06, end('dash') + 0.15, 780, 385);
  d.pop(bkG, at('buckets') + 0.06, end('buckets') + 0.15, 780, 385);
  d.pop(m13G, at('math13') + 0.06, end('math13') + 0.15, 780, 385);
  d.pop(trG, at('trans') + 0.06, end('trans') + 0.15, 780, 365);
  d.pop(shG, at('short') + 0.06, end('short') + 0.15, 785, 365);
  d.pop(szG, at('szym') + 0.06, end('szym') + 0.15, 785, 385);
  d.pop(clG, at('cluster') + 0.06, S.D + 10, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('dash') && t <= end('dash') + 0.3) {
      dStatEls.forEach((sg, i) => op(sg, P(t, at('dash') + 0.12 + i * 0.45, 0.35, pop)));
    }
    if (t >= at('buckets') && t <= end('buckets') + 0.3) {
      bkBoxes.forEach((vg, i) => op(vg, P(t, at('buckets') + 0.15 + i * 0.85, 0.4, pop)));
    }
    if (t >= at('math13') && t <= end('math13') + 0.3) {
      eqEls.forEach((eg, i) => op(eg, P(t, at('math13') + 0.15 + i * 0.65, 0.38, pop)));
    }
    if (t >= at('cluster') && t <= S.D + 2) {
      p3Els.forEach((pg, i) => op(pg, P(t, at('cluster') + 0.15 + i * 0.75, 0.4, pop)));
    }
  };
});
