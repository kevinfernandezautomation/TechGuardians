/* Offline practice questions + exact translations when available.
   Native on-device translation is used only if a supported model is already available.
   No keys, external translation service or connection is required for the offline bank. */
(()=>{'use strict';
const locales=['es','en','de','fr','it','pt','ja','zh-CN','id','hi'];
const domainRows=`
data|análisis de datos|data analytics|Datenanalyse|analyse de données|analisi dei dati|análise de dados|データ分析|数据分析|analisis data|डेटा विश्लेषण
aero|simulación aeronáutica|aeronautical simulation|Flugsimulation|simulation aéronautique|simulazione aeronautica|simulação aeronáutica|航空シミュレーション|航空仿真|simulasi penerbangan|विमानन सिमुलेशन
robot|robótica|robotics|Robotik|robotique|robotica|robótica|ロボット工学|机器人技术|robotika|रोबोटिक्स
cyber|seguridad informática|cybersecurity|Cybersicherheit|cybersécurité|sicurezza informatica|cibersegurança|サイバーセキュリティ|网络安全|keamanan siber|साइबर सुरक्षा
qa|pruebas de software|software testing|Softwaretests|tests logiciels|test del software|testes de software|ソフトウェアテスト|软件测试|pengujian perangkat lunak|सॉफ्टवेयर परीक्षण
support|gestión de soporte TI|IT service support|IT-Support|support informatique|assistenza informatica|suporte de TI|ITサポート|IT技术支持|dukungan TI|आईटी सहायता
fullstack|desarrollo de aplicaciones|application development|Anwendungsentwicklung|développement applicatif|sviluppo di applicazioni|desenvolvimento de aplicações|アプリ開発|应用开发|pengembangan aplikasi|अनुप्रयोग विकास
nano|nanotecnología|nanotechnology|Nanotechnologie|nanotechnologie|nanotecnologia|nanotecnologia|ナノテクノロジー|纳米技术|nanoteknologi|नैनो तकनीक
devops|automatización de despliegues|deployment automation|Bereitstellungsautomatisierung|automatisation des déploiements|automazione dei rilasci|automação de implantação|デプロイ自動化|部署自动化|otomasi deployment|परिनियोजन स्वचालन
scrum|gestión de proyectos TI|IT project management|IT-Projektmanagement|gestion de projets informatiques|gestione progetti IT|gestão de projetos de TI|ITプロジェクト管理|IT项目管理|manajemen proyek TI|आईटी परियोजना प्रबंधन
ai|inteligencia artificial|artificial intelligence|künstliche Intelligenz|intelligence artificielle|intelligenza artificiale|inteligência artificial|人工知能|人工智能|kecerdasan buatan|कृत्रिम बुद्धिमत्ता
digital|transformación y marketing digital|digital transformation and marketing|digitale Transformation und Marketing|transformation et marketing numériques|trasformazione e marketing digitali|transformação e marketing digitais|デジタル変革とマーケティング|数字化转型与营销|transformasi dan pemasaran digital|डिजिटल परिवर्तन और विपणन
telecom|redes de telecomunicaciones|telecommunications networks|Telekommunikationsnetze|réseaux de télécommunications|reti di telecomunicazione|redes de telecomunicações|通信ネットワーク|电信网络|jaringan telekomunikasi|दूरसंचार नेटवर्क
quantum|computación cuántica|quantum computing|Quantencomputing|informatique quantique|informatica quantistica|computação quântica|量子コンピューティング|量子计算|komputasi kuantum|क्वांटम कंप्यूटिंग
process|modelado y mejora de procesos|process modelling and improvement|Prozessmodellierung und -verbesserung|modélisation et amélioration des processus|modellazione e miglioramento dei processi|modelagem e melhoria de processos|業務プロセスの設計と改善|流程建模与改进|pemodelan dan perbaikan proses|प्रक्रिया मॉडलिंग और सुधार
english|aprendizaje de inglés|English language learning|Englischlernen|apprentissage de l’anglais|apprendimento dell’inglese|aprendizagem de inglês|英語学習|英语学习|pembelajaran bahasa Inggris|अंग्रेज़ी भाषा सीखना
ml|aprendizaje automático|machine learning|maschinelles Lernen|apprentissage automatique|apprendimento automatico|aprendizado de máquina|機械学習|机器学习|pembelajaran mesin|मशीन लर्निंग
startup|innovación y emprendimiento|innovation and entrepreneurship|Innovation und Unternehmertum|innovation et entrepreneuriat|innovazione e imprenditorialità|inovação e empreendedorismo|イノベーションと起業|创新与创业|inovasi dan kewirausahaan|नवाचार और उद्यमिता
governance|gobierno de TI|IT governance|IT-Governance|gouvernance informatique|governance IT|governança de TI|ITガバナンス|IT治理|tata kelola TI|आईटी शासन
public|gestión pública digital|digital public administration|digitale öffentliche Verwaltung|administration publique numérique|amministrazione pubblica digitale|administração pública digital|デジタル行政|数字公共管理|administrasi publik digital|डिजिटल लोक प्रशासन
skills|comunicación y colaboración|communication and collaboration|Kommunikation und Zusammenarbeit|communication et collaboration|comunicazione e collaborazione|comunicação e colaboração|コミュニケーションと協働|沟通与协作|komunikasi dan kolaborasi|संचार और सहयोग
fintech|tecnología financiera|financial technology|Finanztechnologie|technologies financières|tecnologia finanziaria|tecnologia financeira|金融技術|金融科技|teknologi keuangan|वित्तीय तकनीक
gametech|desarrollo de videojuegos|game development|Videospielentwicklung|développement de jeux vidéo|sviluppo di videogiochi|desenvolvimento de jogos|ゲーム開発|游戏开发|pengembangan gim|वीडियो गेम विकास
recruiter|reclutamiento tecnológico|technology recruitment|IT-Personalgewinnung|recrutement technologique|reclutamento tecnologico|recrutamento tecnológico|技術人材採用|技术人才招聘|rekrutmen teknologi|तकनीकी भर्ती
audit|auditoría de TI|IT audit|IT-Prüfung|audit informatique|audit informatico|auditoria de TI|IT監査|IT审计|audit TI|आईटी ऑडिट
xr|realidad extendida|extended reality|erweiterte Realität|réalité étendue|realtà estesa|realidade estendida|拡張現実|扩展现实|realitas diperluas|विस्तारित वास्तविकता
greentech|eficiencia ambiental y energética|environmental and energy efficiency|Umwelt- und Energieeffizienz|efficacité environnementale et énergétique|efficienza ambientale ed energetica|eficiência ambiental e energética|環境・エネルギー効率|环境与能源效率|efisiensi lingkungan dan energi|पर्यावरण और ऊर्जा दक्षता
biotech|bioinformática|bioinformatics|Bioinformatik|bioinformatique|bioinformatica|bioinformática|バイオインフォマティクス|生物信息学|bioinformatika|जैव सूचना विज्ञान
sales|ventas de soluciones TI|IT solution sales|Vertrieb von IT-Lösungen|vente de solutions informatiques|vendita di soluzioni IT|vendas de soluções de TI|ITソリューション営業|IT解决方案销售|penjualan solusi TI|आईटी समाधान बिक्री
consulting|consultoría tecnológica|technology consulting|IT-Beratung|conseil technologique|consulenza tecnologica|consultoria tecnológica|ITコンサルティング|技术咨询|konsultasi teknologi|तकनीकी परामर्श
enterprise|sistemas empresariales|enterprise systems|Unternehmenssysteme|systèmes d’entreprise|sistemi aziendali|sistemas empresariais|企業システム|企业系统|sistem perusahaan|उद्यम प्रणालियाँ
iot|internet de las cosas|Internet of Things|Internet der Dinge|Internet des objets|Internet delle cose|internet das coisas|モノのインターネット|物联网|Internet untuk Segala|वस्तुओं का इंटरनेट
medtech|tecnología médica|medical technology|Medizintechnik|technologie médicale|tecnologia medica|tecnologia médica|医療技術|医疗技术|teknologi medis|चिकित्सा तकनीक
sporttech|análisis deportivo|sports analytics|Sportanalyse|analyse sportive|analisi sportiva|análise esportiva|スポーツ分析|体育分析|analisis olahraga|खेल विश्लेषण
psytech|investigación psicológica digital|digital psychological research|digitale psychologische Forschung|recherche psychologique numérique|ricerca psicologica digitale|pesquisa psicológica digital|デジタル心理学研究|数字心理学研究|penelitian psikologi digital|डिजिटल मनोवैज्ञानिक अनुसंधान
safetytech|seguridad ocupacional|occupational safety|Arbeitssicherheit|sécurité au travail|sicurezza sul lavoro|segurança ocupacional|労働安全|职业安全|keselamatan kerja|कार्यस्थल सुरक्षा
legaltech|tecnología jurídica|legal technology|Rechtstechnologie|technologie juridique|tecnologia giuridica|tecnologia jurídica|法律技術|法律科技|teknologi hukum|कानूनी तकनीक
edutech|tecnología educativa|educational technology|Bildungstechnologie|technologie éducative|tecnologia educativa|tecnologia educacional|教育技術|教育技术|teknologi pendidikan|शैक्षिक तकनीक
energy|sistemas eléctricos y energía|electrical and energy systems|Elektro- und Energiesysteme|systèmes électriques et énergétiques|sistemi elettrici ed energetici|sistemas elétricos e energéticos|電力・エネルギーシステム|电力与能源系统|sistem listrik dan energi|विद्युत और ऊर्जा प्रणालियाँ
geotechnology|análisis geoespacial|geospatial analysis|Geodatenanalyse|analyse géospatiale|analisi geospaziale|análise geoespacial|地理空間分析|地理空间分析|analisis geospasial|भू-स्थानिक विश्लेषण
buildtech|arquitectura y construcción digital|digital architecture and construction|digitale Architektur und Bauwesen|architecture et construction numériques|architettura e costruzione digitali|arquitetura e construção digitais|デジタル建築・建設|数字建筑与施工|arsitektur dan konstruksi digital|डिजिटल वास्तुकला और निर्माण
musictech|producción musical|music production|Musikproduktion|production musicale|produzione musicale|produção musical|音楽制作|音乐制作|produksi musik|संगीत निर्माण
actingtech|producción audiovisual y cine|audiovisual and film production|Film- und audiovisuelle Produktion|production audiovisuelle et cinéma|produzione audiovisiva e cinematografica|produção audiovisual e cinema|映像・映画制作|影视制作|produksi audiovisual dan film|फिल्म और दृश्य-श्रव्य निर्माण
foodtech|trazabilidad de alimentos|food traceability|Lebensmittelrückverfolgbarkeit|traçabilité alimentaire|tracciabilità alimentare|rastreabilidade de alimentos|食品トレーサビリティ|食品追溯|ketertelusuran pangan|खाद्य अनुरेखण
techtoys|diseño de juguetes inteligentes|smart toy design|Entwicklung intelligenter Spielzeuge|conception de jouets intelligents|progettazione di giocattoli intelligenti|design de brinquedos inteligentes|スマート玩具設計|智能玩具设计|desain mainan pintar|स्मार्ट खिलौने का डिज़ाइन
insuretech|tecnología de seguros|insurance technology|Versicherungstechnologie|technologie de l’assurance|tecnologia assicurativa|tecnologia de seguros|保険技術|保险科技|teknologi asuransi|बीमा तकनीक
christmastech|automatización de celebraciones|celebration automation|Automatisierung von Festen|automatisation des fêtes|automazione delle festività|automação de celebrações|イベントの自動化|节庆自动化|otomasi perayaan|उत्सव स्वचालन
mediatech|radiodifusión y medios digitales|broadcasting and digital media|Rundfunk und digitale Medien|radiodiffusion et médias numériques|radiodiffusione e media digitali|radiodifusão e mídias digitais|放送とデジタルメディア|广播与数字媒体|penyiaran dan media digital|प्रसारण और डिजिटल मीडिया
`.trim().split('\n').map(l=>l.split('|'));
const domains=Object.fromEntries(domainRows.map(([k,...labels])=>[k,labels]));
// Curated associations: recognized tools and technologies, not invented credential questions.
const tools={
 data:['SQL','Power BI','Tableau','Apache Spark','dbt'],aero:['FlightGear','Simulink','CATIA','ANSYS Fluent','OpenVSP'],
 robot:['ROS 2','Gazebo','MoveIt 2','Webots','OpenCV'],cyber:['Wireshark','Wazuh','OWASP ZAP','Burp Suite','Snort'],
 qa:['Playwright','Selenium','Cypress','Appium','Robot Framework'],support:['ServiceNow','Jira Service Management','Zendesk','Freshservice','GLPI'],
 fullstack:['TypeScript','React','Node.js','Django','Spring Boot'],nano:['LAMMPS','COMSOL','Gwyddion','ImageJ','Quantum ESPRESSO'],
 devops:['Docker','Kubernetes','Jenkins','GitHub Actions','GitLab CI'],scrum:['Jira','Azure Boards','Trello','Microsoft Project','Confluence'],
 ai:['PyTorch','TensorFlow','Hugging Face Transformers','LangGraph','ONNX'],digital:['Google Analytics 4','Google Ads','Search Console','Looker Studio','WordPress'],
 telecom:['GNS3','Cisco Packet Tracer','Open5GS','MikroTik RouterOS','Wireshark'],quantum:['Qiskit','Cirq','PennyLane','QuTiP','Amazon Braket'],
 process:['Camunda','Bizagi','Celonis','UiPath','Power Automate'],english:['Anki','LanguageTool','Grammarly','DeepL','Moodle'],
 ml:['scikit-learn','MLflow','XGBoost','LightGBM','TensorFlow'],startup:['Lean Canvas','Miro','Figma','Notion','Business Model Canvas'],
 governance:['Archer','LeanIX','ServiceNow GRC','COBIT','ISO/IEC 38500'],public:['CKAN','Decidim','OpenGov','QGIS','Open Data Portal'],
 skills:['Slack','Microsoft Teams','Mentimeter','Miro','Notion'],fintech:['Stripe','Plaid','FIX protocol','Open Banking API','ISO 20022'],
 gametech:['Godot','Unity','Unreal Engine','Aseprite','Blender'],recruiter:['LinkedIn Recruiter','Greenhouse','Lever','Workday Recruiting','Codility'],
 audit:['ACL Analytics','IDEA','Archer','COBIT','ISO 19011'],xr:['OpenXR','ARCore','ARKit','Unity XR','WebXR'],
 greentech:['EnergyPlus','OpenStudio','RETScreen','OpenLCA','SimaPro'],biotech:['BLAST','Biopython','Galaxy','Benchling','BioPerl'],
 sales:['Salesforce','HubSpot CRM','Dynamics 365 Sales','Gong','Pipedrive'],consulting:['Archi','Visio','Miro','TOGAF','Lucidchart'],
 enterprise:['SAP S/4HANA','Oracle ERP','Dynamics 365','Odoo','NetSuite'],iot:['MQTT','Node-RED','ESP32','Zigbee','Home Assistant'],
 medtech:['FHIR','HL7','DICOM','LabVIEW','OpenMRS'],sporttech:['Catapult','Hudl','Kinovea','OpenPose','Garmin Connect'],
 psytech:['PsychoPy','jsPsych','REDCap','OpenSesame','JASP'],safetytech:['SafetyCulture','Intelex','Enablon','ISO 45001','EHS Insight'],
 legaltech:['Relativity','Clio','DocuSign','Ironclad','LexisNexis'],edutech:['Moodle','H5P','Scratch','Google Classroom','Canvas LMS'],
 energy:['OpenDSS','ETAP','SCADA','PSCAD','GridLAB-D'],geotechnology:['QGIS','ArcGIS Pro','PostGIS','GDAL','Google Earth Engine'],
 buildtech:['Revit','AutoCAD','Civil 3D','Navisworks','Tekla'],musictech:['Pro Tools','Ableton Live','Logic Pro','REAPER','Audacity'],
 actingtech:['DaVinci Resolve','Premiere Pro','After Effects','Unreal Engine','Blender'],foodtech:['FoodLogiQ','TraceGains','LIMS','Safefood 360°','HACCP'],
 techtoys:['Autodesk Fusion','Tinkercad','SolidWorks','Arduino','Blender'],insuretech:['Guidewire','Duck Creek','ClaimCenter','PolicyCenter','Insurity'],
 christmastech:['Arduino','ESP32','Home Assistant','Node-RED','Raspberry Pi'],mediatech:['OBS Studio','Audacity','DaVinci Resolve','InVID','Icecast']
};
const templates={
es:['¿Qué herramienta o tecnología se utiliza en {domain}?','¿Con qué área se relaciona {term}?','Un equipo trabaja en {domain}. ¿Qué combinación resulta más pertinente?','Respuesta: {answer}.'],
en:['Which tool or technology is used in {domain}?','Which field is associated with {term}?','A team works in {domain}. Which combination is most relevant?','Answer: {answer}.'],
de:['Welches Werkzeug oder welche Technologie wird im Bereich {domain} eingesetzt?','Welchem Fachgebiet ist {term} zuzuordnen?','Ein Team arbeitet im Bereich {domain}. Welche Kombination passt am besten?','Antwort: {answer}.'],
fr:['Quel outil ou quelle technologie est utilisé dans le domaine : {domain} ?','À quel domaine {term} est-il associé ?','Une équipe travaille dans le domaine : {domain}. Quelle combinaison est la plus pertinente ?','Réponse : {answer}.'],
it:['Quale strumento o tecnologia si usa nell’ambito di {domain}?','A quale ambito è associato {term}?','Un team lavora nell’ambito di {domain}. Quale combinazione è più pertinente?','Risposta: {answer}.'],
pt:['Qual ferramenta ou tecnologia é usada na área de {domain}?','A qual área {term} está associado?','Uma equipe atua na área de {domain}. Qual combinação é mais pertinente?','Resposta: {answer}.'],
ja:['「{domain}」の分野で使われるツール・技術はどれですか？','{term} はどの分野と関連していますか？','チームが「{domain}」に取り組んでいます。最も適した組み合わせはどれですか？','答え：{answer}。'],
'zh-CN':['{domain}领域使用哪种工具或技术？','{term} 与哪个领域相关？','团队从事{domain}工作。哪种组合最合适？','答案：{answer}。'],
id:['Alat atau teknologi apa yang digunakan dalam bidang {domain}?','{term} berkaitan dengan bidang apa?','Sebuah tim bekerja di bidang {domain}. Kombinasi mana yang paling relevan?','Jawaban: {answer}.'],
hi:['{domain} के क्षेत्र में कौन-सा उपकरण या तकनीक उपयोग होती है?','{term} किस क्षेत्र से संबंधित है?','एक टीम {domain} के क्षेत्र में काम करती है। कौन-सा संयोजन सबसे उपयुक्त है?','उत्तर: {answer}।']
};
const exactDE={
'Which tool supports live video streaming?':['Welches Werkzeug unterstützt Live-Videostreaming?',['OBS Studio','Excel','SQL Server']],
'Which device converts sound into an electrical signal?':['Welches Gerät wandelt Schall in ein elektrisches Signal um?',['Router','Mikrofon','Monitor']],
'Which practice improves video accessibility?':['Welche Maßnahme verbessert die Barrierefreiheit von Videos?',['Ton entfernen','Steuerelemente ausblenden','Untertitel']],
'Which format is commonly used for compressed audio?':['Welches Format wird häufig für komprimierte Audiodaten verwendet?',['MP3','PNG','CSV']],
'What identifies the source of a news story?':['Was kennzeichnet die Quelle einer Nachricht?',['Auflösung','Quellenangabe','Lautstärke']],
'What helps verify an image origin?':['Was hilft dabei, die Herkunft eines Bildes zu überprüfen?',['Umgekehrte Bildersuche','Helligkeit erhöhen','Datei umbenennen']],
'What should be done before publishing doubtful news?':['Was sollte vor der Veröffentlichung einer zweifelhaften Nachricht geschehen?',['Kontext entfernen','Quellen gegenprüfen','Sofort veröffentlichen']],
'What reduces audio clipping?':['Was verringert eine Tonübersteuerung?',['Verstärkung maximieren','Pegelanzeige deaktivieren','Eingangsverstärkung anpassen']],
'What protects rights in another person’s work?':['Was schützt die Rechte an einem fremden Werk?',['Nutzungslizenz','Aufrufzahl','Dateigröße']],
'What helps maintain a stable stream?':['Was trägt zu einem stabilen Stream bei?',['Bitrate immer maximieren','Bitrate an Bandbreite anpassen','Paketverluste ignorieren']],
'How can a potentially manipulated video be verified?':['Wie lässt sich ein möglicherweise manipuliertes Video überprüfen?',['Herkunft und unabhängige Belege prüfen','Auf Viralität vertrauen','Nur Farben beurteilen']],
'How can a confidential source be protected?':['Wie kann eine vertrauliche Quelle geschützt werden?',['Zugangsdaten teilen','Zugriff beschränken und Kommunikation absichern','Personenbezogene Daten veröffentlichen']],
'What should be done if the primary live feed fails?':['Was ist zu tun, wenn die primäre Live-Übertragung ausfällt?',['Aufnahmen löschen','Warnungen ignorieren','Getestete Ersatzlösung aktivieren']],
'How should an inaccurate story be corrected?':['Wie sollte eine fehlerhafte Nachricht berichtigt werden?',['Eine transparente Korrektur veröffentlichen','Fehler verbergen','Ohne Belege Schuld zuweisen']],
'How should AI-generated content be evaluated?':['Wie sollten KI-generierte Inhalte bewertet werden?',['Menschliche Prüfung abschaffen','Fakten prüfen und KI-Einsatz gegebenenfalls offenlegen','Richtigkeit voraussetzen']],
'What does a primary key represent in a table?':['Was stellt ein Primärschlüssel in einer Tabelle dar?',['Eindeutige Zeilenkennung','Diagrammfarbe','Passwort aller Benutzer']],
'What is regression testing?':['Was ist ein Regressionstest?',['Auswirkungen von Änderungen auf bestehende Funktionen prüfen','Frühere Testfälle löschen','Nur das Erscheinungsbild prüfen']],
'What basic check would you perform for a blank required field?':['Welche Grundprüfung würdest du bei einem leeren Pflichtfeld durchführen?',['Fehlermeldung prüfen und sicherstellen, dass der Datensatz nicht gespeichert wird','Ergebnis ohne Tests akzeptieren','Oberfläche ändern und Nachweise auslassen']]
};
function norm(l){return l==='en-GB'?'en':locales.includes(l)?l:'es'}
function existing(q,l){
 l=norm(l);
 const localized=q?.i18n?.[l]||(l==='en'?q?.i18n?.['en-GB']:null);
 if(typeof localized?.q==='string'&&Array.isArray(localized.a)&&localized.a.length>q.correct)return {question:localized.q,answers:localized.a,why:localized.why||'',source:'original'};
 const en=q?.q?.[1];
 if(l==='de'&&exactDE[en]&&exactDE[en][1].length===q.a?.[1]?.length){const [question,answers]=exactDE[en];return {question,answers,why:'',source:'translated'}}
 if(l==='es'||(l==='en'&&q?.sourceLanguage!=='es'&&q.q?.[0]!==q.q?.[1])){
  const ix=l==='es'?0:1;
  return {question:q.q?.[ix]||q.q?.[0]||'',answers:q.a?.[ix]||q.a?.[0]||[],why:q.why?.[ix]||q.why?.[0]||'',source:'original'};
 }
 return null;
}
function hash(s){let h=0;for(let i=0;i<s.length;i++)h=(Math.imul(h,31)+s.charCodeAt(i))>>>0;return h}
function fallback(q,l,kind,difficulty='normal',ordinal=0){
 l=norm(l);if(!domains[kind])kind='data';
 const li=locales.indexOf(l),list=tools[kind],d=domains[kind][li],templatesFor=templates[l];
 const seed=hash(q?.q?.[1]||q?.q?.[0]||kind)+ordinal,term=list[ordinal%list.length];
 // Distractor fields have different primary tools. Exclude any field sharing a listed tool.
 const candidates=Object.keys(tools).filter(k=>k!==kind&&!tools[k].some(t=>list.includes(t)));
 const a=candidates[seed%candidates.length],b=candidates[(seed+Math.floor(candidates.length/2))%candidates.length];
 const reverse=difficulty==='normal'&&Math.floor(ordinal/list.length)%2===1;
 const hard=difficulty==='hard';const pair=ls=>ls[ordinal%ls.length]+' + '+ls[(ordinal+1)%ls.length];
 let answer,alternatives,question;
 if(reverse){question=templatesFor[1].replace('{term}',term);answer=d;alternatives=[domains[a][li],domains[b][li]]}
 else if(hard){question=templatesFor[2].replace('{domain}',d);answer=pair(list);alternatives=[pair(tools[a]),pair(tools[b])]}
 else{question=templatesFor[0].replace('{domain}',d);answer=term;alternatives=[tools[a][seed%tools[a].length],tools[b][(seed+1)%tools[b].length]]}
 const count=Math.max(3,q?.a?.[0]?.length||0,q.correct+1),answers=Array(count);
 const more=candidates.filter(x=>x!==a&&x!==b);
 while(alternatives.length<count-1){const k=more[(seed+alternatives.length)%more.length];const alt=reverse?domains[k][li]:hard?pair(tools[k]):tools[k][seed%tools[k].length];if(!alternatives.includes(alt)&&alt!==answer)alternatives.push(alt)}
 answers[q.correct]=answer;let j=0;for(let i=0;i<answers.length;i++)if(i!==q.correct)answers[i]=alternatives[j++];
 return {question,answers,why:templatesFor[3].replace('{answer}',answer),source:'practice'};
}
// The combined EduTech world includes technical-English practice tools.
if(tools.english){tools.edutech=[...new Set([...tools.edutech,...tools.english])];delete tools.english;delete domains.english;}
const modelCache=new Map();
const translations=new Map();
async function native(q,l){
 l=norm(l);
 if(!window.Translator||typeof window.Translator.availability!=='function')return null;
 const sourceLanguage=q?.sourceLanguage==='es'||q.q?.[0]===q.q?.[1]?'es':'en';
 if(sourceLanguage===l)return existing(q,l);
 const i=sourceLanguage==='es'?0:1,question=q.q?.[i],answers=q.a?.[i];
 if(typeof question!=='string'||!Array.isArray(answers))return null;
 const key=sourceLanguage+'|'+l+'|'+JSON.stringify([question,answers]);
 if(translations.has(key))return translations.get(key);
 const pair=sourceLanguage+'|'+l;
 try{
  if(!modelCache.has(pair))modelCache.set(pair,(async()=>{const opts={sourceLanguage,targetLanguage:l==='zh-CN'?'zh':l};if(await window.Translator.availability(opts)!=='available')return null;return window.Translator.create(opts)})());
  const model=await modelCache.get(pair);if(!model)return null;
  const [translated,...options]=await Promise.all([question,...answers].map(s=>model.translate(String(s))));
  if(!translated?.trim()||translated.trim()===question.trim()||options.length!==answers.length||options.some(o=>!o?.trim())||new Set(options).size!==options.length)return null;
  const result={question:translated,answers:options,why:'',source:'translated'};translations.set(key,result);return result;
 }catch{return null}
}
function domain(kind,l){return domains[kind]?.[locales.indexOf(norm(l))]||''}
window.TGQuestionLocale={existing,fallback,native,domain,domains,tools};
})();
