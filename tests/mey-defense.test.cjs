const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const s=fs.readFileSync(require('node:path').join(__dirname,'../juego/js/game.js'),'utf8');
const c=vm.createContext({player:{x:100,y:200,w:36,h:52,on:true,vx:0},tick:1,sceneState:'playing',guardianWalkSheets:{mey:{naturalWidth:1024,naturalHeight:1024}},imageReady:()=>true,selectedCharacterId:()=>'mey',mayaPlay:()=>false,kiraPlay:()=>false,meyPlay:()=>true,performance:{now:()=>100},defenseUntil:5000,specialShieldUntil:0});
vm.runInContext(s.slice(s.indexOf('function meyShieldGeometry'),s.indexOf('function kiraPlay')),c);
for(const [on,vx] of [[true,0],[true,2],[true,-2],[false,2]]){
 c.player.on=on;c.player.vx=vx;const b=c.meyShieldGeometry();assert.equal(b.cx,118);assert.ok(b.cy-b.ry<=136);assert.ok(b.cy+b.ry>=252);assert.ok(c.shieldBlocksProjectile(b.cx,b.cy-55,0));assert.ok(c.shieldBlocksProjectile(b.cx,b.cy+55,0));assert.equal(c.shieldBlocksProjectile(b.cx+200,b.cy,0),false);
}
c.defenseUntil=0;assert.equal(c.shieldBlocksProjectile(118,200),false);assert.ok(s.includes('const b=meyPlay()?meyShieldGeometry():kiraShieldGeometry()'));console.log('26 comprobaciones de geometría y protección de Mey superadas.');
