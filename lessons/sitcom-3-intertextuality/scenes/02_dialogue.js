/* Scene 2: 3.2 Intertextual Dialogue & Allusion.
   Covers Julia Kristeva (1966) & Mikhail Bakhtin's dialogism via an animated Web of Texts /
   Intertextual Echoes Network Diagram, Explicit (Local) vs Structural Allusion (Text X Lot's
   wife/Orpheus vs Text Y / Joyce Ulysses & Eliot Waste Land), Icarus verbatim verse with
   N-T-E (Name -> Transform -> Effect) & Elevation/Deflation/Resistance, Motif vs Archetype. */
scene('dialogue', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('voice'); d.who('dr_rao'); d.who('claire'); d.who('folio'); d.who('motif');

  // 1. SHOWPIECE 1: Animated Web of Texts / Intertextual Echoes Network Diagram ('kristeva')
  const webG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, webG);
  T(webG, 0, -182, 'WEB OF TEXTS · INTERTEXTUAL DIALOGUE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(webG, 0, -152, 'Julia Kristeva (1966) + Mikhail Bakhtin (dialogism) · "mosaic of quotations"', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const nodes = [
    ['EXPLICIT ALLUSION', 'Targeted line echo', '#F06A8A', -220, -68],
    ['STRUCTURAL ALLUSION', 'Whole-text blueprint', '#38BDF8', 220, -68],
    ['MOTIF & ARCHETYPE', 'Mutating images & myths', '#22C55E', -220, 88],
    ['PARODY vs PASTICHE', 'Critique vs tribute', '#F5B731', 220, 88],
    ['WRITING BACK', 'Re-centring silenced voices', '#A78BFA', 0, 154],
  ];
  // Connecting rays drawn beneath hub
  const wLines = nodes.map(([, , col, nx, ny]) => {
    const ln = E('line', { x1: 0, y1: 12, x2: nx, y2: ny, stroke: col, 'stroke-width': 3, 'stroke-dasharray': '8 6', opacity: 0.85 }, webG);
    return ln;
  });
  // Central hub
  const hubG = G(webG); tr(hubG, 0, 12);
  E('circle', { r: 78, fill: glow('#F06A8A'), opacity: 0.35 }, hubG);
  E('rect', { x: -96, y: -42, width: 192, height: 84, rx: 16, fill: '#BE123C', stroke: '#FFE45C', 'stroke-width': 3.5 }, hubG);
  T(hubG, 0, -6, 'INTERTEXTUAL', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hubG, 0, 20, 'DIALOGUE', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Outer node boxes
  const wNodes = nodes.map(([head, sub, col, nx, ny]) => {
    const ng = G(webG); tr(ng, nx, ny);
    const bw = ny > 140 ? 256 : 210, bh = ny > 140 ? 64 : 74;
    E('rect', { x: -bw / 2, y: -bh / 2, width: bw, height: bh, rx: 12, fill: 'rgba(15,23,42,0.96)', stroke: col, 'stroke-width': 2.8 }, ng);
    T(ng, 0, -6, head, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 18, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return ng;
  });

  // 2. Explicit vs Structural Allusion ('scales')
  const scG = iblitCompare(d.fg,
    { title: 'EXPLICIT (LOCAL) ALLUSION', col: '#F06A8A',
      body: '• Brief reference in **one line** or image\n• E.g. "our small Eden", "Icarus"\n• Compresses huge moral & mythic freight into a few words!' },
    { title: 'STRUCTURAL ALLUSION', col: '#38BDF8',
      body: '• Entire **plot arc** or **cast** mirrors an earlier work\n• Operates across chapters even without naming the source!' },
    { w: 720 });

  // 3. Discovery Text X vs Text Y ('xy')
  const xyG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, xyG);
  T(xyG, 0, -170, 'TWO SCALES OF ALLUSION IN ACTION', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -140, width: 648, height: 148, rx: 14, fill: 'rgba(240,106,138,0.12)', stroke: '#F06A8A', 'stroke-width': 2.5 }, xyG);
  T(xyG, -302, -110, 'TEXT X · EXPLICIT / LOCAL ALLUSION (VERBATIM)', { size: 15.5, weight: 800, fill: '#F06A8A' });
  T(xyG, -302, -78, '"\'Do not look back,\' his sister whispered… and felt', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });
  T(xyG, -302, -48, 'the **salt stiffen on his cheeks**."', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(xyG, -302, -14, '→ Echoes biblical Lot\'s wife (pillar of salt) & mythic Orpheus!', { size: 15.5, weight: 700, fill: '#FCA5A5', font: FB });

  const tyBox = G(xyG);
  E('rect', { x: -324, y: 26, width: 648, height: 152, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, tyBox);
  T(tyBox, -302, 56, 'TEXT Y · STRUCTURAL ALLUSION (WHOLE-TEXT BLUEPRINT)', { size: 15.5, weight: 800, fill: '#38BDF8' });
  T(tyBox, -302, 88, '10 chapters · 10 years · 10 bureaucratic border zones ·', { size: 17.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(tyBox, -302, 118, 'estranged spouse unpicking a **tapestry of maps** each night', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(tyBox, -302, 152, '→ Silently mirrors Homer\'s The Odyssey [Example text]!', { size: 15.5, weight: 700, fill: '#7DD3FC', font: FB });

  // 4. Classic Structural Allusion Blueprints ('structural')
  const stG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.sky, 'stroke-width': 4 }, stG);
  T(stG, 0, -162, 'FAMOUS STRUCTURAL ALLUSIONS (EXAMPLE TEXTS)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stItems = [
    ['JOYCE', 'James Joyce\'s **Ulysses** maps one ordinary', 'Dublin day onto Homer\'s **The Odyssey**', '#38BDF8'],
    ['ELIOT', 'T. S. Eliot\'s **The Waste Land** braids Grail', 'legend, classical myth & Jacobean drama', '#A78BFA'],
    ['EFFECT', '**Double vision**: reader holds precursor & new', 'text simultaneously — meaning sparks in the gap!', '#56D69B'],
  ].map(([tag, l1, l2, col], i) => {
    const r = G(stG); tr(r, 0, -82 + i * 108);
    E('rect', { x: -326, y: -42, width: 652, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -312, y: -24, width: 120, height: 48, rx: 10, fill: col }, r);
    T(r, -252, 7, tag, { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -172, -8, l1, { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(r, -172, 20, l2, { size: 16.5, weight: 700, fill: '#CBD5E1', boldFill: '#5EEAD4', font: FB });
    return r;
  });
  stG.step = n => stItems.forEach((r, i) => op(r, clamp(n - i)));
  stG.step(stItems.length);

  // 5. SHOWPIECE 2: Icarus corporate poem ('icarus')
  const icG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, icG);
  T(icG, 0, -174, 'WORKED EXAMPLE · IRONIC MYTHIC ALLUSION (N-T-E)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -144, width: 648, height: 186, rx: 14, fill: 'rgba(245,183,49,0.1)', stroke: IBLIT.gold, 'stroke-width': 2.5 }, icG);
  T(icG, -300, -106, '"**Wax-neat** his collar, **waxed his borrowed wings** —', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(icG, -300, -70, 'He rides the **glass lift** forty storeys high,', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(icG, -300, -34, 'And signs off **forecasts** bright enough to **blind**,', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(icG, -300, 2, 'While **silent ledgers drizzle down the sky**."', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });

  const icTags = [
    ['N · NAME', 'Icarus (hubris)', '#FFE45C', -216],
    ['T · TRANSFORM', 'Glass lift & ledgers', '#38BDF8', 0],
    ['E · EFFECT', 'Deflates office ego!', '#56D69B', 216],
  ].map(([h, n, col, cx]) => {
    const tg = G(icG); tr(tg, cx, 126);
    E('rect', { x: -98, y: -42, width: 196, height: 84, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, tg);
    T(tg, 0, -10, h, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 18, n, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return tg;
  });

  // 6. N-T-E & Three Allusion Modes ('nte')
  const nteG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, nteG);
  T(nteG, 0, -168, 'THREE-STEP ALLUSION ENGINE: N-T-E', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const nRows = [
    ['1. NAME', 'Icarus ("waxed", "borrowed wings") — never stop here!', '#F06A8A', -102],
    ['2. TRANSFORM', '"glass lift", "forecasts", "ledgers" shrink hubris to finance', '#38BDF8', -24],
    ['3. EFFECT', 'Exposes slick corporate jargon masking age-old arrogance', '#56D69B', 54],
  ].map(([tag, desc, col, yy]) => {
    const rg = G(nteG); tr(rg, 0, yy);
    E('rect', { x: -324, y: -30, width: 648, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('rect', { x: -310, y: -20, width: 146, height: 40, rx: 9, fill: col }, rg);
    T(rg, -237, 7, tag, { size: 15.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -148, 7, desc, { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
    return rg;
  });

  const mPills = [
    ['ELEVATION (magnifies)', '#22C55E', -216],
    ['DEFLATION (ironises)', '#F5B731', 0],
    ['RESISTANCE (critiques)', '#F06A8A', 216],
  ].map(([txt, col, cx]) => {
    const ch = chip(nteG, txt, { size: 15, fill: 'rgba(255,255,255,0.08)', stroke: col, sw: 2.2, color: '#FFFFFF' });
    tr(ch, cx, 146);
    return ch;
  });

  // 7. Motif vs Archetype ('motifarch')
  const maG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, maG);
  T(maG, 0, -168, 'MOTIF VS ARCHETYPE · TRACK EVOLUTION!', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Motif
  E('rect', { x: -326, y: -134, width: 310, height: 248, rx: 15, fill: 'rgba(20,184,166,0.12)', stroke: IBLIT.teal, 'stroke-width': 3 }, maG);
  T(maG, -171, -98, 'MOTIF (CONCRETE)', { size: 19, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(maG, -171, -64, 'Recurring image, object, sound\nor colour inside/across works:', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });
  T(maG, -171, -6, 'mirrors · thresholds · water · keys', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Animated mutation bar
  E('rect', { x: -306, y: 20, width: 270, height: 74, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: '#38BDF8', 'stroke-width': 2 }, maG);
  T(maG, -171, 48, 'Water mutates across plot:', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(maG, -171, 76, 'Cleansing  →  Suffocating flood', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Right: Archetype
  E('rect', { x: 16, y: -134, width: 310, height: 248, rx: 15, fill: 'rgba(167,139,250,0.12)', stroke: IBLIT.violet, 'stroke-width': 3 }, maG);
  T(maG, 171, -98, 'ARCHETYPE (UNIVERSAL)', { size: 19, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(maG, 171, -64, 'Cross-cultural character role,\nsituation, or mythic plot:', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });
  T(maG, 171, -4, '• The trickster\n• Reluctant wanderer\n• Descent to the underworld\n• Wise outcast', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });

  T(maG, 0, 160, 'Never just say "Water is a motif" — trace HOW it mutates across the arc!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('scales') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('xy') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('structural') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('icarus') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('nte') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('motifarch') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(webG, at('kristeva') + 0.06, end('kristeva') + 0.2, 780, 385);
  d.pop(scG, at('scales') + 0.06, end('scales') + 0.2, 780, 385);
  d.pop(xyG, at('xy') + 0.06, end('xy') + 0.2, 785, 380);
  d.pop(stG, at('structural') + 0.06, end('structural') + 0.2, 780, 385);
  d.pop(icG, at('icarus') + 0.06, end('icarus') + 0.2, 780, 385);
  d.pop(nteG, at('nte') + 0.06, end('nte') + 0.2, 780, 385);
  d.pop(maG, at('motifarch') + 0.06, end('motifarch') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('kristeva') && t <= end('kristeva') + 0.3) {
      const pulse = 1 + 0.03 * Math.sin(t * 4);
      tr(hubG, 0, 12, pulse);
      wNodes.forEach((ng, i) => {
        const p = P(t, at('kristeva') + 0.35 + i * 0.42, 0.4, pop);
        op(ng, p);
        op(wLines[i], p * 0.85);
      });
    }
    if (t >= at('xy') && t <= end('xy') + 0.3) {
      op(tyBox, P(t, mid('xy', 0.5), 0.4, pop));
    }
    if (t >= at('structural') && t <= end('structural') + 0.3) {
      stG.step(1 + 2.5 * P(t, at('structural') + 0.35, end('structural') - at('structural') - 0.8, linear));
    }
    if (t >= at('icarus') && t <= end('icarus') + 0.3) {
      icTags.forEach((tg, i) => op(tg, P(t, mid('icarus', 0.38) + i * 0.45, 0.35, pop)));
    }
    if (t >= at('nte') && t <= end('nte') + 0.3) {
      nRows.forEach((rg, i) => op(rg, P(t, at('nte') + 0.2 + i * 0.5, 0.4, pop)));
      mPills.forEach((ch, i) => op(ch, P(t, mid('nte', 0.65) + i * 0.3, 0.3, pop)));
    }
  };
});
