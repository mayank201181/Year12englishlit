/* Scene 6: Save yourself some marks (4 high-yield AoE 3 memory hooks + 6 rapid confessional traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const banner = iblitCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour AoE 3 memory hooks + six IB comparative examiner traps',
    { w: 720, size: 28, stroke: IBLIT.gold, boldFill: '#FFE45C' });

  const hk1 = iblitCard(d.fg, '**A-S-M-P-W:** Allusion · Structure · Motif/Archetype · Parody/Pastiche · Writing Back', { w: 720, size: 17, icon: 'tick', stroke: IBLIT.violet, boldFill: '#C4B5FD' });
  const hk2 = iblitCard(d.fg, '**N-T-E:** Name the precursor echo → Transform/ironise → Evaluate Effect', { w: 720, size: 18, icon: 'tick', stroke: IBLIT.gold, boldFill: '#FFE45C' });
  const hk3 = iblitCard(d.fg, '**W-W-W:** While (shared tension) — Whereas (contrasting craft) — Why', { w: 720, size: 18, icon: 'tick', stroke: IBLIT.sky, boldFill: '#38BDF8' });
  const hk4 = iblitCard(d.fg, '**C-A-P-B-S:** Claim (both) → Work A → Pivot → Work B → Synthesis', { w: 720, size: 18, icon: 'tick', stroke: IBLIT.emerald, boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1 · TWO MINI-ESSAYS', '✗  Block-by-block silos (45 min Work A, then 45 min Work B)\n✓  **Integrated point-by-point** braiding inside every conceptual paragraph!'],
    ['t2', 'TRAP 2 · FLAT SIMILARITY', '✗  Vague slogans like "Both texts explore power"\n✓  Unlock **divergence within similarity** — contrast craft, tone & resolution!'],
    ['t3', 'TRAP 3 · PARODY VS PASTICHE', '✗  Confusing parody with pastiche, or breaking genre rules unannounced\n✓  **Parody** = ironic critique · **Pastiche** = affectionate homage · signal rules first!'],
    ['t4', 'TRAP 4 · ALLUSION NAME-DROP', '✗  Writing "This alludes to Eden or Icarus" and moving straight on\n✓  Complete **N-T-E**: Name → Transform → evaluate Conceptual Effect!'],
    ['t5', 'TRAP 5 · FORMS & ERAS', '✗  Treating a play like a novel, or anachronistic flattening across centuries\n✓  Match **medium-specific craft** & respect differing **contexts of production**!'],
    ['t6', 'TRAP 6 · BALANCE & QUOTES', '✗  70/30 (or 93/7!) split, lazy "Also" links, or huge block quotations\n✓  Hold **50/50 equilibrium**, precision pivots & **2–6 word** micro-quotes!'],
  ].map(([id, tab, text]) => [id, iblitCard(d.fg, text, { w: 710, size: 22, tab, tabCol: '#B91C1C', stroke: IBLIT.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_rao', cast: { dr_rao: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'dr_rao', cast: { dr_rao: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.62), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
