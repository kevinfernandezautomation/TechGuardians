const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const s=fs.readFileSync('juego/js/game.js','utf8');
const start=s.indexOf('function jumpCapacityMultiplier()');
const c=vm.createContext({worlds:Array(47),stage:0,actingPlay:()=>false,cheirysPlay:()=>false});
vm.runInContext(s.slice(start,s.indexOf('\n',start)),c);
const G=464,H=540,w=35,h=52;
const layout=vm.runInNewContext(s.slice(s.indexOf('platforms=[{x:0,y:G'),s.indexOf('const spots='))+s.slice(s.indexOf('platforms.slice(1).forEach(p=>{p.y=G-'),s.indexOf('items.forEach(i=>{const support'))+';platforms',{G,H,worldW:1840,platforms:[]});
function reachable(from,to,v,speed){let y=from.y,vy=-v;for(let t=1;t<200;t++){const old=y;vy=Math.min(13,vy+.59);y+=vy;if(y<h){y=h;vy=Math.max(0,vy)}if(vy>=0&&old<=to.y&&y>=to.y)return Math.max(0,to.x-(from.x+from.w)-w)<speed*t;if(y>G)return false;}return false;}
for(let stage=0;stage<=47;stage++)for(const character of ['base','acting','cheirys'])for(const speedBase of [2.255,2.42,2.53]){c.stage=stage;c.actingPlay=()=>character==='acting';c.cheirysPlay=()=>character==='cheirys';const v=13*c.jumpCapacityMultiplier(),speed=speedBase*Math.pow(1.015,stage);const count=stage===0?3:stage===1?3:stage===2?4:5;const reached=[layout[0]];for(const p of layout.slice(1,count+1)){assert.ok(reached.some(q=>reachable(q,p,v,speed)),`stage ${stage} ${character} platform ${p.x}`);reached.push(p);}}
assert.ok(s.includes('player.y=top;player.vy=Math.max(0,player.vy)'));
console.log('Platform reachability: 48 stages, 3 jump profiles, 3 difficulties');
