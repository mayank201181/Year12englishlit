# Close Reading Crisis — IB DP English A: Literature Sitcom Bible

## Show Premise
**Close Reading Crisis** is a mockumentary comedy set in **IB Lit Seminar L1** (IB Diploma Literature Seminar Room (Paper 1, Paper 2, IO, HL Essay), Singapore). Five recurring characters — two humans and three animated subject props — turn every topic of **IB DP English A: Literature** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `claire` | CLAIRE LOW, 17 | `af_bella` | IB Literature HL student · Summarises plot until Dr Rao asks 'how?'. |
| `dr_rao` | DR RAO | `bm_george` | IB Literature Examiner · Anchors Paper 1, Paper 2, IO & HL Essay criteria. |
| `motif` | MOTIF | `am_puck` | Close-reading card · Tracks imagery, syntax, focalisation & caesura. |
| `voice` | VOICE | `bf_emma` | Narratology orb · Exposes unreliable narrators, dramatic irony & tone. |
| `folio` | FOLIO | `af_sky` | Comparative shield · Links two works on a sharp conceptual thesis. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "iblit"]`.

## Visual Kit (`lessons/engine/iblit.js`)
- `iblitDirector(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `iblitTitle(parent, epLine)` — Cold-open / title card for **CLOSE READING CRISIS**.
- `iblitRoom(parent)` & `iblitStageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `iblitCast(parent, kind, o)` — Animated cast puppets (`claire, dr_rao, motif, voice, folio`).
- `iblitCard`, `iblitSteps`, `iblitCompare`, `iblitStamp`, `iblitQuizScene(S, o)`.
