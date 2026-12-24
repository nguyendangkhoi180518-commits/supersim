// Hiệu ứng: hạt, rung màn hình, khựng hình, chữ bay, âm thanh
const FX={
 parts:[],texts:[],trauma:0,freeze:0,flash:0,flashCol:"#fff",muted:false,reduce:false,
 add(p){if(this.parts.length>420)this.parts.shift();p.life=p.max=p.life||1;this.parts.push(p);return p},
 shake(v){this.trauma=Math.min(1,Math.max(this.trauma,v))},
 hit(sec){this.freeze=Math.max(this.freeze,sec)},
 white(v,col){this.flash=Math.max(this.flash,v);this.flashCol=col||"#fff"},
 offset(){if(this.reduce||this.trauma<=0)return[0,0];const m=this.trauma*this.trauma*16;return[(Math.random()*2-1)*m,(Math.random()*2-1)*m]},
 text(x,y,txt,col,size,o){this.texts.push(Object.assign({x,y,txt,col:col||"#ffe58a",size:size||26,life:1,vy:-60},o||{}))},
 // vụn đá
 chunks(x,y,n,cols,pw){for(let i=0;i<n;i++){const a=-Math.PI/2+(Math.random()-.5)*2.4,v=(pw||320)*(.4+Math.random()*.8);
  this.add({k:"sq",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:900,s:5+Math.random()*7,c:cols[i%cols.length],rot:Math.random()*6,vr:(Math.random()-.5)*14,life:.6+Math.random()*.5})}},
 sparks(x,y,n,col,pw){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=(pw||260)*(.3+Math.random());
  this.add({k:"dot",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:200,s:2+Math.random()*3.5,c:col,life:.35+Math.random()*.4})}},
 stars(x,y,n,cols,pw){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=(pw||300)*(.3+Math.random());
  this.add({k:"star",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,g:260,s:7+Math.random()*9,c:cols[i%cols.length],rot:Math.random()*6,vr:(Math.random()-.5)*8,life:.7+Math.random()*.6})}},
 hearts(x,y,n){for(let i=0;i<n;i++)this.add({k:"heart",x:x+(Math.random()-.5)*40,y,vx:(Math.random()-.5)*40,vy:-80-Math.random()*60,g:-20,s:10+Math.random()*8,c:i%2?"#ff7a9c":"#ff9ab8",life:.9+Math.random()*.5,delay:i*.06})},
 coinFly(x,y,tx,ty,n){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=120+Math.random()*180;
  this.add({k:"coin",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,g:700,s:9+Math.random()*3,tx,ty,t0:.28+Math.random()*.2,life:1.6,rot:Math.random()*6})}},
 eggFly(x,y,tx,ty,tier){this.add({k:"egg",x,y,vx:0,vy:-260,g:900,s:34,tx,ty,t0:.55,tier,life:2.2})},
 confetti(x,y,n,cols){for(let i=0;i<n;i++){const a=-Math.PI/2+(Math.random()-.5)*2.6,v=300+Math.random()*420;
  this.add({k:"conf",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:520,s:6+Math.random()*6,c:cols[i%cols.length],rot:Math.random()*6,vr:(Math.random()-.5)*16,life:1.4+Math.random()*1,drag:.985})}},
 update(dt){
  this.trauma=Math.max(0,this.trauma-dt*1.7);this.flash=Math.max(0,this.flash-dt*3.2);
  const pd=this.freeze>0?dt*.08:dt;this.freeze=Math.max(0,this.freeze-dt);
  for(let i=this.parts.length-1;i>=0;i--){const p=this.parts[i];
   if(p.delay>0){p.delay-=pd;continue}
   p.life-=pd;if(p.life<=0){if(p.done)p.done(p);this.parts.splice(i,1);continue}
   const age=p.max-p.life;
   if(p.tx!==undefined&&age>p.t0){const dx=p.tx-p.x,dy=p.ty-p.y,d=Math.hypot(dx,dy),sp=Math.min(d,(500+(age-p.t0)*1700)*pd);
    p.x+=dx/Math.max(d,1)*sp;p.y+=dy/Math.max(d,1)*sp;p.vx*=.8;p.vy*=.8;if(d<16){p.life=0;if(p.done)p.done(p);this.parts.splice(i,1)}continue}
   p.vy+=(p.g||0)*pd;if(p.drag){p.vx*=p.drag;p.vy*=p.drag}p.x+=p.vx*pd;p.y+=p.vy*pd;if(p.vr)p.rot+=p.vr*pd}
  for(let i=this.texts.length-1;i>=0;i--){const t=this.texts[i];t.life-=dt*1.1;t.y+=t.vy*dt;t.vy*=.96;if(t.life<=0)this.texts.splice(i,1)}},
 draw(g){
  for(const p of this.parts){if(p.delay>0)continue;const a=Math.min(1,p.life/(p.max*.45));g.globalAlpha=Math.max(0,a);
   if(p.k==="sq"){g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/2,p.s,p.s*.75);g.fillStyle="rgba(255,255,255,.3)";g.fillRect(-p.s/2,-p.s/2,p.s,p.s*.2);g.restore()}
   else if(p.k==="dot"){g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.s*(.5+.5*a),0,TAU);g.fill()}
   else if(p.k==="star"){star(g,p.x,p.y,p.s*(.6+.4*a),p.rot,p.c)}
   else if(p.k==="heart"){g.save();g.translate(p.x,p.y);g.fillStyle=p.c;const s=p.s;g.beginPath();g.moveTo(0,s*.35);g.bezierCurveTo(-s,-s*.25,-s*.45,-s*.9,0,-s*.4);g.bezierCurveTo(s*.45,-s*.9,s,-s*.25,0,s*.35);g.fill();g.restore()}
   else if(p.k==="coin"){g.save();g.translate(p.x,p.y);const w=Math.abs(Math.cos(p.rot+p.max*0+(p.max-p.life)*9));g.scale(.35+.65*w,1);ell(g,0,0,p.s,p.s,"#ffd23f","#b8860b",2);ell(g,0,0,p.s*.55,p.s*.55,null,"#e0a800",1.5);g.restore()}
   else if(p.k==="egg"){g.globalAlpha=1;drawEgg(g,p.tier,p.x,p.y,p.s,{t:0})}
   else if(p.k==="conf"){g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.scale(1,Math.abs(Math.sin(p.rot*2))+.15);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);g.restore()}}
  g.globalAlpha=1;
  for(const t of this.texts){g.globalAlpha=Math.min(1,t.life*1.6);const sc=1+Math.max(0,t.life-.8)*2.2;g.font="900 "+Math.round(t.size*sc)+"px 'Trebuchet MS','Segoe UI',sans-serif";g.textAlign="center";g.lineJoin="round";g.lineWidth=Math.max(4,t.size*.2);g.strokeStyle="#2a1850";g.strokeText(t.txt,t.x,t.y);g.fillStyle=t.col;g.fillText(t.txt,t.x,t.y)}
  g.globalAlpha=1},
 drawFlash(g,W,H){if(this.flash>0&&!this.reduce){g.globalAlpha=Math.min(.85,this.flash);g.fillStyle=this.flashCol;g.fillRect(0,0,W,H);g.globalAlpha=1}}
};
// âm thanh tổng hợp bằng WebAudio
let AC=null;
function tone(f,d,type,vol,slide,delay){if(FX.muted)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();
 const t0=AC.currentTime+(delay||0),o=AC.createOscillator(),g2=AC.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t0);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t0+d);
 g2.gain.setValueAtTime(vol||.06,t0);g2.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g2);g2.connect(AC.destination);o.start(t0);o.stop(t0+d+.02)}catch(e){}}
const SFX={
 tap(c){tone(260+Math.min(c||0,30)*14,.09,"triangle",.07,.7)},
 crit(){tone(660,.14,"triangle",.08,1.6);tone(990,.2,"sine",.06,1.3,.04)},
 coin(){tone(1200,.07,"square",.025,1.2);tone(1600,.09,"square",.02,1,.05)},
 rock(){[300,420,560,760].forEach((f,i)=>tone(f,.16,"triangle",.07,1,i*.05))},
 egg(){[523,659,784,1047].forEach((f,i)=>tone(f,.18,"sine",.07,1,i*.07))},
 warm(p){tone(380+p*260,.1,"sine",.07,1.2)},
 crack(){tone(900,.05,"square",.05,.4);tone(500,.08,"sawtooth",.04,.4,.03)},
 hatch(){[392,523,659,784,1047,1319].forEach((f,i)=>tone(f,.28,"triangle",.07,1,i*.09))},
 rare(){[523,659,784,1047,1319,1568,2093].forEach((f,i)=>tone(f,.34,"sine",.07,1,i*.08));tone(130,.8,"sine",.08,1.4)},
 pet(){tone(700,.08,"sine",.06,1.5);tone(1000,.12,"sine",.05,1.3,.06)},
 ui(){tone(520,.06,"triangle",.05,1.3)},
 buy(){tone(520,.08,"square",.04);tone(780,.12,"square",.04,1,.07)},
 no(){tone(140,.16,"sawtooth",.05,.7)},
 swoosh(){tone(300,.25,"sine",.04,2.4)}
};
