/* Scene 3: 3.3 Parody, Pastiche & Writing Back.
   Covers the Allusion vs Parody vs Pastiche vs Writing Back 4-Card Gallery, Homage + Hip-Hop
   sampling real-world parallel, Revisionary Writing Back retrospective rule, Postcolonial /
   Feminist / Metatheatrical canonical pairs (Rhys/Brontë, Coetzee/Defoe, Atwood/Homer,
   Stoppard/Shakespeare), verbatim Ferryman dramatic monologue, and A-S-M-P-W mnemonic lock. */
scene('rewriting', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('voice'); d.who('claire'); d.who('dr_rao'); d.who('folio'); d.who('motif');

  // 1. SHOWPIECE 1: Allusion vs Parody vs Pastiche vs Writing Back 4-Card Gallery ('gallery')
  const galG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, galG);
  T(galG, 0, -180, '4-CARD GALLERY · NEVER CONFUSE PARODY & PASTICHE!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const gCards = [
    ['ALLUSION', 'Targeted or structural echo\nof a mythic/literary precursor\n(works via N-T-E gap)', '#38BDF8', -164, -84],
    ['PARODY', 'Imitates style with CRITICAL,\nSATIRICAL or IRONIC distance\nto puncture authority!', '#FF6B6B', 164, -84],
    ['PASTICHE', 'Imitates or collages styles\nNEUTRALLY or AFFECTIONATELY\n— ZERO biting mockery!', '#22C55E', -164, 66],
    ['WRITING BACK', 'Re-imagines canon from a\nsilenced/marginalised voice\n& alters the original!', '#A78BFA', 164, 66],
  ].map(([head, body, col, cx, cy]) => {
    const cg = G(galG); tr(cg, cx, cy);
    E('rect', { x: -154, y: -64, width: 308, height: 128, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, cg);
    E('rect', { x: -154, y: -64, width: 308, height: 34, rx: 12, fill: col }, cg);
    T(cg, 0, -41, head, { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(cg, 0, 0, body, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });
    return cg;
  });
  T(galG, 0, 182, 'EXAM TRAP: Parody bites with satire; pastiche borrows with tribute or collage!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Homage & Hip-Hop Sampling Real-World Parallel ('homage')
  const homG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, homG);
  T(homG, 0, -158, 'HOMAGE & REAL-WORLD INTERTEXTUALITY', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -322, y: -124, width: 644, height: 112, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, homG);
  T(homG, 0, -90, 'HOMAGE (OPEN TRIBUTE + EXTENSION)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(homG, 0, -54, 'Openly honours an admired precursor work while extending its ideas\ninto a new historical era or cultural conversation.', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });

  E('rect', { x: -322, y: 12, width: 644, height: 152, rx: 14, fill: 'rgba(240,106,138,0.12)', stroke: IBLIT.accent, 'stroke-width': 2.5 }, homG);
  T(homG, 0, 46, 'REAL-WORLD PARALLEL · HIP-HOP SAMPLING', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(homG, 0, 82, 'Sampling a soul, jazz, or classical hook turns a familiar melody into:', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  const sChips = [
    ['Homage (tribute)', '#56D69B', -208],
    ['Ironic commentary', '#F5B731', 0],
    ['Political critique', '#F06A8A', 208],
  ].map(([txt, col, cx]) => {
    const ch = chip(homG, txt, { size: 15.5, fill: 'rgba(15,23,42,0.9)', stroke: col, sw: 2.2, color: '#FFFFFF' });
    tr(ch, cx, 128);
    return ch;
  });

  // 3. Revisionary Writing Back Core Rule ('backrule')
  const brG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, brG);
  T(brG, 0, -158, 'REVISIONARY "WRITING BACK"', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -116, width: 270, height: 148, rx: 14, fill: 'rgba(148,163,184,0.12)', stroke: '#94A3B8', 'stroke-width': 2.5 }, brG);
  T(brG, -191, -82, 'CANONICAL PRECURSOR', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(brG, -191, -40, 'Silences, demonises or\nmarginalises a colonial,\nfemale, or minor figure', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 23 });

  E('rect', { x: 56, y: -116, width: 270, height: 148, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: IBLIT.violet, 'stroke-width': 3 }, brG);
  T(brG, 191, -82, 'WRITING BACK TEXT', { size: 16, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(brG, 191, -40, 'Re-centres that voice &\nexposes hidden imperial,\ngender, or class bias!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });

  const brArr = arrow(brG, 48, -42, -48, -42, { color: '#FFE45C', width: 5, head: 13 });
  T(brG, 0, -64, 'TALKS BACK', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brG, 0, 56, '←  ALTERS OUR READING OF THE ORIGINAL RETROSPECTIVELY  ←', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: 74, width: 652, height: 94, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: IBLIT.gold, 'stroke-width': 2.5 }, brG);
  T(brG, 0, 106, 'KEY IB RULE', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brG, 0, 138, 'Once you hear the marginalised voice, the canonical original never looks innocent again!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Helper for crisp 2-line stepped writing-back panels
  const makePairCard = (title, strokeCol, rows) => {
    const cg = G(d.fg);
    E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: strokeCol, 'stroke-width': 4 }, cg);
    T(cg, 0, -162, title, { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    const items = rows.map(([tag, l1, l2, col], i) => {
      const r = G(cg); tr(r, 0, -82 + i * 108);
      E('rect', { x: -326, y: -42, width: 652, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
      E('rect', { x: -312, y: -24, width: 148, height: 48, rx: 10, fill: col }, r);
      T(r, -238, 7, tag, { size: 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
      T(r, -146, -8, l1, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
      T(r, -146, 20, l2, { size: 15.5, weight: 700, fill: '#CBD5E1', boldFill: '#5EEAD4', font: FB });
      return r;
    });
    cg.step = n => items.forEach((r, i) => op(r, clamp(n - i)));
    cg.step(rows.length);
    return cg;
  };

  // 4. Postcolonial Writing Back ('canon')
  const pcG = makePairCard('POSTCOLONIAL WRITING BACK (EXAMPLE TEXTS)', IBLIT.teal, [
    ['JEAN RHYS', '**Wide Sargasso Sea** ↔ Brontë\'s **Jane Eyre**', 'Gives Caribbean history to the silenced Creole wife', '#5EEAD4'],
    ['J. M. COETZEE', '**Foe** ↔ Daniel Defoe\'s **Robinson Crusoe**', 'Interrogates authorship & colonial silence', '#38BDF8'],
    ['PURPOSE', 'Exposes imperial assumptions hidden inside', 'canonical European works — alters them forever!', '#FFE45C'],
  ]);

  // 5. Feminist & Metatheatrical Writing Back ('femmeta')
  const fmG = makePairCard('FEMINIST & METATHEATRICAL WRITING BACK', IBLIT.violet, [
    ['FEMINIST', 'Margaret Atwood, **The Penelopiad** ↔ **The Odyssey**', 'Centres Penelope & the twelve hanged maids', '#F06A8A'],
    ['METATHEATRE', 'Tom Stoppard, **Rosencrantz & Guildenstern**', 'Inverts Shakespeare\'s **Hamlet** into absurdist enquiry', '#A78BFA'],
    ['EFFECT', 'Shifts spotlight onto marginalised or minor figures', 'to contest gender power, fate, and agency!', '#56D69B'],
  ]);

  // 6. SHOWPIECE 2: Verbatim Ferryman Monologue ('ferryman')
  const ferG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.accent, 'stroke-width': 4 }, ferG);
  T(ferG, 0, -174, 'WORKED EXAMPLE · CLASS-CONSCIOUS WRITING BACK', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -144, width: 648, height: 158, rx: 14, fill: 'rgba(240,106,138,0.11)', stroke: IBLIT.accent, 'stroke-width': 2.5 }, ferG);
  T(ferG, -302, -112, 'UNSEEN FERRYMAN\'S DRAMATIC MONOLOGUE (VERBATIM)', { size: 14.5, weight: 800, fill: '#F06A8A' });
  T(ferG, -302, -78, '"**You sang** of his oar-strokes and **bronze shield**;', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ferG, -302, -46, '**nobody counted** the **coins that corroded my palms**,', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });
  T(ferG, -302, -14, 'nor the **winter currents** I rowed alone after his triumph moved on."', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });

  // Clash boxes below
  const fL = G(ferG); tr(fL, -168, 108);
  E('rect', { x: -146, y: -62, width: 292, height: 124, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, fL);
  T(fL, 0, -28, 'EPIC GLAMOUR', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fL, 0, 6, '"bronze shield" · "triumph"\nCelebratory heroic canon', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });

  const fR = G(ferG); tr(fR, 168, 108);
  E('rect', { x: -146, y: -62, width: 292, height: 124, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, fR);
  T(fR, 0, -28, 'ERASED LABOUR', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(fR, 0, 6, '"coins that corroded my palms"\nConfronts poet ("You sang")!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });

  const vsChip = chip(ferG, 'VS', { size: 20, fill: '#BE123C', stroke: '#FFE45C', sw: 2.5, color: '#FFFFFF' });
  tr(vsChip, 0, 108);

  // 7. A-S-M-P-W 5-badge mnemonic lock ('asmpw')
  const asG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.emerald, 'stroke-width': 4 }, asG);
  T(asG, 0, -162, 'LOCK THE FIVE INTERTEXTUAL MOVES: A-S-M-P-W', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const aBadges = [
    ['A', 'Explicit Allusion (Name → Transform → Effect)', '#F06A8A', -104],
    ['S', 'Structural Allusion (Whole-text plot blueprint)', '#38BDF8', -42],
    ['M', 'Motif & Archetype (Mutating image vs universal role)', '#22C55E', 20],
    ['P', 'Parody vs Pastiche (Ironic bite vs affectionate mosaic)', '#F5B731', 82],
    ['W', 'Writing Back (Re-centring silenced voices)', '#A78BFA', 144],
  ].map(([ltr, desc, col, yy]) => {
    const rg = G(asG); tr(rg, 0, yy);
    E('rect', { x: -322, y: -24, width: 644, height: 48, rx: 11, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, rg);
    E('rect', { x: -310, y: -17, width: 46, height: 34, rx: 8, fill: col }, rg);
    T(rg, -287, 7, ltr, { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -246, 7, desc, { size: 17, weight: 700, fill: '#FFFFFF', font: FB });
    return rg;
  });

  d.shot(0, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('homage') - 0.05, { conf: 'claire', cast: { claire: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('backrule') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('canon') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('femmeta') - 0.05, { set: 'stage', cast: { voice: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('ferryman') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('asmpw') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(galG, at('gallery') + 0.06, end('gallery') + 0.2, 780, 385);
  d.pop(homG, at('homage') + 0.06, end('homage') + 0.2, 785, 380);
  d.pop(brG, at('backrule') + 0.06, end('backrule') + 0.2, 780, 385);
  d.pop(pcG, at('canon') + 0.06, end('canon') + 0.2, 780, 385);
  d.pop(fmG, at('femmeta') + 0.06, end('femmeta') + 0.2, 780, 385);
  d.pop(ferG, at('ferryman') + 0.06, end('ferryman') + 0.2, 780, 385);
  d.pop(asG, at('asmpw') + 0.06, end('asmpw') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('gallery') && t <= end('gallery') + 0.3) {
      gCards.forEach((cg, i) => op(cg, P(t, at('gallery') + 0.2 + i * 0.55, 0.4, pop)));
    }
    if (t >= at('homage') && t <= end('homage') + 0.3) {
      sChips.forEach((ch, i) => op(ch, P(t, mid('homage', 0.45) + i * 0.35, 0.3, pop)));
    }
    if (t >= at('backrule') && t <= end('backrule') + 0.3) {
      brArr.set(P(t, mid('backrule', 0.48), 0.55, easeOut));
    }
    if (t >= at('canon') && t <= end('canon') + 0.3) {
      pcG.step(1 + 2.5 * P(t, at('canon') + 0.35, end('canon') - at('canon') - 0.8, linear));
    }
    if (t >= at('femmeta') && t <= end('femmeta') + 0.3) {
      fmG.step(1 + 2.5 * P(t, at('femmeta') + 0.35, end('femmeta') - at('femmeta') - 0.8, linear));
    }
    if (t >= at('ferryman') && t <= end('ferryman') + 0.3) {
      op(fL, P(t, mid('ferryman', 0.28), 0.35, pop));
      op(fR, P(t, mid('ferryman', 0.5), 0.35, pop));
      op(vsChip, P(t, mid('ferryman', 0.56), 0.3, pop));
    }
    if (t >= at('asmpw') && t <= end('asmpw') + 0.3) {
      aBadges.forEach((rg, i) => op(rg, P(t, mid('asmpw', 0.32) + i * 0.35, 0.32, pop)));
    }
  };
});
