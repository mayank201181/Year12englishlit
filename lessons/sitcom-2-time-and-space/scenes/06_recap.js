/* Scene 6: Save yourself some marks (3 AoE 2 memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const banner = iblitCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree AoE 2 memory hooks + six high-cost IB Literature examiner traps',
    { w: 720, size: 28, stroke: IBLIT.gold, boldFill: '#FFE45C' });

  const hk1 = iblitCard(d.fg, '**P.R.I.S.M.:** Production · Reception (Diachronic/Synchronic) · Internal Anchor · Silences · Multiple Readings', { w: 720, size: 17.5, icon: 'tick', stroke: IBLIT.sky, boldFill: '#7DD3FC' });
  const hk2 = iblitCard(d.fg, '**D.U.C.B.:** Domestic · Urban · Colonial / Postcolonial · Borderland (Liminal) Spaces', { w: 720, size: 18, icon: 'tick', stroke: IBLIT.emerald, boldFill: '#56D69B' });
  const hk3 = iblitCard(d.fg, '**C.R.A.F.T. over B.I.H.:** Choice → Tension over Biographical, Intentional & History Dumps', { w: 720, size: 18, icon: 'tick', stroke: IBLIT.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · HISTORY-ESSAY DUMP', '✗  Opening Paper 2 or your HL Essay with a 150-word detached history block\n✓  Context earns Band 5 ONLY when woven directly into **micro-quotations & craft**!'],
    ['t2', 'TRAP 2 · FALLACIES', '✗  **Intentional** ("the author wanted to…") or **biographical fallacy** ("because the poet was sad…")\n✓  Make the **text, speaker, or formal device** your grammatical subject!'],
    ['t3', 'TRAP 3 · TRANSLATION BLINDNESS', '✗  Ignoring translator mediation, skipping IO footnotes, or guessing unknown source languages\n✓  Cite visible idioms, register shifts & **paratext** in your concrete English edition!'],
    ['t4', 'TRAP 4 · LITERAL SCENERY', '✗  "The house is dark and rainy, which creates a sad mood"\n✓  Analyse **thresholds, surveillance, proxemics** & who controls access to space!'],
    ['t5', 'TRAP 5 · PRESENTISM & CLICHÉS', '✗  Scolding older eras anachronistically or claiming "all readers today think X"\n✓  Track diverse **diachronic & synchronic** horizons anchored in textual irony!'],
    ['t6', 'TRAP 6 · SL/HL & NON-OVERLAP', '✗  Mixing SL/HL translation minimums, banning translated works from HL Essay [HL], or overlapping\n✓  **SL:** ≥2 of 7 · **HL [HL]:** ≥3 of 10 · HL Essay allows translated works · **Zero overlap!**'],
  ].map(([id, tab, text]) => [id, iblitCard(d.fg, text, { w: 715, size: 21.5, tab, tabCol: '#B91C1C', stroke: IBLIT.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'dr_rao', cast: { dr_rao: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 220);
  d.pop(hk2, mid('hooks', 0.30), end('hooks') + 0.25, 775, 380);
  d.pop(hk3, mid('hooks', 0.58), end('hooks') + 0.25, 775, 530);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
