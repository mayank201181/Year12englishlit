/* Scene 6: Save yourself some marks (4 Prose Fiction & Literary Non-Fiction memory hooks
   + 6 rapid confessional IB examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const banner = iblitCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Prose & Non-Fiction hooks + six IB examiner traps',
    { w: 720, size: 28, stroke: IBLIT.gold, boldFill: '#FFE45C' });

  const hk1 = iblitCard(d.fg, '**V–F–D–R:** Voice · Focalisation · Psychic Distance (FID) · Reliability', { w: 720, size: 17.5, icon: 'tick', stroke: IBLIT.rose, boldFill: '#FDA4AF' });
  const hk2 = iblitCard(d.fg, '**E–S–S–P:** Ellipsis (skipped) → Summary → Scene (1:1) → Pause / Stretch', { w: 720, size: 17.5, icon: 'tick', stroke: IBLIT.sky, boldFill: '#7DD3FC' });
  const hk3 = iblitCard(d.fg, '**A–E–T–R:** Concrete Anecdote → Lyrical Expansion → Turn → Resonance', { w: 720, size: 17.5, icon: 'tick', stroke: IBLIT.emerald, boldFill: '#56D69B' });
  const hk4 = iblitCard(d.fg, '**P-A-R-A vs H-Y-P-O:** Parallel / Plain Clauses vs Hierarchical Subordination', { w: 720, size: 17.5, icon: 'tick', stroke: IBLIT.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · MISNAMING NON-FICTION', '✗  Calling a personal essay, memoir or travelogue "a story" with no devices\n✓  Check the contextual blurb & analyse imagery, arc, irony & structural turns!'],
    ['t2', 'TRAP 2 · OBJECTIVITY & FID', '✗  Claiming 3rd person is always objective, or mistaking quoted thoughts for FID\n✓  **FID** keeps 3rd-person past tense without quotes/tags — separate character from author!'],
    ['t3', 'TRAP 3 · ELLIPSIS & SUMMARY', '✗  Thinking **temporal ellipsis** means three dots (…) or summarising plot in order\n✓  Temporal ellipsis = skipped story time; organise essays by **conceptual tensions**!'],
    ['t4', 'TRAP 4 · FLAT SYMBOLS & SETTING', '✗  Reducing symbols to "light = hope" / "rain = sadness", or setting to wallpaper\n✓  Trace how **evolving symbols** mutate ironically & how space encodes power!'],
    ['t5', 'TRAP 5 · MEMOIR & PERSONA', '✗  Blurring memoir with autobiography, or treating non-fiction "I" as raw reality\n✓  Track the **structural turn** & gap between **experiencing** and **retrospective** selves!'],
    ['t6', 'TRAP 6 · SYNTAX & FEATURE-SPOTTING', '✗  Calling **parataxis** "simple writing" or listing ethos/pathos/anaphora emptily\n✓  Run: **Device + Micro-Quote + Psychological / Ideological Effect on Reader**!'],
  ].map(([id, tab, text]) => [id, iblitCard(d.fg, text, { w: 710, size: 21, tab, tabCol: '#B91C1C', stroke: IBLIT.gold, boldFill: '#56D69B' })]);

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
