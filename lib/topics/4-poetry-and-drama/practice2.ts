import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Poetic Architecture, Imagery, Sound & Voice (10 Written Qs)
  // Marks progression: [2, 2, 3, 3, 4, 4, 4, 5, 5, 6] = 38 marks
  // =========================================================================
  {
    id: "4-poetry-and-drama-p3",
    title: "Written Paper 3: Poetic Architecture, Imagery & Voice",
    level: "SL",
    questions: [
      {
        id: "4-poetry-and-drama-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "poetic-form-metre-structure",
        marks: 2,
        question:
          "Compare these two unseen versions of a lighthouse keeper securing his tower against a gale:\n\n**Version A:**\n*He bolts the iron hatch against the gale.*\n*The lantern holds.*\n\n**Version B:**\n*He bolts the iron hatch against the gale*\n*that shakes each bolted step beneath his boots.*\n\nDistinguish the **lineation technique** used in Version A from that in Version B, explaining how each shapes rhythmic control and tension.",
        modelAnswer:
          "Version A uses strict end-stopping, locking both clauses behind full stops to project decisive composure, containment, and steady calm against the storm. By contrast, Version B deploys enjambment across 'gale / that shakes', allowing syntax to spill unpunctuated across the line boundary so momentum accelerates and conveys relentless external threat pressing inward.",
        markScheme: [
          {
            point: "Identifies end-stopping in Version A and links terminal punctuation to calm control, closure, or containment.",
            keywords: ["end-stopping", "end-stopped", "closure", "containment", "composure", "control"],
          },
          {
            point: "Identifies enjambment in Version B and links syntactic overflow to acceleration, restlessness, or relentless threat.",
            keywords: ["enjambment", "overflow", "spills", "momentum", "threat", "accelerates"],
          },
        ],
        commonError:
          "Writing vaguely that enjambment 'makes Version B flow faster' without linking the unpunctuated spill directly to the storm's invasive force—or mistaking line-end full stops for internal caesura.",
        hints: [
          "Inspect the very end of Line 1 in both versions: where is there a full stop, and where does grammar spill forward?",
          "Connect terminal closure to emotional certainty versus syntactic overflow to relentless urgency.",
        ],
      },
      {
        id: "4-poetry-and-drama-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "poetic-imagery-sound-voice",
        marks: 2,
        question:
          "Examine these two poetic sentences:\n\n1. *\"The bench declared the quarry strike illegal before dusk.\"*\n2. *\"Sixty scarred knuckles hauled the hemp cable up the cliff.\"*\n\nDistinguish the exact **figurative device** operating in Sentence 1 versus Sentence 2, explaining what each substitution emphasises about power or labour.",
        modelAnswer:
          "Sentence 1 deploys metonymy by substituting an external institutional emblem ('the bench') for human judges, framing legal authority as impersonal and detached from workers' lives. Sentence 2 deploys synecdoche by letting a physical bodily part ('scarred knuckles') stand for whole labourers, foregrounding physical injury and dehumanising manual toil.",
        markScheme: [
          {
            point: "Identifies metonymy in Sentence 1 (external emblem substituting for judges) highlighting impersonal institutional authority.",
            keywords: ["metonymy", "emblem", "institutional", "impersonal", "authority"],
          },
          {
            point: "Identifies synecdoche in Sentence 2 (physical part substituting for whole workers) foregrounding bodily exhaustion or dehumanisation.",
            keywords: ["synecdoche", "part", "dehumanis", "toil", "injury", "bodily"],
          },
        ],
        commonError:
          "Treating metonymy and synecdoche as interchangeable synonyms for metaphor—always test whether the substitute is physically part of the person/object (synecdoche) or an external associated symbol (metonymy).",
        hints: [
          "Test the physical link: is a judge's wooden bench part of their body, and are knuckles physically part of the workers?",
          "Link the judicial emblem to institutional power and the anatomical fragment to gruelling labour.",
        ],
      },
      {
        id: "4-poetry-and-drama-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "poetic-form-metre-structure",
        marks: 3,
        question:
          "Scan and analyse the metrical disruptions opening both lines of this unseen couplet set against an **iambic pentameter** baseline:\n\n*Break free, you sleepers in the sunken ward;*\n(`BREAK free, | you SLEEP- | ers IN | the SUNK- | en WARD`)\n*Cold stone remembers every bolted door.*\n(`COLD STONE | re-MEM- | bers EV- | ery BOLT- | ed DOOR`)\n\nAnalyse how the opening **trochaic inversion**, the opening **spondee**, and the return to steady **iambs** reinforce the couplet's tension.",
        modelAnswer:
          "Line 1 opens with a falling trochaic inversion ('BREAK free'), jolting the expected rising pulse with an urgent imperative command aimed at waking passive sleepers. In stark answer, Line 2 drops an immovable spondee ('COLD STONE')—two adjacent heavy stresses that abruptly drag the tempo downward to embody physical weight and architectural permanence. Returning to steady iambic feet across the rest of both lines traps that flash of defiance inside the relentlessly regular pulse of institutional confinement.",
        markScheme: [
          {
            point: "Analyses the Line-1 trochaic inversion ('BREAK free') creating an abrupt jolt of urgent command.",
            keywords: ["trochaic", "trochee", "inversion", "urgent", "command", "jolt"],
          },
          {
            point: "Analyses the Line-2 opening spondee ('COLD STONE') slowing tempo with double heavy stress to enact oppressive weight or permanence.",
            keywords: ["spondee", "spondaic", "double", "slows", "drag", "weight", "permanence"],
          },
          {
            point: "Evaluates how returning to baseline iambic pentameter frames defiance inside rigid institutional regularity or containment.",
            keywords: ["iambic", "baseline", "confinement", "regular", "traps", "containment"],
          },
        ],
        commonError:
          "Simply counting ten syllables and declaring that 'iambic pentameter creates a smooth heartbeat' while ignoring how the initial trochee and spondee violently disrupt that baseline pulse.",
        hints: [
          "Compare the first foot of Line 1 (`/ ˘`) with the first foot of Line 2 (`/ /`)—notice how differently each hits the ear.",
          "Ask why returning to steady iambs after 'COLD STONE' deepens the sense of trapped routine.",
        ],
      },
      {
        id: "4-poetry-and-drama-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "poetic-imagery-sound-voice",
        marks: 3,
        question:
          "Read this unseen quatrain about an abandoned provincial railway depot:\n\n*We swept the silent waiting hall*\n*Where iron timetable boards rust;*\n*No night express disturbs the hell*\n*Of empty platforms left to rest.*\n\nAnalyse how **half-rhyme (pararhyme)** and the **downward vowel shifts** (*hall / hell*, *rust / rest*) shape the poem's tone and sense of closure.",
        modelAnswer:
          "Instead of supplying crisp full rhymes, the poet anchors the quatrain on dissonant pararhymes ('hall / hell' and 'rust / rest') whose matching outer consonants promise harmonic chime while mismatched vowels withhold it. Shifting from open resonant vowels downward into flatter, duller tones creates an unsettling acoustic drop that mirrors decay and lingering disillusionment. By pairing 'rust' with 'rest', the sonic dissonance subtly ironises stillness—exposing abandonment rather than peaceful closure.",
        markScheme: [
          {
            point: "Identifies half-rhyme/pararhyme (matching consonants with shifting vowels) frustrating the ear's expectation of full harmony.",
            keywords: ["half-rhyme", "pararhyme", "slant", "dissonan", "withhold", "frustrat"],
          },
          {
            point: "Evaluates the tonal/acoustic drop in vowel quality conveying decay, unease, or disillusionment.",
            keywords: ["vowel", "decay", "unease", "disillusion", "drop", "duller"],
          },
          {
            point: "Analyses the ironic semantic pairing ('hall/hell' or 'rust/rest') showing abandoned stagnation rather than true peaceful closure.",
            keywords: ["ironis", "abandonment", "stagnation", "closure", "peaceful"],
          },
        ],
        commonError:
          "Assuming half-rhyme means the poem is unrhymed free verse or claiming the poet merely couldn't find exact rhymes, rather than analysing acoustic dissonance as calculated tonal unease.",
        hints: [
          "Say 'hall / hell' and 'rust / rest' aloud: notice that the surrounding consonants lock tight while the central vowel slips out of tune.",
          "Connect that unresolved sound directly to an abandoned station where no train arrives.",
        ],
      },
      {
        id: "4-poetry-and-drama-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "poetic-form-metre-structure",
        marks: 4,
        question:
          "Examine the opening tercet and final quatrain of an unseen **villanelle** (*\"Keeping the Orchard\"*):\n\n*Tercet 1:*\n*Do not uproot the winter orchard yet,* (L1)\n*Though frost has split the grafting along the bark;* (L2)\n*Some stubborn roots remember what we set.* (L3)\n\n*Final Quatrain (Lines 16–19):*\n*Tomorrow surveyors stake the slope to let*\n*Grey concrete spill across the terraced park—*\n*Do not uproot the winter orchard (yet)*\n*Some stubborn roots remember what we set.*\n\nAnalyse how the **villanelle's refrain architecture**, **re-contextualisation**, and the **parenthetical fracture** in Line 18 dramatise helpless attachment.",
        modelAnswer:
          "The villanelle's compulsory returning refrains structurally embody obsessive refusal to let go, circling back repeatedly to Lines 1 and 3 as though sheer verbal repetition might ward off demolition. Between Tercet 1 and the closing quatrain, re-contextualising both lines beside 'surveyors' and 'grey concrete' transforms seasonal patience into desperate resistance against irreversible urban erasure. Crucially, enclosing '(yet)' inside parentheses in Line 18 cracks the speaker's rehearsed command—exposing a faltering breath of self-doubt beneath defiant insistence. Uniting both refrains directly in the closing couplet locks the poem in unresolved emotional friction between material destruction and enduring memory.",
        markScheme: [
          {
            point: "Links the villanelle's recurring refrains to obsessive attachment, circular persistence, or refusal to move on.",
            keywords: ["obsessive", "circular", "repetition", "refrain", "persistence", "refusal"],
          },
          {
            point: "Analyses how re-contextualising the refrains beside 'surveyors' and 'concrete' transforms natural endurance into desperate resistance to erasure.",
            keywords: ["re-contextual", "concrete", "erasure", "desperate", "demolition", "urban"],
          },
          {
            point: "Evaluates the parenthetical '(yet)' in Line 18 cracking composure to betray quiet doubt or vulnerability.",
            keywords: ["parenthes", "cracks", "doubt", "vulnerability", "falter", "composure"],
          },
          {
            point: "Evaluates the closing couplet uniting both refrains to leave tension suspended between concrete loss and stubborn memory.",
            keywords: ["couplet", "unresolved", "friction", "memory", "uniting"],
          },
        ],
        commonError:
          "Describing villanelle refrains merely as 'repetition for emphasis' while missing how surrounding context shifts their meaning and how the final parenthetical punctuation destabilises the speaker's control.",
        hints: [
          "Compare what 'Do not uproot the winter orchard yet' feels like after natural frost versus after 'surveyors' and 'grey concrete'.",
          "Zoom closely into Line 18: why did the poet tuck '(yet)' inside parentheses right before the end?",
        ],
      },
      {
        id: "4-poetry-and-drama-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "poetic-imagery-sound-voice",
        marks: 4,
        question:
          "Read this unseen six-line lyric (*\"Hospital Corridor at Dawn\"*):\n\n*Down the waxed nave of Ward Eleven's glare,*\n*Green monitors keep measured vigil high;*\n*We breathe a sterile amber hush of prayer*\n*While trolleys chime their metal liturgy.*\n*Each chart records a pulse-rate's fragile hymn*\n*Before the night-shift dims the sanctuary.*\n\nAnalyse how **competing semantic fields**, **synesthesia**, and **lyrical persona** construct the experience of waiting inside a hospital.",
        modelAnswer:
          "The poet weaves together two clashing semantic fields—ecclesiastical devotion ('nave', 'vigil', 'liturgy', 'hymn', 'sanctuary') and clinical administration ('ward', 'monitors', 'chart', 'pulse-rate', 'night-shift')—to reveal how vulnerable families turn sterile medical routines into improvised sacred rituals. Inside 'sterile amber hush', cross-sensory synesthesia blends antiseptic smell/touch, golden dawn light, and auditory quiet, capturing sensory overwhelm during an exhausted overnight wait. Using the collective first-person persona ('We') grounds this tension in shared human helplessness rather than detached observation. Ultimately, pairing mechanical 'chime' with fragile 'hymn' conveys poignant ambivalence—suspended between technological comfort and austere institutional dread.",
        markScheme: [
          {
            point: "Identifies the religious/liturgical semantic field ('nave', 'vigil', 'liturgy', 'sanctuary') elevating waiting into sacred ritual.",
            keywords: ["liturgical", "ecclesiastical", "sacred", "ritual", "religious", "semantic field"],
          },
          {
            point: "Identifies the colliding clinical/medical semantic field ('ward', 'monitors', 'chart', 'pulse-rate') framing institutional austerity.",
            keywords: ["clinical", "medical", "institutional", "clash", "competing", "sterile"],
          },
          {
            point: "Analyses synesthesia in 'sterile amber hush' fusing multiple senses to evoke exhausted overnight sensory intensity.",
            keywords: ["synesthesia", "synaesthesia", "sensory", "overwhelm", "blends", "fuses"],
          },
          {
            point: "Evaluates the collective persona ('We') and tonal ambivalence suspended between fragile solace and clinical vulnerability.",
            keywords: ["collective", "persona", "ambivalen", "helpless", "vulnerability", "dread"],
          },
        ],
        commonError:
          "Listing isolated metaphors ('nave is a metaphor, hymn is a metaphor') without naming the collision of two full semantic fields or missing the cross-sensory fusion inside 'sterile amber hush'.",
        hints: [
          "Sort the nouns into two rival columns: cathedral/church vocabulary versus hospital/medical vocabulary.",
          "Count how many physical senses overlap inside the three words 'sterile amber hush'.",
        ],
      },
      {
        id: "4-poetry-and-drama-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "poetic-imagery-sound-voice",
        marks: 4,
        question:
          "Read this unseen excerpt from a dramatic monologue (*\"The Developer's Toast\"*):\n\n*Raise your crystal glass, Councillor—don't frown;*\n*That marsh was merely mud and idle reeds*\n*Before our cranes laid tidy limestone down.*\n*You mention herons? Progress seldom needs*\n*Unprofitable wings along the bay—*\n*Observe how bright our balconies survey!*\n\nExplain how the **poet** constructs **ironic distance** from the **speaker (persona)** through **euphemistic diction**, the **silent auditor**, and **formal control**.",
        modelAnswer:
          "The poet separates their critical perspective sharply from the complacent developer persona by letting his celebratory toast incriminate his own greed. Reductive commercial diction—dismissing a living ecosystem as 'idle reeds' and mocking birds as 'unprofitable wings'—exposes an ideology that measures nature purely through financial yield. Meanwhile, embedding the silent auditor's visible resistance ('don't frown', 'You mention herons?') creates a moral counterweight inside the scene that aligns readers with ecological scepticism rather than the speaker's triumph. Locking this boast inside polished rhyming pentameter and a gleaming closing couplet ('bay / survey') ironically mirrors corporate gloss masking environmental destruction.",
        markScheme: [
          {
            point: "Explicitly distinguishes the poet's ironic craft from the arrogant developer persona rather than conflating speaker and writer.",
            keywords: ["persona", "speaker", "poet", "ironic distance", "complacent", "incriminate"],
          },
          {
            point: "Analyses reductive commercial diction ('idle reeds', 'unprofitable wings') exposing mercenary valuation of living nature.",
            keywords: ["commercial", "reductive", "financial", "mercenary", "greed", "ecosystem"],
          },
          {
            point: "Evaluates the silent auditor's implied protests ('don't frown', 'You mention herons?') steering readers toward moral scepticism.",
            keywords: ["auditor", "listener", "counterweight", "scepticism", "resistance"],
          },
          {
            point: "Links polished rhyming verse / closing couplet finality to smooth corporate veneer disguising ecological harm.",
            keywords: ["couplet", "polished", "veneer", "gloss", "destruction", "rhyming"],
          },
        ],
        commonError:
          "Writing 'the poet argues that wetlands are useless mud'—committing biographical conflation by mistaking an ironically exposed persona's views for the poet's own attitude.",
        hints: [
          "Keep 'the poet' (architect of irony) strictly separate from 'the speaker' (the boastful developer).",
          "Look at what the silent councillor's frown and question about herons signal to us as readers.",
        ],
      },
      {
        id: "4-poetry-and-drama-p3-q08",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "poetic-form-metre-structure",
        marks: 5,
        question:
          "Read this complete original unseen sonnet (*\"The Lighthouse Auction\"*):\n\n*They nailed the brass notice to the tower's gate, (1)*\n*Where keepers once trimmed wicks against the dark; (2)*\n*Inside the spiral stairs, damp salt-rings mark (3)*\n*Each storm that tested masonry and slate. (4)*\n*No lens now turns above the channel's weight, (5)*\n*No foghorn answers any passing bark; (6)*\n*A silent lantern glass grows cold and stark, (7)*\n*A hollow crown surrendered to its fate. (8)*\n*Yet—high above the auctioneer's quick call, (9)*\n*Wild swifts have woven nests beneath the dome, (10)*\n*Unbothered by the deeds or granite wall, (11)*\n*And claim the rusted gallery as home: (12)*\n*Though human beams go dark along the shore, (13)*\n*Life charts a wider harbour than before. (14)*\n\nAnalyse how the poet deploys **Petrarchan sonnet architecture, enclosed vs alternating rhyme, caesura, and the Line-9 volta** to transform elegiac mourning into resilient renewal.",
        modelAnswer:
          "Structuring the poem as a classical Petrarchan sonnet allows the poet to construct a sharp dialectic between institutional obsolescence in the octave (Lines 1–8) and natural persistence in the sestet (Lines 9–14). Across the octave, enclosed ABBAABBA rhymes acoustically mirror architectural sealing and bereavement, reinforced by parallel negation ('No lens... No foghorn') and the metonymic emblem of a 'hollow crown' signalling stripped civic grandeur. At Line 9, a classic Petrarchan volta breaks open with the stark pivot word and em-dash caesura ('Yet—high'), halting downward mourning and lifting the gaze vertically above commercial bidding. Shifting into open alternating rhyme in the sestet (CDCD followed by a resonant closing rhyme 'shore / before') enacts outward liberation as wild swifts repurpose abandoned granite into shelter. Consequently, the poet uses structural evolution itself to argue that vitality outgrows human monuments rather than ending with them.",
        markScheme: [
          {
            point: "Identifies the Petrarchan sonnet blueprint (8-line octave + 6-line sestet) establishing a two-part conceptual dialectic.",
            keywords: ["petrarchan", "octave", "sestet", "dialectic", "two-part"],
          },
          {
            point: "Analyses enclosed ABBAABBA rhyme and octave negation ('No lens / No foghorn') reinforcing enclosure, decay, or obsolete stasis.",
            keywords: ["enclosed", "abba", "negation", "stasis", "obsolescence", "sealing"],
          },
          {
            point: "Evaluates imagery of diminished civic authority ('hollow crown' / brass notice) heightening loss in the octave.",
            keywords: ["metonym", "emblem", "grandeur", "hollow crown", "commercial"],
          },
          {
            point: "Pinpoints the Line-9 volta ('Yet—high') with its em-dash caesura lifting perspective sharply upward away from the auction.",
            keywords: ["volta", "line 9", "caesura", "dash", "upward", "vertical"],
          },
          {
            point: "Links the sestet's alternating rhyme pattern and swifts motif to outward liberation, natural reclamation, and resilient renewal.",
            keywords: ["alternating", "repurpos", "renewal", "liberation", "outward", "vitality"],
          },
        ],
        commonError:
          "Misidentifying the poem as Shakespearean solely because Lines 13–14 rhyme, while ignoring the unmistakable ABBAABBA octave and decisive Line-9 Petrarchan volta.",
        hints: [
          "Map the rhyme letters carefully from Lines 1–8 (`gate/dark/mark/slate...`) before examining Lines 9–14.",
          "Notice the sharp em-dash caesura right after the opening word of Line 9 ('Yet—').",
          "Connect the spatial movement—from bolted gate and dark interior stairs up to swifts nesting beneath the dome—to the structural shift.",
        ],
      },
      {
        id: "4-poetry-and-drama-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "poetic-imagery-sound-voice",
        marks: 5,
        question:
          "Read this unseen six-line **modern anti-elegy** (*\"Clearing the Greenhouse\"*):\n\n*We swept cracked terracotta from the bench,*\n*Knocked brittle mud from spades and stacked the wire;*\n*No lark descended singing from the trench,*\n*No autumn sun redeemed the tangled briar.*\n*Only a rusted trowel stayed warm with rain—*\n*And nothing promised spring would come again.*\n\nEvaluate how the poet pairs **percussive plosives**, **explicit negation of pastoral consolation**, and **understated restraint** to subvert classical elegy.",
        modelAnswer:
          "Rather than following the classical elegiac arc from lament and praise toward soothing spiritual consolation, the poem consciously constructs a modern anti-elegy that refuses premature healing. In Lines 1–2, blunt plosives ('cracked', 'terracotta', 'knocked', 'brittle', 'stacked') and utilitarian domestic diction enact the physical harshness of clearing a deceased relative's tools, stripping mourning of romantic softness. Lines 3–4 then stage deliberate generic subversion through parallel negatives ('No lark... No autumn sun redeemed'), actively rejecting traditional pastoral symbols of transcendence as dishonest comfort. Even the tender sensory detail of a 'rusted trowel' warmed by rain refuses symbolic neatness, yielding to stark monosyllabic finality in the closing line ('nothing promised'). By withholding easy solace, the poet honours raw, unresolved bereavement with austere emotional honesty.",
        markScheme: [
          {
            point: "Defines the anti-elegiac stance explicitly: refusing the traditional third elegiac phase (consolation).",
            keywords: ["anti-elegy", "anti-elegiac", "consolation", "withhold", "refus"],
          },
          {
            point: "Analyses clustered plosives (/k, t, b, d/) paired with utilitarian clearing diction ('cracked', 'brittle', 'stacked') enacting physical starkness.",
            keywords: ["plosive", "percussive", "utilitarian", "harshness", "starkness"],
          },
          {
            point: "Analyses parallel negation ('No lark... No autumn sun') deliberately dismantling classical pastoral motifs of redemption.",
            keywords: ["negation", "pastoral", "subversion", "dismantl", "transcendence"],
          },
          {
            point: "Evaluates the quiet understated detail ('rusted trowel' / warm rain) resisting sentimental neatness.",
            keywords: ["understat", "restraint", "sentimental", "trowel", "austere"],
          },
          {
            point: "Synthesises how the bleak closing couplet ('nothing promised') honours emotional honesty over fabricated healing.",
            keywords: ["honesty", "unresolved", "bereavement", "solace", "finality"],
          },
        ],
        commonError:
          "Writing that 'the poem fails to comfort the reader so it has a weak ending'—missing that modern anti-elegies intentionally withhold consolation as an ethical resistance to false comfort.",
        hints: [
          "Recall the three classical elegiac stages (lament → praise → consolation) and check which stage is explicitly crossed out in Lines 3–4 and Line 6.",
          "Say Lines 1–2 aloud to hear the sharp /k/, /t/, /b/, /d/ stops contrasting against traditional lyric softness.",
        ],
      },
      {
        id: "4-poetry-and-drama-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare and contrast",
        guideRef: "poetic-form-metre-structure",
        marks: 6,
        question:
          "**Unseen Poetic Comparison.** Compare and contrast how these two unseen poems use **poetic form, lineation, caesura, and figurative imagery** to explore the tension between **preservation and freedom**:\n\n**Poem A (*\"Museum Case\"*):**\n*Beneath thick glass the pinned moth keeps its gold,*\n*Each vein arranged in symmetry and row;*\n*No wind disturbs the wing it cannot fold,*\n*No dust corrodes the stillness sealed below.*\n\n**Poem B (*\"Open Window\"*):**\n*Leave the latch unhooked—*\n*let rain bruise*\n*the cedar sill, let salt*\n*and ragged sparrows enter*\n*uncounted.*\n\nWrite a cohesive point-by-point comparative evaluation.",
        modelAnswer:
          "Both poems examine the cost of preserving beauty against open vulnerability, yet they deploy diametrically opposed structural architectures to enact containment versus release. Poem A locks its subject inside a strictly regular ABAB quatrain of end-stopped iambic pentameter, where metrical discipline and crisp symmetry structurally replicate the airtight display cabinet; conversely, Poem B adopts open free verse with staggered, shrinking line lengths and encroaching white space to stage organic unpredictability. In Poem A, visual stasis is sharpened through ironic negation ('No wind... No dust') and the chilling paradox of a wing the moth 'cannot fold', revealing that immaculate preservation demands lifelike paralysis. By contrast, Poem B breaks every line mid-clause through breathless enjambment ('let rain bruise / the cedar sill', 'enter / uncounted') and an urgent imperative em-dash caesura ('unhooked—'), welcoming physical wear ('bruise', 'ragged') as the necessary price of vitality. Whereas Poem A's sealed acoustic chime equates tidiness with deathly sterility, Poem B isolates the bare unrhymed closing word 'uncounted.' amidst white space—celebrating unruly life that resists museum classification altogether.",
        markScheme: [
          {
            point: "Frames an integrated comparative thesis contrasting how fixed form vs free verse enact containment versus release.",
            keywords: ["diametrically", "containment", "release", "fixed", "free verse"],
          },
          {
            point: "Analyses Poem A's regular ABAB rhyme and end-stopped iambic pentameter mirroring the airtight museum display case.",
            keywords: ["iambic", "end-stopped", "abab", "symmetry", "cabinet", "airtight"],
          },
          {
            point: "Analyses Poem A's figurative irony ('cannot fold' / 'No wind... No dust') exposing preservation as lifelike paralysis or sterility.",
            keywords: ["paralysis", "sterility", "paradox", "negation", "immaculate"],
          },
          {
            point: "Analyses Poem B's imperative dash caesura ('unhooked—') and insistent enjambment enacting spilled vitality and openness.",
            keywords: ["enjambment", "caesura", "imperative", "breathless", "staggered"],
          },
          {
            point: "Evaluates Poem B's sensory diction of imperfection ('bruise', 'ragged') and isolated closing word 'uncounted.' resisting classification.",
            keywords: ["uncounted", "white space", "classification", "vitality", "imperfection", "unruly"],
          },
          {
            point: "Maintains integrated point-by-point comparison throughout rather than separate disconnected summaries.",
            keywords: ["conversely", "by contrast", "whereas", "both", "opposed"],
          },
        ],
        commonError:
          "Writing one disconnected paragraph purely on Poem A and a second on Poem B—or claiming Poem B 'has no form' instead of analysing its deliberate visual lineation, dash caesura, and isolated closing word.",
        hints: [
          "Structure point-by-point across three lenses: (1) Container vs Open Architecture, (2) End-stopped Stasis vs Enjambed Overflow, (3) Sterile Perfection vs Messy Vitality.",
          "Look closely at the single isolated word ending Poem B ('uncounted.')—how does it directly answer Poem A's 'symmetry and row'?",
        ],
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: Dramatic Stagecraft, Dialogue, Subtext & Genre (10 Written Qs)
  // Marks progression: [2, 2, 3, 3, 4, 4, 4, 5, 5, 6] = 38 marks
  // =========================================================================
  {
    id: "4-poetry-and-drama-p4",
    title: "Written Paper 4: Dramatic Stagecraft, Dialogue & Genre",
    level: "SL",
    questions: [
      {
        id: "4-poetry-and-drama-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "dramatic-conventions-staging",
        marks: 2,
        question:
          "Read this two-part theatrical sound cue from an unseen play:\n\n*[Heavy hail rattles violently against the parlour shutters; CLARA rushes to bolt the catch. As she freezes staring at the floor, a low discordant violin note swells slowly across the auditorium, unheard by anyone onstage.]*\n\nDistinguish **diegetic sound** from **non-diegetic sound** in this cue, explaining the distinct dramatic purpose of each.",
        modelAnswer:
          "The violent hail rattling the shutters is diegetic sound because it occurs inside the fictional world and prompts Clara's physical reaction, grounding external threat in naturalistic reality. By contrast, the discordant violin drone is non-diegetic theatrical scoring heard exclusively by spectators, projecting Clara's unspoken internal dread directly into the auditorium.",
        markScheme: [
          {
            point: "Identifies the hail as diegetic sound heard inside the characters' world, anchoring external pressure or physical reaction.",
            keywords: ["diegetic", "fictional world", "reaction", "naturalistic", "external"],
          },
          {
            point: "Identifies the violin drone as non-diegetic scoring directed solely at the audience to project inner psychological dread.",
            keywords: ["non-diegetic", "audience", "spectators", "internal", "dread", "psychological"],
          },
        ],
        commonError:
          "Reversing diegetic and non-diegetic—remember that diegetic sound belongs inside the characters' story space (characters hear it), whereas non-diegetic cues reach spectators alone.",
        hints: [
          "Check which sound makes Clara physically run to bolt the shutter versus which sound leaves characters completely oblivious.",
          "Link each sound type to its specific dramatic function (external environment vs internal psychological mood).",
        ],
      },
      {
        id: "4-poetry-and-drama-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "subtext-dialogue-tragedy-comedy",
        marks: 2,
        question:
          "In Harold Pinter's theatrical craft (such as *The Homecoming* [Example text — not a set text]), playwrights calibrate **beats**, **pauses**, and **silences** with surgical precision. Distinguish how a **pause** differs from a full **silence** in dramatic intensity and subtextual function.",
        modelAnswer:
          "A pause signals charged tactical hesitation inside active dialogue where a character weighs words, absorbs a barb, or recalculates status before resuming speech. A full silence escalates far deeper into an oppressive theatrical void where verbal evasion collapses completely, forcing unspoken hostility or guilt to dominate the entire auditorium.",
        markScheme: [
          {
            point: "Defines a pause as charged hesitation or strategic recalculation within ongoing conversational exchange.",
            keywords: ["pause", "hesitation", "tactical", "recalculat", "weighs"],
          },
          {
            point: "Defines a silence as an oppressive breakdown of dialogue where unspoken subtext overwhelms the stage and auditorium.",
            keywords: ["silence", "void", "breakdown", "collapses", "oppressive", "dominate"],
          },
        ],
        commonError:
          "Treating 'beat', 'pause', and 'silence' as vague synonyms meaning 'the actor stops talking for a moment', rather than distinguishing escalating levels of conversational breakdown.",
        hints: [
          "Contrast recalculating your next reply (pause) against dialogue failing entirely (silence).",
          "Mention how a full silence shifts dramatic pressure straight onto subtext and physical stillness.",
        ],
      },
      {
        id: "4-poetry-and-drama-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "dramatic-conventions-staging",
        marks: 3,
        question:
          "Read this unseen silent opening (*\"The Watchmaker's Study\"*):\n\n*[Midnight. The study lies submerged in darkness save for one sharp slanted blade of corridor light cutting diagonally through the ajar door. Seated hunched at the corner desk, ARTHUR tears a stamped promissory note into quarters and presses the pieces firmly beneath the false lid of a tarnished brass snuffbox. His fingers pause—listening—as floorboards creak upstairs.]*\n\nAnalyse how **chiaroscuro lighting**, **kinesic posture**, and the **symbolic prop** construct moral tension before a line is spoken.",
        modelAnswer:
          "Slicing pitch darkness with a single diagonal shaft of corridor light creates stark chiaroscuro that visually dramatises secrecy, intrusion, and moral concealment. Arthur's hunched posture and abrupt freezing at the offstage creak deploy kinesic tension to betray physical guilt and paranoid vigilance instantaneously. Hiding the torn promissory note inside a tarnished brass snuffbox converts an antique heirloom into a potent symbolic prop embodying corrupted legacy and buried debt.",
        markScheme: [
          {
            point: "Analyses the chiaroscuro contrast (darkness vs slanted corridor light) externalising secrecy, exposure, or moral concealment.",
            keywords: ["chiaroscuro", "contrast", "secrecy", "concealment", "exposure"],
          },
          {
            point: "Analyses kinesic cues (hunched body, freezing fingers at the creak) visually enacting guilt and paranoia.",
            keywords: ["kinesic", "hunched", "guilt", "paranoi", "vigilance", "freezing"],
          },
          {
            point: "Evaluates the tarnished snuffbox / torn note as a symbolic prop concretising buried debt or corrupted inheritance.",
            keywords: ["symbolic prop", "heirloom", "corrupted", "debt", "buried", "legacy"],
          },
        ],
        commonError:
          "Referring to these bracketed cues as 'the narrator telling the reader what Arthur does'—always credit the playwright's stage directions sculpting live visual cues for an audience.",
        hints: [
          "Name the lighting aesthetic built from sharp contrast between darkness and a single slanted beam.",
          "Look at what hiding a destroyed financial document inside a tarnished heirloom visually symbolises.",
        ],
      },
      {
        id: "4-poetry-and-drama-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "subtext-dialogue-tragedy-comedy",
        marks: 3,
        question:
          "Read this unseen newsroom confrontation (*\"Press Proof\"*):\n\n**EDITOR:** *Pull the harbour column before midnight. The shipping board funds half our—*\n**REPORTER:** *—half our printing press, yes, which is precisely why I verified every manifest twice.*\n**EDITOR:** *(voice dropping flat and quiet)* *If that proof runs tomorrow, your desk won't be here by Monday.*\n**REPORTER:** *(swallowing hard)* *I thought... you promised editorial independence when... when I signed.*\n\nAnalyse how **interruption**, the **vocal shift**, and **trailing ellipses** chart a sharp reversal in conversational power.",
        modelAnswer:
          "Initially, the reporter seizes aggressive momentum through a bold mid-clause interruption ('—half our printing press'), completing the editor's commercial excuse to expose institutional bias. The editor instantly reclaims dominance not by shouting, but through a chillingly quiet vocal drop whose controlled threat strips away debate. Reduced to fractured clauses and trailing ellipses ('I thought... when...'), the reporter's syntax visibly disintegrates into hesitation and collapsing confidence under economic coercion.",
        markScheme: [
          {
            point: "Analyses the reporter's dash interruption challenging authority and exposing financial conflict mid-sentence.",
            keywords: ["interruption", "dash", "challenge", "momentum", "bias", "reclaim"],
          },
          {
            point: "Analyses the editor's quiet, flat vocal cue asserting calm authoritarian menace and shutting down debate.",
            keywords: ["vocal", "quiet", "menace", "dominance", "authoritarian", "threat"],
          },
          {
            point: "Analyses the reporter's trailing ellipses enacting hesitation, faltering resolve, and collapsing confidence.",
            keywords: ["ellipses", "ellipsis", "hesitation", "collaps", "disintegrat", "coercion"],
          },
        ],
        commonError:
          "Assuming the character who speaks loudest holds power—notice how the editor's quiet flat vocal drop crushes the reporter far more effectively than shouting, reversing status immediately.",
        hints: [
          "Track who holds the upper hand at Line 2 versus Line 4—what single stage direction flips the balance?",
          "Contrast the assertive dash (`—`) at the top with the faltering dots (`...`) at the bottom.",
        ],
      },
      {
        id: "4-poetry-and-drama-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "dramatic-conventions-staging",
        marks: 4,
        question:
          "Read this unseen domestic scene (*\"The Inspector's Visit\"*):\n\n*[A narrow tenant kitchen. HANNAH stands behind the wooden table washing cups. Without knocking, INSPECTOR REED pushes the outer door wide, steps straight inside without removing his rain-soaked trench coat, and sets a leather briefcase squarely atop her drying linen towel. Slowly he walks round the table until he stands directly beside her elbow.]*\n\n**REED:** *Cosy corner you've kept here, Mrs Kovacs.*\n**HANNAH:** *(stepping quickly two paces sideways toward the sink)* *I wasn't expecting anyone until Friday.*\n\nAnalyse how **unannounced entrance**, **prop intrusion**, **proxemic encroachment**, and **contradictory diction** establish intimidation.",
        modelAnswer:
          "Reed asserts immediate territorial dominance by entering unannounced without knocking and refusing to remove his wet coat, violating domestic boundaries before speaking. Dropping his heavy briefcase directly onto Hannah's clean linen towel uses aggressive prop placement to overwrite private care with bureaucratic authority. Rounding the furniture barrier to crowd her elbow executes predatory proxemic invasion—demonstrating that shrinking physical distance onstage encodes menace rather than warmth—which forces Hannah's defensive retreat toward the sink. Calling the invaded kitchen 'cosy' introduces chilling ironic subtext, weaponising fake affability to heighten helplessness.",
        markScheme: [
          {
            point: "Analyses the unannounced entrance and unremoved wet coat violating private domestic boundaries immediately.",
            keywords: ["unannounced", "entrance", "territorial", "boundaries", "violat"],
          },
          {
            point: "Analyses placing the briefcase onto the clean towel as symbolic prop intrusion asserting bureaucratic dominance.",
            keywords: ["briefcase", "prop", "towel", "bureaucratic", "intrusion", "overwrite"],
          },
          {
            point: "Analyses Reed rounding the table to close distance (predatory proxemic invasion) provoking Hannah's defensive step away.",
            keywords: ["proxemic", "invasion", "menace", "barrier", "retreat", "distance"],
          },
          {
            point: "Evaluates the clash between breezy diction ('Cosy corner') and threatening blocking creating chilling subtext.",
            keywords: ["ironic", "subtext", "affability", "contradict", "helpless"],
          },
        ],
        commonError:
          "Assuming narrowing physical distance between actors always signals affection—here Reed's closing distance combined with bypassing the table barrier visualises calculated intimidation.",
        hints: [
          "Track every boundary Reed crosses physically: the outer door, the clean towel, and the protective table.",
          "Contrast the friendly word 'Cosy' against every silent threatening action preceding it.",
        ],
      },
      {
        id: "4-poetry-and-drama-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "subtext-dialogue-tragedy-comedy",
        marks: 4,
        question:
          "Read this unseen excerpt (*\"The Will Reading\"*). From the previous scene, the audience already knows that SOLICITOR GRANT secretly swapped the late father's final page with a forged codicil transferring the mill to himself—a fact MARTHA does not know:\n\n**MARTHA:** *(placing a hand gratefully on Grant's sleeve)* *Father always said there wasn't a steadier steward in the county than you, Henry.*\n**GRANT:** *(patting her hand smoothly)* *I merely carry out his wishes to the very last letter, Martha.*\n**MARTHA:** *Then the mill stays in family hands—thank heaven.*\n**GRANT:** *(stepping slightly downstage as Martha turns to pour sherry; quiet aside to the auditorium)* *Family hands—provided one redefines family generously enough.*\n\nAnalyse how **dramatic irony**, **double-meaning subtext**, **physical irony**, and the **downstage aside** position the audience.",
        modelAnswer:
          "Sustained dramatic irony arises because spectators possess hidden knowledge of the forged codicil that Martha completely lacks, rendering her grateful praise painfully poignant. Grant's smooth assurance that he follows the father's wishes 'to the very last letter' layers cruel verbal double-meaning beneath apparent fidelity, alerting spectators to his literal manipulation of the document's final page. His patronising pat on her hand creates unsettling visual irony by disguising theft as paternal warmth. Stepping downstage for an unheard aside pulls spectators instantaneously into uncomfortable complicity, stripping away his polite mask to expose cynical predatory wit.",
        markScheme: [
          {
            point: "Explains how dramatic irony (spectator knowledge of the forgery exceeding Martha's) makes her gratitude acutely painful.",
            keywords: ["dramatic irony", "knowledge", "forged", "codicil", "poignant", "lacks"],
          },
          {
            point: "Decodes the cynical double-meaning/subtext in 'to the very last letter' punning on the substituted final page.",
            keywords: ["double-meaning", "subtext", "last letter", "literal", "manipulation", "page"],
          },
          {
            point: "Analyses the ironic physical cue (patting her hand) masking betrayal under reassuring paternal gesture.",
            keywords: ["visual irony", "patting", "paternal", "mask", "gesture", "betrayal"],
          },
          {
            point: "Evaluates the downstage aside—unheard by Martha onstage—drawing spectators into tense conspiracy and exposing Grant's cynicism.",
            keywords: ["aside", "complicity", "conspiracy", "unheard", "cynical", "downstage"],
          },
        ],
        commonError:
          "Calling Grant's final whisper a 'soliloquy'—because Martha remains physically present onstage pouring sherry, this brief remark addressed exclusively to spectators is strictly an aside.",
        hints: [
          "Check who is still physically onstage when Grant murmurs toward the auditorium—soliloquy or aside?",
          "Look closely at the literal pun hidden inside 'to the very last letter'.",
        ],
      },
      {
        id: "4-poetry-and-drama-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "subtext-dialogue-tragedy-comedy",
        marks: 4,
        question:
          "Read this unseen excerpt from a satirical comedy of manners (*\"The Charity Gala\"*):\n\n**LORD HASTINGS:** *Nothing elevates the human spirit quite like relieving poverty, my dear—it gives one's evening dress such moral lustre.*\n**LADY CLARA:** *Indeed, Arthur. Though do ensure the committee lists our donation in bold print; silent virtue is practically indistinguishable from stinginess.*\n**LORD HASTINGS:** *(checking his monocle anxiously)* *Heavens, yes—and remind the caterer to chill the champagne properly, or I shall simply lose faith in philanthropy altogether.*\n\nAnalyse how **epigrammatic inversion**, **satirical irony**, and **bathos** expose aristocratic hypocrisy here.",
        modelAnswer:
          "Following the rigorous craft of satirical comedy of manners, the playwright pairs lofty altruistic vocabulary ('elevates the human spirit', 'moral lustre') with self-absorbed vanity to puncture performative charity. Lady Clara's sharp epigrammatic inversion—equating 'silent virtue' with 'stinginess'—flips conventional Christian ethics upside down, exposing philanthropy as mere public status display. Lord Hastings's closing line executes comic bathos by plunging abruptly from grand moral ideals ('faith in philanthropy') down to improperly chilled champagne. Through cool intellectual detachment rather than heavy moralising, witty repartee invites spectators to laugh at—and critically judge—class pretension.",
        markScheme: [
          {
            point: "Analyses the clash between elevated philanthropic rhetoric ('elevates the human spirit') and shallow aristocratic vanity.",
            keywords: ["vanity", "performative", "hypocrisy", "altruistic", "pretension", "satirical"],
          },
          {
            point: "Analyses Lady Clara's epigrammatic inversion ('silent virtue' = 'stinginess') overturning traditional ethics to expose status-seeking.",
            keywords: ["epigram", "inversion", "flips", "overturn", "status", "ethics"],
          },
          {
            point: "Identifies comic bathos plunging from 'faith in philanthropy' down to chilled champagne.",
            keywords: ["bathos", "plung", "champagne", "trivial", "abruptly"],
          },
          {
            point: "Evaluates audience stance: witty detachment provokes critical laughter at institutional class hypocrisy rather than trivial entertainment.",
            keywords: ["detachment", "laughter", "critique", "class", "serious", "judge"],
          },
        ],
        commonError:
          "Dismissing the passage as 'lighthearted comic relief with no serious message'—satirical comedies deploy epigrammatic inversion and bathos as sharp social weapons against moral hypocrisy.",
        hints: [
          "Spot how Lady Clara flips a traditional moral virtue ('silent charity') completely on its head.",
          "Trace the comic drop in Lord Hastings's final sentence from grand 'philanthropy' straight down to cold champagne.",
        ],
      },
      {
        id: "4-poetry-and-drama-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "dramatic-conventions-staging",
        marks: 5,
        question:
          "Compare and contrast how **Naturalism**, **Expressionism (Plastic Theatre)**, and **Brechtian Epic Theatre (*Verfremdungseffekt*)** each manipulate the **fourth wall**, **lighting**, and **set architecture** to steer audience response.",
        modelAnswer:
          "The three staging traditions adopt sharply contrasting contracts with theatrical illusion to govern whether spectators immerse emotionally or scrutinise critically. Naturalism preserves an unbroken fourth wall, using lifelike domestic box-sets and realistic warm or ambient lighting so audiences empathise with characters under social pressure as if observing real life unmediated. Expressionist or plastic theatre retains emotional intensity while fracturing literal surface realism—bending translucent walls, distorted shadows, and haunting lighting cues to project a character's interior psychological turmoil directly onto stage space. Conversely, Brechtian Epic Theatre deliberately shatters the fourth wall through direct address, exposed lighting rigs, harsh work-lamps, and scene placards to trigger the Verfremdungseffekt (estrangement effect). Whereas naturalism invites immersion and expressionism externalises subjective anguish, Brecht interrupts passive pathos so spectators remain critically detached and interrogate changeable political structures.",
        markScheme: [
          {
            point: "Explains Naturalism's intact fourth wall, realistic box-set/lighting, and goal of empathetic audience immersion.",
            keywords: ["naturalism", "fourth wall", "box-set", "empathetic", "immersion"],
          },
          {
            point: "Explains Expressionism's distorted sets, translucent walls, or stylised lighting externalising interior psychological states.",
            keywords: ["expressionis", "plastic", "externalis", "psychological", "translucent", "distorted"],
          },
          {
            point: "Explains Brechtian Epic Theatre shattering the fourth wall via visible rigs, placards, or direct address (Verfremdungseffekt).",
            keywords: ["brecht", "verfremdungseffekt", "placards", "shatters", "exposed", "estrangement"],
          },
          {
            point: "Draws a sharp evaluative contrast between emotional immersion/subjectivity (Naturalism & Expressionism) and critical political detachment (Brecht).",
            keywords: ["conversely", "detachment", "pathos", "political", "critical", "whereas"],
          },
          {
            point: "Integrates lighting, set architecture, and audience stance smoothly across all three modes in precise IB dramatic register.",
            keywords: ["illusion", "spectators", "lighting", "contract", "scrutinise"],
          },
        ],
        commonError:
          "Conflating Expressionism with Brechtian theatre simply because both abandon literal photographic realism—Expressionism intensifies subjective emotion, whereas Brecht interrupts emotion to provoke cool social critique.",
        hints: [
          "Organise around the key dividing line: what does each mode do to the fourth wall, and how does it want the audience to feel?",
          "Distinguish clearly between Expressionism (heightening inner emotion visually) and Brecht (cooling emotion down for critical analysis).",
        ],
      },
      {
        id: "4-poetry-and-drama-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "subtext-dialogue-tragedy-comedy",
        marks: 5,
        question:
          "Read this unseen tragic climax (*\"The Dam Engineer\"*). Earlier, proud chief engineer VIKTOR ignored warnings and sealed the overflow sluice to win a civic award; now a deafening offstage roar shakes the stone study:\n\n**ASSISTANT:** *(bursting in soaked)* *The eastern spillway's gone—the lower valley's underwater, including your own timber mill and the workers' cottages!*\n**VIKTOR:** *(staring down at the signed steel blueprint on his desk, whispering)* *I locked that valve to prove the wall couldn't fail... and drove the whole river straight through my own gate.*\n*[Deep rushing water reverberates beneath the floorboards. Viktor lets the brass award medal slide silently off the table into the dark.]*\n\nEvaluate how the playwright deploys **hubris, hamartia, peripeteia, anagnorisis**, and **offstage soundscape / prop release** to shape tragic **catharsis**.",
        modelAnswer:
          "The climax crystallises a classic Aristotelian tragic chain transposed into modern civic ambition. Viktor's earlier hubris—arrogant determination to prove his masonry infallible for a medal—drove his fatal hamartia: the misjudgement of locking the overflow sluice rather than merely a cartoon character flaw. The burst spillway stages devastating peripeteia, reversing his engineered safeguard into the precise catastrophe destroying his own mill and workers' homes. His stunned whispered realisation ('drove the whole river straight through my own gate') delivers agonising anagnorisis too late to undo the ruin, visually reinforced as he lets the brass award slide silently into darkness—renouncing hollow pride. Meanwhile, the persistent offstage roar of rushing water makes irreversible destruction audibly inescapable, evoking Aristotelian pity and fear to propel spectators toward sobering moral catharsis.",
        markScheme: [
          {
            point: "Links Viktor's overweening pride (hubris) directly to his fateful error of judgement (hamartia: sealing the sluice).",
            keywords: ["hubris", "hamartia", "error", "misjudgement", "pride"],
          },
          {
            point: "Identifies peripeteia in the backfiring safeguard—locking the valve to prove strength triggers the exact flood destroying his mill.",
            keywords: ["peripeteia", "revers", "backfir", "safeguard", "catastrophe"],
          },
          {
            point: "Analyses Viktor's whispered self-indictment as late anagnorisis arriving after irreversible ruin.",
            keywords: ["anagnorisis", "recognition", "realisation", "too late", "irreversible"],
          },
          {
            point: "Evaluates the symbolic prop release (dropping the award into darkness) and offstage flood roar intensifying physical finality.",
            keywords: ["prop", "medal", "award", "offstage", "soundscape", "roar"],
          },
          {
            point: "Connects pity, fear, and humbled insight cleanly to Aristotelian catharsis.",
            keywords: ["catharsis", "pity", "fear", "moral", "sobering"],
          },
        ],
        commonError:
          "Defining hamartia vaguely as 'Viktor was a bad person' rather than naming his fateful error of judgement (locking the sluice), or conflating peripeteia (external reversal) with anagnorisis (inner recognition).",
        hints: [
          "Trace the exact causal sequence step-by-step: pride (hubris) → fatal miscalculation (hamartia) → backfiring reversal (peripeteia) → painful discovery (anagnorisis) → audience release (catharsis).",
          "Don't forget theatrical craft: connect BOTH the rushing water offstage AND the medal sliding off the desk.",
        ],
      },
      {
        id: "4-poetry-and-drama-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "subtext-dialogue-tragedy-comedy",
        marks: 6,
        question:
          "**IB Paper 1 Drama Close Reading.** Read this unseen extract (*\"The Border Station\"*) and analyse how the playwright integrates **stichomythia, deflective subtext, Pinteresque silence, symbolic prop handling, lighting, and a controlled exit** to dramatise a decisive shift in power:\n\n*[A sparse customs office at night. One cold overhead strip-lamp illuminates a metal desk centre-stage; the corners sit in slate gloom. OFFICER VANCE (50s) stands behind the desk tapping a rubber ink-stamp rhythmically. ELENA (30s) sits opposite on a folding chair, holding a worn leather passport cover.]*\n\n**VANCE:** *Your transit permit expired at six.*\n**ELENA:** *The mountain pass closed at five.*\n**VANCE:** *Schedules do not bend for snow.*\n**ELENA:** *Neither do avalanches bend for stamps.*\n**VANCE:** *(Stops tapping. Beat. Sets the ink-stamp squarely between them.)* *You're carrying a letter from the harbour union.*\n**ELENA:** *(quietly)* *The train to the coast leaves in ten minutes.*\n**VANCE:** *(leaning forward across the desk into the harsh glare)* *Open the lining of your coat, Elena.*\n**ELENA:** *(Silence. Slowly she opens the passport cover, withdraws a folded ministerial seal carrying the Premier's embossed crest, and slides it two inches across the metal desk into the pool of light. She never raises her voice.)* *Read the second signature, Officer.*\n**VANCE:** *(Eyes drop to the paper. Long pause. Slowly he lifts the rubber stamp, clicks its metal cover shut, and steps back out of the glare.)*\n**ELENA:** *(standing smoothly, reclaiming both papers)* *Goodnight, Officer.* *[She exits downstage-left, closing the office door softly without looking back. Vance remains motionless beside the empty chair under the buzzing strip-lamp.]*",
        modelAnswer:
          "Through tight interplay between dialogue rhythm and visual stagecraft, the playwright stages a quiet yet total inversion of institutional authority. Initially, harsh overhead strip-lighting and Vance's standing elevation behind the desk establish stark bureaucratic asymmetry, underscored by his rhythmic tapping of the rubber stamp—a symbolic prop asserting procedural control. Crisp opening stichomythia ('Schedules do not bend...' / 'Neither do avalanches...') immediately signals Elena's intellectual steel, refusing intimidation before her calm deflective subtext ('train... leaves in ten minutes') sidesteps Vance's accusation about the harbour union. When Vance escalates through predatory proxemic encroachment across the desk glare, Elena refuses verbal shouting and weaponises a Pinteresque silence instead. Sliding the embossed ministerial document deliberately into the central pool of light transforms a quiet counter-prop into visual checkmate, instantly collapsing Vance's authority as his long pause, shuttered stamp, and physical retreat into shadow dramatise defeat. Finally, Elena's courteous monosyllabic farewell and soft, unhurried exit strip Vance of confrontation, stranding him frozen under the cold fluorescent glare to emphasise how composure outmatches bluster.",
        markScheme: [
          {
            point: "Analyses opening lighting (cold strip-lamp), spatial elevation, and rhythmic stamp-tapping establishing Vance's initial institutional dominance.",
            keywords: ["strip-lamp", "elevation", "bureaucratic", "dominance", "asymmetry", "tapping"],
          },
          {
            point: "Analyses the opening stichomythia staging evenly matched verbal fencing and signalling Elena's quiet composure.",
            keywords: ["stichomythia", "fencing", "intellectual", "matched", "steel"],
          },
          {
            point: "Decodes Elena's deflective subtext sidestepping the union accusation while keeping control of tempo.",
            keywords: ["deflect", "subtext", "sidestep", "union", "accusation"],
          },
          {
            point: "Analyses Vance's proxemic lean into the glare countered by Elena's Pinteresque silence and strategic prop reveal in the light pool.",
            keywords: ["proxemic", "silence", "pinteresque", "symbolic prop", "checkmate", "light"],
          },
          {
            point: "Analyses Vance's defeated kinesics (long pause, shutting the stamp, stepping back into gloom) visually enacting the power reversal.",
            keywords: ["reversal", "pause", "retreat", "shadow", "collapse", "defeat"],
          },
          {
            point: "Evaluates Elena's smooth polite exit leaving Vance motionless under buzzing light to seal calm mastery over bluster.",
            keywords: ["exit", "softly", "stranding", "composure", "bluster", "motionless"],
          },
        ],
        commonError:
          "Walking chronologically speech-by-speech without analysing how lighting, proxemics, the competing props (rubber stamp vs ministerial seal), and silence actively drive the power reversal.",
        hints: [
          "Track the visual battle between TWO symbolic props across the metal desk: Vance's rubber ink-stamp versus Elena's embossed ministerial seal.",
          "Notice the spatial choreography inside the light pool: who steps INTO the harsh glare to intimidate, and who ends up retreating OUT of it?",
          "Evaluate why closing the door softly without looking back exerts sharper authority than slamming it in anger.",
        ],
      },
    ],
  },
];
