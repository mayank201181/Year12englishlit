// ---------------------------------------------------------------------------
// Topic 6: The 7 Central Concepts & Global Issues — Additional Written Papers (2 × 10 = 20)
// IB Diploma English A: Literature (SL & HL, First Assessment 2021 · May 2026 P2 Rubric)
// Strict Non-Prescriptive Text Policy: ZERO set texts assumed. Every named
// published work/author carries `[Example text — not a set text]`.
// ---------------------------------------------------------------------------
import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Conceptual Lenses, Fields & Global Issue Architecture (10 Qs)
  // =========================================================================
  {
    id: "6-concepts-global-issues-p3",
    title: "Written Paper 3 — Conceptual Lenses, Fields & Global Issue Architecture",
    level: "SL",
    questions: [
      {
        id: "6-concepts-global-issues-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        marks: 2,
        commandTerm: "Distinguish",
        guideRef: "seven-central-concepts",
        question:
          "Distinguish **Creativity** from **Transformation** as IB Central Concepts when analysing a modern stage play that reworks an ancestral folktale through experimental lighting and hybrid chorus staging (2 marks).",
        modelAnswer:
          "Creativity interrogates artistic invention and convention-breaking — examining how unconventional theatrical design, genre-blending, or metafictional devices use imagination as critique or liberation. Transformation, by contrast, tracks irreversible shift and intertextual adaptation — examining how rewriting an older narrative across time mutates its core values, character arcs, or structural motifs.",
        markScheme: [
          {
            point: "Defines Creativity around artistic invention, stretching or disrupting literary conventions, and imaginative experimentation.",
            keywords: ["invention", "convention-breaking", "genre-blending", "metafictional", "imagination"],
          },
          {
            point: "Defines Transformation around irreversible change, intertextual adaptation, and how rewriting alters an older text's meaning or motifs.",
            keywords: ["irreversible", "adaptation", "rewriting", "mutates", "motifs"],
          },
        ],
        commonError:
          "Treating Creativity and Transformation as interchangeable synonyms for 'changing an old story' instead of separating formal innovation from intertextual shift in meaning.",
        hints: [
          "Link one concept to *how the playwright disrupts artistic conventions*, and the other to *how rewriting alters inherited meaning across time*.",
          "Check the distinct formal clues listed for each concept in Section 1 of the guide.",
        ],
      },
      {
        id: "6-concepts-global-issues-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        marks: 2,
        commandTerm: "Explain",
        guideRef: "five-fields-of-inquiry",
        question:
          "Explain TWO reasons why an IB Literature candidate should use the **5 Fields of Inquiry** solely as brainstorming springboards rather than declaring an official Field title as their final Individual Oral Global Issue (2 marks).",
        modelAnswer:
          "First, every official Field is an enormous umbrella domain far too vast to sustain tight ten-minute close-reading, inviting scattered commentary rather than sharp analysis of a concrete human tension. Second, examiners award zero extra marks for reciting Field titles — the five categories are explicitly non-exhaustive and overlapping compass points designed to help candidates narrow toward an arguable, locally felt mechanism.",
        markScheme: [
          {
            point: "Explains that a broad Field umbrella is too vast/unfocused to anchor rigorous ten-minute literary analysis of a specific mechanism.",
            keywords: ["umbrella", "vast", "scattered", "ten-minute", "mechanism"],
          },
          {
            point: "Notes that naming a Field earns no rubric credit and that Fields are non-exhaustive, overlapping starting compass points.",
            keywords: ["zero extra marks", "non-exhaustive", "overlapping", "compass"],
          },
        ],
        commonError:
          "Opening an Individual Oral by declaring 'My Global Issue is Culture, identity and community' under the false belief that repeating official IBO category wording scores Criterion A or C credit.",
        hints: [
          "Consider both the practical timing problem (10 minutes) and how IB rubrics actually treat Field names.",
          "Recall whether the five categories are meant to be final titles or starting compass points.",
        ],
      },
      {
        id: "6-concepts-global-issues-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 3,
        commandTerm: "Analyse",
        guideRef: "seven-central-concepts",
        question:
          "Read this original unseen prose passage:\n\n> *\"Tell the minister the well water tastes of rust and dead reeds,\" the farmer urged. Clearing his throat, the official interpreter bowed smoothly and assured the minister that the villagers were deeply grateful for the ministry's recent borehole inspection.*\n\nAnchored strictly in **Communication**, analyse how THREE distinct authorial choices expose language as an instrument of institutional silencing (3 marks).",
        modelAnswer:
          "First, juxtaposing the farmer's stark sensory diction ('rust and dead reeds') against the interpreter's sterile bureaucratic praise exposes a deliberate translation gap that erases material suffering. Second, shifting from urgent direct speech into reported indirect speech strips the villager of audible agency, enacting institutional filtering on the syntactic level. Third, polite kinetic cues ('clearing his throat', 'bowed smoothly') deploy ritualised euphemism and deferential staging to disguise active censorship as harmless courtesy.",
        markScheme: [
          {
            point: "Analyses the stark lexical contrast / translation gap between the farmer's visceral sensory imagery ('rust and dead reeds') and the interpreter's polite bureaucratic praise.",
            keywords: ["translation gap", "sensory", "juxtaposing", "bureaucratic", "erases"],
          },
          {
            point: "Analyses the syntactic shift from direct urgent dialogue into mediated reported speech stripping the villager of voice/agency.",
            keywords: ["direct speech", "reported", "indirect", "agency", "syntactic"],
          },
          {
            point: "Analyses deferential physical cues ('clearing his throat', 'bowed smoothly') and euphemistic polish disguising censorship as courtesy.",
            keywords: ["euphemism", "deferential", "censorship", "courtesy", "disguise"],
          },
        ],
        commonError:
          "Merely retelling that the interpreter lies to the minister without unpacking the sensory diction contrast, the shift from direct to reported speech, or the polished bodily cues.",
        hints: [
          "Compare how the farmer speaks (quoted sensory urgency) with how the interpreter renders it (indirect bureaucratic smoothing).",
          "Look closely at physical gestures ('clearing his throat', 'bowed smoothly') as communicative performance masking distortion.",
        ],
      },
      {
        id: "6-concepts-global-issues-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 3,
        commandTerm: "Apply",
        guideRef: "narrowing-global-issues",
        question:
          "Apply BOTH the **Two-Continent Swap Test** and the **Kitchen-Table Test** to audit this draft Individual Oral Global Issue:\n\n> *\"How European Union central-bank interest-rate decisions alter sovereign bond yields across eurozone capitals.\"*\n\nDiagnose which mandatory IB gates fail and compose ONE repaired Band-5 Global Issue that passes all three gates (3 marks).",
        modelAnswer:
          "Under the Two-Continent Swap Test, this wording fails transnational reach because pinning it to the European Union and eurozone capitals fences it inside one geopolitical bloc so a text from Asia or Latin America cannot share it cleanly. Under the Kitchen-Table Test, it fails everyday local impact because central-bank bond yields remain trapped in abstract macroeconomic jargon detached from lived human scenes. Repaired Band-5 Global Issue: How sudden financial austerity and debt insecurity erode parental dignity and mutual solidarity inside ordinary working households.",
        markScheme: [
          {
            point: "Applies the Two-Continent Swap Test to flag failure of transnational reach (locked to the EU/eurozone bloc).",
            keywords: ["transnational", "bloc", "fences", "eurozone", "latin america"],
          },
          {
            point: "Applies the Kitchen-Table Test to flag failure of everyday local impact (abstract macroeconomic policy jargon).",
            keywords: ["everyday", "local", "macroeconomic", "abstract", "jargon"],
          },
          {
            point: "Crafts a sharp, active-verb repaired Global Issue with wide-scale reach, zero regional lock-in, and intimate household impact.",
            keywords: ["austerity", "insecurity", "erode", "dignity", "households"],
          },
        ],
        commonError:
          "Diagnosing only the abstract financial jargon while missing the explicit regional lock-in ('European Union', 'eurozone'), or rewriting into a flat noun phrase like 'Money and families'.",
        hints: [
          "Test two separate flaws: geographic bloc lock-in (Swap Test) AND abstract banking jargon (Kitchen-Table Test).",
          "Use the active-verb formula for your rewrite: How [economic mechanism] + [active verb] + [human impact] + [everyday space].",
        ],
      },
      {
        id: "6-concepts-global-issues-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Evaluate",
        guideRef: "narrowing-global-issues",
        question:
          "Compare these two candidate Individual Oral Global Issues on modern communication:\n- **Draft 1:** *\"Social media and loneliness.\"*\n- **Draft 2:** *\"How curated digital personas erode authentic emotional vulnerability inside ordinary adolescent friendships.\"*\n\nEvaluate how Draft 2 satisfies all three mandatory IB Global Issue gates AND unlocks concrete **Criterion B** close-reading advantages that Draft 1 cannot provide (4 marks).",
        modelAnswer:
          "Draft 2 passes wide-scale significance by addressing pervasive social alienation across youth populations, satisfies transnational reach with zero country or platform lock-in, and anchors everyday local impact inside routine peer conversations. Crucially, its active tension between 'curated personas' and 'emotional vulnerability' functions as a Criterion B magnet: it steers extract selection toward stylistically dense moments of performative diction, abrupt silences, or ironic interior monologue rather than flat exposition. By contrast, Draft 1's passive noun pair provides no causal mechanism, encouraging vague thematic drift and generic plot summaries.",
        markScheme: [
          {
            point: "Verifies Draft 2 cleanly against wide-scale significance and transnational reach (zero national or single-platform lock-in).",
            keywords: ["wide-scale", "transnational", "platform", "populations", "lock-in"],
          },
          {
            point: "Verifies Draft 2 against everyday local impact grounded in intimate daily peer relationships.",
            keywords: ["everyday", "local", "routine", "peer", "conversations"],
          },
          {
            point: "Evaluates the Criterion B advantage: the active tension spotlights concrete craft choices (performative diction, subtext, silences, irony) and guides extract selection.",
            keywords: ["magnet", "extract selection", "performative", "silences", "ironic"],
          },
          {
            point: "Explains why Draft 1's flat noun pair fails analytically (no active mechanism, invites vague drift/summary).",
            keywords: ["passive", "noun pair", "causal", "drift", "summaries"],
          },
        ],
        commonError:
          "Simply stating that Draft 2 'sounds more academic and detailed' without systematically verifying all three IB gates and linking its active tension directly to Criterion B extract choice and craft.",
        hints: [
          "Audit Draft 2 methodically through Gate 1 (Wide-scale), Gate 2 (Transnational), and Gate 3 (Everyday Local).",
          "Then show *specifically* how the contrast between 'curated personas' and 'vulnerability' tells you what literary devices to hunt for inside your ≤40-line extracts.",
        ],
      },
      {
        id: "6-concepts-global-issues-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Analyse",
        guideRef: "seven-central-concepts",
        question:
          "Read this original unseen four-line stanza:\n\n> *Behind museum glass, our grandfathers' cedar masks*\n> *wear neat typed tags — \"Primitive Ritual, Unprovenanced\" —*\n> *while the docent praises their bold geometric patina*\n> *and steps past the hairline crack where a bayonet struck.*\n\nAnalyse how **Representation** and **Culture** operate as distinct conceptual lenses on this stanza, tying each lens to specific authorial choices (4 marks).",
        modelAnswer:
          "Anchored in Representation, the poet exposes how sterile archival diction ('Primitive Ritual, Unprovenanced') and smooth aesthetic jargon ('bold geometric patina') mediate violent colonial looting into tasteful gallery beauty, while the docent stepping past the bayonet crack enacts deliberate historical omission. Anchored in Culture, the stanza interrogates the collision between sacred ancestral heritage — signalled by the possessive communal phrase 'our grandfathers' cedar masks' — and institutional Western exhibition norms that sever living ritual objects from collective memory behind glass. Together, Representation critiques the distorting language of display, whereas Culture examines the competing social systems of inheritance and dispossession.",
        markScheme: [
          {
            point: "Applies Representation to interrogate how sanitised catalogue/aesthetic diction ('Primitive Ritual', 'geometric patina') distorts and aestheticises violence.",
            keywords: ["archival", "mediate", "aesthetic", "looting", "sanitised"],
          },
          {
            point: "Links Representation to narrative/visual omission ('steps past the hairline crack where a bayonet struck').",
            keywords: ["omission", "bayonet", "erasure", "stepping past", "historical"],
          },
          {
            point: "Applies Culture to examine the clash between ancestral communal ritual ('our grandfathers' cedar masks') and institutional museum norms.",
            keywords: ["ancestral", "communal", "exhibition", "heritage", "norms"],
          },
          {
            point: "Clearly articulates the conceptual boundary separating Representation (linguistic/aesthetic mediation) from Culture (shared customs and power systems).",
            keywords: ["distorting", "display", "dispossession", "competing", "inheritance"],
          },
        ],
        commonError:
          "Blending both concepts into one general paragraph about colonialism without showing how Representation targets mediating language/omission while Culture targets contested heritage and institutional codes.",
        hints: [
          "Focus Representation on *how words and omissions frame reality* ('neat typed tags', 'geometric patina', stepping past the bayonet crack).",
          "Focus Culture on *contested communal memory and social institutions* ('our grandfathers' cedar masks' trapped behind museum glass).",
        ],
      },
      {
        id: "6-concepts-global-issues-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Examine",
        guideRef: "five-fields-of-inquiry",
        question:
          "A candidate plans to pair an original English memoir about a rural clinic dismantled by for-profit hospital investors with a translated short-story collection about mountain elders protesting an unregulated limestone quarry. Identify the **TWO intersecting Fields of Inquiry**, craft **ONE unified transnational Global Issue** uniting both works, and explain why ensuring organic fit across Work 2 protects **Criteria A and C** (4 marks).",
        modelAnswer:
          "This pairing sits cleanly at the intersection of Field 5 (Science, technology and the environment — medical access and ecological extraction) and Field 3 (Politics, power and justice — corporate authority and institutional neglect). A sharp unified Global Issue is: How profit-driven institutional expansion strips rural communities of bodily well-being and ancestral landscapes in everyday local life. Checking that this single tension genuinely fits the translated quarry stories organically — rather than forcing a tenuous medical label onto Work 2 — protects Criterion A depth of interpretation and prevents Criterion C focus from fracturing into two unrelated arguments.",
        markScheme: [
          {
            point: "Correctly identifies Field 5 (Science, technology and the environment) as an intersecting anchor.",
            keywords: ["science, technology and the environment", "field 5", "ecological", "extraction", "medical"],
          },
          {
            point: "Correctly identifies Field 3 (Politics, power and justice) as the second intersecting anchor.",
            keywords: ["politics, power and justice", "field 3", "corporate", "institutional", "neglect"],
          },
          {
            point: "Formulates ONE unified, active-verb transnational Global Issue bridging both works without country/era lock-in.",
            keywords: ["profit-driven", "strips", "well-being", "landscapes", "rural communities"],
          },
          {
            point: "Explains how organic relevance to Work 2 prevents contrived analysis (Criterion A) and split focus (Criterion C).",
            keywords: ["organic", "tenuous", "criterion a", "criterion c", "fracturing"],
          },
        ],
        commonError:
          "Crafting a narrow clinic-only Global Issue that leaves the quarry stories feeling shoehorned in, or naming two separate Global Issues (one per work) instead of uniting both under a single shared mechanism.",
        hints: [
          "Match clinical privatisation + quarry extraction to the exact two numbered Fields of Inquiry from C-B-P-A-S.",
          "Make sure your unified sentence accommodates BOTH bodily care/well-being and land/environment under one corporate-power mechanism.",
        ],
      },
      {
        id: "6-concepts-global-issues-p3-q08",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 5,
        commandTerm: "Evaluate",
        guideRef: "narrowing-global-issues",
        question:
          "Evaluate THREE flawed student Global Issue drafts exploring displacement and exile:\n1. *\"Exile and identity\"*\n2. *\"How 1975 Saigon ferry evacuations displaced coastal merchants\"*\n3. *\"How a narrator's broken syntax and non-linear flashbacks evoke homesickness\"*\n\nDiagnose the exact IB flaw in each draft (3 marks), explain why Draft 3 confuses two distinct assessment dimensions (1 mark), and construct ONE unified Band-5 Global Issue repairing their shared human tension cleanly (1 mark) (5 marks).",
        modelAnswer:
          "Draft 1 ('Exile and identity') is far too broad and passive, lacking an active mechanism or everyday local texture to focus a ten-minute close-reading. Draft 2 violates transnational reach by pinning the issue to one historical year (1975), city (Saigon), and occupational group, preventing natural pairing with a work from another culture. Draft 3 fails because broken syntax and non-linear flashbacks are literary craft techniques rather than a real-world human Global Issue experienced in society. Specifically, Draft 3 collapses the official prompt's boundary between the *what* (the societal Global Issue) and the *how* (Criterion B authorial form used to present it). Repaired Band-5 Global Issue: How forced displacement fractures intergenerational memory and belonging inside ordinary migrant households.",
        markScheme: [
          {
            point: "Diagnoses Draft 1 as overly broad/vague (passive noun pair lacking specific mechanism or everyday local focus).",
            keywords: ["broad", "passive", "mechanism", "ten-minute"],
          },
          {
            point: "Diagnoses Draft 2 as failing transnational reach due to single year/city lock-in ('1975', 'Saigon').",
            keywords: ["transnational", "1975", "saigon", "pinning"],
          },
          {
            point: "Diagnoses Draft 3 as mistaking literary craft techniques for a lived societal Global Issue.",
            keywords: ["craft", "techniques", "real-world", "societal"],
          },
          {
            point: "Explains the structural confusion in Draft 3: collapsing the Global Issue (*what* is presented) into Criterion B authorial form (*how* it is presented).",
            keywords: ["collapses", "criterion b", "authorial form", "boundary"],
          },
          {
            point: "Constructs ONE cohesive Band-5 transnational, wide-scale, locally felt active-verb Global Issue repairing the shared tension.",
            keywords: ["forced displacement", "fractures", "intergenerational", "migrant households"],
          },
        ],
        markbands: [
          {
            band: "Band 3 (4–5 marks)",
            marks: [4, 5],
            descriptor: "Accurately diagnoses all three distinct IB flaws, explains the Criterion B form-vs-issue confusion cleanly, and produces a sharp transnational, locally felt Band-5 rewrite.",
            indicators: ["Exact IB gate/flaw diagnosis on all 3 drafts", "Clear what-vs-how prompt distinction", "Active-verb Goldilocks rewrite"],
          },
          {
            band: "Band 2 (2–3 marks)",
            marks: [2, 3],
            descriptor: "Identifies most flaws accurately; explanation of Draft 3 or the final rewrite stays slightly general or leaves mild lock-in.",
            indicators: ["2 accurate diagnoses", "Workable but slightly broad rewrite"],
          },
          {
            band: "Band 1 (1 mark)",
            marks: [1, 1],
            descriptor: "Offers surface critique without applying IB Global Issue properties or craft distinctions.",
            indicators: ["Generic comments", "Rewrite stays vague or plot-locked"],
          },
        ],
        commonError:
          "Accepting Draft 3 as a valid Global Issue simply because it sounds narrow, analytical, and free of country names — forgetting that syntax and flashbacks are Criterion B craft tools rather than a human Global Issue.",
        hints: [
          "Check Draft 1 for breadth, Draft 2 for Gate 2 (Transnational), and Draft 3 for the craft-versus-human-issue confusion.",
          "Recall the official IO prompt: a Global Issue is presented *through* content and form — form itself cannot be the Global Issue.",
        ],
      },
      {
        id: "6-concepts-global-issues-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        marks: 5,
        commandTerm: "Design",
        guideRef: "seven-central-concepts",
        question:
          "An **HL** candidate studying a domestic tragedy about concealed financial ruin wants to write their **HL Essay [HL]** (1,200–1,500 words, 20 marks) anchored in either **Perspective** or **Communication**.\n\nExplain why anchoring to ONE Central Concept prevents chronological act-by-act summary (1 mark), design a Band-5 **Line of Inquiry** tying your chosen concept to concrete dramatic choices (2 marks), map how TWO distinct analytical movements deepen that inquiry (1 mark), and state the exact **non-overlap constraint** this choice imposes on the Individual Oral and **May 2026 Paper 2** (1 mark) (5 marks).",
        modelAnswer:
          "Anchoring to one Central Concept forces every paragraph to argue *how* theatrical craft constructs an abstract tension, making chronological plot retelling structurally impossible. Anchor Concept: Communication. Band-5 Line of Inquiry: How does the playwright deploy interrupted stichomythia, sealed letters as stage props, and strategic pauses to expose domestic communication as a defensive shield that accelerates moral collapse? Movement 1 evaluates how polite euphemisms and overlapping interruptions mask financial panic in early household exchanges; Movement 2 examines how withheld physical letters and climactic stage silences fracture remaining familial trust, moving conceptually from surface evasion to irreversible rupture rather than walking act-by-act. Under the strict IB non-overlap rule, committing this drama to the HL Essay permanently retires it from both the Individual Oral and the 25-mark May 2026 Paper 2 exam.",
        markScheme: [
          {
            point: "Explains how a single conceptual anchor prevents chronological plot retelling by requiring craft-to-tension argumentation.",
            keywords: ["chronological", "retelling", "tension", "impossible", "theatrical craft"],
          },
          {
            point: "Selects ONE clear Central Concept (Communication or Perspective) and frames an open, arguable *how* Line of Inquiry.",
            keywords: ["line of inquiry", "expose", "defensive shield", "moral collapse"],
          },
          {
            point: "Ties the Line of Inquiry explicitly to concrete form-specific dramatic choices (e.g., stichomythia, stage props, pauses, dramatic irony).",
            keywords: ["stichomythia", "stage props", "pauses", "sealed letters"],
          },
          {
            point: "Maps two genuinely conceptual, progressive analytical movements rather than Act 1 / Act 2 chronological summaries.",
            keywords: ["movement 1", "movement 2", "euphemisms", "rupture", "progressive"],
          },
          {
            point: "States the strict non-overlap constraint accurately: the HL Essay work cannot be reused in the Individual Oral or the 25-mark May 2026 Paper 2.",
            keywords: ["non-overlap", "retires", "25-mark", "individual oral", "paper 2"],
          },
        ],
        markbands: [
          {
            band: "Band 3 (4–5 marks)",
            marks: [4, 5],
            descriptor: "Designs an original, craft-anchored conceptual Line of Inquiry with clear progressive movements and accurate HL non-overlap and May 2026 Paper 2 rules.",
            indicators: ["Sharp open 'how' Line of Inquiry", "Medium-specific dramatic devices", "Accurate non-overlap + 25-mark P2 reference"],
          },
          {
            band: "Band 2 (2–3 marks)",
            marks: [2, 3],
            descriptor: "Produces a workable conceptual question and valid non-overlap statement, though movements partly slide toward plot order or generic devices.",
            indicators: ["Relevant concept anchor", "Partly descriptive movements"],
          },
          {
            band: "Band 1 (1 mark)",
            marks: [1, 1],
            descriptor: "Broad thematic prompt or flawed understanding of HL Essay scope and non-overlap rules.",
            indicators: ["Yes/no or plot question", "Missing/inaccurate non-overlap rule"],
          },
        ],
        commonError:
          "Writing a closed yes/no prompt, organising movements chronologically ('Act 1 then Act 2'), or mistakenly assuming an HL Essay work can still be reused in Paper 2 if the exam question differs.",
        hints: [
          "Ensure your Line of Inquiry names concrete dramatic features (pauses, stage props, dramatic irony, interruptions) rather than vague 'literary devices'.",
          "Remember May 2026 Paper 2 is 25 marks (A5/B1:5/B2:5/C5/D5), and the non-overlap rule permanently retires the HL Essay work from BOTH IO and Paper 2.",
        ],
      },
      {
        id: "6-concepts-global-issues-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 6,
        commandTerm: "Discuss",
        guideRef: "seven-central-concepts",
        question:
          "*\"In Band-5 IB Literature commentary, the 7 Central Concepts are verbs in disguise rather than passive labels pasted onto plot.\"*\n\nDiscuss this statement by explaining why passive concept name-dropping stalls an essay in Band 2–3 (2 marks), how activating a concept fuses **Criterion A (Interpretation)** with **Criterion B (Analysis & Evaluation)** (2 marks), and demonstrating a concrete **before-and-after thesis upgrade** grounded in either **Perspective**, **Representation**, or **Transformation** that uncovers a productive tension between content and form (2 marks) (6 marks).",
        modelAnswer:
          "Treating a Central Concept as a passive noun ('This text explores Transformation') stalls commentary in Band 2–3 because it merely pastes a syllabus buzzword onto chronological plot events without explaining *how* meaning is constructed or debated. Worse, piling three or four concepts into one introductory sentence dilutes focus and substitutes name-dropping for genuine interpretive risk. Activating a single concept as a dynamic 'verb in disguise' fuses Criterion A and Criterion B simultaneously: because an analytical *how* claim cannot be answered by plot summary, every paragraph must interrogate specific formal choices (syntax, focalization, stanza framing, or motif shifts) to evaluate *how* authorial craft complicates conceptual significance. For example, consider a weak Band-2 draft: 'This poem explores Transformation through rhyming stanzas to show the speaker starts a new life.' Upgrading it into Band 5: 'By locking the speaker's boastful diction of reinvention inside an unbroken, claustrophobic rhyme scheme with zero metrical release, the poem ironises transformation as illusory self-deception rather than genuine escape.' This revision turns Transformation into an arguable interpretive lens powered directly by productive friction between enthusiastic diction and rigid poetic architecture.",
        markScheme: [
          {
            point: "Explains why passive buzzword name-dropping stalls in Band 2–3 (reduces concepts to decorative labels pasted over plot summary).",
            keywords: ["buzzword", "decorative", "passive", "plot events", "band 2"],
          },
          {
            point: "Notes the secondary trap of stacking multiple concepts into one sentence, diluting analytical focus and depth.",
            keywords: ["piling", "dilutes", "name-dropping", "multiple", "focus"],
          },
          {
            point: "Explains how activating a concept drives Criterion A significance (arguable interpretation that plot retelling cannot answer).",
            keywords: ["arguable", "significance", "criterion a", "cannot be answered"],
          },
          {
            point: "Explains how the same active move fuses Criterion B evaluation (binding concrete formal choices directly to conceptual effect).",
            keywords: ["criterion b", "formal choices", "syntax", "focalization", "evaluate"],
          },
          {
            point: "Supplies a clear before-and-after thesis upgrade anchored in ONE named concept (Perspective, Representation, or Transformation).",
            keywords: ["before", "upgrading", "draft", "ironises", "illusory"],
          },
          {
            point: "Demonstrates productive tension/ironic friction between surface content and literary form inside the upgraded Band-5 claim.",
            keywords: ["friction", "claustrophobic", "rhyme scheme", "diction", "architecture"],
          },
        ],
        markbands: [
          {
            band: "Band 3 (5–6 marks)",
            marks: [5, 6],
            descriptor: "Insightfully diagnoses passive concept traps, articulates the Criterion A/B fusion with precision, and delivers a sharp before-and-after upgrade exposing ironic friction between content and form.",
            indicators: ["Clear buzzword/stacking critique", "Explicit Criterion A + B synergy", "High-craft before/after upgrade with form-content tension"],
          },
          {
            band: "Band 2 (3–4 marks)",
            marks: [3, 4],
            descriptor: "Explains the shift from passive to active concept use clearly and supplies a workable upgrade, though form-content tension or rubric links stay partly implicit.",
            indicators: ["Valid passive vs active contrast", "Upgraded thesis names a device"],
          },
          {
            band: "Band 1 (1–2 marks)",
            marks: [1, 2],
            descriptor: "Offers general advice about avoiding plot summary without concrete conceptual upgrading or rubric grounding.",
            indicators: ["Generic essay tips", "Weak or missing upgraded claim"],
          },
        ],
        commonError:
          "Offering an 'upgraded' thesis that still merely announces a text 'uses imagery to explore Perspective' without naming a specific formal mechanism or exposing an arguable interpretive tension.",
        hints: [
          "Structure your answer in three crisp parts: (1) why passive buzzwords/concept-stacking fail; (2) how active concepts fuse Criteria A & B; (3) a concrete weak-to-strong upgrade.",
          "Recall the guide's 'Think Deeper' insight: Band-5 essays love uncovering ironic tension between what a speaker *claims* conceptually and what the *form* enacts.",
        ],
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: Individual Oral Architecture, Extract Craft & Assessment Mastery (10 Qs)
  // =========================================================================
  {
    id: "6-concepts-global-issues-p4",
    title: "Written Paper 4 — Individual Oral Architecture, Extract Craft & Assessment Mastery",
    level: "SL",
    questions: [
      {
        id: "6-concepts-global-issues-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        marks: 2,
        commandTerm: "State",
        guideRef: "pairing-english-translated-works",
        question:
          "State the official IB English A: Literature Individual Oral compliance boundaries covering (a) **work pairing, extract ceiling, and outline ceiling**, and (b) **recording duration, mark total, and SL vs HL final grade weighting** (2 marks).",
        modelAnswer:
          "Candidates must pair one studied work originally written in English with one studied work in translation, bringing only two clean, unmarked extracts of no more than 40 lines each and an outline of at most 10 bullet points. The recording lasts 15 minutes total (10 minutes uninterrupted student presentation plus 5 minutes teacher Q&A), scored out of 40 marks (A10, B10, C10, D10) and weighted at 30% of the final SL grade or 20% of the final HL grade.",
        markScheme: [
          {
            point: "States mandatory pairing (1 original English + 1 translated work), ≤40 lines per clean unmarked extract, and ≤10 bullet points on outline.",
            keywords: ["translated", "unmarked", "40 lines", "10 bullet"],
          },
          {
            point: "States exact duration (10 min talk + 5 min Q&A = 15 min), 40 marks (A10/B10/C10/D10), and SL 30% vs HL 20% weighting.",
            keywords: ["15 minutes", "40 marks", "30%", "20%"],
          },
        ],
        commonError:
          "Swapping SL (30%) and HL (20%) weightings, forgetting that extracts must be clean and unmarked, or misstating total IO marks as 25 or 30.",
        hints: [
          "Use the memory code 40-10-10-5-40 alongside the 1 English + 1 Translated pairing rule.",
          "Double-check why HL IO weighting (20%) is lower than SL (30%) — HL includes the 20% external HL Essay.",
        ],
      },
      {
        id: "6-concepts-global-issues-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        marks: 2,
        commandTerm: "Explain",
        guideRef: "pairing-english-translated-works",
        question:
          "Explain why bringing colour-highlighted 36-line extracts OR cramming 100-word scripted prose paragraphs into each of the 10 outline bullets undermines a candidate's Individual Oral (2 marks).",
        modelAnswer:
          "Colour-coded highlights and margin symbols act as illicit visual annotations, directly breaching official IB conduct rules requiring completely clean, unmarked extracts (with only printed line numbers allowed). Meanwhile, stuffing scripted prose paragraphs into the ten bullets breaches concise outline intent and traps speakers into monotonous verbatim reading, severely damaging natural spoken fluency and audience engagement under Criterion D.",
        markScheme: [
          {
            point: "Explains that colour-highlighting breaches IB assessment conduct because extracts must be clean and unmarked (only printed line numbers permitted).",
            keywords: ["annotations", "breaching", "unmarked", "line numbers", "conduct"],
          },
          {
            point: "Explains that scripted prose paragraphs violate concise outline rules and destroy natural spoken fluency/delivery under Criterion D.",
            keywords: ["verbatim", "monotonous", "fluency", "criterion d", "concise"],
          },
        ],
        commonError:
          "Assuming colour-highlighting is permitted as long as zero words are written in the margins, or thinking reading a full script smoothly guarantees high Criterion D marks.",
        hints: [
          "Separate the two distinct rules breached: clean unmarked extracts versus concise conceptual bullet cues (~15–25 words).",
          "Consider what Criterion D actually rewards in an oral assessment: natural, persuasive spoken delivery.",
        ],
      },
      {
        id: "6-concepts-global-issues-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 3,
        commandTerm: "Evaluate",
        guideRef: "pairing-english-translated-works",
        question:
          "For the Global Issue *how rigid class hierarchies distort intimacy inside domestic workplaces*, evaluate why **Extract B** far outperforms **Extract A** for an Individual Oral:\n- **Extract A (32 lines):** Brisk third-person backstory explaining how the manor's previous owners purchased the estate and hired kitchen staff in 1892.\n- **Extract B (32 lines):** A tense breakfast scene featuring averted eyes, clipped imperative commands, porcelain contrasted against tinware, and a sudden heavy pause when a maid drops a silver spoon (3 marks).",
        modelAnswer:
          "Although both passages meet the 40-line compliance cap, Extract A consists of literal historical exposition that forces the speaker into descriptive plot summary with scarce stylistic depth. By contrast, Extract B offers high stylistic density directly enacting class hierarchy through concrete authorial choices — clipped imperative syntax, tactile status imagery (porcelain versus tinware), subtextual averted gazes, and an acoustic pause — powering evaluative Criterion B commentary. Moreover, Extract B functions as a microcosmic turning point that zooms out cleanly into macro whole-work patterns of domestic silencing and social stratification.",
        markScheme: [
          {
            point: "Diagnoses Extract A's limitation: flat biographical/historical exposition invites Tier-1 summary rather than craft evaluation.",
            keywords: ["exposition", "summary", "literal", "scarce"],
          },
          {
            point: "Evaluates Extract B's high stylistic density, citing concrete craft choices (imperatives, porcelain/tinware contrast, gaze/pause subtext) driving Criterion B.",
            keywords: ["stylistic density", "imperative", "porcelain", "subtextual", "criterion b"],
          },
          {
            point: "Links Extract B's microcosmic tension directly to smooth macro whole-work zoom-out potential across the novel.",
            keywords: ["microcosmic", "whole-work", "macro", "stratification", "zooms out"],
          },
        ],
        commonError:
          "Preferring Extract A because it explicitly gives historical facts about estate ownership and servants, confusing thematic background with dense literary craft.",
        hints: [
          "Apply the guide's golden selection principle: hunt for *stylistic density*, never flat exposition.",
          "Connect Extract B to both Criterion B micro-analysis AND the macro whole-work arc.",
        ],
      },
      {
        id: "6-concepts-global-issues-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 3,
        commandTerm: "Outline",
        guideRef: "pairing-english-translated-works",
        question:
          "Outline how a candidate presenting a translated **short-story or essay collection** should execute the **~1:45 macro whole-work zoom-out** immediately after close-reading their ≤40-line extract without collapsing into a rapid list of piece titles (3 marks).",
        modelAnswer:
          "First, define the whole work accurately as the broader body of studied short stories or essays written by that same author across the syllabus, rather than treating the single excerpted piece in isolation. Second, instead of rattling off six or seven summaries superficially, select two or three contrasting companion pieces that track how the Global Issue evolves, intensifies, or turns ironic across the collection. Third, anchor each macro touchpoint in specific recurring authorial craft — such as shifting narrative framing, evolving spatial motifs, or tonal register — so Criterion B evaluation continues seamlessly outside the extract.",
        markScheme: [
          {
            point: "Clarifies that for shorter forms, the 'whole work' means the author's wider studied collection/body of work on the syllabus.",
            keywords: ["wider", "collection", "same author", "syllabus", "body"],
          },
          {
            point: "Recommends depth over breadth: selecting 2–3 contrasting companion pieces rather than superficially listing 6–7 summaries.",
            keywords: ["two or three", "companion", "contrasting", "superficially", "evolves"],
          },
          {
            point: "Sustains Criterion B evaluation by tying macro references to recurring formal choices (motifs, framing, tonal register) across the collection.",
            keywords: ["recurring", "craft", "motifs", "framing", "criterion b"],
          },
        ],
        commonError:
          "Mentioning only earlier paragraphs of the exact same short story (ignoring the wider studied collection) OR speed-listing seven story titles with one-line plot recaps and zero craft evaluation.",
        hints: [
          "Start by defining exactly what the IB considers the 'whole work' for a short-story or essay writer.",
          "Balance selectivity (how many companion pieces fit 1:45?) with formal evaluation (what craft patterns unite them?).",
        ],
      },
      {
        id: "6-concepts-global-issues-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Analyse",
        guideRef: "pairing-english-translated-works",
        question:
          "Read this original unseen translated dramatic miniature:\n\n> *[A bare table. A single low bulb flickers overhead. MOTHER folds her son's stamped factory pass into tight squares beside the bolted wooden shutter.]*\n> **SON:** *Will the mill rehire before winter?*\n> **MOTHER:** *[Without looking up, sliding the pass beneath the oilcloth]* *Eat your broth before the fat skins over.*\n\nFor the Global Issue *how economic precarity breeds unspoken emotional distance inside working families*, analyse **FOUR distinct form-specific dramatic choices** a candidate should evaluate during their ~2:30 extract block (4 marks).",
        modelAnswer:
          "First, austere visual staging and lighting ('bare table', 'single low bulb flickers') exteriorise chronic financial vulnerability, casting domestic space as fragile and exposed rather than comforting. Second, tactile prop choreography — folding the stamped factory pass into tight squares and sliding it beneath the oilcloth — dramatises emotional suppression as the mother literally buries proof of precarious labour out of sight. Third, the bolted wooden shutter constructs claustrophobic proxemics and spatial entrapment, physically sealing economic anxiety indoors. Fourth, her evasive non-sequitur dialogue ('Eat your broth') paired with averted gaze ('without looking up') deploys sharp subtext: redirecting fear into mundane caretaking protects daily survival while opening an unspoken gulf between parent and child.",
        markScheme: [
          {
            point: "Analyses visual staging/lighting ('bare table', flickering low bulb) as physical embodiment of material scarcity and fragility.",
            keywords: ["lighting", "flickers", "fragile", "scarcity", "bare table"],
          },
          {
            point: "Analyses prop choreography (folding the factory pass tightly and hiding it beneath oilcloth) as enacted suppression of economic dread.",
            keywords: ["prop", "choreography", "suppression", "buries", "oilcloth"],
          },
          {
            point: "Analyses spatial setting/proxemics ('bolted wooden shutter') evoking claustrophobia or trapped household anxiety.",
            keywords: ["proxemics", "claustrophobic", "entrapment", "shutter", "sealing"],
          },
          {
            point: "Analyses conversational subtext and averted gaze ('without looking up', abrupt pivot to broth) showing protective evasion breeding distance.",
            keywords: ["subtext", "non-sequitur", "averted", "evasion", "gulf"],
          },
        ],
        commonError:
          "Treating the dramatic extract like silent prose — quoting only the two spoken sentences while completely ignoring lighting cues, prop movement, gaze direction, and set design inside the stage directions.",
        hints: [
          "A play lives in three dimensions: audit lighting/set, physical props, spatial boundaries, AND spoken subtext/gaze.",
          "Tie every dramatic choice explicitly back to economic precarity and unspoken emotional distance.",
        ],
      },
      {
        id: "6-concepts-global-issues-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Explain",
        guideRef: "pairing-english-translated-works",
        question:
          "Explain how respecting the **5:00–5:05 stopwatch halfway checkpoint** alongside **~0:45 opening** and **~0:45 closing** framing protects **double balance** across **Criteria A, B, and C** in the 10-minute Individual Oral (4 marks).",
        modelAnswer:
          "Completing the opening and Work 1 cleanly by 5:00–5:05 guarantees strict ~50/50 work-to-work parity (~4:15 English and ~4:15 translated), stopping the common Criterion C collapse caused by spending six or seven minutes on Work 1 and racing breathlessly through Work 2. Keeping the introduction tight at ~45 seconds prevents wasting early minutes on biographies or plot recaps, securing space inside each work for the second half of double balance: ~2:30 of dense extract close-reading (~60%) paired with ~1:45 of macro whole-work evaluation (~40%). That protected micro-macro proportion ensures Criteria A and B credit understanding and authorial craft across *both* extracts and whole works rather than capping in mid-band. Finally, reserving a calm ~45 seconds at 9:15–10:00 allows a cohesive conceptual synthesis to land cleanly before 10:00 without mid-sentence truncation.",
        markScheme: [
          {
            point: "Explains how the 5:00–5:05 halfway checkpoint enforces ~50/50 work-to-work parity (~4:15 each) protecting Criterion C.",
            keywords: ["parity", "50/50", "4:15", "criterion c", "racing"],
          },
          {
            point: "Explains how a disciplined ~45-second intro avoids biographical/plot waste and unlocks time for analytical depth.",
            keywords: ["45 seconds", "biographies", "recaps", "tight"],
          },
          {
            point: "Explains the internal micro/macro half of double balance (~2:30 extract / ~1:45 whole work per text) safeguarding Criteria A and B.",
            keywords: ["2:30", "1:45", "micro-macro", "criteria a and b", "extracts and whole"],
          },
          {
            point: "Explains how reserving ~45 seconds at 9:15–10:00 ensures a cohesive closing synthesis without rushed cutoff.",
            keywords: ["9:15", "synthesis", "truncation", "cohesive"],
          },
        ],
        commonError:
          "Explaining only 50/50 equality between Work 1 and Work 2 while forgetting the second axis of 'double balance' (extract vs whole-work proportion inside each text) and the closing synthesis window.",
        hints: [
          "Break your explanation across all four time-anchors: ~0:45 Intro, 5:00–5:05 Halfway, ~2:30/~1:45 Internal Split, and 9:15–10:00 Synthesis.",
          "Tie each pacing habit explicitly to its rubric payoff across Criteria A, B, and C.",
        ],
      },
      {
        id: "6-concepts-global-issues-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        marks: 4,
        commandTerm: "Evaluate",
        guideRef: "pairing-english-translated-works",
        question:
          "Audit this **HL** student's DP2 assessment plan built from 13 studied works (9 original English, 4 translated):\n- **Individual Oral:** English Novel A + English Drama B.\n- **HL Essay [HL] (1,400 words):** Translated Play C.\n- **May 2026 Paper 2:** Translated Play C + English Poetry Collection D (budgeted as \"a 30-mark essay worth 25%\").\n\nIdentify ALL THREE syllabus errors in this plan and state the exact valid repair for each, including the accurate **May 2026 Paper 2** mark architecture (4 marks).",
        modelAnswer:
          "First, pairing English Novel A with English Drama B breaks the mandatory Individual Oral pairing rule requiring one work originally written in English plus one work in translation; the student must swap one of those English works for an unused translated text. Second, reusing Translated Play C in both the HL Essay and Paper 2 directly breaches the strict IB non-overlap rule prohibiting any HL Essay or Individual Oral work from reappearing in Paper 2; the student must replace Play C in Paper 2 with a distinct unused work from their remaining 10 eligible HL texts. Third, describing May 2026 Paper 2 as a 30-mark exam is outdated and inaccurate: under the May 2026 rubric, Paper 2 totals 25 marks across five equally weighted 5-mark criteria — A (Knowledge, understanding and interpretation), B1 (Analysis and evaluation), B2 (Comparison and contrast), C (Focus and organisation), and D (Language) — representing 25% of the final HL grade. Keeping clear non-overlapping pools across all four HL components protects both compliance and comparative depth.",
        markScheme: [
          {
            point: "Identifies Error 1 (IO pairing breach: two original English works) and prescribes swapping one for an unused translated work.",
            keywords: ["pairing rule", "translated", "swap", "unused"],
          },
          {
            point: "Identifies Error 2 (non-overlap breach: reusing HL Essay work Play C in Paper 2) and prescribes selecting a distinct unused work from the remaining eligible HL pool.",
            keywords: ["non-overlap", "breaches", "reappearing", "distinct", "eligible"],
          },
          {
            point: "Corrects Error 3: states accurately that May 2026 Paper 2 is 25 marks total (not 30 marks) across five 5-mark criteria.",
            keywords: ["25 marks", "outdated", "five", "equally weighted"],
          },
          {
            point: "Names the five May 2026 Paper 2 criteria accurately (A, B1 Analysis & Evaluation, B2 Comparison & Contrast, C, D — 5 marks each).",
            keywords: ["b1", "b2", "comparison and contrast", "analysis and evaluation"],
          },
        ],
        commonError:
          "Spotting the non-overlap violation on Play C while missing either the English+English Individual Oral pairing violation OR accepting the outdated 30-mark Paper 2 rubric without correcting it to 25 marks (A5/B1:5/B2:5/C5/D5).",
        hints: [
          "Check EVERY line of the student's plan against official IB rules: IO language pairing, HL non-overlap across components, and May 2026 Paper 2 marks.",
          "Remember May 2026 Paper 2 splits Criterion B into B1 (Analysis & Evaluation = 5) and B2 (Comparison & Contrast = 5), totalling 25 marks.",
        ],
      },
      {
        id: "6-concepts-global-issues-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 5,
        commandTerm: "Evaluate",
        guideRef: "pairing-english-translated-works",
        question:
          "A candidate delivers a mock Individual Oral with a sharp Global Issue and exact 4:15 / 4:15 parity across Work 1 (English play) and Work 2 (Translated novel). However, the teacher flags three hidden ceiling traps:\n- **Trap 1:** Each work spends **3:45** on its extract and only **0:30** on its whole work.\n- **Trap 2:** The candidate analyses Work 2 as if it were originally written in modern English, ignoring cultural context and register.\n- **Trap 3:** During the **5-minute Q&A**, the candidate gives clipped 10-second answers repeating lines already analysed in the extracts.\n\nEvaluate how each trap caps specific IB rubric criteria AND prescribe concrete corrective actions (5 marks).",
        modelAnswer:
          "Trap 1 breaks micro-macro balance despite clean 50/50 work parity: starving each whole work into a rushed 30-second footnote caps Criteria A and B in mid-band because the rubric demands deep understanding and craft evaluation across *both* extracts and whole works. Fix: rebalance each text to roughly 2:30 extract close-reading (~60%) and 1:45 macro whole-work analysis (~40%), anchored by dedicated whole-work bullets (Bullets 5 and 9) naming two or three structural touchpoints. Trap 2 flattens Area of Exploration 2 cultural specificity and weakens Criterion A and B perceptiveness by erasing translation mediation; fix by briefly evaluating culturally grounded idioms, social register, or key translator diction alongside broader narrative architecture. Trap 3 squanders the 5-minute Q&A's live recovery window, failing to demonstrate flexible whole-work insight; fix by preparing fresh reserve moments (endings, counter-readings, and secondary motifs) to expand Criteria A and B analytically whenever the teacher probes.",
        markScheme: [
          {
            point: "Evaluates Trap 1 accurately: 3:45 / 0:30 violates micro-macro balance, capping Criteria A and B due to neglected whole-work coverage.",
            keywords: ["micro-macro", "30-second", "criteria a and b", "whole works"],
          },
          {
            point: "Prescribes concrete Trap 1 fix: rebalance to ~2:30 extract / ~1:45 whole work with dedicated outline bullets (Bullets 5 and 9) for 2–3 structural arcs.",
            keywords: ["2:30", "1:45", "bullets 5 and 9", "structural touchpoints"],
          },
          {
            point: "Evaluates Trap 2 accurately and prescribes fix: erasing translation flattens cultural context/register; attend briefly to idioms, register, and translator diction.",
            keywords: ["cultural specificity", "idioms", "register", "translator diction"],
          },
          {
            point: "Evaluates Trap 3 accurately: repetitive 10-second Q&A replies waste the live chance to unlock higher Criteria A and B bands.",
            keywords: ["recovery window", "squanders", "flexible", "repetitive"],
          },
          {
            point: "Prescribes concrete Trap 3 fix: prepare fresh reserve whole-work evidence (endings, counter-readings, motifs) to deploy actively during Q&A.",
            keywords: ["reserve", "endings", "counter-readings", "motifs"],
          },
        ],
        markbands: [
          {
            band: "Band 3 (4–5 marks)",
            marks: [4, 5],
            descriptor: "Diagnoses all three rubric caps incisively and supplies actionable, syllabus-accurate fixes covering timing splits, translation sensitivity, and active Q&A preparation.",
            indicators: ["Micro-macro cap linked to Criteria A & B", "Balanced cultural/translation fix", "Strategic reserve-evidence Q&A fix"],
          },
          {
            band: "Band 2 (2–3 marks)",
            marks: [2, 3],
            descriptor: "Identifies the flaws sensibly and suggests workable improvements, though timing targets or rubric criteria remain partly general.",
            indicators: ["General advice to talk more about whole work", "Basic Q&A guidance"],
          },
          {
            band: "Band 1 (1 mark)",
            marks: [1, 1],
            descriptor: "Restates the teacher's feedback without linking flaws to rubric criteria or actionable solutions.",
            indicators: ["Surface paraphrase of traps"],
          },
        ],
        commonError:
          "Congratulating the student on 4:15 / 4:15 work parity while missing that internal extract-versus-whole-work imbalance still caps Criteria A and B, or prescribing a full dictionary lecture to fix Trap 2.",
        hints: [
          "Tackle all three traps systematically: (1) rubric cap caused + (2) exact actionable fix for each.",
          "Cite exact timing targets (~2:30 / ~1:45) and outline cues (Bullets 5 and 9) for Trap 1.",
        ],
      },
      {
        id: "6-concepts-global-issues-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 5,
        commandTerm: "Analyse",
        guideRef: "pairing-english-translated-works",
        question:
          "Using Franz Kafka's *The Metamorphosis* `[Example text — not a set text]` (where *Ungeziefer* is translated variously as *\"monstrous vermin\"* versus *\"gigantic insect\"*) or an equivalent transferable strategy, analyse how a Band-5 candidate achieves **calibrated translation sensitivity** on Work 2 in the Individual Oral — avoiding **both** extreme errors of ignoring translation entirely OR turning Work 2 into a narrow dictionary lecture (5 marks).",
        modelAnswer:
          "Ignoring that Work 2 is translated treats English phrasing as transparent and risks flattening culturally rooted idioms, honourifics, or historical registers that shape the Global Issue under Area of Exploration 2. Conversely, spending two or three minutes debating rival bilingual glossaries derails the oral, starving time needed for broader literary form, narrative structure, and whole-work development under Criteria A, B, and C. Calibrated Band-5 sensitivity occupies the purposeful middle ground: for example, briefly noting that translating *Ungeziefer* as 'monstrous vermin' injects moral revulsion and social uncleanliness absent from biological 'insect' immediately sharpens **Representation** of dehumanisation inside the household. The speaker then pivots seamlessly back to form-level craft — such as cramped domestic space, family speech patterns, and structural alienation across the whole novella — so translation insight deepens rather than hijacks evaluative literary analysis.",
        markScheme: [
          {
            point: "Analyses Extreme 1 (ignoring translation): flattens cultural context, idioms, honourifics, or social register shaping the Global Issue.",
            keywords: ["transparent", "idioms", "honourifics", "register", "flattening"],
          },
          {
            point: "Analyses Extreme 2 (over-fixating on rival dictionary entries): wastes limited IO time and starves broader structural/whole-work craft analysis.",
            keywords: ["glossaries", "derails", "starving", "structure", "whole-work"],
          },
          {
            point: "Demonstrates calibrated micro-analysis using a concrete lexical/register shift (e.g., 'monstrous vermin' vs 'insect' heightening moral revulsion/dehumanisation).",
            keywords: ["revulsion", "uncleanliness", "dehumanisation", "biological", "representation"],
          },
          {
            point: "Connects that brief translation point seamlessly back to wider formal/structural choices across the whole translated work.",
            keywords: ["pivots", "cramped", "novella", "alienation", "form-level"],
          },
          {
            point: "Articulates the overarching evaluative standard: translation awareness elevates Criteria A and B when it illuminates the Global Issue without displacing literary craft.",
            keywords: ["middle ground", "illuminates", "hijacks", "deepens", "evaluative"],
          },
        ],
        markbands: [
          {
            band: "Band 3 (4–5 marks)",
            marks: [4, 5],
            descriptor: "Sharp evaluation of both failure extremes paired with a disciplined, craft-integrated demonstration of how brief translation nuance elevates global-issue analysis.",
            indicators: ["Diagnoses both extremes clearly", "Concrete lexical-to-conceptual link", "Seamless reintegration into wider form/structure"],
          },
          {
            band: "Band 2 (2–3 marks)",
            marks: [2, 3],
            descriptor: "Notes that translation matters and mentions an example, though one extreme or the pivot back to whole-work craft remains underdeveloped.",
            indicators: ["Mentions word-choice nuance", "Limited structural integration"],
          },
          {
            band: "Band 1 (1 mark)",
            marks: [1, 1],
            descriptor: "Claims translated texts are unreliable or offers vague remarks about reading in translation.",
            indicators: ["Dismisses translated literature or gives generic advice"],
          },
        ],
        commonError:
          "Dismissing translated texts as inherently distorted ('we cannot trust the wording because it is translated') OR suggesting candidates recite untranslated source-language grammar for minutes without linking back to structural craft.",
        hints: [
          "Map the two opposite failure modes clearly before defining the calibrated Band-5 sweet spot.",
          "Show how a 15-second lexical distinction ('monstrous vermin' vs 'insect') amplifies dehumanisation and then flows straight back into whole-work structure.",
        ],
      },
      {
        id: "6-concepts-global-issues-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 6,
        commandTerm: "Evaluate",
        guideRef: "pairing-english-translated-works",
        question:
          "Evaluate how a Band-5 **45-second concluding synthesis (9:15–10:00)** AND a strategic **5-minute teacher Q&A (10:00–15:00)** work together as a unified closing engine in the Individual Oral — explaining precisely how they elevate **Criterion A**, **Criterion B**, **Criterion C**, and **Criterion D** compared with a routine rushed ending (6 marks).",
        modelAnswer:
          "Unlike a routine rushed ending that mechanically recites earlier plot points or cuts off mid-sentence at 10:00, a disciplined 45-second synthesis steps back to crystallise the conceptual dialogue between both works. Under Criterion A, it elevates interpretation by articulating how two culturally distinct works complicate — rather than identically echo — the shared Global Issue, foregrounding nuance and divergence. Under Criterion B, it synthesises contrasting authorial forms and tones (for instance, satiric dramatic irony versus elegiac lyric restraint) to evaluate how medium shapes reader response. Under Criterion C, landing this concise capstone smoothly between 9:30 and 10:00 delivers architectural closure without introducing frantic new subplots. Immediately afterwards, the 5-minute teacher Q&A acts as a live bonus round rather than a defensive interrogation: welcoming open teacher probes with fresh whole-work scenes, counter-readings, or subtle formal patterns rescues any omitted depth for Criteria A and B. Across both closing phases, transitioning from a cue-guided final synthesis into agile, register-appropriate live conversation showcases authentic spoken command, variety, and persuasive clarity under Criterion D.",
        markScheme: [
          {
            point: "Contrasts a Band-5 synthesis against routine closing traps (mechanical plot repetition, cramming new subplots, or abrupt mid-sentence cutoff).",
            keywords: ["mechanically", "cuts off", "capstone", "subplots", "dialogue"],
          },
          {
            point: "Evaluates Criterion A uplift: crystallises nuanced conceptual divergence or complexity between two culturally distinct texts.",
            keywords: ["criterion a", "complicate", "divergence", "culturally distinct", "nuance"],
          },
          {
            point: "Evaluates Criterion B uplift: compares how contrasting literary forms, mediums, or tones construct different reader responses to the Global Issue.",
            keywords: ["criterion b", "medium", "elegiac", "satiric", "contrasting"],
          },
          {
            point: "Evaluates Criterion C uplift: landing cleanly between 9:30 and 10:00 seals structural proportion and cohesive focus.",
            keywords: ["criterion c", "9:30", "closure", "architectural", "proportion"],
          },
          {
            point: "Evaluates the 5-minute teacher Q&A strategically: reframes it as a live mark-boosting opportunity supplying fresh whole-work craft or counter-readings for Criteria A & B.",
            keywords: ["bonus round", "interrogation", "probes", "counter-readings", "omitted"],
          },
          {
            point: "Evaluates Criterion D uplift across both phases: natural cue-guided closing followed by agile, persuasive, register-appropriate spoken fluency.",
            keywords: ["criterion d", "agile", "register-appropriate", "spoken command", "persuasive"],
          },
        ],
        markbands: [
          {
            band: "Band 3 (5–6 marks)",
            marks: [5, 6],
            descriptor: "Evaluates both the 45-second synthesis and 5-minute Q&A thoroughly as complementary phases, explicitly mapping concrete Band-5 uplifts across all four criteria (A, B, C, D).",
            indicators: ["Clear contrast with rushed/repetitive endings", "Explicit A, B, C, D mapping", "Strategic, evidence-rich Q&A framing"],
          },
          {
            band: "Band 2 (3–4 marks)",
            marks: [3, 4],
            descriptor: "Explains the value of both closing phases sensibly, though one or two criteria remain general or the contrast with routine endings is brief.",
            indicators: ["Covers synthesis and Q&A", "Links to 2–3 criteria explicitly"],
          },
          {
            band: "Band 1 (1–2 marks)",
            marks: [1, 2],
            descriptor: "Gives basic advice ('summarise well and answer teacher questions politely') without rubric precision.",
            indicators: ["Generic presentation tips"],
          },
        ],
        commonError:
          "Treating the closing synthesis as a literal repeat of the introduction and treating the 5-minute Q&A as a passive test of memory rather than a live analytical extension of Criteria A, B, and D.",
        hints: [
          "Map your evaluation explicitly across all four equally weighted criteria (A10, B10, C10, D10).",
          "Show how the 45-second synthesis closes the prepared arc cleanly AND how the 5-minute Q&A extends depth live.",
        ],
      },
    ],
  },
];
