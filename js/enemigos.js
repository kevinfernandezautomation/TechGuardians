(()=>{'use strict';
const $=id=>document.getElementById(id),api=window.TGEnemies;
const worlds=JSON.parse($('enemy-worlds-data').textContent);
let lang=window.TGLanguage.read();
const create=(tag,text,cls)=>{const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;return el};
function link(label,url,cls){const a=create('a',label,cls);a.href=url;return a}
// Plural headings and individual-stage labels are not interchangeable.
const detail={
es:['Mundo','Mundos que cubre','Variante temática','Centinela de seguridad','Control de proyectos','Procesador de sistemas','Gobernador de operaciones','Núcleo de auditoría','Orquestador de tecnología','Control de conexiones','Inteligencia avanzada','Ilusionista digital','Amenaza definitiva'],
en:['World','Worlds covered','Themed variant','Security sentinel','Project controller','Systems processor','Operations governor','Audit core','Technology orchestrator','Connection controller','Advanced intelligence','Digital illusionist','Ultimate threat'],
pt:['Mundo','Mundos abrangidos','Variante temática','Sentinela de segurança','Controle de projetos','Processador de sistemas','Governador de operações','Núcleo de auditoria','Orquestrador de tecnologia','Controle de conexões','Inteligência avançada','Ilusionista digital','Ameaça definitiva'],
fr:['Monde','Mondes couverts','Variante thématique','Sentinelle de sécurité','Contrôle de projets','Processeur de systèmes','Gouverneur des opérations','Noyau d’audit','Orchestrateur technologique','Contrôle des connexions','Intelligence avancée','Illusionniste numérique','Menace ultime'],
de:['Welt','Abgedeckte Welten','Thematische Variante','Sicherheitswächter','Projektkontrolle','Systemprozessor','Betriebsregler','Audit-Kern','Technologie-Orchestrator','Verbindungssteuerung','Fortgeschrittene Intelligenz','Digitaler Illusionist','Ultimative Bedrohung'],
it:['Mondo','Mondi coperti','Variante tematica','Sentinella di sicurezza','Controllo dei progetti','Processore di sistemi','Governatore operativo','Nucleo di audit','Orchestratore tecnologico','Controllo delle connessioni','Intelligenza avanzata','Illusionista digitale','Minaccia definitiva'],
ja:['ワールド','対象ワールド','テーマ別バリエーション','セキュリティ守護者','プロジェクト管理','システムプロセッサ','運用管理者','監査コア','技術オーケストレーター','接続管理','高度な知能','デジタルイリュージョニスト','最終脅威'],
'zh-CN':['世界','覆盖的世界','主题变体','安全哨兵','项目控制者','系统处理器','运营管理者','审计核心','技术协调者','连接控制者','高级智能','数字幻术师','终极威胁'],
id:['Dunia','Dunia yang dicakup','Varian tematik','Penjaga keamanan','Pengendali proyek','Prosesor sistem','Pengatur operasi','Inti audit','Orkestrator teknologi','Pengendali koneksi','Kecerdasan tingkat lanjut','Ilusionis digital','Ancaman terakhir'],
hi:['दुनिया','शामिल दुनियाएँ','विषयगत रूप','सुरक्षा प्रहरी','परियोजना नियंत्रक','सिस्टम प्रोसेसर','संचालन नियंत्रक','ऑडिट कोर','तकनीकी संयोजक','कनेक्शन नियंत्रक','उन्नत बुद्धिमत्ता','डिजिटल भ्रमकारी','अंतिम खतरा']};
const chosenVariants=new Map();
const football={es:'Fútbol',en:'Football',pt:'Futebol',fr:'Football',de:'Fußball',it:'Calcio',ja:'サッカー','zh-CN':'足球',id:'Sepak bola',hi:'फ़ुटबॉल'};
function variantPicker(card,preview,heading,world,meta,copy,labels){
 const sport=!!meta.variants,files=[...new Set([meta.file,...(meta.variants||meta.alternates)])];
 const selectedName=create('p',null,'variant-selected');selectedName.setAttribute('aria-live','polite');
 const variants=create('div',null,'variant-row');variants.setAttribute('role','group');variants.setAttribute('aria-label',sport?copy[10]:labels[2]);
 const buttons=[];
 const titles=files.map((file,j)=>sport?([football[lang]||football.en,'NBA','NFL','MLB'][j]):labels[2]+' '+(j+1));
 function select(file){
  const i=files.indexOf(file);if(i<0)return;
  chosenVariants.set(world.id,file);
  const name=meta.variantNames?.[file]||meta.name||copy[4];heading.textContent=name;
  const portrait=api.portrait(world.id,lang,file);portrait.alt=name+' · '+titles[i];
  preview.replaceChildren(portrait);selectedName.textContent=titles[i];
  buttons.forEach((button,j)=>button.setAttribute('aria-pressed',String(j===i)));
 }
 files.forEach((file,j)=>{
  const button=create('button',null,'variant-button');button.type='button';button.title=titles[j];button.setAttribute('aria-label',titles[j]+(meta.variantNames?.[file]?' · '+meta.variantNames[file]:''));
  const pic=api.portrait(world.id,lang,file);pic.alt='';
  button.append(pic,create('span',titles[j],'variant-label'));button.onclick=()=>select(file);
  buttons.push(button);variants.append(button);
 });
 card.append(selectedName,variants);
 select(files.includes(chosenVariants.get(world.id))?chosenVariants.get(world.id):meta.file);
}
const backTopLabels={es:'Volver al inicio de la página',en:'Back to top',pt:'Voltar ao início da página',fr:'Retour en haut de page',de:'Zum Seitenanfang',it:'Torna all’inizio della pagina',ja:'ページの先頭へ','zh-CN':'返回页面顶部',id:'Kembali ke atas',hi:'पृष्ठ के शीर्ष पर वापस जाएँ'};
function updateBackTop(){
 const anchor=$('back-to-top');
 if(anchor)anchor.hidden=(window.scrollY||0)<240;
}
function render(){
 const copy=api.words(lang),nav=window.TGLanguage.get(lang).nav,labels=detail[lang]||detail.en;
 document.documentElement.lang=lang;document.title=copy[0]+' | TECH GUARDIANS';
 const backTop=$('back-to-top');if(backTop){const label=backTopLabels[lang]||backTopLabels.en;backTop.title=label;backTop.setAttribute('aria-label',label)}
 ['enemy-heading','enemy-intro','enemy-world-title','boss-title','boss-link','world-link'].forEach((id,i)=>$(id).textContent=copy[[0,1,2,3,3,2][i]]);
 $('enemy-list').replaceChildren();$('boss-list').replaceChildren();
 worlds.forEach((world,i)=>{
  const meta=api.roster[world.id];if(!meta)return;
  const card=create('article',null,'catalog-card');card.id='enemy-'+world.id;
  const preview=create('div',null,'enemy-preview');preview.append(api.portrait(world.id,lang));
  const heading=create('h3',meta.name||copy[4]);
  card.append(preview,heading,create('h4',labels[0]+' '+(i+1)+' · '+world.name));
  if(meta.procedural)card.append(create('p',copy[5],'num'));
  if(meta.variants||meta.alternates)variantPicker(card,preview,heading,world,meta,copy,labels);
  const actions=create('div',null,'catalog-actions');actions.append(link(nav[3],'html/mundo-detalle.html?world='+encodeURIComponent(world.id),'play details-link'),link(nav[2],window.TGLanguage.playURL(world.id,lang),'play'));card.append(actions);$('enemy-list').append(card);
 });
 const finalCard=create('article',null,'catalog-card'),finalImg=create('img',null,'enemy-art');finalImg.src='juego/assets/enemies/final-enemigo.webp?v=20261218final2';finalImg.alt=copy[4];finalImg.loading='lazy';finalImg.decoding='async';
 finalCard.id='enemy-final';const finalActions=create('div',null,'catalog-actions');finalActions.append(link(nav[2],window.TGLanguage.playURL('final',lang),'play'));finalCard.append(finalImg,create('h3',copy[4]+' · NEXUS'),create('h4',copy[9]),finalActions);$('enemy-list').append(finalCard);
 api.bosses.forEach(([stage,name,file],index)=>{
  const card=create('article',null,'catalog-card'),img=create('img',null,'enemy-art');
  img.src='juego/assets/bosses/animated/'+file;img.alt=name;img.loading='lazy';img.decoding='async';
  const final=stage==='final',range=final?'1–'+worlds.length:Math.max(1,stage-4)+'–'+stage;
  card.append(img,create('h3',name),create('h4',final?copy[9]:labels[0]+' '+stage,'boss-stage'),create('span',(final?'':copy[8]+' · ')+labels[index+3],'boss-type'),create('p',labels[1]+': '+range,'boss-range'));
  // Brief reference to the first and last worlds in each group (all 47 for NEXUS OMEGA).
  if(!final){const names=worlds.slice(stage-5,stage).map(w=>w.name.replace(/\s+GUARDIANS$/i,''));card.append(create('p',names.join(' · '),'boss-range'))}
  else{const actions=create('div',null,'catalog-actions');actions.append(link(nav[2],window.TGLanguage.playURL('final',lang),'play'));card.append(create('p',worlds[0].name+' → '+worlds.at(-1).name,'boss-range'),actions)}
  $('boss-list').append(card);
 });
}
window.addEventListener('tg-language-change',e=>{if(window.TGLanguage.valid(e.detail)){lang=e.detail;render()}});
function moveToSection(){
 const id=location.hash.slice(1);
 if(id==='page-top'||id==='bosses'||id==='world-enemies'||id.startsWith('enemy-'))$(id)?.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange',moveToSection);
window.addEventListener('scroll',updateBackTop,{passive:true});
render();moveToSection();updateBackTop();
})();
