import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // MCQ PAPER 1: Close Reading, Craft & Embedded Evidence
  // Spread: 0×4, 1×4, 2×4, 3×3
  // ===========================================================================
  {
    id: "1-readers-writers-texts-m1",
    title: "MCQ Paper 1: Close Reading, Craft & Embedded Evidence",
    level: "SL",
    questions: [
      {
        id: "1-readers-writers-texts-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen sentence:\n\n> *She locked the shutters, stacked the porcelain cups face down, and left the key beside the salt tin.*\n\nWhich analytical commentary best exemplifies Band 5 IB close reading rather than plot summary or empty feature-spotting?",
        options: [
          "The paratactic sequence of domestic closures recasts departure as deliberate ritual rather than impulsive flight.",
          "The writer uses clear visual imagery and action verbs so the reader can vividly picture what she does in the kitchen.",
          "She shuts the house up carefully, puts away her porcelain cups, and leaves the front key next to the salt tin.",
          "The detailed inventory of household objects demonstrates that the writer has strong descriptive skills throughout the passage.",
        ],
        answerIndex: 0,
        explanation:
          "Band 5 close reading connects a concrete authorial choice (paratactic sequence of domestic actions) through its mechanism to a conceptual effect (framing departure as measured ritual rather than panic). Retelling actions is plot summary, while claiming imagery lets readers 'vividly picture' the scene or praising 'strong descriptive skills' is generic feature-spotting.",
        hints: [
          "Check which response moves across Choice → Mechanism → Conceptual Effect.",
          "Eliminate any choice that merely retells the actions or uses vague praise like 'vividly picture' or 'strong descriptive skills'.",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen extract:\n\n> *The committee approved the demolition on Tuesday; by Friday, the chapel's bell-frame lay numbered in chalk beside two skips of rubble.*\n\nWhich specific stylistic technique generates the sharpest tension between bureaucratic efficiency and cultural loss?",
        options: [
          "Sustained pathetic fallacy mirroring the narrator's personal grief in stormy weather.",
          "Extended hyperbole exaggerating the architectural grandeur of the demolished chapel.",
          "Structural juxtaposition pairing brisk administrative timing with the dismembered sacred artefact.",
          "Comic understatement mocking the incompetence of the local demolition crew.",
        ],
        answerIndex: 2,
        explanation:
          "Placing the brisk municipal timeline ('approved … on Tuesday; by Friday') directly beside the sacred bell-frame reduced to chalk-numbered fragments next to rubble skips is structural juxtaposition: the collision between administrative routine and cultural erasure sharpens the critique.",
        hints: [
          "Look at the two halves separated by the semicolon: what collides across that boundary?",
          "Notice there is no weather imagery, exaggeration, or comedy in the sentence.",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "close-reading-meaning",
        question:
          "In close reading, what is the primary analytical distinction between a word's **denotation** and its **connotation**?",
        options: [
          "Denotation refers to figurative metaphor in poetry, whereas connotation refers strictly to literal prose.",
          "Denotation is a word's literal dictionary sense, whereas connotation comprises its emotional and cultural associations.",
          "Denotation tracks grammatical sentence length, whereas connotation measures acoustic rhythm and rhyme.",
          "Denotation expresses the real author's biography, whereas connotation expresses a character's dialogue.",
        ],
        answerIndex: 1,
        explanation:
          "Denotation designates a word's explicit dictionary meaning (for instance, 'home' as a place of residence), whereas connotation encompasses the associative, emotional, and cultural resonance surrounding it (such as warmth, security, or confinement depending on context).",
        hints: [
          "Think of how 'house', 'dwelling', and 'sanctuary' share a basic literal meaning yet carry very different emotional charges.",
          "Match 'dictionary definition' with 'associative resonance'.",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen sentence:\n\n> *He spoke of his brother's bankruptcy as a 'temporary liquidity adjustment', folding his cufflinks into velvet as he said it.*\n\nHow does the writer's semantic field of corporate finance function analytically here?",
        options: [
          "It confirms that the narrator works as a qualified chartered accountant advising his family.",
          "It creates realistic historical background showing how twentieth-century banks operated.",
          "It invites warm sympathy for the speaker's polite effort to spare his guests from awkwardness.",
          "It sanitises family ruin into clinical jargon, exposing the speaker's emotional insulation and class detachment.",
        ],
        answerIndex: 3,
        explanation:
          "Replacing human catastrophe ('bankruptcy') with bloodless corporate euphemism ('temporary liquidity adjustment') — paired with the luxury gesture of folding cufflinks into velvet — exposes how technical register sanitises distress and shields the speaker from empathy.",
        hints: [
          "Compare the human reality of 'bankruptcy' with the cold euphemism 'temporary liquidity adjustment'.",
          "What does pairing that phrase with velvet-lined cufflinks reveal about the speaker's emotional distance?",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen line:\n\n> *The corridor smelled of boiled cabbage and damp wool, and the portraits seemed to lean inward as we passed.*\n\nWhich sentence demonstrates the cleanest **seamless micro-quotation embedding** for an IB Literature essay?",
        options: [
          "By claiming the portraits “seemed to lean inward”, the writer transforms an ordinary hallway into an oppressive corridor of surveillance.",
          "The narrator feels watched in the boarding house. “The portraits seemed to lean inward as we passed.” This quote shows she feels uncomfortable.",
          "The author uses a long quotation, “The corridor smelled of boiled cabbage and damp wool, and the portraits seemed to lean inward”, to create setting.",
          "In this extract, the portraits appear to lean inward towards the children while they walk down the corridor smelling cabbage and wool.",
        ],
        answerIndex: 0,
        explanation:
          "Weaving a concise four-word phrase ('seemed to lean inward') grammatically inside an analytical clause — and immediately evaluating how it turns domestic space into surveillance — exemplifies seamless IB quotation embedding without dropped sentences or 'This quote shows' filler.",
        hints: [
          "Look for a short 1–6 word quotation integrated smoothly into the grammar of an analytical sentence.",
          "Avoid dropped standalone quotes, overly long quotes, or pure paraphrase with no quotation.",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read these two original unseen extracts:\n\n> *Extract 1:* *The siren stopped. Ash drifted onto the steps. Nobody checked the mailbox.*\n> *Extract 2:* *Although the siren had finally ceased, and though fine grey ash was already drifting across the steps where neighbours usually paused, nobody dared cross the yard to check the mailbox.*\n\nWhat primary syntactic contrast distinguishes Extract 1 from Extract 2?",
        options: [
          "Extract 1 relies on rhetorical questions, whereas Extract 2 relies on imperative commands.",
          "Extract 1 uses stripped-back parataxis for stunned restraint, whereas Extract 2 uses layered hypotaxis to sustain anxious hesitation.",
          "Extract 1 employs ornate figurative conceits, whereas Extract 2 eliminates all visual detail.",
          "Extract 1 uses passive voice throughout, whereas Extract 2 shifts into dramatic dialogue.",
        ],
        answerIndex: 1,
        explanation:
          "Extract 1 sets three brief, unsubordinated clauses side by side (parataxis), enacting shock and numbed stillness; Extract 2 nests subordinate clauses ('Although … and though … where …') (hypotaxis), suspending the main clause to build lingering dread and hesitation.",
        hints: [
          "Notice the clauses in Extract 1 have no subordinating conjunctions ('although', 'where'), whereas Extract 2 stacks them.",
          "Recall the contrast between parataxis (side-by-side clauses) and hypotaxis (nested subordination).",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen dialogue fragment:\n\n> *“Did you keep the photograph from the harbour?”*\n> *He straightened the napkin beside his knife. “The rain will ruin the apricots if it holds till dusk.”*\n\nWhat authorial choice carries the heaviest emotional weight in his reply?",
        options: [
          "Elaborate sensory synaesthesia blending sound and taste across the garden imagery.",
          "Direct didactic statement explicitly explaining his lifelong fear of coastal storms.",
          "Deliberate omission and abrupt topic deflection that reveal unresolved avoidance beneath mundane speech.",
          "Comic hyperbole exaggerating the financial loss of a single orchard harvest.",
        ],
        answerIndex: 2,
        explanation:
          "Refusing to reply to a direct emotional question — filling the silence instead with a fussy gesture ('straightened the napkin') and weather small talk — uses omission and deflection to let the reader infer concealed grief or guilt.",
        hints: [
          "Did he actually answer the question about the photograph?",
          "In close reading, what a character refuses to name often speaks louder than their literal words.",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen poetic couplet:\n\n> *My ledger keeps each winter debt in ink,*\n> *yet frost erases borderlines by dawn.*\n\nWhich analysis most perceptively evaluates how the shifting imagery constructs conceptual tension?",
        options: [
          "The poet uses rhyme and nature imagery to remind readers that winter mornings are bitterly cold and financially difficult for families.",
          "The extended metaphor of an accounting ledger proves that the speaker dislikes mathematics and prefers walking outdoors at sunrise.",
          "The physical contrast between ink and frost highlights that paper notebooks are easily damaged whenever left outside overnight.",
          "Pitting the permanent “ink” ledger against frost erasing “borderlines” contrasts human grudge-keeping with nature's indifferent effacement.",
        ],
        answerIndex: 3,
        explanation:
          "Top-band evaluation treats the concrete images conceptually: 'ledger', 'debt', and 'ink' evoke rigid human accounting and grievance, whereas 'frost erases borderlines' figures natural time as dissolving human divisions — creating tension between curated resentment and impermanence.",
        hints: [
          "Move past literal weather or damaged notebooks: what human attitude does keeping 'winter debt in ink' symbolise?",
          "Look for the response that links specific micro-quotations to an abstract conceptual clash.",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "close-reading-meaning",
        question:
          "A student notices that five sentences in their Paper 1 draft begin with *“The narrator sees…”*, *“Next, the narrator walks…”*, and *“Then the narrator realises…”*. Which revision strategy most directly addresses this Criterion B weakness?",
        options: [
          "Recast sentence subjects around authorial craft moves (e.g. “By narrowing the sensory focus…”) rather than chronological character actions.",
          "Insert additional adjectives before each verb so the plot summary sounds more vivid and academic.",
          "Replace all references to “the narrator” with the real author's surname to sound more authoritative.",
          "Add longer block quotations after every sentence so the paragraph contains more textual evidence.",
        ],
        answerIndex: 0,
        explanation:
          "Sequential character-led subjects ('Next, the narrator walks…') trap an essay in chronological plot retelling. Making the writer's craft move or formal feature the grammatical subject forces every sentence into analytical evaluation of *how* meaning is constructed.",
        hints: [
          "Recall the Subject-Verb Audit from the Close Reading section.",
          "Never conflate the narrator with the real author, and avoid bloating essays with long block quotes.",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "voice-tone-ambiguity",
        question:
          "Why do IB Literature examiners penalise essays that casually equate a poem's first-person speaker with the real historical poet?",
        options: [
          "Because lyric poems are legally prohibited from containing autobiographical memories or personal emotions.",
          "Because examiners only award marks when students cite biographical diaries alongside the unseen poem.",
          "Because poets frequently construct ironic, fictional, or morally flawed personae whose claims the poem's craft subtly undercuts.",
          "Because first-person pronouns in verse always signify a collective chorus rather than an individual voice.",
        ],
        answerIndex: 2,
        explanation:
          "Collapsing speaker into poet blinds a reader to dramatic irony and self-deception — as in classic dramatic monologues `[Example text — not a set text]` where a speaker boasts of refinement while unwittingly exposing cruelty.",
        hints: [
          "Think of an unreliable or self-justifying speaker in a dramatic monologue.",
          "What analytical layer disappears if you assume the author agrees with everything the speaker asserts?",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen prose snippet:\n\n> *Our landlord generously supplied each tenant with a bucket whenever the ceiling wept — proof, he assured us, of his tireless devotion to modern plumbing.*\n\nWhich tonal label and irony mode are most accurately paired here?",
        options: [
          "Reverent tone paired with dramatic irony.",
          "Sardonic tone paired with verbal irony.",
          "Elegiac tone paired with situational irony.",
          "Melancholic tone paired with tragic pathos.",
        ],
        answerIndex: 1,
        explanation:
          "Praising a neglectful landlord's leaking roof as 'generously supplied' and 'tireless devotion to modern plumbing' says the opposite of what the narrator means (verbal irony) in a biting, mocking register (sardonic tone).",
        hints: [
          "Does the narrator genuinely admire the landlord's 'generosity' and 'modern plumbing'?",
          "Match said-versus-meant irony with a sharp, dryly mocking tonal adjective.",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "voice-tone-ambiguity",
        question:
          "In a stage play, a merchant joyfully signs a shipping contract claiming *“Nothing on earth can touch my cargo now”*, unaware that the audience witnessed his clerk secretly selling the vessel's safe-conduct papers two scenes earlier. Which literary device is operating?",
        options: [
          "Verbal irony arising from the merchant's intentional sarcasm.",
          "Pathetic fallacy aligning the sea weather with the clerk's anxiety.",
          "Situational understatement diminishing the value of the cargo.",
          "Dramatic irony created by the gap between audience knowledge and character blindness.",
        ],
        answerIndex: 3,
        explanation:
          "Dramatic irony occurs precisely when the audience holds vital information that a character lacks, charging the merchant's confident boast with impending dread.",
        hints: [
          "Who knows about the clerk's betrayal — the merchant, or the audience?",
          "Identify the irony mode rooted in asymmetric audience knowledge.",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen passage:\n\n> *We buried the dog beneath the plum tree without speeches; my father washed the spade under the tap until the iron shone, then asked whether anyone wanted soup.*\n\nWhich adjective best describes the passage's tonal register?",
        options: [
          "Stoically restrained, channelling grief into quiet domestic routine.",
          "Melodramatically sentimental, insisting loudly on shared family sorrow.",
          "Caustically satirical, ridiculing the father's obsession with gardening tools.",
          "Exuberantly celebratory, transforming loss into comic relief.",
        ],
        answerIndex: 0,
        explanation:
          "The absence of speeches, the focused scrubbing of the spade, and the ordinary offer of soup exemplify stoic restraint — grief is felt intensely precisely because it is understated and displaced into routine.",
        hints: [
          "Notice the bare facts: 'without speeches', washing the spade, offering soup.",
          "Does this voice exaggerate grief or hold it tightly beneath quiet understatement?",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen closing line of a short story:\n\n> *When the ferry pulled clear of the jetty, Elena opened her palm and watched the brass house-key slip beneath the oil-slicked wake.*\n\nWhich concluding IB evaluation best demonstrates **productive ambiguity**?",
        options: [
          "This definitive action proves the author's clear moral message that people must forget the past to find true happiness.",
          "Dropping the key into an “oil-slicked wake” hovers between liberating self-emancipation and an irrevocable, tainted severing from home.",
          "Elena loses her key by accident because the boat moves quickly, which leaves a confusing cliffhanger for a possible sequel.",
          "The brass key is a simple symbol of wealth, demonstrating that Elena rejects materialism in favour of travel.",
        ],
        answerIndex: 1,
        explanation:
          "Productive ambiguity holds competing implications simultaneously: deliberately releasing the key gestures toward freedom, yet the polluted, receding 'oil-slicked wake' complicates any tidy triumph with loss and irreversibility.",
        hints: [
          "Notice both the deliberate opening of her palm AND the troubling texture of 'oil-slicked wake'.",
          "Top-band IB essays resist reductive morals and sustain unresolved tension.",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen memoir fragment:\n\n> *At sixteen I swore I would never inherit my mother's cramped ledger of worries; yet here I sit at forty, checking the stove knobs twice before locking the gate.*\n\nWhat structural and tonal movement drives the sentence?",
        options: [
          "A shift from comic boastfulness to triumphant self-congratulation over youthful wisdom.",
          "A steady clinical tone devoid of temporal contrast or emotional self-awareness.",
          "A self-ironic pivot from youthful defiance to wry, rueful recognition of inherited habit.",
          "An abrupt collapse from reverent nostalgia into bitter accusation against the mother.",
        ],
        answerIndex: 2,
        explanation:
          "The temporal hinge ('At sixteen … yet here I sit at forty') pairs youthful certainty ('swore I would never') against the quiet, self-deprecating confession of checking the stove knobs twice — producing wry self-irony and rueful self-awareness.",
        hints: [
          "Track the pivot word 'yet' and the shift in age from sixteen to forty.",
          "Is the speaker attacking her mother, or wryly recognising her mother's anxious habits inside herself?",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen sentence:\n\n> *Twelve weathered hands hauled the drift-nets before sunrise while the Admiralty debated tariffs in limestone chambers.*\n\nHow do **synecdoche** and **metonymy** operate together across this contrast?",
        options: [
          "Both phrases function as gentle pathetic fallacy projecting maritime weather onto parliamentary buildings.",
          "“Limestone chambers” is synecdoche for sailors' labour, while “weathered hands” is hyperbole exaggerating age.",
          "“Drift-nets” operates as verbal irony mocking fishermen, while “sunrise” acts as comic understatement.",
          "“Weathered hands” uses synecdoche to reduce workers to physical labour, while “the Admiralty” uses metonymy for distant state power.",
        ],
        answerIndex: 3,
        explanation:
          "Synecdoche substitutes a physical part for the whole person (“weathered hands” for fishers, stressing bodily toil), whereas metonymy substitutes an associated institution or office for the officials themselves (“the Admiralty”). A common student trap is lumping all figurative substitutions loosely under pathetic fallacy or hyperbole instead of distinguishing part-for-whole from institutional association.",
        hints: [
          "Notice that “hands” is literally a physical part of a worker's body, whereas “the Admiralty” names an office associated with decision-makers.",
          "Match part-for-whole (synecdoche) and associated-institution-for-people (metonymy) to the contrast in power.",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen two-sentence extract:\n\n> *At seven, amber lantern light pooled across the baker's flour-dusted counter like warm honey. By midnight, pale fluorescent tubes hummed over tiled corridors where nobody spoke above a whisper.*\n\nHow does the **mutating lighting imagery** construct conceptual progression?",
        options: [
          "Shifting from “amber lantern light” to humming “fluorescent tubes” traces a transition from sensory community to sterile institutional alienation.",
          "Contrasting evening and midnight light primarily shows that modern electrical wiring is far more reliable than older oil lamps.",
          "Using “warm honey” alongside “tiled corridors” proves that the narrator prefers quiet clinical spaces over noisy neighbourhood bakeries.",
          "Describing two different rooms merely establishes literal chronological progression without altering emotional register or atmosphere.",
        ],
        answerIndex: 0,
        explanation:
          "Tracking how an image mutates across a passage is a high-leverage Criterion B move: soft, organic “amber” warmth gives way to buzzing, colourless “fluorescent tubes”, enacting an emotional drop from intimate nourishment into clinical isolation. Students often fall into the literal-summary trap of treating lighting changes as mere time-of-day backdrop rather than shifting affective architecture.",
        hints: [
          "Compare the sensory connotations of “amber”, “warm honey”, and “flour-dusted” against “pale fluorescent tubes” and “tiled corridors”.",
          "Ask what emotional and social shift is enacted when warm domestic light mutates into sterile clinical glare.",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen courtroom sentence:\n\n> *Never once did the witness look toward the dock: only at the chalk dust gathered along her own sleeve.*\n\nHow do **grammatical inversion** and the **colon pause** work together analytically?",
        options: [
          "They create lighthearted conversational rhythm that relieves tension inside the formal courtroom scene.",
          "Fronting “Never once” intensifies absolute avoidance, while the colon isolates the minute focus on “chalk dust” to expose guarded distress.",
          "They introduce nested hypotactic reasoning showing the witness carefully calculating a legal alibi step by step.",
          "They act solely as grammatical errors signalling that the witness lacks formal academic schooling.",
        ],
        answerIndex: 1,
        explanation:
          "Inverting standard word order to front the emphatic negative (“Never once did…”) places immediate weight on deliberate evasion, and the colon halts the clause before zooming into the tiny defensive fragment (“only at the chalk dust”). A frequent student trap is confusing terse punctuation pauses with hypotaxis or dismissing non-standard fragments as careless grammar.",
        hints: [
          "Compare the sentence with standard word order (“The witness never once looked toward the dock”). What gains emphasis at the start?",
          "Observe how the colon acts like a camera zoom onto one microscopic detail on her sleeve.",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "close-reading-meaning",
        question:
          "When annotating an unseen Paper 1 passage using the **two-pass strategy**, why should you map the overall arc and central tension in Pass 1 before hunting for diction, syntax, and omissions in Pass 2?",
        options: [
          "Because IB examiners require candidates to submit two separate colour-coded annotation sheets alongside their essay.",
          "Because Pass 1 allows you to write a chronological plot summary before adding decorative device names in Pass 2.",
          "Because figurative language and punctuation pauses only appear in the final third of unseen examination extracts.",
          "Because grasping the passage's conceptual tension first prevents isolated technique-spotting and aligns every craft move with meaning.",
        ],
        answerIndex: 3,
        explanation:
          "Understanding the passage's overarching arc and central tension in Pass 1 gives Pass 2 an interpretive compass, ensuring every syntactic anomaly, semantic field, or silence you highlight serves a coherent argument rather than random feature-spotting. The classic trap is underlining isolated metaphors on line 1 without knowing what conceptual tension the passage builds toward.",
        hints: [
          "Think about what goes wrong when students highlight devices randomly on their very first read-through.",
          "How does knowing the whole passage's tonal turn change which craft choices you prioritise?",
        ],
      },
      {
        id: "1-readers-writers-texts-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen diplomatic memoir line:\n\n> *The envoy's remarks were not entirely devoid of tact, though three delegates quietly folded their briefings before the opening toast.*\n\nHow does the narrator's **litotes** (“not entirely devoid of tact”) shape tone?",
        options: [
          "It expresses warm, sincere gratitude for the envoy's diplomatic fluency during a tense banquet.",
          "It generates comic hyperbole exaggerating how loudly the delegates applauded after the toast.",
          "It deploys dry understatement to damn with faint praise, sharpened by the delegates' silent withdrawal.",
          "It creates tragic dramatic irony because the narrator fails to notice that the delegates folded their notes.",
        ],
        answerIndex: 2,
        explanation:
          "Litotes — affirming a minimal quality by negating its extreme opposite (“not entirely devoid of tact”) — is a signature marker of wry, sardonic, or detached critique; paired with the delegates' silent retreat, it damns the envoy's tactlessness through understated irony. Students often misread litotes as genuine praise or confuse understatement with exaggeration (hyperbole).",
        hints: [
          "Ask whether saying someone's speech was “not entirely devoid of tact” sounds like genuine admiration or faint, biting praise.",
          "Pair the double-negative phrasing with the concrete physical detail of delegates folding their briefings early.",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 2: Voice, Irony, Ambiguity & Reader Response
  // Spread: 0×4, 1×3, 2×4, 3×4
  // ===========================================================================
  {
    id: "1-readers-writers-texts-m2",
    title: "MCQ Paper 2: Voice, Irony, Ambiguity & Reader Response",
    level: "SL",
    questions: [
      {
        id: "1-readers-writers-texts-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "voice-tone-ambiguity",
        question:
          "A notoriously paranoid archivist spends decades installing fireproof steel vaults to protect a single fragile manuscript, only for a short-circuit in the vault's own alarm wiring to incinerate the manuscript overnight. Which mode of irony is illustrated?",
        options: [
          "Verbal irony driven by playful euphemism and dry understatement.",
          "Situational irony in which the protective vault triggers the feared ruin.",
          "Dramatic irony relying on a whispered aside shared with the audience.",
          "Comic satire ridiculing historical archives as clumsy and outdated.",
        ],
        answerIndex: 1,
        explanation:
          "Situational irony occurs when an outcome sharply inverts expectation — here, the exact apparatus engineered to prevent fire causes the fire itself.",
        hints: [
          "Compare the archivist's intended purpose for the steel vault with its actual outcome.",
          "Is this a mismatch between said/meant, audience/character knowledge, or expected/actual outcome?",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen poetic stanza:\n\n> *They named the bridge for generals who stayed*\n> *three counties safely east of rising smoke;*\n> *the stonemasons whose knuckles split in frost*\n> *left only thumbprints hardened in the arch.*\n\nHow does the speaker's tone operate across these four lines?",
        options: [
          "Through glowing patriotic celebration of civic monuments and military leadership.",
          "Through neutral historical reporting that avoids any implied moral judgement.",
          "Through lighthearted playful humour poking fun at architectural fashion.",
          "Through quiet, indignant contrast juxtaposing unearned official glory with erased physical labour.",
        ],
        answerIndex: 3,
        explanation:
          "The incisive qualifier 'three counties safely east' quietly punctures official heroism, while shifting focus to the masons' 'split' knuckles and anonymous 'thumbprints' creates an indignant, incisive critique of how monuments erase labour.",
        hints: [
          "Look at the ironic placement of 'safely east of rising smoke' right after 'generals'.",
          "Whose enduring physical trace actually holds the arch together?",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "voice-tone-ambiguity",
        question:
          "What distinguishes the **implied author** from the **first-person narrator** in a literary work?",
        options: [
          "The implied author represents the text's overarching artistic design and value patterns, whereas the narrator is the constructed voice telling the story.",
          "The implied author is a secondary character inside the plot, whereas the narrator always stands outside the fictional world.",
          "The implied author refers exclusively to published interviews by the writer, whereas the narrator refers only to dialogue.",
          "The implied author exists solely in poetry collections, whereas narrators appear strictly in nineteenth-century novels.",
        ],
        answerIndex: 0,
        explanation:
          "The implied author is inferred from the entire work's structural ironies, juxtapositions, and patterns of critique, which can sharply diverge from the self-serving perspective of a constructed first-person narrator.",
        hints: [
          "Think of a biased narrator whose own unintentional slips make the reader see a deeper critique.",
          "Who orchestrates those structural clues behind the narrator's back?",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen passage:\n\n> *At the ribbon-cutting, the mayor praised our 'resilient waterfront community' with booming warmth. Behind the bunting, salt-stains climbed the schoolhouse wall like a slow tide nobody had budgeted to repaint.*\n\nHow does the tonal shift between the two sentences shape reader response?",
        options: [
          "It reinforces civic optimism by showing how coastal weather gives the schoolhouse authentic charm.",
          "It shifts from technical environmental reporting to warm nostalgia for seaside childhoods.",
          "It pivots from inflated political rhetoric to dry, disillusioned observation, exposing civic neglect beneath public ceremony.",
          "It signals that the narrator admires the mayor's energy despite minor decorative flaws.",
        ],
        answerIndex: 2,
        explanation:
          "Placing the mayor's rehearsed buzzword ('resilient waterfront community') in quotation marks and immediately moving 'Behind the bunting' to creeping 'salt-stains' and unbudgeted decay shifts the register from hollow ceremony to sharp, understated critique.",
        hints: [
          "Notice the spatial pivot 'Behind the bunting' and the quotation marks around 'resilient waterfront community'.",
          "What does 'nobody had budgeted to repaint' imply about the mayor's praise?",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen dramatic speech:\n\n> *Of course I burned his shipyard plans — purely to spare him the humiliation of bankruptcy, you understand. A brother must sometimes be ruthless to be kind.*\n\nHow does the playwright engineer an ironic gap between the speaker's framing and the audience's judgement?",
        options: [
          "By using plain factual reporting so the audience immediately accepts the speaker's selfless devotion.",
          "By employing lyrical nature metaphors that soften the destruction of the plans into poetic necessity.",
          "By breaking the fourth wall to instruct the audience directly not to trust any character on stage.",
          "By embedding conversational softeners (“Of course”, “you understand”) and an aphoristic cliché to expose anxious self-justification masking sabotage.",
        ],
        answerIndex: 3,
        explanation:
          "Defensive hedges ('Of course', 'purely', 'you understand') paired with a hollow maxim ('ruthless to be kind') alert the audience that the speaker is rehearsing a moral alibi to disguise sibling rivalry or sabotage.",
        hints: [
          "Notice how insistently the speaker seeks approval with 'Of course' and 'you understand'.",
          "Why does reaching for a tidy proverb ('ruthless to be kind') sound suspicious rather than genuinely compassionate?",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "voice-tone-ambiguity",
        question:
          "Which analytical phrasing best preserves **productive ambiguity** in a Band 5 IB commentary?",
        options: [
          "“The final image hovers between tender reconciliation and uneasy surrender, resisting easy ethical closure.”",
          "“The final image clearly proves beyond any doubt that the protagonist has forgiven her family completely.”",
          "“Because the ending is unclear, the writer failed to communicate a coherent thematic message to readers.”",
          "“Readers can invent any ending they personally prefer, since textual details no longer matter on the final page.”",
        ],
        answerIndex: 0,
        explanation:
          "Articulating two evidence-backed tensions ('hovers between … and …, resisting easy ethical closure') showcases Band 5 interpretive subtlety without collapsing into dogmatic certainty, blaming the writer for complexity, or abandoning textual evidence.",
        hints: [
          "Look for language that holds two contrasting possibilities in dynamic balance.",
          "Reject statements that force a single certainty, treat ambiguity as a flaw, or discard textual proof.",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen stanza:\n\n> *Here lies the orchard where my cousins raced,*\n> *now paved in orderly, metered bays;*\n> *I pay two coins to park above the roots*\n> *and check my watch beneath a sodium lamp.*\n\nWhich tonal combination most precisely captures the speaker's voice?",
        options: [
          "Furious and polemical, demanding immediate political revolt against urban planners.",
          "Quietly elegiac yet unsentimental, mourning lost childhood through mundane modern detail.",
          "Cheerfully pragmatic, celebrating the convenience of well-organised city parking.",
          "Playfully surreal, mocking the speaker's own exaggerated nostalgia for orchards.",
        ],
        answerIndex: 1,
        explanation:
          "The epitaph echo ('Here lies') lends quiet elegiac grief, yet plain details ('pay two coins', 'check my watch', 'sodium lamp') keep the tone restrained and unsentimental — capturing alienation through ordinary routine.",
        hints: [
          "Notice the gravestone echo in 'Here lies' contrasted with mundane details like 'pay two coins' and 'check my watch'.",
          "Is the speaker shouting polemically, or grieving quietly beneath everyday modern compliance?",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q08",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Define",
        guideRef: "reader-response-choices",
        question:
          "In Wolfgang Iser's reader-response theory, what function do **textual gaps** (*Leerstellen*) perform in a literary work?",
        options: [
          "They represent accidental editing errors that obscure the author's intended storyline.",
          "They act as decorative page breaks separating chapters in printed novels.",
          "They operate as deliberate silences and indeterminacies that invite readers to co-construct meaning actively.",
          "They provide explicit footnotes telling readers exactly which moral judgement to adopt.",
        ],
        answerIndex: 2,
        explanation:
          "For Wolfgang Iser, textual gaps are purposeful omissions, ellipses, and unspoken motives embedded in a text's design; by leaving space between explicit cues, they compel the reader's imagination to bridge connections and co-create meaning.",
        hints: [
          "Think of how Hemingway's omitted subtext `[Example text — not a set text]` makes the reader work actively.",
          "Are Iser's gaps accidents, or structural invitations for active reader participation?",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "reader-response-choices",
        question:
          "How does an **implied reader** differ from a **resisting reader**?",
        options: [
          "An implied reader ignores literary devices, whereas a resisting reader counts metaphors and similes.",
          "An implied reader reads translated works only, whereas a resisting reader reads original English works.",
          "An implied reader dislikes the main character, whereas a resisting reader always admires the narrator.",
          "An implied reader aligns with the text's invited sympathies and assumptions, whereas a resisting reader interrogates its silences and framing.",
        ],
        answerIndex: 3,
        explanation:
          "The implied reader is the audience posture inscribed within the text's own assumptions and sympathies; a resisting reader reads against the grain, questioning whose voices, labour, or realities the text marginalises.",
        hints: [
          "Recall 'reading with the grain' versus 'reading against the grain'.",
          "Which stance questions the text's unspoken ideological assumptions?",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen diary entry:\n\n> *At last the estate runs smoothly: my wife oversees the linen inventory without troubling me, and the kitchen staff keep their voices below the stairwell so my correspondence proceeds undisturbed.*\n\nWhat would a **resisting reader** most sharply foreground in analysing this passage?",
        options: [
          "How the narrator's calm celebration of “undisturbed” order depends on silencing domestic and working-class labour.",
          "How efficiently the household linen inventory has been organised to save time for letter-writing.",
          "How warmly the narrator expresses gratitude for his wife's equal intellectual partnership.",
          "How accurately the diary preserves architectural details about nineteenth-century stairwells.",
        ],
        answerIndex: 0,
        explanation:
          "Reading against the narrator's complacent framing, a resisting reader interrogates phrases like 'without troubling me' and 'keep their voices below the stairwell', exposing how patriarchal and class privilege presents enforced invisibility as domestic harmony.",
        hints: [
          "Notice whose comfort defines 'smoothly' — and whose voices must remain 'below the stairwell'.",
          "A resisting reading interrogates the power hierarchy normalised by the narrator.",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "reader-response-choices",
        question:
          "A student argues: *“Reader-response theory means every interpretation is equally right, so my claim that the lonely lighthouse-keeper is secretly an alien needs no quotation.”* Why does this violate IB Criterion A?",
        options: [
          "Because IB Literature permits only one official interpretation published in each textbook.",
          "Because reader-response theory applies exclusively to dramatic scripts rather than prose fiction.",
          "Because valid interpretive plurality remains strictly bounded by concrete textual cues and whole-passage evidence.",
          "Because Criterion A awards marks only for historical biography rather than interpretive claims.",
        ],
        answerIndex: 2,
        explanation:
          "While reader-response theory recognises that readers bring varied horizons to textual gaps, IB Criterion A demands *textually substantiated* interpretations: claims must account for concrete wording and patterns rather than inventing off-page fantasies.",
        hints: [
          "Recall the difference between 'plurality of plausible readings' and 'anything-goes relativism'.",
          "What anchors every valid IB reading at the bottom of the Reader-Response diagram?",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "reader-response-choices",
        question:
          "Which phrasing best avoids treating all readers as an identical monolith in an IB analytical paragraph?",
        options: [
          "“Every reader immediately cries at this line because grief affects all humans identically.”",
          "“The stark juxtaposition positions an attentive reader to question the speaker's claim of innocence.”",
          "“This metaphor obviously makes the audience angry and forces everyone to hate the father.”",
          "“All people reading this stanza will feel proud of the protagonist's heroic sacrifice.”",
        ],
        answerIndex: 1,
        explanation:
          "Using framing verbs like 'positions', 'invites', or 'unsettles' — qualified by 'an attentive reader' — acknowledges reader agency and the text's rhetorical pull without claiming every human reacts identically.",
        hints: [
          "Watch out for universalising claims like 'Every reader', 'All people', or 'forces everyone'.",
          "Look for nuanced craft phrasing showing how the text *positions* or *invites* interpretation.",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen scene:\n\n> *She placed two train tickets on the dresser, brushed the lint from his coat sleeve, and paused beside the door until the kettle began to whistle. Neither of them reached to turn it off.*\n\nWhich textual gap most powerfully invites active reader co-construction?",
        options: [
          "The exact monetary fare and booking receipt for the two train tickets left on the dresser.",
          "The colour, weave, and tailoring details of the winter coat hanging quietly beside the door.",
          "The mechanical design and metal handle of the whistling kettle steaming on the kitchen stove.",
          "The unspoken tension between tender intimacy and paralysed silence over whether either will leave.",
        ],
        answerIndex: 3,
        explanation:
          "Iser's most generative textual gaps lie in unspoken psychological stakes: pairing 'two train tickets' and the intimate gesture of brushing lint with neither person acting as the kettle whistles invites readers to sense unresolved grief, departure, or impasse.",
        hints: [
          "Distinguish irrelevant off-page trivia (ticket price, kettle brand) from psychologically loaded silence.",
          "Why does letting the kettle whistle unanswered intensify the pause at the door?",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "reader-response-choices",
        question:
          "How can an essay incorporate a **counter-reading** so that it strengthens rather than weakens its own thesis?",
        options: [
          "By acknowledging how surface details invite an initial reading before demonstrating how deeper textual patterns complicate or subvert it.",
          "By stating two contradictory conclusions in the final paragraph and declaring that neither claim can be proven.",
          "By devoting half the essay to criticising hypothetical readers who disagree without quoting any textual evidence.",
          "By abandoning the essay's opening argument mid-way through to adopt an unrelated topic.",
        ],
        answerIndex: 0,
        explanation:
          "Concessive synthesis ('While surface cues initially invite…, closer attention to syntax and omission complicates…') demonstrates Band 5 critical maturity by testing alternative readings against the whole text.",
        hints: [
          "Think of how a strong hinge like 'While an implied reading might view… closer inspection reveals…' works.",
          "A counter-reading should sharpen your argument, not collapse into self-contradiction.",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen closing couplet:\n\n> *We kept our grandfathers' maps under glass,*\n> *tracing borders no river agreed to obey.*\n\nHow do two plausible interpretive lenses — **postcolonial/political** and **ecocritical** — productively intersect on these lines?",
        options: [
          "Both lenses agree that antique maps should be stored in museum frames to prevent water damage.",
          "The two lenses contradict each other completely, so an IB candidate must discard one entirely.",
          "Together they reveal how inherited cartographic lines impose artificial geopolitical authority that living ecological landscapes persistently subvert.",
          "Neither lens applies because the couplet focuses purely on private family nostalgia without spatial imagery.",
        ],
        answerIndex: 2,
        explanation:
          "A political/postcolonial lens illuminates 'grandfathers' maps' and 'borders' as inherited imperial/territorial imposition, while an ecocritical lens illuminates the personified 'river' refusing to 'obey' — together revealing nature's quiet subversion of artificial human boundaries.",
        hints: [
          "Connect 'grandfathers' maps' and 'borders' to human political authority, and 'no river agreed to obey' to natural agency.",
          "Notice how both lenses reinforce one sharp, evidence-anchored insight rather than cancelling each other out.",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "voice-tone-ambiguity",
        question:
          "Which scenario illustrates genuine **situational irony** rather than a merely unfortunate coincidence?",
        options: [
          "Two commuters forget their umbrellas on the same morning and get soaked waiting for a delayed tram.",
          "A celebrated maze designer loses her way at dusk inside the hedge labyrinth she proudly constructed as foolproof.",
          "A traveller drops her train ticket into a puddle just moments before the station bell rings for departure.",
          "Two cousins who live in different coastal towns happen to buy matching wool scarves during the same week.",
        ],
        answerIndex: 1,
        explanation:
          "Situational irony requires a pointed structural reversal between intention or expertise and outcome — here, the designer's own “foolproof” maze traps its creator. A classic IB exam mistake is calling any bad luck or sad coincidence (like rain without an umbrella or dropping a ticket) “ironic” when no expectations are structurally inverted.",
        hints: [
          "Remember that irony requires a sharp structural inversion of expectation, not merely bad luck.",
          "Check which scenario turns a character's own proud skill or design directly back against them.",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen elegiac prose line:\n\n> *After thirty years of mending everyone else's broken clocks, my uncle left behind a workshop full of steady pendulums and a calendar still open to April.*\n\nWhy would calling the quiet ironic contrast here “sarcasm” be inaccurate?",
        options: [
          "Because verbal irony can occur only inside comic stage plays and never inside prose memoirs.",
          "Because the sentence contains zero contrast between the uncle's lifelong craft and his sudden mortality.",
          "Because sarcasm requires a character to address the audience directly through theatrical asides.",
          "Because sarcasm is a sharp, mocking register, whereas this understated ironic tension conveys tender, tragic pathos.",
        ],
        answerIndex: 3,
        explanation:
          "As the guide notes, sarcasm is only a biting, mocking subset of verbal irony; irony can equally be quiet, elegiac, or tragic — here contrasting clocks that keep ticking with a life halted in “April” to evoke grief rather than ridicule. A common trap is equating all irony with mocking sarcasm, flattening nuanced emotional registers.",
        hints: [
          "Compare the emotional register of mocking sarcasm with the hushed mood of “steady pendulums” and an open calendar.",
          "Recall how the guide distinguishes sarcasm as one sharp subset within broader literary irony.",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "reader-response-choices",
        question:
          "In reader-response theory (pioneered by thinkers like Wolfgang Iser and **Louise Rosenblatt**), what happens during the **reading transaction** when a later detail in a passage clashes with a reader's initial assumption?",
        options: [
          "The active reader revises earlier hypotheses in light of new textual cues, co-constructing a more nuanced interpretation.",
          "The reader discards the contradicting detail so that their original first-paragraph thesis stays simple and tidy.",
          "The clash proves that the author lost control of the narrative structure and created an accidental plot hole.",
          "The reader relies purely on the historical author's private letters to decide which single sentence should be deleted.",
        ],
        answerIndex: 0,
        explanation:
          "Rosenblatt and Iser conceive reading as a dynamic event or transaction: readers build expectations from determinate cues and continually revise them when subsequent details destabilise initial impressions. Students fall into a rigid-thesis trap when they ignore clashing evidence to protect a simplistic first impression.",
        hints: [
          "Think of reading as an unfolding transaction rather than absorbing a static traffic sign.",
          "How should a perceptive IB reader respond when line 28 complicates what line 3 seemed to imply?",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "reader-response-choices",
        question:
          "A student reads an extract about a polite diplomat praising a border wall and writes: *“This clearly shows the diplomat loves stone architecture, though I ignore the final line about confiscated passports because it disrupts my point.”* Which two criteria of the **Three-Point Evidence Test** does this reading directly fail?",
        options: [
          "Word-count compliance and formal academic citation formatting across external bibliographies.",
          "Biographical accuracy and chronological ordering of nineteenth-century historical treaties.",
          "Textual Anchoring (ignoring contradicting lines) and Nuance & Counter-Evidence (forcing a rigid one-sided thesis).",
          "Dramatic pacing and theatrical staging awareness required exclusively for classical tragedy.",
        ],
        answerIndex: 2,
        explanation:
          "The Three-Point Evidence Test demands Textual Anchoring across the entire extract, Nuance & Counter-Evidence (engaging details that complicate an initial thesis), and Interpretive Yield. Deliberately ignoring “confiscated passports” to preserve a literal claim fails both anchoring and counter-evidence — a classic trap of cherry-picking quotes.",
        hints: [
          "Recall the three rows of the Evidence Test table: Textual Anchoring, Nuance & Counter-Evidence, and Interpretive Yield.",
          "Notice what the student admits to ignoring in the final line of the extract.",
        ],
      },
      {
        id: "1-readers-writers-texts-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen colonial-era journal fragment:\n\n> *Our railway timetable runs with admirable civility; only four porters collapsed during the August heatwave, none of whom delayed the afternoon mail.* \n\nHow does the text *itself* deliberately train an attentive reader to become a **resisting reader**?",
        options: [
          "By adding an explicit footnote at the bottom instructing readers to condemn railway engineers.",
          "By embedding a chilling subordinate detail (“only four porters collapsed”) inside bureaucratic pride, provoking ethical recoil against the speaker's framing.",
          "By avoiding all specific nouns or numbers so readers must invent their own moral objections from scratch.",
          "By shifting suddenly into third-person omniscient narration to lecture the narrator directly on compassion.",
        ],
        answerIndex: 1,
        explanation:
          "Skilled writers frequently design texts that cultivate resistance from within: minimizing human suffering with “only” and subordinating collapsed workers to the punctuality of “afternoon mail” plants stark moral friction right inside the speaker's sentence. A frequent misconception is assuming resisting readings oppose the author's design rather than recognising when the implied author intentionally arms us against the narrator.",
        hints: [
          "Look at the chilling minimiser “only” and the speaker's priority in “none of whom delayed the afternoon mail”.",
          "Ask how the writer plants evidence inside the narrator's own boast that turns an attentive reader against him.",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 3: Learner Portfolio Craft & Integrated AoE 1 Synthesis
  // Spread: 0×3, 1×4, 2×4, 3×4
  // ===========================================================================
  {
    id: "1-readers-writers-texts-m3",
    title: "MCQ Paper 3: Learner Portfolio Craft & Integrated AoE 1 Synthesis",
    level: "SL",
    questions: [
      {
        id: "1-readers-writers-texts-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "State",
        guideRef: "learner-portfolio-craft",
        question:
          "Under the IB Diploma English A: Literature syllabus (First Assessment 2021), what is the official status and core purpose of the **Learner Portfolio**?",
        options: [
          "An optional revision booklet submitted directly to IB examiners for 10% of the final diploma grade.",
          "A locked exam dossier brought into the closed-book Paper 2 examination room for quotation reference.",
          "A mandatory, ungraded ongoing workspace used across DP1–DP2 to track extracts, concepts, Global Issues, and cross-text links.",
          "A published anthology of creative poems required only from Higher Level candidates.",
        ],
        answerIndex: 2,
        explanation:
          "The Learner Portfolio is mandatory for both SL and HL candidates (though not externally graded by the IBO); it underpins extract selection for the IO, line-of-inquiry formation for the HL Essay, and comparative preparation for closed-book Paper 2.",
        hints: [
          "Check two facts: is it mandatory, and is it externally graded?",
          "Remember that Paper 2 is strictly closed book — no portfolio may enter the exam hall.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "learner-portfolio-craft",
        question:
          "When curating candidate extracts inside your Learner Portfolio for the **Individual Oral (IA)**, what is the strict maximum length allowed per extract and the mandatory language pairing?",
        options: [
          "Maximum 40 lines per extract; 1 work originally written in English paired with 1 work in translation.",
          "Maximum 80 lines per extract; any 2 works originally written in English from different centuries.",
          "Maximum 20 lines per extract; 2 works in translation drawn from the same literary genre.",
          "Maximum 60 lines per extract; 1 studied literary work paired with 1 unseen non-literary advertisement.",
        ],
        answerIndex: 0,
        explanation:
          "In IB English A: Literature (unlike Language & Literature, which pairs a literary work with a non-literary text), the Individual Oral pairs 1 original English literary work + 1 literary work in translation, with clean unmarked extracts of no more than 40 lines each.",
        hints: [
          "Be careful not to confuse English A: Literature with English A: Language & Literature (non-literary texts belong to Lang & Lit!).",
          "Recall the exact line cap: ≤40 lines per extract.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "learner-portfolio-craft",
        question:
          "An SL Literature student has studied 9 works (W1–W9). They choose W1 (English play) and W4 (translated novel) for their Individual Oral. Which Paper 2 preparation plan strictly obeys the **IB Non-Overlap Work Rule**?",
        options: [
          "Preparing W1, W4, and W6 so they can reuse their strongest IO analysis on Paper 2.",
          "Preparing W1 and W7 because only translated works are barred from repeating across assessments.",
          "Preparing W4 and W8 because Paper 2 allows one work to overlap with the Individual Oral.",
          "Preparing W2, W5, and W8, ensuring zero works overlap with W1 or W4 from the Individual Oral.",
        ],
        answerIndex: 3,
        explanation:
          "The IB Non-Overlap Work Rule strictly forbids reusing ANY work from the Individual Oral (whether English or translated) in Paper 2. Reserving W2, W5, and W8 leaves zero overlap and provides prompt flexibility.",
        hints: [
          "Neither W1 nor W4 may appear in Paper 2.",
          "Check which option excludes both W1 and W4 completely.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "learner-portfolio-craft",
        question:
          "An HL English A: Literature student studies the minimum **10 works**. After locking 2 works for their Individual Oral and 1 distinct work for their HL Essay, how many studied works remain legally eligible for Paper 2 — and how many minimum distinct works are committed across all three components?",
        options: [
          "8 works remain eligible; at least 4 distinct works are committed across IO, HL Essay, and Paper 2.",
          "7 works remain eligible; at least 5 distinct works are committed across IO, HL Essay, and Paper 2.",
          "6 works remain eligible; at least 6 distinct works are committed across IO, HL Essay, and Paper 2.",
          "10 works remain eligible; works may be freely recycled across Paper 2 and the HL Essay.",
        ],
        answerIndex: 1,
        explanation:
          "At HL, 2 IO works + 1 HL Essay work = 3 locked works, leaving 10 − 3 = 7 eligible works for Paper 2. Adding the 2 works written on in Paper 2 commits at least 2 + 1 + 2 = 5 completely distinct works.",
        hints: [
          "Subtract the locked works (2 for IO + 1 for HL Essay) from 10.",
          "Then sum the works used in IO (2), HL Essay (1), and Paper 2 (2) with zero overlap.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "learner-portfolio-craft",
        question:
          "When selecting a ≤40-line extract from a studied novel for your Learner Portfolio IO Vault, which criterion matters **most** for earning Band 5 in Criterion B?",
        options: [
          "Picking a chapter opening that summarises the whole plot so you need not refer to other chapters.",
          "Picking the single most violent or melodramatic plot twist regardless of how sparsely it is written.",
          "Picking a stylistically dense moment rich in imagery, syntax, tonal shift, or subtext that illuminates the Global Issue.",
          "Picking a 39-line passage composed entirely of rapid one-word greetings to fill the maximum line count.",
        ],
        answerIndex: 2,
        explanation:
          "Criterion B evaluates authorial craft. A dense 30–40 line passage packed with imagery, syntactic tension, voice shifts, or structural contrast gives you far richer analytical leverage than pure plot exposition.",
        hints: [
          "Ask yourself: will this extract give me 4+ sharp craft moves to evaluate, or force me to retell events?",
          "Criterion B rewards analysis of authorial choices, not plot drama alone.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "learner-portfolio-craft",
        question:
          "Besides the two unmarked ≤40-line extracts, what is the maximum written aid an IB Literature candidate may bring into the **Individual Oral** recording?",
        options: [
          "A fully scripted 1,500-word speech read aloud to maintain formal Criterion D register.",
          "The complete annotated editions of both studied books with colour-coded sticky tabs.",
          "A three-page thematic essay outline accompanied by full bibliographic footnotes.",
          "A concise outline containing a maximum of 10 bullet points without dense scripted paragraphs.",
        ],
        answerIndex: 3,
        explanation:
          "IB regulations permit ONLY clean, unmarked copies of the two ≤40-line extracts plus a maximum 10-bullet-point outline (concise cues rather than memorised full prose paragraphs).",
        hints: [
          "Recall the exact bullet-point cap for the Individual Oral outline.",
          "Annotated books and full scripted speeches are strictly forbidden in the IO recording.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "learner-portfolio-craft",
        question:
          "Which statement accurately describes the **HL Essay** requirements in IB English A: Literature (First Assessment 2021)?",
        options: [
          "A 2,000–2,500 word comparative essay analysing two studied works from different literary forms.",
          "A 1,200–1,500 word formal literary inquiry examining one studied work not used in the IO or Paper 2.",
          "An unseen 90-minute timed commentary on one prose passage worth 35% of the HL diploma grade.",
          "A 1,200–1,500 word reflection comparing one translated novel with one non-literary film poster.",
        ],
        answerIndex: 1,
        explanation:
          "The HL Essay (20% of the HL grade, 20 marks) is a formal 1,200–1,500 word literary inquiry on ONE studied work (original English or translated) that strictly does not overlap with the IO or Paper 2.",
        hints: [
          "Check three facts: word count (1,200–1,500), number of works (ONE), and non-overlap rule.",
          "Remember that non-literary texts like film posters belong to Language & Literature, not Literature.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "learner-portfolio-craft",
        question:
          "An HL student uses their Learner Portfolio to draft an HL Essay proposal. Which entry shows the sharpest transformation from a raw portfolio note into a Band 5 **line of inquiry**?",
        options: [
          "“How does fragmented domestic syntax represent the fragility of cultural memory across the narrator's shifting accounts?”",
          "“What are three main plot events that show memory is an important theme in the novel?”",
          "“Write a biographical summary explaining how the author's childhood influenced every chapter of the book.”",
          "“Compare how two novels from different centuries portray family arguments about inheritance.”",
        ],
        answerIndex: 0,
        explanation:
          "A Band 5 HL Essay line of inquiry examines ONE studied work through an arguable literary question linking concrete authorial craft ('fragmented domestic syntax') to a central IB concept ('Representation' / 'Culture'). Comparing two works violates the one-work rule, while listing plot events or author biography misses literary analysis.",
        hints: [
          "Check the HL Essay rules: ONE work only, focused on authorial choices and conceptual inquiry (never plot summary or biography).",
          "Look for an open-ended 'How does [craft choice] shape [conceptual stake]?' question.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "learner-portfolio-craft",
        question:
          "Why is logging **8–10 ultra-short micro-quotations (3–8 words)** plus structural turning points for each work in your Learner Portfolio superior to memorising long passages for Paper 2?",
        options: [
          "Because Paper 2 examiners deduct marks whenever a candidate quotes more than three words from memory.",
          "Because Paper 2 allows candidates to consult short flashcards during the first fifteen minutes of planning.",
          "Because structural turning points eliminate the need to refer to language or style in comparative essays.",
          "Because Paper 2 is closed book, and crisp micro-quotations embed naturally into comparative craft analysis without risking misquoted long blocks.",
        ],
        answerIndex: 3,
        explanation:
          "Paper 2 is strictly closed book. Compact 3–8 word micro-quotations are far easier to recall accurately under exam pressure and weave seamlessly into integrated analytical sentences alongside structural and formal comparisons.",
        hints: [
          "Think about exam conditions for Paper 2: are texts or flashcards allowed in the room?",
          "Consider both memory accuracy and seamless quotation embedding.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen mini-extract:\n\n> *After the treaty, the border posts were painted white overnight. By noon, children were already using the wet railings to chalk hopscotch squares across the customs line.*\n\nWhich integrated AoE 1 reading best synthesises authorial choice and conceptual implication?",
        options: [
          "The writer describes a colourful sunny afternoon to demonstrate that newly divided border towns are peaceful playgrounds for local families.",
          "Contrasting freshly painted “white” border posts with chalked “hopscotch squares” pits solemn state division against irreverent everyday life.",
          "The symbol of drying white paint warns readers that newly signed diplomatic treaties inevitably crumble before the end of the very next afternoon.",
          "The passage generates tragic dramatic irony because the children mistakenly believe the customs line belongs to their neighbourhood schoolyard.",
        ],
        answerIndex: 1,
        explanation:
          "The swift juxtaposition between official overnight boundary-marking ('painted white') and children casually repurposing the still-wet line for 'hopscotch squares' sets rigid geopolitical division against spontaneous everyday life.",
        hints: [
          "Look at the stark contrast between the freshly painted state border posts and the chalked hopscotch squares.",
          "Check which choice links concrete micro-quotations to an insightful conceptual contrast without over-claiming.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen poem excerpt:\n\n> *I keep your winter coat behind the stair —*\n> *not out of grief, of course; the wool is sound,*\n> *and good grey cloth is hard enough to find*\n> *since the old mill shut down beside the weir.*\n\nHow do voice, syntax, and omission work together to expose emotional subtext?",
        options: [
          "The speaker's candid economic argument proves that sentimentality plays zero role in keeping the coat.",
          "The celebratory lyric tone praises local textile craftsmanship and industrial progress beside the river.",
          "The defensive parenthetical denial (“not out of grief, of course”) and brisk pivot to thrift betray the very longing the speaker tries to disavow.",
          "The dramatic irony arises because the coat was secretly destroyed before the speaker returned home.",
        ],
        answerIndex: 2,
        explanation:
          "Interrupting the confession with an unsolicited dash-bracketed protest ('not out of grief, of course') and immediately pivoting to practical thrift ('the wool is sound') dramatises psychological repression: the speaker protests too much, making the unspoken grief palpable.",
        hints: [
          "Why does the speaker feel compelled to say 'not out of grief, of course' when nobody asked?",
          "Look at how the dashes interrupt the line and pivot toward practical excuses.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen prose snippet:\n\n> *In the family portrait, Uncle Tomas occupies the velvet armchair while his sister stands half-cropped at the mahogany frame's edge, smiling faithfully into the lens.*\n\nHow does combining **close reading** with a **resisting-reader lens** unlock the richest interpretation?",
        options: [
          "Close reading tracks the spatial hierarchy (“velvet armchair” vs “half-cropped”), while a resisting lens interrogates the quietly normalised domestic deference behind “smiling faithfully”.",
          "Close reading counts the furniture materials, while a resisting lens invents a secret criminal rivalry between Tomas and the photographer.",
          "Close reading accepts the sister's smile as proof of uncomplicated joy, while a resisting lens rejects all visual imagery as unreliable.",
          "Both approaches conclude that nineteenth-century camera lenses were too narrow to photograph two seated relatives properly.",
        ],
        answerIndex: 0,
        explanation:
          "Synergising textual craft (spatial framing: central velvet seat vs marginalised half-cropped edge) with a resisting-reader lens (questioning the gendered expectation encoded in 'smiling faithfully') yields sharp, evidence-grounded Band 5 insight.",
        hints: [
          "Look closely at the spatial framing ('velvet armchair' vs 'half-cropped') AND the adverb 'faithfully'.",
          "Remember that resisting readings stay strictly anchored in textual details, never off-page inventions.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "learner-portfolio-craft",
        question:
          "Under the current IB English A: Literature rules (minimums revised for exams from May 2026), what are the exact minimum **works in translation** required at SL versus HL?",
        options: [
          "SL requires at least 1 work in translation; HL requires at least 2 works in translation.",
          "SL requires at least 3 works in translation; HL requires at least 5 works in translation.",
          "SL requires at least 4 works in translation; HL requires at least 6 works in translation.",
          "SL requires at least 2 works in translation; HL requires at least 3 works in translation.",
        ],
        answerIndex: 3,
        explanation:
          "Current Literature syllabus minimums (revised for exams from May 2026) mandate at least 2 works in translation at SL (out of 7+ total works) and at least 3 works in translation at HL (out of 10+ total works).",
        hints: [
          "Recall the syllabus work table: SL total ≥ 7 (≥3 English, ≥? translated); HL total ≥ 10 (≥4 English, ≥? translated).",
          "Both SL and HL mandate substantial global representation through works in translation.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "close-reading-meaning",
        question:
          "Which draft thesis statement on an unseen passage about an ageing watchmaker most effectively unites **authorial choice**, **mechanism**, and **conceptual tension** for Band 5 Criteria A–C?",
        options: [
          "This passage describes an old watchmaker who repairs clocks in a quiet shop and feels nostalgic about his youth.",
          "Through clinical horological diction and fractured pauses, the writer casts the watchmaker's precision as both a refuge from grief and a subtle cage against time's passage.",
          "The author uses metaphor, alliteration, syntax, and tone throughout the text to create strong imagery and engage the reader emotionally.",
          "Ultimately, the writer teaches readers a valuable lesson that older craftspeople deserve far greater respect from modern society.",
        ],
        answerIndex: 1,
        explanation:
          "A Band 5 conceptual thesis specifies concrete authorial craft ('clinical horological diction and fractured pauses'), attributes analytical agency ('casts'), and articulates a nuanced conceptual tension ('both a refuge from grief and a subtle cage') rather than plot summary, device-listing, or moralising.",
        hints: [
          "Check for all three Band 5 ingredients: specific craft choices, active analytical verb, and productive tension.",
          "Eliminate pure plot summary, raw technique lists, and reductive moral lessons.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "reader-response-choices",
        question:
          "Why does AoE 1 (*Readers, Writers & Texts*) explicitly position meaning as a **triangular interaction** rather than a one-way transmission from author to reader?",
        options: [
          "Because authors rarely revise their drafts carefully, forcing readers to repair grammatical mistakes themselves.",
          "Because literary texts contain no stable linguistic features until a critic chooses an ideological theory.",
          "Because authorial craft encodes cues, masks, and gaps inside the text that diverse readers actively interpret within concrete evidence boundaries.",
          "Because IB Literature assesses creative autobiographical reflections rather than close analysis of literary form.",
        ],
        answerIndex: 2,
        explanation:
          "AoE 1 frames meaning dynamically: writers craft determinate language, tonal masks, and textual gaps; texts hold those structured patterns; and readers actively co-construct nuanced, evidence-bounded interpretations across shifting horizons.",
        hints: [
          "Balance all three vertices of the triangle: Writer (craft), Text (cues & gaps), and Reader (active, evidence-bounded interpretation).",
          "Avoid extremes that dismiss either authorial craft or reader agency.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "learner-portfolio-craft",
        question:
          "A school department drafts four candidate **SL** reading lists of 7 works each. Knowing that SL requires at least 2 works in translation, at least 3 works originally in English, and 2 free-choice works, which proposed list violates the **minimum original English** requirement?",
        options: [
          "5 works in translation + 2 works originally in English (total 7 works).",
          "2 works in translation + 5 works originally in English (total 7 works).",
          "3 works in translation + 4 works originally in English (total 7 works).",
          "4 works in translation + 3 works originally in English (total 7 works).",
        ],
        answerIndex: 0,
        explanation:
          "Every valid SL reading list must include **at least 3 works originally written in English** alongside at least 2 works in translation (with the remaining 2 free-choice works assignable to either category). Assigning 5 translated + only 2 English works falls one short of the 3-English floor. A frequent trap is assuming that exceeding the 2-translated minimum compensates for dropping below 3 original English works.",
        hints: [
          "Check each list against BOTH minimums simultaneously: translated ≥ 2 AND original English ≥ 3.",
          "Remember the 2 free-choice works can top up either side, as long as neither minimum floor is breached.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "learner-portfolio-craft",
        question:
          "Under the May 2026 IB English A: Literature Paper 2 rubric, what is the exact mark allocation — and which dedicated criterion do your Learner Portfolio cross-text contrast tables directly target?",
        options: [
          "30 marks across four criteria (A10, B10, C5, D5), targeting a combined Criterion B analysis and comparison mark.",
          "20 marks across four criteria (A5, B5, C5, D5), targeting single-text close reading without comparative evaluation.",
          "25 marks across five equal 5-mark criteria (A, B1, B2, C, D), with cross-text tables directly elevating Criterion B2 (Comparative Analysis).",
          "40 marks across four 10-mark criteria (A10, B10, C10, D10), matching the exact marking scale of the Individual Oral.",
        ],
        answerIndex: 2,
        explanation:
          "For May 2026 assessment, Paper 2 is marked out of 25 marks across five 5-mark criteria: A (Knowledge, Understanding & Interpretation), B1 (Analysis & Evaluation), B2 (Comparative Analysis), C (Focus & Organisation), and D (Language). A widespread student trap is quoting the outdated 30-mark total or confusing Paper 2 with the 40-mark Individual Oral.",
        hints: [
          "Count all five criteria under the May 2026 Paper 2 rubric: A, B1, B2, C, and D.",
          "Each of the five criteria is worth 5 marks — and notice B2 is dedicated specifically to Comparative Analysis.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "learner-portfolio-craft",
        question:
          "What are the official **IB Individual Oral (IA)** mark total, SL vs HL syllabus weightings, and recommended pacing across the 10-minute prepared talk?",
        options: [
          "25 marks total; worth 25% at SL and 35% at HL; split 7 minutes on the English work and 3 minutes on the translated work.",
          "20 marks total; worth 20% at SL and 30% at HL; split equally across three studied works in 10 minutes.",
          "30 marks total; worth 35% at SL and 25% at HL; 15 minutes of uninterrupted prepared talk with no teacher Q&A.",
          "40 marks total; worth 30% at SL and 20% at HL; balanced roughly 4.5 minutes per work within the 10-minute talk plus 5 minutes of teacher Q&A.",
        ],
        answerIndex: 3,
        explanation:
          "The Individual Oral is marked out of 40 (worth 30% of the final grade at SL and 20% at HL) and lasts 15 minutes total: a 10-minute prepared talk balanced evenly (~4.5 minutes each across your English work and translated work, plus brief framing) followed by 5 minutes of teacher Q&A. Students often misremember Paper 2 weightings (SL 35% / HL 25%) as IO weightings or spend lopsided time on one work.",
        hints: [
          "Distinguish IO weightings (SL 30% / HL 20%) from Paper 2 weightings (SL 35% / HL 25%).",
          "Think about how a 10-minute prepared talk should divide time between two equally weighted works.",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "learner-portfolio-craft",
        question:
          "An HL candidate drafts a 1,760-word **HL Essay** whose sharpest evaluative synthesis on their studied play sits between words 1,540 and 1,760. Why does this create a severe assessment risk?",
        options: [
          "Because HL Essays under 2,000 words are automatically downgraded for insufficient comparative breadth.",
          "Because the HL Essay window is strictly 1,200–1,500 words, and IB examiners stop reading and crediting material past word 1,500.",
          "Because examiners penalise essays over 1,500 words only in Criterion D while still awarding full Criterion A and B credit to the conclusion.",
          "Because an HL Essay must leave 300 words strictly reserved for a plot summary appendix at the end of the file.",
        ],
        answerIndex: 1,
        explanation:
          "The HL Essay (20 marks: A5/B5/C5/D5; 20% of HL grade) has a hard upper ceiling of 1,500 words; examiners stop reading and crediting anything beyond 1,500 words, meaning a conclusion positioned past word 1,500 effectively vanishes from marking. A common trap is assuming excess length only triggers a small language deduction rather than forfeiting the entire ending.",
        hints: [
          "Recall the exact word window for the HL Essay and what examiners do once they hit the upper cap.",
          "If your strongest synthesis sits past word 1,500, will the examiner credit it?",
        ],
      },
      {
        id: "1-readers-writers-texts-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "learner-portfolio-craft",
        question:
          "When building a **Cross-Text Matrix** and writing **Conceptual Friction Notes** inside your Learner Portfolio, why is pairing two works that offer *productive contrast* stronger than pairing two near-identical plots?",
        options: [
          "Because divergent forms, tones, or endings reveal how distinct authorial choices reshape a shared concept, deepening Paper 2 comparative evaluation.",
          "Because Paper 2 strictly forbids candidates from mentioning any thematic similarities between the two chosen works.",
          "Because comparing near-identical plots automatically violates the IB Non-Overlap Work Rule across assessments.",
          "Because contrasting works require zero micro-quotations or formal analysis under closed-book exam conditions.",
        ],
        answerIndex: 0,
        explanation:
          "Pairing works with genuine formal, tonal, or ideological friction — for example, a stark domestic drama beside an ironic lyric novel — unlocks illuminating comparison and contrast of *how* differing craft choices handle a shared concept. A common student trap is chasing superficial plot twins (“both protagonists leave home”), which reduces Paper 2 comparison to repetitive listing.",
        hints: [
          "Think about what generates sharp Criterion B2 (Comparative Analysis) analysis: repeating the same point twice, or exposing meaningful differences in craft?",
          "Eliminate claims that forbid similarities entirely or remove the need for closed-book micro-evidence.",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 4: Authorial Craft, Syntax, Diction & Structural Tension
  // Spread: 0×5, 1×5, 2×5, 3×5
  // ===========================================================================
  {
    id: "1-readers-writers-texts-m4",
    title: "MCQ Paper 4: Authorial Craft, Syntax, Diction & Structural Tension",
    level: "SL",
    questions: [
      {
        id: "1-readers-writers-texts-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen sentence:\n\n> *He snapped the violin case shut with two metallic clicks, sealing the silence inside velvet.*\n\nWhich student sentence exemplifies **Tier 2 technique-spotting** (capped around Band 2–3) rather than plot summary or Band 5 evaluation?",
        options: [
          "He closes his violin case quickly with two metal latches and leaves the quiet instrument inside its velvet lining.",
          "Pairing the harsh acoustic “metallic clicks” with “sealing the silence” recasts packing away music as an act of deliberate emotional burial.",
          "The writer uses onomatopoeia in “clicks” and sibilance in “sealing the silence” to create vivid sound imagery for the reader.",
          "Closing the velvet case functions as a symbolic hinge separating artistic vocation from quiet, self-imposed renunciation.",
        ],
        answerIndex: 2,
        explanation:
          "Naming devices (“onomatopoeia”, “sibilance”) and attaching a generic effect cliché (“create vivid sound imagery for the reader”) without explaining *how* those sounds generate conceptual meaning is textbook Tier 2 technique-spotting. Students frequently mistake terminology density for Band 5 analysis, whereas Tier 3 always links craft to psychological or thematic effect.",
        hints: [
          "Recall the Three-Tier Ladder: Tier 1 retells plot, Tier 2 names a device + generic cliché, Tier 3 links Choice → Mechanism → Conceptual Effect.",
          "Look for the sentence that labels sound devices accurately yet stops at a vague phrase like “vivid sound imagery”.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen prose snippet:\n\n> *Inside the central bank's marble nave, borrowers whispered their figures like confessions before the brass grille.*\n\nHow does the **liturgical semantic field** (“nave”, “confessions”, “grille”) function analytically?",
        options: [
          "It transfers sacred church vocabulary onto finance, casting debt and capital as an intimidating secular religion demanding humble submission.",
          "It proves literally that the municipal bank was renovated inside a decommissioned medieval cathedral during the nineteenth century.",
          "It creates cheerful comic relief suggesting that borrowers enjoy chatting informally with friendly bank clerks.",
          "It weakens realism by mixing unrelated architectural nouns that confuse the spatial layout of the building.",
        ],
        answerIndex: 0,
        explanation:
          "Weaving religious vocabulary (“marble nave”, “confessions”, “grille”) into a banking scene elevates financial authority into quasi-sacred power, portraying borrowers as penitents seeking absolution. A common student trap is reading semantic fields literally (“the building used to be a church”) instead of evaluating the conceptual framing they impose.",
        hints: [
          "Notice what institution words like “nave”, “confessions”, and “grille” evoke.",
          "Ask what power relationship is implied when ordinary borrowers must “whisper” financial numbers like penitents.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen maritime passage:\n\n> *For three hours the crew braced against salt spray, reefing soaked canvas while the compass needle spun wildly beneath the flickering deck lamp. Then the wind died. Dead calm.*\n\nWhat stylistic effect is created by the closing **syntactic fragment** (“Dead calm.”)?",
        options: [
          "It signals accidental haste by the narrator, undermining the descriptive authority of the opening sentence.",
          "It extends the swirling hypotactic rhythm of the storm so the reader feels the gale continuing unabated.",
          "It conveys cheerful relief confirming that the voyage has safely reached its destination harbour.",
          "It abruptly truncates syntax after a sprawling clause, enacting eerie stillness and ominous suspense.",
        ],
        answerIndex: 3,
        explanation:
          "Placing a two-word verbless fragment (“Dead calm.”) immediately after a long, turbulent sentence mirrors the sudden collapse of motion; the adjective “Dead” also injects ominous stillness rather than pure relief. Students often overlook short fragments or assume they simply convey safety without examining their rhythmic contrast and dark connotation.",
        hints: [
          "Compare the length and momentum of the first sentence with the two-word final fragment.",
          "Pay attention to the connotation of the adjective “Dead” paired with sudden silence at sea.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen verse line:\n\n> *Across the frost-rimmed observatory dome, constellations ticked like distant pinholes in black tin.*\n\nWhich student sentence best avoids a clunky **“dropped” quotation** while practising seamless IB micro-quotation embedding?",
        options: [
          "The sky feels cold and artificial. “Constellations ticked like distant pinholes in black tin.” This shows the speaker feels alienated.",
          "Reducing starlight to “pinholes in black tin” strips the cosmos of romantic majesty, recasting the night sky as a stark, mechanical enclosure.",
          "The poet includes a long simile, “Across the frost-rimmed observatory dome, constellations ticked like distant pinholes in black tin”, to describe winter.",
          "In this poem, the speaker looks through an observatory dome on a cold night and compares the bright stars to tiny holes punched in metal.",
        ],
        answerIndex: 1,
        explanation:
          "Integrating a tight four-word phrase (“pinholes in black tin”) grammatically inside an analytical clause — driven by the active craft verb “Reducing” — avoids standalone dropped sentences, “This shows” filler, bloated full-line quotes, and quotation-free paraphrase. A classic exam trap is dropping a full quoted sentence between two weak claims.",
        hints: [
          "Look for 1–6 quoted words woven directly into the grammar of an evaluative sentence with zero “This shows” filler.",
          "Eliminate standalone quoted sentences, full-line copy-paste quotes, and paraphrase without quotation marks.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen hospital corridor extract:\n\n> *The registrar reviewed the charts in crisp Latinate phrases — ‘bilateral oedema’, ‘prognostic plateau’ — while outside the curtain, my aunt peeled a tangerine in one unbroken spiral.*\n\nHow does the **contrast in register and texture** shape meaning?",
        options: [
          "It pits sterile clinical detachment against intimate, sensory domestic care, exposing the gulf between institutional diagnosis and lived affection.",
          "It confirms that the aunt cannot understand medical terminology and therefore feels bored waiting beside the curtain.",
          "It demonstrates that formal Latinate vocabulary always carries deeper emotional truth than everyday sensory imagery.",
          "It establishes harmonious collaboration between modern hospital medicine and traditional family nutrition.",
        ],
        answerIndex: 0,
        explanation:
          "Juxtaposing Latinate clinical jargon (“bilateral oedema”, “prognostic plateau”) with the fragile, fragrant domestic gesture of peeling a tangerine in “one unbroken spiral” creates sharp register friction: institutional medicine abstracts the patient into symptoms while kin hold onto tangible, fragile wholeness. A common trap is reading the contrast as mere misunderstanding or boredom.",
        hints: [
          "Compare the detached sound of “prognostic plateau” with the tactile, tender care of “one unbroken spiral”.",
          "Notice the physical boundary (“outside the curtain”) reinforcing the tonal boundary between clinic and family.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "close-reading-meaning",
        question:
          "A student's Paper 1 draft repeatedly uses the phrases *“emphasises the theme”* and *“makes the reader want to keep reading”*. Which revision principle directly upgrades this Criterion B and D weakness?",
        options: [
          "Replace those verbs with even longer Latinate nouns so the register appears formal without altering the claims.",
          "Repeat the exact phrase *“effectively highlights the author's message”* to ensure consistent vocabulary throughout.",
          "Substitute empty effect fillers with precise analytical verbs (*destabilises, domesticates, sanctifies, fractures*) tied to concrete shifts in meaning.",
          "Remove all references to literary effect and stick strictly to listing accurate grammatical parts of speech.",
        ],
        answerIndex: 2,
        explanation:
          "Generic fillers like “emphasises the theme” or “makes the reader want to keep reading” could be pasted onto any text ever written and earn minimal Criterion B credit. Replacing them with exact craft verbs (*destabilises, domesticates, fractures*) forces you to specify *what* the feature actually does to meaning. A tempting trap is merely swapping one vague cliché for a grander-sounding cliché like “effectively highlights”.",
        hints: [
          "Ask whether “effectively highlights the author's message” is any more specific than “emphasises the theme”.",
          "Recall the guide's strategy of replacing generic effect fillers with precise verbs that capture exact conceptual motion.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen industrial passage:\n\n> *Forty gloved knuckles turned the foundry valves before dawn, moving in greased unison beneath the foreman's whistle.*\n\nWhat conceptual effect does the writer achieve through **synecdoche** (“Forty gloved knuckles”) paired with “greased unison”?",
        options: [
          "It celebrates the graceful athletic coordination of skilled artisans enjoying creative autonomy.",
          "It provides an accurate anatomical count proving that exactly twenty foundry workers signed the morning register.",
          "It introduces humorous exaggeration mocking how clumsily the night shift operated the heavy machinery.",
          "It fragments labourers into interchangeable mechanical parts, portraying industrial discipline as dehumanising erasure of individuality.",
        ],
        answerIndex: 3,
        explanation:
          "Referring to workers solely as “gloved knuckles” (synecdoche) and describing their rhythm as “greased unison” merges human limbs with oiled factory gears, exposing how regimented industry erodes individual personhood. A common student trap is doing literal arithmetic (“forty knuckles means several workers”) or praising “coordination” while missing the dehumanising register of “greased” and “whistle”.",
        hints: [
          "Why does the writer say “gloved knuckles” instead of naming people or faces?",
          "Connect the mechanical connotation of “greased unison” to the dehumanising effect of synecdoche.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen dialogue extract:\n\n> *“The telegram came from Marseille,” she began. “They wrote that the vessel—”*\n> *“Leave it on the hall stand,” her father said, reaching for his overcoat. “The tram won't wait.”*\n\nHow do the **interrupted dash** and **omission** operate dramatically here?",
        options: [
          "They show the daughter forgot how to pronounce the name of the harbour where the ship docked.",
          "Cutting off the sentence before the verdict is spoken dramatises preemptive denial, making dread heavier precisely because it stays unnamed.",
          "They establish warm domestic efficiency demonstrating how punctually the father honours public transport schedules.",
          "They act as dramatic irony because the father already read the Marseille telegram earlier that morning.",
        ],
        answerIndex: 1,
        explanation:
          "Severing the clause mid-breath (“that the vessel—”) and pivoting straight to the “tram” uses syntactic interruption and deliberate silence to enact emotional self-defence: by refusing to hear the words aloud, the father tries to hold catastrophe at bay. A tempting trap is inventing unstated backstory (claiming he already read it) rather than reading the interruption on the page.",
        hints: [
          "Notice the exact moment the father cuts across her sentence: right before the fate of the vessel can be spoken.",
          "Avoid inventing off-page facts; focus on what refusing to let the sentence finish reveals psychologically.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen confession excerpt:\n\n> *Because the auditors had delayed the quarterly ledger, and since my partner — who had always been careless with receipts, though I never wished to complain — was travelling in Vienna, I naturally transferred the reserve fund into my private account until the confusion passed.*\n\nHow does the writer's **hypotactic syntax** shape characterisation?",
        options: [
          "The crisp, stripped-back clauses demonstrate admirable moral transparency and candid accountability.",
          "The repetitive rhyme pattern lends the speaker's confession a lyrical, musical innocence.",
          "The tangled web of subordinate excuses and parenthetical hedges mirrors evasive, obsessive self-justification before the guilty act arrives.",
          "The grammatical simplicity reflects an uneducated narrator struggling to remember basic financial terminology.",
        ],
        answerIndex: 2,
        explanation:
          "Nesting layered subordinate clauses (“Because…”, “since…”, “who…”, “though…”) delays the main verb (“transferred”) until the speaker has erected an elaborate fortress of alibis — classic hypotaxis enacting defensive rationalisation. Students often miss syntax as a psychological mirror, looking only for metaphors when sentence architecture itself exposes guilt.",
        hints: [
          "Notice how late the speaker's actual action (“I naturally transferred…”) appears inside the sentence.",
          "Ask what piling up “Because…”, “since…”, and “though…” reveals about the narrator's psychological posture.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen historical-fiction snippet:\n\n> *On page one of the municipal chronicle, the banquet menu listed roasted pheasant, iced figs, and four vintages of claret; on page two, the parish clerk recorded forty-two ounces of barley meal allotted per family for the winter fortnight.*\n\nHow does **structural juxtaposition** construct socio-political critique without explicit commentary?",
        options: [
          "Placing aristocratic excess directly beside meagre subsistence forces the collision of details to indict inequality far more sharply than an overt lecture.",
          "Listing concrete foods and measurements confirms that the municipal clerk maintained thorough, unbiased archival standards across the city.",
          "Contrasting roasted pheasant with barley meal primarily illustrates regional culinary preferences during winter festivals.",
          "Separating the two lists onto page one and page two demonstrates that both groups enjoyed equal access to seasonal harvests.",
        ],
        answerIndex: 0,
        explanation:
          "Setting opulent luxury (“roasted pheasant, iced figs, four vintages”) immediately opposite desperate rationing (“forty-two ounces of barley meal … for the winter fortnight”) lets structural juxtaposition perform silent indictment: the implied author needs zero moralising adjectives because the collision itself exposes stark class injustice. A frequent trap is reducing stark contrast to neutral “historical realism” or “culinary detail”.",
        hints: [
          "Notice the writer never explicitly writes the word “unfair” — yet how do you instantly judge the disparity?",
          "Look at what collides across the semicolon between page one and page two.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen prose sentence:\n\n> *At the academy, unruly habits were pruned before autumn, regional accents grafted onto Latin cadence, and curious minds kept tidily rootbound within approved primers.*\n\nWhat conceptual tension is generated by the **botanical semantic field** (“pruned”, “grafted”, “rootbound”)?",
        options: [
          "It celebrates an outdoor agricultural curriculum designed to train pupils in sustainable orchard farming.",
          "It contrasts organic growth with rigid institutional trimming, exposing how polite “cultivation” stunts authentic selfhood.",
          "It proves the speaker cherishes disciplined schooling as the surest way to nurture independent creative freedom.",
          "It creates nostalgic pastoral harmony celebrating the beauty of autumn foliage around the schoolyard.",
        ],
        answerIndex: 1,
        explanation:
          "Applying horticultural verbs of severe control (“pruned”, “grafted”, “tidily rootbound”) to students' voices and curiosity exposes institutional education as violent containment masquerading as nurturing cultivation — especially in “rootbound”, which denotes a plant suffocating inside too small a pot. A common student trap is associating nature/plant vocabulary automatically with “pastoral beauty” or “growth” without checking connotations.",
        hints: [
          "Check the connotation of “rootbound”: what happens to a plant whose roots are confined inside a tiny pot?",
          "Ask whether “pruned” and “tidily rootbound” celebrate freedom or expose repressive conformity.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "close-reading-meaning",
        question:
          "A student's draft on an estate auction reads: *“First, the auctioneer raises his ivory mallet. Then, Mrs Lin stares at her late father's desk. Next, a stranger bids twice.”* Which rewrite best applies the **Subject-Verb Audit** to elevate Criterion B?",
        options: [
          "“Initially, the elderly auctioneer briskly raises his polished ivory mallet while Mrs Lin sadly stares at the wooden desk.”",
          "“In this emotional chapter, Mrs Lin watches helplessly as a wealthy stranger places two rapid bids on her father's desk.”",
          "“First, the author raises the auctioneer's mallet; then, the author makes Mrs Lin look sadly at the family furniture.”",
          "“By pacing the rising bids against Mrs Lin's mute stillness, the writer stages dispossession as a crisp commercial ritual that erases family grief.”",
        ],
        answerIndex: 3,
        explanation:
          "The Subject-Verb Audit replaces chronological character-led subjects (“First, the auctioneer… Then, Mrs Lin…”) with authorial craft moves (“By pacing… the writer stages…”), transforming plot narration into evaluative analysis of *how* form produces meaning. A classic trap is merely decorating chronological plot summary with extra adjectives (“briskly”, “polished”, “sadly”).",
        hints: [
          "Check the grammatical subject and main verb of each sentence: does it describe a character acting chronologically, or the writer's craft constructing meaning?",
          "Reject chronological markers like “Initially”, “First”, or decorative adjectives added to bare plot recap.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "voice-tone-ambiguity",
        question:
          "Compare these two original versions of a farewell letter's closing line:\n\n> *Version 1:* *I left the porch lamp burning; perhaps you will return before frost.*\n> *Version 2:* *I left the porch lamp burning — though we both know the bulb will burn out before frost.*\n\nHow does swapping the **semicolon** for an **em-dash** plus concessive pivot alter voice and pacing?",
        options: [
          "Version 1 holds balanced, fragile hope across the semicolon, whereas Version 2's em-dash fractures composure into stark, self-aware resignation.",
          "Version 1 conveys bitter sarcasm toward the addressee, whereas Version 2 conveys optimistic confidence in imminent reunion.",
          "Both versions maintain an identical clinical tone because punctuation marks never influence emotional cadence in prose.",
          "Version 2 uses the em-dash strictly to speed up action into comic banter between two reconciled relatives.",
        ],
        answerIndex: 0,
        explanation:
          "A semicolon balances two linked clauses on roughly equal footing (gesturing toward quiet, tentative hope), whereas an em-dash slices sharply into the sentence, dramatising an abrupt self-correction where the speaker admits painful reality (“burn out before frost”). A common trap is ignoring punctuation choices as merely grammatical mechanics rather than tonal craft.",
        hints: [
          "Notice the tonal contrast between “perhaps you will return” after the semicolon and “though we both know…” after the abrupt em-dash.",
          "Read both aloud mentally to feel how the dash interrupts and undercuts the initial gesture.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen poetic opening:\n\n> *Not the brass bell rung at curfew,*\n> *not the stone spire split by lightning,*\n> *not the harbour beacon guttering in sleet —*\n> *only the salt-stained ledger outlasted the flood.*\n\nHow do **anaphora** and **rising parallel clauses** shape the passage's tone?",
        options: [
          "They establish a breezy, self-mocking tone mocking small coastal towns for building weak towers.",
          "They create a flat administrative checklist devoid of rhythmic build-up or emotional weight.",
          "They build urgent, foreboding rhetorical momentum that sweeps aside grand civic monuments to isolate bureaucratic survival.",
          "They produce soothing domestic understatement comforting readers after a brief autumn shower.",
        ],
        answerIndex: 2,
        explanation:
          "Repeating “Not the…” across escalating civic landmarks (“brass bell”, “stone spire”, “harbour beacon”) deploys anaphora and rising cadence — classic markers of urgent, intense, or foreboding tone — before the dash drops onto one stark irony: only a “salt-stained ledger” survived. Students often label any repetition merely “for emphasis” instead of explaining how rising negations build suspense toward the climactic line.",
        hints: [
          "Track the repeated negative opener “Not the…” building across three monumental images before the dash.",
          "What unexpected, mundane object lands at the climax after three grand civic structures fail?",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen vignette:\n\n> *At dusk, the baker turned the wooden sign to CLOSED, wiped the marble slab twice, and placed one uncut loaf beside the alley step before bolting the shutters.*\n\nWhich pairing accurately distinguishes a **determinate textual cue** from an **indeterminate textual gap** (*Leerstelle*)?",
        options: [
          "Determinate cue: the baker's secret lifelong regret; Indeterminate gap: wiping the marble slab twice.",
          "Determinate cue: the exact street address of the bakery; Indeterminate gap: turning the wooden sign to CLOSED.",
          "Determinate cue: the political cause of the town's recession; Indeterminate gap: bolting the wooden shutters.",
          "Determinate cue: placing one uncut loaf beside the alley step; Indeterminate gap: *for whom* the loaf is left and what quiet solidarity motivates the gesture.",
        ],
        answerIndex: 3,
        explanation:
          "In Wolfgang Iser's framework, determinate cues are the concrete details anchored explicitly on the page (“placed one uncut loaf beside the alley step”), while indeterminate gaps are the deliberate silences readers must bridge (*for whom* it is left, whether it reflects quiet charity, poverty, or hidden kinship). A frequent student trap is inverting the two — treating inferred motives as literal page facts.",
        hints: [
          "Ask: what is literally written in ink on the page (determinate cue), versus what is deliberately left unspoken (indeterminate gap)?",
          "Eliminate off-page inventions that aren't even hinted at in the text (like an unmentioned street address).",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen bereavement fragment:\n\n> *His boots still sit by the back door. Mud dries on the heels. Nobody moves them.*\n\nA student worries: *“I cannot score well in Criterion B here because there are no metaphors or similes to analyse.”* Why is this assumption flawed?",
        options: [
          "Because IB Criterion B ignores language completely when a passage lacks figurative imagery, grading only plot comprehension.",
          "Because stark plainness itself is a deliberate craft choice: stripped-back parataxis, present-tense stasis, and silent physical residue convey paralysed grief.",
          "Because “Mud dries on the heels” is actually an elaborate extended conceit comparing footwear to imperial decline.",
          "Because candidates are expected to invent figurative comparisons that the author forgot to include in minimalist prose.",
        ],
        answerIndex: 1,
        explanation:
          "Minimalist plainness operates as potent authorial craft: three clipped paratactic sentences in frozen present tense (“sit”, “dries”, “moves”) enact how household time halts around loss, while the untouched boots become an unsaid monument of absence. One of the biggest Paper 1 traps is panicking over plain passages and hunting desperately for non-existent metaphors instead of analysing syntax, tense, concrete detail, and silence.",
        hints: [
          "Look closely at sentence length (parataxis), verb tense (“still sit”, “dries”, “moves”), and what nobody dares to do.",
          "Recall the guide's reminder that omission, silence, and plain syntax can be just as stylistically rich as ornate metaphors.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen lyric quatrain:\n\n> *At twenty, the canal gleamed like a silver thread*\n> *stitching our harbour straight to foreign suns;*\n> *now winter silt clogs up the lock-gate's throat,*\n> *a rusted hinge that neither shuts nor yields.*\n\nHow does the **mutating figurative imagery** across the stanza trace conceptual change?",
        options: [
          "It moves from maritime adventure to scientific engineering, praising how modern lock-gates regulate seasonal floodwaters.",
          "It demonstrates inconsistent figurative writing in which the speaker accidentally switches from sewing metaphors to metal hardware.",
          "It relies on comic exaggeration to mock young sailors who overestimate the width of urban canals.",
          "It degrades the canal from connective “silver thread” into a choked “rusted hinge”, enacting the collapse of youthful horizon into stagnant impasse.",
        ],
        answerIndex: 3,
        explanation:
          "Tracking the image mutation exposes the poem's conceptual spine: early lustrous, connective imagery (“silver thread stitching … to foreign suns”) decays into suffocating, corroded stasis (“clogs up the lock-gate's throat”, “rusted hinge that neither shuts nor yields”), dramatising disillusionment and trapped liminality. Students frequently misread deliberate imagery shifts as “inconsistent metaphors” rather than intentional thematic evolution.",
        hints: [
          "Compare the lustrous, expansive metaphor in lines 1–2 with the choked, corroded metaphor in lines 3–4.",
          "Look at the final paradox “neither shuts nor yields” — what psychological state does that stagnant hinge enact?",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen family-dispute scene:\n\n> *Between them on the baize cloth, the brass chess clock ticked off my brother's silence in neat, impartial seconds while Mother rearranged three untouched saucers.*\n\nWhich analytical claim best unites **embedded micro-quotation**, **mechanism**, and **conceptual effect**?",
        options: [
          "Personifying the clock as measuring silence in “impartial seconds” turns domestic tension into a timed contest, contrasted against the mother's anxious ritual over “untouched saucers”.",
          "The writer includes a detailed description of a brass chess clock and three porcelain saucers so the reader can vividly picture the furniture in the living room.",
          "Because “the brass chess clock ticked off my brother's silence”, this clearly teaches the moral lesson that competitive board games ruin peaceful family evenings.",
          "The brother refuses to speak while playing chess with his sister, and their mother moves some tea saucers around the table nervously.",
        ],
        answerIndex: 0,
        explanation:
          "Seamlessly embedding “impartial seconds” and “untouched saucers” shows *how* mechanical measurement collides with wordless domestic appeasement, reframing family estrangement as a chilly tactical standoff. Students commonly slip into decorative-imagery clichés (“vividly picture”), flat plot summary, or reductive moralising (“board games ruin family evenings”).",
        hints: [
          "Apply the C-M-E Engine: Choice + Micro-Quote → Mechanism → Conceptual Effect.",
          "Eliminate pure plot summary, generic “vividly picture” phrasing, and simplistic moral lessons.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen station vignette:\n\n> *On Platform 4, he folded the return half of the railway ticket into a tiny crane and slid it behind the timetable glass before boarding the north-bound express.*\n\nWhich inference passes the **Textual Anchoring** test rather than sliding into unsupported off-page invention?",
        options: [
          "He folds a paper crane because he spent seven years studying origami in Kyoto after escaping an arranged marriage.",
          "Repurposing the “return half” into a delicate folded ornament left behind glass hints at deliberate, wistful relinquishment of any planned return.",
          "The timetable glass symbolises his secret employment as a railway inspector testing whether commuters read train schedules accurately.",
          "Boarding the north-bound express proves beyond doubt that he intends to confront a corrupt relative living in the northern mountains.",
        ],
        answerIndex: 1,
        explanation:
          "Textual Anchoring allows perceptive inference strictly bounded by concrete cues on the page: discarding the “return half” not by tearing it in anger, but by folding it carefully into a fragile “crane” tucked behind glass, suggests quiet, almost ceremonial departure without return. Inventing Kyoto backstories, secret jobs, or northern vendettas fails the Evidence Test by fabricating off-page plot.",
        hints: [
          "Look closely at WHICH half of the ticket he folds and leaves behind: the “return half”.",
          "Reject any interpretation that invents cities, careers, or relatives never hinted at in the sentence.",
        ],
      },
      {
        id: "1-readers-writers-texts-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "close-reading-meaning",
        question:
          "Read this candidate's draft analytical paragraph:\n\n> *The writer uses an anatomical semantic field in “arteries of soot” and “collapsed lung of the boiler room”. This effective metaphor makes the reader feel the factory is bleak and oppressive, highlighting the harsh realities of industrial life.*\n\nUsing the **C-M-E Engine**, what exact missing element prevents this paragraph from reaching Band 5 Criterion B?",
        options: [
          "The candidate failed to drop three full block sentences from the passage to verify thorough literal familiarity with the scene.",
          "The candidate omitted historical biographical dates explaining which industrial mill town the author visited during childhood.",
          "The candidate skipped the **Mechanism**, jumping from device label to broad mood without showing how failing organs reframe industrial life.",
          "The candidate forgot to close the paragraph with a direct moral lesson urging modern readers to reform hazardous factory conditions.",
        ],
        answerIndex: 2,
        explanation:
          "The draft identifies the Choice (“anatomical semantic field”) and gestures toward a broad Effect (“bleak and oppressive”), yet completely bypasses the **Mechanism** — *how* mapping “arteries” and a “collapsed lung” onto soot-choked machinery blurs the boundary between industrial decay and workers' own failing bodies. Stopping at Choice + vague Effect is the classic Band 3 ceiling in Paper 1.",
        hints: [
          "Check all three links of Choice → Mechanism → Effect in the draft paragraph.",
          "Did the candidate ever explain *how* mapping human organs (“arteries”, “collapsed lung”) onto factory structures actually produces meaning?",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 5: Narrative Masks, Tone Arcs, Irony & Critical Lenses
  // Spread: 0×5, 1×5, 2×5, 3×5
  // ===========================================================================
  {
    id: "1-readers-writers-texts-m5",
    title: "MCQ Paper 5: Narrative Masks, Tone Arcs, Irony & Critical Lenses",
    level: "SL",
    questions: [
      {
        id: "1-readers-writers-texts-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "voice-tone-ambiguity",
        question:
          "In a dramatic monologue modelled on Victorian personae (such as Robert Browning's monologues `[Example text — not a set text]`), an art collector boasts about locking his rival's sketchbooks in a damp cellar “to protect public taste”. How should an IB candidate assign responsibility across the three voice layers?",
        options: [
          "Attribute the boasting directly to the historical poet's private jealousy, treating the monologue as autobiographical confession.",
          "Attribute the possessive arrogance to the constructed **speaker**, and the exposing structural ironies to the **implied author's** design.",
          "Attribute the cellar detail to an accidental narrator error while treating the implied author as a minor fictional character.",
          "Treat real author, implied author, and poetic speaker as interchangeable labels describing the same artistic voice.",
        ],
        answerIndex: 1,
        explanation:
          "Separating Real Author ≠ Implied Author ≠ Speaker lets you critique the speaker's petty envy (“protect public taste”) while crediting the implied author's craft for planting the incriminating “damp cellar” detail. The classic student trap is conflating a fictional persona's moral blind spots with the real historical writer's beliefs.",
        hints: [
          "Recall the three nested voice frames: Real Author (outside text), Implied Author (artistic design), and Speaker/Persona (inside voice).",
          "Who holds the arrogant alibi, and who plants the “damp cellar” detail that undermines it?",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen dusk stanza:\n\n> *Along the quiet quay where timber boats once moored,*\n> *only wet ropes knock softly on the pilings now,*\n> *repeating names the winter tide has worn away.*\n\nWhich tonal adjective from the IB Grief & Memory family most precisely captures this voice?",
        options: [
          "Caustic, slicing through civic vanity with sharp satirical mockery.",
          "Feverish, accelerating breathlessly toward sudden apocalyptic dread.",
          "Conciliatory, apologising defensively to soothe an offended listener.",
          "Plangent and elegiac, mourning vanished presence through soft cadences and sensory absence.",
        ],
        answerIndex: 3,
        explanation:
          "Soft auditory cadence (“knock softly”), empty mooring posts, and erased names define an elegiac, plangent register — quiet, resonant mourning for what has passed. Students often fall back on flat labels like “sad” or misapply aggressive critique adjectives (“caustic”) where the voice is tender and grieving.",
        hints: [
          "Check the tonal family markers: soft cadences, sensory absences, and understated recollection.",
          "Eliminate adjectives linked to biting mockery, frantic alarm, or defensive apology.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "voice-tone-ambiguity",
        question:
          "A narrator's voice relies heavily on **parenthetical qualifiers**, **abrupt topic pivots**, **euphemism**, and **shifting pronouns** (*“one naturally assumes…”*). Which tonal family do these stylistic markers most strongly signal?",
        options: [
          "Self-Protection (*defensive, evasive, conciliatory, brisk, self-mocking*).",
          "Awe & Intensity (*reverent, impassioned, urgent, feverish, foreboding*).",
          "Pastoral Celebration (*jubilant, lyrical, exuberant, triumphant*).",
          "Comic Slapstick (*farcical, boisterous, playful, absurd*).",
        ],
        answerIndex: 0,
        explanation:
          "Parenthetical hedges, euphemisms, sudden deflections, and pronoun shifts from “I” to impersonal “one” are classic stylistic markers of a **Self-Protection** register (*defensive, evasive, conciliatory*). Students often misread polished euphemism and impersonal pronouns as neutral objectivity rather than guarded emotional armour.",
        hints: [
          "Ask why a speaker keeps dodging “I”, softening harsh realities with euphemisms, and inserting qualifiers.",
          "Match those hedging moves to one of the four tonal families in the AoE 1 guide.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Define",
        guideRef: "reader-response-choices",
        question:
          "What analytical stance defines the **resisting reader** (a term popularised by Judith Fetterley `[Example text — not a set text]`)?",
        options: [
          "A reader who refuses to quote any line from the passage in order to preserve pure personal intuition.",
          "A reader who accepts every narrator's moral framing uncritically as the author's intended truth.",
          "A reader who consciously reads against the grain of a text's invited sympathies to interrogate silences, privilege, and blind spots.",
          "A reader who rejects literary fiction entirely in favour of historical textbooks and statistical archives.",
        ],
        answerIndex: 2,
        explanation:
          "Reading “against the grain” means noticing how a text solicits sympathy or normalises hierarchy and deliberately questioning whose labour, voice, or suffering is marginalised — while staying strictly anchored in textual evidence. A frequent trap is mistaking a resisting reader for an ungrounded reader who ignores the text.",
        hints: [
          "Recall the exact contrast between reading *with* the grain (implied reader) and reading *against* the grain.",
          "Keep in mind that resisting readings still examine concrete wording and silences on the page.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "reader-response-choices",
        question:
          "In IB English A: Literature, how should SL and HL candidates apply **interpretive lenses** (such as feminist, socio-economic, postcolonial, ecocritical, psychological, or formalist) in essays without sounding mechanical?",
        options: [
          "Paste full textbook definitions of three literary theories into the introduction before mentioning the passage.",
          "Declare one theory in every topic sentence so the examiner awards extra bonus marks for dense theoretical jargon.",
          "Avoid asking critical questions about power, gender, or nature altogether unless the prompt names a specific theorist.",
          "Use lenses naturally by asking sharp text-grounded questions — such as who controls space and speech, or whose labour stays invisible.",
        ],
        answerIndex: 3,
        explanation:
          "IB Literature rewards natural, text-driven inquiry rather than name-dropping dense jargon: asking “Who controls speech here?”, “Whose labour is erased?”, or “How does form enforce conformity?” lets interpretive lenses illuminate concrete craft organically. A common student trap is pasting textbook theory definitions into introductions at the expense of close reading.",
        hints: [
          "Recall the guide's advice on using interpretive lenses naturally at both SL and HL.",
          "Compare organic text-centred questions with rigid textbook jargon-dropping.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen observatory extract:\n\n> *At noon we stood in hushed admiration as the moon's bronze rim kissed the sun's corona. Three minutes later, when the sparrows dropped dead-silent into the laurels and the hill wind turned icy, every joke died in our throats and my hands shook against the tripod.*\n\nWhat **tonal arc** structures this two-sentence passage?",
        options: [
          "A shift from caustic political satire to buoyant comedic relief.",
          "A pivot from reverent awe to chilled, foreboding vulnerability.",
          "A flat, clinical tone maintaining neutral scientific detachment throughout.",
          "A movement from defensive self-mockery to nostalgic childhood warmth.",
        ],
        answerIndex: 1,
        explanation:
          "Mapping a tonal arc unlocks conceptual progression: “hushed admiration” and “kissed” open in **reverent** awe, before the abrupt temporal hinge (“Three minutes later”) introduces “dead-silent” birds, an “icy” wind, and shaking hands — pivoting into **foreboding** unease. Students often flatten dynamic passages into a single label (“descriptive” or “scary”), missing the exact pivot.",
        hints: [
          "Trace the two distinct emotional registers separated by “Three minutes later”.",
          "Compare “hushed admiration” and “kissed” against “dead-silent”, “icy”, and “hands shook”.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "voice-tone-ambiguity",
        question:
          "In Chapter 4 of a novel, the reader watches Julian secretly pawn his grandmother's violin to cover card debts. In Chapter 5, his sister warmly tells dinner guests, *“Julian is the sole guardian of our family's heirlooms — nothing is safer than what rests in his hands.”* Which literary device charges her praise with dread?",
        options: [
          "Dramatic irony generated because the reader knows of the betrayal while the praising sister remains unaware.",
          "Verbal irony because the sister is sarcastically mocking Julian in front of the dinner guests.",
          "Situational understatement diminishing the sentimental value of the antique instrument.",
          "Pathetic fallacy transferring Julian's concealed anxiety onto the dining room setting.",
        ],
        answerIndex: 0,
        explanation:
          "Because the reader possesses crucial prior knowledge (Julian already pawned the violin) that the earnest sister lacks, her sincere boast (“nothing is safer than what rests in his hands”) vibrates with **dramatic irony** — just as in classical tragedy such as Sophocles's *Oedipus Rex* `[Example text — not a set text]`. A classic trap is confusing sincere blindness (dramatic irony) with intentional mockery (verbal irony).",
        hints: [
          "Ask whether the sister *knows* about the pawnshop and is joking, or speaks sincerely while the reader knows the truth.",
          "Match asymmetric reader-versus-character knowledge to the exact mode of irony.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen chronicle line written during a drought siege:\n\n> *When the outer aqueduct collapsed under artillery fire, the governor assured us it offered an unexpectedly brisk lesson in municipal thrift.*\n\nWhich irony mode and stylistic mechanism are operating in “an unexpectedly brisk lesson in municipal thrift”?",
        options: [
          "Dramatic irony arising because the chronicler fails to realise that the aqueduct actually broke.",
          "Situational irony produced solely by an accidental thunderstorm filling the empty cisterns overnight.",
          "Verbal irony driven by dry understatement and mismatched bureaucratic register, masking crisis as civic virtue.",
          "Reverent hyperbole magnifying the governor's heroic generosity toward besieged citizens.",
        ],
        answerIndex: 2,
        explanation:
          "Recasting the violent destruction of a city's water supply as “an unexpectedly brisk lesson in municipal thrift” deploys **verbal irony** through chilly understatement and mismatched administrative diction — exposing political spin and callousness. Students frequently mislabel sharp register clashes as dramatic irony even when both speaker and audience see the collapse clearly.",
        hints: [
          "Look at the stark gap between what is said (“brisk lesson in municipal thrift”) and the grim reality of a bombed aqueduct.",
          "Check whether the mismatch is between said vs meant (verbal) or hidden knowledge (dramatic).",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "voice-tone-ambiguity",
        question:
          "A celebrated civic poet is commissioned by a ministry to compose a soaring anthem celebrating “unfettered public speech” — only for the ministry's own censors to black out the anthem's final stanza before the unveiling ceremony. Which exact mode of irony is staged?",
        options: [
          "Situational irony, because the institution sponsoring an ode to free expression directly silences the poem itself.",
          "Dramatic irony, because the poet accidentally forgot to hand in the final stanza before printing.",
          "Verbal irony, because the censors wrote humorous marginal notes joking about the rhyme scheme.",
          "Lyric ambiguity, because readers cannot tell whether the poet or the ministry wrote the opening lines.",
        ],
        answerIndex: 0,
        explanation:
          "When an outcome sharply inverts the premise or purpose of an undertaking — censoring an anthem commissioned specifically to glorify free speech — the result is classic **situational irony**. Students sometimes call every political contradiction “verbal irony”, forgetting that verbal irony lives in an utterance's said-vs-meant gap whereas situational irony lives in an inverted outcome.",
        hints: [
          "Compare the stated purpose of commissioning the anthem (“unfettered public speech”) with the actual outcome (redacting its ending).",
          "Match expected outcome vs stark reversal to the correct irony mode.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen novel opening:\n\n> *I should warn you at once: whenever I retell that summer, I sand down the rougher dates and leave out what my brother shouted on the jetty. Still, I promise everything that follows is the absolute truth.*\n\nHow does this **explicitly self-confessing narrator** complicate reader trust?",
        options: [
          "Admitting minor omissions immediately restores total reliability, proving the rest of the narrative is strictly factual.",
          "The confession functions purely as a throwaway joke that has no bearing on how readers weigh subsequent scenes.",
          "Confessing to editing memories proves that the historical author personally disliked writing chronological novels.",
          "The candid admission paradoxically deepens unreliability, alerting readers to interrogate both what is smoothed over (“sand down”) and why the speaker still insists on “absolute truth”.",
        ],
        answerIndex: 3,
        explanation:
          "When a narrator openly admits curating reality (“sand down the rougher dates”) yet immediately demands credence (“absolute truth”), the paradox sharpens rather than dissolves unreliability — training readers to scan every later scene for defensive omissions. A common trap is assuming that a candid confession automatically turns an unreliable narrator into a trustworthy guide.",
        hints: [
          "Notice the contradiction between admitting deliberate omissions (“leave out what my brother shouted”) and promising “absolute truth” in the very next sentence.",
          "Ask whether candour about editing memories makes you relax your guard or read with sharper suspicion.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen ballroom preparation scene:\n\n> *In the tall gilt mirror, Clara turned and sighed with delight at the gown's “effortless grace”, barely noticing the seamstress still kneeling on the floorboards with four brass pins clenched between her lips.*\n\nWhat does a 10-second **Resisting-Reader Check** uncover in this sentence?",
        options: [
          "That Clara possesses admirable aesthetic taste and understands fine dressmaking techniques thoroughly.",
          "That placing the ironic quote “effortless grace” above the silent, kneeling seamstress with pins in her mouth exposes how elite poise erases physical labour.",
          "That the seamstress intentionally ruined the hemline because she harbours a secret grudge against Clara's family.",
          "That historical mirrors were poorly positioned in nineteenth-century dressing rooms for viewing floor-length hems.",
        ],
        answerIndex: 1,
        explanation:
          "Running the Resisting-Reader Check asks whose perspective is excluded and what detail hints at their reality: putting “effortless grace” in ironic tension with a silent worker literally silenced by “four brass pins clenched between her lips” exposes class invisibility without inventing off-page plots. Inventing a secret grudge violates the Textual Evidence Test.",
        hints: [
          "Ask the Resisting-Reader Check questions: who is silent on the margins, and what physical detail reveals their reality?",
          "Contrast Clara's claim of “effortless grace” with the kneeling figure holding pins between her lips.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen domestic vignette:\n\n> *Whenever thunder rolled across the ridge, the retired navigator stood up without speaking and aligned every fork, knife, and salt cellar strictly parallel to the table edge until the storm moved east.*\n\nHow does a **psychological interpretive lens** illuminate this detail naturally?",
        options: [
          "By listing psychiatric textbook chapters in detail without referencing the cutlery or thunderstorm.",
          "By concluding literally that the narrator merely enjoys hosting formal military banquets during wet weather.",
          "By reading the compulsive geometric alignment of cutlery as an unspoken coping ritual that displaces fear of uncontrollable forces into rigid domestic order.",
          "By arguing that the storm represents global maritime trade disputes between rival nineteenth-century empires.",
        ],
        answerIndex: 2,
        explanation:
          "A natural psychological lens tracks concrete behavioural cues (“without speaking”, “strictly parallel”, “until the storm moved east”) to interpret obsessive order as a defence mechanism against chaos or residual trauma. Students often stumble either by pasting clinical jargon unconnected to the text or by forcing an unrelated political allegory onto intimate psychological cues.",
        hints: [
          "Notice the trigger (“Whenever thunder rolled”) and the exact duration (“until the storm moved east”).",
          "What internal need is satisfied by forcing small domestic objects into “strictly parallel” lines?",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen banquet extract:\n\n> *Under the crystal chandeliers, guests toasted the ‘harmony of our shared enterprise’, while beyond the swinging baize door two dishwashers plunged scalded wrists into basins of cold tap water.*\n\nWhich reading best applies a **socio-economic lens** anchored in textual craft?",
        options: [
          "Both rooms demonstrate equal pride in the banquet, proving that commercial hospitality unites every social tier warmly.",
          "The swinging baize door acts purely as an architectural detail explaining how sound travels inside large dining halls.",
          "The crystal chandeliers symbolise clear moral honesty shared freely between company directors and kitchen staff.",
          "The spatial threshold (“beyond the swinging baize door”) and bodily contrast expose how celebratory rhetoric of “shared enterprise” conceals unequal physical pain.",
        ],
        answerIndex: 3,
        explanation:
          "Anchoring a socio-economic lens in craft tracks the dividing boundary (“swinging baize door”), ironic quotation marks (“shared enterprise”), and visceral contrast (“crystal chandeliers” vs “scalded wrists”), revealing the class division concealed behind corporate harmony. A common trap is ignoring the ironic quotation marks and reading “shared enterprise” at face value.",
        hints: [
          "Look at what physically separates the glittering toast from the scalded wrists: “beyond the swinging baize door”.",
          "Ask why “harmony of our shared enterprise” is set inside quotation marks.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "voice-tone-ambiguity",
        question:
          "Why does the IB AoE 1 guide advise pairing a tonal adjective with a **qualifier** — such as *“quietly sardonic”*, *“elegiac yet unsentimental”*, or *“briskly defensive”* — instead of using bare single-word labels?",
        options: [
          "Because qualified pairings capture subtle layered attitudes and restraint without caricaturing a complex literary voice.",
          "Because examiners award exactly one extra mark in Criterion D for every hyphenated compound adjective used.",
          "Because single tonal adjectives like “elegiac” or “sardonic” are grammatically forbidden in formal IB Paper 1 essays.",
          "Because pairing opposite adjectives lets candidates hedge their bets when they are unsure what the passage is about.",
        ],
        answerIndex: 0,
        explanation:
          "Subtle literary voices rarely operate at maximum volume: “elegiac yet unsentimental” distinguishes restrained mourning from tearful melodrama, while “briskly defensive” captures both pace and self-protection. A common student trap is thinking qualifiers are mere hedging or decorative padding rather than instruments of tonal precision.",
        hints: [
          "Compare saying “the tone is sad” or “the tone is angry” with saying “elegiac yet unsentimental” or “quietly sardonic”.",
          "Think about how a qualifier prevents caricaturing an understated voice.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "reader-response-choices",
        question:
          "In the **Three-Point Evidence Test** (Textual Anchoring, Nuance & Counter-Evidence, Interpretive Yield), what specifically distinguishes high **Interpretive Yield** from a weak literal reading?",
        options: [
          "Copying the longest possible quotations from every paragraph so the essay appears heavily researched.",
          "Illuminating latent patterns, silences, and structural tensions that a surface paraphrase would overlook.",
          "Counting the exact number of nouns, verbs, and commas appearing across an unseen prose extract.",
          "Confirming the obvious surface plot without risking any inference about tone, irony, or subtext.",
        ],
        answerIndex: 1,
        explanation:
          "High Interpretive Yield proves an interpretive lens earns its keep: instead of restating the literal storyline, it uncovers patterns, silences, and conceptual frictions hidden beneath the surface. Students often mistake high quotation volume or mechanical word-counting for genuine interpretive yield.",
        hints: [
          "Ask: what does “yield” mean here — does the reading add insight beyond literal surface summary?",
          "Eliminate mechanical counting, raw quote volume, and surface restatement.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen story ending:\n\n> *After his mentor's studio closed, Tomas folded the master's prized cathedral blueprint into a small paper boat, set it gently onto the rain-swollen canal, and watched it clear the bridge before turning uphill.*\n\nWhich analysis best sustains **productive ambiguity** in this closing moment?",
        options: [
          "Folding the blueprint proves conclusively that Tomas bitterly hated his mentor and vandalised the drawing out of petty revenge.",
          "The closing action offers a clear moral proving that young artists must always destroy old traditions to succeed.",
          "Setting the folded blueprint “gently” afloat hovers between playful homage releasing a legacy and quiet, irrevocable farewell to inherited ambition.",
          "Because Tomas neither cries nor speaks aloud, the ending fails to convey any discernible emotional resonance to readers.",
        ],
        answerIndex: 2,
        explanation:
          "Holding the tender adverb “gently” and the childlike “paper boat” in tension with sacrificing a “prized cathedral blueprint” to a “rain-swollen canal” preserves productive ambiguity: the gesture reads simultaneously as affectionate release and quiet renunciation before “turning uphill”. Flattening the ending into bitter vandalism or a tidy moral destroys Band 5 Criterion A subtlety.",
        hints: [
          "Notice the delicate balance between “prized cathedral blueprint” (solemn legacy) and “small paper boat” set “gently” afloat.",
          "Look for the response that holds two textually grounded possibilities open simultaneously.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen monologue line:\n\n> *Naturally, we locked the village well after the boundary dispute — strictly speaking, order requires firm boundaries, as any sensible magistrate agrees.*\n\nWhy should adverbs like *“Naturally”*, *“strictly speaking”*, and *“sensible”* immediately trigger an IB candidate's irony detector?",
        options: [
          "Because insistent appeals to calm logic and universal consensus frequently mask moral coercion, signalling an ironic gap engineered by the implied author.",
          "Because adverbs ending in “-ly” are always grammatical proof that a narrator is telling an objective historical truth.",
          "Because legal terms like “magistrate” guarantee that the speaker serves as the real author's trusted moral mouthpiece.",
          "Because colloquial conversational hedges prevent any serious dramatic or verbal irony from operating in prose.",
        ],
        answerIndex: 0,
        explanation:
          "As the guide's strategy warns, whenever a speaker sounds suspiciously logical or consensual (“Naturally”, “strictly speaking”, “any sensible magistrate”) while justifying cruelty (“locked the village well”), the implied author is exposing rationalisation and moral callousness. Taking persuasive adverbs at face value is a classic Band 2–3 misreading.",
        hints: [
          "Test the speaker's soothing qualifiers (“Naturally”, “sensible”) against the harsh concrete act (“locked the village well”).",
          "Recall the guide's irony check for speakers who protest too calmly and logically.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen poem excerpt:\n\n> *She keeps her vows in neat, apportioned lines,*\n> *each stanza locked behind an iron latch;*\n> *no straying syllable escapes the bounds*\n> *her father measured for a proper match.*\n\nHow do a **formalist lens** and a **feminist/gendered lens** productively converge on these four lines?",
        options: [
          "A formalist lens ignores the marriage imagery entirely, while a feminist lens ignores the rhyme and stanza structure entirely.",
          "Both lenses agree that strict metrical regularity expresses joyful contentment with patriarchal marriage conventions.",
          "The two lenses produce incompatible verdicts, forcing candidates to argue either about poetry craft or about gender alone.",
          "A formalist lens tracks how tight meter, rhyme (“latch”/“match”), and line boundaries enact confinement, while a gendered lens links that prosodic cage to patriarchal control over women's speech.",
        ],
        answerIndex: 3,
        explanation:
          "Form and ideology reinforce each other here: self-reflexive formal diction (“apportioned lines”, “stanza”, “straying syllable”) and the snapping rhyme “latch”/“match” turn verse architecture itself into a gendered enclosure policed by “her father”. A common trap is siloing formalist analysis away from social/gendered lenses instead of showing how craft *enacts* ideological power.",
        hints: [
          "Notice how the poem uses poetic terms (“lines”, “stanza”, “syllable”) directly alongside “iron latch” and “her father measured”.",
          "See how the formal structure physically mirrors the gendered containment described.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen civic square snippet:\n\n> *Every spring the council polishes the bronze statue of our founder until his raised hand gleams above the market stalls, though the brass plaque below quietly omits the textile strike that paid for the plinth.*\n\nWhich analytical sentence deploys a Band 5 **concessive hinge** to weigh an implied reading against a resisting counter-reading?",
        options: [
          "“The shiny bronze statue shows that the town respects its founder, and also there was a textile strike mentioned later in the sentence.”",
          "“Every reader hates the council's hypocrisy immediately because polishing civic monuments for public anniversaries is always morally corrupt.”",
          "“While the gleaming ‘raised hand’ invites civic pride, the omitted ‘textile strike’ positions a resisting reader to see polished memory as erasure.”",
          "“An implied reader insists the founder's statue is cast from pure silver, whereas a resisting reader proves the historical founder never existed.”",
        ],
        answerIndex: 2,
        explanation:
          "Opening with a disciplined concessive hinge (“While the gleaming ‘raised hand’ invites…”) honours the text's surface invitation before pivoting cleanly to the counter-evidence (“omitted ‘textile strike’”) that destabilises civic pride. Listing facts side by side (“and also”), universalising (“Every reader hates”), or contradicting textual cues fails Band 5 critical judgement.",
        hints: [
          "Look for the concessive structure “While [implied invitation]…, [deeper textual detail] positions a resisting reader to…”.",
          "Check that BOTH halves of the sentence remain tightly anchored in micro-quotations from the extract.",
        ],
      },
      {
        id: "1-readers-writers-texts-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "reader-response-choices",
        question:
          "Using the **G-I-R-E** reader-response framework (*Gaps · Implied · Resisting · Evidence*), diagnose the specific weakness in this student paragraph:\n\n> *The silence after the father's question leaves a sharp gap for readers. An implied reader might feel the family is respectable, while a resisting reader sees deep hidden injustice and exploitation across the whole society.*\n\nWhich crucial link of **G-I-R-E** is missing here?",
        options: [
          "The student failed to mention the literary concept of a textual gap or silence anywhere in the opening analytical sentence.",
          "The student omitted concrete **Evidence** (micro-quotations, diction, or syntax) anchoring *why* implied or resisting readers diverge.",
          "The student forgot to name either an implied reader stance or a resisting reader stance inside their interpretive contrast.",
          "The student spent far too much space quoting exact micro-phrases and evaluating grammatical punctuation pauses in detail.",
        ],
        answerIndex: 1,
        explanation:
          "The paragraph checks off Gaps, Implied reader, and Resisting reader conceptually, yet floats completely free of **Evidence** — zero micro-quotations, zero syntactic or lexical cues proving *what* on the page invites respectability or exposes exploitation. In IB Criteria A & B, unanchored reader-response labels stay stuck in generalisation.",
        hints: [
          "Test each letter of G-I-R-E against the paragraph: Gaps? Implied? Resisting? Evidence?",
          "Count how many actual words or concrete craft choices from the passage are cited.",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 6: Learner Portfolio Strategy, IB Assessments & AoE 1 Mastery
  // Spread: 0×5, 1×5, 2×5, 3×5
  // ===========================================================================
  {
    id: "1-readers-writers-texts-m6",
    title: "MCQ Paper 6: Learner Portfolio Strategy, IB Assessments & AoE 1 Mastery",
    level: "SL",
    questions: [
      {
        id: "1-readers-writers-texts-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "learner-portfolio-craft",
        question:
          "In the AoE 1 Learner Portfolio mnemonic **40 · G · C · Q**, what four high-value entries should you log for every studied literary work across DP1–DP2?",
        options: [
          "40 biographical dates, Genre quiz scores, Chapter plot recaps, and Quizzes graded by your teacher.",
          "40 vocabulary flashcards, Grammar worksheets, Character family trees, and Quarterly reading logs.",
          "40 full-page summaries, Geographical maps, Citation templates, and Question banks from past exams.",
          "≤40-line stylistically dense Extracts, a focused Global Issue tag, Concept & cross-text links, and 8–10 closed-book Micro-Quotes.",
        ],
        answerIndex: 3,
        explanation:
          "Logging a ≤40-line Extract Vault, Global Issue tagging, 7 Central Concepts/cross-text links, and 8–10 ultra-short Micro-Quotes (3–8 words) transforms the Learner Portfolio into an active engine for the IO, HL Essay [HL], and closed-book Paper 2. A classic student trap is filling the portfolio with passive plot summaries and character trees that offer zero analytical leverage during DP2 assessments.",
        hints: [
          "Decode each symbol: “40” = strict IO line ceiling; “G” = Global Issue; “C” = Concept/cross-text link; “Q” = short quotations.",
          "Reject passive plot-recap or biography checklists.",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "learner-portfolio-craft",
        question:
          "A student logs this Global Issue in their Learner Portfolio: *“How state surveillance and bureaucratic censorship erode private family trust inside everyday domestic spaces.”* Which of the **5 IB Fields of Inquiry** does this Global Issue most directly anchor?",
        options: [
          "Politics, power and justice.",
          "Art, creativity and the imagination.",
          "Science, technology and the environment.",
          "Beliefs, values and education.",
        ],
        answerIndex: 0,
        explanation:
          "State surveillance, institutional authority, and bureaucratic censorship centre squarely on **Politics, power and justice**, one of the five official IB Fields of Inquiry. Students sometimes confuse state power with Art/creativity or Beliefs/education when failing to pinpoint the primary structural force driving the Global Issue.",
        hints: [
          "Recall the 5 IB Fields of Inquiry: Culture/identity/community; Beliefs/values/education; Politics/power/justice; Art/creativity/imagination; Science/technology/environment.",
          "Focus on the dominant institutional driver in “state surveillance and bureaucratic censorship”.",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "learner-portfolio-craft",
        question:
          "When tagging studied works in your Learner Portfolio Cross-Text Matrix, which term is **NOT** one of the **7 Central Concepts** of the IB English A: Literature course?",
        options: [
          "Transformation",
          "Representation",
          "Chronology",
          "Perspective",
        ],
        answerIndex: 2,
        explanation:
          "The 7 Central Concepts of IB English A: Literature are **Identity, Culture, Creativity, Communication, Perspective, Transformation, and Representation**. “Chronology” is a plot-ordering term rather than one of the seven course concepts — a common pitfall when students organise portfolio reflections by timeline instead of conceptual inquiry.",
        hints: [
          "List the 7 IB Central Concepts mentally: Identity, Culture, Creativity, Communication, Perspective, Transformation, Representation.",
          "Spot the word that refers merely to time-order rather than a conceptual lens.",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "learner-portfolio-craft",
        question:
          "How does **Paper 1 (Guided Literary Analysis)** differ in exam scope and mark total between **SL** and **HL** — even though both levels rely on the exact same AoE 1 close-reading engine?",
        options: [
          "SL analyses two unseen passages for 40 marks, whereas HL analyses one unseen passage plus one studied novel for 25 marks.",
          "SL analyses one unseen literary passage (20 marks total), whereas HL analyses two unseen literary passages (40 marks total, 20 each).",
          "SL answers multiple-choice comprehension questions (20 marks), whereas HL writes one comparative essay on two studied works (25 marks).",
          "SL analyses one non-literary advertisement (20 marks), whereas HL analyses one poem and one political speech (40 marks).",
        ],
        answerIndex: 1,
        explanation:
          "In IB English A: Literature, Paper 1 requires SL candidates to write a guided literary analysis on **one** unseen literary text (20 marks: A5/B5/C5/D5), whereas HL candidates write guided literary analyses on **both** unseen literary texts (40 marks total, 20 each). A classic trap is confusing Literature Paper 1 with Language & Literature (which uses non-literary texts) or with Paper 2 (studied works).",
        hints: [
          "Remember that English A: Literature Paper 1 uses unseen *literary* texts only — never non-literary advertisements.",
          "Compare 1 unseen text at SL (20 marks) with 2 unseen texts at HL (40 marks).",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "learner-portfolio-craft",
        question:
          "Like Renaissance **commonplace books** kept by poets and novelists, why does logging short analytical entries incrementally across DP1–DP2 make the Learner Portfolio far more effective than cramming before mocks?",
        options: [
          "Because IB moderators deduct ten marks from Paper 2 if portfolio entries are dated later than January of DP2.",
          "Because commonplace books required copying entire novels verbatim rather than selecting concise micro-quotations.",
          "Because incremental logging automatically exempts candidates from memorising quotations for closed-book Paper 2.",
          "Because capturing dense extracts, micro-quotes, and cross-text tensions while each work is fresh prevents exam panic and keeps non-overlap maps airtight.",
        ],
        answerIndex: 3,
        explanation:
          "Just as writers used commonplace books to preserve striking turns of phrase and recurring ideas over years, incremental DP1–DP2 logging captures crisp micro-quotes, ≤40-line extracts, and comparative frictions while details are vivid — eliminating frantic last-minute cramming. A frequent misconception is ignoring the portfolio until DP2 simply because it is not externally graded.",
        hints: [
          "Think of why waiting until two weeks before your Individual Oral or closed-book Paper 2 fails.",
          "Remember that the portfolio is mandatory yet ungraded, and Paper 2 remains closed book.",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "learner-portfolio-craft",
        question:
          "Applying the Learner Portfolio **Extract Vault stress-test** (≤40 lines AND at least 4 distinct authorial choices), which candidate passage from a studied play is strongest for the Individual Oral?",
        options: [
          "A 54-line exposition monologue summarising three generations of royal genealogy before the main conflict begins.",
          "A 38-line exchange of rapid one-word greetings and exits that moves characters smoothly between rooms without subtext.",
          "A 36-line scene combining tense stage silence, ironic legal diction, a symbolic prop, and a sharp tonal reversal linked to the Global Issue.",
          "A 25-line violent duel described solely in a two-line stage direction followed by twenty lines of battle shouts.",
        ],
        answerIndex: 2,
        explanation:
          "A Band 5 IO extract obeys the hard ≤40-line cap while packing dense authorial craft (staging, diction, props, tonal modulation) directly tied to the Global Issue — giving rich material for Criterion B. Selecting 54 lines breaches the IB ceiling, while plot exposition or rapid greetings force empty plot retelling.",
        hints: [
          "Check BOTH constraints: strict ≤40-line limit AND at least four analysable authorial choices.",
          "Eliminate any extract exceeding 40 lines or driven mainly by bare plot exposition or greetings.",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "learner-portfolio-craft",
        question:
          "A student proposes this Individual Oral Global Issue in their Learner Portfolio: *“The repeal of the 1846 Corn Laws in northern English parliamentary boroughs.”* Why does this fail the IB Global Issue stress-test?",
        options: [
          "Although historically specific, it is locked to one nation and single past statute, lacking transnational reach and everyday contemporary resonance.",
          "It is far too broad and vague because it tries to cover every economic policy across all five continents simultaneously.",
          "It violates the syllabus because Individual Oral Global Issues may never touch upon economics, law, or politics.",
          "It fails strictly because it lacks a formal literary term such as metaphor or parataxis inside the Global Issue sentence.",
        ],
        answerIndex: 0,
        explanation:
          "An IB Global Issue must satisfy three criteria simultaneously: wide-scale significance, **transnational** reach across borders/eras, and impact felt in **everyday local contexts**. Locking a topic to one country's 1846 parliamentary statute makes it a narrow historical essay topic rather than a transnational Global Issue. A common trap is confusing “focused and narrow” with “trapped inside one isolated historical event”.",
        hints: [
          "Test the proposal against the three Global Issue criteria: wide-scale significance, transnational reach, and everyday local impact.",
          "Could a translated work from another country and era meaningfully illuminate the 1846 English Corn Laws specifically?",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "learner-portfolio-craft",
        question:
          "An **SL** Literature student has studied 9 works: W1–W3 (translated) and W4–W9 (originally in English). Which complete assessment allocation strictly complies with EVERY IB FA 2021 regulation?",
        options: [
          "Individual Oral: W4 + W6 (both English) · Paper 2: W1 + W5 (one translated, one English).",
          "Individual Oral: W2 (translated) + W5 (English) · Paper 2 Reserve: W1, W6, and W8 (zero overlap with IO).",
          "Individual Oral: W1 (translated) + W4 (English) · Paper 2: W4 + W7 (reusing one English text across components).",
          "Individual Oral: W2 + W3 (both translated) · Paper 2: W6 + W9 (both English, zero overlap).",
        ],
        answerIndex: 1,
        explanation:
          "Full SL compliance requires BOTH the mandatory Individual Oral language pairing (1 translated + 1 originally in English: W2 + W5) AND strict non-overlap into Paper 2 (reserving distinct works W1, W6, W8). Students frequently check non-overlap yet forget the IO language rule (pairing two English or two translated texts), or satisfy the IO split yet accidentally reuse W4 in Paper 2.",
        hints: [
          "Verify TWO separate rules: (1) IO MUST pair 1 translated + 1 original English work; (2) ZERO works may repeat between IO and Paper 2.",
          "Check each option carefully for language pairing AND overlap.",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "learner-portfolio-craft",
        question:
          "Midway through DP2, an **HL** student has already recorded their Individual Oral using W1 (English play) and W3 (translated novel). Now they want to change their **HL Essay** topic from W6 to W3 because they discovered a compelling motif in W3. What must they do?",
        options: [
          "Switch freely to W3 because the Non-Overlap Rule applies only between the Individual Oral and Paper 2, not the HL Essay.",
          "Use W3 for the HL Essay provided they choose a different chapter and avoid reusing the exact 40-line IO extract.",
          "Reject W3 immediately and select a completely distinct studied work (such as W6 or another unused text) for the HL Essay.",
          "Write the HL Essay comparatively on both W3 and W6 together so W3 makes up less than half the essay.",
        ],
        answerIndex: 2,
        explanation:
          "Under the Iron Non-Overlap Rule, your HL Essay work may NEVER overlap with either of your two Individual Oral works (nor with your Paper 2 works) — even if you analyse completely different chapters! Moreover, an HL Essay examines strictly ONE work. A very costly student trap is believing that picking a fresh chapter makes reusing an IO text legal.",
        hints: [
          "Check the intersection rule: IO Works (2) ∩ HL Essay Work (1) ∩ Paper 2 Works (2) = ∅.",
          "Does choosing a different chapter from the same novel bypass the IB Non-Overlap Rule?",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "learner-portfolio-craft",
        question:
          "Under the **May 2026 Paper 2** markscheme (25 marks: A5, B1 5, B2 5, C5, D5), how does keeping 4-sentence **Conceptual Friction Notes** after every class seminar strengthen your exam performance?",
        options: [
          "It lets you bring those four-sentence printed friction notes directly into the Paper 2 examination hall as an official outline.",
          "It replaces the need to analyse literary craft in Criterion B1 because Criterion B2 rewards plot comparisons alone.",
          "It guarantees automatic full marks in Criterion D by supplying memorised transitional adjectives unrelated to either text.",
          "It trains you to articulate sustained, craft-based contrasts between two works, directly targeting Criterion B2 (Comparative Analysis) alongside B1 (Analysis & Evaluation).",
        ],
        answerIndex: 3,
        explanation:
          "With Paper 2 (May 2026) awarding 5 dedicated marks specifically to **Criterion B2 (Comparative Analysis)** alongside 5 marks to **Criterion B1 (Analysis & Evaluation)**, rehearsing sharp cross-text craft contrasts in Conceptual Friction Notes builds integrated comparative paragraphs ready for closed-book deployment. A common trap is writing two separate mini-essays stapled together (“Text A, then Text B”), which starves B2.",
        hints: [
          "Remember that Paper 2 is strictly closed book — no notes enter the exam room.",
          "Look at the dedicated May 2026 criterion rewarding sustained comparative interplay: Criterion B2 (5 marks).",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "learner-portfolio-craft",
        question:
          "Why should an Individual Oral candidate's **maximum 10-bullet-point outline** contain crisp analytical triggers (micro-quote cues, craft moves, structural turns) rather than dense, miniature scripted paragraphs?",
        options: [
          "Because IB regulations forbid listing any short micro-quotations or line numbers on the ten-bullet outline.",
          "Because compact bullet cues comply with IB outline rules and preserve natural spoken delivery and responsiveness during the 10-minute talk and 5-minute Q&A.",
          "Because the ten-bullet outline is graded separately out of 10 marks for poetic concision before the audio recording starts.",
          "Because candidates must hand their outline to the teacher after minute three and speak purely from memory thereafter.",
        ],
        answerIndex: 1,
        explanation:
          "IB regulations cap the outline at 10 concise bullet points and prohibit turning bullets into disguised full prose scripts; crisp cues keep delivery fluent, analytical, and nimble enough to pivot naturally into the 5-minute Q&A. Cramming full paragraphs into 10 bloated bullets risks regulatory breaches and produces stiff, robotic reading aloud.",
        hints: [
          "Think about both IB compliance (no disguised scripted speeches) and strong oral delivery.",
          "Eliminate false claims about the outline being separately marked or confiscated mid-exam.",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen prose snippet:\n\n> *On his final afternoon, the horologist wound every mantelpiece clock in the window display to the exact second, hung the ‘Lease Available’ placard crookedly on the latch, and pocketed the brass key without looking back.*\n\nWhich close-reading statement best integrates **micro-quotation**, **contrast**, and **conceptual effect**?",
        options: [
          "Contrasting his meticulous devotion (“to the exact second”) with hanging the “Lease Available” sign “crookedly” exposes quiet, unstated resistance beneath outwardly orderly retirement.",
          "The writer uses clear visual details about mantelpiece clocks and a brass key to help readers picture an old-fashioned repair shop closing down.",
          "First the watchmaker winds all the clocks accurately, then he puts up a lease sign unevenly on the door, and finally he walks away with the key.",
          "Hanging the lease sign crookedly proves that the horologist suffered from poor eyesight and could no longer repair delicate clock mechanisms.",
        ],
        answerIndex: 0,
        explanation:
          "Weaving micro-quotations (“to the exact second”, “crookedly”) reveals a razor-sharp behavioural contradiction: a master of precision suddenly leaves the commercial departure notice askew, signalling quiet emotional refusal without naming sadness. Students frequently fall into literal guessing (“poor eyesight”), chronological summary, or empty “help readers picture” clichés.",
        hints: [
          "Notice the sharp clash between a perfectionist winding clocks “to the exact second” and hanging one sign “crookedly”.",
          "Apply the C-M-E Engine rather than plot recap or literal medical guesses.",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen drama fragment:\n\n> **ELENA** *(smoothing an uncreased tablecloth)*: Tell Grandfather we are *thrilled* he invited the solicitor to Sunday lunch.\n> **TOMAS** *(without looking up from cracking walnuts)*: Oh, thrilled. Nothing says family reunion like an inventory of the silver.\n\nHow do **stage directions**, **italicised stress**, and **verbal irony** interact in this exchange?",
        options: [
          "They establish warm domestic anticipation confirming both siblings eagerly welcome the family solicitor's legal counsel at lunch.",
          "They generate tragic dramatic irony because Tomas remains completely unaware that the solicitor has been invited to Sunday lunch.",
          "Anxious stage business (“uncreased tablecloth”), stressed “*thrilled*”, and Tomas's sardonic echo expose bitter inheritance dread.",
          "They stage playful slapstick comedy centred on Tomas's clumsy effort to crack hard walnuts noisily across the quiet dining room.",
        ],
        answerIndex: 2,
        explanation:
          "Reading drama three-dimensionally unites silent physical subtext (smoothing a tablecloth that has no creases = anxious compulsion) with stressed diction (“*thrilled*”) and Tomas's biting verbal irony (“Nothing says family reunion like an inventory of the silver”), exposing cold financial anxiety behind family etiquette. A common trap is ignoring stage directions or reading “thrilled” literally.",
        hints: [
          "Notice why Elena smooths an *uncreased* tablecloth — what unspoken nerves does that gesture betray?",
          "Examine Tomas's sardonic echo of “thrilled” paired with “inventory of the silver”.",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen travel-memoir line:\n\n> *From the press helicopter, the flooded valley resembled a shattered stained-glass window — crimson rooftops floating like bright shards — so I adjusted my aperture for richer contrast before the light went flat.*\n\nHow would an **implied documentary framing** collide with a **resisting-reader critique** here?",
        options: [
          "While painterly similes (“stained-glass window”, “bright shards”) invite aesthetic awe at dramatic scenery, a resisting reader interrogates how adjusting the “aperture for richer contrast” commodifies human catastrophe from elevated safety.",
          "Both implied and resisting readers agree that the journalist demonstrates courageous empathy by descending immediately into the floodwaters to rescue trapped residents.",
          "An implied reader dislikes photography metaphors completely, whereas a resisting reader praises the narrator's technical mastery of camera lenses.",
          "Neither stance can be grounded in the sentence because it uses only plain factual reporting without figurative imagery or spatial hierarchy.",
        ],
        answerIndex: 0,
        explanation:
          "The gilded aesthetic simile (“shattered stained-glass window”) initially lures an implied eye toward visual beauty, yet the narrator's elevated vantage (“press helicopter”) and cold technical pivot (“adjusted my aperture for richer contrast”) give a resisting reader concrete textual proof of detached aestheticisation of suffering. A frequent trap is praising the imagery as “vivid” while missing the ethical indictment in “aperture”.",
        hints: [
          "Contrast the elevated artistic simile (“stained-glass window”) with the cold technical action (“adjusted my aperture for richer contrast”).",
          "Where is the speaker positioned physically — inside the flood, or hovering safely above it?",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "learner-portfolio-craft",
        question:
          "An **SL** English A: Literature candidate studies the minimum **7 works**. Under the strict **Non-Overlap Work Rule**, how many minimum completely distinct works are actively deployed across the Individual Oral and Paper 2 combined — and how many of the 7 studied works remain legally eligible for Paper 2 once the IO is locked?",
        options: [
          "2 distinct works deployed combined; 7 works remain legally eligible for Paper 2.",
          "5 distinct works deployed combined; 4 works remain legally eligible for Paper 2.",
          "3 distinct works deployed combined; 6 works remain legally eligible for Paper 2.",
          "4 distinct works deployed combined (2 IO + 2 Paper 2); 5 works remain legally eligible for Paper 2.",
        ],
        answerIndex: 3,
        explanation:
          "At SL (no HL Essay), locking 2 distinct works for the Individual Oral leaves 7 − 2 = **5** eligible works for Paper 2, where the candidate writes on 2 other distinct works — committing at least 2 + 2 = **4** completely separate works. A frequent trap is quoting the HL totals (5 deployed works; 7 eligible out of 10) on an SL question.",
        hints: [
          "Remember SL has NO HL Essay — only Individual Oral (2 works) and Paper 2 (2 distinct works).",
          "Subtract the 2 locked IO works from the 7 minimum SL studied works.",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "close-reading-meaning",
        question:
          "Compare two concluding sentences written for a Paper 1 essay on an unseen memoir about leaving a childhood island. Which ending exemplifies **Band 5 conceptual synthesis** rather than reductive moralising?",
        options: [
          "“Ultimately, the writer teaches us a clear, uplifting moral that no matter how far we travel, we should always cherish our island home and respect our elders.”",
          "“Refusing tidy consolation, the memoir's shifting coastal imagery leaves departure suspended between self-authored renewal and the irreversible erosion of belonging.”",
          "“In conclusion, the author successfully used metaphor, parataxis, sibilance, and punctuation throughout the passage to convey emotional feelings to the reader.”",
          "“Finally, the narrator boards the evening ferry with a leather suitcase, closes the gate behind him, and watches the lighthouse fade across the harbour.”",
        ],
        answerIndex: 1,
        explanation:
          "A Band 5 conclusion synthesises how formal choices (“shifting coastal imagery”) hold competing conceptual implications open (“self-authored renewal” vs “irreversible erosion of belonging”) without flattening the text into a sermon. Moralising lessons, raw device inventories, and closing plot recaps are three classic Band 2–3 Paper 1 ending traps.",
        hints: [
          "Recall the guide's warning against writing “Ultimately, the writer teaches us…” at the end of Paper 1.",
          "Look for conceptual synthesis that preserves productive ambiguity rather than listing devices or recapping the final plot beat.",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen verse snippet:\n\n> *Salvage manifest, berth four: six crates of tea,*\n> *two compasses still sealed in oilcloth dry,*\n> *one tarnished brass whistle — small enough for a child's palm —*\n> *which I forgot to enter on the clerk's official sheet.*\n\nHow does applying the **S-T-I-A** protocol (*Speaker · Tone Shift · Irony · Ambiguity*) unlock the closing line?",
        options: [
          "The brisk administrative speaker pivots mid-dash into tender intimacy over the child's whistle, while the ironic verb “forgot” leaves deliberate ambiguity between impulsive theft, quiet mercy, and refusal to reduce grief to cargo.",
          "The neutral archivist maintains an unbroken clinical register from line 1 to line 4, confirming that the omission was merely an ordinary clerical oversight caused by fatigue.",
          "The poem delivers clear verbal satire ridiculing maritime shipping clerks for failing to double-check every tarnished brass whistle recovered from wrecks.",
          "The closing line proves the historical poet once worked as a harbour inspector who disliked writing inventory sheets after storms.",
        ],
        answerIndex: 0,
        explanation:
          "S-T-I-A unlocks every layer: separating the brisk cataloguing **Speaker** from the poet exposes a sharp **Tone Shift** across the em-dashes (“small enough for a child's palm”), ironic self-understatement in “forgot” (clearly intentional withholding), and **Ambiguity** over whether pocketing the whistle resists commodifying tragedy or claims a private talisman. Taking “forgot” literally misses the entire emotional hinge.",
        hints: [
          "Test each letter of S-T-I-A: Speaker's administrative mask, Tone Shift at the dashes, Irony inside “forgot”, and Ambiguity of motive.",
          "Ask whether someone who notices a whistle is “small enough for a child's palm” genuinely *forgot* to log it.",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "reader-response-choices",
        question:
          "Two IB candidates analyse the exact same unseen poem on Paper 1. Candidate X adopts a formalist implied reading focused on elegiac grief; Candidate Y adopts a resisting socio-economic reading exposing silenced labour at the poem's margins. Why can **both** essays legitimately earn Band 5 in Criterion A?",
        options: [
          "Because IB Literature examiners award Band 5 automatically whenever a candidate writes over 1,000 words regardless of textual proof.",
          "Because reader-response relativism means examiners must credit every personal opinion equally even when it contradicts the poem.",
          "Because Criterion A ignores interpretation completely and grades solely on how many rare poetic terms appear in the margins.",
          "Because examiners do not mark against one secret 'correct' answer; they reward any perceptive, cohesive interpretation thoroughly substantiated by concrete textual evidence.",
        ],
        answerIndex: 3,
        explanation:
          "IB Literature celebrates genuine critical independence: Criterion A evaluates whether an interpretation is insightful, nuanced, and rigorously substantiated across the text — never matching a single hidden answer key. Students frequently swing between two false extremes: assuming there is only one “official” answer, or assuming anything goes without evidence.",
        hints: [
          "Recall how the guide balances interpretive openness with the Textual Evidence Boundary.",
          "Reject both extremes: “one secret textbook answer” AND “unsupported personal relativism”.",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "learner-portfolio-craft",
        question:
          "When building a **Paper 2 Reserve** of 3–4 non-overlapping works in your Learner Portfolio, why is selecting works across **varied literary forms and eras** (e.g., a translated drama, an English novel, and a poetry collection) strategically superior to preparing three modern prose novels?",
        options: [
          "Because Paper 2 strictly disqualifies any essay that compares two prose novels on the same examination prompt.",
          "Because preparing poetry and drama allows candidates to skip quoting micro-evidence during the closed-book exam.",
          "Because cross-form diversity adapts swiftly to all four unseen prompts and unlocks sharper Criterion B1/B2 craft comparison (such as theatrical staging versus narrative focalization).",
          "Because comparing works from different literary forms automatically adds five bonus marks to Criterion C organisation.",
        ],
        answerIndex: 2,
        explanation:
          "Although Paper 2 permits comparing two works of the same form, curating a formally diverse 3–4 work Reserve gives maximum prompt agility across the 4 unseen questions AND deepens Criterion B1 (Analysis) and B2 (Comparative Analysis) by contrasting how medium-specific craft (staging/lighting vs focalization vs verse form) reshapes shared tensions. A common trap is mistakenly thinking same-form comparison is banned, or overlooking form as a comparative lever.",
        hints: [
          "Think of TWO advantages of formal variety in your 3–4 work Paper 2 Reserve: prompt flexibility AND medium-specific craft contrast.",
          "Remember Paper 2 does NOT ban comparing two novels, nor does it award automatic bonus marks or waive quotations.",
        ],
      },
      {
        id: "1-readers-writers-texts-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen quatrain:\n\n> *I crossed out Grandfather's dialect verb for ‘simmer’*\n> *and typed a cleaner English word in black;*\n> *now every foreign reader grasps the recipe,*\n> *yet half the kitchen vanished from the line.*\n\nWhich integrated AoE 1 evaluation best unites **diction, omission, voice, and productive ambiguity**?",
        options: [
          "The quatrain proves that translating recipes between languages is strictly impossible and therefore schools should ban works in translation.",
          "Contrasting “cleaner” typed accessibility against the vanished “kitchen” captures the bittersweet irony of translation: gaining legible communication while simultaneously mourning untranslatable cultural texture.",
          "The speaker boasts triumphantly about modern typing technology, showing uncomplicated pride in deleting outdated family slang.",
          "The poem generates comic situational irony because foreign readers mistakenly burn the stew after misreading the simplified recipe.",
        ],
        answerIndex: 1,
        explanation:
          "This capstone synthesis weaves concrete craft (“crossed out”, “cleaner”, “vanished”) with wry, elegiac self-awareness and productive ambiguity: translation genuinely succeeds (“every foreign reader grasps the recipe”) yet incurs an intimate cultural loss (“half the kitchen vanished”) — holding communicative gain and erasure in unresolved tension. Flattening the stanza into an anti-translation moral or literal cooking mishap loses the poem's conceptual depth.",
        hints: [
          "Notice the hinge “yet” balancing communicative success (“every foreign reader grasps”) against sensory cultural loss (“half the kitchen vanished”).",
          "Look for the analysis that honours BOTH sides of the tension rather than reducing the poem to a single verdict.",
        ],
      },
    ],
  },
];
