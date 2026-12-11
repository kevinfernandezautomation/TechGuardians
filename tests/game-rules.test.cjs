const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const s=fs.readFileSync(require('node:path').join(__dirname,'../juego/js/game.js'),'utf8');
const ctx=vm.createContext({});
for(const name of ['canEnemyShoot','safeQuestionTip']) vm.runInContext(s.match(new RegExp('function '+name+'\\([^\\n]+'))[0],ctx);
let count=0;
const kinds=[...new Set([...s.matchAll(/kind:\s*['"]([^'"]+)['"]/g)].map(m=>m[1]))];
for(const kind of kinds)for(const level of ['easy','normal','hard'])for(const [dead,stunned,frame] of [[false,false,100],[true,false,100],[false,true,100],[false,false,99]]){assert.equal(ctx.canEnemyShoot({kind,dead,stunnedUntil:stunned?200:0,shootAt:100},level,frame,100),level!=='easy'&&!dead&&!stunned&&frame>=100);count++;}
const max=s.match(/maxLives=\(\)=>\(\{easy:\d+,normal:\d+,hard:\d+\}\)\[difficulty\]/)[0];for(const [difficulty,n] of Object.entries({easy:4,normal:3,hard:2})){assert.equal(vm.runInNewContext('const '+max+';maxLives()', {difficulty}),n);count++;}
for(const lang of ['es','en','en-GB','pt','ja','fr','de','it','hi','id','zh-CN']){assert.ok(ctx.safeQuestionTip(lang).length>10);count++;}
assert.equal((s.match(/safeQuestionTip\(lang\)/g)||[]).length,3);count++;
console.log(`${count} comprobaciones correctas; ${kinds.length} tipos detectados. Pruebas de reglas aisladas, no navegador.`);

const required=s.match(/function requiredWorldQuestions\(\)\{[^\n]+?\}/)[0].replace(/\{easy:2,normal:5,hard:10\}/,'{easy:2,normal:5,hard:10}');
const rule=s.split('function requiredWorldQuestions()')[1].split('\n')[0];
for(const [adventureMode,expected] of Object.entries({single:[2,5,10],all:[2,3,3]}))for(const [i,difficulty] of ['easy','normal','hard'].entries())assert.equal(vm.runInNewContext('function requiredWorldQuestions()'+rule+';requiredWorldQuestions()', {adventureMode,difficulty}),expected[i]);
console.log('6 comprobaciones adicionales de cantidad de preguntas correctas.');
