/* Scene 6: Save yourself some marks [HL ONLY] (3 high-yield memory hooks + 6 rapid confessional HL Essay traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.who('claire'); d.who('dr_rao'); d.who('motif'); d.who('voice'); d.who('folio');

  const banner = iblitCard(d.fg,
    '**SAVE YOURSELF SOME MARKS [HL ONLY]**\nThree HL Essay memory hooks + six mark-draining traps',
    { w: 720, size: 27, stroke: IBLIT.gold, boldFill: '#FFE45C' });

  const hk1 = iblitCard(d.fg, '**C-F-T-E (Inquiry):** Concept · Form · Tension · Entire Work', { w: 720, size: 19.5, icon: 'tick', stroke: IBLIT.sky, boldFill: '#7DD3FC' });
  const hk2 = iblitCard(d.fg, '**C-E-M-M (Paragraph):** Claim · Embedded Micro (2–8w) · Mechanism · Macro Shift', { w: 720, size: 18.5, icon: 'tick', stroke: IBLIT.accent, boldFill: '#F9A8D4' });
  const hk3 = iblitCard(d.fg, '**A-V-W (3-Pass Redraft):** Architecture · Surgical Verbs · Word Wall (1,350–1,480w)', { w: 720, size: 18.5, icon: 'tick', stroke: IBLIT.teal, boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1 · NON-OVERLAP & STATIC THEME / BIOGRAPHY', '✗  Reusing an IO/Paper 2 work, writing "Power in X", or a historical report\n✓  Lock **1 distinct work** and pass the **"Delete the Author" Test**!'],
    ['t2', 'TRAP 2 · SKIMMING 10–12 POEMS IN A COLLECTION', '✗  Trying to cover 11 poems in 1,400 words (~100 words per poem!)\n✓  Analyse a **cohesive cluster of 2–4 texts** framed inside the whole volume!'],
    ['t3', 'TRAP 3 · MINI EXTENDED ESSAY & JARGON DUMPING', '✗  Name-dropping Althusser, Freud, Foucault or Butler without close reading\n✓  Secondary critics are **optional** — keep lenses plain & grounded in prose!'],
    ['t4', 'TRAP 4 · CH. 1 ONLY, CHRONOLOGY & BLOCK QUOTES', '✗  Skipping the ending, "First in Act I...", or 50-word dropped bricks\n✓  Weave **2–8 word quotes** across **3–4 conceptual movements**!'],
    ['t5', 'TRAP 5 · BREACHING THE 1,500-WORD HARD WALL', '✗  Assuming primary quotations don\'t count and submitting 1,600+ words\n✓  **All embedded quotes COUNT** — examiners **stop reading at 1,500**!'],
    ['t6', 'TRAP 6 · MISSING TRANSLATOR & LINE-EDIT EXPECTATION', '✗  Omitting translator credits, mixing citation styles, or asking for line-edits\n✓  Use **1 consistent style (MLA)** + credit translator + **ONE holistic check**!'],
  ].map(([id, tab, text]) => [id, iblitCard(d.fg, text, { w: 710, size: 20, tab, tabCol: '#B91C1C', stroke: IBLIT.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'folio', cast: { folio: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_rao', cast: { dr_rao: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'motif', cast: { motif: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.15, 775, 355);
  d.pop(hk1, at('hooks') + 0.04, end('hooks') + 0.2, 775, 224);
  d.pop(hk2, mid('hooks', 0.30), end('hooks') + 0.2, 775, 366);
  d.pop(hk3, mid('hooks', 0.60), end('hooks') + 0.2, 775, 508);

  TRAPS.forEach(([id, cardEl], i) => d.pop(cardEl, at(id) + 0.06, i === TRAPS.length - 1 ? S.D + 10 : end(id) + 0.15, 785, 380));

  return t => { d.upd(t); };
});
