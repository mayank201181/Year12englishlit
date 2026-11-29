import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Inquiry Architecture, Critical Lenses & Citation Craft
  // 10 Written Qs | Marks progression: [2, 2, 3, 3, 4, 4, 4, 5, 5, 6] = 38 marks
  // =========================================================================
  {
    id: "8-hl-essay-criticism-p3",
    title: "Written Paper 3 — Inquiry Architecture, Critical Lenses & Citation Craft",
    level: "HL",
    questions: [
      {
        id: "8-hl-essay-criticism-p3-q01",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "hl-essay-line-of-inquiry",
        marks: 2,
        question:
          "Distinguish between pasting an IB Concept (such as **Communication**) onto an HL Essay title as a **decorative sticker** versus deploying it as a **verb-driven diagnostic lens**, giving one brief textual craft example.",
        hints: [
          "Compare a static noun title ('Communication in [Work]') against an active craft-led question ('How do strategic silences and ellipses destabilise...?').",
          "Connect the difference to what happens in your body paragraphs: descriptive listing versus evaluative analysis.",
        ],
        modelAnswer:
          "Using an IB Concept as a decorative sticker produces a static topic label (such as 'Communication in the Play') that invites descriptive plot summaries of characters talking. By contrast, deploying the concept as a verb-driven diagnostic lens anchors an active analytical mechanism — asking, for instance, how strategic silences, ellipses, and interrupted dialogue destabilise the illusion of transparent speech — which compels evaluative close reading across the work.",
        markScheme: [
          {
            point: "Explains that a decorative sticker creates a static noun label inviting descriptive plot summary",
            keywords: ["static", "descriptive", "plot", "label", "topic"],
          },
          {
            point: "Explains that a verb-driven diagnostic lens pairs active evaluation with concrete authorial craft (e.g. silences, ellipses, interrupted dialogue)",
            keywords: ["silences", "ellipses", "destabilise", "interrupted", "evaluative"],
          },
        ],
        commonError:
          "Assuming that merely inserting one of the seven IB Concepts (like 'Identity' or 'Communication') into a static title automatically satisfies Band 5 conceptual depth without adding a craft mechanism or interpretive verb.",
      },
      {
        id: "8-hl-essay-criticism-p3-q02",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "hl-essay-line-of-inquiry",
        marks: 2,
        question:
          "A candidate uses one poem from a studied poetry volume in their Individual Oral and plans to analyse three *different* poems from that same volume in their HL Essay. Explain why this breaches IB regulations and state the valid partition across assessments for a candidate studying 13 works (the HL minimum is now 10).",
        hints: [
          "How does the IB classify an entire collection of poems, short stories, or essays by one author?",
          "State the exact non-overlapping split of the 13 studied HL works across the IO, HL Essay, and Paper 2 reserve.",
        ],
        modelAnswer:
          "Under IB regulations, a studied poetry volume by one author counts as a single studied work; using even one poem from it in the Individual Oral bars the entire volume from both the HL Essay and Paper 2 under the strict non-overlap rule. Instead, the candidate must partition their 13 studied works cleanly into 2 works for the Individual Oral (1 English + 1 translated), 1 separate non-overlapping work exclusively for the HL Essay, and 10 remaining eligible works in the Paper 2 pool.",
        markScheme: [
          {
            point: "Explains that the whole poetry collection counts as ONE studied work, so using any poem in the IO locks the entire collection out of the HL Essay",
            keywords: ["single studied work", "entire volume", "entire collection", "bars", "non-overlap"],
          },
          {
            point: "States the valid 13-work partition: 2 (IO) + 1 separate (HL Essay) + 10 remaining eligible (Paper 2 reserve)",
            keywords: ["10 remaining", "separate", "2 works", "10", "partition"],
          },
        ],
        commonError:
          "Believing that selecting different poems, chapters, or acts from the same studied volume bypasses the IB non-overlap rule — the rule locks the entire work, not individual extracts.",
      },
      {
        id: "8-hl-essay-criticism-p3-q03",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-essay-line-of-inquiry",
        marks: 3,
        question:
          "Apply the **4-Stage Line-of-Inquiry Narrowing Funnel** to upgrade this Stage 1 Broad Topic for a studied poetry collection — *'Memory and Family in Poetry'* — showing Stage 2 (Conceptual Anchor), Stage 3 (Authorial/Formal Mechanism), and Stage 4 (Arguable Interpretive Tension for a cohesive 2–4 poem cluster).",
        hints: [
          "Stage 2 must explicitly anchor to one of the 7 IB Concepts (e.g. Identity, Representation, or Transformation).",
          "Stage 3 must name concrete poetic craft (e.g. enjambment, caesura, white space, elegiac diction, or sensory domestic imagery).",
          "Stage 4 must add an arguable interpretive tension ('both X and Y' or 'fragile boundary between...') scoped to 2–4 cohesive poems.",
        ],
        modelAnswer:
          "**Stage 2 (Conceptual Anchor — Identity / Representation):** *How is inherited family identity represented through domestic recollection across the collection?*\n**Stage 3 (Authorial/Formal Mechanism):** *How do staggered white space, abrupt caesurae, and tactile domestic imagery represent inherited family identity across three interlinked poems?*\n**Stage 4 (Arguable Interpretive Tension — Band 5 Inquiry):** *How do staggered white space, abrupt caesurae, and tactile domestic imagery expose inherited family memory as both an anchor of belonging and an engine of quiet estrangement across a cohesive three-poem cluster in the collection?*",
        markScheme: [
          {
            point: "Stage 2 anchors the broad topic to one of the 7 official IB Concepts (e.g. Identity, Representation, Transformation)",
            keywords: ["identity", "representation", "transformation", "inherited", "concept"],
          },
          {
            point: "Stage 3 introduces specific poetic authorial/formal mechanisms (e.g. white space, caesurae, enjambment, domestic imagery)",
            keywords: ["white space", "caesura", "enjambment", "imagery", "lineation"],
          },
          {
            point: "Stage 4 embeds an arguable dual interpretive tension scoped cleanly to a cohesive 2–4 poem cluster",
            keywords: ["belonging", "estrangement", "cluster", "three-poem", "tension"],
          },
        ],
        commonError:
          "Jumping straight from a vague theme to a yes/no prompt ('Does the poet view family memory positively?') or forgetting to embed concrete poetic form features in Stage 3.",
      },
      {
        id: "8-hl-essay-criticism-p3-q04",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "critical-theoretical-lenses",
        marks: 3,
        question:
          "Distinguish how an **ecocritical** perspective analyses a severe coastal storm in a novel or poem differently from conventional **pathetic fallacy**, and explain how applying the **'One-Sentence Plain English' Rule** prevents jargon overload.",
        hints: [
          "Clarify what pathetic fallacy does (subordinates weather to mirror human emotion) versus what ecocriticism investigates (non-human agency, resisting anthropocentrism).",
          "Recall how the 'One-Sentence Plain English' Rule tests every theoretical term against a concrete textual quotation.",
        ],
        modelAnswer:
          "Conventional pathetic fallacy reads a coastal storm merely as an emotional mirror reflecting a character's inner rage or sorrow, keeping human psychology at the centre. By contrast, an ecocritical perspective challenges anthropocentric dominance, asking how sensory diction, active verbs, and syntax grant the non-human environment autonomous agency or stark indifference to human drama. Applying the 'One-Sentence Plain English' Rule prevents jargon overload by requiring that any critical term (such as anthropocentrism) be explained clearly in one crisp sentence tied directly to a concrete textual quotation — deleting abstract labels that obscure primary close reading.",
        markScheme: [
          {
            point: "Defines conventional pathetic fallacy as projecting human emotion onto nature as a passive mirror/backdrop",
            keywords: ["mirror", "backdrop", "human", "emotion", "reflecting"],
          },
          {
            point: "Explains that ecocriticism interrogates anthropocentrism and examines how craft grants non-human nature autonomous agency or indifference",
            keywords: ["anthropocentr", "non-human", "autonomous", "agency", "indifference"],
          },
          {
            point: "Explains the 'One-Sentence Plain English' Rule: tie any theoretical term cleanly to a quotation in plain prose or delete the jargon",
            keywords: ["plain", "quotation", "delete", "obscure", "crisp sentence"],
          },
        ],
        commonError:
          "Treating every description of weather as automatic pathetic fallacy, or burying primary poetic imagery beneath unexplained ecological theory terminology.",
      },
      {
        id: "8-hl-essay-criticism-p3-q05",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "evidence-argument-integration",
        marks: 4,
        question:
          "Examine this flawed student draft excerpt quoting a studied **verse drama** (Act 3, Scene 2, lines 45–46):\n\n*\"In Act 3 Scene 2 the guard speaks about debt. 'The iron gate remembers every debt. / No lantern thaws the frost upon its key.' (page 78) This quote shows the castle is unforgiving.\"*\n\nIdentify **three** distinct craft or MLA citation errors in the draft and write a **Band 5 embedded revision** evaluating the metaphorical diction.",
        hints: [
          "Audit four mechanics: (1) prose page number vs verse drama act/scene/line `(3.2.45–46)`, (2) dropped quote + clunky lead-in ('In Act 3 Scene 2 the guard speaks'), (3) period placed inside the quotation instead of after the closing parenthesis, and (4) weak verb ('shows') with zero analysis of 'remembers' / 'thaws' / 'frost'.",
          "Weave 2–6 word phrases smoothly into an evaluative clause ending with `(3.2.45–46).`.",
        ],
        modelAnswer:
          "**Three Errors Diagnosed:** First, a numbered verse play should be cited in MLA by act, scene, and line numbers `(3.2.45–46)` rather than a prose page number `(page 78)`. Second, the quotation is dropped as a bulky standalone sentence following a clunky lead-in ('the guard speaks... This quote shows'), with misplaced punctuation sitting inside the quotation rather than after the parenthesis. Third, the commentary merely paraphrases ('unforgiving') without dissecting personification or thermal imagery.\n\n**Band 5 Revision:** *Personifying an \"iron gate\" that rigidly \"remembers every debt\" while denying any \"lantern\" power to thaw \"the frost upon its key\" (3.2.45–46), the playwright converts fortress architecture into an implacable moral ledger where mercy freezes alongside access.*",
        markScheme: [
          {
            point: "Identifies MLA verse-drama citation error: must cite act, scene, and line `(3.2.45–46)` rather than `(page 78)`",
            keywords: ["3.2.45", "act, scene, and line", "line numbers", "act"],
          },
          {
            point: "Identifies dropped standalone quotation / clunky lead-in and misplaced full stop (must follow closing parenthesis)",
            keywords: ["dropped", "standalone", "parenthesis", "lead-in", "punctuation"],
          },
          {
            point: "Identifies weak verb / descriptive paraphrase lacking evaluation of figurative craft",
            keywords: ["paraphrase", "personification", "thermal", "dissecting", "weak"],
          },
          {
            point: "Provides a grammatically embedded Band 5 revision evaluating metallic/cold diction with clean `(3.2.45–46).` placement",
            keywords: ["iron gate", "remembers", "frost", "ledger", "implacable"],
          },
        ],
        commonError:
          "Leaving the full stop inside the quotation marks before the parenthetical citation, or citing page numbers for a lineated verse play instead of MLA's `(Act.Scene.Lines)` format.",
      },
      {
        id: "8-hl-essay-criticism-p3-q06",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "critical-theoretical-lenses",
        marks: 4,
        question:
          "Explain **four** concrete IB HL Essay principles governing the use of **optional secondary literary criticism** so that consulting a published scholar strengthens rather than damages Criteria A, B, D, and Academic Integrity.",
        hints: [
          "Cover: (1) complete optionality (not a mini Extended Essay), (2) brevity & <5% word-count cap (secondary quotes count towards 1,500w!), (3) active critical dialogue (extend, qualify, or contest with primary evidence), and (4) full in-text + Works Cited attribution to avoid patchwriting.",
          "Tie each rule explicitly to why it protects your marks or integrity.",
        ],
        modelAnswer:
          "First, secondary criticism is strictly optional — candidates can earn 20/20 purely through primary close reading, so critics should be consulted only when they genuinely sharpen inquiry rather than mimicking an Extended Essay literature review. Second, keep secondary quotations concise (under 15–20 words each) and cap total quoted criticism below 5% of the essay, because all embedded critic quotes count towards the 1,200–1,500 word limit and must never crowd out primary Criterion B analysis. Third, dialogue actively with any cited scholar by extending, qualifying, or contesting their claim using fresh micro-evidence from the primary work instead of treating the critic as an unexamined authority. Fourth, uphold IB Academic Integrity by pairing every direct quote and paraphrased idea with matching in-text parenthetical citations and a consistent Works Cited entry, eliminating patchwriting.",
        markScheme: [
          {
            point: "Establishes that secondary criticism is strictly optional (not mandatory like an EE literature review)",
            keywords: ["optional", "extended essay", "20/20", "primary close reading"],
          },
          {
            point: "Enforces brevity (<15–20w quotes) and a <5% cap because secondary quotations count towards 1,500w",
            keywords: ["5%", "15–20", "15-20", "crowd out", "count"],
          },
          {
            point: "Requires active dialogue (extending, qualifying, or contesting the critic via primary craft evidence)",
            keywords: ["extend", "qualif", "contest", "dialogue", "springboard"],
          },
          {
            point: "Requires matched in-text and Works Cited attribution for both quotes and paraphrases to prevent patchwriting",
            keywords: ["patchwriting", "in-text", "works cited", "paraphrased", "attribution"],
          },
        ],
        commonError:
          "Treating secondary critics as compulsory 'authorities' that prove your thesis or pasting 50-word critical excerpts without realising they devour counted primary analysis space.",
      },
      {
        id: "8-hl-essay-criticism-p3-q07",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "evidence-argument-integration",
        marks: 4,
        question:
          "Apply the **'Highlighter Audit'** (pink = micro close-reading; blue = macro whole-work trajectory) to diagnose this unseen 63-word HL Essay body excerpt from a novel study:\n\n*\"On page 12 of Chapter 1, the narrator's 'rusted latch' and 'damp stairwell' create claustrophobic decay, while short parataxis ('No bell. No lantern. Only salt.') mimics breathless fear. Furthermore, the harsh plosives in 'bolted boards' reinforce sensory dread as he waits by the porch. Clearly, these opening stylistic details establish the narrator's deep mistrust of the coastal house right from the first scene.\"*\n\nDiagnose the audit imbalance, explain its exact rubric ceiling, and state two concrete ways to weave macro trajectory into this movement.",
        hints: [
          "Count how much of the excerpt is pink (dense micro craft on page 12) versus blue (links to the turning point, motif evolution, or ending).",
          "Explain why Criteria A and C stall even when Criterion B micro-reading looks impressive.",
        ],
        modelAnswer:
          "**Highlighter Audit Diagnosis:** The paragraph highlights nearly **100% pink and 0% blue**: it delivers nimble micro close-reading of page 12's diction ('rusted latch'), parataxis, and plosives ('bolted boards'), yet remains locked entirely inside the opening scene with zero awareness of how the novel evolves.\n\n**Rubric Ceiling:** Isolating micro craft in Chapter 1 caps **Criterion A** (which requires perceptive understanding of *the work as a whole*) and **Criterion C** (which demands progressive conceptual development rather than static local commentary) around Band 3.\n\n**Two Macro-Weaving Upgrades:** First, trace how this opening threshold motif transforms or inverts at the novel's midpoint turning point — for example, showing whether the narrator later bolts the latch himself, shifting from fearful outsider to complicit warden. Second, link this claustrophobic opening cadence directly to the resolution's syntax, evaluating whether the ending fractures or echoes the house's acoustic enclosure across the whole arc.",
        markScheme: [
          {
            point: "Diagnoses a ~100% pink / 0% blue imbalance: strong micro craft trapped exclusively inside Chapter 1 / page 12",
            keywords: ["pink", "blue", "opening scene", "locked", "imbalance"],
          },
          {
            point: "Explains the exact rubric ceiling: caps Criterion A (whole-work understanding) and Criterion C (progressive development) around Band 3",
            keywords: ["whole", "criterion a", "criterion c", "band 3", "progressive"],
          },
          {
            point: "Proposes concrete Macro Link 1: tracking how the opening motif/threshold shifts or inverts at the midpoint turning point",
            keywords: ["midpoint", "turning point", "inverts", "transforms", "shifts"],
          },
          {
            point: "Proposes concrete Macro Link 2: connecting the opening cadence/imagery to the ending/resolution across the full structural arc",
            keywords: ["ending", "resolution", "arc", "echoes", "enclosure"],
          },
        ],
        commonError:
          "Assuming that rich micro-analysis of diction, plosives, and parataxis on page 12 guarantees Band 5 on Criteria A and B without zooming out to show whole-work structural transformation.",
      },
      {
        id: "8-hl-essay-criticism-p3-q08",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "critical-theoretical-lenses",
        marks: 5,
        question:
          "Evaluate how pairing an **ideological lens** (such as **postcolonial** or **Marxist**) with a **narratological / formalist** lens elevates an HL Essay on one illustrative work — such as Jean Rhys's *Wide Sargasso Sea* `[Example text — not a set text]` or Henrik Ibsen's *A Doll's House* `[Example text — not a set text]` — while guarding against BOTH the **'cookie-cutter' trap** and **jargon-dumping**.",
        hints: [
          "Show clearly what the ideological lens contributes (sharp critical question about power/dispossession/class) AND what the formal lens prevents (drifting into history or sociology reports).",
          "Ground the evaluation in concrete craft contrasts (e.g. Antoinette's lush sensory clauses vs Rochester's clipped renaming in *Wide Sargasso Sea*).",
          "Explain explicitly how staying alert to textual friction defeats the cookie-cutter trap and keeps prose clear for Criterion D.",
        ],
        modelAnswer:
          "Using Jean Rhys's *Wide Sargasso Sea* `[Example text — not a set text]` as an illustrative case, pairing a **postcolonial** lens with a **narratological** lens transforms ideological critique directly into Band 5 Criterion B craft analysis. While a standalone postcolonial inquiry risks drifting into historical commentary about nineteenth-century empire, binding it to narratology forces the essay to prove dispossession through concrete storytelling architecture — contrasting Antoinette's lush, associative sensory clauses in Part One against Rochester's clipped, cartographic syntax and unilateral renaming of 'Antoinette' to 'Bertha' in Part Two. Furthermore, evaluating how Part Two traps the reader inside Rochester's claustrophobic focalisation creates uncomfortable reader complicity before Antoinette's final corridor voice reclaims fractured agency.\n\nThis dual-lens discipline defeats **jargon-dumping** by keeping theoretical vocabulary sparse and subordinate to embedded primary quotations (preserving Criterion D elegance). Simultaneously, it breaks the **cookie-cutter trap** by confronting genuine textual friction — recognising that Antoinette's final fiery vision carries both defiant self-assertion and devastating entrapment rather than forcing the novel into a flat political slogan, lifting Criterion A to Band 5.",
        markScheme: [
          {
            point: "Stamps an illustrative work `[Example text — not a set text]` and defines the complementary role of the ideological lens",
            keywords: ["example text", "postcolonial", "marxist", "ideological", "dispossession"],
          },
          {
            point: "Explains how the narratological/formalist lens binds ideology directly to Criterion B craft rather than history/sociology commentary",
            keywords: ["narratolog", "architecture", "criterion b", "historical", "form"],
          },
          {
            point: "Illustrates with concrete stylistic contrast (e.g. Antoinette's associative sensory clauses vs Rochester's clipped renaming/focalisation)",
            keywords: ["focalisation", "renaming", "clauses", "syntax", "clipped"],
          },
          {
            point: "Explains how grounding concepts in embedded text prevents jargon-dumping and protects Criterion D clarity",
            keywords: ["jargon", "sparse", "subordinate", "criterion d", "clarity"],
          },
          {
            point: "Explains how confronting unresolved textual friction (e.g. defiance alongside entrapment) defeats the cookie-cutter trap for Criterion A",
            keywords: ["cookie-cutter", "friction", "slogan", "entrapment", "criterion a"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5 marks)",
            marks: [5, 5],
            descriptor: "Incisive evaluation showing exact synergy between ideological and formal lenses via concrete craft contrasts, cleanly neutralising both jargon-dumping and cookie-cutter slogans.",
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor: "Clear explanation of why pairing lenses helps craft focus, with some textual illustration, though treatment of textual friction or register stays brief.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor: "General textbook summary of literary theory with minimal link to specific authorial choices or rubric outcomes.",
          },
        ],
        commonError:
          "Describing two critical lenses in separate paragraphs without evaluating how the formal lens anchors ideological questions into diction, syntax, and focalisation.",
      },
      {
        id: "8-hl-essay-criticism-p3-q09",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Construct",
        guideRef: "evidence-argument-integration",
        marks: 5,
        question:
          "Read this unseen closing scene from a realist prose novel whose central HL Essay thesis argues that **domestic ritual masks rather than heals generational estrangement**:\n\n*\"Without lifting his eyes from the kettle, Father placed two chipped porcelain bowls opposite one another on the oilcloth. Steam thinned between them like frost off a windowpane. Neither spoke of the five vanished winters; he simply slid the salt tin two inches toward her elbow and sat down.\"*\n\nConstruct a **Band 5 counter-interpretation refinement sequence** (~110–145 words) that: (a) fairly grants the plausible surface reading of quiet reconciliation, (b) pivots using embedded 2–6 word micro-quotations unpacked for craft, and (c) refines — without contradicting — the central thesis.",
        hints: [
          "Open with a fair concession ('On an initial reading...' / 'A sympathetic reading might view...'), crediting the warm domestic gesture of setting two bowls and sharing salt.",
          "Pivot cleanly ('Yet...') using concrete micro-craft: averted gaze ('without lifting his eyes'), simile ('thinned... like frost'), and measured distance ('two inches', 'neither spoke').",
          "Close by refining the thesis: ritual enables fragile coexistence precisely by sealing off painful memory rather than healing it.",
        ],
        modelAnswer:
          "On an initial reading, this final kitchen tableau appears to offer understated reconciliation: by arranging \"two chipped porcelain bowls\" opposite one another and sliding \"the salt tin\" quietly toward his daughter, the father performs familiar hospitality that seems to soften years of estrangement. Yet closer attention to spatial framing and acoustic withholding undercuts any illusion of genuine healing. Refusing to lift his gaze, he lets rising steam narrow \"like frost\" — a chilling simile that converts domestic warmth into a translucent barrier mirroring their unspoken \"five vanished winters.\" Sliding the salt merely \"two inches\" calibrates cautious distance rather than intimacy. Far from contradicting the novel's trajectory of alienation, this closing ritual refines it: domestic routine permits fragile coexistence only by enforcing silence over unresolved grief.",
        markScheme: [
          {
            point: "Fairly concedes the plausible surface reading of quiet reconciliation grounded in domestic hospitality",
            keywords: ["initial reading", "reconciliation", "hospitality", "soften", "appears"],
          },
          {
            point: "Pivots smoothly using contrasting discourse marker ('Yet') toward concrete textual friction",
            keywords: ["yet", "undercuts", "illusion", "closer attention", "withholding"],
          },
          {
            point: "Grammatically embeds crisp 2–6 word micro-quotations from the passage without dropped quotes",
            keywords: ["porcelain bowls", "like frost", "vanished winters", "two inches"],
          },
          {
            point: "Evaluates authorial craft mechanisms (simile converting warmth to cold barrier, averted gaze, calibrated spatial distance)",
            keywords: ["simile", "barrier", "spatial", "distance", "chilling"],
          },
          {
            point: "Refines rather than contradicts the central thesis (ritual enables coexistence by policing silence rather than healing grief)",
            keywords: ["refines", "coexistence", "silence", "unresolved", "contradicting"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5 marks)",
            marks: [5, 5],
            descriptor: "Publication-grade counter-reading sequence: generous concession, razor-sharp embedded micro-craft pivot, and luminous thesis refinement without self-contradiction.",
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor: "Acknowledges an alternative view and cites details from the scene, though craft evaluation or thesis refinement remains slightly descriptive or abrupt.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor: "Dismisses the opposing reading as a straw man, drops long unanalysed quotes, or contradicts the essay's central claim.",
          },
        ],
        commonError:
          "Writing a dismissive straw-man opening ('Careless readers think they made up') or reversing the essay's thesis in the last line instead of deepening it through craft friction.",
      },
      {
        id: "8-hl-essay-criticism-p3-q10",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Design",
        guideRef: "hl-essay-line-of-inquiry",
        marks: 6,
        question:
          "A candidate wants to write their HL Essay on a studied **collection of 18 short stories in translation** by a single author, proposing the working title: *'Themes of Migration in Ten Stories.'* Design a complete **Band 5 recovery plan** covering:\n(a) non-overlap compliance and translated-work MLA citation hygiene,\n(b) cohesive collection scoping backed by body-word arithmetic (~1,100 body words),\n(c) a sharpened **C-F-T-E** Line of Inquiry anchored to **Culture** or **Transformation**, and\n(d) a progressive **3-movement architecture** showing conceptual evolution and a counter-reading node.",
        hints: [
          "Calculate 1,100 ÷ 10 (110w/story — superficial!) versus narrowing to 3 linked stories (~365w/story).",
          "Remember the mandatory translated-work citation rule: exact edition + translator named explicitly in Works Cited.",
          "Make sure Movements 1, 2, and 3 evolve conceptually (initial premise → complication/rupture → counter-reading & macro shift) rather than summarising three stories in parallel.",
        ],
        modelAnswer:
          "**(a) Non-Overlap & Translated-Work Integrity:** Confirm that the entire 18-story volume is strictly excluded from both the Individual Oral and Paper 2 (locking it as the 1 distinct HL Essay work while leaving the remaining studied works in the Paper 2 reserve). Because it is a work in translation, apply MLA 9th edition uniformly and explicitly credit both the exact published edition and the **translator** in the Works Cited entry.\n\n**(b) Cohesive Scoping & Body-Word Maths:** Covering 10 stories inside ~1,100 body words leaves just **110 words per story** — guaranteeing shallow plot paraphrase. Narrow instead to a cohesive arc of **3 interconnected stories** (~365 body words each) framed briefly within the wider collection's opening and closing trajectory.\n\n**(c) Sharpened C-F-T-E Line of Inquiry (Anchored to *Culture* & *Transformation*):** *How do code-switching, domestic culinary motifs, and fractured retrospective narration represent cultural transformation as both creative survival and painful self-estrangement across three linked stories in the collection?*\n\n**(d) Progressive 3-Movement Architecture (~1,100w body + ~150w intro + ~150w conclusion = ~1,400w):**\n- **Movement 1 (~365w — Foundational Premise):** Unpack lyrical culinary imagery and embedded untranslated idioms in Story 1 to show how domestic ritual initially preserves cultural memory against displacement.\n- **Movement 2 (~370w — Structural Complication):** Trace how jarring code-switching and disjointed temporal leaps in Story 2 expose generational friction, transforming inherited idioms into markers of alienation.\n- **Movement 3 (~365w — Counter-Reading & Macro Synthesis):** Acknowledge the counter-reading that linguistic hybridity signals irreversible cultural loss, then dissect Story 3's closing syntactic blend and echoing motif to argue that transformation forges an ambivalent yet resilient new voice across the volume.",
        markScheme: [
          {
            point: "Verifies strict non-overlap across the entire collection (barred from IO & Paper 2) and mandates naming the translator + exact edition in MLA Works Cited",
            keywords: ["non-overlap", "translator", "edition", "mla", "excluded"],
          },
          {
            point: "Proves via body-word arithmetic that 10 stories leaves ~110w each (superficial) and narrows to 2–3 cohesive stories (~365w each) within whole-collection frame",
            keywords: ["110", "365", "3 interconnected", "cohesive", "wider collection"],
          },
          {
            point: "Designs a sharp C-F-T-E Line of Inquiry fusing Culture/Transformation + specific craft mechanisms + arguable dual tension",
            keywords: ["code-switching", "transformation", "survival", "self-estrangement", "retrospective"],
          },
          {
            point: "Movement 1 establishes an opening formal/stylistic pattern via micro craft",
            keywords: ["movement 1", "culinary", "idioms", "preserves", "premise"],
          },
          {
            point: "Movement 2 progresses conceptually by showing structural complication, friction, or inversion",
            keywords: ["movement 2", "complication", "friction", "temporal", "alienation"],
          },
          {
            point: "Movement 3 integrates a fair counter-reading refined through macro closing craft into a nuanced synthesis",
            keywords: ["movement 3", "counter-reading", "hybridity", "ambivalent", "resilient"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5–6 marks)",
            marks: [5, 6],
            descriptor: "Complete, authoritative recovery blueprint: airtight non-overlap & translator hygiene, exact 110w-vs-365w arithmetic, razor-sharp C-F-T-E inquiry, and genuinely evolving 3-movement arc with counter-reading.",
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor: "Sound scoping reduction and stronger inquiry question, though word arithmetic, translator citation, or progressive evolution across movements stays partly developed.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor: "General advice only; leaves excessive story count, static thematic title, or parallel story-by-story summaries.",
          },
        ],
        commonError:
          "Treating 3 chosen stories as three separate mini-essays with parallel claims ('Story 1 shows migration, Story 2 also shows migration') instead of charting conceptual progression across the cluster.",
      },
    ],
  },
  // =========================================================================
  // WRITTEN PAPER 4: Word-Budgeting, Redrafting & Criteria A–D Mastery
  // 10 Written Qs | Marks progression: [2, 2, 3, 3, 4, 4, 4, 5, 5, 6] = 38 marks
  // =========================================================================
  {
    id: "8-hl-essay-criticism-p4",
    title: "Written Paper 4 — Word-Budgeting, Redrafting & Criteria A–D Mastery",
    level: "HL",
    questions: [
      {
        id: "8-hl-essay-criticism-p4-q01",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "hl-essay-drafting-rubric",
        marks: 2,
        question:
          "Distinguish precisely which elements of an HL Essay document are **EXCLUDED** from the official 1,200–1,500 word count from those that are **INCLUDED**, clarifying the exact rule for **embedded quotations** and **explanatory footnotes**.",
        hints: [
          "List the excluded bibliographic/structural apparatus first (title, in-text parenthetical citations, purely bibliographic footnotes, Works Cited).",
          "Clarify why ALL embedded quotations (primary & secondary) and explanatory commentary footnotes remain counted.",
        ],
        modelAnswer:
          "Strictly **excluded** from the official count are the essay title, in-text parenthetical citations (e.g. `(Shelley 114)`), footnotes used purely for bibliographic referencing, and the Works Cited / Bibliography list. Strictly **included** are the introduction, all body paragraphs, the conclusion, **all primary and secondary quotations** embedded in the prose, and any explanatory footnotes containing analytical commentary.",
        markScheme: [
          {
            point: "Accurately names excluded items: essay title, in-text parenthetical citations, purely bibliographic footnotes, and Works Cited / Bibliography",
            keywords: ["title", "parenthetical", "works cited", "bibliographic"],
          },
          {
            point: "Accurately clarifies that all prose plus ALL embedded primary/secondary quotations and explanatory commentary footnotes ARE included",
            keywords: ["primary and secondary", "quotations", "explanatory", "commentary", "included"],
          },
        ],
        commonError:
          "Assuming primary quotations or long analytical footnotes do not count towards the 1,500-word limit — leading candidates to sail unknowingly past the stop-reading wall.",
      },
      {
        id: "8-hl-essay-criticism-p4-q02",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "hl-essay-drafting-rubric",
        marks: 2,
        question:
          "Explain why landing in the **1,350–1,480 counted word sweet spot** is strategically safer and higher-scoring than EITHER finishing at **1,140 words** OR pushing right up to **1,500 words**.",
        hints: [
          "Compare the risk below 1,200 words (under-developed Criteria A/B/C) against the danger right at 1,500 words (word-processor counting differences triggering the stop-reading wall).",
        ],
        modelAnswer:
          "Finishing at 1,140 words sits below the 1,200-word floor and almost invariably starves sustained whole-work analysis, micro close-reading, and counter-interpretation needed for Band 5 across Criteria A, B, and C. Conversely, aiming right at 1,500 words leaves zero safety margin against slight counting variations across word processors (such as hyphenated compounds or dashes), risking an accidental overrun where examiners stop reading at word 1,500 and ignore your conclusion.",
        markScheme: [
          {
            point: "Explains under-length risk at 1,140w (<1,200w floor): insufficient sustained development for Band 5 on Criteria A, B, and C",
            keywords: ["1,200", "under", "floor", "development", "starves"],
          },
          {
            point: "Explains overrun risk at 1,500w: word-processor counting variance (hyphens/dashes) risks crossing the stop-reading wall and losing the conclusion",
            keywords: ["margin", "hyphen", "word processor", "stop reading", "conclusion"],
          },
        ],
        commonError:
          "Believing that 1,500 words is a required target rather than a hard ceiling, or assuming a concise 1,100-word essay can easily secure Band 5 on Criteria A–C.",
      },
      {
        id: "8-hl-essay-criticism-p4-q03",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "hl-essay-drafting-rubric",
        marks: 3,
        question:
          "Read this weak 79-word draft HL Essay introduction on an illustrative drama:\n\n*\"Since the beginning of human history, playwrights have always explored how power corrupts families in society. Henrik Ibsen was born in Norway in 1828 and moved abroad for twenty-seven years, writing realistic plays that shocked nineteenth-century audiences across Europe. In A Doll's House [Example text — not a set text], money and deceit appear in almost every scene as Nora hides her secret loan from Torvald. This essay will discuss how money and power appear in Act I, Act II, and Act III of the play.\"*\n\nDiagnose **two** major rubric flaws in this draft and compose a lean (~65–85 word) **Band 5 conceptual replacement** ending on an arguable thesis.",
        hints: [
          "Spot the three traps packed in: sweeping universal cliché ('Since the beginning of human history'), wasted biographical fluff (1828 Norway), and a chronological plot roadmap ('Act I, Act II, and Act III') with zero arguable thesis or dramatic craft.",
          "Your replacement should open directly inside the conceptual tension, name author/work/concept, and land on an arguable thesis anchored to stagecraft.",
        ],
        modelAnswer:
          "**Rubric Flaws:** First, the opening squanders scarce counted words on a sweeping universal cliché ('Since the beginning of human history') and irrelevant author biography (1828 Norway), draining Criterion C focus and Criterion D conciseness. Second, it closes on a mechanical chronological roadmap ('Act I, Act II, and Act III') with no arguable thesis or dramatic craft focus, capping Criteria A and B.\n\n**Band 5 Replacement (~75 words):** *Inside the plush parlour of Henrik Ibsen's A Doll's House [Example text — not a set text], domestic affection quietly obeys the logic of credit and debt. Through transactional diction, covert domestic props, and tightening threshold stage directions, Ibsen deploys the concept of Representation to expose marital financial dependence not merely as an instrument of patriarchal infantilisation, but paradoxically as the crucible that fractures Nora's performed obedience into painful self-awakening.*",
        markScheme: [
          {
            point: "Diagnoses wasted word budget on sweeping universal cliché and/or irrelevant author biography",
            keywords: ["cliché", "universal", "biography", "squanders", "irrelevant"],
          },
          {
            point: "Diagnoses mechanical chronological roadmap lacking an arguable thesis and dramatic craft focus",
            keywords: ["roadmap", "chronological", "arguable", "thesis", "craft"],
          },
          {
            point: "Composes a lean Band 5 replacement opening directly in conceptual tension and landing on an arguable stagecraft-anchored thesis",
            keywords: ["transactional", "props", "infantilisation", "self-awakening", "representation"],
          },
        ],
        commonError:
          "Keeping a 'mini-biography' sentence or ending the revised introduction with 'This essay will examine...' instead of stating a decisive, arguable thesis directly.",
      },
      {
        id: "8-hl-essay-criticism-p4-q04",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "hl-essay-drafting-rubric",
        marks: 3,
        question:
          "Distinguish **Band 3** from **Band 5** performance on **Criterion C (Focus, Organisation & Development)** and **Criterion D (Language)** of the HL Essay rubric, supplying one concrete textual indicator that signals Band 5 on each criterion.",
        hints: [
          "For Criterion C, contrast readable yet mechanical/repetitive transitions against tightly cohesive, progressive conceptual movements within 1,200–1,500 words.",
          "For Criterion D, contrast clear prose with repetitive verbs ('shows', 'uses') and clunky quote splices against concise, varied register and effortless literary terminology.",
        ],
        modelAnswer:
          "On **Criterion C (Focus, Organisation & Development)**, Band 3 essays maintain a generally clear topic and readable paragraphs yet rely on mechanical transitions ('Secondly', 'Next in Chapter 4') where claims repeat rather than evolve; **Band 5** essays build a tightly focused, progressive architecture within 1,200–1,500 words, signalled concretely by conceptual hinge topic sentences that deepen or complicate the preceding movement.\n\nOn **Criterion D (Language)**, Band 3 prose is largely accurate yet dulled by repetitive verbs ('shows', 'uses'), informal slips, or clunky quotation lead-ins; **Band 5** language achieves concise, varied academic precision, signalled concretely by seamlessly embedded 2–8 word quotations paired with exact evaluative verbs (*destabilises, ironises, fractures*) and spotless citation polish.",
        markScheme: [
          {
            point: "Distinguishes Criterion C: Band 3 mechanical/repetitive transitions vs Band 5 tightly cohesive progressive architecture within 1,200–1,500w",
            keywords: ["mechanical", "repeat", "progressive", "cohesive", "hinge"],
          },
          {
            point: "Distinguishes Criterion D: Band 3 accurate yet repetitive verbs/clunky quote integration vs Band 5 concise, varied, precise academic register",
            keywords: ["repetitive", "clunky", "concise", "varied", "register"],
          },
          {
            point: "Provides concrete Band 5 textual indicators for both C (evolving conceptual topic sentences) and D (embedded micro-quotes + upgraded verbs/citation polish)",
            keywords: ["topic sentences", "embedded", "destabilises", "ironises", "citation"],
          },
        ],
        commonError:
          "Defining Band 5 Criterion D as 'using complex, obscure vocabulary' rather than concise clarity, accurate literary terminology, and seamless quotation integration.",
      },
      {
        id: "8-hl-essay-criticism-p4-q05",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "hl-essay-drafting-rubric",
        marks: 4,
        question:
          "Act as an IB moderator diagnosing two asymmetrical HL Essay mark profiles (each scoring 17/20):\n- **Script X:** `A: 5 · B: 3 · C: 5 · D: 4`\n- **Script Y:** `A: 3 · B: 5 · C: 4 · D: 5`\n\nAnalyse the exact rubric bottleneck holding each script back from 20/20 and prescribe one targeted redrafting intervention for each candidate.",
        hints: [
          "In Script X, A and C are 5/5 (insightful whole-work argument and sharp structure), while **B** sits at 3/5 (descriptive technique-spotting or thematic discussion without craft evaluation).",
          "In Script Y, B and D are 5/5 (razor-sharp micro craft and elegant prose), while **A** sits at 3/5 (literal conclusions, missing counter-reading, or narrow focus skipping the ending).",
        ],
        modelAnswer:
          "**Script X (A: 5, B: 3, C: 5, D: 4):** This candidate holds an insightful whole-work argument and progressive conceptual architecture, yet stalls at Band 3 on **Criterion B (Analysis & Evaluation)** because paragraphs discuss thematic ideas descriptively or engage in surface 'technique-spotting' without evaluating *how* diction, syntax, form, or staging construct meaning. **Targeted Fix:** Run Pass 2 (Craft & Verb Upgrade) and the C-E-M-M check across every movement — swapping generic claims for embedded 2–8 word phrases unpacked directly through stylistic mechanism and reader effect.\n\n**Script Y (A: 3, B: 5, C: 4, D: 5):** This candidate executes dazzling micro close-reading and polished academic prose, yet caps at Band 3 on **Criterion A (Knowledge, Understanding & Interpretation)** because interpretation remains literal, over-concentrated on early chapters, or blind to subtle ambiguity and the resolution. **Targeted Fix:** Run the Highlighter Audit to weave blue whole-work cross-references from the turning point and ending, and insert a nuanced counter-interpretation node in Movement 3 to test and deepen the thesis.",
        markScheme: [
          {
            point: "Diagnoses Script X's Criterion B bottleneck: insightful themes/structure yet descriptive commentary or technique-spotting lacking craft evaluation",
            keywords: ["technique-spotting", "criterion b", "descriptive", "authorial", "evaluate"],
          },
          {
            point: "Prescribes a concrete fix for Script X (embedded micro-quotes + C-E-M-M mechanism analysis / Pass 2 verb upgrade)",
            keywords: ["c-e-m-m", "mechanism", "pass 2", "micro", "2–8"],
          },
          {
            point: "Diagnoses Script Y's Criterion A bottleneck: dazzling micro-craft/prose yet narrow scope, literal conclusions, or neglect of ending/ambiguity",
            keywords: ["criterion a", "literal", "early chapters", "ambiguity", "ending"],
          },
          {
            point: "Prescribes a concrete fix for Script Y (whole-work macro cross-references + nuanced counter-interpretation node)",
            keywords: ["highlighter audit", "turning point", "counter-interpretation", "macro", "cross-references"],
          },
        ],
        commonError:
          "Giving generic 'proofread better' advice instead of isolating the exact single criterion sitting at Band 3 in each profile and matching it to a rubric-specific editorial tool.",
      },
      {
        id: "8-hl-essay-criticism-p4-q06",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-essay-drafting-rubric",
        marks: 4,
        question:
          "Apply **Pass 2 (Craft & Verb Upgrade)** and **Pass 3 (Precision Trim)** to rescue this bloated 70-word Band 3 draft excerpt on a studied play:\n\n*\"In order to effectively show the fact that the protagonist is losing all of her privacy in Act III, the playwright uses very harsh bright overhead lighting and long silent pauses. It can clearly be seen that this theatrical technique highlights her feeling of being watched and emphasizes the theme of surveillance in a very strong way as she stands alone in the middle of the stage.\"*\n\nProduce a lean (~35–48 word) **Band 5 rewrite** and explain **two** specific editorial upgrades applied.",
        hints: [
          "Cut every throat-clearing filler: 'In order to effectively show the fact that', 'It can clearly be seen that', 'very', 'in a very strong way'.",
          "Replace weak verbs ('uses', 'show', 'highlights', 'emphasizes') with evaluative craft verbs ('exposes', 'transforms', 'strips', 'enacts') tied to stage proxemics ('centre-stage isolation').",
        ],
        modelAnswer:
          "**Band 5 Rewrite (~41 words):** *By flooding the centre-stage tableau with stark overhead lighting across prolonged silent pauses in Act III, the playwright strips away domestic shelter, recasting the parlour as an interrogation chamber where spatial exposure enacts psychological surveillance without a single accusatory word.*\n\n**Two Editorial Upgrades Applied:**\n1. **Pass 2 (Craft & Verb Upgrade):** Replaced passive, technique-spotting verbs ('uses', 'show', 'highlights', 'emphasizes') with active evaluative verbs (*flooding, strips, recasting, enacts*), explaining *how* lighting, silence, and centre-stage proxemics transform domestic space into interrogation.\n2. **Pass 3 (Precision Trim):** Purged ~29 words of empty throat-clearing fillers ('In order to effectively show the fact that', 'It can clearly be seen that', 'very strong way'), sharpening syntactic velocity for Criterion D while reclaiming precious word budget.",
        markScheme: [
          {
            point: "Rewrite cuts bloat sharply into a lean ~35–48 word academic register free of throat-clearing fillers",
            keywords: ["flooding", "parlour", "interrogation", "shelter", "stark"],
          },
          {
            point: "Rewrite replaces generic verbs with evaluative craft analysis linking lighting, pauses, and spatial exposure to surveillance",
            keywords: ["strips", "recasting", "enacts", "proxemics", "exposure"],
          },
          {
            point: "Explains Pass 2 upgrade: substituting generic verbs ('uses/shows/highlights') with active evaluative mechanisms",
            keywords: ["pass 2", "technique-spotting", "evaluative verbs", "active"],
          },
          {
            point: "Explains Pass 3 trim: deleting redundant fillers ('in order to', 'the fact that', 'it can be seen that') to lift Criterion D conciseness",
            keywords: ["pass 3", "fillers", "conciseness", "velocity", "criterion d"],
          },
        ],
        commonError:
          "Merely swapping 'shows' for 'demonstrates' while keeping wordy constructions like 'the fact that' and failing to evaluate how centre-stage isolation transforms the room's meaning.",
      },
      {
        id: "8-hl-essay-criticism-p4-q07",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "hl-essay-drafting-rubric",
        marks: 4,
        question:
          "Explain how an HL candidate should prepare for and respond to their teacher's **one complete draft** review under official IB regulations — distinguishing **permissible holistic guidance** from **prohibited teacher editing** and explaining how the **Learner Portfolio** supports authenticity.",
        hints: [
          "Explain why you must complete Passes 1–3 yourself BEFORE handing over your ONE official complete draft.",
          "Contrast legal holistic prompts ('Check whether Movement 3 progresses beyond Movement 1') against illegal line-editing/rewriting.",
          "Connect the ongoing Learner Portfolio trail to IB Academic Integrity authentication.",
        ],
        modelAnswer:
          "First, because IB rules permit formal feedback on **one complete draft only**, a candidate should submit a polished, full-length draft (1,350–1,480 words, including thesis, progressive movements, counter-reading, conclusion, and Works Cited) after running Passes 1–3 independently — rather than wasting the checkpoint on an unfinished fragment. Second, **permissible teacher feedback** is strictly general and holistic (written or oral remarks such as 'Deepen whole-work trajectory in Movement 2' or 'Check whether your transitions feel chronological'). Third, **prohibited intervention** includes line-editing grammar, rewriting sentences, supplying analytical phrasing, or reviewing multiple complete drafts, all of which compromise independent authorship. Fourth, documenting early inquiry shifts, passage annotations, and redrafting reflections inside the **Learner Portfolio** creates an authentic intellectual trail enabling the teacher to verify original authorship under IB Academic Integrity rules.",
        markScheme: [
          {
            point: "Explains submitting a complete, self-edited full draft (not a rough fragment) to maximise the sole official feedback checkpoint",
            keywords: ["complete", "self-edited", "fragment", "checkpoint", "polished"],
          },
          {
            point: "Defines permissible feedback as general, holistic conceptual guidance without altering text",
            keywords: ["holistic", "general", "conceptual", "guidance", "oral"],
          },
          {
            point: "Distinguishes prohibited interventions: line-editing grammar, rewriting prose, or reviewing multiple complete drafts",
            keywords: ["line-editing", "rewriting", "multiple", "prohibited", "authorship"],
          },
          {
            point: "Explains how Learner Portfolio notes, annotations, and revisions authenticate independent work for IB Academic Integrity",
            keywords: ["learner portfolio", "trail", "authenticate", "verify", "integrity"],
          },
        ],
        commonError:
          "Expecting teachers to correct comma splices, upgrade vocabulary, or read a second polished draft before final upload — all of which violate official IB supervision boundaries.",
      },
      {
        id: "8-hl-essay-criticism-p4-q08",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-essay-drafting-rubric",
        marks: 5,
        question:
          "A candidate's complete HL Essay file reports **1,660 total words** in their word processor. It contains:\n- A **16-word title**, **26 words** inside in-text parenthetical citations, and a **98-word Works Cited** page;\n- An **85-word explanatory footnote** debating a secondary critic;\n- A **140-word biographical context paragraph** right after the introduction; and\n- **Two 55-word block quotations** (110 words total) inside body paragraphs.\n\nCalculate the exact **official IB counted word total**, evaluate the immediate rubric danger of submitting as-is, and design a **quantitative surgical cut-and-reinvest plan** landing cleanly inside **1,350–1,480 words** while lifting Criteria A, B, and D.",
        hints: [
          "Add ONLY excluded items: 16 (title) + 26 (parentheticals) + 98 (Works Cited) = 140 words. Remember: the 85w explanatory commentary footnote COUNTS!",
          "Subtract 140 from 1,660 = 1,520 counted words (20 words past the 1,500w stop-reading wall!).",
          "Delete the 140w biography and 85w explanatory footnote, condense the two 55w block quotes down to ~15w of embedded phrases (−95w), then reinvest ~220w into deeper craft and counter-reading to land cleanly at ~1,420w!",
        ],
        modelAnswer:
          "**Official Counted Word Calculation:** Only the title (16w), parenthetical citations (26w), and Works Cited (98w) are excluded (`16 + 26 + 98 = 140w`). Crucially, both the 85-word explanatory commentary footnote and the 110 words of block quotations **count**. Official counted length = `1,660 − 140 = 1,520 counted words`.\n\n**Rubric Danger:** Submitting at 1,520 counted words breaches the strict 1,500-word ceiling; examiners stop reading at word 1,500, amputating the closing synthesis and damaging Criteria A, B, and C — while biographical filler and long block quotes already drag down Criteria B and D.\n\n**Quantitative Surgical Cut-and-Reinvest Plan (Target: 1,420 Counted Words):**\n1. **Delete the 140w biographical context paragraph (−140w → 1,380w):** Eliminates non-literary history-dumping and tightens Criterion C focus.\n2. **Cut the 85w explanatory footnote (−85w → 1,295w):** Removes counted bottom-of-page clutter (incorporating at most a crisp 15-word dialogue reference inline only if essential).\n3. **Distil both 55w block quotes (110w) into ~15w of embedded 2–8 word micro-phrases (−95w → 1,200w):** Upgrades syntactic fluency (Criterion D) and forensic focus.\n4. **Reinvest +220w into evaluative craft analysis and a nuanced counter-interpretation node (→ 1,420 counted words):** Lands squarely inside the 1,350–1,480w Band 5 sweet spot with an 80-word buffer beneath 1,500w and markedly higher analytical density across Criteria A, B, and D.",
        markScheme: [
          {
            point: "Correctly subtracts ONLY title (16) + parentheticals (26) + Works Cited (98) = 140w, explicitly keeping the 85w explanatory footnote counted, yielding 1,520 counted words",
            keywords: ["1,520", "1520", "140", "explanatory", "count"],
          },
          {
            point: "Evaluates truncation hazard: crossing 1,500w causes examiners to stop reading, severing closing synthesis and harming Criteria A, B, and C",
            keywords: ["stop reading", "amputat", "truncat", "1,500", "synthesis"],
          },
          {
            point: "Cuts both the 140w biographical detour and the 85w explanatory footnote to reclaim 225 wasted words",
            keywords: ["biographical", "−140", "-140", "−85", "-85"],
          },
          {
            point: "Condenses the two 55w block quotations into crisp embedded micro-phrases (−95w), boosting Criteria B and D",
            keywords: ["micro-phrases", "embedded", "−95", "-95", "fluency"],
          },
          {
            point: "Reinvests freed budget into deeper craft evaluation / counter-reading so final sum lands mathematically inside 1,350–1,480w (e.g. 1,420w)",
            keywords: ["1,420", "1420", "reinvest", "counter-interpretation", "sweet spot"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5 marks)",
            marks: [5, 5],
            descriptor: "Spotless word-count arithmetic catching the explanatory-footnote trap (1,520w), sharp truncation diagnosis, and exact cut-and-reinvest maths landing cleanly in 1,350–1,480w.",
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor: "Sound trimming advice (cutting biography and block quotes) though footnote accounting or final quantitative reinvestment arithmetic has minor gaps.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor: "Miscounts excluded items (treating explanatory footnotes or block quotes as excluded) or suggests cutting core analysis/conclusion.",
          },
        ],
        commonError:
          "Subtracting the 85-word explanatory footnote or the 110 words of block quotes as though they were excluded — falsely concluding the essay sits safely at 1,435 or 1,325 words when it actually violates 1,500w.",
      },
      {
        id: "8-hl-essay-criticism-p4-q09",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Construct",
        guideRef: "hl-essay-drafting-rubric",
        marks: 5,
        question:
          "Read this Band 3 concluding paragraph from a draft HL Essay exploring how **domestic architecture and interrupted dialogue represent confinement and speech** in a studied play:\n\n*\"In conclusion, this essay has proved that the playwright uses locked doors in Act I, silent dinners in Act II, and shouting in Act III to show domestic entrapment. All three examples prove that family homes can be very oppressive. Also, the minor neighbour Mrs Hale says in Act II Scene 4, 'Even the wallpaper leans inward to listen here,' which is another great metaphor for spying. Therefore, audiences today should remember to communicate honestly with their families.\"*\n\nDiagnose **three** rubric flaws in this conclusion, then construct a **Band 5 reflective synthesis conclusion** (~105–135 words) that elevates the essay's arc cleanly.",
        hints: [
          "Spot all four classic Band 3 conclusion traps: (1) mechanical repetition of Acts I–III + blunt 'proved', (2) introducing a brand-new unanalysed character/quote ('Mrs Hale') at the end, (3) preachiness ('audiences today should remember...'), and (4) informal register ('great metaphor', 'very oppressive').",
          "In your ~115w Band 5 rewrite, synthesise how the movements evolved the thesis without verbatim repetition, and widen gracefully to the play's wider literary/theatrical stakes.",
        ],
        modelAnswer:
          "**Three Rubric Flaws Diagnosed:** First, the paragraph mechanically recaps Acts I–III with blunt verbs ('proved', 'show'), stalling Criterion C progression. Second, dropping a brand-new minor character (Mrs Hale) and an unexamined quotation into the closing lines ruptures structural closure under Criteria B and C. Third, closing with moralising advice ('audiences today should remember...') and informal praise ('great metaphor') undercuts scholarly register under Criteria A and D.\n\n**Band 5 Reflective Synthesis Conclusion (~118 words):** *Across the play's tightening domestic geometry, architecture and speech never operate as passive backdrop; they evolve together from polite containment into volatile exposure. What begins as courteous deference framed by closed thresholds gradually fractures once interrupted dialogue strips away the illusion of shared domestic language, revealing that silence itself functions as an instrument of control. Even the closing act's apparent confrontation refuses simplistic liberation, leaving spectators confronted with how deeply institutional habits inhabit private rooms. By choreographing architectural boundary against acoustic rupture, the playwright elevates a single household dispute into a sharp theatrical meditation on representation — demonstrating that genuine self-articulation demands dismantling not only external locks, but the rehearsed scripts spoken inside them.*",
        markScheme: [
          {
            point: "Diagnoses mechanical Act I–III repetition and blunt 'proved/show' summary capping Criterion C",
            keywords: ["recap", "mechanically", "proved", "repetition", "criterion c"],
          },
          {
            point: "Diagnoses importing an unanalysed new character/quotation (Mrs Hale) at the end, breaking closure",
            keywords: ["mrs hale", "unexamined", "brand-new", "closure", "ruptures"],
          },
          {
            point: "Diagnoses moralising real-world preachiness ('audiences today should') and informal phrasing ('great metaphor')",
            keywords: ["moralising", "preach", "informal", "register", "great metaphor"],
          },
          {
            point: "Constructed conclusion synthesises conceptual progression across the play without repeating topic sentences verbatim or adding new quotes",
            keywords: ["tightening", "evolv", "thresholds", "fractures", "silence"],
          },
          {
            point: "Constructed conclusion sustains Band 5 Criterion D authority and widens gracefully to wider literary/theatrical stakes (no preachiness)",
            keywords: ["choreographing", "representation", "meditation", "rehearsed", "spectators"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5 marks)",
            marks: [5, 5],
            descriptor: "Razor-sharp diagnosis of all three conclusion traps paired with a concise, luminous ~115w reflective synthesis conclusion modelling Band 5 Criteria A, C, and D.",
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor: "Identifies key conclusion errors accurately and produces a smoother replacement, though final synthesis stays somewhat summary-bound.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor: "Partial diagnosis; replacement repeats earlier acts mechanically, adds fresh evidence, or closes with moral advice.",
          },
        ],
        commonError:
          "Ending an analytical HL Essay with a real-world life lesson ('Therefore, society should...') or smuggling in one last exciting quotation in the concluding paragraph.",
      },
      {
        id: "8-hl-essay-criticism-p4-q10",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-essay-drafting-rubric",
        marks: 6,
        question:
          "A strong HL candidate achieves top bands on timed Paper 1 (unseen analysis, 40 marks at HL) and May 2026 Paper 2 (comparative essay on two works, 25 marks across Criteria A, B1, B2, C, and D), yet their first complete **HL Essay** draft stalls at **13/20 (A: 3 · B: 4 · C: 3 · D: 3)** because they mixed timed-exam habits with **Extended Essay (EE)** research habits. Evaluate **three** assessment-specific shifts required to bridge into Band 5 HL Essay mastery, mapping each shift directly to **Criteria A–D**.",
        hints: [
          "Shift 1 (vs Extended Essay): shed the 4,000-word research/literature-review mindset — secondary critics are optional and <5% cap inside a strict 1,200–1,500w ceiling!",
          "Shift 2 (vs Paper 1 unseen passage): move beyond local single-extract commentary into the Micro–Macro Double Helix + whole-work trajectory across ONE studied work (non-overlapping with IO & Paper 2).",
          "Shift 3 (vs timed Paper 2 comparison): swap two-work comparison and exam-pressure 'first-draft prose' for deep single-work inquiry, a craft-tested counter-reading, and the 3-Pass Redrafting Protocol (A-V-W) + spotless MLA citation.",
        ],
        modelAnswer:
          "Bridging from timed exam essays and Extended Essay habits into a 20/20 **HL Essay** (1,200–1,500 words, 20 marks: A5/B5/C5/D5, 20% HL) requires three deliberate assessment-specific recalibrations:\n\n**1. Shedding Extended Essay Literature-Review Bulk for Compact Primary Precision (Lifts Criteria B, C & D):** Unlike a 4,000-word Extended Essay requiring sustained secondary scholarship, the HL Essay makes critics strictly optional and enforces a hard 1,500-word stop-reading wall where all quotes count. Stripping away multi-critic exposition and capping optional secondary quotes under 5% restores ~78% (~1,100w) of the budget to progressive primary close reading (Criterion B & C) and tightens concise register (Criterion D).\n\n**2. Upgrading Paper 1 Single-Extract Craft into Whole-Work Micro–Macro Architecture (Lifts Criteria A & C):** Whereas HL Paper 1 rewards forensic dissection of two unseen extracts in isolation, the HL Essay evaluates sustained command of **one entire studied work** (kept strictly non-overlapping with the IO and Paper 2). Pairing embedded 2–8 word micro-quotations with whole-work structural pivots — openings, turning points, endings, and a fair counter-interpretation node — moves Criterion A from local Band 3 observations to perceptive whole-work synthesis.\n\n**3. Replacing Timed Exam Prose & Comparative Breadth with Disciplined 3-Pass Redrafting and Citation Polish (Lifts Criteria C & D):** Unlike May 2026 Paper 2 (where 25 marks span comparative Criterion B2 across two works under exam timing), the HL Essay trades two-work comparison for deep single-work recursion and gives redrafting time. Deploying the **A-V-W 3-Pass Redrafting Protocol** (auditing progressive Architecture, upgrading weak Verbs, enforcing the 1,350–1,480w Word Wall and spotless MLA edition/translator citations after the single holistic teacher review) eliminates rushed exam phrasing and unlocks Band 5 across Criteria C and D.",
        markScheme: [
          {
            point: "Evaluates Shift 1 (vs EE): dropping literature-review bloat, recognising optionality / <5% secondary cap inside the strict 1,200–1,500w ceiling",
            keywords: ["extended essay", "4,000", "optional", "5%", "1,500"],
          },
          {
            point: "Maps Shift 1 clearly to Criterion B (primary close reading), C (word-budget focus), and/or D (conciseness)",
            keywords: ["primary close reading", "criterion b", "budget", "concise"],
          },
          {
            point: "Evaluates Shift 2 (vs Paper 1): expanding isolated unseen micro-craft into Micro–Macro whole-work trajectory + counter-interpretation on ONE non-overlapping work",
            keywords: ["micro–macro", "micro-macro", "whole-work", "counter-interpretation", "non-overlapping"],
          },
          {
            point: "Maps Shift 2 clearly to Criterion A (perceptive whole-work synthesis/ambiguity) and C (progressive development)",
            keywords: ["criterion a", "turning points", "synthesis", "perceptive"],
          },
          {
            point: "Evaluates Shift 3 (vs timed Paper 2): swapping two-work comparison / first-draft exam prose for deep single-work redrafting via A-V-W (1,350–1,480w) and MLA citation hygiene",
            keywords: ["a-v-w", "redrafting", "1,350–1,480", "1,350-1,480", "mla"],
          },
          {
            point: "Maps Shift 3 clearly to Criterion C (progressive architecture) and Criterion D (polished register, verb upgrades, translator/edition citations)",
            keywords: ["criterion d", "verbs", "translator", "holistic", "criterion c"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5–6 marks)",
            marks: [5, 6],
            descriptor: "Masterful cross-assessment evaluation distinguishing EE, Paper 1, and May 2026 Paper 2 (25m) from HL Essay demands with three razor-sharp shifts mapped precisely onto Criteria A–D.",
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor: "Clear identification of three relevant adjustments (word limit, whole-work scope, redrafting/citations), though evaluation of assessment differences or Criterion A–D mapping stays partly general.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor: "Generic study tips without accurately distinguishing HL Essay rules from Paper 1, Paper 2, and EE demands.",
          },
        ],
        commonError:
          "Treating all IB English assessments as interchangeable essay formats — either overloading the HL Essay with EE-style critics or submitting lightly edited 'exam-style' prose without running an A-V-W redraft and MLA citation audit.",
      },
    ],
  },
];
