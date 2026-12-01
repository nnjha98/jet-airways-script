# Worked example: Jet Airways v3 (round 11)

A script and its chain built under round 11 (`references/ear-and-singularity.md`): one question in the hook, the proverb and the unit maths held for the loop that earns them (B3), the governing picture extended instead of broken, the aftermath bounded to 30 percent of the words, and the ear rules (source first, one idea and one figure per sentence, a hammer after a long set-up, no hedge on settled maths).

- `SCRIPT-v3.md`: the package (spine, voice-over, ledger).
- `chain-v3.json`: the chain; `make-chain-v3.cjs` builds it from `chain-v3.base.json` (every quote is a literal piece of the script).
- Check it: `node scripts/check.js --dir research/the-fall-of-jet-airways/script --version v3 --prev v2`.

BAR MET on 2026-12-02: lint 0 FAIL and 0 WARN, damage test 99 behaved, the read-aloud pass done and the reader pass skipped with a reason, recorded in `research/the-fall-of-jet-airways/script/HANDOFF-v3.md` (reader pass skipped, needs subagents). Nothing is tested on viewers.

Superseded by Jet Airways v4 (round 12): `examples/jet-airways-v4/`. v3 still passes its own checks; run with `round12` and `figure_bases` added it fails TL1 and FB1 and warns EA7 to EA10, which is the review of 2026-12-03.
