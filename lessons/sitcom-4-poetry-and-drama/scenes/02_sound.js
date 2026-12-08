/* Scene 2: 4.2 Imagery, soundscapes & lyrical persona.
   Covers context-dependent Sibilance Lab (Snow vs Steel), Precision Figurative Craft
   (Conceit, Metonymy, Synecdoche, Synesthesia, Semantic Fields), Animated Acoustic Console
   (Plosives, Fricatives, Liquids/Nasals, Assonance, Consonance, Half-rhyme), Poet ≠ Speaker,
   unseen extract "Night Shift at the Glassworks" (Semantic Field Collision + Plosives), and C-M-T. */
scene('sound', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('voice'); d.who('motif'); d.who('dr_rao'); d.who('claire');

  // 1. Context-Dependent Sibilance Lab ('sibilance')
  const sibG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, sibG);
  T(sibG, 0, -180, 'SIBILANCE (/s, z, ʃ, ʒ/) HAS ZERO FIXED MEANING!', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Line 1: Snow
  E('rect', { x: -326, y: -148, width: 652, height: 118, rx: 14, fill: 'rgba(56,189,248,0.13)', stroke: '#38BDF8', 'stroke-width': 2.5 }, sibG);
  T(sibG, -304, -118, 'LINE 1 · HUSHED SANCTUARY (SOFT DICTION + LONG VOWELS)', { size: 15.5, weight: 800, fill: '#7DD3FC' });
  T(sibG, -304, -82, '"**Soft snow settles silently** across the **sleeping sill**."', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(sibG, -304, -50, 'Effect: calm, hushed intimacy — NOT sinister!', { size: 15.5, weight: 700, fill: '#BAE6FD', font: FB });

  // Line 2: Steel
  E('rect', { x: -326, y: -14, width: 652, height: 118, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 2.5 }, sibG);
  T(sibG, -304, 16, 'LINE 2 · SURGICAL VIOLENCE (SHARP DICTION + CLIPPED VOWELS)', { size: 15.5, weight: 800, fill: '#FDA4AF' });
  T(sibG, -304, 52, '"**Slick steel slices swiftly** through the **scorched silk**."', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(sibG, -304, 84, 'Effect: cutting malice — driven by diction + tone!', { size: 15.5, weight: 700, fill: '#FECDD3', font: FB });

  // Red strike cliché bar
  E('rect', { x: -326, y: 122, width: 652, height: 76, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2 }, sibG);
  T(sibG, -296, 168, '✗  "Sibilance always creates a sinister snake-like mood"', { size: 18, weight: 800, fill: '#FCA5A5', font: FB });
  const sibStrike = strike(sibG, -304, 162, 260, '#EF4444');

  // 2. Precision Figurative Craft ('figurative')
  const figG = iblitSteps(d.fg, 'PRECISION FIGURATIVE CRAFT (BEYOND "METAPHOR")', [
    ['CONCEIT', 'Sustained analogy — Donne\'s compasses [Ex.]'],
    ['METONYMY', 'Emblem: **"the Crown"** (royalty), **"the bench"**'],
    ['SYNECDOCHE', 'Part ↔ whole: **"weary hands"**, **"all sails"**'],
    ['SYNESTHESIA', 'Fused senses: **"bitter gold"**, **"brassy smell"**'],
    ['SEMANTIC', 'Competing lexical fields (craft vs audit)'],
  ], { w: 720, stroke: IBLIT.gold });

  // 3. Animated Acoustic Soundscape Console ('acoustics')
  const acG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.sky, 'stroke-width': 4 }, acG);
  T(acG, 0, -184, 'ACOUSTIC SOUNDSCAPE CONSOLE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const acRows = [
    ['PLOSIVES', '/p,b,t,d,k,g/ · explosive impact & force', '#F06A8A', -126, 0.92],
    ['FRIC. / LIQ.', '/f,v,θ/ friction · /l,r,m,n/ smooth glide', '#A78BFA', -54, 0.65],
    ['ASSONANCE', 'Internal vowels (cold / stone / alone)', '#38BDF8', 18, 0.78],
    ['CONSONANCE', 'Consonant echo (dark / clock / break)', '#14B8A6', 90, 0.74],
    ['HALF-RHYME', 'warm/worm, blade/blood (Owen) · unease', '#F5B731', 162, 0.95],
  ].map(([tag, desc, col, yy, amp], idx) => {
    const rg = G(acG); tr(rg, 0, yy);
    E('rect', { x: -328, y: -28, width: 656, height: 58, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2 }, rg);
    E('rect', { x: -316, y: -18, width: 138, height: 38, rx: 8, fill: col }, rg);
    T(rg, -247, 7, tag, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -162, 6, desc, { size: 14.5, weight: 700, fill: '#F8FAFC', font: FB });
    // Mini animated meter on far right
    E('rect', { x: 248, y: -10, width: 64, height: 20, rx: 10, fill: 'rgba(255,255,255,0.12)' }, rg);
    const fill = E('rect', { x: 248, y: -10, width: 10, height: 20, rx: 10, fill: col }, rg);
    return { rg, fill, amp, idx };
  });

  // 4. Lyrical Persona: Biographical Poet ≠ Speaker ('persona')
  const perG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.rose, 'stroke-width': 4 }, perG);
  T(perG, 0, -162, 'LYRICAL PERSONA FILTER (AVOID BIOGRAPHICAL FALLACY)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -116, width: 256, height: 156, rx: 16, fill: 'rgba(148,163,184,0.14)', stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '7 4' }, perG);
  T(perG, -198, -74, 'BIOGRAPHICAL POET', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(perG, -198, -42, 'Historical craftsperson', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(perG, -198, -14, 'outside the text', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(perG, -198, 18, '→ Credit FORM & CRAFT', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const neq = T(perG, 0, -24, '≠', { size: 58, weight: 800, anchor: 'middle', fill: '#F06A8A' });

  E('rect', { x: 70, y: -116, width: 256, height: 156, rx: 16, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 3 }, perG);
  T(perG, 198, -74, 'SPEAKER / PERSONA', { size: 18, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(perG, 198, -42, 'Constructed fictional voice', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(perG, 198, -14, 'inside the poem', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(perG, 198, 18, '→ Credit BIAS & TONE', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -326, y: 74, width: 652, height: 100, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, perG);
  T(perG, 0, 110, 'BAND 5 PHRASING MODEL', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(perG, 0, 144, '"The **poet** equips the **speaker** with legalistic diction to expose self-deception."', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 5. Worked Example: Night Shift at the Glassworks ('glass1')
  const g1G = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, g1G);
  T(g1G, 0, -176, 'UNSEEN EXTRACT · "NIGHT SHIFT AT THE GLASSWORKS"', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -146, width: 652, height: 184, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: '#F5B731', 'stroke-width': 2.5 }, g1G);
  T(g1G, -304, -110, '"At three a.m. the furnace coughs its **sour gold**,', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(g1G, -304, -76, 'And **twenty pairs of gloved hands** feed the glare;', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(g1G, -304, -42, '… Only in the ledger where **our hours** wear', { size: 18, weight: 700, fill: '#E2E8F0', boldFill: '#38BDF8', font: FB });
  T(g1G, -304, -8, 'Thin as blown crystal. Every **breath tastes tin**.', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(g1G, -304, 24, '… A pale supervisor checking **each bent back**."', { size: 18, weight: 700, fill: '#E2E8F0', boldFill: '#F06A8A', font: FB });

  const g1Tags = [
    ['COLLECTIVE PERSONA', '"our hours" — lived\nindustrial interiority', '#38BDF8', -216],
    ['SYNECDOCHE', '"gloved hands" / "bent back"\nworkers → labour-parts', '#F06A8A', 0],
    ['SYNESTHESIA', '"sour gold" / "tastes tin"\nheat invades the body', '#FFE45C', 216],
  ].map(([hd, bd, col, cx]) => {
    const tg = G(g1G); tr(tg, cx, 128);
    E('rect', { x: -102, y: -58, width: 204, height: 116, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, tg);
    T(tg, 0, -26, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 6, bd, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
    return tg;
  });

  // 6. SHOWPIECE: Semantic Field Collision & Plosive Pulse ('glass2')
  const g2G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, g2G);
  T(g2G, 0, -180, 'COMPETING SEMANTIC FIELDS + ACOUSTIC FRICTION', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sfL = G(g2G); tr(sfL, -184, -76);
  E('rect', { x: -140, y: -74, width: 280, height: 148, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 3 }, sfL);
  T(sfL, 0, -40, 'LUMINOUS CRAFT', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sfL, 0, -6, '"gold" · "molten light"', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sfL, 0, 24, '"blown crystal"', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sfL, 0, 54, '(human artistry & beauty)', { size: 13.5, weight: 600, anchor: 'middle', fill: '#FDE68A', font: FB });

  const clashBolt = bolt(g2G, 0.55, '#F06A8A'); tr(clashBolt, 0, -76);

  const sfR = G(g2G); tr(sfR, 184, -76);
  E('rect', { x: -140, y: -74, width: 280, height: 148, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, sfR);
  T(sfR, 0, -40, 'BUREAUCRATIC AUDIT', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(sfR, 0, -6, '"ledger" · "neat shifts"', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sfR, 0, 24, '"supervisor"', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sfR, 0, 54, '(vitality → audited profit)', { size: 13.5, weight: 600, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Plosive percussion bar + half-rhyme box
  E('rect', { x: -326, y: 24, width: 652, height: 82, rx: 14, fill: 'rgba(240,106,138,0.15)', stroke: '#F06A8A', 'stroke-width': 2.5 }, g2G);
  T(g2G, -304, 58, 'HARSH PLOSIVES (/k/): **"clock-hands click and crack"**', { size: 18, weight: 800, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(g2G, -304, 88, 'Mechanical timekeeping slices human endurance', { size: 15.5, weight: 700, fill: '#FECDD3', font: FB });
  const spikes = [0, 1, 2, 3, 4].map(i => E('rect', { x: 222 + i * 18, y: 42, width: 10, height: 42, rx: 4, fill: '#F06A8A' }, g2G));

  E('rect', { x: -326, y: 122, width: 652, height: 74, rx: 14, fill: 'rgba(167,139,250,0.15)', stroke: '#A78BFA', 'stroke-width': 2.5 }, g2G);
  T(g2G, 0, 154, 'DISSONANT HALF-RHYME: **"tin / on"** (vs full "crack / back")', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#C4B5FD', font: FB });
  T(g2G, 0, 180, 'Frustrates harmonic chime — refuses romanticised comfort!', { size: 15, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });

  // 7. C-M-T Anti-Technique-Spotting Engine ('cmt')
  const cmtG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, cmtG);
  T(cmtG, 0, -162, 'ANTI-TECHNIQUE-SPOTTING ENGINE: C-M-T', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cmtCols = [
    ['1. CHOICE', 'Precise device +\n2–6 word\nmicro-quote', '#F06A8A', -222],
    ['2. MECHANISM', 'How sound, form\nor imagery acts\non ear / mind', '#F5B731', 0],
    ['3. TENSION', 'How it deepens\nirony, attitude &\ncentral conflict', '#56D69B', 222],
  ];
  const cmtBoxes = cmtCols.map(([hd, bd, col, cx]) => {
    const bg = G(cmtG); tr(bg, cx, -24);
    E('rect', { x: -94, y: -92, width: 188, height: 184, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, bg);
    T(bg, 0, -56, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, -10, bd, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });
    return bg;
  });
  const cmtArrs = [-111, 111].map(ax => arrow(cmtG, ax - 14, -24, ax + 14, -24, { color: '#FFE45C', width: 4.5, head: 12 }));

  E('rect', { x: -322, y: 96, width: 644, height: 82, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, cmtG);
  T(cmtG, 0, 128, 'BAND 5 CRITERION B RULE', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cmtG, 0, 158, 'Replaces hollow filler like "creates an effect" or "draws the reader in"!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('figurative') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('acoustics') - 0.05, { set: 'stage', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('persona') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('glass1') - 0.05, { set: 'stage', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('glass2') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('cmt') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(sibG, at('sibilance') + 0.06, end('sibilance') + 0.2, 780, 385);
  d.pop(figG, at('figurative') + 0.06, end('figurative') + 0.2, 780, 385);
  d.pop(acG, at('acoustics') + 0.06, end('acoustics') + 0.2, 780, 385);
  d.pop(perG, at('persona') + 0.06, end('persona') + 0.2, 780, 380);
  d.pop(g1G, at('glass1') + 0.06, end('glass1') + 0.2, 780, 385);
  d.pop(g2G, at('glass2') + 0.06, end('glass2') + 0.2, 780, 385);
  d.pop(cmtG, at('cmt') + 0.06, end('cmt') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('sibilance') && t <= end('sibilance') + 0.3) {
      sibStrike.set(P(t, mid('sibilance', 0.65), 0.45, easeOut));
    }
    if (t >= at('figurative') && t <= end('figurative') + 0.3) {
      figG.step(1 + 4.5 * P(t, at('figurative') + 0.25, end('figurative') - at('figurative') - 0.8, linear));
    }
    if (t >= at('acoustics') && t <= end('acoustics') + 0.3) {
      acRows.forEach(({ rg, fill, amp, idx }) => {
        const p = P(t, at('acoustics') + 0.15 + idx * 0.45, 0.35, pop);
        op(rg, clamp(p * 2.5));
        const w = 58 * amp * (0.55 + 0.45 * wave(t, 0.8 + idx * 0.15, idx * 0.2));
        attr(fill, 'width', Math.max(8, w));
      });
    }
    if (t >= at('persona') && t <= end('persona') + 0.3) {
      tr(neq, 0, -24, 1 + 0.1 * wave(t, 1.1));
    }
    if (t >= at('glass1') && t <= end('glass1') + 0.3) {
      g1Tags.forEach((tg, i) => op(tg, P(t, mid('glass1', 0.35) + i * 0.45, 0.35, pop)));
    }
    if (t >= at('glass2') && t <= end('glass2') + 0.3) {
      tr(clashBolt, 0, -76, 0.52 + 0.08 * wave(t, 0.7));
      spikes.forEach((sp, i) => {
        const h = 14 + 34 * wave(t, 0.45, i * 0.18);
        attr(sp, 'height', h);
        attr(sp, 'y', 64 - h / 2);
      });
    }
    if (t >= at('cmt') && t <= end('cmt') + 0.3) {
      cmtBoxes.forEach((bg, i) => op(bg, P(t, at('cmt') + 0.2 + i * 0.45, 0.35, pop)));
      cmtArrs.forEach((ar, i) => ar.set(P(t, at('cmt') + 0.5 + i * 0.45, 0.35, easeOut)));
    }
  };
});
