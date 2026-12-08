/* Scene 1: 6.1 Applying the 7 Central IB Concepts as Analytical Lenses.
   Covers Draft A vs Draft B verbatim thesis comparison, SHOWPIECE Animated 7 Central Concepts
   Constellation Wheel orbiting LITERARY TEXT, Perspective vs Representation & Identity vs Culture
   near-neighbour contrast, Arundhati Roy [Example text] worked case study, Flat Label -> Band-5
   inquiry question upgrade, Concept-to-Question Blueprint + HL Essay [HL], and 7-Concept Mnemonic. */
scene('concepts', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('claire'); d.who('folio');

  // 1. Verbatim Draft A vs Draft B comparison ('drafts')
  const drG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, drG);
  T(drG, 0, -180, 'CONCEPTS AS ACTIVE LENSES, NEVER STATIC LABELS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -152, width: 652, height: 112, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.5 }, drG);
  T(drG, -304, -122, '✗  DRAFT A · STALLS IN BAND 2 (NOUN NAME-DROPPING)', { size: 16.5, weight: 800, fill: '#FCA5A5' });
  T(drG, -304, -90, '"This poem explores the IB concepts of Identity and Culture', { size: 17.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(drG, -304, -62, 'through imagery and metaphors."', { size: 17.5, weight: 700, fill: '#E2E8F0', font: FB });

  E('rect', { x: -326, y: -22, width: 652, height: 158, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, drG);
  T(drG, -304, 8, '✓  DRAFT B · SIGNALS BAND 5 (CRITERIA A & B)', { size: 16.5, weight: 800, fill: '#56D69B' });
  T(drG, -304, 38, '"By juxtaposing **untranslated culinary nouns** with', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(drG, -304, 66, '**fragmented English syntax**, the speaker constructs hybrid', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });
  T(drG, -304, 94, '**identity** not as harmony, but as an ongoing act of', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(drG, -304, 122, 'linguistic negotiation."', { size: 17.5, weight: 700, fill: '#FFFFFF', font: FB });

  T(drG, 0, 178, 'Concepts are **verbs in disguise** — ask **HOW** formal craft constructs tension!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. SHOWPIECE: Animated 7 Central Concepts Constellation Wheel ('wheel1' + 'wheel2')
  const whG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: IBLIT.accent, 'stroke-width': 4 }, whG);
  T(whG, 0, -194, 'THE 7 CENTRAL IB CONCEPTS CONSTELLATION WHEEL', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const orbitRing = E('circle', { cx: 0, cy: 18, r: 144, fill: 'none', stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 2.5, 'stroke-dasharray': '8 6' }, whG);

  const NODES = [
    ['1. Identity', 'Selfhood · pronouns', '#F06A8A', -214, -106],
    ['2. Culture', 'Customs · heritage', '#F5B731', 0, -142],
    ['3. Creativity', 'Form · metafiction', '#14B8A6', 214, -106],
    ['4. Communication', 'Subtext · silence', '#38BDF8', -232, 36],
    ['5. Perspective', 'Focalisation · bias', '#A78BFA', 232, 36],
    ['6. Transformation', 'Volta · peripeteia', '#22C55E', -148, 170],
    ['7. Representation', 'Mediates reality', '#FB923C', 148, 170],
  ];

  const spokes = NODES.map(([, , col, nx, ny]) =>
    E('line', { x1: 0, y1: 18, x2: nx, y2: ny, stroke: col, 'stroke-width': 3, opacity: 0.35 }, whG)
  );

  // Central hub on top of spokes
  const hubG = G(whG); tr(hubG, 0, 18);
  E('circle', { r: 70, fill: glow(IBLIT.accent), opacity: 0.45 }, hubG);
  E('rect', { x: -84, y: -38, width: 168, height: 76, rx: 16, fill: '#BE185D', stroke: '#FFE45C', 'stroke-width': 3.5 }, hubG);
  T(hubG, 0, -4, 'LITERARY TEXT', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hubG, 0, 20, 'Ask HOW craft builds', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const nodeEls = NODES.map(([label, sub, col, nx, ny]) => {
    const ng = G(whG); tr(ng, nx, ny);
    const box = E('rect', { x: -102, y: -32, width: 204, height: 64, rx: 14, fill: 'rgba(15,23,42,0.96)', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, -4, label, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 18, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return { ng, box, nx, ny };
  });

  // 3. Near-Neighbour Precision Split ('pairs')
  const pairG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.sky, 'stroke-width': 4 }, pairG);
  T(pairG, 0, -168, 'SEPARATE NEAR-NEIGHBOUR CONCEPTS CLEANLY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Row 1: Perspective vs Representation
  E('rect', { x: -326, y: -132, width: 310, height: 140, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 3 }, pairG);
  T(pairG, -171, -98, 'PERSPECTIVE', { size: 20, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(pairG, -171, -68, 'The Camera Angle', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pairG, -171, -38, 'From what vantage point or', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(pairG, -171, -14, 'filtering bias does the text see?', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  E('rect', { x: 16, y: -132, width: 310, height: 140, rx: 14, fill: 'rgba(251,146,60,0.14)', stroke: '#FB923C', 'stroke-width': 3 }, pairG);
  T(pairG, 171, -98, 'REPRESENTATION', { size: 20, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(pairG, 171, -68, 'The Painted Canvas', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pairG, 171, -38, 'How language selectively', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(pairG, 171, -14, 'constructs, highlights or erases reality', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // Row 2: Identity vs Culture
  E('rect', { x: -326, y: 28, width: 310, height: 140, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 3 }, pairG);
  T(pairG, -171, 62, 'IDENTITY', { size: 20, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(pairG, -171, 92, 'Selfhood & Subjectivity', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pairG, -171, 122, 'Personal, gender, hybrid or', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(pairG, -171, 146, 'fractured self-construction', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  E('rect', { x: 16, y: 28, width: 310, height: 140, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 3 }, pairG);
  T(pairG, 171, 62, 'CULTURE', { size: 20, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(pairG, 171, 92, 'Shared Social Ecosystem', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pairG, 171, 122, 'Customs, idiom, rituals & power', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(pairG, 171, 146, 'norms shaping or constraining self', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 4. Worked Case Study: Domestic Workers / Roy [Example text] ('roy')
  const royG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, royG);
  T(royG, 0, -162, 'SAME FORMAL CHOICE · TWO DIFFERENT LENSES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(royG, 0, -126, 'Domestic workers seen only via employers\' clipped remarks (no interiority)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(royG, 0, -100, 'Comparable to Arundhati Roy\'s The God of Small Things [Example text — not a set text]', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  E('rect', { x: -326, y: -72, width: 310, height: 226, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 3 }, royG);
  T(royG, -171, -36, 'LENS A: PERSPECTIVE', { size: 18.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(royG, -171, 0, 'Tracks the **filtering**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(royG, -171, 28, '**consciousness**: how', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(royG, -171, 56, 'restricted focalisation forces', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(royG, -171, 84, 'readers to see through', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(royG, -171, 112, 'employers\' blind spots.', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 16, y: -72, width: 310, height: 226, rx: 14, fill: 'rgba(251,146,60,0.14)', stroke: '#FB923C', 'stroke-width': 3 }, royG);
  T(royG, 171, -36, 'LENS B: REPRESENTATION', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(royG, 171, 0, 'Interrogates **constructed**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(royG, 171, 28, '**visibility & omission**: how', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(royG, 171, 56, 'denying direct speech', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(royG, 171, 84, 'exposes structural erasure', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(royG, 171, 112, 'of who narrates history.', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Flat Label -> Band-5 Question Upgrade ('upgrade')
  const upG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, upG);
  T(upG, 0, -170, 'UPGRADE: FLAT LABEL → BAND-5 INQUIRY QUESTION', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -140, width: 648, height: 74, rx: 12, fill: 'rgba(239,68,68,0.13)', stroke: '#EF4444', 'stroke-width': 2.5 }, upG);
  T(upG, -304, -110, '✗  FLAT DRAFT:', { size: 15, weight: 800, fill: '#FCA5A5' });
  T(upG, -176, -110, '"This play deals with Communication and Representation."', { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
  const upStrike = strike(upG, -178, -115, 276, '#EF4444');
  T(upG, -302, -82, 'Two blurred labels · zero formal choices · no arguable tension!', { size: 14.5, weight: 700, fill: '#FCA5A5', font: FB });

  const upArr = arrow(upG, 0, -60, 0, -16, { color: '#56D69B', width: 5, head: 14 });

  E('rect', { x: -324, y: -8, width: 648, height: 178, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, upG);
  T(upG, -302, 22, '✓  BAND-5 QUESTION (1 PRIMARY CONCEPT + DRAMATIC CRAFT):', { size: 15.5, weight: 800, fill: '#56D69B' });
  T(upG, -302, 54, '"How does the playwright juxtapose **amplified state broadcasts**', { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(upG, -302, 82, 'with **clipped whispered dialogue** and **stage silences** to expose', { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });
  T(upG, -302, 110, '**communication** as an instrument of both coercion and', { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(upG, -302, 138, 'quiet resistance?" (Aural staging + clipped **stichomythia**!)', { size: 16.5, weight: 700, fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 6. Concept-to-Question Blueprint + HL Essay [HL] ('formula')
  const fG = iblitCard(d.fg,
    '**CONCEPT-TO-QUESTION BLUEPRINT:**\n**Authorial Choice + Active Verb + 1 Concept + Tension**\n• Example: Fractured chronology destabilises **identity** by refusing linear self-reinvention.\n• **HL Essay [HL]:** Anchor your **1,200–1,500 word** line of inquiry to ONE primary concept for Criteria A & C spine!\n• **Top-Band Tip:** Spot **form resisting content** (rigid rhyme trapping a speaker claiming Transformation).',
    { w: 710, size: 20, tab: 'CRAFT FORMULA · SL & HL', tabCol: '#0F766E', stroke: IBLIT.teal, boldFill: '#FFE45C' });

  // 7. 7 Concepts Mnemonic Lock ('hook')
  const hkG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, hkG);
  T(hkG, 0, -144, 'MEMORY HOOK: ALL 7 CENTRAL CONCEPTS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hkG, 0, -100, '"I Can Create Clear, Persuasive Textual Readings"', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const mItems = [
    ['I', 'Identity', '#F06A8A', -276, -12],
    ['C', 'Culture', '#F5B731', -184, -12],
    ['C', 'Creativity', '#14B8A6', -92, -12],
    ['C', 'Comm.', '#38BDF8', 0, -12],
    ['P', 'Perspective', '#A78BFA', 92, -12],
    ['T', 'Transform.', '#22C55E', 184, -12],
    ['R', 'Represent.', '#FB923C', 276, -12],
  ];
  const mTiles = mItems.map(([lt, nm, col, cx, cy]) => {
    const tg = G(hkG); tr(tg, cx, cy);
    E('rect', { x: -41, y: -42, width: 82, height: 94, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, 2, lt, { size: 36, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 36, nm, { size: 12.2, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return tg;
  });
  T(hkG, 0, 126, 'Identity · Culture · Creativity · Communication · Perspective · Transformation · Representation', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('wheel1') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('wheel2') - 0.05, { set: 'stage', cast: { voice: { x: 205, y: 460, s: 0.96, mood: 'smug' } } })
    .shot(at('pairs') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('roy') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'neutral' } } })
    .shot(at('upgrade') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('formula') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('hook') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(drG, at('drafts') + 0.06, end('drafts') + 0.15, 780, 385);
  d.pop(whG, at('wheel1') + 0.06, end('wheel2') + 0.15, 780, 388);
  d.pop(pairG, at('pairs') + 0.06, end('pairs') + 0.15, 780, 385);
  d.pop(royG, at('roy') + 0.06, end('roy') + 0.15, 785, 385);
  d.pop(upG, at('upgrade') + 0.06, end('upgrade') + 0.15, 785, 385);
  d.pop(fG, at('formula') + 0.06, end('formula') + 0.15, 780, 385);
  d.pop(hkG, at('hook') + 0.06, S.D + 10, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('wheel1') - 0.05 && t <= end('wheel2') + 0.3) {
      tr(orbitRing, 0, 18, 1, S.reduce ? 0 : (t * 8) % 360);
      attr(orbitRing, 'cx', 0); attr(orbitRing, 'cy', 0);
      nodeEls.forEach(({ ng }, i) => {
        const t0 = i < 4 ? at('wheel1') + 0.25 + i * 0.95 : at('wheel2') + 0.2 + (i - 4) * 1.1;
        const p = P(t, t0, 0.4, pop);
        op(ng, clamp(p * 2.5));
        op(spokes[i], clamp(p) * 0.7);
      });
    }
    if (t >= at('upgrade') && t <= end('upgrade') + 0.3) {
      upStrike.set(P(t, at('upgrade') + 0.5, 0.5, easeOut));
      upArr.set(P(t, mid('upgrade', 0.25), 0.4, easeOut));
    }
    if (t >= at('hook')) {
      mTiles.forEach((tg, i) => op(tg, P(t, at('hook') + 0.2 + i * 0.3, 0.3, pop)));
    }
  };
});
