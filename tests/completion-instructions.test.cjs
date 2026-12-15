const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..'),s=fs.readFileSync(path.join(root,'juego/js/game.js'),'utf8');
for(const [lang,difficulty,expected] of [['es','easy','Normal'],['es','normal','Difícil'],['en','easy','Normal'],['en','normal','Hard']]){
 let result;const ctx={lang,difficulty,stage:0,score:425,worlds:[{}],worldLabel:()=> 'Data Guardians',awardTrophy(){},clearSave(){},menu(){},show(...args){result=args}};
 vm.runInNewContext(s.match(/^function finishSelectedWorld\(\).*$/m)[0]+';finishSelectedWorld()',ctx);
 assert.ok(result[0].includes('Data Guardians'));assert.equal(result[1].length,2);assert.ok(result[1][0].includes('425 XP'));assert.ok(result[1][1].includes(expected));assert.equal(result[2].length,3);
}
const html=fs.readFileSync(path.join(root,'html/videojuego.html'),'utf8');const section=html.split('id="instrucciones"')[1].split('</section>')[0];const src=section.match(/<img[^>]+src="([^"?]+)/)[1];const bytes=fs.readFileSync(path.join(root,src));assert.equal(bytes.toString('ascii',8,12),'WEBP');assert.ok(s.includes('Array.isArray(paragraph)?paragraph.map'));
console.log('Completion and instructions: isolated checks passed.');
