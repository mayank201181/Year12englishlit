/* Scene 4: 8.4 Micro-Macro Arc, Counter-Readings & Citations [HL ONLY].
   Covers Ch 1-2 Band 3 cap, SHOWPIECE Animated Micro-Macro Double Helix + C-E-M-M + Highlighter Audit,
   Dropped Quote vs Embedded Micro-Quotes ("frosted pane", "fracture", "no voice inside"),
   Counter-Interpretation Refinement (stichomythia), Worked Example: Mary Shelley's Frankenstein
   Concentric Epistolary Frame, MLA 9th Citation Hygiene (Prose/Drama/Poetry / and //),
   and Worked Example: Translated Poetry Citation Fix ("the stone stays shut") + Academic Integrity. */
scene('helix', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('motif'); d.who('claire'); d.who('voice'); d.who('folio');

  // 1. Ch 1-2 Whole-Work Trap ('ch12')
  const chG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, chG);
  T(chG, 0, -156, 'THE CHAPTER 1–2 TUNNEL VISION TRAP [HL]', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Novel timeline bar showing only Ch 1-2 lit, rest dark grey
  E('rect', { x: -324, y: -112, width: 648, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#64748B', 'stroke-width': 2 }, chG);
  E('rect', { x: -324, y: -112, width: 140, height: 64, rx: 12, fill: '#22C55E' }, chG);
  T(chG, -254, -74, 'Ch. 1–2', { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(chG, 70, -84, 'TURNING POINT · CLIMAX · ENDING IGNORED!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(chG, 70, -60, 'Remaining 260 pages of a 300-page novel missing', { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  E('rect', { x: -324, y: -24, width: 648, height: 86, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, chG);
  T(chG, 0, 8, 'RESULT: STALLS AROUND **BAND 3** ON CRITERIA A & C!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5' });
  T(chG, 0, 40, 'Even brilliant micro analysis fails if it ignores the **work as a whole**!', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  T(chG, 0, 114, 'Criterion A = **whole-work trajectory**  ·  Criterion C = **developing inquiry**', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  T(chG, 0, 150, 'Braid opening premise → structural turning point → resolution!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. SHOWPIECE: Animated Micro-Macro Double Helix & C-E-M-M ('helix')
  const hxG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: IBLIT.gold, 'stroke-width': 4 }, hxG);
  T(hxG, 0, -190, 'THE MICRO–MACRO DOUBLE HELIX & C-E-M-M ENGINE', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Double helix curves (crimson = Micro, sky = Macro)
  const microP = E('path', {
    d: 'M -300 -38 C -200 -88, -120 12, 0 -38 C 120 -88, 200 12, 300 -38',
    fill: 'none', stroke: '#F06A8A', 'stroke-width': 5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, hxG);
  const macroP = E('path', {
    d: 'M -300 12 C -200 62, -120 -38, 0 12 C 120 62, 200 -38, 300 12',
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, hxG);
  [[-216, -54, '#F06A8A'], [0, -38, '#F06A8A'], [216, -24, '#F5B731'], [-216, 28, '#38BDF8'], [0, 12, '#38BDF8'], [216, -2, '#38BDF8']].forEach(([cx, cy, col]) => {
    E('circle', { cx, cy, r: 6.5, fill: col, stroke: '#1A1224', 'stroke-width': 2 }, hxG);
  });

  // Top Micro cards (pink)
  const microNodes = [
    [-216, -132, 'MICRO: DICTION', '2–8w embedded quote', '#F06A8A'],
    [0, -132, 'MICRO: SYNTAX', 'Rhythm, props, staging', '#F06A8A'],
    [216, -132, 'COUNTER-READING', 'Textual friction node', '#F5B731'],
  ];
  const mNodeEls = microNodes.map(([cx, cy, hd, sub, col]) => {
    const ng = G(hxG); tr(ng, cx, cy);
    E('rect', { x: -98, y: -28, width: 196, height: 56, rx: 11, fill: 'rgba(240,106,138,0.16)', stroke: col, 'stroke-width': 2.2 }, ng);
    T(ng, 0, -4, hd, { size: 13.5, weight: 800, anchor: 'middle', fill: col === '#F5B731' ? '#FFE45C' : '#F9A8D4' });
    T(ng, 0, 17, sub, { size: 12.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return ng;
  });

  // Bottom Macro cards (blue)
  const macroNodes = [
    [-216, 94, 'MACRO: OPENING', 'Foundational premise', '#38BDF8'],
    [0, 94, 'MACRO: TURNING PT', 'Pattern shifts / deepens', '#38BDF8'],
    [216, 94, 'MACRO: ENDING ARC', 'Refuses easy closure', '#38BDF8'],
  ];
  const bNodeEls = macroNodes.map(([cx, cy, hd, sub, col]) => {
    const ng = G(hxG); tr(ng, cx, cy);
    E('rect', { x: -98, y: -28, width: 196, height: 56, rx: 11, fill: 'rgba(56,189,248,0.16)', stroke: col, 'stroke-width': 2.2 }, ng);
    T(ng, 0, -4, hd, { size: 13.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
    T(ng, 0, 17, sub, { size: 12.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return ng;
  });

  // C-E-M-M & Highlighter Audit bar at bottom
  E('rect', { x: -324, y: 146, width: 648, height: 62, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: '#FFE45C', 'stroke-width': 2 }, hxG);
  T(hxG, 0, 172, '**C-E-M-M:** Claim → Embedded Micro (2–8w) → Mechanism → Macro Shift', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(hxG, 0, 196, 'Highlighter Audit: **PINK** (micro craft) + **BLUE** (macro arc) in every movement!', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // 3. Zero Dropped Quotes ('embed')
  const emG = iblitCompare(d.fg,
    { title: '✗  DROPPED / BLOCK QUOTE', col: '#FF6B6B',
      body: 'Standalone 30–50 word brick devours **>3% of your limit**!\n"The narrator feels alienated. [Long quote.] This shows he is lonely."\nZero craft analysis!' },
    { title: '✓  EMBEDDED 2–8w PHRASES', col: '#56D69B',
      body: 'Behind the **"frosted pane,"** belonging only exists as light that can **"fracture,"** conceding **"no voice inside"** will reclaim him.\nGlass = visual barrier of exile!' },
    { w: 720 });

  // 4. Counter-Interpretation Refinement Chain ('counter')
  const ctG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, ctG);
  T(ctG, 0, -166, 'UNLOCKING 5/5 CRITERION A: COUNTER-INTERPRETATION', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cSteps = [
    ['1. FAIR SURFACE READING', '"On an initial reading, the final act\'s reconciliation appears to restore social harmony..."', '#38BDF8', -96],
    ['2. TEXTUAL FRICTION', '"...yet clipped stichomythia (rapid alternating lines) & the unextinguished stage lamp undercut closure..."', '#F06A8A', -6],
    ['3. REFINED SYNTHESIS', '"...suggesting surface compliance rather than genuine forgiveness — deepening, never contradicting, your thesis!"', '#22C55E', 84],
  ];
  const ctEls = cSteps.map(([hd, body, col, yy]) => {
    const sg = G(ctG); tr(sg, 0, yy);
    E('rect', { x: -326, y: -36, width: 652, height: 74, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, sg);
    T(sg, -308, -11, hd, { size: 14.5, weight: 800, fill: col });
    const lns = iblitWrap(body, 14.5, 616, FB, 700);
    lns.forEach((l, k) => T(sg, -308, 12 + k * 19, l, { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB }));
    return sg;
  });
  T(ctG, 0, 168, 'Testing your thesis against slippery evidence proves Band 5 mastery!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Worked Example: Frankenstein Concentric Epistolary Frame ('frank')
  const fkG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, fkG);
  T(fkG, 0, -174, "WORKED EXAMPLE: SHELLEY'S FRANKENSTEIN [EXAMPLE TEXT]", { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fkG, 0, -144, 'Concentric Epistolary (Letter-Based) Frame & Counter-Reading (not a set text)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // 3 nested concentric rings
  const rOut = G(fkG); tr(rOut, -148, 22);
  E('ellipse', { rx: 170, ry: 128, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, rOut);
  T(rOut, 0, -98, "WALTON'S LETTERS", { size: 13.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  const rMid = G(fkG); tr(rMid, -148, 32);
  E('ellipse', { rx: 122, ry: 88, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 3 }, rMid);
  T(rMid, 0, -56, "VICTOR'S FRAME", { size: 13, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rIn = G(fkG); tr(rIn, -148, 46);
  E('ellipse', { rx: 74, ry: 48, fill: 'rgba(240,106,138,0.22)', stroke: '#F06A8A', 'stroke-width': 3 }, rIn);
  T(rIn, 0, -4, 'CREATURE', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rIn, 0, 18, '"benevolent"', { size: 13, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Synthesis box on right half of panel
  E('rect', { x: 42, y: -112, width: 288, height: 274, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#56D69B', 'stroke-width': 2.5 }, fkG);
  T(fkG, 186, -80, 'BAND 5 SYNTHESIS', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const fkLines = iblitWrap(
    '• **Counter-view:** Eloquent Miltonic rhetoric ("benevolent" justice) empowers a marginalised voice.\n• **Formal friction:** Outer letters & Victor\'s dying warning re-enclose that speech — readers never hear the Creature unmediated!',
    14.5, 258, FB, 700);
  fkLines.forEach((l, i) => T(fkG, 58, -46 + i * 23, l, { size: 14.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));

  // 6. MLA 9th Citation Hygiene Matrix ('cite')
  const ciG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.sky, 'stroke-width': 4 }, ciG);
  T(ciG, 0, -166, 'FORMAL CITATION HYGIENE (MLA 9TH EDITION)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cForms = [
    ['PROSE / NON-FICTION', '(Shelley 114)  or  (114)', 'Author surname + page number', '#38BDF8', -96],
    ['DRAMA', '(3.2.45–48)  or  page no.', 'Act, scene & line numbers', '#F5B731', -18],
    ['POETRY', '(lines 14–16)  or  (14–16)', 'Line numbers · " / " line · " // " stanza', '#56D69B', 60],
  ];
  cForms.forEach(([tag, ex, note, col, yy]) => {
    E('rect', { x: -326, y: yy - 30, width: 652, height: 62, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, ciG);
    E('rect', { x: -312, y: yy - 18, width: 186, height: 36, rx: 8, fill: col }, ciG);
    T(ciG, -219, yy + 6, tag, { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(ciG, -108, yy - 2, ex, { size: 16.5, weight: 800, fill: '#FFE45C' });
    T(ciG, -108, yy + 20, note, { size: 13.5, weight: 700, fill: '#CBD5E1', font: FB });
  });
  T(ciG, 0, 148, 'Use **ONE consistent citation style** from Page 1 to Works Cited!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 7. Translated Poetry Fix & Academic Integrity ('stone')
  const stG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#22C55E', 'stroke-width': 4 }, stG);
  T(stG, 0, -172, 'TRANSLATED POETRY CITATION FIX & INTEGRITY', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -140, width: 648, height: 84, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, stG);
  T(stG, -304, -110, '✗  3 FLAWS (CLUNKY LEAD-IN · PAGE NO. · MISSING TRANSLATOR):', { size: 13.5, weight: 800, fill: '#FCA5A5' });
  T(stG, -304, -78, 'In line 4 the speaker says "the stone stays shut." (page 12)', { size: 16, weight: 700, fill: '#FFFFFF', font: FB });

  E('rect', { x: -324, y: -40, width: 648, height: 108, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.5 }, stG);
  T(stG, -304, -10, '✓  BAND 5 MLA FIX:', { size: 14, weight: 800, fill: '#56D69B' });
  T(stG, -304, 18, '...where "the stone stays shut" (4).', { size: 18, weight: 800, fill: '#FFE45C', font: FB });
  T(stG, -304, 48, 'Woven grammar · line no. (4) · full stop AFTER parenthesis!', { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB });

  E('rect', { x: -324, y: 86, width: 648, height: 92, rx: 12, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.2 }, stG);
  T(stG, 0, 118, 'Works Cited: ALWAYS credit exact edition & **Translated by [Name]**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(stG, 0, 148, 'Academic Integrity: **ZERO AI drafting / rewriting** — Learner Portfolio = your trail!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FF6B6B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('helix') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('embed') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('counter') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('frank') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('cite') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('stone') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(chG, at('ch12') + 0.06, end('ch12') + 0.15, 780, 385);
  d.pop(hxG, at('helix') + 0.06, end('helix') + 0.15, 780, 388);
  d.pop(emG, at('embed') + 0.06, end('embed') + 0.15, 780, 385);
  d.pop(ctG, at('counter') + 0.06, end('counter') + 0.15, 785, 385);
  d.pop(fkG, at('frank') + 0.06, end('frank') + 0.15, 785, 385);
  d.pop(ciG, at('cite') + 0.06, end('cite') + 0.15, 780, 385);
  d.pop(stG, at('stone') + 0.06, S.D + 10, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('helix') && t <= end('helix') + 0.3) {
      const p = P(t, at('helix') + 0.15, 1.8, easeOut);
      microP.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      macroP.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      mNodeEls.forEach((ng, i) => op(ng, P(t, at('helix') + 0.35 + i * 0.65, 0.35, pop)));
      bNodeEls.forEach((ng, i) => op(ng, P(t, at('helix') + 0.55 + i * 0.65, 0.35, pop)));
    }
    if (t >= at('counter') && t <= end('counter') + 0.3) {
      ctEls.forEach((sg, i) => op(sg, P(t, at('counter') + 0.2 + i * 1.1, 0.38, pop)));
    }
    if (t >= at('frank') && t <= end('frank') + 0.3) {
      op(rIn, P(t, at('frank') + 0.15, 0.4, pop));
      op(rMid, P(t, mid('frank', 0.32), 0.4, pop));
      op(rOut, P(t, mid('frank', 0.55), 0.4, pop));
    }
  };
});
