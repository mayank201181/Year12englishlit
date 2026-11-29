import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "2-time-and-space-p3",
    title: "Written Paper 3: Reception Horizons, Spatial Power & Translation Craft",
    level: "SL",
    questions: [
      {
        id: "2-time-and-space-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        marks: 2,
        commandTerm: "Define",
        guideRef: "production-reception-contexts",
        question:
          "Define **diachronic reception** and **synchronic reception**, making clear how the two lenses differ in the way they track changing interpretations of a literary work.",
        modelAnswer:
          "Diachronic reception traces how interpretations, stage revivals, and critical judgements of a work evolve across different historical periods or centuries. Synchronic reception, by contrast, compares how distinct cultural, regional, or political communities interpret the exact same work simultaneously within the same era.",
        markScheme: [
          {
            point: "Accurately defines diachronic reception as shifting audience/critical responses across historical periods or centuries.",
            keywords: ["centuries", "periods", "evolve", "across time", "eras", "revivals"],
          },
          {
            point: "Accurately defines synchronic reception as differing interpretations across distinct cultures or communities at the same time.",
            keywords: ["simultaneously", "same era", "same time", "communities", "regional", "cultural"],
          },
        ],
        commonError:
          "Reversing the two Greek prefixes—assuming *synchronic* means across centuries and *diachronic* means at the same moment, or claiming that reception shifts apply only to old classics.",
        hints: [
          "Use the Greek prefixes as anchors: *dia-* means 'across/through' (time) while *syn-* means 'together/at the same time'.",
          "Give a clear, separate sentence or contrasting clause for each term.",
        ],
      },
      {
        id: "2-time-and-space-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        marks: 2,
        commandTerm: "Explain",
        guideRef: "works-in-translation",
        question:
          "Explain why IB English A: Literature students should consult a translated edition's **paratext**, and state the key analytical boundary regarding a source language they cannot read.",
        modelAnswer:
          "Consulting paratext—such as the translator's preface, footnotes, and glossary—reveals the deliberate interpretive decisions shaping register, retained cultural idioms, and untranslatable customs in the studied edition. Crucially, candidates must never speculate or guess about wording in an unread source language; instead, every analytical observation must stay anchored strictly to visible features and documented notes in the English edition in front of them.",
        markScheme: [
          {
            point: "Explains that paratext (preface, footnotes, glossary) reveals deliberate translator choices regarding register, idioms, or cultural context.",
            keywords: ["preface", "footnotes", "glossary", "interpretive", "register", "idioms"],
          },
          {
            point: "States the strict IB rule against speculating or guessing about an unread source language, anchoring analysis in the visible English edition.",
            keywords: ["speculate", "guess", "unread", "visible", "documented", "english edition"],
          },
        ],
        commonError:
          "Inventing unsupported claims like 'In the original Japanese this verb is probably harsher'—or conversely ignoring footnotes altogether and treating a translated book as if the original author chose every English word.",
        hints: [
          "Name specific examples of paratext (preface, footnotes, glossary) and explain what factual insight they provide.",
          "State clearly what you must NEVER do when you cannot read the source language.",
        ],
      },
      {
        id: "2-time-and-space-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 3,
        commandTerm: "Explain",
        guideRef: "historical-cultural-lenses",
        question:
          "Explain how the three dimensions of the **Spatial Power Audit**—Access, Focalisation, and Trajectory (Stability vs Disruption)—elevate setting commentary beyond literal scenery description.",
        modelAnswer:
          "Rather than summarising rooms or landscapes as neutral mood wallpaper, the Spatial Power Audit interrogates setting as a symbolic arena of social hierarchy. Examining Access asks who crosses thresholds freely and who is confined, excluded, or surveilled, turning doors and walls into maps of privilege. Analysing Focalisation identifies whose gaze frames the environment—contrasting an authority's detached aerial perspective with an inhabitant's embodied vulnerability—while tracking Trajectory evaluates whether a space remains static, decays, or fractures over the work's arc to register historical and cultural transition.",
        markScheme: [
          {
            point: "Explains Access: interrogating who crosses thresholds freely versus who is confined, surveilled, or excluded.",
            keywords: ["thresholds", "confined", "excluded", "surveilled", "privilege", "crosses"],
          },
          {
            point: "Explains Focalisation: identifying whose viewpoint frames the space (e.g. map-maker/authority vs embodied inhabitant).",
            keywords: ["gaze", "aerial", "embodied", "viewpoint", "perspective", "inhabitant"],
          },
          {
            point: "Explains Trajectory: tracing whether a space stays static, decays, partitions, or transforms over the narrative arc.",
            keywords: ["decays", "fractures", "transforms", "arc", "static", "transition"],
          },
        ],
        commonError:
          "Describing setting only as atmospheric mood ('the dark room makes the scene sad') or listing physical objects in a room without connecting boundaries, vantage point, or spatial change to cultural power.",
        hints: [
          "Address each of the three dimensions—Access, Focalisation, and Trajectory—in its own crisp analytical point.",
          "Link every dimension explicitly to power, privilege, or historical change rather than visual decoration.",
        ],
      },
      {
        id: "2-time-and-space-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 3,
        commandTerm: "Explain",
        guideRef: "production-reception-contexts",
        question:
          "Explain how Hans Robert Jauss's **horizon of expectations** accounts for a literary work shifting from scandalous to canonical—or from celebrated to contested—even though its printed text never changes.",
        modelAnswer:
          "Jauss's horizon of expectations names the collective genre conventions, cultural assumptions, and moral frameworks an audience brings to reading. When a work initially disrupts its original audience's norms—such as Nora's shocking final departure in Henrik Ibsen's *A Doll's House* [Example text — not a set text]—it can trigger outrage or resistance, yet later societies with altered ethical horizons may embrace that exact provocation as visionary and canonical. Conversely, works once celebrated within imperial or patriarchal horizons become fiercely contested when contemporary lenses activate latent ironies, blind spots, and silences already embedded in the fixed text's craft.",
        markScheme: [
          {
            point: "Defines horizon of expectations as the shared genre norms, cultural values, and moral frameworks audiences bring to a text.",
            keywords: ["conventions", "moral", "frameworks", "assumptions", "collective", "norms"],
          },
          {
            point: "Explains how evolving ethical/cultural horizons invert reception (disruptive → canonical or celebrated → contested).",
            keywords: ["disrupts", "provocation", "visionary", "contested", "altered", "outrage"],
          },
          {
            point: "Clarifies that shifting lenses activate latent ambiguities, ironies, or silences already embedded in the unchanged text.",
            keywords: ["latent", "embedded", "silences", "ironies", "fixed", "blind spots"],
          },
        ],
        commonError:
          "Treating reception as a subjective free-for-all where 'readers can invent any meaning they want', rather than showing how shifting horizons activate real stylistic tensions already inside the text.",
        hints: [
          "Start by defining what an audience's 'horizon of expectations' consists of.",
          "Explain BOTH directions of shift (scandalous → canonical AND celebrated → contested) while keeping the fixed text at the centre.",
        ],
      },
      {
        id: "2-time-and-space-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Analyse",
        guideRef: "historical-cultural-lenses",
        question:
          "Read this unseen dramatic stage direction:\n\n> *[A colonial bungalow, 1927. Stage right: a wide mahogany dining room bathed in warm chandelier light, white linen folded beside silver bells. Stage left: a narrow pantry corridor lit by one sputtering kerosene lamp; a wooden service hatch separates the two rooms, hinged only from the dining side.]*\n\nAnalyse how staging, lighting, and spatial boundaries physicalise power dynamics before any dialogue is spoken.",
        modelAnswer:
          "Through crisp split-stage architecture, the playwright turns domestic colonial space into an immediate visual hierarchy of race, class, and command. Proxemic disproportion contrasts the expansive 'wide mahogany dining room' against the cramped 'narrow pantry corridor', spatially assigning physical comfort to privilege and constriction to unseen labour. Lighting reinforces this divide: the steady 'warm chandelier light' illuminates curated leisure ('white linen', 'silver bells' designed to summon obedient service), whereas the 'sputtering kerosene lamp' renders working space precarious and dim. Most incisively, the 'wooden service hatch' is 'hinged only from the dining side'—an architectural detail encoding asymmetric Access and surveillance, granting dining-room occupants unilateral control over visibility and interaction while locking domestic staff out of reciprocal entry.",
        markScheme: [
          {
            point: "Analyses split-stage proxemic contrast between the expansive mahogany dining room and narrow pantry corridor.",
            keywords: ["proxemic", "disproportion", "expansive", "cramped", "constriction", "split-stage"],
          },
          {
            point: "Evaluates contrasting lighting ('warm chandelier light' vs 'sputtering kerosene lamp') signifying privilege versus precarity.",
            keywords: ["chandelier", "kerosene", "precarious", "precarity", "dim", "curated"],
          },
          {
            point: "Analyses props of command ('silver bells', 'white linen') encoding domestic leisure sustained by summoned labour.",
            keywords: ["summon", "obedient", "leisure", "labour", "labor", "props"],
          },
          {
            point: "Evaluates asymmetric Access in the service hatch 'hinged only from the dining side' (unilateral control over boundary/visibility).",
            keywords: ["asymmetric", "unilateral", "access", "surveillance", "visibility", "reciprocal"],
          },
        ],
        commonError:
          "Treating stage directions as optional decorative scenery or overlooking the decisive mechanical detail that the hatch is 'hinged only from the dining side'—which encodes one-way power.",
        hints: [
          "Audit four specific theatrical elements: room proportions (proxemics), lighting contrast, 'silver bells', and the one-sided hinge on the hatch.",
          "Remember that drama constructs meaning visually before a single line is spoken.",
        ],
      },
      {
        id: "2-time-and-space-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Compare and contrast",
        guideRef: "works-in-translation",
        question:
          "Compare and contrast two English translations of an imagined proverb spoken during a tense village feast (literal gloss: *“No guest measures river-depth while sharing warm millet”*):\n\n- **Translation A:** *“Never complain about trouble while someone is kind enough to feed you.”*\n- **Translation B:** *“No guest measures the river's depth while sharing warm millet.”*\n\nEvaluate how each translation negotiates Lawrence Venuti's spectrum, figurative texture, and cultural register.",
        modelAnswer:
          "Translation A and Translation B occupy opposing poles along Lawrence Venuti's spectrum, producing contrasting levels of subtlety and cultural resonance. Translation A adopts blunt domestication: converting the proverb into transparent everyday advice ('Never complain… kind enough to feed you') achieves instant Anglophone clarity, yet it strips away poetic indirectness and flattens the speaker's polite restraint into overt scolding. By contrast, Translation B embraces disciplined foreignisation, retaining both the cautionary ecological metaphor ('measures the river's depth') and the culturally specific hospitality staple ('warm millet'). Consequently, Translation B preserves communal culinary texture, rhythmic compression, and dramatic subtext—allowing an understated proverb about shared sustenance to deliver a diplomatic warning without crude moralising.",
        markScheme: [
          {
            point: "Maps Translation A to domestication and Translation B to foreignisation along Lawrence Venuti's spectrum.",
            keywords: ["domestication", "foreignisation", "foreignization", "venuti", "poles"],
          },
          {
            point: "Evaluates BOTH Translation A's gain (instant readability/clarity) and cost (blunt scolding, loss of indirectness).",
            keywords: ["clarity", "scolding", "indirectness", "flattens", "transparent", "blunt"],
          },
          {
            point: "Analyses Translation B's preserved ecological metaphor ('measures the river's depth') and rhythmic compression.",
            keywords: ["ecological", "metaphor", "compression", "cautionary", "rhythmic", "understated"],
          },
          {
            point: "Evaluates cultural hospitality specificity ('warm millet') and diplomatic dramatic subtext preserved in Translation B.",
            keywords: ["hospitality", "culinary", "subtext", "diplomatic", "communal", "sustenance"],
          },
        ],
        commonError:
          "Declaring Translation A simply 'wrong' without acknowledging its domesticating trade-off (immediate clarity), or failing to comment on how losing the concrete metaphor ('river's depth', 'warm millet') alters dramatic subtext.",
        hints: [
          "Weigh BOTH gain and loss along Venuti's spectrum rather than merely calling one version 'better'.",
          "Notice how Translation A spells out a blunt reprimand while Translation B preserves veiled hospitality politeness.",
        ],
      },
      {
        id: "2-time-and-space-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Analyse",
        guideRef: "production-reception-contexts",
        question:
          "Read this unseen 1826 conduct-book extract:\n\n> *“A sensible young lady speaks chiefly to echo her host's contentment; cleverness is a jewel best locked in a private drawer lest it outshine her betters.”*\n\nAnalyse how an 1826 context of production and a contemporary context of reception illuminate the figurative choices and gender hierarchy in this sentence.",
        modelAnswer:
          "Anchored in sharp figurative language, this sentence exposes how polite etiquette polices gendered intellect across shifting historical horizons. Within an 1826 context of production structured by strict social deference and salon decorum, praising a 'sensible young lady' who harmonises with her host's mood framed female modesty as graceful tact rather than open hostility. Yet the diction itself embeds striking subordination: reducing female speech to an 'echo' strips away independent voice, while the metaphor casting 'cleverness' as a 'jewel best locked in a private drawer' paradoxically concedes women's intellectual brilliance even as it demands domestic concealment. Under a contemporary context of reception attentive to gender and class hierarchy, the warning 'lest it outshine her betters' exposes anxious institutional fragility—revealing that dominant authority relies on enforced female self-censorship rather than genuine superiority.",
        markScheme: [
          {
            point: "Situates the extract accurately within an 1826 production horizon (decorum, modesty, polite social deference).",
            keywords: ["decorum", "modesty", "deference", "tact", "salon", "graceful"],
          },
          {
            point: "Analyses the auditory reduction in 'echo' (stripping away independent agency/voice).",
            keywords: ["agency", "independent", "subordination", "strips", "voice", "passive"],
          },
          {
            point: "Evaluates the paradox of the metaphor 'jewel best locked in a private drawer' (acknowledging brilliance while mandating confinement).",
            keywords: ["paradox", "brilliance", "concealment", "confinement", "concedes", "intellect"],
          },
          {
            point: "Connects contemporary reception to 'lest it outshine her betters', showing dominant hierarchy depends on enforced self-censorship.",
            keywords: ["self-censorship", "fragility", "superiority", "enforced", "anxious", "hierarchy"],
          },
        ],
        commonError:
          "Slipping into presentism by simply writing 'This 1826 writer was sexist' without unpacking the brilliant paradox inside 'jewel best locked in a private drawer' or the revealing anxiety of 'lest it outshine her betters'.",
        hints: [
          "Focus on three exact textual anchors: 'echo', 'jewel best locked in a private drawer', and 'lest it outshine her betters'.",
          "Ask what the fear of being 'outshone' unintentionally admits about female intelligence.",
        ],
      },
      {
        id: "2-time-and-space-p3-q08",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 5,
        commandTerm: "Analyse",
        guideRef: "historical-cultural-lenses",
        question:
          "Read this unseen lyric stanza:\n\n> *“Past midnight the sleeper train slows on the estuary bridge;\n> conductors stamp blue ink over yesterday's border\n> while corridor whispers shift from one mother tongue to another,\n> and salt spray clouds the locked window between two dark shores.”*\n\nAnalyse how liminal spatial imagery, acoustic transition, and bureaucratic motifs dramatise displacement and hybrid identity.",
        modelAnswer:
          "Constructed as an archetypal borderland and liminal space, the overnight train suspended on an 'estuary bridge' physicalises identity caught between political and cultural territories. Slowing '[p]ast midnight' over tidal water—an estuary itself mixing fresh and salt currents—places passengers in an unsettled threshold between 'two dark shores', neither fully departed nor arrived. Inside the carriage, bureaucratic state power intrudes through 'conductors stamp[ing] blue ink over yesterday's border', a crisp visual metaphor exposing the arbitrary, palimpsestic fragility of national lines redrawn overnight. Immediately juxtaposed against official stamping, intimate acoustic fluidity emerges as 'corridor whispers shift from one mother tongue to another': hushed voices code-switch adaptively, enacting linguistic hybridity and cautious survival beneath state surveillance. Finally, 'salt spray cloud[ing] the locked window' unites confinement ('locked') with obscured foresight ('clouds'), crystallising how displaced migrants experience geopolitical frontiers simultaneously as containment and uncertain transit.",
        markScheme: [
          {
            point: "Identifies the estuary bridge / midnight sleeper train as a liminal or borderland threshold suspended between two territories.",
            keywords: ["liminal", "threshold", "suspended", "estuary", "territories", "transit"],
          },
          {
            point: "Analyses bureaucratic boundary-making in 'stamp blue ink over yesterday's border' (arbitrary, shifting state borders).",
            keywords: ["arbitrary", "palimpsest", "bureaucratic", "redrawn", "fragility", "state power"],
          },
          {
            point: "Evaluates acoustic code-switching in 'corridor whispers shift from one mother tongue to another' (hybridity / cautious survival).",
            keywords: ["code-switch", "hybridity", "hushed", "surveillance", "fluidity", "linguistic"],
          },
          {
            point: "Analyses the closing sensory image ('salt spray clouds the locked window') uniting confinement with obscured uncertainty.",
            keywords: ["confinement", "obscured", "containment", "uncertain", "foresight", "crystallis"],
          },
          {
            point: "Synthesises how spatial, auditory, and institutional imagery work together to negotiate belonging and geopolitical displacement.",
            keywords: ["juxtapos", "geopolitical", "migrants", "unsettled", "negotiate", "currents"],
          },
        ],
        markbands: [
          {
            band: "Band 1 (Limited)",
            marks: [1, 2],
            descriptor: "Paraphrases that passengers are crossing a border on a night train with little analysis of imagery or liminality.",
            indicators: ["Literal plot summary", "No analysis of sound or spatial symbolism"],
          },
          {
            band: "Band 2 (Adequate)",
            marks: [3, 4],
            descriptor: "Identifies liminal space accurately and comments on ink stamping, changing languages, and the locked window clearly.",
            indicators: ["Uses borderland/liminal lens", "Embeds key quotations cleanly"],
          },
          {
            band: "Band 3 (Perceptive)",
            marks: [5, 5],
            descriptor: "Perceptively integrates estuary liminality, palimpsestic border-stamping, hushed linguistic code-switching, and sensory confinement into a cohesive argument.",
            indicators: ["Unpacks 'estuary' + 'yesterday's border' + acoustic code-switching", "Authoritative analytical voice"],
          },
        ],
        commonError:
          "Summarising the literal train journey instead of unpacking the symbolic resonance of the 'estuary' (mingling waters), 'yesterday's border' (unstable political boundaries), and 'whispers' (cautious code-switching).",
        hints: [
          "Notice the ecological symbolism hidden inside 'estuary bridge'—where river water and sea water mingle between two shores.",
          "Contrast official 'blue ink' stamping against quiet 'corridor whispers' shifting languages, then unpack 'clouds the locked window'.",
        ],
      },
      {
        id: "2-time-and-space-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 5,
        commandTerm: "Evaluate",
        guideRef: "works-in-translation",
        question:
          "Evaluate the common misconception that **foreignisation is always superior to domestication** in literary translation. Illustrate your judgement across **two different literary forms** (such as live comic drama and culturally dense lyric poetry) and explain how an IB candidate applies balanced translational evaluation in the **Individual Oral**.",
        modelAnswer:
          "Treating foreignisation as unconditionally 'good' and domestication as 'bad' misunderstands Lawrence Venuti's spectrum, which maps artistic trade-offs rather than a moral scorecard. In culturally dense lyric poetry—where botanical symbols, kinship honorifics, or seasonal idioms carry centuries of resonance—moderate foreignisation protects semantic texture and resists Anglophone cultural erasure, provided opacity does not sever lyrical power. By contrast, in live comic or fast-paced dramatic theatre, immediate speakability, actor breath, and split-second acoustic timing are formal essentials: an overly foreignised pun buried beneath scholarly footnotes dies onstage, whereas nimble domestication can preserve the play's living satirical function and emotional urgency. Even poorly calibrated foreignisation in tragedy risks stiff, awkward cadence that distances audiences from dramatic immediacy. Therefore, during the tightly timed 10-minute Individual Oral (40 marks, pairing 1 English work with 1 translated work across ≤40-line extracts), a Band 5 candidate neither condemns domestication automatically nor lectures on abstract theory; instead, they weave concise evaluation of visible register, retained terms, or paratextual notes directly into how literary craft shapes their Global Issue.",
        markScheme: [
          {
            point: "Refutes the binary misconception by framing Venuti's spectrum as strategic artistic trade-offs rather than a moral hierarchy.",
            keywords: ["trade-offs", "trade-off", "scorecard", "binary", "unconditionally", "spectrum"],
          },
          {
            point: "Evaluates foreignisation's strengths (and opacity risk) in culturally dense poetry (idioms, honorifics, cultural texture).",
            keywords: ["erasure", "honorifics", "botanical", "opacity", "semantic", "texture"],
          },
          {
            point: "Evaluates domestication's genuine artistic defence in live drama/comedy (speakability, acoustic timing, actor breath, emotional urgency).",
            keywords: ["speakability", "timing", "immediacy", "urgency", "onstage", "breath"],
          },
          {
            point: "Identifies the specific risk of poorly judged foreignisation (awkward syntax, wooden cadence, audience alienation).",
            keywords: ["awkward", "stiff", "cadence", "distances", "dies", "calibrated"],
          },
          {
            point: "Applies balanced translational awareness practically to the Individual Oral (concise integration with Global Issue and visible edition craft within 10-min timing).",
            keywords: ["global issue", "paratextual", "10-minute", "concise", "40-line", "visible"],
          },
        ],
        markbands: [
          {
            band: "Band 1 (Limited)",
            marks: [1, 2],
            descriptor: "Defines domestication and foreignisation briefly but still declares one universally better without genre-specific evaluation.",
            indicators: ["Simplistic good/bad verdict", "No Individual Oral application"],
          },
          {
            band: "Band 2 (Adequate)",
            marks: [3, 4],
            descriptor: "Explains pros and cons of both strategies clearly across two genres and mentions the Individual Oral appropriately.",
            indicators: ["Covers poetry and drama trade-offs", "Accurate Venuti terminology"],
          },
          {
            band: "Band 3 (Perceptive)",
            marks: [5, 5],
            descriptor: "Delivers nuanced medium-specific evaluation of acoustic speakability vs cultural density, risks of both extremes, and disciplined IO timing/integration.",
            indicators: ["Links translation directly to dramatic vs poetic form", "Crisp IO strategic execution"],
          },
        ],
        commonError:
          "Agreeing halfway with the misconception by calling domestication 'lazy' or 'inaccurate', instead of defending why medium-specific demands like theatrical speakability and comic timing genuinely warrant strategic domestication.",
        hints: [
          "Explain what happens to a fast-paced stage joke or tragic monologue if a translator refuses any domestication.",
          "Finish with concrete Individual Oral advice: how do you evaluate translation concisely without stealing time from your Global Issue?",
        ],
      },
      {
        id: "2-time-and-space-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 6,
        commandTerm: "Analyse",
        guideRef: "historical-cultural-lenses",
        question:
          "Read this unseen postcolonial prose extract:\n\n> *“Inside the Imperial Botanical Gardens, medicinal vines from the northern hills were trimmed into symmetrical gravel squares and tagged with polished Latin brass; at dusk, after the iron gates clanged shut, old Kofi knelt beside the roots, pressing damp soil over exposed tendrils and whispering the healing names his grandmother had taught him before the survey road reached their valley.”*\n\nAnalyse how colonial spatial design, linguistic naming, and shifting focalisation negotiate imperial authority and resilient cultural memory.",
        modelAnswer:
          "Set within an archetypal colonial space, this extract dramatises how imperial authority seeks to discipline living indigenous knowledge—yet quietly reveals the limits of spatial control. Opening with geometric order, the 'Imperial Botanical Gardens' physically uproot 'medicinal vines from the northern hills' and prune them into 'symmetrical gravel squares', converting living vernacular healing into rigid aesthetic geometry. Bolting 'polished Latin brass' onto each specimen reinforces territorial conquest through imperial taxonomy: renaming flora in a European scholarly tongue erases local lineage and claims official mastery over nature. Acoustic and temporal transition then marks a decisive turn in Access and agency: once 'the iron gates clanged shut' at 'dusk'—an emblem of carceral enclosure that ironically empties the garden of colonial spectators—focalisation shifts downward to 'old Kofi' kneeling 'beside the roots'. Unlike the top-down surveyor's gaze, Kofi's tactile care ('pressing damp soil over exposed tendrils') re-establishes an embodied relationship with damaged ecological roots. Finally, 'whispering the healing names his grandmother had taught him' counterposes matrilineal oral memory against stamped brass signage, tracing a quiet spatial and linguistic subversion: though the 'survey road' altered the valley's geography, unofficial oral memory endures underneath the empire's symmetrical surface.",
        markScheme: [
          {
            point: "Analyses colonial spatial discipline in pruning wild 'medicinal vines' into rigid 'symmetrical gravel squares' (imposing aesthetic order on indigenous ecology).",
            keywords: ["geometric", "geometry", "uproot", "prune", "discipline", "rigid"],
          },
          {
            point: "Evaluates linguistic/taxonomic domination in 'polished Latin brass' (erasing local lineage via European naming).",
            keywords: ["taxonomy", "taxonomic", "renaming", "european", "erases", "lineage"],
          },
          {
            point: "Analyses the temporal/acoustic pivot ('at dusk', 'iron gates clanged shut') showing enclosure ironically creating nocturnal space beyond imperial gaze.",
            keywords: ["enclosure", "carceral", "nocturnal", "spectators", "ironically", "access"],
          },
          {
            point: "Evaluates embodied focalisation in Kofi kneeling 'beside the roots' and 'pressing damp soil over exposed tendrils' (contrasting surveyor distance with intimate care).",
            keywords: ["embodied", "tactile", "surveyor", "intimate", "damaged", "downward"],
          },
          {
            point: "Analyses oral counter-memory in 'whispering the healing names his grandmother had taught him' (intergenerational/matrilineal resistance).",
            keywords: ["oral", "matrilineal", "intergenerational", "counterposes", "endures", "signage"],
          },
          {
            point: "Synthesises how the passage links territorial disruption ('survey road') to quiet subversion without crude melodrama.",
            keywords: ["subversion", "territorial", "limits", "unofficial", "surface", "archetypal"],
          },
        ],
        markbands: [
          {
            band: "Band 1 (Limited)",
            marks: [1, 2],
            descriptor: "Summarises that colonial rulers renamed plants while Kofi remembers older names, with minimal close analysis of spatial craft.",
            indicators: ["Plot paraphrase", "Ignores geometric imagery and focalisation"],
          },
          {
            band: "Band 2 (Adequate)",
            marks: [3, 4],
            descriptor: "Links Latin tags and trimmed beds to colonial control and contrasts them with Kofi's whispers clearly.",
            indicators: ["Identifies naming vs oral memory contrast", "Sound embedded quotations"],
          },
          {
            band: "Band 3 (Good–Perceptive)",
            marks: [5, 6],
            descriptor: "Perceptively analyses geometric spatial disciplining, taxonomic erasure, the ironic turn of the closing gates, embodied tactile focalisation, and matrilineal oral subversion.",
            indicators: ["Integrates all three Spatial Power Audit lenses", "Sophisticated Criterion A & B synthesis"],
          },
        ],
        commonError:
          "Treating the garden as literal botany or overlooking the spatial irony of 'after the iron gates clanged shut'—where the very boundary meant to police colonial property clears space for quiet cultural persistence.",
        hints: [
          "Contrast two modes of interacting with the vines: 'trimmed into symmetrical gravel squares' + 'Latin brass' versus 'kneeling beside the roots' + 'damp soil' + 'whispering'.",
          "Notice the ironic pivot at 'dusk, after the iron gates clanged shut'—how does access shift when colonial spectators leave?",
        ],
      },
    ],
  },
  {
    id: "2-time-and-space-p4",
    title: "Written Paper 4: Context Without Fallacy & Integrated Exam Synthesis",
    level: "SL",
    questions: [
      {
        id: "2-time-and-space-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        marks: 2,
        commandTerm: "Distinguish",
        guideRef: "context-without-fallacy",
        question:
          "Distinguish between the **intentional fallacy** (Wimsatt & Beardsley, 1946) and the **biographical fallacy**, providing one short example phrase of each that IB Literature students must eliminate from essays.",
        modelAnswer:
          "The intentional fallacy treats a literary work's meaning as whatever the author supposedly privately meant or aimed to achieve—for instance writing 'The poet clearly wanted to make readers reject war'—instead of analysing what the achieved text enacts. The biographical fallacy, by contrast, collapses a crafted speaker, narrator, or character directly into the historical author's personal diary—for instance claiming 'Because the novelist suffered poverty, this protagonist voices her own resentment.'",
        markScheme: [
          {
            point: "Accurately defines intentional fallacy (equating meaning with private authorial design/purpose) with a clear phrase to avoid (e.g. 'wanted to', 'meant to').",
            keywords: ["privately", "aimed", "wanted to", "meant to", "achieved text", "purpose"],
          },
          {
            point: "Accurately defines biographical fallacy (collapsing speaker/character into historical author's life) with a clear phrase to avoid.",
            keywords: ["collapses", "diary", "personal", "protagonist", "crafted speaker", "historical author"],
          },
        ],
        commonError:
          "Merging both fallacies into one vague definition or confusing them with *pathetic fallacy*, which is a deliberate literary device attributing human emotions to weather or landscape.",
        hints: [
          "Keep the distinction sharp: one claims access to the author's private *purpose/goals*, while the other equates *speaker/character* with the author's real-life events.",
          "Include one brief banned example phrase for each fallacy.",
        ],
      },
      {
        id: "2-time-and-space-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        marks: 3,
        commandTerm: "Explain",
        guideRef: "works-in-translation",
        question:
          "State the official IB **Higher Level (HL)** minimum work-count breakdown (exams from May 2026) (including literary forms), and explain how the **non-overlap rule** applies if an HL student chooses a translated work for their **HL Essay**.",
        modelAnswer:
          "An IB English A: Literature HL course requires a minimum of 10 studied works in total: at least 7 from the PRL (at least 4 originally written in English and at least 3 works in translation), and 3 free-choice works, spanning all 4 literary forms (Poetry, Drama, Prose Fiction, and Literary Non-Fiction) across at least 3 periods and at least 4 countries or regions on 2+ continents. For the 1,200–1,500 word HL Essay (20 marks), a candidate may legitimately select any single studied work—including a work in translation. However, under the strict non-overlap rule, that translated work cannot be reused in either the Individual Oral (which separately locks 1 English + 1 translated work) or Paper 2, so students must protect reserve translated works early in their Learner Portfolio.",
        markScheme: [
          {
            point: "Accurately states HL work counts: min 10 total = ≥7 PRL (≥4 English + ≥3 Translated) + 3 Free Choice.",
            keywords: ["10", "7", "4", "3", "free-choice", "free choice", "prl"],
          },
          {
            point: "Accurately specifies HL breadth: all 4 literary forms (plus ≥3 periods and ≥4 countries/regions across ≥2 continents).",
            keywords: ["all 4", "four", "non-fiction", "continents", "periods", "regions"],
          },
          {
            point: "Confirms a translated work IS eligible for the HL Essay (1,200–1,500 words, 20 marks) and explains non-overlap across IO and Paper 2.",
            keywords: ["reused", "reserve", "1,200", "20 marks", "individually", "cannot be"],
          },
        ],
        commonError:
          "Mistakenly believing the HL Essay must be written on a work originally composed in English, or forgetting that committing a translated work to the HL Essay removes it from both the IO and Paper 2.",
        hints: [
          "Check every HL figure carefully: total works (10), PRL (≥7: English ≥4, Translated ≥3), Free Choice (3), and all 4 literary forms.",
          "Remember that HL Essay work eligibility includes translated works—provided zero works repeat across IO, HL Essay, and Paper 2.",
        ],
      },
      {
        id: "2-time-and-space-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 3,
        commandTerm: "Explain",
        guideRef: "context-without-fallacy",
        question:
          "Explain why **presentism** caps Criterion A and Criterion B scores when analysing historical literature, and describe how a Band 5 IB candidate examines troubling historical norms constructively.",
        modelAnswer:
          "Presentism reduces literary criticism to anachronistic moralising—dismissing or scolding an older text merely because its social world violates twenty-first-century ethics. Doing so caps Criterion A by replacing perceptive cultural understanding with simplistic verdicts, and starves Criterion B because the student ignores how style, narrative distance, and form actually work on the page. Instead, a Band 5 candidate distinguishes surface era assumptions from internal literary craft—analysing how irony, focalisation gaps, structural contradictions, or marginalised silences inside the text negotiate, expose, or complicate the values of its own historical horizon.",
        markScheme: [
          {
            point: "Defines presentism clearly as anachronistic moralising / scolding historical works solely against modern standards.",
            keywords: ["anachronistic", "moralising", "moralizing", "scolding", "dismissing", "violates"],
          },
          {
            point: "Explains exact rubric cost: flattens Criterion A nuance and starves Criterion B of stylistic/formal analysis.",
            keywords: ["verdicts", "starves", "distance", "form", "simplistic", "flattens"],
          },
          {
            point: "Describes constructive Band 5 method: tracing irony, focalisation, contradictions, or silences within the text's own historical horizon.",
            keywords: ["irony", "contradictions", "silences", "negotiate", "horizon", "complicate"],
          },
        ],
        commonError:
          "Assuming that avoiding presentism means defending unjust historical attitudes or refusing to mention racism, patriarchy, or empire—when in reality it means interrogating power *through textual craft* rather than lazy moral scolding.",
        hints: [
          "Connect presentism explicitly to BOTH Criterion A (interpretation) and Criterion B (authorial craft).",
          "Name specific textual mechanisms (irony, narrative distance, silences, contradictions) through which Band 5 readers analyse historical injustice.",
        ],
      },
      {
        id: "2-time-and-space-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Analyse",
        guideRef: "context-without-fallacy",
        question:
          "Read this unseen line from a 1924 factory-floor lyric:\n\n> *“Iron looms swallow our vowels until only the foreman's whistle has a voice.”*\n\nA student writes: *“During the 1920s, textile factories were deafening and abusive. Because the poet worked in a weaving mill, she felt oppressed and clearly wanted readers to strike against foremen.”*\n\nIdentify **two fallacies** in the student draft and rewrite its core insight into a concise, fallacy-free analytical paragraph using the **Anchor-in-Craft Chain**.",
        modelAnswer:
          "The student draft commits a history-essay dump ('During the 1920s, textile factories were deafening…'), the biographical fallacy (mapping the poem onto the poet's mill employment), and the intentional fallacy ('felt oppressed and clearly wanted readers to strike'). Anchored cleanly in textual craft: By personifying 'iron looms' that 'swallow our vowels', the line dramatises industrial machinery literally devouring human articulation and communal speech. The sonic contrast between erased collective 'vowels' and the singular piercing authority of 'the foreman's whistle'—ironically granted the only remaining 'voice'—registers how mechanized factory discipline silences worker agency and concentrates speech inside supervisory control.",
        markScheme: [
          {
            point: "Correctly diagnoses at least two specific fallacies (history-essay dump, biographical fallacy, and/or intentional fallacy).",
            keywords: ["biographical", "intentional", "history-essay dump", "history dump", "mind-reading"],
          },
          {
            point: "Rewrite analyses predatory personification ('iron looms swallow our vowels') as industrial machinery consuming human speech.",
            keywords: ["personif", "devour", "consum", "articulation", "machinery", "silenc"],
          },
          {
            point: "Rewrite evaluates the ironic acoustic/power contrast between collective erased 'vowels' and the singular 'foreman's whistle' owning 'voice'.",
            keywords: ["sonic", "acoustic", "ironically", "singular", "collective", "supervisory"],
          },
          {
            point: "Rewrite eliminates mind-reading verbs and uses disciplined analytical verbs ('dramatises', 'registers') connecting craft to industrial power.",
            keywords: ["dramatises", "dramatizes", "registers", "agency", "discipline", "concentrates"],
          },
        ],
        commonError:
          "Naming the fallacies accurately in part one, then accidentally sneaking an intentional-fallacy verb like 'the poet tries to make us sympathise' back into the rewritten paragraph.",
        hints: [
          "Spot all three flaws in the student draft and name at least two precisely before rewriting.",
          "In your rewrite, unpack the extraordinary linguistic metaphor of machines swallowing 'vowels' while a metallic 'whistle' claims a human 'voice'.",
        ],
      },
      {
        id: "2-time-and-space-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Explain",
        guideRef: "context-without-fallacy",
        question:
          "Explain how opening a **Paper 2 (May 2026, 25 marks)** comparative essay with a standalone 150-word **history-essay dump** hurts marks across specific Paper 2 rubric criteria, and demonstrate the **subordinate-clause integration** fix.",
        modelAnswer:
          "Under the May 2026 Paper 2 rubric (25 marks across five 5-mark criteria: A, B1, B2, C, and D), a standalone 150-word historical summary inflicts damage across multiple bands simultaneously. First, it weakens Criterion C (Focus & Organisation, 5 marks) by delaying a focused comparative thesis responsive to the exam prompt. Second, it wastes finite timed-exam minutes without offering textual craft or cross-work synthesis, directly starving Criterion B1 (Analysis & Evaluation, 5 marks) and Criterion B2 (Comparative Analysis, 5 marks), while leaving Criterion A (Knowledge & Understanding, 5 marks) ungrounded in interpretation. The disciplined fix is capping pure contextual framing to a single subordinate clause tethered immediately to literary craft—for example: 'Echoing postwar anxieties over social conformity, both works turn clipped domestic syntax and claustrophobic interiors into instruments of silent policing.'",
        markScheme: [
          {
            point: "References the exact May 2026 Paper 2 structure (25 marks total across five 5-mark criteria: A, B1, B2, C, D).",
            keywords: ["25 marks", "five", "b1", "b2", "5-mark", "5 marks"],
          },
          {
            point: "Explains damage to Criterion C (Focus & Organisation) by delaying a prompt-driven thesis.",
            keywords: ["criterion c", "focus", "delaying", "thesis", "organisation", "organization"],
          },
          {
            point: "Explains damage to Criterion B1 (Analysis & Evaluation) and Criterion B2 (Comparative Analysis) by starving craft and synthesis.",
            keywords: ["criterion b1", "criterion b2", "starving", "synthesis", "craft", "minutes"],
          },
          {
            point: "Demonstrates the subordinate-clause fix: one concise contextual framing clause attached directly to specific literary technique/quotation.",
            keywords: ["subordinate", "echoing", "tethered", "clipped", "concise", "framing"],
          },
        ],
        commonError:
          "Citing the outdated 30-mark Paper 2 total instead of the May 2026 25-mark five-criterion structure (A=5, B1=5, B2=5, C=5, D=5), or failing to provide a concrete sentence model of subordinate-clause integration.",
        hints: [
          "Verify the exact May 2026 Paper 2 mark breakdown first: 25 marks total = A (5) + B1 (5) + B2 (5) + C (5) + D (5).",
          "Close by writing a crisp one-sentence example starting with a subordinate contextual clause (e.g. 'Echoing…') directly followed by textual craft.",
        ],
      },
      {
        id: "2-time-and-space-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Analyse",
        guideRef: "production-reception-contexts",
        question:
          "Read this unseen 1911 colonial schoolroom prose extract:\n\n> *“On the blackboard the inspector chalked ‘London: Centre of Commerce’, while outside the slatted shutters the harbour cranes swung raw rubber bales onto steamers bound west.”*\n\nAnalyse how internal spatial juxtaposition and irony enable a rich dual-horizon reading here—even on an unseen **Paper 1** exam with zero author biography.",
        modelAnswer:
          "Even without biographical notes on an unseen Paper 1 passage, the sentence's internal spatial architecture constructs biting imperial irony across historical horizons. Inside the regimented classroom, the inspector's chalked slogan 'London: Centre of Commerce' echoes a 1911 production horizon that naturalised the European metropole as the self-evident engine of global wealth. Yet the subordinating conjunction 'while' immediately swings focalisation 'outside the slatted shutters' to the harbour, where mechanical cranes haul 'raw rubber bales onto steamers bound west'. Through this crisp interior/exterior juxtaposition, a contemporary postcolonial reception horizon exposes economic extraction hidden inside imperial education: London's status as 'Centre of Commerce' is not self-generated, but physically sustained by raw commodities drained westward from the colonised periphery.",
        markScheme: [
          {
            point: "Identifies internal classroom ideology ('London: Centre of Commerce') reflecting a 1911 metropolitan imperial horizon.",
            keywords: ["metropole", "metropolitan", "naturalised", "naturalized", "slogan", "regimented"],
          },
          {
            point: "Analyses structural/spatial juxtaposition created by 'while' and 'slatted shutters' contrasting official pedagogy against physical harbour labour.",
            keywords: ["juxtaposition", "interior", "exterior", "pedagogy", "conjunction", "swings"],
          },
          {
            point: "Evaluates the material irony of 'raw rubber bales onto steamers bound west' exposing one-way colonial resource extraction.",
            keywords: ["extraction", "commodities", "periphery", "drained", "sustained", "westward"],
          },
          {
            point: "Demonstrates text-led Paper 1 methodology: dual-horizon insight emerges strictly from internal textual cues without inventing biography.",
            keywords: ["internal", "postcolonial", "text-led", "cues", "unseen", "biographical"],
          },
        ],
        commonError:
          "Inventing external historical trivia about 1911 rubber prices instead of analysing the devastating syntactic and spatial irony linking 'London: Centre of Commerce' inside with 'raw rubber bales… bound west' outside.",
        hints: [
          "Focus on the architectural and grammatical hinge: 'while outside the slatted shutters'.",
          "Ask what economic contradiction the raw rubber moving west exposes about the claim chalked on the blackboard.",
        ],
      },
      {
        id: "2-time-and-space-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 5,
        commandTerm: "Analyse",
        guideRef: "context-without-fallacy",
        question:
          "Read this unseen excerpt from a contemporary migration memoir:\n\n> *“At sixteen I folded my mother's dialect away like an outgrown winter coat whenever I boarded the suburban train; today I search museum sound-archives for the exact cadence I once hurried to erase.”*\n\nExamine how the writer uses **retrospective persona**, **domestic-transit imagery**, and **structural irony** to explore cultural assimilation—and explain why reducing this passage to plain autobiography misses its literary craft.",
        modelAnswer:
          "Although memoir engages real-world migration experience, reading this passage as unmediated diary commits the biographical fallacy by overlooking its tightly sculpted literary form. The writer constructs a deliberate split between the anxious sixteen-year-old experiencing self and the reflective retrospective persona looking back from 'today', using balanced semicolon symmetry to measure the emotional cost of assimilation across time. In the first clause, the simile comparing 'my mother's dialect' to an 'outgrown winter coat' folded away before boarding 'the suburban train' merges intimate domestic warmth with liminal commuter transit: language becomes a cumbersome heritage garment shed for suburban upward mobility. The second clause pivots into poignant structural irony: the very 'cadence' once 'hurried to erase' must now be hunted inside institutional 'museum sound-archives', registering how living matrilineal speech has hardened into an endangered historical artefact. Recognising that selective metaphor, ironic temporal symmetry, and self-critical persona actively construct this pathos honours both historical migration context and rigorous Criterion B analysis.",
        markScheme: [
          {
            point: "Distinguishes historical author from crafted narrative persona (splitting the anxious sixteen-year-old experiencing self from the older retrospective self).",
            keywords: ["experiencing", "retrospective", "split", "sculpted", "unmediated", "diary"],
          },
          {
            point: "Analyses the simile 'like an outgrown winter coat' (associating maternal language with domestic warmth yet perceived adolescent embarrassment/obsolescence).",
            keywords: ["simile", "warmth", "garment", "shed", "obsolescence", "adolescent"],
          },
          {
            point: "Evaluates the liminal transit cue ('boarded the suburban train') linking spatial movement to class/cultural assimilation.",
            keywords: ["liminal", "commuter", "mobility", "upward", "transit", "suburban"],
          },
          {
            point: "Analyses structural/situational irony across the semicolon: a living voice once erased is now sought inside 'museum sound-archives' (institutionalised artefact).",
            keywords: ["semicolon", "symmetry", "artefact", "artifact", "institutional", "endangered"],
          },
          {
            point: "Explains explicitly why biographical reduction fails—literary craft (metaphor, symmetry, ironic persona) actively produces cultural meaning.",
            keywords: ["biographical fallacy", "criterion b", "selective", "pathos", "construct", "honours"],
          },
        ],
        markbands: [
          {
            band: "Band 1 (Limited)",
            marks: [1, 2],
            descriptor: "Treats the text as simple personal confession that the author now misses their mother's language, with little craft analysis.",
            indicators: ["Biographical summary", "Ignores simile and persona split"],
          },
          {
            band: "Band 2 (Adequate)",
            marks: [3, 4],
            descriptor: "Analyses the 'winter coat' simile and contrast with 'museum sound-archives' clearly and notes the difference between memoir and plain diary.",
            indicators: ["Identifies retrospective contrast", "Sound links to assimilation"],
          },
          {
            band: "Band 3 (Perceptive)",
            marks: [5, 5],
            descriptor: "Perceptively unpacks the experiencing/retrospective persona split, domestic-transit assimilation imagery, semicolon ironic symmetry, and anti-biographical craft.",
            indicators: ["Sharp non-fiction Criterion B mastery", "Cohesive integration of time and space"],
          },
        ],
        commonError:
          "Assuming that because memoir is literary non-fiction, the biographical fallacy does not apply—forgetting that memoirists still craft a selective persona through metaphor, omission, and retrospective irony.",
        hints: [
          "Separate the two voices inside the sentence: 'At sixteen I…' versus 'today I…'.",
          "Unpack BOTH the simile ('outgrown winter coat') and the chilling institutional shift into 'museum sound-archives'.",
        ],
      },
      {
        id: "2-time-and-space-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        marks: 5,
        commandTerm: "Design",
        guideRef: "context-without-fallacy",
        question:
          "**[HL Essay Craft]** An HL student studying a translated drama set in a divided postwar city proposes this **HL Essay (1,200–1,500 words, 20 marks)** research question:\n\n> *“How did the playwright's personal experience of the 1960s border wall inspire him to write about family division?”*\n\nDiagnose **three distinct rubric flaws** in this draft question, and **design** a refined Band 5 HL Essay line of inquiry anchored to formal dramatic craft, one of the **7 IB Literature Concepts**, and disciplined AoE 2 awareness.",
        modelAnswer:
          "This draft inquiry will stall across Criteria A, B, and C for three clear reasons. First, asking how 'personal experience… inspire[d] him to write' invites both the biographical fallacy and intentional fallacy—turning literary investigation into speculative author psychology. Second, it contains zero formal or genre-specific literary mechanism (ignoring staging, proxemics, lighting, or dialogue), which starves Criterion B analysis of dramatic craft. Third, it lacks an explicit anchor in one of the 7 IB Literature Concepts and risks encouraging a detached 1960s history dump rather than an arguable line of inquiry suited to 1,200–1,500 words. A refined Band 5 HL Essay line of inquiry would be: 'To what extent do fractured stage boundaries, offstage acoustic cues, and formal register shifts in [Play Title] represent the Transformation of domestic belonging into political alienation across a divided postwar space?' This revised question stays strictly non-overlapping with the IO and Paper 2, grounds cultural context directly inside theatrical craft (plus visible register in the studied translation), and opens a debatable conceptual argument for 20 marks.",
        markScheme: [
          {
            point: "Diagnoses Flaw 1: biographical and/or intentional fallacy ('personal experience… inspire him to write').",
            keywords: ["biographical", "intentional", "psychology", "speculative", "mind-reading"],
          },
          {
            point: "Diagnoses Flaw 2: absence of specific form-appropriate literary/dramatic mechanisms (starving Criterion B).",
            keywords: ["criterion b", "proxemics", "staging", "mechanism", "dramatic craft", "genre-specific"],
          },
          {
            point: "Diagnoses Flaw 3: missing 7-Concept anchor and/or risk of a detached 1960s history dump weakening Criterion C argument.",
            keywords: ["history dump", "criterion c", "concept", "arguable", "debatable", "detached"],
          },
          {
            point: "Designs a sharp, arguable refined question ('To what extent…' / 'How effectively…') pairing concrete dramatic techniques with an explicit IB Concept (e.g. Transformation, Representation, Identity, Culture).",
            keywords: ["to what extent", "transformation", "representation", "identity", "culture", "boundaries"],
          },
          {
            point: "Integrates disciplined HL/AoE 2 awareness (visible translation/register craft and/or strict non-overlap with IO and Paper 2 within 1,200–1,500 words).",
            keywords: ["non-overlap", "register", "translation", "paper 2", "individual oral", "1,200"],
          },
        ],
        markbands: [
          {
            band: "Band 1 (Limited)",
            marks: [1, 2],
            descriptor: "Notes loosely that the question is too biographical and proposes another broad thematic question without dramatic craft or an IB concept.",
            indicators: ["Vague diagnosis", "Refined question lacks literary techniques"],
          },
          {
            band: "Band 2 (Adequate)",
            marks: [3, 4],
            descriptor: "Identifies biographical/historical weaknesses accurately and drafts an improved question citing a dramatic feature and a concept.",
            indicators: ["Clear rubric critique", "Includes dramatic focus"],
          },
          {
            band: "Band 3 (Perceptive)",
            marks: [5, 5],
            descriptor: "Pinpoints all three rubric failure modes precisely and designs a publishable, arguable Band 5 HL Essay line of inquiry uniting dramatic craft, an IB Concept, and AoE 2 translational/non-overlap hygiene.",
            indicators: ["Exact Criteria A/B/C diagnosis", "Exemplary arguable HL Essay question"],
          },
        ],
        commonError:
          "Replacing 'personal experience' with another history question like 'How does the play show the history of the 1960s border wall?'—which merely swaps biographical fallacy for a history-essay dump instead of anchoring inquiry in dramatic craft and a Central Concept.",
        hints: [
          "Diagnose three separate flaws: biographical/intentional mind-reading, missing dramatic craft for Criterion B, and missing conceptual focus/arguable tension.",
          "Construct your new question with: 'To what extent' + specific theatrical features (e.g. stage boundaries, lighting, register) + one of the 7 IB Concepts + AoE 2 spatial tension.",
        ],
      },
      {
        id: "2-time-and-space-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 6,
        commandTerm: "Compare and contrast",
        guideRef: "production-reception-contexts",
        question:
          "Compare and contrast how two unseen texts separated by a century represent the exact same urban marketplace:\n\n- **Text 1 (1918 Municipal Survey):** *“Narrow timber stalls clog the cobbled arcade with unregulated chatter; widening the lane for motor-trams will bring hygienic order to the district.”*\n- **Text 2 (2019 Lyric Poem):** *“Beneath the six-lane flyover's grey ribs, / vendors lay basil on plastic tarps / where the old arcade still echoes in rainwater.”*\n\nCompare and contrast how historical horizon, literary form, and spatial diction reshape cultural attitudes toward urban modernity and memory.",
        modelAnswer:
          "Although both extracts centre on the identical urban market corridor, a century of shifting historical horizons—paired with opposing literary forms—completely inverts modernisation from sanitary triumph into elegiac resilience. Text 1, written as an institutional 1918 municipal survey, reflects an early twentieth-century technocratic horizon equating width, speed, and sanitation with progress. Its crisp prose casts vernacular community as obstruction and pathology: the harsh verb 'clog' and dismissive phrase 'unregulated chatter' frame informal street commerce as disorderly congestion to be cleared for 'motor-trams' and 'hygienic order'. Conversely, Text 2 adopts compressed lyric verse from a 2019 horizon alert to infrastructural alienation and gentrified displacement. Rather than celebrating sleek concrete efficiency, its skeletal metaphor transforms the 'six-lane flyover' into lifeless 'grey ribs' looming overhead. Beneath that concrete dominance, however, sensory intimacy endures: fragrant 'basil' arranged humbly on 'plastic tarps' negotiates economic precarity with resilient everyday life, while the closing auditory image—'the old arcade still echoes in rainwater'—turns natural reflection and acoustic memory into quiet resistance against urban erasure. Across both texts, shifting from bureaucratic prose to evocative lyricism reveals how time, genre, and spatial diction determine whether human noise is heard as nuisance to clear or heritage worth remembering.",
        markScheme: [
          {
            point: "Contrasts the 1918 technocratic/modernist production horizon (sanitation, speed, order) with the 2019 horizon alert to displacement and cultural memory.",
            keywords: ["technocratic", "sanitation", "displacement", "elegiac", "inverts", "progress"],
          },
          {
            point: "Contrasts literary form directly: institutional bureaucratic prose survey (Text 1) versus compressed figurative lyric poetry (Text 2).",
            keywords: ["bureaucratic", "institutional", "compressed", "lyricism", "verse", "survey"],
          },
          {
            point: "Analyses Text 1's pathologising/obstructive diction ('clog', 'unregulated chatter') framing informal community as disorderly nuisance.",
            keywords: ["obstruction", "pathology", "congestion", "dismissive", "nuisance", "informal"],
          },
          {
            point: "Analyses Text 2's stark skeletal metaphor ('six-lane flyover's grey ribs') reframing modern concrete infrastructure as sterile/lifeless dominance.",
            keywords: ["skeletal", "lifeless", "looming", "concrete", "dominance", "infrastructure"],
          },
          {
            point: "Evaluates Text 2's sensory resilience ('basil on plastic tarps') and haunting acoustic memory ('echoes in rainwater') resisting erasure.",
            keywords: ["resilient", "resilience", "fragrant", "precarity", "auditory", "erasure"],
          },
          {
            point: "Sustains integrated point-by-point comparison demonstrating how genre, era, and diction jointly shape spatial meaning.",
            keywords: ["conversely", "whereas", "although both", "across both", "noise", "heritage"],
          },
        ],
        markbands: [
          {
            band: "Band 1 (Limited)",
            marks: [1, 2],
            descriptor: "Notes simply that Text 1 wanted wider roads and Text 2 misses the old market, with separate summaries and minimal craft analysis.",
            indicators: ["Block summary", "No comparison of genre or diction"],
          },
          {
            band: "Band 2 (Adequate)",
            marks: [3, 4],
            descriptor: "Contrasts 1918 modernisation with 2019 nostalgia clearly, quoting 'clog', 'hygienic order', and 'grey ribs' effectively.",
            indicators: ["Clear historical contrast", "Addresses both texts accurately"],
          },
          {
            band: "Band 3 (Good–Perceptive)",
            marks: [5, 6],
            descriptor: "Delivers integrated comparative evaluation linking technocratic survey prose vs elegiac lyric verse, pathologising verbs vs skeletal infrastructure, and sensory acoustic survival.",
            indicators: ["Point-by-point synthesis", "Sharp genre and diction evaluation"],
          },
        ],
        commonError:
          "Writing two separate mini-essays (all of Text 1 followed by all of Text 2) without direct comparative pivots, or ignoring how *genre* (official survey prose vs lyric poetry) shapes each text's cultural stance.",
        hints: [
          "Weave Text 1 and Text 2 together across shared axes: historical horizon, literary form (survey vs lyric), and sound/spatial imagery ('unregulated chatter' vs 'still echoes in rainwater').",
          "Unpack the chilling corporeal metaphor in Text 2's 'six-lane flyover's grey ribs'.",
        ],
      },
      {
        id: "2-time-and-space-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 6,
        commandTerm: "Compare and contrast",
        guideRef: "historical-cultural-lenses",
        question:
          "Compare and contrast how these two unseen extracts from different literary forms use **domestic thresholds** to negotiate generational belonging and autonomy (demonstrating Paper 2 **Criterion B1 & B2** comparative synthesis):\n\n- **Extract A (Prose Fiction):** *“Every dusk her father slid the iron bolt across the courtyard gate before lighting the incense; inside, the jasmine smelled safe, yet the alley's laughter sounded miles away.”*\n- **Extract B (Translated Drama; translator's footnote notes the daughter drops a formal kinship honorific on the final clause):**\n  *[Interior of a narrow rented flat. A half-packed suitcase sits squarely on the threshold mat.]*\n  **DAUGHTER:** *“Honoured Father, your ledger kept our roof dry for twenty winters—yet a roof is not a sky. Look at me, Father: I am opening the latch.”*\n\nCompare and contrast how form-specific craft, spatial symbolism, and register (including translational nuance in Extract B) shape each work's stance on cultural tradition.",
        modelAnswer:
          "Both extracts position a daughter at a contested domestic threshold to negotiate—rather than crudely caricature—the tension between patriarchal shelter and personal autonomy, yet their contrasting literary forms yield strikingly different arcs of agency. In Extract A, third-person prose focalisation immerses the reader in quiet sensory ambivalence: the father's nightly ritual of sliding 'the iron bolt' before 'lighting the incense' pairs physical lockdown with ancestral devotion. Through olfactory warmth ('jasmine smelled safe') pivoted immediately by 'yet' against distant 'alley's laughter' sounding 'miles away', prose interiority registers traditional domesticity as simultaneously tender sanctuary and muffled isolation. Extract B, by contrast, externalises that exact negotiation through theatrical staging, physical props, and translational register shifts. Placing a 'half-packed suitcase… squarely on the threshold mat' visually freezes liminal departure onstage before speech even ends, while the antithetical metaphor contrasting a dry 'roof' against an open 'sky' honours paternal economic sacrifice ('your ledger') even as it rejects confinement. Crucially, the translated edition's paratextual footnote illuminates a decisive dramatic turning point: dropping the formal kinship title from 'Honoured Father' to plain 'Father'—paired with the present-continuous declaration 'I am opening the latch'—performs audible boundary-crossing where Extract A remains enclosed behind a bolted gate. Ultimately, while prose focalisation captures lingering emotional suspension inside ancestral security, translated dramatic craft physicalises verbal and spatial emancipation across the threshold.",
        markScheme: [
          {
            point: "Identifies shared nuanced negotiation (honouring shelter/devotion alongside exposure of confinement) rather than crude binary condemnation.",
            keywords: ["negotiate", "negotiation", "ambivalence", "sanctuary", "caricature", "sacrifice"],
          },
          {
            point: "Analyses Extract A's prose craft: focalisation, sensory juxtaposition ('jasmine smelled safe' vs 'alley's laughter… miles away'), and ritual lockdown ('iron bolt', 'incense').",
            keywords: ["focalisation", "focalization", "olfactory", "interiority", "muffled", "devotion"],
          },
          {
            point: "Analyses Extract B's dramatic spatial craft: visual staging of the 'half-packed suitcase… on the threshold mat' physicalising liminal departure.",
            keywords: ["staging", "props", "visually", "liminal", "externalises", "externalizes"],
          },
          {
            point: "Evaluates Extract B's figurative antithesis ('a roof is not a sky' / 'ledger') honouring provision while claiming broader autonomy.",
            keywords: ["antithetical", "antithesis", "paternal", "provision", "confinement", "economic"],
          },
          {
            point: "Integrates Extract B's translational/paratextual nuance accurately: footnote on dropping 'Honoured Father' to plain 'Father' marking audible register rupture.",
            keywords: ["paratextual", "footnote", "honorific", "register", "audible", "rupture"],
          },
          {
            point: "Sustains Criterion B2 comparative synthesis contrasting Extract A's enclosed stillness ('bolted gate') against Extract B's active agency ('opening the latch').",
            keywords: ["emancipation", "suspension", "whereas", "by contrast", "enclosed", "agency"],
          },
        ],
        markbands: [
          {
            band: "Band 1 (Limited)",
            marks: [1, 2],
            descriptor: "States that both fathers are strict and both daughters want freedom, summarising each passage separately without form or translation analysis.",
            indicators: ["Crude binary reading", "Ignores footnote and prose vs drama form"],
          },
          {
            band: "Band 2 (Adequate)",
            marks: [3, 4],
            descriptor: "Compares locked gate vs opening latch clearly and notes the suitcase and honorific shift, though form-specific comparison remains uneven.",
            indicators: ["Covers both extracts and footnote", "Basic comparative links"],
          },
          {
            band: "Band 3 (Good–Perceptive)",
            marks: [5, 6],
            descriptor: "Delivers Band 5 Paper 2 Criterion B1 & B2 synthesis contrasting prose sensory interiority against dramatic props, antithetical metaphor, and paratextual honorific rupture.",
            indicators: ["Sustained comparative craft throughout", "Nuanced negotiation stance on tradition"],
          },
        ],
        commonError:
          "Treating both fathers as one-dimensional villains—missing the affectionate nuance of 'jasmine smelled safe' and 'kept our roof dry for twenty winters'—or ignoring Extract B's paratextual translator footnote on dropping the formal honorific.",
        hints: [
          "Avoid binary villains: notice how BOTH extracts acknowledge real paternal protection ('jasmine smelled safe'; 'kept our roof dry') even while exposing confinement.",
          "Compare medium-specific craft directly: prose sensory focalisation ('iron bolt', 'miles away') vs dramatic staging ('suitcase on the threshold mat') and the translated footnote on dropping 'Honoured'.",
        ],
      },
    ],
  },
];
