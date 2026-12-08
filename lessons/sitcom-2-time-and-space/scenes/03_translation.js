/* Scene 3: 2.3 Venuti's Translation Bridge & IB SL/HL Translation Rules.
   Covers May 2026 SL vs HL work counts, IO 1+1 pairing, HL Essay [HL] translated-work eligibility
   & Non-Overlap Reserve formula, verbatim veranda/engawa comparison, animated Venuti Translation
   Bridge (Foreignisation <-> Domestication), and busting the "domestication = bad" myth. */
scene('translation', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('folio'); d.who('dr_rao'); d.who('claire'); d.who('voice'); d.who('motif');

  // 1. SL vs HL Work Counts (May 2026) ('counts')
  const cntG = G(d.fg);
  E('rect', { x: -358, y: -215, width: 716, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, cntG);
  T(cntG, 0, -168, 'IB LITERATURE MINIMUM WORK COUNTS (MAY 2026)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const slBox = G(cntG); tr(slBox, -168, -12);
  E('rect', { x: -158, y: -120, width: 316, height: 240, rx: 16, fill: 'rgba(20,184,166,0.14)', stroke: IBLIT.teal, 'stroke-width': 3 }, slBox);
  T(slBox, 0, -82, 'STANDARD LEVEL (SL)', { size: 19, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(slBox, 0, -40, 'Min **7 works** total\n• ≥**5 PRL**: ≥3 English +\n  ≥**2 in translation**\n• +2 free-choice works\n• ≥3 forms · ≥3 periods\n  ≥3 countries (≥2 continents)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });

  const hlBox = G(cntG); tr(hlBox, 168, -12);
  E('rect', { x: -158, y: -120, width: 316, height: 240, rx: 16, fill: 'rgba(167,139,250,0.15)', stroke: IBLIT.violet, 'stroke-width': 3 }, hlBox);
  T(hlBox, 0, -82, 'HIGHER LEVEL [HL]', { size: 19, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(hlBox, 0, -40, 'Min **10 works** total\n• ≥**7 PRL**: ≥4 English +\n  ≥**3 in translation**\n• +3 free-choice works\n• **All 4 forms** · ≥3 periods\n  ≥3 countries (≥2 continents)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });

  T(cntG, 0, 166, 'Works in translation are a **mandatory pillar** for both SL and HL!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 2. IO Pairing + HL Essay [HL] Translated Eligibility & Non-Overlap ('hlrule')
  const hlG = G(d.fg);
  E('rect', { x: -358, y: -215, width: 716, height: 430, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, hlG);
  T(hlG, 0, -168, 'INDIVIDUAL ORAL, HL ESSAY [HL] & NON-OVERLAP', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -134, width: 652, height: 84, rx: 14, fill: 'rgba(56,189,248,0.13)', stroke: IBLIT.sky, 'stroke-width': 2.5 }, hlG);
  T(hlG, 0, -100, 'INDIVIDUAL ORAL (SL 30% / HL 20%)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(hlG, 0, -70, 'Mandatory pairing: **1 original English** + **1 translated work** (≤40 lines each)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const mythBox = G(hlG); tr(mythBox, 0, 8);
  E('rect', { x: -326, y: -48, width: 652, height: 96, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, mythBox);
  T(mythBox, 0, -16, '✓  HL ESSAY [HL ONLY] — MYTH BUSTED!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mythBox, 0, 14, 'MAY examine **any ONE studied work** — originally in English **OR** in translation!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const resBox = G(hlG); tr(resBox, 0, 128);
  E('rect', { x: -326, y: -44, width: 652, height: 88, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: IBLIT.accent, 'stroke-width': 2.5 }, resBox);
  T(resBox, 0, -12, 'NON-OVERLAP RESERVE RULE', { size: 17, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(resBox, 0, 18, '**Paper 2 Eligible = Total Works − 2 (IO) − [1 (HL Essay, HL)]**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. Verbatim Coastal East Asian Lyric Gloss & Versions ('engawa')
  const engG = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, engG);
  T(engG, 0, -178, 'ONE SOURCE LINE · TWO TRANSLATION CHOICES (VERBATIM)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -148, width: 656, height: 74, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2 }, engG);
  T(engG, 0, -120, 'LITERAL WORD-FOR-WORD GLOSS', { size: 14.5, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(engG, 0, -90, '"Salt-wind carries old-home-ache across the veranda."', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const v1 = G(engG); tr(v1, 0, -4);
  E('rect', { x: -328, y: -52, width: 656, height: 104, rx: 14, fill: 'rgba(240,106,138,0.12)', stroke: IBLIT.accent, 'stroke-width': 2.5 }, v1);
  T(v1, -304, -22, 'VERSION 1 — FLUENT TARGET ENGLISH (DOMESTICATION)', { size: 15.5, weight: 800, fill: '#F06A8A' });
  T(v1, -304, 8, '"The sea breeze brings **homesickness** onto the **porch**."', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FDA4AF', font: FB });
  T(v1, -304, 34, 'Instant readability — erases architectural threshold & tactile compound', { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });

  const v2 = G(engG); tr(v2, 0, 124);
  E('rect', { x: -328, y: -52, width: 656, height: 104, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: IBLIT.sky, 'stroke-width': 2.5 }, v2);
  T(v2, -304, -22, 'VERSION 2 — SOURCE TEXTURE (FOREIGNISATION)', { size: 15.5, weight: 800, fill: '#38BDF8' });
  T(v2, -304, 8, '"**Salt-wind** carries longing for the ancestral hearth across the **engawa**."', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(v2, -304, 34, 'Preserves rhythmic weight & cultural specificity; reader steps toward source', { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });

  // 4. Showpiece: Animated Venuti Translation Bridge ('bridge')
  const brgG = G(d.fg);
  E('rect', { x: -358, y: -220, width: 716, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, brgG);
  T(brgG, 0, -174, 'LAWRENCE VENUTI\'S TRANSLATION BRIDGE', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Pier: Foreignisation
  E('rect', { x: -326, y: -124, width: 236, height: 184, rx: 16, fill: 'rgba(56,189,248,0.15)', stroke: IBLIT.sky, 'stroke-width': 3 }, brgG);
  T(brgG, -208, -86, 'FOREIGNISATION', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(brgG, -208, -48, 'Moves reader toward\nthe source culture\n\nKeeps idioms, syntax,\n"engawa" & "Salt-wind"', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });

  // Right Pier: Domestication
  E('rect', { x: 90, y: -124, width: 236, height: 184, rx: 16, fill: 'rgba(240,106,138,0.15)', stroke: IBLIT.accent, 'stroke-width': 3 }, brgG);
  T(brgG, 208, -86, 'DOMESTICATION', { size: 18, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(brgG, 208, -48, 'Moves text toward\nthe target reader\n\nFluent native English:\n"porch" & "homesickness"', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });

  // Suspension Bridge Arc & Deck connecting piers
  E('path', { d: 'M-90,-36 Q0,-128 90,-36', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, brgG);
  E('line', { x1: -90, y1: -36, x2: 90, y2: -36, stroke: '#FFFFFF', 'stroke-width': 5 }, brgG);
  [-54, -18, 18, 54].forEach(sx => E('line', { x1: sx, y1: -36, x2: sx, y2: -82 + Math.abs(sx) * 0.55, stroke: '#FFE45C', 'stroke-width': 2, opacity: 0.7 }, brgG));
  const brgPuck = G(brgG);
  E('circle', { r: 16, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, brgPuck);
  T(brgPuck, 0, 5, '⚖', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Bottom spectrum rail
  E('rect', { x: -326, y: 92, width: 652, height: 86, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: IBLIT.gold, 'stroke-width': 2 }, brgG);
  T(brgG, 0, 126, 'TRANSLATION = INTERPRETIVE ACT (NEVER TRANSPARENT GLASS)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brgG, 0, 156, 'Every choice negotiates a balance between **cultural texture** and **fluency**.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 5. Myth-Buster: Neither pole is automatically "good" or "bad" ('myth')
  const mythG = iblitCompare(d.fg,
    { title: 'DOMESTICATION TRADE-OFF', col: '#F06A8A',
      body: '• **Gain:** immediate readability, poetic flow & stage speakability\n• **Risk:** cultural flattening or erasing the source worldview\n• Never call it automatically "bad"!' },
    { title: 'FOREIGNISATION TRADE-OFF', col: '#38BDF8',
      body: '• **Gain:** preserves cultural specificity & resists assimilation\n• **Risk:** opacity or awkwardness if poorly judged\n• Always evaluate **gain vs loss**!' },
    { w: 730 });

  d.shot(0, { set: 'room', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('hlrule') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('engawa') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'neutral' } } })
    .shot(at('bridge') - 0.05, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('myth') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } });

  d.pop(cntG, at('counts') + 0.06, end('counts') + 0.2, 780, 385);
  d.pop(hlG, at('hlrule') + 0.06, end('hlrule') + 0.2, 780, 385);
  d.pop(engG, at('engawa') + 0.06, end('engawa') + 0.2, 780, 385);
  d.pop(brgG, at('bridge') + 0.06, end('bridge') + 0.2, 780, 385);
  d.pop(mythG, at('myth') + 0.06, end('myth') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('counts') && t <= end('counts') + 0.3) {
      op(slBox, P(t, at('counts') + 0.15, 0.35, pop));
      op(hlBox, P(t, mid('counts', 0.42), 0.35, pop));
    }
    if (t >= at('hlrule') && t <= end('hlrule') + 0.3) {
      op(mythBox, P(t, mid('hlrule', 0.32), 0.35, pop));
      op(resBox, P(t, mid('hlrule', 0.62), 0.35, pop));
    }
    if (t >= at('engawa') && t <= end('engawa') + 0.3) {
      op(v1, P(t, mid('engawa', 0.32), 0.35, pop));
      op(v2, P(t, mid('engawa', 0.62), 0.35, pop));
    }
    if (t >= at('bridge') && t <= end('bridge') + 0.3) {
      const sway = S.reduce ? 0 : Math.sin((t - at('bridge')) * 2.1) * 58;
      tr(brgPuck, sway, -36);
    }
  };
});
