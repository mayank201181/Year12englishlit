/* Scene 6: Save yourself some marks (4 high-yield AoE 1 memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const banner = iblitCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour AoE 1 memory hooks + six IB Literature examiner traps',
    { w: 720, size: 29, stroke: IBLIT.gold, boldFill: '#FFE45C' });

  const hk1 = iblitCard(d.fg, '**C-M-E:** Authorial Choice + Micro-Quote → Mechanism → Conceptual Effect', { w: 720, size: 17.5, icon: 'tick', stroke: IBLIT.emerald, boldFill: '#56D69B' });
  const hk2 = iblitCard(d.fg, '**S-T-I-A:** Speaker ≠ Author · Tone Shift · Irony Mode · Ambiguity', { w: 720, size: 18, icon: 'tick', stroke: IBLIT.violet, boldFill: '#C4B5FD' });
  const hk3 = iblitCard(d.fg, '**G-I-R-E:** Iser\'s Gaps · Implied Reader · Resisting Reader · Evidence', { w: 720, size: 18, icon: 'tick', stroke: IBLIT.sky, boldFill: '#38BDF8' });
  const hk4 = iblitCard(d.fg, '**40 · G · C · Q:** ≤40-Line Extract · Global Issue · Concept · Micro-Quotes', { w: 720, size: 17.5, icon: 'tick', stroke: IBLIT.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · PLOT & CLICHÉS', '✗  Plot summary or empty feature-spotting ("creates imagery", "This shows")\n✓  One sharp **C-M-E** link with a **1–6 word** embedded quote outscores five labels!'],
    ['t2', 'TRAP 2 · SPEAKER ≠ AUTHOR', '✗  Calling the poetic speaker or narrator "the author"\n✓  Attribute craft to the **author** and bias or self-deception to the **speaker**!'],
    ['t3', 'TRAP 3 · TONE & MORALS', '✗  Flat tone labels ("sad") or reductive one-line moral endings\n✓  Map a **tonal shift** with precise qualifiers & preserve **productive ambiguity**!'],
    ['t4', 'TRAP 4 · IRONY MODES', '✗  Mixing situational with dramatic irony, or calling any sad coincidence "ironic"\n✓  **Verbal** (said≠meant) · **Situational** (reversal) · **Dramatic** (audience>character)!'],
    ['t5', 'TRAP 5 · READER RESPONSE', '✗  Claiming "any personal interpretation is equally valid", or "the reader feels"\n✓  Pass the **Evidence Test** & contrast **implied** vs **resisting** reader positions!'],
    ['t6', 'TRAP 6 · PORTFOLIO & RULES', '✗  >40-line / plot-flat IO extracts, >10 bullets, >1,500-word HL Essay, or overlap\n✓  Strict **Non-Overlap Rule**: zero shared works across IO, HL Essay [HL] & Paper 2!'],
  ].map(([id, tab, text]) => [id, iblitCard(d.fg, text, { w: 710, size: 22, tab, tabCol: '#B91C1C', stroke: IBLIT.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_rao', cast: { dr_rao: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.62), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
