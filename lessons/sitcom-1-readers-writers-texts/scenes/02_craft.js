/* Scene 2: 1.2 Five high-leverage authorial craft levers.
   Covers 2-pass annotation + 5 craft levers, animated Denotation vs Connotation ripple diagram,
   Parataxis vs Hypotaxis rhythm bars, Figurative Imagery & sensory mutation (lantern -> fluorescent),
   Structural Juxtaposition & Omission (Hemingway Iceberg), and SHOWPIECE animated Close-Reading
   Magnifying Glass sweeping across the verbatim Silver Trophy / Surgeon's Invoice extract. */
scene('craft', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('motif'); d.who('dr_rao'); d.who('voice'); d.who('folio'); d.who('claire');

  // 1. Five-Lever Craft Rack ('overview')
  const ovG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, ovG);
  T(ovG, 0, -180, 'TWO-PASS ANNOTATION · FIVE CRAFT LEVERS', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ovG, 0, -148, 'Pass 1: Surface arc & central tension  ·  Pass 2: Interrogate these 5 levers', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const levers = [
    ['1. DICTION', 'Denotation, connotation, register & semantic fields', '#F06A8A', -94],
    ['2. SYNTAX', 'Parataxis, hypotaxis, inversion, fragments & pauses', '#F5B731', -30],
    ['3. IMAGERY', 'Metaphor, simile, metonymy, synecdoche & sensory shifts', '#A78BFA', 34],
    ['4. JUXTAPOSITION', 'Contrasting elements colliding side by side', '#38BDF8', 98],
    ['5. OMISSION', 'Silences, ellipses & unspoken subtext beneath the surface', '#56D69B', 162],
  ].map(([name, desc, col, yy]) => {
    const rg = G(ovG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -26, width: 652, height: 52, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -308, 6, name, { size: 16.5, weight: 800, fill: col });
    T(rg, -124, 6, desc, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });

  // 2. Showpiece 1: Animated Denotation vs Connotation Ripple Diagram ('diction')
  const dicG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, dicG);
  T(dicG, 0, -180, 'LEVER 1: DENOTATION vs CONNOTATION RIPPLES', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Concentric ripples on left-center
  const ripWrap = G(dicG); tr(ripWrap, -120, 20);
  const r3 = E('circle', { cx: 0, cy: 0, r: 166, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, ripWrap);
  const r2 = E('circle', { cx: 0, cy: 0, r: 118, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 3 }, ripWrap);
  const r1 = E('circle', { cx: 0, cy: 0, r: 66, fill: 'rgba(245,183,49,0.28)', stroke: '#F5B731', 'stroke-width': 3.5 }, ripWrap);
  T(ripWrap, 0, -8, 'DENOTATION', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ripWrap, 0, 14, 'Literal meaning', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ripWrap, 0, -86, 'CONNOTATION', { size: 15, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(ripWrap, 0, 96, 'Emotional & cultural charge', { size: 13, weight: 700, anchor: 'middle', fill: '#FCE7F3', font: FB });
  T(ripWrap, 0, -140, 'SEMANTIC FIELDS', { size: 14, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(ripWrap, 0, 146, 'Legal · Botanical · Liturgical', { size: 13, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  // Right callout cards
  E('rect', { x: 86, y: -124, width: 244, height: 122, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2.5 }, dicG);
  T(dicG, 208, -92, 'REGISTER SHIFT', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(dicG, 208, -62, '• Clinical / detached', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(dicG, 208, -36, '• Colloquial / intimate', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(dicG, 208, -10, '• Archaic / ceremonial', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  E('rect', { x: 86, y: 18, width: 244, height: 136, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, dicG);
  T(dicG, 208, 50, 'EXAMINER PAYOFF', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dicG, 208, 82, 'Cluster 3–4 words from', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dicG, 208, 106, 'one **semantic field** to', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(dicG, 208, 130, 'prove systemic craft!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Lever 2: Parataxis vs Hypotaxis ('syntax')
  const synG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, synG);
  T(synG, 0, -174, 'LEVER 2: SYNTAX & PACING ARCHITECTURE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Parataxis box
  E('rect', { x: -326, y: -138, width: 312, height: 248, rx: 16, fill: 'rgba(240,106,138,0.12)', stroke: '#F06A8A', 'stroke-width': 3 }, synG);
  T(synG, -170, -100, 'PARATAXIS', { size: 22, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(synG, -170, -72, 'Short, unsubordinated clauses', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCE7F3', font: FB });
  // Equal clipped rhythm blocks
  [-286, -196, -106].forEach((bx, idx) => {
    E('rect', { x: bx, y: -44, width: 76, height: 34, rx: 8, fill: '#F06A8A' }, synG);
    T(synG, bx + 38, -22, ['Clause', 'Clause', 'Clause'][idx], { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  });
  T(synG, -170, 26, 'Effects:', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(synG, -170, 54, '• Breathless urgency or shock', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(synG, -170, 82, '• Numbed restraint or ritual', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Hypotaxis box
  E('rect', { x: 14, y: -138, width: 312, height: 248, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, synG);
  T(synG, 170, -100, 'HYPOTAXIS', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(synG, 170, -72, 'Nested subordinate clauses', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  // Nested stepped blocks
  E('rect', { x: 46, y: -50, width: 248, height: 48, rx: 10, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 2 }, synG);
  E('rect', { x: 82, y: -38, width: 176, height: 26, rx: 7, fill: '#38BDF8' }, synG);
  T(synG, 170, -20, 'Subordinate inside main', { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(synG, 170, 26, 'Effects:', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(synG, 170, 54, '• Tangled memory or hesitation', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(synG, 170, 82, '• Obsessive self-justification', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(synG, 0, 158, 'Also watch: **inversion**, **fragments**, and **punctuation pauses** (dashes, colons)!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 4. Lever 3: Figurative Imagery & Sensory Mutation ('imagery')
  const imgG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, imgG);
  T(imgG, 0, -168, 'LEVER 3: FIGURATIVE IMAGERY & SENSORY MUTATION', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fChips = [
    ['Metaphor & Simile', 'Implicit vs explicit\ncomparison', '#F06A8A', -216],
    ['Metonymy', 'Close association\n(crown → monarchy)', '#F5B731', 0],
    ['Synecdoche', 'Part for the whole\n(hands → crew)', '#A78BFA', 216],
  ].map(([h, b, col, cx]) => {
    const cg = G(imgG); tr(cg, cx, -82);
    E('rect', { x: -102, y: -50, width: 204, height: 100, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, 0, -20, h, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 10, b, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 20 });
    return cg;
  });

  // Animated sensory mutation bar: Warm Lantern Glow -> Harsh Fluorescent Glare
  E('rect', { x: -322, y: 0, width: 644, height: 174, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#C4B5FD', 'stroke-width': 2.5 }, imgG);
  T(imgG, 0, 34, 'TRACK HOW AN IMAGE MUTATES ACROSS AN EXTRACT:', { size: 17.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  const warmOrb = E('circle', { cx: -190, cy: 102, r: 44, fill: glow('#F5B731', '#FFF7C2') }, imgG);
  T(imgG, -190, 158, 'Warm lantern glow', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const mutArr = arrow(imgG, -120, 102, 118, 102, { color: '#FFFFFF', width: 5, head: 15 });
  T(imgG, 0, 86, 'MUTATION', { size: 16, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  const coldBar = E('rect', { x: 140, y: 80, width: 136, height: 42, rx: 8, fill: '#E0F2FE', stroke: '#38BDF8', 'stroke-width': 4 }, imgG);
  T(imgG, 208, 158, 'Harsh fluorescent glare', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // 5. Levers 4 & 5: Juxtaposition & Omission ('juxta')
  const juxG = iblitCompare(d.fg,
    { title: '4. STRUCTURAL JUXTAPOSITION', col: '#38BDF8',
      body: '• Meaning sparks in the **collision** of neighbouring opposites\n• E.g. lavish wedding banquet beside an **eviction notice**\n• E.g. tender memory cut by a bureaucratic checklist' },
    { title: '5. OMISSION & SILENCE', col: '#56D69B',
      body: '• What a text **refuses to name** carries heavy weight\n• Ellipses, abrupt shifts, unnamed grief\n• Hemingway\'s **Iceberg** subtext beneath plain dialogue' },
    { w: 720 });

  // 6. Showpiece 2: Close-Reading Magnifying Glass on Silver Trophy Extract ('trophy')
  const trpG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, trpG);
  T(trpG, 0, -180, 'CLOSE-READING LENS: UNSEEN PROSE EXTRACT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Paper extract block
  E('rect', { x: -326, y: -146, width: 652, height: 204, rx: 14, fill: '#FDF8F2', stroke: '#D6C5B3', 'stroke-width': 3 }, trpG);
  // Highlight strips behind key phrases (animated)
  const hl1 = E('rect', { x: -18, y: -118, width: 136, height: 30, rx: 6, fill: 'rgba(245,183,49,0.45)' }, trpG);
  const hl2 = E('rect', { x: -176, y: -76, width: 226, height: 30, rx: 6, fill: 'rgba(240,106,138,0.42)' }, trpG);
  const hl3 = E('rect', { x: 96, y: -76, width: 64, height: 30, rx: 6, fill: 'rgba(167,139,250,0.42)' }, trpG);
  const hl4 = E('rect', { x: -72, y: 8, width: 208, height: 30, rx: 6, fill: 'rgba(20,184,166,0.38)' }, trpG);

  T(trpG, -304, -96, '"Every Sunday he polished the **silver trophy** until his', { size: 19.5, weight: 700, fill: '#1E293B', boldFill: '#92400E', font: FB });
  T(trpG, -304, -54, 'own forehead **warped across its bowl**. He **never** opened', { size: 19.5, weight: 700, fill: '#1E293B', boldFill: '#9F1239', font: FB });
  T(trpG, -304, -12, 'the drawer beneath it, where the **surgeon\'s final invoice**', { size: 19.5, weight: 700, fill: '#1E293B', boldFill: '#0F766E', font: FB });
  T(trpG, -304, 30, 'lay folded into a neat, **yellowing triangle**."', { size: 19.5, weight: 700, fill: '#1E293B', boldFill: '#0F766E', font: FB });

  // Animated Magnifying Glass
  const lens = G(trpG);
  E('line', { x1: 30, y1: 30, x2: 64, y2: 64, stroke: '#92400E', 'stroke-width': 11, 'stroke-linecap': 'round' }, lens);
  E('circle', { cx: 0, cy: 0, r: 44, fill: 'rgba(255,255,255,0.22)', stroke: '#F5B731', 'stroke-width': 6 }, lens);
  E('path', { d: 'M-22,-18 Q-6,-32 14,-22', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.75 }, lens);

  // Legend badges below paper
  const lBadges = [
    ['Spatial Juxtaposition', 'Trophy above · Invoice below', '#F5B731', -216],
    ['Distortion Imagery', '"warped across its bowl"', '#F06A8A', 0],
    ['Symbolic Omission', '"never" · concealed decline', '#14B8A6', 216],
  ].map(([h, sub, col, cx]) => {
    const bg = G(trpG); tr(bg, cx, 134);
    E('rect', { x: -102, y: -44, width: 204, height: 88, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, bg);
    T(bg, 0, -10, h, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, 18, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return bg;
  });

  // 7. Band 2 -> Band 5 Upgrade Comparison ('upgrade')
  const upgG = iblitCompare(d.fg,
    { title: '✗  BAND 2 DRAFT', col: '#FF6B6B',
      body: '"The writer uses imagery to show that the man cleans his trophy every Sunday and avoids looking at his medical bill, which makes the reader feel sad."' },
    { title: '✓  BAND 5 CLOSE READING', col: '#56D69B',
      body: 'Stark **spatial juxtaposition** contrasts the **"silver trophy"** above with the **"yellowing"** invoice beneath — while **"warped across its bowl"** implies clinging to past glory distorts identity.' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('diction') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('syntax') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('imagery') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('juxta') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('trophy') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('upgrade') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(ovG, at('overview') + 0.06, end('overview') + 0.2, 780, 385);
  d.pop(dicG, at('diction') + 0.06, end('diction') + 0.2, 780, 385);
  d.pop(synG, at('syntax') + 0.06, end('syntax') + 0.2, 780, 385);
  d.pop(imgG, at('imagery') + 0.06, end('imagery') + 0.2, 785, 380);
  d.pop(juxG, at('juxta') + 0.06, end('juxta') + 0.2, 785, 380);
  d.pop(trpG, at('trophy') + 0.06, end('trophy') + 0.2, 780, 385);
  d.pop(upgG, at('upgrade') + 0.06, end('upgrade') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('overview') && t <= end('overview') + 0.3) {
      levers.forEach((rg, i) => op(rg, P(t, at('overview') + 0.25 + i * 0.4, 0.35, pop)));
    }
    if (t >= at('diction') && t <= end('diction') + 0.3) {
      const p1 = P(t, at('diction') + 0.2, 0.5, pop);
      const p2 = P(t, at('diction') + 0.9, 0.55, pop);
      const p3 = P(t, at('diction') + 1.8, 0.6, pop);
      const pulse = 1 + 0.03 * wave(t, 1.8);
      attr(r1, 'r', 66 * clamp(p1));
      attr(r2, 'r', 118 * clamp(p2) * pulse);
      attr(r3, 'r', 166 * clamp(p3) * pulse);
    }
    if (t >= at('imagery') && t <= end('imagery') + 0.3) {
      fChips.forEach((cg, i) => op(cg, P(t, at('imagery') + 0.2 + i * 0.5, 0.35, pop)));
      mutArr.set(P(t, mid('imagery', 0.45), 0.7, easeOut));
      op(coldBar, 0.3 + 0.7 * P(t, mid('imagery', 0.58), 0.4, linear));
      tr(warmOrb, 0, 0, 0.92 + 0.08 * wave(t, 1.4));
    }
    if (t >= at('trophy') && t <= end('trophy') + 0.3) {
      const f = clamp((t - at('trophy')) / Math.max(0.1, end('trophy') - at('trophy')));
      // Sweep magnifying glass across key phrases
      let lx, ly;
      if (f < 0.33) { const q = f / 0.33; lx = lerp(-180, 42, ease(q)); ly = lerp(-102, -102, q); }
      else if (f < 0.66) { const q = (f - 0.33) / 0.33; lx = lerp(42, -110, ease(q)); ly = lerp(-102, -62, ease(q)); }
      else { const q = (f - 0.66) / 0.34; lx = lerp(-110, 40, ease(q)); ly = lerp(-62, 18, ease(q)); }
      tr(lens, lx, ly);
      op(hl1, P(t, at('trophy') + 0.5, 0.35, linear));
      op(hl2, P(t, mid('trophy', 0.35), 0.35, linear));
      op(hl3, P(t, mid('trophy', 0.52), 0.35, linear));
      op(hl4, P(t, mid('trophy', 0.68), 0.35, linear));
      lBadges.forEach((bg, i) => op(bg, P(t, at('trophy') + 0.7 + i * 1.1, 0.4, pop)));
    }
  };
});
