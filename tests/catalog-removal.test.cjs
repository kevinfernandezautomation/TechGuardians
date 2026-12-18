const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const s=fs.readFileSync('js/mundos.js','utf8');
const expression=s.match(/worlds=d\.worlds\.filter\(.*?;(?=const selected)/s)[0];
const d=JSON.parse(fs.readFileSync('data/mundos-certificaciones.json'));
d.worlds.splice(29,0,{id:'project',name:'IT PROJECT MANAGEMENT GUARDIANS – ADVANCED'});
d.worlds.push({id:'stale',name:'IT PROJECT MANAGEMENT GUARDIANS — ADVANCED'});
d.worlds.push({id:'english',name:'ENGLISH TECH GUARDIANS'});
const ctx={d,worlds:[]};vm.runInNewContext(expression,ctx);assert.equal(ctx.worlds.length,47);assert.equal(ctx.worlds[28].id,'consulting');assert.ok(ctx.worlds.every((w,i)=>w.index===i));console.log('Stale catalog entries rejected; 47 worlds retained');
