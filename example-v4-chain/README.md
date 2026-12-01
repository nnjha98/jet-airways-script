# Worked example: Jet Airways v4 (round 12)

A script and its chain built under round 12 (`references/ear-and-singularity.md`, round 12 section) on top of round 11: time runs forward inside every beat (evidence sits where its date falls), every figure that appears twice in kind says whose it is and when (`figure_bases`, with a line saying the later one is a different comparison), a "So" is kept only where the line follows, a source is named aloud only for a witness or an insider (the rest is a caption from the ledger), and the words are the plain ones.

- `SCRIPT-v4.md`: the package (spine, voice-over, ledger).
- `chain-v4.json`: the chain (`round12: true`, `figure_bases`); `make-chain-v4.cjs` builds it from `chain-v4.base.json` (every quote is a literal piece of the script).
- Check it: `node scripts/check.js --dir research/the-fall-of-jet-airways/script --version v4 --prev v3`.

Measured: "So" openers 4 (1.65 per 1000 words; v3 14), spoken sources 2 sentences (0.82 per 1000; v3 9), beats with an unmarked step back in time 0 (v3 4), lint 100 of 100 with no WARN, damage test 108 behaved. Nothing is tested on viewers; the "So" budget is a taste budget (the reference winner runs higher than v4). The hand-off with the Unproven line is `research/the-fall-of-jet-airways/script/HANDOFF-v4.md`.
