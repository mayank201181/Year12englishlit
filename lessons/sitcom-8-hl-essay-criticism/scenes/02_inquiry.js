/* Scene 2: 8.2 Sharpening a Band 5 Line of Inquiry [HL ONLY].
   Covers Draft A vs Draft B isolation contrast, 7 Central IB Concepts as verb-driven diagnostic lenses,
   SHOWPIECE Animated 4-Stage Line-of-Inquiry Narrowing Funnel (C-F-T-E), Delete-the-Author Test,
   and Worked Example: Henrik Ibsen's A Doll's House (Money & Power -> Band 5 Line of Inquiry). */
scene('inquiry', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('motif'); d.who('folio'); d.who('voice'); d.who('claire');

  // 1. Draft A Diagnostic Card ('drafts')
  const drAG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, drAG);
  T(drAG, 0, -156, 'WHY STATIC TITLES STALL IN BAND 2–3 [HL]', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  E('rect', { x: -324, y: -120, width: 648, height: 90, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, drAG);
  T(drAG, 0, -86, '✗  DRAFT A (WORKING TITLE):', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(drAG, 0, -52, '"The Theme of Isolation in the Novel"', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const flaws = [
    ['STATIC NOUN', 'Names "isolation" with no verb, no craft, no question', -6],
    ['PLOT LIST TRAP', 'Invites listing lonely scenes instead of arguing how form works', 60],
    ['BAND 2–3 CAP', 'Stalls Criteria A, B, and C before paragraph one begins!', 126],
  ];
  flaws.forEach(([tag, desc, yy]) => {
    E('rect', { x: -324, y: yy - 24, width: 648, height: 50, rx: 11, fill: 'rgba(255,255,255,0.05)', stroke: '#EF4444', 'stroke-width': 2 }, drAG);
    E('rect', { x: -310, y: yy - 15, width: 148, height: 30, rx: 7, fill: '#EF4444' }, drAG);
    T(drAG, -236, yy + 5, tag, { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(drAG, -148, yy + 6, desc, { size: 15, weight: 700, fill: '#E2E8F0', font: FB });
  });

  // 2. Draft A vs Draft B Compare ('draftb')
  const drBG = iblitCompare(d.fg,
    { title: '✗  DRAFT A · BAND 2–3', col: '#FF6B6B',
      body: '"The Theme of Isolation in the Novel"\n• Static noun\n• Zero authorial craft\n• Invites **plot summary**' },
    { title: '✓  DRAFT B · BAND 5', col: '#56D69B',
      body: '"How does **shifting free indirect discourse** represent domestic isolation as both a **protective sanctuary** and a **mechanism of self-delusion** across the novel?"\nConcept + Craft + Tension!' },
    { w: 720 });

  // 3. The 7 Central IB Concepts Diagnostic Grid ('concepts')
  const conG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, conG);
  T(conG, 0, -172, 'THE 7 CENTRAL IB CONCEPTS (DIAGNOSTIC LENSES)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const c7 = [
    ['Identity', '#F06A8A', -238, -110],
    ['Culture', '#38BDF8', -78, -110],
    ['Creativity', '#A78BFA', 82, -110],
    ['Communication', '#F5B731', 242, -110],
    ['Perspective', '#22C55E', -160, -48],
    ['Transformation', '#14B8A6', 0, -48],
    ['Representation', '#FB7185', 160, -48],
  ];
  const c7Els = c7.map(([name, col, cx, cy]) => {
    const cg = chip(conG, name, { size: 16.5, w: 148, h: 42, fill: 'rgba(255,255,255,0.08)', stroke: col, sw: 2.5, color: '#FFFFFF' });
    tr(cg, cx, cy);
    return cg;
  });

  E('rect', { x: -324, y: 12, width: 648, height: 74, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.2 }, conG);
  T(conG, -304, 40, 'COMMUNICATION (VERB-DRIVEN):', { size: 13.5, weight: 800, fill: '#FFE45C' });
  T(conG, -304, 68, 'How do silences, ellipses & interruptions destabilise transparent communication?', { size: 14, weight: 700, fill: '#FFFFFF', font: FB });

  E('rect', { x: -324, y: 100, width: 648, height: 74, rx: 12, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 2.2 }, conG);
  T(conG, -304, 128, 'TRANSFORMATION (VERB-DRIVEN):', { size: 13.5, weight: 800, fill: '#56D69B' });
  T(conG, -304, 156, 'To what extent does circular framing ironise a protagonist\'s moral transformation?', { size: 14, weight: 700, fill: '#FFFFFF', font: FB });

  // 4. SHOWPIECE: Animated 4-Stage Line-of-Inquiry Narrowing Funnel ('funnel')
  const fnG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: IBLIT.emerald, 'stroke-width': 4 }, fnG);
  T(fnG, 0, -190, '4-STAGE LINE-OF-INQUIRY NARROWING FUNNEL (C-F-T-E)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const stages = [
    [640, -124, '1. BROAD TOPIC (TOO VAGUE)', 'Gender roles in drama', '#EF4444', 'rgba(239,68,68,0.18)'],
    [560, -40, '2. CONCEPTUAL ANCHOR (C)', 'How is female identity negotiated in domestic space?', '#F5B731', 'rgba(245,183,49,0.18)'],
    [480, 44, '3. FORM & CRAFT MECHANISM (F)', 'Stage directions, thresholds & domestic props', '#38BDF8', 'rgba(56,189,248,0.18)'],
    [420, 128, '4. ARGUABLE TENSION · ENTIRE WORK (T + E)', 'Dutiful performance vs psychological rebellion', '#22C55E', 'rgba(34,197,94,0.22)'],
  ];
  const fnEls = stages.map(([w, yy, hd, sub, col, bg]) => {
    const sg = G(fnG); tr(sg, 0, yy);
    const topW = w, botW = w - 42;
    const pts = `${-topW / 2},-34 ${topW / 2},-34 ${botW / 2},34 ${-botW / 2},34`;
    E('polygon', { points: pts, fill: bg, stroke: col, 'stroke-width': 3 }, sg);
    T(sg, 0, -7, hd, { size: 14, weight: 800, anchor: 'middle', fill: col });
    T(sg, 0, 18, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return sg;
  });
  T(fnG, 0, 198, 'Cannot be answered yes / no — compels whole-work formal analysis!', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Delete the Author Test ('delete')
  const delG = iblitCard(d.fg,
    '**THE "DELETE THE AUTHOR" TEST [HL ONLY]**\n• An HL Essay is **NOT** a biography or historical research paper!\n• If your title could be answered in **History or Sociology** without quoting language or form → **REWRITE IT IMMEDIATELY!**\n• Harvest authentic tensions from your **Learner Portfolio**!',
    { w: 700, size: 20.5, tab: 'DELETE THE AUTHOR TEST', tabCol: '#6D28D9', stroke: IBLIT.violet, boldFill: '#FFE45C' });

  // 6. Ibsen Weak Draft ('ibsen1')
  const ib1G = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, ib1G);
  T(ib1G, 0, -156, "WORKED EXAMPLE: IBSEN'S A DOLL'S HOUSE [EXAMPLE TEXT]", { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ib1G, 0, -126, 'Illustrative example only — not a set text', { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  E('rect', { x: -324, y: -96, width: 648, height: 78, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, ib1G);
  T(ib1G, 0, -64, '✗  WEAK WORKING TITLE:', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ib1G, 0, -34, '"Money and Power in A Doll\'s House"', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const iFlaws = [
    ['✗  SOCIOLOGICAL', 'Broad topic fails the Delete the Author Test!', 22],
    ['✗  ZERO CRAFT', 'Ignores realist theatre: props, dialogue & proxemics!', 84],
    ['✗  NO TENSION', 'No interpretive evolution from Act I to Act III!', 146],
  ];
  iFlaws.forEach(([tag, desc, yy]) => {
    E('rect', { x: -324, y: yy - 22, width: 648, height: 46, rx: 11, fill: 'rgba(255,255,255,0.05)', stroke: '#EF4444', 'stroke-width': 2 }, ib1G);
    T(ib1G, -304, yy + 6, tag, { size: 14.5, weight: 800, fill: '#FCA5A5' });
    T(ib1G, -138, yy + 6, desc, { size: 15.5, weight: 700, fill: '#E2E8F0', font: FB });
  });

  // 7. Ibsen Band 5 Upgrade ('ibsen2')
  const ib2G = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#22C55E', 'stroke-width': 4 }, ib2G);
  T(ib2G, 0, -172, "✓  BAND 5 LINE OF INQUIRY: A DOLL'S HOUSE [EXAMPLE]", { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -324, y: -140, width: 648, height: 118, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.5 }, ib2G);
  T(ib2G, 0, -104, '"How does Ibsen deploy transactional diction and domestic stage', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ib2G, 0, -76, 'props to represent financial dependence as both a tool of', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(ib2G, 0, -48, 'patriarchal infantilisation and a catalyst for Nora\'s self-awakening?"', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const iChecks = [
    ['CONCEPT', 'Representation / Communication via coded domestic finance', '#38BDF8', 18],
    ['FORM CRAFT', 'Coins, macaroons, promissory notes & stage proxemics', '#F5B731', 78],
    ['TENSION ARC', 'Childlike dependence vs covert agency fracturing by Act III', '#F06A8A', 138],
  ];
  const iEls = iChecks.map(([tag, desc, col, yy]) => {
    const rg = G(ib2G); tr(rg, 0, yy);
    E('rect', { x: -324, y: -24, width: 648, height: 48, rx: 11, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, rg);
    E('rect', { x: -310, y: -16, width: 132, height: 32, rx: 8, fill: col }, rg);
    T(rg, -244, 5, tag, { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -164, 6, desc, { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
    return rg;
  });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('draftb') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('concepts') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('funnel') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('delete') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('ibsen1') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('ibsen2') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(drAG, at('drafts') + 0.06, end('drafts') + 0.15, 780, 385);
  d.pop(drBG, at('draftb') + 0.06, end('draftb') + 0.15, 785, 385);
  d.pop(conG, at('concepts') + 0.06, end('concepts') + 0.15, 780, 385);
  d.pop(fnG, at('funnel') + 0.06, end('funnel') + 0.15, 780, 388);
  d.pop(delG, at('delete') + 0.06, end('delete') + 0.15, 785, 365);
  d.pop(ib1G, at('ibsen1') + 0.06, end('ibsen1') + 0.15, 780, 385);
  d.pop(ib2G, at('ibsen2') + 0.06, S.D + 10, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('concepts') && t <= end('concepts') + 0.3) {
      c7Els.forEach((cg, i) => op(cg, P(t, at('concepts') + 0.1 + i * 0.28, 0.3, pop)));
    }
    if (t >= at('funnel') && t <= end('funnel') + 0.3) {
      fnEls.forEach((sg, i) => op(sg, P(t, at('funnel') + 0.18 + i * 1.15, 0.4, pop)));
    }
    if (t >= at('ibsen2') && t <= S.D + 2) {
      iEls.forEach((rg, i) => op(rg, P(t, at('ibsen2') + 0.25 + i * 1.0, 0.38, pop)));
    }
  };
});
