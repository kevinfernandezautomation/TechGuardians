const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const source=read('juego/js/game.js'),html=read('juego/html/game.html');
const noop=()=>{};
class Elem{
 constructor(tag='div'){this.tagName=tag.toUpperCase();this._text='';this.children=[];this.style={setProperty:noop};this.dataset={};this.attrs={};this.className='';this.value='';this.parentElement=null;this.classList={add:(...v)=>{this.className=[...new Set([...this.className.split(/\s+/),...v])].join(' ').trim()},remove:(...v)=>{this.className=this.className.split(/\s+/).filter(a=>!v.includes(a)).join(' ')},contains:v=>this.className.split(/\s+/).includes(v),toggle:(v,on)=>{const yes=on===undefined?!this.classList.contains(v):on;yes?this.classList.add(v):this.classList.remove(v);return yes}}}
 get textContent(){return this._text+this.children.map(c=>c.textContent).join('')}
 set textContent(v){this._text=String(v??'');this.replaceChildren()}
 get childElementCount(){return this.children.length}
 get firstChild(){return this.children[0]??null}
 append(...nodes){for(let n of nodes){if(typeof n==='string'){const t=new Elem('#text');t._text=n;n=t}if(n.parentElement)n.parentElement.children=n.parentElement.children.filter(x=>x!==n);n.parentElement=this;this.children.push(n)}}
 prepend(...nodes){this.append(...nodes);this.children.unshift(...this.children.splice(-nodes.length))}
 replaceChildren(...nodes){for(const n of this.children)n.parentElement=null;this.children=[];if(nodes.length){this._text='';this.append(...nodes)}}
 insertBefore(n,b){this.append(n);this.children=this.children.filter(x=>x!==n);const i=this.children.indexOf(b);this.children.splice(i<0?this.children.length:i,0,n)}
 setAttribute(k,v){this.attrs[k]=String(v);if(k==='id')this.id=String(v);if(k==='class')this.className=String(v)}
 getAttribute(k){return this.attrs[k]??this[k]??null}
 removeAttribute(k){delete this.attrs[k];delete this[k]}
 addEventListener(){}focus(){}blur(){}scrollIntoView(){}
 getBoundingClientRect(){return {left:0,top:0,width:960,height:540}}
 click(){if(!this.disabled)this.onclick?.()}
 matches(s){s=s.trim();if(s.startsWith('#'))return this.id===s.slice(1);if(s.startsWith('.'))return this.classList.contains(s.slice(1));if(s.startsWith('['))return false;return this.tagName.toLowerCase()===s.toLowerCase()}
 querySelectorAll(s){const seg=s.trim().split(/\s+/),all=this.children.flatMap(n=>[n,...n.querySelectorAll('*')]);if(s==='*')return all;if(seg.length>1)return all.filter(n=>n.matches(seg[0])).flatMap(n=>n.querySelectorAll(seg.slice(1).join(' ')));return all.filter(n=>n.matches(s))}
 querySelector(s){return this.querySelectorAll(s)[0]||null}
}
const elements=new Map(),body=new Elem('body'),documentElement=new Elem('html');
for(const id of [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])){const el=new Elem();el.id=id;elements.set(id,el);body.append(el)}
for(const name of ['shell','controls','game-header-links']){const el=new Elem();el.className=name;body.append(el)}
for(const id of ['power','defend','special-attack']){const el=new Elem('span');el.className='control-status';elements.get(id)?.append(el)}
for(const [id,node] of elements)if(/^hud-.+-value$/.test(id)){const wrapper=new Elem('span');wrapper.append(node);body.append(wrapper)}
const cookie=elements.get('cookie-note');if(cookie)cookie.append(new Elem('p'));
const item=elements.get('game');item.getContext=()=>new Proxy({},{get:()=>noop,set:()=>true});
const doc={body,documentElement,activeElement:null,fullscreenEnabled:false,getElementById:id=>body.querySelector('#'+id)||elements.get(id)||null,createElement:t=>new Elem(t),createTextNode:v=>{const el=new Elem('#text');el._text=String(v);return el},querySelector:s=>body.querySelector(s),querySelectorAll:s=>body.querySelectorAll(s),addEventListener:noop};
function storage(){const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}}
const localStorage=storage(),sessionStorage=storage(),url=new URL('https://example.com/TechGuardians/juego/html/game.html?world=final&lang=es');
class FakeImage{constructor(){this.complete=false;this.naturalWidth=0;this.naturalHeight=0}getAttribute(k){return this[k]}}
const ctx=vm.createContext({document:doc,Image:FakeImage,localStorage,sessionStorage,location:{href:url.href,search:url.search},URL,URLSearchParams,history:{replaceState:noop},performance:{now:()=>0},setTimeout:()=>0,clearTimeout:noop,setInterval:()=>0,clearInterval:noop,requestAnimationFrame:noop,navigator:{},innerWidth:960,innerHeight:540,console,addEventListener:noop,matchMedia:()=>({matches:false,addListener:noop,addEventListener:noop}),getComputedStyle:()=>({})});
ctx.window=ctx;ctx.globalThis=ctx;
for(const m of html.matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"/g)){const script=path.posix.normalize('juego/'+m[1]);if(script==='juego/js/game.js')continue;vm.runInContext(read(script),ctx,{filename:script})}
// The test runs the actual initialization and menu code with a synthetic DOM. It
// exposes private state only in this in-memory test copy, and disables animation.
const instrument=source.replace('menu();loop();\n})();',`menu();window.__test={snapshot:()=>({stage,selectedWorld,adventureMode,difficulty,lives,items:items.length,enemies:enemies.length,boss:boss&&{hp:boss.hp,maxHp:boss.maxHp},question:activeFinalBossQuestion,bossQuiz,sceneState,score}),goTo:step=>{menuStep=step;menu()},requestedWorldIndex,pickerWorldLabel,finalQuestionWorldIndex,worldImageForPicker,setDifficulty:d=>{difficulty=d;menu()},setBossHp:v=>boss.hp=v,hitFinalBoss,bossAnswer,finishBoss,menu,resetCampaign:()=>{adventureMode='all';selectedWorld=0;menu()},setLang:setGameLanguage,finalPath:()=>finalWorldAssets.enemy.src};\n})();`);
assert.notEqual(instrument,source);
vm.runInContext(instrument,ctx,{filename:'game.js'});
const t=ctx.__test;assert.ok(t);
assert.equal(t.snapshot().selectedWorld,47);assert.equal(t.snapshot().adventureMode,'single');
assert.equal(t.requestedWorldIndex('nexus-omega'),47);assert.equal(t.requestedWorldIndex('english'),36); // EduTech index follows the consolidated catalog
assert.equal(t.worldImageForPicker(47,undefined),'assets/backgrounds/final-fondo.webp');
assert.equal(t.pickerWorldLabel(47),'NEXUS OMEGA · batalla final');
assert.equal(new Set(Array.from({length:5},(_,i)=>t.finalQuestionWorldIndex(i))).size,5);
assert.ok(t.finalPath().startsWith('assets/enemies/final-enemigo.webp'));
t.goTo(1);
const select=doc.getElementById('tg-world-list');assert.ok(select);
assert.equal(select.children.length,48);assert.equal(select.children.at(-1).value,'47');assert.match(select.children.at(-1).textContent,/NEXUS OMEGA/);
assert.equal(select.value,'47');
select.value='0';select.onchange();assert.equal(t.snapshot().selectedWorld,0);
const nextSelect=doc.getElementById('tg-world-list');nextSelect.value='47';nextSelect.onchange();assert.equal(t.snapshot().selectedWorld,47);
t.goTo(2);assert.match(elements.get('panel').textContent,/Desafío multidisciplinario/);
const panel=elements.get('panel');
const checkpointKey='techGuardiansGameBossCheckpointV6',checkpoint=JSON.stringify({catalogVersion:47,checkpoint:true,stage:5,score:800,lives:3,difficulty:'easy',avatar:'kira'});
localStorage.setItem(checkpointKey,checkpoint);
for(const [d,lifeCount,enemyCount] of [['easy',3,2],['normal',3,5],['hard',2,10]]){
 t.setDifficulty(d);t.goTo(7);const play=panel.querySelector('.start-adventure');assert.ok(play);play.click();const snap=t.snapshot();
 assert.equal(snap.stage,47);assert.equal(snap.adventureMode,'single');assert.equal(snap.lives,lifeCount);assert.equal(snap.enemies,enemyCount);assert.equal(snap.items,5);assert.ok(snap.boss.hp>1);assert.equal(snap.sceneState,'playing');
 // Advance to the existing boss's final quiz and solve all five questions.
 t.hitFinalBoss();assert.equal(t.snapshot().boss.hp,snap.boss.hp-1);t.setBossHp(1);t.hitFinalBoss();const seen=new Set();
 for(let i=0;i<5;i++){const q=t.snapshot().question;assert.ok(q?.q?.length&&q?.a?.length&&Number.isInteger(q.correct));assert.ok(q._localeWorld);seen.add(q._localeWorld);t.bossAnswer(q.correct);}
 assert.equal(seen.size,5);assert.equal(t.snapshot().boss.hp,0);assert.equal(t.snapshot().bossQuiz,5);assert.match(panel.textContent,/NEXUS OMEGA/);assert.doesNotMatch(panel.textContent,/Superaste los 47 mundos/);assert.equal(localStorage.getItem(checkpointKey),checkpoint);
 // Replay directly into the final battle, not into world one.
 const replay=panel.querySelector('.actions').children[0];replay.click();assert.equal(t.snapshot().stage,47);assert.equal(t.snapshot().lives,lifeCount);assert.ok(t.snapshot().boss.hp>1);
}
const stored=JSON.parse(localStorage.getItem('tg-game-final-medals-v1'));assert.deepEqual(stored['47'],{easy:true,normal:true,hard:true});
t.resetCampaign();t.goTo(1);const direct=panel.querySelectorAll('button').find(b=>b.textContent==='NEXUS OMEGA · batalla final');assert.ok(direct);direct.click();assert.equal(t.snapshot().selectedWorld,47);assert.equal(t.snapshot().adventureMode,'single');t.setLang('de');t.menu();assert.match(t.pickerWorldLabel(47),/Endkampf/);t.setLang('es');t.resetCampaign();t.goTo(7);panel.querySelector('.start-adventure').click();assert.equal(t.snapshot().stage,0);assert.equal(t.snapshot().adventureMode,'all');assert.equal(t.snapshot().boss,null);
assert.ok(read('js/enemigos.js').match(/playURL\('final',lang\)/g).length===2);
assert.match(read('html/videojuego.html'),/id="play-final" href="juego\/html\/game.html\?world=final"/);
console.log('PASS: direct final selection + links, playable final arena, 3 difficulty modes, 5 distinct localized quiz domains, victory and replay, medals, campaign checkpoint retained.');
