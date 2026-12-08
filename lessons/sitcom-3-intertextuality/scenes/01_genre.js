/* Scene 1: 3.1 Genre & Horizon of Expectations.
   Covers Hans Robert Jauss's horizon of expectations (Erwartungshorizont), verbatim 4-line
   orchard stanza rupture, Genre Convention vs Subversion 4-branch Split Panel, Six Core Genres
   (Tragedy, Sonnet, Gothic, Bildungsroman, Magical Realism, Modernist Lyric), Four Reacting
   Movements, Acacia Close verbatim Gothic subversion, Anti-Bildungsroman + active verbs. */
scene('genre', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('claire');

  // 1. Jauss Horizon of Expectations flow diagram ('contract')
  const jG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, jG);
  T(jG, 0, -168, "JAUSS'S HORIZON OF EXPECTATIONS", { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(jG, 0, -136, 'Hans Robert Jauss (Erwartungshorizont) · Unwritten contract between writer & reader', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const jSteps = [
    ['1. GENRE SIGNALS', 'Form, metre, tropes,\nsetting & narrative arc', '#F06A8A', -222],
    ['2. HORIZON', 'Reader predicts tone,\nroles & moral closure', '#F5B731', 0],
    ['3. PRESSURE SYSTEM', 'Confirm, stretch, parody\nor rupture for meaning!', '#56D69B', 222],
  ].map(([head, body, col, cx]) => {
    const bg = G(jG); tr(bg, cx, -12);
    E('rect', { x: -98, y: -84, width: 196, height: 168, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, bg);
    T(bg, 0, -48, head, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, 2, body, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });
    return bg;
  });
  const jArr1 = arrow(jG, -120, -12, -100, -12, { color: '#FFE45C', width: 4, head: 10 });
  const jArr2 = arrow(jG, 100, -12, 120, -12, { color: '#FFE45C', width: 4, head: 10 });

  E('rect', { x: -322, y: 102, width: 644, height: 82, rx: 14, fill: 'rgba(245,183,49,0.13)', stroke: IBLIT.gold, 'stroke-width': 2.5 }, jG);
  T(jG, 0, 134, 'IB EXAMINER INSIGHT', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(jG, 0, 162, 'Never stop at "This is a Gothic story" — ask what the writer DOES with the contract!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. SHOWPIECE 1: Verbatim 4-line orchard stanza rupture ('orchard')
  const orcG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, orcG);
  T(orcG, 0, -174, 'FEEL THE HORIZON SNAP (UNSEEN STANZA)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Lines 1-3 warm pastoral box
  E('rect', { x: -324, y: -146, width: 648, height: 144, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, orcG);
  T(orcG, -302, -118, 'LINES 1–3 · PASTORAL LOVE LYRIC CONTRACT (IAMBIC PENTAMETER)', { size: 14.5, weight: 800, fill: '#FFE45C' });
  T(orcG, -302, -84, '"Apricot blossom lifts along the wall,', { size: 19, weight: 700, fill: '#FFF7E8', font: FB });
  T(orcG, -302, -52, 'Warm swallows stitch the orchard air with **light**,', { size: 19, weight: 700, fill: '#FFF7E8', boldFill: '#FFE45C', font: FB });
  T(orcG, -302, -20, 'Your hand still holds the sweetness of the fall —', { size: 19, weight: 700, fill: '#FFF7E8', font: FB });

  // Line 4 bureaucratic rupture box
  const snapBox = G(orcG);
  E('rect', { x: -324, y: 14, width: 648, height: 82, rx: 14, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 3.5 }, snapBox);
  T(snapBox, -302, 42, 'LINE 4 · VIOLENT RUPTURE (BUREAUCRATIC DICTION)', { size: 14.5, weight: 800, fill: '#FCA5A5' });
  T(snapBox, -302, 76, '**Sign Column Four** to **authorise** the **blight**."', { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });

  const oTags = [
    ['"Sign Column Four"', 'Cold bureaucratic form', '#FF6B6B', -216],
    ['"authorise"', 'Clinical state approval', '#F5B731', 0],
    ['"light / blight"', 'Chilling rhyme snap!', '#F06A8A', 216],
  ].map(([q, note, col, cx]) => {
    const tg = G(orcG); tr(tg, cx, 152);
    E('rect', { x: -98, y: -34, width: 196, height: 68, rx: 11, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, tg);
    T(tg, 0, -6, q, { size: 15.5, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(tg, 0, 19, note, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return tg;
  });

  // 3. SHOWPIECE 2: Genre Convention vs Subversion Split Panel ('spectrum')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, spG);
  T(spG, 0, -180, 'GENRE CONVENTION VS SUBVERSION PANEL', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const spCards = [
    ['1. ADHERENCE (FULFILMENT)', 'Honours rules for ritual weight\n& catharsis (convention ≠ cliché)', '#22C55E', -164, -84],
    ['2. MODIFICATION (STRETCH)', 'Expands tradition for new voices\n& modern moral anxieties', '#38BDF8', 164, -84],
    ['3. PARODY (IRONIC MOCKERY)', 'Exaggerates style/tropes for\nsatirical distance & artifice critique', '#F5B731', -164, 62],
    ['4. SUBVERSION (INVERSION)', 'Signals rules first, then overturns\nhero/ending for serious critique!', '#F06A8A', 164, 62],
  ].map(([head, body, col, cx, cy]) => {
    const cg = G(spG); tr(cg, cx, cy);
    E('rect', { x: -154, y: -62, width: 308, height: 124, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, cg);
    E('rect', { x: -154, y: -62, width: 308, height: 34, rx: 12, fill: col }, cg);
    T(cg, 0, -39, head, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(cg, 0, 6, body, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
    return cg;
  });
  T(spG, 0, 178, 'Subversion requires recognition: readers must feel the rule before it breaks!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Helper for crisp 2-line stepped genre panels (guaranteed fit inside w=710)
  const makeRowsCard = (title, strokeCol, rows) => {
    const cg = G(d.fg);
    E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: strokeCol, 'stroke-width': 4 }, cg);
    T(cg, 0, -168, title, { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    const items = rows.map(([tag, line1, line2, col], i) => {
      const r = G(cg); tr(r, 0, -86 + i * 110);
      E('rect', { x: -326, y: -44, width: 652, height: 88, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
      E('rect', { x: -312, y: -26, width: 156, height: 52, rx: 10, fill: col }, r);
      T(r, -234, 7, tag, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
      T(r, -138, -8, line1, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
      T(r, -138, 20, line2, { size: 15.5, weight: 700, fill: '#CBD5E1', boldFill: '#56D69B', font: FB });
      return r;
    });
    cg.step = n => items.forEach((r, i) => op(r, clamp(n - i)));
    cg.step(rows.length);
    return cg;
  };

  // 4. First 3 Core Genres ('sixgenres')
  const g1 = makeRowsCard('CORE GENRES & SUBVERSIONS (1–3 · EXAMPLES)', IBLIT.gold, [
    ['TRAGEDY', '**Hamartia, peripeteia, anagnorisis, catharsis**', 'Flipped to ordinary lives (Miller, Death of a Salesman)', '#F06A8A'],
    ['SONNET', '**14 lines & volta** (idealised love tradition)', 'Turned to war grief, no tidy closure (Owen, Anthem)', '#38BDF8'],
    ['GOTHIC', '**Ancestral estates, vaults & uncanny doubles**', 'Parodied & relocated (Austen, Northanger Abbey)', '#F5B731'],
  ]);

  // 5. Next 3 Core Genres ('sixmore')
  const g2 = makeRowsCard('CORE GENRES & SUBVERSIONS (4–6 · EXAMPLES)', IBLIT.violet, [
    ['BILDUNGSROMAN', 'Linear coming-of-age toward mature integration', 'Inverted: **anti-Bildungsroman** exposes self-erasure', '#A78BFA'],
    ['MAGICAL REAL.', 'Deadpan impossible events in real political history', 'NOT escapist fantasy (García Márquez, Solitude)', '#22C55E'],
    ['MODERNIST', 'Fragmented syntax, interiority & ironic detachment', 'Refuses Romantic unity (Eliot, Prufrock)', '#38BDF8'],
  ]);

  // 6. Literary Movements as Dynamic Conversations ('movements')
  const movG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.sky, 'stroke-width': 4 }, movG);
  T(movG, 0, -162, 'LITERARY MOVEMENTS REACT AGAINST EACH OTHER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mCols = [
    ['ROMANTICISM', 'Sublime emotion &\nimagination vs\nEnlightenment', '#F06A8A', -246],
    ['REALISM', 'Everyday social &\neconomic material\nconditions', '#F5B731', -82],
    ['MODERNISM', 'Fractured linearity,\nsubjective time &\nalienation', '#38BDF8', 82],
    ['POSTMODERN', 'Metafiction, irony\n& questioning\ngrand narratives', '#A78BFA', 246],
  ].map(([head, body, col, cx]) => {
    const mg = G(movG); tr(mg, cx, -8);
    E('rect', { x: -73, y: -96, width: 146, height: 192, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, mg);
    T(mg, 0, -60, head, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(mg, 0, -14, body, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });
    return mg;
  });
  const mArrs = [-164, 0, 164].map(ax => arrow(movG, ax - 9, -8, ax + 9, -8, { color: '#FFE45C', width: 4, head: 10 }));
  T(movG, 0, 148, 'Horizon shifts over time: yesterday\'s shock becomes tomorrow\'s convention!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 7. Acacia Close Gothic Subversion ('acacia')
  const acaG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, acaG);
  T(acaG, 0, -170, 'WORKED EXAMPLE · GOTHIC SUBVERSION IN SUBURBIA', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -140, width: 648, height: 184, rx: 14, fill: 'rgba(240,106,138,0.1)', stroke: IBLIT.accent, 'stroke-width': 2.5 }, acaG);
  T(acaG, -302, -104, '"There was **no crumbling turret** on Acacia Close, only', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(acaG, -302, -72, '**twenty-four identical white driveways**… when Mira', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(acaG, -302, -40, 'unlocked her **sunlit kitchen**, the silence pressed against', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });
  T(acaG, -302, -8, 'her throat with the weight of a **sealed crypt**…', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });
  T(acaG, -302, 24, '**three slightly mismatched panes**."', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#C4B5FD', font: FB });

  const aNotes = [
    ['Negates ruins', 'Invokes then flips Gothic', '#FFE45C', -216],
    ['Sunlit "crypt"', 'Domestic claustrophobia', '#FF6B6B', 0],
    ['3 mismatched panes', 'Modern uncanny double', '#C4B5FD', 216],
  ].map(([h, n, col, cx]) => {
    const ag = G(acaG); tr(ag, cx, 118);
    E('rect', { x: -98, y: -38, width: 196, height: 76, rx: 11, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, ag);
    T(ag, 0, -8, h, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(ag, 0, 18, n, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return ag;
  });

  // 8. Anti-Bildungsroman & Active Verb Bank ('bildung')
  const bilG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, bilG);
  T(bilG, 0, -168, 'ANTI-BILDUNGSROMAN + BAND 5 GENRE VERBS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -136, width: 648, height: 132, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: IBLIT.violet, 'stroke-width': 2.5 }, bilG);
  T(bilG, 0, -104, 'Locks sketchbook in trunk · Puts on father\'s grey coat:', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(bilG, 0, -68, '"At last, nobody asks who I am."', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(bilG, 0, -32, 'Outward integration inverted into conformity-driven self-erasure!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Active verbs vs banned phrase
  E('rect', { x: -324, y: 18, width: 648, height: 74, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, bilG);
  T(bilG, 0, 48, '✓  USE ACTIVE ANALYTICAL VERBS', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bilG, 0, 76, 'invokes · stretches · destabilises · parodies · ironises · inverts · dismantles', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -230, y: 112, width: 460, height: 58, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, bilG);
  T(bilG, 0, 148, '✗  NEVER WRITE: "uses the genre"', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const gStrike = strike(bilG, -195, 142, 195, '#EF4444');

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('orchard') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('spectrum') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('sixgenres') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('sixmore') - 0.05, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('movements') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('acacia') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('bildung') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(jG, at('contract') + 0.06, end('contract') + 0.2, 780, 385);
  d.pop(orcG, at('orchard') + 0.06, end('orchard') + 0.2, 780, 385);
  d.pop(spG, at('spectrum') + 0.06, end('spectrum') + 0.2, 780, 385);
  d.pop(g1, at('sixgenres') + 0.06, end('sixgenres') + 0.2, 780, 385);
  d.pop(g2, at('sixmore') + 0.06, end('sixmore') + 0.2, 780, 385);
  d.pop(movG, at('movements') + 0.06, end('movements') + 0.2, 780, 385);
  d.pop(acaG, at('acacia') + 0.06, end('acacia') + 0.2, 785, 380);
  d.pop(bilG, at('bildung') + 0.06, end('bildung') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('contract') && t <= end('contract') + 0.3) {
      jSteps.forEach((bg, i) => op(bg, P(t, at('contract') + 0.2 + i * 0.55, 0.4, pop)));
      jArr1.set(P(t, at('contract') + 0.6, 0.35, easeOut));
      jArr2.set(P(t, at('contract') + 1.15, 0.35, easeOut));
    }
    if (t >= at('orchard') && t <= end('orchard') + 0.3) {
      op(snapBox, P(t, mid('orchard', 0.62), 0.35, pop));
      oTags.forEach((tg, i) => op(tg, P(t, mid('orchard', 0.68) + i * 0.35, 0.3, pop)));
    }
    if (t >= at('spectrum') && t <= end('spectrum') + 0.3) {
      spCards.forEach((cg, i) => op(cg, P(t, at('spectrum') + 0.35 + i * 0.55, 0.4, pop)));
    }
    if (t >= at('sixgenres') && t <= end('sixgenres') + 0.3) {
      g1.step(1 + 2.5 * P(t, at('sixgenres') + 0.35, end('sixgenres') - at('sixgenres') - 0.8, linear));
    }
    if (t >= at('sixmore') && t <= end('sixmore') + 0.3) {
      g2.step(1 + 2.5 * P(t, at('sixmore') + 0.35, end('sixmore') - at('sixmore') - 0.8, linear));
    }
    if (t >= at('movements') && t <= end('movements') + 0.3) {
      mCols.forEach((mg, i) => op(mg, P(t, at('movements') + 0.2 + i * 0.55, 0.4, pop)));
      mArrs.forEach((ar, i) => ar.set(P(t, at('movements') + 0.55 + i * 0.55, 0.35, easeOut)));
    }
    if (t >= at('acacia') && t <= end('acacia') + 0.3) {
      aNotes.forEach((ag, i) => op(ag, P(t, mid('acacia', 0.4) + i * 0.45, 0.35, pop)));
    }
    if (t >= at('bildung') && t <= end('bildung') + 0.3) {
      gStrike.set(P(t, mid('bildung', 0.72), 0.45, easeOut));
    }
  };
});
