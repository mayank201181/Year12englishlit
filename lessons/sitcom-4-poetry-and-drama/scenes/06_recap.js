/* Scene 6: Save yourself some marks (4 Poetry & Drama memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const banner = iblitCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Poetry & Drama memory hooks + six IB Literature examiner traps',
    { w: 720, size: 28, stroke: IBLIT.gold, boldFill: '#FFE45C' });

  const hk1 = iblitCard(d.fg, '**F-M-L-V:** Form · Metre (Breaks) · Lineation (Enjambment/Caesura) · Volta', { w: 720, size: 17.5, icon: 'tick', stroke: IBLIT.rose, boldFill: '#FDA4AF' });
  const hk2 = iblitCard(d.fg, '**C-M-T:** Precise Choice + 2–6 Word Quote → Mechanism → Thematic Tension', { w: 720, size: 17.5, icon: 'tick', stroke: IBLIT.emerald, boldFill: '#56D69B' });
  const hk3 = iblitCard(d.fg, '**S-P-L-P-S:** Space · Proxemics · Lighting · Symbolic Props · Silence', { w: 720, size: 17.5, icon: 'tick', stroke: IBLIT.sky, boldFill: '#7DD3FC' });
  const hk4 = iblitCard(d.fg, '**H-H-P-A-C:** Hubris → Hamartia → Peripeteia → Anagnorisis → Catharsis', { w: 720, size: 17.5, icon: 'tick', stroke: IBLIT.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SUMMARIES & CLICHÉS', '✗  Stanza-by-stanza summaries, 5-line block quotes, or "draws the reader in"\n✓  Group by conceptual tensions & embed 2–6 word quotes via **C-M-T**!'],
    ['t2', 'TRAP 2 · SOUND & PERSONA', '✗  Claiming "sibilance is always sinister" or calling the speaker "the poet"\n✓  Pair acoustic craft with diction & separate **speaker (persona)** from **poet**!'],
    ['t3', 'TRAP 3 · FREE VERSE & VOLTA', '✗  Calling free verse "formless" or missing the poem\'s **volta** / tonal shift\n✓  Analyse visual lineation, white space, cadence & structural turns!'],
    ['t4', 'TRAP 4 · PLAY AS NOVEL', '✗  Skipping stage directions or calling stage directions "the narrator"\n✓  Visualise **S-P-L-P-S** & write about the **playwright** and **audience**!'],
    ['t5', 'TRAP 5 · INTERIOR SPEECH', '✗  Blurring soliloquy, aside & dramatic monologue because one person speaks\n✓  **Soliloquy** (alone) · **Aside** (others onstage, unheard) · **Monologue** (silent listener)!'],
    ['t6', 'TRAP 6 · TRAGEDY & COMEDY', '✗  Calling **hamartia** a "bad flaw", forcing Aristotle, or dismissing comedy\n✓  **Hamartia** = error of judgement; test subversion & honour satirical/absurd craft!'],
  ].map(([id, tab, text]) => [id, iblitCard(d.fg, text, { w: 710, size: 21.5, tab, tabCol: '#B91C1C', stroke: IBLIT.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_rao', cast: { dr_rao: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.62), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
