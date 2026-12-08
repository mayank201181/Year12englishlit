/* Scene 1: 2.1 Contexts of Production vs Reception.
   Showpiece: Animated Dual-Horizon Timeline (Production -> Fixed Literary Text -> Diachronic & Synchronic Reception),
   Hans Robert Jauss Horizon of Expectations gauge, Ibsen (1879/1880) & Shakespeare's The Tempest flips,
   verbatim 1848 merchant father's letter + 1906 imperial travelogue dual-horizon analysis, and P.R.I.S.M. hook. */
scene('horizons', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('folio'); d.who('voice'); d.who('claire'); d.who('motif');

  // 1. Showpiece: Dual-Horizon Timeline (persists across 'intro' and 'reception')
  const dualG = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, dualG);
  T(dualG, 0, -174, 'DUAL-HORIZON TIMELINE: PRODUCTION → TEXT → RECEPTION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Context of Production
  const prodB = G(dualG); tr(prodB, -236, -18);
  E('rect', { x: -102, y: -116, width: 204, height: 232, rx: 16, fill: 'rgba(240,106,138,0.14)', stroke: IBLIT.accent, 'stroke-width': 3 }, prodB);
  T(prodB, 0, -80, 'PRODUCTION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(prodB, 0, -44, '• Historical moment\n• Social & gender norms\n• Publishing & censorship\n• Original genre codes', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });
  T(prodB, 0, 88, 'Shapes creation', { size: 14, weight: 800, anchor: 'middle', fill: '#FDA4AF', font: FB });

  // Centre: Fixed Literary Text
  const textB = G(dualG); tr(textB, 0, -18);
  E('rect', { x: -96, y: -116, width: 192, height: 232, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: IBLIT.gold, 'stroke-width': 3.5 }, textB);
  T(textB, 0, -80, 'LITERARY TEXT', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(textB, 0, -52, 'Fixed Words · Live Tension', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(textB, 0, -16, 'Diction & idioms\nVoice & irony\nForm & silences', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });
  T(textB, 0, 88, 'Anchor every claim!', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Context of Reception (lights on 'reception')
  const recB = G(dualG); tr(recB, 236, -18);
  E('rect', { x: -102, y: -116, width: 204, height: 232, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: IBLIT.sky, 'stroke-width': 3 }, recB);
  T(recB, 0, -80, 'RECEPTION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(recB, 0, -44, '• **Diachronic:** across eras\n• **Synchronic:** across\n  cultures in one era\n• New staging & lenses', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB, lh: 26 });
  T(recB, 0, 88, 'Activates tensions', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const arrPT = arrow(dualG, -130, -18, -100, -18, { color: IBLIT.accent, width: 4.5, head: 12 });
  const arrTR = arrow(dualG, 100, -18, 130, -18, { color: IBLIT.sky, width: 4.5, head: 12 });

  // Bottom timeline bar
  E('line', { x1: -310, y1: 144, x2: 310, y2: 144, stroke: '#475569', 'stroke-width': 4, 'stroke-linecap': 'round' }, dualG);
  const pulseDot = E('circle', { cx: -310, cy: 144, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, dualG);
  T(dualG, -310, 178, 'Birth Era', { size: 15, weight: 700, anchor: 'start', fill: '#FDA4AF', font: FB });
  T(dualG, 0, 178, 'Fixed Craft on Page', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(dualG, 310, 178, 'Later & Global Readers', { size: 15, weight: 700, anchor: 'end', fill: '#7DD3FC', font: FB });

  // 2. Hans Robert Jauss: Horizon of Expectations ('jauss')
  const jaussG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, jaussG);
  T(jaussG, 0, -162, 'HANS ROBERT JAUSS: HORIZON OF EXPECTATIONS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(jaussG, 0, -126, 'Shared genre rules, aesthetic conventions & moral norms an audience brings', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Confirm vs Disrupt twin boxes
  E('rect', { x: -322, y: -88, width: 296, height: 158, rx: 16, fill: 'rgba(34,197,94,0.13)', stroke: '#56D69B', 'stroke-width': 3 }, jaussG);
  T(jaussG, -174, -48, 'CONFIRMS HORIZON', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(jaussG, -174, -10, 'Matches familiar genre &\nmoral assumptions →\nreassuring, conventional', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });

  E('rect', { x: 26, y: -88, width: 296, height: 158, rx: 16, fill: 'rgba(240,106,138,0.14)', stroke: IBLIT.accent, 'stroke-width': 3 }, jaussG);
  T(jaussG, 174, -48, 'DISRUPTS HORIZON', { size: 19, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(jaussG, 174, -10, 'Breaks expectations →\nshock, censorship,\nor fierce public debate!', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });

  // Animated horizon bar below
  E('rect', { x: -290, y: 108, width: 580, height: 22, rx: 11, fill: 'rgba(255,255,255,0.1)' }, jaussG);
  const jMarker = E('circle', { cx: -240, cy: 119, r: 15, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, jaussG);
  T(jaussG, 0, 170, 'As society\'s moral horizon shifts, the **same words** shift from scandalous to canonical!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Ibsen's A Doll's House (1879 / 1880) ('stage')
  const ibsenG = iblitCompare(d.fg,
    { title: '1879–1880 PRODUCTION', col: '#F06A8A',
      body: '• Henrik Ibsen\'s **A Doll\'s House** (example text)\n• Nora\'s exit outraged Europe\n• 1880 German tour: actress Hedwig Niemann-Raabe refused to walk out, forcing a reluctant **"German ending"**' },
    { title: 'MODERN RECEPTION', col: '#56D69B',
      body: '• Same final scene & slamming door\n• Modern audiences experience Nora\'s exit as a foundational statement of **personal autonomy**\n• Moral horizon flipped!' },
    { w: 730 });

  // 4. Shakespeare's The Tempest ('tempest')
  const tempG = iblitCompare(d.fg,
    { title: 'JACOBEAN PLAYGOERS (1611)', col: '#F5B731',
      body: '• Shakespeare\'s **The Tempest** (example text)\n• Encountered Caliban partly through 17th-c. discourses of **natural hierarchy** & New World wonder' },
    { title: 'POSTCOLONIAL RECEPTION', col: '#38BDF8',
      body: '• Late 20th-c. directors & critics foreground Caliban\'s **linguistic resistance** and **territorial dispossession**\n• Same text, shifted sympathies!' },
    { w: 730 });

  // 5. Verbatim 1848 Merchant Father's Letter ('letter' & 'tension')
  const letG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, letG);
  T(letG, 0, -176, 'UNSEEN 1848 MERCHANT LETTER (VERBATIM)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -146, width: 652, height: 186, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: IBLIT.accent, 'stroke-width': 2.5 }, letG);
  T(letG, -304, -108, '"A wise daughter knows that her hand secures not merely', { size: 18.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(letG, -304, -76, 'her own **hearth**, but the **credit of her father\'s ledger**;', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(letG, -304, -44, '**yield quietly** to Mr. Halstead\'s offer, and every respectable', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(letG, -304, -12, 'parlour in this port will praise your prudence."', { size: 18.5, weight: 700, fill: '#FFFFFF', font: FB });

  const letTags = [
    ['"hearth"', 'Domestic affection', '#FFE45C', -232, 184],
    ['"credit of her father\'s ledger"', 'Commercial accounting', '#5EEAD4', 0, 248],
    ['"yield quietly"', 'Coercive imperative', '#F06A8A', 232, 184],
  ].map(([q, note, col, cx, bw]) => {
    const tg = G(letG); tr(tg, cx, 100);
    E('rect', { x: -bw / 2, y: -40, width: bw, height: 80, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, tg);
    T(tg, 0, -10, q, { size: 13.5, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(tg, 0, 18, note, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return tg;
  });
  const letFoot = T(letG, 0, 184, '1848 duty vs 21st-c. coercion — **both tensions are wired inside the text!**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 6. Verbatim 1906 Imperial Travelogue ('travel' & 'prism')
  const trvG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.sky, 'stroke-width': 4 }, trvG);
  T(trvG, 0, -176, '1906 IMPERIAL TRAVELOGUE + P.R.I.S.M. HOOK', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -148, width: 652, height: 134, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: IBLIT.sky, 'stroke-width': 2.5 }, trvG);
  T(trvG, -304, -110, '"By dusk our railway had **stitched** the **unruly** valley to the', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(trvG, -304, -78, 'capital; the stationmaster saluted beneath the new clock-tower,', { size: 18.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(trvG, -304, -46, 'and even the river **seemed to learn punctuality**."', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });

  const trvL = G(trvG); tr(trvL, -166, 48);
  E('rect', { x: -158, y: -50, width: 316, height: 100, rx: 12, fill: 'rgba(245,183,49,0.12)', stroke: IBLIT.gold, 'stroke-width': 2.5 }, trvL);
  T(trvL, 0, -20, '1906 PRODUCTION', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trvL, 0, 8, '"stitched" & "unruly" cast rail\n& clock-time as civilising progress', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });

  const trvR = G(trvG); tr(trvR, 166, 48);
  E('rect', { x: -158, y: -50, width: 316, height: 100, rx: 12, fill: 'rgba(240,106,138,0.13)', stroke: IBLIT.accent, 'stroke-width': 2.5 }, trvR);
  T(trvR, 0, -20, 'POSTCOLONIAL RECEPTION', { size: 16, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(trvR, 0, 8, 'Hedging "seemed to learn" exposes\nimperial hubris & anxiety', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });

  const prismBar = G(trvG); tr(prismBar, 0, 152);
  E('rect', { x: -326, y: -36, width: 652, height: 72, rx: 12, fill: 'rgba(34,197,94,0.15)', stroke: '#56D69B', 'stroke-width': 2.5 }, prismBar);
  T(prismBar, 0, -6, '**P.R.I.S.M.** — **P**roduction · **R**eception · **I**nternal Anchor · **S**ilences · **M**ultiple Readings', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(prismBar, 0, 20, 'Pressure words to audit: duty · honour · civilised · proper · natural', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('reception') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('jauss') - 0.05, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('stage') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('tempest') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('letter') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'neutral' } } })
    .shot(at('tension') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('travel') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('prism') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'smug' } } });

  d.pop(dualG, at('intro') + 0.06, end('reception') + 0.2, 780, 385);
  d.pop(jaussG, at('jauss') + 0.06, end('jauss') + 0.2, 780, 385);
  d.pop(ibsenG, at('stage') + 0.06, end('stage') + 0.2, 780, 385);
  d.pop(tempG, at('tempest') + 0.06, end('tempest') + 0.2, 780, 385);
  d.pop(letG, at('letter') + 0.06, end('tension') + 0.2, 780, 385);
  d.pop(trvG, at('travel') + 0.06, end('prism') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('intro') && t <= end('reception') + 0.3) {
      op(prodB, P(t, at('intro') + 0.1, 0.4, pop));
      op(textB, P(t, mid('intro', 0.45), 0.4, pop));
      arrPT.set(P(t, mid('intro', 0.55), 0.4, easeOut));
      op(recB, P(t, at('reception') + 0.1, 0.4, pop));
      arrTR.set(P(t, at('reception') + 0.15, 0.4, easeOut));
      const pTime = P(t, at('intro') + 0.2, end('reception') - at('intro') - 0.6, ease);
      attr(pulseDot, 'cx', lerp(-310, 310, pTime));
    }
    if (t >= at('jauss') && t <= end('jauss') + 0.3) {
      const pJ = P(t, mid('jauss', 0.35), 1.4, ease);
      attr(jMarker, 'cx', lerp(-240, 240, pJ));
    }
    if (t >= at('letter') && t <= end('tension') + 0.3) {
      letTags.forEach((tg, i) => op(tg, P(t, at('tension') + 0.25 + i * 0.5, 0.35, pop)));
      op(letFoot, P(t, mid('tension', 0.65), 0.35, linear));
    }
    if (t >= at('travel') && t <= end('prism') + 0.3) {
      op(trvL, P(t, at('prism') + 0.1, 0.35, pop));
      op(trvR, P(t, mid('prism', 0.35), 0.35, pop));
      op(prismBar, P(t, mid('prism', 0.6), 0.35, pop));
    }
  };
});
