/* Scene 5: 5.5 Persona, rhetoric, syntax & truth.
   Covers Iron Garden Bolts double-self discovery,
   SHOWPIECE 5A Animated Persona Lens & Double-Self Split (Experiencing vs Retrospective "I"),
   SHOWPIECE 5B Animated Aristotelian Rhetorical Triangle (Ethos/Pathos/Logos as craft),
   SHOWPIECE 5C Parataxis vs Hypotaxis Sentence-Architecture Comparator + Schemes,
   Unseen Speech 3-step escalation ("Action is expensive; neglect is terminal"),
   Philippe Lejeune's Autobiographical Pact & Kitchen-Table Memoir truth-claims,
   and the Criterion B Sentence Engine. */
scene('rhetoric', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('voice'); d.who('folio'); d.who('motif'); d.who('claire');

  // 1. Discovery: Iron Garden Bolts ('bolts')
  const blG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, blG);
  T(blG, 0, -176, 'TWO SELVES INSIDE ONE MEMOIR SENTENCE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -144, width: 652, height: 112, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F06A8A', 'stroke-width': 2.5 }, blG);
  T(blG, -304, -104, '"**At nine I believed** the iron garden bolts kept intruders out;', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(blG, -304, -68, '**at forty-two I recognise** they were always slid shut from', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(blG, -304, -40, 'the hallway side."', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });

  const blLeft = G(blG); tr(blLeft, -166, 62);
  E('rect', { x: -158, y: -58, width: 316, height: 116, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, blLeft);
  T(blLeft, 0, -22, 'EXPERIENCING "I" (AGE 9)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(blLeft, 0, 10, 'Immersed innocence:\nbelts keep outsiders out', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });

  const blRight = G(blG); tr(blRight, 166, 62);
  E('rect', { x: -158, y: -58, width: 316, height: 116, rx: 14, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 2.5 }, blRight);
  T(blRight, 0, -22, 'RETROSPECTIVE "I" (AGE 42)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(blRight, 0, 10, 'Adult revelation:\nlocked from inside (confinement)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });

  const antChip = chip(blG, 'CRISP ANTITHESIS · OUTSIDE INTRUDERS ↔ INSIDE HALLWAY', { size: 15.5, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(antChip, 0, 166);

  // 2. SHOWPIECE 5A: Persona Lens & Double-Self Split ('persona')
  const perG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, perG);
  T(perG, 0, -184, 'PERSONA LENS & THE DOUBLE-SELF IN MEMOIR', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top rule strip: Biographical Writer != Textual Persona
  E('rect', { x: -326, y: -154, width: 652, height: 68, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2.5 }, perG);
  T(perG, 0, -112, 'BIOGRAPHICAL WRITER   ≠   CRAFTED TEXTUAL PERSONA ("I")', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Split Double-Self Diagram with animated friction bridge
  const expBox = G(perG); tr(expBox, -186, 22);
  E('rect', { x: -138, y: -88, width: 276, height: 176, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, expBox);
  E('circle', { cx: 0, cy: -44, r: 22, fill: '#38BDF8' }, expBox);
  T(expBox, 0, -37, '"I"', { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(expBox, 0, 4, 'EXPERIENCING SELF', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(expBox, 0, 32, 'Younger consciousness\ninside the past event;\nlimited foresight', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });

  const retBox = G(perG); tr(retBox, 186, 22);
  E('rect', { x: -138, y: -88, width: 276, height: 176, rx: 16, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 3 }, retBox);
  E('circle', { cx: 0, cy: -44, r: 22, fill: '#F06A8A' }, retBox);
  T(retBox, 0, -37, '"I"', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(retBox, 0, 4, 'RETROSPECTIVE SELF', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(retBox, 0, 32, 'Older narrating voice;\narmed with hindsight,\nirony & moral clarity', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });

  // Animated glowing tension bridge between them
  const bridgeDot = E('circle', { cx: 0, cy: 22, r: 10, fill: '#FFE45C' }, perG);
  E('line', { x1: -44, y1: 22, x2: 44, y2: 22, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '6 4' }, perG);
  T(perG, 0, -8, 'FRICTION', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: 132, width: 652, height: 68, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.2 }, perG);
  T(perG, 0, 173, 'Irony, regret & self-scrutiny live in the GAP between the two selves!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. SHOWPIECE 5B: Animated Aristotelian Rhetorical Triangle ('triad')
  const triG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, triG);
  T(triG, 0, -186, 'ARISTOTELIAN RHETORICAL TRIANGLE AS LITERARY CRAFT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Triangle center
  E('polygon', { points: '0,-106 -148,112 148,112', fill: 'rgba(20,184,166,0.12)', stroke: '#14B8A6', 'stroke-width': 4 }, triG);
  T(triG, 0, 32, 'CRAFTED\nPERSUASION', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1', lh: 22 });

  const triNodes = [
    [0, -106, 'ETHOS', 'Credibility, witness &\ncandour / concession', '#14B8A6', 0, -116, 290],
    [-196, 118, 'PATHOS', 'Sensory particulars &\nrestraint over melodrama', '#F06A8A', -196, 118, 240],
    [196, 118, 'LOGOS', 'Reasoned progression,\nevidence & counter-argument', '#38BDF8', 196, 118, 240],
  ].map(([vx, vy, hd, bd, col, bx, by, bw]) => {
    const ng = G(triG); tr(ng, bx, by);
    const r = E('rect', { x: -bw / 2, y: -36, width: bw, height: 84, rx: 14, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, -8, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 16, bd, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 18 });
    return { ng, r, col };
  });

  T(triG, 0, 198, 'Paradox: admitting doubt builds stronger ETHOS; restraint sharpens PATHOS!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. SHOWPIECE 5C: Parataxis vs Hypotaxis Comparator + Schemes ('syntax')
  const synG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, synG);
  T(synG, 0, -188, 'SYNTAX ARCHITECTURE · PARATAXIS VS HYPOTAXIS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: PARATAXIS (Parallel blocks)
  const parBox = G(synG); tr(parBox, -168, -34);
  E('rect', { x: -162, y: -124, width: 324, height: 248, rx: 16, fill: 'rgba(245,158,11,0.14)', stroke: '#F59E0B', 'stroke-width': 3 }, parBox);
  T(parBox, 0, -90, 'PARATAXIS (Parallel)', { size: 18, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  const pBlocks = [
    [-102, 'Clause 1.'],
    [0, 'Clause 2.'],
    [102, 'Clause 3.'],
  ].map(([bx, lab]) => {
    const bg = G(parBox); tr(bg, bx, -44);
    E('rect', { x: -45, y: -20, width: 90, height: 40, rx: 8, fill: 'rgba(15,23,42,0.9)', stroke: '#FFE45C', 'stroke-width': 2.2 }, bg);
    T(bg, 0, 6, lab, { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return bg;
  });
  T(parBox, 0, 12, '"The sirens stopped. Dust\nsettled on the apricots.\nNobody spoke."', { size: 14, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 20 });
  T(parBox, 0, 82, 'Shock, stoic restraint, urgency\n(NEVER "simple writing"!)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 19 });

  // Right: HYPOTAXIS (Nested hierarchy)
  const hypBox = G(synG); tr(hypBox, 168, -34);
  E('rect', { x: -162, y: -124, width: 324, height: 248, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, hypBox);
  T(hypBox, 0, -90, 'HYPOTAXIS (Hierarchy)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Nested boxes
  E('rect', { x: -144, y: -66, width: 288, height: 56, rx: 10, fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 2 }, hypBox);
  E('rect', { x: -116, y: -56, width: 232, height: 36, rx: 8, fill: 'rgba(15,23,42,0.92)', stroke: '#93C5FD', 'stroke-width': 2 }, hypBox);
  T(hypBox, 0, -33, 'Although [sub], because [sub], MAIN', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hypBox, 0, 20, 'Subordinating conjunctions:\nalthough · because · while · unless', { size: 14, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB, lh: 21 });
  T(hypBox, 0, 82, 'Analytical nuance, hesitation,\nqualification & tangled memory', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 19 });

  // Bottom rhetorical schemes bar
  const schBar = G(synG); tr(schBar, 0, 152);
  E('rect', { x: -330, y: -44, width: 660, height: 88, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 2.5 }, schBar);
  T(schBar, 0, -14, 'HIGH-YIELD RHETORICAL SCHEMES', { size: 15, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(schBar, 0, 14, '**Anaphora** (repeated starts; vs **Epistrophe** ends)  ·  **Tricolon** (3-beat crescendo)', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(schBar, 0, 36, '**Antithesis** (balanced opposites: "built to shelter, used to conceal")', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 5. Worked Example 1: Unseen Speech Escalation ('speech')
  const spcG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.rose, 'stroke-width': 4 }, spcG);
  T(spcG, 0, -184, 'WORKED EXAMPLE · SYNTACTIC ESCALATION IN A SPEECH', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const spcRows = [
    ['1. HYPOTAXIS (Ethos + Logos)', '"Although some advisors urge us to postpone repair…"\nAnticipates counter-arguments calmly before refuting them', '#38BDF8', -96],
    ['2. ANAPHORA + TRICOLON (Pathos)', '"We see it in the cracked sea-walls. We see it in the shuttered\nclinics. We see it in the silence of young families…"', '#F06A8A', 8],
    ['3. PARATACTIC ANTITHESIS (Climax)', '"Action is expensive; neglect is terminal."\nZero subordination → unanswerable moral urgency!', '#56D69B', 118],
  ].map(([hd, bd, col, yy]) => {
    const rg = G(spcG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -44, width: 652, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -304, -14, hd, { size: 16, weight: 800, fill: col });
    T(rg, -304, 12, bd, { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB, lh: 21 });
    return rg;
  });

  // 6. Truth-Claims & Kitchen-Table Memoir ('truth')
  const trG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, trG);
  T(trG, 0, -184, 'NEGOTIATING TRUTH-CLAIMS & AUTOBIOGRAPHICAL PACT', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -154, width: 652, height: 96, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.4 }, trG);
  T(trG, -304, -122, 'PHILIPPE LEJEUNE · INTERROGATE HOW TRUTH IS NEGOTIATED:', { size: 15, weight: 800, fill: '#C4B5FD' });
  T(trG, -304, -92, '**Epistemic hedging** ("perhaps", "as I remember it")  ·  **Selective framing**', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(trG, -304, -68, 'Who does collective **"we"** silently include — or exclude?', { size: 14.5, weight: 700, fill: '#E2E8F0', boldFill: '#F06A8A', font: FB });

  // Kitchen table worked example
  const ktBox = G(trG); tr(ktBox, 0, 44);
  E('rect', { x: -326, y: -88, width: 652, height: 186, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 2.5 }, ktBox);
  T(ktBox, -304, -56, 'MEMOIR WORKED EXAMPLE · CHILDHOOD VS ADULT SCALE', { size: 15.5, weight: 800, fill: '#FFE45C' });
  T(ktBox, -304, -24, 'Childhood: "**an oak island** where my mother ruled over flour and silence"', { size: 15, weight: 700, fill: '#38BDF8', boldFill: '#FFE45C', font: FB });
  T(ktBox, -304, 6, 'Adult return: "**the room barely held two chairs**"', { size: 15, weight: 700, fill: '#F06A8A', boldFill: '#F06A8A', font: FB });
  T(ktBox, -304, 40, '"**Memory enlarges what fear measured**; still, I refuse to call the child\'s', { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(ktBox, -304, 66, 'scale a lie, for **terror has its own accurate geometry**."', { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  T(trG, 0, 186, 'Admitting distortion builds candid ETHOS while validating emotional truth!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 7. Criterion B Rhetorical Sentence Engine ('critb')
  const cbG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, cbG);
  T(cbG, 0, -160, 'CRITERION B SENTENCE ENGINE (ZERO FEATURE-SPOTTING)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cbSteps = [
    ['1. DEVICE', 'Name exact craft:\nFID, parataxis,\nanaphora, persona', '#38BDF8', -216],
    ['2. MICRO-QUOTE', 'Embed 2–6 word\nverbatim quotation\ninside your syntax', '#FFE45C', 0],
    ['3. EFFECT', 'Psychological or\nideological impact\non implied reader', '#56D69B', 216],
  ].map(([hd, bd, col, cx], i) => {
    const sg = G(cbG); tr(sg, cx, -16);
    E('rect', { x: -102, y: -86, width: 204, height: 172, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, sg);
    T(sg, 0, -40, hd, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(sg, 0, -2, bd, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });
    if (i < 2) T(cbG, cx + 108, -10, '+', { size: 30, weight: 800, anchor: 'middle', fill: '#F06A8A' });
    return sg;
  });

  E('rect', { x: -322, y: 102, width: 644, height: 74, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, cbG);
  T(cbG, 0, 146, 'Form itself performs the text\'s argument about truth, power & selfhood!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('persona') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('triad') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('syntax') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('speech') - 0.05, { set: 'stage', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('truth') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('critb') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(blG, at('bolts') + 0.06, end('bolts') + 0.2, 780, 385);
  d.pop(perG, at('persona') + 0.06, end('persona') + 0.2, 780, 385);
  d.pop(triG, at('triad') + 0.06, end('triad') + 0.2, 780, 385);
  d.pop(synG, at('syntax') + 0.06, end('syntax') + 0.2, 780, 385);
  d.pop(spcG, at('speech') + 0.06, end('speech') + 0.2, 780, 385);
  d.pop(trG, at('truth') + 0.06, end('truth') + 0.2, 780, 385);
  d.pop(cbG, at('critb') + 0.06, end('critb') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('bolts') && t <= end('bolts') + 0.3) {
      op(blLeft, P(t, mid('bolts', 0.22), 0.35, pop));
      op(blRight, P(t, mid('bolts', 0.5), 0.35, pop));
      op(antChip, P(t, mid('bolts', 0.72), 0.35, pop));
    }
    if (t >= at('persona') && t <= end('persona') + 0.3) {
      op(expBox, P(t, mid('persona', 0.22), 0.35, pop));
      op(retBox, P(t, mid('persona', 0.52), 0.35, pop));
      attr(bridgeDot, 'cx', Math.sin(t * 4.5) * 34);
    }
    if (t >= at('triad') && t <= end('triad') + 0.3) {
      const active = Math.floor((t - at('triad')) * 0.6) % 3;
      triNodes.forEach(({ ng, r, col }, i) => {
        op(ng, P(t, at('triad') + 0.15 + i * 0.55, 0.35, pop));
        attr(r, 'stroke', i === active ? '#FFE45C' : col);
        attr(r, 'stroke-width', i === active ? 4 : 2.5);
      });
    }
    if (t >= at('syntax') && t <= end('syntax') + 0.3) {
      op(parBox, P(t, at('syntax') + 0.15, 0.35, pop));
      op(hypBox, P(t, mid('syntax', 0.35), 0.35, pop));
      op(schBar, P(t, mid('syntax', 0.65), 0.35, pop));
      pBlocks.forEach((bg, i) => tr(bg, (-102 + i * 102), -44 + Math.sin(t * 4 + i * 1.3) * 4));
    }
    if (t >= at('speech') && t <= end('speech') + 0.3) {
      spcRows.forEach((rg, i) => op(rg, P(t, at('speech') + 0.2 + i * 0.75, 0.35, pop)));
    }
    if (t >= at('truth') && t <= end('truth') + 0.3) {
      op(ktBox, P(t, mid('truth', 0.42), 0.35, pop));
    }
    if (t >= at('critb') && t <= end('critb') + 0.3) {
      cbSteps.forEach((sg, i) => op(sg, P(t, at('critb') + 0.15 + i * 0.38, 0.35, pop)));
    }
  };
});
