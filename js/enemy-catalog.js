/* Enemies use the same existing WebP paths as game.js. Worlds without sprites use the motor's procedural enemy geometry. */
(()=>{'use strict';
const roster={
  "data": {
    "world": "DATA GUARDIANS",
    "file": "data-corrupt-drone.webp",
    "name": "Data Corrupt Drone"
  },
  "aero": {
    "world": "AERO GUARDIANS",
    "file": "aero-interceptor.webp",
    "name": "Aero Interceptor"
  },
  "robot": {
    "world": "ROBOT GUARDIANS",
    "file": "servo-rogue.webp",
    "name": "Servo Rogue"
  },
  "cyber": {
    "world": "CYBER GUARDIANS",
    "file": "cyber-breach-phantom.webp",
    "name": "Cyber Breach Phantom"
  },
  "qa": {
    "world": "QA GUARDIANS",
    "file": "defect-marauder.webp",
    "name": "Defect Marauder"
  },
  "support": {
    "world": "SUPPORT GUARDIANS",
    "file": "ticket-saboteur.webp",
    "name": "Ticket Saboteur"
  },
  "fullstack": {
    "world": "FULLSTACK GUARDIANS",
    "file": "stack-corruptor.webp",
    "name": "Stack Corruptor"
  },
  "nano": {
    "world": "NANO GUARDIANS",
    "file": "nano-hexa-drone.webp",
    "name": "Nano Hexa Drone"
  },
  "devops": {
    "world": "DEVOPS GUARDIANS",
    "file": "pipeline-breaker.webp",
    "name": "Pipeline Breaker"
  },
  "scrum": {
    "world": "IT PROJECT MANAGEMENT GUARDIANS",
    "file": "project-blocker.webp",
    "name": "Project Blocker"
  },
  "ai": {
    "world": "AI GUARDIANS",
    "file": "neural-rogue.webp",
    "name": "Neural Rogue"
  },
  "digital": {
    "world": "DIGITAL GUARDIANS",
    "file": "digital-disruptor.webp",
    "name": "Digital Disruptor"
  },
  "telecom": {
    "world": "TELECOM GUARDIANS",
    "file": "signal-jammer.webp",
    "name": "Signal Jammer"
  },
  "quantum": {
    "world": "QUANTUM GUARDIANS",
    "file": "quantum-rift.webp",
    "name": "Quantum Rift"
  },
  "process": {
    "world": "PROCESS GUARDIANS",
    "file": "process-chaos-titan.webp",
    "name": "Process Chaos Titan"
  },
  "ml": {
    "world": "MACHINE LEARNING GUARDIANS",
    "file": "model-drift-drone.webp",
    "name": "Model Drift Drone"
  },
  "startup": {
    "world": "INNOVATION GUARDIANS",
    "file": "idea-hijacker.webp",
    "name": "Idea Hijacker"
  },
  "governance": {
    "world": "IT GOVERNANCE GUARDIANS",
    "file": "policy-override.webp",
    "name": "Policy Override"
  },
  "public": {
    "world": "GOVERNMENT RELATIONS GUARDIANS",
    "file": "regulatory-enforcer.webp",
    "name": "Regulatory Enforcer"
  },
  "skills": {
    "world": "POWER SKILLS GUARDIANS",
    "file": "conflict-drone.webp",
    "name": "Conflict Drone"
  },
  "fintech": {
    "world": "FINTECH GUARDIANS",
    "file": "fintech-fraud-bot.webp",
    "name": "Fintech Fraud Bot"
  },
  "gametech": {
    "world": "GAMETECH GUARDIANS",
    "file": "game-glitch-drone.webp",
    "name": "Game Glitch Drone"
  },
  "recruiter": {
    "world": "TECH RECRUITER GUARDIANS",
    "file": "talent-filter-x.webp",
    "name": "Talent Filter X"
  },
  "audit": {
    "world": "IT AUDIT GUARDIANS",
    "file": "audit-trace-phantom.webp",
    "name": "Audit Trace Phantom"
  },
  "xr": {
    "world": "XR GUARDIANS",
    "file": "reality-glitch-x.webp",
    "name": "Reality Glitch X"
  },
  "greentech": {
    "world": "GREENTECH GUARDIANS",
    "file": "eco-flux-ravager.webp",
    "name": "Eco Flux Ravager"
  },
  "biotech": {
    "world": "BIOTECH GUARDIANS",
    "file": "genome-mutator.webp",
    "name": "Genome Mutator"
  },
  "sales": {
    "world": "IT SALES SOLUTIONS GUARDIANS",
    "file": "deal-hijacker.webp",
    "name": "Deal Hijacker"
  },
  "consulting": {
    "world": "IT CONSULTING GUARDIANS",
    "file": "deadline-distorter.webp",
    "name": "Deadline Distorter"
  },
  "enterprise": {
    "world": "ENTERPRISE SYSTEMS GUARDIANS",
    "file": "systems-overwatch.webp",
    "name": "Systems Overwatch"
  },
  "iot": {
    "world": "IOT GUARDIANS",
    "file": "sensor-grid-titan.webp",
    "name": "Sensor Grid Titan"
  },
  "medtech": {
    "world": "MEDTECH GUARDIANS",
    "file": "rogue-medic.webp",
    "name": "Rogue Medic"
  },
  "sporttech": {
    "world": "SPORT TECH GUARDIANS",
    "file": "goalbreaker-drone.webp",
    "variants": [
      "goalbreaker-drone.webp",
      "hoop-havoc.webp",
      "gridiron-crusher.webp",
      "diamond-striker.webp"
    ],
    "name": "Goalbreaker Drone",
    "variantNames": {
      "goalbreaker-drone.webp": "Goalbreaker Drone",
      "hoop-havoc.webp": "Hoop Havoc",
      "gridiron-crusher.webp": "Gridiron Crusher",
      "diamond-striker.webp": "Diamond Striker"
    }
  },
  "psytech": {
    "world": "PSYTECH GUARDIANS",
    "file": "mind-mirage.webp",
    "name": "Mind Mirage"
  },
  "safetytech": {
    "world": "SAFETY TECH GUARDIANS",
    "file": "hazard-titan.webp",
    "name": "Hazard Titan"
  },
  "legaltech": {
    "world": "LEGAL TECH GUARDIANS",
    "file": "verdict-phantom.webp",
    "name": "Verdict Phantom"
  },
  "edutech": {
    "world": "EDUTECH GUARDIANS",
    "file": "knowledge-corruptor.webp",
    "name": "Knowledge Corruptor"
  },
  "energy": {
    "world": "ENERGY GUARDIANS",
    "file": "carbon-overlord.webp",
    "name": "Carbon Overlord"
  },
  "geotechnology": {
    "world": "GEOTECHNOLOGY GUARDIANS",
    "file": "geo-rift-wraith.webp",
    "name": "Geo Rift Wraith"
  },
  "buildtech": {
    "world": "BUILDTECH GUARDIANS",
    "file": "blueprint-crusher.webp",
    "name": "Blueprint Crusher"
  },
  "musictech": {
    "world": "MUSIC TECH GUARDIANS",
    "file": "sonic-distortion.webp",
    "name": "Sonic Distortion"
  },
  "actingtech": {
    "world": "ACTING TECH GUARDIANS",
    "file": "screen-trickster.webp",
    "name": "Screen Trickster"
  },
  "foodtech": {
    "world": "FOOD TECH GUARDIANS",
    "file": "biohazard-chef.webp",
    "name": "Biohazard Chef"
  },
  "techtoys": {
    "world": "TECH TOYS GUARDIANS",
    "file": "patchwork-menace.webp",
    "name": "Patchwork Menace"
  },
  "insuretech": {
    "world": "INSURE TECH GUARDIANS",
    "file": "risk-reaper.webp",
    "name": "Risk Reaper"
  },
  "christmastech": {
    "world": "CHRISTMAS TECH GUARDIANS",
    "file": "world-49.webp",
    "name": "Cyber Nutcracker X"
  },
  "mediatech": {
    "world": "MEDIATECH GUARDIANS",
    "file": "disinformation-phantom.webp",
    "name": "Disinformation Phantom"
  }
};

const bosses=[[5, "Nexus Sentinel", "nexus-sentinel-humanoid.webp"], [10, "Scrum Master X", "scrum-master-x-humanoid.webp"], [15, "Nexus Processor", "nexus-processor-humanoid.webp"], [20, "Nexus Governor", "nexus-governor-humanoid.webp"], [25, "Nexus Omega", "nexus-omega-humanoid.webp"], [30, "Nexus Orchestrator", "nexus-orchestrator-humanoid.webp"], [35, "Nexus Hyperlink", "nexus-hyperlink-humanoid.webp"], [40, "Nexus Overmind", "nexus-overmind-humanoid.webp"], [45, "Nexus Illusionist", "nexus-illusionist-humanoid.webp"], ["final", "NEXUS OMEGA", "final-boss-humanoid.webp"]];
const labels={"es": ["Enemigos y jefes", "Descubre los adversarios de cada mundo y los jefes de la aventura.", "Enemigos por mundos", "Jefes de la aventura", "Enemigo temático", "Representación real del enemigo dibujado por el motor", "Enemigo del mundo", "Ver todos los enemigos", "Jefe intermedio", "Batalla final", "Variantes deportivas"], "en": ["Enemies and bosses", "Discover the opponents in each world and the adventure bosses.", "Enemies by world", "Adventure bosses", "Themed enemy", "Actual procedural enemy drawn by the game engine", "World enemy", "See all enemies", "Intermediate boss", "Final battle", "Sports variants"], "pt": ["Inimigos e chefes", "Descubra os adversários de cada mundo e os chefes da aventura.", "Inimigos por mundo", "Chefes da aventura", "Inimigo temático", "Inimigo desenhado pelo motor do jogo", "Inimigo do mundo", "Ver todos os inimigos", "Chefe intermediário", "Batalha final", "Variantes esportivas"], "fr": ["Ennemis et boss", "Découvrez les adversaires de chaque monde et les boss de l’aventure.", "Ennemis par monde", "Boss de l’aventure", "Ennemi thématique", "Ennemi dessiné par le moteur du jeu", "Ennemi du monde", "Voir tous les ennemis", "Boss intermédiaire", "Combat final", "Variantes sportives"], "de": ["Gegner und Bosse", "Entdecke die Gegner jeder Welt und die Bosse des Abenteuers.", "Gegner nach Welt", "Bosse des Abenteuers", "Thematischer Gegner", "Vom Spielmotor gezeichneter Gegner", "Gegner der Welt", "Alle Gegner ansehen", "Zwischenboss", "Endkampf", "Sportvarianten"], "it": ["Nemici e boss", "Scopri gli avversari di ogni mondo e i boss dell’avventura.", "Nemici per mondo", "Boss dell’avventura", "Nemico tematico", "Nemico disegnato dal motore di gioco", "Nemico del mondo", "Vedi tutti i nemici", "Boss intermedio", "Battaglia finale", "Varianti sportive"], "ja": ["敵とボス", "各ワールドの敵と冒険のボスを確認しよう。", "ワールド別の敵", "冒険のボス", "テーマの敵", "ゲームエンジンが描画する実際の敵", "ワールドの敵", "すべての敵を見る", "中間ボス", "最終決戦", "スポーツの種類"], "zh-CN": ["敌人与首领", "探索各个世界的敌人和冒险首领。", "各世界的敌人", "冒险首领", "主题敌人", "由游戏引擎绘制的真实敌人", "世界敌人", "查看所有敌人", "中间首领", "最终战斗", "运动变体"], "id": ["Musuh dan bos", "Temukan lawan di setiap dunia serta bos petualangan.", "Musuh per dunia", "Bos petualangan", "Musuh tematik", "Musuh yang digambar oleh mesin gim", "Musuh dunia", "Lihat semua musuh", "Bos perantara", "Pertarungan akhir", "Varian olahraga"], "hi": ["शत्रु और बॉस", "हर दुनिया के विरोधियों और अभियान के बॉस को जानें।", "दुनिया के अनुसार शत्रु", "अभियान के बॉस", "विषयगत शत्रु", "गेम इंजन द्वारा बनाया गया वास्तविक शत्रु", "दुनिया का शत्रु", "सभी शत्रु देखें", "मध्यवर्ती बॉस", "अंतिम युद्ध", "खेल के प्रकार"]};
const words=lang=>labels[lang]||labels.en;
function node(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
function procedural(kind,alt){
 const canvas=node('canvas',null,'enemy-art');canvas.width=320;canvas.height=220;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',alt);
 const g=canvas.getContext('2d'),tick=0;g.translate(160,110);g.scale(3.1,3.1);
 const circle=(x,y,r,color)=>{g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()};
 const hue={process:45,data:350,aero:16,robot:275,cyber:348,qa:6,support:32,dev:335,nano:295,devops:12,scrum:27,ai:286,digital:345,telecom:4,quantum:278}[kind]||350;
const neon=`hsl(${hue} 100% 67%)`;g.shadowColor=neon;g.shadowBlur=9.8;g.strokeStyle=neon;g.lineWidth=2;
const shell=(x,y,w,h,r=5)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle='#0c1732';g.fill();g.stroke()};
const eye=(x,y)=>{g.fillStyle=neon;g.fillRect(x,y,6,4)};
switch(kind){
case 'robot': // bipedal industrial robot
 shell(-13,-14,26,25,5);shell(-9,-23,18,11,3);eye(-7,-19);eye(2,-19);for(let q of [-1,1]){shell(q*11-3,-4,7,15,2);shell(q*8-4,10,8,8,2)}circle(0,-3,4,neon);break;
case 'aero': // miniature interceptor aircraft
 g.beginPath();g.moveTo(19,0);g.lineTo(-14,-9);g.lineTo(-6,0);g.lineTo(-14,9);g.closePath();g.fillStyle='#101c3b';g.fill();g.stroke();g.beginPath();g.moveTo(-2,0);g.lineTo(-22,-17);g.lineTo(-13,0);g.lineTo(-22,17);g.closePath();g.fill();g.stroke();circle(7,0,3,neon);break;
case 'cyber': // flying attack drone
 shell(-13,-11,26,23,7);for(let q of [-1,1]){g.beginPath();g.moveTo(q*12,-4);g.lineTo(q*25,-14);g.lineTo(q*21,6);g.closePath();g.fillStyle='#131d3b';g.fill();g.stroke()}eye(-9,-3);eye(3,-3);circle(0,7,3,neon);break;
case 'nano': // unstable molecule
 for(let q=0;q<5;q++){const a=q*1.256+tick*.02;circle(Math.cos(a)*12,Math.sin(a)*12,6,neon+'99')}circle(0,0,10,'#351144');circle(0,0,5,'#ffe3ff');break;
case 'telecom': // jammer tower
 shell(-8,-11,16,25,4);g.beginPath();g.arc(0,-13,13,Math.PI*1.13,Math.PI*1.87);g.stroke();g.beginPath();g.arc(0,-13,22,Math.PI*1.2,Math.PI*1.8);g.stroke();eye(-3,1);break;
case 'qa': // bug with legs
 shell(-11,-12,22,26,9);for(let q of [-1,1])for(let j=0;j<3;j++){g.beginPath();g.moveTo(q*9,-7+j*8);g.lineTo(q*22,-13+j*10);g.stroke()}eye(-7,-5);eye(2,-5);break;
case 'support': // malfunctioning service robot
 shell(-15,-11,30,23,4);g.fillStyle=neon;g.font='bold 15px system-ui';g.textAlign='center';g.fillText('?',0,7);g.beginPath();g.moveTo(-12,15);g.lineTo(12,15);g.stroke();break;
case 'dev': // rogue terminal
 shell(-16,-11,32,24,3);g.fillStyle=neon;g.font='bold 11px monospace';g.textAlign='center';g.fillText('</>',0,5);g.beginPath();g.moveTo(-8,16);g.lineTo(8,16);g.stroke();break;
case 'devops': // deployment bot
 shell(-14,-13,28,27,5);g.fillStyle=neon;g.font='bold 16px system-ui';g.textAlign='center';g.fillText('↻',0,7);break;
case 'scrum': // blocker cube
 shell(-13,-13,26,26,4);g.fillStyle=neon;g.font='bold 17px system-ui';g.textAlign='center';g.fillText('!',0,7);break;
case 'ai': // neural drone
 circle(0,0,16,'#1d173b');for(let i=0;i<5;i++){const a=i*1.256;circle(Math.cos(a)*10,Math.sin(a)*10,3,neon)}circle(0,0,4,'#ffffff');break;
case 'digital': // corrupted cloud
 for(let q of [-9,0,9])circle(q,-3+(q===0?-5:0),10,'#20234c');shell(-15,-2,30,14,6);g.fillStyle=neon;g.font='bold 11px monospace';g.textAlign='center';g.fillText('404',0,8);break;
case 'quantum': // quantum anomaly
 g.beginPath();g.ellipse(0,0,20,9,tick*.02,0,Math.PI*2);g.stroke();g.beginPath();g.ellipse(0,0,20,9,-tick*.02,0,Math.PI*2);g.stroke();circle(0,0,7,neon);break;
case 'process': shell(-14,-13,28,26,5);g.fillStyle=neon;g.font='bold 12px system-ui';g.textAlign='center';g.fillText('KPI',0,5);break;
case 'data': // corrupted database cylinder
 shell(-13,-13,26,27,6);for(let j=0;j<3;j++){g.beginPath();g.ellipse(0,-9+j*9,13,4,0,0,Math.PI*2);g.stroke()}eye(-6,2);eye(3,2);break;
default:shell(-14,-14,28,28,5);eye(-8,-3);eye(3,-3);
}
 return canvas;
}
function portrait(id,lang,fileOverride){
 const meta=roster[id];const title=meta?.variantNames?.[fileOverride||meta.file]||meta?.name||words(lang)[4];
 if(!meta?.file)return procedural(id,words(lang)[5]+': '+title);
 const img=node('img',null,'enemy-art');img.src='juego/assets/enemies/'+(fileOverride||meta.file)+'?v=20261217enemies';img.alt=title;img.loading='lazy';img.decoding='async';
 img.addEventListener('error',()=>img.replaceWith(procedural(id,words(lang)[5]+': '+title)),{once:true});return img;
}
function addEnemySection(root,w,lang){
 const meta=roster[w.id];if(!meta)return;
 const copy=words(lang),section=node('section',null,'world-enemy-section');
 section.append(node('h2',copy[6]));const content=node('div',null,'world-enemy-content');content.append(portrait(w.id,lang));
 const description=node('div');description.append(node('h3',meta.name||copy[4]),node('p',w.name));if(meta.procedural)description.append(node('p',copy[5]));
 const anchor=node('a',copy[7]);anchor.href='html/enemigos.html#enemy-'+w.id;description.append(anchor);content.append(description);section.append(content);root.append(section);
}
window.TGEnemies={roster,bosses,words,portrait,addEnemySection};
})();
