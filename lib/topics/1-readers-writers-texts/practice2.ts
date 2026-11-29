import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: Close Reading Craft, Syntax & Narrative Voice (10 Qs)
  // ===========================================================================
  {
    id: "1-readers-writers-texts-p3",
    title: "Written Paper 3: Close Reading Craft, Syntax & Narrative Voice",
    level: "SL",
    questions: [
      {
        id: "1-readers-writers-texts-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        marks: 2,
        commandTerm: "Distinguish",
        guideRef: "close-reading-meaning",
        question:
          "Distinguish **Tier 1 plot summary** from **Tier 2 technique-spotting** on the IB Three-Tier Ladder of Literary Commentary, and explain what missing analytical step converts them into Band 5 **evaluative close reading** (2 marks).",
        modelAnswer:
          "Plot summary merely retells chronological events as though characters were real people acting autonomously (Band 1–2), whereas technique-spotting names a literary device followed by a generic cliché without unpacking how it works (Band 2–3). Advancing to Band 5 requires inserting the **linguistic mechanism** in the C-M-E engine — demonstrating precisely how a chosen feature alters pace, connotation, or framing to generate conceptual effect.",
        markScheme: [
          {
            point: "Contrasts plot summary (retelling events/actions, Band 1–2) with technique-spotting (labelling a device + generic cliché without unpacking, Band 2–3).",
            keywords: ["retell", "chronological", "label", "cliché", "generic", "device", "autonom"],
          },
          {
            point: "Identifies the missing link (linguistic mechanism / C-M-E bridge) explaining how the craft choice operates to construct conceptual meaning.",
            keywords: ["mechanism", "c-m-e", "connotation", "pace", "framing", "conceptual"],
          },
        ],
        commonError: "Claiming that technique-spotting simply needs *more* literary terms per sentence instead of explaining the mechanism connecting choice to conceptual effect.",
        hints: [
          "Recall the three rungs of the IB Close-Reading Ladder in Section 1.",
          "Think of the middle letter in the **C-M-E** engine that bridges a named feature to its deeper conceptual impact.",
        ],
      },
      {
        id: "1-readers-writers-texts-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        marks: 2,
        commandTerm: "Explain",
        guideRef: "voice-tone-ambiguity",
        question:
          "Explain why IB Literature candidates must distinguish the **poetic speaker or narrator** from both the **real historical author** and the **implied author** when analysing voice (2 marks).",
        modelAnswer:
          "Writers routinely construct biased, naive, defensive, or morally flawed personae whose private claims do not mirror the real historical author's personal views. Separating that inside voice from the **implied author** — the overarching artistic intelligence inferred from structural ironies and craft patterns — allows a reader to evaluate the ironic gap where the text quietly undercuts its own speaker.",
        markScheme: [
          {
            point: "Explains that speakers/narrators are fictional constructs (often biased, naive, or self-deceiving) whose opinions cannot be equated with the real historical writer.",
            keywords: ["construct", "biased", "persona", "flawed", "defensive", "historical", "fictional"],
          },
          {
            point: "Explains the role of the implied author (overall artistic design/patterns) in generating ironic distance that exposes or undercuts the speaker.",
            keywords: ["design", "intelligence", "ironic gap", "undercut", "distance", "patterns"],
          },
        ],
        commonError: "Writing 'the author feels bitter here' when analysing a dramatic monologue or unreliable narrator, erasing the ironic gap entirely.",
        hints: [
          "Picture the three nested boxes from Section 2: Real Author → Implied Author → Speaker / Narrator.",
          "Ask what critical energy disappears if you assume the writer endorses everything a first-person narrator asserts.",
        ],
      },
      {
        id: "1-readers-writers-texts-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 3,
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen prose sentence:\n\n> *On the afternoon the merger closed, Mrs Halim oiled the carriage of her manual typewriter, covered its chrome keys with oiled linen, and left her severance envelope unopened beside the ink ribbon.*\n\nUsing the **C-M-E** model, analyse how the writer employs **tactile craft diction, parallel sequence, and deliberate omission** to portray quiet dignity amid redundancy (3 marks).",
        modelAnswer:
          "The writer pairs meticulous tactile verbs (“oiled”, “covered”) with a measured tripartite rhythm, transforming routine office maintenance into an almost ceremonial act of professional stewardship. Placing the “unopened” severance envelope directly beside the “ink ribbon” deploys stark omission and juxtaposition: refusing to inspect her payout elevates craft loyalty above transactional dismissal, casting redundancy not as defeat but as restrained, self-possessed departure.",
        markScheme: [
          {
            point: "Identifies tactile/ceremonial diction and measured parallel rhythm ('oiled', 'covered', tripartite sequence) framing care for the typewriter.",
            keywords: ["tactile", "ceremonial", "tripartite", "rhythm", "stewardship", "maintenance"],
          },
          {
            point: "Analyses the omission and juxtaposition of the 'unopened' severance envelope beside the 'ink ribbon' resisting financial reduction.",
            keywords: ["juxtapos", "unopened", "payout", "transactional", "refus", "omission"],
          },
          {
            point: "Evaluates the conceptual effect: restrained dignity, devotion to craft, or quiet defiance in the face of corporate obsolescence.",
            keywords: ["restrained", "self-possessed", "loyalty", "defiance", "obsolesc", "dismissal"],
          },
        ],
        commonError: "Summarising that Mrs Halim cleans her typewriter and forgets to open her envelope without reading 'unopened' as deliberate emotional restraint.",
        hints: [
          "Notice the physical tenderness shown to the obsolete manual typewriter ('oiled', 'covered') compared with how she treats the severance envelope.",
          "Ask what refusing to open the envelope signals about how she defines her own worth.",
        ],
      },
      {
        id: "1-readers-writers-texts-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 3,
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read these two original unseen versions of a coastal storm evacuation:\n\n> *Version A:* *The bell rang. Shutters banged. Boats broke their moorings. Nobody spoke.*\n> *Version B:* *Although the harbour bell had rung twice before dusk, and while unlatched shutters banged against the stone gables as fishing boats snapped free, nobody spoke a single word.*\n\nAnalyse how the shift from **parataxis** (Version A) to **hypotaxis** (Version B) alters narrative pacing and emotional tension (3 marks).",
        modelAnswer:
          "Version A deploys stripped-back parataxis — four clipped, unsubordinated clauses — compressing time into stark percussive beats that enact sudden shock and stunned paralysis. By contrast, Version B stacks nested subordinate clauses (“Although…”, “while…”, “as…”), using hypotaxis to suspend grammatical resolution until the delayed closing clause. That structural suspension builds mounting dread and claustrophobic anticipation, transforming blunt shock into prolonged, breathless apprehension.",
        markScheme: [
          {
            point: "Analyses Version A's parataxis (short, clipped, unsubordinated clauses) creating percussive speed, blunt shock, or stunned paralysis.",
            keywords: ["clipped", "unsubordinated", "percussive", "shock", "paralysis", "compress"],
          },
          {
            point: "Analyses Version B's hypotaxis (nested subordinate clauses delaying the main clause) creating grammatical suspension.",
            keywords: ["nested", "subordinate", "suspend", "delay", "resolution", "stack"],
          },
          {
            point: "Evaluates the contrasting emotional effect (abrupt impact vs prolonged, claustrophobic dread and breathless anticipation).",
            keywords: ["claustrophobic", "dread", "anticipation", "prolonged", "apprehension", "breathless"],
          },
        ],
        commonError: "Stating only that Version A has short sentences and Version B has a long sentence without linking clause architecture to pacing and psychological effect.",
        hints: [
          "Count how long Version B makes you wait before arriving at the main clause ('nobody spoke a single word').",
          "Connect clipped unsubordinated beats (parataxis) vs delayed subordination (hypotaxis) to two distinct shades of fear.",
        ],
      },
      {
        id: "1-readers-writers-texts-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 3,
        commandTerm: "Evaluate",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen sentence:\n\n> *After the foundry cracked the parish bell during casting, the master founder brushed soot from the fissure as tenderly as a surgeon examining a hairline fracture.*\n\nA student writes: *“The founder feels sad about his ruined bell. ‘The master founder brushed soot from the fissure as tenderly as a surgeon examining a hairline fracture.’ This quote uses a simile to create a vivid image for the reader.”*\n\nDiagnose **two** Criterion B/D weaknesses in this draft, and write a Band 5 replacement using **seamless micro-quotation embedding** (3 marks).",
        modelAnswer:
          "First, the draft drops a full standalone sentence followed by filler (“This quote uses…”), fracturing academic fluency; second, it stalls at Band 2–3 technique-spotting by attaching the empty cliché “vivid image” rather than explaining how the clinical comparison works. **Band 5 rewrite:** *Comparing the craftsman's touch over the cracked “fissure” to a “surgeon” inspecting a “hairline fracture” transfers bodily vulnerability onto cast bronze, recasting industrial failure as an intimate, almost paternal wound.*",
        markScheme: [
          {
            point: "Diagnoses the structural/embedding weakness (clunky dropped full-sentence quote and 'This quote uses' filler breaking analytical syntax).",
            keywords: ["dropped", "standalone", "filler", "fluency", "syntax", "fractur"],
          },
          {
            point: "Diagnoses the Criterion B weakness (technique-spotting / generic cliché 'vivid image' without explaining mechanism or conceptual effect).",
            keywords: ["technique-spotting", "cliché", "empty", "mechanism", "band 2", "generic"],
          },
          {
            point: "Produces a Band 5 rewrite embedding 1–6 word micro-quotations grammatically while linking clinical simile to bodily vulnerability or intimate grief.",
            keywords: ["bodily", "vulnerab", "bronze", "wound", "intimate", "paternal", "recast"],
          },
        ],
        commonError: "Rewriting the sentence while keeping a long 12-word block quote or leaving vague wording like 'shows he really cared about the bell'.",
        hints: [
          "Spot BOTH flaws: (1) quotation integration ('dropped' quote + filler), and (2) empty effect cliché ('vivid image').",
          "In your rewrite, weave 1–4 word micro-quotations ('fissure', 'surgeon', 'hairline fracture') smoothly into your own grammar.",
        ],
      },
      {
        id: "1-readers-writers-texts-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Analyse",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen dramatic monologue stanza:\n\n> *Before my consortium drained that marsh,*\n> *nothing grew there save damp clutter — reeds and frogs.*\n> *Now plate-glass galleries gleam cleanly where mist hung;*\n> *progress, naturally, dislikes untidy mud.*\n\nAnalyse how the poet uses **voice separation, derogatory diction, sterile imagery, and ironic qualifiers** to expose the speaker's hubris (4 marks).",
        modelAnswer:
          "Separating the boastful developer persona from the implied author immediately exposes complacent arrogance beneath polished civic pride. Dismissing a living wetland as “damp clutter” deploys reductive, derogatory diction that strips ecological biodiversity into mere household mess. Juxtaposing vanished “mist” against “plate-glass galleries” that “gleam cleanly” uses sterile, polished imagery to suggest sanitised artificiality rather than true vitality. Finally, the parenthetical qualifier “naturally” paired with the personified aphorism “progress … dislikes untidy mud” triggers sharp verbal and dramatic irony: the implied author reveals how self-serving commercial rhetoric disguises ecological erasure as inevitable cleanliness.",
        markScheme: [
          {
            point: "Separates the boastful developer speaker/persona from the implied author's critical design.",
            keywords: ["persona", "implied author", "boast", "complacent", "arrogance", "separate"],
          },
          {
            point: "Analyses derogatory/reductive diction ('damp clutter') trivialising a living wetland ecosystem as mere mess.",
            keywords: ["reductive", "trivialis", "biodiversity", "wetland", "mess", "dismiss"],
          },
          {
            point: "Analyses sterile polished imagery ('plate-glass', 'gleam cleanly' vs 'mist') signalling artificiality and ecological sanitisation.",
            keywords: ["sanitis", "artificial", "sterile", "vitality", "juxtapos", "glass"],
          },
          {
            point: "Evaluates the self-justifying qualifier ('naturally') and personified 'progress' exposing ironic commercial euphemism for erasure.",
            keywords: ["euphemism", "erasure", "inevitable", "irony", "personif", "rhetoric", "parenthetical"],
          },
        ],
        commonError: "Taking the speaker's praise of 'plate-glass galleries' as the real poet celebrating urban progress instead of recognising the ironic indictment.",
        hints: [
          "Test the parenthetical adverb 'naturally' with your irony detector — why does the speaker personify 'progress'?",
          "Contrast the living organic detail ('reeds and frogs', 'mist') against 'damp clutter' and 'plate-glass'.",
        ],
      },
      {
        id: "1-readers-writers-texts-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Examine",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen prose extract:\n\n> *The harbourmaster entered the overdue trawler into Column 4 with brisk, familiar efficiency: hull tonnage, departure tide, wireless silence since 03:00. Routine procedure kept panic outside the customs door. Then his fountain pen stopped half-way across the crew manifest, pooling a dark blot over the seventh line — the name of his sister's youngest boy.*\n\nExamine how the writer crafts a **tonal shift** from bureaucratic detachment to fractured vulnerability through **diction, syntax, and visual detail** (4 marks).",
        modelAnswer:
          "The opening establishes a brisk, clinical administrative register: numbered categorisation (“Column 4”) and clipped inventory nouns (“hull tonnage”, “wireless silence”) turn maritime danger into orderly paperwork. Framing “Routine procedure” as a literal barrier keeping panic “outside the customs door” highlights how institutional ritual serves as psychological armour. The abrupt temporal hinge “Then” fractures that composure, shifting pace as the halted pen creates a visceral visual metaphor: the spreading “dark blot” physically stains bureaucratic order, enacting involuntary grief before a word is spoken. Finally, replacing cold statistics with intimate kinship (“sister's youngest boy”) completes the tonal pivot from detached official to stricken uncle.",
        markScheme: [
          {
            point: "Analyses the opening clinical/bureaucratic register ('Column 4', clipped technical inventory) projecting administrative detachment.",
            keywords: ["clinical", "administrative", "inventory", "paperwork", "orderly", "categoris"],
          },
          {
            point: "Analyses the spatial metaphor of 'routine procedure' keeping panic 'outside' as defensive psychological armour.",
            keywords: ["armour", "barrier", "ritual", "defens", "shield", "psychological"],
          },
          {
            point: "Identifies the structural pivot ('Then') and analyses the spreading 'dark blot' as a tactile/visual breach staining official composure.",
            keywords: ["pivot", "hinge", "stain", "breach", "involuntary", "blot", "metaphor"],
          },
          {
            point: "Evaluates the closing shift from technical metrics to intimate kinship ('sister's youngest boy') completing the movement into vulnerability.",
            keywords: ["kinship", "intimate", "stricken", "uncle", "statistics", "personal"],
          },
        ],
        commonError: "Describing the tone vaguely as 'calm at first and then sad' without precise tonal labels (clinical/administrative vs stricken vulnerability) or analysing the symbolic ink blot.",
        hints: [
          "Locate the exact pivot word ('Then') and trace the contrast in vocabulary before and after it.",
          "Unpack what the spreading 'dark blot' on the manifest enacts visually about bureaucratic control failing.",
        ],
      },
      {
        id: "1-readers-writers-texts-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen poetic quatrain:\n\n> *At dusk the vigil candles warmed our palms*\n> *with amber faith along the courtyard stone;*\n> *by dawn cold tallow stiffened on the sill*\n> *while gilded seals decreed the square closed.*\n\nAnalyse how **mutating sensory imagery, temporal contrast, and metonymy** construct political disillusionment (4 marks).",
        modelAnswer:
          "Moving across a single night (“At dusk” to “by dawn”), the poet structures sharp temporal antithesis that collapses collective hope into frozen defeat. Initially, warm tactile and luminous imagery (“warmed our palms”, “amber faith”) embodies intimate solidarity among citizens gathered on “courtyard stone”. By morning, that living flame mutates into “cold tallow stiffened” — tactile rigidity suggesting not merely spent wax but congealed, corpse-like disillusionment. In the closing line, the metonymy “gilded seals” reduces ruling authorities to gleaming official stamps, pairing opulent detachment with the curt, impersonal verb “decreed” to emphasise how faceless state power extinguishes grassroots community.",
        markScheme: [
          {
            point: "Identifies the temporal antithesis ('At dusk' vs 'by dawn') framing rapid collapse from hope to defeat.",
            keywords: ["antithesis", "temporal", "collapse", "defeat", "overnight", "dusk"],
          },
          {
            point: "Analyses opening tactile/warm imagery ('warmed', 'amber faith') evoking living collective solidarity.",
            keywords: ["tactile", "solidarity", "collective", "luminous", "warmth", "community"],
          },
          {
            point: "Analyses the mutating wax imagery ('cold tallow stiffened') enacting physical rigidity, cooling hope, or corpse-like stasis.",
            keywords: ["mutat", "rigidity", "stasis", "congeal", "corpse", "tallow", "frozen"],
          },
          {
            point: "Analyses the metonymy ('gilded seals') and impersonal diction ('decreed') depicting faceless, opulent state authority.",
            keywords: ["faceless", "opulent", "authority", "stamps", "impersonal", "state", "extinguish"],
          },
        ],
        commonError: "Treating 'gilded seals' literally as decorative wax ornaments without recognising metonymy representing distant institutional power.",
        hints: [
          "Track how the candle changes materially from line 1 ('warmed', 'amber') to line 3 ('cold tallow stiffened').",
          "Ask who is actually signing the decree behind the metonymy 'gilded seals' — why hide the human rulers behind golden stamps?",
        ],
      },
      {
        id: "1-readers-writers-texts-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 5,
        commandTerm: "Evaluate",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen short-story ending:\n\n> *Ten minutes before the conservatory audition, Mina laid her cello bow straight across the velvet chair, left the annotated concerto open on the brass stand, and pulled the oak recital door shut from the corridor side. Down the steep hill, an evening streetcar bell chimed twice into the open rain.*\n\nEvaluate how the writer combines **controlled ritual gestures, spatial threshold, acoustic contrast, and productive ambiguity** to resist tidy resolution (5 marks).",
        modelAnswer:
          "Rather than staging a melodramatic breakdown, the writer choreographs departure through hyper-controlled physical ritual: laying the bow “straight” and leaving the “annotated concerto open” transforms abandonment into meticulous reverence, signalling deep devotion to music even at the point of walking away. Pulling the “oak recital door shut from the corridor side” acts as an emphatic spatial threshold, placing Mina deliberately outside institutional judgement while leaving her years of labour visible within. Immediately, the sensory frame widens from claustrophobic interior velvet and brass to the expansive exterior of “open rain” and a distant “streetcar bell”, whose rhythmic chime replaces concert performance with ordinary city life. Crucially, the ending sustains **productive ambiguity** rather than offering a neat moral: Mina's unhurried exit hovers simultaneously between courageous self-liberation from conservatory pressure and quiet, irrevocable surrender of an artistic dream.",
        markScheme: [
          {
            point: "Analyses the meticulous, controlled staging of the bow and open annotated score ('straight', 'velvet', 'open') signalling reverence rather than panic.",
            keywords: ["ritual", "reverence", "meticulous", "devotion", "orderly", "controlled"],
          },
          {
            point: "Analyses the spatial boundary ('oak recital door shut from the corridor side') enacting deliberate separation from institutional audition/judgement.",
            keywords: ["threshold", "boundary", "corridor", "institutional", "judgement", "outside"],
          },
          {
            point: "Analyses the sensory and acoustic expansion ('streetcar bell', 'open rain') contrasting enclosed prestige with ordinary external life.",
            keywords: ["acoustic", "expansive", "interior", "exterior", "ordinary", "chime", "claustrophobic"],
          },
          {
            point: "Articulates Interpretation A (courageous liberation / autonomy escaping stifling expectation).",
            keywords: ["liberat", "autonom", "courage", "escape", "pressure", "freedom"],
          },
          {
            point: "Articulates Interpretation B (quiet defeat / irrevocable surrender of ambition) held simultaneously without forcing closure.",
            keywords: ["surrender", "simultaneous", "hovers", "irrevocable", "defeat", "closure", "dream"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5 marks)",
            marks: [5, 5],
            descriptor:
              "Perceptive evaluation integrating meticulous gesture, spatial threshold, exterior acoustic expansion, and sustained dual ambiguity with seamlessly embedded micro-evidence.",
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor:
              "Clear close reading of the ritual departure and door/rain contrast, identifying at least one plausible interpretation with partial development of ambiguity.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor:
              "Plot summary stating that Mina quits her music audition and leaves the building, or forcing a single reductive moral.",
          },
        ],
        commonError: "Concluding dogmatically either that 'she bravely chose happiness' OR 'she failed from stage fright' instead of demonstrating how the craft holds both possibilities in tension.",
        hints: [
          "Notice she does NOT smash the cello or slam the door: she lays the bow 'straight' and leaves the annotated score 'open'.",
          "Contrast the enclosed conservatory materials (velvet, brass, oak) with the exterior acoustic cue ('streetcar bell', 'open rain').",
          "Frame the ending using productive ambiguity ('hovers simultaneously between… and…').",
        ],
      },
      {
        id: "1-readers-writers-texts-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 6,
        commandTerm: "Analyse",
        guideRef: "close-reading-meaning",
        question:
          "Read this original unseen literary non-fiction extract:\n\n> *After Father retired, my brother and I sorted forty drawers of unclaimed pocket watches in the back workshop. Every tarnished silver case bore a paper tag in Father's upright script — ‘Mr Rao, mainspring, 1988’, ‘Mrs Patel, balance wheel, 1994’ — tiny obituaries of errands nobody ever returned to settle. We worked steadily through the afternoon, placing brass gears into salvage tins with brisk, sensible briskness. Only when I lifted a child's enamel wristwatch halted at ten past four did the silence in the workshop suddenly feel too heavy for two cardboard boxes.*\n\nAnalyse how the writer deploys **semantic fields, metaphor, tonal shift, and structural understatement** to explore memory, craftsmanship, and passing time (6 marks).",
        modelAnswer:
          "Organising the extract around an unexpected emotional fracture, the writer pairs technical horological craftsmanship with quiet elegy to explore how discarded objects archive human mortality. The opening semantic field of watchmaking (“mainspring”, “balance wheel”, “brass gears”) grounds the father's lifelong vocation in tangible mechanical precision, visually echoed by his “upright script” on each paper tag. Yet the startling metaphor recasting those uncollected repair slips as “tiny obituaries” abruptly widens scale: stopped watches cease to be mere scrap metal and become monuments to vanished neighbours and unfinished lives.\n\nStructurally, the siblings initially shield themselves behind a brisk, practical tone — reducing decades of skilled stewardship to “salvage tins” and repeated “sensible” efficiency, where the awkward doubling (“brisk, sensible briskness”) hints at rehearsed emotional armour. The restrictive hinge “Only when” immediately shatters that managerial rhythm. Isolating a “child's enamel wristwatch” frozen at “ten past four” introduces acute pathos through miniature scale, while the closing understatement — silence feeling “too heavy for two cardboard boxes” — juxtaposes intangible grief against flimsy commercial packaging, leaving the reader suspended between dutiful clearing-out and the impossibility of boxing up a father's vanished world.",
        markScheme: [
          {
            point: "Analyses the horological semantic field ('mainspring', 'balance wheel', 'upright script') anchoring identity in precise, patient craftsmanship.",
            keywords: ["horological", "vocation", "precision", "craftsmanship", "mechanical", "script"],
          },
          {
            point: "Evaluates the startling metaphor 'tiny obituaries' widening scrap repairs into quiet memorials of vanished neighbours and mortality.",
            keywords: ["obituaries", "mortality", "memorials", "monuments", "vanished", "unfinished"],
          },
          {
            point: "Analyses the defensive managerial tone ('salvage tins', repetitive 'brisk, sensible briskness') as emotional armour against loss.",
            keywords: ["armour", "managerial", "defensive", "salvage", "efficiency", "rehearsed"],
          },
          {
            point: "Identifies the structural/tonal hinge ('Only when') and the miniature emotional trigger ('child's enamel wristwatch' frozen at 'ten past four').",
            keywords: ["hinge", "pivot", "miniature", "pathos", "frozen", "enamel", "shatter"],
          },
          {
            point: "Evaluates the closing spatial understatement ('silence … too heavy for two cardboard boxes') contrasting intangible grief with flimsy packaging.",
            keywords: ["intangible", "flimsy", "packaging", "grief", "boxing", "juxtapos", "weight"],
          },
          {
            point: "Sustains conceptual cohesion with active analytical verbs and seamlessly embedded micro-quotations throughout.",
            keywords: ["elegy", "archive", "suspended", "impossibility", "recast", "grounds"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5–6 marks)",
            marks: [5, 6],
            descriptor:
              "Perceptive, conceptually driven analysis seamlessly weaving horological diction, the 'tiny obituaries' metaphor, defensive tonal doubling, the 'Only when' hinge, and closing understatement.",
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor:
              "Sound, well-supported commentary tracking the shift from sorting watches to emotional weight, with accurate quotations and moderate analytical depth.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor:
              "Chronological summary of two siblings cleaning out their father's watch workshop with minimal attention to diction, metaphor, or tonal pivot.",
          },
        ],
        commonError: "Walking sentence by sentence through the plot and missing the conceptual contrast between 'salvage tins' / 'cardboard boxes' and the weighty metaphor 'tiny obituaries'.",
        hints: [
          "Notice the sharp conceptual jump inside the metaphor 'tiny obituaries' — how does it transform mundane repair tags?",
          "Look at the tonal pivot 'Only when' separating brisk commercial clearing ('salvage tins') from arrested stillness.",
          "Examine why 'silence' is weighed physically against 'two cardboard boxes' in the final clause.",
        ],
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: Reader Response, Critical Lenses & Portfolio Architecture (10 Qs)
  // ===========================================================================
  {
    id: "1-readers-writers-texts-p4",
    title: "Written Paper 4: Reader Response, Critical Lenses & Portfolio Architecture",
    level: "SL",
    questions: [
      {
        id: "1-readers-writers-texts-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        marks: 2,
        commandTerm: "Distinguish",
        guideRef: "reader-response-choices",
        question:
          "In Wolfgang Iser's reader-response theory, distinguish **determinate textual cues** from **indeterminate textual gaps** (*Leerstellen*), and explain how they interact during reading (2 marks).",
        modelAnswer:
          "Determinate elements are the concrete linguistic details fixed explicitly on the page — specific diction, actions, gestures, and imagery — whereas indeterminate gaps (*Leerstellen*) are the deliberate silences, omissions, and unspoken motives left unstated between those cues. During the reading transaction, active readers continuously form and revise hypotheses across those gaps using their cultural and emotional horizons while staying anchored to the page's fixed cues.",
        markScheme: [
          {
            point: "Contrasts fixed, explicit on-page details (determinate elements: diction, actions, imagery) with deliberate omissions/silences (indeterminate gaps).",
            keywords: ["fixed", "explicit", "omissions", "silences", "unspoken", "concrete"],
          },
          {
            point: "Explains their interactive co-construction (readers actively form and revise hypotheses across gaps bounded by fixed cues).",
            keywords: ["transaction", "hypotheses", "revise", "horizons", "anchored", "active"],
          },
        ],
        commonError: "Describing textual gaps as sloppy writing mistakes or claiming they let readers ignore explicit wording on the page.",
        hints: [
          "Contrast what is literally fixed in ink on the page against what the writer deliberately withholds.",
          "Explain how the reader bridges between the two during the reading transaction.",
        ],
      },
      {
        id: "1-readers-writers-texts-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        marks: 2,
        commandTerm: "Evaluate",
        guideRef: "learner-portfolio-craft",
        question:
          "A teacher proposes an **HL** DP1–DP2 reading list containing 9 texts total: 2 works in translation and 7 works originally in English. Identify **two** syllabus shortfalls in this list under the current regulations (exams from May 2026) and state how the 3 **free-choice** slots fit into a compliant HL syllabus (2 marks).",
        modelAnswer:
          "First, the list falls short of both the **10-work** minimum total and the **3-work** minimum for works in translation required at Higher Level (it only meets the ≥4 original English floor). Adding at least one more translated work fixes both breaches, leaving **3 free-choice** allocations (beyond the mandatory ≥3 translated and ≥4 original English core) that the school may assign freely across either category to reach ten or more texts.",
        markScheme: [
          {
            point: "Identifies both HL shortfalls: total is below the mandatory 10 works AND translated texts fall below the mandatory minimum of 3.",
            keywords: ["10", "ten works", "3", "short", "minimum", "breach"],
          },
          {
            point: "Explains how the 3 free-choice slots sit on top of the ≥3 translated + ≥4 original English core to reach ≥10 works.",
            keywords: ["4", "four", "core", "assign", "category", "mandatory"],
          },
        ],
        commonError: "Catching the 9-vs-10 total shortfall while overlooking that 2 translated works also breaches the HL minimum of 3 works in translation.",
        hints: [
          "Check all three HL syllabus floors: minimum total (10), minimum translated (3), and minimum originally in English (4).",
          "Check what remains after subtracting 3 translated + 4 English from 10.",
        ],
      },
      {
        id: "1-readers-writers-texts-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 3,
        commandTerm: "Explain",
        guideRef: "reader-response-choices",
        question:
          "Explain how the **Three-Point Evidence Test** protects IB reader-response criticism from collapsing into unsupported subjectivity or anything-goes relativism (3 marks).",
        modelAnswer:
          "First, **Textual Anchoring** bars off-page inventions by insisting every claim account for specific diction, syntax, and patterns across the entire extract rather than cherry-picking isolated lines. Second, **Nuance and Counter-Evidence** prevents forcing a rigid, one-sided thesis by requiring candidates to engage details that complicate their main reading. Third, **Interpretive Yield** filters out obvious literal restatement, ensuring the chosen lens genuinely illuminates latent silences, ironies, and tensions — safeguarding Criterion A rigour while welcoming legitimate plurality.",
        markScheme: [
          {
            point: "Explains Textual Anchoring (grounding claims in concrete diction/syntax across the whole passage and rejecting invented backstories).",
            keywords: ["anchoring", "entire", "inventions", "cherry-picking", "diction", "patterns"],
          },
          {
            point: "Explains Nuance & Counter-Evidence (engaging complicating details rather than forcing every cue into one rigid thesis).",
            keywords: ["counter-evidence", "complicat", "rigid", "one-sided", "nuance"],
          },
          {
            point: "Explains Interpretive Yield (illuminating latent patterns, silences, and tensions beyond surface paraphrase to uphold Criterion A rigour).",
            keywords: ["yield", "latent", "silences", "plurality", "rigour", "criterion a"],
          },
        ],
        commonError: "Stating vaguely that 'you just need quotes' without explaining all three tests: whole-text anchoring, counter-evidence, and interpretive yield.",
        hints: [
          "Recall all three criteria from the Evidence Test table in Section 3: Textual Anchoring, Nuance & Counter-Evidence, and Interpretive Yield.",
          "Show how each one rules out a specific weak reading habit.",
        ],
      },
      {
        id: "1-readers-writers-texts-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 3,
        commandTerm: "Evaluate",
        guideRef: "learner-portfolio-craft",
        question:
          "An **SL** English A: Literature student (studying 9 works) logs the following DP2 assessment plan in their Learner Portfolio:\n\n- **Individual Oral:** Work 2 (translated novella, using a **52-line** annotated extract) + Work 6 (English play, 38 lines), supported by a **14-bullet** outline.\n- **Paper 2 Comparative Essay:** Work 2 (translated novella) + Work 8 (English poetry collection).\n\nIdentify **three** distinct IB regulation breaches in this plan and state the compliant rule for each (3 marks).",
        modelAnswer:
          "First, reusing **Work 2** in both the Individual Oral and Paper 2 violates the strict **Non-Overlap Work Rule**; Paper 2 must use two completely distinct studied works from the remaining seven eligible texts. Second, bringing a **52-line annotated** extract breaches both the hard **40-line maximum ceiling** and the requirement that IO extracts be **clean and unmarked**. Third, a **14-bullet** outline exceeds the strict IB limit of **no more than 10 bullet points**.",
        markScheme: [
          {
            point: "Identifies the Non-Overlap Rule breach (reusing Work 2 across IO and Paper 2) and requires selecting a distinct work from the remaining 7.",
            keywords: ["non-overlap", "reuse", "reusing", "distinct", "seven", "7"],
          },
          {
            point: "Identifies the extract breach (52 lines exceeds strict ≤40-line cap AND extracts must be clean/unmarked, never annotated).",
            keywords: ["40", "forty", "unmarked", "clean", "ceiling"],
          },
          {
            point: "Identifies the outline breach (14 bullets exceeds the strict maximum cap of 10 bullet points).",
            keywords: ["10", "ten", "limit", "exceed"],
          },
        ],
        commonError: "Catching the 52-line length limit yet overlooking that the extract is also *annotated* (must be unmarked) or missing the Work 2 overlap into Paper 2.",
        hints: [
          "Audit three separate dimensions: (1) Work overlap between IO and Paper 2; (2) Extract line count AND cleanliness; (3) Outline bullet cap.",
          "Check exact IB FA 2021 ceilings: ≤40 lines unmarked, ≤10 bullets, zero shared works.",
        ],
      },
      {
        id: "1-readers-writers-texts-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Analyse",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen banquet description:\n\n> *At the embassy reception, the ambassador raised his goblet beneath the vaulted chandeliers, celebrating ‘a triumph of harmonious design’. Beside the service archway, an unnamed apprentice glassblower quietly wrapped a damp cloth around blistered fingers before lifting the next crate of crystal.*\n\nCompare how an **implied reader** and a **resisting reader** interpret this passage, grounding both stances in concrete textual details (4 marks).",
        modelAnswer:
          "Aligned with the ceremonial grandeur of “vaulted chandeliers” and the elevated toast celebrating “harmonious design”, an **implied reader** reading with the surface framing is invited to admire diplomatic refinement and luminous artistic achievement. By contrast, a **resisting reader** reads against the grain, seizing on the spatial relegation of the “unnamed apprentice” beside the “service archway”. Contrasting polished “crystal” aloft with “blistered fingers” hidden behind a “damp cloth” exposes how elite celebration depends on uncredited physical suffering — revealing class invisibility embedded right inside the writer's juxtaposition.",
        markScheme: [
          {
            point: "Explains the implied reader's invited response grounded in surface prestige cues ('vaulted chandeliers', ceremonial toast, 'harmonious design').",
            keywords: ["grandeur", "surface", "admire", "refinement", "ceremonial", "invited"],
          },
          {
            point: "Explains the resisting reader reading against the grain by focusing on spatial marginalisation ('service archway', 'unnamed apprentice').",
            keywords: ["against the grain", "margin", "relegat", "anonym", "archway", "uncredited"],
          },
          {
            point: "Analyses concrete material/bodily contrast ('crystal' vs 'blistered fingers' wrapped in 'damp cloth').",
            keywords: ["blistered", "suffering", "bodily", "pain", "cloth", "contrast"],
          },
          {
            point: "Evaluates the ideological/conceptual critique exposed by juxtaposition (elite aesthetic glory resting on erased working-class labour).",
            keywords: ["invisib", "class", "labour", "elite", "juxtapos", "erased"],
          },
        ],
        commonError: "Describing implied vs resisting readers abstractly without anchoring each reading in specific contrasting micro-quotations from the passage.",
        hints: [
          "Anchor the implied reader in the upper/central cues ('vaulted chandeliers', 'harmonious design').",
          "Anchor the resisting reader in the marginal details ('service archway', 'unnamed', 'blistered fingers').",
        ],
      },
      {
        id: "1-readers-writers-texts-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Examine",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen coastal-town extract:\n\n> *To protect the promenade hotels, the borough raised a white concrete seawall twelve feet high; yet every winter tide still forced bitter brine upward through the cellar bricks of the fishermen's cottages behind the promenade.*\n\nExamine how a **socio-economic lens** and an **ecocritical lens** each unlock a distinct, evidence-grounded layer of meaning here without contradicting one another (4 marks).",
        modelAnswer:
          "Through a **socio-economic lens**, spatial priority exposes entrenched class hierarchy: municipal funds erect a towering “white concrete” shield solely to guard commercial “promenade hotels”, while working-class “fishermen's cottages” tucked behind absorb the structural damage. Through an **ecocritical lens**, the concessive hinge “yet” and active verb “forced” grant the winter sea persistent, uncontrollable agency — “bitter brine” creeping through brickwork shows nature refusing containment by human engineering. Rather than clashing, both lenses intersect powerfully: flawed concrete infrastructure redirects ecological wrath directly onto marginalised labourers, showing environmental vulnerability and economic inequality operating as one system.",
        markScheme: [
          {
            point: "Applies a socio-economic lens grounded in spatial hierarchy ('promenade hotels' shielded while 'fishermen's cottages' behind suffer damage).",
            keywords: ["hierarchy", "commercial", "working-class", "municipal", "inequality", "behind"],
          },
          {
            point: "Applies an ecocritical lens grounded in natural agency ('yet', 'forced', 'bitter brine' subverting 'white concrete' human containment).",
            keywords: ["agency", "containment", "engineering", "brine", "uncontrollable", "nature"],
          },
          {
            point: "Integrates concrete craft evidence (concessive 'yet', structural juxtaposition of gleaming concrete vs seeped brickwork).",
            keywords: ["concessive", "juxtapos", "brickwork", "shield", "seep", "creeping"],
          },
          {
            point: "Synthesises how the two lenses reinforce one another (human engineering redirects ecological harm onto marginalised communities).",
            keywords: ["intersect", "reinforce", "marginal", "system", "redirect", "vulnerability"],
          },
        ],
        commonError: "Treating the two lenses as competing camps that cancel each other out, or slipping into heavy theoretical jargon disconnected from 'promenade hotels', 'concrete', and 'bitter brine'.",
        hints: [
          "Ask two natural lens questions: (1) *Whose property is protected and whose floods?* (socio-economic); (2) *How does the ocean respond to human concrete?* (ecocritical).",
          "Show in your final sentence how both insights reinforce one unified reading of the extract.",
        ],
      },
      {
        id: "1-readers-writers-texts-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        marks: 4,
        commandTerm: "Explain",
        guideRef: "learner-portfolio-craft",
        question:
          "Explain how an **HL English A: Literature** candidate uses the **Learner Portfolio** across DP1–DP2 to develop a Band 5 **HL Essay**, addressing: (a) work selection and non-overlap rules; (b) word-count ceiling and mark structure; and (c) turning raw notes into a sharp line of inquiry (4 marks).",
        modelAnswer:
          "First, the portfolio's allocation matrix locks **one** single studied literary work (originally English or translated) strictly barred from overlapping with either Individual Oral text or the two Paper 2 works. Second, planning against the external **1,200–1,500 word** window prevents fatal truncation — because examiners stop crediting text past 1,500 words — while structuring arguments evenly for the **20-mark** rubric (**A5, B5, C5, D5**, worth 20% of the HL grade). Third, incremental questioning entries harvest genuine interpretive puzzles tied to one of the **7 Central Concepts** (such as *Representation* or *Perspective*), converting broad thematic jottings into a narrow, craft-anchored question (“How does [authorial choice] shape [conceptual stake]?”) rather than biographical recap or plot summary.",
        markScheme: [
          {
            point: "States exact work scope and non-overlap rule (ONE distinct studied work — English or translated — zero overlap with IO or Paper 2).",
            keywords: ["one", "single", "distinct", "non-overlap", "barred", "overlapping"],
          },
          {
            point: "Specifies the strict 1,200–1,500 word window and the hard ceiling penalty (examiners stop crediting past 1,500 words).",
            keywords: ["1,200", "1,500", "1500", "stop", "truncat", "credit"],
          },
          {
            point: "Specifies the official mark and weighting structure (20 marks across A5/B5/C5/D5; external coursework worth 20% of HL grade).",
            keywords: ["20", "a5", "external", "20%", "four"],
          },
          {
            point: "Explains converting raw portfolio questions into a narrow, concept-driven, craft-focused line of inquiry linked to the 7 Central Concepts.",
            keywords: ["puzzle", "concept", "narrow", "craft", "inquiry", "seven"],
          },
        ],
        commonError: "Proposing to compare TWO works in the HL Essay (strictly forbidden — ONE work only!) or forgetting that examiners stop reading past 1,500 words.",
        hints: [
          "Verify exact HL Essay numbers: ONE work, 1,200–1,500 words, 20 marks (A5/B5/C5/D5), 20% weighting.",
          "Explain how casual DP1 margin questions evolve into a focused conceptual inquiry anchored in one of the 7 Central Concepts.",
        ],
      },
      {
        id: "1-readers-writers-texts-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        marks: 4,
        commandTerm: "Explain",
        guideRef: "learner-portfolio-craft",
        question:
          "Explain how logging a **Closed-Book Paper 2 Memory Bank** and a **Cross-Text Matrix** inside your Learner Portfolio directly prepares you for all five criteria of the **May 2026 IB Paper 2** comparative essay (4 marks).",
        modelAnswer:
          "Because Paper 2 is strictly **closed book** (1h 45m, comparing two non-overlapping studied works for **25 marks** across five equal 5-mark criteria: **A, B1, B2, C, and D**), memorising 8–10 ultra-short **micro-quotations (3–8 words)** plus 3–4 pivotal structural turning points per reserve text supplies crisp, accurate evidence for Criterion A (Knowledge & Interpretation) and Criterion B1 (Analysis & Evaluation) without misquoting long blocks. Meanwhile, building a Cross-Text Matrix of **Conceptual Friction Notes** across 3–4 formally diverse reserve works trains you to evaluate *productive contrast* — directly elevating dedicated **Criterion B2 (Comparative Analysis, 5 marks)** rather than stapling two separate essays together. Finally, rehearsing integrated conceptual comparisons sharpens essay cohesion and precise academic register across Criteria C and D.",
        markScheme: [
          {
            point: "Accurately identifies May 2026 Paper 2 architecture: closed book, 25 marks total across five 5-mark criteria (A, B1, B2, C, D).",
            keywords: ["25", "five", "b1", "b2", "closed book"],
          },
          {
            point: "Explains how 8–10 ultra-short micro-quotations (3–8 words) + structural turning points power Criteria A and B1 accurately under closed-book exam pressure.",
            keywords: ["micro-quotation", "3–8", "turning point", "accurate", "misquot", "structural"],
          },
          {
            point: "Explains how Cross-Text Matrix / Conceptual Friction Notes target dedicated Criterion B2 (Comparative Analysis) via productive contrast across 3–4 reserve works.",
            keywords: ["friction", "productive contrast", "comparison", "reserve", "diverse", "stapling"],
          },
          {
            point: "Connects integrated conceptual planning to essay organisation and fluent literary register across Criteria C and D.",
            keywords: ["cohesion", "register", "criteria c", "integrated", "organisation"],
          },
        ],
        commonError: "Citing the outdated 30-mark Paper 2 rubric or planning two separate mini-essays ('Work 1 first, then Work 2') instead of sustained comparison targeting Criterion B2.",
        hints: [
          "Recall the exact May 2026 Paper 2 total: **25 marks** split evenly across **A (5), B1 (5), B2 (5), C (5), D (5)**.",
          "Link micro-quotes + structural moments to A/B1, Cross-Text Friction Notes to B2, and conceptual flow to C/D.",
        ],
      },
      {
        id: "1-readers-writers-texts-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 5,
        commandTerm: "Discuss",
        guideRef: "reader-response-choices",
        question:
          "Read this original unseen monologue fragment:\n\n> *I assure you, selling my late sister's orchard to the motorway syndicate was purely an act of stewardship — those gnarled plum trees were becoming an unsightly burden on the parish, and our grandmother's timber cider press fetched a remarkably tidy sum at auction, though naturally my nieces were too sentimental to grasp the mathematics.*\n\nDiscuss how the text *itself* subtly trains an attentive reader to shift from an **implied listener** to a **resisting reader** (5 marks).",
        modelAnswer:
          "On the surface, the narrator adopts a brisk, reassuring persona (“I assure you”, “purely an act of stewardship”) inviting an implied audience to accept the sale as responsible estate management. Almost immediately, however, the writer plants jarring lexical fissures inside that polite mask: branding heritage fruit trees “an unsightly burden” and reducing an heirloom “grandmother's timber cider press” to a “remarkably tidy sum” exposes cold commodification masquerading as care. Syntactically, the long, self-justifying flow mirrors evasive rationalisation, while the dismissive adverb “naturally” and condescending label “too sentimental” — directed at the silenced “nieces” — trigger an instant resisting-reader recoil. By embedding the excluded kin's unspoken grief directly inside the speaker's smug arithmetic (“grasp the mathematics”), the implied author trains readers to read against the narrator's voice, demonstrating that resisting readings often cooperate closely with the text's deepest ironic architecture.",
        markScheme: [
          {
            point: "Identifies the surface invitation aimed at an implied listener ('I assure you', 'act of stewardship' projecting calm responsibility).",
            keywords: ["surface", "reassuring", "stewardship", "responsible", "mask", "management"],
          },
          {
            point: "Analyses commercial/commodifying diction ('unsightly burden', 'remarkably tidy sum') clashing with heritage ('gnarled plum trees', 'grandmother's timber cider press').",
            keywords: ["commodif", "heirloom", "heritage", "fissure", "clash", "commercial"],
          },
          {
            point: "Analyses defensive irony and dismissive qualifiers ('purely', 'naturally', 'too sentimental', 'mathematics') exposing condescending rationalisation.",
            keywords: ["condescend", "rationalis", "arithmetic", "evasive", "irony", "dismissive"],
          },
          {
            point: "Identifies the marginalised/silenced perspective ('my nieces') planted inside the speaker's own sentence as a Resisting-Reader Check cue.",
            keywords: ["silenced", "excluded", "nieces", "kin", "margin", "recoil"],
          },
          {
            point: "Evaluates the meta-literary principle: the implied author intentionally plants ironic evidence that trains readers to resist the narrator's framing.",
            keywords: ["implied author", "architecture", "cooperate", "plants", "against", "trains"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5 marks)",
            marks: [5, 5],
            descriptor:
              "Incisive discussion demonstrating how the implied author deliberately plants commodifying diction, condescending qualifiers, and silenced kin inside the narrator's polite mask to cultivate a resisting reading.",
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor:
              "Clear analysis exposing the speaker's greed and dismissal of the nieces with relevant micro-quotations, though lighter on how the implied author intentionally engineers reader resistance.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor:
              "Summarises that the uncle sold the family orchard for money, or accepts his claim of 'stewardship' uncritically.",
          },
        ],
        commonError: "Assuming a resisting reader must oppose the *author*, rather than showing how the *implied author* plants clues inside an unreliable speaker's boast to awaken reader resistance.",
        hints: [
          "Track the clash between polite disguise ('stewardship', 'I assure you') and cold cash language ('tidy sum', 'mathematics').",
          "Run the Resisting-Reader Check on the quiet mention of 'my nieces' — why does the writer tuck them into the final clause?",
          "Distinguish the unreliable speaker from the implied author designing those incriminating slips.",
        ],
      },
      {
        id: "1-readers-writers-texts-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        marks: 6,
        commandTerm: "Evaluate",
        guideRef: "voice-tone-ambiguity",
        question:
          "Read this original unseen lyric poem:\n\n> *I copy Grandfather's harbour log in fresh black ink,*\n> *faithful to every tide-mark, wind-shift, berth, and gale;*\n> *where seawater has bleached whole sentences to white,*\n> *I leave the vellum blank instead of guessing names.*\n> *My cousin calls those empty lines a coward's thrift —*\n> *perhaps; or else the only page where salt still speaks.*\n\nWrite a conceptually organised AoE 1 evaluation examining how the poet weaves **diction, tonal modulation, Wolfgang Iser's textual gaps, and productive ambiguity** to explore fidelity and historical silence (6 marks).",
        modelAnswer:
          "In this meditative lyric, the poet stages an ethical debate over how the living preserve damaged inheritance, moving from disciplined archival devotion to a quietly luminous defence of silence. Opening with tactile contrast between “fresh black ink” and weathered sea-bleached paper, the speaker projects a **reverent, scrupulous** voice underscored by the brisk maritime inventory (“tide-mark, wind-shift, berth, and gale”). Choosing “vellum blank” wherever “seawater has bleached” away the record enacts Wolfgang Iser's **textual gaps** literally on the page: refusing to fabricate missing “names” treats omission not as neglect, but as disciplined honesty toward determinate historical limits.\n\nA sharp tonal pivot arrives in line five via the intrusive counter-voice of the “cousin”, whose caustic charge — “coward's thrift” — challenges restraint as emotional withholding or stingy evasion. Rather than dismissing that counter-reading defensively, the speaker absorbs it through a single restrained concessive word (“perhaps;”) before the semicolon opens into arresting poetic synthesis: calling the empty space “the only page where salt still speaks”. Personifying corrosive “salt” as an enduring voice preserves Band 5 **productive ambiguity**: blankness hovers simultaneously between painful erasure that no copyist can recover and an authentic monument allowing lived environmental history to testify unedited.",
        markScheme: [
          {
            point: "Analyses opening archival diction and maritime inventory ('fresh black ink', 'tide-mark, wind-shift, berth, and gale') establishing a reverent, scrupulous voice.",
            keywords: ["archival", "reverent", "scrupulous", "inventory", "devotion", "maritime"],
          },
          {
            point: "Connects leaving 'vellum blank' where water bleached the log directly to Wolfgang Iser's textual gaps / deliberate omission as ethical fidelity.",
            keywords: ["iser", "omission", "fidelity", "fabricat", "determinate", "blank"],
          },
          {
            point: "Analyses the tonal modulation and counter-reading introduced by the cousin's caustic accusation ('coward's thrift').",
            keywords: ["counter-reading", "caustic", "accusation", "cousin", "withholding", "pivot"],
          },
          {
            point: "Analyses the concessive pause ('perhaps;') acknowledging vulnerability rather than refuting the cousin dogmatically.",
            keywords: ["concessive", "semicolon", "absorbs", "restrained", "perhaps", "defensively"],
          },
          {
            point: "Analyses the closing personification ('where salt still speaks') turning destructive weathering into authentic historical witness.",
            keywords: ["personif", "witness", "testify", "corrosive", "unedited", "enduring"],
          },
          {
            point: "Evaluates sustained productive ambiguity (blankness hovering simultaneously between irretrievable erasure and truthful preservation) with cohesive craft verbs.",
            keywords: ["simultaneous", "hovers", "erasure", "preservation", "monument", "meditative"],
          },
        ],
        markbands: [
          {
            band: "Band 5 (5–6 marks)",
            marks: [5, 6],
            descriptor:
              "Perceptive, conceptually structured AoE 1 evaluation uniting archival diction, literalised Iserian gaps, the cousin's counter-reading, concessive syntax ('perhaps;'), personification of 'salt', and sustained ambiguity.",
          },
          {
            band: "Band 3–4 (3–4 marks)",
            marks: [3, 4],
            descriptor:
              "Clear, accurate commentary addressing the blank pages, the disagreement with the cousin, and the closing metaphor with relevant micro-quotations.",
          },
          {
            band: "Band 1–2 (0–2 marks)",
            marks: [0, 2],
            descriptor:
              "Line-by-line paraphrase explaining that the speaker copies an old sea diary and disagrees with a cousin, with minimal stylistic or conceptual analysis.",
          },
        ],
        commonError: "Walking line-by-line through the poem or concluding simplistically that 'the speaker proves the cousin completely wrong' while overlooking the concessive 'perhaps;'.",
        hints: [
          "Organise conceptually: (1) Scrupulous archival voice & literalised Iserian gaps; (2) Counter-reading & tonal challenge ('coward's thrift'); (3) Concessive syntax ('perhaps;') & ambiguous closing personification ('salt still speaks').",
          "Notice how the single word 'perhaps;' refuses dogmatic certainty and preserves genuine interpretive tension.",
        ],
      },
    ],
  },
];
