# Agent guide: the YouTube production pipeline on one page

Written 2026-12-25 from the repo, the docs site and the saved project memory. If this page and a file disagree, the file is right.

## 1. Aim
A single creator is building a YouTube channel in the Indian business niche, in the series **"The fall of X" / "Why X died"** (HinExp-style). The aim is that **an idea (topic, title, thumbnail promise) can be taken to a finished script, voice-over and video with the same quality each time, without the author in the room.** Code does what has a right answer (search, count, check quotes, lint). Models do what needs reading. **The human decides:** the topic, the title, whether to name a private person, whether to run reader sub-agents, and whether to commit or publish.

## 2. The four layers
| Layer | What it answers | Where |
|---|---|---|
| **A. Which niche and which videos win** | Rank niches; find similar videos; learn which titles, thumbnails and topics do well | `src/` (stages 01 to 33, `series-analysis`, `topic-research`), skills `ecosystem-rater`, `winning-video-teardown`, `script-cohort-analysis`, `within-channel-study`; docs pages 02 to 04 |
| **B. Research** | Is there a story, and is the cause *proven*? | S1 rival brief, S1b articles (`fetch-articles.mjs`), S3 fact base `FACTS.md`; `references/research-protocol.md`; docs page 05 |
| **C. The script** | From promise to payoff to a beat-by-beat voice-over | skill `video-script-production`, front door `docs/SCRIPT-PIPELINE.md`; docs pages 06 to 09 |
| **D. After the script** | Hinglish, TTS, word timing, audit site, visuals, stitch | skills `ai-studio-tts-record`, `video-visual-production`, `video-beats-orchestrate`, `image-scout`; docs pages 11, 14; `docs/VIDEO-ASSET-PIPELINE.md` |

## 3. What the data side taught (leads, not laws)
Packaging formula of the winners: a household brand, a collapse word, and a question that withholds the cause. Among winners, script craft did not predict views; the subject and the promise matter more. Familiar everyday subjects beat abstract ones. A 103-subject topic study ranks Harshad Mehta first. **No cohort yet includes weak videos of the same format**, so nothing here separates hits from misses.

## 4. The script method (the core idea)
**Idea → promise → research → payoff → a chain of conflict loops → script.**
1. **Research before prose.** Research the person before the company. Verify the *causal link*, not only the numbers; cross-check each key figure in a second source. If a cause has no source, change the thesis, not the evidence. Every fact gets a ledger row with a status.
2. **Decide the core.** One proverb (14 words or fewer) that the whole video proves. Decide the **payoff** and the **strength that breaks**, then a ladder of payoffs and the inversion points (`writing-loop.md`).
3. **Plan the shape** (narrative plan, S3b/S3c): story shape from four signals; the rise, the collision and the fall each realised in stages; a colour bank of human stories, each marked `[V]` or `[REPORTED]`.
4. **One conflict loop per middle beat** (about 90 to 120 s): a concrete floor (a person or "you", something you could film, a number for one) → the obvious move the viewer agrees with → a collision that costs someone → the fix (THEREFORE) and its backfire (BUT) → the research as the payoff, in plain cause and effect → a handoff naming the next weakness. Between loops, a two-sentence hinge. Every BUT must reverse something planted earlier; "and then" means the flow is broken.
5. **Vectors (rounds 14 to 16):** for each loop and the hook, decide who the viewer follows (a vector with a want) and what stands in the way (an opposing vector with a motive). Introduce before use; the obstacle is a compulsion on the viewer; a quality is earned by cause plus filmable events, then said in plain words. End a loop on a high before a rival appears.
6. **The hook is written last** as loop zero: two or three small locked loops, the BUT before second 25, the lazy guess killed with proof, one question that stacks the terms the hook earned. No nostalgia, no definition in line one, no subscribe line, no leaked payoff.
7. **Declare the structure in `chain-vN.json`** (every promise as an exact quote from the script), print the writing contract (`contract-sheet.js`), write into the slots, then run the gates.

Earlier lessons A to Q still apply: no naked data, a plain spoken voice with no "AI speak", a likeable earnest-but-aloof persona with one governing metaphor, hard and easy moments alternating, a human element, the whole story told, nothing the viewer must decode. Rounds R to Z add the experience block. Lessons are in `references/learnings.md`; history is in `references/history.md`.

## 5. How to run it
```
node .claude/skills/video-script-production/scripts/scaffold.js --dir research/<slug>/script --version v1 --beats 13 --title "<title>"
node .claude/skills/video-script-production/scripts/check.js   --dir research/<slug>/script --version v1 [--lang hi] [--fix]
```
`check.js` says which stage the files show, what to do next, and ends in `HARD GATES FAILING`, `HARD GATES PASS, BAR NOT YET MET` or `BAR MET`. Resume any session with it. The stages are S0 to S11 (runbook: `references/runbook.md`; the bar: `references/quality-bar.md`). Worked examples: `research/the-fall-of-jet-airways/` (v1 to v9; v9 is native Hinglish), Moser Baer v6 and v7, Videocon, Big Bazaar, Kingfisher, Bisleri.

## 6. Rules every agent must follow
- **Never edit `scripts/rules.json` to make a script pass.** Fix the script. Change a threshold only if data contradicts it twice, and record the reason in `learnings.md`.
- **Fold, don't add.** Put a new lesson into an existing rule; keep an instrument (printed, not scored) over a new rule. **Never cut a true concrete detail to pass a budget, and never invent one** (the user judged Jet v2 better than v3 and v4 for this reason).
- **Check every figure and source a reviewer or the user gives** (several in each audit did not survive the saved sources).
- **Say plainly what is unproven.** A lint score of 100 means the declared structure matches the text, nothing more. No lesson has been tested on viewers. Thresholds are design budgets calibrated on a handful of winners.
- **Do not commit, push, deploy or spawn sub-agents unless asked.** Video work: Haiku sub-agents for mechanical stages only; you cannot watch or hear a video, so report what was measured.
- When you add or change a skill or tool, update its row in `references/tools.md` the same session; after each script, append to `learnings.md` and run `session-log.js`.
- Windows with Git Bash and PowerShell; Node scripts only. Write code and regexes with the Write or Edit tool (heredocs and `sed` swallow backslashes).
- Articles and typeset text on screen are fine. Broadcaster video, logos, private people's faces and invented pictures are not.

## 7. Where it lives and how it is published
| What | Where | Access |
|---|---|---|
| Full project, all skills, research, scripts | GitHub `nnjha98/ecosystem-analysis` (branch `jet-airways-v3` is current; `main` is older) | **Private**; the most recent pipeline work is partly uncommitted |
| Script-method extract: writing loop, chains v3 to v5, scripts, source indexes | GitHub `nnjha98/jet-airways-script`, also `nnjha98/bisleri-troubles` | Public |
| Docs site (pages 01 to 15, plus one page per skill and code file) | https://ecosystem-docs-c9q.pages.dev, deployed with the `deploy-docs` skill | Public; the HTML pages lag the rounds of 2026-11 to 12, so `docs/SCRIPT-PIPELINE.md` (rounds 10 to 16) is the fresher source |
| Hinglish audio audit site | `jet-hinglish-audit.pages.dev` | Public |
| Standing instructions | `CLAUDE.md` (repo root) and the memory folder | Read first |

## 8. Start a new agent in four steps
1. Give it read access to the repo (or, over the web, this page plus the docs site and the public repo).
2. Tell it to read `CLAUDE.md`, then `docs/SCRIPT-PIPELINE.md`, then `references/writing-loop.md`, `conflict-loops.md`, `runbook.md`, `quality-bar.md` and `learnings.md`.
3. Give it the six fields: **topic, title, thumbnail promise, language (English or Hinglish), target length, who may be named.** The launch prompt is `.claude/skills/video-script-production/references/launch-prompt.md`.
4. Have it start by running `check.js`, and stop at `BAR MET` or when you say stop, naming the stage reached.

## 9. Open items (2026-12-25)
Not proven on viewers. Reader pass skipped on Jet v5 to v9. Jet v9 Hinglish: weak audio takes (B4, B1, B5, B0, B6, B8), cuts for B0, B1, B4, B6, B7, B8 not rebuilt after re-timing. Bisleri v1 script and the control page (`scripts/control/`) are new and uncommitted. The docs site's status page stops at Jet v8.

## 10. The complete map of the web
Every link below is public. The project memory is personal and stays private. Raw research (rival transcripts, saved article text) is not published because it is other people's text; the public repo holds the URL indexes.

**Docs site pages** (the narrative; pages 01 to 13 were written before the rounds of 2026-11 and 12, so read the references below for rounds 8 to 16)
- [Start here: map of the project, reading order by job, standing rules](https://ecosystem-docs-c9q.pages.dev/)
- [01 The project: goal, phases, preferences, what exists](https://ecosystem-docs-c9q.pages.dev/01-project)
- [02 Ecosystem intelligence: niche databases, five queues, niche scorecard](https://ecosystem-docs-c9q.pages.dev/02-ecosystem)
- [03 Researching a series: spec, ranking, cohorts, teardown, findings](https://ecosystem-docs-c9q.pages.dev/03-series-research)
- [04 Choosing a topic: the 103-subject study and the gates](https://ecosystem-docs-c9q.pages.dev/04-topic-selection)
- [05 Mining and verifying sources: S1 to S3, fact base](https://ecosystem-docs-c9q.pages.dev/05-sources-and-research)
- [06 The script pipeline: S0 to S11 with commands and exit tests](https://ecosystem-docs-c9q.pages.dev/06-script-pipeline)
- [07 Lessons A to M: origin, enforcement and evidence of each](https://ecosystem-docs-c9q.pages.dev/07-lessons)
- [08 Anatomy of a script: beat contract, hook, ladder, pulls, voice](https://ecosystem-docs-c9q.pages.dev/08-script-anatomy)
- [09 Checks and balances: every gate and what it can and cannot prove](https://ecosystem-docs-c9q.pages.dev/09-checks)
- [10 How we got here: dated history and recurring failures](https://ecosystem-docs-c9q.pages.dev/10-history)
- [11 Hinglish, voice, video](https://ecosystem-docs-c9q.pages.dev/11-after-the-script)
- [12 Tools and files: registry and folder map](https://ecosystem-docs-c9q.pages.dev/12-tools-and-files)
- [13 Status and open items](https://ecosystem-docs-c9q.pages.dev/13-status)
- [14 Video production plan](https://ecosystem-docs-c9q.pages.dev/14-video-production)
- [15 Skills and code: every skill, tool and script as its own page](https://ecosystem-docs-c9q.pages.dev/15-skills-and-code)
- [Skills and code, the catalogue of generated file pages](https://ecosystem-docs-c9q.pages.dev/15-skills-and-code)

**Fresh front doors** (rounds 10 to 16 are written here)
- [SCRIPT-PIPELINE.md: the script pipeline, all rounds](https://ecosystem-docs-c9q.pages.dev/source/docs/SCRIPT-PIPELINE.md)
- [CLAUDE.md: standing instructions for any session](https://ecosystem-docs-c9q.pages.dev/source/CLAUDE.md)
- [VIDEO-ASSET-PIPELINE.md](https://ecosystem-docs-c9q.pages.dev/source/docs/VIDEO-ASSET-PIPELINE.md) and [TTS-SETTINGS.md](https://ecosystem-docs-c9q.pages.dev/source/docs/TTS-SETTINGS.md)
- [README: the ecosystem tools](https://ecosystem-docs-c9q.pages.dev/source/README.md), [series analysis](https://ecosystem-docs-c9q.pages.dev/source/README-SERIES-ANALYSIS.md), [within-channel analysis](https://ecosystem-docs-c9q.pages.dev/source/README-WITHIN-CHANNEL-ANALYSIS.md)

**Method and learnings** (references of the script skill)
- [ai-studio-record-instructions.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/ai-studio-record-instructions.md)
- [beat-contract.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/beat-contract.md)
- [chain-schema.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/chain-schema.md): the chain file format
- [colour.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/colour.md): human stories with a status
- [conflict-loops.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/conflict-loops.md): the conflict-loop method, hook beats, hinge, preference table (round 10)
- [ear-and-singularity.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/ear-and-singularity.md): one question, no leaked payoff, the ear, the listener's clock (rounds 11 and 12)
- [handoff-template.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/handoff-template.md)
- [hinglish-adaptation.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/hinglish-adaptation.md)
- [history.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/history.md): process history by round
- [hook-anatomy.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/hook-anatomy.md): the hook as a promise
- [implicit-pull.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/implicit-pull.md)
- [launch-prompt.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/launch-prompt.md): paste-in prompt for a fresh session
- [learnings.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/learnings.md): every lesson learned per script
- [lesson-protocol.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/lesson-protocol.md)
- [likability-satisfaction.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/likability-satisfaction.md): round 9 experience layer
- [lint-fixes.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/lint-fixes.md)
- [narrative-plan.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/narrative-plan.md): story shape and arcs
- [opening-protocol.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/opening-protocol.md)
- [principles.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/principles.md): evidence grade of each rule
- [quality-bar.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/quality-bar.md): what "finished" means
- [read-aloud-checklist.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/read-aloud-checklist.md)
- [reader-prompts.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/reader-prompts.md)
- [research-log-round7.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/research-log-round7.md)
- [research-log.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/research-log.md)
- [research-protocol.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/research-protocol.md): how to research and verify
- [review-round-7.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/review-round-7.md)
- [runbook.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/runbook.md): the eleven stages, step by step
- [s1-rival-brief.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/s1-rival-brief.md)
- [s2-teardown.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/s2-teardown.md)
- [stakes-and-load.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/stakes-and-load.md)
- [texture.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/texture.md)
- [tools.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/tools.md): registry of every tool
- [tts-record-instructions.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/tts-record-instructions.md)
- [validation-set.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/validation-set.md): the four winner videos used to test rules
- [voice.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/voice.md)
- [writing-loop.md](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/references/writing-loop.md): how scripts are written: payoff, loop cards, vectors, setup audit (rounds 13 to 16)

**Every skill** (each page lists its files)
- [video-script-production](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-script-production/SKILL.md)
- [video-visual-production](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-visual-production/SKILL.md)
- [video-beats-orchestrate](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-beats-orchestrate/SKILL.md)
- [video-beat-prepare](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-beat-prepare/SKILL.md)
- [video-beat-storyboard](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-beat-storyboard/SKILL.md)
- [video-beat-build](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-beat-build/SKILL.md)
- [video-beat-review](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/video-beat-review/SKILL.md)
- [ai-studio-tts-record](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/ai-studio-tts-record/SKILL.md)
- [ai-mode-research](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/ai-mode-research/SKILL.md)
- [image-scout](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/image-scout/SKILL.md)
- [meme-fetcher](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/meme-fetcher/SKILL.md)
- [winning-video-teardown](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/winning-video-teardown/SKILL.md)
- [script-cohort-analysis](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/script-cohort-analysis/SKILL.md)
- [within-channel-study](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/within-channel-study/SKILL.md)
- [ecosystem-rater](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/ecosystem-rater/SKILL.md)
- [deploy-docs](https://ecosystem-docs-c9q.pages.dev/source/claude/skills/deploy-docs/SKILL.md)

**Global skills the pipeline uses** (kept in the user profile, copied to the site)
- [groq-transcribe](https://ecosystem-docs-c9q.pages.dev/source/global-skills/groq-transcribe/SKILL.md)
- [script-audio-align](https://ecosystem-docs-c9q.pages.dev/source/global-skills/script-audio-align/SKILL.md)
- [google-ai-mode](https://ecosystem-docs-c9q.pages.dev/source/global-skills/google-ai-mode/SKILL.md)
- [chatgpt-chat](https://ecosystem-docs-c9q.pages.dev/source/global-skills/chatgpt-chat/SKILL.md)

**Agents** (Haiku workers and raters)
- [ai-mode-researcher](https://ecosystem-docs-c9q.pages.dev/source/claude/agents/ai-mode-researcher.md)
- [image-scout](https://ecosystem-docs-c9q.pages.dev/source/claude/agents/image-scout.md)
- [script-rater](https://ecosystem-docs-c9q.pages.dev/source/claude/agents/script-rater.md)
- [video-beat-prepare](https://ecosystem-docs-c9q.pages.dev/source/claude/agents/video-beat-prepare.md)
- [video-beat-storyboard](https://ecosystem-docs-c9q.pages.dev/source/claude/agents/video-beat-storyboard.md)
- [video-beat-build](https://ecosystem-docs-c9q.pages.dev/source/claude/agents/video-beat-build.md)
- [video-beat-review](https://ecosystem-docs-c9q.pages.dev/source/claude/agents/video-beat-review.md)

**Worked example: Jet Airways, v1 to v9** (public GitHub: [jet-airways-script](https://github.com/nnjha98/jet-airways-script))
- [README](https://github.com/nnjha98/jet-airways-script/blob/main/README.md), [writing-loop.md](https://github.com/nnjha98/jet-airways-script/blob/main/writing-loop.md)
- Scripts: [v1](https://github.com/nnjha98/jet-airways-script/blob/main/script/SCRIPT-v1.md), [v2](https://github.com/nnjha98/jet-airways-script/blob/main/script/SCRIPT-v2.md), [v3](https://github.com/nnjha98/jet-airways-script/blob/main/script/SCRIPT-v3.md), [v4](https://github.com/nnjha98/jet-airways-script/blob/main/script/SCRIPT-v4.md), [v5](https://github.com/nnjha98/jet-airways-script/blob/main/script/SCRIPT-v5.md), [v6](https://github.com/nnjha98/jet-airways-script/blob/main/script/SCRIPT-v6.md), [v7](https://github.com/nnjha98/jet-airways-script/blob/main/script/SCRIPT-v7.md), [v8 English](https://github.com/nnjha98/jet-airways-script/blob/main/script/SCRIPT-v8.md), [v9 Hinglish](https://github.com/nnjha98/jet-airways-script/blob/main/script/SCRIPT-v9-hinglish.md)
- Plans and hand-offs: [narrative plan v8](https://github.com/nnjha98/jet-airways-script/blob/main/script/NARRATIVE-PLAN-v8.md), [hand-off v8](https://github.com/nnjha98/jet-airways-script/blob/main/script/HANDOFF-v8.md), [hand-off v9 Hinglish](https://github.com/nnjha98/jet-airways-script/blob/main/script/HANDOFF-v9-hinglish.md), [status v8](https://github.com/nnjha98/jet-airways-script/blob/main/script/STATUS-v8.md), [research log v8](https://github.com/nnjha98/jet-airways-script/blob/main/script/RESEARCH-LOG-v8.md)
- Facts and chains: [FACTS.md](https://github.com/nnjha98/jet-airways-script/blob/main/script/FACTS.md), [chain v8](https://github.com/nnjha98/jet-airways-script/blob/main/script/chain-v8.json) (a chain declares the script's structure as exact quotes)
- Research behind it: [rival brief](https://github.com/nnjha98/jet-airways-script/blob/main/research/report.md), [what no rival covers](https://github.com/nnjha98/jet-airways-script/blob/main/research/rival-gap.md)

**Second example: Bisleri** (public GitHub: [bisleri-troubles](https://github.com/nnjha98/bisleri-troubles), the first script built with the control page; no reader or viewer has tested it)

**Audio audit** (Jet Hinglish takes aligned to the script, to see which beats the TTS got wrong): [jet-hinglish-audit.pages.dev](https://jet-hinglish-audit.pages.dev/)

**Not on the web:** the private repo `nnjha98/ecosystem-analysis` (all research folders, video assets, transcripts, databases). A new agent working on the real pipeline needs read access to it; one working from the web can learn the method and reproduce the Jet example from the links above.
