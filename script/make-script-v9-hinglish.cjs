// Assembles SCRIPT-v9-hinglish.md from script-v9-hinglish.front.md + script-v9-hinglish.body.md + section 4 + the ledger sections of SCRIPT-v8.md (same facts). Run: node make-script-v9-hinglish.cjs, then check.js --lang hi --fix to retime the headings.
const fs = require('fs');
const D = __dirname + '/';
const front = fs.readFileSync(D + 'script-v9-hinglish.front.md', 'utf8');
const body = fs.readFileSync(D + 'script-v9-hinglish.body.md', 'utf8').replace(/\s+$/, '') + '\n\n';
const v8 = fs.readFileSync(D + 'SCRIPT-v8.md', 'utf8').replace(/\r\n/g, '\n');
const i5 = v8.indexOf('## 5. Fact ledger');
if (i5 < 0) throw new Error('no section 5 in v8');
let ledger = v8.slice(i5);
const sec4 = `## 4. What changed, and why

Yeh script SCRIPT-v8.md ka anuvaad ya transliteration nahi hai. Facts, beats ka kram aur kuch chuni hui details (Goyal ka party, Gopinath ka retired aadmi, 460 aur 1,200 rupaye) wahi hain, kyunki woh ek hi verified ledger se aati hain; sentences, hook ka scene, tone, images aur design decisions naye likhe gaye (neeche). English v8 ko chhua nahi gaya.

**The hook (naya).** Hook ek hypothetical aap se shuru hota hai ("Jet Airways se pehle agar aapko Delhi se Mumbai jaana hota") jahaan aap hi vector ho aur obstacle ek majboori hai ("aapko sarkari Indian Airlines mein hi baithna padta"). Opposing vector ka motive pehle aata hai ("kanoon ne baaki har airline ko rok rakha tha. Isliye Indian Airlines ko aapko rokne ki koshish karni hi nahi padti thi"), phir wahi jo aapko mehsoos hota ("Flight late hoti, cancel hoti, ya staff rude nikalta, tab bhi aapke paas koi doosra raasta nahi hota"). "Service kharab thi" jaisa koi nateeja nahi bola gaya. Goyal ko pehle yakeen, phir kami, phir shuruaat. "Laadli" shabd ki kamaai: "Jet flyers ki laadli ban gayi" (reaction), phir 2012 ka figure; sawaal use aur "sabse badi" aur "boom" ke saath rakhta hai.

**Hinglish ke apne faisle.** (1) Seedhe shabd: "keemat", "premium", "kharche", "ghaata", "toofan", "line" jaise shabd jo log bolte hain; "bill ka bojh" ya "cheap koi price nahi" jaisa koi muhaavra nahi. (2) Governing picture ka doosra dhruv pehle introduce hota hai (B2: "five-star restaurant ke saamne sadak par ek dhaba khul jaaye"), tab B3 mein "us dhaba ko restaurant ki kitchen ke andar bitha diya gaya ho" aata hai; English v8 mein food truck pehli baar B3 mein aaya tha (setup audit ki ek kami). (3) Har loop ek high par khatam hota hai jahaan rival ya shock aata hai (B1: shares oversubscribed; B5: record munafa). (4) Kisi bhi person ko action se pehle sapna aur wajah (Gopinath: har sau mein ek udta tha, ninyaanbe ko udaane ke liye daam neeche). (5) Narrator gender-neutral; direct quotes English mein.

**Lint aur Hinglish.** Round 10 se 16 ke pattern checks (instability, commit, action, motive, compulsion, win ...) English shabdon par bane the; lang-hi.json mein unke Hinglish ke word lists nahi the, isliye pehle draft par 17 rules fail hue (jaise "no instability word"). Maine is script ke saath un lists ko (conflict aur ear overlay) likha; kisi threshold ko nahi chhua. Matlab: lint ab check karta hai ki structure Hinglish shabdon mein sunai deta hai, par yeh nahi ki natural lagta hai, aur lists isi script par calibrate hui hain (independent nahi). Setup audit ke chhe sawaal haath se bhi chalaye gaye (HANDOFF-v9-hinglish.md).

`;
// the ledger's own claims quote the English phrasing; say so once at its top
ledger = ledger.replace('## 5. Fact ledger\n', '## 5. Fact ledger\n\n*Yeh ledger SCRIPT-v8.md se liya gaya hai kyunki facts wahi hain; "spoken as ..." wali rows English wording quote karti hain, Hinglish wording ke liye section 3 dekhiye. Naye Hinglish-only sentences ki rows neeche "Hinglish additions" mein hain.*\n');
const add = `
### Hinglish additions (naye sentences, wahi facts)

| Claim | Status | Source |
|---|---|---|
| "Jet Airways se pehle agar aapko Delhi se Mumbai jaana hota": ek hypothetical, kisi tareekh ka claim nahi; monopoly 1953 se 1992 tak (lagbhag chaalis saal, derived) | illustration | BS 1997-08-05; FlightGlobal 1997-06-18 |
| "Jaise five-star restaurant ke saamne sadak par ek dhaba khul jaaye": governing picture ka doosra dhruv, no-frills ke liye | illustration | koi fact claim nahi |
| "Jet ko aapko le jaane mein IndiGo se zyada kharch aata tha": 2017 ke fuel-ke-bina aankdon se (Rs 3.1 against 2.04 prati seat-km) | [V], derived | Outlook Business; Bloomberg via BS 2018-08-10 |
| "Tel sabse aasaan jawab hai. Usne IndiGo aur Jet, dono ko maara." | [V] | Bloomberg via BS 2018-08-10; PTI 2018-10-24 |
| "India ki laadli": hook mein "dil se apnaya" aur 2012 ke 28 percent se kamaya hua descriptor; koi rating ya survey nahi | analysis | BS 2019-04-20 |
| "Aakhri saal mein das mein se aath se zyada jahaaz kiraye ke the": 86 percent (99 of 115, January 2019) | [V], derived | ch-aviation 2019-01-17 |

`;
// put the additions before section 6
const i6 = ledger.indexOf('## 6. Claims from the YouTube videos');
ledger = ledger.slice(0, i6) + add + ledger.slice(i6);
// retitle the "Illustrations" heading is untouched; v8's "the user wrote major" notes stay (they are accurate)
fs.writeFileSync(D + 'SCRIPT-v9-hinglish.md', front + body + sec4 + ledger);
console.log('wrote SCRIPT-v9-hinglish.md', (front + body + sec4 + ledger).length);
