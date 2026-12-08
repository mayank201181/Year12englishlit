/* Scene 1: 5.1 Perspective, focalisation & FID.
   Covers Mira Version A vs B discovery, Genette's Voice vs Focalisation matrix,
   SHOWPIECE Animated Narrator Lens Dial + Gardner's 5-Level Psychic Distance Ladder,
   Arthur silk-tie FID worked example, Wayne Booth's Unreliable Narrator cues (Ishiguro),
   Locked Cedar Chest fissure worked example, and V-F-D-R mnemonic. */
scene('lens', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('voice'); d.who('motif'); d.who('claire');

  // 1. Discovery: Mira Version A vs B ('mira')
  const miraG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, miraG);
  T(miraG, 0, -184, 'SAME 3RD-PERSON PAST TENSE · TWO DIFFERENT MINDSCAPES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -156, width: 652, height: 112, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: IBLIT.sky, 'stroke-width': 2.5 }, miraG);
  T(miraG, -304, -126, 'VERSION A · REPORTED THOUGHT (LEVEL 3 CLOSE 3RD)', { size: 15.5, weight: 800, fill: '#38BDF8' });
  T(miraG, -304, -92, '"Mira read the rejection letter… **She wondered** why', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(miraG, -304, -62, 'she had dared to apply."', { size: 18.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(miraG, 304, -62, 'Narrator reports from outside', { size: 14.5, weight: 700, anchor: 'end', fill: '#7DD3FC', font: FB });

  E('rect', { x: -326, y: -26, width: 652, height: 184, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: IBLIT.rose, 'stroke-width': 3 }, miraG);
  T(miraG, -304, 4, 'VERSION B · FREE INDIRECT DISCOURSE (LEVEL 4)', { size: 15.5, weight: 800, fill: '#F06A8A' });
  T(miraG, -304, 38, '"**Honestly, who on earth** expected a scholarship to', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(miraG, -304, 68, 'Vienna on a damp Tuesday in November? **The kettle**', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(miraG, -304, 98, '**clicked off, entirely unbothered.**"', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  const tagNoVerb = chip(miraG, 'NO REPORTING VERB', { size: 14.5, fill: 'rgba(245,183,49,0.22)', stroke: '#FFE45C', sw: 2, color: '#FFE45C' });
  tr(tagNoVerb, -172, 134);
  const tagIdiom = chip(miraG, 'CHARACTER IDIOM + IRONY', { size: 14.5, fill: 'rgba(240,106,138,0.24)', stroke: '#F06A8A', sw: 2, color: '#FECDD3' });
  tr(tagIdiom, 134, 134);

  T(miraG, 0, 194, '3rd-person past tense + unquoted character voice = double-voiced irony!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. Genette: Voice vs Focalisation ('genette')
  const genG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, genG);
  T(genG, 0, -186, "GÉRARD GENETTE · TWO SEPARATE AXES", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top bar: VOICE
  E('rect', { x: -328, y: -158, width: 656, height: 84, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, genG);
  T(genG, -306, -126, 'AXIS 1 · VOICE ("WHO SPEAKS?")', { size: 17, weight: 800, fill: '#C4B5FD' });
  T(genG, -306, -94, '**1st person** (I/we)  ·  **2nd person** (you — rare)  ·  **3rd person** (she/he/they)', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Middle 3 columns: FOCALISATION
  T(genG, 0, -48, 'AXIS 2 · FOCALISATION ("WHO SEES & PERCEIVES?")', { size: 17, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  const focCards = [
    ['ZERO', 'Omniscient', 'Knows more than\nany character;\npanoramic irony', '#38BDF8', -218],
    ['INTERNAL', 'Fixed / Variable', 'Strictly inside one\nor more minds;\nsubjective filter', '#F06A8A', 0],
    ['EXTERNAL', 'Camera-Eye', 'Knows LESS than\ncharacters; only\nsurface & gesture', '#F5B731', 218],
  ].map(([hd, sub, body, col, cx]) => {
    const cg = G(genG); tr(cg, cx, 42);
    E('rect', { x: -102, y: -74, width: 204, height: 148, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, 0, -44, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -20, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(cg, 0, 8, body, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 20 });
    return cg;
  });

  // Bottom myth-buster
  E('rect', { x: -328, y: 136, width: 656, height: 68, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, genG);
  T(genG, 0, 164, 'MYTH BUSTER · 3RD PERSON ≠ AUTOMATICALLY OBJECTIVE!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(genG, 0, 189, 'A 3rd-person internally focalised narrator can be just as claustrophobically biased as "I".', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. SHOWPIECE 1: Animated Narrator Lens Dial + Gardner's 5-Level Psychic Distance Ladder ('dial')
  const dialG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, dialG);
  T(dialG, 0, -190, "NARRATOR LENS DIAL & GARDNER'S PSYCHIC DISTANCE", { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Rotating Lens Dial (cx = -212, cy = -18, r = 86)
  const dialC = G(dialG); tr(dialC, -212, -18);
  E('circle', { r: 86, fill: 'rgba(15,23,42,0.92)', stroke: '#F5B731', 'stroke-width': 3.5 }, dialC);
  E('circle', { r: 62, fill: 'none', stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, dialC);
  const dialMarks = [
    [-90, 'L1 OMNI', '#94A3B8', 0, -104],
    [-18, 'L2 EXT', '#F59E0B', 102, -30],
    [54, 'L3 3RD', '#14B8A6', 76, 94],
    [126, 'L4 FID', '#F06A8A', -76, 94],
    [198, 'L5 SOC', '#A78BFA', -100, -30],
  ];
  dialMarks.forEach(([deg, lab, col, lx, ly]) => {
    const rad = deg * Math.PI / 180;
    E('circle', { cx: Math.cos(rad) * 74, cy: Math.sin(rad) * 74, r: 6.5, fill: col }, dialC);
    T(dialC, lx, ly, lab, { size: 12.5, weight: 800, anchor: 'middle', fill: col });
  });
  const dialNeedle = G(dialC);
  E('line', { x1: 0, y1: 0, x2: 0, y2: -58, stroke: '#FFE45C', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, dialNeedle);
  E('polygon', { points: '0,-68 -7,-52 7,-52', fill: '#F06A8A' }, dialNeedle);
  E('circle', { r: 12, fill: '#F06A8A', stroke: '#FFE45C', 'stroke-width': 3 }, dialC);
  const dialRead = T(dialC, 0, 146, 'ACTIVE: L4 FREE INDIRECT DISCOURSE', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dialC, 0, 174, 'Austen "Emma" · Woolf "Mrs Dalloway" [Ex.]', { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(dialC, 0, 198, 'Track SHIFTS in psychic distance!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: 5 Psychic Distance Ladder Bars
  const ladderRows = [
    ['1', 'Omniscient (Zero)', 'Panoramic overview; knows all', '#94A3B8'],
    ['2', 'Social Exterior', 'External gesture & speech only', '#F59E0B'],
    ['3', 'Close 3rd (Internal)', 'Reporting tags ("she noticed")', '#14B8A6'],
    ['4', 'Free Indirect Discourse', '3rd past + idiom, "now", "surely"', '#F06A8A'],
    ['5', 'Stream of Consciousness', 'Raw associative fragments, flux', '#A78BFA'],
  ].map(([num, hd, sub, col], i) => {
    const yy = -132 + i * 74;
    const rg = G(dialG); tr(rg, 152, yy);
    const box = E('rect', { x: -178, y: -28, width: 356, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, rg);
    E('circle', { cx: -152, cy: 2, r: 15, fill: col }, rg);
    T(rg, -152, 8, num, { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -126, -4, hd, { size: 15.5, weight: 800, fill: col });
    T(rg, -126, 19, sub, { size: 13.5, weight: 700, fill: '#F8FAFC', font: FB });
    return { rg, box, col, hd, i };
  });

  // 4. Worked Example 1: Arthur's Silk Tie ('arthur')
  const artG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.rose, 'stroke-width': 4 }, artG);
  T(artG, 0, -184, 'WORKED EXAMPLE · TRACKING A GLIDE INTO FID', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -156, width: 656, height: 172, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#F06A8A', 'stroke-width': 2.5 }, artG);
  T(artG, -306, -124, '"Arthur adjusted his silk tie in the vestibule mirror.', { size: 17.5, weight: 700, fill: '#94A3B8', font: FB });
  T(artG, -306, -92, 'Seven minutes late, yet **surely** a man of his seniority need not', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(artG, -306, -60, 'sprint up marble stairs… **After all, hadn\'t the committee**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(artG, -306, -28, '**waited three winters for his signature?** He pushed open the', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(artG, -306, 4, 'oak doors and smiled broadly at the **rows of turned backs**."', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const artSteps = [
    ['1. L2–3 BASE', 'External gesture:\n"adjusted his silk tie"', '#38BDF8', -216],
    ['2. L4 FID GLIDE', 'No tag! "surely",\n"After all" + question', '#F06A8A', 0],
    ['3. SNAP-OUT', '"rows of turned backs"\n→ situational irony', '#56D69B', 216],
  ].map(([hd, bd, col, cx]) => {
    const sg = G(artG); tr(sg, cx, 110);
    E('rect', { x: -102, y: -62, width: 204, height: 124, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, sg);
    T(sg, 0, -28, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(sg, 0, 4, bd, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });
    return sg;
  });

  // 5. Wayne Booth: Unreliable Narration 5 Cues ('unrel')
  const unrG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, unrG);
  T(unrG, 0, -184, 'UNRELIABLE NARRATION (WAYNE BOOTH) · 5 TEXTUAL CUES', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(unrG, 0, -152, 'Fissure: Narrator Claim ≠ Accumulated Evidence (e.g. Ishiguro, "The Remains of the Day" [Ex.])', { size: 14.5, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });

  const unrCues = [
    ['1. OVER-INSISTENCE', 'Protesting too loudly ("I am not a jealous man…")'],
    ['2. CONTRADICTIONS', 'Event told one way, contradicted ten lines later'],
    ['3. TONAL INCONGRUITY', 'Clinical or jaunty diction applied to cruelty'],
    ['4. SELECTIVE OMISSION', 'Abrupt digression right at moral accountability'],
    ['5. REACTION GAP', 'Listener turns pale; narrator claims she was "moved"'],
  ].map(([tag, desc], i) => {
    const rg = G(unrG); tr(rg, 0, -104 + i * 64);
    E('rect', { x: -326, y: -24, width: 652, height: 52, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: i % 2 ? '#A78BFA' : '#F06A8A', 'stroke-width': 2 }, rg);
    T(rg, -308, 6, tag, { size: 14.5, weight: 800, fill: '#FFE45C' });
    T(rg, -82, 6, desc, { size: 14.5, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });

  // 6. Worked Example 2: Locked Cedar Chest ('chest')
  const chG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: '#F59E0B', 'stroke-width': 4 }, chG);
  T(chG, 0, -180, 'DIAGNOSING UNRELIABILITY · THE LOCKED CEDAR CHEST', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -152, width: 652, height: 124, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#F59E0B', 'stroke-width': 2.5 }, chG);
  T(chG, -304, -120, '"…making melodrama out of **housekeeping**. Naturally I **burned**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(chG, -304, -88, '**the correspondence** before the solicitor arrived… **When Clara**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(chG, -304, -56, '**wept on the landing**… how rapidly **hysteria** subsides once met', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#F06A8A', font: FB });
  T(chG, -304, -26, 'with **quiet efficiency**."', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const chLeft = G(chG); tr(chLeft, -166, 94);
  E('rect', { x: -158, y: -88, width: 316, height: 176, rx: 14, fill: 'rgba(245,158,11,0.14)', stroke: '#F59E0B', 'stroke-width': 2.5 }, chLeft);
  T(chLeft, 0, -52, 'WHAT NARRATOR ASSERTS', { size: 17, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  T(chLeft, 0, -16, '• "housekeeping" & "practical"', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(chLeft, 0, 14, '• "damp paper breeds mould"', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(chLeft, 0, 44, '• "hysteria" cured by "efficiency"', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const chRight = G(chG); tr(chRight, 166, 94);
  E('rect', { x: -158, y: -88, width: 316, height: 176, rx: 14, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 2.5 }, chRight);
  T(chRight, 0, -52, 'WHAT THE TEXT REVEALS', { size: 17, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(chRight, 0, -16, '• Destroyed legal/family letters', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(chRight, 0, 14, '• Calculated euphemism & spin', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(chRight, 0, 44, '• Clara wept → smug control', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 7. V-F-D-R Mnemonic ('vfdr')
  const vfdrG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, vfdrG);
  T(vfdrG, 0, -168, '20-SECOND PROSE PERSPECTIVE SCAN: V–F–D–R', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vBadges = [
    ['V', 'VOICE', 'Who speaks?\n1st / 2nd / 3rd', '#F06A8A', -246],
    ['F', 'FOCALISATION', 'Who sees?\nZero / Int / Ext', '#F5B731', -82],
    ['D', 'DISTANCE', 'Psychic zoom\n& FID shifts', '#38BDF8', 82],
    ['R', 'RELIABILITY', 'Claim vs\ntextual cues', '#56D69B', 246],
  ].map(([ltr, hd, sub, col, cx]) => {
    const bg = G(vfdrG); tr(bg, cx, -42);
    E('rect', { x: -72, y: -88, width: 144, height: 176, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, bg);
    T(bg, 0, -34, ltr, { size: 42, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, 4, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(bg, 0, 34, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 21 });
    return bg;
  });
  E('rect', { x: -322, y: 84, width: 644, height: 96, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, vfdrG);
  T(vfdrG, 0, 116, 'PAPER 1 TIP · CIRCLE MODALS & DEICTICS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vfdrG, 0, 148, 'When reporting verbs vanish while "surely", "now" & questions surge → test for FID!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('genette') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('dial') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('arthur') - 0.05, { set: 'stage', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('unrel') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('chest') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('vfdr') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(miraG, at('mira') + 0.06, end('mira') + 0.2, 780, 385);
  d.pop(genG, at('genette') + 0.06, end('genette') + 0.2, 780, 385);
  d.pop(dialG, at('dial') + 0.06, end('dial') + 0.2, 780, 385);
  d.pop(artG, at('arthur') + 0.06, end('arthur') + 0.2, 780, 385);
  d.pop(unrG, at('unrel') + 0.06, end('unrel') + 0.2, 780, 385);
  d.pop(chG, at('chest') + 0.06, end('chest') + 0.2, 780, 385);
  d.pop(vfdrG, at('vfdr') + 0.06, end('vfdr') + 0.3, 780, 385);

  const dialAngles = [0, 72, 144, 216, 288];
  const dialNames = [
    'L1 · OMNISCIENT (ZERO)',
    'L2 · SOCIAL EXTERIOR',
    'L3 · CLOSE 3RD (INTERNAL)',
    'L4 · FREE INDIRECT DISCOURSE',
    'L5 · STREAM OF CONSCIOUSNESS',
  ];

  return t => {
    d.upd(t);
    if (t >= at('mira') && t <= end('mira') + 0.3) {
      op(tagNoVerb, P(t, mid('mira', 0.45), 0.35, pop));
      op(tagIdiom, P(t, mid('mira', 0.65), 0.35, pop));
    }
    if (t >= at('genette') && t <= end('genette') + 0.3) {
      focCards.forEach((cg, i) => op(cg, P(t, at('genette') + 0.25 + i * 0.55, 0.35, pop)));
    }
    if (t >= at('dial') && t <= end('dial') + 0.3) {
      const f = clamp((t - at('dial')) / Math.max(1, end('dial') - at('dial')));
      const idx = Math.min(4, Math.floor(f * 5));
      const ang = lerp(0, 288, ease(clamp(f * 1.05)));
      tr(dialNeedle, 0, 0, 1, ang);
      setText(dialRead, 'ACTIVE: ' + dialNames[idx]);
      ladderRows.forEach(({ box, col, i }) => {
        const hit = i === idx;
        attr(box, 'fill', hit ? 'rgba(240,106,138,0.22)' : 'rgba(255,255,255,0.05)');
        attr(box, 'stroke-width', hit ? 3.5 : 1.8);
        attr(box, 'stroke', hit ? '#FFE45C' : col);
      });
    }
    if (t >= at('arthur') && t <= end('arthur') + 0.3) {
      artSteps.forEach((sg, i) => op(sg, P(t, at('arthur') + 0.25 + i * 0.65, 0.35, pop)));
    }
    if (t >= at('unrel') && t <= end('unrel') + 0.3) {
      unrCues.forEach((rg, i) => op(rg, P(t, at('unrel') + 0.2 + i * 0.42, 0.35, pop)));
    }
    if (t >= at('chest') && t <= end('chest') + 0.3) {
      op(chLeft, P(t, mid('chest', 0.25), 0.35, pop));
      op(chRight, P(t, mid('chest', 0.55), 0.35, pop));
    }
    if (t >= at('vfdr') && t <= end('vfdr') + 0.3) {
      vBadges.forEach((bg, i) => op(bg, P(t, at('vfdr') + 0.15 + i * 0.3, 0.35, pop)));
    }
  };
});
