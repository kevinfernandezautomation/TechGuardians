const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({window:{}});
for(const path of ['js/tg-language.js','juego/js/game-locales.js','juego/js/question-localization.js','juego/js/new-world-banks.js'])vm.runInContext(fs.readFileSync(path,'utf8'),ctx,{filename:path});
const {TGGameLocale,TGQuestionLocale,TGLanguage,tgNewWorldBanks}=ctx.window;
const langs=['es','en','en-GB','de','fr','it','pt','ja','zh-CN','id','hi'];
for(const lang of langs){const locale=TGGameLocale.get(lang);for(const [key,v] of Object.entries(locale))assert.notEqual(v,undefined,lang+' '+key);assert.equal(TGLanguage.get(lang).steps.length,8);assert.equal(locale.rulesText.length,6);}
const q={q:['Pregunta de ejemplo','Example question'],a:[['Uno','Dos','Tres'],['One','Two','Three']],correct:1};
for(const lang of langs){for(const kind of Object.keys(TGQuestionLocale.domains)){for(const difficulty of ['easy','normal','hard']){for(let ordinal=0;ordinal<10;ordinal++){const v=TGQuestionLocale.fallback(q,lang,kind,difficulty,ordinal);assert.ok(v.question.length);assert.ok(v.answers[q.correct].length);assert.equal(new Set(v.answers).size,v.answers.length);assert.equal(v.source,'practice');}}}}
assert.equal(TGQuestionLocale.existing(q,'es').question,'Pregunta de ejemplo');assert.equal(TGQuestionLocale.existing(q,'en-GB').question,'Example question');assert.equal(TGQuestionLocale.existing(q,'de'),null);assert.match(TGQuestionLocale.fallback(q,'de','data','normal').question,/Datenanalyse/);
for(const level of ['easy','normal','hard'])for(const question of tgNewWorldBanks.mediatech[level]){const translation=TGQuestionLocale.existing(question,'de');assert.ok(translation,question.q[1]);assert.equal(translation.answers.length,question.a[1].length);}
console.log('11 locales, 47 worlds, 3 difficulties, 10 practice variants; exact German MediaTech question translations.');
