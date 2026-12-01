# Worked example: Jet Airways v5 (round 13, the writing loop)

A script and its chain written under `references/writing-loop.md`: the payoff and the strength that breaks, the payoff ladder, the inversion points and one card per loop were decided first (`research/the-fall-of-jet-airways/script/NARRATIVE-PLAN-v5.md`), then each loop was written so its setup is felt, then the hook was written last as loop zero. The user had judged v2 better than v3 and v4 because the corrections of rounds 11 and 12 had cost the felt setup, the exact numbers, the human turns and the plain phrasing; v5 keeps the structure of v3 and v4 and gives those back.

- `SCRIPT-v5.md`: the package (spine, voice-over, ledger).
- `chain-v5.json`: the chain (`round13: true`, `conflict.core.strength`); `make-chain-v5.cjs` builds it from `chain-v5.base.json` (every quote is a literal piece of the script).
- Check it: `node scripts/check.js --dir research/the-fall-of-jet-airways/script --version v5 --prev v4`.

What to copy: the form, never the sentences. Look at how every loop opens on a person (the retired passenger and the one-rupee seat, the founder who knew every name, "you" in a loop, a pilot flying that fleet in April 2019), how a number is made for one seat or one person, how the hook opens on the felt promise and the close returns to it (hot meals, cold towels), and how `core.strength` names it.

Measured: lint 100 of 100 on 94 rules with no WARN (Jet v4 ran 100 rules), damage test 99 behave (45 skipped), felt share 1.0 (v2 0.75, v3 0.73, v4 0.64 on copies flagged `round13`; the check was designed after the user's verdict, so that is not independent evidence), aftermath 29 percent. Nothing is tested on viewers, and the reader pass was skipped. The hand-off with the Unproven line is `research/the-fall-of-jet-airways/script/HANDOFF-v5.md`.
