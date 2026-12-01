# Hand-off: The Fall of Jet Airways v3

Fill these in as the work is done; `check.js` reads the first three lines.

Read-aloud pass: done (2026-12-02; found and fixed while reading the lines in order: a source in the middle of an action sentence, a 40 paise figure repeated in the unit maths, a stretch of 60 seconds with no person or "you" in B3 and B11 (small spoken lines added: "The same person might sell you a ticket", "You'd have hoped too"), a close that made two questions out of one sentence, "The same people sold tickets" read as a list of four jobs for one person, and "lessor" never glossed; see `references/learnings.md`)
Reader pass: skipped: not authorised (blind readers are subagents; the user has not asked for them)
Unproven: Lint only means the declared loops, hook, hinges, core and the ear budgets match the text; nothing has been tested on viewers; the ear budgets are set from four approved texts and the reviewer's note, not from retention data; whether one question holds a viewer better than two, whether the restaurant picture survives six uses, and whether moving the proverb to B3 makes B3 land are my reading; the cost gap (about 1,200 rupees a seat in 2017, excluding fuel) rests on two analysts' figures for one year, and the 460 rupees a seat and "tens of thousands of rupees a flight" are derived from a 2008 JetLite interview (a gap of 40 paise a seat-kilometre); the "two honest options" in B2 and the full-service bill in B1 are my description of the choice, not a sourced cost; the claim that premium travel was falling rests on one Jet vice-president's January 2009 remark; and the ED arrest and the Canara Bank figure are from search summaries only.

## Decisions for the user

1. **Whether to keep round 11 as built.** It is an overlay: older scripts lint as before (regression run on Moser Baer v7, Videocon v2, Kingfisher v1 Hinglish and Jet v1: no new FAIL). Jet v2's chain declares `conflict`, so it now fails CL1 (second question), CL7 (proverb at 18 percent) and EA2; that is intended, v3 supersedes it.
2. **Facts the reviewer gave that I did not use:** a 40-year monopoly, 4 in 10 flyers (44 percent) falling to 36 percent, 6 crew against 4, corporate bosses paying with company money, a ten-year lease. None is in a page I saved (`FACTS.md`, "claims that did not survive"). If you have sources, tell me and B0 and B1 can be raised ("beat a government monopoly"); until then the hook says what is sourced: it started against the government's own airline, and by 2012 more than one domestic passenger in four chose it.
3. **The two-way dilemma in B2** ("stay premium and shrink, or rebuild as a budget airline") is my description of Jet's options, said flat. Say if you want a source or a softer verb.
4. **Hedges removed.** The only "I" left is "I didn't find his own answer in what I read" (B10), true of this research. Q1's insight status is `verified`, because the cost gap is described from named sources; if you think it is only partly checked, the "my reading" marker returns.
5. **Pattern lists (English) in `rules.json`** still lack "sounded" and "arrested"; widening them was blocked earlier by the permission classifier and is yours to authorise. `lint.js` still has the three joined tokens in the quantity detector (`onetwo`, `hundredthousand`, `percentpaise`).
6. **Private people named:** Geetanjalee Parelkar (hook and four more times) and Nidhi Chaphekar (once) spoke on the record to Business Standard in April 2020. Say if you want "a pilot" and "a cabin manager".
7. **Length:** about 2,500 spoken words, about 16.5 minutes at 150 wpm (v2: 2,848). B3 is still the longest beat (about 250 words); cut candidates: the Forte clause in B7, the Chaphekar sentence in B9.
8. **Reader pass, round 9 `experience` block, Hinglish ear patterns:** not done.
9. **Commit / push:** not done.

## Open items before filming
1. [V-search] ED arrest on 1 September 2023 and the Canara Bank 538 crore figure: confirm on the ED release or a court record.
2. [CHECK] Goyal's own account of the Tata and Etihad refusals and of the fraud case; the script says once that it did not find it.
3. [CHECK] 1,900: VOA says more than 800 were sacked first; PTI says the board decided on 1,900. The script says "about one in every seven of its staff" and "hundreds of people".
4. [CHECK] The cost gap: two analyst sources, one fiscal year, excluding fuel; route distance and the "full plane" are illustrations. The JetLite figures (4.30, 2.90, SpiceJet 2.50, "about half as many ground staff") come from one 2008 Business Standard interview with JetLite's departing chief executive; the staffing figure was 11 against 20 and is now said as "about half".
5. [CHECK] "Jet paid for a meal, a lounge and a bigger crew on each of its 600 daily flights" is my description of the full-service model, not a sourced cost.
6. [CHECK] The February 2013 report that the Etihad deal was delayed over Etihad's demands: Etihad's own account was not found.
7. [CHECK] The last flight's route (Amritsar to Mumbai in two sources, Delhi in PTI): not named.
8. [CHECK] The 2009 Business Standard page carries a 2013 "last updated" date; the vice-president's remark was written in January 2009 (the script says 2009).
9. [CHECK] JetLite "write off": the 2015 Business Standard report says Jet wrote off its entire equity investment of 1,800 crore in two consecutive years; the script now says "every rupee it put into JetLite" (no figure).
10. The "I" in B10 must be true of whoever records it.

## What changed from v2
Taken from the reviewer's audit (`research/learning-from-failing-scripts/feedback_and_suggestions.txt`, decisions in `INTEGRATION.md` section 5): one question in the hook, with the unpaid dues arising later as a consequence in B9 and B11; "I went through ..." cut; the defence-airfield anecdote cut and B1's BUT rebuilt on the cost of a world-class airline (meal, lounge, crew) and a premium that only lasts while someone pays it; B2 is now the market shift and the two-option dilemma; the food truck, the proverb and the per-seat maths moved to B3, where JetLite's machine-level facts make them the payoff (4.30 to 2.90 rupees a seat-kilometre, SpiceJet still 40 paise below, about half the ground staff at small airports, one person selling the ticket, checking the bag, working the gate and wheeling the stepladder); the restaurant extended in B4 (it can send a waiter home; it can't shrink its dining room or cancel its lease; more than eight in ten planes leased) instead of broken; hedges removed; "free meals stopped" cut; B11 and B12 merged into "Seven years in line" (the 1,656 days and the 52, 203 and 275 crore figures cut); the close trimmed to four hammers, the proverb, two questions and the boarding pass; sources moved to the front of the sentence; one figure per sentence; short hammers after long set-ups. Measured: aftermath 30 percent of the words (was about 33), no mid-sentence attribution (was 2), no hedge (was 5), longest run of medium sentences 5 (was 8), hammer share 40 percent (was 26).

## Viewer trace
(Read-aloud pass, S9, as a first-time viewer with only the spoken text. My own reading, not viewer data.)

| Beat | What I expect next | What is open | Interest 1-5 | Where I would stop or get lost |
|---|---|---|---|---|
| B0 | how an airline dies in a boom | one question; the pilot's house is a held promise | 4 | none; the question lands after the oil guess is killed |
| B1 | how he built it | what the premium was worth | 3 | the 2009 vice-president line comes before 2003 Air Deccan; the restaurant picture is clear |
| B2 | how Jet answered a cheap seat | whether a budget airline inside Jet could work | 4 | "two honest options" is the author's framing; the last-link-in-a-chain picture is new but short |
| B3 | what went wrong with the second airline | what the board would cut | 3 | the longest beat (1:56); the 4.30 to 2.90 sentence is the one place I would re-listen |
| B4 | what the layoffs did | what Goyal would sell | 5 | none; the midnight apology is the strongest scene |
| B5 | whether Etihad's money fixed it | why cheap oil is not a cure | 3 | "landing rights" then "slot" in the next beat is a small jump |
| B6 | the test of the same storm | who would rescue it | 4 | the two billion-dollar figures sit close; "cushion and bill" carries them |
| B7 | what Goyal does with control | whether the lenders can save it | 4 | the paragraph with the case for and against him is dense |
| B8 | the end | whether the banks were wrong | 4 | the arithmetic paragraph is the longest block; its last question is the hinge |
| B9 | the people | where the money went | 5 | none; "Leases don't negotiate. Fuel doesn't. Airport fees don't. Pay did." is the clearest line of the middle |
| B10 | the fraud case | what happens to the company | 3 | the ED line and "no court has found it proved" are dense but short |
| B11 | what the plan paid, and who gets paid | whether the workers will be paid | 4 | "haircut" and "liquidation" are glossed; two court rulings in four sentences at the end |
| B12 | the answer | none | 4 | the close is five short blocks; the last sentence (the boarding pass) is the one forced image |

(Interest ratings are my own reading, not viewer data. Nothing here is a substitute for the reader pass.)
