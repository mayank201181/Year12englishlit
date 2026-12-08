/* Scene 3: 8.3 Critical Lenses Without Jargon Overload [HL ONLY].
   Covers Golden IB Rule (secondary critics OPTIONAL, not a mini Extended Essay),
   Draft 1 (Althusser/Gramsci jargon) vs Draft 2 (semantic field of ledgers),
   SHOWPIECE Animated 6-Lens Critical Perspectives Prism (Feminist, Postcolonial, Marxist,
   Psychoanalytic, Ecocritical, Narratological), Jean Rhys Wide Sargasso Sea blend,
   Psychoanalytic Freud-rescue (the uncanny), and Cookie-Cutter + <5% Guardrails. */
scene('lenses', S => {
  const { at, end, mid } = S;
  const d = iblitDirector(S);

  d.add('room', iblitRoom(d.bg));
  d.add('stage', iblitStageBg(d.bg));
  d.who('dr_rao'); d.who('voice'); d.who('folio'); d.who('motif'); d.who('claire');

  // 1. Golden IB Rule Myth Buster ('myth')
  const myG = iblitCard(d.fg,
    '**GOLDEN IB RULE: SECONDARY CRITICS ARE OPTIONAL!**\n• Named literary theorists are **NOT required** to score **20 / 20**\n• The HL Essay is a formal literary essay grounded in **primary close reading** — **NOT** an Extended Essay literature review\n• Look **through** a lens to see craft; never describe the glass!',
    { w: 710, size: 20.5, tab: 'HL ESSAY MYTH BUSTED [HL]', tabCol: '#BE185D', stroke: IBLIT.gold, boldFill: '#FFE45C' });

  // 2. Draft 1 vs Draft 2 Jargon Showdown ('jargon')
  const jgG = iblitCompare(d.fg,
    { title: '✗  DRAFT 1 · JARGON DUMP', col: '#FF6B6B',
      body: 'Recites **Althusser\'s Ideological State Apparatuses** & **Gramsci\'s hegemony** with zero text quotes.\nDrops to **Band 2–3** on Criteria B & D!' },
    { title: '✓  DRAFT 2 · BAND 5 LENS', col: '#56D69B',
      body: 'Tracks a **semantic field** of **ledgers, debts & appraisal**, exposing marriage as market **commodification**.\nPure close reading → **Band 5**!' },
    { w: 720 });

  // 3. SHOWPIECE: Animated 6-Lens Critical Perspectives Prism ('prism' + 'prism2')
  const prG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(26,18,36,0.97)', stroke: IBLIT.accent, 'stroke-width': 4 }, prG);
  T(prG, 0, -190, 'CRITICAL PERSPECTIVES PRISM (6 EXACT IB LENSES)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Primary Work source box (left inside panel)
  E('rect', { x: -332, y: -56, width: 124, height: 112, rx: 14, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 3 }, prG);
  T(prG, -270, -14, 'PRIMARY', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(prG, -270, 8, 'WORK', { size: 18, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(prG, -270, 34, 'Close Reading', { size: 12.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Beam + Glowing Prism Triangle
  E('line', { x1: -208, y1: 0, x2: -176, y2: 0, stroke: '#FFE45C', 'stroke-width': 4 }, prG);
  E('polygon', { points: '-176,0 -116,-62 -116,62', fill: 'rgba(240,106,138,0.22)', stroke: '#F06A8A', 'stroke-width': 3 }, prG);
  T(prG, -136, 5, 'LENS', { size: 13, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const lensSpec = [
    ['Feminist', 'Voice, gaze & gendered space', '#F06A8A', -142],
    ['Postcolonial', 'Language, hybridity & silence', '#FB923C', -86],
    ['Marxist', 'Class ideology, labour & objects', '#F5B731', -30],
    ['Psychoanalytic', 'Repression, doubling & syntax slips', '#38BDF8', 26],
    ['Ecocritical', 'Non-human nature beyond backdrop', '#22C55E', 82],
    ['Narratological', 'Focalisation, order & distance', '#A78BFA', 138],
  ];
  const lensEls = lensSpec.map(([name, q, col, yy], i) => {
    const lg = G(prG);
    const rayY0 = -44 + i * 17.6;
    const ray = E('line', { x1: -116, y1: rayY0, x2: -68, y2: yy, stroke: col, 'stroke-width': 2.8 }, lg);
    E('rect', { x: -68, y: yy - 21, width: 400, height: 42, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, lg);
    E('rect', { x: -60, y: yy - 14, width: 122, height: 28, rx: 7, fill: col }, lg);
    T(lg, 1, yy + 5, name, { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(lg, 72, yy + 5, q, { size: 14, weight: 700, fill: '#FFFFFF', font: FB });
    return { lg, ray };
  });
  T(prG, 0, 198, 'Analytical questions directing your eye to concrete craft — never checklists!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. Worked Example: Jean Rhys Wide Sargasso Sea ('rhys')
  const rhG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.violet, 'stroke-width': 4 }, rhG);
  T(rhG, 0, -166, "WORKED BLEND: JEAN RHYS'S WIDE SARGASSO SEA [EXAMPLE]", { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rhG, 0, -136, 'Postcolonial + Narratological Lens (example text — not a set text)', { size: 14, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });

  // Part One vs Part Two syntax contrast
  E('rect', { x: -324, y: -104, width: 310, height: 152, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, rhG);
  T(rhG, -169, -74, 'PART ONE · ANTOINETTE', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(rhG, -169, -40, 'Lush, sensory, fluid', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rhG, -169, -14, 'associative syntax', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(rhG, -169, 18, '→ Embodied cultural voice', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 14, y: -104, width: 310, height: 152, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 2.5 }, rhG);
  T(rhG, 169, -74, 'PART TWO · ROCHESTER', { size: 15, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(rhG, 169, -40, 'Clipped, cartographic control', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rhG, 169, -14, 'Renames "Antoinette" → "Bertha"', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(rhG, 169, 18, '→ Narrative erasure', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -324, y: 74, width: 648, height: 102, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 2.2 }, rhG);
  T(rhG, 0, 108, 'Deploy ONE crisp term (**epistemic violence** / **cultural hybridity**)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rhG, 0, 138, 'ONLY after proving the syntactic mechanism in the primary prose!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Psychoanalytic Jargon Rescue ('freud')
  const frG = iblitCompare(d.fg,
    { title: '✗  CLINICAL DIAGNOSIS TRAP', col: '#FF6B6B',
      body: '"Freud\'s **id, ego, superego** & uncanny repression prove he has a **trauma complex**."\nDiagnoses a character like a living patient — zero prose analysis!' },
    { title: '✓  BAND 5 TEXTUAL FOCUS', col: '#56D69B',
      body: '**Recursive syntax** & abruptly interrupted clauses curdle domestic home into **the uncanny** (familiar rendered alien) — naming unspoken grief!' },
    { w: 720 });

  // 6. Anti-Cookie-Cutter & Citation Guardrails ('guard')
  const gdG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(26,18,36,0.96)', stroke: IBLIT.gold, 'stroke-width': 4 }, gdG);
  T(gdG, 0, -166, 'FOUR CRITICAL-LENS GUARDRAILS FOR BAND 5', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const gRows = [
    ['1. RESIST VERDICTS', 'Ask where the text pushes back against one single lens', '#F06A8A', -102],
    ['2. PLAIN ENGLISH', 'If a term fails a 1-sentence plain explanation, delete it!', '#38BDF8', -28],
    ['3. BRIEF QUOTES', 'Keep optional critics <15–20w & <5% of total essay words', '#56D69B', 46],
    ['4. ZERO DROPS', 'Never name-drop Foucault, Butler, Freud or Marx unproved!', '#F5B731', 120],
  ];
  const gdEls = gRows.map(([tag, desc, col, yy]) => {
    const rg = G(gdG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -28, width: 652, height: 56, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, rg);
    E('rect', { x: -314, y: -18, width: 162, height: 36, rx: 8, fill: col }, rg);
    T(rg, -233, 6, tag, { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -138, 6, desc, { size: 14.2, weight: 700, fill: '#FFFFFF', font: FB });
    return rg;
  });

  d.shot(0, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('jargon') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('prism') - 0.05, { set: 'stage', cast: { folio: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('prism2') - 0.05, { set: 'stage', cast: { motif: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('rhys') - 0.05, { conf: 'voice', cast: { voice: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('freud') - 0.05, { set: 'room', cast: { claire: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('guard') - 0.05, { set: 'room', cast: { dr_rao: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(myG, at('myth') + 0.06, end('myth') + 0.15, 780, 365);
  d.pop(jgG, at('jargon') + 0.06, end('jargon') + 0.15, 785, 385);
  d.pop(prG, at('prism') + 0.06, end('prism2') + 0.15, 780, 388);
  d.pop(rhG, at('rhys') + 0.06, end('rhys') + 0.15, 785, 385);
  d.pop(frG, at('freud') + 0.06, end('freud') + 0.15, 780, 385);
  d.pop(gdG, at('guard') + 0.06, S.D + 10, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('prism') && t <= end('prism2') + 0.3) {
      for (let i = 0; i < 3; i++) {
        op(lensEls[i].lg, P(t, at('prism') + 0.25 + i * 1.3, 0.38, pop));
      }
      for (let i = 3; i < 6; i++) {
        op(lensEls[i].lg, P(t, at('prism2') + 0.2 + (i - 3) * 1.4, 0.38, pop));
      }
    }
    if (t >= at('guard') && t <= S.D + 2) {
      gdEls.forEach((rg, i) => op(rg, P(t, at('guard') + 0.18 + i * 0.95, 0.35, pop)));
    }
  };
});
