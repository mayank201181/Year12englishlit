/* Scene 6: Save yourself some marks (4 high-yield memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const banner = iblitCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour exam-craft memory hooks + six Paper 1 & Paper 2 traps',
    { w: 720, size: 28, stroke: IBLIT.gold, boldFill: '#FFE45C' });

  const hk1 = iblitCard(d.fg, '**C-A-M-T (15m P1):** Cold read · Annotate GQ · Map 3 Moves · Thesis', { w: 720, size: 18, icon: 'tick', stroke: IBLIT.sky, boldFill: '#7DD3FC' });
  const hk2 = iblitCard(d.fg, '**65 · 65 · 5 [HL]:** Stop at 65m · Switch form toolkits · 5m buffer', { w: 720, size: 18, icon: 'tick', stroke: IBLIT.accent, boldFill: '#F9A8D4' });
  const hk3 = iblitCard(d.fg, '**C-A-F-E (P2):** Command · Assumptions · Form divergence · Evidence', { w: 720, size: 18, icon: 'tick', stroke: IBLIT.teal, boldFill: '#56D69B' });
  const hk4 = iblitCard(d.fg, '**C-M-E (Crit B):** Authorial Choice → Mechanism → Conceptual Effect', { w: 720, size: 18, icon: 'tick', stroke: IBLIT.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · CHRONOLOGICAL P1 & MISSING ANCHOR', '✗  "In stanza 1... next..." or ignoring the guiding question\'s craft anchor\n✓  Spend **15 minutes** on **C-A-M-T** to build 3 non-chronological movements!'],
    ['t2', 'TRAP 2 · HL 85m OVERRUN & FORM CARRYOVER', '✗  Spending 85m on Passage 1 (18 + 11 = 29/40) or reading Drama like Prose\n✓  Enforce the **minute-65 hard stop** and switch **form toolkits** cleanly!'],
    ['t3', 'TRAP 3 · VIOLATING NON-OVERLAP IN PAPER 2', '✗  Reusing an **Individual Oral** or **HL Essay [HL]** work in Paper 2\n✓  IB logs every text — keep **3 versatile non-overlap works** ready!'],
    ['t4', 'TRAP 4 · BLOCK ESSAYS & 70/30 IMBALANCE', '✗  All Work 1 then all Work 2, 70/30 split, or retelling plot summary\n✓  Weave **50/50 point-by-point** to unlock Criteria **B1 + B2 (40%)**!'],
    ['t5', 'TRAP 5 · DROPPED QUOTES & BARE LABELS', '✗  Standalone block quotes or cramming twenty unanalysed rhetorical terms\n✓  Embed **2–5 word micro-quotations** inside a tight **C-M-E** chain!'],
    ['t6', 'TRAP 6 · VAGUE FILLER & ABRUPT ENDINGS', '✗  "Shows", "makes the reader want to read on", or stopping mid-paragraph\n✓  Guard your final **5–10 minutes** to upgrade verbs & land synthesis!'],
  ].map(([id, tab, text]) => [id, iblitCard(d.fg, text, { w: 710, size: 20.5, tab, tabCol: '#B91C1C', stroke: IBLIT.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_rao', cast: { dr_rao: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.15, 775, 355);
  d.pop(hk1, at('hooks') + 0.04, end('hooks') + 0.2, 775, 184);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.2, 775, 302);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.2, 775, 420);
  d.pop(hk4, mid('hooks', 0.62), end('hooks') + 0.2, 775, 538);

  TRAPS.forEach(([id, cardEl], i) => d.pop(cardEl, at(id) + 0.06, i === TRAPS.length - 1 ? S.D + 10 : end(id) + 0.15, 785, 380));

  return t => { d.upd(t); };
});
