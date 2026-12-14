const assert=require("assert");
const {SPECIES,FACTS,TIMELINE,QUIZ,bnDigits,searchSpecies,identify,declinePct,mixedPct,validDate,validSighting}=require("../js/app.js");
let pass=0;const check=(name,fn)=>{fn();pass++;console.log("ok",name);};

check("3 species with unique ids",()=>{assert.strictEqual(SPECIES.length,3);assert.strictEqual(new Set(SPECIES.map(s=>s.id)).size,3);});
check("statuses: phayre CR/EN, capped EN/VU, grey EN/LC",()=>{
 const by=id=>SPECIES.find(s=>s.id===id);
 assert.deepStrictEqual([by("phayre").bd,by("phayre").global],["CR","EN"]);
 assert.deepStrictEqual([by("capped").bd,by("capped").global],["EN","VU"]);
 assert.deepStrictEqual([by("grey").bd,by("grey").global],["EN","LC"]);});
check("size ranges ordered and tail longer than body max for phayre/capped",()=>{
 for(const s of SPECIES){assert.ok(s.hb[0]<s.hb[1]&&s.tail[0]<s.tail[1]&&s.wt[0]<s.wt[1]&&s.group[0]<s.group[1]);}
 assert.ok(SPECIES[0].tail[1]>SPECIES[0].hb[1]);assert.ok(SPECIES[1].tail[1]>SPECIES[1].hb[1]);});
check("6 facts, 5 timeline, bilingual everywhere",()=>{
 assert.strictEqual(FACTS.length,6);assert.strictEqual(TIMELINE.length,5);
 for(const f of FACTS)assert.ok(f.en&&f.bn&&f.src);
 for(const s of SPECIES)assert.ok(s.en&&s.bn&&s.sci&&s.whereEn&&s.whereBn&&s.popEn&&s.popBn);});
check("bnDigits converts",()=>assert.strictEqual(bnDigits("376 / 2023"),"৩৭৬ / ২০২৩"));
check("search EN, BN, scientific",()=>{
 assert.strictEqual(searchSpecies("capped","all").length,1);
 assert.strictEqual(searchSpecies("চশমাপরা","all")[0].id,"phayre");
 assert.strictEqual(searchSpecies("entellus","all")[0].id,"grey");
 assert.strictEqual(searchSpecies("hanuman","all").length,3);});
check("status filter",()=>{
 assert.strictEqual(searchSpecies("","CR").length,1);
 assert.strictEqual(searchSpecies("","EN").length,3);
 assert.strictEqual(searchSpecies("","LC").length,1);});
check("identify spectacles+northeast+canopy -> phayre first",()=>{
 assert.strictEqual(identify("spectacles","unsure","northeast","canopy")[0].id,"phayre");});
check("identify cap+madhupur -> capped first",()=>{
 assert.strictEqual(identify("unsure","cap","madhupur","canopy")[0].id,"capped");});
check("identify black+southwest+ground -> grey first",()=>{
 assert.strictEqual(identify("black","pale","southwest","ground")[0].id,"grey");});
check("identify all unsure -> all zero, 3 ranked",()=>{
 const r=identify("unsure","unsure","other","unsure");
 assert.strictEqual(r.length,3);assert.ok(r.every(x=>x.score===0));});
check("decline 246->204 = 17.1%",()=>assert.strictEqual(declinePct(246,204),17.1));
check("decline guards",()=>{
 assert.strictEqual(declinePct(0,5),null);assert.strictEqual(declinePct("x",5),null);
 assert.strictEqual(declinePct(100,-1),null);assert.strictEqual(declinePct(100,150),-50);});
check("mixed 8/98 = 8.2%",()=>assert.strictEqual(mixedPct(8,98),8.2));
check("mixed guards",()=>{
 assert.strictEqual(mixedPct(99,98),null);assert.strictEqual(mixedPct(1,0),null);assert.strictEqual(mixedPct(-1,98),null);});
check("validDate rejects impossible and future",()=>{
 assert.strictEqual(validDate("2026-12-14","2026-12-14"),true);
 assert.strictEqual(validDate("2026-02-30","2026-12-14"),false);
 assert.strictEqual(validDate("2026-12-15","2026-12-14"),false);
 assert.strictEqual(validDate("14-12-2026","2026-12-14"),false);
 assert.strictEqual(validDate("1899-01-01","2026-12-14"),false);});
check("validSighting strict",()=>{
 const ok={place:"Satchari",species:"phayre",date:"2026-12-01",count:6};
 assert.strictEqual(validSighting(ok,"2026-12-14"),true);
 assert.strictEqual(validSighting({...ok,place:"x"},"2026-12-14"),false);
 assert.strictEqual(validSighting({...ok,species:"golden"},"2026-12-14"),false);
 assert.strictEqual(validSighting({...ok,count:0},"2026-12-14"),false);
 assert.strictEqual(validSighting({...ok,count:2.5},"2026-12-14"),false);
 assert.strictEqual(validSighting(null,"2026-12-14"),false);});
check("quiz: 10 bilingual, 4 options, valid answer index",()=>{
 assert.strictEqual(QUIZ.length,10);
 for(const q of QUIZ){assert.ok(q.qEn&&q.qBn&&q.xEn&&q.xBn);
  assert.strictEqual(q.optsEn.length,4);assert.strictEqual(q.optsBn.length,4);
  assert.ok(q.a>=0&&q.a<4);}});
check("no prices or phone numbers in data",()=>{
 const blob=JSON.stringify({SPECIES,FACTS,QUIZ});
 assert.ok(!/৳|Tk\s?\d|\+8801/.test(blob));});
console.log(`\n${pass}/${pass} passed`);
