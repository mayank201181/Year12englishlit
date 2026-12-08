/* Scene 3: 5.3 Setting, foils & evolving symbols.
   Covers Spatial Semantic System (liminal spaces & spatial contrast),
   Pathetic Fallacy vs Ironic Environmental Contrast, Indirect Characterisation & Foils,
   Motif vs Evolving Symbol formula (banning flat equations),
   SHOWPIECE Animated Foil & Evolving Symbol Transformer (Jonas & Eli's Brass Compass
   needle spinning wildly by the iron barricade), and Symbolic Inversion payoff. */
scene('world', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('voice'); d.who('motif'); d.who('folio'); d.who('claire');

  // 1. Setting as Active Semantic System ('space')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, spG);
  T(spG, 0, -180, 'SETTING IS NEVER WALLPAPER · SPATIAL SEMANTICS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const spLeft = G(spG); tr(spLeft, -166, -12);
  E('rect', { x: -160, y: -136, width: 320, height: 272, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.8 }, spLeft);
  T(spLeft, 0, -98, 'THRESHOLD / LIMINAL SPACES', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(spLeft, 0, -56, 'Doorways · Platforms\nCoastlines · Bridges', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 26 });
  T(spLeft, 0, 20, 'Dramatise identity transition,\nmoral hesitation, or being\ncaught between worlds', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });

  const spRight = G(spG); tr(spRight, 166, -12);
  E('rect', { x: -160, y: -136, width: 320, height: 272, rx: 16, fill: 'rgba(240,106,138,0.12)', stroke: '#F06A8A', 'stroke-width': 2.8 }, spRight);
  T(spRight, 0, -98, 'SPATIAL CONTRAST', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(spRight, 0, -56, 'Claustrophobic Interiors vs\nExposed Landscapes', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 26 });
  T(spRight, 0, 20, 'Colonial boulevards vs\nneglected alleyways →\nclass, gender & power', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });

  T(spG, 0, 174, 'Ask: WHO owns this space, and WHO is confined or excluded by it?', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. Pathetic Fallacy vs Ironic Environmental Contrast ('weather')
  const weG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, weG);
  T(weG, 0, -180, 'WEATHER & LANDSCAPE · TWO OPPOSITE TOOLS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const wLeft = G(weG); tr(wLeft, -166, -6);
  E('rect', { x: -160, y: -136, width: 320, height: 280, rx: 16, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.8 }, wLeft);
  T(wLeft, 0, -98, 'PATHETIC FALLACY', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(wLeft, 0, -64, 'Projects human emotion onto nature', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(wLeft, 0, -22, '• "the brooding estuary"\n• "vindictive sleet"\n• "bruised sky lean low"', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });
  T(wLeft, 0, 86, 'Name the exact figurative verb\n& link to internal tension!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB, lh: 21 });

  const wRight = G(weG); tr(wRight, 166, -6);
  E('rect', { x: -160, y: -136, width: 320, height: 280, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.8 }, wRight);
  T(wRight, 0, -98, 'IRONIC CONTRAST', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wRight, 0, -64, 'Serene surroundings vs inner distress', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(wRight, 0, -22, 'Bright, indifferent sunshine\nor mundane cheerfulness\nduring human grief', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });
  T(wRight, 0, 86, 'Harsh sunlight can signal\npitiless exposure, NOT hope!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB, lh: 21 });

  T(weG, 0, 178, 'Always test whether nature mirrors OR mocks the focaliser!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Indirect Characterisation & Foils ('char')
  const chG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.rose, 'stroke-width': 4 }, chG);
  T(chG, 0, -176, 'INDIRECT CHARACTERISATION & FOIL ARCHITECTURE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -144, width: 652, height: 136, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, chG);
  T(chG, -302, -112, 'INDIRECT CHARACTERISATION ("SHOWING" IN PROSE)', { size: 16.5, weight: 800, fill: '#38BDF8' });
  T(chG, -302, -78, 'Replaces blunt adjectives ("he was cruel") with five subtle clues:', { size: 15.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(chG, -302, -44, '**Micro-gestures**  ·  **Speech rhythms**  ·  **Habitual objects**  ·  **Silences**  ·  **Others\' reactions**', { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const foilBox = G(chG); tr(foilBox, 0, 92);
  E('rect', { x: -326, y: -82, width: 652, height: 174, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 2.8 }, foilBox);
  T(foilBox, 0, -48, 'FOIL CHARACTERS · STRUCTURAL CONTRAST', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  E('rect', { x: -292, y: -24, width: 224, height: 84, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: '#FFE45C', 'stroke-width': 2 }, foilBox);
  T(foilBox, -180, 10, 'FIGURE A', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(foilBox, -180, 38, 'Traits & choices', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(foilBox, 0, 26, '↔', { size: 38, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 68, y: -24, width: 224, height: 84, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: '#56D69B', 'stroke-width': 2 }, foilBox);
  T(foilBox, 180, 10, 'FOIL FIGURE B', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(foilBox, 180, 38, 'Contrasting temperament', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. Motif vs Evolving Symbol ('symbol')
  const syG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.teal, 'stroke-width': 4 }, syG);
  T(syG, 0, -180, 'MOTIF VS EVOLVING SYMBOL (BAN FLAT EQUATIONS!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Motif vs Symbol top split
  E('rect', { x: -326, y: -148, width: 312, height: 112, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.2 }, syG);
  T(syG, -170, -116, 'MOTIF', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(syG, -170, -86, 'Recurring image, phrase or\nsound (ticking clocks, drawers)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });

  E('rect', { x: 14, y: -148, width: 312, height: 112, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 2.2 }, syG);
  T(syG, 170, -116, 'EVOLVING SYMBOL', { size: 17.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(syG, 170, -86, 'Concrete object condensing\ncontradictory, shifting ideas', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });

  // Red trap crossed out
  const trapRow = G(syG); tr(trapRow, 0, 12);
  E('rect', { x: -326, y: -34, width: 652, height: 68, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, trapRow);
  T(trapRow, 0, 8, '✗  NEVER WRITE:  "bird = freedom"   or   "light = hope"', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Green Band 5 Formula
  const formRow = G(syG); tr(formRow, 0, 126);
  E('rect', { x: -326, y: -58, width: 652, height: 120, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.8 }, formRow);
  T(formRow, 0, -24, '✓  BAND 5 EVOLVING SYMBOL FORMULA', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(formRow, 0, 10, 'Initial Concrete Image  →  Contextual Pressure  →  Shifted / Ironic Resonance', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(formRow, 0, 40, 'Trace how meaning mutates, accrues irony, or fractures across the narrative!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. SHOWPIECE 3: Animated Foil & Evolving Symbol Transformer — Jonas & Eli's Brass Compass ('compass')
  const cpG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, cpG);
  T(cpG, 0, -188, 'FOIL & EVOLVING SYMBOL · JONAS & ELI (BRASS COMPASS)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Age 18 (Orderly Heritage)
  const age18 = G(cpG); tr(age18, -172, 4);
  E('rect', { x: -158, y: -156, width: 316, height: 320, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.8 }, age18);
  T(age18, 0, -124, 'AT EIGHTEEN · CERTAINTY', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Steady brass compass
  E('circle', { cx: 0, cy: -52, r: 44, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 4.5 }, age18);
  T(age18, 0, -78, 'N', { size: 13, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('polygon', { points: '0,-76 -6,-52 6,-52', fill: '#F06A8A' }, age18);
  E('polygon', { points: '0,-28 -6,-52 6,-52', fill: '#CBD5E1' }, age18);
  E('circle', { cx: 0, cy: -52, r: 5, fill: '#FFE45C' }, age18);
  T(age18, 0, 22, '**Jonas:** polished father\'s\nbrass compass until\n**"glass shone like ice"**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 21 });
  T(age18, 0, 102, '**Eli:** tossed his rusted tin\nbox under the floorboards', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB, lh: 20 });

  // Center arrow
  T(cpG, 0, -40, '12 YRS', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cpG, 0, -12, '→', { size: 32, weight: 800, anchor: 'middle', fill: '#F06A8A' });

  // Right: Border Checkpoint (Wildly Spinning Needle)
  const age30 = G(cpG); tr(age30, 172, 4);
  E('rect', { x: -158, y: -156, width: 316, height: 320, rx: 16, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 3 }, age30);
  T(age30, 0, -124, 'BORDER CHECKPOINT · IRONY', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  // Iron barricade icon on side
  E('rect', { x: -130, y: -86, width: 12, height: 68, rx: 3, fill: '#94A3B8' }, age30);
  E('rect', { x: -112, y: -86, width: 12, height: 68, rx: 3, fill: '#64748B' }, age30);
  T(age30, -114, -4, 'IRON', { size: 11, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // Spinning compass
  E('circle', { cx: 18, cy: -52, r: 44, fill: 'rgba(15,23,42,0.9)', stroke: '#F06A8A', 'stroke-width': 4.5 }, age30);
  const spinNeedle = G(age30); tr(spinNeedle, 18, -52);
  E('polygon', { points: '0,-34 -6,0 6,0', fill: '#EF4444' }, spinNeedle);
  E('polygon', { points: '0,34 -6,0 6,0', fill: '#94A3B8' }, spinNeedle);
  E('circle', { r: 5.5, fill: '#FFE45C' }, spinNeedle);
  T(age30, 0, 22, '**Jonas:** **"needle spin wildly"**\nnear the **"iron barricade"**\n(inherited tool fails)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#F06A8A', font: FB, lh: 21 });
  T(age30, 0, 102, '**Eli:** **"named the river\'s\nbend by smell"** (adaptable)', { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB, lh: 20 });

  T(cpG, 0, 198, 'Foil values invert: geopolitical iron disables inherited certainty!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 6. Symbolic Inversion Payoff ('invert')
  const invG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, invG);
  T(invG, 0, -162, 'WHY EVOLVING SYMBOLS WIN BAND 5', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const invRows = [
    ['1. CONCRETE ORIGIN', 'Brass compass = disciplined heritage & control ("glass shone like ice")', '#38BDF8', -86],
    ['2. IRONIC PRESSURE', 'Border checkpoint "iron barricade" forces needle to "spin wildly"', '#F06A8A', 2],
    ['3. FOIL PAYOFF', 'Validates Eli\'s sensory adaptability over rigid inherited authority', '#56D69B', 90],
  ].map(([hd, bd, col, yy]) => {
    const rg = G(invG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -34, width: 652, height: 70, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -304, -6, hd, { size: 15.5, weight: 800, fill: col });
    T(rg, -304, 20, bd, { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
    return rg;
  });
  T(invG, 0, 168, 'Transfers directly to Paper 1, Paper 2 comparative symbols & the Individual Oral!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('weather') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('char') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('symbol') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('compass') - 0.05, { set: 'stage', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('invert') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(spG, at('space') + 0.06, end('space') + 0.2, 780, 385);
  d.pop(weG, at('weather') + 0.06, end('weather') + 0.2, 780, 385);
  d.pop(chG, at('char') + 0.06, end('char') + 0.2, 780, 385);
  d.pop(syG, at('symbol') + 0.06, end('symbol') + 0.2, 780, 385);
  d.pop(cpG, at('compass') + 0.06, end('compass') + 0.2, 780, 385);
  d.pop(invG, at('invert') + 0.06, end('invert') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('space') && t <= end('space') + 0.3) {
      op(spLeft, P(t, mid('space', 0.12), 0.35, pop));
      op(spRight, P(t, mid('space', 0.48), 0.35, pop));
    }
    if (t >= at('weather') && t <= end('weather') + 0.3) {
      op(wLeft, P(t, mid('weather', 0.12), 0.35, pop));
      op(wRight, P(t, mid('weather', 0.52), 0.35, pop));
    }
    if (t >= at('char') && t <= end('char') + 0.3) {
      op(foilBox, P(t, mid('char', 0.45), 0.35, pop));
    }
    if (t >= at('symbol') && t <= end('symbol') + 0.3) {
      op(trapRow, P(t, mid('symbol', 0.32), 0.35, pop));
      op(formRow, P(t, mid('symbol', 0.58), 0.35, pop));
    }
    if (t >= at('compass') && t <= end('compass') + 0.3) {
      op(age18, P(t, at('compass') + 0.15, 0.35, pop));
      op(age30, P(t, mid('compass', 0.48), 0.35, pop));
      const spin = Math.sin(t * 9.5) * 140 + (t * 210) % 360;
      tr(spinNeedle, 18, -52, 1, spin);
    }
    if (t >= at('invert') && t <= end('invert') + 0.3) {
      invRows.forEach((rg, i) => op(rg, P(t, at('invert') + 0.15 + i * 0.45, 0.35, pop)));
    }
  };
});
