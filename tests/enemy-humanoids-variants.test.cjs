const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const html=read('html/enemigos.html');
const data=JSON.parse(html.match(/<script[^>]+id="enemy-worlds-data"[^>]*>(.*?)<\/script>/s)[1]);
class Node{
 constructor(tag='div'){this.tagName=tag.toUpperCase();this._text='';this.children=[];this.attrs={};this.scrollCount=0}
 get textContent(){return this._text+this.children.map(c=>c.textContent).join('')}
 set textContent(v){this._text=String(v);this.children=[]}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes;this._text=''}
 setAttribute(k,v){this.attrs[k]=String(v)}
 addEventListener(){}
 scrollIntoView(){this.scrollCount++}
 click(){this.onclick?.()}
}
const ids=['enemy-heading','enemy-intro','enemy-world-title','boss-title','boss-link','world-link','enemy-list','boss-list','enemy-worlds-data','bosses','world-enemies','page-top','back-to-top'];
const nodes=Object.fromEntries(ids.map(id=>[id,new Node()]));
nodes['enemy-worlds-data'].textContent=JSON.stringify(data);
const walk=(n,fn)=>fn(n)?n:n.children.map(c=>walk(c,fn)).find(Boolean);
const document={getElementById:k=>nodes[k]||walk(nodes['enemy-list'],n=>n.id===k),createElement:t=>new Node(t),documentElement:{}};
const handlers={};
const window={scrollY:0,addEventListener:(name,fn)=>handlers[name]=fn};
const location={hash:'#bosses',search:''};
const ctx=vm.createContext({window,document,URLSearchParams,location,localStorage:{getItem:()=> 'es'}});
for(const script of ['js/tg-language.js','js/enemy-catalog.js','js/enemigos.js'])vm.runInContext(read(script),ctx);
assert.equal(nodes.bosses.scrollCount,1);
assert.equal(nodes['back-to-top'].hidden,true);
window.scrollY=750;handlers.scroll();assert.equal(nodes['back-to-top'].hidden,false);
assert.equal(nodes['back-to-top'].attrs['aria-label'],'Volver al inicio de la página');
location.hash='#page-top';handlers.hashchange();assert.equal(nodes['page-top'].scrollCount,1);
window.scrollY=0;handlers.scroll();assert.equal(nodes['back-to-top'].hidden,true);
assert.match(html,/id="page-top"/);
assert.match(html,/href="html\/enemigos\.html#page-top"/);
assert.doesNotMatch(read('html/mundos.html'),/href="html\/enemigos\.html"/);
assert.match(read('html/videojuego.html'),/href="html\/enemigos\.html"/);
assert.match(read('js/enemy-catalog.js'),/html\/enemigos\.html#enemy-/);

const base=new URL(html.match(/<base href="([^"]+)"/)[1],'https://example.com/TechGuardians/html/enemigos.html');
for(const [id,hash] of [['boss-link','bosses'],['world-link','world-enemies']]){
 const href=html.match(new RegExp('href="([^"]+)" id="'+id+'"'))[1];
 assert.equal(new URL(href,base).href,'https://example.com/TechGuardians/html/enemigos.html#'+hash);
}
location.hash='#world-enemies';handlers.hashchange();assert.equal(nodes['world-enemies'].scrollCount,1);
const card=id=>nodes['enemy-list'].children.find(c=>c.id==='enemy-'+id);
const main=c=>c.children[0].children[0],row=c=>c.children.find(n=>n.className==='variant-row');
const namedEnemies=[["robot","Servo Rogue"],["cyber","Cyber Breach Phantom"],["qa","Defect Marauder"],["support","Ticket Saboteur"],["fullstack","Stack Corruptor"],["nano","Nano Hexa Drone"],["devops","Pipeline Breaker"],["scrum","Project Blocker"],["ai","Neural Rogue"],["digital","Digital Disruptor"],["telecom","Signal Jammer"],["quantum","Quantum Rift"],["process","Process Chaos Titan"],["ml","Model Drift Drone"],["startup","Idea Hijacker"],["governance","Policy Override"],["public","Regulatory Enforcer"],["skills","Conflict Drone"],["fintech","Fintech Fraud Bot"],["gametech","Game Glitch Drone"],["recruiter","Talent Filter X"],["audit","Audit Trace Phantom"],["xr","Reality Glitch X"],["greentech","Eco Flux Ravager"],["biotech","Genome Mutator"],["sales","Deal Hijacker"],["consulting","Deadline Distorter"],["enterprise","Systems Overwatch"],["iot","Sensor Grid Titan"],["medtech","Rogue Medic"],["sporttech","Goalbreaker Drone"],["psytech","Mind Mirage"],["safetytech","Hazard Titan"],["legaltech","Verdict Phantom"],["edutech","Knowledge Corruptor"],["energy","Carbon Overlord"],["geotechnology","Geo Rift Wraith"],["buildtech","Blueprint Crusher"],["musictech","Sonic Distortion"],["actingtech","Screen Trickster"],["foodtech","Biohazard Chef"],["techtoys","Patchwork Menace"],["insuretech","Risk Reaper"]];
const fileOf=name=>name.toLowerCase().replace(/ /g,'-')+'.webp';
for(const [kind,name] of namedEnemies){
 const c=card(kind),file=fileOf(name);
 assert.equal(window.TGEnemies.roster[kind].name,name);
 assert.equal(window.TGEnemies.roster[kind].file,file);
 assert.ok(c.children.some(n=>n.tagName==='H3'&&n.textContent===name));
 assert.ok(main(c).src.includes(file));assert.ok(main(c).alt.startsWith(name));assert.ok(!window.TGEnemies.roster[kind].procedural);
 const bytes=fs.readFileSync(path.join(__dirname,'..','juego','assets','enemies',file));assert.equal(bytes.toString('ascii',8,12),'WEBP');
 if(['robot','cyber','recruiter','xr','greentech'].includes(kind)){assert.equal(bytes.toString('ascii',12,16),'VP8X');assert.ok(bytes[20]&0x10,'alpha flag present')}
}
const sports=card('sporttech');const choices=row(sports).children;
assert.equal(choices.length,4);
const sportNames=['Goalbreaker Drone','Hoop Havoc','Gridiron Crusher','Diamond Striker'];
for(const [i,name] of sportNames.entries()){
 choices[i].click();assert.ok(main(sports).src.includes(fileOf(name)));
 assert.ok(sports.children.some(n=>n.tagName==='H3'&&n.textContent===name));
 choices.forEach((b,j)=>assert.equal(b.attrs['aria-pressed'],String(i===j)));
}
handlers['tg-language-change']({detail:'de'});assert.ok(main(card('sporttech')).src.includes('diamond-striker.webp'));
assert.equal(nodes['back-to-top'].attrs['aria-label'],'Zum Seitenanfang');
const sales=card('sales'),biotech=card('biotech');
assert.equal(row(sales),undefined,'sales only has its own enemy');
assert.equal(row(biotech),undefined);
assert.ok(main(sales).src.includes('deal-hijacker.webp'));
assert.ok(main(biotech).src.includes('genome-mutator.webp'));
assert.deepEqual(data.slice(2,45).map(w=>w.id),namedEnemies.map(([kind])=>kind));
assert.equal(new Set(namedEnemies.map(([,name])=>name)).size,43);
location.hash='#enemy-robot';handlers.hashchange();assert.equal(card('robot').scrollCount,1);
// Run the actual sprite loader and rendering function with instrumented images and Canvas.
const game=read('juego/js/game.js'),drawn=[];
const renderCtx=vm.createContext({Image:class {constructor(){this.complete=true;this.naturalWidth=1254;this.naturalHeight=1254}},worlds:['data','aero',...namedEnemies.map(([kind])=>kind)].map(kind=>({kind})),worldAssetNumber:Array.from({length:45},(_,i)=>i+1),stage:0,tick:0,g:{save(){},restore(){},translate(){},scale(){},drawImage(im){drawn.push(im.src)}},imageReady:im=>!!im?.complete,finalEnemyArt:()=>false});
const registry=game.slice(game.indexOf('const namedWorldEnemyFiles='),game.indexOf('function drawEnemy('));
const basicDraw=game.slice(game.indexOf('function drawEnemy('),game.indexOf('function drawEnemy(')+game.slice(game.indexOf('function drawEnemy(')).indexOf('\nfunction '));
const loader=game.slice(game.indexOf('const humanoidWorldEnemyFiles='),game.indexOf('const heroAnimationSheets='));
const finalRoster=game.slice(game.indexOf('const finalEnemyRoster=[];'),game.indexOf('function finalEnemyArt('));
const draw=game.slice(game.indexOf('function themedEnemy(e)'),game.indexOf('// Mundo final: recursos'));
vm.runInContext(read('juego/js/sport-tech.js'),renderCtx);
vm.runInContext(registry+'\n'+basicDraw+'\n'+loader+'\n'+draw+'\n'+finalRoster+'\nthis.test={canonicalWorldSprite,themedEnemy,drawEnemy,humanoidWorldEnemySprites,finalEnemyRoster,sportPath,setSport:key=>{selectedSport=key}};',renderCtx);
for(const [i,[kind,name]] of namedEnemies.entries()){
 const index=i+2;renderCtx.stage=index;
 const f=fileOf(name);
 assert.equal(renderCtx.test.canonicalWorldSprite('enemies',index+1,kind),f);
 assert.ok(renderCtx.test.finalEnemyRoster[index].src.includes(f));
 if(['qa','support'].includes(kind)){
  assert.equal(renderCtx.test.themedEnemy({x:0,y:0,scale:1,variant:0}),false);
  renderCtx.test.drawEnemy(0,0,kind,0,1);
 }else{
  assert.equal(renderCtx.test.themedEnemy({x:0,y:0,scale:1,variant:0}),true);
 }
 assert.ok(drawn.at(-1).includes(f));
 if(['sales','biotech'].includes(kind)){
  assert.equal(renderCtx.test.themedEnemy({x:0,y:0,scale:1,variant:1}),true);
  assert.ok(drawn.at(-1).includes(f),'all enemy instances use the assigned world sprite');
 }
 if(['robot','cyber'].includes(kind)){
  renderCtx.test.humanoidWorldEnemySprites[kind].complete=false;
  assert.equal(renderCtx.test.themedEnemy({x:0,y:0,scale:1,variant:0}),false,'fallback if decode incomplete');
 }
}
for(const [i,key] of ['soccer','nba','nfl','mlb'].entries()){
 renderCtx.stage=32;renderCtx.test.setSport(key);
 assert.equal(renderCtx.test.themedEnemy({x:0,y:0,scale:1,variant:0}),true);
 assert.ok(drawn.at(-1).includes(fileOf(sportNames[i])));
 assert.ok(renderCtx.test.sportPath('backgrounds',key).includes('sport-'+key+'.webp'));
 assert.ok(renderCtx.test.sportPath('artifacts',key).includes('sport-'+key+'.webp'));
}
console.log('PASS: 43 named sprites across worlds 3–45, game and final roster, 4 named sports variants, biotech and sales separated, localized back-to-top scroll, no redundant worlds link.');
