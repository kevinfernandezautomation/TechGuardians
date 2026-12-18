const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const s=fs.readFileSync('juego/js/game.js','utf8');
const ctx=vm.createContext({worlds:[],individualWorldQuestionBank:(i,extra)=>[{q:['shared']},{q:[String(extra?29:i)]}],questionKey:q=>q.q[0]});
vm.runInContext(s.slice(s.indexOf('function worldQuestionBank(index)'),s.indexOf('function recentWorldQuestion')),ctx);
assert.deepEqual(Array.from(ctx.worldQuestionBank(9),q=>q.q[0]).sort(),['29','9','shared']);assert.equal(ctx.worldQuestionBank(29).length,2);
const d=JSON.parse(fs.readFileSync('data/mundos-certificaciones.json'));assert.equal(d.worlds.length,47);assert.equal(d.worlds[28].id,'consulting');assert.equal(d.worlds[45].id,'christmastech');assert.ok(!d.worlds.some(w=>w.id==='project'));assert.ok(d.worlds.every((w,i)=>w.index===i));
for(const f of ['html/mundos.html','html/mundo-detalle.html'])assert.deepEqual(JSON.parse(fs.readFileSync(f,'utf8').match(/<script[^>]*id="worlds-data"[^>]*>(.*?)<\/script>/s)[1]),d);
assert.ok(s.includes('worlds.splice(29,1); legacyWorldIndex.splice(29,1); worldAssetNumber.splice(29,1)'));console.log('47 worlds and consolidated question routing OK');
