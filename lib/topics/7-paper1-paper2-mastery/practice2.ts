import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3 (10 Qs) — Paper 1 Engineering, Form-Switching & Close-Reading Craft
  // ===========================================================================
  {
    id: "7-paper1-paper2-mastery-p3",
    title: "Written Paper 3 — Paper 1 Engineering, Form-Switching & Close-Reading Craft",
    level: "SL",
    questions: [
      {
        id: "7-paper1-paper2-mastery-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "paper1-guiding-question-planning",
        marks: 2,
        question:
          "Distinguish between the **craft anchor** and the **conceptual inquiry** inside this Paper 1 guiding question: *'How do abrupt syntax and domestic soundscapes dramatise the narrator's claustrophobic obedience?'*",
        hints: [
          "Split the prompt into its formal/technical half (the *how*) and its thematic/psychological half (the *so what*).",
          "Connect each half directly to the exact phrases printed in the guiding question.",
        ],
        modelAnswer:
          "The technical lens — the writer's manipulation of terse grammatical rhythms and household auditory cues — specifies the formal machinery candidates must analyse to secure Criterion B. By contrast, the thematic destination — uncovering how constrained compliance breeds psychological suffocation — establishes the deeper interpretive tension governing Criteria A and C.",
        markScheme: [
          {
            point: "Identifies the formal/technical half ('abrupt syntax and domestic soundscapes') as the writer's stylistic mechanism targeting Criterion B.",
            keywords: ["machinery", "grammatical", "auditory", "criterion b", "formal"],
          },
          {
            point: "Identifies the thematic/psychological half ('claustrophobic obedience') as the deeper interpretive meaning governing Criteria A and C.",
            keywords: ["destination", "compliance", "suffocation", "interpretive", "tension"],
          },
        ],
        commonError:
          "Treating the guiding question purely as a thematic topic ('write about obedience') while neglecting the formal features ('abrupt syntax and domestic soundscapes'), which caps Criterion B and Criterion C.",
      },
      {
        id: "7-paper1-paper2-mastery-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "paper1-hl-two-passages",
        marks: 2,
        question:
          "Explain why obeying a strict **minute-65 hard stop** on **HL Paper 1** (2 hours 15 minutes, 40 marks total) outperforms spending 85 minutes polishing Passage 1 and rushing Passage 2 in 50 minutes.",
        hints: [
          "Compare marginal score gains on an already strong Essay 1 against the sharp losses caused by an unplanned Essay 2.",
          "Remember that both unseen essays carry identical weight: 20 marks each.",
        ],
        modelAnswer:
          "Because both unseen essays carry identical 20-mark grids, pushing Passage 1 from 16 to 18 yields diminishing returns of barely two marks at the expense of twenty vital minutes. Starving Passage 2 destroys its 15-minute conceptual outline, triggering panicked chronological summary that easily forfeits five to seven marks across Criteria A, B, and C, so disciplined 16+17 balance beats a lopsided 18+11 script.",
        markScheme: [
          {
            point: "Explains diminishing returns: both essays share equal 20-mark grids, so twenty extra minutes on Passage 1 yield minimal marginal gain.",
            keywords: ["diminishing", "identical", "marginal", "grids"],
          },
          {
            point: "Explains the disproportionate collapse on Passage 2 when its 15-minute planning window disappears, lowering the combined total.",
            keywords: ["starving", "panicked", "forfeits", "lopsided", "chronological"],
          },
        ],
        commonError:
          "Assuming that perfecting Essay 1 to near-20/20 compensates for a rushed, unplanned Essay 2, ignoring how equal 20+20 weighting severely penalises second-hour collapse.",
      },
      {
        id: "7-paper1-paper2-mastery-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "paper1-guiding-question-planning",
        marks: 3,
        question:
          "A student drafts this chronological outline for an unseen **Literary Non-Fiction** speech protesting a shipyard closure:\n\n- *Paragraph 1: Opening anecdote about the speaker's grandfather welding hulls.*\n- *Paragraph 2: Middle statistics listing job losses across the harbour.*\n- *Paragraph 3: Closing appeal urging councillors to visit the empty dry-docks.*\n\nOutline a **3-movement conceptual redesign** and explain why cross-linking opening and closing details strengthens **Criteria A and C**.",
        hints: [
          "Replace 'Opening / Middle / Closing' with three arguable conceptual tensions (e.g. embodied heritage vs statistical abstraction, rhetorical authority, and ethical challenge).",
          "Explain how pairing the opening grandfather image directly against the closing empty dry-docks demonstrates holistic command rather than linear paraphrase.",
        ],
        modelAnswer:
          "Movement 1 reframes generational craftsmanship against civic erasure, pairing the grandfather's manual welding directly with the final image of silent dry-docks to expose cultural loss beneath economic closure. Movement 2 evaluates rhetorical triangulation, showing how concrete labour statistics anchor logos while tempering pathos so the speaker's ethos remains authoritative rather than sentimental. Movement 3 traces spatial confrontation, examining how shifting from personal memory to direct imperative challenges forces councillors to witness human consequences first-hand. Cross-linking the opening motif with the closing appeal proves holistic thematic synthesis across the full speech, eliminating linear summary and lifting both Criterion A depth and Criterion C cohesion.",
        markScheme: [
          {
            point: "Proposes a conceptual Movement 1 uniting opening heritage and closing emptiness rather than separating start and end.",
            keywords: ["craftsmanship", "erasure", "silent", "generational"],
          },
          {
            point: "Proposes conceptual Movements 2–3 anchored in non-fiction craft (logos/pathos/ethos triangulation, imperative framing, persona authority).",
            keywords: ["triangulation", "logos", "ethos", "imperative", "sentimental"],
          },
          {
            point: "Explains how cross-linking opening and closing motifs proves holistic command and eliminates linear paraphrase for Criteria A and C.",
            keywords: ["holistic", "synthesis", "linear", "cohesion"],
          },
        ],
        commonError:
          "Simply relabelling 'Opening, Middle, Closing' as 'Point 1, Point 2, Point 3' while still walking through the speech chronologically without cross-linking details across the text.",
      },
      {
        id: "7-paper1-paper2-mastery-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "rubric-mastery-crit-a-d",
        marks: 4,
        question:
          "Read this unseen **Prose Fiction** sentence:\n\n> *He measured out the charity coal with a brass scoop, wiping his cuffs clean before the widow reached the threshold.*\n\nUpgrade this Band 3 commentary draft (*'The author uses imagery of a brass scoop and clean cuffs to show the man is selfish and cold. This makes the reader dislike him.'*) into a **Band 5 analytical micro-paragraph** targeting **Criteria A, B, and D**.",
        hints: [
          "Evaluate how calculated precision ('measured out', gleaming 'brass scoop') clashes with genuine generosity ('charity').",
          "Analyse the timing and tactile fastidiousness of 'wiping his cuffs clean' before she even crosses 'the threshold' (spatial boundary).",
          "Replace 'shows' and 'makes the reader dislike him' with surgical analytical verbs and precise reader positioning.",
        ],
        modelAnswer:
          "By yoking calculating precision ('measured out') and polished ornament ('brass scoop') to ostensible 'charity', the writer exposes philanthropy stripped of human solidarity. The pre-emptive gesture of 'wiping his cuffs clean' before the widow even reaches the physical 'threshold' externalises class fastidiousness: dirt and poverty alike are treated as contaminants to be kept at arm's length. Rather than inviting simplistic moral condemnation, this austere spatial and tactile choreography unsettles the reader by unmasking how ritualised benevolence can silently reinforce social hierarchy.",
        markScheme: [
          {
            point: "Evaluates the ironic clash between calculating precision/ornament ('measured out', 'brass scoop') and genuine generosity ('charity').",
            keywords: ["calculating", "ornament", "philanthropy", "solidarity", "yoking"],
          },
          {
            point: "Analyses the pre-emptive bodily gesture ('wiping his cuffs clean') as class fastidiousness treating poverty as contamination.",
            keywords: ["pre-emptive", "fastidiousness", "contaminants", "externalises"],
          },
          {
            point: "Interprets the spatial boundary ('threshold') and deeper social implication (benevolence reinforcing hierarchy rather than mere 'selfishness').",
            keywords: ["hierarchy", "benevolence", "choreography", "unmasking"],
          },
          {
            point: "Uses surgical academic verbs and exact reader positioning ('unsettles the reader') instead of vague Band 3 filler.",
            keywords: ["unsettles", "simplistic", "condemnation", "austere"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (4 marks)",
            marks: [4, 4],
            descriptor:
              "Perceptive Band 5 upgrade linking diction, gesture, and spatial boundary to social hierarchy using surgical academic prose.",
          },
          {
            band: "Band 3–4 (2–3 marks)",
            marks: [2, 3],
            descriptor:
              "Improves verb precision and explains irony around charity and cleanliness, though spatial framing or reader positioning stays brief.",
          },
          {
            band: "Band 1–2 (0–1 marks)",
            marks: [0, 1],
            descriptor:
              "Lightly paraphrases the Band 3 draft while retaining vague verbs ('shows') or surface judgements ('selfish').",
          },
        ],
        commonError:
          "Replacing 'shows he is selfish' with a thesaurus synonym ('shows he is greedy') instead of evaluating how brass precision, cuff-wiping, and the doorway boundary dramatise class insulation.",
      },
      {
        id: "7-paper1-paper2-mastery-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "paper1-hl-two-passages",
        marks: 4,
        question:
          "An **HL** candidate finishes Passage 1 (**Drama**) at minute 65 and opens Passage 2 (**Literary Non-Fiction** — a reflective travel essay about riding a disappearing coastal railway). Identify **two** dramatic tools the candidate must immediately shed and **two** non-fiction craft lenses to activate, explaining how each activated lens unlocks meaning.",
        hints: [
          "Recall the Rapid Form-Toolkit Switching table for shedding Drama tools (stage blocking, proxemics, theatrical lighting/props, audience sightlines).",
          "Activate distinctive Literary Non-Fiction lenses: experiencing vs retrospective persona, rhetorical appeals (ethos/pathos/logos), anecdote, hypotaxis/parataxis, or cultural truth-claims.",
        ],
        modelAnswer:
          "At the minute-65 reset, the candidate must immediately discard live performance conventions such as stage proxemics and theatrical lighting cues, since a travel essay operates on the page rather than before theatre spectators. First, the candidate should activate the dual-persona lens — distinguishing the experiencing traveller observing coastal stops from the retrospective voice shaping memory — to uncover quiet nostalgia or self-irony. Second, the candidate should examine rhetorical architecture, including selective anecdote, syntactic pacing (hypotaxis versus parataxis), and ethos-building truth-claims, evaluating how the writer persuades readers to view infrastructure decline as cultural erosion.",
        markScheme: [
          {
            point: "Names two genuine Drama conventions to shed (e.g. stage proxemics, theatrical lighting, props, blocking, or live sightlines).",
            keywords: ["proxemics", "lighting", "discard", "spectators"],
          },
          {
            point: "Activates the experiencing-versus-retrospective persona lens appropriate to Literary Non-Fiction.",
            keywords: ["experiencing", "retrospective", "dual-persona", "self-irony"],
          },
          {
            point: "Activates rhetorical craft lenses (anecdote, ethos/pathos/logos, hypotaxis/parataxis, or truth-claims).",
            keywords: ["anecdote", "hypotaxis", "parataxis", "ethos", "truth-claims"],
          },
          {
            point: "Explains how the activated non-fiction tools generate interpretive or persuasive effect (cultural erosion, nostalgia, reader persuasion).",
            keywords: ["persuades", "erosion", "nostalgia", "infrastructure"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (4 marks)",
            marks: [4, 4],
            descriptor:
              "Clean form-switch shedding two authentic dramatic tools and activating two non-fiction lenses with clear evaluative payoffs.",
          },
          {
            band: "Band 3–4 (2–3 marks)",
            marks: [2, 3],
            descriptor:
              "Correctly distinguishes Drama from Non-Fiction features, though explanation of how the new lenses shape meaning is brief.",
          },
          {
            band: "Band 1–2 (0–1 marks)",
            marks: [0, 1],
            descriptor:
              "Vague advice to 'analyse language' without concrete dramatic tools to shed or non-fiction craft concepts to activate.",
          },
        ],
        commonError:
          "Treating Literary Non-Fiction purely as factual reporting without craft, or accidentally importing fictional prose/drama terms ('character arc', 'stage presence') into a personal essay.",
      },
      {
        id: "7-paper1-paper2-mastery-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Construct",
        guideRef: "paper1-guiding-question-planning",
        marks: 4,
        question:
          "Read this unseen **Poetry** micro-extract (*The Clockmaker's Estate*):\n\n> *Six mahogany cases line the auction tent, pendulums wired still;*\n> *numbered tags hang white as winter moths beneath each brass dial.*\n> *While bidders murmur estimates of walnut grain and age,*\n> *I slip one coiled escapement spring deep into my woollen cuff.*\n\nConstruct a **Band 5 thesis statement** (capturing surface-versus-depth tension, craft, and implication) and **two non-chronological conceptual topic sentences** answering the guiding question: *How do commercial framing, figurative stillness, and quiet gesture dramatise the conflict between valuation and inheritance?*",
        hints: [
          "Use the Band 5 Thesis Formula: *While [surface order], [poet] deploys [interlocking craft] to expose [tension], ultimately suggesting [nuanced implication]*.",
          "Make each topic sentence open with an arguable conceptual claim + authorial mechanism + shift/nuance — never 'In lines 1–2... Then in lines 3–4...'.",
        ],
        modelAnswer:
          "Thesis: While the auction tent imposes orderly appraisal over a dead craftsman's life work, the poet counterpoints clinical commercial catalogues and arrested mortuary imagery against one clandestine tactile theft to expose how market pricing strips heritage of vitality, suggesting that authentic continuity survives only through private, unpriced devotion. Topic Sentence 1: By immobilising once-living instruments ('pendulums wired still') beneath funereal similes ('white as winter moths'), the speaker portrays commercial display as a gentle embalming that silences domestic time. Topic Sentence 2: Contrasting the bidders' detached mercantile whispers ('walnut grain and age') with the speaker's concealed pocketing of a 'coiled escapement spring' transforms petty concealment into a defiant preservation of latent kinetic life.",
        markScheme: [
          {
            point: "Thesis articulates a clear surface-versus-depth tension between orderly commercial appraisal and intimate resistance/heritage.",
            keywords: ["appraisal", "vitality", "clandestine", "unpriced", "continuity"],
          },
          {
            point: "Thesis integrates specific interlocking authorial craft (commercial framing, arrested imagery, tactile gesture) rather than restating the prompt.",
            keywords: ["counterpoints", "catalogues", "mortuary", "devotion"],
          },
          {
            point: "Topic Sentence 1 advances a conceptual claim evaluating arrested movement ('wired still') and the funereal moth simile.",
            keywords: ["immobilising", "funereal", "embalming", "silences"],
          },
          {
            point: "Topic Sentence 2 advances a conceptual claim contrasting mercantile detachment against the kinetic symbolism of the pocketed spring.",
            keywords: ["mercantile", "pocketing", "defiant", "kinetic", "latent"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (4 marks)",
            marks: [4, 4],
            descriptor:
              "Tension-driven thesis and two non-chronological conceptual topic sentences uniting micro-quotes, craft mechanisms, and thematic nuance.",
          },
          {
            band: "Band 3–4 (2–3 marks)",
            marks: [2, 3],
            descriptor:
              "Clear thesis and relevant topic claims, though one topic sentence leans descriptive or misses figurative nuance.",
          },
          {
            band: "Band 1–2 (0–1 marks)",
            marks: [0, 1],
            descriptor:
              "Restates the guiding question vaguely and splits lines 1–2 vs lines 3–4 chronologically.",
          },
        ],
        commonError:
          "Drafting a chronological plan ('In the first two lines the tent is described; in the last two lines the narrator steals a spring') instead of conceptual claims anchoring craft to inheritance versus commodification.",
      },
      {
        id: "7-paper1-paper2-mastery-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "rubric-mastery-crit-a-d",
        marks: 4,
        question:
          "Read this unseen **Literary Non-Fiction** extract (*Notes from a Municipal Library Closure*):\n\n> *Vinyl banners outside promise 'seamless digital modernisation', their grommets snapping briskly in the November wind. Inside, cedar shelving still holds the dry resin of forty winters, and three teenagers sit shoulder to shoulder beside an unplugged radiator reading paperbacks by the pale streetlamp through the glass.*\n\nAnalyse how **rhetorical antithesis, sensory contrast, and restrained documentary persona** challenge institutional narratives of progress.",
        hints: [
          "Contrast the glossy corporate slogan ('seamless digital modernisation') and harsh vinyl acoustic detail ('grommets snapping') with tactile interior warmth ('cedar shelving', 'dry resin of forty winters').",
          "Evaluate how the final image ('shoulder to shoulder', 'unplugged radiator', 'pale streetlamp') exposes civic abandonment while preserving quiet human solidarity.",
          "Comment on how the writer's cool observational restraint avoids melodrama and builds credible ethos.",
        ],
        modelAnswer:
          "The essayist builds a quiet spatial antithesis between exterior corporate promotion and interior lived sanctuary. Outside, scare-quoted bureaucratic jargon ('seamless digital modernisation') printed on brittle 'vinyl banners' whose 'grommets snapping' sound cold and mechanical exposes civic branding as hollow bluster. Crossing indoors shifts abruptly into warm olfactory memory — 'cedar shelving' steeped in 'forty winters' of resin — anchoring communal permanence against disposable slogans. Most tellingly, the unhurried documentary persona lets three teenagers huddled 'shoulder to shoulder' beside an 'unplugged radiator' indict municipal austerity without a single angry adjective: reading paperbacks by borrowed 'pale streetlamp' light reframes 'modernisation' as infrastructural abandonment endured through stubborn shared refuge.",
        markScheme: [
          {
            point: "Analyses the scare-quoted slogan ('seamless digital modernisation') and brittle vinyl/grommet soundscape as hollow civic branding.",
            keywords: ["scare-quoted", "jargon", "bluster", "brittle", "branding"],
          },
          {
            point: "Evaluates the olfactory/sensory shift indoors ('cedar shelving', 'forty winters' of resin) establishing tactile communal permanence.",
            keywords: ["olfactory", "permanence", "sanctuary", "disposable"],
          },
          {
            point: "Interprets the closing tableau (teenagers huddled by an unplugged radiator under streetlamp light) as quiet solidarity exposing austerity/abandonment.",
            keywords: ["austerity", "abandonment", "solidarity", "refuge", "huddled"],
          },
          {
            point: "Evaluates the restrained documentary persona, showing how understated observation sharpens ethos and indictment without melodrama.",
            keywords: ["understated", "unhurried", "indict", "adjective"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (4 marks)",
            marks: [4, 4],
            descriptor:
              "Evaluates antithesis, sensory shift, austere human tableau, and documentary restraint seamlessly in concise scholarly prose.",
          },
          {
            band: "Band 3–4 (2–3 marks)",
            marks: [2, 3],
            descriptor:
              "Captures exterior vs interior contrast accurately, though analysis of persona restraint or rhetorical ethos is thinner.",
          },
          {
            band: "Band 1–2 (0–1 marks)",
            marks: [0, 1],
            descriptor:
              "Paraphrases the library closure literally ('the library is cold and closing') without analysing rhetorical craft.",
          },
        ],
        commonError:
          "Focusing only on the obvious contrast between books and computers while overlooking how the writer's cool, adjective-light documentary persona builds persuasive credibility without ranting.",
      },
      {
        id: "7-paper1-paper2-mastery-p3-q08",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "paper1-hl-two-passages",
        marks: 5,
        question:
          "During **HL Paper 1**, a candidate stops cleanly at minute 65 after Essay 1, feels heavy mental fatigue at minute 70 while reading Passage 2 (**Prose Fiction**), and decides: *'I am exhausted — I will skip planning, start writing immediately at minute 71, and push out five long paragraphs to impress the examiner.'*\n\nEvaluate why this reaction triggers a **multi-criterion score collapse** across **Criteria A, B, and C**, and prescribe **three concrete anti-fatigue protocols** from HL Paper 1 strategy.",
        hints: [
          "Trace the chain reaction: skipping the 15-minute plan under fatigue → chronological plot summary (Criterion C) → surface literal reading (Criterion A) → reactive device-listing (Criterion B).",
          "Prescribe three specific HL tactics: protecting the full 15-minute plan (until minute 80), activating the Prose Fiction toolkit explicitly, streamlining to 3 dense evaluative movements, and reserving the final 5-minute buffer (130–135).",
        ],
        modelAnswer:
          "Yielding to hour-two fatigue by abandoning the outline triggers an immediate cascade across the entire rubric. Without a mapped conceptual arc, an exhausted brain defaults to paragraph-by-paragraph retelling, shattering Criterion C cohesion and focus. That reactive chronology pulls Criterion A back to literal surface summary rather than holistic cross-referencing of tension, while forcing Criterion B into hurried, isolated technique-spotting across five diluted paragraphs instead of sustained craft evaluation. To protect Band 5 quality under fatigue, the candidate must first enforce the full 15-minute planning window (minutes 65–80) after a crisp cognitive reset, mapping a tension thesis before writing a line. Second, they should deliberately load the Prose Fiction toolkit — targeting focalisation, free indirect discourse, psychic distance, and temporal pacing — to prevent Essay 1 vocabulary bleed. Third, they should streamline Essay 2 into three dense, tightly argued conceptual movements completed by minute 130, safeguarding the final 5-minute buffer (130–135) to verify conclusions and surgical verbs across both scripts.",
        markScheme: [
          {
            point: "Explains how skipping the plan under fatigue causes chronological drift and collapses Criterion C focus/cohesion.",
            keywords: ["cascade", "retelling", "cohesion", "shattering"],
          },
          {
            point: "Explains how reactive chronology simultaneously depresses Criterion A (literal summary) and Criterion B (isolated, diluted technique-spotting).",
            keywords: ["diluted", "technique-spotting", "cross-referencing", "surface"],
          },
          {
            point: "Prescribes protecting the full 15-minute conceptual outline up to minute 80 after a deliberate mental reset.",
            keywords: ["minute 80", "reset", "enforce", "mapped"],
          },
          {
            point: "Prescribes conscious Prose Fiction toolkit activation (focalisation, free indirect discourse, psychic distance, temporal pacing).",
            keywords: ["focalisation", "free indirect discourse", "psychic distance", "bleed"],
          },
          {
            point: "Prescribes streamlining Essay 2 to three dense conceptual movements by minute 130 to safeguard the final 5-minute buffer.",
            keywords: ["streamline", "three dense", "minute 130", "safeguarding"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5 marks)",
            marks: [5, 5],
            descriptor:
              "Perceptive evaluation tracing the A/B/C failure cascade accurately and prescribing all three targeted HL anti-fatigue protocols with exact clock checkpoints.",
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor:
              "Identifies why skipping planning hurts structure and gives sound practical advice, with slightly less rubric precision or toolkit specificity.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor:
              "Generic encouragement to 'stay focused and plan quickly' without analysing criterion impact or HL clock mechanics.",
          },
        ],
        commonError:
          "Believing that writing five longer paragraphs without a plan compensates for fatigue, when IB criteria consistently award higher bands to three tightly structured, evaluative movements.",
      },
      {
        id: "7-paper1-paper2-mastery-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "rubric-mastery-crit-a-d",
        marks: 5,
        question:
          "Act as an IB examiner moderating this Paper 1 student excerpt analysing an unseen **Drama** cue (*'[A courtroom bench. The stenographer stops typing mid-sentence; only the ceiling fan clicks overhead while the witness folds his glasses slowly.]'*):\n\n> *'First, the playwright uses a stage direction where the stenographer stops typing and the fan clicks. This creates suspense and makes the audience feel tense. Next, the witness folds his glasses slowly, which kind of shows he is hiding something important.'*\n\nDiagnose the exact **Band 3 ceiling** visible in **each of Criteria A, B, C, and D**, and compose **one upgraded Band 5 analytical sentence** illustrating the **C-M-E** chain.",
        hints: [
          "Match each symptom precisely: Criterion A (surface claim 'hiding something'), Criterion B (vague 'creates suspense' without evaluating acoustic/visual craft), Criterion C (chronological signposts 'First... Next...'), Criterion D (hedging 'kind of shows' and generic 'makes the audience feel tense').",
          "Craft one tightly embedded Band 5 sentence uniting the sudden typing halt, mechanical ceiling-fan clicks, and deliberate folding of glasses into an evaluative theatrical implication.",
        ],
        modelAnswer:
          "Criterion A stalls in Band 3 because claiming the witness is merely 'hiding something important' stops at literal deduction rather than probing power, theatrical intimidation, or institutional rupture. Criterion B stalls in technique-spotting: naming the stage direction and appending empty filler ('creates suspense') ignores how silence, mechanical sound, and slow physical business interact live on stage. Criterion C suffers from mechanical linear sequencing ('First... Next...'), narrating the bracketed action chronologically instead of organising around a conceptual tension. Criterion D is weakened by colloquial hedging ('kind of shows') and vague reader-response padding ('makes the audience feel tense'). Band 5 C-M-E upgrade: 'Halting the stenographer mid-sentence strips the courtroom of official record so the rhythmic click of the ceiling fan amplifies theatrical dread, framing the witness's unhurried folding of his glasses as a calculated assertion of control that implicates spectators in his unspoken defiance.'",
        markScheme: [
          {
            point: "Diagnoses Criterion A ceiling: literal deduction ('hiding something') missing deeper subtextual or institutional implications.",
            keywords: ["deduction", "intimidation", "rupture", "subtextual", "literal"],
          },
          {
            point: "Diagnoses Criterion B ceiling: isolated cue-naming plus generic filler ('creates suspense') without evaluating interacting acoustic/visual craft.",
            keywords: ["appending", "filler", "technique-spotting", "interact"],
          },
          {
            point: "Diagnoses Criterion C ceiling: linear chronological sequencing ('First... Next...') replacing conceptual organisation.",
            keywords: ["sequencing", "chronologically", "linear", "narrating"],
          },
          {
            point: "Diagnoses Criterion D ceiling: colloquial hedging ('kind of shows') and imprecise audience filler ('makes the audience feel tense').",
            keywords: ["colloquial", "hedging", "padding", "imprecise"],
          },
          {
            point: "Provides one Band 5 C-M-E sentence integrating embedded details, mechanism, conceptual implication, and surgical verbs.",
            keywords: ["strips", "amplifies", "dread", "calculated", "implicates", "defiance"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5 marks)",
            marks: [5, 5],
            descriptor:
              "Exact criterion-by-criterion moderation across A–D paired with a razor-sharp Band 5 C-M-E rewrite demonstrating theatrical craft.",
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor:
              "Diagnoses most criteria accurately and writes an improved analytical sentence, with minor overlap between Criteria A and B.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor:
              "Gives broad feedback ('needs better analysis and vocabulary') without mapping specific faults to Criteria A–D.",
          },
        ],
        commonError:
          "Mixing up Criterion C (chronological sequencing) with Criterion D (colloquial hedging and weak verbs), or writing an upgrade that still relies on 'shows he is nervous'.",
      },
      {
        id: "7-paper1-paper2-mastery-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "paper1-guiding-question-planning",
        marks: 6,
        question:
          "Read this original unseen **Poem** (*The Flood-Wall Surveyors*):\n\n> *1  They unrolled blue blueprints on the tailgate—clean margins, straight lines—*\n> *2  promising concrete three metres above the high-water mark.*\n> *3  Behind their vans, brown silt still ringed the chapel steps*\n> *4  where last October's tide had left a necklace of river reeds.*\n> *5  One engineer tapped a laminated chart and called the basin 'managed';*\n> *6  nobody looked down at the willow roots cracking the asphalt kerb.*\n> *7  Before dusk they folded the future neatly into tubular cases,*\n> *8  while mud dried pale along the bumper chrome like salt.*\n\n**Guiding Question:** *How do spatial framing, contrasting diction, and closing figurative imagery expose the tension between institutional reassurance and quiet ecological dread?*\n\nWrite a cohesive **Band 5 Paper 1 mini-commentary** (tension thesis + two conceptual movements + synthesis coda) hitting **Criteria A, B, C, and D**.",
        hints: [
          "Thesis: contrast bureaucratic geometry ('blue blueprints', 'clean margins', 'managed') against encroaching natural persistence ('brown silt', 'cracking', 'salt').",
          "Movement 1: evaluate spatial framing and technical/commercial diction (foreground tailgate charts vs background chapel steps and overlooked kerb beneath them).",
          "Movement 2: cross-link figurative imagery across the whole poem — the ironic domestic elegance of 'necklace of river reeds', kinetic subversion in 'willow roots cracking', and closing simile 'like salt' invading even the surveyors' 'bumper chrome'.",
          "Coda: synthesise the unresolved dread left after 'folded the future neatly into tubular cases'.",
        ],
        modelAnswer:
          "While the surveyors project engineered mastery through tidy diagrams and technocratic reassurance, the poet counterpoints clinical spatial geometry against quiet, persistent organic encroachment to expose how bureaucratic containment underestimates ecological memory. Spatially, the poem isolates official authority inside flattened foreground surfaces — 'blue blueprints' with 'clean margins' and a 'laminated chart' sealed against moisture — while banishing lived catastrophe 'behind their vans' and beneath their averted gaze ('nobody looked down'). Reducing an unpredictable estuary to a single complacent participle, 'managed', reveals institutional hubris that mistakes paper abstraction for physical security; even the metaphor 'folded the future neatly into tubular cases' satirises planning that treats living time as portable stationery. Yet interlocking natural imagery quietly dismantles that illusion from the ground up. The eerie beauty of a 'necklace of river reeds' lingering on 'chapel steps' memorialises recent inundation beside sacred ground, while kinetic participles ('willow roots cracking the asphalt kerb') demonstrate slow biological force fracturing civic infrastructure directly underfoot. Crucially, the final line refuses clean separation: 'mud dried pale along the bumper chrome like salt' lets the estuary cling to the surveyors' polished vehicle itself, converting sterile departure into a haunting simile of corrosion and tears. Ultimately, the poem leaves readers confronting an unsettling irony: official maps can be rolled away before dusk, but the landscape quietly inscribes its own counter-archive across steel and stone.",
        markScheme: [
          {
            point: "Articulates a Band 5 tension thesis contrasting engineered mastery/reassurance against persistent ecological memory/encroachment.",
            keywords: ["technocratic", "encroachment", "containment", "underestimates"],
          },
          {
            point: "Analyses spatial framing (foreground flattened charts vs background chapel steps and averted gaze 'nobody looked down').",
            keywords: ["foreground", "banishing", "averted", "flattened", "spatially"],
          },
          {
            point: "Evaluates clinical/bureaucratic diction and metaphor ('managed', 'laminated', 'folded the future... tubular cases' = hubris/stationery).",
            keywords: ["complacent", "hubris", "abstraction", "stationery", "satirises"],
          },
          {
            point: "Analyses organic counter-imagery ('necklace of river reeds' on sacred chapel steps and kinetic 'willow roots cracking' civic infrastructure).",
            keywords: ["inundation", "sacred", "biological", "fracturing", "infrastructure"],
          },
          {
            point: "Evaluates the closing simile ('dried pale... like salt' clinging to 'bumper chrome') as corrosion/mourning breaching official detachment.",
            keywords: ["corrosion", "cling", "polished", "haunting", "tears"],
          },
          {
            point: "Sustains non-chronological conceptual cohesion, surgical verbs, and an unresolved synthesis coda ('counter-archive').",
            keywords: ["counter-archive", "unsettling", "dismantles", "inscribes"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5–6 marks)",
            marks: [5, 6],
            descriptor:
              "Perceptive, non-chronological mini-commentary uniting spatial framing, bureaucratic diction, organic counter-imagery, and closing simile with surgical academic control.",
            indicators: [
              "Opens with a tension-rich thesis rather than prompt restatement",
              "Cross-links opening charts with closing tubular cases and salt-like mud",
              "Evaluates craft mechanisms smoothly with embedded 2–5 word micro-quotes",
            ],
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor:
              "Clear grasp of human vs nature tension with relevant quotations, though structure drifts partially line-by-line or evaluation of diction/syntax is thinner.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor:
              "Summarises the surveyors' visit sequentially with isolated technique labels and generic mood claims.",
          },
        ],
        commonError:
          "Walking through lines 1–8 chronologically instead of grouping spatial/bureaucratic framing against organic counter-imagery, or missing how the final salt simile contaminates the surveyors' own chrome vehicle.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4 (10 Qs) — May 2026 Paper 2 Comparative Synthesis & Moderation
  // ===========================================================================
  {
    id: "7-paper1-paper2-mastery-p4",
    title: "Written Paper 4 — May 2026 Paper 2 Comparative Synthesis & Moderation",
    level: "SL",
    questions: [
      {
        id: "7-paper1-paper2-mastery-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "State",
        guideRef: "paper2-comparative-prompts",
        marks: 2,
        question:
          "State the exact **May 2026 IB Paper 2** mark total and name all **five** assessment criteria with their individual mark allocations, noting how Paper 2's final grade percentage differs between **SL** and **HL**.",
        hints: [
          "Recall the May 2026 five-criterion equal split (5 × 5 = 25 marks total).",
          "Recall why HL Paper 2 weighs less than SL Paper 2 (because HL adds the 20% HL Essay).",
        ],
        modelAnswer:
          "Under the May 2026 structure, Paper 2 totals 25 marks divided evenly across five 5-mark criteria: Criterion A (Knowledge, understanding and interpretation = 5), Criterion B1 (Analysis and evaluation = 5), Criterion B2 (Comparison and contrast = 5), Criterion C (Focus and organisation = 5), and Criterion D (Language = 5). Although SL and HL candidates sit the identical 105-minute closed-book exam, it carries 35% of the final grade at SL versus 25% at HL.",
        markScheme: [
          {
            point: "States 25 marks total and accurately lists all five 5-mark criteria (A: 5, B1: 5, B2: 5, C: 5, D: 5).",
            keywords: ["25", "b1", "b2", "comparison", "knowledge"],
          },
          {
            point: "Accurately states the weighting split: 35% at SL and 25% at HL (for the identical 105-minute closed-book paper).",
            keywords: ["35%", "25%", "105-minute", "closed-book"],
          },
        ],
        commonError:
          "Confusing Paper 2's May 2026 25-mark five-criterion split (A, B1, B2, C, D) with Paper 1's 20-mark four-criterion grid, or reversing the SL (35%) and HL (25%) Paper 2 weightings.",
      },
      {
        id: "7-paper1-paper2-mastery-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "paper2-comparative-prompts",
        marks: 2,
        question:
          "During the opening minutes of **Paper 2**, a candidate must choose **1 of 4 unseen prompts** for their two studied works. Explain **two** strategic selection criteria that reliably outperform simply grabbing the prompt with the most familiar keyword.",
        hints: [
          "Think about May 2026 Criterion B1 and B2: which prompt invites sharp *authorial craft and form divergence*, not merely superficial plot matching?",
          "Think about Criterion A: which prompt gives you space to interrogate a tension, assumption, or ambiguity across both works?",
        ],
        modelAnswer:
          "First, choose the prompt that opens richest comparative craft contrast across both texts — allowing you to evaluate how each author's distinct formal conventions (such as staging versus narrative focalisation) shape divergent reader effects for Criteria B1 and B2 rather than merely retelling parallel plots. Second, favour a prompt containing a productive conceptual tension or debatable premise that your two works can complicate and qualify, unlocking perceptive Criterion A nuance instead of predictable agreement.",
        markScheme: [
          {
            point: "Prioritises prompts enabling rich authorial craft and medium-specific divergence across both works (Criteria B1 and B2).",
            keywords: ["craft", "conventions", "divergent", "b1", "b2"],
          },
          {
            point: "Prioritises prompts offering a debatable conceptual tension or assumption that both works can interrogate and qualify (Criterion A).",
            keywords: ["debatable", "premise", "qualify", "complicate", "nuance"],
          },
        ],
        commonError:
          "Picking a prompt solely because both novels contain a literal topic word (e.g. 'journeys'), only to discover halfway through writing that the prompt offers thin craft contrast.",
      },
      {
        id: "7-paper1-paper2-mastery-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "paper2-comparative-prompts",
        marks: 3,
        question:
          "Inspect this **HL** student's draft DP2 assessment map across **13 studied works**:\n\n- **Individual Oral (40 marks, 10+5 min):** Work 1 (English Novel) + Work 2 (Translated Play).\n- **HL Essay (20 marks, 1,200–1,500 words):** Work 3 (English Poetry Collection).\n- **Planned Paper 2 shortlist:** *Only* Work 3 (English Poetry Collection) and Work 4 (Translated Novel).\n\nDiagnose **two** regulatory or strategic flaws in this shortlist and recommend a compliant, resilient Paper 2 preparation plan.",
        hints: [
          "Check the strict non-overlap work rule against Work 3 (already locked by the HL Essay).",
          "Check how many eligible works remain (13 − 2 − 1 = 10) and why revising only two texts leaves zero hedge against awkward unseen prompts.",
        ],
        modelAnswer:
          "First, including Work 3 violates the mandatory IB non-overlap regulation: at Higher Level, neither the two Individual Oral works nor the HL Essay text may be reused in Paper 2, so Work 3 is strictly ineligible and risks forfeited credit. Second, preparing only two works leaves the candidate dangerously exposed if none of the four unseen prompts fits that single rigid pair cleanly. Because ten non-overlapping texts remain eligible (13 − 2 − 1 = 10), the student should drop Work 3 immediately and revise three versatile, non-overlapping works — ideally spanning distinct literary forms or eras — generating three flexible pairings on exam day.",
        markScheme: [
          {
            point: "Identifies the regulatory breach: Work 3 is permanently locked out by the HL Essay under the absolute IB non-overlap rule.",
            keywords: ["non-overlap", "ineligible", "violates", "forfeited", "locked"],
          },
          {
            point: "Identifies the strategic risk of preparing only two texts (zero flexibility across four unseen prompts).",
            keywords: ["exposed", "rigid", "flexibility", "unseen"],
          },
          {
            point: "Calculates 10 remaining eligible HL works (13 − 2 − 1) and recommends revising 3 versatile non-overlap works (yielding 3 flexible pairings).",
            keywords: ["ten", "three versatile", "distinct", "pairings"],
          },
        ],
        commonError:
          "Assuming that only Individual Oral works are barred from Paper 2 and forgetting that Higher Level candidates must also exclude their HL Essay work.",
      },
      {
        id: "7-paper1-paper2-mastery-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "paper2-comparative-prompts",
        marks: 4,
        question:
          "Deconstruct this unseen Paper 2 prompt using all four steps of the **C-A-F-E** method (*Command → Assumptions → Form divergence → Evidence*):\n\n> *'In what ways and to what effect do two works you have studied portray silence as a form of power rather than helplessness?'*",
        hints: [
          "C: Unpack BOTH halves of 'In what ways' (authorial/formal craft) and 'to what effect' (reader/audience impact).",
          "A: Interrogate the either/or binary ('power rather than helplessness') — can silence signal coercive authority in one character yet desperate self-preservation or defeat in another?",
          "F & E: Show how distinct mediums stage silence differently (e.g. theatrical pauses vs narrative withholding/ellipsis) and what compact closed-book evidence supports those points.",
        ],
        modelAnswer:
          "Command: 'In what ways' mandates evaluating explicit authorial techniques (Criterion B1/B2), while 'to what effect' requires tracing their exact ethical, emotional, or political impact on audiences. Assumptions: interrogate the prompt's tidy either/or binary — silence is rarely pure triumph or pure defeat; it can operate as institutional intimidation in one figure, fragile defiance in another, or traumatic paralysis whose power remains bitterly ambiguous. Form divergence: compare how distinct literary mediums construct silence differently — for example, live dramatic pauses and mute stage business making absence physically palpable on stage versus prose ellipsis, narrative omission, or unreliable evasion trapping readers inside unspoken denial. Evidence: anchor these comparative movements with crisp 2–6 word closed-book micro-quotations, pivotal silent turning points (such as climactic refusals or muted endings), and signature craft patterns across both studied works.",
        markScheme: [
          {
            point: "Command: separates 'In what ways' (authorial/formal craft) from 'to what effect' (emotional/ethical impact on audiences).",
            keywords: ["techniques", "impact", "ethical", "audiences"],
          },
          {
            point: "Assumptions: interrogates the either/or binary ('power rather than helplessness'), noting ambiguity, coercion, defiance, or paralysis.",
            keywords: ["binary", "intimidation", "paralysis", "ambiguous", "defiance"],
          },
          {
            point: "Form divergence: contrasts how different mediums enact silence (e.g. live dramatic pauses/stage business vs prose ellipsis/narrative withholding).",
            keywords: ["pauses", "palpable", "ellipsis", "omission", "evasion"],
          },
          {
            point: "Evidence: specifies sustainable closed-book evidence (2–6 word micro-quotations, pivotal turning points, muted endings) rather than long speeches.",
            keywords: ["micro-quotations", "turning points", "endings", "pivotal"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (4 marks)",
            marks: [4, 4],
            descriptor:
              "Executes all four C-A-F-E stages rigorously: decodes dual command, dismantles the binary assumption, differentiates medium craft, and specifies closed-book evidence.",
          },
          {
            band: "Band 3–4 (2–3 marks)",
            marks: [2, 3],
            descriptor:
              "Covers most C-A-F-E steps accurately, though assumption interrogation or form-specific contrast stays somewhat general.",
          },
          {
            band: "Band 1–2 (0–1 marks)",
            marks: [0, 1],
            descriptor:
              "Agrees simply that silence is powerful without addressing craft mechanisms, medium divergence, or closed-book evidence.",
          },
        ],
        commonError:
          "Accepting the prompt's binary uncritically ('both texts prove silence is powerful') and ignoring how theatrical silence and prose silence operate through completely different craft mechanisms.",
      },
      {
        id: "7-paper1-paper2-mastery-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "paper2-comparative-prompts",
        marks: 4,
        question:
          "Under the **May 2026 25-mark Paper 2** rubric, distinguish sharply between **Criterion B1 (Analysis & Evaluation = 5)** and **Criterion B2 (Comparison & Contrast = 5)**, and illustrate with a concrete script profile how a candidate can score high in **B1** while stalling in **Band 2–3** on **B2**.",
        hints: [
          "Define B1's exact scope (depth and evaluative precision of how each author's stylistic, structural, and formal choices construct meaning).",
          "Define B2's exact scope (sustained, insightful evaluation of similarities and differences between the two works' ideas and authorial craft).",
          "Sketch a realistic block-essay profile (e.g. strong individual close reading of Work 1 and Work 2 in isolated halves, yielding B1 = 4–5 but B2 = 2–3).",
        ],
        modelAnswer:
          "Criterion B1 (5 marks) measures how rigorously and evaluatively a candidate analyses each individual writer's textual features — diction, structure, imagery, staging, or focalisation — tracing how specific choices generate meaning. Criterion B2 (5 marks) assesses a distinct skill: how incisively and consistently the candidate places both works into comparative dialogue, illuminating both convergence and sharp divergence in ideas and authorial craft. Because the May 2026 rubric separates these two strands cleanly, a skilled close reader who writes a block-by-block essay — delivering rich analysis of Play A across pages 1–2 and equally strong close reading of Novel B across pages 3–4, linked only by a token closing remark — can earn 4 or 5 out of 5 in B1 yet stall at 2 or 3 in B2. Unlocking top marks in both strands requires integrated point-by-point movements where micro-craft from Work 1 immediately illuminates or counterpoints Work 2.",
        markScheme: [
          {
            point: "Accurately defines Criterion B1 as evaluating how each author's specific stylistic, structural, or formal features shape meaning.",
            keywords: ["textual features", "focalisation", "individual", "rigorously"],
          },
          {
            point: "Accurately defines Criterion B2 as sustained evaluation of similarities and differences (convergence and divergence) across both works.",
            keywords: ["dialogue", "convergence", "divergence", "distinct skill"],
          },
          {
            point: "Illustrates a realistic high-B1 / low-B2 profile (perceptive standalone close reading walled into block-by-block halves with token closing links).",
            keywords: ["block-by-block", "token", "halves", "isolated"],
          },
          {
            point: "Specifies the structural remedy: integrated point-by-point movements putting both authors' craft into direct analytical counterpoint.",
            keywords: ["integrated", "point-by-point", "counterpoints", "illuminates"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (4 marks)",
            marks: [4, 4],
            descriptor:
              "Crystal-clear separation of B1 vs B2 backed by a realistic diagnostic profile and concrete integrated structural remedy.",
          },
          {
            band: "Band 3–4 (2–3 marks)",
            marks: [2, 3],
            descriptor:
              "Distinguishes craft analysis from comparison accurately, though the concrete profile or integrated fix is less detailed.",
          },
          {
            band: "Band 1–2 (0–1 marks)",
            marks: [0, 1],
            descriptor:
              "Blurs B1 and B2 together or claims strong individual analysis automatically secures top comparison marks.",
          },
        ],
        commonError:
          "Assuming B1 and B2 rise and fall automatically together, failing to recognise that standalone close reading in separate halves earns strong B1 marks while stranding B2 in the lower bands.",
      },
      {
        id: "7-paper1-paper2-mastery-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "rubric-mastery-crit-a-d",
        marks: 4,
        question:
          "Read this Band 3 comparative draft written for a Paper 2 prompt on *isolation and environment*:\n\n> *'Both authors use setting to show the characters feel lonely. In Work 1 the house is dark and empty, which makes the reader sad. In Work 2 the desert is also empty, showing similar isolation.'*\n\nRewrite this draft into a **Band 5 integrated comparative micro-paragraph** (keeping generic labels Work 1 and Work 2 to model transferable craft) that elevates **B1 (craft evaluation)**, **B2 (divergence within similarity)**, and **D (surgical register)**.",
        hints: [
          "Open with a conceptual claim uniting similarity with divergence: e.g. claustrophobic interior enclosure in Work 1 versus exposed, boundless vacancy in Work 2.",
          "Replace flat descriptions ('dark and empty', 'makes the reader sad') with explicit authorial craft mechanisms (lighting/domestic architecture vs vast landscape/scale) and precision pivot connectives ('Conversely', 'Whereas').",
          "Close with a concise synthesis sentence capturing how opposite spatial extremes generate distinct psychological effects.",
        ],
        modelAnswer:
          "While both writers weaponise physical environment to externalise emotional estrangement, Work 1 converts domestic architecture into suffocating confinement whereas Work 2 exploits vast geographic exposure to strip away comforting illusion. In Work 1, dim interior lighting and echoing vacant rooms invert the cultural promise of home, pressing architectural boundaries inward so the audience experiences claustrophobic entrapment rather than mere sadness. Conversely, Work 2 empties the horizon across an arid expanse whose harsh glare eliminates hiding places, shrinking human agency against indifferent scale. Placed in dialogue, these opposite spatial grammars prove that isolation operates just as ruthlessly through sealed domestic enclosure as through boundless wilderness.",
        markScheme: [
          {
            point: "Opens with a conceptual comparative claim showing divergence within similarity (claustrophobic domestic confinement vs exposed vast emptiness).",
            keywords: ["estrangement", "confinement", "exposure", "weaponise"],
          },
          {
            point: "Evaluates craft mechanism and psychological/audience effect in Work 1 (lighting, architectural inversion, claustrophobic entrapment).",
            keywords: ["inversion", "invert", "claustrophobic", "entrapment", "inward"],
          },
          {
            point: "Uses a precision pivot ('Conversely') to contrast Work 2's divergent spatial craft (boundless horizon, harsh glare, indifferent scale).",
            keywords: ["conversely", "horizon", "glare", "indifferent", "shrinking"],
          },
          {
            point: "Sustains Band 5 surgical register and lands a cohesive closing synthesis sentence unifying both spatial extremes.",
            keywords: ["grammars", "ruthlessly", "enclosure", "wilderness"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (4 marks)",
            marks: [4, 4],
            descriptor:
              "Exemplary integrated Band 5 rewrite turning flat thematic equivalence into contrasting spatial craft with surgical verbs and closing synthesis.",
          },
          {
            band: "Band 3–4 (2–3 marks)",
            marks: [2, 3],
            descriptor:
              "Upgrades vocabulary and contrasts house vs desert clearly, though craft mechanisms or closing synthesis stay somewhat brief.",
          },
          {
            band: "Band 1–2 (0–1 marks)",
            marks: [0, 1],
            descriptor:
              "Rewords the Band 3 draft slightly while keeping 'both settings are empty and show loneliness'.",
          },
        ],
        commonError:
          "Upgrading a few adjectives ('gloomy house', 'barren desert') while still arguing that both settings produce the exact same 'similar isolation' without contrasting claustrophobia against agoraphobic exposure.",
      },
      {
        id: "7-paper1-paper2-mastery-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "paper2-comparative-prompts",
        marks: 4,
        question:
          "At **minute 55** of the **105-minute Paper 2** exam (with 50 minutes remaining), a candidate pauses to audit their draft and discovers two warning signs: (1) their first two body paragraphs compare thematic ideas well yet barely evaluate authorial craft, and (2) they have written 70% on Work 1 and only 30% on Work 2. Outline **four concrete corrective actions** across **Minutes 55–105** to rescue **Criteria B1, B2, C, and D**.",
        hints: [
          "Protect the remaining writing window (minutes 55–95) AND keep the final 10-minute audit (minutes 95–105) intact.",
          "Plan how Movements 3 and 4 can rebalance toward Work 2's craft first, weave medium-specific micro-quotations and comparative pivots, and land a synthesis conclusion.",
        ],
        modelAnswer:
          "First, launch Movement 3 immediately with Work 2 leading the conceptual claim, reversing the 70/30 skew so overall coverage rebounds toward an equitable 50/50 split for Criterion C. Second, anchor every remaining paragraph firmly in Criterion B1 craft evaluation by embedding memorised 2–6 word micro-quotations, structural turning points, and medium-specific choices (such as focalisation, staging, or lineation) rather than plot parallels. Third, embed explicit mid-paragraph comparative pivots (*whereas, conversely, by contrast*) that evaluate how Work 2's formal choices reshape or undercut Work 1's effects, recovering Criterion B2 comparative depth. Fourth, stop drafting new body points by minute 95 so minutes 95–105 secure a synthesis conclusion explicitly resolving the prompt's keywords alongside a fast Criterion D verb polish.",
        markScheme: [
          {
            point: "Rebalances essay weighting by letting Work 2 lead Movement 3 to repair the 70/30 skew toward 50/50 coverage (Criterion C).",
            keywords: ["leading", "reversing", "equitable", "50/50", "skew"],
          },
          {
            point: "Injects closed-book craft evidence (2–6 word micro-quotations, structural pivots, medium-specific features) to rescue Criterion B1.",
            keywords: ["micro-quotations", "structural turning points", "focalisation", "lineation"],
          },
          {
            point: "Adds calibrated mid-paragraph pivots contrasting how each author's formal choices diverge in effect to rescue Criterion B2.",
            keywords: ["whereas", "conversely", "undercut", "reshape"],
          },
          {
            point: "Protects minutes 95–105 to complete a prompt-aligned synthesis conclusion and perform a surgical verb proofread (Criteria C and D).",
            keywords: ["minute 95", "synthesis conclusion", "polish", "verb"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (4 marks)",
            marks: [4, 4],
            descriptor:
              "Four concrete, time-disciplined mid-exam recovery steps explicitly mapped onto B1, B2, C, and D within minutes 55–105.",
          },
          {
            band: "Band 3–4 (2–3 marks)",
            marks: [2, 3],
            descriptor:
              "Sensible recovery advice covering balance and techniques, with slightly less precision on comparative pivots or final 10-minute timing.",
          },
          {
            band: "Band 1–2 (0–1 marks)",
            marks: [0, 1],
            descriptor:
              "Suggests crossing out the first two paragraphs and starting over, which causes catastrophic time failure.",
          },
        ],
        commonError:
          "Panicking at minute 55 and rewriting earlier paragraphs from scratch, which wastes twenty minutes and destroys both the conclusion and the final 10-minute audit.",
      },
      {
        id: "7-paper1-paper2-mastery-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "paper2-comparative-prompts",
        marks: 5,
        question:
          "Moderate this **May 2026 25-mark Paper 2** script based on a senior examiner's report:\n\n> *'The opening page devotes 200 words to nineteenth-century textbook social history with no literary references. Pages 2–4 offer sharp closed-book micro-quotations and perceptive staging analysis of Play A. Page 5 offers two hurried, plot-heavy paragraphs on Novel B before ending abruptly mid-sentence.'*\n\nEvaluate the exact rubric damage across **Criteria A, B1, B2, and C**, and prescribe a **concrete structural redesign**.",
        hints: [
          "Diagnose all four distinct exam mistakes embedded in the report: standalone 'history-essay dump', severe 75/25 work imbalance + block structure, plot-summary drift on Novel B, and abrupt non-conclusion.",
          "Map each flaw accurately onto May 2026 criteria: A (5), B1 (5), B2 (5), and C (5).",
          "Prescribe a disciplined 15+80+10 redesign with integrated 50/50 point-by-point movements and context woven strictly into craft.",
        ],
        modelAnswer:
          "This script compounds four major Paper 2 traps simultaneously. Under Criterion A (5), rich comprehension of Play A is dragged down by thin, descriptive plot recall on Novel B and an unanchored 200-word history dump that fails to interpret literary implications. Under Criterion B1 (5), perceptive theatrical close reading of Play A cannot offset the complete absence of narrative craft evaluation (focalisation, pacing, diction) in Novel B. Under Criterion B2 (5), walling the works into separate pages eliminates active comparative interplay, capping comparison in the lowest bands. Under Criterion C (5), the standalone historical opener, lopsided 75/25 weighting, and abrupt mid-sentence cutoff shatter focus, balance, and cohesion. Redesigning the essay starts with a 15-minute Comparative T-Matrix mapping three integrated point-by-point movements where Play A's stagecraft directly counterpoints Novel B's prose narration at 50/50 parity, folding brief contextual pressures strictly into authorial craft sentences while protecting minutes 95–105 to land a finished synthesis conclusion.",
        markScheme: [
          {
            point: "Evaluates Criterion A damage: unanchored historical summary plus superficial plot recall on Novel B diluting interpretive depth.",
            keywords: ["unanchored", "history dump", "superficial", "interpretive"],
          },
          {
            point: "Evaluates Criterion B1 damage: strong staging craft on Play A cannot compensate for zero prose craft analysis on Novel B.",
            keywords: ["offset", "narrative craft", "focalisation", "absence"],
          },
          {
            point: "Evaluates Criterion B2 damage: separating the works onto isolated pages destroys ongoing comparative interplay.",
            keywords: ["walling", "interplay", "lowest bands", "isolating"],
          },
          {
            point: "Evaluates Criterion C damage: irrelevant historical opener, extreme 75/25 imbalance, and abrupt mid-sentence cutoff breaking cohesion.",
            keywords: ["lopsided", "cutoff", "balance", "shatter"],
          },
          {
            point: "Prescribes an integrated 15+80+10 T-Matrix redesign achieving 50/50 parity, craft-tethered context, and a completed synthesis conclusion.",
            keywords: ["t-matrix", "parity", "tethered", "folding", "95–105"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5 marks)",
            marks: [5, 5],
            descriptor:
              "Incisive moderation diagnosing all four flaws precisely across May 2026 A, B1, B2, and C, paired with a disciplined integrated redesign.",
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor:
              "Identifies imbalance, history dump, and abrupt ending accurately, though mapping onto B1 vs B2 or redesign timing is slightly briefer.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor:
              "Notes loosely that the student ran out of time on Novel B without distinguishing May 2026 rubric impacts.",
          },
        ],
        commonError:
          "Praising the 200-word historical opener as 'good Criterion A context' when standalone textbook history without textual anchoring actually weakens Criterion C focus and contributes zero Criterion B1 credit.",
      },
      {
        id: "7-paper1-paper2-mastery-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Construct",
        guideRef: "paper2-comparative-prompts",
        marks: 5,
        question:
          "Read this unseen Paper 2 prompt:\n\n> *'To what extent do two works you have studied suggest that memory distorts truth rather than preserving it?'*\n\nConstruct a complete **Band 5 Comparative Planning T-Matrix** (nuanced thesis + 3 integrated point-by-point movements comparing form and craft + synthesis conclusion angle) using two illustrative works clearly tagged `[Example text — not a set text]`: Henrik Ibsen's play *A Doll's House* `[Example text — not a set text]` (Drama) and Kazuo Ishiguro's novel *The Remains of the Day* `[Example text — not a set text]` (Prose Fiction).",
        hints: [
          "Thesis: qualify 'To what extent' — show both how defensive recollection distorts reality AND where buried memories eventually fracture illusion.",
          "Map 3 integrated movements putting Ibsen's naturalist stagecraft/dialogue/props into active dialogue with Ishiguro's unreliable first-person retrospection/euphemisms.",
          "Include a closing synthesis angle contrasting the offstage slamming door against dusk-lit elegiac resignation.",
        ],
        modelAnswer:
          "Thesis: While both Henrik Ibsen's *A Doll's House* `[Example text — not a set text]` and Kazuo Ishiguro's *The Remains of the Day* `[Example text — not a set text]` expose how curated recollection initially distorts painful reality to protect fragile social identities, buried truths nevertheless resurface — propelling Nora toward theatrical rupture in Ibsen's naturalist drama whereas Ishiguro's evasive first-person retrospection keeps Stevens trapped inside belated elegiac recognition. Movement 1 (Mythologising the past as social armour): contrast Torvald and Nora's nostalgic domestic diminutives and concealed macaroons (visible dramatic irony on stage) with Stevens's formal euphemisms around 'dignity' and selective rewriting of Lord Darlington's legacy in prose. Movement 2 (Memory cracking under crisis): pair Krogstad's forged-bond letters and the frantic tarantella dance — physically externalising suppressed history before spectators — against Stevens's digressive chronological evasions whenever recalling his father's collapse or Miss Kenton's grief. Movement 3 (Divergent reckoning with recovered truth): contrast Nora's stark final reassessment of an eight-year illusion culminating in the offstage slamming door against Stevens's quiet dusk reflection on the pier, where painful lucidity arrives too late for emancipation. Synthesis conclusion: comparing live theatrical exposure with intimate unreliable narration reveals that memory acts neither purely as lie nor archive, but as a contested battleground whose ethical outcome depends on whether form forces public confrontation or prolongs solitary self-persuasion.",
        markScheme: [
          {
            point: "Crafts a nuanced 'To what extent' thesis weighing defensive distortion against resurfacing truth and contrasting both forms.",
            keywords: ["curated", "resurface", "rupture", "belated", "emancipation"],
          },
          {
            point: "Movement 1 integrates both works on nostalgic distortion (Ibsen's domestic diminutives/macaroons vs Ishiguro's euphemistic 'dignity').",
            keywords: ["diminutives", "macaroons", "euphemisms", "dignity", "armour"],
          },
          {
            point: "Movement 2 compares medium-specific craft under crisis (Ibsen's tarantella/letters externalising tension vs Ishiguro's digressive narrative evasions).",
            keywords: ["tarantella", "externalising", "digressive", "evasions", "forged-bond"],
          },
          {
            point: "Movement 3 contrasts structural endings (offstage slamming door vs pier dusk reflection) for divergent reader/audience effect.",
            keywords: ["slamming door", "pier", "dusk", "lucidity"],
          },
          {
            point: "Delivers a cohesive synthesis conclusion linking form divergence (theatrical exposure vs unreliable narration) to the prompt's core tension.",
            keywords: ["battleground", "confrontation", "self-persuasion", "unreliable narration"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5 marks)",
            marks: [5, 5],
            descriptor:
              "Complete, deeply integrated Band 5 comparative T-Matrix qualifying 'to what extent' while comparing Drama and Prose craft cleanly in every movement.",
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor:
              "Integrated comparative blueprint referencing both illustrative works accurately, though one movement leans thematic rather than form-specific.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor:
              "Block-by-block plot outline agreeing simplistically that both protagonists misremember the past.",
          },
        ],
        commonError:
          "Agreeing unconditionally that memory 'always distorts truth' without qualifying where painful recollection breaks through illusion, or failing to contrast Ibsen's visible stagecraft with Ishiguro's unreliable first-person prose.",
      },
      {
        id: "7-paper1-paper2-mastery-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "rubric-mastery-crit-a-d",
        marks: 6,
        question:
          "Write **one complete Band 5 integrated point-by-point comparative body paragraph** (following *Shared Conceptual Angle → Work 1 Craft → Precision Pivot → Work 2 Divergence → Synthesis*) comparing how these two original unseen extracts from **Drama** and **Prose Fiction** expose **the fragile illusion of domestic authority**:\n\n- **Extract A (Drama):**\n> *[A heavy mahogany dining room. Overhead, one bulb flickers intermittently. ARTHUR stands at the head of the table tapping a silver spoon against his water glass; his two grown daughters remain seated silently, eyes fixed on the folded napkins. A loud crack echoes from the floorboards under Arthur's boot.]*\n> *ARTHUR: While you sit beneath my roof, we dine at seven sharp.*\n> *[Pause. Neither daughter lifts her fork. The bulb flickers out for two full seconds.]*\n\n- **Extract B (Prose Fiction):**\n> *Grandfather still signed every household grocery docket in fountain pen, insisting no ledger stayed honest in pencil. Yet whenever my grandmother balanced the actual tin box behind the pantry curtain, she quietly erased his rounded totals with a thumb-worn rubber and pencilled the real debt beside them in tiny, slanted figures he never cared to put on his spectacles to read.*",
        hints: [
          "Conceptual Angle: both extracts expose patriarchal household command as brittle performance — yet Drama stages overt public confrontation while Prose Fiction unveils quiet subversive irony.",
          "Extract A (Drama): evaluate vertical proxemics ('head of the table'), acoustic cues ('tapping a silver spoon', cracking floorboard beneath his boot), declarative imperative ('my roof'), and theatrical blackout ('bulb flickers out', motionless refusal of forks).",
          "Precision Pivot: bridge seamlessly ('Conversely, whereas Extract A exposes authority through public theatrical deadlock, Extract B...').",
          "Extract B (Prose Fiction): evaluate symbolic writing tools ('fountain pen' permanence vs 'thumb-worn rubber' and 'tiny, slanted' pencil realism), spatial hiding ('behind the pantry curtain'), and narrative irony ('never cared to put on his spectacles').",
          "Synthesis: step back to evaluate how contrasting mediums illuminate different forms of quiet resistance.",
        ],
        modelAnswer:
          "While both extracts unmask patriarchal domestic authority as a brittle performance sustained by ritual rather than genuine command, Extract A stages an overt standoff through theatrical space and lighting whereas Extract B dismantles masculine prestige quietly through focalised domestic irony. In Extract A, Arthur claims hierarchical dominance visually by standing at the 'head of the table' and issuing a sharp acoustic summons ('tapping a silver spoon'), yet his literal foundation betrays him when a 'loud crack' sounds beneath his boot. Following his possessive imperative ('beneath my roof'), his daughters' motionless refusal to lift their forks weaponises stage silence, and the overhead bulb flickering into a two-second blackout visually extinguishes his authority before the audience's eyes. Conversely, whereas Extract A confronts control through visible theatrical deadlock, Extract B hollows out household patriarchy covertly behind the scenes through contrasting writing implements and narrative distance. Grandfather's pompous insistence on a permanent 'fountain pen' equates masculine ceremony with truth, yet the narrator's crisp pivot ('Yet whenever') shifts focus 'behind the pantry curtain', where grandmother's 'thumb-worn rubber' and 'tiny, slanted' pencil figures embody unglamorous economic reality; the closing ironic understatement that he 'never cared to put on his spectacles' exposes wilful blindness preserving his cherished myth. Placed side by side, these mediums reveal two sharply distinct anatomies of quiet defiance: theatre turns passive stillness and darkening light into collective public rebuttal, whereas prose focalisation invites readers into intimate complicity with invisible domestic labour that outlasts ceremonial power.",
        markScheme: [
          {
            point: "Opens with a Band 5 conceptual angle asserting divergence within similarity (overt theatrical standoff vs covert focalised irony).",
            keywords: ["patriarchal", "brittle", "standoff", "covert", "unmask"],
          },
          {
            point: "Analyses Extract A's theatrical proxemics, sound cues, and symbolic flaw (head of table, spoon tapping, cracking floorboard beneath boot).",
            keywords: ["hierarchical", "summons", "foundation", "betrays", "visually"],
          },
          {
            point: "Evaluates Extract A's stage silence and lighting blackout (daughters' stillness and two-second darkness extinguishing Arthur's claim).",
            keywords: ["motionless", "weaponises", "blackout", "extinguishes"],
          },
          {
            point: "Deploys a calibrated mid-paragraph pivot ('Conversely, whereas...') shifting cleanly from Drama's public deadlock into Prose Fiction's covert irony.",
            keywords: ["conversely", "deadlock", "hollows out", "implements"],
          },
          {
            point: "Analyses Extract B's contrasting diction/props (fountain pen ceremony vs thumb-worn rubber/pencil behind pantry curtain) and closing ironic blindness.",
            keywords: ["pompous", "unglamorous", "wilful blindness", "cherished myth"],
          },
          {
            point: "Lands a cohesive closing synthesis evaluating how live theatrical rebuttal contrasts with prose focalisation and intimate reader complicity.",
            keywords: ["anatomies", "rebuttal", "complicity", "ceremonial"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5–6 marks)",
            marks: [5, 6],
            descriptor:
              "Exemplary single-paragraph Band 5 comparative synthesis balancing Drama stagecraft against Prose focalised irony with seamless pivoting and closing synthesis.",
            indicators: [
              "Establishes divergence within similarity from the opening claim",
              "Evaluates proxemics, sound, silence, and lighting in Extract A alongside symbolic props and narrative irony in Extract B",
              "Closes with sharp cross-medium synthesis",
            ],
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor:
              "Integrated comparative paragraph with relevant details from both extracts, though medium-specific evaluation (blackout/proxemics or narrative irony) or closing synthesis is thinner.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor:
              "Summarises both stern older men descriptively or treats both extracts in isolated blocks without evaluating form.",
          },
        ],
        commonError:
          "Noting only that both older men are stubborn while overlooking how Extract A's cracking floorboard and two-second blackout visually dismantle authority on stage whereas Extract B's fountain pen versus erased pencil exposes wilful self-deception through narrative irony.",
      },
    ],
  },
];
