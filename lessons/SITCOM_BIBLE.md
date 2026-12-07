# Entropy Central — IB DP Chemistry (2025) Sitcom Bible

## Show Premise
**Entropy Central** is a mockumentary comedy set in **IB Chem Lab C1** (IB Diploma Chemistry Lab (2025 First Assessment: Structure & Reactivity SL/HL), Singapore). Five recurring characters — two humans and three animated subject props — turn every topic of **IB DP Chemistry (2025)** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `aaron` | AARON LIM, 17 | `am_puck` | IB DP Chemistry HL student · Forgets to convert ΔS from J to kJ. |
| `dr_siva` | DR SIVA | `bf_emma` | IB Chemistry Lead · Polices curly-arrow direction, sig figs & ΔG signs. |
| `orbital` | ORBITAL | `af_bella` | Quantum-shell orb · Guards hybridisation, VSEPR & d-orbital splitting. |
| `enthalpy` | DELTA-G | `bm_george` | Thermodynamics card · Balances Born-Haber, Hess cycles & Kc/pH. |
| `mech` | ARROW | `af_sky` | Organic-mechanism shield · Aims SN1/SN2 & electrophilic curly arrows. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "ibchm"]`.

## Visual Kit (`lessons/engine/ibchm.js`)
- `ibchmDirector(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `ibchmTitle(parent, epLine)` — Cold-open / title card for **ENTROPY CENTRAL**.
- `ibchmRoom(parent)` & `ibchmStageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `ibchmCast(parent, kind, o)` — Animated cast puppets (`aaron, dr_siva, orbital, enthalpy, mech`).
- `ibchmCard`, `ibchmSteps`, `ibchmCompare`, `ibchmStamp`, `ibchmQuizScene(S, o)`.
