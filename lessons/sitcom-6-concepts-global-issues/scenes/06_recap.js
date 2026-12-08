/* Scene 6: Save yourself some marks (3 high-yield memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const banner = iblitCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six IB Global Issue & IO examiner traps',
    { w: 720, size: 28, stroke: IBLIT.gold, boldFill: '#FFE45C' });

  const hk1 = iblitCard(d.fg, '**7 CONCEPTS:** "I Can Create Clear, Persuasive Textual Readings"\nIdentity · Culture · Creativity · Communication · Perspective · Transformation · Representation', { w: 720, size: 17.5, icon: 'tick', stroke: IBLIT.emerald, boldFill: '#56D69B' });
  const hk2 = iblitCard(d.fg, '**5 FIELDS (C-B-P-A-S):** Culture · Beliefs · Politics · Art · Science', { w: 720, size: 19, icon: 'tick', stroke: IBLIT.violet, boldFill: '#C4B5FD' });
  const hk3 = iblitCard(d.fg, '**W-T-L + 40-10-10-5-40:** Wide-scale · Transnational · Local\n≤40 lines · ≤10 bullets · 10m talk + 5m Q&A · 40 marks (A10 B10 C10 D10)', { w: 720, size: 17.5, icon: 'tick', stroke: IBLIT.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · BUZZWORDS & BROAD FIELDS', '✗  Dropping concept labels or announcing a Field of Inquiry as your Global Issue\n✓  Pair **ONE concept** with craft and narrow through all **3 IB gates**!'],
    ['t2', 'TRAP 2 · COUNTRY / PLOT LOCK-IN', '✗  Locking your issue to one country, date, or plot (1929 NY, 1879 Norway)\n✓  Pass the **Two-Continent Swap** & **Kitchen-Table** tests for transnational reach!'],
    ['t3', 'TRAP 3 · >40 LINES & PLOT-FLAT EXTRACTS', '✗  >40-line, marked, or flat exposition passages starving Criterion B\n✓  Bring clean, line-numbered **≤40-line** extracts dense with literary craft!'],
    ['t4', 'TRAP 4 · IMBALANCE & SKIPPING WHOLE WORK', '✗  Spending 7 min on Work 1, rushing Work 2, or ignoring the whole work\n✓  Guard **Double Balance**: ~4:15 each (~2:30 extract + ~1:45 whole work)!'],
    ['t5', 'TRAP 5 · SCRIPTED OUTLINE & TRANSLATION', '✗  600-word scripted essay in 10 paragraphs, or treating Work 2 as English\n✓  Keep **15–25 word cues** (Crit D fluency) & analyse **translator diction**!'],
    ['t6', 'TRAP 6 · DEFENSIVE Q&A & NON-OVERLAP', '✗  One-word Q&A answers or reusing IO works in Paper 2 or HL Essay [HL]\n✓  Use Q&A to boost A & B live — plan **7+ (SL) / 10+ (HL)** distinct works early!'],
  ].map(([id, tab, text]) => [id, iblitCard(d.fg, text, { w: 710, size: 21, tab, tabCol: '#B91C1C', stroke: IBLIT.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_rao', cast: { dr_rao: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.15, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.2, 775, 195);
  d.pop(hk2, mid('hooks', 0.30), end('hooks') + 0.2, 775, 360);
  d.pop(hk3, mid('hooks', 0.56), end('hooks') + 0.2, 775, 510);

  TRAPS.forEach(([id, cardEl], i) => d.pop(cardEl, at(id) + 0.06, i === TRAPS.length - 1 ? S.D + 10 : end(id) + 0.15, 785, 380));

  return t => { d.upd(t); };
});
