/* Scene 4: 3.4 Comparing Across Forms & Eras.
   Covers the Cross-Form Craft Bridge (Functional Equivalence) linking Drama, Prose Fiction,
   Poetry, and Literary Non-Fiction; verbatim Clara & Tom Drama vs Prose estrangement with
   animated stage proxemics floor plan; 4-Form Craft Equivalence & audience nouns; verbatim
   Poem vs Memoir family memory comparison; avoiding Anachronistic Flattening (Ibsen A Doll's
   House vs speculative novella); Plot-Match Reduction & Works in Translation safeguards. */
scene('crossform', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('folio'); d.who('dr_rao'); d.who('voice'); d.who('motif'); d.who('claire');

  // 1. SHOWPIECE 1: Cross-Form Craft Bridge (Functional Equivalence) ('bridge')
  const brG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, brG);
  T(brG, 0, -182, 'THE CROSS-FORM CRAFT BRIDGE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brG, 0, -152, 'Functional Equivalence: match medium-specific craft to a shared concept!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const fNodes = [
    ['DRAMA (Staged)', 'Proxemics, lighting,\nprops, pauses, subtext', '#F06A8A', -216, -86],
    ['PROSE (Narrated)', 'Focalisation, free indirect\ndiscourse, analepsis', '#38BDF8', 216, -86],
    ['POETRY (Compressed)', 'Lineation, caesura,\nvolta, metre, sound', '#22C55E', -216, 110],
    ['NON-FICTION', 'Retrospective persona,\nanecdote, rhetoric', '#F5B731', 216, 110],
  ];
  const fLinks = fNodes.map(([, , col, nx, ny]) =>
    E('line', { x1: 0, y1: 12, x2: nx, y2: ny, stroke: col, 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, brG));

  // Central hub
  const cHub = G(brG); tr(cHub, 0, 12);
  E('rect', { x: -112, y: -38, width: 224, height: 76, rx: 14, fill: '#1E293B', stroke: '#FFE45C', 'stroke-width': 3.5 }, cHub);
  T(cHub, 0, -10, 'SHARED CONCEPT', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cHub, 0, 14, 'Silenced Voice · Exile\nMemory vs Power', { size: 13, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 17 });

  const fBoxes = fNodes.map(([head, sub, col, nx, ny]) => {
    const ng = G(brG); tr(ng, nx, ny);
    E('rect', { x: -110, y: -40, width: 220, height: 80, rx: 13, fill: 'rgba(15,23,42,0.96)', stroke: col, 'stroke-width': 2.8 }, ng);
    T(ng, 0, -14, head, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 10, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 18 });
    return ng;
  });
  T(brG, 0, 192, 'Paper 2 allows same OR different forms — turn formal contrast into Band 5 craft!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // 2. SHOWPIECE 2: Drama Sibling Estrangement + Stage Proxemics Map ('siblings')
  const drG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, drG);
  T(drG, 0, -174, 'DRAMA EXTRACT · EXTERNALISED ESTRANGEMENT', { size: 22, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  E('rect', { x: -324, y: -146, width: 648, height: 122, rx: 14, fill: 'rgba(240,106,138,0.1)', stroke: IBLIT.accent, 'stroke-width': 2.5 }, drG);
  T(drG, -302, -112, '"CLARA sets **two cups on opposite ends** of the long wooden', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(drG, -302, -82, 'table. She wipes an invisible mark for **five full seconds**.', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(drG, -302, -52, 'TOM remains **in the doorway**, **coat buttoned to the collar**.', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(drG, -302, -28, 'Neither speaks."', { size: 17.5, weight: 800, fill: '#FCA5A5', font: FB });

  // Mini live stage diagram showing proxemics
  const stgBox = G(drG); tr(stgBox, 0, 92);
  E('rect', { x: -310, y: -96, width: 620, height: 176, rx: 14, fill: '#0F172A', stroke: '#475569', 'stroke-width': 2.5 }, stgBox);
  T(stgBox, 0, -68, 'STAGE PROXEMICS DIAGRAM (LIVE AUDIENCE SUBTEXT)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Long wooden table
  E('rect', { x: -240, y: -24, width: 270, height: 54, rx: 8, fill: '#78350F', stroke: '#F59E0B', 'stroke-width': 2.5 }, stgBox);
  E('circle', { cx: -214, cy: 3, r: 10, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2 }, stgBox);
  E('circle', { cx: 4, cy: 3, r: 10, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2 }, stgBox);
  T(stgBox, -105, 9, 'LONG WOODEN TABLE', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  T(stgBox, -214, 52, 'CLARA (5s silence)', { size: 14, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  // Doorway on right
  E('rect', { x: 162, y: -42, width: 130, height: 92, rx: 8, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, stgBox);
  T(stgBox, 227, -10, 'DOORWAY', { size: 13.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(stgBox, 227, 14, 'TOM', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(stgBox, 227, 36, '(buttoned coat)', { size: 12.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const gapArr = arrow(stgBox, 38, 3, 156, 3, { color: '#FFE45C', width: 4, head: 11 });
  T(stgBox, 97, -14, 'PROXEMIC GAP', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Prose Fiction Sibling Estrangement ('prose')
  const prG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.sky, 'stroke-width': 4 }, prG);
  T(prG, 0, -162, 'PROSE FICTION · INTERNALISED ESTRANGEMENT', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -324, y: -130, width: 648, height: 162, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: IBLIT.sky, 'stroke-width': 2.5 }, prG);
  T(prG, -302, -92, '"Clara poured the tea with scrupulous politeness, noting —', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });
  T(prG, -302, -60, '**though she would never have admitted the arithmetic** —', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(prG, -302, -28, 'that Tom had left **three inches of polished oak** between', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(prG, -302, 4, 'his elbow and her saucer…"', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });

  const prChips = [
    ['3rd-person limited focalisation', '#38BDF8', -170],
    ['Parenthetical irony & backstory', '#FFE45C', 170],
  ].map(([txt, col, cx]) => {
    const ch = chip(prG, txt, { size: 16, fill: 'rgba(255,255,255,0.07)', stroke: col, sw: 2.5, color: '#FFFFFF' });
    tr(ch, cx, 98);
    return ch;
  });
  T(prG, 0, 162, 'Prose penetrates private repressed calculation that live staging leaves silent!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. Proxemics vs Focalisation Head-to-Head ('proxemics')
  const pxG = iblitCompare(d.fg,
    { title: 'DRAMA CRAFT (EXTERNAL)', col: '#F06A8A',
      body: '• **Proxemics**: physical distance & spatial arrangement on stage\n• Symbolic props (buttoned coat)\n• Five-second audible silence invites live inference!' },
    { title: 'PROSE CRAFT (INTERNAL)', col: '#38BDF8',
      body: '• **Third-person limited focalisation** enters private thought\n• Parenthetical irony exposes repressed resentment & backstory!' },
    { w: 720 });

  // 5. 4-Form Craft Equivalence Map + Audience Nouns ('fourforms')
  const fmG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, fmG);
  T(fmG, 0, -174, '4-FORM CRAFT MAP & FORM-CONSCIOUS NOUNS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fmRows = [
    ['DRAMA', '"audience witnesses"', 'Proxemics, lighting, props, pauses, subtext, soliloquy', '#F06A8A', -106],
    ['PROSE', '"focalised consciousness"', 'Free indirect discourse, analepsis, ellipsis, pacing', '#38BDF8', -24],
    ['POETRY', '"lyric lineation arrests"', 'Enjambment, caesura, volta, metre, fixed rhyme cage', '#22C55E', 58],
    ['NON-FICTION', '"essayist invites"', 'Retrospective persona, anecdote, antithesis, register', '#F5B731', 140],
  ].map(([form, noun, tools, col, yy]) => {
    const rg = G(fmG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -32, width: 652, height: 64, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.2 }, rg);
    E('rect', { x: -314, y: -22, width: 130, height: 44, rx: 9, fill: col }, rg);
    T(rg, -249, 7, form, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -168, -6, noun, { size: 15.5, weight: 800, fill: '#FFE45C', font: FB });
    T(rg, -168, 18, tools, { size: 14.5, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });

  // 6. Worked Example: Poem vs Memoir on Family Memory ('memory')
  const memG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, memG);
  T(memG, 0, -174, 'WORKED CROSS-FORM PAIR · FRAGILE MEMORY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -144, width: 648, height: 146, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 2.5 }, memG);
  T(memG, -302, -114, 'LYRIC POEM · ENACTS EROSION SPATIALLY', { size: 15.5, weight: 800, fill: '#56D69B' });
  T(memG, -302, -80, '"My mother\'s kitchen shrinks to **three / cracked tiles** —', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(memG, -302, -50, 'a **kettle\'s hiss, a hinge, a winter key**."', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });
  T(memG, -302, -16, '→ Abrupt enjambment + sensory synecdoche physically shrink the room!', { size: 14.5, weight: 700, fill: '#BBF7D0', font: FB });

  const mBox = G(memG);
  E('rect', { x: -324, y: 20, width: 648, height: 154, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, mBox);
  T(mBox, -302, 50, 'MEMOIR · REFLECTS ANALYTICALLY ON MEDIATION', { size: 15.5, weight: 800, fill: '#FFE45C' });
  T(mBox, -302, 82, 'Harbour Road flat replaced by a 1998 photo: "the plaster walls', { size: 17.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(mBox, -302, 112, 'have quietly borrowed the **sepia border of the print**."', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mBox, -302, 146, '→ Self-conscious retrospective persona catches photos overwriting recall!', { size: 14.5, weight: 700, fill: '#FDE68A', font: FB });

  // 7. Avoiding Anachronistic Flattening ('anachronism')
  const anaG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, anaG);
  T(anaG, 0, -168, 'TRAP 1 · AVOID ANACHRONISTIC FLATTENING', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  E('rect', { x: -322, y: -134, width: 644, height: 74, rx: 13, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, anaG);
  T(anaG, 0, -90, '✗  "Both writers show women hated being trapped in marriage."', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const anaStrike = strike(anaG, -296, -96, 296, '#EF4444');

  E('rect', { x: -322, y: -36, width: 308, height: 190, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, anaG);
  T(anaG, -168, 0, '19TH-CENTURY REALIST PLAY', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(anaG, -168, 36, 'Legal & financial dependence\nin a drawing-room set where\nrespectability polices gestures\n(Ibsen, A Doll\'s House)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });

  E('rect', { x: 14, y: -36, width: 308, height: 190, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2.5 }, anaG);
  T(anaG, 168, 0, '21ST-CENTURY SPECULATIVE', { size: 15.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(anaG, 168, 36, 'Futuristic surveillance &\ndistorted narrative framing\nexternalising institutional &\nbodily control', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });

  T(anaG, 0, 184, 'Honour distinct contexts of production rather than modern slogans!', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 8. Plot-Match Reduction & Works in Translation ('translation')
  const trG = iblitCompare(d.fg,
    { title: 'NO PLOT-MATCH REDUCTION', col: '#F5B731',
      body: '• Texts do **NOT** need identical plots!\n• A domestic play + translated exile poems spark Band 5 synthesis via a shared concept (memory vs erasure).' },
    { title: 'WORKS IN TRANSLATION', col: '#56D69B',
      body: '• Anchor close reading in **imagery, structure, register, focalisation, cultural idioms & dialogue**\n• Avoid fragile English-only rhymes or puns!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('siblings') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('prose') - 0.05, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('proxemics') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('fourforms') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('memory') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('anachronism') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('translation') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(brG, at('bridge') + 0.06, end('bridge') + 0.2, 780, 385);
  d.pop(drG, at('siblings') + 0.06, end('siblings') + 0.2, 780, 385);
  d.pop(prG, at('prose') + 0.06, end('prose') + 0.2, 780, 385);
  d.pop(pxG, at('proxemics') + 0.06, end('proxemics') + 0.2, 780, 385);
  d.pop(fmG, at('fourforms') + 0.06, end('fourforms') + 0.2, 780, 385);
  d.pop(memG, at('memory') + 0.06, end('memory') + 0.2, 785, 380);
  d.pop(anaG, at('anachronism') + 0.06, end('anachronism') + 0.2, 780, 385);
  d.pop(trG, at('translation') + 0.06, end('translation') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('bridge') && t <= end('bridge') + 0.3) {
      fBoxes.forEach((ng, i) => {
        const p = P(t, at('bridge') + 0.25 + i * 0.4, 0.4, pop);
        op(ng, p);
        op(fLinks[i], p * 0.85);
      });
    }
    if (t >= at('siblings') && t <= end('siblings') + 0.3) {
      op(stgBox, P(t, mid('siblings', 0.3), 0.4, pop));
      gapArr.set(P(t, mid('siblings', 0.55), 0.45, easeOut));
    }
    if (t >= at('prose') && t <= end('prose') + 0.3) {
      prChips.forEach((ch, i) => op(ch, P(t, mid('prose', 0.5) + i * 0.4, 0.35, pop)));
    }
    if (t >= at('fourforms') && t <= end('fourforms') + 0.3) {
      fmRows.forEach((rg, i) => op(rg, P(t, at('fourforms') + 0.2 + i * 0.5, 0.35, pop)));
    }
    if (t >= at('memory') && t <= end('memory') + 0.3) {
      op(mBox, P(t, mid('memory', 0.48), 0.4, pop));
    }
    if (t >= at('anachronism') && t <= end('anachronism') + 0.3) {
      anaStrike.set(P(t, mid('anachronism', 0.36), 0.45, easeOut));
    }
  };
});
