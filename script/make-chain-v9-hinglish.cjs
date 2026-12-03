// Builds chain-v9-hinglish.json for the native Hinglish Jet Airways script (round 16 on top of 15, 14, 13, 11 and 10). Run: node make-chain-v9-hinglish.cjs
// NOT a translation of make-chain-v8.cjs: every quote is a literal piece of SCRIPT-v9-hinglish.md (lint.js checks that), written for the ear in Hinglish.
// The design notes that are only counted or shown (understand, change, link_why, serves_why, why_not) stay in English; the quotes are Hinglish.
const fs = require('fs');
const path = require('path');
const c = JSON.parse(fs.readFileSync(path.join(__dirname, 'chain-v8.base.json'), 'utf8'));

c.version = 'v9-hinglish';
c.title = 'Jet Airways ka Patan';
c._lang_note = 'Hinglish (Roman script). Quotes are Hinglish substrings of SCRIPT-v9-hinglish.md; design notes (understand, change, link_why, serves_why, why_not) are English. The round 16 pattern checks in lint-conflict.js read English words, so they are silent on this text; see HANDOFF-v9-hinglish.md.';
c.round11 = true;
c.round16 = true;
c.round15 = true;
c.round14 = true;
c.round13 = true; /* patched-r2 */ /* patched-r3 */ /* patched-r4 */ /* patched-r5 */
delete c.round12;
delete c.figure_bases;

const Q_PROVERB = 'Daam budget ke aur kharche luxury ke: yeh nahi chal sakta';
const Q_QUESTION = 'To sawaal yeh hai: India ki laadli, sabse badi private airline, boom ke beech dam kaise tod gayi';
const Q_ETIHAD = 'Sabse pehle Goyal ne Abu Dhabi ki Etihad Airways ko London ke Heathrow airport ke teen jode landing rights bech diye';
const Q_PARELKAR = 'Nuksaan ka bojh uthane walon mein Geetanjalee Parelkar bhi thin, ek pilot jo Jet ke liye long-haul jahaaz udaati thin';
const Q_20000_HOOK = '20,000 se zyada logon ki naukri achanak daav par thi';
const Q_20000_B8 = '20,000 se zyada logon ki naukri achanak daav par lag gayi';

c.cdl = {
  packaging_question: 'Boom ke beech ek airline kaise giri?',
  question: 'India ki laadli, sabse badi private airline, boom ke beech dam kaise tod gayi?',
  viewer_prior: 'Tel, sasti rivals ya woh founder jisne paisa kha liya, inhi ne giraya.',
  question_quote: Q_QUESTION,
  first_payoff_quote: 'Dhyan us flyer par tha jise Indian Airlines ne kabhi gina nahi: garam khaana, thanda towel, gate se pehle lounge',
  withheld: [],
  closed_in: 'B12',
  candidates: [
    { question: 'Boom ke beech ek airline kaise giri? Ek paradox, ek sawaal, ek aasaan jawab ko maarna, loops ki ek zanjeer.', scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 1, shape_hintable: 1, unspoiled: 1, deliverable: 1, scalable: 1 }, chosen: true },
    { question: 'Naresh Goyal ne kya mana kiya, aur uski keemat kya thi? (ek character kahani)', scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 0, shape_hintable: 0, unspoiled: 1, deliverable: 0, scalable: 1 } },
    { question: 'Jab jahaaz ruk gaye, to logon ka kya hua? (aftermath ki kahani)', scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 1, shape_hintable: 0, unspoiled: 1, deliverable: 1, scalable: 0 } },
  ],
};

c.ladder = [
  { rung: 1, promise: 'Ek sasti seat ne premium airline ko kaise haraya', payoff_beat: 'B3', payoff_quote: Q_PROVERB },
  { rung: 2, promise: 'Un 20,000 logon ka kya hua', seed_quote: Q_20000_HOOK, payoff_beat: 'B9', payoff_quote: 'put up my house in Mumbai for sale' },
  { rung: 3, promise: 'Do sawaal jo tab poochne hain jab koi company kahe ki woh sasti rival ki barabari kar rahi hai', payoff_beat: 'B12', payoff_quote: 'do cheezein poochiye' },
];
c.bonuses = [{ what: "June 2026 ka workers ki retirement dues par faisla", beat: 'B11', quote: 'June 2026 mein ek appeals tribunal ne faisla diya' }];
c.peak_reveal = { beat: 'B11', quote: '95 percent ka haircut' };

c.hero_numbers = [
  { id: 'N1', beat: 'B2', value: '1,200 rupaye', stake_quote: 'Fares gire, lekin kharche nahi gire', comparator_quote: 'IndiGo ek seat ko ek kilometre udane mein lagbhag do rupaye kharch karti thi', landing_quote: 'Jet ko aapko le jaane mein IndiGo se zyada kharch aata tha' },
  { id: 'N2', beat: 'B4', value: '1,032 crore', stake_quote: 'Par Jet ke kharche kahin nahi gaye the', comparator_quote: 'IndiGo ne, jo shuru se hi sasti banne ke liye bani thi, 82 crore ka munafa kiya', landing_quote: 'restaurant ko socho' },
  { id: 'N3', beat: 'B5', value: '1,212 crore', stake_quote: 'Tabhi tel ke daam gir gaye', comparator_quote: 'Goyal ki airline ne itna kabhi nahi kamaya tha', landing_quote: 'Goyal ki airline ne itna kabhi nahi kamaya tha' },
  { id: 'N4', beat: 'B8', value: '400 crore', stake_quote: 'Use udate rakhna samajhdaari thi', comparator_quote: 'To emergency paise se lagbhag paanch hafte hi chalte', landing_quote: 'Jo airline Goyal ne banayi thi, woh khatam ho gayi' },
  { id: 'N5', beat: 'B10', value: '3,000 crore', stake_quote: 'To ghaata asal mein kitna tha', comparator_quote: 'Yeh aarop ki rakam ka paanch guna se zyada hai', landing_quote: 'Socho ek restaurant jiska har waiter har table par ghaate mein kaam karta ho' },
  { id: 'N6', beat: 'B11', value: '95 percent', stake_quote: 'Lekin zara aap yojana padhiye', comparator_quote: 'Lenders ko lagbhag paanch paise prati rupaye milte', landing_quote: 'yaani woh hissa jo lender likhkar hata deta hai aur kabhi wapas nahi dekhta' },
];

c.humans = [
  { id: 'H1', name: 'Naresh Goyal', role: 'protagonist', aliases: ['Naresh', 'Goyal'], tags: ['Naresh Goyal ne poori zindagi badi airlines ke ticket bechne mein guzari thi', 'Goyal aur unki patni Anita'], want_quote: 'woh world-class airline chahte the', detail_quote: 'Goyal ne mez par mukka maara', stake_quote: 'board se hat gaye' },
  { id: 'H3', name: 'Gopinath', role: 'counterpart', aliases: [], tags: ['Gopinath, ek retired Army captain'], want_quote: 'ka ek hi sapna tha: aam Indians ko bhi jahaaz mein bithana', detail_quote: 'Bangalore ke kisi retired aadmi ko mile', stake_quote: 'Air Deccan ne har flight par kuch seats ek-ek rupaye mein dene ka elaan kiya' },
  { id: 'H2', name: 'Geetanjalee Parelkar', role: 'witness', aliases: ['Geetanjalee', 'Parelkar'], tags: ['ek pilot jo Jet ke liye long-haul jahaaz udaati thin', 'pilot Geetanjalee Parelkar'], want_quote: 'unki saari savings khatam ho chuki hain', detail_quote: 'ek pilot jo Jet ke liye long-haul jahaaz udaati thin', stake_quote: 'put up my house in Mumbai for sale', cost_quote: 'unki saari savings khatam ho chuki hain' },
];

c.audience = { known_terms: ['crore', 'lakh', 'Supreme Court', 'IndiGo', 'SpiceJet', 'Boeing', 'Reuters', 'Bloomberg', 'State Bank', 'Mumbai', 'Business Standard', 'PTI', 'Tata', 'Etihad', 'Citigroup', 'Kingfisher', 'Delhi'], note: 'never glossed (K7)' };

c.not_cast = ['Jet Airways', 'Jet', 'JetLite', 'Business Standard', 'Reuters', 'Bloomberg', 'PTI', 'Airways', 'Etihad Airways', 'Etihad', 'Tata Group', 'Tata', 'Air Sahara', 'Air Deccan', 'Sahara', 'Kingfisher', 'Citigroup', 'Heathrow', 'Supreme Court', 'IndiGo', 'SpiceJet', 'Indian Airlines', 'Enforcement Directorate', 'Canara Bank', 'State Bank', 'Reserve Bank', 'Jalan-Kalrock', 'Abu Dhabi', 'London', 'Delhi', 'Mumbai', 'Bangalore', 'Odisha', 'India', 'Indian', 'Indians', 'Diwali', 'Hook', 'Maharaja Infallibility Syndrome', 'Anita', 'Army', 'Lekin', 'Par', 'To', 'Yeh', 'Woh', 'Aur', 'Phir', 'Isliye', 'Maan', 'Aapko', 'Flight', 'Flyers', 'Unka', 'Unhe', 'Unhone', 'Bas', 'Sabse', 'Sabko', 'Aise', 'Ek', 'Uske', 'Jaise', 'Socho', 'Restaurant', 'Fares', 'Jab', 'Kharche', 'Kagaz', 'Kingfisher', 'Citigroup', 'Wahi', 'Chhote', 'Maan lo', 'Isi', 'Delhi se Mumbai', 'Tel', 'Tabhi', 'Control', 'Unke', 'Cash', 'Wahan', 'Kaman', 'Kya', 'Itna', 'Nuksaan', 'Jinka', 'Jin', 'Tankhwah', 'Lease', 'Kai', 'Is', 'Agli', 'Jo', 'Yojana', 'Khareedar', 'Gopinath', 'Goyal', 'We', 'You', 'Our', 'I', 'That', 'Hindi', 'Etihad ko', 'Banks', 'Lenders', 'Use', 'Yaani', 'Itihaas', 'Heathrow slot', 'Air', 'Jalan', 'Kalrock', 'Seedhi', 'Steve', 'Forte', 'Chitthiyan', 'Company', 'Senior', 'Premium', 'Ho', 'Lessor', 'Yahi', 'Ek airline', 'March', 'January', 'November', 'August', 'April', 'October', 'February', 'September', 'June', 'May', 'July', 'December', 'Nidhi', 'Chaphekar', 'Geetanjalee', 'Parelkar'];

c.one_off_names = [
  { name: 'Naresh Goyal', why: 'protagonist ka poora naam, ek baar jab woh aata hai; baad ke mentions sirf Goyal' },
  { name: 'Gopinath', why: 'us airline ka founder jisne ek rupaye ki seat bechi: rival jo rise ke top par aata hai aur daam tay karta hai (hinge par dream aur reason ke saath introduce, tab kuch karta hai)' },
  { name: 'Nidhi Chaphekar', why: 'ek cabin manager jo bataati hai ki staff ne bill bharne ke liye kya becha: pilot ke saath doosri witness' },
  { name: 'Steve Forte', why: 'purane chief executive jo founder ke khilaaf case apne shabdon mein dete hain' },
  { name: 'Anita', why: 'founder ki patni jo unke saath hati; ek baar naam, un do mein se ek ki tarah jo board se gaye' },
];

c.concepts = [];

c.counted_sets = [
  { claim_quote: 'do cheezein poochiye', kind: 'forward', items: ['daam gire toh uska kaun sa kharcha gira', 'aur jab nahi girta, toh kaun chukata hai'] },
];

c.viewer_stakes = [
  { beat: 'B0', kind: 'mirror', quote: '2018 tak aap kisi bhi airport par boom dekh sakte the' },
  { beat: 'B7', kind: 'you-do-this-too', quote: 'aur shayad aap bhi le lete' },
  { beat: 'B11', kind: 'you-do-this-too', quote: 'agar aap Jet ki payroll par the, toh aap us line mein the' },
  { beat: 'B12', kind: 'learning', quote: 'Agli baar koi company bole ki woh sasti rival ki barabari kar rahi hai, toh aap do cheezein poochiye' },
];

c.persona = {
  stance: 'earnest about facts and people, aloof about verdicts and heroes',
  earnest: [
    { beat: 'B1', quote: 'Woh muskurate hue andar aaye' },
    { beat: 'B9', quote: 'Aise pilot ke liye koi bhi kahega ki kuch hi hafton mein doosra cockpit mil jaayega' },
    { beat: 'B10', quote: 'jo maine padha, usme unka apna jawab nahi tha' },
    { beat: 'B12', quote: 'unhone saalon intezaar kiya' },
  ],
  aloof: [
    { beat: 'B1', quote: 'Aise aadmi ke peeche kaun nahi khada hota' },
    { beat: 'B7', quote: 'Unke paksh mein baat sachi hai' },
    { beat: 'B8', quote: 'Kya banks ka mana karna galat tha' },
  ],
  sides: [
    { subject: "founder ke inkaar", beat: 'B7', for_quote: 'Unke paksh mein baat sachi hai: Jet unki zindagi ka kaam tha', against_quote: 'Unke khilaaf baat Steve Forte se aati hai' },
    { subject: 'lenders', beat: 'B8', for_quote: 'isse banks ke paas Jet ka loan restructure karne aur vaade ka rescue paisa dene ki gunjaish nahi bachi', against_quote: 'State Bank ne Jet ko bataya ki woh 400 crore rupaye ke emergency funds ki maang par vichar nahi kar sakti' },
  ],
};

c.figures = [
  { id: 'F1', kind: 'governing', beat: 'B1', source: 'ek five-star restaurant aur uske saamne ek dhaba', target: 'ek full-service airline aur low-cost carriers', quote: 'Ek five-star restaurant socho, jiske waiter mehenge hain', maps: 'service ke fixed kharche aur ek rival jo bahut kam leta hai', touches: [{ beat: 'B2', quote: 'sadak par ek dhaba khul jaaye' }, { beat: 'B3', quote: 'Socho us dhaba ko restaurant ki kitchen ke andar bitha diya gaya ho' }, { beat: 'B4', quote: 'Aap ek raat ke liye waiter ko ghar bhej sakte hain' }, { beat: 'B10', quote: 'Socho ek restaurant jiska har waiter har table par ghaate mein kaam karta ho' }], stretches: { beat: 'B4', quote: 'par dining hall chhota nahi kar sakte, na lease cancel kar sakte hain' } },
  { id: 'F2', kind: 'gloss', term: 'slot', beat: 'B5', source: 'ek tay samay par utarne ki ijaazat', quote: 'Heathrow slot ka matlab hai duniya ke sabse vyast runways mein se ek par, ek tay samay par utarne ki ijaazat' },
  { id: 'F3', kind: 'parable', beat: 'B5', source: 'ek parivaar jo ek mahine ki bijli ke liye sona bech de', quote: 'Socho ek parivaar jo bijli ka bill bharne ke liye apna sona bech de', end_quote: 'aur sona ja chuka' },
  { id: 'F4', kind: 'gloss', term: 'haircut', beat: 'B11', source: 'ek write-off', quote: 'yaani woh hissa jo lender likhkar hata deta hai aur kabhi wapas nahi dekhta' },
  { id: 'F6', kind: 'gloss', term: 'lessor', beat: 'B4', source: 'jahaazon ka maalik', quote: 'Lessor, yaani jahaaz ka maalik, ko kiraya chahiye chahe jahaaz udta ho ya nahi' },
];

c.jargon = [
  { term: 'haircut', gloss_quote: 'yaani woh hissa jo lender likhkar hata deta hai aur kabhi wapas nahi dekhta' },
  { term: 'slot', gloss_quote: 'Heathrow slot ka matlab hai duniya ke sabse vyast runways mein se ek par, ek tay samay par utarne ki ijaazat' },
  { term: 'lessor', gloss_quote: 'Lessor, yaani jahaaz ka maalik, ko kiraya chahiye chahe jahaaz udta ho ya nahi' },
  { term: 'liquidate', gloss_quote: 'yaani uski saari sampatti bechkar karz chukana' },
];

c.pulls = [
  { id: 'P1', type: 'motif', beat: 'B0', signal_quote: 'garam khaana, thanda towel, gate se pehle lounge', touches: [{ beat: 'B1', quote: 'garam khaana, lounge aur bada crew lagta tha' }, { beat: 'B2', quote: 'Indians garam khaane aur thande towel ke liye ek rupaye prati kilometre bhi extra nahi denge' }], resolve: { beat: 'B12', quote: 'Jet ne apna garam khaana aur thanda towel rakha' } },
  { id: 'P2', type: 'jeopardy', beat: 'B0', signal_quote: Q_20000_HOOK, touches: [{ beat: 'B8', quote: Q_20000_B8 }, { beat: 'B9', quote: 'put up my house in Mumbai for sale' }, { beat: 'B11', quote: 'Geetanjalee Parelkar jaise log' }], resolve: { beat: 'B12', quote: 'jaise pilot Geetanjalee Parelkar, unhone saalon intezaar kiya' } },
  { id: 'P3', type: 'prediction', beat: 'B0', signal_quote: 'Log sabse pehle tel ko doshi thehrate hain', touches: [{ beat: 'B5', quote: 'Tabhi tel ke daam gir gaye' }, { beat: 'B6', quote: 'Tel sabse aasaan jawab hai' }], resolve: { beat: 'B6', quote: 'Ek hi toofan, do airlines' } },
  { id: 'P4', type: 'pattern', beat: 'B2', signal_quote: 'Fares barabar karna sabse seedha kadam tha', touches: [{ beat: 'B4', quote: 'Kharche zyada hon toh staff kam karna aam ilaaj hai' }, { beat: 'B6', quote: 'Tel sabse aasaan jawab hai' }, { beat: 'B8', quote: 'Use udate rakhna samajhdaari thi' }], resolve: { beat: 'B12', quote: 'Fares gire. Kharche nahi gire' } },
  { id: 'P5', type: 'clock', beat: 'B7', signal_quote: 'fleet ke paas udne ke liye sirf teen hafte se thode zyada bache the', touches: [{ beat: 'B8', quote: 'December ke 123 jahaazon se ghatkar April ke beech tak paanch reh gaya' }, { beat: 'B8', quote: 'Lekin 16 April ko State Bank' }], resolve: { beat: 'B8', quote: '17 April ki raat aakhri jahaaz utra' } },
];

c.loops = [
  { id: 'L0', kind: 'spine', question: 'India ki laadli, sabse badi private airline, boom ke beech dam kaise tod gayi?', opened_in: 'B0', open_quote: Q_QUESTION, closed_in: 'B12', close_quote: Q_PROVERB },
  { id: 'L1', kind: 'beat', question: 'Premium kis par tika tha?', opened_in: 'B0', open_quote: Q_QUESTION, closed_in: 'B1', close_quote: 'Yaani Jet ke paas ek hi tarah ka customer tha: woh passenger jo extra dene ko taiyaar ho' },
  { id: 'L3', kind: 'beat', question: 'Kya log premium dete rahenge?', opened_in: 'B1', open_quote: 'Par premium tabhi tak chalta hai jab tak kaafi log use dene ko taiyaar hon', closed_in: 'B2', close_quote: 'Indians garam khaane aur thande towel ke liye ek rupaye prati kilometre bhi extra nahi denge' },
  { id: 'L4', kind: 'beat', question: 'Kya Jet ki chhat ke neeche budget airline budget ki tarah chalegi?', opened_in: 'B2', open_quote: 'par kya JetLite sach mein budget ki tarah chalegi', closed_in: 'B3', close_quote: Q_PROVERB },
  { id: 'L5', kind: 'beat', question: 'Jet ko staff kam karne dega kaun?', opened_in: 'B3', open_quote: 'lekin chitthiyan Diwali se theek pehle bheji ja rahi thi', closed_in: 'B4', close_quote: 'You can all come back to work from tomorrow' },
  { id: 'L6', kind: 'beat', question: 'Goyal kya bechenge?', opened_in: 'B4', open_quote: 'Goyal ke paas abhi bechne ko cheezein baaki thin', closed_in: 'B5', close_quote: 'Goyal ke paas ab bhi 51 percent tha' },
  { id: 'L7', kind: 'beat', question: 'Kya sasta fuel sab theek kar dega?', opened_in: 'B5', open_quote: 'Jet ne March 2016 ke saal mein 1,212 crore rupaye ka munafa kiya', closed_in: 'B6', close_quote: 'August 2018 tak tel dobara chadh gaya tha' },
  { id: 'L8', kind: 'beat', question: 'Tata ko kya chahiye tha?', opened_in: 'B6', open_quote: 'aur Goyal ne yeh kabhi nahi chhoda tha', closed_in: 'B7', close_quote: 'Par Goyal ne Tata ko control dene se mana kar diya' },
  { id: 'L9', kind: 'beat', question: 'Lenders ke control sambhalne par kya hua?', opened_in: 'B7', open_quote: 'fleet ke paas udne ke liye sirf teen hafte se thode zyada bache the', closed_in: 'B8', close_quote: '17 April ki raat aakhri jahaaz utra' },
  { id: 'L10', kind: 'beat', question: 'Kis kis ki naukri daav par thi?', opened_in: 'B8', open_quote: 'Aur nuksaan ka bojh kisne uthaya', closed_in: 'B9', close_quote: 'put up my house in Mumbai for sale' },
  { id: 'L11', kind: 'beat', question: 'Paisa kahan gaya?', opened_in: 'B9', open_quote: 'Paisa kahan gaya', closed_in: 'B10', close_quote: 'Yeh aarop ki rakam ka paanch guna se zyada hai' },
  { id: 'L12', kind: 'beat', question: 'Airline ke baad company ka kya hua?', opened_in: 'B10', open_quote: 'par company nahi', closed_in: 'B11', close_quote: 'Jo cheez log suspects ki list mein kabhi nahi daalte, woh hai waqt' },
  { id: 'L13', kind: 'beat', question: 'Aur intezaar?', opened_in: 'B11', open_quote: 'yeh sawaal aakhri flight ke itne saal baad bhi khula hai', closed_in: 'B12', close_quote: 'unhone saalon intezaar kiya' },
];

const B = (id, o) => Object.assign({ id }, o);
c.beats = [
  B('B0', { title: 'Hook', arc: ['hook'], compel: 'boom ke beech India ki laadli airline kaise giri?', compel_quote: Q_QUESTION, compel_kind: 'question', link_to_next: 'THEREFORE', link_why: 'to see how it died in a boom we start with what Jet sold and who paid for it', next_opens_with: 'Ek purane colleague ke mutabik' }),
  B('B1', { title: 'Premium ki keemat', arc: ['origin', 'rise'], understand: 'Jet sold a premium flight, and a premium costs money on every seat.', care: 'a founder who wanted to build a world-class airline in India', care_type: 'person', care_quote: 'Ek purane colleague ke mutabik, Goyal ki airline ki pehli udaan par', change: 'a promise of service -> a premium that only works while people pay it', compel: 'Lekin ek doosri airline, bilkul alag tarah ke passenger ke liye, tezi se badh rahi thi', compel_quote: 'Lekin ek doosri airline, bilkul alag tarah ke passenger ke liye, tezi se badh rahi thi', compel_kind: 'reversal', link_to_next: 'BUT', link_why: 'the premium was working and investors cheered; a rival then built an airline for the people Jet never carried', plant_quote: 'Yaani Jet ke paas ek hi tarah ka customer tha: woh passenger jo extra dene ko taiyaar ho', break_quote: 'Lekin ek doosri airline, bilkul alag tarah ke passenger ke liye, tezi se badh rahi thi', next_opens_with: 'Jab Gopinath ki Air Deccan ne udna shuru kiya' }),
  B('B2', { title: 'Ek seat', arc: ['turn'], understand: 'Matching budget fares did not help because the cost of a seat stayed higher.', care: 'a retired passenger and a one-rupee seat', care_type: 'person', care_quote: 'Gopinath ne kaha: yeh seat Bangalore ke kisi retired aadmi ko mile', change: 'cut fares and survive -> cut fares and lose money on every seat', compel: 'par kya JetLite sach mein budget ki tarah chalegi', compel_quote: 'par kya JetLite sach mein budget ki tarah chalegi', compel_kind: 'question', link_to_next: 'THEREFORE', link_why: 'cutting fares was not enough, so Goyal tried to own a cheap airline as well', next_opens_with: 'JetLite ke saath Goyal ne Air Sahara ka poora fleet le liya' }),
  B('B3', { title: 'Dono ek saath', headline_quote: 'JetLite ke saath Goyal ne Air Sahara ka poora fleet le liya', arc: ['peak'], understand: 'Buying a cheap airline put a dhaba inside the restaurant.', care: 'a bargain that came with a warning', care_type: 'person', care_quote: 'JetLite ke saath Goyal ne Air Sahara ka poora fleet le liya', change: 'a bargain -> a second cost base', compel: 'lekin chitthiyan Diwali se theek pehle bheji ja rahi thi', compel_quote: 'lekin chitthiyan Diwali se theek pehle bheji ja rahi thi', compel_kind: 'stake', link_to_next: 'THEREFORE', link_why: 'losses were mounting, so the board turned to the one lever left, the staff', next_opens_with: 'Jet ne pehli chitthiyan' }),
  B('B4', { title: 'Do din', arc: ['response'], understand: "An airline can't send its planes home, so a layoff did not lower its costs.", care: 'cabin crew sacked and taken back in two days', care_type: 'person', care_quote: 'Jet ne pehli chitthiyan sainkdon logon ko bhejin, zyadatar cabin crew ko', change: 'cut staff and save -> cut staff and reverse it', compel: 'Goyal ke paas abhi bechne ko cheezein baaki thin', compel_quote: 'Goyal ke paas abhi bechne ko cheezein baaki thin', compel_kind: 'stake', link_to_next: 'THEREFORE', link_why: 'with costs fixed and cash running out, the only thing left was to sell assets', next_opens_with: 'Sabse pehle Goyal ne Abu Dhabi ki Etihad Airways' }),
  B('B5', { title: 'Gehne', arc: ['response'], understand: "Etihad's cash bought time and not a lower cost per seat.", care: 'a founder who sold the landing rights and kept the controls', care_type: 'person', care_quote: 'Sabse pehle Goyal ne Abu Dhabi ki Etihad Airways', change: 'a rescue -> a sale of assets that left the cost of a seat the same', compel: 'Goyal ki airline ne itna kabhi nahi kamaya tha', compel_quote: 'Goyal ki airline ne itna kabhi nahi kamaya tha', compel_kind: 'feeling', link_to_next: 'BUT', link_why: 'a record profit looked like the cure; the oil that made it climbed again', plant_quote: 'Jet ne March 2016 ke saal mein 1,212 crore rupaye ka munafa kiya', break_quote: 'August 2018 tak tel dobara chadh gaya tha', next_opens_with: 'Lekin August 2018 tak tel dobara chadh gaya tha' }),
  B('B6', { title: 'Ek hi toofan', arc: ['turn'], understand: 'The same oil shock hit both airlines; the one with the cash survived.', care: 'a founder who said he felt guilty, and two airlines in one storm', care_type: 'person', care_quote: 'Jet ki shareholder meeting mein Goyal khade hue aur bole', change: 'oil as the cause -> oil as the test of the cash', compel: 'aur Goyal ne yeh kabhi nahi chhoda tha', compel_quote: 'aur Goyal ne yeh kabhi nahi chhoda tha', compel_kind: 'promise', link_to_next: 'THEREFORE', link_why: 'with losses mounting, rescuers came with money and a condition', next_opens_with: 'Tab tak Goyal Heathrow ke teen jode slots' }),
  B('B7', { title: 'Steering wheel', arc: ['response', 'blame'], understand: 'Goyal would sell nearly anything except control, and two rescues needed it.', care: 'a founder who would take any money but the kind that cost him control', care_type: 'person', care_quote: 'Tab tak Goyal Heathrow ke teen jode slots', change: 'a founder who refuses help -> a founder who sells everything but the controls', compel: 'aur fleet ke paas udne ke liye sirf teen hafte se thode zyada bache the', compel_quote: 'fleet ke paas udne ke liye sirf teen hafte se thode zyada bache the', compel_kind: 'stake', link_to_next: 'THEREFORE', link_why: 'with no rescue signed and the lenders in charge, a deadline starts', next_opens_with: 'Jet ka fleet December ke 123 jahaazon' }),
  B('B8', { title: 'Paanch hafte', arc: ['fall'], understand: 'The lenders refused 400 crore, which would have bought about five weeks.', care: 'a fleet that shrank and a request for cash', care_type: 'scale', care_quote: 'Jet ka fleet December ke 123 jahaazon se ghatkar April ke beech tak paanch reh gaya', change: 'the banks as villains -> the banks facing arithmetic and a court order', compel: '20,000 se zyada logon ki naukri achanak daav par lag gayi', compel_quote: Q_20000_B8, compel_kind: 'feeling', link_to_next: 'THEREFORE', link_why: 'once the planes stopped, the question was who was left with the cost', next_opens_with: 'Nuksaan ka bojh uthane walon mein Geetanjalee Parelkar' }),
  B('B9', { title: 'Intezaar karne wale', arc: ['people'], understand: 'When other costs cannot be cut, pay is the cost that gives, and the staff paid.', care: 'a pilot who put her house up for sale', care_type: 'person', care_quote: Q_PARELKAR, change: '20,000 jobs as a number -> one pilot who sold her house', compel: 'Paisa kahan gaya', compel_quote: 'Paisa kahan gaya', compel_kind: 'question', link_to_next: 'THEREFORE', link_why: 'the staff were owed pay, so the obvious question was where the money went', next_opens_with: 'State Bank ne woh audit December 2018 mein order kiya tha' }),
  B('B10', { title: 'Gaya hua paisa', arc: ['blame'], understand: 'The fraud case is an allegation and small beside the losses.', care: 'the question everyone asks', care_type: 'viewer', care_quote: 'Jab itni badi company doobti hai', change: 'a fraud story -> an allegation beside five times as many losses', compel: 'Airline chali gayi thi, par company nahi', compel_quote: 'par company nahi', compel_kind: 'stake', link_to_next: 'BUT', link_why: 'the airline was finished, but the company stayed alive in court', plant_quote: 'Zyadatar paisa nuksaan mein gaya', break_quote: 'Airline chali gayi thi, par company nahi', next_opens_with: 'Lekin June 2019 mein ek court ne us company ka zimma liya' }),
  B('B11', { title: 'Saat saal line mein', arc: ['fall', 'people'], understand: 'The company stayed alive on a plan that never flew, and the workers waited in line.', care: 'everyone Jet owed, in a line', care_type: 'scale', care_quote: 'June 2019 mein ek court ne us company ka zimma liya jo airline ke baad bachi thi', change: 'a buyer will fly it -> a plan that never did', compel: 'yeh sawaal aakhri flight ke itne saal baad bhi khula hai', compel_quote: 'yeh sawaal aakhri flight ke itne saal baad bhi khula hai', compel_kind: 'resolution', link_to_next: 'THEREFORE', link_why: 'seven years on, the opening question can be answered', next_opens_with: 'Is sab ka paisa kisne chukaya' }),
  B('B12', { title: 'Close', arc: ['verdict', 'lesson'], understand: 'Daam budget ke aur kharche luxury ke: yeh nahi chal sakta.', care: 'the opening question and the hot meals', care_type: 'viewer', care_quote: 'Is sab ka paisa kisne chukaya', change: 'a paradox -> a proverb and two questions', closes_spine: true }),
];

c.promises = [
  { id: 'PR1', kind: 'title', made: { beat: 'TITLE', quote: 'Jet Airways ka Patan' }, paid: { beat: 'B12', quote: Q_PROVERB }, size: 'equal' },
  { id: 'PR2', kind: 'question', made: { beat: 'B0', quote: Q_QUESTION }, paid: { beat: 'B12', quote: 'Fares gire. Kharche nahi gire' }, size: 'equal' },
  { id: 'PR3', kind: 'tease', made: { beat: 'B0', quote: Q_20000_HOOK }, paid: { beat: 'B9', quote: 'put up my house in Mumbai for sale' }, size: 'equal' },
  { id: 'PR4', kind: 'tease', made: { beat: 'B0', quote: 'Par sirf tel nahi tha' }, paid: { beat: 'B6', quote: 'IndiGo ko 652 crore rupaye ka ghaata hua, listing ke baad uska pehla' }, size: 'equal' },
];
c.rhetorical = [
  { beat: 'B1', quote: 'Aise aadmi ke peeche kaun nahi khada hota?' },
  { beat: 'B8', quote: 'Kya banks ka mana karna galat tha?' },
  { beat: 'B9', quote: 'Paisa kahan gaya?' },
  { beat: 'B10', quote: 'To ghaata asal mein kitna tha?' },
  { beat: 'B12', quote: 'Is sab ka paisa kisne chukaya?' },
];

c.rewards = [
  { id: 'W0a', beat: 'B0', kind: 'answer', quote: 'Dhyan us flyer par tha jise Indian Airlines ne kabhi gina nahi' },
  { id: 'W0', beat: 'B0', kind: 'surprise', quote: 'wahi maar IndiGo par bhi padi, aur woh udti rahi', prior_quote: 'Log sabse pehle tel ko doshi thehrate hain' },
  { id: 'W1a', beat: 'B1', kind: 'feeling', quote: 'Woh muskurate hue andar aaye' },
  { id: 'W1', beat: 'B1', kind: 'insight', quote: 'Yaani Jet ke paas ek hi tarah ka customer tha: woh passenger jo extra dene ko taiyaar ho' },
  { id: 'W1b', beat: 'B1', kind: 'feeling', quote: 'investors ne offer se zyada shares kharid liye' },
  { id: 'W2b', beat: 'B2', kind: 'surprise', quote: 'har sau Indians mein se sirf ek hawai jahaaz mein baithta tha', prior_quote: 'Jab Gopinath ki Air Deccan ne udna shuru kiya' },
  { id: 'W2c', beat: 'B2', kind: 'feeling', quote: 'jo shayad Delhi mein apni beti se milne jaana chahta ho' },
  { id: 'W2a', beat: 'B2', kind: 'answer', quote: 'Fares gire, lekin kharche nahi gire' },
  { id: 'W2', beat: 'B2', kind: 'insight', quote: 'Jet sasti airline ke fares ki nakal kar sakti thi' },
  { id: 'W3a', beat: 'B3', kind: 'surprise', quote: 'Sahara ke jahaaz theek se maintain nahi hue the', prior_quote: 'Kagaz par sauda sahi lagta tha' },
  { id: 'W3b', beat: 'B3', kind: 'answer', quote: 'SpiceJet ab bhi har kilometre par ek seat 40 paise sasti udaa leti thi' },
  { id: 'W3', beat: 'B3', kind: 'insight', quote: Q_PROVERB },
  { id: 'W4a', beat: 'B4', kind: 'feeling', quote: 'I apologise for all the agony you had to go through for two days' },
  { id: 'W4', beat: 'B4', kind: 'surprise', quote: '82 crore ka munafa kiya', prior_quote: 'Kharche zyada hon toh staff kam karna aam ilaaj hai' },
  { id: 'W5a', beat: 'B5', kind: 'answer', quote: 'Control ke bajay Goyal ne slots aur loyalty programme de diye' },
  { id: 'W5', beat: 'B5', kind: 'insight', quote: 'Etihad ke paise ne bank balance theek kiya' },
  { id: 'W6a', beat: 'B6', kind: 'answer', quote: 'IndiGo ko 652 crore rupaye ka ghaata hua, listing ke baad uska pehla' },
  { id: 'W6', beat: 'B6', kind: 'insight', quote: 'Ek toofan jhel sakti thi' },
  { id: 'W7a', beat: 'B7', kind: 'feeling', quote: 'That meeting went horribly wrong' },
  { id: 'W7', beat: 'B7', kind: 'insight', quote: 'Control kabhi nahi becha' },
  { id: 'W7b', beat: 'B7', kind: 'feeling', quote: 'Maharaja Infallibility Syndrome' },
  { id: 'W8b', beat: 'B8', kind: 'answer', quote: 'Jet ka fleet December ke 123 jahaazon se ghatkar April ke beech tak paanch reh gaya' },
  { id: 'W8a', beat: 'B8', kind: 'feeling', quote: 'We will not be able to pay for fuel' },
  { id: 'W8', beat: 'B8', kind: 'answer', quote: 'To emergency paise se lagbhag paanch hafte hi chalte' },
  { id: 'W9a', beat: 'B9', kind: 'feeling', quote: 'I have been forced to put up my house in Mumbai for sale and move to Odisha with my children' },
  { id: 'W9', beat: 'B9', kind: 'insight', quote: 'wahi woh kharcha ban gaye jo ghata' },
  { id: 'W10a', beat: 'B10', kind: 'answer', quote: 'Lagbhag 538 crore rupaye' },
  { id: 'W10', beat: 'B10', kind: 'insight', quote: 'Yeh aarop ki rakam ka paanch guna se zyada hai' },
  { id: 'W11a', beat: 'B11', kind: 'surprise', quote: '95 percent ka haircut', prior_quote: '2021 mein aapka ummeed rakhna samajh mein aata tha' },
  { id: 'W11', beat: 'B11', kind: 'insight', quote: 'Jo cheez log suspects ki list mein kabhi nahi daalte, woh hai waqt' },
  { id: 'W12', beat: 'B12', kind: 'insight', quote: Q_PROVERB },
];

c.story = {
  shape: 'domino',
  override_reason: 'The first true signal row is the suspect list, which the older rule reads as a mystery with a verdict on each suspect. The loop method (references/conflict-loops.md) uses suspects as lazy guesses to kill in the hook or collisions to test inside a loop, not as verdicts at the end, so the spine is the decision chain: each decision made the next one necessary.',
  chosen_because: 'The decision chain is the spine: a second airline, a layoff taken back, assets sold for time, a rescue refused; each made the next one necessary, and each hands the next loop its constraint.',
  alternatives: [
    { shape: 'mystery', why_not: 'a line-up of suspects each given a verdict ended in "partly" five times with no single core' },
    { shape: 'rise-fall', why_not: 'a plain chronology is what the rival videos already do, and it puts the mechanism before the viewer feels the need for it' },
  ],
  signals: {
    suspect_list: { is: true, evidence: 'the rival videos blame IndiGo, fuel, Goyal\'s control, Etihad, the lenders and fraud' },
    single_driver: { is: false, evidence: 'Goyal made some decisive calls (Air Sahara, two refusals) but fares, fuel and the lenders were not his' },
    external_force: { is: true, evidence: 'low-cost carriers: a seat on IndiGo cost about two rupees a kilometre without fuel against about three for Jet' },
    decision_chain: { is: true, evidence: 'Air Sahara, the layoff taken back, the assets sold to Etihad, then two refusals of control; each narrowed the next option' },
  },
  insight: { claim: 'cost gap', status: 'verified', rival_count: 1, rival_total: 7, source: 'rival-gap.md', note: 'see the v8 chain: the cost gap is sourced in Reuters via Business Standard 2019, the 2017 per-seat figures and the JetLite 2008 interview; said by 1 of 7 rival videos' },
  main_arcs: [
    { arc: 'rise', beats: ['B0', 'B1', 'B2', 'B3'], stages: {
      start: { beat: 'B0', quote: '1992 mein private airlines ko ijaazat mili' },
      struggle: { beat: 'B0', quote: 'Naresh Goyal ne poori zindagi badi airlines ke ticket bechne mein guzari thi' },
      break: { beat: 'B0', quote: 'unhone kabhi airline chalayi nahi thi' },
      climb: [{ beat: 'B1', quote: 'garam khaana, lounge aur bada crew lagta tha' }, { beat: 'B3', quote: 'JetLite ke saath Goyal ne Air Sahara ka poora fleet le liya' }],
      height: { beat: 'B3', quote: 'dono airlines milkar India ke lagbhag ek-tihai domestic passengers ko udaati thi' } } },
    { arc: 'turn', beats: ['B1', 'B2', 'B3', 'B4', 'B5', 'B6'], stages: {
      before: { beat: 'B2', quote: 'Gopinath ne kaha: yeh seat Bangalore ke kisi retired aadmi ko mile' },
      arrival: { beat: 'B2', quote: 'SpiceJet aur IndiGo bhi bina extra suvidhaon wali seats ke saath aaye' },
      effect: { beat: 'B4', quote: 'Jet ko 1,032 crore rupaye ka ghaata hua' },
      response: { beat: 'B5', quote: 'Goyal ke paas ab bhi 51 percent tha' } },
      contrast: { before_quote: 'Air Sahara kharidi: 1,450 crore rupaye', after_quote: 'Jet ko 1,032 crore rupaye ka ghaata hua' } },
    { arc: 'response', beats: ['B4', 'B5', 'B7'], stages: {
      option: { beat: 'B4', quote: 'Kharche zyada hon toh staff kam karna aam ilaaj hai' },
      choice: { beat: 'B4', quote: 'board ne yahi vote kiya tha' },
      cost: { beat: 'B4', quote: 'I apologise for all the agony you had to go through for two days' },
      outcome: { beat: 'B5', quote: 'Goyal ke paas ab bhi 51 percent tha' } } },
    { arc: 'fall', beats: ['B8', 'B9', 'B10', 'B11'], stages: {
      crack: { beat: 'B8', quote: 'December ke 123 jahaazon se ghatkar April ke beech tak paanch reh gaya' },
      spiral: [{ beat: 'B8', quote: 'To Jet ne udna band kar diya' }, { beat: 'B11', quote: 'Lekin woh kabhi nahi udi' }],
      floor: { beat: 'B11', quote: 'Jet ko liquidate karne ka order diya' } } },
  ],
};

c.colour = [
  { id: 'C1', beat: 'B4', kind: 'quote', status: 'V', quote: 'premium travel gir raha hai, kyunki companies kharche kaat rahi hain', source: 'Business Standard 2009-01-16, a Jet vice-president (revenue management)', fact: 'January 2009: premium travel in India falling' },
  { id: 'C2', beat: 'B3', kind: 'quote', status: 'V', quote: 'We got a 40% discount to the original price', source: 'Business Standard 2007, Goyal on the record', fact: 'We got a 40% discount' },
  { id: 'C2b', beat: 'B3', kind: 'detail', status: 'V', quote: 'Wahi ek aadmi aapka ticket kaat deta tha, bag check-in karta tha, gate sambhalta tha aur jahaaz ke paas seedhi bhi lagata tha', source: 'Business Standard 2008-02-25, the JetLite chief executive', fact: 'the same people at ticket office, check-in, gate and stepladder' },
  { id: 'C3', beat: 'B4', kind: 'quote', status: 'V', quote: 'I apologise for all the agony you had to go through for two days', source: 'BS/PTI 2008-12-10, Goyal at a midnight press conference', fact: 'I apologise for all the agony you had to go through for two days' },
  { id: 'C4', beat: 'B5', kind: 'detail', status: 'V', quote: 'Goyal ke paas ab bhi 51 percent tha', source: 'Business Standard 2013-04-24 (Etihad checks into Jet with 24% stake)', fact: "Goyal's holding down to 51 percent" },
  { id: 'C6', beat: 'B7', kind: 'scene', status: 'REPORTED', quote: 'Wahan maujood logon ke mutabik, Goyal ne mez par mukka maara', source: 'Reuters via Business Standard, 2019 (attendees, unnamed)', fact: 'C-04' },
  { id: 'C7', beat: 'B8', kind: 'quote', status: 'V', quote: 'We will not be able to pay for fuel', source: 'Jet Airways statement, 17 April 2019 (Airline Ratings)', fact: 'We will not be able to pay for fuel' },
  { id: 'C8', beat: 'B9', kind: 'first_hand', status: 'V', quote: 'I have been forced to put up my house in Mumbai for sale and move to Odisha with my children', source: 'Business Standard 2020-04-17, Parelkar on the record', fact: 'Parelkar and Chaphekar quotes' },
  { id: 'C9', beat: 'B11', kind: 'quote', status: 'V', quote: 'peculiar and alarming', source: 'LiveLaw 2024-11-07 (the Supreme Court order)', fact: 'peculiar and alarming' },
  { id: 'C10', beat: 'B1', kind: 'scene', status: 'REPORTED', quote: 'Ek purane colleague ke mutabik, Goyal ki airline ki pehli udaan par jahaaz ek defence airfield par utar gaya', source: 'Business Standard 2019-04-20 (a former colleague, Malhotra)', fact: 'C-01' },
  { id: 'C11', beat: 'B1', kind: 'quote', status: 'REPORTED', quote: 'Ek purane employee ke mutabik, Goyal ki dictionary mein "impossible" shabd tha hi nahi', source: 'Business Standard 2019-04-20 (a former Jet Airways employee)', fact: 'C-12' },
  { id: 'C12', beat: 'B4', kind: 'detail', status: 'REPORTED', quote: 'Ek purane executive ke mutabik, Goyal har karmchari ka naam jaante the', source: 'Business Standard 2019-04-20 (a former executive, Himmat Anand)', fact: 'C-13' },
  { id: 'C13', beat: 'B2', kind: 'scene', status: 'V', quote: 'Gopinath ne kaha: yeh seat Bangalore ke kisi retired aadmi ko mile, jo shayad Delhi mein apni beti se milne jaana chahta ho', source: 'Business Standard 2005-05-05, Gopinath to reporters', fact: 'a retired person in Bangalore who might want to visit his daughter in Delhi' },
  { id: 'C14', beat: 'B2', kind: 'quote', status: 'V', quote: 'Indians garam khaane aur thande towel ke liye ek rupaye prati kilometre bhi extra nahi denge', source: 'Bloomberg columnist via Business Standard 2018-08-10 (opinion, attributed)', fact: "Indians won't pay a premium of even 1 rupee per kilometer for hot meals and cold towels" },
];

c.close = {
  thesis_quote: Q_PROVERB,
  stated_before: { beat: 'B3', quote: Q_PROVERB },
  use_quote: 'do cheezein poochiye',
  return_quote: 'Jet ne apna garam khaana aur thanda towel rakha',
  recall: [
    { ask: 'Sasti rival ki barabari karne se Jet kyun nahi bachi?', said_in: 'B2', answer_quote: 'Fares gire, lekin kharche nahi gire', restated_in: 'B12', restated_quote: 'Fares gire. Kharche nahi gire' },
    { ask: 'Tankhwah ke liye kaun line mein tha?', said_in: 'B11', answer_quote: 'Jin logon ki tankhwah baaki thi, woh usi line mein khade the', restated_in: 'B12', restated_quote: 'jin logon ka paisa baaki tha, jaise pilot Geetanjalee Parelkar, unhone saalon intezaar kiya' },
    { ask: 'Kya sirf tel tha?', said_in: 'B6', answer_quote: 'Ek toofan jhel sakti thi. Ek nahi', restated_in: 'B12', restated_quote: 'Ek airline toofan jhel sakti thi, doosri nahi' },
    { ask: 'Jab doosre kharche nahi hile, to kiska kharcha ghata?', said_in: 'B9', answer_quote: 'Tankhwah ko kam kiya jaa sakta tha', restated_in: 'B12', restated_quote: 'Tankhwah kam hoti thi' },
  ],
};

c.conflict = {
  core: {
    intent: "Jet was built for people who would pay extra to fly well; when India began paying for itself, Jet cut its fares and kept its costs, so every flight started behind, and each way out (a second airline, a layoff, a Gulf partner, a founder's refusal) added cost, was taken back, sold an asset or was refused.",
    proverb: 'Daam budget ke aur kharche luxury ke: yeh nahi chal sakta.',
    proverb_quote: Q_PROVERB,
    archetype: 'A',
    said_before: { beat: 'B3', quote: Q_PROVERB },
    climax_beat: 'B8',
    picture_words: ['restaurant', 'dhaba', 'waiter', 'dining hall', 'kitchen', 'table'],
    strength: { trait: 'towel', rise_quote: 'garam khaana, thanda towel, gate se pehle lounge', break_quote: 'Indians garam khaane aur thande towel ke liye ek rupaye prati kilometre bhi extra nahi denge' },
  },
  macro: {
    status_quo: { beat: 'B1', quote: 'Yaani Jet ke paas ek hi tarah ka customer tha: woh passenger jo extra dene ko taiyaar ho' },
    disruption: { beat: 'B2', quote: 'SpiceJet aur IndiGo bhi bina extra suvidhaon wali seats ke saath aaye' },
    gears: { beat: 'B6', quote: 'Ek hi toofan, do airlines' },
    upgraded: { beat: 'B12', quote: Q_PROVERB },
  },
  hook: {
    subject: 'Jet Airways',
    proxy: 'aap|aapko|aapke|flyer|flyers|passenger|passengers',
    vector: 'aap|aapko|aapke|Naresh Goyal|Goyal|Jet', opposes: 'Indian Airlines|boom|airport',
    contrast_terms: ['laadli', 'sabse badi', 'boom'],
    anchor_quote: 'Jet Airways se pehle agar aapko Delhi se Mumbai jaana hota, toh aapko sarkari Indian Airlines mein hi baithna padta',
    motive_quote: 'Indian Airlines ko aapko rokne ki koshish karni hi nahi padti thi',
    obstacle_quote: 'Flight late hoti, cancel hoti, ya staff rude nikalta, tab bhi aapke paas koi doosra raasta nahi hota',
    reason_quote: 'Unhe yakeen tha ki woh yeh business samajhte hain',
    desire_quote: 'woh world-class airline chahte the',
    expected_quote: '2012 tak har chaar passengers mein se ek se zyada use chunta tha',
    rug_quote: 'Phir bhi April 2019 mein, isi boom ke beech, Jet ka aakhri jahaaz zameen par utra',
    lazy_quote: 'Par sirf tel nahi tha',
    proof_quote: 'wahi maar IndiGo par bhi padi, aur woh udti rahi',
    credibility_quote: Q_20000_HOOK,
    handoff_quote: Q_QUESTION,
  },
  not_loops: [],
  physical_extra: ['airport', 'airports', 'airfield', 'party', 'airline', 'airlines', 'fleet', 'chitthiyan', 'books', 'audit', 'court', 'cockpit', 'payroll', 'slots', 'seat', 'seats', 'seedhi', 'lounge', 'khaana', 'towel', 'crew', 'waiter', 'kitchen', 'restaurant', 'dhaba', 'lease', 'mukka', 'jahaaz', 'jahaazon', 'mez', 'rolls'],
  loops: [
    { id: 'K1', beat: 'B1', baseline_quote: 'Ek purane colleague ke mutabik, Goyal ki airline ki pehli udaan par jahaaz ek defence airfield par utar gaya', commit_quote: 'Aise aadmi ke peeche kaun nahi khada hota', collision_quote: 'Lekin is achchi service ki ek keemat thi', action_quote: 'To Jet aapse iska premium leti thi', backfire_quote: 'Par premium tabhi tak chalta hai jab tak kaafi log use dene ko taiyaar hon', payoff_quote: 'Yaani Jet ke paas ek hi tarah ka customer tha: woh passenger jo extra dene ko taiyaar ho', handoff_quote: 'Lekin ek doosri airline, bilkul alag tarah ke passenger ke liye, tezi se badh rahi thi', high_quote: 'investors ne offer se zyada shares kharid liye',
      anchors: [{ kind: 'object', quote: 'jahaaz ek defence airfield par utar gaya. Air force ne use zabt kar liya' }, { kind: 'unit', quote: 'aur peak par woh roz 600 flights udati thi' }, { kind: 'schema', quote: 'Ek five-star restaurant socho, jiske waiter mehenge hain' }],
      serves: 'builds', serves_why: 'sets out the premium cost base that the core says cannot sell budget fares',
      hinge: { kind: 'constraint', s1_quote: 'Lekin ek doosri airline, bilkul alag tarah ke passenger ke liye, tezi se badh rahi thi', s2_quote: 'Uske founder Gopinath, ek retired Army captain, ka ek hi sapna tha: aam Indians ko bhi jahaaz mein bithana' } },
    { id: 'K2', beat: 'B2', baseline_quote: 'Jab Gopinath ki Air Deccan ne udna shuru kiya, tab har sau Indians mein se sirf ek hawai jahaaz mein baithta tha', commit_quote: 'Fares barabar karna sabse seedha kadam tha, aur Jet ne wahi kiya', collision_quote: 'Par Jet ke paas do hi raaste the', action_quote: 'fares gira diye, par khaana, lounge aur crew waise hi rakhe', backfire_quote: 'Fares gire, lekin kharche nahi gire', payoff_quote: 'Jet sasti airline ke fares ki nakal kar sakti thi, par uske kharche ki nakal nahi kar sakti thi', handoff_quote: 'par kya JetLite sach mein budget ki tarah chalegi',
      anchors: [{ kind: 'object', quote: 'Bangalore ke kisi retired aadmi ko mile, jo shayad Delhi mein apni beti se milne jaana chahta ho' }, { kind: 'unit', quote: 'Delhi se Mumbai ek seat par lagbhag 1,200 rupaye ka fark hai' }],
      serves: 'proves', serves_why: 'a cheap fare comes from low costs, which a fare cut alone cannot copy',
      hinge: { kind: 'decision', s1_quote: 'April 2007 mein Goyal ne daam par ladne ke liye Air Sahara kharidi: 1,450 crore rupaye, pehle tay hui keemat se kam', s2_quote: 'Naam diya JetLite: Jet ki chhat ke neeche ek budget airline, par kya JetLite sach mein budget ki tarah chalegi' } },
    { id: 'K3', beat: 'B3', baseline_quote: 'JetLite ke saath Goyal ne Air Sahara ka poora fleet le liya, aur dono airlines milkar India ke lagbhag ek-tihai domestic passengers ko udaati thi', commit_quote: 'Kagaz par sauda sahi lagta tha, aur Goyal ne khud kaha', collision_quote: 'Lekin Jet ke apne executives ne kaha: Sahara ke jahaaz theek se maintain nahi hue the', action_quote: 'To Jet ne JetLite ke kharche kaate', backfire_quote: 'Lekin SpiceJet ab bhi har kilometre par ek seat 40 paise sasti udaa leti thi', payoff_quote: Q_PROVERB, handoff_quote: 'lekin chitthiyan Diwali se theek pehle bheji ja rahi thi',
      anchors: [{ kind: 'object', quote: 'Wahi ek aadmi aapka ticket kaat deta tha, bag check-in karta tha, gate sambhalta tha aur jahaaz ke paas seedhi bhi lagata tha' }, { kind: 'unit', quote: 'Ek seat ko ek kilometre udane ka kharch 4.30 rupaye se ghatkar 2.90 rupaye ho gaya' }, { kind: 'schema', quote: 'Socho us dhaba ko restaurant ki kitchen ke andar bitha diya gaya ho' }],
      serves: 'complicates', serves_why: 'the second airline added a second cost base instead of lowering the first, and states the core',
      hinge: { kind: 'decision', s1_quote: 'October 2008 mein, badhte ghaate ke beech, Jet ke board ne lagbhag har saat mein se ek karmchari ko nikaalne ka faisla kiya', s2_quote: 'Company ne kaha ki isse paise bachenge, lekin chitthiyan Diwali se theek pehle bheji ja rahi thi' } },
    { id: 'K4', beat: 'B4', baseline_quote: 'Jet ne pehli chitthiyan sainkdon logon ko bhejin, zyadatar cabin crew ko', commit_quote: 'Kharche zyada hon toh staff kam karna aam ilaaj hai, aur board ne yahi vote kiya tha', collision_quote: 'Lekin nikaale gaye crew ne protest kiya, mantriyon ne airline par hamla bola, aur aadhi raat ko Goyal ne press conference ki', action_quote: 'To Jet ne sabko wapas le liya', backfire_quote: 'Par Jet ke kharche kahin nahi gaye the', payoff_quote: 'To crew ko nikaala jaa sakta hai, lease ko nahi', handoff_quote: 'Goyal ke paas abhi bechne ko cheezein baaki thin',
      anchors: [{ kind: 'object', quote: 'Jet ne pehli chitthiyan sainkdon logon ko bhejin, zyadatar cabin crew ko' }, { kind: 'unit', quote: 'Jet ko 1,032 crore rupaye ka ghaata hua' }, { kind: 'schema', quote: 'restaurant ko socho' }],
      serves: 'proves', serves_why: 'a layoff could not touch the fixed costs, because the crew and the planes are the cost',
      hinge: { kind: 'decision', s1_quote: '2013 tak Jet ka cash lagbhag khatam hone ko tha, aur Goyal ke paas abhi bechne ko cheezein baaki thin', s2_quote: Q_ETIHAD } },
    { id: 'K5', beat: 'B5', baseline_quote: Q_ETIHAD, commit_quote: 'Yeh bachaav jaisa dikha: Etihad Jet ka chauthai hissa kharidti, aur frequent-flyer programme mein bhi hissa', collision_quote: 'Lekin deal Etihad ki zyada control ki maang par atak gayi', action_quote: 'Control ke bajay Goyal ne slots aur loyalty programme de diye', backfire_quote: 'Par isse ek seat udane ka kharch nahi chhua gaya', payoff_quote: 'Etihad ke paise ne bank balance theek kiya, ek seat ke kharch ko nahi', handoff_quote: 'Goyal ki airline ne itna kabhi nahi kamaya tha', high_quote: 'Goyal ki airline ne itna kabhi nahi kamaya tha',
      anchors: [{ kind: 'object', quote: 'Heathrow slot ka matlab hai duniya ke sabse vyast runways mein se ek par, ek tay samay par utarne ki ijaazat' }, { kind: 'schema', quote: 'Socho ek parivaar jo bijli ka bill bharne ke liye apna sona bech de' }],
      serves: 'proves', serves_why: 'the sale of assets bought time and left the cost per seat where it was',
      hinge: { kind: 'constraint', s1_quote: 'August 2018 tak tel dobara chadh gaya tha, aur har Indian airline ko udne ke liye zyada dena pad raha tha', s2_quote: 'Jet ki shareholder meeting mein Goyal khade hue aur bole' } },
    { id: 'K6', beat: 'B6', baseline_quote: 'Jet ki shareholder meeting mein Goyal khade hue aur bole', commit_quote: 'Tel sabse aasaan jawab hai', collision_quote: 'Lekin September ki timahi mein IndiGo ko 652 crore rupaye ka ghaata hua, listing ke baad uska pehla', action_quote: 'Goyal ne jahaan ho sake, kharche kaate', backfire_quote: 'Par bachat ghaate ke saamne chhoti thi, aur jald hi Jet salary kishton mein dene lagi', payoff_quote: 'Jet ke paas cash se 1.2 billion dollar zyada karz', handoff_quote: 'aur Goyal ne yeh kabhi nahi chhoda tha',
      anchors: [{ kind: 'object', quote: 'Jet ki shareholder meeting mein Goyal khade hue aur bole' }, { kind: 'unit', quote: 'IndiGo ko 652 crore rupaye ka ghaata hua, listing ke baad uska pehla' }],
      serves: 'proves', serves_why: 'the same shock hit both airlines and only the cost gap and the cash separate them',
      hinge: { kind: 'decision', s1_quote: 'November 2018 mein Tata Group ne hissa kharidne ka prastaav diya', s2_quote: 'Shart thi poora control, yaani Goyal ko hatna padta, aur Goyal ne yeh kabhi nahi chhoda tha' } },
    { id: 'K7', beat: 'B7', baseline_quote: 'Tab tak Goyal Heathrow ke teen jode slots aur frequent-flyer programme ka hissa bech chuke the', commit_quote: 'Cash jalati airline ka koi bhi samajhdaar founder agla bachaav le leta, aur shayad aap bhi le lete', collision_quote: 'Par Goyal ne Tata ko control dene se mana kar diya, aur bachaav haath se nikal gaya', action_quote: 'March mein Etihad ne naya paisa dene ko kaha, agar sansthapak parivaar ka hissa 22 percent par seemit kar diya jaaye', backfire_quote: 'Par Goyal ko seema nahi chahiye thi', payoff_quote: 'Control kabhi nahi becha', handoff_quote: 'Lenders ne 1,500 crore rupaye ke vaade ke saath control sambhala, aur fleet ke paas udne ke liye sirf teen hafte se thode zyada bache the',
      anchors: [{ kind: 'object', quote: 'Goyal ne mez par mukka maara' }, { kind: 'unit', quote: 'sansthapak parivaar ka hissa 22 percent par seemit kar diya jaaye' }],
      serves: 'builds', serves_why: 'a founder who sold assets but refused to give up control, which is why the last rescues were refused',
      hinge: { kind: 'decision', s1_quote: '25 March 2019 ko Goyal aur unki patni Anita board se hat gaye', s2_quote: 'Lenders ne 1,500 crore rupaye ke vaade ke saath control sambhala, aur fleet ke paas udne ke liye sirf teen hafte se thode zyada bache the' } },
    { id: 'K8', beat: 'B8', baseline_quote: 'Jet ka fleet December ke 123 jahaazon se ghatkar April ke beech tak paanch reh gaya, aur airline bache hue jahaazon ko udaati rahi', commit_quote: 'Use udate rakhna samajhdaari thi', collision_quote: 'Lekin 16 April ko State Bank ne Jet ko bataya ki woh 400 crore rupaye ke emergency funds ki maang par vichar nahi kar sakti', action_quote: 'To Jet ne udna band kar diya', backfire_quote: 'Lekin ab hazaaron logon ki naukri aur tankhwah ka sawaal khada tha', payoff_quote: 'To emergency paise se lagbhag paanch hafte hi chalte', handoff_quote: 'Aur nuksaan ka bojh kisne uthaya',
      anchors: [{ kind: 'object', quote: 'Jet ka fleet December ke 123 jahaazon se ghatkar April ke beech tak paanch reh gaya' }, { kind: 'object', quote: '17 April ki raat aakhri jahaaz utra' }, { kind: 'unit', quote: 'har baar 1,000 crore rupaye se zyada ka ghaata hua tha' }],
      serves: 'proves', serves_why: 'emergency money of that size could not have held while the cost of a seat stayed high',
      hinge: { kind: 'decision', s1_quote: 'Lenders ke mana karne ke baad, 20,000 se zyada logon ki naukri achanak daav par lag gayi', s2_quote: Q_PARELKAR } },
    { id: 'K9', beat: 'B9', baseline_quote: Q_PARELKAR, commit_quote: 'Aise pilot ke liye koi bhi kahega ki kuch hi hafton mein doosra cockpit mil jaayega', collision_quote: 'Lekin tankhwah mein cuts aur deri pehle hi shuru ho chuke the', action_quote: 'Kai logon ne jo tha, bech diya', backfire_quote: 'Phir bhi, aakhri flight ke ek saal baad, lagbhag 4,000 log Jet ki rolls par the', payoff_quote: 'Tankhwah ko kam kiya jaa sakta tha', handoff_quote: 'Paisa kahan gaya',
      anchors: [{ kind: 'object', quote: 'put up my house in Mumbai for sale' }, { kind: 'unit', quote: 'lagbhag 4,000 log Jet ki rolls par the' }],
      serves: 'complicates', serves_why: 'when the other costs could not be cut, the staff paid for the gap',
      hinge: { kind: 'decision', s1_quote: 'State Bank ne Jet ke books ka forensic audit pehle hi order kar diya tha, ek whistleblower ki shikayat ke baad', s2_quote: 'State Bank ne woh audit December 2018 mein order kiya tha, aakhri flight se mahino pehle' } },
    { id: 'K10', beat: 'B10', baseline_quote: 'State Bank ne woh audit December 2018 mein order kiya tha, aakhri flight se mahino pehle', commit_quote: 'Jab itni badi company doobti hai, toh aapne shayad sabse seedha jawab suna hoga: kisi ne paisa kha liya', collision_quote: 'Lekin jo aarop maujood hai, woh chhota hai', action_quote: 'Phir bhi September 2023 mein Enforcement Directorate ne elaan kiya ki usne Goyal ko giraftar kiya hai', backfire_quote: 'Lekin kisi court ne ise sabit nahi paaya', payoff_quote: 'Yeh aarop ki rakam ka paanch guna se zyada hai', handoff_quote: 'Airline chali gayi thi, par company nahi',
      anchors: [{ kind: 'object', quote: 'State Bank ne woh audit December 2018 mein order kiya tha' }, { kind: 'unit', quote: 'har rupaye mein 6 paise' }, { kind: 'schema', quote: 'Socho ek restaurant jiska har waiter har table par ghaate mein kaam karta ho' }],
      serves: 'proves', serves_why: 'the alleged sum is small beside the losses that the cost gap produced',
      hinge: { kind: 'constraint', s1_quote: 'Airline chali gayi thi, par company nahi', s2_quote: 'Jinka usse paisa baaki tha, banks se lekar pilots tak, sabko ek line mein jagah milne wali thi' },
      ends_low_why: 'the court that takes charge arrives after the airline has already fallen, so there is no height left to fall from; B11 builds its own high (a bid won in 2021) before the plan is read' },
    { id: 'K11', beat: 'B11', baseline_quote: 'June 2019 mein ek court ne us company ka zimma liya jo airline ke baad bachi thi', commit_quote: '2021 mein aapka ummeed rakhna samajh mein aata tha', collision_quote: 'Lekin zara aap yojana padhiye', action_quote: 'Yojana ne vaada kiya tha ki Jet 2022 ke ant tak wapas udegi', backfire_quote: 'Lekin woh kabhi nahi udi', payoff_quote: 'Yojana kagaz par jitne mahine baithi rahi, utne mahine kisi ne uski keemat chukayi', handoff_quote: 'yeh sawaal aakhri flight ke itne saal baad bhi khula hai',
      anchors: [{ kind: 'object', quote: 'Jalan-Kalrock naam ke group ne bid jeet li thi' }, { kind: 'unit', quote: 'har mahine lagbhag 22 crore rupaye de rahe the' }],
      serves: 'complicates', serves_why: 'the years nobody listed as a suspect are the cost that fell on the people at the back of the line',
      hinge: { kind: 'decision', s1_quote: 'Lekin faisla bhugtaan nahi hota', s2_quote: 'Geetanjalee Parelkar jaise logon ko paisa milega ya nahi, yeh sawaal aakhri flight ke itne saal baad bhi khula hai' } },
  ],
};

const VO = {
  B1: ['Goyal|Jet', 'air force|price|premium|keemat'], B2: ['Gopinath|Air Deccan|Jet|Goyal', 'Gopinath|sasti|fares|seat|seats'], B3: ['Goyal|Jet|JetLite', 'executives|Citigroup|SpiceJet'], B4: ['Jet|Goyal|board', 'crew|mantriyon|kharche'],
  B5: ['Goyal|Jet', 'Etihad|control|maang'], B6: ['Goyal|Jet', 'tel|IndiGo'], B7: ['Goyal', 'Tata|lessors|Etihad|seema'], B8: ['Jet|airline', 'State Bank|banks|fuel'],
  B9: ['Parelkar|pilot|Geetanjalee', 'pay cuts|deri|airline'], B10: ['aap|aapne|State Bank|Directorate', 'audit|case|chhota|nuksaan'], B11: ['Jet|aap|log', 'yojana|haircut|waqt'],
};
c.conflict.loops.forEach((l) => { const d = VO[l.beat]; if (d) { l.vector = d[0]; l.opposes = d[1]; } });
delete c.experience;
fs.writeFileSync(path.join(__dirname, 'chain-v9-hinglish.json'), JSON.stringify(c, null, 2));
console.log('wrote chain-v9-hinglish.json');
