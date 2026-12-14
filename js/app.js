"use strict";
/* Langur BD — offline bilingual field guide to the langurs of Bangladesh.
   Facts verified 2026-12-14: Banglapedia "Langur"; IUCN Bangladesh Red List
   Vol. 2 Mammals (2015) via nationalredlist.org; Ahmed et al. 2024, Int. J.
   Primatology (hybridisation study 2018-2023); Mongabay 25 Oct 2024.
   Population figures are dated estimates, labelled as such in-app. */
const SPECIES=[
 {id:"phayre",en:"Phayre's Langur",bn:"চশমাপরা হনুমান",sci:"Trachypithecus phayrei",
  localEn:"Also: Kalo Hanuman, Kala Bandar",localBn:"আরও: কালো হনুমান, কালা বান্দর",
  bd:"CR",global:"EN",hb:[45,55],tail:[65,86],wt:[5,9],group:[3,24],
  whereEn:"Mixed evergreen forest and bamboo thickets of Sylhet, Chattogram, the Chattogram Hill Tracts and Cox's Bazar.",
  whereBn:"সিলেট, চট্টগ্রাম, চট্টগ্রাম পার্বত্য অঞ্চল ও কক্সবাজারের মিশ্র চিরসবুজ বন ও বাঁশঝাড়।",
  idEn:"White rings around the eyes and a white patch around the mouth — the 'spectacled' langur. Back and tail grey-black to dark brown, underparts whitish-grey.",
  idBn:"চোখের চারদিকে সাদা বলয় আর মুখের চারদিকে সাদা দাগ — 'চশমাপরা' হনুমান। পিঠ ও লেজ ধূসর-কালো থেকে গাঢ় বাদামি, তলপেট সাদাটে-ধূসর।",
  dietEn:"Leaf-eater: in Bangladesh mature leaves and young shoots make up about 66% of the diet, flowers and buds 16%, fruits and seeds 14%. Loves new bamboo shoots.",
  dietBn:"পাতাখেকো: বাংলাদেশে খাদ্যের প্রায় ৬৬% পরিণত পাতা ও কচি ডগা, ১৬% ফুল ও কুঁড়ি, ১৪% ফল ও বীজ। নতুন বাঁশের কুঁড়ি খুব পছন্দ।",
  popEn:"Fewer than 500 in Bangladesh (2024 study); 376 recorded nationally, 288 of them in the north-eastern forests. Declined over 80% in three generations (IUCN BD 2015).",
  popBn:"বাংলাদেশে ৫০০-এর কম (২০২৪ সালের গবেষণা); সারাদেশে নথিভুক্ত ৩৭৬টি, তার ২৮৮টি উত্তর-পূর্বাঞ্চলের বনে। তিন প্রজন্মে ৮০%-এর বেশি কমেছে (আইইউসিএন বাংলাদেশ ২০১৫)।"},
 {id:"capped",en:"Capped Langur",bn:"মুখপোড়া হনুমান",sci:"Trachypithecus pileatus",
  localEn:"Also: Lal Hanuman, Lal Lengur",localBn:"আরও: লাল হনুমান, লাল লেঙ্গুর",
  bd:"EN",global:"VU",hb:[59,70],tail:[78,104],wt:[9,14],group:[3,15],
  whereEn:"The widest-ranging of the three: forests of Sylhet, Chattogram and the Hill Tracts, Cox's Bazar (including Moheshkhali), Madhupur (Tangail–Mymensingh), Jamalpur and Dhaka region — every forest type except the Sundarbans.",
  whereBn:"তিনটির মধ্যে সবচেয়ে বিস্তৃত: সিলেট, চট্টগ্রাম ও পার্বত্য অঞ্চল, কক্সবাজার (মহেশখালীসহ), মধুপুর (টাঙ্গাইল–ময়মনসিংহ), জামালপুর ও ঢাকা অঞ্চলের বন — সুন্দরবন ছাড়া সব ধরনের বনে।",
  idEn:"A cap of long, coarse black hair swept back from the forehead. Back grey to dark grey; underparts and beard brownish-yellow to orange-red.",
  idBn:"কপাল থেকে পেছনে হেলানো লম্বা, মোটা কালো চুলের টুপি। পিঠ ধূসর থেকে গাঢ় ধূসর; তলপেট ও দাড়ি বাদামি-হলুদ থেকে কমলা-লাল।",
  dietEn:"Leaf-eater of the canopy, mostly arboreal like Phayre's; groups of 3–15 (4–17 in the 2018–2023 north-east study).",
  dietBn:"গাছের ছাউনির পাতাখেকো, ফেয়ারের মতোই মূলত বৃক্ষচারী; দলে ৩–১৫টি (২০১৮–২০২৩ উত্তর-পূর্ব গবেষণায় ৪–১৭টি)।",
  popEn:"About 600 in Bangladesh (2024 study). Nationally Endangered: range and habitat down about 50% over three generations, every subpopulation under 250 (IUCN BD 2015).",
  popBn:"বাংলাদেশে প্রায় ৬০০টি (২০২৪ সালের গবেষণা)। জাতীয়ভাবে বিপন্ন: তিন প্রজন্মে বিস্তার ও আবাস প্রায় ৫০% কমেছে, প্রতিটি উপজনসংখ্যা ২৫০-এর নিচে (আইইউসিএন বাংলাদেশ ২০১৫)।"},
 {id:"grey",en:"Grey (Common) Langur",bn:"হনুমান",sci:"Semnopithecus entellus",
  localEn:"The Hanuman langur",localBn:"হনুমান নামেই পরিচিত",
  bd:"EN",global:"LC",hb:[51,79],tail:[72,109],wt:[8,21],group:[8,25],
  whereEn:"The odd one out: no forest at all. Isolated pockets around greater Kushtia and Jashore — Keshabpur and Manirampur upazilas — with a few troops in Faridpur, Meherpur, Jhenaidah and Satkhira.",
  whereBn:"ব্যতিক্রমী: কোনো বনেই থাকে না। বৃহত্তর কুষ্টিয়া ও যশোরের বিচ্ছিন্ন এলাকা — কেশবপুর ও মণিরামপুর উপজেলা — আর ফরিদপুর, মেহেরপুর, ঝিনাইদহ ও সাতক্ষীরায় কয়েকটি দল।",
  idEn:"Pale-orange to grey body with lighter underparts and a black face; on the ground the tail curls forward over the body. Mostly terrestrial, unlike the other two.",
  idBn:"ফ্যাকাশে কমলা থেকে ধূসর দেহ, হালকা তলপেট আর কালো মুখ; মাটিতে চলার সময় লেজ দেহের ওপর দিয়ে সামনে বাঁকানো থাকে। অন্য দুটির তুলনায় মূলত মাটিচারী।",
  dietEn:"Leaf-eater, active by day, largely on the ground around villages and homestead trees in the south-west.",
  dietBn:"পাতাখেকো, দিনে সক্রিয়, দক্ষিণ-পশ্চিমে গ্রাম ও বাড়ির গাছপালার আশপাশে মূলত মাটিতে চরে।",
  popEn:"Not more than about 250 in the whole country, mature individuals a little over 140 (IUCN BD 2015, assessed 2014); 246 counted in six Keshabpur villages in 2012, about 204 in 11 groups in 2015. Banglapedia's older figure: under 200.",
  popBn:"সারাদেশে প্রায় ২৫০-এর বেশি নয়, প্রাপ্তবয়স্ক ১৪০-এর কিছু বেশি (আইইউসিএন বাংলাদেশ ২০১৫, মূল্যায়ন ২০১৪); ২০১২ সালে কেশবপুরের ছয় গ্রামে ২৪৬টি, ২০১৫ সালে ১১ দলে প্রায় ২০৪টি। বাংলাপিডিয়ার পুরনো হিসাব: ২০০-এর নিচে।"}
];
const FACTS=[
 {big:"3",en:"Langur species in Bangladesh — Phayre's, capped and grey. All are leaf-eating, long-tailed Old World monkeys.",bn:"বাংলাদেশে হনুমান প্রজাতি ৩টি — চশমাপরা, মুখপোড়া ও সাধারণ হনুমান। সবাই পাতাখেকো, লম্বা লেজওয়ালা বানর।",src:"Banglapedia"},
 {big:"<500",en:"Phayre's langurs left in Bangladesh — Critically Endangered nationally, Endangered worldwide.",bn:"বাংলাদেশে চশমাপরা হনুমান বাকি ৫০০-এর কম — জাতীয়ভাবে মহাবিপন্ন, বিশ্বে বিপন্ন।",src:"Ahmed et al. 2024"},
 {big:"~600",en:"Capped langurs in Bangladesh — Endangered nationally, Vulnerable worldwide, yet the widest-ranging of the three.",bn:"বাংলাদেশে মুখপোড়া হনুমান প্রায় ৬০০ — জাতীয়ভাবে বিপন্ন, বিশ্বে সংকটাপন্ন, তবু তিনটির মধ্যে সবচেয়ে বিস্তৃত।",src:"Ahmed et al. 2024"},
 {big:"≤250",en:"Grey langurs in the whole country, in village pockets of the south-west — none in any forest.",bn:"সারাদেশে সাধারণ হনুমান ২৫০-এর বেশি নয়, দক্ষিণ-পশ্চিমের গ্রাম্য এলাকায় — কোনো বনে নয়।",src:"IUCN BD 2015"},
 {big:"90%",en:"Of Bangladesh's primates are threatened — the most threatened mammal group in the country (3 CR + 5 EN of 10 species).",bn:"বাংলাদেশের প্রাইমেটদের ৯০% হুমকির মুখে — দেশের সবচেয়ে হুমকিগ্রস্ত স্তন্যপায়ী গোষ্ঠী (১০ প্রজাতির ৩টি মহাবিপন্ন + ৫টি বিপন্ন)।",src:"IUCN BD 2015"},
 {big:"2023",en:"A hybrid langur was born in Satchari — Phayre's father, capped mother — as shrinking forests push the two species together.",bn:"সাতছড়িতে একটি সংকর হনুমান জন্মায় — বাবা চশমাপরা, মা মুখপোড়া — সংকুচিত বন দুই প্রজাতিকে কাছাকাছি ঠেলে দিচ্ছে।",src:"Ahmed et al. 2024"}
];
const TIMELINE=[
 {y:"1847",en:"Phayre's langur described by Blyth; the Bangladesh form is the nominate subspecies T. p. phayrei.",bn:"ব্লাইথ চশমাপরা হনুমানের বর্ণনা দেন; বাংলাদেশের রূপটি নামমাত্র উপপ্রজাতি T. p. phayrei।"},
 {y:"2012",en:"Wildlife (Conservation and Security) Act protects all langurs in Bangladesh.",bn:"বন্যপ্রাণী (সংরক্ষণ ও নিরাপত্তা) আইন বাংলাদেশে সব হনুমানকে সুরক্ষা দেয়।"},
 {y:"2015",en:"IUCN Bangladesh Red List: Phayre's Critically Endangered, capped and grey Endangered nationally.",bn:"আইইউসিএন বাংলাদেশ লাল তালিকা: চশমাপরা মহাবিপন্ন, মুখপোড়া ও সাধারণ হনুমান জাতীয়ভাবে বিপন্ন।"},
 {y:"2018–23",en:"Five-year study in six north-eastern forests finds 8 of 98 langur groups mixed-species.",bn:"উত্তর-পূর্বের ছয় বনে পাঁচ বছরের গবেষণায় ৯৮টি দলের ৮টিতে দুই প্রজাতি একসঙ্গে পাওয়া যায়।"},
 {y:"2024",en:"Genetic confirmation of hybridisation published in the International Journal of Primatology.",bn:"সংকরায়ণের জিনগত প্রমাণ International Journal of Primatology-তে প্রকাশিত হয়।"}
];
const QUIZ=[
 {qEn:"How many langur species live in Bangladesh?",qBn:"বাংলাদেশে কয়টি হনুমান প্রজাতি থাকে?",optsEn:["2","3","5","7"],optsBn:["২","৩","৫","৭"],a:1,xEn:"Phayre's, capped and grey langur (Banglapedia).",xBn:"চশমাপরা, মুখপোড়া ও সাধারণ হনুমান (বাংলাপিডিয়া)।"},
 {qEn:"Which langur wears white 'spectacles'?",qBn:"কোন হনুমান সাদা 'চশমা' পরে?",optsEn:["Capped","Grey","Phayre's","Golden"],optsBn:["মুখপোড়া","সাধারণ","চশমাপরা","সোনালি"],a:2,xEn:"Phayre's langur — Choshmapora Hanuman, white eye-rings and mouth patch.",xBn:"চশমাপরা হনুমান — চোখের সাদা বলয় আর মুখের সাদা দাগ।"},
 {qEn:"The capped langur's 'cap' is…",qBn:"মুখপোড়া হনুমানের 'টুপি' আসলে…",optsEn:["A white crown","Long black hair swept back","Orange ears","A bald patch"],optsBn:["সাদা মুকুট","পেছনে হেলানো লম্বা কালো চুল","কমলা কান","টাক পড়া জায়গা"],a:1,xEn:"Long, coarse black hair directed backwards from the forehead.",xBn:"কপাল থেকে পেছনে হেলানো লম্বা, মোটা কালো চুল।"},
 {qEn:"Where do Bangladesh's grey langurs live?",qBn:"বাংলাদেশের সাধারণ হনুমান কোথায় থাকে?",optsEn:["Sundarbans","Hill Tracts","Village pockets near Keshabpur–Jashore","Madhupur forest"],optsBn:["সুন্দরবনে","পার্বত্য অঞ্চলে","কেশবপুর–যশোরের গ্রাম্য এলাকায়","মধুপুর বনে"],a:2,xEn:"The only non-human primate here found in no forest type — south-western village pockets.",xBn:"এখানকার একমাত্র প্রাইমেট যে কোনো বনেই থাকে না — দক্ষিণ-পশ্চিমের গ্রাম্য এলাকা।"},
 {qEn:"Phayre's langur in Bangladesh is nationally…",qBn:"বাংলাদেশে চশমাপরা হনুমান জাতীয়ভাবে…",optsEn:["Least Concern","Vulnerable","Endangered","Critically Endangered"],optsBn:["ন্যূনতম উদ্বেগ","সংকটাপন্ন","বিপন্ন","মহাবিপন্ন"],a:3,xEn:"Critically Endangered nationally (IUCN BD 2015), Endangered globally.",xBn:"জাতীয়ভাবে মহাবিপন্ন (আইইউসিএন বাংলাদেশ ২০১৫), বিশ্বে বিপন্ন।"},
 {qEn:"About how many Phayre's langurs remain in Bangladesh?",qBn:"বাংলাদেশে চশমাপরা হনুমান প্রায় কয়টি বাকি?",optsEn:["Under 500","About 5,000","About 50,000","Over 100,000"],optsBn:["৫০০-এর কম","প্রায় ৫,০০০","প্রায় ৫০,০০০","১,০০,০০০-এর বেশি"],a:0,xEn:"Fewer than 500 (2024 study); 376 recorded nationally.",xBn:"৫০০-এর কম (২০২৪ সালের গবেষণা); সারাদেশে নথিভুক্ত ৩৭৬টি।"},
 {qEn:"What do langurs mainly eat?",qBn:"হনুমান মূলত কী খায়?",optsEn:["Insects","Fish","Leaves","Small birds"],optsBn:["পোকামাকড়","মাছ","পাতা","ছোট পাখি"],a:2,xEn:"Leaf-eaters — leaves and shoots are about 66% of Phayre's diet in Bangladesh.",xBn:"পাতাখেকো — বাংলাদেশে চশমাপরার খাদ্যের প্রায় ৬৬% পাতা ও ডগা।"},
 {qEn:"In the 2018–2023 study, how many of 98 groups were mixed-species?",qBn:"২০১৮–২০২৩ গবেষণায় ৯৮টি দলের কয়টিতে দুই প্রজাতি ছিল?",optsEn:["1","8","30","65"],optsBn:["১","৮","৩০","৬৫"],a:1,xEn:"8 of 98 groups held both Phayre's and capped langurs.",xBn:"৯৮টি দলের ৮টিতে চশমাপরা ও মুখপোড়া দুটোই ছিল।"},
 {qEn:"Which forest saw the 2023 hybrid langur birth?",qBn:"২০২৩ সালে সংকর হনুমানের জন্ম কোন বনে?",optsEn:["Lawachara","Satchari","Rema-Kalenga","Sundarbans"],optsBn:["লাউয়াছড়া","সাতছড়ি","রেমা-কালেঙ্গা","সুন্দরবন"],a:1,xEn:"Satchari National Park — Phayre's father, capped mother.",xBn:"সাতছড়ি জাতীয় উদ্যান — বাবা চশমাপরা, মা মুখপোড়া।"},
 {qEn:"Which law protects langurs in Bangladesh?",qBn:"বাংলাদেশে কোন আইন হনুমানকে সুরক্ষা দেয়?",optsEn:["Wildlife Act 2012","Fisheries Act","Forest Act 1927 only","No law"],optsBn:["বন্যপ্রাণী আইন ২০১২","মৎস্য আইন","শুধু বন আইন ১৯২৭","কোনো আইন নেই"],a:0,xEn:"Wildlife (Conservation and Security) Act, 2012.",xBn:"বন্যপ্রাণী (সংরক্ষণ ও নিরাপত্তা) আইন, ২০১২।"}
];
const bnDigits=s=>String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[+d]);
function searchSpecies(q,filter){
 q=(q||"").trim().toLowerCase();
 return SPECIES.filter(s=>{
  if(filter&&filter!=="all"&&s.bd!==filter&&s.global!==filter)return false;
  if(!q)return true;
  return [s.en,s.bn,s.sci,s.localEn,s.localBn].join(" ").toLowerCase().includes(q);
 });
}
function identify(face,head,region,level){
 const score={phayre:0,capped:0,grey:0};
 if(face==="spectacles")score.phayre+=3;
 if(face==="black")score.grey+=2;
 if(head==="cap")score.capped+=3;
 if(head==="pale")score.grey+=1;
 if(region==="northeast"){score.phayre+=2;score.capped+=2;}
 if(region==="southwest")score.grey+=3;
 if(region==="madhupur")score.capped+=2;
 if(level==="ground")score.grey+=2;
 if(level==="canopy"){score.phayre+=1;score.capped+=1;}
 return SPECIES.map(s=>({id:s.id,score:score[s.id]})).sort((a,b)=>b.score-a.score);
}
function declinePct(before,after){
 before=+before;after=+after;
 if(!isFinite(before)||!isFinite(after)||before<=0||after<0)return null;
 return Math.round(((before-after)/before)*1000)/10;
}
function mixedPct(mixed,total){
 mixed=+mixed;total=+total;
 if(!isFinite(mixed)||!isFinite(total)||total<=0||mixed<0||mixed>total)return null;
 return Math.round((mixed/total)*1000)/10;
}
function validDate(str,todayStr){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(str||""))return false;
 const[y,m,d]=str.split("-").map(Number);
 const dt=new Date(Date.UTC(y,m-1,d));
 if(dt.getUTCFullYear()!==y||dt.getUTCMonth()!==m-1||dt.getUTCDate()!==d)return false;
 if(y<1900)return false;
 return str<=todayStr;
}
function validSighting(s,todayStr){
 return !!s&&typeof s.place==="string"&&s.place.trim().length>=2&&s.place.length<=80
  &&SPECIES.some(x=>x.id===s.species)&&validDate(s.date,todayStr)
  &&Number.isInteger(s.count)&&s.count>=1&&s.count<=500;
}
if(typeof module!=="undefined")module.exports={SPECIES,FACTS,TIMELINE,QUIZ,bnDigits,searchSpecies,identify,declinePct,mixedPct,validDate,validSighting};

/* ---------- UI ---------- */
if(typeof document!=="undefined"){
const T={
 en:{sub:"The three langurs of Bangladesh — offline field guide",tabs:["Guide","Species","Identify","Hybrid Watch","Sightings","Quiz"],
  guideNote:"Bangladesh has three langurs, and every one is in trouble. Population figures below are dated estimates from the sources named on each card — not live counts.",
  timeline:"Timeline",search:"Search name / বাংলা / scientific…",all:"All statuses",bd:"Bangladesh",global:"Global",
  hb:"Head–body",tail:"Tail",wt:"Weight",group:"Group",where:"Where",look:"How to recognise",diet:"Food & life",pop:"Numbers",
  fav:"Favourite",identifyNote:"Answer what you saw. This ranks the three species — it cannot confirm an ID, and a mixed group or hybrid can break every rule below.",
  face:"Face",head:"Head hair",region:"Where seen",level:"Mostly…",check:"Rank species",score:"score",
  faceOpts:[["spectacles","White rings around eyes / white mouth"],["black","Plain black face"],["unsure","Not sure"]],
  headOpts:[["cap","Black cap swept back"],["pale","Pale / orange all over"],["unsure","Not sure"]],
  regionOpts:[["northeast","Sylhet / Chattogram / Hill Tracts forest"],["madhupur","Madhupur / Tangail–Mymensingh forest"],["southwest","Keshabpur–Jashore village area"],["other","Elsewhere"]],
  levelOpts:[["canopy","Up in the trees"],["ground","On the ground / rooftops"],["unsure","Not sure"]],
  hybridNote:"As forests shrink, Phayre's and capped langurs meet more often. In six north-eastern forests (Lawachara, Satchari, Rema-Kalenga, Rajkandi, Patharia, Atora), researchers followed groups for five years (2018–2023): 8 of 98 groups were mixed, and a genetically confirmed hybrid was born in Satchari in 2023. Hybridisation can blur two already-rare species into one — a quiet extinction.",
  calc1:"Mixed-group share",mixed:"Mixed groups",total:"All groups",calc2:"Population decline",before:"Earlier count",after:"Later count",
  calcBtn:"Calculate",mixedOut:p=>p+"% of groups were mixed-species.",declineOut:p=>p>0?"A decline of "+p+"%.":p<0?"An increase of "+Math.abs(p)+"%." :"No change.",
  badInput:"Enter valid numbers (mixed cannot exceed total; earlier count must be above zero).",
  place:"Place (village / forest name)",species:"Species",date:"Date",count:"How many seen",add:"Add sighting",
  empty:"No sightings yet. Your log stays on this device only — nothing is uploaded, and exact locations are never shared.",
  exportBtn:"Export JSON",importBtn:"Import JSON",eraseBtn:"Erase all",eraseHint:"Type DELETE to erase the whole log:",
  added:"Sighting saved.",badSighting:"Check the place (2+ characters), a real past date, and a count of 1–500.",
  imported:"Import complete.",badImport:"Import failed — file must be a Langur BD export with valid entries only.",
  erased:"Log erased.",quizNote:"10 questions from the verified facts in this guide.",best:"Best score",
  right:"Correct.",wrong:"Not quite.",scoreLine:(a,b)=>"Score: "+a+" / "+b,
  foot:"Sources: Banglapedia “Langur”; IUCN Bangladesh Red List Vol. 2: Mammals (2015); Ahmed et al. 2024, International Journal of Primatology; Mongabay, 25 Oct 2024. Sizes are typical adult ranges. This guide works fully offline; sightings never leave your device. Never feed or approach wild langurs — protected under the Wildlife Act 2012."},
 bn:{sub:"বাংলাদেশের তিন হনুমান — অফলাইন মাঠ-নির্দেশিকা",tabs:["নির্দেশিকা","প্রজাতি","শনাক্তকরণ","সংকর পর্যবেক্ষণ","দেখার খাতা","কুইজ"],
  guideNote:"বাংলাদেশে হনুমান তিনটি, আর প্রতিটিই বিপদে। নিচের সংখ্যাগুলো কার্ডে উল্লিখিত উৎসের তারিখযুক্ত হিসাব — সরাসরি গণনা নয়।",
  timeline:"সময়রেখা",search:"নাম / English / বৈজ্ঞানিক নাম খুঁজুন…",all:"সব অবস্থা",bd:"বাংলাদেশ",global:"বিশ্ব",
  hb:"মাথা–দেহ",tail:"লেজ",wt:"ওজন",group:"দল",where:"কোথায়",look:"চেনার উপায়",diet:"খাদ্য ও জীবন",pop:"সংখ্যা",
  fav:"পছন্দ",identifyNote:"যা দেখেছেন তা বেছে নিন। এটি তিন প্রজাতিকে সাজিয়ে দেয় — শনাক্তকরণ নিশ্চিত করতে পারে না, আর মিশ্র দল বা সংকর হনুমান সব নিয়ম ভেঙে দিতে পারে।",
  face:"মুখ",head:"মাথার চুল",region:"কোথায় দেখেছেন",level:"মূলত…",check:"প্রজাতি সাজান",score:"স্কোর",
  faceOpts:[["spectacles","চোখে সাদা বলয় / সাদা মুখ"],["black","সাধারণ কালো মুখ"],["unsure","নিশ্চিত নই"]],
  headOpts:[["cap","পেছনে হেলানো কালো টুপি"],["pale","সারা গায়ে ফ্যাকাশে / কমলা"],["unsure","নিশ্চিত নই"]],
  regionOpts:[["northeast","সিলেট / চট্টগ্রাম / পার্বত্য অঞ্চলের বন"],["madhupur","মধুপুর / টাঙ্গাইল–ময়মনসিংহের বন"],["southwest","কেশবপুর–যশোরের গ্রাম্য এলাকা"],["other","অন্য কোথাও"]],
  levelOpts:[["canopy","গাছের ওপরে"],["ground","মাটিতে / ছাদে"],["unsure","নিশ্চিত নই"]],
  hybridNote:"বন সংকুচিত হওয়ায় চশমাপরা ও মুখপোড়া হনুমানের দেখা হচ্ছে বেশি। উত্তর-পূর্বের ছয় বনে (লাউয়াছড়া, সাতছড়ি, রেমা-কালেঙ্গা, রাজকান্দি, পাথারিয়া, আতোরা) গবেষকেরা পাঁচ বছর (২০১৮–২০২৩) দলগুলো অনুসরণ করেন: ৯৮টি দলের ৮টি ছিল মিশ্র, আর ২০২৩ সালে সাতছড়িতে জিনগতভাবে নিশ্চিত সংকর হনুমান জন্মায়। সংকরায়ণ দুটি বিরল প্রজাতিকে এক করে ফেলতে পারে — এক নীরব বিলুপ্তি।",
  calc1:"মিশ্র দলের হার",mixed:"মিশ্র দল",total:"মোট দল",calc2:"জনসংখ্যা হ্রাস",before:"আগের সংখ্যা",after:"পরের সংখ্যা",
  calcBtn:"হিসাব করুন",mixedOut:p=>bnDigits(p)+"% দলে দুই প্রজাতি ছিল।",declineOut:p=>p>0?"হ্রাস "+bnDigits(p)+"%।":p<0?"বৃদ্ধি "+bnDigits(Math.abs(p))+"%।":"কোনো পরিবর্তন নেই।",
  badInput:"সঠিক সংখ্যা দিন (মিশ্র দল মোটের বেশি হতে পারে না; আগের সংখ্যা শূন্যের বেশি হতে হবে)।",
  place:"জায়গা (গ্রাম / বনের নাম)",species:"প্রজাতি",date:"তারিখ",count:"কয়টি দেখেছেন",add:"খাতায় যোগ করুন",
  empty:"এখনো কোনো দেখা নথিভুক্ত হয়নি। খাতা শুধু এই ডিভাইসেই থাকে — কিছুই আপলোড হয় না, সঠিক অবস্থান কখনো ভাগ করা হয় না।",
  exportBtn:"JSON রপ্তানি",importBtn:"JSON আমদানি",eraseBtn:"সব মুছুন",eraseHint:"পুরো খাতা মুছতে DELETE লিখুন:",
  added:"দেখা সংরক্ষিত হয়েছে।",badSighting:"জায়গা (কমপক্ষে ২ অক্ষর), বাস্তব অতীত তারিখ আর ১–৫০০ সংখ্যা যাচাই করুন।",
  imported:"আমদানি সম্পন্ন।",badImport:"আমদানি ব্যর্থ — ফাইলটি Langur BD-এর রপ্তানি হতে হবে এবং সব নথি বৈধ হতে হবে।",
  erased:"খাতা মুছে ফেলা হয়েছে।",quizNote:"এই নির্দেশিকার যাচাইকৃত তথ্য থেকে ১০টি প্রশ্ন।",best:"সেরা স্কোর",
  right:"সঠিক।",wrong:"ঠিক হলো না।",scoreLine:(a,b)=>"স্কোর: "+bnDigits(a)+" / "+bnDigits(b),
  foot:"উৎস: বাংলাপিডিয়া “Langur”; আইইউসিএন বাংলাদেশ লাল তালিকা খণ্ড ২: স্তন্যপায়ী (২০১৫); Ahmed et al. 2024, International Journal of Primatology; Mongabay, ২৫ অক্টোবর ২০২৪। মাপ প্রাপ্তবয়স্কদের সাধারণ পরিসর। নির্দেশিকাটি সম্পূর্ণ অফলাইনে চলে; দেখার খাতা ডিভাইস ছাড়ে না। বুনো হনুমানকে কখনো খাবার দেবেন না বা কাছে যাবেন না — বন্যপ্রাণী আইন ২০১২-এ সুরক্ষিত।"}
};
let lang=localStorage.getItem("langur-lang")||"en";
let tab=0;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=n=>lang==="bn"?bnDigits(n):String(n);
const spName=s=>lang==="bn"?s.bn:s.en;
const statusTag=(label,code)=>`<span class="tag ${code.toLowerCase()}">${esc(label)}: ${code}</span>`;

function renderTabs(){
 const t=T[lang];
 $("hSub").textContent=t.sub;
 $("langBtn").textContent=lang==="en"?"বাংলা":"English";
 $("foot").textContent=t.foot;
 $("tabs").innerHTML=t.tabs.map((x,i)=>`<button class="${i===tab?"on":""}" data-tab="${i}">${esc(x)}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=+b.dataset.tab;render();});
}
function viewGuide(){
 const t=T[lang];
 return `<p class="note">${esc(t.guideNote)}</p>
 <div class="grid">${FACTS.map(f=>`<div class="card"><div class="big">${esc(num(f.big))}</div><p>${esc(lang==="bn"?f.bn:f.en)}</p><span class="tag">${esc(f.src)}</span></div>`).join("")}</div>
 <h2>${esc(t.timeline)}</h2><div class="grid">${TIMELINE.map(x=>`<div class="card"><div class="big">${esc(num(x.y))}</div><p>${esc(lang==="bn"?x.bn:x.en)}</p></div>`).join("")}</div>`;
}
function viewSpecies(){
 const t=T[lang];
 return `<label for="q">${esc(t.search)}</label><input id="q" type="search" placeholder="${esc(t.search)}">
 <label for="f">${esc(t.all)}</label><select id="f"><option value="all">${esc(t.all)}</option><option value="CR">CR</option><option value="EN">EN</option><option value="VU">VU</option><option value="LC">LC</option></select>
 <div class="row"></div><div id="list" class="grid"></div>`;
}
function speciesCards(list){
 const t=T[lang];
 const favs=JSON.parse(localStorage.getItem("langur-favs")||"[]");
 return list.map(s=>`<div class="card">
  <button class="fav" data-fav="${s.id}" aria-label="${esc(t.fav)}">${favs.includes(s.id)?"★":"☆"}</button>
  <h3>${esc(spName(s))}</h3><p><i>${esc(s.sci)}</i><br>${esc(lang==="bn"?s.localBn:s.localEn)}</p>
  ${statusTag(t.bd,s.bd)}${statusTag(t.global,s.global)}
  <p><b>${esc(t.hb)}:</b> ${num(s.hb[0])}–${num(s.hb[1])} cm · <b>${esc(t.tail)}:</b> ${num(s.tail[0])}–${num(s.tail[1])} cm<br>
  <b>${esc(t.wt)}:</b> ${num(s.wt[0])}–${num(s.wt[1])} kg · <b>${esc(t.group)}:</b> ${num(s.group[0])}–${num(s.group[1])}</p>
  <div class="bar" title="${esc(t.hb)}"><i style="width:${Math.round(s.hb[1]/79*100)}%"></i></div>
  <p><b>${esc(t.where)}:</b> ${esc(lang==="bn"?s.whereBn:s.whereEn)}</p>
  <p><b>${esc(t.look)}:</b> ${esc(lang==="bn"?s.idBn:s.idEn)}</p>
  <p><b>${esc(t.diet)}:</b> ${esc(lang==="bn"?s.dietBn:s.dietEn)}</p>
  <p><b>${esc(t.pop)}:</b> ${esc(lang==="bn"?s.popBn:s.popEn)}</p></div>`).join("");
}
function wireSpecies(){
 const draw=()=>{
  $("list").innerHTML=speciesCards(searchSpecies($("q").value,$("f").value));
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{
   let favs=JSON.parse(localStorage.getItem("langur-favs")||"[]");
   favs=favs.includes(b.dataset.fav)?favs.filter(x=>x!==b.dataset.fav):[...favs,b.dataset.fav];
   localStorage.setItem("langur-favs",JSON.stringify(favs));draw();
  });
 };
 $("q").oninput=draw;$("f").onchange=draw;draw();
}
function opts(list){return list.map(([v,l])=>`<option value="${v}">${esc(l)}</option>`).join("");}
function viewIdentify(){
 const t=T[lang];
 return `<p class="note">${esc(t.identifyNote)}</p>
 <label for="face">${esc(t.face)}</label><select id="face">${opts(t.faceOpts)}</select>
 <label for="head">${esc(t.head)}</label><select id="head">${opts(t.headOpts)}</select>
 <label for="region">${esc(t.region)}</label><select id="region">${opts(t.regionOpts)}</select>
 <label for="level">${esc(t.level)}</label><select id="level">${opts(t.levelOpts)}</select>
 <div class="row"><button class="btn" id="check">${esc(t.check)}</button></div><div id="res" class="grid"></div>`;
}
function wireIdentify(){
 const t=T[lang];
 $("check").onclick=()=>{
  const ranked=identify($("face").value,$("head").value,$("region").value,$("level").value);
  $("res").innerHTML=ranked.map(r=>{
   const s=SPECIES.find(x=>x.id===r.id);
   return `<div class="card"><h3>${esc(spName(s))}</h3><p><i>${esc(s.sci)}</i></p><div class="big">${num(r.score)}</div><p>${esc(t.score)} · ${esc(lang==="bn"?s.idBn:s.idEn)}</p></div>`;
  }).join("");
 };
}
function viewHybrid(){
 const t=T[lang];
 return `<p class="note">${esc(t.hybridNote)}</p>
 <h2>${esc(t.calc1)}</h2>
 <label for="mixed">${esc(t.mixed)}</label><input id="mixed" type="number" value="8" min="0">
 <label for="total">${esc(t.total)}</label><input id="total" type="number" value="98" min="1">
 <div class="row"><button class="btn" id="calcMixed">${esc(t.calcBtn)}</button></div><p id="mixedOut"></p>
 <h2>${esc(t.calc2)}</h2>
 <label for="before">${esc(t.before)}</label><input id="before" type="number" value="246" min="1">
 <label for="after">${esc(t.after)}</label><input id="after" type="number" value="204" min="0">
 <div class="row"><button class="btn" id="calcDecline">${esc(t.calcBtn)}</button></div><p id="declineOut"></p>`;
}
function wireHybrid(){
 const t=T[lang];
 $("calcMixed").onclick=()=>{
  const p=mixedPct($("mixed").value,$("total").value);
  $("mixedOut").innerHTML=p===null?`<span class="err">${esc(t.badInput)}</span>`:`<span class="ok">${esc(t.mixedOut(p))}</span>`;
 };
 $("calcDecline").onclick=()=>{
  const p=declinePct($("before").value,$("after").value);
  $("declineOut").innerHTML=p===null?`<span class="err">${esc(t.badInput)}</span>`:`<span class="ok">${esc(t.declineOut(p))}</span>`;
 };
}
const todayStr=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
const loadLog=()=>{try{return JSON.parse(localStorage.getItem("langur-log")||"[]");}catch{return[];}};
function viewLog(){
 const t=T[lang];
 return `<label for="place">${esc(t.place)}</label><input id="place" maxlength="80">
 <label for="species">${esc(t.species)}</label><select id="species">${SPECIES.map(s=>`<option value="${s.id}">${esc(spName(s))}</option>`).join("")}</select>
 <label for="date">${esc(t.date)}</label><input id="date" type="date" value="${todayStr()}">
 <label for="count">${esc(t.count)}</label><input id="count" type="number" value="1" min="1" max="500">
 <div class="row"><button class="btn" id="add">${esc(t.add)}</button></div><p id="msg"></p>
 <div id="list" class="grid"></div>
 <div class="row"><button class="btn alt" id="exportBtn">${esc(t.exportBtn)}</button>
 <label class="btn alt" for="importFile" style="margin:0">${esc(t.importBtn)}</label>
 <input id="importFile" type="file" accept="application/json" hidden></div>
 <label for="eraseText">${esc(t.eraseHint)}</label><input id="eraseText">
 <div class="row"><button class="btn danger" id="eraseBtn">${esc(t.eraseBtn)}</button></div>`;
}
function wireLog(){
 const t=T[lang];
 const draw=()=>{
  const log=loadLog();
  $("list").innerHTML=log.length?log.map((s,i)=>{
   const sp=SPECIES.find(x=>x.id===s.species);
   return `<div class="card"><h3>${esc(s.place)}</h3><p>${esc(sp?spName(sp):s.species)} · ${esc(num(s.date))} · ×${num(s.count)}</p><button class="btn alt" data-del="${i}">✕</button></div>`;
  }).join(""):`<p class="note">${esc(t.empty)}</p>`;
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{
   const log=loadLog();log.splice(+b.dataset.del,1);
   localStorage.setItem("langur-log",JSON.stringify(log));draw();
  });
 };
 $("add").onclick=()=>{
  const s={place:$("place").value.trim(),species:$("species").value,date:$("date").value,count:+$("count").value};
  if(!validSighting(s,todayStr())){$("msg").innerHTML=`<span class="err">${esc(t.badSighting)}</span>`;return;}
  const log=loadLog();log.unshift(s);localStorage.setItem("langur-log",JSON.stringify(log));
  $("msg").innerHTML=`<span class="ok">${esc(t.added)}</span>`;$("place").value="";draw();
 };
 $("exportBtn").onclick=()=>{
  const blob=new Blob([JSON.stringify({app:"langur-bd",sightings:loadLog()},null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="langur-bd-sightings.json";a.click();
  URL.revokeObjectURL(a.href);
 };
 $("importFile").onchange=async e=>{
  try{
   const data=JSON.parse(await e.target.files[0].text());
   if(data.app!=="langur-bd"||!Array.isArray(data.sightings)||!data.sightings.every(s=>validSighting(s,todayStr())))throw 0;
   localStorage.setItem("langur-log",JSON.stringify(data.sightings));
   $("msg").innerHTML=`<span class="ok">${esc(t.imported)}</span>`;draw();
  }catch{$("msg").innerHTML=`<span class="err">${esc(t.badImport)}</span>`;}
 };
 $("eraseBtn").onclick=()=>{
  if($("eraseText").value!=="DELETE")return;
  localStorage.removeItem("langur-log");$("eraseText").value="";
  $("msg").innerHTML=`<span class="ok">${esc(t.erased)}</span>`;draw();
 };
 draw();
}
function viewQuiz(){
 const t=T[lang];
 const best=localStorage.getItem("langur-best");
 return `<p class="note">${esc(t.quizNote)}${best!==null?" · "+esc(t.best)+": "+num(best)+"/"+num(QUIZ.length):""}</p>
 <div id="quiz">${QUIZ.map((q,qi)=>`<div class="q card"><h3>${num(qi+1)}. ${esc(lang==="bn"?q.qBn:q.qEn)}</h3>
 ${(lang==="bn"?q.optsBn:q.optsEn).map((o,oi)=>`<button data-q="${qi}" data-o="${oi}">${esc(o)}</button>`).join("")}
 <p class="x" hidden></p></div>`).join("")}</div><p id="score"></p>`;
}
function wireQuiz(){
 const t=T[lang];let answered=0,score=0;
 document.querySelectorAll("#quiz button").forEach(b=>b.onclick=()=>{
  const q=QUIZ[+b.dataset.q],card=b.closest(".q");
  if(card.dataset.done)return;card.dataset.done=1;answered++;
  const right=+b.dataset.o===q.a;if(right)score++;
  card.querySelectorAll("button").forEach((x,i)=>{if(i===q.a)x.classList.add("right");else if(x===b)x.classList.add("wrong");});
  const x=card.querySelector(".x");x.hidden=false;
  x.textContent=(right?t.right:t.wrong)+" "+(lang==="bn"?q.xBn:q.xEn);
  if(answered===QUIZ.length){
   $("score").innerHTML=`<span class="ok">${esc(t.scoreLine(score,QUIZ.length))}</span>`;
   const best=+(localStorage.getItem("langur-best")||0);
   if(score>best)localStorage.setItem("langur-best",String(score));
  }
 });
}
const VIEWS=[viewGuide,viewSpecies,viewIdentify,viewHybrid,viewLog,viewQuiz];
const WIRES=[null,wireSpecies,wireIdentify,wireHybrid,wireLog,wireQuiz];
function render(){renderTabs();$("app").innerHTML=VIEWS[tab]();if(WIRES[tab])WIRES[tab]();}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("langur-lang",lang);render();};
render();
}
