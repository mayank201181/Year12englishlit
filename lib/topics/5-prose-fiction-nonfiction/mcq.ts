import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "5-prose-fiction-nonfiction-m1",
    title: "MCQ Paper 1 — Prose Fiction: Perspective, Focalisation & Temporal Craft",
    level: "SL",
    questions: [
      {
        id: "5-prose-fiction-nonfiction-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen prose extract:\n\n> *Nadia set the telegram beside the salt cellar. Really, could her brother not have waited until after Sunday lunch to announce he was selling the orchard? She smoothed the tablecloth twice.*\n\nWhich narrative technique operates in the second sentence?",
        options: [
          "External camera-eye focalisation",
          "Direct quoted interior monologue",
          "Free indirect discourse",
          "Omniscient zero focalisation",
        ],
        answerIndex: 2,
        hints: [
          "Check the pronouns and tense in the second sentence: 'her brother', 'could... not have waited'.",
          "Notice that there are no quotation marks and no reporting tag like 'she thought', yet Nadia's exasperated voice ('Really, could...') dominates.",
        ],
        explanation:
          "Free indirect discourse blends third-person past-tense grammar ('her brother', 'could') with a character's unquoted conversational idiom ('Really') and rhetorical question, fusing narrator syntax with character consciousness.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "In Gérard Genette's narratology, what is the precise distinction between narrative **voice** and **focalisation**?",
        options: [
          "Voice identifies who speaks grammatically, whereas focalisation identifies whose perception filters the events",
          "Voice refers exclusively to spoken character dialogue, whereas focalisation refers to descriptive paragraphs",
          "Voice describes the historical author's biography, whereas focalisation describes the reader's interpretation",
          "Voice determines whether events are chronological, whereas focalisation determines the speed of pacing",
        ],
        answerIndex: 0,
        hints: [
          "Think of the two core questions Genette separates: 'Who speaks?' versus 'Who sees?'",
          "A third-person grammatical narrator can still perceive events strictly through one character's mind.",
        ],
        explanation:
          "Genette distinguishes voice (the grammatical speaking instance: first-, second-, or third-person narration) from focalisation (the perceptual angle controlling how much information enters the narrative).",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen extract:\n\n> *Two men entered the station café at six. The taller one ordered black coffee and laid a grey folder flat beside his saucer. Neither spoke while the 6:15 express rattled the windowpanes. When the bill arrived, the shorter man folded a banknote into thirds and left without touching his cup.*\n\nWhich type of focalisation governs this passage?",
        options: [
          "Fixed internal focalisation through the taller traveller",
          "Zero focalisation with sweeping omniscient commentary",
          "Multiple internal focalisation alternating between both men",
          "External focalisation limited strictly to observable surfaces",
        ],
        answerIndex: 3,
        hints: [
          "Does the narrator reveal any unspoken emotion, memory, or motive inside either man's mind?",
          "Notice how the narration behaves like a silent film camera recording only physical gestures and silence.",
        ],
        explanation:
          "External focalisation withholds all interior thoughts and motives, reporting only externally observable actions, objects, and silences to generate enigma and cool restraint.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Why does a subtle shift from Level 4 (free indirect discourse) back to Level 1 (panoramic third-person) on John Gardner's psychic distance scale often create powerful pathos?",
        options: [
          "It proves the protagonist has become completely objective and emotionally healed",
          "It abruptly pulls the reader out of intimate consciousness, leaving the character visibly small and isolated",
          "It signals that the story has permanently switched from prose fiction into historical non-fiction",
          "It eliminates all figurative imagery so the narrator can summarise the remaining plot efficiently",
        ],
        answerIndex: 1,
        hints: [
          "Visualise a cinema camera pulling swiftly backward from an extreme close-up to a wide aerial shot.",
          "Ask how that sudden distance changes our emotional posture toward a vulnerable character.",
        ],
        explanation:
          "Zooming out rapidly from intimate interiority to distant panoramic observation creates a chilling sense of detachment or insignificance, framing the character's private pain against a vast, indifferent world.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen first-person extract:\n\n> *I assure you I took the bronze astrolabe purely to prevent clumsy museum interns from scratching its lacquer. That Dr Lin locked the archive wing the next morning merely demonstrates how prone academics are to melodrama.*\n\nWhich combination of textual cues most clearly signals narrative unreliability here?",
        options: [
          "Defensive over-insistence, euphemistic self-justification, and dismissive reframing of another's alarm",
          "Frequent shifts into second-person plural pronouns combined with archaic nautical vocabulary",
          "Explicit admission of theft paired with humble remorse for disrupting the university archive",
          "External camera-eye description of the archive wing without any first-person commentary",
        ],
        answerIndex: 0,
        hints: [
          "Compare what the narrator physically did (removed an artefact) with how they spin Dr Lin's response.",
          "Notice phrases like 'I assure you', 'purely to prevent', and 'prone... to melodrama'.",
        ],
        explanation:
          "Unreliability emerges through the fissure between event and spin: the narrator opens defensively ('I assure you'), rationalises theft as conscientious care, and belittles Dr Lin's security response as mere 'melodrama'.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "A novel opens in the middle of a heated courtroom cross-examination without introducing the defendant's childhood or the crime's background until Chapter Three. Which structural opening technique is used?",
        options: [
          "A concentric frame narrative",
          "A proleptic epilogue",
          "An opening in medias res",
          "A descriptive pause",
        ],
        answerIndex: 2,
        hints: [
          "The Latin phrase literally means 'into the middle of things'.",
          "Notice that exposition is withheld so the reader enters directly mid-crisis.",
        ],
        explanation:
          "Opening in medias res drops the reader straight into active conflict, generating immediacy and compelling active reconstruction of preceding events when later analepses arrive.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "In a short story, Paragraph 4 closes with a character lifting a suitcase onto a ferry ramp; Paragraph 5 begins, *'Eleven winters later, the pier pilings were green with barnacles.'* What pacing device occurs across the paragraph break, and what effect does it commonly create?",
        options: [
          "Descriptive pause — freezing clock time to dwell on sensory textures of winter",
          "Temporal ellipsis — erasing eleven years of unspoken estrangement or unvoiced grief",
          "Dramatic scene — matching discourse time directly to real-time ferry boarding",
          "Proleptic dialogue — interrupting the ferry departure with spoken courtroom testimony",
        ],
        answerIndex: 1,
        hints: [
          "How much story time elapses versus how many lines of text are spent narrating those eleven years?",
          "Zero lines for eleven years signals a deliberate silence or leap in discourse time.",
        ],
        explanation:
          "A temporal ellipsis omits a span of story time entirely (zero discourse space for eleven story years), forcing the reader to infer years of silent absence, rupture, or endurance through the weathered pier image.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Read this unseen extract:\n\n> *As Tariq signed the foreclosure deed, he could not yet know that the very clerk handing him the fountain pen would buy his vineyard at auction two summers hence.*\n\nWhich temporal device is deployed here, and how does it affect suspense?",
        options: [
          "Analepsis — immersing the reader in Tariq's nostalgic childhood harvests",
          "Ellipsis — skipping directly over the auction to avoid emotional melodrama",
          "Frame narration — distancing the transaction through an unnamed archivist's diary",
          "Prolepsis — foregrounding dramatic irony so tension shifts from what happens to how betrayal unfolds",
        ],
        answerIndex: 3,
        hints: [
          "Look at the time direction of 'could not yet know... two summers hence'.",
          "When the narrator grants the reader future knowledge withheld from the character, what kind of irony arises?",
        ],
        explanation:
          "Prolepsis reaches forward into the future ('two summers hence'), creating dramatic irony that shifts suspense away from plot surprise toward the painful mechanics of deception and vulnerability.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "In a Gothic or modernist novel structured as a **frame narrative** (such as Mary Shelley's *Frankenstein* `[Example text — not a set text]`), what is the primary analytical value of the outer framing layer?",
        options: [
          "It guarantees that the inner narrative is historically verified and free of bias",
          "It simplifies the chronology so readers never encounter flashbacks or gaps",
          "It foregrounds mediation, reliability, and how testimony mutates across listeners",
          "It removes the need for characterisation inside the embedded central story",
        ],
        answerIndex: 2,
        hints: [
          "Think about what happens when Story B reaches you only because Listener A heard it and wrote it down.",
          "Does adding layers of retelling increase certainty or complicate truth-claims?",
        ],
        explanation:
          "A frame narrative draws attention to the act of storytelling itself — filtering events through multiple narrators and inviting readers to interrogate memory, hearsay, audience bias, and narrative authority.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Read this unseen extract:\n\n> *Outside the maternity ward, lemon trees blazed in spotless morning light and sparrows bickered cheerfully over crumbs, while inside Room 4B Mara folded the unworn knit booties back into tissue paper.*\n\nHow does the setting operate in relation to Mara's grief?",
        options: [
          "Through ironic environmental contrast, where bright indifferent nature sharpens private bereavement",
          "Through classic pathetic fallacy, where gloomy weather directly mirrors Mara's mourning",
          "Through utopian pastoral symbolism, promising that Mara will soon recover completely",
          "Through externalised Gothic horror, personifying the sparrows as omens of malice",
        ],
        answerIndex: 0,
        hints: [
          "Compare the mood outside the window ('spotless morning light', 'cheerfully') with the quiet tragedy inside Room 4B.",
          "Does the landscape sympathise with Mara's sorrow, or clash painfully against it?",
        ],
        explanation:
          "Rather than pathetic fallacy (weather mirroring mood), the passage uses ironic environmental contrast: the vibrant, indifferent morning amplifies Mara's isolation and quiet devastation.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "What distinguishes Band 5 IB analysis of a prose **symbol** from a lower-band reading?",
        options: [
          "Listing every single occurrence of the object in the chapter without quoting context",
          "Tracing how the symbol's connotations shift, accumulate tension, or invert ironically across the text",
          "Assigning one universal dictionary equation such as 'water always represents spiritual rebirth'",
          "Treating the object purely as a realistic prop with zero conceptual significance",
        ],
        answerIndex: 1,
        hints: [
          "Think about how a domestic object (like a wedding ring or brass compass) can mean security on page 1 and entrapment on page 100.",
          "IB Criterion B rewards dynamic, context-sensitive interpretation rather than rigid decoding.",
        ],
        explanation:
          "Top-band symbol analysis avoids static one-word equations and instead examines how an image evolves under narrative pressure, accruing layered or ironic meanings.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen extract:\n\n> *You tell yourself the cramped studio smells of cedar rather than damp plaster. You arrange the three chipped mugs handle-to-handle so any unexpected caller will admire your discipline.*\n\nWhat is the most precise analytical effect of sustained **second-person narration** (*You*) here?",
        options: [
          "It gives practical interior-design instructions directly to readers renovating small flats",
          "It creates panoramic omniscient authority across an entire apartment block",
          "It stages painful self-estrangement while implicating the reader inside quiet self-deception",
          "It eliminates internal focalisation by restricting prose solely to external camera observation",
        ],
        answerIndex: 2,
        hints: [
          "Notice the reflexive self-address 'You tell yourself...'. Who is really speaking to whom?",
          "Consider both the speaker's distance from their own pride and how 'you' pulls the reader uncomfortably close.",
        ],
        explanation:
          "Second-person narration ('You tell yourself') simultaneously dramatises a protagonist splitting away from their own vulnerability and implicates the reader inside the fragile performance of pride.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "A short story spends two crisp lines summarising five years of quiet marriage, then devotes three full pages to a ten-minute argument over a cracked porcelain bowl. What narratological principle explains this structural choice?",
        options: [
          "The author lost control of chronology and accidentally inserted a frame narrative",
          "Discourse time must always mirror clock duration proportionally to maintain realism",
          "Compression in the opening proves the marriage had no psychological relevance",
          "Contrasting rapid summary against a dilated scene concentrates thematic rupture inside one domestic catalyst",
        ],
        answerIndex: 3,
        hints: [
          "Compare Genette's duration modes: summary (5 years in 2 lines) vs scene/stretch (10 minutes in 3 pages).",
          "Why would a writer pour almost the entire word budget into a single trivial object breaking?",
        ],
        explanation:
          "Juxtaposing compressed summary with an expansive real-time scene signals that years of unspoken strain have crystallised inside one seemingly minor domestic fracture — turning the bowl into a symbolic flashpoint.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Two sisters in a novel inherit an empty tailoring shop: Mei meticulously repairs every moth-eaten seam while Suki strips the floorboards to paint a mural across the raw pine. Analytically, how do the sisters function structurally?",
        options: [
          "As character foils whose contrasting acts of preservation and reinvention dramatise competing relationships to heritage",
          "As interchangeable stock figures demonstrating that siblings always share identical class values",
          "As unreliable frame narrators competing to prove who remembers their parents accurately",
          "As allegorical personifications of pathetic fallacy reflecting seasonal weather changes",
        ],
        answerIndex: 0,
        hints: [
          "Look at the structured contrast between repairing old seams and painting raw wood.",
          "What term describes two contrasted figures whose opposing choices illuminate a central conceptual tension?",
        ],
        explanation:
          "Mei and Suki operate as foils: their sharply contrasted tactile actions embody a conceptual tension between dutiful conservation of the past and disruptive creative renewal.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen sentence:\n\n> *Tomorrow was the hearing, and if the magistrates possessed an ounce of sense — which of course they did not — they would throw the petition straight into the grate.*\n\nWhich textual marker is the sharpest linguistic proof of **free indirect discourse** in this sentence?",
        options: [
          "The formal courtroom noun 'magistrates' paired with the collective pronoun 'they'",
          "The proximal future deictic 'Tomorrow' fused with past-tense 'was' alongside the character's parenthetical scoff",
          "The absence of any emotional attitude or evaluative idiom toward the legal system",
          "The use of first-person present-tense verbs establishing live interior monologue",
        ],
        answerIndex: 1,
        hints: [
          "Look closely at the very first two words: 'Tomorrow was'. Normally in standard past-tense reporting, we would write 'The following day was'.",
          "Pair that deictic clash with the sarcastic parenthetical aside 'which of course they did not'.",
        ],
        explanation:
          "Pairing a character-anchored temporal deictic ('Tomorrow') with narrative past tense ('was'), alongside the caustic evaluative aside ('which of course they did not'), is a textbook hallmark of free indirect discourse.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen first-person extract:\n\n> *I scarcely exchanged three words with my upstairs neighbour all winter and never pried into her affairs. Still, I find it odd that she switched from blue willow saucers to plain stoneware the very Thursday her lamp stopped burning past eleven.*\n\nWhich textual cue most sharply exposes narrative unreliability here?",
        options: [
          "Omniscient zero focalisation revealing the neighbour's private fears directly",
          "Tonal incongruity pairing humorous slang with a tragic domestic crisis",
          "Abrupt temporal prolepsis leaping forward to announce the neighbour's eviction",
          "Micro-contradiction between claimed indifference and obsessive surveillance detail",
        ],
        answerIndex: 3,
        hints: [
          "Compare the speaker's claim in Sentence 1 ('never pried') against the exact particulars recalled in Sentence 2.",
          "Ask how someone who 'scarcely' noticed a neighbour could track exact china patterns and lamp curfews.",
        ],
        explanation:
          "Unreliability surfaces through micro-contradiction: claiming aloof disinterest ('never pried') directly clashes with intimate observational recall of crockery changes and late-night lamp routines. A common trap is mistaking this intimate knowledge for omniscient zero focalisation, when the narrator is actually a first-person observer exposing covert fixation.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Compare these two versions of the same moment inside a cathedral:\n\n> **Version 1:** *He told himself that the choir had simply been delayed by sleet.*\n> **Version 2:** *The choir had surely been delayed by sleet; why else would the gallery stand empty at ten past six?*\n\nWhat analytical shift occurs between Version 1 and Version 2?",
        options: [
          "Dropping the reporting tag moves from close third-person thought into double-voiced free indirect discourse",
          "Removing the reporting verb turns internal focalisation into clinical camera-eye external focalisation",
          "Inserting a rhetorical question converts third-person narration into direct quoted interior monologue",
          "Adding the adverb 'surely' establishes objective omniscient certainty about the choir's late arrival",
        ],
        answerIndex: 0,
        hints: [
          "Check John Gardner's psychic distance ladder: Level 3 uses reporting verbs ('He told himself'), whereas Level 4 removes them.",
          "Notice how 'surely' and the unquoted question let the organist's anxious self-reassurance bleed straight into narrative grammar.",
        ],
        explanation:
          "Version 1 sits at Level 3 close third-person via the explicit reporting clause ('He told himself'); Version 2 removes that buffer and adds the subjective modal ('surely') and unquoted question, sliding into Level 4 free indirect discourse. Students often mistakenly call any unquoted thought 'direct interior monologue', forgetting that direct monologue uses first-person pronouns and present tense.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "In an unseen novel extract, the executive board meets beneath acoustic walnut panelling on the ninth floor while night cleaners sign their attendance clipboards beside rattling steam pipes in a windowless sub-basement. How does setting function analytically here?",
        options: [
          "Through pathetic fallacy projecting gloomy weather onto the board's emotional mood",
          "Through nostalgic pastoral imagery idealising traditional manual trades over office work",
          "Through vertical spatial contrast encoding institutional hierarchy and invisible class power",
          "Through a concentric frame narrative proving the cleaners are telling the board's story",
        ],
        answerIndex: 2,
        hints: [
          "Look at the architectural contrast: ninth-floor walnut acoustic comfort versus windowless subterranean noise.",
          "In IB prose analysis, space rarely acts as mere backdrop — ask what social structure the architecture physically maps.",
        ],
        explanation:
          "Vertical spatial contrast (elevated soundproof luxury versus subterranean mechanical discomfort) physically encodes class stratification and institutional hierarchy. A frequent exam mistake is calling any gloomy indoor setting 'pathetic fallacy', which specifically attributes human emotion to weather or natural landscape rather than architectural power divisions.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen extract from a customs inspector's first-person log:\n\n> *At 09:14 we impounded three hand-woven woollen textiles classified under irregular personal baggage; minor vocal distress from the elderly claimant was duly noted and the desk cleared by 09:20.*\n\nHow does **tonal incongruity** reveal unreliability here?",
        options: [
          "Warm sentimental diction exaggerates a routine baggage check into melodramatic tragedy",
          "Fragmented stream-of-consciousness syntax proves the inspector suffered sudden memory loss",
          "Archaic poetic metaphor disguises the customs hall as an allegorical pastoral landscape",
          "Sanitised bureaucratic jargon masks human dispossession, exposing institutional detachment",
        ],
        answerIndex: 3,
        hints: [
          "Contrast the lived human event (seizing an elderly traveller's hand-woven heirlooms while they cry out) with phrases like 'minor vocal distress' and 'desk cleared'.",
          "Ask whether calm, administrative diction equals genuine moral objectivity.",
        ],
        explanation:
          "Tonal incongruity arises when sterile bureaucratic language ('irregular personal baggage', 'minor vocal distress') flattens acute grief into tidy clerical efficiency, exposing ideological conditioning and ethical blindness. A classic student trap is equating calm, formal register with reliable objectivity rather than interrogating what administrative euphemism conceals.",
      },
      {
        id: "5-prose-fiction-nonfiction-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Read this unseen prose extract:\n\n> *When Maestro Kovács stepped onto the podium without greeting the orchestra, four second-violinists immediately lowered their bows, slid their pencils inside their coat sleeves, and stared fixedly at their rosin boxes.*\n\nWhich characterising strategy constructs Maestro Kovács's authority here?",
        options: [
          "Explicit direct characterisation naming his cruelty through omniscient adjectives",
          "Indirect characterisation revealing intimidation through others' synchronised physical withdrawal",
          "Proleptic flashforward warning readers that the violinists will resign after the concert",
          "Internal focalisation diving deeply into Kovács's private anxieties about his rehearsal tempo",
        ],
        answerIndex: 1,
        hints: [
          "Notice that the narrator never calls Kovács 'tyrannical' or 'intimidating' — how do we still sense fear instantly?",
          "Look at whose physical micro-gestures and sudden stillness do the characterising work.",
        ],
        explanation:
          "Rather than lecturing with explicit adjectives, the extract uses indirect characterisation: the musicians' synchronised, defensive stillness ('lowered their bows', 'stared fixedly') lets the reader infer Kovács's intimidating power through embodied social reaction. Students frequently overlook how other characters' bodily reflexes function as indirect characterisation of a dominant figure.",
      },
    ],
  },

  {
    id: "5-prose-fiction-nonfiction-m2",
    title: "MCQ Paper 2 — Literary Non-Fiction: Sub-Genres, Persona & Rhetoric",
    level: "SL",
    questions: [
      {
        id: "5-prose-fiction-nonfiction-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "How does a **memoir** typically differ from a traditional **autobiography** in IB Literary Non-Fiction?",
        options: [
          "A memoir invents entirely fictional protagonists, whereas an autobiography uses real names",
          "A memoir focuses selectively on a specific theme, period, or relationship, whereas autobiography traces a comprehensive chronological life arc",
          "A memoir forbids figurative language and imagery, whereas an autobiography relies on verse metre",
          "A memoir must be written in third-person omniscient voice, whereas an autobiography uses second-person address",
        ],
        answerIndex: 1,
        hints: [
          "Think about scope: whole life from birth to retirement versus one defining summer, grief, or family bond.",
          "Memoir also tends to foreground the fragile, selective act of remembering itself.",
        ],
        explanation:
          "While autobiography aims for broad chronological coverage of a life, memoir selects a tight thematic thread, period, or relationship and often meditates openly on how memory reshapes experience.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Read this unseen sentence from a public address:\n\n> *We measured the coastline in hectares; we forgot to measure it in funerals.*\n\nWhich rhetorical device defines the balanced structure of this sentence?",
        options: [
          "Hyperbolic pathetic fallacy",
          "Nesting hypotactic subordination",
          "Chronological temporal ellipsis",
          "Parallel syntactic antithesis",
        ],
        answerIndex: 3,
        hints: [
          "Notice the mirrored structure across the semicolon: 'measured... in hectares' vs 'forgot to measure... in funerals'.",
          "Which scheme places opposing concepts inside balanced parallel grammar?",
        ],
        explanation:
          "Antithesis juxtaposes opposing terms ('hectares' of bureaucratic land measurement versus human 'funerals') inside balanced parallel clauses, sharpening ethical condemnation.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Read this unseen memoir excerpt:\n\n> *The ferry horn sounded. My father tightened his scarf. He did not turn back. The quay shrank to a grey matchstick.*\n\nWhich syntactic choice shapes the emotional tone here?",
        options: [
          "Parataxis — placing stark independent clauses side by side to enact stoic restraint and shock",
          "Hypotaxis — layering causal subordinate clauses to explain every motive behind the departure",
          "Anaphora — repeating an identical opening phrase across four consecutive rhetorical questions",
          "Epistrophe — closing every sentence with the same refrained noun to build comic rhythm",
        ],
        answerIndex: 0,
        hints: [
          "Count the subordinating conjunctions ('because', 'although', 'while') — there are none.",
          "Notice how four stripped-down independent sentences force the reader to feel the unspoken ache inside the pauses.",
        ],
        explanation:
          "Parataxis sets short, unsubordinated clauses side by side without explanatory conjunctions, conveying muted emotional shock and stoic restraint far more powerfully than melodramatic explanation.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Read this unseen speech excerpt:\n\n> *They promised us bridges that would hold; they promised us archives that would stay open; they promised us hearings that would listen.*\n\nWhich pair of rhetorical schemes drives the momentum of this sentence?",
        options: [
          "Oxymoron and epistolary digression",
          "Pathetic fallacy and temporal prolepsis",
          "Anaphora and rhythmic tricolon",
          "Hypotaxis and unreliable focalisation",
        ],
        answerIndex: 2,
        hints: [
          "Count how many parallel clauses appear and look at the repeated opening words of each clause.",
          "Repeated clause openings + a three-part escalating rhythm have two exact classical names.",
        ],
        explanation:
          "Repeating 'they promised us' at the head of three parallel clauses combines anaphora with tricolon, building rhythmic indictment as each broken pledge escalates from physical infrastructure to democratic voice.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Read this unseen sentence from a personal essay:\n\n> *At twelve I thought my aunt's battered tin trunk held smuggled treasure; at thirty-five, lifting its rusted lid in a damp cellar, I understood it held the only letters she had ever been permitted to keep.*\n\nWhich analytical concept best explains the emotional pivot inside this sentence?",
        options: [
          "Zero omniscient focalisation exposing a fictional neighbour's secret",
          "External camera-eye observation withholding all personal evaluation",
          "Circular frame narration distancing the writer from family history",
          "The dynamic gap between the naive experiencing self and the reflective retrospective self",
        ],
        answerIndex: 3,
        hints: [
          "Compare the twelve-year-old's imagination ('smuggled treasure') with the thirty-five-year-old's recognition.",
          "In memoir, two versions of the first-person 'I' often occupy the very same sentence.",
        ],
        explanation:
          "The sentence derives its poignancy from the split memoir persona: contrasting the experiencing child's romantic fantasy with the retrospective adult's recognition of quiet domestic restriction.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "Why does a skilled literary essayist frequently open with a small, sensory **anecdote** (such as repairing a cracked teapot or misreading a street sign) before introducing wider philosophical claims?",
        options: [
          "To anchor abstract cultural questions in concrete lived particulars before scaling outward",
          "To prove that personal essays avoid conceptual argument and focus only on domestic hobbies",
          "To disguise fictional inventions so examiners cannot distinguish essays from short stories",
          "To fulfil a strict rule that non-fiction must summarise events strictly in alphabetical order",
        ],
        answerIndex: 0,
        hints: [
          "Recall the classic personal essay trajectory: concrete particular → associative expansion → structural turn → wider resonance.",
          "How does a textured real-world detail earn reader investment before big ideas arrive?",
        ],
        explanation:
          "An anchoring anecdote grounds abstract reflection in tactile human specificity, allowing recurring images from that opening scene to resonate symbolically when the essay widens its conceptual scope.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "In a personal essay on climate migration, the writer pauses mid-paragraph to write: *'I confess I once dismissed coastal relocation figures as bureaucratic alarmism — until salt water pooled beneath my own porch steps.'* How does this confession primarily function rhetorically?",
        options: [
          "It ruins the writer's logos by demonstrating permanent ignorance of environmental science",
          "It builds candid ethos through self-scrutiny while grounding urgency in embodied witness",
          "It replaces non-fiction truth-claims with ironic third-person free indirect discourse",
          "It weakens pathos by mocking ordinary homeowners who live near eroding shorelines",
        ],
        answerIndex: 1,
        hints: [
          "Does admitting a past mistake make an essayist seem less trustworthy, or more honest and self-aware?",
          "Look at how self-correction turns abstract statistics into lived testimony.",
        ],
        explanation:
          "Conceding former scepticism strengthens ethos through intellectual honesty and vulnerability, disarming hesitant readers while anchoring abstract statistics in tangible personal consequence.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "When analysing a Paper 1 **travel writing** extract, why is interrogating the **observer's gaze** essential for high Criterion A and B marks?",
        options: [
          "Because travelogues are graded primarily on whether their geographical maps are accurate",
          "Because travel writers are prohibited from using metaphors or sensory imagery",
          "Because how an outsider frames landscapes and local people reveals cultural power, bias, or humility",
          "Because travel writing always adopts external camera focalisation without an 'I' persona",
        ],
        answerIndex: 2,
        hints: [
          "Ask: who holds the pen, who gets to speak in direct quotation, and is the place romanticised as 'exotic' or 'timeless'?",
          "Travelogues always negotiate the boundary between outer journey and cultural framing.",
        ],
        explanation:
          "Analysing the observer's gaze exposes how diction, framing, and whose voices are quoted either reproduce exoticising stereotypes or enact critical self-awareness about privilege and cultural encounter.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Read this unseen sentence from a literary essay:\n\n> *Although I have checked the municipal archive twice, and though my cousin insists the market burnt in April rather than March, I still remember orange peel smouldering against wet cobblestones beneath a winter drizzle.*\n\nHow does the **hypotactic** syntax serve the writer's conceptual focus here?",
        options: [
          "Nested concessive clauses enact the uneasy negotiation between archival fact and stubborn sensory memory",
          "Short unjoined clauses mimic sudden physical panic during the original marketplace fire",
          "Balanced antithesis proves conclusively that archival dates are superior to lived experience",
          "Acoustic anaphora rallies listeners to rebuild the historic market square immediately",
        ],
        answerIndex: 0,
        hints: [
          "Notice the two subordinating conjunctions 'Although...' and 'though...' leading into the main clause 'I still remember...'.",
          "How does delaying the main clause mirror a mind weighing competing truth-claims?",
        ],
        explanation:
          "Hypotaxis ('Although... and though...') grammatically subordinates counter-evidence before landing on the main clause ('I still remember'), enacting the careful, self-aware tension between documented record and lived recall.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "What makes a **structural turn** (or *prose volta*) in a personal essay particularly valuable to analyse in a Paper 1 commentary?",
        options: [
          "It marks the exact line where a non-fiction writer switches permanently into rhyming couplets",
          "It proves the writer changed their thesis accidentally mid-draft without revising",
          "It indicates the conclusion has ended and footnotes are about to begin",
          "It reveals where the text pivots from surface anecdote or certainty into deeper complication or critique",
        ],
        answerIndex: 3,
        hints: [
          "Compare the role of a volta in a sonnet to a hinge paragraph beginning 'Yet years later...' or 'What I failed to notice then...'.",
          "Top-band essays track how meaning *develops and complicates* across a passage.",
        ],
        explanation:
          "Locating and analysing the structural turn shows how the essayist moves past initial nostalgia or assumption into ethical tension, demonstrating sophisticated structural awareness under Criteria B and C.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "Which stylistic feature is most characteristic of **literary oratory (speeches)** compared with private diary entries?",
        options: [
          "Fragmented private shorthand intelligible only to the writer years later",
          "Acoustic cadence, inclusive collective address, and responsiveness to a public historical occasion (kairos)",
          "Strict avoidance of repetition so listeners never notice rhythmic patterns",
          "Complete concealment of the speaker's moral stance through camera-eye external focalisation",
        ],
        answerIndex: 1,
        hints: [
          "Remember that a speech is written for the human ear in a shared civic moment.",
          "Think about how sound, collective pronouns ('we'), and timeliness shape spoken prose.",
        ],
        explanation:
          "Literary speeches are engineered for live vocal performance and civic urgency (kairos), harnessing acoustic cadence, rhythmic repetition, and collective address to move a gathered audience.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "A memoirist writes: *'Perhaps the veranda was narrower than I recall; perhaps my father never actually raised his voice, and I have borrowed the thunder from another summer altogether.'* What is the analytical effect of this **epistemic hedging**?",
        options: [
          "It openly interrogates memory's fallibility, paradoxically deepening ethical candour while destabilising literal certainty",
          "It proves the memoir is actually a fictional ghost story that violates every convention of non-fiction",
          "It undermines the passage's literary merit because strong non-fiction never admits interpretive doubt",
          "It shifts the passage from first-person memoir into zero-focalised omniscient biography",
        ],
        answerIndex: 0,
        hints: [
          "Look at the anaphoric repetition of 'Perhaps...' and the admission 'borrowed the thunder from another summer'.",
          "Ask what happens to reader trust when a memoirist refuses to pretend memory is a flawless video camera.",
        ],
        explanation:
          "Epistemic hedging ('Perhaps...') foregrounds memory as an active, fallible reconstruction — earning candid ethos through honesty while inviting readers to ponder how emotional truth diverges from literal archive.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "In a civic essay arguing against demolishing a public library, the author uses inclusive first-person plural pronouns (*'We all grew up in its aisles; none of us can bear sterile glass towers'*). How might a **critical IB reader** interrogate this rhetorical choice?",
        options: [
          "By praising 'we' as automatically convincing without testing whose voices it represents",
          "By claiming that plural pronouns violate grammatical rules of academic literary non-fiction",
          "By assuming the essayist literally visited the library with every resident in the city",
          "By examining how 'we' manufactures emotional consensus while potentially erasing residents with differing needs or histories",
        ],
        answerIndex: 3,
        hints: [
          "Think about inclusive pronouns as both bridge-builders and subtle acts of persuasion.",
          "Who might feel silently spoken for — or left out — by 'We all grew up in its aisles'?",
        ],
        explanation:
          "While inclusive 'we' builds communal solidarity and pathos, a nuanced Band 5 analysis also notes how universalising pronouns manufacture consensus and can smooth over dissenting class or generational perspectives.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "Read this unseen excerpt from an epistolary non-fiction letter:\n\n> *You will laugh when you see the ink blot beside Tuesday's postmark, and I know you will tell me I still press too hard on fountain nibs — yet keep the envelope anyway, because the harbour fog lifted just after I sealed it.*\n\nWhich genre-specific feature gives this passage its layered intimacy?",
        options: [
          "Zero-focalised omniscient commentary evaluating dozens of unnamed harbour commuters",
          "Direct address ('You') invoking unspoken shared history and anticipating a known recipient's exact reaction",
          "Clinical statistical logos proving the correlation between humidity and ink viscosity",
          "Strict paratactic staccato stripping out every trace of interpersonal warmth",
        ],
        answerIndex: 1,
        hints: [
          "Look at how the writer predicts the recipient's laugh and teasing remark ('I know you will tell me...').",
          "In literary letters, the absent recipient acts as an active ghostly presence shaping every sentence.",
        ],
        explanation:
          "Epistolary non-fiction harnesses direct second-person address and shared private shorthand ('you will laugh... I still press too hard'), making the reader an eavesdropper on an intimate ongoing relationship.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Why does an essayist who pairs three restrained sentences of dry statistical evidence (**logos**) with a single understated sensory image of an abandoned child's shoe often generate stronger **pathos** than pages of outraged exclamation marks?",
        options: [
          "Because IB rubrics ban all emotional diction from literary non-fiction texts",
          "Because statistical figures automatically erase human emotion from any persuasive essay",
          "Because tonal restraint invites the reader to supply the emotional judgement themselves, avoiding coercive melodrama",
          "Because switching from numbers to objects breaks the essay into two unrelated texts",
        ],
        answerIndex: 2,
        hints: [
          "Think about how readers resist heavy-handed lecturing, yet lean in when an image speaks quietly for itself.",
          "Contrast melodrama (telling the reader what to feel) with restraint (giving a concrete detail that triggers empathy).",
        ],
        explanation:
          "Understatement and tonal restraint trust the reader's ethical imagination: placing one stark concrete detail beside cool evidence creates piercing pathos without triggering resistance to sentimental manipulation.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Read this unseen speech sentence:\n\n> *When the aqueduct cracked, they promised review; when the wells ran dry, they ordered review; when the orchards blackened, they published review.*\n\nWhich rhetorical scheme is created by repeating the word *'review'* at the close of each clause?",
        options: [
          "Anaphora — hammering a repeated opening phrase to build nostalgic solidarity",
          "Hypotaxis — layering causal subordinate clauses to soften civic accountability",
          "Epistrophe — repeating the closing noun to satirise empty bureaucratic delay",
          "Antithesis — pairing opposite climatic terms inside mirrored balanced syntax",
        ],
        answerIndex: 2,
        hints: [
          "Check WHERE the repeated word ('review') lands inside every clause — at the start or at the very end?",
          "Notice how each worsening physical disaster ends in the exact same hollow administrative noun.",
        ],
        explanation:
          "Repeating 'review' at the close of successive clauses is epistrophe (contrasting with anaphora, which repeats clause openings), creating biting acoustic irony as worsening ecological ruin repeatedly dead-ends in bureaucratic paperwork. The most common student trap is labelling any clause-level repetition 'anaphora' without verifying clause position.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "In a literary essay on urban expressways, the writer rejects planners' neutral terms (*'corridor'*, *'realignment'*) and describes the motorway using surgical diction (*'excising'*, *'scar tissue'*, *'amputated streets'*). What is the primary analytical significance of this figurative lens?",
        options: [
          "It frames the city as a wounded living organism, embedding ethical argument inside lexical choice",
          "It adds decorative poetic flourish unrelated to the essayist's underlying civic critique",
          "It proves the passage belongs to medical journalism rather than literary non-fiction",
          "It guarantees neutral objective reporting by substituting clinical terminology for emotion",
        ],
        answerIndex: 0,
        hints: [
          "Ask how calling a demolished avenue 'amputated' shapes the reader's moral sympathy differently from calling it 'realigned'.",
          "In literary non-fiction, sustained semantic fields act as conceptual arguments rather than surface ornament.",
        ],
        explanation:
          "Sustained surgical metaphor personifies the neighbourhood as a living body subjected to invasive trauma, embedding moral critique directly inside diction rather than relying solely on overt thesis statements. A common trap is treating imagery in non-fiction either as mere 'decorative prettiness' or as clinical neutrality simply because medical terms are used.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Read this unseen sentence from a satirical personal essay:\n\n> *Our municipal charter promises clean reservoirs, transparent audits, and an eighteen-month waiting list for any resident naive enough to request either.*\n\nHow does the **tricolon** achieve its ironic impact here?",
        options: [
          "By listing three synonymous civic reforms to create solemn celebratory crescendo",
          "By compressing three separate decades into an unspoken temporal ellipsis",
          "By shifting from first-person plural 'Our' into detached third-person external focalisation",
          "By establishing lofty civic cadence on the first two beats before springing a satirical sting on the third",
        ],
        answerIndex: 3,
        hints: [
          "Compare the tone of items 1 and 2 ('clean reservoirs', 'transparent audits') with item 3 ('an eighteen-month waiting list...').",
          "Recall that a tricolon can either build heroic climax OR undercut expectation on its final beat.",
        ],
        explanation:
          "The tricolon lures the reader with two brisk, idealistic civic promises before sabotaging that rhythm with a sprawling, bureaucratic third clause, turning rhythmic anticipation into sharp satire. Students often wrongly assume tricolon only ever generates solemn gravity or inspirational momentum.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "In a retired diplomat's chronological **autobiography**, a chapter detailing an international trade summit pauses unexpectedly to confess how violently her fingers trembled whenever she spoke without handwritten cue cards. How should a Band 5 IB candidate analyse this moment?",
        options: [
          "As a genre breach proving the writer accidentally switched into fictional melodrama",
          "As deliberate self-fashioning balancing public institutional authority against private vulnerability",
          "As proof that autobiographies must exclude historical milestones in favour of childhood anecdotes",
          "As an unreliable micro-contradiction demonstrating the diplomat never attended the summit",
        ],
        answerIndex: 1,
        hints: [
          "Think about the core tension listed for autobiography in literary non-fiction: public authority versus private vulnerability.",
          "Ask how admitting private nerves shapes the reader's trust in a public figure's narrative persona.",
        ],
        explanation:
          "Skilled autobiographers manage self-fashioning across the tension between public legacy and private fragility; admitting embodied anxiety humanises institutional authority and deepens candid ethos. A frequent misconception is assuming autobiography must remain uniformly triumphalist or confusing any brief vulnerable moment with thematic memoir.",
      },
      {
        id: "5-prose-fiction-nonfiction-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "In a feature-length travelogue about a historic silk mill, the writer quotes the estate manager verbatim across two full paragraphs, yet compresses the night-shift weavers' grievances into one brief passive clause (*'a few floor hands noted minor pacing concerns'*). Which critical reading best interrogates **truth-claims** here?",
        options: [
          "Praising the travelogue as strictly neutral because both management and workers appear in the text",
          "Dismissing the passage as worthless fiction because non-fiction writers must never paraphrase speech",
          "Examining how selective quotation and passive summary grant authority to power while muting labour voices",
          "Arguing that the passive clause represents free indirect discourse inside the weavers' collective mind",
        ],
        answerIndex: 2,
        hints: [
          "Ask: who gets direct voice, individuated diction, and narrative space — and who gets flattened into a vague passive summary?",
          "Interrogating truth-claims means noticing selective framing and silence, not merely checking whether a group is mentioned.",
        ],
        explanation:
          "Evaluating truth-claims requires inspecting selective framing: awarding direct verbatim speech to the manager while flattening workers into an anonymous, minimised passive summary subtly skews reader sympathy toward institutional authority. A common trap is mistaking token mention of both sides for genuinely balanced representation.",
      },
    ],
  },

  {
    id: "5-prose-fiction-nonfiction-m3",
    title: "MCQ Paper 3 — Integrated IB Paper 1 Synthesis: Prose Fiction & Non-Fiction",
    level: "SL",
    questions: [
      {
        id: "5-prose-fiction-nonfiction-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen prose extract:\n\n> *Dr Mehta checked his watch under the desk. Four minutes left. Why did patients always save the real symptom for the moment his hand touched the brass doorknob? He smiled warmly and uncapped his pen.*\n\nHow does the sequence of psychic distance across these four sentences construct character?",
        options: [
          "It stays permanently at distant omniscient overview to conceal Mehta's exhaustion",
          "It shifts into second-person direct address to scold late-arriving clinic patients",
          "It uses strict external focalisation throughout so his irritation remains invisible",
          "It dips from external gesture into irritated free indirect discourse before snapping back to polite performance",
        ],
        answerIndex: 3,
        hints: [
          "Track the camera sentence by sentence: watch-checking → 'Why did patients always...' → 'He smiled warmly'.",
          "Notice the friction between his private exasperation and his outward professional smile.",
        ],
        explanation:
          "Dipping momentarily into free indirect discourse ('Four minutes left. Why did patients always...') before returning to his warm outward smile exposes the quiet divide between private burnout and professional courtesy.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Which statement best reflects how **analepsis** should be analysed in a high-scoring IB Paper 1 commentary?",
        options: [
          "Note simply that a flashback provides helpful background information for confused readers",
          "Examine what sensory cue triggers the memory now and how the past reframes the present dilemma",
          "Rewrite the passage's events in chronological order so the marker sees you understood the plot",
          "Focus exclusively on verb tenses without connecting the recalled memory to thematic tension",
        ],
        answerIndex: 1,
        hints: [
          "Ask 'why HERE?' rather than just 'what happened earlier?'.",
          "Criterion B rewards linking structural placement to psychological or thematic impact.",
        ],
        explanation:
          "Examiners reward causal and thematic analysis of analepsis: showing what triggers the backward leap at that exact narrative hinge and how the recalled past complicates the present scene.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "Read this unseen opening:\n\n> *I keep a jar of grey pumice from the island we left in 1998. Friends assume it is nostalgia, a neat geological souvenir. Yet every time I shake the glass, fine grit coats the lid — proof that exile never quite settles into sediment.*\n\nWhich non-fiction sub-genre and central device define this opening?",
        options: [
          "Objective journalistic reportage using strict statistical logos",
          "Dramatic courtroom oratory relying on tricolon and collective address",
          "Personal essay / memoir using an everyday tactile object as an evolving conceptual metaphor",
          "Travelogue brochure using hyperbolic praise to attract island tourists",
        ],
        answerIndex: 2,
        hints: [
          "Look at how a small physical jar of volcanic pumice transforms into an image of unsettled exile.",
          "Notice the self-correcting pivot 'Friends assume... Yet every time...'.",
        ],
        explanation:
          "This classic personal-essay/memoir opening anchors an abstract theme (exile) inside a physical object (pumice grit), pivoting against simplistic nostalgia ('souvenir') into an active kinetic metaphor.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Compare two sentences describing the same childhood memory:\n\n> **Sentence X:** *Because my uncle feared debt more than loneliness, and although the orchard still bore pears each autumn, he sold the eastern strip before winter.*\n> **Sentence Y:** *He feared debt. He sold the orchard. The pears rotted on someone else's grass.*\n\nHow does shifting from Sentence X to Sentence Y alter the literary effect?",
        options: [
          "Moving from hypotaxis to parataxis replaces reasoned causal explanation with stark, elegiac finality",
          "Moving from parataxis to hypotaxis adds logical subordination that softens the uncle's grief",
          "Moving from anaphora to antithesis eliminates all sensory detail from the orchard",
          "Moving from external focalisation to unreliable first-person confession exposes a hidden lie",
        ],
        answerIndex: 0,
        hints: [
          "Identify the syntax of Sentence X ('Because... and although...') versus Sentence Y (three short independent clauses).",
          "Notice how stripping away 'because' leaves the loss raw and unsoftened.",
        ],
        explanation:
          "Sentence X uses hypotaxis to map motive and concession analytically; Sentence Y strips away subordination into blunt parataxis, replacing explanation with stark, irrevocable grief.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "In a novel that alternates chapters between two siblings experiencing the same family bankruptcy — each chapter strictly internally focalised through one sibling — what is Genette's term for this focalisation pattern?",
        options: [
          "Static zero focalisation",
          "Sustained external focalisation",
          "Variable (or multiple) internal focalisation",
          "Unmediated epistolary focalisation",
        ],
        answerIndex: 2,
        hints: [
          "The narration stays inside character consciousness (internal), rather than hovering omnisciently above or staying outside like a camera.",
          "Because the focalising mind shifts from chapter to chapter, it is not fixed to a single character.",
        ],
        explanation:
          "When narration moves between distinct characters' interior viewpoints (especially over shared events), Genette terms it variable or multiple internal focalisation — highlighting how truth fractures across competing perspectives.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Read this unseen prose extract:\n\n> *In Act One of his career, Mr Vance kept the brass ledger open on his desk so every clerk could admire his neat red columns. Ten years after the crash, his daughter found the same ledger wedged beneath a wobbling kitchen leg, its spine split neatly down the centre.*\n\nWhich analytical reading best captures the craft of this motif?",
        options: [
          "The ledger functions solely as realistic period furniture showing Victorian carpentry",
          "The ledger serves as pathetic fallacy mirroring stormy autumn weather outside the house",
          "The ledger demonstrates prolepsis by predicting the daughter's future employment as a clerk",
          "The ledger evolves from an emblem of public fiscal authority into an ironic relic of fractured pride",
        ],
        answerIndex: 3,
        hints: [
          "Contrast the ledger's position and condition in Sentence 1 ('open on his desk', 'neat red columns') with Sentence 2 ('wedged beneath a wobbling kitchen leg', 'spine split').",
          "Track how one recurring object reverses its symbolic status across time.",
        ],
        explanation:
          "The brass ledger is an evolving symbol: once displayed to project tidy institutional mastery, its degraded afterlife propping up a broken table ironises the fragility of Vance's former status.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Which statement represents a **common IB misconception** about persona in literary non-fiction?",
        options: [
          "A memoirist deliberately shapes tone, pacing, and selection to construct a textual self",
          "Because non-fiction refers to real life, the narrator's 'I' requires no persona analysis and equals the raw author",
          "A personal essayist can deploy ironic self-deprecation to build nuanced credibility with readers",
          "An orator's ethos depends on rhetorical choices as well as historical standing outside the text",
        ],
        answerIndex: 1,
        hints: [
          "Three of these statements reflect Band 5 IB Literature understanding; spot the one reductive fallacy.",
          "Remember that every written 'I' — even in autobiography — is curated through language.",
        ],
        explanation:
          "Treating non-fiction's 'I' as unmediated reality ignores authorial craft: even when grounded in lived events, the writer curates a deliberate persona shaped by hindsight, tone, and rhetorical purpose.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "Read this unseen travelogue sentence:\n\n> *Every glossy brochure calls the old tin-mining valley 'a sleepy relic untouched by progress' — a phrase easiest to print from an air-conditioned editorial desk five hundred kilometres south.*\n\nHow does the travel writer establish critical distance here?",
        options: [
          "By scare-quoting romantic cliché and contrasting it with geographic irony to critique extractive outsider framing",
          "By endorsing the brochure's picturesque diction to celebrate timeless rural serenity",
          "By removing the first-person perspective so the valley speaks purely through external camera focalisation",
          "By deploying nostalgic pathetic fallacy to suggest the landscape enjoys being forgotten",
        ],
        answerIndex: 0,
        hints: [
          "Notice the quotation marks around 'a sleepy relic untouched by progress' and the sharp spatial jab 'five hundred kilometres south'.",
          "Who is being satirised — the valley's residents, or the urban writers who mythologise them?",
        ],
        explanation:
          "Scare-quoting the tourist cliché and puncturing it with spatial and material irony ('air-conditioned editorial desk five hundred kilometres south') dismantles complacent outsider framing.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "In a first-person story told by a child narrator who observes adults whispering about 'a sudden business relocation' while quietly hiding silver candlesticks inside coat linings, what produces the passage's dramatic irony?",
        options: [
          "The child deliberately lies to deceive the reader about the family's wealth",
          "The narrator possesses zero omniscient knowledge of every adult's political motive",
          "The story relies exclusively on formal hypotactic legal jargon",
          "The gap between the child's literal, naive reporting and the adult reader's recognition of political flight",
        ],
        answerIndex: 3,
        hints: [
          "Unreliability does not require malice: a naive focaliser can report exact visual facts without grasping their sinister meaning.",
          "Ask what the reader deduces from hiding silver inside coats that the child calls 'business relocation'.",
        ],
        explanation:
          "Naive unreliability generates piercing dramatic irony: the child accurately relays euphemisms and secretive gestures whose true urgency (forced flight or persecution) only the reader decodes.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Read this unseen speech conclusion:\n\n> *We can build walls high enough to mute the tide, or we can build bridges wide enough to share the shore — but we cannot pretend the water has stopped rising.*\n\nHow do rhetorical devices work together to close the argument?",
        options: [
          "Circular analepsis returns the audience to an unrelated childhood memory",
          "Stream-of-consciousness fragments dissolve the speaker's authority into private panic",
          "Parallel antithesis frames an ethical choice before a stark closing clause rejects collective denial",
          "External focalisation withdraws moral urgency so the audience feels detached from the coast",
        ],
        answerIndex: 2,
        hints: [
          "Look at the balanced contrast ('walls high enough to mute...' vs 'bridges wide enough to share...'), followed by the 'but...' turn.",
          "Notice how the closing clause undercuts evasion with physical inevitability ('the water has stopped rising').",
        ],
        explanation:
          "Balanced antithesis ('walls... mute the tide' vs 'bridges... share the shore') clarifies competing political ethics before the emphatic coordinating turn ('but we cannot pretend') forecloses complacency.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "When comparing a prose novel and a memoir on Paper 2 (closed-book comparative essay), which comparative thesis demonstrates Band 5 **form-sensitive** synthesis?",
        options: [
          "Both writers rely on descriptive language and visual metaphors to make their chosen plots accessible and engaging for modern readers",
          "Whereas the novelist uses variable focalisation to fracture certainty, the memoirist splits one persona across time to probe complicity",
          "The novel invents imaginary incidents while the memoir records real events, proving the memoir offers far superior historical authority",
          "Both texts feature coastal journeys and recurring weather imagery, showing that physical travel inevitably produces moral transformation",
        ],
        answerIndex: 1,
        hints: [
          "Look for precise form-specific craft terms linked directly to conceptual meaning — and explicit comparative contrast ('Whereas...').",
          "Avoid vague claims ('interesting language') or reductive binaries ('fiction vs truth').",
        ],
        explanation:
          "Strong Paper 2 synthesis pairs distinct medium-specific techniques (variable focalisation in fiction vs retrospective/experiencing split in memoir) around a sharp shared conceptual inquiry (moral uncertainty/complicity).",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "An unseen IB Paper 1 personal essay ends not with a neat thesis summary, but with the writer watching rainwater erase chalk hopscotch squares outside a closed primary school. How should a Band 5 candidate interpret this ending?",
        options: [
          "Criticise the essayist for failing to write a clear concluding call to action",
          "Treat the rainwater purely as literal weather confirming the essay took place in autumn",
          "Dismiss the closing sentence as decorative filler unrelated to the essay's main claims",
          "Analyse the open-ended visual image as resonant lyric closure that leaves memory's impermanence deliberately unresolved",
        ],
        answerIndex: 3,
        hints: [
          "Remember that literary personal essays differ from five-paragraph persuasive essays.",
          "Why might an image of disappearing chalk hopscotch linger more powerfully than a neat moral slogan?",
        ],
        explanation:
          "Literary personal essays routinely close on a symbolic concrete image rather than a tidy thesis restatement, inviting the reader to sit with unresolved elegiac resonance about childhood and erasure.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Read this unseen prose extract:\n\n> *At the threshold of the courthouse he paused — one leather shoe still on the rain-slick granite pavement, the other already inside the warm brass-hinged revolving door.*\n\nHow does the spatial imagery function analytically here?",
        options: [
          "The liminal threshold physically embodies psychological hesitation between private exposure and institutional judgement",
          "The brass door provides comic relief by exaggerating the character's clumsy footwork",
          "The granite pavement introduces a proleptic flashforward into his eventual prison sentence",
          "The setting functions purely as external camera background with zero thematic resonance",
        ],
        answerIndex: 0,
        hints: [
          "Notice his exact physical posture: split across 'threshold', 'rain-slick pavement' outside vs 'warm brass-hinged' institutional interior.",
          "Liminal spaces (doorways, bridges, borders) externalise moments of moral or identity transition.",
        ],
        explanation:
          "Pausing literally astride the courthouse threshold turns architecture into a spatial correlative for moral hesitation — suspending the character between exposed outer world and formal legal apparatus.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen extract:\n\n> *Salt — cold rail — why had she brought the blue wool coat, too heavy now, harbour bell three beats, no four — his hand never lifted from the gatepost — keep walking, count the cobblestones.*\n\nWhich point on Gardner's psychic distance scale best classifies this extract, and what psychological effect does it produce?",
        options: [
          "Level 1 panoramic omniscient narration, establishing calm historical distance",
          "Level 2 external social observation, hiding the character's grief behind formal poise",
          "Level 5 stream of consciousness, using fractured associative syntax to enact acute emotional overwhelm",
          "Level 3 neat indirect thought, relying on orderly reporting verbs to signal logical composure",
        ],
        answerIndex: 2,
        hints: [
          "Look at the dashes, sensory jumps ('Salt — cold rail —'), self-corrections ('three beats, no four'), and self-commands ('keep walking').",
          "Notice that narrator mediation has virtually vanished, plunging us directly into raw cognitive flux.",
        ],
        explanation:
          "Level 5 stream of consciousness strips away orderly narrative framing in favour of jagged associative leaps and self-directed imperatives, immersing the reader directly inside grief-stricken sensory overload.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "An unseen essayist writes: *'History textbooks call it urban modernisation; my grandmother called it Tuesday the bulldozers ate the bakery.'* Which analytical claim hits Band 5 on Criterion B?",
        options: [
          "The writer uses good contrast to make the essay sound personal and easy to read",
          "Antithesis juxtaposes sanitised institutional jargon against vivid domestic personification, exposing how official language erases lived loss",
          "The sentence proves that history textbooks are completely fictional while oral grandmothers are always infallible",
          "Hypotactic subordination delays the verb so the reader waits anxiously to learn which day the bakery closed",
        ],
        answerIndex: 1,
        hints: [
          "Look at the two sharply contrasting registers: 'urban modernisation' (abstract euphemism) vs 'bulldozers ate the bakery' (visceral personification).",
          "Choose the claim that names exact craft choices AND articulates their ideological implication.",
        ],
        explanation:
          "This Band 5 claim moves well beyond vague praise or reductive binaries: it identifies both the syntactic antithesis and the register clash (bureaucratic abstraction vs predatory personification 'ate') to show how language masks human displacement.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "An unseen IB Paper 1 passage opens with a dated personal recollection of crossing a mountain pass by night coach, moves into an associative inquiry on colonial road maps, and closes with reflective self-questioning. Why is calling this passage *'a short story'* throughout a commentary a costly exam error?",
        options: [
          "It misidentifies literary non-fiction, blinding the essay to persona, observer's gaze, and truth-claims",
          "It violates an IB rule forbidding candidates from mentioning figurative imagery in non-fiction texts",
          "It suggests the passage uses poetic metre rather than prose sentences and paragraph breaks",
          "It prevents the candidate from commenting on sentence length, pacing, or visual metaphors",
        ],
        answerIndex: 0,
        hints: [
          "Check what analytical tools you lose if you treat a travelogue or personal essay as fictional plot.",
          "Think about the contextual blurb and genre-specific conventions rewarded under Criteria A and B.",
        ],
        explanation:
          "Calling a personal essay or travelogue 'a story' signals genre misreading right away, leading students to hunt for fictional plot arcs instead of analysing crafted persona, structural turns, observer's gaze, and negotiated truth-claims. A common trap is assuming genre labels are superficial once figurative devices are identified.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "In a Paper 1 prose commentary, a student quotes a hesitant line of dialogue (*'I thought perhaps we might... never mind'*) and calls the three dots *'Genette's temporal ellipsis showing years of story time erased'*. What is the precise correction?",
        options: [
          "Three punctuation dots are actually called analepsis because they glance backward in time",
          "Genette reserved temporal ellipsis exclusively for spoken political oratory and letters",
          "Temporal ellipsis occurs only when a narrator spends several pages describing one silent second",
          "Narratological ellipsis omits an unvoiced span of story time, whereas three dots mark typographical hesitation",
        ],
        answerIndex: 3,
        hints: [
          "Separate punctuation syntax ('...' inside a spoken sentence) from narratological duration across paragraphs or chapters.",
          "Recall how many lines of text narrate skipped years in a temporal ellipsis.",
        ],
        explanation:
          "In narratology, temporal ellipsis is a pacing device where a span of story time passes unnarrated (e.g., skipping five years across a blank line), whereas typographical three dots ('...') indicate vocal hesitation or trailing speech. Confusing punctuation ellipses with narratological temporal ellipsis is a classic Paper 1 terminology trap.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Read this unseen memoir excerpt:\n\n> *At nine I flinched whenever Uncle Victor pressed banknotes into my palm while smiling at my silent father; only at forty, after twenty years of defending his 'generosity', have I finally relearned the accuracy of my childhood dread.*\n\nWhat nuanced form of the **double-self** appears here?",
        options: [
          "The retrospective adult mocks the naive child for failing to appreciate practical financial kindness",
          "The retrospective adult concedes that the younger experiencing self perceived an ethical truth later rationalised away",
          "The two temporal selves vanish into neutral external focalisation with zero moral commentary",
          "The experiencing child speaks from future hindsight using omniscient proleptic authority",
        ],
        answerIndex: 1,
        hints: [
          "Ask who saw more clearly — the nine-year-old who flinched, or the adult during those intervening twenty years?",
          "Look closely at the phrase 'relearned the accuracy of my childhood dread'.",
        ],
        explanation:
          "Rather than portraying adult hindsight as automatically wiser than childhood naivety, the retrospective self confesses that adult rationalisation obscured a moral truth the experiencing child sensed immediately. Students frequently fall into the trap of assuming the older memoir voice always corrects a 'foolish' younger self.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "A candidate is planning a Paper 1 commentary on an unseen prose extract about a retired archivist packing censored files. Which body-paragraph structure best meets **Band 5 Criterion C (Focus and Organisation)**?",
        options: [
          "Organising paragraphs around progressive conceptual tensions — such as institutional compliance versus quiet memory — tracking shifts across the passage",
          "Walking strictly sentence-by-sentence from Paragraph 1 to Paragraph 5 so every chronological event is retold thoroughly",
          "Dedicating one paragraph solely to metaphors, a second solely to verbs, and a third solely to punctuation marks",
          "Summarising the archivist's entire imagined backstory before briefly mentioning two stylistic devices near the conclusion",
        ],
        answerIndex: 0,
        hints: [
          "Recall the core Paper 1 exam mistake regarding structure: chronological summary and isolated technique-lists cap Criterion C.",
          "Think about how strong essays cluster evidence around evolving ideas and tensions rather than line order.",
        ],
        explanation:
          "Band 5 Criterion C rewards a cohesive conceptual architecture built around evolving tensions (tracking how focalisation, pacing, and symbolism interact across the whole text). Both chronological plot retelling and isolated 'device-by-device' checklists fragment argument and trap essays in lower bands.",
      },
      {
        id: "5-prose-fiction-nonfiction-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Under the May 2026 IB Paper 2 rubric (25 marks total across Criteria A, B1, B2, C, and D — 5 marks each), which comparative move most directly secures Band 5 on **Criterion B2 (Comparative Analysis)** when pairing a prose novel and a memoir?",
        options: [
          "Analysing the novel thoroughly in the first half of the essay and reserving the memoir cleanly for the second half",
          "Listing five identical plot events shared by both texts before concluding that both writers value personal honesty",
          "Weaving point-by-point evaluation of how fictional FID versus memoirist hedging reshapes a shared thematic tension",
          "Arguing that the memoir automatically carries superior moral weight because non-fiction records historical reality",
        ],
        answerIndex: 2,
        hints: [
          "Criterion B2 (5 marks out of 25) specifically assesses sustained, form-sensitive comparison and contrast rather than isolated analyses.",
          "Look for integrated comparison that connects distinct literary forms directly to divergent effects.",
        ],
        explanation:
          "Because Paper 2 allocates a dedicated 5-mark Criterion B2 (out of 25 total) to Comparative Analysis, Band 5 essays integrate both works continuously, showing how medium-specific craft (such as fictional free indirect discourse versus memoirist epistemic hedging) produces distinct ethical effects. Writing two separate block mini-essays or treating non-fiction as inherently truer than fiction caps comparative evaluation.",
      },
    ],
  },

  {
    id: "5-prose-fiction-nonfiction-m4",
    title: "MCQ Paper 4 — Narrative Consciousness, Unreliability & Psychic Distance",
    level: "SL",
    questions: [
      {
        id: "5-prose-fiction-nonfiction-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "A third-person short story follows a suspicious landlord watching his quiet tenant carry a locked violin case upstairs, filtering every sound and glance exclusively through the landlord's distrust. Why is labelling this narration *'objective because it is third-person'* analytically wrong?",
        options: [
          "Third-person narration is forbidden from using past-tense verbs when describing suspicion",
          "Third-person voice paired with internal focalisation still traps readers inside one flawed character's bias",
          "Third-person stories automatically use external camera-eye focalisation with zero emotional colouring",
          "Only second-person narration can introduce subjective bias or flawed inference into prose fiction",
        ],
        answerIndex: 1,
        hints: [
          "Separate Genette's two axes: grammatical voice ('he/she') versus focalisation (whose mind perceives).",
          "Does replacing 'I' with 'he' remove prejudice if the reader sees strictly through one suspicious consciousness?",
        ],
        explanation:
          "Grammatical person never guarantees neutrality: third-person narration governed by fixed internal focalisation funnels every detail through a single biased consciousness. The classic student trap is assuming first-person automatically equals bias while third-person automatically equals omniscient objectivity.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen prose sentence:\n\n> *Mina paused on the attic stairs, staring at the blistered ceiling plaster: *I should never have signed this lease before checking the rafters.**\n\nWhich technique presents Mina's italicised thought?",
        options: [
          "Free indirect discourse blending narrator grammar with unspoken character idiom",
          "External focalisation restricting the narration solely to observable ceiling plaster",
          "Zero omniscient focalisation explaining the landlord's concealed maintenance history",
          "Direct interior monologue quoting first-person present-tense thought explicitly",
        ],
        answerIndex: 3,
        hints: [
          "Look at the pronoun ('I') and verb form ('should never have signed') inside the italicised clause.",
          "Contrast explicit first-person thought in italics with third-person past-tense free indirect discourse.",
        ],
        explanation:
          "Because the thought switches explicitly into italicised first-person ('I') without third-person grammatical transposition, it is direct interior monologue rather than free indirect discourse. A pervasive IB misconception is assuming that any italicised or quoted thought counts as free indirect discourse.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen opening sentence:\n\n> *During the severe winter of 1938, the prairie junction lost its last operating grain elevator and half its seasonal freight traffic.*\n\nWhich level of John Gardner's **psychic distance** scale operates here?",
        options: [
          "Level 1 (Cosmic / Panoramic), establishing broad historical perspective from far above any individual mind",
          "Level 3 (Close Third / Internal), anchoring sensory details inside one resident's intimate anxiety",
          "Level 4 (Free Indirect Discourse), merging character exclamations seamlessly into past-tense narration",
          "Level 5 (Stream of Consciousness), reproducing unfiltered associative impressions in fractured syntax",
        ],
        answerIndex: 0,
        hints: [
          "Notice that no individual character even appears yet — the narration surveys an entire town and season from a wide historical lens.",
          "Place this sweeping historical overview at the very top (most distant) rung of Gardner's 1–5 ladder.",
        ],
        explanation:
          "Level 1 (Cosmic / Panoramic) psychic distance stands furthest from private interiority, surveying collective history across wide temporal and geographic scale with detached authority. Students sometimes mislabel Level 1 as 'Level 2 social exterior', which zooms in to name a specific character performing visible actions.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen sentence:\n\n> *Old Mateo sat on the limestone curb outside the shuttered foundry, turning a bent copper washer slowly between his thumb and forefinger.*\n\nWhich level of Gardner's **psychic distance** scale best fits this sentence?",
        options: [
          "Level 1 (Cosmic / Panoramic), summarising national industrial decline without naming any person",
          "Level 5 (Stream of Consciousness), abandoning standard syntax for raw associative grief",
          "Level 2 (Social Exterior), naming a character and recording outward gesture from just outside consciousness",
          "Level 4 (Free Indirect Discourse), fusing unspoken curses directly into past-tense reporting",
        ],
        answerIndex: 2,
        hints: [
          "Unlike Level 1, a named individual ('Old Mateo') appears; unlike Level 3, we are not told what he feels or thinks internally.",
          "Think of a camera positioned across the street watching Mateo's fingers turn the copper washer.",
        ],
        explanation:
          "Level 2 (Social Exterior) narrows from panoramic history onto a specific named character and physical setting while remaining just outside private thought, letting tangible gesture ('turning a bent copper washer') imply mood indirectly. A common error is jumping straight to Level 3 even though no internal verb ('felt', 'dreaded', 'remembered') grants access to Mateo's mind.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen sentence:\n\n> *Here in the echoing conservatory nobody would dare interrupt her rehearsal — surely even the new dean respected a bolted oak door.*\n\nWhich pair of linguistic features most cleanly proves **free indirect discourse** here?",
        options: [
          "The concrete nouns 'conservatory' and 'oak door' anchoring realistic architectural setting",
          "The proximal spatial deictic 'Here' and subjective modal 'surely' embedded inside third-person past tense",
          "The absence of any personal pronouns or evaluative attitude toward the conservatory administration",
          "The reporting clause introducing spoken dialogue between the musician and the new dean",
        ],
        answerIndex: 1,
        hints: [
          "Look at the opening spatial pointer ('Here') and the hopeful value judgement ('surely') paired with past tense ('would dare', 'respected').",
          "In objective past-tense narration, 'Here' would normally shift to 'There', and 'surely' would vanish.",
        ],
        explanation:
          "Free indirect discourse embeds the character's proximal spatial deictic ('Here') and hopeful modal colouring ('surely') directly inside third-person past-tense grammar without quotation marks or reporting verbs. Students often misidentify mere descriptive nouns as proof of FID while missing the deictic and modal fingerprints.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "In an unseen first-person confession, the narrator begins recounting the instant his younger brother slipped off a wet pier — then abruptly spends half a page praising the varnish quality of the harbour's cedar pilings before skipping to the next morning. Which cue of **unreliable narration** operates here?",
        options: [
          "Selective omission and abrupt digression steering away from the exact moment of moral accountability",
          "Zero omniscient focalisation inserting historical facts about timber craftsmanship for balance",
          "Comic hyperbole proving the narrator feels relieved that the pier was properly varnished",
          "Proleptic foreshadowing revealing the exact verdict of a maritime safety inquiry years later",
        ],
        answerIndex: 0,
        hints: [
          "Ask WHY the speaker suddenly obsesses over wood varnish at the exact second his brother falls into the water.",
          "Look among Wayne Booth's classic cues of unreliability: evasion right at the point of guilt.",
        ],
        explanation:
          "Abrupt digression into trivia and selective omission right at a crisis of responsibility is a prime cue of unreliable narration, signalling suppressed guilt or trauma-driven avoidance. A common trap is mistaking evasive detour for harmless descriptive filler or omniscient background detail.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Drawing on Wayne Booth's framework — classically illustrated by Stevens in Kazuo Ishiguro's *The Remains of the Day* `[Example text — not a set text]` — why can a scrupulously polite, rule-obeying narrator still be deeply **unreliable**?",
        options: [
          "Because polite formal grammar is automatically classified as satirical parody in prose fiction",
          "Because every first-person narrator in IB Literature deliberately invents criminal falsehoods",
          "Because courteous narrators always rely on Level 5 stream of consciousness without punctuation",
          "Because ideological conditioning, vanity, or self-deception can distort judgement without deliberate lying",
        ],
        answerIndex: 3,
        hints: [
          "Does unreliability require conscious deceit, or can a narrator genuinely believe their own narrow rationalisations?",
          "Think about how devotion to status, duty, or decorum can blind a speaker to human cost.",
        ],
        explanation:
          "Wayne Booth emphasises that unreliability stems just as often from ideological conditioning, trauma, naivety, or self-deception as from intentional falsehood — making the narrator's blind spots tragically self-revealing. A frequent misconception is equating 'unreliable narrator' strictly with a malicious liar.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen prose extract:\n\n> *Mayor Pelton folded his notes serenely. Of course the ratepayers had clapped for barely three seconds; true civic vision always stunned provincial minds into reverent silence.*\n\nHow does **double-voiced irony** in the second sentence — echoing Jane Austen's *Emma* `[Example text — not a set text]` — operate?",
        options: [
          "The narrator steps forward explicitly to lecture readers about the mayor's foolish vanity",
          "External camera focalisation withholds Pelton's thoughts so readers must guess his reaction",
          "Pelton's flattering self-justification inhabits narrative grammar while ironic framing quietly convicts him",
          "Chronological summary compresses three years of municipal elections into a neutral factual report",
        ],
        answerIndex: 2,
        hints: [
          "Notice that two voices share Sentence 2: Pelton's self-flattering spin ('Of course... reverent silence') and the narrator's dry ironic framing ('barely three seconds').",
          "Why is letting vanity convict itself sharper than an explicit authorial scolding?",
        ],
        explanation:
          "Because free indirect discourse merges character consciousness with third-person narrative grammar, double-voiced irony allows Pelton's grandiose rationalisation ('reverent silence') to collide against the stark fact ('barely three seconds'), exposing ego without overt narratorial preaching. Students often miss the irony and assume the narrator endorses Pelton's flattering explanation.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen three-sentence progression:\n\n> *(1) Every autumn the quarantine jetty handled forty timber schooners from the northern straits. (2) Nurse Halima wiped salt mist from her spectacles and checked the fever tally beside the lantern. (3) Could the harbour master truly sign clearance papers before sunrise when three deckhands were still shivering below deck?*\n\nWhat is the analytical effect of this shift in **psychic distance**?",
        options: [
          "Progressive inward zoom (Level 1 → Level 2 → Level 4) draws readers from institutional scale into urgent moral conscience",
          "Steady outward retreat (Level 5 → Level 1) cools empathy by turning Halima into an anonymous statistic",
          "Unchanging external focalisation keeps readers clinically locked outside Halima's ethical dilemma",
          "Abrupt temporal prolepsis reveals that the northern schooners will sink later in the winter",
        ],
        answerIndex: 0,
        hints: [
          "Track Gardner's scale sentence by sentence: wide shipping overview → named nurse with physical action → unquoted urgent question.",
          "Notice how each sentence pulls the narrative camera closer to Halima's ethical unease.",
        ],
        explanation:
          "Zooming steadily inward from panoramic trade statistics (Level 1) through individual action (Level 2/3) into unquoted free indirect discourse (Level 4) funnels abstract maritime bureaucracy down into one conscience grappling with human risk. A common Paper 1 mistake is assigning one static perspective label to an entire passage instead of tracking directional shifts.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen extract:\n\n> *Downstairs in the velvet showroom, Mr Solis smiled smoothly as he slipped the forged hallmark punch behind his ledger, confident his apprentice remained oblivious; upstairs in the loft, young Reza pressed his eye to the ventilation grate, silently counting every stamp.*\n\nWhich focalisation mode governs this extract, and what effect does it create?",
        options: [
          "Fixed internal focalisation through Mr Solis, trapping the reader inside his misplaced confidence",
          "Zero focalisation moving simultaneously across minds and floors to generate taut dramatic irony",
          "External focalisation observing only velvet surfaces while hiding both characters' intentions",
          "Second-person narration implicating the reader directly in forging silver hallmarks",
        ],
        answerIndex: 1,
        hints: [
          "Check whose private mental states are revealed in a single sentence: both Solis's confidence AND Reza's silent watchfulness.",
          "What narratological term describes an omniscient viewpoint knowing more than any single character?",
        ],
        explanation:
          "Zero (omniscient) focalisation penetrates both rooms and both minds simultaneously — exposing Solis's complacent illusion right beside Reza's silent witness — to generate crisp dramatic irony. Students often mistake simultaneous access to two minds inside one sentence for 'fixed internal focalisation'.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen extract:\n\n> *Magistrate Okafor pressed the purple seal onto the eviction notice, squared the corners of the docket with both thumbs, and sliced a ripe pear cleanly into four wedges with his pocketknife.*\n\nHow does **external focalisation** sharpen the passage's ethical tension?",
        options: [
          "By pouring out Okafor's guilty memories so the reader immediately forgives his legal duty",
          "By using pathetic fallacy to make the fruit symbolise stormy weather outside the courtroom",
          "By deploying first-person direct monologue to confess secret remorse over the eviction",
          "By withholding all interior feeling so calm domestic routine collides chillingly against administrative cruelty",
        ],
        answerIndex: 3,
        hints: [
          "Notice zero emotional words ('guilty', 'callous', 'tired') appear — only clinical physical surfaces: stamping, squaring paper, slicing a pear.",
          "How does emotional withholding force the reader into active moral judgement?",
        ],
        explanation:
          "Camera-eye external focalisation refuses to confirm whether Okafor feels numbness, malice, or routine detachment; juxtaposing an eviction seal with meticulous pear-slicing generates chilling moral ambiguity and compels active ethical scrutiny from the reader. A common trap is calling external focalisation 'unemotional bad writing' instead of recognising withholding as deliberate craft.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "In a first-person novel, the narrator initially accuses her sister of hoarding their father's pension — then pauses two pages later to quote her sister's faded hospital receipts, confessing: *'My resentment had invented a villain where only exhaustion lived.'* What narratological principle does this illustrate?",
        options: [
          "First-person narration is structurally incapable of achieving any measure of self-critique",
          "Any narrator who revises an early assumption automatically switches into zero focalisation",
          "Grammatical person does not fix reliability; a reflective first-person voice can actively test and correct bias",
          "Quoting hospital receipts converts prose fiction permanently into historical autobiography",
        ],
        answerIndex: 2,
        hints: [
          "Test the common IB misconception that 'first-person = always unreliable, third-person = always reliable'.",
          "Notice how candid evidence-testing actually builds narrative credibility inside first-person voice.",
        ],
        explanation:
          "Reliability depends on textual scrutiny rather than grammatical pronoun: a reflective first-person narrator who cross-checks prejudice against counter-evidence earns nuanced credibility, overturning the reductive myth that 'I' automatically signals untrustworthy bias.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "A student analysing an unseen prose passage quotes a character's prejudiced sentence delivered in free indirect discourse — *'After all, migrants from the floodplains never understood how to maintain proper stonework'* — and writes: *'The author clearly believes floodplain migrants lack architectural discipline.'* What critical error has occurred?",
        options: [
          "Mistaking direct quoted speech for an omniscient temporal ellipsis across chapters",
          "Ignoring free indirect discourse and misattributing a character's ironic bias to the author",
          "Failing to identify the sentence as an example of Level 5 stream of consciousness",
          "Confusing a prose fiction novel extract with an epistolary travelogue addressed to architects",
        ],
        answerIndex: 1,
        hints: [
          "Look at the conversational justification marker 'After all' tucked inside third-person past tense ('never understood').",
          "Whose prejudice is being staged — the focalised character's, or the author's own endorsement?",
        ],
        explanation:
          "Because free indirect discourse drops quotation marks and tags ('he scoffed'), careless readers frequently attribute a character's bigoted rationalisations straight to the author rather than reading them as ironically framed interiority. Separating character focalisation from authorial stance is essential for Band 5 Criterion A and B.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen prose fiction opening:\n\n> *We watched the surveyor's brass tripod climb the pasture ridge in April and assured one another that no motorway could survive our winter mudslides.*\n\nHow does **first-person plural voice** (*We*) function distinctively compared with singular *I*?",
        options: [
          "It constructs a shared communal consciousness whose collective reassurance hints at shared vulnerability or denial",
          "It establishes unrestricted omniscient zero focalisation knowing the motorway engineers' confidential plans",
          "It guarantees historical accuracy by transforming fictional villagers into verified non-fiction witnesses",
          "It removes all subjective attitude by functioning strictly like external camera-eye focalisation",
        ],
        answerIndex: 0,
        hints: [
          "Think about what 'We... assured one another' signals about solidarity — and about group wishful thinking.",
          "Remember that 'we' is still a first-person participating voice, not omniscient zero focalisation.",
        ],
        explanation:
          "First-person plural narration ('We') stages a collective voice bound by shared identity and mutual self-reassurance ('assured one another'), subtly foreshadowing collective denial or shared complicity. A common trap is confusing plural 'we' with omniscient third-person authority simply because multiple people are included.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "A first-person survivor recounting a tenement fire catalogues the exact floral wallpaper pattern and brass stair-rods across two meticulous paragraphs, yet skips abruptly past the moment the landing collapsed with one clipped phrase (*'Then there was smoke, and later tea at the parish hall'*). How should a Band 5 commentary interpret this unreliability?",
        options: [
          "As proof of dishonest fabrication intended to commit insurance fraud against the landlord",
          "As careless authorial pacing showing the writer forgot to draft the central action scene",
          "As trauma-driven cognitive shielding, where obsessive surface detail and abrupt omission enact unspeakable shock",
          "As clinical external focalisation demonstrating that the survivor felt indifferent to the fire",
        ],
        answerIndex: 2,
        hints: [
          "Remember Wayne Booth's spectrum of unreliability: not all omission stems from villainy or deceit.",
          "Why might a traumatised consciousness cling to safe decorative details ('floral wallpaper') while blacking out catastrophe?",
        ],
        explanation:
          "Band 5 readings recognise psychological causes of unreliability: hyper-fixating on safe peripheral ornament while jumping silently over collapse enacts trauma-induced dissociation rather than malicious deception. Labelling every unreliable narrator 'a liar' misses the poignant ethical dimension of fractured testimony.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "How can an IB candidate reliably distinguish a novel section using **zero focalisation** from two successive sections using **multiple internal focalisation**?",
        options: [
          "Zero focalisation always uses first-person pronouns, whereas multiple internal focalisation uses second-person address",
          "Zero focalisation permits figurative imagery, whereas multiple internal focalisation strictly bans metaphors completely",
          "Multiple internal focalisation always narrates strictly in chronological sequence without flashbacks or temporal gaps",
          "Zero focalisation freely crosses minds and adds overarching irony, whereas multiple internal focalisation stays bounded per segment",
        ],
        answerIndex: 3,
        hints: [
          "Ask whether the narrator knows MORE than every character at once, or steps strictly inside Character A's limited bubble and then separately inside Character B's bubble.",
          "Think of Woolf's shifting interior perspectives versus an overarching nineteenth-century omniscient narrator.",
        ],
        explanation:
          "Zero focalisation commands unrestricted overarching knowledge across characters, eras, and ironies simultaneously, whereas multiple (or variable) internal focalisation confines perception strictly within one focaliser's blind spots at a time before switching consciousnesses. Students routinely mislabel shifting internal focalisation as 'omniscient' simply because more than one character's thoughts appear across the book.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen sentence:\n\n> *The archivist must have misfiled the treaty map deliberately; obviously no veteran clerk misplaces a folio bound in scarlet morocco.*\n\nWhy are subjective modal expressions (*'must have'*, *'obviously'*) decisive Criterion B evidence in close reading?",
        options: [
          "They expose speculative projection masquerading as narrative fact inside free indirect discourse",
          "They verify through formal logical logos that the archivist committed documented sabotage",
          "They prove the narrator has zoomed out to Level 1 panoramic distance above individual motives",
          "They indicate direct interior monologue because modals cannot appear in third-person syntax",
        ],
        answerIndex: 0,
        hints: [
          "Test whether 'must have' and 'obviously' express verified fact — or anxious, paranoid certainty inside a character's head.",
          "Recall the four unmistakable textual markers of free indirect discourse in the guide.",
        ],
        explanation:
          "Subjective modals ('must have', 'obviously') betray inferential bias and suspicion masquerading inside third-person narrative statements, proving the passage is internally focalised through free indirect discourse rather than delivering objective authorial truth. Accepting 'obviously' at face value as narrative fact is a classic Paper 1 trap.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Read this unseen prose transition:\n\n> *Cinder on her cuff — don't glance toward the hearth — clock still ticking, stop it, stop it — why did his boots stay by the porch? Across the square, a baker lowered his striped awning and swept flour off the step.*\n\nWhat is the literary effect of this abrupt jump from **Level 5** back to **Level 2** psychic distance?",
        options: [
          "It shows the grieving woman has instantaneously calmed down and walked across the square to buy bread",
          "It replaces prose fiction conventions with objective non-fiction urban reportage",
          "It creates jarring psychic whiplash, isolating private anguish against the unbothered continuity of ordinary life",
          "It demonstrates a temporal prolepsis jumping twenty years ahead to the baker's retirement",
        ],
        answerIndex: 2,
        hints: [
          "Notice the violent contrast between fractured interior panic (Level 5 dashes and imperatives) and calm outward everyday gesture (Level 2).",
          "Ask how the baker's ordinary routine alters our emotional response to the woman's unseen agony.",
        ],
        explanation:
          "Snapping abruptly from raw Level 5 stream of consciousness out to a cool Level 2 exterior portrait ('a baker lowered his striped awning') creates poignant tonal recoil, underlining how indifferent daily commerce continues alongside catastrophic private grief. A common misreading assumes the sudden outward shift means the protagonist's distress has subsided.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "narrative-perspective-focalization",
        question:
          "Which analytical method meets Band 5 IB Criterion B standards when proving that a prose fiction narrator is **unreliable**?",
        options: [
          "Stating repeatedly that the narrator sounds untrustworthy because first-person narrators always exaggerate",
          "Researching the biographical author's private letters to prove the fictional events never happened",
          "Summarising the plot chronologically and noting at the end that the narrator made bad decisions",
          "Pairing micro-quotations that expose a concrete fissure between the narrator's explicit claim and embedded counter-evidence",
        ],
        answerIndex: 3,
        hints: [
          "Recall the guide's formula: Unreliability = Narrator's Explicit Claim ≠ Accumulated Textual Evidence.",
          "Examiners penalise vague impressions ('seems biased') without paired textual proof.",
        ],
        explanation:
          "Band 5 analysis proves unreliability strictly through textual mechanics — pairing the narrator's explicit self-description against contradicting micro-details, euphemisms, omissions, or bystanders' physical reactions. Relying on vague accusations ('seems biased') or external author biography misses the literary craft altogether.",
      },
      {
        id: "5-prose-fiction-nonfiction-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "How does an **unreliable fictional narrator's** self-deception differ fundamentally from a **literary memoirist's** deliberate **epistemic hedging** (*'as I dimly recall'*, *'I may have invented the sleet'*)?",
        options: [
          "Fictional unreliability always uses hypotaxis, whereas memoirist hedging strictly requires paratactic fragments",
          "Fictional unreliability creates ironic exposure behind the speaker's back, whereas epistemic hedging openly invites readers into reflective ethical honesty",
          "Epistemic hedging proves the memoirist is lying maliciously, whereas fictional unreliability builds reliable ethos",
          "Both techniques operate identically because readers treat fictional characters and real memoirists with identical expectations",
        ],
        answerIndex: 1,
        hints: [
          "Ask who is AWARE of the gap in each form: does an unreliable character like Stevens know he is exposing himself, versus a memoirist who explicitly says 'I may have invented the sleet'?",
          "Contrast unwitting dramatic irony against conscious metacognitive candour.",
        ],
        explanation:
          "In prose fiction, unreliability typically operates through dramatic irony at the narrator's unwitting expense; in literary memoir, epistemic hedging is a deliberate metacognitive choice that exposes memory's fragility while paradoxically strengthening candid ethos. Conflating open self-questioning in memoir with unwitting fictional unreliability is a frequent Paper 2 comparative trap.",
      },
    ],
  },

  {
    id: "5-prose-fiction-nonfiction-m5",
    title: "MCQ Paper 5 — Temporal Architecture, Spatial Poetics & Evolving Symbols",
    level: "SL",
    questions: [
      {
        id: "5-prose-fiction-nonfiction-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "A detective novel opens with an estate funeral in Chapter 1, jumps backward ten years to a forged will in Chapter 2, and closes with the police raid in Chapter 9. In narratology, what does ***syuzhet*** (discourse time) designate?",
        options: [
          "The strict chronological birth-to-death timeline reconstructed independently of the chapters",
          "The actual number of hours the reader spends finishing the novel from cover to cover",
          "The artful order and proportion in which the text delivers events to the reader",
          "The outer biographical life of the novelist who composed the detective chapters",
        ],
        answerIndex: 2,
        hints: [
          "Pair *syuzhet* against *fabula* (the underlying chronological order of fictional events).",
          "Ask which term describes how the writer rearranges, stretches, or skips events on the page.",
        ],
        explanation:
          "Syuzhet (discourse time) is the constructed sequence and pacing in which the text delivers narrative material — including flashbacks, flashforwards, and gaps — whereas fabula is the underlying chronological sequence. Students routinely reverse the pair, calling chronological order 'syuzhet'.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "An unseen prose passage devotes two pages of crisp, unmediated dialogue and physical gesture to a five-minute confrontation between an apprentice luthier and his workshop master. Which of Genette's four **pacing modes** operates here?",
        options: [
          "Scene — approximating a 1:1 real-time unfolding to pull the reader directly into dramatic friction",
          "Ellipsis — omitting the entire five-minute confrontation silently between paragraph breaks",
          "Summary — compressing several seasons of workshop apprenticeship into one detached sentence",
          "Descriptive pause — halting spoken interaction completely to catalogue violin varnish chemistry",
        ],
        answerIndex: 0,
        hints: [
          "Compare story clock time (five minutes of spoken confrontation) with discourse space (live line-by-line dialogue).",
          "Which pacing mode sits right at an approximate 1:1 ratio between story time and discourse time?",
        ],
        explanation:
          "Scene approximates 1:1 real-time duration through spoken exchange and immediate gesture, placing readers right inside the dramatic confrontation. A frequent error is calling any emotionally intense dialogue 'stretch', when stretch specifically slows story time nearly to a halt while prose expands into interior sensation.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Read this unseen opening sentence:\n\n> *For six bleak winters they swept coal ash from the vestibule tiles every Tuesday morning and exchanged exactly two polite remarks about the frost.*\n\nWhich pacing mode and emotional effect operate here?",
        options: [
          "Temporal ellipsis — jumping silently past six winters without mentioning what occurred",
          "Real-time scene — dramatising one specific Tuesday conversation line by line",
          "Descriptive stretch — slowing a single morning sweep into prolonged psychological panic",
          "Narrative summary — compressing repetitive years into one rhythm to enact deadening routine",
        ],
        answerIndex: 3,
        hints: [
          "Notice that six full winters are condensed into a single brisk clause highlighting repeated habit ('every Tuesday').",
          "Distinguish narrating a span briefly (summary) from leaving it totally unmentioned (ellipsis).",
        ],
        explanation:
          "Narrative summary condenses a multi-year stretch into concise prose, here conveying numbing monotony, emotional chill, and habitual estrangement ('exactly two polite remarks'). Students frequently confuse summary with ellipsis; ellipsis narrates zero detail across the skipped span, whereas summary explicitly compresses recurring action.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "How does a recurring **motif** (such as the faint hum of overhead fluorescent tubes reappearing across five separate scenes) differ analytically from a central **evolving symbol**?",
        options: [
          "A motif appears only once in the conclusion, whereas a symbol must appear in every opening paragraph",
          "A motif repeats across scenes for cohesion, whereas a symbol condenses shifting ideas in one focal object",
          "A motif belongs exclusively to lyric poetry, whereas symbols occur strictly in prose fiction novels",
          "A motif carries fixed dictionary meanings, whereas symbols are realistic props with no thematic value",
        ],
        answerIndex: 1,
        hints: [
          "Think of a motif as a repeating thread or acoustic/visual beat woven across a text, while a symbol concentrates heavy, layered thematic tension inside a concrete focal emblem.",
          "Both gain interpretive power strictly through textual context.",
        ],
        explanation:
          "A motif is a recurring image, sound, or phrase threading structural cohesion and mood across a work, whereas a symbol condenses dense, often contradictory conceptual tensions inside a concrete object or space that mutates over time. A common mistake is treating 'motif' and 'symbol' as exact synonyms or claiming motifs belong only to poetry.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "In an unseen short story, an architect buying brass hinges inside a crowded hardware shop catches the sudden sharp smell of pine turpentine — and is pulled seamlessly into an **analepsis** recalling her late father's flooded boatyard twenty years earlier. Why does the author trigger this flashback via smell rather than an explicit chapter header?",
        options: [
          "To prove that chronological linearity is impossible inside realistic contemporary prose fiction",
          "To conceal the temporal shift completely so readers remain unaware that twenty years have elapsed",
          "To enact involuntary sensory memory, showing how unresolved grief erupts unbidden inside ordinary errands",
          "To shift the story abruptly from third-person internal focalisation into camera-eye external focalisation",
        ],
        answerIndex: 2,
        hints: [
          "Ask WHY the past breaks through at this exact moment inside an ordinary hardware store.",
          "Think about how involuntary sensory cues mirror lived grief and memory better than tidy textbook transitions.",
        ],
        explanation:
          "Triggering analepsis through an involuntary olfactory cue ('pine turpentine') mirrors how real memory and grief ambush consciousness without warning, dissolving any neat barrier between present routine and past loss. Saying merely that 'the flashback gives background information' misses the psychological craft of its trigger.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Applying Genette's pacing ratio (**Pacing Speed = Story Time Elapsed ÷ Discourse Space Spent**), if a novelist devotes three dense pages to a single heartbeat while a mountaineer's crampon slips across black ice, what happens to the ratio and what pacing technique is operating?",
        options: [
          "The ratio approaches infinity, creating a temporal ellipsis that conceals the mountaineer's fall",
          "The ratio equals exactly 1:1, creating a real-time dramatic scene with balanced dialogue",
          "The ratio stays high, creating brisk summary that accelerates the climb toward its summit",
          "The ratio drops near zero, creating a dilated stretch that intensifies acute sensory hyper-awareness",
        ],
        answerIndex: 3,
        hints: [
          "Divide a tiny numerator (one second of story time) by a huge denominator (three full pages of text).",
          "Recall how near-zero pacing speed corresponds to stretch, slower than scene though short of a full descriptive pause.",
        ],
        explanation:
          "When tiny story duration is divided by expansive textual space, pacing speed drops near zero — producing narrative stretch (dilation) that magnifies mortal terror and perceptual hyper-focus. A common student trap is assuming dramatic danger always 'speeds up the pace' when writers often deliberately slow discourse time to intensify suspense.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "An unseen story stages a painful parting between two siblings halfway across a swaying wooden footbridge suspended between an industrial rail yard and a quiet tidal marsh. How does this **liminal space** deepen the scene's meaning?",
        options: [
          "The suspended threshold physically dramatises an unresolved transition between competing loyalties and futures",
          "The bridge acts purely as decorative regional scenery with zero connection to sibling identity",
          "The sway of the wooden planks creates humorous slapstick that neutralises emotional tension",
          "The industrial rail yard guarantees the scene uses omniscient zero focalisation across the city",
        ],
        answerIndex: 0,
        hints: [
          "Recall the role of liminal spaces in prose analysis: bridges, coastlines, doorways, and platforms.",
          "Notice that the siblings stand literally between two contrasting worlds (industrial rail yard vs tidal marsh).",
        ],
        explanation:
          "Liminal spaces (bridges, borders, thresholds) externalise psychological suspension and identity transition — here holding the siblings visibly between uprooted industrial modernity and vanishing natural heritage. Treating setting merely as 'visual background' overlooks how space operates as an active semantic system.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Read this unseen extract:\n\n> *At noon the limestone quarry blazed beneath a cloudless white sun; nowhere across the chalk yard offered even a hand's width of shade as the detainees stood barefoot for roll-call.*\n\nWhy would writing *'The bright sunlight symbolises hope for the detainees'* fail IB Criterion B?",
        options: [
          "Because weather and light can never function symbolically in serious twentieth-century fiction",
          "Because literary symbols take meaning strictly from textual context, where pitiless glare here signifies exposure and cruelty",
          "Because cloudless skies always function as classic pathetic fallacy indicating joyful celebration",
          "Because sunlight symbolism is restricted exclusively to Romantic lyric poetry rather than prose",
        ],
        answerIndex: 1,
        hints: [
          "Check the surrounding lexical field: 'blazed', 'cloudless white sun', zero shade, 'barefoot for roll-call'.",
          "Test the common misconception that 'light always = hope' regardless of narrative context.",
        ],
        explanation:
          "Literary symbols never follow rigid textbook dictionaries: in this context, relentless midday glare with zero shade transforms sunlight into an instrument of pitiless surveillance and physical torment rather than warmth or hope. Applying automatic 'light = hope' equations is a hallmark lower-band error.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "In a novel patterned like Emily Brontë's *Wuthering Heights* `[Example text — not a set text]`, an outer newcomer writes down a housekeeper's oral recollections of family events that unfolded thirty years earlier. What thematic concern does this **double frame narrative** inherently foreground?",
        options: [
          "Unbroken eyewitness immediacy proving every remembered dialogue is verbatim historical fact",
          "Total absence of narratorial bias since two narrators cancel out each other's prejudices automatically",
          "Simplified linear pacing that eliminates all flashbacks and competing interpretations",
          "Mediated testimony, historical distance, and how hearsay mutates through each teller's class and bias",
        ],
        answerIndex: 3,
        hints: [
          "Trace the chain of transmission: Original Event → Housekeeper's partisan memory (30 years later) → Outsider's written diary.",
          "Does every extra mediating filter bring us closer to raw certainty or force us to question how stories get shaped?",
        ],
        explanation:
          "Double frame narration makes storytelling's mediation unavoidable: each nested narrator introduces class perspective, selective memory, and audience framing, destabilising any single authoritative version of truth. A common trap is assuming multiple narrators automatically 'verify' one another into pure objectivity.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Read this unseen sentence:\n\n> *Freezing sleet spat vindictively across the greenhouse panes while the swollen canal gnawed sullenly at the brick retaining wall.*\n\nWhich analysis of **pathetic fallacy** here moves beyond lower-band 'gloomy mood' commentary into Band 5?",
        options: [
          "Noting that sleet and a swollen canal make the scene sound wintry and mildly uncomfortable for characters",
          "Claiming that the storm reflects literal meteorological records proving the story takes place in winter",
          "Examining how aggressive verbs ('spat vindictively', 'gnawed sullenly') project siege-like hostility onto an enclosing sanctuary",
          "Identifying the greenhouse glass as an ironic environmental contrast celebrating serene seasonal renewal",
        ],
        answerIndex: 2,
        hints: [
          "Look at the exact predatory/hostile diction attributed to weather and water ('spat vindictively', 'gnawed sullenly') versus fragile 'greenhouse panes'.",
          "Ask what psychological state of vulnerability or siege those specific verbs externalise.",
        ],
        explanation:
          "Band 5 analysis unpacks the exact lexical texture of pathetic fallacy: aggressive personifying verbs ('spat vindictively', 'gnawed sullenly') cast nature as an actively hostile assailant threatening fragile glass refuge, externalising acute dread rather than merely 'setting a sad mood'. Confusing hostile pathetic fallacy with ironic environmental contrast is another frequent pitfall.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Immediately after a consular clerk opens a sealed telegram announcing his recall, the narration halts all plot motion for two full paragraphs to catalogue the peeling gold wallpaper, trapped moths inside the globe lamp, and hairlines cracking the porcelain mantel. What is the psychological function of this **descriptive pause**?",
        options: [
          "It enacts stunned emotional paralysis, mirroring a mind retreating into inert surfaces to delay processing shock",
          "It speeds up discourse pace so the clerk can pack his trunks and leave the consulate immediately",
          "It proves the clerk feels completely indifferent to the telegram and prefers interior decorating",
          "It introduces a frame narrative narrated from the viewpoint of the moths inside the lamp",
        ],
        answerIndex: 0,
        hints: [
          "Ask why clock time freezes right after devastating news while the focaliser stares intensely at peeling wallpaper and trapped moths.",
          "Notice also how the details themselves ('peeling', 'trapped', 'cracking') quietly echo his predicament.",
        ],
        explanation:
          "Stopping story time for a descriptive pause right at a crisis enacts psychological freeze — a shocked consciousness fixating on decayed, trapped furnishings ('peeling', 'trapped moths', 'cracking') that silently mirror his own entrapment. Students often misread descriptive pauses after bad news as 'slow boring filler' rather than a mimetic representation of shock.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Read this unseen character sketch:\n\n> *Before sitting down, retired surveyor Herr Lindner nudged the pepper mill half a centimetre until it stood flush with the menu spine, checked the seam of his cuff, and answered his daughter's breathless news with three clipped words: 'Train leaves Friday.'*\n\nHow does **indirect characterisation** operate here?",
        options: [
          "Direct authorial adjectives explicitly tell readers that Herr Lindner is emotionally rigid and anxious",
          "Habitual micro-gestures of rigid alignment and brusque speech rhythm reveal defensive control without explicit labels",
          "Pathetic fallacy uses restaurant condiments to reflect stormy weather gathering outside the café",
          "Stream-of-consciousness syntax reveals every unspoken childhood trauma driving his strict manners",
        ],
        answerIndex: 1,
        hints: [
          "Notice zero personality adjectives ('cold', 'controlling', 'anxious') appear anywhere in the sentence.",
          "Look at the two concrete indirect channels: micro-alignment of objects ('flush with the menu spine') and clipped speech cadence.",
        ],
        explanation:
          "Indirect characterisation reveals personality through tactile micro-habits (compulsive geometric alignment) and truncated speech cadence ('Train leaves Friday'), inviting readers to infer emotional defensiveness and brittle control rather than spoon-feeding labels. Calling observable gestures 'direct characterisation' reverses the core distinction.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "A postcolonial novel repeatedly contrasts the governor's hilltop residency — ringed by shaded eucalyptus boulevards and stone drainage channels — against the unpaved lane-ways below the railway embankment that flood every monsoon. What is the sharpest IB reading of this **spatial contrast**?",
        options: [
          "It demonstrates that natural topography randomly produces different architectural styles in every town",
          "It functions solely as neutral geographic orientation helping readers picture a street map",
          "It materialises colonial inequality in urban geography, turning elevation and infrastructure into visible ideology",
          "It provides comic foil contrast between tidy hillside gardeners and careless valley commuters",
        ],
        answerIndex: 2,
        hints: [
          "Connect physical elevation, shade, and engineered drainage directly to institutional privilege and neglect.",
          "Remember the guide's guidance on colonial boulevards versus neglected alleyways: space encodes power.",
        ],
        explanation:
          "Contrasting elevated, drained colonial boulevards with flood-prone lower lanes turns geography into an ideological diagram of structural inequality and selective care. A common exam weakness is reading stark urban contrasts as mere 'setting description' rather than politicised spatial architecture.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Read this unseen sentence:\n\n> *They clinked enamel mugs beneath the bunting to celebrate the new cooperative printshop, none of them suspecting that before November's frost bailiffs would chain the press shut.*\n\nHow does **proleptic foreshadowing** transform the emotional register of this celebratory moment?",
        options: [
          "It ruins narrative tension completely by eliminating all curiosity about how the printshop operates",
          "It shifts the paragraph backward into nostalgic analepsis recalling older cooperative guilds",
          "It proves the printshop founders are unreliable narrators lying about their cider toast",
          "It infuses celebration with poignant dramatic irony, shifting focus from whether ruin comes to why hope proved fragile",
        ],
        answerIndex: 3,
        hints: [
          "Notice the forward leap ('before November's frost') paired with the characters' innocence ('none of them suspecting').",
          "How does knowing the doomed ending ahead of time colour the sound of clinking enamel mugs right now?",
        ],
        explanation:
          "Prolepsis overlays doomed future knowledge onto present joy, suffusing the toast with elegiac dramatic irony and shifting reader engagement from 'what happens next?' to 'how and why does this fragile solidarity collapse?'. A common trap is claiming flashforwards 'spoil' suspense instead of recognising how they deepen tragic tension.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Across a novel, a silver tuning fork first sounds a clear A-note during joyful family quartets in Chapter 1, later serves in Chapter 6 as a cold paperweight pinning down unpaid rent arrears, and finally drops onto stone flags in Chapter 11, bending out of pitch. Which statement represents **Band 5 symbolic analysis**?",
        options: [
          "The tuning fork equals family music throughout the entire novel, reminding readers of the characters' hobby",
          "Under economic pressure the tuning fork mutates from audible familial harmony into silent financial burden and irreparable dissonance",
          "Because the tuning fork bends in Chapter 11, it ceases to be a symbol and becomes an ordinary broken utensil",
          "The tuning fork is strictly a narrative prolepsis predicting that the family will buy a new piano later",
        ],
        answerIndex: 1,
        hints: [
          "Apply the Evolving Symbol Formula: Initial Concrete Image → Contextual Pressure → Shifted / Ironic Resonance.",
          "Track both the object's changed function (music → pinning unpaid bills) and its physical distortion (bent out of pitch).",
        ],
        explanation:
          "Tracking the tuning fork across three pressure points reveals an evolving symbol: an instrument of resonant unity degrades into a mute anchor for debt and finally into permanent dissonance, embodying how poverty fractures domestic harmony. Reducing it to a static equation ('tuning fork = music') misses its tragic evolution.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "Chapter 7 of a novel closes with military boots halting outside an apartment landing at dawn; Chapter 8 opens four years later with the protagonist flinching uncontrollably whenever anyone lifts a brass door-knocker. How does the **temporal ellipsis** between chapters operate?",
        options: [
          "The unnarrated four-year void enacts trauma too devastating for direct speech, letting bodily reflex testify to what remains silenced",
          "The skip proves the arrest at dawn had no lasting significance for the protagonist's adult development",
          "The jump represents a descriptive pause slowing dawn down to examine brass metalwork in minute detail",
          "The break marks an opening in medias res because the novel has not introduced any prior conflict",
        ],
        answerIndex: 0,
        hints: [
          "Look at what sits inside the white space between Chapter 7 and Chapter 8: four whole years of captivity or terror left completely unwritten.",
          "How does the flinch at brass door-knockers make the silence louder than graphic description?",
        ],
        explanation:
          "By leaving four years of implied arrest and suffering inside an unvoiced temporal ellipsis, the text lets narrative silence mirror unspeakable trauma while the conditioned bodily flinch testifies to its enduring scar. Students often misread major ellipses as mere 'plot shortcuts' rather than psychologically charged silences.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "A short story opens ***in medias res*** mid-whisper aboard a snowbound night train (*'You swore you would burn the transit pass before the tunnel!'*) and waits three pages before introducing an **analepsis** revealing how the forged paper was stolen. How do these two structural choices work together?",
        options: [
          "They flatten dramatic tension by giving readers complete exposition before any conflict begins",
          "They establish Level 1 panoramic distance so readers feel calmly detached from the travellers' panic",
          "They convert the short story into a chronological autobiography obeying strict diary sequence",
          "Immediate disorientation plunges readers into shared panic before delayed retrospection reframes urgency with ethical complexity",
        ],
        answerIndex: 3,
        hints: [
          "Trace the reader's experience across two stages: first dropped straight into urgent panic without context, then given moral backstory three pages later.",
          "Ask how delaying exposition transforms our initial snap judgements of both passengers.",
        ],
        explanation:
          "Pairing an *in medias res* opening with delayed analepsis manipulates reader alignment in two beats: urgent disorientation forces us to share the passengers' claustrophobic dread immediately, while the deferred flashback later complicates our ethical verdict on the theft. Assuming *in medias res* is simply 'an exciting hook' ignores how delayed analepsis reshapes moral interpretation.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "In a novel about state censorship, two archivists act as structural **foils**: Priya smuggles banned pamphlets beneath coal sacks at visible personal risk, while Jonah signs every loyalty pledge publicly so he can retain vault keys and conceal rare originals inside mislabelled tax boxes. Why is calling Priya *'heroic'* and Jonah *'cowardly'* a weak foil reading?",
        options: [
          "Because foils in prose fiction must always be biological siblings living in the same house",
          "Because complex foils dramatise competing moral strategies rather than flat good-versus-evil labels",
          "Because Jonah's compliance proves he is an unreliable frame narrator narrating Priya's trial",
          "Because foil characters only contrast physical height and clothing rather than ethical choices",
        ],
        answerIndex: 1,
        hints: [
          "Compare both characters' actual goals: both risk ruin to save forbidden knowledge, using radically opposing tactics (overt defiance vs covert infiltration).",
          "Ask what complex ethical question their contrast forces the reader to debate.",
        ],
        explanation:
          "Complex foil pairs rarely sort neatly into hero and villain: Priya's overt defiance and Jonah's compromised covert preservation dramatise the agonising moral cost of resistance under authoritarian surveillance. Flattening nuanced foils into simplistic moral binaries caps Criterion A and B evaluation.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "prose-time-setting-symbolism",
        question:
          "After spending four dilated pages stretching a five-minute courtroom sentencing, a novelist compresses the next fourteen months of solitary appeals into a single flat clause: *'Fourteen months passed in identical grey soup and rejected petitions.'* What does this abrupt pacing shift from **stretch to summary** enact?",
        options: [
          "It contrasts the searing shock of the defining verdict against the deadened, featureless blur of institutional endurance",
          "It shows the novelist ran out of time and hastily summarised the remaining chapters carelessly",
          "It creates comic relief by contrasting formal courtroom language with casual kitchen imagery",
          "It signals a shift from prose fiction into non-fiction travel writing about prison architecture",
        ],
        answerIndex: 0,
        hints: [
          "Look at the ratio reversal: 5 minutes = 4 pages (intense stretch) → 14 months = 10 words (flat summary).",
          "Ask how lived consciousness experiences a terrifying moment versus fourteen monotonous months of repetition.",
        ],
        explanation:
          "Snapping from hyper-dilated stretch straight into flat, compressed summary mimics lived psychological time: the catastrophic instant of sentencing looms huge in consciousness, while fourteen months of identical institutional deprivation blur into numbed endurance. Treating rapid compression as 'rushed writing' overlooks deliberate temporal craft.",
      },
      {
        id: "5-prose-fiction-nonfiction-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "literary-nonfiction-genres",
        question:
          "How does an evolving concrete object — such as a broken brass compass in a short story versus a handless grandfather's pocket watch in a personal essay — operate across **prose fiction** and **literary non-fiction**?",
        options: [
          "In fiction objects carry rich evolving symbolism, whereas in literary non-fiction objects remain strictly literal inventory items",
          "In personal essays objects must stand for one unchanging moral lesson, whereas in novels symbols never evolve",
          "Both forms turn a tactile object into a dynamic conceptual lens, yet non-fiction anchors that resonance inside lived historical memory and the autobiographical pact",
          "Both forms prohibit sensory patina around everyday objects in order to focus strictly on abstract argument",
        ],
        answerIndex: 2,
        hints: [
          "Remember the guide's worked example of the grandfather's handless pocket watch alongside the brothers' brass compass.",
          "Identify BOTH the shared literary craft (concrete particular → shifting conceptual resonance) AND the form-specific difference in truth-claim.",
        ],
        explanation:
          "Both prose fiction and literary non-fiction transform concrete domestic artefacts into evolving conceptual anchors; however, literary non-fiction invests that object with the ethical weight of lived witness under the autobiographical pact ('this object really belonged to my grandfather'). Claiming literary non-fiction lacks symbolism is a major IB misconception.",
      },
    ],
  },

  {
    id: "5-prose-fiction-nonfiction-m6",
    title: "MCQ Paper 6 — Literary Non-Fiction Craft, Syntax & IB Exam Synthesis",
    level: "SL",
    questions: [
      {
        id: "5-prose-fiction-nonfiction-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "Alongside Poetry, Drama, and Prose Fiction, what is the **fourth official literary form** assessed across IB Diploma English A: Literature — and how must candidates approach it on Paper 1?",
        options: [
          "Prose: Non-Fiction — analysed with full literary rigour for imagery, persona, structure, syntax, and tone",
          "Visual Advertising — analysed exclusively for marketing slogans, logo colours, and consumer demographics",
          "Technical Manuals — summarised strictly for factual accuracy without examining metaphor or cadence",
          "Oral Folktales — evaluated solely by tracing anonymous historical transmission without close reading",
        ],
        answerIndex: 0,
        hints: [
          "Recall the four official IB Literature forms outlined in the guide: Poetry, Drama, Prose Fiction, and _____.",
          "Think about why reducing this fourth form to 'just opinions and facts' caps Paper 1 marks.",
        ],
        explanation:
          "Prose: Non-Fiction (encompassing personal essays, memoirs, autobiographies, travelogues, letters, diaries, and speeches) is the fourth official IB English A: Literature form and demands close analysis of narrative arc, figurative language, persona, tone, and structural turns. Treating non-fiction as plain factual opinion is a fatal exam error.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "When a memoirist openly admits mid-chapter that she cannot recall whether her grandmother wore a red or grey shawl on the evening of their departure, how does this admission interact with **Philippe Lejeune's autobiographical pact**?",
        options: [
          "It breaks the pact completely, reclassifying the memoir legally as fantasy fiction",
          "It proves the author, narrator, and protagonist must be three separate fictional strangers",
          "It honours the pact's shared historical identity while foregrounding memory's fallibility and strengthening ethical ethos",
          "It eliminates the need to analyse persona because honest writers speak without stylistic artifice",
        ],
        answerIndex: 2,
        hints: [
          "Remember what Lejeune's autobiographical pact promises: real historical identity uniting author, narrator, and protagonist — NOT infallible photographic memory.",
          "Ask how admitting a small blank spot shapes the reader's trust in the writer's candour.",
        ],
        explanation:
          "Under Lejeune's autobiographical pact, readers trust that author, narrator, and protagonist share a real historical identity; candidly flagging memory gaps honours that ethical contract while exposing recall as fragile reconstruction. A common trap is assuming that admitting imperfect memory 'breaks' non-fiction or exposes deceit.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "Read this unseen speech opening delivered on the wet steps of a riverfront council hall the morning after a contested flood-barrier vote:\n\n> *Look behind me before you read another projection: mud still coats the fourth sandstone step, and last night's ballot ink has barely dried.*\n\nHow does the speaker harness ***kairos*** here?",
        options: [
          "By retreating into abstract timeless philosophy unrelated to the council's vote or floodwater",
          "By anchoring moral urgency inside the immediate physical and political threshold of this exact morning",
          "By adopting Level 1 panoramic distance to detach listeners emotionally from the riverfront",
          "By relying exclusively on nostalgic childhood anecdotes unconnected to civic action",
        ],
        answerIndex: 1,
        hints: [
          "Notice the twin immediate time-and-place anchors: wet 'mud' still on the steps and 'last night's ballot ink' still barely dry.",
          "Recall that *kairos* refers to seizing the exact urgent historical moment and civic occasion.",
        ],
        explanation:
          "By pointing directly to drying flood mud and freshly cast ballots, the orator exploits *kairos* — fusing physical immediacy with political timeliness so delay feels morally indefensible. Students often confuse *kairos* (situational timeliness) with *logos* (logical structure) or ignore live civic context when analysing speeches.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "A student writes in a Paper 1 commentary: *'The memoirist's short paratactic sentences sound simple and immature, showing weaker craft than the long hypotactic sentences in Paragraph 2.'* Why does this claim reflect a major **syntactic misconception**?",
        options: [
          "Because parataxis uses extensive subordinating conjunctions that make prose overly complicated",
          "Because hypotaxis is banned from serious IB literary non-fiction and appears only in textbooks",
          "Because sentence syntax has zero bearing on psychological tone or Criterion B literary evaluation",
          "Because both modes are sophisticated tools enacting distinct states — stark shock versus layered nuance",
        ],
        answerIndex: 3,
        hints: [
          "Test the myth that 'short sentences = unsophisticated writing' and 'long sentences = advanced writing'.",
          "Ask what emotional states (grief, stoic restraint, crisis) stripped-down parataxis enacts far better than ornate subordination.",
        ],
        explanation:
          "Neither parataxis nor hypotaxis is inherently 'more advanced': parataxis strips away causal cushioning to enact shock, defiance, or stark stoicism, whereas hypotaxis maps layered qualification and tangled reflection. Judging short paratactic prose as 'simple or immature' is a classic lower-band trap.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "In an unseen **travelogue**, the writer spends two paragraphs playfully mocking her jammed suitcase zipper and hopelessly outdated pocket phrasebook — then drops abruptly into hushed, sparse prose upon stepping inside a deserted salt-miners' burial ground. What is the analytical significance of this **tonal modulation**?",
        options: [
          "The jarring shift from self-mocking comedy to elegiac stillness signals ethical awakening and punctures tourist frivolity",
          "The writer lacked a consistent voice and carelessly spliced two incompatible drafts together",
          "The humorous opening proves the burial ground is meant to be read as lighthearted satire",
          "The shift eliminates the writer's first-person persona in favour of third-person omniscient fiction",
        ],
        answerIndex: 0,
        hints: [
          "Track the emotional trajectory: trivial tourist inconvenience (suitcase zipper, phrasebook) → stark confrontation with forgotten labour and death.",
          "Remember that in literary non-fiction, the tonal shift itself signals thematic pressure.",
        ],
        explanation:
          "Modulating abruptly from wry self-deprecation into stark elegiac silence forces the reader to feel the triviality of tourist annoyance beside historical suffering, signalling deep thematic gravity. Mistaking deliberate tonal modulation for 'inconsistent tone' misses one of non-fiction's sharpest structural tools.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Read this unseen essay extract:\n\n> *To preserve a neighbourhood is not to embalm it behind velvet rope; conservation keeps workshops affordable for living tenants, whereas museumification prices out the very craftspeople whose skill built the street. Developers rightly note that timber frames require costly reinforcement — yet ten years of hotel tax exemptions already exceed the full repair bill.*\n\nHow does the writer craft **logos** here?",
        options: [
          "Through pure emotional melodrama designed to overpower factual scrutiny with tearful anecdotes",
          "Through disciplined definition of terms, structured concession, and concrete fiscal comparison",
          "Through incantatory anaphora repeating the same rallying slogan across four parallel clauses",
          "Through epistemic hedging admitting that the writer has never checked municipal budget records",
        ],
        answerIndex: 1,
        hints: [
          "Identify the three analytical moves inside the two sentences: crisp distinction ('conservation' vs 'museumification'), fair concession ('Developers rightly note...'), and cost comparison.",
          "Notice how classical *logos* operates as rigorous intellectual architecture rather than dry statistics alone.",
        ],
        explanation:
          "The essayist builds persuasive *logos* through sharp conceptual definition ('conservation' versus 'museumification'), disciplined counter-argument concession, and proportional fiscal comparison — showing that reasoned architecture is itself a refined literary craft choice. A common error is reducing *logos* merely to quoting percentages.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "Read this unseen **diary** entry:\n\n> *14 November — Told everyone at supper I scarcely minded losing the conservatory fellowship. Strange how even alone at midnight with a closed ledger, I still straighten my handwriting as though an examiner were watching.*\n\nWhich genre-specific tension of literary diaries does this passage illuminate?",
        options: [
          "Public vocal cadence tailored for live civic delivery before a crowded parliament",
          "Broad chronological retrospect surveying seventy years of accomplished public legacy",
          "The friction between private confession and lingering self-performance even before an imagined reader",
          "The imperial observer's gaze romanticising an unfamiliar coastal geography abroad",
        ],
        answerIndex: 2,
        hints: [
          "Compare the outward mask at supper ('scarcely minded') with the revealing admission about handwriting ('as though an examiner were watching').",
          "Recall the guide's Criterion B focus for letters and diaries: intimacy versus performance.",
        ],
        explanation:
          "Even in supposedly private dated diary writing, the diarist catches herself performing composure for an internalised observer ('straighten my handwriting as though an examiner were watching'), dramatising the tension between raw intimacy and self-conscious performance. Assuming diaries offer completely unperformed raw truth ignores persona craft.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Four candidates analyse the unseen speech line *'We laid the rails; we quarried the slate; we built the wealth this chamber guards.'* Which analytical sentence best obeys the Band 5 **Criterion B rhetorical formula**?",
        options: [
          "The orator uses anaphora and tricolon very effectively to engage the listeners and make the speech memorable",
          "Repeating the word 'we' three times shows the speaker cares passionately about railway workers and stone quarries",
          "This persuasive sentence relies on logos, pathos, and ethos together to convince everyone inside the chamber",
          "Anaphoric tricolon ('We laid... we built') turns manual toil into civic claim, confronting an exclusionary 'chamber'",
        ],
        answerIndex: 3,
        hints: [
          "Apply the guide's formula: Device + Embedded Micro-Quote + Psychological / Ideological Effect on Implied Reader.",
          "Eliminate vague feature-spotting phrases like 'engages the reader' or 'uses ethos, pathos, and logos' without textual precision.",
        ],
        explanation:
          "Band 5 Criterion B fuses exact craft naming (anaphoric tricolon), concise embedded quotation, and sharp ideological implication (turning manual verbs into an indictment of the exclusionary 'chamber'). Generic claims like 'engages the listeners' or unsupported lists of Aristotelian appeals constitute empty feature-spotting.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "In the tradition of the **personal / familiar essay** — exemplified by Michel de Montaigne, James Baldwin, and Joan Didion `[Example text — not a set text]` — why does the writer often progress through associative leaps and self-questioning rather than a rigid five-paragraph persuasive formula?",
        options: [
          "Because personal essayists avoid conceptual focus and drift randomly between unrelated hobbies",
          "Because the form dramatises a thinking mind testing lived particulars against wider cultural tensions in real time",
          "Because associative essays forbid the use of recurring motifs, metaphors, or structural turns",
          "Because the familiar essay is a private diary draft never intended to address wider public dilemmas",
        ],
        answerIndex: 1,
        hints: [
          "Recall how the guide describes the personal essay: moving from a small concrete trigger outward into cultural or philosophical inquiry.",
          "Think about the difference between announcing pre-packaged conclusions versus inviting readers to think alongside an inquiring persona.",
        ],
        explanation:
          "The familiar personal essay stages active intellectual inquiry — letting associative leaps, self-interrogation, and recurring metaphors scale private experience into cultural critique while inviting readers to think alongside the persona. Confusing associative craft with 'disorganised rambling' misreads the genre's deliberate architecture.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Read this unseen civic essay excerpt:\n\n> *Whereas two engineering panels drafted cautionary appendices, and although harbour wardens petitioned for reinforced sluice gates before autumn while municipal treasurers debated matching grants, the sea-wall gave way at dawn.*\n\nHow does the **syntactic architecture** sharpen the writer's indictment?",
        options: [
          "Stacking protracted hypotactic clauses mimics sluggish bureaucratic delay before one stark main clause lands with devastating finality",
          "Balanced paratactic clauses mimic sudden chaotic panic as water floods through the harbour sluices",
          "Epistrophe repeats the word 'dawn' across three parallel clauses to evoke hopeful morning renewal",
          "Direct second-person address blames individual harbour wardens for ignoring financial grant applications",
        ],
        answerIndex: 0,
        hints: [
          "Notice how long you must wait through three nested subordinate clauses ('Whereas... although... while...') before finally reaching the main verb ('gave way').",
          "Link that grammatical delay directly to the real-world institutional delay being critiqued.",
        ],
        explanation:
          "Protracted hypotaxis forces the reader to wade through three layers of bureaucratic deferral ('Whereas... although... while...') before the crisp main clause ('the sea-wall gave way at dawn') snaps shut — making syntax itself perform the fatal cost of institutional procrastination. Calling a single sprawling subordinate sentence 'parataxis' reverses the two syntactic modes.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "Compare two travelogue observations of a highland weaving workshop:\n\n> **Passage 1:** *Inside the dim doorway, silent artisans bend over ancient looms in timeless devotion, untouched by our frantic modern century.*\n> **Passage 2:** *Beneath humming LED tubes, three weavers pause their shuttle rhythm to check shipping invoices on cracked phone screens, glancing irritably at visitors photographing their hands without asking.*\n\nHow does Passage 2 subvert the **observer's gaze** operating in Passage 1?",
        options: [
          "By removing all concrete visual details so the workshop becomes an abstract political essay",
          "By replacing travel writing with third-person omniscient fiction set in an imaginary city",
          "By rejecting romantic exoticisation ('timeless', 'untouched') to restore modern agency and expose intrusive tourist framing",
          "By celebrating traditional tourism while mocking local weavers for adopting modern smartphones",
        ],
        answerIndex: 2,
        hints: [
          "Contrast Passage 1's passive, frozen stereotypes ('silent', 'timeless', 'untouched') with Passage 2's contemporary details and returned gaze ('glancing irritably').",
          "Notice who gets agency and contemporaneity in Passage 2.",
        ],
        explanation:
          "Passage 1 reproduces an exoticising imperial gaze that freezes living workers in a mute, 'timeless' past; Passage 2 dismantles that myth through contemporary detail (LED tubes, shipping invoices) and a returned critical glance exposing invasive tourist voyeurism. Accepting 'timeless devotion' as complimentary praise overlooks its dehumanising framing.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "In a memoir recounting forced migration, the writer skips tearful farewell speeches and describes only how her father folded his obsolete regional railway timetable into neat quarters, slid it into his jacket lining, and oiled the front gate hinges before leaving the keys on the sill. Why does this choice generate intense **pathos**?",
        options: [
          "Because melodramatic exclamation marks and explicit grief adjectives always guarantee top emotional resonance",
          "Because omitting dialogue proves the father felt no emotional attachment to his family home",
          "Because oiling hinges introduces comic absurdity that distracts readers from forced displacement",
          "Because quiet understated ritual and concrete tactile particulars invite readers to feel devastating loss without coercion",
        ],
        answerIndex: 3,
        hints: [
          "Compare shouting 'My father was heartbroken!' against showing him oiling the gate hinges of a house he will never enter again.",
          "Recall how Aristotelian *pathos* in high-craft literary non-fiction relies heavily on restraint and sensory specificity.",
        ],
        explanation:
          "Restraint amplifies pathos: tending the hinges of an abandoned home and pocketing an obsolete timetable dramatise heartbreaking devotion and denial through quiet gesture, allowing the reader's imagination to supply the grief without resisting sentimental melodrama. Students often misjudge quiet understatement as 'lacking emotion'.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Read this unseen memoir sentence:\n\n> *Even though I still tell friends I remained calm during the citizenship interview, and because no official transcript captures the tremor in my knees while the clerk stamped each page, I suspect my legendary poise existed chiefly in later retelling.*\n\nHow does **hypotaxis** perform the writer's psychology here?",
        options: [
          "Layered subordinate clauses ('Even though... because... while...') enact painstaking self-qualification and the tangled revision of memory",
          "Clipped independent clauses convey sudden speechless numbness inside the immigration office",
          "Balanced antithesis proves conclusively that official interview transcripts are more accurate than memory",
          "Rhythmic anaphora unites the audience in collective protest against citizenship clerks",
        ],
        answerIndex: 0,
        hints: [
          "Trace the chain of subordinating conjunctions ('Even though', 'because', 'while') structuring a single complex sentence.",
          "Notice how each subordinate layer qualifies and doubts the speaker's own public story.",
        ],
        explanation:
          "Hypotaxis arranges concessions, causes, and temporal overlaps inside one nested grammatical hierarchy, mimetically enacting a retrospective mind peeling back its own self-protective myth ('my legendary poise'). Confusing layered hypotactic self-doubt with blunt parataxis misses how sentence architecture mirrors cognition.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "In a wartime **literary letter** from an older sister working abroad, she devotes three breezy paragraphs to marmalade recipes and tram timetables before closing with one abrupt postscript: *'P.S. Please tell Mother I never received the winter coat from October — and keep this page out of the hallway.'* How should a Paper 1 commentary interpret this structure?",
        options: [
          "As proof that the sister cares far more about culinary recipes than about her family's safety",
          "As a formal autobiography charting her chronological culinary education in a foreign city",
          "As strategic epistolary restraint where cheerful domestic surface conceals urgent unspoken danger until the terse postscript",
          "As external camera-eye focalisation removing all interpersonal intimacy between siblings",
        ],
        answerIndex: 2,
        hints: [
          "Ask WHY an anxious wartime letter buries a warning ('keep this page out of the hallway') inside a terse P.S. after three cheerful domestic paragraphs.",
          "Recall the guide's focus for letters: unspoken shared context, intimacy versus performance, and what remains unsaid between lines.",
        ],
        explanation:
          "Literary letters frequently encode emotional urgency inside what remains unsaid: brisk domestic trivia performs reassuring normalcy (perhaps even evading censorship or parental panic) until the clipped postscript fractures that facade and reveals acute vulnerability. Reading the cheerful paragraphs literally misses epistolary subtext.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "In a personal essay on family inheritance, the writer pauses after an impassioned paragraph to write: *'I am no longer certain my grandfather's silence was noble stoicism; perhaps it was simply exhaustion dressed up by a grandson eager for legends.'* Why does this self-undercutting turn paradoxically strengthen **ethos**?",
        options: [
          "Because acknowledging error erases the writer's persona and shifts the essay into zero focalisation",
          "Because doubting one's own narrative proves the grandfather never actually existed historically",
          "Because dogmatic certainty is banned in all forms of public oratory and autobiographical writing",
          "Because transparent vulnerability and willingness to revise romantic myths win deeper reader trust than rigid self-righteousness",
        ],
        answerIndex: 3,
        hints: [
          "Ask how you react to a writer who tests and corrects their own comforting myth versus one who lectures dogmatically.",
          "Recall how classical *ethos* in literary non-fiction is often forged through concession and candid self-scrutiny.",
        ],
        explanation:
          "In literary non-fiction, *ethos* thrives on intellectual honesty: openly dismantling a sentimental family legend ('exhaustion dressed up by a grandson eager for legends') signals ethical rigour and disarms sceptical readers far more effectively than dogmatic certainty. Students frequently mistake candid self-doubt for a 'weakened argument'.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "An unseen Paper 1 personal essay spends Paragraphs 1–3 celebrating the gleaming marble arches of a newly renovated central station before Paragraph 4 pivots sharply: *'Yet inspect the oak benches closely — every seat now carries a welded brass armrest down its middle so no weary commuter can stretch flat.'* Why does anchoring your essay around this **structural turn** elevate BOTH Criterion B and Criterion C?",
        options: [
          "It lets you ignore Paragraphs 1–3 completely and focus exclusively on the final bench image",
          "It links structural arc (Criterion C) with ironic contrast between marble praise and exclusion (Criterion B)",
          "It proves the essayist accidentally contradicted their thesis and deserves lower critical praise",
          "It converts your Paper 1 commentary into a chronological summary listing each bench in sequence",
        ],
        answerIndex: 1,
        hints: [
          "See how Paragraph 4 retrospectively ironises all the gleaming marble praise in Paragraphs 1–3.",
          "Recall the guide's Paper 1 tip: locating and unpacking the exact *prose volta* unlocks Band 5 across both analysis and organisation.",
        ],
        explanation:
          "Treating the *prose volta* ('Yet inspect the oak benches closely') as an analytical hinge unites Criterion B (evaluating how welded brass armrests ironise earlier architectural praise) with Criterion C (organising commentary around the text's conceptual arc rather than flat paraphrase). Overlooking late pivots in essays is one of the commonest Paper 1 pitfalls.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "On IB Diploma English A: Literature **Paper 1** (SL: 1 unseen guided analysis worth 20 marks; HL: 2 unseen guided analyses worth 40 marks total), how should a candidate deploy the **Guiding Question** when presented with an unseen literary memoir or speech?",
        options: [
          "Treat the Guiding Question as a rigid list of two devices and refuse to discuss any other textual feature",
          "Ignore the Guiding Question completely and write a broad historical biography of the passage's era instead",
          "Deploy it as a focused conceptual lens — or equivalent technical focus — uniting craft choices into one argument",
          "Answer the Guiding Question in one isolated opening line before summarising every paragraph chronologically",
        ],
        answerIndex: 2,
        hints: [
          "Think about how Paper 1 rewards a unified conceptual thesis grounded in form-specific craft across Criteria A, B, C, and D (5 marks each per passage).",
          "Notice the balance between using the Guiding Question strategically and building holistic close analysis.",
        ],
        explanation:
          "On Paper 1 (20 marks SL; 40 marks HL across two essays), the Guiding Question offers an analytical entry lens helping unify micro-level stylistic choices (persona, syntax, imagery, structural turns) inside one focused argument rather than scattered feature-spotting. Treating the Guiding Question either as a narrow checklist or discarding focus for plot summary limits Criteria A and C.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "literary-nonfiction-genres",
        question:
          "In the IB **Individual Oral** (40 marks: 10-minute prepared presentation + 5 minutes of teacher questions), a candidate pairs a 40-line extract from a studied literary travelogue with a prose novel in translation around a shared Global Issue. What ensures their analysis of the travelogue stays authentically **literary** rather than drifting into sociology?",
        options: [
          "Tracing how observer's gaze, tonal modulation, and syntax construct the Global Issue across extract and whole work",
          "Spending eight minutes reciting external historical statistics about global tourism before reading one brief quote",
          "Treating the travelogue strictly as factual eyewitness testimony while reserving literary terms solely for the novel",
          "Summarising every geographical destination visited in the travelogue in chronological itinerary order without craft analysis",
        ],
        answerIndex: 0,
        hints: [
          "Remember that the IO assesses how *literary choices* present a Global Issue equally across BOTH works (and across both extract and whole work).",
          "Ask what happens when a student treats non-fiction as sociological background data rather than crafted literature.",
        ],
        explanation:
          "A Band 5 Individual Oral (40 marks, 10 + 5 minutes) grounds the Global Issue relentlessly in authorial choices across both texts — showing how the travelogue's observer's gaze, figurative framing, and tonal turns construct meaning just as deliberately as the novel's narrative craft. Drifting into sociological summary or denying literary craft to non-fiction severely caps Criterion B.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Which line of inquiry for an **HL Essay** (1200–1500 words, 20 marks) on a studied collection of personal essays or a literary memoir demonstrates the sharpest formal and conceptual focus?",
        options: [
          "What happened during the author's childhood and why is their life story inspiring for modern readers?",
          "How do epistemic hedging, split-self tension, and syntactic pivots interrogate familial memory across this memoir?",
          "Why does the author use metaphors, similes, and short sentences throughout the book to make essays engaging?",
          "Compare how two different memoirs and one novel all explore the theme of memory across three separate centuries",
        ],
        answerIndex: 1,
        hints: [
          "Recall core HL Essay constraints: focused on ONE literary work (or collection by one author), 1200–1500 words, anchored in a narrow formal/conceptual line of inquiry.",
          "Eliminate biographical summary, vague feature-spotting, and multi-work Paper 2 comparison prompts.",
        ],
        explanation:
          "A Band 5 HL Essay (1200–1500 words, 20 marks) investigates ONE work through a tight, debatable formal-conceptual inquiry — here linking exact non-fiction craft (epistemic hedging, double-self tension, syntactic pivots) to an overarching interrogation of familial archive. Biographical summaries, vague device lists, and multi-text comparisons violate core HL Essay focus.",
      },
      {
        id: "5-prose-fiction-nonfiction-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "rhetoric-persona-truth-claims",
        question:
          "Read this unseen excerpt from a harbour redevelopment address:\n\n> *We all celebrate the glass promenade replacing those rotting boat-sheds with a skyline worthy of our collective ambition.*\n\nHow would a perceptive **critical IB reader** interrogate this sentence's **truth-claims** without reducing analysis to dismissive labelling?",
        options: [
          "By accepting 'We all' as empirical proof that every waterfront resident voted unanimously for demolition",
          "By dismissing the entire address as worthless propaganda without analysing a single grammatical or lexical choice",
          "By identifying 'glass promenade' as an accidental temporal ellipsis erasing future harbour construction plans",
          "By showing how 'We all' manufactures consensus while 'rotting' silences displaced boat-builders excluded from that 'we'",
        ],
        answerIndex: 3,
        hints: [
          "Examine TWO paired rhetorical moves: who does 'We all' silently speak for (and leave out), and what ideological work does the adjective 'rotting' do?",
          "Balance critical interrogation of performative authority with precise textual evidence rather than crude dismissal.",
        ],
        explanation:
          "Perceptive evaluation interrogates performative authority through exact language: universalising pronouns ('We all', 'our') manufacture false unanimity while loaded decay diction ('rotting boat-sheds') delegitimises working harbour livelihoods silently erased from the speaker's collective 'we'. Neither credulous acceptance nor lazy dismissal ('just propaganda') achieves Band 5 critique.",
      },
    ],
  },
];
