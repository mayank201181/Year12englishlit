import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // MCQ PAPER 1 (15 Qs) — Paper 1 Architecture, Guiding Questions & HL Pacing
  // answerIndex spread: [0:4, 1:4, 2:4, 3:3]
  // ===========================================================================
  {
    id: "7-paper1-paper2-mastery-m1",
    title: "MCQ Paper 1 — Paper 1 Planning, Guiding Questions & HL Pacing",
    level: "SL",
    questions: [
      {
        id: "7-paper1-paper2-mastery-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Under the IB Diploma English A: Literature (First Assessment 2021) syllabus, what are the official duration, task requirement, and mark total for **Standard Level Paper 1**?",
        options: [
          "1 hour 15 minutes; analyse 1 of 2 unseen passages; 20 marks total.",
          "1 hour 45 minutes; analyse 1 of 2 unseen passages; 30 marks total.",
          "2 hours 15 minutes; analyse both unseen passages; 40 marks total.",
          "1 hour 15 minutes; compare 2 unseen passages; 25 marks total.",
        ],
        answerIndex: 0,
        hints: [
          "Recall how SL Paper 1 differs from HL Paper 1 in both time and number of passages analysed.",
          "Each single Paper 1 guided literary analysis is assessed across four 5-mark criteria (A, B, C, D).",
        ],
        explanation:
          "SL Paper 1 lasts 1 hour 15 minutes (75 minutes), requires analysing 1 of 2 unseen passages from different literary forms, and is marked out of 20 (5 marks each for Criteria A–D), weighing 35% of the SL grade.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "paper1-hl-two-passages",
        question:
          "How does **Higher Level Paper 1** differ from Standard Level Paper 1 in examination structure and total marks?",
        options: [
          "HL candidates write one comparative essay linking both unseen passages for 30 marks.",
          "HL candidates write two separate analyses in 2 hours 15 minutes for 40 marks total.",
          "HL candidates choose 1 of 3 unseen passages in 1 hour 45 minutes for 20 marks total.",
          "HL candidates analyse two extracts from the same literary form for 35 marks total.",
        ],
        answerIndex: 1,
        hints: [
          "Do HL candidates compare the two unseen passages or analyse each passage separately?",
          "Multiply the 20-mark Paper 1 rubric by the number of unseen essays required at HL.",
        ],
        explanation:
          "HL Paper 1 lasts 2 hours 15 minutes (135 minutes) and requires two separate guided literary analyses — one for each of the two unseen passages (drawn from two different literary forms), worth 2 × 20 = 40 marks (35% of the HL grade).",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Read this Paper 1 guiding question: *'How do shifts in narrative distance and sensory contrast expose the narrator's reluctant complicity?'* Which analytical breakdown most accurately separates its **craft anchor** from its **conceptual inquiry**?",
        options: [
          "Craft anchor: reluctant complicity; conceptual inquiry: shifts in narrative distance.",
          "Craft anchor: plot progression across paragraphs; conceptual inquiry: narrator's biography.",
          "Craft anchor: narrative distance and sensory contrast; conceptual inquiry: reluctant complicity.",
          "Craft anchor: historical setting of the extract; conceptual inquiry: sensory contrast.",
        ],
        answerIndex: 2,
        hints: [
          "The craft anchor names the technical or formal tools the writer manipulates.",
          "The conceptual inquiry names the thematic, tonal, or psychological meaning produced by those tools.",
        ],
        explanation:
          "Every guiding question pairs a technical craft anchor ('narrative distance and sensory contrast') with a conceptual inquiry ('the narrator's reluctant complicity'). Addressing both halves prevents plot summary and secures Criteria B and C.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Why does organising a Paper 1 poetry analysis chronologically (*'In stanza 1... In stanza 2... In stanza 3...'*) typically prevent a candidate from reaching Band 5?",
        options: [
          "IB rules strictly forbid mentioning stanza numbers or line references in Paper 1.",
          "Examiners automatically deduct two marks whenever an essay has fewer than five paragraphs.",
          "Chronological analysis works only for drama extracts and never for lyric poetry.",
          "Walkthrough structure encourages plot paraphrase and blocks cross-textual conceptual synthesis.",
        ],
        answerIndex: 3,
        hints: [
          "Think about what happens to Criterion C (cohesive focus) when paragraph boundaries follow the poem's sequence rather than ideas.",
          "Consider how easily you can compare Line 1 with Line 18 inside a chronological walkthrough.",
        ],
        explanation:
          "Chronological paragraphing pulls essays into descriptive line-by-line paraphrase and makes it awkward to connect structural echoes between opening and closing lines, capping Criterion C and thinning Criterion A.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Which topic sentence best exemplifies a **Band 5 conceptual Paper 1 opening** for an unseen prose extract about a family dismantling an heirloom dining table?",
        options: [
          "In the second paragraph, the narrator describes the dining table using visual imagery and metaphors.",
          "By contrasting ceremonial carpentry diction with blunt monosyllabic verbs, the writer exposes how inherited prestige fractures under economic necessity.",
          "Next, the author moves the setting to the hallway where the siblings argue loudly about moving the chairs.",
          "The writer uses several interesting literary devices in this extract to show that the family feels sad about selling the table.",
        ],
        answerIndex: 1,
        hints: [
          "Eliminate any opener anchored to paragraph sequence ('In the second paragraph', 'Next') or vague filler ('several interesting literary devices').",
          "Look for the sentence that links specific authorial craft directly to a conceptual tension.",
        ],
        explanation:
          "A Band 5 conceptual topic sentence names interlocking authorial mechanisms ('ceremonial carpentry diction' vs 'blunt monosyllabic verbs') and articulates the conceptual tension they produce ('inherited prestige fractures under economic necessity').",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Under official IB FA2021 guidelines, what is a candidate's exact freedom regarding the printed **guiding question** on Paper 1?",
        options: [
          "Candidates may propose an alternative technical or formal entry point of equivalent depth.",
          "Candidates must copy the guiding question verbatim as the first sentence of every paragraph.",
          "Candidates may ignore technical craft entirely and write a personal reflection on the theme.",
          "Candidates are penalised two marks on Criterion C unless they answer the printed wording.",
        ],
        answerIndex: 0,
        hints: [
          "Does the IB treat the guiding question as an immutable constraint or a guided entry point?",
          "Any alternative entry point must still focus on a technical or formal aspect that illuminates the passage as a whole.",
        ],
        explanation:
          "IB FA2021 rules allow candidates to choose either the printed guiding question or an alternative technical/formal entry point of comparable depth, though the printed question is usually the most efficient anchor.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "paper1-hl-two-passages",
        question:
          "An HL candidate sits Paper 1 (135 minutes) and spends 88 minutes perfecting Passage 1 (scoring 18/20), leaving 47 minutes with no outline for Passage 2 (scoring 11/20). What strategic error caused the lower overall score?",
        options: [
          "Failing to merge both passages into a single unified comparative essay of 40 marks.",
          "Selecting two passages from different literary forms rather than two poems.",
          "Breaching the minute-65 hard stop, sacrificing Passage 2's planning window for minor gains.",
          "Spending too much time proofreading Passage 2 instead of lengthening Passage 1.",
        ],
        answerIndex: 2,
        hints: [
          "Compare marginal mark gain on Essay 1 (e.g. 16 → 18) against mark collapse on an unplanned Essay 2.",
          "Recall the 65 + 65 + 5 minute HL Paper 1 discipline.",
        ],
        explanation:
          "Overrunning minute 65 yields tiny diminishing returns on Essay 1 while starving Essay 2 of its 15-minute conceptual outline, causing severe drops across Criteria A, B, and C.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "paper1-hl-two-passages",
        question:
          "On HL Paper 1, Passage 1 is a lyric poem and Passage 2 is a one-act **Drama** extract. At minute 65, which cluster of analytical features must the candidate immediately activate for Passage 2?",
        options: [
          "Iambic pentameter, rhyme scheme, stanza symmetry, and third-person omniscient narration.",
          "Free indirect discourse, analepsis, chapter pacing, and retrospective memoir persona.",
          "Rhetorical tricolon, empirical anecdote, editorial footnotes, and epistolary voice.",
          "Stage directions, proxemics, symbolic props, lighting cues, pauses, and subtext.",
        ],
        answerIndex: 3,
        hints: [
          "Drama is written to be performed in three-dimensional theatrical space before an audience.",
          "Eliminate poetic metre, prose focalisation, and non-fiction rhetoric.",
        ],
        explanation:
          "Effective HL form-switching treats a drama extract as a live performance script — foregrounding stage directions, proxemics, lighting/sound, symbolic props, pauses, and spoken subtext.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "paper1-guiding-question-planning",
        question:
          "During the recommended **15-minute Paper 1 planning phase**, why should the first 3–4 minutes be a *cold read* without heavy highlighting?",
        options: [
          "IB exam invigilators prohibit holding any pen or highlighter during the first four minutes.",
          "Highlighting slows reading speed so much that you cannot finish a 35-line passage in time.",
          "Reading whole-text first lets you grasp the overarching tension, tonal shift, and ending before isolating details.",
          "Waiting to annotate ensures you copy out fewer quotations and rely on summary instead.",
        ],
        answerIndex: 2,
        hints: [
          "Think about what happens when you highlight line 1 before knowing the ironic twist in line 28.",
          "Good annotations serve a central conceptual tension rather than decorating every metaphor randomly.",
        ],
        explanation:
          "A cold read lets you see the passage's complete arc, tonal volta, and underlying irony first, ensuring your subsequent annotations cluster meaningfully around the central argument.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Read this unseen opening of a literary non-fiction essay: *'Every airport lounge promises weightlessness, yet the carpet remembers forty thousand dragged heels.'* Which thesis claim best captures its subtle tension?",
        options: [
          "By contrasting commercial promises of transcendence with tactile traces of exhaustion, the writer exposes modern transit as disguised labour.",
          "Through personification of the carpet and hyperbole about heels, the writer makes the airport setting sound vivid and engaging to readers.",
          "In the opening sentence, the writer describes an airport lounge carpet to explain why air travel has become crowded in recent decades.",
          "The essay argues simply that airport lounges should replace their carpets more frequently to maintain an atmosphere of comfort.",
        ],
        answerIndex: 0,
        hints: [
          "Notice the ironic pivot 'yet' between 'promises weightlessness' and 'forty thousand dragged heels'.",
          "Look for the thesis that moves beyond device-naming or literal summary to articulate a conceptual implication.",
        ],
        explanation:
          "A Band 5 thesis articulates the conceptual irony: polished rhetoric of effortless mobility ('weightlessness') is undercut by accumulated physical wear ('forty thousand dragged heels'), reframing transit as collective fatigue.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "paper1-hl-two-passages",
        question:
          "An HL Paper 1 exam begins at **13:30** (duration 2 hours 15 minutes). Following the strict **65 + 65 + 5** pacing model, at what exact clock time must the candidate execute the hard stop on Essay 1?",
        options: [
          "14:25, leaving 80 minutes remaining for Essay 2 and proofreading.",
          "14:35, leaving 65 minutes for Essay 2 and a 5-minute final buffer.",
          "14:45, splitting the exam into two equal 75-minute halves with no buffer.",
          "14:50, prioritising a complete Essay 1 before starting Essay 2.",
        ],
        answerIndex: 1,
        hints: [
          "Add exactly 65 minutes (1 hour and 5 minutes) to the start time of 13:30.",
          "Verify that 65 + 65 + 5 equals the full 135-minute HL duration ending at 15:45.",
        ],
        explanation:
          "13:30 + 65 minutes = 14:35. Stopping cleanly at 14:35 secures 14:35–15:40 (65 minutes) for Essay 2 and 15:40–15:45 (5 minutes) to polish both essays.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Justify",
        guideRef: "paper1-hl-two-passages",
        question:
          "At minute 85 of HL Paper 1, fatigue sets in while drafting Essay 2 on an unseen **Literary Non-Fiction** memoir extract. Which structural adjustment best protects Band 5 quality without overrunning time?",
        options: [
          "Abandon the conceptual outline and paraphrase each remaining paragraph sequentially to reach three pages.",
          "Switch to listing five rhetorical devices rapidly per sentence without explaining their thematic effect.",
          "Omit the conclusion entirely so every remaining minute goes into copying longer block quotations.",
          "Commit to three dense, tightly argued conceptual movements using embedded micro-quotations and land a crisp synthesis conclusion.",
        ],
        answerIndex: 3,
        hints: [
          "Does the IB Paper 1 rubric reward sheer page count or focused, evaluative depth?",
          "Consider which choice preserves Criteria A, B, C, and D simultaneously under fatigue.",
        ],
        explanation:
          "Examiners reward conceptual precision and evaluative craft over length: three dense, well-supported analytical movements plus a cohesive conclusion protect all four criteria far better than sprawling paraphrase.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Which method of integrating textual evidence best supports both **Criterion A** (judicious references) and **Criterion D** (precise, fluent style) in Paper 1?",
        options: [
          "Weaving 2–5 word micro-quotations grammatically into your own analytical clauses.",
          "Copying three-line standalone block quotations at the start of every body paragraph.",
          "Avoiding all direct quotations so that every idea is expressed purely in paraphrase.",
          "Listing ten single-word quotes in brackets at the end of each paragraph as proof.",
        ],
        answerIndex: 0,
        hints: [
          "Think about how sentence flow and analytical precision improve when quotations sit inside your grammatical syntax.",
          "Long copied blocks waste timed minutes and leave less space for evaluation.",
        ],
        explanation:
          "Embedding concise 2–5 word micro-quotations directly into analytical syntax proves close textual control, saves exam time, and elevates Criterion D fluency.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "paper1-hl-two-passages",
        question:
          "Why does the IB guarantee that the two unseen passages on **Paper 1** always come from **two different literary forms**?",
        options: [
          "To ensure SL candidates always avoid poetry and choose prose fiction instead.",
          "To assess breadth of formal agility across distinct mediums at HL and offer balanced form choice at SL.",
          "To allow HL candidates to combine both texts into one comparative essay on genre.",
          "To guarantee that one passage is always a work in translation and the other originally English.",
        ],
        answerIndex: 1,
        hints: [
          "Think about what HL candidates must demonstrate by writing on BOTH passages.",
          "Recall the four IB Literature forms: Poetry, Drama, Prose Fiction, and Literary Non-Fiction.",
        ],
        explanation:
          "Drawing the two passages from two different literary forms ensures SL candidates have a genuine choice of medium while requiring HL candidates to demonstrate transferable, form-specific mastery across distinct genres.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper1-guiding-question-planning",
        question:
          "What distinguishes a **Band 5 Paper 1 conclusion** from a repetitive Band 3 conclusion?",
        options: [
          "A Band 5 conclusion introduces a brand-new biographical fact about the author's childhood.",
          "A Band 5 conclusion repeats the introductory thesis sentence word-for-word to prove consistency.",
          "A Band 5 conclusion synthesises how the passage's craft leaves readers with a deepened or unresolved conceptual implication.",
          "A Band 5 conclusion lists every literary device mentioned in the essay in alphabetical order.",
        ],
        answerIndex: 2,
        hints: [
          "Avoid adding unsupported biographical speculation or mechanically copying your introduction.",
          "Think about how a strong conclusion zooms out to the passage's ultimate tonal or thematic resonance.",
        ],
        explanation:
          "A Band 5 conclusion neither introduces irrelevant new evidence nor parrots the introduction verbatim; it synthesises how the text's interlocking choices leave the reader confronting a nuanced or unresolved implication.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Inside the 15-minute **C-A-M-T** Paper 1 planning pipeline, what concrete action must occur during **Minutes 9–13 (Conceptual Grouping)** to prevent Band 3 chronological drift?",
        options: [
          "Copy out four long block quotations from the opening stanza to secure textual accuracy.",
          "Assign Paragraph 1 to the opening, Paragraph 2 to the middle, and Paragraph 3 to the ending.",
          "Count every rhetorical figure in the extract and rank them alphabetically by Greek origin.",
          "Cluster annotated evidence into three conceptual movements that cross-link opening and closing details.",
        ],
        answerIndex: 3,
        hints: [
          "Recall the third stage of C-A-M-T: Cold read → Annotate GQ → Map 3 Movements → Thesis.",
          "Think about how holistic architecture allows an opening detail to converse directly with a closing echo.",
        ],
        explanation:
          "During Minutes 9–13, sorting tagged craft clusters into three non-chronological conceptual movements lets you pair opening motifs against closing echoes, proving holistic control for Criteria A and C. A common student trap is labelling movements 'Beginning, Middle, End', which forces line-by-line paraphrase.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Read this unseen poetic couplet (*The Lighthouse Inventory*): *'He polishes the Fresnel lens at dusk / though freighters steer by satellite offshore.'* For the guiding question *'How do sensory precision and technological juxtaposition convey quiet obsolescence?'*, which pairing accurately separates craft from concept?",
        options: [
          "Craft anchor: sensory precision and technological juxtaposition; conceptual inquiry: quiet obsolescence.",
          "Craft anchor: quiet obsolescence; conceptual inquiry: maritime history and satellite engineering.",
          "Craft anchor: rhyming couplet symmetry; conceptual inquiry: biographical loneliness of sailors.",
          "Craft anchor: omniscient narrative focalisation; conceptual inquiry: sensory precision.",
        ],
        answerIndex: 0,
        hints: [
          "Separate the technical choices the poet manipulates (*the how*) from the thematic implication produced (*the so what*).",
          "Check which technical tools are explicitly named inside the printed guiding question.",
        ],
        explanation:
          "The craft anchor names the formal features ('sensory precision and technological juxtaposition' — hand-polished lens beside automated satellites), while the conceptual inquiry names the thematic tension ('quiet obsolescence'). Students often fall into the trap of flipping these halves or chasing unstated biographical backstory instead of the printed technical lens.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Justify",
        guideRef: "paper1-hl-two-passages",
        question:
          "At the start of **HL Paper 1**, why should candidates decide their **passage-order strategy** (tackle the less comfortable form first vs start with their strongest form) in timed mocks *before* exam day?",
        options: [
          "Because IB regulations require candidates to declare their passage sequence on the cover sheet.",
          "Because pre-committing saves decision energy during the opening 60-second scan and protects the 65+65+5 clock.",
          "Because examiners award extra Criterion C marks when Poetry is always written ahead of Prose Fiction.",
          "Because changing passage order allows an HL candidate to skip planning on their second essay.",
        ],
        answerIndex: 1,
        hints: [
          "Think about how cognitive hesitation eats into the opening 15-minute planning window.",
          "Notice that both strategies can succeed — what hurts HL performance is indecisiveness inside the exam hall.",
        ],
        explanation:
          "Both orderings can achieve Band 5 — tackling the tougher form while fresh or locking early confidence with a stronger form — provided you rehearse and commit beforehand so your 60-second opening scan moves straight into planning. A common trap is dithering for ten minutes between passages and silently eroding Essay 1's writing budget.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "paper1-hl-two-passages",
        question:
          "On HL Paper 1, Passage 1 is a **Drama** scene and Passage 2 is a **Prose Fiction** extract. At the minute-65 hard stop, which analytical shift prevents form carryover?",
        options: [
          "Keep analysing stage proxemics and audience sightlines while ignoring narrative perspective.",
          "Shed character voice entirely and evaluate Passage 2 purely through stanza breaks and rhyme schemes.",
          "Focus exclusively on rhetorical ethos, empirical anecdotes, and non-fiction truth-claims.",
          "Shed theatrical lighting and blocking, and activate focalisation, free indirect discourse, psychic distance, and temporal pacing.",
        ],
        answerIndex: 3,
        hints: [
          "Consult the Rapid Form-Toolkit Switch: what technical features belong distinctively to Prose Fiction?",
          "Eliminate tools tied to live performance, lyric prosody, or persuasive non-fiction.",
        ],
        explanation:
          "Switching cleanly from Drama into Prose Fiction requires shedding stage blocking and lighting cues and immediately activating prose-specific architecture: focalisation, free indirect discourse, psychic distance, analepsis/ellipsis, and motif. A frequent HL trap is carrying theatrical vocabulary—or generic plot summary—into Passage 2 after minute 65.",
      },
      {
        id: "7-paper1-paper2-mastery-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Read this unseen **Prose Fiction** opening: *'On her final afternoon at the records hall, Marta fed thirty years of flood-line charts into the shredder, stopping only to flatten one crumpled bridge sketch under her palm.'* Which thesis best applies the **Band 5 Thesis Formula**?",
        options: [
          "The writer uses imagery and contrast to show that Marta feels emotional on her last afternoon at work.",
          "In this extract, Marta shreds old flood charts first and then saves a crumpled sketch of a bridge.",
          "While Marta enacts crisp bureaucratic disposal, one lingering tactile gesture exposes memory resisting erasure.",
          "Through vivid diction and strong sentence structure, the author makes readers feel sorry for retiring archivists.",
        ],
        answerIndex: 2,
        hints: [
          "Recall the Band 5 formula: *While [surface order], [writer] deploys [interlocking craft] to expose [tension], ultimately suggesting [nuanced implication]*.",
          "Reject literal sequence summaries, vague device labels, and generic reader-sympathy claims.",
        ],
        explanation:
          "A Band 5 thesis establishes a surface-versus-depth tension ('brisk efficiency' vs 'lingering tactile gesture'), names interlocking craft ('contrasting mechanical destruction with... tactile gesture'), and delivers a conceptual implication about institutional erasure and personal memory. Students often settle for a Band 3 trap that merely restates the prompt using 'shows' or generic sympathy.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 2 (15 Qs) — Paper 2 Comparative Prompts, Non-Overlap & Closed Book
  // answerIndex spread: [0:4, 1:4, 2:3, 3:4]
  // ===========================================================================
  {
    id: "7-paper1-paper2-mastery-m2",
    title: "MCQ Paper 2 — Comparative Prompts, Non-Overlap & Closed-Book Craft",
    level: "SL",
    questions: [
      {
        id: "7-paper1-paper2-mastery-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "paper2-comparative-prompts",
        question:
          "What are the official IB Diploma English A: Literature specifications for **Paper 2** across SL and HL?",
        options: [
          "1 hour 15 minutes; open book; 1 of 2 prompts; 20 marks; 30% SL / 20% HL.",
          "1 hour 45 minutes; closed book; 1 of 4 prompts on 2 works; 30 marks; 35% SL / 25% HL.",
          "2 hours 15 minutes; closed book; 2 of 4 prompts on 3 works; 40 marks; 35% SL / 35% HL.",
          "1 hour 45 minutes; open book; 1 of 6 prompts on 2 works; 30 marks; 25% SL / 35% HL.",
        ],
        answerIndex: 1,
        hints: [
          "Remember that SL and HL sit the exact same Paper 2 exam paper and duration, but it carries a different final weighting.",
          "Check whether texts are permitted in the Paper 2 exam hall.",
        ],
        explanation:
          "Paper 2 lasts 1 hour 45 minutes (105 minutes), is strictly closed book, offers 1 of 4 unseen general prompts on 2 studied works, totals 30 marks (A10/B10/C5/D5), and weighs 35% at SL and 25% at HL.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "paper2-comparative-prompts",
        question:
          "An **HL** candidate used Work 1 and Work 2 for their Individual Oral, and Work 3 for their HL Essay. Which pairing is **strictly compliant** with the IB non-overlap rule for Paper 2?",
        options: [
          "Work 1 paired with Work 4, since Work 1 is compared to a fresh text.",
          "Work 3 paired with Work 5, provided a different theme is discussed.",
          "Work 2 paired with Work 3, because Paper 2 is externally assessed.",
          "Work 4 paired with Work 5, since neither appeared in the IO or HL Essay.",
        ],
        answerIndex: 3,
        hints: [
          "Does the IB allow reusing an IO or HL Essay work in Paper 2 if you pick a different theme?",
          "Identify the pairing containing zero overlap with Works 1, 2, and 3.",
        ],
        explanation:
          "The IB non-overlap rule is absolute: no work used in the Individual Oral or HL Essay may be reused in Paper 2, regardless of theme or comparative pairing. Only Works 4 and 5 are eligible.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper2-comparative-prompts",
        question:
          "Read this unseen Paper 2 prompt: *'To what extent do endings in two works you have studied resolve the central tensions established earlier?'* Which interpretive stance best unlocks Band 5 on Criterion A?",
        options: [
          "Weighing where closure is achieved against where deliberate ambiguity or irony leaves tensions unsettled across both works.",
          "Declaring firmly that both endings resolve every single conflict cleanly to prove the works fit the prompt.",
          "Summarising the final chapter of Work 1 and the final act of Work 2 in detailed chronological order.",
          "Rewriting the prompt to discuss opening chapters instead because endings are harder to remember.",
        ],
        answerIndex: 0,
        hints: [
          "Pay close attention to the IB command phrase 'To what extent'.",
          "Band 5 Criterion A embraces nuance, qualification, and unresolved tension rather than binary yes/no claims.",
        ],
        explanation:
          "'To what extent' explicitly invites a nuanced judgement — evaluating both partial resolution and deliberate ambiguity, and contrasting how each writer's ending affects the reader.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "paper2-comparative-prompts",
        question:
          "Why does **integrated point-by-point** structure consistently outscore **block-by-block** structure ('all of Work A, then all of Work B') on Paper 2?",
        options: [
          "Block essays are mathematically shorter and fail to meet an official 2,000-word minimum.",
          "Integrated essays eliminate the need to analyse literary form or authorial technique.",
          "Integrated sections place both works in continuous dialogue, proving comparative insight in every movement.",
          "Block essays are prohibited by exam regulations and receive an automatic zero on Criterion C.",
        ],
        answerIndex: 2,
        hints: [
          "Remember that Paper 2 has no mandatory word-count minimum, nor is block structure automatically zeroed — rather, it limits band attainment.",
          "Look at what Paper 2 Criteria A, B, and C explicitly ask candidates to sustain *throughout* the essay.",
        ],
        explanation:
          "Point-by-point comparative movements put both works into active analytical dialogue throughout the essay, sustaining balanced treatment under Criterion C and continuous craft contrast under Criteria A and B.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "paper2-comparative-prompts",
        question:
          "Because Paper 2 is strictly **closed book**, which evidence-preparation strategy produces the strongest Band 5 analysis under timed exam conditions?",
        options: [
          "Memorising three 15-line speeches per work so you can copy whole pages as proof of knowledge.",
          "Avoiding textual references entirely and focusing exclusively on historical context and biography.",
          "Memorising only character names and chapter summaries while ignoring stylistic choices.",
          "Mastering 12–15 short 2–6 word micro-quotations, structural turning points, and signature formal choices per work.",
        ],
        answerIndex: 3,
        hints: [
          "Long memorised block quotes often get dumped irrelevantly and waste precious exam time.",
          "Think about what kinds of closed-book evidence simultaneously feed Criterion A (knowledge) and Criterion B (craft evaluation).",
        ],
        explanation:
          "Compact 2–6 word micro-quotations, exact structural pivots (openings, climaxes, endings), and form-specific craft details flex effortlessly across any of the 4 unseen Paper 2 prompts.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "paper2-comparative-prompts",
        question:
          "A candidate compares Henrik Ibsen's play *A Doll's House* `[Example text — not a set text]` with Kazuo Ishiguro's novel *The Remains of the Day* `[Example text — not a set text]` on a prompt about self-deception. What elevates this cross-form comparison into Band 5 on **Criterion B**?",
        options: [
          "Noting that both protagonists inhabit strict European households shaped by rigid social hierarchies.",
          "Evaluating how Ibsen's visible stage business exposes panic whereas Ishiguro's guarded prose traps readers in denial.",
          "Listing the exact publication dates, literary movements, and biographical backgrounds of both authors upfront.",
          "Arguing that stage drama and prose novels operate identically because both genres rely on spoken dialogue.",
        ],
        answerIndex: 1,
        hints: [
          "Criterion B evaluates *how authorial and formal choices shape meaning* — especially when comparing two distinct mediums.",
          "Look for the response that links medium-specific craft (staging vs narration) directly to contrasting audience/reader effects.",
        ],
        explanation:
          "Top-band Paper 2 Criterion B compares how distinct literary forms construct divergent effects — contrasting theatrical visibility on stage against intimate, unreliable narrative focalisation in prose.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "paper2-comparative-prompts",
        question:
          "What percentage of the total **Paper 2** score (30 marks) is carried jointly by **Criterion A (10m)** and **Criterion B (10m)**?",
        options: [
          "66.7% (two-thirds of the entire Paper 2 mark).",
          "50.0% (exactly half of the Paper 2 mark).",
          "75.0% (three-quarters of the Paper 2 mark).",
          "40.0% (two-fifths of the Paper 2 mark).",
        ],
        answerIndex: 0,
        hints: [
          "Add Criterion A (10) and Criterion B (10), then divide by the Paper 2 maximum of 30 marks.",
          "20 divided by 30 reduces to 2/3.",
        ],
        explanation:
          "Criteria A (10) and B (10) total 20 out of 30 marks, or 66.7%. Neglecting craft comparison under Criterion B forfeits up to a third of the entire Paper 2 exam.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper2-comparative-prompts",
        question:
          "Which comparative transition sentence demonstrates **Band 5 analytical nuance** rather than mechanical juxtaposition?",
        options: [
          "Now I will move on to discuss how the second studied work also explores the central theme of exile and displacement.",
          "Similarly, both writers refer repeatedly to childhood memory across several important chapters throughout their books.",
          "While both cast memory as contested, Work 1's fragmented verse mimics trauma whereas Work 2's irony exposes revisionism.",
          "In contrast to the first studied work, the second literary text was published fifty years later in a different country.",
        ],
        answerIndex: 2,
        hints: [
          "Strong Paper 2 pivots articulate *divergence within similarity* while anchoring to authorial craft.",
          "Eliminate mechanical signposting ('Now I will move on') and purely biographical facts.",
        ],
        explanation:
          "A Band 5 comparative pivot establishes a shared conceptual terrain ('memory as a contested archive') and immediately differentiates how each writer's distinct formal strategy produces a divergent implication.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "paper2-comparative-prompts",
        question:
          "An **SL** Literature student studies the minimum **9 works** across DP1–DP2 and selects 2 works for their Individual Oral. How many studied works remain eligible for Paper 2?",
        options: [
          "6 works, because SL candidates must also exclude one work for an HL Essay.",
          "7 works, since only the 2 Individual Oral works are locked out at SL.",
          "9 works, because the non-overlap rule applies exclusively to Higher Level.",
          "5 works, because translated works cannot be used in Paper 2.",
        ],
        answerIndex: 1,
        hints: [
          "Does Standard Level include an HL Essay?",
          "Subtract the 2 IO works from the minimum 9 studied SL works.",
        ],
        explanation:
          "SL students do not write an HL Essay; subtracting their 2 Individual Oral works from 9 studied works leaves 7 eligible works for Paper 2 (both original English and translated works are allowed).",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "paper2-comparative-prompts",
        question:
          "Read this unseen Paper 2 prompt: *'Conflict in literature is rarely between pure good and pure evil; it is more often between competing loyalties.'* What hidden assumption should a Band 5 candidate interrogate during planning?",
        options: [
          "Whether the broad term 'literature' permits selecting a stage drama script alongside a prose novel.",
          "Whether senior IB examiners prefer nineteenth-century classics over contemporary translated texts.",
          "Whether the opening paragraph should quote a standard dictionary definition of the noun 'conflict'.",
          "Whether 'competing loyalties' assumes equal choice, or whether power imbalances turn loyalty into coercion.",
        ],
        answerIndex: 3,
        hints: [
          "Look at the ethical assumption tucked inside the phrase 'competing loyalties'.",
          "Ask how a literary work might complicate or challenge the idea of symmetrical, freely chosen loyalties.",
        ],
        explanation:
          "Interrogating whether 'loyalties' are genuinely voluntary or coerced by structural power immediately moves Criterion A beyond agreeing obediently with the prompt into perceptive critical inquiry.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "paper2-comparative-prompts",
        question:
          "Which time allocation best fits the **1-hour 45-minute (105 min)** Paper 2 exam?",
        options: [
          "15 min prompt selection & comparative matrix + 80 min integrated writing + 10 min final audit.",
          "2 min picking a prompt + 103 min continuous writing with no comparative outline.",
          "45 min planning both works in full detail + 55 min writing + 5 min proofreading.",
          "50 min writing Work 1 first + 50 min writing Work 2 second + 5 min writing a comparison paragraph.",
        ],
        answerIndex: 0,
        hints: [
          "Balance upfront conceptual architecture against sufficient writing and revision time.",
          "Eliminate zero-planning panic, over-planning, and block-by-block drafting.",
        ],
        explanation:
          "15 minutes for prompt deconstruction and a 3–4 movement comparative T-matrix, 80 minutes for balanced integrated drafting, and 10 minutes to verify prompt alignment and precision register is the gold-standard 105-minute split.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "paper2-comparative-prompts",
        question:
          "Why is preparing **three** versatile non-overlap works (rather than only two) before Paper 2 an effective exam-day hedge?",
        options: [
          "Because IB Paper 2 requires writing on all three studied works to reach Band 5.",
          "Because examiners award bonus Criterion A marks for mentioning a third work in the conclusion.",
          "Because Paper 2 forbids pairing two works written in different centuries.",
          "Because having a third prepared work lets you select the sharpest 2-work pairing for any of the 4 unseen prompts.",
        ],
        answerIndex: 3,
        hints: [
          "Remember that you MUST write on exactly TWO works in the actual exam — never three!",
          "Think about how unseen prompts vary (e.g. setting, power, form, endings, memory) and how a third revised backup protects flexibility.",
        ],
        explanation:
          "You always write on exactly 2 works in Paper 2, but revising 3 versatile non-overlap works gives you three flexible pairings — Work 1 with 2, Work 1 with 3, or Work 2 with 3 — so you never force an awkward fit onto an unseen prompt.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "paper1-hl-two-passages",
        question:
          "On HL Paper 1, Passage 1 is a **Prose Fiction** excerpt with tight free indirect discourse and Passage 2 is a **Literary Non-Fiction** travel essay. What shift in analytical lens is vital when beginning Passage 2?",
        options: [
          "Treating the travel writer as a fictional protagonist unaware of the essay's narrator.",
          "Focusing strictly on stanza symmetry, rhyme patterns, and theatrical stage directions.",
          "Examining how the writing persona negotiates memory, cultural authority, rhetorical appeals, and truth-claims.",
          "Ignoring stylistic choices in Passage 2 because non-fiction is evaluated solely for factual accuracy.",
        ],
        answerIndex: 2,
        hints: [
          "Recall what defines Literary Non-Fiction (essay, memoir, travelogue, speech) as the fourth IB literary form.",
          "Consider the relationship between the experiencing self, retrospective persona, and persuasive craft.",
        ],
        explanation:
          "Literary non-fiction relies on crafted persona (experiencing vs retrospective self), rhetorical cadence (ethos, pathos, logos, hypotaxis/parataxis), anecdote, and how the writer negotiates subjectivity and cultural authority.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Justify",
        guideRef: "paper2-comparative-prompts",
        question:
          "In a closed-book Paper 2 essay, what should you do if you remember the exact imagery and structural significance of a crucial line, but are unsure of one connecting preposition?",
        options: [
          "Quote only the exact 2–4 word core phrase you are certain of and analyse the surrounding detail accurately in your own words.",
          "Invent a plausible full sentence inside quotation marks so the essay looks heavily quoted.",
          "Drop the entire point from your essay even though it is central to your argument.",
          "Write an apologetic note to the examiner explaining that Paper 2 is closed book.",
        ],
        answerIndex: 0,
        hints: [
          "Never fabricate quoted phrasing, and never discard a strong structural insight because of one forgotten word.",
          "Micro-quotations paired with accurate analytical paraphrase maintain complete textual integrity.",
        ],
        explanation:
          "Quoting only the exact 2–4 core words you recall cleanly — while paraphrasing the surrounding structural context accurately — preserves scholarly accuracy without fabricating lines or abandoning key evidence.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper2-comparative-prompts",
        question:
          "A Paper 2 candidate writes four insightful paragraphs on Work 1 and only one brief, hurried paragraph on Work 2 before concluding. Which criterion suffers the sharpest direct structural penalty for this **80/20 imbalance**?",
        options: [
          "Criterion D exclusively, because the unbalanced paragraphs cause spelling errors.",
          "Criterion C (as well as capping comparative depth in A and B), since Paper 2 requires balanced, focused treatment of both works.",
          "None of the criteria, provided the four paragraphs on Work 1 demonstrate Band 5 craft.",
          "Only Criterion B, because Criterion A does not consider how both works are compared.",
        ],
        answerIndex: 1,
        hints: [
          "Check the wording of Paper 2 Criterion C: 'How well structured, balanced and focused is the presentation of ideas?'",
          "Notice that an 80/20 split also limits comparative insight in Criteria A and B.",
        ],
        explanation:
          "Paper 2 Criterion C explicitly assesses *balance* alongside structure and focus; a severe 80/20 skew directly depresses Criterion C while simultaneously starving the comparative demands of Criteria A and B.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "paper2-comparative-prompts",
        question:
          "Under the **May 2026 IB Paper 2** assessment criteria, what is the exact mark total and criterion breakdown for the comparative essay?",
        options: [
          "20 marks total: four criteria of 5 marks each (A, B, C, and D).",
          "40 marks total: four criteria of 10 marks each (A, B, C, and D).",
          "25 marks total: five criteria of 5 marks each (A, B1 Analysis & Evaluation, B2 Comparison & Contrast, C, and D).",
          "20 marks total: Criterion A (10 marks), Criterion B (5 marks), and Criterion C (5 marks).",
        ],
        answerIndex: 2,
        hints: [
          "Count all five criteria under the May 2026 Paper 2 update, where Criterion B is divided into two separate 5-mark strands.",
          "Multiply five equal 5-mark criteria to confirm the exact Paper 2 total.",
        ],
        explanation:
          "From May 2026 onward, IB Paper 2 is marked out of 25 marks across five equal 5-mark criteria: A (Knowledge, understanding & interpretation = 5), B1 (Analysis & evaluation = 5), B2 (Comparison & contrast = 5), C (Focus & organisation = 5), and D (Language = 5). A common trap is confusing Paper 2's 25-mark structure with Paper 1's 20-mark (SL) or 40-mark (HL) totals.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "paper2-comparative-prompts",
        question:
          "An **HL** candidate commits a translated novel to their **1,200–1,500-word HL Essay** (20 marks). How does that decision constrain the candidate's remaining **Individual Oral** and **Paper 2** work selections?",
        options: [
          "That translated novel is permanently locked out of both the Individual Oral and Paper 2 under the non-overlap firewall.",
          "That translated novel cannot appear in the Individual Oral, yet remains eligible for Paper 2 if paired with an English poem.",
          "That translated novel may still be reused in the Individual Oral because coursework tasks are internally moderated.",
          "Committing one translated novel to the HL Essay removes the need to include any translated work in the Individual Oral.",
        ],
        answerIndex: 0,
        hints: [
          "Inspect the Non-Overlap Firewall across all three studied-work assessments at HL: Individual Oral, HL Essay, and Paper 2.",
          "Remember that zero studied works may repeat across any of these three IB assessments.",
        ],
        explanation:
          "The IB non-overlap firewall applies across every studied-work assessment: once a text is committed to the 1,200–1,500-word HL Essay, it is permanently excluded from both the 40-mark Individual Oral (which still requires 1 English + 1 translated work) and Paper 2. A common HL planning trap is treating the HL Essay as isolated from IO and Paper 2 exclusions.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "paper2-comparative-prompts",
        question:
          "Inside the **C-A-F-E** Paper 2 prompt-deconstruction framework (*Command → Assumptions → Form divergence → Evidence*), what must a candidate map during the **Form divergence** step when pairing a play with a lyric poetry collection?",
        options: [
          "A chronological biography tracing when the playwright and poet were born and educated.",
          "A list of identical plot summaries showing that both texts share the exact same storyline.",
          "A word-for-word transcript of two long dramatic soliloquies without referencing poetic form.",
          "How live staging, dialogue, and proxemics construct meaning differently from poetic lineation, volta, and lyrical persona.",
        ],
        answerIndex: 3,
        hints: [
          "Focus on what makes comparing two *distinct literary mediums* analytically rich on Paper 2.",
          "Link medium-specific techniques directly to contrasting reader or audience effects.",
        ],
        explanation:
          "The Form divergence step maps how distinct mediums — theatrical staging, props, and dialogue versus stanza architecture, metre, volta, and lyrical persona — reshape a shared thematic concern into divergent audience effects. Students often fall into the trap of comparing only plot or theme while ignoring medium-specific craft.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper2-comparative-prompts",
        question:
          "Under the **May 2026 25-mark Paper 2** rubric (A: 5, B1: 5, B2: 5, C: 5, D: 5), a candidate writes incisive close readings of Novel 1 across pages 1–2 and Novel 2 across pages 3–4, adding only one brief comparative remark in the conclusion. Which diagnosis is most accurate?",
        options: [
          "Full marks across all five criteria because insightful close reading automatically secures comparison marks.",
          "Severe penalty exclusively in Criterion D because block paragraphs inevitably create grammatical errors.",
          "Relatively strong Criterion B1 (Analysis & Evaluation) paired with depressed Criterion B2 (Comparison & Contrast) and Criterion C.",
          "Zero marks in Criterion A because the essay discussed two novels from the same literary form.",
        ],
        answerIndex: 2,
        hints: [
          "Look closely at why May 2026 separates Criterion B1 (Analysis & Evaluation) from Criterion B2 (Comparison & Contrast).",
          "Consider how walling two works into separate halves harms sustained comparative interplay and cohesion.",
        ],
        explanation:
          "Because the May 2026 Paper 2 rubric evaluates Analysis & Evaluation (B1 = 5) separately from Comparison & Contrast (B2 = 5) alongside Focus & Organisation (C = 5), standalone close reading in two separate blocks can earn respectable B1 marks yet severely cap B2 and C. A major student trap is believing strong individual text analysis automatically guarantees top comparison marks.",
      },
      {
        id: "7-paper1-paper2-mastery-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "paper2-comparative-prompts",
        question:
          "An unseen Paper 2 prompt asks: *'Discuss how and to what effect silence operates in two works you have studied.'* If a candidate lists thematic motives for characters' silences but never analyses stylistic, structural, or staging craft, which criteria lose marks most sharply under the **May 2026** rubric?",
        options: [
          "Criterion D only, because discussing silence reduces overall academic vocabulary range.",
          "Criterion B1 (Analysis & Evaluation) and Criterion B2 (Comparison & Contrast), since 'how and to what effect' demands comparative craft evaluation.",
          "None of the criteria, provided both works genuinely contain scenes where characters stop speaking.",
          "Criterion C exclusively, because thematic lists always exceed the official Paper 2 word limit.",
        ],
        answerIndex: 1,
        hints: [
          "Decode the two halves of the prompt's command: 'how' (authorial craft/form) and 'to what effect' (reader/audience impact).",
          "Check which May 2026 Paper 2 criteria explicitly assess evaluating and comparing authorial choices.",
        ],
        explanation:
          "In Paper 2 prompts, 'how and to what effect' directly signals Criterion B1 (evaluating how authorial choices such as dramatic pauses, ellipsis, or narrative withholding operate) and Criterion B2 (comparing how each author's craft yields convergent or divergent effects). Treating 'how' as mere character-motive summary is a classic Band 3 ceiling trap.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 3 (15 Qs) — Criterion A–D Band 3→5 Diagnostics & Precision Craft
  // answerIndex spread: [0:3, 1:4, 2:4, 3:4]
  // ===========================================================================
  {
    id: "7-paper1-paper2-mastery-m3",
    title: "MCQ Paper 3 — Criterion A–D Band 5 Diagnostics & Craft Upgrades",
    level: "SL",
    questions: [
      {
        id: "7-paper1-paper2-mastery-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "An examiner comments: *'Your essay grasps the literal events accurately and offers relevant references, yet rarely probes the subtle ironies or larger thematic implications beneath the surface.'* Which IB criterion does this comment diagnose?",
        options: [
          "Criterion D — Language, register, and grammatical accuracy.",
          "Criterion C — Conceptual organisation and paragraph transitions.",
          "Criterion A — Understanding and interpretation of implications.",
          "Criterion B — Evaluative analysis of poetic metre and syntax.",
        ],
        answerIndex: 2,
        hints: [
          "Notice the exact rubric keywords: 'literal events', 'subtle ironies', 'larger thematic implications'.",
          "Which criterion separates literal meaning (Band 3) from insightful interpretation of implications (Band 5)?",
        ],
        explanation:
          "Criterion A evaluates knowledge, understanding, and interpretation — moving from literal comprehension (Band 3) to perceptive interpretation of subtleties and larger implications (Band 5).",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "An examiner writes: *'You spot alliteration, caesura, and extended metaphor accurately, but stop short of evaluating how effectively these choices shape the speaker's conflicted voice.'* Which criterion is capped by this habit?",
        options: [
          "Criterion B — Analysis and evaluation of authorial choices.",
          "Criterion A — Literal comprehension of the unseen passage.",
          "Criterion C — Cohesive conceptual focus across paragraphs.",
          "Criterion D — Academic vocabulary and sentence variety.",
        ],
        answerIndex: 0,
        hints: [
          "Look for the hallmark Band 3 trap known as 'technique-spotting'.",
          "Which criterion explicitly tests both *analysis* and *evaluation* of textual features?",
        ],
        explanation:
          "Naming devices without evaluating how they construct meaning or reader effect directly caps Criterion B ('Analysis and evaluation') in the middle band.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "An examiner notes: *'The commentary is clear overall, but colloquial expressions like \"kind of shows\" and repetitive verbs weaken critical precision.'* Which criterion does this feedback target?",
        options: [
          "Criterion A — Depth of textual interpretation.",
          "Criterion B — Evaluation of structural symbolism.",
          "Criterion C — Balance between two comparative works.",
          "Criterion D — Clarity, precision, register, and style of language.",
        ],
        answerIndex: 3,
        hints: [
          "Focus on 'colloquial expressions', 'repetitive verbs', and 'critical precision'.",
          "Which single criterion governs register, vocabulary accuracy, and syntactic style?",
        ],
        explanation:
          "Criterion D assesses language clarity, precision, accuracy, variety, and academic register — rewarding surgical analytical verbs over conversational hedging.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Read this unseen poetic line: *'We stacked our winter letters in a rusted biscuit tin.'* Which analytical sentence best achieves **Band 5 on Criterion B**?",
        options: [
          "The poet uses concrete imagery of a 'rusted biscuit tin' to create a vivid picture that engages the reader's imagination.",
          "Housing intimate 'winter letters' inside a corroded domestic container juxtaposes emotional tenderness with quiet decay, implying devotion eroded by neglect.",
          "In this line, the speaker tells the reader that they placed old seasonal correspondence inside a metal box.",
          "The author employs alliteration and tactile diction here to emphasise that the poem takes place during a cold season.",
        ],
        answerIndex: 1,
        hints: [
          "Apply the C-M-E chain: Choice → Mechanism → Psychological/Conceptual Effect.",
          "Reject vague catch-alls ('engages the reader's imagination'), literal paraphrase, and misapplied labels.",
        ],
        explanation:
          "Band 5 Criterion B evaluates how interlocking textual details ('winter letters' paired with 'rusted biscuit tin') operate together to imply an emotional tension — preserved tenderness quietly yielding to erosion.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Which replacement best upgrades the Band 3 phrase *'This contrast shows that the narrator is uncomfortable'* into **Band 5 Criterion D** academic register?",
        options: [
          "This contrast really makes the reader see a lot of discomfort inside the narrator.",
          "This big contrast clearly proves to everyone that the narrator feels bad here.",
          "This sharp juxtaposition externalises the narrator's suppressed unease and destabilises their composed facade.",
          "This contrast is a technique that highlights how the narrator does not like the situation.",
        ],
        answerIndex: 2,
        hints: [
          "Look for surgical analytical verbs (*externalises, destabilises*) paired with exact conceptual nouns.",
          "Eliminate vague filler ('really makes', 'big contrast', 'does not like').",
        ],
        explanation:
          "Replacing 'shows' with precise analytical verbs ('externalises', 'destabilises') simultaneously sharpens Criterion D register and deepens Criterion A/B interpretation.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Why does the IB Band 5 descriptor for Criterion A prize acknowledging **productive ambiguity** rather than forcing a single reductive moral?",
        options: [
          "Because IB examiners prefer indecisive essays that avoid stating any clear thesis statement.",
          "Because major literary works rarely contain any coherent themes, tensions, or formal patterns.",
          "Because listing several contradictory opinions automatically doubles your overall exam word count.",
          "Because rich literature holds competing truths in tension, and recognising complexity proves perceptive reading.",
        ],
        answerIndex: 3,
        hints: [
          "Does embracing ambiguity mean abandoning a thesis, or crafting a nuanced thesis that accounts for tension?",
          "Compare a simplistic moral ('greed is bad') against a nuanced reading of competing motives.",
        ],
        explanation:
          "A persuasive Band 5 argument maintains a clear conceptual thesis while honouring ironic tension, moral complexity, and unresolved ambiguity embedded in the text.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "A candidate's Paper 1 essay contains perceptive close-reading sentences, yet jumps erratically between unrelated devices inside each paragraph and drifts away from the guiding question halfway through. Which criterion suffers most directly?",
        options: [
          "Criterion D — Grammatical accuracy and vocabulary selection.",
          "Criterion C — Focus, coherence, and conceptual organisation.",
          "Criterion A — Literal understanding of individual sentences.",
          "Criterion B — Ability to recognise figurative devices.",
        ],
        answerIndex: 1,
        hints: [
          "Notice the symptoms: erratic jumps inside paragraphs + drifting off the guiding question.",
          "Which criterion evaluates 'effectively organized and cohesive; well focused'?",
        ],
        explanation:
          "Criterion C directly governs structural cohesion, logical progression of ideas, and sustained focus on the guiding question or prompt throughout the essay.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "In **Criterion B**, what concretely separates *evaluation* from basic *analysis*?",
        options: [
          "Evaluation judges how effectively and to what wider aesthetic, psychological, or ethical impact a writer's craft operates.",
          "Evaluation awards the published author a personal star rating based on whether the candidate enjoyed reading the book.",
          "Evaluation counts how many rhetorical terms appear per page without examining their contextual meaning.",
          "Evaluation replaces textual analysis with historical summaries of the century in which the writer lived.",
        ],
        answerIndex: 0,
        hints: [
          "IB literary evaluation is NEVER a personal book review ('I liked this poem').",
          "Think about judging the *effectiveness* and *consequences* of a writer's stylistic or structural choice.",
        ],
        explanation:
          "In IB Literature, evaluation is rigorous critical appraisal — assessing *how effectively* a technique achieves its unsettling, ironic, sympathetic, or structural impact on the reader.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Read this Band 3 sentence on an unseen drama cue (*'[She laughs softly, then locks the terrace bolt twice]'*): *'The stage direction shows she is nervous and creates suspense.'* Which revision upgrades **both Criterion A and Criterion B** simultaneously?",
        options: [
          "The playwright writes a very effective stage direction here that makes the audience feel suspenseful and worried.",
          "Because she locks the door twice after laughing, the audience understands literally that she wants the terrace secured.",
          "Using dramatic stage directions in square brackets is a common theatrical convention found in modern plays.",
          "Juxtaposing a gentle laugh with the compulsive double-bolting turns outward courtesy into palpable dread, visually implicating the audience in her unspoken threat.",
        ],
        answerIndex: 3,
        hints: [
          "Look for the revision that connects BOTH details in the cue (laugh + double-bolting) and evaluates the theatrical effect on spectators.",
          "Avoid vague 'creates suspense' or generic definitions of stage directions.",
        ],
        explanation:
          "Connecting the acoustic warmth ('laughs softly') against the repeated defensive gesture ('locks... twice') uncovers subtextual dread for Criterion A while evaluating visual theatrical craft for Criterion B.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Which phrase is a classic **Band 3 generic filler** that examiners advise cutting immediately during your 5-minute proofread?",
        options: [
          "'The abrupt caesura fractures the speaker's declarative certainty.'",
          "'The writer's ironic understatement strips the ceremony of grandeur.'",
          "'This clever device emphasises the point and makes the reader want to read on.'",
          "'Shifting into free indirect discourse narrows psychic distance between narrator and character.'",
        ],
        answerIndex: 2,
        hints: [
          "Spot the sentence that could be pasted into literally any essay on any book without changing a word.",
          "Specific craft mechanisms name exact psychological, tonal, or structural effects.",
        ],
        explanation:
          "'Emphasises the point and makes the reader want to read on' is interchangeable generic filler; replacing it with the specific psychological or tonal shift immediately strengthens Criteria B and D.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "How does the mark distribution of **Paper 1** (20 marks per essay) compare with **Paper 2** (30 marks)?",
        options: [
          "Paper 1 weights Criterion D twice as heavily as Criterion A; Paper 2 weights all four equally.",
          "Paper 1 weights Criteria A, B, C, and D equally at 5 each; Paper 2 doubles Criteria A and B to 10 each while keeping C and D at 5.",
          "Paper 1 awards 10 marks each to Criteria C and D; Paper 2 awards 15 marks each to A and B.",
          "Both Paper 1 and Paper 2 award 7.5 marks to every criterion to keep rubrics identical.",
        ],
        answerIndex: 1,
        hints: [
          "Add up Paper 1: 5 + 5 + 5 + 5 = 20. Now add up Paper 2: 10 + 10 + 5 + 5 = 30.",
          "Notice which two criteria expand to accommodate whole-work comparative demands on Paper 2.",
        ],
        explanation:
          "Paper 1 splits 20 marks evenly (A5, B5, C5, D5), whereas Paper 2 doubles Criterion A (10) and Criterion B (10) — keeping C (5) and D (5) — to reward sustained comparative understanding and craft evaluation across two whole works.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "paper1-hl-two-passages",
        question:
          "An HL candidate achieves 16/20 on Passage 1 (A4, B4, C4, D4) and 16/20 on Passage 2 (A4, B4, C4, D4). Another HL candidate achieves 19/20 on Passage 1 but runs out of time on Passage 2, earning 11/20 (A3, B2, C3, D3). Which statement accurately reflects their combined HL Paper 1 performance?",
        options: [
          "The second candidate scores higher overall because IB HL Paper 1 counts only your higher-scoring passage.",
          "Both candidates receive identical marks because examiners round Passage 2 up to match Passage 1.",
          "The first candidate leads by 2 marks overall (32/40 vs 30/40) because steady discipline across both essays outperforms lopsided perfectionism.",
          "The first candidate scores lower because neither essay reached 19/20 on any single criterion.",
        ],
        answerIndex: 2,
        hints: [
          "Sum both essays cleanly: 16 + 16 = 32, whereas 19 + 11 = 30.",
          "Remember that HL Paper 1 marks both passages independently out of 20 and sums them out of 40.",
        ],
        explanation:
          "HL Paper 1 sums both 20-mark essays equally (32/40 vs 30/40). Consistent high-Band-4/Band-5 execution across both forms beats pouring excessive time into Passage 1 at Passage 2's expense.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Why can quoting an obscure rhetorical label (e.g. *'polyptoton'* or *'asyndeton'*) without unpacking its contextual effect actually **hurt** a candidate's Band 5 ambitions?",
        options: [
          "Because IB Literature rubrics ban classical Greek rhetorical terminology in exam essays.",
          "Because using any technical term automatically reduces your Criterion D register mark.",
          "Because examiners only accept metaphor, simile, and personification on Paper 1.",
          "Because unanalysed jargon signals mechanical technique-spotting rather than genuine evaluation of how style shapes meaning.",
        ],
        answerIndex: 3,
        hints: [
          "Technical terms are valuable tools ONLY when paired with precise effect analysis.",
          "Think about how an examiner distinguishes authentic critical insight from memorised glossary name-dropping.",
        ],
        explanation:
          "Accurate terminology enhances precision when evaluated in context, but dropping rare labels without unpacking their psychological, rhythmic, or thematic function signals mechanical technique-spotting (Band 3).",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "During the final 5-minute proofread of a Paper 1 or Paper 2 essay, which targeted edit typically yields the fastest **Criterion D and B** lift?",
        options: [
          "Replacing vague verbs ('shows, uses, says') with surgical analytical verbs and trimming wordy filler clauses.",
          "Crossing out your conclusion and starting a brand-new fourth body paragraph in the margin.",
          "Adding three extra lines of plot summary to the introduction so the examiner knows the story.",
          "Rewriting every embedded 3-word quotation into a full 3-sentence block quote.",
        ],
        answerIndex: 0,
        hints: [
          "Five minutes is too short for structural demolition, but ideal for surgical lexical upgrades.",
          "Which quick edit sharpens precision, concision, and evaluative force simultaneously?",
        ],
        explanation:
          "Upgrading weak verbs ('shows' → 'ironises / externalises / destabilises') and pruning conversational filler takes seconds per sentence and visibly sharpens Criteria B and D.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "A Paper 2 candidate incorporates historical context about post-war society accurately, yet devotes an entire body paragraph to textbook history without quoting or analysing either literary work. How does an IB examiner assess that paragraph?",
        options: [
          "It earns automatic Band 5 on Criterion A because contextual breadth is prized above close reading.",
          "It dilutes Criterion C focus and contributes zero Criterion B craft analysis, since context must always serve textual interpretation.",
          "It counts as half a literary work, reducing the need to analyse the second studied text.",
          "It boosts Criterion D automatically because historical dates elevate academic formality.",
        ],
        answerIndex: 1,
        hints: [
          "Remember IB English A: Literature's core rule on historical context: avoid 'history-essay dumps'.",
          "Context only earns top marks when tied directly to how specific authorial choices engage with cultural tensions.",
        ],
        explanation:
          "Standalone historical summaries waste word space, weaken Criterion C focus, and earn zero Criterion B credit. Context belongs inside literary analysis only when explaining how specific craft choices respond to cultural tensions.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Which analytical verb upgrade best replaces the vague Band 3 phrase *'makes the reader feel'* to achieve **Band 5 Criterion D** precision?",
        options: [
          "'positions the audience to question' or 'implicates the reader in'.",
          "'really lets the audience sense a lot of' or 'kind of makes readers notice'.",
          "'tells everyone clearly' or 'gives the reader a very strong feeling about'.",
          "'forces the reader to enjoy' or 'keeps the audience hooked on the plot'.",
        ],
        answerIndex: 0,
        hints: [
          "Band 5 reader-response phrasing names an exact cognitive, ethical, or interpretive stance rather than generic emotion.",
          "Eliminate conversational hedges ('kind of', 'a lot of') and vague engagement clichés ('keeps the audience hooked').",
        ],
        explanation:
          "Precision phrases such as 'positions the audience to question', 'implicates the reader in', or 'unsettles expectations of' specify the exact critical effect of an authorial choice, lifting Criterion D and Criterion B together. Students often fall into the trap of replacing 'makes the reader feel' with equally vague 'hooks the reader' filler.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "A candidate spots enjambment in these unseen lines: *'She locked the orchard gate / behind her sister's coat.'* Which analytical sentence successfully passes the **'So What?' double-check** using the **C-M-E** chain?",
        options: [
          "The poet uses enjambment at the end of the first line, which keeps the rhythm flowing smoothly into line two.",
          "Enjambment is a poetic device where a sentence runs past a line break without terminal punctuation.",
          "Suspending the clause across the break briefly isolates 'locked the orchard gate' as a cold act of exclusion before the run-on phrase reveals quiet domestic trespass.",
          "By choosing enjambment here, the author emphasises the imagery of the orchard and engages the reader effectively.",
        ],
        answerIndex: 2,
        hints: [
          "Apply C-M-E: Choice (enjambment) → Mechanism (what the pause temporarily holds open or isolates) → Conceptual/Psychological Effect.",
          "Reject textbook definitions of enjambment and generic claims like 'keeps the rhythm flowing smoothly'.",
        ],
        explanation:
          "Passing the 'So What?' check means explaining how the specific line break works mechanically (briefly isolating the decisive 'locked the orchard gate') to generate a sharp psychological pivot when the next line lands. A pervasive Band 3 trap is claiming every enjambment simply 'makes the poem flow smoothly'.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "An examiner remarks: *'Each paragraph analyses valid details, yet every paragraph ends by restating your opening thesis verbatim instead of deepening the argument.'* Which criterion is capped by this mechanical habit?",
        options: [
          "Criterion A exclusively, because repeating a thesis proves misreading of literal events.",
          "Criterion C (Focus & Organisation), because Band 5 demands a cumulative, progressive conceptual arc.",
          "Criterion D exclusively, because repeating a thesis always introduces punctuation errors.",
          "Criterion B exclusively, because thesis statements are banned from appearing in body paragraphs.",
        ],
        answerIndex: 1,
        hints: [
          "Compare a static list of isolated points repeating the same thesis against a cumulative argument where each movement shifts or complicates the last.",
          "Identify which criterion evaluates organic transitions and progressive structural cohesion.",
        ],
        explanation:
          "Criterion C distinguishes Band 3 predictable listing (mechanically parroting the thesis at every paragraph's close) from Band 5 progressive architecture, where each movement complicates or deepens the preceding insight. Many students mistakenly believe copying their thesis word-for-word after every paragraph proves 'focus', when it actually signals static structure.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Read this unseen **Literary Non-Fiction** line: *'Our guidebook promised \"untouched authenticity\" three streets away from the desalination plant.'* Which revision best upgrades a Band 3 summary into **Band 5 Criteria A, B, and D**?",
        options: [
          "Isolating brochure diction ('untouched authenticity') beside industrial proximity ironises curated nostalgia and exposes selective blindness.",
          "The writer puts quotation marks around 'untouched authenticity' to highlight that the guidebook is inaccurate and misleads tourists.",
          "In this sentence, the author contrasts a guidebook description with a nearby water plant to show the town is quite modern.",
          "Through strong juxtaposition and persuasive irony, this line effectively emphasises the central message of the travel essay.",
        ],
        answerIndex: 0,
        hints: [
          "Look for interlocking craft evaluation (scare-quoted commercial diction + spatial juxtaposition), a conceptual implication (selective blindness of curated nostalgia), and surgical verbs ('isolating', 'ironises', 'exposes').",
          "Eliminate vague 'shows', 'emphasises the central message', or literal restatements.",
        ],
        explanation:
          "The Band 5 revision links two interlocking choices (scare-quoted commercial phrasing against concrete industrial proximity) using surgical verbs ('isolating', 'ironises', 'exposes') to uncover a deeper implication about tourism's selective blindness. A common student trap is stopping at literal contradiction ('the guidebook is inaccurate') or relying on generic 'emphasises the central message' filler.",
      },
      {
        id: "7-paper1-paper2-mastery-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "How does the rubric architecture of **Paper 1** (20 marks per essay) compare with the **May 2026 Paper 2** rubric (25 marks total)?",
        options: [
          "Paper 1 grades only Criteria A and B out of 10 each, whereas May 2026 Paper 2 introduces Criteria C and D.",
          "Both Paper 1 and May 2026 Paper 2 use identical 20-mark grids with four criteria of 5 marks each.",
          "May 2026 Paper 2 doubles Criterion D to 10 marks while keeping Criteria A, B, and C at 5 marks each.",
          "Paper 1 uses four 5-mark criteria (A–D = 20), whereas May 2026 Paper 2 uses five 5-mark criteria (A, B1, B2, C, D = 25).",
        ],
        answerIndex: 3,
        hints: [
          "Recall Paper 1's four criteria (5 + 5 + 5 + 5 = 20 per essay) versus May 2026 Paper 2's five criteria (5 + 5 + 5 + 5 + 5 = 25).",
          "Notice which specific skill receives its own dedicated 5-mark strand (B2) on Paper 2.",
        ],
        explanation:
          "Each Paper 1 essay awards 20 marks across four 5-mark criteria (A, B, C, D), whereas May 2026 Paper 2 awards 25 marks across five 5-mark criteria — splitting craft into B1 (Analysis & Evaluation = 5) and B2 (Comparison & Contrast = 5) alongside A (5), C (5), and D (5). A common trap is assuming Paper 2 has the same 20-mark grid as Paper 1 or overlooking B2 as an independent 5-mark band.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 4 (20 Qs) — Paper 1 Close-Reading Craft, Form Switching & Architecture
  // answerIndex spread: [0:5, 1:5, 2:5, 3:5]
  // ===========================================================================
  {
    id: "7-paper1-paper2-mastery-m4",
    title: "MCQ Paper 4 — Paper 1 Close-Reading Craft, Form Switching & Architecture",
    level: "SL",
    questions: [
      {
        id: "7-paper1-paper2-mastery-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "paper1-guiding-question-planning",
        question:
          "What combined percentage of the final IB Diploma English A: Literature grade is determined by the **external examinations** (Paper 1 and Paper 2 together) at **SL** versus **HL**?",
        options: [
          "60% at SL (Paper 1: 30%, Paper 2: 30%) and 70% at HL (Paper 1: 40%, Paper 2: 30%).",
          "50% at SL (Paper 1: 25%, Paper 2: 25%) and 50% at HL (Paper 1: 25%, Paper 2: 25%).",
          "70% at SL (Paper 1: 35%, Paper 2: 35%) and 60% at HL (Paper 1: 35%, Paper 2: 25%).",
          "80% at SL (Paper 1: 40%, Paper 2: 40%) and 65% at HL (Paper 1: 35%, Paper 2: 30%).",
        ],
        answerIndex: 2,
        hints: [
          "Recall that HL adds the 20% HL Essay and lowers the Individual Oral from 30% (SL) to 20% (HL).",
          "Sum Paper 1 (35%) and Paper 2 (35% SL / 25% HL) separately for each level.",
        ],
        explanation:
          "External exams account for 70% at SL (Paper 1: 35% + Paper 2: 35%, with 30% IO) and 60% at HL (Paper 1: 35% + Paper 2: 25%, with 20% IO + 20% HL Essay). A frequent trap is assuming HL's longer Paper 1 raises its percentage weight above SL's 35%.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Across the **75-minute SL Paper 1** examination, which time breakdown best aligns with the recommended conceptual planning pipeline?",
        options: [
          "15 minutes active reading and conceptual planning, 55 minutes focused writing, and 5 minutes proofreading.",
          "2 minutes quick skimming, 71 minutes continuous chronological drafting, and 2 minutes checking spelling.",
          "30 minutes annotating every line in detail, 45 minutes drafting, and 0 minutes left for a conclusion.",
          "10 minutes writing an introduction immediately, 60 minutes summarising paragraphs, and 5 minutes counting words.",
        ],
        answerIndex: 0,
        hints: [
          "Reserve non-negotiable upfront planning time (15 minutes) AND a brief final proofreading buffer.",
          "Check that planning + writing + checking sums cleanly to 75 minutes.",
        ],
        explanation:
          "The optimal SL Paper 1 budget allocates 15 minutes to C-A-M-T planning, 55 minutes to structured analytical writing, and 5 minutes to surgical proofreading. Students commonly fall into the trap of writing at minute 2 to gain extra pages, which instead causes chronological drift and lower Criterion C marks.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Read this unseen **Drama** micro-extract (*The Auctioneer's Assistant*): *'[A single overhead spot illuminates a hairline-cracked teacup. CLARA sets down the catalogue; MARCUS interrupts before she reads Lot 14.]'* Which analytical lens directly respects this literary form?",
        options: [
          "Tracing how the omniscient narrator's free indirect discourse softens Clara's private thoughts.",
          "Measuring the quatrain rhyme scheme and iambic pentameter running beneath the dialogue.",
          "Evaluating the travel writer's retrospective persona and statistical truth-claims about auctions.",
          "Analysing how focused lighting, symbolic props, and interrupted speech stage sudden tension for spectators.",
        ],
        answerIndex: 3,
        hints: [
          "Notice the bracketed performance cues: spotlighting, handling a cracked prop, and dialogue interruption.",
          "Reject prose narration, poetic prosody, and non-fiction rhetoric.",
        ],
        explanation:
          "Drama operates in three-dimensional theatrical space: focused spotlighting isolates the 'hairline-cracked teacup' as a visual emblem of fragility while Marcus's interruption enacts power friction live on stage. A frequent trap is discussing a dramatic extract as flat prose and forgetting lighting, props, and vocal timing.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper1-guiding-question-planning",
        question:
          "A Paper 1 guiding question reads: *'How do narrative pacing and domestic imagery expose the protagonist's quiet disillusionment?'* A candidate analyses domestic imagery deeply yet ignores narrative pacing altogether. What rubric consequence follows?",
        options: [
          "Full Band 5 on every criterion, because answering half a guiding question is automatically sufficient.",
          "Capped Criterion C focus and incomplete Criterion B evaluation, because half the craft anchor went unaddressed.",
          "Automatic zero on Criterion D, because omitting pacing causes informal academic register.",
          "Bonus marks on Criterion A, because narrowing focus to a single device proves originality.",
        ],
        answerIndex: 1,
        hints: [
          "Check the Exam Mistakes section on neglecting the formal aspect named in the guiding question.",
          "Think about how addressing only one half of a paired craft anchor affects structural focus under Criterion C and craft breadth under Criterion B.",
        ],
        explanation:
          "When a guiding question pairs two formal lenses ('narrative pacing and domestic imagery'), neglecting pacing leaves half the prompt's craft anchor unexamined, weakening Criterion C focus and limiting Criterion B's evaluation of interlocking authorial choices. A common exam mistake is chasing only the easiest feature (imagery) while skipping structural craft (pacing).",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Read these unseen poetic lines: *'By noon the census clerk has inked our valley flat / yet orchards climb the contour lines in stubborn green.'* Which paragraph plan demonstrates **conceptual grouping** rather than chronological summary?",
        options: [
          "Movement 1: Bureaucratic flattening through clerical diction; Movement 2: Organic defiance via kinetic nature imagery; Movement 3: Syntactic pivot ('yet') pitting paper maps against living terrain.",
          "Paragraph 1: Explain the first seven words of line one; Paragraph 2: Explain the final three words; Paragraph 3: Paraphrase line two.",
          "Paragraph 1: Define what a census clerk does historically; Paragraph 2: Describe apple orchards in detail; Paragraph 3: Summarise the poem's literal plot.",
          "Paragraph 1: List metaphors without context; Paragraph 2: List verbs alphabetically; Paragraph 3: Restate the guiding question verbatim.",
        ],
        answerIndex: 0,
        hints: [
          "Look for conceptual headings that link specific authorial mechanisms to tension across the lines.",
          "Eliminate linear word-by-word walkthroughs, historical definitions, and bare device lists.",
        ],
        explanation:
          "Conceptual grouping organises evidence around thematic and technical tensions — clerical flattening, kinetic natural defiance, and the syntactic pivot 'yet' — allowing cross-linking across the extract. Students often fall into the trap of chopping a short poem into left-to-right chunks, which traps Criterion C in Band 3.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "paper1-hl-two-passages",
        question:
          "On HL Paper 1, Passage 1 is a **Literary Non-Fiction** essay and Passage 2 is a **Poem**. At minute 65, what exact toolkit switch must the HL candidate execute?",
        options: [
          "Carry rhetorical logos and anecdote analysis directly into the poem while ignoring its lineation.",
          "Shed imagery analysis completely and focus purely on the poet's documented historical biography.",
          "Activate dramatic lighting, stage blocking, and offstage sound effects as the poem's primary craft.",
          "Shed non-fiction persuasion and truth-claims, and activate metre, caesura, enjambment, volta, acoustic texture, and lyrical persona.",
        ],
        answerIndex: 3,
        hints: [
          "Use the Rapid Form-Toolkit Switching table for shifting into Poetry at minute 65.",
          "Distinguish the lyrical persona and prosodic/acoustic craft of poetry from essay rhetoric or stagecraft.",
        ],
        explanation:
          "Switching from Literary Non-Fiction into Poetry requires shedding rhetorical persuasion and empirical truth-claims and activating poetic architecture: form/metre, caesura, enjambment, volta, acoustic texture (sibilance/plosives), and lyrical persona. A common HL trap is analysing a lyric speaker as though they were an essayist arguing literal facts.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper1-guiding-question-planning",
        question:
          "A candidate drafts this Paper 1 thesis: *'The playwright uses stage directions and dialogue to show conflict between siblings.'* What specific deficiency keeps this thesis stuck in **Band 3**?",
        options: [
          "It names the literary form ('playwright') instead of referring neutrally to 'the author'.",
          "It is slightly shorter than forty words and omits biographical dates about the dramatist.",
          "It merely restates the guiding question without articulating a specific tension, craft mechanism, or conceptual implication.",
          "It mentions two technical features rather than concentrating exclusively on a single prop.",
        ],
        answerIndex: 2,
        hints: [
          "Compare a Band 3 restatement ('uses X to show Y') with a Band 5 thesis that captures tension, irony, or progression.",
          "Ask: could this thesis be pasted onto almost any family play ever written?",
        ],
        explanation:
          "A Band 3 thesis simply echoes the guiding question with a vague verb ('shows conflict'). Elevating it to Band 5 requires specifying *how* interlocking stage cues and dialogue expose a nuanced tension — such as brittle courtesy masking inherited resentment. Many students mistake restating the prompt cleanly for making an arguable thesis claim.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "paper1-hl-two-passages",
        question:
          "An **HL Paper 1** exam begins at **09:15** and finishes at **11:30** (135 minutes). Following the strict **65 + 65 + 5** protocol, what are the exact clock times for **Essay 2 planning** and **Essay 2 writing**?",
        options: [
          "Essay 2 planning: 10:15–10:30; Essay 2 writing: 10:30–11:30 (with no final buffer).",
          "Essay 2 planning: 10:20–10:35; Essay 2 writing: 10:35–11:25 (leaving 11:25–11:30 to check both scripts).",
          "Essay 2 planning: 10:30–10:45; Essay 2 writing: 10:45–11:25 (spending 75 minutes on Essay 1).",
          "Essay 2 planning: 10:20–10:25; Essay 2 writing: 10:25–11:20 (reserving 10 minutes at the end).",
        ],
        answerIndex: 1,
        hints: [
          "Add 65 minutes to 09:15 first to locate the minute-65 hard stop for Essay 1.",
          "Add 15 minutes for Essay 2's full planning window (palette cleanse + plan), then 50 minutes for Essay 2 writing.",
        ],
        explanation:
          "09:15 + 65 minutes = 10:20 (hard stop on Essay 1). Essay 2 then uses 10:20–10:35 (15 minutes for palette cleanse and conceptual planning) and 10:35–11:25 (50 minutes writing), preserving 11:25–11:30 (5 minutes) to proofread both scripts. A common trap is adding 60 minutes instead of 65 or cutting Essay 2's planning to 5 minutes.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Read this unseen **Prose Fiction** sentence: *'She thanked the landlord twice for the \"generous\" skylight, though its rusted latch had not budged since the blizzard of ninety-four.'* How do **scare-quoted diction** and **temporal detail** operate together?",
        options: [
          "They prove the narrator is genuinely impressed by the landlord's charitable home renovations.",
          "They introduce historical weather statistics purely to establish a factual documentary setting.",
          "They demonstrate poetic metre and theatrical staging inside a domestic apartment scene.",
          "They undercut spoken gratitude with dry focalised irony, exposing polite deference masking material neglect.",
        ],
        answerIndex: 3,
        hints: [
          "Contrast the quoted adjective 'generous' and doubled thanks against the decades-long 'rusted latch'.",
          "Think about how close third-person narration registers unspoken scepticism beneath outward courtesy.",
        ],
        explanation:
          "Setting the landlord's self-congratulatory adjective ('generous') inside quotation marks and juxtaposing it with a latch frozen 'since the blizzard of ninety-four' exposes sharp focalised irony: the tenant's doubled thanks reflect economic vulnerability rather than sincere appreciation. A common trap is taking the polite dialogue literally and missing the narrator's ironic critique.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "paper1-hl-two-passages",
        question:
          "Why does the HL **65 + 65 + 5** protocol schedule a deliberate **1-minute mental palette cleanse** right at minute 65 before annotating Passage 2?",
        options: [
          "To clear Essay 1's form-specific vocabulary so candidates approach Passage 2's distinct literary form with fresh analytical eyes.",
          "To give candidates time to rewrite Essay 1's introduction and add extra block quotations.",
          "To check whether both unseen passages can be combined into one 40-mark comparative essay.",
          "To let candidates skip Essay 2's conceptual planning phase and start drafting at minute 66.",
        ],
        answerIndex: 0,
        hints: [
          "Remember that HL Passage 1 and Passage 2 are always drawn from two *different* literary forms.",
          "Consider what cognitive error occurs when you dive straight from a poem into a drama script without pausing.",
        ],
        explanation:
          "A brief 30–60 second reset between essays prevents form carryover — stopping you from analysing a drama script like a short story or a non-fiction essay like a lyric poem — before dedicating minutes 66–80 to a fresh conceptual plan. The classic trap is rushing immediately into Passage 2 while still trapped inside Essay 1's analytical vocabulary.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Before writing in the answer booklet, a student writes three margin headings on the question paper: *'Beginning — Arrival'*, *'Middle — Argument'*, and *'End — Departure'*. According to Band 5 Paper 1 strategy, what must the student do immediately?",
        options: [
          "Keep those headings unchanged because every well-organised essay mirrors narrative chronology.",
          "Merge all three headings into a single long body paragraph to avoid transitions entirely.",
          "Rewrite the headings as three conceptual tensions linking craft to meaning across the whole passage.",
          "Replace the headings with three isolated device names: 'Metaphor', 'Simile', and 'Alliteration'.",
        ],
        answerIndex: 2,
        hints: [
          "Recall the guide's margin-heading litmus test for Criterion C.",
          "Beware of BOTH chronological headings ('Beginning / Middle / End') AND isolated technique-bucket headings ('Metaphor / Simile').",
        ],
        explanation:
          "If any margin heading reads 'Beginning', 'Middle', or 'End', rewriting it immediately into a conceptual tension (e.g. 'Surface civility masking spatial alienation') forces holistic cross-referencing across the passage. A sneaky secondary trap is swapping chronology for pure device-bucket headings ('Metaphor', 'Simile'), which still fractures conceptual progression.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "paper1-hl-two-passages",
        question:
          "When switching from **Drama** (Passage 1) to a **Literary Non-Fiction** memoir extract (Passage 2) at minute 65, why is distinguishing the **experiencing self** from the **retrospective persona** essential?",
        options: [
          "Because literary non-fiction forbids any figurative language or rhythmic syntax in retrospective passages.",
          "Because memoir generates irony, pathos, and moral insight from the gap between past perception and present reflection.",
          "Because examining persona lets the candidate verify whether the memoirist's biographical dates are historically accurate.",
          "Because non-fiction essays are graded exclusively on Criterion A without assessing authorial craft.",
        ],
        answerIndex: 1,
        hints: [
          "Compare what the younger self understood *during* the event versus what the older writer recognises *while writing*.",
          "Remember that Literary Non-Fiction is assessed on the exact same 20-mark A–D rubric as Poetry, Drama, and Prose Fiction.",
        ],
        explanation:
          "In memoir and personal essays, meaning often emerges from the cognitive and emotional distance between the naive experiencing self and the reflective retrospective persona shaping memory through syntax and tone. A frequent trap is treating non-fiction as transparent factual reporting instead of crafted literary voice.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Read this unseen **Drama** cue: *'[Rain lashes the tin roof. MATEO lays three passport stubs beside a half-peeled orange. Neither speaks until the kettle whistles.]'* How do **sound design** and **juxtaposed props** generate theatrical subtext?",
        options: [
          "Pairing bureaucratic transit documents with an interrupted domestic ritual amidst storm noise externalises suspended displacement before dialogue begins.",
          "The rain and kettle whistle act purely as realistic background sound effects with no link to character tension.",
          "Laying passport stubs beside an orange demonstrates the playwright's use of free indirect discourse and omniscient voice.",
          "Silence before the kettle whistles shows that neither character holds any unresolved conflict worth dramatising.",
        ],
        answerIndex: 0,
        hints: [
          "Examine the visual contrast between 'three passport stubs' (mobility/bureaucracy) and a 'half-peeled orange' (arrested everyday domesticity).",
          "Consider what the enclosing storm noise and prolonged silence communicate to an audience watching the stage.",
        ],
        explanation:
          "Before a single word is spoken, juxtaposed props ('passport stubs' beside an abandoned 'half-peeled orange') and enclosing acoustic framing ('rain lashes', waiting for the 'kettle whistles') visually and sonically externalise suspended departure. A common trap is dismissing silent stage directions as mere scenery instead of primary dramatic craft.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Justify",
        guideRef: "paper1-hl-two-passages",
        question:
          "During **HL Paper 1**, a candidate loses track of time decoding a knotty metaphor in Passage 1 (Poetry) and realises at **minute 24** they have not begun drafting Essay 1. Which adjustment best protects their combined **40-mark** score?",
        options: [
          "Extend Essay 1 to minute 85 so the drafting window still lasts a full hour, then skip planning on Passage 2.",
          "Abandon the conceptual outline immediately and write a frantic stanza-by-stanza paraphrase of Passage 1.",
          "Streamline Essay 1 to three crisp conceptual movements written in 41 minutes, enforcing the minute-65 hard stop to protect Passage 2.",
          "Leave Passage 1 unfinished with two paragraphs and switch immediately to Passage 2 at minute 25.",
        ],
        answerIndex: 2,
        hints: [
          "Calculate how many writing minutes remain before the minute-65 hard stop: 65 − 24 = 41 minutes.",
          "Ask whether sacrificing Passage 2's planning window is ever worth chasing marginal extra words on Passage 1.",
        ],
        explanation:
          "With 41 focused minutes left before minute 65, streamlining Essay 1 to three dense conceptual movements plus a brief synthesis conclusion keeps Essay 1 in high bands while protecting Passage 2's full 65-minute allocation. The costly trap is letting an early overrun cascade into minute 85 and wrecking Passage 2.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper1-guiding-question-planning",
        question:
          "In an unseen **Literary Non-Fiction** essay, a sprawling 45-word hypotactic sentence describing municipal permits ends abruptly with three clipped paratactic fragments: *'Forms stamped. Gates shut. Season over.'* Which evaluation hits **Band 5 Criterion B**?",
        options: [
          "The author uses short sentences at the end to vary sentence length and keep the reader interested.",
          "Mixing long and short sentences shows the writer lacked enough time to link the final three ideas smoothly.",
          "The passage shifts from prose into dramatic stage directions to mimic actors speaking on a theatre stage.",
          "Contrasting tangled bureaucratic hypotaxis with blunt paratactic verdicts enacts how prolonged red tape culminates in abrupt institutional finality.",
        ],
        answerIndex: 3,
        hints: [
          "Connect syntactic form directly to bureaucratic experience: winding subordination vs sudden clipped closure.",
          "Reject generic 'keeps the reader interested' filler and literal misreadings of authorial intent.",
        ],
        explanation:
          "Evaluating syntax as mimetic craft — tangled hypotaxis mirroring procedural delay before clipped parataxis ('Forms stamped. Gates shut. Season over.') delivers ruthless closure — unites Mechanism and Effect for Band 5 Criterion B. Students commonly fall into the trap of saying short sentences simply 'add impact' or 'vary length'.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Examine",
        guideRef: "paper1-hl-two-passages",
        question:
          "Around **minute 80** of HL Paper 1, cognitive fatigue peaks and many candidates feel an intense urge to skip Passage 2's conceptual outline and 'just start writing'. Why is yielding to that impulse the #1 HL Paper 1 score killer?",
        options: [
          "Because IB examiners inspect rough planning sheets and deduct five marks automatically if no plan exists.",
          "Because writing unplanned under fatigue triggers chronological drift and thin evaluation across Criteria A, B, and C.",
          "Because skipping planning prevents candidates from quoting exact line numbers on the exam paper.",
          "Because unplanned essays always finish thirty minutes early and leave half the answer booklet empty.",
        ],
        answerIndex: 1,
        hints: [
          "Remember that rough outlines themselves are not separately graded — their value lies in what they do to your essay's structure and thinking.",
          "Trace what happens to conceptual cohesion and depth when a tired mind improvises paragraph by paragraph.",
        ],
        explanation:
          "Under hour-two fatigue, an unplanned brain defaults to reactive sentence-by-sentence paraphrase, depressing Criteria A, B, and C simultaneously; investing 14–15 minutes in a crisp 3-movement outline prevents rambling and keeps Essay 2 near Band 5. A common myth is that 'just writing' saves time, when it actually burns time on unfocused summary.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Construct",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Read these unseen poetic lines: *'My grandfather weighed storms by the ache in his wrist / before glass barometers hung in the hall.'* Which topic sentence best follows the **Band 5 Topic Sentence Formula** (*Conceptual claim + authorial mechanism + shift/nuance*)?",
        options: [
          "In the opening couplet, the poet mentions a grandfather's wrist and then introduces glass barometers in line two.",
          "The poet uses concrete imagery and a metaphor about weighing storms to make the grandfather seem very experienced.",
          "By juxtaposing bodily intuition ('ache in his wrist') with sterile instrumentation ('glass barometers'), the speaker frames technological progress as a quiet erosion of embodied knowledge.",
          "This couplet contrasts an older generation with modern household objects to show that times have changed significantly.",
        ],
        answerIndex: 2,
        hints: [
          "Check for all three elements: an arguable conceptual claim, specific authorial mechanism with micro-quotes, and a nuanced shift/implication.",
          "Eliminate chronological narration, vague 'very experienced' phrasing, and broad clichés ('times have changed').",
        ],
        explanation:
          "The Band 5 topic sentence pairs embedded micro-quotations ('ache in his wrist' vs 'glass barometers') with an evaluative mechanism ('juxtaposing bodily intuition... with sterile instrumentation') to advance a sharp conceptual claim about embodied knowledge versus modern detachment. A frequent trap is settling for truisms like 'times have changed'.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "paper1-hl-two-passages",
        question:
          "Why does streamlining **HL Essay 2** into **three dense, evaluative conceptual movements** consistently outscore forcing five sprawling paragraphs under second-hour fatigue?",
        options: [
          "Because IB Paper 1 regulations impose a strict maximum limit of three body paragraphs per essay.",
          "Because shorter essays avoid complex analytical vocabulary and therefore prevent Criterion D spelling slips.",
          "Because three movements allow candidates to ignore the guiding question and write solely about imagery.",
          "Because IB criteria reward sustained craft evaluation and cohesive progression rather than raw page count.",
        ],
        answerIndex: 3,
        hints: [
          "Does the IB rubric award extra marks for sheer page length or for depth of interpretation, evaluation, and cohesion?",
          "Compare three richly developed C-M-E movements against five hurried, descriptive paragraphs.",
        ],
        explanation:
          "IB examiners grade holistically on interpretive depth under Criterion A, evaluative craft synthesis under Criterion B, cohesive focus under Criterion C, and lexical precision under Criterion D — never by paragraph quota. A common trap under fatigue is equating length with quality and diluting analytical rigour across five thin paragraphs.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "paper1-guiding-question-planning",
        question:
          "Read this unseen **Prose Fiction** sentence: *'The surveyors drove yellow stakes along the ditch on Tuesday; by autumn, children could no longer remember where the footbridge had stood.'* How does **temporal ellipsis** across the semicolon generate meaning?",
        options: [
          "Compressing months of demolition into a single semicolon dramatises how swiftly bureaucratic redevelopment erases communal memory.",
          "Skipping from Tuesday to autumn proves the narrator forgot the middle events of the story and rushed the plot.",
          "Placing a semicolon between two clauses creates regular poetic metre typical of classical lyric sonnets.",
          "Mentioning yellow stakes and children together suggests the community eagerly celebrated the new footbridge.",
        ],
        answerIndex: 0,
        hints: [
          "Notice what disappears silently inside the semicolon gap between 'on Tuesday' and 'by autumn'.",
          "Connect that sudden jump in time (temporal ellipsis) to the collective forgetting of the footbridge.",
        ],
        explanation:
          "By leaping abruptly from Tuesday's survey stakes to autumn's collective amnesia across a single semicolon, temporal ellipsis mimics the effortless speed with which redevelopment effaces lived local history. Students often overlook punctuation and temporal pacing, treating the sentence purely as a literal plot update.",
      },
      {
        id: "7-paper1-paper2-mastery-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Justify",
        guideRef: "paper1-hl-two-passages",
        question:
          "During the **final 5-minute buffer (minutes 130–135)** of HL Paper 1, which diagnostic checklist delivers the highest mark return across **both** unseen essays?",
        options: [
          "Adding a brand-new fourth body paragraph to Essay 1 in the margin while leaving Essay 2 unproofread.",
          "Verifying both essays resolve their guiding questions in complete conclusions, checking embedded micro-quotes, and upgrading weak verbs.",
          "Counting exact word totals on every page and underlining every literary term in red ink.",
          "Rewriting Essay 2's opening introduction from scratch to match Essay 1's literary form vocabulary.",
        ],
        answerIndex: 1,
        hints: [
          "Remember you have just 5 minutes to cover TWO complete scripts — prioritise fast, high-impact checks across both.",
          "Target Criterion C (complete guiding-question alignment), Criterion A (accurate quotes), and Criterion D (surgical verbs).",
        ],
        explanation:
          "Five minutes is ideal for surgical cross-script quality control: confirming both essays land cohesive conclusions answering their respective guiding questions, verifying micro-quotation accuracy, and swapping vague 'shows/uses' verbs for sharper analytical verbs. A frequent trap is spending all five minutes cramming an unplanned margin paragraph onto Essay 1.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 5 (20 Qs) — Paper 2 May 2026 Rubric, Comparative Craft & Closed Book
  // answerIndex spread: [0:5, 1:5, 2:5, 3:5]
  // ===========================================================================
  {
    id: "7-paper1-paper2-mastery-m5",
    title: "MCQ Paper 5 — Paper 2 May 2026 Rubric, Comparative Craft & Closed Book",
    level: "SL",
    questions: [
      {
        id: "7-paper1-paper2-mastery-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "paper2-comparative-prompts",
        question:
          "Under the **May 2026 IB Paper 2** rubric (25 marks total), which five assessment criteria are each weighted equally at **5 marks**?",
        options: [
          "A (Plot Recall), B1 (Historical Context), B2 (Biography), C (Word Count), and D (Spelling).",
          "A (Knowledge, Understanding & Interpretation), B1 (Analysis & Evaluation), B2 (Comparison & Contrast), C (Focus & Organisation), and D (Language).",
          "A (Personal Reflection), B1 (Quotation Length), B2 (Genre Identification), C (Introduction), and D (Handwriting).",
          "A (Knowledge & Interpretation), B1 (Oral Delivery), B2 (Global Issues), C (Outline Quality), and D (Vocabulary).",
        ],
        answerIndex: 1,
        hints: [
          "Notice how Criterion B is split into two distinct 5-mark strands under May 2026 Paper 2.",
          "Eliminate criteria that belong to the Individual Oral (Global Issues / Oral Delivery) or non-IB myths (Word Count / Biography).",
        ],
        explanation:
          "May 2026 Paper 2 assesses five equal 5-mark criteria totaling 25 marks: A (Knowledge, Understanding & Interpretation), B1 (Analysis & Evaluation), B2 (Comparison & Contrast), C (Focus & Organisation), and D (Language). A common trap is confusing Paper 2's criteria with the Individual Oral's Global Issue focus.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "paper2-comparative-prompts",
        question:
          "A candidate sits **May 2026 Paper 2** (25 marks total) and earns **A: 4/5**, **B1: 5/5**, **B2: 4/5**, **C: 5/5**, and **D: 4/5**. What is their exact mark and percentage score?",
        options: [
          "22/25 (82%), because Criterion B1 and Criterion B2 are averaged into one 5-mark score.",
          "20/25 (80%), because Criterion D does not count toward the final Paper 2 total.",
          "21/25 (84%), because comparative essays cap Criterion C at 4 out of 5 marks.",
          "22/25 (88%), calculated by summing all five independent 5-mark criteria directly.",
        ],
        answerIndex: 3,
        hints: [
          "Add all five criterion marks directly: 4 + 5 + 4 + 5 + 4.",
          "Convert a score out of 25 to a percentage by multiplying by 4.",
        ],
        explanation:
          "Every May 2026 Paper 2 criterion contributes independently out of 5: 4 + 5 + 4 + 5 + 4 = 22/25, and 22 × 4 = 88%. Students sometimes miscalculate percentages by forgetting that B1 and B2 are two separate 5-mark criteria rather than an averaged single band.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "paper2-comparative-prompts",
        question:
          "Which summary accurately lists all four **HL IB Diploma English A: Literature** assessment components under the **May 2026** structure?",
        options: [
          "Paper 1 (35%, 40m), Paper 2 (25%, 25m), Individual Oral (20%, 40m, 10+5 min), and HL Essay (20%, 20m, 1,200–1,500 words).",
          "Paper 1 (35%, 20m), Paper 2 (35%, 25m), Individual Oral (30%, 40m, 10+5 min), and no HL Essay.",
          "Paper 1 (30%, 40m), Paper 2 (30%, 20m), Individual Oral (20%, 30m, 15+5 min), and HL Essay (20%, 25m, 2,000 words).",
          "Paper 1 (40%, 40m), Paper 2 (20%, 20m), Individual Oral (20%, 40m, 10+5 min), and HL Essay (20%, 15m, 800–1,000 words).",
        ],
        answerIndex: 0,
        hints: [
          "Verify that HL has four components summing to 100%: 35% + 25% + 20% + 20%.",
          "Check exact component totals: HL Paper 1 = 40m, May 2026 Paper 2 = 25m, IO = 40m (10+5 min), HL Essay = 20m (1,200–1,500 words).",
        ],
        explanation:
          "HL IB English A: Literature comprises Paper 1 (35%, 40 marks), May 2026 Paper 2 (25%, 25 marks), Individual Oral (20%, 40 marks, 10 min + 5 min), and HL Essay (20%, 20 marks, 1,200–1,500 words). A frequent trap is mixing up SL's 35% Paper 2 / 30% IO split with HL's 25% Paper 2 / 20% IO / 20% HL Essay split.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "paper2-comparative-prompts",
        question:
          "During Step 1 of unseen Paper 2 prompt deconstruction (*Decode the Command & Scope*), which prompt opening specifically requires weighing limits, qualifications, and counter-evidence rather than agreeing unconditionally?",
        options: [
          "'List three major themes shared by two works you have studied...'",
          "'Describe the historical setting of two works you have studied...'",
          "'To what extent do two works you have studied suggest that...'",
          "'Identify the opening scenes in two works you have studied...'",
        ],
        answerIndex: 2,
        hints: [
          "Check which command phrase explicitly invites an evaluative judgement of degree.",
          "Think about how a Band 5 thesis responds by balancing where the claim holds against where the texts resist it.",
        ],
        explanation:
          "'To what extent...' explicitly demands weighing how far the proposition holds alongside limits, ironies, and counter-evidence across both works. A widespread student trap is treating 'To what extent' as a disguised yes/no prompt and agreeing unconditionally without testing its limits.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "paper2-comparative-prompts",
        question:
          "An SL student analysed a translated drama and an English novel in their 15-minute **Individual Oral**. On exam day, a Paper 2 prompt fits that translated drama brilliantly. Under IB regulations, what applies?",
        options: [
          "The student may use the translated drama in Paper 2 if they discuss a completely different theme from their IO.",
          "The student may reference the translated drama briefly as a third supplementary text in the conclusion.",
          "The student may reuse the translated drama provided their second Paper 2 work is an unseen poem.",
          "The translated drama is strictly barred from Paper 2 because IB records lock out all Individual Oral works.",
        ],
        answerIndex: 3,
        hints: [
          "Remember that the non-overlap rule has zero exceptions for changing themes or pairings.",
          "IB centres officially log every candidate's IO (and HL Essay) works against external exam scripts.",
        ],
        explanation:
          "IB assessment regulations enforce an absolute non-overlap rule: neither Individual Oral work (nor the HL Essay work at HL) may be reused in Paper 2 under any thematic pretext, and violating the rule jeopardises credit for the duplicated text. Believing 'different theme = allowed' is one of the costliest IB procedural traps.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "paper2-comparative-prompts",
        question:
          "Inside a **Closed-Book Evidence Toolkit** for Paper 2, why is revising **key structural pivots** (opening scene/line, turning points, climax, ending) alongside 12–15 micro-quotations far superior to memorising three long speeches?",
        options: [
          "Because Paper 2 rubrics forbid direct quotations and accept only broad plot paraphrases.",
          "Because structural pivots and 2–6 word phrases unlock flexible craft evaluation across all four unseen prompts.",
          "Because long speeches count against the candidate's Criterion D register mark automatically.",
          "Because structural pivots eliminate any need to compare the two studied works side by side.",
        ],
        answerIndex: 1,
        hints: [
          "Think about closed-book agility: how easily can a 20-line memorised speech fit an unexpected prompt about endings or irony?",
          "Connect structural pivots (openings, framing, staging transformations) directly to Criterion B1 and Criterion B2.",
        ],
        explanation:
          "Compact 2–6 word micro-quotations paired with exact structural pivots (openings, turning points, climaxes, endings, framing shifts) adapt effortlessly to any of the four unseen prompts and power Criterion B1/B2 craft evaluation. A classic trap is memorising giant speeches that get shoehorned awkwardly into irrelevant prompts.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper2-comparative-prompts",
        question:
          "Under **May 2026 Paper 2 Criterion B2 (Comparison & Contrast = 5 marks)**, why does arguing that two works handle a theme in *completely identical ways* hold a script back from Band 5?",
        options: [
          "Because Band 5 rewards nuanced divergence within similarity, showing how distinct forms or lenses reshape a shared concern.",
          "Because IB examiners require Paper 2 candidates to prove their two studied works share zero thematic similarities.",
          "Because Criterion B2 assesses grammatical variety rather than similarities and differences between the works.",
          "Because treating two works as identical violates the IB non-overlap regulation on studied texts.",
        ],
        answerIndex: 0,
        hints: [
          "Remember the misconception in the guide: must two works be treated as identical to prove they fit the prompt?",
          "Think about the rich analytical tension created when two authors share a concern yet deploy opposite forms or resolutions.",
        ],
        explanation:
          "Top-band Criterion B2 (Comparison & Contrast) explicitly rewards illuminating *divergence within similarity* — demonstrating how different forms, narrative lenses, or cultural eras transform a shared human concern into distinct effects. Students often fall into the trap of smoothing away every difference just to force superficial neatness.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "paper2-comparative-prompts",
        question:
          "Unseen Paper 2 prompt: *'Home in literature is less often a refuge than a site of subtle surveillance.'* Which conceptual interrogation during Minutes 0–15 best lifts **Criterion A** into Band 5?",
        options: [
          "Checking whether both studied works include at least three literal house interiors before starting.",
          "Copying a dictionary definition of 'surveillance' as the opening hook of the introduction.",
          "Testing whether 'home' operates simultaneously as shelter and policing—and whether internalised self-surveillance replaces external watchers.",
          "Arguing simply that every character in both studied works hates living indoors and prefers travelling.",
        ],
        answerIndex: 2,
        hints: [
          "Interrogate the binary contrast inside the prompt: must 'home' be *either* pure refuge *or* pure surveillance?",
          "Probe what 'subtle surveillance' means across different eras, forms, and psychological perspectives.",
        ],
        explanation:
          "Interrogating the prompt's apparent binary — probing how domestic space can fuse fragile refuge with social or internalised self-policing — unlocks perceptive Criterion A interpretation. A common Band 3 trap is accepting the prompt's opposition mechanically or opening with a flat dictionary definition.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "paper2-comparative-prompts",
        question:
          "What is the distinct analytical advantage of selecting a **same-form Paper 2 pairing** (for instance, comparing two plays or two novels) when targeting Band 5 on **Criteria B1 and B2**?",
        options: [
          "Same-form pairings earn an automatic one-mark bonus from examiners over cross-form pairings.",
          "Same-form pairings sharpen contrast in how two writers uphold, bend, or subvert shared medium conventions.",
          "Same-form pairings remove the requirement to embed closed-book micro-quotations or structural pivots.",
          "Same-form pairings allow a candidate to write a block-by-block essay without losing Criterion C marks.",
        ],
        answerIndex: 1,
        hints: [
          "Recall the guide's 'Think Deeper' insight on same-form versus cross-form pairings.",
          "Remember that the IB privileges neither pairing type — success depends on exploiting the medium comparison consciously.",
        ],
        explanation:
          "Neither same-form nor cross-form pairings carry an automatic IB bonus; same-form pairings shine when you evaluate how two writers manipulate identical medium tools (e.g. naturalist staging versus expressionist staging) to opposite effects. A common misconception is believing cross-form pairings are mandatory or automatically higher scoring.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "paper2-comparative-prompts",
        question:
          "When comparing two **different literary forms** on Paper 2 (such as a drama script paired with a poetry collection), what specific analytical pitfall caps **Criterion B1** and **Criterion B2**?",
        options: [
          "Contrasting stage proxemics and live audience sightlines against poetic volta, metre, and acoustic compression.",
          "Weaving micro-quotations from both the play and the poems inside every integrated body movement.",
          "Comparing how the playwright's dialogue and the poet's lyrical persona create divergent levels of intimacy.",
          "Flattening both works into plot-or-theme summaries while ignoring how each distinct medium shapes reader perception.",
        ],
        answerIndex: 3,
        hints: [
          "Ask what wastes the golden opportunity of a cross-form pairing.",
          "Spot the habit that treats a play and a poetry collection as though form made zero difference to meaning.",
        ],
        explanation:
          "A cross-form pairing only unlocks Band 5 when you actively evaluate how each medium's unique grammar (theatrical staging/dialogue vs poetic lineation/soundscape) reshapes the prompt's tension. Treating both works purely as interchangeable theme summaries wastes the cross-form advantage and caps B1 and B2.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "paper2-comparative-prompts",
        question:
          "Inside the **Integrated Comparative Paragraph** blueprint (*Shared Conceptual Angle → Work 1 Craft → Precision Pivot → Work 2 Divergence → Synthesis*), which mid-paragraph pivot best achieves Band 5 **Criterion B2** control?",
        options: [
          "'Conversely, whereas Work 1 externalises guilt through claustrophobic stage props, Work 2 buries denial inside evasive first-person digressions.'",
          "'Now turning to the second book I studied in class, the main character also feels very guilty about the past.'",
          "'Another literary text that deals with a similar topic is Work 2, which was published thirty years earlier.'",
          "'In addition to Work 1, Work 2 contains several literary techniques that relate to the essay question.'",
        ],
        answerIndex: 0,
        hints: [
          "Look for a precision connective (*whereas, conversely, by contrast, analogously*) directly contrasting *how* each writer's craft operates.",
          "Reject mechanical signposting ('Now turning to the second book') and empty vagueness ('contains several literary techniques').",
        ],
        explanation:
          "A Band 5 mid-paragraph pivot uses precision connectives ('Conversely, whereas...') to put Work 1's dramatic props into direct analytical friction with Work 2's narrative digressions, proving genuine comparative craft evaluation for B2 and seamless cohesion for C. Mechanical signposts ('Now turning to...') announce a topic shift without analysing contrast.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "paper2-comparative-prompts",
        question:
          "An **HL** candidate studies **15 works** total, locks **2 works** for the Individual Oral and **1 work** for the HL Essay, and chooses **3 versatile works** from the remaining pool to revise intensively for Paper 2. How many total works were eligible before shortlisting, and how many distinct **2-work pairings** do those 3 revised works generate?",
        options: [
          "13 eligible works; 2 possible 2-work pairings on exam day.",
          "12 eligible works; 6 possible 2-work pairings on exam day.",
          "12 eligible works; 3 possible 2-work pairings (Works A+B, A+C, or B+C) on exam day.",
          "10 eligible works; 3 possible 2-work pairings, provided all three are discussed in one essay.",
        ],
        answerIndex: 2,
        hints: [
          "First apply the HL non-overlap formula: 15 − 2 (IO) − 1 (HL Essay) = ?",
          "Then count the unordered pairs selectable from 3 revised works (Work 1+2, Work 1+3, Work 2+3) — remembering you write on exactly 2 works.",
        ],
        explanation:
          "15 − 2 − 1 = 12 eligible works remain under HL non-overlap rules, and revising 3 versatile works yields exactly 3 flexible 2-work pairings (Work 1+2, Work 1+3, Work 2+3) so you can match whichever of the 4 unseen prompts lands best. A common error is double-counting ordered pairs as 6 or forgetting that Paper 2 must cover exactly 2 works.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Justify",
        guideRef: "paper2-comparative-prompts",
        question:
          "In the recommended **105-minute Paper 2** schedule (*15 min plan + 80 min writing + 10 min final audit*), why is protecting the **final 10-minute audit** so decisive under the **May 2026** rubric?",
        options: [
          "It lets candidates add a third studied work to boost their Criterion A breadth score.",
          "It gives enough time to erase a block essay and rewrite all four body paragraphs from scratch.",
          "It allows candidates to verify exact page numbers for every closed-book reference they cited.",
          "It lets candidates verify ~50/50 work balance, sharpen prompt-keyword synthesis, and upgrade weak analytical verbs.",
        ],
        answerIndex: 3,
        hints: [
          "Remember Paper 2 is closed book (no page numbers to check) and covers exactly two works.",
          "Think about realistic 10-minute polish moves that protect Criteria B2, C, and D.",
        ],
        explanation:
          "Reserving minutes 95–105 enables targeted high-yield edits: checking balanced treatment of both works (Criterion C), tightening comparative synthesis sentences anchored to prompt keywords (Criteria A and B2), and upgrading vague verbs to surgical academic diction (Criterion D). Writing frantically until the final second often produces an abrupt non-conclusion.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper2-comparative-prompts",
        question:
          "On **May 2026 Paper 2** (25 marks total), a script receives **A: 4/5, B1: 5/5, B2: 2/5, C: 3/5, D: 4/5 (18/25)**. Which structural habit most plausibly produced this exact score profile?",
        options: [
          "Deep close reading of craft in each work separately (block-by-block), with only token comparative links added at the end.",
          "Severe factual plot errors and frequent grammatical mistakes across both studied works.",
          "Writing a fully integrated point-by-point essay while ignoring literary techniques in both texts.",
          "Using two works previously analysed in the Individual Oral while writing fluent academic prose.",
        ],
        answerIndex: 0,
        hints: [
          "Look at the stark gap between B1 (5/5 — exemplary craft analysis!) and B2 (2/5 — weak comparison!) paired with C (3/5).",
          "Identify the structural layout that preserves individual close reading while starving ongoing comparative dialogue.",
        ],
        explanation:
          "A 5/5 in B1 alongside a 2/5 in B2 and 3/5 in C is the textbook fingerprint of a skilled close-reader trapped in a block-by-block structure ('all Work 1, then all Work 2'): individual craft analysis is strong, yet sustained comparative interplay and cohesive synthesis are missing. Students often overlook how heavily May 2026 B2 penalises siloed essays.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper2-comparative-prompts",
        question:
          "Unseen Paper 2 prompt: *'In what ways and to what effect do two works you have studied use minor characters to unsettle protagonists' authority?'* Which thesis best achieves **Band 5** comparative framing (using illustrative texts stamped `[Example text — not a set text]`)?",
        options: [
          "Both Henrik Ibsen's *A Doll's House* `[Example text — not a set text]` and Kazuo Ishiguro's *The Remains of the Day* `[Example text — not a set text]` include minor characters who create conflict.",
          "While both writers deploy peripheral figures to fracture protagonists' illusions, Ibsen's stage confrontations force public exposure whereas Ishiguro's quiet counters deepen private self-doubt.",
          "In the first half of this essay I will discuss Krogstad in Ibsen's play, and in the second half I will summarise Miss Kenton in Ishiguro's novel.",
          "Minor characters are very effective literary devices in nineteenth-century drama and twentieth-century novels because they make plots more interesting.",
        ],
        answerIndex: 1,
        hints: [
          "Look for convergence ('both deploy peripheral figures to fracture illusions') paired with craft/effect divergence ('stage confrontations force public exposure' vs 'quiet counters deepen private self-doubt').",
          "Reject vague agreement, block-essay announcements, and generic 'make plots more interesting' filler.",
        ],
        explanation:
          "A Band 5 comparative thesis immediately establishes shared conceptual terrain while differentiating medium-specific craft and reader/audience impact across both works — simultaneously launching Criteria A, B1, B2, and C at top-band level. Announcing 'In the first half... in the second half...' locks the essay into a Band 3 block structure from line one.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "paper2-comparative-prompts",
        question:
          "An unseen Paper 2 prompt states: *'Suffering inevitably leads characters toward moral clarity.'* During planning, why should a Band 5 candidate circle the single adverb **'inevitably'**?",
        options: [
          "Because IB guidelines advise omitting adverbs from the thesis statement to save words.",
          "Because circling adverbs proves the candidate has memorised literary grammar terminology.",
          "Because contesting or qualifying absolute modifiers ('inevitably', 'only', 'always') unlocks nuanced Criterion A interrogation.",
          "Because absolute modifiers signal that both studied works must agree completely with the prompt.",
        ],
        answerIndex: 2,
        hints: [
          "Recall the Paper 2 strategy for value-laden or absolute prompt words (*often, only, inevitably, more powerfully, triumph*).",
          "Think about how a work where suffering breeds blindness or cynicism can productively challenge 'inevitably'.",
        ],
        explanation:
          "Prompt modifiers like 'inevitably', 'only', or 'always' are deliberate invitations to push back: arguing that suffering catalyses moral awakening in Work 1 yet deepens defensive illusion in Work 2 immediately elevates Criterion A and Criterion B2. Agreeing passively with an absolute claim is a classic Band 3 trap.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "paper2-comparative-prompts",
        question:
          "What is the clearest warning sign during drafting that a closed-book Paper 2 body paragraph has fallen into **plot-summary drift** rather than **Criterion B1 craft evaluation**?",
        options: [
          "Sentences follow chronological character events ('then she leaves, after which he discovers...') without naming authorial framing, form, or reader effect.",
          "The paragraph embeds two crisp 3-word micro-quotations and evaluates an abrupt structural turning point.",
          "The paragraph contrasts a playwright's use of offstage sound against a novelist's unreliable narration.",
          "The paragraph opens with a conceptual claim interrogating a key term from the unseen prompt.",
        ],
        answerIndex: 0,
        hints: [
          "Listen to the subject and verbs of the sentences: is the *character* doing things chronologically, or is the *writer* shaping meaning through choices?",
          "Distinguish proving you remember plot events from evaluating authorial craft.",
        ],
        explanation:
          "Plot-summary drift shows up as character-driven event chains ('first X happens, then Y discovers...') that recount narrative facts to prove memory without evaluating *how* authorial choices shape meaning. Putting the writer and medium back as grammatical subjects restores Criterion B1 immediately.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "paper2-comparative-prompts",
        question:
          "When comparing a nineteenth-century realist play with a late-twentieth-century fragmented novel on Paper 2, how does contextual awareness genuinely strengthen **Criteria A and B2** without triggering a 'history-essay dump'?",
        options: [
          "By opening with a full two-page historical biography of both centuries before mentioning either work.",
          "By weaving concise contextual pressures directly into how each writer's distinct formal choices critique contemporary norms.",
          "By replacing close textual references with statistics about nineteenth-century and twentieth-century politics.",
          "By avoiding any reference to historical eras or reception contexts altogether across the entire essay.",
        ],
        answerIndex: 1,
        hints: [
          "Context should always serve textual interpretation — never stand alone as an unanchored textbook paragraph.",
          "Link historical or cultural pressures directly to specific authorial form choices (e.g. bourgeois drawing-room realism vs fractured postmodern chronology).",
        ],
        explanation:
          "Context earns Band 5 credit when tightly tethered to authorial craft — showing how nineteenth-century bourgeois norms shape naturalist drawing-room staging in Work 1 while post-war disillusionment drives fragmented retrospection in Work 2. Both extremes (textbook history dumps OR total contextual blindness) limit interpretive depth.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "paper2-comparative-prompts",
        question:
          "Under the **May 2026 IB Paper 2** rubric (25 marks total: A 5, B1 5, B2 5, C 5, D 5), what exact percentage of the total Paper 2 mark is controlled jointly by **Criterion B1 (Analysis & Evaluation)** and **Criterion B2 (Comparison & Contrast)**?",
        options: [
          "25% (5 out of 20 marks total).",
          "50% (12.5 out of 25 marks total).",
          "20% (5 out of 25 marks total).",
          "40% (10 out of 25 marks total).",
        ],
        answerIndex: 3,
        hints: [
          "Add Criterion B1 (5 marks) and Criterion B2 (5 marks), then divide by the May 2026 Paper 2 maximum of 25 marks.",
          "10 divided by 25 equals 40% (and adding Criterion A's 5 marks brings A + B1 + B2 to 60%).",
        ],
        explanation:
          "Criterion B1 (5) + Criterion B2 (5) = 10 out of 25 marks, or exactly 40% of May 2026 Paper 2 (while A, C, and D contribute 20% each). Students who treat Paper 2 purely as thematic recall under Criterion A forfeit huge ground across the 40% governed by craft evaluation and comparative synthesis.",
      },
      {
        id: "7-paper1-paper2-mastery-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper2-comparative-prompts",
        question:
          "What single feature best elevates a **Paper 2 conclusion** from a Band 3 recap into a **Band 5 comparative synthesis**?",
        options: [
          "Introducing a third studied work from the syllabus to showcase wide reading breadth.",
          "Repeating the introductory thesis sentence word-for-word followed by 'In conclusion, both works agree.'",
          "Stepping back to evaluate how each author's divergent formal choices leave readers with contrasting ethical or emotional reckonings on the prompt.",
          "Summarising the final plot twist of Work 1 and Work 2 chronologically without referencing authorial craft.",
        ],
        answerIndex: 2,
        hints: [
          "Avoid adding a forbidden third work, copying your introduction verbatim, or lapsing into final-minute plot recap.",
          "Think about zooming out to the contrasting *ultimate impact* of both forms on the prompt's core tension.",
        ],
        explanation:
          "A Band 5 Paper 2 conclusion synthesises why the two authors' distinct formal architectures leave audiences confronting divergent moral, political, or emotional reckonings — closing Criteria A, B2, and C on a resonant high note. Introducing a third text or parroting the thesis verbatim weakens focus right at the finish line.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 6 (20 Qs) — Criteria A–D Band 5 Diagnostics, Moderation & Register
  // answerIndex spread: [0:5, 1:5, 2:5, 3:5]
  // ===========================================================================
  {
    id: "7-paper1-paper2-mastery-m6",
    title: "MCQ Paper 6 — Criteria A–D Band 5 Diagnostics, Moderation & Register",
    level: "SL",
    questions: [
      {
        id: "7-paper1-paper2-mastery-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "According to the Band 5 criterion map, which core analytical action defines top-band **Criterion A** across Paper 1 and Paper 2?",
        options: [
          "Count rhetorical devices accurately across every stanza or scene.",
          "Arrange body paragraphs sequentially from the text's opening to its ending.",
          "Eliminate punctuation errors and vary sentence length throughout the script.",
          "Interpret subtle implications, tonal tensions, and unresolved ambiguities persuasively.",
        ],
        answerIndex: 3,
        hints: [
          "Match each criterion to its core Band 5 verb: A = interpret, B/B1 = evaluate craft, C = organise cohesively, D = express precisely.",
          "Separate Criterion A's interpretive focus from Criterion B's craft analysis, Criterion C's structure, and Criterion D's language.",
        ],
        explanation:
          "Criterion A centres on interpreting larger implications, subtleties, and productive ambiguities backed by judicious textual references. A common student confusion is equating Criterion A merely with retelling literal plot events accurately, which caps the mark at Band 3.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Under the **High-Impact Analytical Verb Upgrade**, which verb cluster best replaces the tired Band 3 phrase *'contrasts with'* to sharpen **Criterion D**?",
        options: [
          "tells, mentions, says, explains, describes.",
          "juxtaposes, counterpoints, destabilises, undercuts, ironises.",
          "really shows, kind of highlights, proves clearly, looks different from.",
          "starts with, moves on to, next introduces, finishes by.",
        ],
        answerIndex: 1,
        hints: [
          "Look for surgical analytical verbs that specify *how* two opposing textual elements act upon each other.",
          "Reject narrative reporting verbs ('tells, mentions'), colloquial hedges, and chronological signposts.",
        ],
        explanation:
          "Verbs such as 'juxtaposes', 'counterpoints', 'destabilises', 'undercuts', and 'ironises' pinpoint exact friction between textual elements, instantly elevating Criterion D register and Criterion B evaluation. Relying on 'says' or 'looks different from' flattens analytical precision.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "How do IB English A: Literature examiners actually determine your mark in each assessment criterion on Paper 1 and Paper 2?",
        options: [
          "By awarding one fixed mark per named literary term up to a ceiling of five terms.",
          "By measuring total essay word count against an official minimum threshold per band.",
          "By applying holistic best-fit band descriptors across the essay as a whole.",
          "By grading only the introductory thesis and final conclusion while skimming body paragraphs.",
        ],
        answerIndex: 2,
        hints: [
          "Recall the guide's explanation of why IB assessment rewards connected C-M-E analysis rather than checklist counting.",
          "Consider what 'best-fit' holistic marking means across an entire timed script.",
        ],
        explanation:
          "IB examiners apply holistic best-fit band descriptors across the complete essay rather than tallying devices or word counts. A persistent student myth is believing a checklist of twenty terminology labels or five full pages guarantees Band 5 regardless of analytical quality.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Read this unseen poetic line: *'Each medal rattled loosely in the cedar drawer like spare change.'* Which analytical sentence best hits **Band 5 on Criterion B**?",
        options: [
          "Reducing military 'medals' through the trivialising acoustic simile 'rattled loosely... like spare change' deflates public heroism into discarded domestic clutter.",
          "The poet employs an effective simile comparing war medals to spare change in a cedar drawer to create vivid imagery.",
          "In this line, the speaker explains that old military decorations were stored casually inside a wooden bedroom drawer.",
          "Using auditory diction like 'rattled' makes the poem sound realistic and encourages the reader to keep reading.",
        ],
        answerIndex: 0,
        hints: [
          "Apply C-M-E: link the acoustic verb ('rattled loosely'), concrete domestic containment ('cedar drawer'), and deflating simile ('spare change') directly to thematic implication.",
          "Eliminate literal paraphrase, bare technique labels, and generic 'encourages the reader to keep reading' filler.",
        ],
        explanation:
          "Evaluating how the casual acoustic verb ('rattled loosely') and everyday economic simile ('like spare change') work together to deflate martial honour into forgotten clutter satisfies Band 5 Criterion B. Naming 'an effective simile' without explaining its deflating mechanism stalls in Band 3.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Which commentary sentence is most weakened by Band 3 **conversational hedging** that directly depresses **Criterion D (Language)**?",
        options: [
          "The abrupt caesura fractures the speaker's declarative rhythm and exposes hesitant grief.",
          "In my opinion, the writer kind of uses a lot of dark imagery to sort of show betrayal.",
          "By foregrounding clipped imperative verbs, the playwright intensifies domestic coercion.",
          "Retrospective irony refracts youthful certainty through the narrator's sober adult disillusionment.",
        ],
        answerIndex: 1,
        hints: [
          "Spot informal fillers that dilute critical authority: 'in my opinion', 'kind of', 'a lot of', 'sort of'.",
          "Compare conversational hedging against crisp, assured academic prose.",
        ],
        explanation:
          "Conversational hedges ('in my opinion', 'kind of', 'a lot of', 'sort of') erode scholarly authority and precision under Criterion D. Replacing hedged claims with declarative analytical verbs immediately lifts academic register without sounding artificially pretentious.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Read this unseen **Drama** stage direction: *'[HELEN smooths the tablecloth with both palms while smiling brightly; beneath the table, her heel taps rapidly against the chair leg.]'* Which analysis achieves **Band 5 on Criteria A and B**?",
        options: [
          "The stage direction describes Helen's hands and foot accurately so actors know where to stand during rehearsals.",
          "This bracketed instruction uses body language to show that Helen is nervous and creates drama for the audience.",
          "Splitting visible composure ('smiling brightly') above the linen from frantic concealed movement ('heel taps rapidly') below uses spatial counterpoint to expose performative poise masking panic.",
          "Because Helen smiles brightly while smoothing the tablecloth, the audience concludes she feels warmly welcoming toward her guests.",
        ],
        answerIndex: 2,
        hints: [
          "Notice the vertical theatrical split created by the table: composed public performance above versus somatic anxiety concealed below.",
          "Reject rehearsal-only literalism, vague 'creates drama', and surface misreadings that ignore the tapping heel.",
        ],
        explanation:
          "Reading the table as a theatrical partition — staging curated social grace above while revealing kinetic panic ('heel taps rapidly') to the audience below — unlocks subtextual insight for Criterion A alongside stagecraft evaluation for Criterion B. Treating the cue merely as 'shows she is nervous' caps both criteria in Band 3.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Why does weaving **2–5 word embedded micro-quotations** into your own analytical clauses simultaneously elevate **Criterion B** and **Criterion D**?",
        options: [
          "Because IB guidelines strictly ban quoting more than five words anywhere in an entire exam paper.",
          "Because short quotations disguise weak comprehension by hiding the surrounding context of the passage.",
          "Because copying shorter phrases reduces the total number of literary techniques a candidate must evaluate.",
          "Because micro-quotes preserve seamless grammatical flow while locking evaluation onto exact high-leverage words.",
        ],
        answerIndex: 3,
        hints: [
          "Compare a clunky dropped sentence quote ('Quote.' This shows...) with a tightly integrated 3-word phrase inside an analytical clause.",
          "Think about how zooming onto 2–5 loaded words forces close lexical evaluation under Criterion B and smooth syntax under Criterion D.",
        ],
        explanation:
          "Embedding 2–5 word micro-quotations directly inside grammatical clauses sustains Criterion D fluency and forces Criterion B to interrogate exact diction rather than lazily summarising a three-line block quote. A frequent trap is believing big block quotes look more scholarly when they actually disrupt prose rhythm and waste exam minutes.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "A moderated **Paper 1** script earns **A: 3/5, B: 4/5, C: 5/5, D: 4/5 (16/20)**. Which single targeted habit will most directly lift **Criterion A** from 3 to 5?",
        options: [
          "Pushing beyond literal surface readings to interrogate subtle ironies, competing motives, and unresolved implications.",
          "Adding a longer introduction that summarises the opening plot events of the passage in greater chronological detail.",
          "Inserting ten additional Greek rhetorical labels into every body paragraph to prove technical range.",
          "Reorganising the three conceptual body paragraphs into chronological stanza-by-stanza order.",
        ],
        answerIndex: 0,
        hints: [
          "Notice that Criteria B, C, and D are already strong (4–5/5) — pinpoint the exact Band 3 → Band 5 separator for Criterion A.",
          "Remember that more plot summary or chronological reorganisation would actually *lower* Criteria A and C.",
        ],
        explanation:
          "Moving Criterion A from Band 3 to Band 5 requires interrogating what lies beneath accurate literal comprehension — tonal irony, psychological contradiction, and wider conceptual implications. Many candidates mistakenly try to boost Criterion A by adding extra surface plot detail, which leaves the mark frozen at 3/5.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Read this unseen **Prose Fiction** line: *'He praised the orchard's \"orderly yield\" without once stepping off the gravel drive.'* Which revision best upgrades the Band 3 claim *'This quote shows his distance from farm labour'* into **Band 5 Criterion D**?",
        options: [
          "This line really highlights a lot of distance between the rich visitor and the actual orchard workers.",
          "Here the writer uses speech marks and setting to make the reader realise the man does not work on the farm.",
          "Pairing detached agrarian jargon ('orderly yield') with his refusal to leave the 'gravel drive' crystallises class insulation beneath hollow praise.",
          "Because the man stays on the gravel driveway, this proves to everyone that he prefers staying clean.",
        ],
        answerIndex: 2,
        hints: [
          "Look for surgical analytical verbs ('crystallises', 'exposes', 'underscores') paired with embedded micro-quotations and exact conceptual nouns.",
          "Eliminate 'really highlights a lot of', 'This quote shows', and literal paraphrase.",
        ],
        explanation:
          "Upgrading 'This quote shows' to 'Pairing detached agrarian jargon... crystallises class insulation beneath hollow praise' replaces clumsy meta-talk and vague verbs with concise, exact academic prose for Criterion D while sharpening Criterion B evaluation. Starting sentences with 'This quote shows...' is a classic Band 3 ceiling habit.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Read this student snippet: *'\"Grey dust settled on the ledger.\" This shows the office was neglected.'* What twin exam-craft errors weaken this snippet?",
        options: [
          "Excessive biographical context combined with overly complex rhetorical jargon.",
          "Unembedded quote-dropping paired with a vague Band 3 verb ('shows') and literal surface paraphrase.",
          "Misidentifying the literary form of the extract and exceeding the word count.",
          "Over-analysing symbolic ambiguity while failing to cite any words from the passage.",
        ],
        answerIndex: 1,
        hints: [
          "Look at how the quoted sentence stands completely detached on its own before 'This shows...'.",
          "Check what 'the office was neglected' adds beyond the literal meaning of dust on a ledger.",
        ],
        explanation:
          "Dropping a standalone quote ('\"Grey dust settled on the ledger.\"') followed by 'This shows...' disrupts Criterion D sentence fluency and collapses into literal paraphrase (dust = neglected), starving Criteria A and B. Integrating 'grey dust' grammatically into an evaluative claim about institutional decay fixes all three issues at once.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Read this unseen **Literary Non-Fiction** sentence: *'Every brochure celebrates our harbour's heritage; none mentions the dredging barge idling behind the breakwater.'* Which evaluation hits **Band 5 Criterion B**?",
        options: [
          "The essayist uses a semicolon to join two sentences about a harbour and a boat clearly.",
          "Comparing brochures with a barge proves the writer dislikes maritime tourism in their hometown.",
          "Mentioning heritage and dredging together creates an informative contrast that educates readers about ports.",
          "Symmetrical antithesis across the semicolon sharpens satirical indictment, exposing heritage rhetoric concealing disruption.",
        ],
        answerIndex: 3,
        hints: [
          "Examine how the balanced two-part syntax ('Every...; none...') mirrors and exposes the contrast between promotional myth and hidden industrial reality.",
          "Reject purely grammatical observation ('uses a semicolon to join two sentences') and biographical guessing ('dislikes tourism').",
        ],
        explanation:
          "Evaluating the balanced antithesis ('Every brochure...; none mentions...') as deliberate rhetorical framing that unmasks curated commercial nostalgia delivers strong Mechanism → Effect analysis for Criterion B. Stopping at 'uses a semicolon to join two sentences' describes punctuation without evaluating meaning.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "What concretely distinguishes **interlocking craft evaluation** (Band 5 Criterion B) from **isolated technique-spotting** (Band 3 Criterion B)?",
        options: [
          "Showing how two or more authorial choices interact—such as abrupt syntax intensifying stark diction—to produce a layered conceptual effect.",
          "Devoting one separate paragraph to metaphors, a second paragraph to similes, and a third paragraph to punctuation.",
          "Highlighting every instance of alliteration in the margin before drafting a chronological summary of each stanza.",
          "Avoiding all technical literary vocabulary so the commentary reads like an informal personal response.",
        ],
        answerIndex: 0,
        hints: [
          "Think about how real literary craft works: rarely through one lone device in a vacuum, usually through diction, syntax, rhythm, or staging reinforcing or undercutting each other.",
          "Contrast connecting interacting mechanisms against separating devices into mechanical buckets.",
        ],
        explanation:
          "Band 5 Criterion B evaluates how interlocking choices collaborate or clash — for instance, polite dialogue undercut by a stage pause, or gentle diction fractured by caesura — to generate layered effects. Isolating devices into separate 'Metaphor / Simile' buckets traps essays in mechanical technique-spotting.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Under the **May 2026 25-mark Paper 2** rubric (A 5, B1 5, B2 5, C 5, D 5), a moderated script scores **A: 4, B1: 2, B2: 4, C: 4, D: 4 (18/25)**. The candidate compared themes fluently throughout, yet rarely analysed form, structure, or language. What single revision raises **B1** most directly?",
        options: [
          "Adding an extra page of historical dates at the start of the introduction to strengthen context.",
          "Embedding closed-book micro-quotations and evaluating how each author's specific stylistic, structural, or staging choices construct meaning.",
          "Replacing integrated point-by-point paragraphs with two completely separate halves for Work 1 and Work 2.",
          "Rewriting the conclusion so it agrees unconditionally with every word of the unseen prompt.",
        ],
        answerIndex: 1,
        hints: [
          "Look at the exact weak link in the profile: B1 (Analysis & Evaluation = 2/5), while A, B2, C, and D are all 4/5.",
          "Ask what Criterion B1 explicitly demands across both studied works.",
        ],
        explanation:
          "A high B2/C alongside a weak B1 (2/5) reveals an essay that compares ideas well across both texts but neglects *authorial craft*. Anchoring each comparative movement with micro-quotations and C-M-E evaluation of medium-specific features directly rescues B1 — whereas splitting into blocks would damage B2 and C.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "paper1-hl-two-passages",
        question:
          "On **HL Paper 1**, Candidate M scores **18/20 (A5, B5, C4, D4)** on Passage 1 and **12/20 (A3, B3, C3, D3)** on Passage 2 (**30/40** total) after skipping Passage 2's outline. Candidate N scores **17/20** on both essays (**34/40**). Why did Candidate M's Criterion C drop on Passage 2 pull down Criteria A and B simultaneously?",
        options: [
          "Because IB rules mathematically force examiners to award identical marks across Criteria A, B, and C.",
          "Because Candidate M accidentally wrote both essays on the same literary passage.",
          "Because Candidate N received bonus points for finishing Passage 1 fifteen minutes early.",
          "Because chronological improvisation without a conceptual outline pulls writing into surface summary and reactive device-listing.",
        ],
        answerIndex: 3,
        hints: [
          "Think about how Criterion C (conceptual planning and progression) acts as the structural scaffolding for Criteria A and B.",
          "Recall what happens to interpretive insight and evaluative synthesis when a tired candidate improvises line-by-line.",
        ],
        explanation:
          "Although criteria are assessed independently, skipping Passage 2's conceptual plan cascades across the whole rubric: without conceptual architecture for Criterion C, reactive sentence-by-sentence writing falls into literal paraphrase weakening Criterion A and isolated device-spotting weakening Criterion B. Balanced 17+17 discipline beats lopsided 18+12 perfectionism by 4 full marks.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Which paragraph transition best demonstrates **Band 5 Criterion C** (*cumulative, progressive architecture*) rather than mechanical Band 3 listing?",
        options: [
          "'Another literary technique that the writer uses in the next stanza is tactile imagery.'",
          "'Secondly, there is also an important metaphor in line fourteen that relates to the guiding question.'",
          "'Yet this ritualised precision does not merely guard against external chaos; it gradually hardens into a wall against intimacy itself.'",
          "'Moving on to my third point, I will now examine how the ending repeats the theme stated in my thesis.'",
        ],
        answerIndex: 2,
        hints: [
          "Look for an organic conceptual bridge that picks up the previous paragraph's idea and *complicates or deepens* it.",
          "Reject list-markers ('Another technique', 'Secondly', 'Moving on to my third point').",
        ],
        explanation:
          "Organic transitions advance a cumulative line of thought — pivoting from 'guards against external chaos' to 'hardens into a wall against intimacy itself' — so each movement evolves the argument for Band 5 Criterion C. Numbered or device-listing openers ('Another technique... Secondly...') signal a static Band 3 checklist.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Read this unseen poetic line: *'We mortgaged April's orchard to repair a leaning wall.'* Which interpretive claim best demonstrates **Band 5 Criterion A**?",
        options: [
          "Financial diction ('mortgaged') clashing with vernal fertility ('April's orchard') implies a self-defeating trade: sacrificing generative renewal merely to shore up defensive boundaries.",
          "The line explains literally that the family borrowed money from a bank in April so workers could fix a broken stone fence.",
          "The poet uses the month of April to indicate that the poem takes place during spring in a rural farming community.",
          "This line contains an interesting metaphor about orchards and walls that makes the speaker sound financially stressed.",
        ],
        answerIndex: 0,
        hints: [
          "Probe the larger conceptual implication behind trading living growth ('April's orchard') to patch a failing barrier ('leaning wall').",
          "Eliminate literal loan paraphrase, seasonal setting notes, and vague 'interesting metaphor' phrasing.",
        ],
        explanation:
          "Criterion A Band 5 uncovers the larger symbolic irony beneath literal wording: mortgaging spring fertility ('April's orchard') merely to prop up a failing barrier ('leaning wall') indicts defensive preservation that destroys future life. Reading the line purely as a literal bank loan caps Criterion A at surface comprehension.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "In an unseen Paper 1 poetry commentary, a candidate writes: *'The poet probably wrote this poem after losing a beloved grandparent in childhood.'* How does this move affect the script's band?",
        options: [
          "It boosts Criterion A because imagining realistic biographical motives shows empathy with the author.",
          "It strengthens Criterion B because connecting poems to childhood grief counts as structural evaluation.",
          "It has zero impact on grading because examiners ignore speculative claims inside introductions.",
          "It undermines Criteria A and C by substituting unverified biographical guesswork for analysis grounded in the unseen text's persona and craft.",
        ],
        answerIndex: 3,
        hints: [
          "Remember that Paper 1 passages are unseen — you have no external biography, and the lyrical speaker is a crafted persona, not automatically the author.",
          "Check which criteria reward evidence-grounded interpretation and sustained textual focus.",
        ],
        explanation:
          "Conflating the lyrical persona with the biographical poet and inventing unverified childhood backstories distracts from close textual focus under Criterion C and weakens evidence-grounded interpretation under Criterion A. Always analyse the constructed speaker and textual craft actually present on the page.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Why does deliberate **sentence-rhythm variation** — pairing nuanced complex analysis with occasional concise declarative claims — elevate **Criterion D (Language)**?",
        options: [
          "It creates rhetorical clarity and scholarly emphasis, highlighting key interpretive conclusions cleanly without monotony.",
          "It increases total punctuation variety so candidates automatically satisfy an IB semicolon quota.",
          "It hides gaps in textual knowledge by stretching short paraphrases across longer paragraphs.",
          "It eliminates the need for precise literary verbs or grammatically embedded micro-quotations.",
        ],
        answerIndex: 0,
        hints: [
          "Recall Criterion D's Band 5 separator: concise scholarly control, surgical verbs, embedded quotes, and varied sentence rhythm for rhetorical clarity.",
          "Reject false IB quotas (there is no semicolon quota!) and gimmicks that substitute style for textual substance.",
        ],
        explanation:
          "Varying sentence rhythm — unfolding nuanced craft analysis in balanced complex clauses before landing a crisp declarative insight — gives scholarly prose clarity, authority, and momentum under Criterion D. Writing monotonous strings of identical 'and / so' sentences dulls emphasis even when grammar is technically correct.",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "On **May 2026 Paper 2** (25 marks: A 5, B1 5, B2 5, C 5, D 5), a paragraph describes lighting in Play 1 accurately, mentions an offstage sound in Play 2, and concludes: *'Thus, both playwrights use theatrical techniques effectively.'* Which criteria lose marks most directly from that concluding leap?",
        options: [
          "Criterion A only, because the paragraph omitted the publication years of both plays.",
          "Criterion B1 (missing evaluative mechanism/effect) and Criterion B2 (missing explicit contrast of divergent theatrical impact).",
          "Criterion D exclusively, because the transitional adverb 'Thus' is considered informal slang.",
          "None of the criteria, because naming one theatrical cue per play automatically guarantees full marks.",
        ],
        answerIndex: 1,
        hints: [
          "Check what is missing from 'use theatrical techniques effectively': *how* does each cue work (B1), and *how do their effects converge or diverge* (B2)?",
          "Remember that May 2026 Paper 2 assesses craft evaluation (B1) and comparative contrast (B2) as two distinct 5-mark strands.",
        ],
        explanation:
          "Ending with 'both playwrights use theatrical techniques effectively' commits twin Band 3 errors: it asserts effectiveness without evaluating each mechanism's exact impact (capping B1) and flattens two distinct stage devices into a generic similarity instead of comparing how visual lighting and offstage sound affect audiences differently (capping B2).",
      },
      {
        id: "7-paper1-paper2-mastery-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Justify",
        guideRef: "rubric-mastery-crit-a-d",
        question:
          "Why does building every analytical sentence around the **C-M-E evaluative chain** (*Embedded Micro-Quote → Craft Mechanism → Conceptual/Reader Effect*) push **all IB external-exam criteria** upward simultaneously?",
        options: [
          "Because the C-M-E acronym is a mandatory heading examiners require printed above every body paragraph.",
          "Because C-M-E removes any need to plan a conceptual thesis or maintain 50/50 Paper 2 work balance.",
          "Because linking tight evidence to craft mechanisms and effects proves depth, evaluation, cohesion, and precision together.",
          "Because repeating an identical three-sentence template verbatim guarantees 100% uniformity without close reading.",
        ],
        answerIndex: 2,
        hints: [
          "Trace what each link of C-M-E feeds: Micro-Quote serves Criteria A and D, Craft Mechanism serves Criterion B or B1, and Effect drives Criteria A, B2, and C.",
          "Distinguish an underlying *analytical logic* from a rigid robotic template or mandatory exam heading.",
        ],
        explanation:
          "C-M-E is not a robotic heading — it is the core logic of Band 5 literary argument: embedding micro-quotes cleanly sharpens Criterion D and proves textual command (Criterion A), unpacking mechanisms evaluates craft (Criteria B/B1 and B2), and landing conceptual effects sustains focused progression (Criterion C). Skipping the final 'E' link leaves essays stuck in descriptive device-spotting.",
      },
    ],
  },
];
