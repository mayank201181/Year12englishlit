/* Scene 4: 5.4 Literary non-fiction & its arc.
   Covers Prose: Non-Fiction as 4th Official IB Form (debunking "just facts"),
   Flooded Encyclopaedias extended-metaphor discovery, 6 Core Sub-Genres Landscape
   (Montaigne, Baldwin, Didion, MLK Jr. [Example texts]),
   SHOWPIECE Animated Literary Non-Fiction Structural Arc (A-E-T-R with travelling pulse),
   Salt Flats Travelogue observer's gaze worked example, Grandfather's Pocket Watch
   personal essay worked example, and Paper 1 non-fiction strategy. */
scene('nonfic', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('claire'); d.who('folio'); d.who('motif'); d.who('voice');

  // 1. 4th Official IB Literature Form ('fourth')
  const f4G = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, f4G);
  T(f4G, 0, -176, 'THE 4TH OFFICIAL IB LITERATURE FORM', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const forms = [
    ['1. POETRY', '#94A3B8', -246],
    ['2. DRAMA', '#94A3B8', -82],
    ['3. PROSE FICTION', '#38BDF8', 82],
    ['4. NON-FICTION', '#56D69B', 246],
  ].map(([lab, col, cx], i) => {
    const fg = G(f4G); tr(fg, cx, -94);
    E('rect', { x: -76, y: -34, width: 152, height: 68, rx: 14, fill: i === 3 ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': i === 3 ? 3.5 : 2 }, fg);
    T(fg, 0, 7, lab, { size: 15, weight: 800, anchor: 'middle', fill: i === 3 ? '#56D69B' : col });
    return fg;
  });

  E('rect', { x: -326, y: -36, width: 652, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, f4G);
  T(f4G, 0, -4, '✗  FATAL EXAM ERROR: "Just opinions & facts — no literary devices!"', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(f4G, 0, 26, 'Paper 1 very frequently tests an unseen essay, memoir, travelogue, letter or speech.', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -326, y: 68, width: 652, height: 118, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 2.8 }, f4G);
  T(f4G, 0, 102, '✓  LITERARY NON-FICTION USES THE FULL ARTISTIC TOOLKIT', { size: 17, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(f4G, 0, 134, 'Narrative arc  ·  Focalised anecdote  ·  Figurative imagery', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(f4G, 0, 162, 'Acoustic cadence  ·  Tonal irony  ·  Structural turns (prose voltas)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. Discovery: Flooded Encyclopaedias ('flood')
  const flG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.rose, 'stroke-width': 4 }, flG);
  T(flG, 0, -184, 'HOW FLOOD-INSURANCE FACTS BECOME CRAFTED ART', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -154, width: 652, height: 158, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F06A8A', 'stroke-width': 2.5 }, flG);
  T(flG, -304, -120, '"After the river receded, our family encyclopaedias dried into', { size: 17.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(flG, -304, -88, '**pleated fans of silt**. Every volume from A to M refused to shut,', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(flG, -304, -56, 'as though **history itself had swollen past the spine** built to', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(flG, -304, -24, 'contain it. My grandmother stacked bricks across the covers; the', { size: 17.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(flG, -304, 6, 'books simply **lifted the bricks overnight**."', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const flLeft = G(flG); tr(flLeft, -172, 108);
  E('rect', { x: -152, y: -64, width: 304, height: 128, rx: 14, fill: 'rgba(148,163,184,0.12)', stroke: '#94A3B8', 'stroke-width': 2 }, flLeft);
  T(flLeft, 0, -28, 'RAW FACT (INSURANCE CLAIM)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(flLeft, 0, 8, '"Water-damaged reference\nbooks warped after flooding"', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB, lh: 22 });

  T(flG, 0, 114, '→', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const flRight = G(flG); tr(flRight, 172, 108);
  E('rect', { x: -152, y: -64, width: 304, height: 128, rx: 14, fill: 'rgba(34,197,94,0.15)', stroke: '#56D69B', 'stroke-width': 2.8 }, flRight);
  T(flRight, 0, -28, 'LITERARY NON-FICTION CRAFT', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(flRight, 0, 6, 'Kinetic **extended metaphor**\nfor unruly, uncontainable memory\n+ understated comic agency!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 21 });

  // 3. Six Core Sub-Genres Landscape ('genres')
  const gnG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, gnG);
  T(gnG, 0, -186, 'SIX CORE LITERARY NON-FICTION SUB-GENRES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const subTiles = [
    ['PERSONAL ESSAY', 'Associative mind at work;\nMontaigne "essayer" (to try),\nBaldwin, Didion [Examples]', '#F06A8A', -218, -72],
    ['MEMOIR', 'Selective, thematic period\nor wound; foregrounds\nhow memory works', '#F59E0B', 0, -72],
    ['AUTOBIOGRAPHY', 'Broad chronological life\narc tracing formation,\nlegacy & public authority', '#38BDF8', 218, -72],
    ['TRAVELOGUE', 'Itinerary + cultural gaze\n(humility vs exoticisation)\n& inner reckoning', '#14B8A6', -218, 98],
    ['LETTERS & DIARIES', 'Named recipient ("you"),\nintimacy vs performance,\ngaps between lines', '#A78BFA', 0, 98],
    ['SPEECH / ORATORY', 'Vocal cadence, kairos &\ninclusive "we"; MLK Jr.\n"I Have a Dream" [Ex.]', '#56D69B', 218, 98],
  ].map(([hd, body, col, cx, cy]) => {
    const tg = G(gnG); tr(tg, cx, cy);
    E('rect', { x: -104, y: -74, width: 208, height: 148, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.4 }, tg);
    T(tg, 0, -44, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, -12, body, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
    return tg;
  });

  // 4. SHOWPIECE 4: Animated Literary Non-Fiction Structural Arc (A-E-T-R) ('arc')
  const arcG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, arcG);
  T(arcG, 0, -186, 'LITERARY NON-FICTION STRUCTURAL ARC: A–E–T–R', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -292, y1: 112, x2: 310, y2: 112, stroke: '#475569', 'stroke-width': 2.5 }, arcG);
  E('line', { x1: -292, y1: -140, x2: -292, y2: 112, stroke: '#475569', 'stroke-width': 2.5 }, arcG);
  T(arcG, -316, -14, 'CONCEPTUAL SCOPE', { size: 12.5, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  attr(arcG.lastChild, 'transform', 'rotate(-90 -316 -14)');

  // Rising curve path
  const arcCurve = E('path', {
    d: 'M -258,82 C -175,74 -120,24 -52,10 C 20,-4 72,-48 134,-64 C 202,-80 244,-98 286,-108',
    fill: 'none', stroke: '#F06A8A', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1
  }, arcG);

  const arcStops = [
    [-258, 82, '1. ANECDOTE', 'Concrete object\nor micro-scene', '#F59E0B', -208, -2],
    [-52, 10, '2. EXPANSION', 'Lyrical imagery\n& wider context', '#14B8A6', -60, -76],
    [134, -64, '3. TURN (VOLTA)', 'Nostalgia pivots\nto sharp critique', '#F06A8A', 120, -134],
    [286, -108, '4. RESONANCE', 'Open complexity,\nno tidy slogan', '#A78BFA', 238, -26],
  ].map(([px, py, hd, bd, col, bx, by]) => {
    E('circle', { cx: px, cy: py, r: 10, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, arcG);
    const bg = G(arcG); tr(bg, bx, by);
    E('rect', { x: -78, y: -32, width: 156, height: 66, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.2 }, bg);
    T(bg, 0, -8, hd, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, 12, bd, { size: 12.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 16 });
    return { bg, px, py };
  });
  const arcGlow = E('circle', { cx: -258, cy: 82, r: 15, fill: glow('#FFE45C') }, arcG);

  E('rect', { x: -322, y: 132, width: 644, height: 68, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, arcG);
  T(arcG, 0, 160, 'FASTEST WAY INTO BAND 5 ON CRITERION B & CRITERION C:', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(arcG, 0, 185, 'Pinpoint the exact paragraph of the STRUCTURAL TURN (Prose Volta) & tonal modulation!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Worked Example 1: Salt Flats Travelogue ('salt')
  const saG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, saG);
  T(saG, 0, -184, "TRAVELOGUE · OBSERVER'S GAZE & STRUCTURAL TURN", { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -154, width: 652, height: 154, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#A78BFA', 'stroke-width': 2.5 }, saG);
  T(saG, -304, -122, '"I arrived at the salt flats **armed** with three guidebooks…', { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(saG, -304, -90, 'determined to capture **\'timeless stillness\'**. **By noon, however**,', { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(saG, -304, -58, 'a teenage salt-harvester paused… in **sharper English than my**', { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });
  T(saG, -304, -26, '**own phrasebook**… Suddenly **my notebooks felt heavier than his**', { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(saG, -304, 4, '**iron spade**."', { size: 17, weight: 700, fill: '#56D69B', boldFill: '#56D69B', font: FB });

  const saSteps = [
    ['1. TOURIST GAZE', 'Military "armed" &\nscare-quoted cliché\nmock extraction', '#FFE45C', -216],
    ['2. VOLTA PIVOT', '"By noon, however"\nlocal worker gains\nvocal agency', '#F06A8A', 0],
    ['3. ETHICAL WEIGHT', '"notebooks heavier\nthan iron spade"\n→ self-critique', '#56D69B', 216],
  ].map(([hd, bd, col, cx]) => {
    const cg = G(saG); tr(cg, cx, 108);
    E('rect', { x: -102, y: -64, width: 204, height: 128, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, 0, -28, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 6, bd, { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 21 });
    return cg;
  });

  // 6. Worked Example 2: Grandfather's Pocket Watch ('watch')
  const waG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#F59E0B', 'stroke-width': 4 }, waG);
  T(waG, 0, -180, 'PERSONAL ESSAY · ANECDOTE TO CULTURAL CRITIQUE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -150, width: 652, height: 138, rx: 14, fill: 'rgba(245,158,11,0.14)', stroke: '#F59E0B', 'stroke-width': 2.5 }, waG);
  T(waG, -304, -116, '"Every Sunday my grandfather oiled a **pocket watch that had**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(waG, -304, -84, '**lost its minute hand in 1962**… knowing the hour, he claimed,', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(waG, -304, -52, 'left room for mercy. **Only decades later**… beneath **glowing**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(waG, -304, -20, '**digital departure boards**… **mourning a slower century**."', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const waLeft = G(waG); tr(waLeft, -166, 98);
  E('rect', { x: -158, y: -74, width: 316, height: 148, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, waLeft);
  T(waLeft, 0, -38, 'ANCHORING ANECDOTE', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(waLeft, 0, -4, 'Brass watch missing minute hand', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(waLeft, 0, 24, 'Sensory patina & human mercy', { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(waLeft, 0, 52, '(Private domestic specificity)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const waRight = G(waG); tr(waRight, 166, 98);
  E('rect', { x: -158, y: -74, width: 316, height: 148, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, waRight);
  T(waRight, 0, -38, 'TEMPORAL PIVOT & SCALE', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(waRight, 0, -4, '"Only decades later" juxtaposes', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(waRight, 0, 24, 'glowing digital departure boards', { size: 15, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(waRight, 0, 52, '(Meditation on modern speed)', { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 7. Paper 1 Non-Fiction Checklist ('p1nf')
  const p1G = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, p1G);
  T(p1G, 0, -162, 'PAPER 1 NON-FICTION STRATEGY CHECKLIST', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const p1Rows = [
    ['1. SUB-GENRE & OCCASION', 'Name exact form (essay/memoir/travelogue/speech) & implied audience in intro', '#38BDF8', -86],
    ['2. LOCATE THE VOLTA', 'Pinpoint the exact structural turn reframing earlier paragraphs', '#F06A8A', 2],
    ['3. BAN "MORE RELATABLE"', 'Never write "real = relatable" — prove HOW candour & intimacy are crafted!', '#56D69B', 90],
  ].map(([hd, bd, col, yy]) => {
    const rg = G(p1G); tr(rg, 0, yy);
    E('rect', { x: -326, y: -34, width: 652, height: 70, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -304, -6, hd, { size: 15.5, weight: 800, fill: col });
    T(rg, -304, 20, bd, { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB });
    return rg;
  });
  T(p1G, 0, 168, 'Interrogate the observer\'s gaze: who holds the pen & who gets quoted?', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('flood') - 0.05, { set: 'stage', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('genres') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('arc') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('salt') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('watch') - 0.05, { set: 'stage', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('p1nf') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(f4G, at('fourth') + 0.06, end('fourth') + 0.2, 780, 385);
  d.pop(flG, at('flood') + 0.06, end('flood') + 0.2, 780, 385);
  d.pop(gnG, at('genres') + 0.06, end('genres') + 0.2, 780, 385);
  d.pop(arcG, at('arc') + 0.06, end('arc') + 0.2, 780, 385);
  d.pop(saG, at('salt') + 0.06, end('salt') + 0.2, 780, 385);
  d.pop(waG, at('watch') + 0.06, end('watch') + 0.2, 780, 385);
  d.pop(p1G, at('p1nf') + 0.06, end('p1nf') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('fourth') && t <= end('fourth') + 0.3) {
      forms.forEach((fg, i) => op(fg, P(t, at('fourth') + 0.1 + i * 0.25, 0.3, pop)));
    }
    if (t >= at('flood') && t <= end('flood') + 0.3) {
      op(flLeft, P(t, mid('flood', 0.25), 0.35, pop));
      op(flRight, P(t, mid('flood', 0.62), 0.35, pop));
    }
    if (t >= at('genres') && t <= end('genres') + 0.3) {
      subTiles.forEach((tg, i) => op(tg, P(t, at('genres') + 0.15 + i * 0.42, 0.35, pop)));
    }
    if (t >= at('arc') && t <= end('arc') + 0.3) {
      const pLine = P(t, at('arc') + 0.15, Math.max(1.8, (end('arc') - at('arc')) * 0.8), ease);
      attr(arcCurve, 'stroke-dasharray', '1 1');
      attr(arcCurve, 'stroke-dashoffset', (1 - pLine).toFixed(3));
      const idx = Math.min(3, Math.floor(pLine * 4));
      const st = arcStops[idx];
      attr(arcGlow, 'cx', st.px); attr(arcGlow, 'cy', st.py);
      arcStops.forEach(({ bg }, i) => op(bg, P(t, at('arc') + 0.2 + i * 0.65, 0.35, pop)));
    }
    if (t >= at('salt') && t <= end('salt') + 0.3) {
      saSteps.forEach((cg, i) => op(cg, P(t, at('salt') + 0.25 + i * 0.65, 0.35, pop)));
    }
    if (t >= at('watch') && t <= end('watch') + 0.3) {
      op(waLeft, P(t, mid('watch', 0.25), 0.35, pop));
      op(waRight, P(t, mid('watch', 0.58), 0.35, pop));
    }
    if (t >= at('p1nf') && t <= end('p1nf') + 0.3) {
      p1Rows.forEach((rg, i) => op(rg, P(t, at('p1nf') + 0.15 + i * 0.4, 0.35, pop)));
    }
  };
});
