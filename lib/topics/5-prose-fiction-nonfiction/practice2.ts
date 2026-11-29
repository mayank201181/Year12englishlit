import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Prose Fiction — Perspective, Time, Space & Symbolism (10 Written Qs)
  // Marks progression: [2, 2, 3, 3, 4, 4, 4, 5, 5, 6] = 38 marks
  // =========================================================================
  {
    id: "5-prose-fiction-nonfiction-p3",
    title: "Written Paper 3 — Prose Fiction: Perspective, Time, Space & Symbolism",
    level: "SL",
    questions: [
      {
        id: "5-prose-fiction-nonfiction-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "narrative-perspective-focalization",
        marks: 2,
        question:
          "Compare these two unseen versions of an apprentice baker pulling charred sourdough from an oven:\n\n> **Sentence A:** *\"I will lose half my weekly wages if Master Chen smells this burnt crust,\" she thought.*\n> **Sentence B:** *She would surely lose half her weekly wages if Master Chen smelled this burnt crust — and after lighting the hearth at four!*\n\nDistinguish the exact narrative technique used in Sentence A from that in Sentence B, noting one stylistic effect of Sentence B's form. [2 marks]",
        hints: [
          "Check pronouns, quotation marks, and reporting tags ('she thought') in Sentence A versus third-person past tense plus subjective modal ('surely') and exclamation in Sentence B.",
          "Explain how blending narrator syntax with unspoken character distress creates double-voiced immediacy.",
        ],
        modelAnswer:
          "Sentence A uses direct interior monologue (quoted direct thought), preserving first-person pronoun ('I'), future verb tense, quotation marks, and an explicit reporting clause to separate narrator from character. Sentence B deploys free indirect discourse, dropping quotation marks and reporting verbs while merging third-person past grammar with the apprentice's anxious modal ('surely') and exclamatory rhythm, creating double-voiced intimacy that draws readers inside her panic without abandoning subtle narrative framing.",
        markScheme: [
          {
            point: "Identifies direct interior monologue / quoted direct thought in Sentence A via first-person pronoun, quotation marks, or reporting clause.",
            keywords: ["direct interior monologue", "direct thought", "quotation marks", "reporting clause", "first-person"],
          },
          {
            point: "Identifies free indirect discourse in Sentence B (unquoted third-person past blended with modal/exclamation) and notes its double-voiced immediacy or intimacy.",
            keywords: ["free indirect discourse", "double-voiced", "intimacy", "immediacy", "unquoted"],
          },
        ],
        commonError:
          "Mistaking quoted or italicised first-person thought for free indirect discourse — always verify that quotation marks and reporting tags are absent while third-person past tense remains intact.",
      },
      {
        id: "5-prose-fiction-nonfiction-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "prose-time-setting-symbolism",
        marks: 2,
        question:
          "Distinguish between **pathetic fallacy** and **ironic environmental contrast** in prose fiction, explaining briefly how each alters the reader's emotional engagement with a distressed character. [2 marks]",
        hints: [
          "Compare when weather or landscape mirrors an inner emotional state versus when serene surroundings clash sharply against inner suffering.",
          "Link each technique to a distinct psychological effect on reader sympathy.",
        ],
        modelAnswer:
          "Pathetic fallacy attributes human emotions or temperaments directly to weather or landscape (such as hostile sleet or brooding mist), externalising inner turmoil so the physical world appears to amplify and validate the character's suffering. By contrast, ironic environmental contrast places bright, calm, or indifferent surroundings beside private anguish, intensifying isolation by emphasising that nature and society continue unbothered despite personal grief.",
        markScheme: [
          {
            point: "Defines pathetic fallacy (attributing human mood to weather/landscape) and links it to externalising or amplifying psychological turmoil.",
            keywords: ["externalising", "amplif", "mirrors", "temperament", "human emotion"],
          },
          {
            point: "Defines ironic environmental contrast (indifferent or cheerful surroundings clashing with inner pain) and links it to heightened isolation or alienation.",
            keywords: ["indifferent", "isolation", "alienation", "clash", "unbothered"],
          },
        ],
        commonError:
          "Labelling every weather reference 'pathetic fallacy' even when sunny skies or cheerful birdsong sharply contradict a grieving protagonist's despair.",
      },
      {
        id: "5-prose-fiction-nonfiction-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "narrative-perspective-focalization",
        marks: 3,
        question:
          "Read this unseen prose extract:\n\n> *Mrs Delgado pinned the white gardenia onto the bride's shawl with firm strokes. Naturally, modern girls possessed zero reverence for heirloom lace — hadn't she spent three evenings steaming out creases nobody else even noticed? Behind the marble pillar two minutes later, Elena unfastened the bruised flower and dropped it quietly into an umbrella stand.*\n\nAnalyse how shifting between external observation and **free indirect discourse** constructs domestic irony here. [3 marks]",
        hints: [
          "Identify the exact FID markers in Sentence 2 ('Naturally', unquoted rhetorical question, martyred tone).",
          "Trace the abrupt outward shift in Sentence 3 to Elena's silent physical gesture behind the pillar.",
          "Explain how the visual detail of the 'bruised flower' silently undercuts Mrs Delgado's pride.",
        ],
        modelAnswer:
          "Opening with brisk exterior staging ('firm strokes'), the passage glides smoothly into Mrs Delgado's aggrieved consciousness via free indirect discourse, signalled by the dismissive adverb ('Naturally') and unquoted rhetorical question lamenting unappreciated labour. This double-voiced framing exposes self-righteous martyrdom without heavy-handed narratorial condemnation. Abruptly snapping outward in the closing sentence to external observation of Elena discarding the 'bruised flower' generates quiet situational irony: Mrs Delgado's forceful devotion literally damages the heirloom she boasts of protecting, inviting silent defiance rather than filial gratitude.",
        markScheme: [
          {
            point: "Identifies free indirect discourse via unquoted adverbial colouring ('Naturally') and rhetorical question exposing self-righteous resentment.",
            keywords: ["martyr", "self-righteous", "resentment", "aggrieved", "rhetorical question", "unquoted"],
          },
          {
            point: "Tracks the outward focalisation shift to Elena's silent physical action behind the pillar.",
            keywords: ["external observation", "snapping outward", "outward", "silent", "defiance", "discarding"],
          },
          {
            point: "Evaluates the resulting domestic irony where Mrs Delgado's forceful control bruises what she claims to honour.",
            keywords: ["situational irony", "bruised", "undercut", "damages", "forceful", "controlling"],
          },
        ],
        commonError:
          "Reading Sentence 2 as the narrator's objective verdict that young people lack respect, rather than recognising free indirect discourse ironically exposing Mrs Delgado's possessiveness.",
      },
      {
        id: "5-prose-fiction-nonfiction-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "prose-time-setting-symbolism",
        marks: 3,
        question:
          "Read this unseen prose opening:\n\n> *\"Slide the oilcloth further under the joist — quick!\" Heavy leather boots were already striking the lower stairwell. As damp sheep's wool brushed Tariq's wrist from his soaked coat sleeve, he was twelve again in a warm cinnamon-scented pantry, watching his elder sister ink tiny railway codes along the margin of a recipe book.*\n\nExamine how an ***in medias res*** opening and a sensory-triggered **analepsis** cooperate to generate both suspense and emotional resonance. [3 marks]",
        hints: [
          "Look at what the breathless opening dialogue and approaching boots withhold and create immediately.",
          "Identify the exact tactile/olfactory trigger ('damp sheep's wool') that pulls Tariq backward in time.",
          "Compare the sensory contrast between the dangerous stairwell and the warm pantry to explain why this memory erupts right now.",
        ],
        modelAnswer:
          "Launching *in medias res* with urgent imperative speech and encroaching footsteps strips away comforting exposition, plunging readers directly into clandestine peril and shared adrenaline. Rather than inserting a mechanical backstory block, the narrative triggers an involuntary analepsis through wet wool brushing Tariq's wrist, mimicking how crisis reactivates protective childhood memory. Juxtaposing the cold threatened stairwell against the fragrant, intimate pantry reframes espionage not as impersonal politics but as inherited sibling loyalty, raising emotional stakes precisely as capture looms.",
        markScheme: [
          {
            point: "Explains how opening in medias res with imperative speech and footsteps creates immediate disorientation and urgent suspense.",
            keywords: ["disorientation", "exposition", "peril", "adrenaline", "urgency", "imperative"],
          },
          {
            point: "Identifies the tactile/sensory trigger launching involuntary analepsis during crisis.",
            keywords: ["involuntary", "trigger", "tactile", "sensory", "erupts", "reactivates"],
          },
          {
            point: "Analyses the tonal/sensory contrast (dangerous stairwell vs warm pantry) reframing political secrecy as personal familial loyalty.",
            keywords: ["loyalty", "sibling", "juxtapos", "contrast", "stakes", "familial"],
          },
        ],
        commonError:
          "Writing simply that 'the flashback gives background information on how Tariq learned codes' without analysing the involuntary sensory trigger or why the warm domestic memory intensifies immediate mortal stakes.",
      },
      {
        id: "5-prose-fiction-nonfiction-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "narrative-perspective-focalization",
        marks: 4,
        question:
          "Read this unseen first-person extract from a boarding-school matron's journal:\n\n> *Confiscating young Piotr's whittled willow flute was purely a matter of dormitory hygiene — raw bark harbours splinters, as any sensible guardian appreciates. Indeed, visitors invariably compliment the crisp lavender starch of our linen press, which I inspect personally every Friday. When Piotr pushed his untouched barley soup aside at dusk and pressed his forehead silently against the windowpane, I reflected with quiet pride how swiftly wholesome routine cures rustic homesickness.*\n\nAnalyse **four** distinct ways the passage exposes the narrator's unreliability. [4 marks]",
        hints: [
          "Track her euphemistic pretext ('dormitory hygiene', 'raw bark harbours splinters') disguising emotional cruelty.",
          "Notice the abrupt self-flattering detour to her lavender linen cupboard.",
          "Contrast Piotr's physical signs of devastation ('untouched... soup', 'forehead silently against the windowpane') with her smug conclusion ('cures rustic homesickness').",
          "Consider the broader ethical critique of institutional authoritarianism masquerading as maternal care.",
        ],
        modelAnswer:
          "First, the matron employs clinical, euphemistic rationalisation ('dormitory hygiene', splinter risk) to launder the cruel confiscation of a homesick child's sole cultural keepsake as rational duty. Second, an abrupt digression praising her starched lavender linen cupboard reveals narcissistic vanity and evasive self-congratulation right at the point of moral accountability. Third, a devastating fissure opens between Piotr's unmistakable bodily withdrawal (rejecting dinner, resting his forehead silently on glass) and her complacent misdiagnosis that institutional routine has 'cured' him. Fourth, patronising diction ('rustic homesickness', 'quiet pride') exposes deep ideological conditioning, condemning institutional discipline that confuses broken silence with healthy adjustment.",
        markScheme: [
          {
            point: "Identifies euphemistic or clinical rationalisation ('dormitory hygiene') disguising cruelty as sensible duty.",
            keywords: ["euphemis", "rationalis", "clinical", "hygiene", "launder", "pretext"],
          },
          {
            point: "Analyses the abrupt digression to the lavender linen cupboard as narcissistic vanity or evasion of accountability.",
            keywords: ["digression", "vanity", "narcissistic", "evasion", "accountability", "self-congratulat"],
          },
          {
            point: "Pinpoints the sharp gap between Piotr's physical signs of grief/withdrawal and her smug misinterpretation.",
            keywords: ["fissure", "gap", "withdrawal", "misdiagnosis", "misinterpret", "devastat"],
          },
          {
            point: "Evaluates patronising diction or ideological conditioning exposing how institutional authority mistakes silenced trauma for cure.",
            keywords: ["patronising", "ideological", "conditioning", "authoritarian", "silenced", "broken"],
          },
        ],
        commonError:
          "Asserting vaguely that 'the matron seems mean and biased' without pairing concrete micro-quotations (e.g., her claim of 'curing' homesickness versus Piotr's untouched soup and silent withdrawal).",
      },
      {
        id: "5-prose-fiction-nonfiction-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "prose-time-setting-symbolism",
        marks: 4,
        question:
          "Read this unseen prose extract:\n\n> *In their first rented parlour after crossing the border, Josef set the carved walnut chessboard beneath the bright brass lamp so neighbours from three streets away could gather over spiced tea. Five winters later, after the white queen snapped during a hurried move, he carved a replacement from a wine cork and played solitary endings against himself. By the winter the coal merchant refused credit, he wrapped the remaining knights in newspaper and sold them two at a time at the pawnshop, keeping only the empty baize box folded beneath his pillow.*\n\nAnalyse how the chessboard functions as an **evolving symbol** across three stages rather than a static emblem. [4 marks]",
        hints: [
          "Apply the Evolving Symbol Formula: initial concrete resonance → contextual pressure/improvisation → final ironic fracture.",
          "Trace what shifts across: communal parlour gatherings → cork-queen solitary games → pawned pieces leaving only an empty box beneath his pillow.",
          "Evaluate why the empty baize box carries more piercing pathos than the complete board ever did.",
        ],
        modelAnswer:
          "Initially, illuminated beneath a bright parlour lamp, the walnut chessboard operates as an emblem of cultural continuity and communal hospitality, recreating exiled solidarity around shared ritual. Under mounting displacement and loss, its symbolic meaning mutates: replacing the snapped white queen with a makeshift wine cork and playing solitary matches transforms community into bruised self-reliance and deepening isolation. When poverty forces Josef to liquidate the knights piece by piece for fuel, the symbol fractures completely — shifting from living heritage into consumable survival currency. Yet retaining the empty baize container beneath his pillow gives the motif a poignant final irony: stripped of every playable figure, the hollow box embodies grief's enduring outline, proving attachment persists long after material inheritance vanishes.",
        markScheme: [
          {
            point: "Establishes initial symbolic resonance of cultural continuity, community, or exiled solidarity around the brightly lit board.",
            keywords: ["continuity", "communal", "hospitality", "solidarity", "heritage", "exiled"],
          },
          {
            point: "Traces the middle mutation (cork replacement and solitary play) signalling improvised resilience alongside growing isolation.",
            keywords: ["isolation", "solitary", "makeshift", "mutates", "improvised", "fragil"],
          },
          {
            point: "Analyses economic fracture as pieces are sold for coal, turning heritage into survival currency.",
            keywords: ["fracture", "currency", "poverty", "survival", "liquidate", "commodit"],
          },
          {
            point: "Evaluates the poignant final irony of the empty baize box kept beneath his pillow representing enduring attachment to absence.",
            keywords: ["absence", "hollow", "empty", "irony", "attachment", "outline"],
          },
        ],
        commonError:
          "Reducing the extract to a flat equation ('the chessboard symbolises Josef's homeland') instead of tracing how contextual pressure mutates the object from communal ritual into solitary improvisation, liquidated survival, and haunted emptiness.",
      },
      {
        id: "5-prose-fiction-nonfiction-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "prose-time-setting-symbolism",
        marks: 4,
        question:
          "Read this unseen prose extract:\n\n> *For five hushed seasons the two meteorologists logged barometric pressure at dawn, melted snow over kerosene stoves, and rarely spoke beyond wind speeds.\n> Six months after the supply helicopter failed to arrive, a hairline split ran across the pine floorboard. During the four seconds before the snow-shelf sheared from the ridge, Anya watched three mercury droplets bead along the tilted glass tube, heard the tin kettle tremble once against the grate, and felt the wooden joists groan like taut rigging beneath her boots.*\n\nExamine how shifts in **narrative pacing** (duration) and **sensory framing** construct mounting dread here. [4 marks]",
        hints: [
          "Identify ALL THREE duration modes operating across the extract: opening summary, temporal ellipsis across the paragraph break, and closing dilated stretch.",
          "Connect each pacing shift directly to psychological states (monotonous routine → unspoken deprivation → hyper-aware terror).",
          "Unpack the sensory micro-details and simile ('like taut rigging') inside the four-second stretch.",
        ],
        modelAnswer:
          "The passage opens with compressed narrative summary, condensing five seasons of austere routine into one measured sentence to establish numbing rhythm and emotional stillness. Across the paragraph break, a stark temporal ellipsis omits six unvoiced months of isolation following the missed supply flight, letting narrative silence carry unseen scarcity and mounting fragility. Suddenly, duration collapses into an intense four-second stretch where discourse expands dramatically over tiny clock time, enacting mortal hyper-awareness. Inside that dilated instant, microscopic visual and auditory particulars (beading mercury, trembling tin) culminate in a nautical simile ('taut rigging') that recasts solid timber shelter as a strained vessel about to snap beneath irresistible alpine force.",
        markScheme: [
          {
            point: "Identifies opening compressed summary enacting monotonous routine, austerity, or emotional stillness.",
            keywords: ["summary", "compress", "routine", "monoton", "stillness", "austere"],
          },
          {
            point: "Identifies the temporal ellipsis across the paragraph break leaving six months of deprivation and growing peril unspoken.",
            keywords: ["ellipsis", "unspoken", "omits", "deprivation", "scarcity", "silence"],
          },
          {
            point: "Identifies the abrupt shift into dilated stretch across four seconds to enact hyper-aware shock or suspended dread.",
            keywords: ["stretch", "dilat", "hyper-awareness", "expands", "suspended", "slows"],
          },
          {
            point: "Analyses microscopic sensory detail and nautical simile ('taut rigging') reframing solid shelter as a fragile vessel under strain.",
            keywords: ["nautical", "vessel", "fragile", "strain", "microscopic", "simile"],
          },
        ],
        commonError:
          "Noting only that 'the pace speeds up during the avalanche' — in fact, Genette's pacing speed drops nearly to zero during the four-second stretch, deliberately slowing narrative time to magnify terror.",
      },
      {
        id: "5-prose-fiction-nonfiction-p3-q08",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "narrative-perspective-focalization",
        marks: 5,
        question:
          "Read this unseen prose extract:\n\n> *(1) Across the salt-marsh estuary that autumn, fourteen independent trawlers sold their licences to the southern cannery syndicate. (2) At dawn, Aris stood beside the weathered slipway coiling thirty metres of frayed hemp line. (3) He felt the familiar salt ache tighten behind his knuckles as the syndicate's white launch rounded the breakwater. (4) Thirty winters hauling nets in freezing chop, and now boys in pressed blazers expected him to bid for his own moorings? Let them smell low tide in January before lecturing anyone about efficiency. (5) Far out beyond the channel buoys, grey tidal water slid smoothly over the sandbar as though no keel had ever crossed it.*\n\nAnalyse how the writer modulates **psychic distance** and **focalisation** across all five sentences to dramatise economic erasure. [5 marks]",
        hints: [
          "Map Sentences 1 through 5 onto John Gardner's psychic distance scale (Level 1 → Level 2 → Level 3 → Level 4 FID → abrupt recoil back to Level 1).",
          "Examine exact linguistic markers of FID in Sentence 4 (rhetorical question, sarcastic dismissal 'boys in pressed blazers', defiant imperative).",
          "Evaluate why snapping abruptly back to cosmic Level 1 indifference in Sentence 5 delivers such chilling pathos.",
        ],
        modelAnswer:
          "The writer orchestrates a deliberate inward descent followed by a chilling outward recoil across John Gardner's psychic distance scale. Sentence 1 opens at Level 1 panoramic zero focalisation, reducing coastal dispossession to cool economic tally ('fourteen independent trawlers'). Sentences 2 and 3 zoom progressively from Level 2 social exterior (Aris coiling frayed hemp) into Level 3 close third-person internal focalisation via embodied sensory perception ('felt the familiar salt ache'), humanising abstract statistics through ageing labour. Sentence 4 drops into unquoted Level 4 free indirect discourse, where indignant rhetorical questioning, class-charged scorn ('boys in pressed blazers'), and defiant speech cadence let Aris's bitter pride erupt without reporting tags. Finally, Sentence 5 executes a stark recoil back to Level 1 panoramic detachment: the smooth indifferent tide erasing every trace of a keel mirrors institutional erasure, shrinking Aris's fierce protest into quiet historical invisibility.",
        markScheme: [
          {
            point: "Identifies Level 1 panoramic/zero opening framing collective dispossession in detached economic scale.",
            keywords: ["level 1", "panoramic", "zero focalisation", "detached", "economic", "statistics"],
          },
          {
            point: "Tracks progressive inward zoom through Level 2 exterior gesture into Level 3 close third internal sensation.",
            keywords: ["level 2", "level 3", "inward", "zoom", "close third", "embodied"],
          },
          {
            point: "Identifies Level 4 free indirect discourse via unquoted rhetorical question, class scorn, and defiant voice.",
            keywords: ["free indirect discourse", "level 4", "scorn", "indignant", "rhetorical question", "defiant"],
          },
          {
            point: "Identifies the abrupt outward recoil back to Level 1 panoramic perspective in the closing sentence.",
            keywords: ["recoil", "snap", "retreat", "outward", "back to level 1", "panoramic detachment"],
          },
          {
            point: "Evaluates how indifferent natural continuity ('no keel had ever crossed') embodies economic erasure and intensifies pathos.",
            keywords: ["erasure", "indifferent", "invisibility", "pathos", "shrink", "insignifican"],
          },
        ],
        commonError:
          "Labelling the whole passage statically as 'third-person limited' instead of tracking the dynamic arc down from Level 1 to Level 4 and the devastating recoil back to Level 1.",
      },
      {
        id: "5-prose-fiction-nonfiction-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "prose-time-setting-symbolism",
        marks: 5,
        question:
          "Read this unseen prose extract:\n\n> *At midday the mirrored steel facade of the Meridian Tower dropped a cold violet shadow directly across the cedar doorway of Qasim's Antiquarian Books, where floodwater still glistened along the threshold. Inside, Farah knelt beside sodden crates peeling damp tissue leaves apart one by one with tweezers, humming beneath her breath whenever a lithograph held its ink. By the cash register, her cousin Nadia stacked auction flyers beside a crisp estate-agent brochure, tapping a silver pen briskly against the counter each time a delivery lorry rattled the glass.*\n\nExamine how **spatial contrast**, **liminal setting**, **foil characterisation**, and **indirect gesture** work together to dramatise commercial displacement. [5 marks]",
        hints: [
          "Examine the architectural hierarchy: 'mirrored steel' corporate tower dropping a 'cold violet shadow' over a soaked 'cedar' bookshop.",
          "Note the bookshop's 'threshold' glistening with floodwater as a vulnerable liminal boundary.",
          "Contrast Farah's patient tactile restoration with Nadia's brisk commercial pragmatism as structural foils without flattening either into a villain.",
          "Link micro-gestures (tweezers/humming vs tapping a silver pen) to competing survival temperaments.",
        ],
        modelAnswer:
          "Architectural spatial contrast immediately encodes asymmetric commercial power: the towering mirrored steel edifice literally casts a chilling 'violet shadow' over the intimate organic timber ('cedar') of the independent bookshop, visualising corporate encroachment as looming erasure. Positioning floodwater along the 'threshold' turns this liminal doorway into a permeable boundary where external vulnerability already breaches private sanctuary. Within that threatened interior, Farah and Nadia operate as nuanced structural foils dramatising competing survival ethics rather than crude moral opposites. Indirect micro-gestures convey their clash without explicit authorial adjectives: Farah's kneeling posture, painstaking tweezers, and quiet humming embody reverent archival devotion, whereas Nadia's standing stance beside the cash register, estate brochures, and impatient tapping of a silver pen register pragmatic urgency to salvage financial stability before displacement consumes them both.",
        markScheme: [
          {
            point: "Analyses architectural spatial contrast (mirrored steel shadow vs organic cedar bookshop) encoding corporate power and encroachment.",
            keywords: ["spatial contrast", "corporate", "encroachment", "asymmetric", "shadow", "organic"],
          },
          {
            point: "Identifies the floodlit cedar doorway/threshold as a vulnerable liminal boundary signalling threatened sanctuary.",
            keywords: ["liminal", "threshold", "boundary", "sanctuary", "breach", "permeable"],
          },
          {
            point: "Analyses Farah's indirect gestures (kneeling, tweezers, humming) expressing patient archival devotion and preservation.",
            keywords: ["devotion", "preservation", "archival", "patient", "reverent", "tweezers"],
          },
          {
            point: "Analyses Nadia's contrasting stance and brisk gestures (register, brochures, pen-tapping) conveying urgent commercial pragmatism.",
            keywords: ["pragmat", "impatient", "commercial", "urgency", "brisk", "financial"],
          },
          {
            point: "Evaluates their foil interplay as a nuanced tension between competing survival strategies rather than a simplistic good-versus-evil binary.",
            keywords: ["foil", "competing", "survival", "nuanced", "binary", "opposites"],
          },
        ],
        commonError:
          "Treating Farah as purely 'good' and Nadia as 'greedy' — top-band foil analysis recognises how corporate displacement traps both cousins inside an agonising tension between heritage preservation and economic survival.",
      },
      {
        id: "5-prose-fiction-nonfiction-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "narrative-perspective-focalization",
        marks: 6,
        question:
          "Read this unseen **frame-narrative** extract:\n\n> *I have transcribed eighty-six-year-old lighthouse keeper Emil Brandt's tape-recorded recollections of the 1927 winter wreck exactly as he spoke them in his damp kitchen, though readers should note two irregularities. Whenever his account nears the signalling lantern on the western reef, Brandt falls silent to wind his pocket watch and never once pronounces Captain Voss's name, referring only to 'the officer from Bremen'. Moreover, whereas Brandt insists the foghorn sounded without interruption from dusk till midnight, the Harbour Board ledger I inspected in the civic archive records a forty-minute mechanical failure at ten. Still, listening again to the tremor behind his dry cough on the cassette, I find myself unsure whether I am auditing a flawed witness or intruding upon an old man's last defence.*\n\nEvaluate how **frame narration**, **textual contradiction**, **selective silence**, and **narratorial ambivalence** turn historical memory itself into an unstable text. [6 marks]",
        hints: [
          "Identify the double-layered structure: outer transcriber (present) mediating inner oral testimony (1927 wreck) alongside a third competing text (the Harbour Board ledger).",
          "Unpack Brandt's physical evasion (winding his watch, avoiding Captain Voss's name) as classic selective omission.",
          "Contrast the conflicting truth-claims (unbroken foghorn vs documented forty-minute failure).",
          "Evaluate the outer narrator's closing ethical shift from forensic 'auditing' to reluctant empathy ('intruding upon an old man's last defence').",
        ],
        modelAnswer:
          "By encasing Brandt's 1927 oral recollections inside a modern transcriber's commentary, the frame narrative strips testimony of transparent immediacy and foregrounds mediation, historical distance, and editorial filtering. Memory's fragility emerges through two intersecting fissures: first, selective silence and evasive ritual — pausing to wind a watch whenever the western reef approaches and stripping Captain Voss of his name — signal repressed trauma or guilt right at the scene of crisis. Second, juxtaposing Brandt's insistence on an uninterrupted foghorn against the civic archive's documented forty-minute breakdown stages a direct clash between competing versions of truth, challenging naive faith in either oral witness or cold institutional records. Crucially, the outer frame refuses comfortable forensic superiority. By noticing the acoustic vulnerability of Brandt's trembling voice on cassette and reframing scholarly 'auditing' as potential ethical intrusion, the transcriber exposes an irreconcilable tension between historical accuracy and human mercy — leaving the reader to confront historical memory not as settled archive, but as fragile, contested narrative construction.",
        markScheme: [
          {
            point: "Explains how the outer frame narrative foregrounds mediation, transcription, and historical distance rather than transparent testimony.",
            keywords: ["mediation", "frame", "distance", "editorial", "filtering", "transcrib"],
          },
          {
            point: "Analyses Brandt's watch-winding pause and avoidance of Captain Voss's name as selective omission signalling repressed guilt or trauma.",
            keywords: ["omission", "evasive", "repressed", "guilt", "trauma", "silence"],
          },
          {
            point: "Evaluates the direct micro-contradiction between Brandt's unbroken foghorn claim and the Harbour Board ledger's forty-minute failure.",
            keywords: ["contradict", "competing", "archive", "ledger", "breakdown", "fissure"],
          },
          {
            point: "Analyses the outer narrator's tonal shift from clinical forensic scrutiny ('auditing') toward reluctant empathy ('intruding').",
            keywords: ["auditing", "empathy", "intrusion", "ambivalence", "forensic", "mercy"],
          },
          {
            point: "Connects auditory evidence on cassette (tremor, dry cough) to emotional truth complicating mere factual verification.",
            keywords: ["auditory", "tremor", "emotional truth", "vulnerability", "cassette", "verification"],
          },
          {
            point: "Synthesises how layered competing texts render historical memory itself an unstable, contested narrative construct.",
            keywords: ["unstable", "contested", "construct", "fragile", "settled"],
          },
        ],
        commonError:
          "Concluding simply that 'Brandt is lying and the Harbour Board ledger proves the truth' — ignoring how the frame narrator's closing hesitation questions the ethics of cold auditing and leaves absolute certainty deliberately unresolved.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: Literary Non-Fiction — Genre, Persona, Rhetoric & Comparative Craft (10 Written Qs)
  // Marks progression: [2, 2, 3, 3, 4, 4, 4, 5, 5, 6] = 38 marks
  // =========================================================================
  {
    id: "5-prose-fiction-nonfiction-p4",
    title: "Written Paper 4 — Literary Non-Fiction: Genre, Persona, Rhetoric & Comparative Craft",
    level: "SL",
    questions: [
      {
        id: "5-prose-fiction-nonfiction-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "rhetoric-persona-truth-claims",
        marks: 2,
        question:
          "Compare these two unseen memoir renderings of a factory siren signalling closure:\n\n> **Sentence A:** *The noon whistle died. Gates swung inward. Nobody checked their watches.*\n> **Sentence B:** *Although the foreman insisted operations would resume by autumn, and because none of us wanted to alarm our apprentices while severance envelopes were still being sorted, we folded our aprons quietly.*\n\nDistinguish the exact **syntactic structure** of Sentence A from Sentence B, explaining one distinct psychological effect each creates. [2 marks]",
        hints: [
          "Count the subordinating conjunctions ('Although', 'because', 'while') in Sentence B versus none in Sentence A.",
          "Link unsubordinated clauses to stark shock/restraint and layered subordination to hesitant qualification or tangled memory.",
        ],
        modelAnswer:
          "Sentence A employs parataxis, placing brief independent clauses side by side with zero subordination to strip away explanation and enact stunned shock and stoic numbness. Sentence B employs hypotaxis, nesting subordinate clauses ('Although... because... while...') to arrange motives in logical hierarchy, enacting cautious qualification, emotional hesitation, and reflective complexity.",
        markScheme: [
          {
            point: "Identifies parataxis in Sentence A (unsubordinated equal clauses) enacting stunned shock, immediacy, or stoic restraint.",
            keywords: ["parataxis", "paratactic", "shock", "stoic", "numbness", "immediacy"],
          },
          {
            point: "Identifies hypotaxis in Sentence B (nested subordinate clauses) enacting layered qualification, hesitation, or analytical nuance.",
            keywords: ["hypotaxis", "hypotactic", "subordinate", "qualification", "hesitation", "hierarchy"],
          },
        ],
        commonError:
          "Dismissing Sentence A's parataxis as 'simple, childish writing' compared to Sentence B's 'advanced' hypotaxis — both are sophisticated stylistic architectures serving contrasting psychological realities.",
      },
      {
        id: "5-prose-fiction-nonfiction-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "rhetoric-persona-truth-claims",
        marks: 2,
        question:
          "Compare these two unseen speech lines:\n\n> **Line 1:** *We cleared the rubble; we patched the roofs; we kept the clinic lit.*\n> **Line 2:** *When funds shrank, they called for patience; when clinics closed, they called for patience; when roofs leaked, they called for patience.*\n\nDistinguish the exact **rhetorical scheme** operating through repetition in Line 1 versus Line 2, explaining how clause position alters rhetorical effect. [2 marks]",
        hints: [
          "Look strictly at WHERE repetition falls: clause openings in Line 1 versus clause endings in Line 2.",
          "Connect opening momentum ('We...') to active collective solidarity versus closing recurrence ('patience') to ironic stagnation.",
        ],
        modelAnswer:
          "Line 1 uses anaphora, repeating the opening subject ('We') at the start of successive clauses to build forward-driving momentum and resolute collective agency. Line 2 uses epistrophe, returning repeatedly to the closing phrase ('called for patience') at the end of every clause so worsening crises dead-end in the same hollow, infuriating refrain.",
        markScheme: [
          {
            point: "Identifies anaphora in Line 1 (repeated clause openings) driving incantatory momentum or resolute collective agency.",
            keywords: ["anaphora", "opening", "start", "momentum", "collective", "agency"],
          },
          {
            point: "Identifies epistrophe in Line 2 (repeated clause endings) creating ironic deadlock, stagnation, or exasperated indictment.",
            keywords: ["epistrophe", "end", "closing", "dead-end", "hollow", "refrain"],
          },
        ],
        commonError:
          "Calling both lines 'anaphora' or merely 'repetition' without distinguishing clause-initial anaphora from clause-final epistrophe and their distinct acoustic effects.",
      },
      {
        id: "5-prose-fiction-nonfiction-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "literary-nonfiction-genres",
        marks: 3,
        question:
          "Read this unseen **personal essay** opening:\n\n> *Across four rented kitchens in three cities, I have carried the same warped sycamore chopping board, its centre hollowed slightly by thirty years of onions, garlic, and borrowed knives. Friends tease me for packing splintered timber when sleek bamboo costs pennies at any station market. Yet running my thumb down that shallow wooden groove after unpacking cardboard boxes, I wonder whether migrant belonging is ever built from deeds and leases — or only from the small surfaces our hands have worn smooth enough to recognise in the dark.*\n\nAnalyse how the **anchoring anecdote**, **conceptual metaphor**, and **structural turn** exemplify literary personal-essay craft. [3 marks]",
        hints: [
          "Identify how a humble domestic object anchors abstract philosophical inquiry about migration.",
          "Locate the exact hinge word ('Yet') where playful anecdote pivots into open-ended lyric meditation.",
          "Notice how the hollowed wooden groove turns physical wear into a conceptual lens for belonging.",
        ],
        modelAnswer:
          "Opening with a textured anchoring anecdote centred on a scarred sycamore chopping board grounds abstract migration discourse inside lived tactile intimacy. At the crisp structural turn ('Yet'), the essayist pivots away from light social teasing toward reflective inquiry, shifting register from everyday banter into lyrical contemplation. Through quiet conceptual metaphor, the board's 'shallow wooden groove' challenges legalistic definitions of home ('deeds and leases'), framing belonging instead as embodied sensory memory shaped through ordinary persistence — ending characteristically on an open, self-questioning note rather than a dogmatic slogan.",
        markScheme: [
          {
            point: "Explains how the concrete anchoring anecdote (scarred sycamore board) grounds abstract themes of migration in tactile lived particularity.",
            keywords: ["anchoring", "tactile", "concrete", "particular", "grounds", "lived"],
          },
          {
            point: "Pinpoints the structural turn ('Yet') pivoting from playful domestic teasing into reflective philosophical inquiry.",
            keywords: ["turn", "volta", "pivots", "banter", "reflective", "contemplation"],
          },
          {
            point: "Analyses the conceptual metaphor of the worn wooden groove redefining belonging through embodied memory over legal ownership.",
            keywords: ["embodied", "legal", "ownership", "persistence", "open", "self-questioning"],
          },
        ],
        commonError:
          "Summarising the passage as 'the author likes an old chopping board because it reminds them of moving house' while missing the structural pivot ('Yet') and the genre-defining open philosophical reflection.",
      },
      {
        id: "5-prose-fiction-nonfiction-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "rhetoric-persona-truth-claims",
        marks: 3,
        question:
          "Read this unseen **memoir** excerpt:\n\n> *At fourteen I stared straight at my shoes whenever our landlord praised my mother's 'quiet gratitude' while raising the corner-shop rent by twenty per cent; my stomach knew the smile was a lock clicking shut. For fifteen years afterward, eager to seem worldly and diplomatic, I trained myself to describe him as a pragmatic businessman. Writing these lines at thirty-eight, I find myself apologising silently to that stubborn fourteen-year-old whose instinct was sharper than all my adult euphemisms.*\n\nAnalyse how the friction between the **experiencing self** and the **retrospective self** complicates authority and moral clarity here. [3 marks]",
        hints: [
          "Notice that this memoir inverts the usual pattern: who perceived ethical truth more accurately — the fourteen-year-old or the intervening adult?",
          "Examine the visceral metaphor ('lock clicking shut') alongside the adult's later rationalising jargon ('pragmatic businessman').",
          "Evaluate how apologising to the younger self constructs candid ethical ethos.",
        ],
        modelAnswer:
          "Rather than staging a predictable hierarchy where adult hindsight mocks childhood naivety, the memoirist inverts double-self authority: the fourteen-year-old experiencing self grasped coercive power viscerally ('lock clicking shut'), whereas years of adult socialisation dulled that clarity into polite complicity ('pragmatic businessman'). By explicitly contrasting youthful bodily instinct against adult euphemism, the retrospective persona exposes how maturity can disguise cowardice as diplomacy. Apologising silently to her younger self transforms self-critique into humble, compelling ethos, showing moral clarity as an ongoing act of unlearning rather than automatic wisdom.",
        markScheme: [
          {
            point: "Identifies the inversion of the double-self: the younger experiencing self perceived coercive exploitation more accurately than the later conforming adult.",
            keywords: ["invert", "inversion", "coercive", "visceral", "complicity", "younger"],
          },
          {
            point: "Analyses the lexical clash between visceral childhood metaphor ('lock clicking shut') and sanitising adult jargon ('pragmatic businessman', 'euphemisms').",
            keywords: ["lexical", "euphemism", "jargon", "sanitising", "metaphor", "diplomacy"],
          },
          {
            point: "Evaluates how the retrospective self's silent apology builds humble, self-critical ethos and models moral unlearning.",
            keywords: ["ethos", "humble", "self-critique", "unlearning", "candour", "apolog"],
          },
        ],
        commonError:
          "Writing reflexively that 'the older retrospective self is wiser than the naive experiencing self' without reading closely enough to notice that the passage explicitly reverses that dynamic.",
      },
      {
        id: "5-prose-fiction-nonfiction-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "literary-nonfiction-genres",
        marks: 4,
        question:
          "Read this unseen **travelogue** excerpt:\n\n> *Stepping off the alpine mail bus, I uncapped my fountain pen ready to sketch 'picturesque industrial melancholy' across the old copper-smelting valley. Two streets down, however, a night-shift mechanic leaning over a sputtering diesel generator wiped grease across his brow and laughed outright at my notebook: 'Every summer foreign writers photograph our cracked chimneys for ruins, yet nobody asks who keeps the substation humming till morning.' As a drizzle softened my glossy guidebook cover into grey pulp, I closed the page and listened instead.*\n\nAnalyse how the travel writer interrogates the **observer's gaze** through **lexical irony**, **structural pivot**, **direct local quotation**, and **symbolic detail**. [4 marks]",
        hints: [
          "Examine the scare-quoted tourist cliché ('picturesque industrial melancholy') paired with the writer's eager fountain pen.",
          "Locate the structural pivot ('Two streets down, however') introducing the mechanic's unmediated voice.",
          "Analyse what happens to power when the local worker laughs back and critiques foreign writers directly.",
          "Unpack the symbolic dissolution of the 'glossy guidebook cover into grey pulp' and closing posture ('listened instead').",
        ],
        modelAnswer:
          "At the outset, scare-quoted romantic jargon ('picturesque industrial melancholy') paired with a poised fountain pen deploys self-directed lexical irony, exposing how the outsider arrives pre-scripted to aestheticise working-class decline into literary scenery. The decisive structural pivot ('Two streets down, however') shatters that monologue by granting direct, unmediated speech to the night-shift mechanic, whose candid laughter reverses the observer's gaze and exposes how foreign travellers fetishise decay ('ruins') while erasing living labour ('keeps the substation humming'). Symbolically, rain dissolving the glossy guidebook into 'grey pulp' marks the collapse of prefabricated tourist authority. Closing quietly on closing the notebook and choosing to listen enacts genuine cultural humility, shifting the travelogue from extractive observation to reciprocal encounter.",
        markScheme: [
          {
            point: "Analyses self-directed lexical irony in scare-quoted aesthetic cliché ('picturesque industrial melancholy') exposing pre-scripted outsider framing.",
            keywords: ["aestheticis", "scare-quoted", "cliché", "pre-scripted", "irony", "outsider"],
          },
          {
            point: "Identifies the structural pivot ('however') redirecting authority toward direct local voice.",
            keywords: ["pivot", "turn", "direct", "unmediated", "authority", "shatters"],
          },
          {
            point: "Evaluates how the mechanic's quoted critique reverses the observer's gaze by exposing fetishised 'ruins' versus invisible living labour.",
            keywords: ["reverses", "fetishis", "living labour", "erasing", "critique", "agency"],
          },
          {
            point: "Interprets the disintegrating guidebook ('grey pulp') and closing silence ('listened instead') as the collapse of tourist presumption into humility.",
            keywords: ["humility", "collapse", "prefabricated", "disintegrat", "reciprocal", "listening"],
          },
        ],
        commonError:
          "Treating the mechanic merely as a charming colourful local character rather than analysing how his direct quotation actively dismantles the narrator's privileged tourist gaze.",
      },
      {
        id: "5-prose-fiction-nonfiction-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "rhetoric-persona-truth-claims",
        marks: 4,
        question:
          "Read this unseen **literary speech** excerpt delivered on the evening before a regional transport authority votes to scrap an island ferry line:\n\n> *I do not pretend that marine engines run on sentiment; every councillor here inherits tight ledgers after two storm winters. Yet check your own appendix before tomorrow's vote: one kilometre of mainland flyover concrete consumes three years of our ferry upkeep. This boat carries our midwives across winter squalls. This boat carries our schoolchildren before sunrise. This boat carries our elders home when bridges close. Cut a road and commuters detour; cut a ferry and an island disappears.*\n\nExamine how the orator integrates **ethos**, **logos**, **anaphoric tricolon**, and **antithesis** under ***kairos*** to drive civic urgency. [4 marks]",
        hints: [
          "Note the immediate concession in Sentence 1 building reasonable credibility (ethos) before citing the authority's own appendix (logos).",
          "Trace the escalating human progression inside the three 'This boat carries...' clauses.",
          "Unpack the epigrammatic final antithesis ('Cut a road... cut a ferry...') against tomorrow's imminent vote (kairos).",
        ],
        modelAnswer:
          "Opening with measured concession — acknowledging fiscal reality after storm winters — builds pragmatic ethos, disarming councillors who might dismiss islanders as merely sentimental. Sentence 2 anchors persuasive logos directly inside the authority's own data ('check your own appendix'), exposing asymmetrical spending while exploiting *kairos* ('before tomorrow's vote') to make inaction immediately accountable. The cadence then accelerates into an anaphoric tricolon ('This boat carries...'), uniting human life stages from birth ('midwives') through youth ('schoolchildren') to vulnerability ('elders') so infrastructure becomes a living civic lifeline rather than a budget line. Finally, stark parallel antithesis ('Cut a road... cut a ferry') reduces technical policy to an unforgettable existential verdict, reframing minor mainland inconvenience against permanent communal erasure.",
        markScheme: [
          {
            point: "Analyses opening fiscal concession as pragmatic ethos disarming scepticism and establishing fairness.",
            keywords: ["concession", "pragmatic", "ethos", "disarming", "fairness", "credibility"],
          },
          {
            point: "Analyses structured logos citing the council's own fiscal comparison alongside urgent kairos ('tomorrow's vote').",
            keywords: ["logos", "kairos", "asymmetrical", "spending", "accountable", "imminent"],
          },
          {
            point: "Analyses the anaphoric tricolon tracing full generational dependency (midwives, schoolchildren, elders) to humanise infrastructure.",
            keywords: ["tricolon", "anaphor", "generational", "lifeline", "humanis", "dependency"],
          },
          {
            point: "Evaluates the closing parallel antithesis framing mainland detour against existential erasure of an entire island community.",
            keywords: ["antithesis", "existential", "erasure", "inconvenience", "epigrammatic", "verdict"],
          },
        ],
        commonError:
          "Feature-spotting ('the speaker uses ethos, logos, anaphora, and antithesis to persuade the audience') without unpacking the specific fiscal concession, generational arc, or existential contrast inside the closing antithesis.",
      },
      {
        id: "5-prose-fiction-nonfiction-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "literary-nonfiction-genres",
        marks: 4,
        question:
          "Read this unseen **literary letter** from a concert violinist on tour to her elder brother:\n\n> *Dear Sam — You would scoff at the gilt chandeliers in the Vienna foyer and swear they wobble slightly whenever the tram rattles past, just like our old upright piano's loose B-flat key. The reviewer called last night's encore 'effortless grace', though naturally he never watched you tape sheet music together with brown parcel tape so I could practise scales before dawn. Tell Aunt Mina the rehearsals run smoothly. When the hall clears after applause, I still glance instinctively toward Row Four before remembering why that aisle seat stays folded upright.*\n\nAnalyse how **epistolary direct address**, **shared private shorthand**, **tonal modulation**, and **strategic unsaid grief** convey ambivalent exile. [4 marks]",
        hints: [
          "Look at how invoking Sam's imagined scoff ('You would scoff...') and private memories ('loose B-flat key', 'brown parcel tape') builds intimate warmth.",
          "Notice the sharp juxtaposition between public triumph ('gilt chandeliers', 'effortless grace') and humble working-class origins.",
          "Track the tonal drop in the final two sentences, especially what remains unnamed behind 'why that aisle seat stays folded upright'.",
        ],
        modelAnswer:
          "Direct epistolary address ('Dear Sam — You would scoff') casts the absent brother as an active ghostly interlocutor whose teasing scepticism anchors the violinist against glamorous alienation. Invoking private domestic shorthand (the wobbly piano key, parcel-taped scores) punctures the reviewer's polished cliché ('effortless grace'), grounding public acclaim in hidden familial sacrifice that strangers cannot see. A subtle tonal modulation arrives via the brisk, duty-bound instruction for Aunt Mina — performing polished composure before dropping abruptly into quiet elegiac stillness. By refusing to name death explicitly and focusing instead on a single empty folded seat in Row Four, strategic unsaid subtext allows unspoken bereavement to resonate with piercing restraint, revealing how artistic triumph intensifies rather than heals the ache of distance.",
        markScheme: [
          {
            point: "Analyses direct address imagining the brother's sceptical voice to establish intimate ongoing relationship.",
            keywords: ["direct address", "interlocutor", "intimate", "absent", "sceptic", "teasing"],
          },
          {
            point: "Explains how shared domestic shorthand (loose key, parcel tape) contrasts humble sacrifice against polished public praise.",
            keywords: ["shorthand", "sacrifice", "contrast", "punctures", "public", "glamour"],
          },
          {
            point: "Tracks tonal modulation from witty affectionate banter through dutiful reassurance into hushed elegiac stillness.",
            keywords: ["modulation", "banter", "elegiac", "stillness", "shift", "composure"],
          },
          {
            point: "Evaluates strategic unsaid grief in the unnamed 'folded upright' aisle seat generating piercing pathos through restraint.",
            keywords: ["unsaid", "subtext", "bereavement", "restraint", "pathos", "empty"],
          },
        ],
        commonError:
          "Overlooking the epistolary genre mechanics — treating the letter as a standard narrative monologue instead of examining how anticipating a known recipient and protecting relatives ('Tell Aunt Mina') shape what is performed versus withheld.",
      },
      {
        id: "5-prose-fiction-nonfiction-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "rhetoric-persona-truth-claims",
        marks: 5,
        question:
          "Read this unseen **memoir** passage:\n\n> *Perhaps the hospital corridor was half as long as it stretches in my memory; my cousin swears the stairwell buzzer never rang at all that night, and although I have checked two municipal almanacs insisting January 1986 stayed dry along the coast, I may have borrowed the wet sleet from another grief altogether. Still, my wool coat smelled of damp iron until morning. Some winters outlive their dates.*\n\nEvaluate how **epistemic hedging**, **hypotactic-to-paratactic syntactic pivoting**, and **Lejeune's autobiographical pact** negotiate factual fallibility versus emotional truth. [5 marks]",
        hints: [
          "Identify the cluster of epistemic hedges ('Perhaps', 'my cousin swears', 'I may have borrowed') and explain their paradoxical effect on ethos.",
          "Track the shift from the long, winding hypotactic opening sentence into two abrupt, stripped-down paratactic declarations.",
          "Connect this negotiation to Philippe Lejeune's autobiographical pact: how can a memoir stay truthful while conceding archival inaccuracy?",
        ],
        modelAnswer:
          "From its opening word, dense epistemic hedging ('Perhaps', 'I may have borrowed') paired with competing counter-evidence (her cousin's recall, dry municipal almanacs) openly destabilises literal archival certainty. Paradoxically, rather than violating Philippe Lejeune's autobiographical pact, this transparent self-interrogation strengthens candid ethos: the writer honours the pact of authentic historical identity precisely by refusing to counterfeit photographic precision. Formally, syntax performs the psychological breakthrough. The sprawling hypotactic opening ('although... insisting...') enacts the tangled, self-doubting labour of cross-examining fallible recall against external records. Snapping sharply into two austere paratactic closing sentences ('Still, my wool coat smelled of damp iron until morning. Some winters outlive their dates.') cuts decisively through archival hesitation, asserting via visceral sensory residue and aphoristic metaphor that emotional grief possesses an enduring truthfulness calendar records cannot erase.",
        markScheme: [
          {
            point: "Identifies epistemic hedging and conflicting archival/witness evidence exposing memory's literal fallibility.",
            keywords: ["epistemic hedging", "fallib", "archival", "destabilis", "uncertainty", "counter-evidence"],
          },
          {
            point: "Explains the ethical paradox: candid admission strengthens ethos while honouring rather than breaking Lejeune's autobiographical pact.",
            keywords: ["autobiographical pact", "lejeune", "paradox", "ethos", "candour", "honest"],
          },
          {
            point: "Analyses how the sprawling hypotactic opening enacts tangled self-doubt and careful negotiation against external records.",
            keywords: ["hypotactic", "hypotaxis", "tangled", "self-doubt", "negotiation", "qualification"],
          },
          {
            point: "Analyses the abrupt pivot to stark closing parataxis cutting through hesitation with definitive clarity.",
            keywords: ["paratactic", "parataxis", "pivot", "austere", "definitive", "finality"],
          },
          {
            point: "Evaluates how visceral sensory residue ('damp iron') and closing aphorism validate emotional truth beyond literal chronology.",
            keywords: ["emotional truth", "sensory", "aphoristic", "enduring", "chronology", "calendar"],
          },
        ],
        commonError:
          "Claiming that admitting memory errors 'weakens the writer's credibility' — missing how epistemic hedging builds superior candid ethos and sets up the decisive paratactic assertion of emotional truth.",
      },
      {
        id: "5-prose-fiction-nonfiction-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "rhetoric-persona-truth-claims",
        marks: 5,
        question:
          "Read this unseen **civic essay** excerpt opposing a waterfront hotel redevelopment:\n\n> *We all belong to these salt-stained fish stalls; none of us can stomach watching developers amputate our working shoreline for sterile glass lobbies. As emeritus heritage architect Dr Vance aptly observes, 'Once limestone quays yield to speculative concrete, civic soul perishes irreversibly.' A handful of temporary hospitality trainees have expressed predictable optimism about seasonal shifts, yet true citizens recognise that concrete towers erase decades of shared maritime dignity.*\n\nEvaluate BOTH how the writer constructs **persuasive rhetorical force** AND how a **critical or resisting reader** would interrogate the passage's **truth-claims and selective framing**. [5 marks]",
        hints: [
          "First unpack the persuasive toolkit: surgical/corporeal metaphor ('amputate'), evaluative contrast ('salt-stained' vs 'sterile glass'), and expert authority (ethos).",
          "Then adopt a resisting-reader lens: interrogate who collective pronouns ('We all', 'none of us', 'true citizens') silently exclude.",
          "Inspect whose voice gets verbatim quotation with prestigious title versus who is minimised into an anonymous dismissive paraphrase.",
        ],
        modelAnswer:
          "On one level, the essay deploys potent rhetorical craft to defend working-class waterfront heritage. Surgical metaphor ('amputate') frames redevelopment as violent bodily mutilation, while tactile contrast pits authentic lived texture ('salt-stained') against soulless corporate coldness ('sterile glass lobbies'). Invoking Dr Vance's prestigious title and aphoristic warning further reinforces institutional ethos and elegiac gravity. Yet a resisting IB reader must interrogate how the passage manufactures performative consensus through exclusionary framing. Universalising pronouns ('We all', 'none of us') and gatekeeping diction ('true citizens') silently disenfranchise residents who support economic renewal, equating dissent with civic disloyalty. Most tellingly, selective quotation grants verbatim authority to an emeritus architect while compressing young hospitality workers into a patronising, unquoted dismissal ('a handful... predictable optimism'), exposing how nostalgic heritage rhetoric can inadvertently silence precarious labour voices seeking livelihood.",
        markScheme: [
          {
            point: "Analyses corporeal/surgical metaphor ('amputate') and lexical contrast ('salt-stained' vs 'sterile') framing redevelopment as cultural violence.",
            keywords: ["surgical", "mutilation", "violence", "sterile", "lexical contrast", "corporeal"],
          },
          {
            point: "Identifies appeal to prestigious expert ethos via Dr Vance's quoted authority and solemn phrasing.",
            keywords: ["ethos", "expert", "authority", "emeritus", "prestigious", "solemn"],
          },
          {
            point: "Interrogates performative consensus in universalising pronouns ('We all', 'none of us') and gatekeeping label ('true citizens').",
            keywords: ["consensus", "exclusionary", "gatekeeping", "disenfranchise", "pronouns", "unanimity"],
          },
          {
            point: "Exposes selective framing: verbatim named quotation for the architect versus minimised, patronising paraphrase of hospitality trainees.",
            keywords: ["selective", "verbatim", "minimis", "patronising", "silenc", "paraphrase"],
          },
          {
            point: "Synthesises balanced evaluation recognising genuine rhetorical craft alongside ideological blind spots toward precarious workers.",
            keywords: ["resisting", "blind spot", "precarious", "livelihood", "balanced", "nostalgic"],
          },
        ],
        commonError:
          "Delivering a one-sided answer — either accepting the writer's emotional argument credulously without noticing the silenced trainees, or lazily branding the passage 'biased propaganda' without first analysing its deliberate literary craft.",
      },
      {
        id: "5-prose-fiction-nonfiction-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare and contrast",
        guideRef: "literary-nonfiction-genres",
        marks: 6,
        question:
          "Compare and contrast how these two unseen passages — **Extract A (Prose Fiction)** and **Extract B (Literary Non-Fiction Memoir)** — use form-specific craft to dramatise dispossession and memory (mirroring IB **Paper 2**'s 25-mark comparative focus across Criteria A, B1, B2, C, and D):\n\n> **Extract A (Prose Fiction):** *Outside the dismantled conservatory, July sunlight poured indifferently across bright red geraniums while sparrows quarrelled on the glasshouse sill. Inside, retired botanist Mr Kapoor wrapped three terracotta pots in newsprint. Honestly, what did municipal planners understand about thirty years of grafting citrus rootstock? Still, he set the pruning shears gently beside the tap so the next custodian would not hunt for them.*\n\n> **Extract B (Memoir):** *Because my parents believed silence protected children from eviction notices, and although I overheard the auctioneer's truck reversing down our lane before dawn, I packed my school satchel as neatly as any ordinary Tuesday. The orchard gate shut. Nobody looked back. Only decades later, tasting bitter green plums at a city market, did I realise how thoroughly politeness had rehearsed our disappearance.*\n\nCompare and contrast the narrative, syntactic, and structural strategies across both forms. [6 marks]",
        hints: [
          "Build integrated point-by-point comparison rather than two separate mini-essays (the key to Band 5 on Paper 2's 5-mark Criterion B2).",
          "Compare perspective craft: Extract A's third-person FID + ironic environmental contrast vs Extract B's first-person double-self (experiencing child vs retrospective adult).",
          "Contrast how Extract A uses a quiet compassionate gesture (leaving pruning shears) while Extract B pivots from hypotaxis to stark parataxis before a sensory-triggered retrospective insight.",
          "Note how fictional mediation versus memoir's autobiographical pact alters reader alignment.",
        ],
        modelAnswer:
          "Both passages dramatise quiet, dignified dispossession without melodrama, yet each harnesses form-specific prose architecture to shape reader alignment differently. In perspective, Extract A operates in third-person narration gliding momentarily into double-voiced free indirect discourse ('Honestly, what did municipal planners understand?'), permitting readers to witness Mr Kapoor's silent dignity from just beside his indignation; by contrast, Extract B exploits memoir's split first-person persona under the autobiographical pact, bridging a compliant childhood experiencing self ('packed my school satchel') against an incisive retrospective adult who decodes familial silence decades later. Similarly, whereas Extract A externalises alienation through ironic environmental contrast — indifferent July sunlight and cheerful sparrows jarring against a dismantled glasshouse — Extract B enacts emotional rupture internally through syntactic architecture, snapping from cautious, dutiful hypotaxis ('Because... although...') into stark paratactic finality ('The orchard gate shut. Nobody looked back.'). Finally, their closings diverge in tonal trajectory: Extract A resolves in quiet indirect characterisation, where leaving pruning shears by the tap signals generous stewardship persisting beyond bitterness, whereas Extract B turns via an involuntary sensory motif ('bitter green plums') into sharp retrospective critique of how learned 'politeness' made erasure look orderly — illustrating how fiction embodies tension dramatically through present gesture while memoir interrogates lived memory across time.",
        markScheme: [
          {
            point: "Compares perspective craft: Extract A's third-person free indirect discourse versus Extract B's memoirist split-self under the autobiographical pact.",
            keywords: ["free indirect discourse", "split", "retrospective", "experiencing", "autobiographical pact", "double-voiced"],
          },
          {
            point: "Contrasts how Extract A uses ironic environmental contrast (indifferent bright sunlight/sparrows) to sharpen spatial isolation.",
            keywords: ["ironic environmental contrast", "indifferent", "sparrows", "externalis", "jarring"],
          },
          {
            point: "Contrasts how Extract B uses a syntactic pivot from hypotaxis to stark parataxis to enact abrupt emotional rupture.",
            keywords: ["hypotaxis", "parataxis", "paratactic", "rupture", "syntactic", "pivot"],
          },
          {
            point: "Analyses Extract A's closing indirect gesture (leaving pruning shears) signalling quiet generosity or enduring stewardship.",
            keywords: ["stewardship", "generous", "gesture", "indirect", "shears", "dignity"],
          },
          {
            point: "Analyses Extract B's sensory trigger ('bitter green plums') catalysing critical insight into compliant silence ('politeness').",
            keywords: ["bitter", "sensory", "politeness", "compliant", "erasure", "decodes"],
          },
          {
            point: "Sustains integrated point-by-point comparison contrasting fictional dramatic embodiment against non-fiction temporal self-scrutiny.",
            keywords: ["whereas", "by contrast", "integrated", "dramatic", "form-specific", "interrogates"],
          },
        ],
        commonError:
          "Writing one isolated paragraph on Extract A followed by a separate paragraph on Extract B with a weak link — Paper 2 Criterion B2 (5 of 25 marks) demands continuous, integrated comparison connecting form-specific craft directly to divergent effects.",
      },
    ],
  },
];
