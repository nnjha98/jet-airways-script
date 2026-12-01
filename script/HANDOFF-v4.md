# Hand-off: The Fall of Jet Airways v4

Fill these in as the work is done; `check.js` reads the first three lines.

Read-aloud pass: done (2026-12-03; found and fixed while reading the lines in order: "Goyal looked for a way around that" gave Goyal an insight the sources do not (now "tried to get around that"), "At the end" in B4 could be read as the end of 2009 (now "In its last year"), "the Supreme Court called it peculiar and alarming" had no clear "it" (now "that delay"), a 69 second stretch in B8 with no person (now "the airline Goyal had built was gone"), and a hinge sentence that the name detector read as a person ("Everyone Jet"); see `references/learnings.md`)
Reader pass: skipped: not authorised (blind readers are subagents; the user has not asked for them)
Unproven: Lint only means the declared loops, hook, hinges, core, figure bases and the ear, time, connective and source budgets match the text; nothing has been tested on viewers; the "So" budget is a taste budget (the reference winner runs 5.6 per 1000 words and four of eleven winners run 4.7 or more), the spoken-source budget follows the winners (0 to 0.8 per 1000) rather than our own approved scripts (3.6 to 6.8), and whether a forward clock, a labelled figure or fewer spoken sources hold a viewer longer is the reviewer's reading, not data; "He would keep Jet as it was, and buy a second airline to fight on price" rests on one 2015 Business Standard sentence and Goyal's 2008 "value carrier"; the 460 rupees (JetLite against SpiceJet, 2008, all costs) is derived from two cost figures in one 2008 interview and a 1,150 km route, and the 1,200 rupees (Jet against IndiGo, 2017, fuel left out) from two analysts' figures for one year, so they are two comparisons and no ratio is said; the "two honest options" in B2 and the full-service bill in B1 are my description of the choice; the ledger says Jet lost money in eight of the ten years to 2019, the script says "most of the years"; the ED arrest and the Canara Bank figure are from search summaries only; whether Parelkar's own dues are covered by the June 2026 ruling is not in any source.

## Decisions for the user

1. **Whether to keep round 12 as built.** It is an overlay on round 11: a chain that declares `round12: true` gets TL1, FB1 and EA7 to EA10; older chains lint as before (regression run on Moser Baer v7, Videocon v2, Kingfisher v1 and v2 Hinglish, Jet v1 and v3: no new FAIL and no new WARN; Jet v2 already failed the round 11 rules and still does). Jet v3's chain does not declare `round12`, so it still passes; run on a copy with `round12` and `figure_bases` it fails TL1 (four beats), FB1, and warns EA7 to EA10, which is the reviewer's list.
2. **The "So" budget and the spoken-source budget are taste, not findings.** Winners say "So" more than the reviewer would (budget warn 3.4 per 1000 words, fail 7) and name sources less than our own approved scripts do (warn 2.5, fail 8). Say if either number should move.
3. **Sources are now on the screen, not in the voice.** Business Standard, FlightGlobal, The News Minute, PTI and Bloomberg are not named aloud any more; only Parelkar's interview and "according to attendees" are. The video stage must carry each ledger Source as a caption or an approved article capture. If you want a source named aloud, say which.
4. **The banks' side in B8** (the Supreme Court's 2 April order striking down the RBI circular; PTI says it left the banks "with no leeway") is in the ledger and not spoken. B8 puts two sourced facts side by side (five weeks of money; 1,500 crore promised three weeks earlier). Say if you want the legal reason added (about 25 words).
5. **Kingfisher.** Business Standard 2015 says Jet bought Air Sahara partly to stave off Kingfisher. B2 says only "to fight on price"; naming Kingfisher adds a rival and a load. Say if you want it.
6. **Numbers traded for the quiet-window budget (H2):** "Boeing 737s" became "Boeing jets"; the 600 daily flights, the "early 2000s" and "51 percent" (now "more than half") left the spoken text. They are in the ledger. Say if you want any back (each costs a quiet window).
7. **Carried over from v3:** the English pattern lists (`sounded`, `arrested`), the quantity-detector joined tokens (`onetwo`, `hundredthousand`, `percentpaise`), the round 9 `experience` block and Hinglish `ear` and `round12` patterns are not done; Parelkar and Chaphekar are named (both spoke on the record to Business Standard in April 2020); the "I" in B10.
8. **Publishing.** v1 to v3 are in the public repo `jet-airways-script`; v4 is not pushed. Nothing is committed.

## Open items before filming
1. [V-search] ED arrest on 1 September 2023 and the Canara Bank 538 crore figure: confirm on the ED release or a court record.
2. [CHECK] Goyal's own account of the Tata and Etihad refusals and of the fraud case; the script says once that it did not find it.
3. [CHECK] 1,900: VOA says more than 800 were sacked first; PTI says the board decided on 1,900. The script says "about one in every seven of its staff" and "hundreds of people".
4. [CHECK] The cost gaps: two analyst sources, one fiscal year, excluding fuel (2017); one 2008 interview (JetLite); route distance and the full plane are illustrations. Two comparisons, said so.
5. [CHECK] "Jet paid for a meal, a lounge and a bigger crew on every flight it flew" is my description of the full-service model, not a sourced cost.
6. [CHECK] "He would keep Jet as it was, and buy a second airline to fight on price": one 2015 sentence and the 2008 "value carrier".
7. [CHECK] The February 2013 report that the Etihad deal was delayed over Etihad's demands: Etihad's own account was not found.
8. [CHECK] The last flight's route (Amritsar to Mumbai in two sources, Delhi in PTI): not named.
9. [CHECK] The 2009 Business Standard page carries a 2013 "last updated" date; the vice-president's remark was written in January 2009 (the script says January 2009).
10. [CHECK] "In its last year, more than eight in every ten were leased" is a January 2019 count (99 of 115).
11. [CHECK] "Oil or no oil, Jet had lost money in most of the years up to the last flight": Reuters via Business Standard says eight of the ten years to 2019.
12. The "I" in B10 must be true of whoever records it.

## What changed from v3
Taken from the reviewer's review of v3 (`research/learning-from-failing-scripts/script_v3_feedback.txt`, decisions in `INTEGRATION.md` section 6): B1 stays in 1993 to 2003 and the January 2009 evidence (a Jet vice-president on falling premium travel, executives flying economy) is in B4 where its date falls; the two Delhi to Mumbai figures say whose and when (B3: a JetLite seat against a SpiceJet seat in 2008; B6: a Jet seat against an IndiGo seat in 2017, fuel aside, "That's Jet against IndiGo, not JetLite against SpiceJet"); the missing step before the Air Sahara purchase is said ("Goyal tried to get around that. He would keep Jet as it was, and buy a second airline to fight on price."); "So" openers 14 to 4; sentences that name a source aloud 9 to 2 (Parelkar to Business Standard; "according to attendees"); "the flying you could book in India" became "a third of India's domestic passengers" and "every Indian airline paid more for fuel"; "Liquidation means ..." became "ordered Jet liquidated, its assets sold to pay what it owed"; "substantial ownership and effective control" became "Etihad got its quarter. Goyal kept more than half, and the steering wheel."; "The banks can say ... their critics can say ..." became "That emergency money would have bought about five weeks. But three weeks earlier, those same lenders had promised 1,500 crore rupees."; B11 ends on "But a ruling isn't a payment. Now the liquidator has to make sure people like Parelkar are paid." Found by the new checks and fixed (the reviewer did not name them): B2 said "the years to 2019" before April 2007 (the loss record moved to B6), B6 put 2017 after December 2018 (marked "had cost"), B10 jumped from 2023 to June 2019 (the takeover moved to the start of B11), and the 2019 lease count sat in 2009 ("In its last year"). Measured: "So" 1.65 per 1000 words (v3 5.3), spoken sources 0.82 per 1000 (v3 3.7), unmarked steps back in time 0 beats (v3 4), hammer share 42 percent, longest medium run 5, hedges 0, aftermath 30 percent of the words, hard windows 31 percent, quiet 31 percent, the longest stretch with no person 60 seconds (the limit).

## Viewer trace
(Read-aloud pass, S9, as a first-time viewer with only the spoken text. My own reading, not viewer data.)

| Beat | What I expect next | What is open | Interest 1-5 | Where I would stop or get lost |
|---|---|---|---|---|
| B0 | how an airline dies in a boom | one question; the pilot's house is a held promise | 4 | none; the question lands after the oil guess is killed |
| B1 | how he built it | what a premium is worth when someone sells the trip for less | 3 | none; no date jumps now, and the restaurant picture is clear |
| B2 | how Jet answered a cheap seat | whether a budget airline inside Jet could work | 4 | "Goyal tried to get around that" asks the listener to hold "the last link" for two sentences |
| B3 | what went wrong with the second airline | what the board would cut | 3 | the longest beat; the 4.30 to 2.90 sentence is the one place I would re-listen, and "In 2008 a JetLite seat cost about 460 rupees more" now says whose |
| B4 | what the layoffs did | what Goyal would sell | 5 | none; the midnight apology is the strongest scene, and the premium-falling lines now arrive when the bill does |
| B5 | whether Etihad's money fixed it | why cheap oil is not a cure | 3 | "landing rights" in B4 and "slot" in B5 is a small jump |
| B6 | the test of the same storm | who would rescue it | 4 | "That's Jet against IndiGo, not JetLite against SpiceJet" is the line that keeps 460 and 1,200 apart; a listener who missed B3 may not know why it matters |
| B7 | what Goyal does with control | whether the lenders can save it | 4 | the paragraph with the case for and against him is dense |
| B8 | the end | whether the banks were wrong | 4 | the arithmetic paragraph is the longest block; five weeks against 1,500 crore promised is the clash |
| B9 | the people | where the money went | 5 | none; "Leases, fuel and airport fees don't negotiate. Pay did." is the clearest line of the middle |
| B10 | the fraud case | what happens to the company | 3 | the ED line and "no court has found it proved" are dense but short |
| B11 | what the plan paid, and who gets paid | whether the workers will be paid | 4 | "haircut" and "liquidated" are glossed inside the sentence; the ruling and "A ruling isn't a payment" are the last two beats of the story |
| B12 | the answer | none | 4 | the close is five short blocks; the boarding pass is the one forced image |

(Interest ratings are my own reading, not viewer data. Nothing here is a substitute for the reader pass.)
