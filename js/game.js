// Linh Thú Super Sim – bước 1: đào quặng, trứng, ấp trứng, chuồng thú, sách thú
const $=s=>document.querySelector(s);
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const choice=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const easeBack=x=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const fmt=n=>{n=Math.floor(n);const u=["","K","M","B","T","Qa"];let i=0,x=n;while(x>=1000&&i<5){x/=1000;i++}return (i?x.toFixed(x<10?2:x<100?1:0):x)+u[i]};

// ---------- lưu game ----------
// Liên kết thử nghiệm (#selftest=1, #give=all, #coins=..., v.v.) dùng kho lưu riêng, không bao giờ ghi đè tiến trình thật của bé.
const DEBUGHASH=/(^|&)(selftest|give|coins|eggs|zone|hatch|place|warm|evo|feed|quiz|set|obs|trek|daily|hits|tap|ff|charge|grade)=/.test(location.hash.slice(1));
const KEY=DEBUGHASH?"linhthu-supersim-test":"linhthu-supersim-v1";
const defState=()=>({v:1,coins:0,total:0,pick:0,breaks:0,eggs:[2,0,0,0],slots:[null,null,null,null],nslots:1,owned:{},pity:0,opened:0,team:[],newPets:[],set:{mute:false,reduce:false},tut:{},grade:1,gset:0,zone:0,zu:[1,0,0,0,0],lv:{},stat:{toan:[0,0],tv:[0,0]},lessons:0,day:{d:"",n:0},rep:[],dq:null,stk:{last:"",n:0},trek:{},t:Date.now()});
let S=defState();
try{const o=JSON.parse(localStorage.getItem(KEY)||"null");if(o&&o.v===1)S=Object.assign(defState(),o,{set:Object.assign(defState().set,o.set||{})})}catch(e){}
// lớp đã bỏ (Lớp 2 cũ): giữ nguyên thú, xu, tiến trình; chỉ hỏi lại bé muốn học gì
if(!gradeOf(S.grade)){S.grade=1;S.gset=0}
function save(){S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
FX.muted=S.set.mute;FX.reduce=S.set.reduce;
setInterval(save,5000);addEventListener("beforeunload",save);document.addEventListener("visibilitychange",()=>{if(document.hidden)save()});

// ---------- canvas ----------
const cv=$("#stage"),g=cv.getContext("2d");let W=0,H=0,dpr=1;
function resize(){const r=$("#app").getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=W+"px";cv.style.height=H+"px"}
addEventListener("resize",resize);resize();
function chipPos(id){const a=$("#app").getBoundingClientRect(),b=$(id).getBoundingClientRect();return[b.left-a.left+b.width/2,b.top-a.top+b.height/2]}
function pulse(id){const e=$(id);e.classList.remove("pulse");void e.offsetWidth;e.classList.add("pulse")}
let toastT;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),2000)}
function hint(m){$("#hint").textContent=m||"";$("#hint").style.opacity=m?1:0}

// ---------- tính toán ----------
const teamBonus=()=>S.team.reduce((a,id)=>{const p=S.owned[id];if(!p)return a;const sp=SP(id);return a+RAR[sp.r].base*(1+.5*(p.stage-1))*(1+.1*p.stars)},0);
// sức đào của từng thú: độ hiếm × bậc (bậc 2 = ×1.5, bậc 3 = ×2, bậc 4 = ×2.5, bậc 5 = ×3) × sao; thú tiến hóa đào mạnh hơn và nhanh hơn
const petPow=id=>{const p=S.owned[id];if(!p)return 0;return RAR[SP(id).r].base*(1+.5*(p.stage-1))*(1+.1*p.stars)};
const petStrike=id=>(1+S.pick)*ZONES[S.zone].mul*(.5+2*petPow(id));
const fm1=n=>n<10?(Math.round(n*10)/10).toString().replace(".",","):fmt(n);
const petRate=id=>1+.35*((S.owned[id]||{stage:1}).stage-1);
const cpt=()=>(1+S.pick)*(1+teamBonus())*ZONES[S.zone].mul;
const evoNeed=o=>o.stage===1?Math.max(3,5-o.stars):o.stage===2?Math.max(8,15-o.stars*2):o.stage===3?Math.max(12,22-o.stars*2):o.stage===4?Math.max(18,30-o.stars*2):0;
const pickCost=()=>Math.floor(15*1.45**S.pick);
const totalEggs=()=>S.eggs.reduce((a,b)=>a+b,0);
const freeSlot=()=>{for(let i=0;i<S.nslots;i++)if(!S.slots[i])return i;return -1};
const slotPrice=[0,0,500,5000,50000];

// ---------- tab ----------
let tab="mine";
function setTab(t,quiet){if(typeof quiz!=="undefined"&&quiz.open)quizCancel();if(trek.on&&t!=="mine")trekExit();tab=t;document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("on",b.dataset.t===t));
 for(const p of["mine","school","hatch","pen"])$("#p-"+p).classList.toggle("on",p===t);
 $("#p-book").style.display=t==="book"?"block":"none";
 if(t==="book"){S.newPets=[];buildBook()}
 if(t==="hatch")renderHatchUI();
 if(t==="school")renderSchool();
 if(t==="pen")renderPetInfo();
 if(t==="mine")renderMineUI();
 if(!quiet)SFX.ui();updateDots();updateHint();closeResultIfAny();renderSkills()}
document.querySelectorAll("#tabs button").forEach(b=>b.onclick=e=>setTab(b.dataset.t));
$("#eggChip").onclick=()=>setTab("hatch");
function updateDots(){$("#dotHatch").classList.toggle("on",tab!=="hatch"&&totalEggs()>0&&freeSlot()>=0);$("#dotBook").classList.toggle("on",tab!=="book"&&S.newPets.length>0)}
function updateHint(){
 if(tab==="mine")hint(!S.tut.mine&&!quiz.open&&!trek.on?"Chạm vào quặng để đào xu! Thỉnh thoảng sẽ rơi ra trứng 🥚":"");
 else if(tab==="school")hint("");
 else if(tab==="hatch")hint(ph?"":(ht.sel>=0?"Chạm vào quả trứng để sưởi ấm nó!":(totalEggs()>0?"Chọn một quả trứng bên dưới để đặt vào ổ":"Hết trứng rồi, đi đào hoặc mua thêm nhé!")));
 else if(tab==="pen")hint(Object.keys(S.owned).length?"Chạm vào linh thú để vuốt ve hoặc cho ăn":"Chưa có linh thú nào. Hãy ấp trứng nhé!");
 else hint("")}

// ================= CẢNH ĐÀO =================
const ORE_THEMES=[{c:"#8d8aa8",cr:["#8fe8ff","#ffb0e8"]},{c:"#a89a7d",cr:["#ffe066","#ffd23f"]},{c:"#8a98b8",cr:["#9ad0ff","#d0a8ff"]},{c:"#a8847a",cr:["#ff9a7a","#ffcf8a"]},{c:"#7a9a8a",cr:["#8affc0","#c8ff9a"]}];
const mine={ore:null,obs:null,since:0,crit:0,qs:0,combo:0,comboT:0,pets:[],
 motes:Array.from({length:36},()=>({x:Math.random(),y:Math.random(),v:.008+Math.random()*.02,s:1+Math.random()*2.2,ph:Math.random()*6})),
 bgc:Array.from({length:8},(_,i)=>({x:(i+.5)/8+(Math.random()-.5)*.06,y:.08+Math.random()*.3,s:.5+Math.random()*.7,c:["#8fe8ff","#ffb0e8","#ffe066","#b8a0ff"][i%4]}))};
const zoneOres=()=>ZONES[S.zone].ores||ORE_THEMES;
function newOre(){const th=choice(zoneOres()),max=Math.min(34,10+Math.floor(S.breaks/4)+S.zone*2);
 mine.ore={hp:max,max,sq:0,pop:0,th,rs:Array.from({length:10},()=>.86+Math.random()*.22),ca:Array.from({length:8},()=>Math.random()*TAU),dmg:0,qz:S.breaks>=2&&Math.random()<.14,qdone:false,mult:1};
 mine.since++;mine.obs=null;
 if(S.breaks>=3&&mine.since>=4&&(mine.since>=7||Math.random()<.45)){mine.since=0;mine.obs={pop:0,t:0,man:false}}}
newOre();
const oreGeom=()=>({cx:W/2,cy:H*(.43-.14*mine.qs),s:Math.min(W*.3,H*.165)});
const groundY=()=>H*.66;
function gain(c){S.coins+=c;S.total+=c}
function hitOre(x,y,pet){const o=mine.ore;if(o.hp<=0||o.pop<.8||mine.obs)return;
 let c=typeof pet==="string"?petStrike(pet):cpt()*(pet?.5:1);const crit=!pet&&(mine.crit>0||Math.random()<.08);if(!pet&&mine.crit>0)mine.crit--;if(crit)c*=3;addCharge(pet?.02:.008);
 o.hp--;o.sq=1;gain(c);if(!pet){mine.combo++;mine.comboT=1}
 const th=o.th;
 FX.chunks(x,y,crit?10:(pet?3:5),[th.c,"#6a6488",th.cr[0]],crit?380:260);FX.sparks(x,y,crit?12:5,crit?"#ffe58a":"#fff",crit?320:220);
 FX.text(x+(Math.random()-.5)*40,y-30,"+"+fmt(c),crit?"#ff9a6a":(pet?"#d9c6ff":"#ffe58a"),crit?38:pet?20:26);
 if(crit){FX.stars(x,y,8,["#fff2a0","#ffb0e8","#8fe8ff"],340);FX.shake(.35);FX.hit(.04);SFX.crit()}else{FX.shake(pet?.05:.12);SFX.tap(mine.combo)}
 if(o.hp<=0)breakOre();else if(o.qz&&!o.qdone&&o.hp<=o.max*.55&&!quiz.open)oreQuiz();
 updateHUD()}
// quặng đố: trả lời đúng thì nhận thưởng nhân lên, sai/bỏ qua thì đào bình thường, không bị phạt
function oreQuiz(){const o=mine.ore;o.qdone=true;
 openQuiz({subj:"mix",minLvl:Math.min(3,1+S.zone),prog:"💎 Quặng đố: đúng thì thưởng lớn!",skipText:"Đào tiếp",onSkip:()=>{},onCancel:()=>{},
  onSolved:res=>{if(mine.ore!==o)return;o.mult=res.revealed?1.5:res.first?4:2;const G=oreGeom();FX.stars(G.cx,G.cy,16,["#ffe58a","#fff","#8fe8ff"],380);FX.text(G.cx,G.cy-G.s*1.3,"Thưởng ×"+o.mult+"!","#ffe58a",34);SFX.rare();addCharge(res.first?.2:.08);save()}})}
function drawQz(){const o=mine.ore;if(!o.qz||o.qdone||mine.obs||o.pop<.8)return;const G=oreGeom(),R=G.s,p=1+Math.sin(time*5)*.08;
 g.save();g.translate(G.cx+R*.85,G.cy-R*.95);g.scale(p,p);g.shadowColor="#ffd23f";g.shadowBlur=16;ell(g,0,0,R*.28,R*.28,"#ffd23f","#a8720a",R*.04);g.shadowBlur=0;g.fillStyle="#5a3a00";g.font="900 "+Math.round(R*.4)+"px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText("?",0,R*.02);g.restore()}
function breakOre(){const o=mine.ore,G=oreGeom(),th=o.th;
 const bonus=o.max*cpt()*1.5*(o.mult||1);gain(bonus);S.breaks++;addCharge(.34);dqAdd("ore");
 FX.hit(.09);FX.shake(.6);FX.white(.55,"#fff8d8");FX.chunks(G.cx,G.cy,30,[th.c,"#6a6488",th.cr[0],th.cr[1]],520);FX.stars(G.cx,G.cy,14,[th.cr[0],th.cr[1],"#fff2a0"],420);
 const[tx,ty]=chipPos("#coinChip");FX.coinFly(G.cx,G.cy,tx-34,ty,12);FX.text(G.cx,G.cy-G.s,"+"+fmt(bonus),"#ffe58a",44);SFX.rock();
 setTimeout(()=>{SFX.coin();pulse("#coinChip")},420);
 // trứng rơi
 let tier=-1;const r=Math.random(),z=S.zone;if(z>=2&&r<.015)tier=2;else if(S.breaks>=6&&r<.04+z*.015)tier=1;else if(r<.24||S.breaks===2)tier=0;
 if(tier>=0){S.eggs[tier]++;const[ex,ey]=chipPos("#eggChip");FX.eggFly(G.cx,G.cy,ex,ey,tier);
  setTimeout(()=>{SFX.egg();pulse("#eggChip");toast("Nhặt được "+EGGS[tier].n+"! 🥚");updateHUD();updateDots();if(tab==="hatch")renderHatchUI()},700)}
 if(!S.tut.mine){S.tut.mine=1;updateHint()}
 newOre();save()}
function syncMinePets(){const want=S.team.filter(id=>S.owned[id]);
 mine.pets=mine.pets.filter(p=>want.includes(p.id));
 want.forEach((id,i)=>{if(!mine.pets.find(p=>p.id===id)){const hx=W*(.2+.3*i+.05);mine.pets.push({id,x:hx,y:groundY()+H*.07,hx,hy:groundY()+H*.07+(i%2)*H*.035,mode:"idle",t:1+Math.random()*2,hop:0,hv:0,sq:0,dir:1,i})}})}
function updateMine(dt){const o=mine.ore;mine.qs+=((quiz.open?1:0)-mine.qs)*Math.min(1,dt*8);const G=oreGeom();
 if(mine.obs){const b=mine.obs;b.pop=Math.min(1,b.pop+dt*3);b.t+=dt;if(!b.man&&b.pop>=1&&b.t>1&&!quiz.open&&!ph&&!evo)startObsQuiz()}
 o.sq=Math.max(0,o.sq-dt*6);o.pop=Math.min(1,o.pop+dt*3.2);mine.comboT-=dt;if(mine.comboT<=0)mine.combo=0;
 syncMinePets();
 for(const p of mine.pets){p.sq=Math.max(0,p.sq-dt*5);
  if(p.hv!==0||p.hop>0){p.hv-=1500*dt;p.hop+=p.hv*dt;if(p.hop<=0){p.hop=0;p.hv=0;p.sq=-.5}}
  if(p.mode==="idle"){p.t-=dt;p.x+=(p.hx-p.x)*Math.min(1,dt*3);p.y+=(p.hy-p.y)*Math.min(1,dt*3);if(p.t<=0&&o.pop>.9&&!mine.obs){p.mode="go";p.tx=G.cx+(p.i-1)*G.s*.95;p.ty=G.cy+G.s*1.05+(p.i%2)*8}}
  else if(p.mode==="go"){const dx=p.tx-p.x,dy=p.ty-p.y,d=Math.hypot(dx,dy);p.dir=dx<0?-1:1;if(d<8){p.mode="strike";p.t=.18;p.hv=520;hitOre(G.cx+(p.i-1)*G.s*.4,G.cy+G.s*.3,p.id);p.sq=.8}else{const st=Math.min(d,360*dt);p.x+=dx/d*st;p.y+=dy/d*st}}
  else if(p.mode==="strike"){p.t-=dt;if(p.t<=0){p.mode="idle";p.t=(1.6+Math.random()*2.2)/petRate(p.id)}}}}
function drawCave(){if(PhongCanh.ten[S.zone]){PhongCanh.ve(g,S.zone,W,H,time,{tyLe:dpr});return} // phong cảnh mới (js/phong-canh.js); khu chưa có cảnh mới thì vẽ kiểu cũ bên dưới
 const zn=ZONES[S.zone];
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,zn.bg[0]);gr.addColorStop(.55,zn.bg[1]);gr.addColorStop(1,zn.bg[2]);g.fillStyle=gr;g.fillRect(-20,-20,W+40,H+40);
 mine.bgc.forEach((c,i)=>{const col=zn.bgc[i%4],x=c.x*W,y=c.y*H,s=c.s*H*.05;const gl=g.createRadialGradient(x,y,2,x,y,s*3.2);gl.addColorStop(0,col+"55");gl.addColorStop(1,col+"00");g.fillStyle=gl;g.fillRect(x-s*3.2,y-s*3.2,s*6.4,s*6.4);crystal(g,x,y,s*.5,s*1.1,Math.sin(c.x*9)*.4,col,0)});
 g.fillStyle=zn.bg[2];g.beginPath();g.moveTo(0,0);for(let x=0;x<=W;x+=W/9){g.lineTo(x,H*(.03+((x*13)%7)*.012));g.lineTo(x+W/18,H*(.09+((x*7)%5)*.016))}g.lineTo(W,0);g.closePath();g.fill();
 g.fillStyle=zn.far;g.beginPath();g.moveTo(0,groundY());for(let x=0;x<=W+20;x+=20)g.lineTo(x,groundY()-H*(.05+Math.abs(Math.sin(x*.018))*.06+Math.abs(Math.sin(x*.045))*.03));g.lineTo(W,groundY());g.closePath();g.fill();
 drawDecor(true);
 for(const m of mine.motes){if(zn.fall){m.y+=m.v*.016*1.8;if(m.y>1)m.y=0}else{m.y-=m.v*.016;if(m.y<0)m.y=1}g.globalAlpha=.25+.25*Math.sin(time*2+m.ph);g.fillStyle=zn.mote;g.beginPath();g.arc(((m.x+Math.sin(time*.4+m.ph)*.03)%1)*W,m.y*H,m.s,0,TAU);g.fill()}g.globalAlpha=1;
 const gy=groundY();const dg=g.createLinearGradient(0,gy,0,H);dg.addColorStop(0,zn.gr[0]);dg.addColorStop(.12,zn.gr[1]);dg.addColorStop(1,zn.gr[2]);g.fillStyle=dg;g.fillRect(-20,gy,W+40,H);
 g.fillStyle=zn.line;g.fillRect(-20,gy,W+40,5);drawDecor(false);
 for(let i=0;i<14;i++){const x=((i*97)%100)/100*W,y=gy+H*(.04+((i*53)%30)/100*.4);ell(g,x,y,8+(i%4)*4,4+(i%3)*2,"rgba(255,255,255,.06)",null)}}
function drawObs(){const ob=mine.obs,G=oreGeom(),z=ZONES[S.zone],R=G.s,pop=easeBack(Math.min(1,ob.pop)),sh=ob.pop>=1&&!quiz.open?Math.sin(time*9)*R*.01:0;
 const base=G.cy+R*.95;g.save();g.translate(G.cx+sh,base);g.scale(Math.max(.01,pop),Math.max(.01,pop));g.translate(-G.cx,-base);
 g.fillStyle="rgba(0,0,0,.3)";g.beginPath();g.ellipse(G.cx,base+4,R*1.05,R*.17,0,0,TAU);g.fill();
 const x=G.cx-R*1.02,y=G.cy-R*.98,w=R*2.04,hh=R*1.94;rr(x,y,w,hh,R*.3);const bg=g.createLinearGradient(x,y,x+w,y+hh);bg.addColorStop(0,shadeC(z.ob.c,1.4));bg.addColorStop(.5,z.ob.c);bg.addColorStop(1,shadeC(z.ob.c,.5));g.fillStyle=bg;g.fill();
 g.save();rr(x,y,w,hh,R*.3);g.clip();g.strokeStyle="rgba(0,0,0,.22)";g.lineWidth=R*.04;
 if(S.zone===0){for(let r=1;r<5;r++){g.beginPath();g.moveTo(x,y+hh*r/5);g.lineTo(x+w,y+hh*r/5);g.stroke();for(let c=0;c<3;c++){const bx=x+w*((c+(r%2?.5:0))/3);g.beginPath();g.moveTo(bx,y+hh*(r-1)/5);g.lineTo(bx,y+hh*r/5);g.stroke()}}}
 else if(S.zone===1){g.strokeStyle="rgba(20,90,40,.7)";g.lineWidth=R*.07;for(let i=0;i<5;i++){g.beginPath();g.moveTo(x+w*(i+.3)/5,y);for(let k=1;k<=6;k++)g.lineTo(x+w*(i+.3)/5+Math.sin(k*1.7+i+time)*R*.12,y+hh*k/6);g.stroke()}}
 else if(S.zone===2){g.fillStyle="rgba(255,255,255,.35)";for(let i=0;i<4;i++){g.beginPath();g.moveTo(x+w*(.1+i*.25),y);g.lineTo(x+w*(.25+i*.25),y);g.lineTo(x+w*(.05+i*.25),y+hh);g.lineTo(x-w*.1+w*i*.25,y+hh);g.fill()}}
 else if(S.zone===3){g.strokeStyle="rgba(255,220,90,"+(.6+.3*Math.sin(time*4))+")";g.lineWidth=R*.06;for(let i=0;i<4;i++){g.beginPath();g.moveTo(x+w*(.15+i*.22),y);g.lineTo(x+w*(.3+i*.2),y+hh*.4);g.lineTo(x+w*(.2+i*.22),y+hh*.7);g.lineTo(x+w*(.35+i*.2),y+hh);g.stroke()}}
 else if(S.zone===5){g.fillStyle="rgba(255,255,255,.55)";for(let i=0;i<7;i++){g.beginPath();g.arc(x+w*pr(i,1),y+hh*pr(i,2),R*(.08+pr(i,3)*.12),0,TAU);g.fill()}}
 else if(S.zone===6){g.strokeStyle="rgba(120,70,20,.4)";g.lineWidth=R*.05;for(let i=0;i<6;i++){g.beginPath();g.moveTo(x,y+hh*(i+.5)/6);for(let k=1;k<=8;k++)g.lineTo(x+w*k/8,y+hh*(i+.5)/6+Math.sin(k*1.3+i+time*2)*R*.08);g.stroke()}}
 else if(S.zone===7){g.fillStyle="rgba(255,255,255,.35)";for(let i=0;i<8;i++){g.beginPath();g.arc(x+w*pr(i,1),y+hh*(((pr(i,2)-time*.1)%1+1)%1),R*(.05+pr(i,3)*.07),0,TAU);g.fill()}}
 else if(S.zone===8){for(let i=-6;i<8;i++){g.fillStyle=i%2?"rgba(255,255,255,.5)":"rgba(255,255,255,.0)";g.beginPath();g.moveTo(x+w*i/6,y);g.lineTo(x+w*(i+1)/6,y);g.lineTo(x+w*(i+1)/6-w*.5,y+hh);g.lineTo(x+w*i/6-w*.5,y+hh);g.fill()}}
 else if(S.zone===9){const rc=["#ff5a5a","#ff9a3a","#ffe066","#7dffb0","#5be3ff","#c76bff"];g.lineWidth=R*.1;for(let i=0;i<6;i++){g.strokeStyle=rc[i]+"cc";g.beginPath();g.arc(G.cx,y+hh*1.05,R*(1.5-i*.16),Math.PI*1.05,Math.PI*1.95);g.stroke()}}
 else{g.strokeStyle="rgba(255,255,255,.5)";g.lineWidth=R*.04;for(let i=1;i<5;i++){g.beginPath();g.ellipse(G.cx,G.cy,R*.2*i,R*.2*i*.9,time*.4*i,0,TAU);g.stroke()}}
 g.restore();rr(x,y,w,hh,R*.3);g.strokeStyle=shadeC(z.ob.c,.35);g.lineWidth=R*.07;g.stroke();
 g.font=Math.round(R*.85)+"px 'Segoe UI Emoji','Apple Color Emoji',sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(z.ob.ico,G.cx,G.cy+R*.05);g.textBaseline="alphabetic";
 g.restore();
 if(ob.pop>=1){const by=G.cy-R*1.3+Math.sin(time*4)*4;g.fillStyle="#fff";g.beginPath();g.arc(G.cx,by,R*.2,0,TAU);g.fill();g.strokeStyle="#6a4ac0";g.lineWidth=3;g.stroke();g.fillStyle="#6a4ac0";g.font="900 "+Math.round(R*.28)+"px 'Trebuchet MS',sans-serif";g.textAlign="center";g.fillText("?",G.cx,by+R*.1);
  if(!quiz.open){g.font="900 15px 'Trebuchet MS',sans-serif";g.fillStyle="#fff";g.lineWidth=4;g.strokeStyle="#2a1850";g.strokeText(z.ob.n+" · chạm để giải đố",G.cx,G.cy+R*1.3);g.fillText(z.ob.n+" · chạm để giải đố",G.cx,G.cy+R*1.3)}}}
function drawOre(){const o=mine.ore,G=oreGeom(),th=o.th,R=G.s;
 const pop=easeBack(o.pop),k=Math.max(.01,pop)*(1+o.sq*.07),ky=Math.max(.01,pop)*(1-o.sq*.1);
 const base=G.cy+R*.92;g.save();g.translate(G.cx,base);g.scale(k,ky);g.translate(-G.cx,-base);
 // bóng + hào quang
 const gl=g.createRadialGradient(G.cx,G.cy,R*.2,G.cx,G.cy,R*2);gl.addColorStop(0,th.cr[0]+"66");gl.addColorStop(1,th.cr[0]+"00");g.fillStyle=gl;g.fillRect(G.cx-R*2,G.cy-R*2,R*4,R*4);
 g.fillStyle="rgba(0,0,0,.3)";g.beginPath();g.ellipse(G.cx,base+4,R*1.0,R*.17,0,0,TAU);g.fill();
 const n=o.rs.length,pts=o.rs.map((r,i)=>{const a=i/n*TAU-Math.PI/2;return[G.cx+Math.cos(a)*R*r*1.08,G.cy+Math.sin(a)*R*r*.92]});
 const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 const path=()=>{g.beginPath();const s0=mid(pts[n-1],pts[0]);g.moveTo(s0[0],s0[1]);for(let i=0;i<n;i++){const p=pts[i],q=mid(p,pts[(i+1)%n]);g.quadraticCurveTo(p[0],p[1],q[0],q[1])}g.closePath()};
 path();const bg=g.createLinearGradient(G.cx-R,G.cy-R,G.cx+R,G.cy+R);bg.addColorStop(0,shadeC(th.c,1.35));bg.addColorStop(.5,th.c);bg.addColorStop(1,shadeC(th.c,.55));g.fillStyle=bg;g.fill();
 g.save();path();g.clip();
 g.fillStyle="rgba(255,255,255,.18)";g.beginPath();g.ellipse(G.cx-R*.35,G.cy-R*.5,R*.5,R*.2,-.5,0,TAU);g.fill();
 g.fillStyle="rgba(0,0,0,.12)";for(let i=0;i<6;i++)ell(g,G.cx+Math.sin(i*4.1)*R*.7,G.cy+Math.cos(i*2.9)*R*.6,R*.1,R*.07,"rgba(0,0,0,.12)",null);
 // vết nứt theo máu
 const nc=Math.floor((1-o.hp/o.max)*8);g.strokeStyle="rgba(30,15,50,.75)";g.lineWidth=R*.03;g.lineCap="round";
 for(let i=0;i<nc;i++){const a=o.ca[i];g.beginPath();g.moveTo(G.cx+Math.cos(a)*R*.08,G.cy+Math.sin(a)*R*.08);g.lineTo(G.cx+Math.cos(a+.2)*R*.5,G.cy+Math.sin(a+.2)*R*.5);g.lineTo(G.cx+Math.cos(a-.1)*R*.95,G.cy+Math.sin(a-.1)*R*.95);g.stroke()}
 if(o.sq>0){g.fillStyle="rgba(255,255,255,"+o.sq*.4+")";g.fillRect(G.cx-R*1.3,G.cy-R*1.3,R*2.6,R*2.6)}
 g.restore();path();g.strokeStyle=shadeC(th.c,.3);g.lineWidth=R*.07;g.lineJoin="round";g.stroke();
 // tinh thể mọc ra
 crystal(g,G.cx-R*.42,G.cy-R*.62,R*.17,R*.44,-.35,th.cr[0],14);crystal(g,G.cx+R*.4,G.cy-R*.7,R*.19,R*.52,.3,th.cr[1],14);crystal(g,G.cx+R*.02,G.cy-R*.78,R*.22,R*.62,0,th.cr[0],18);
 crystal(g,G.cx-R*.7,G.cy+R*.15,R*.1,R*.26,-.7,th.cr[1],8);crystal(g,G.cx+R*.74,G.cy+R*.2,R*.1,R*.28,.7,th.cr[0],8);
 g.restore();
 // thanh máu
 if(o.pop>.9){const bw=R*1.5,bx=G.cx-bw/2,by=G.cy-R*1.35;rr(bx-3,by-3,bw+6,17,8.5);g.fillStyle="rgba(15,8,35,.85)";g.fill();g.strokeStyle="#fff";g.lineWidth=2;g.stroke();
  const fr=Math.max(0,o.hp/o.max);if(fr>0){rr(bx,by,Math.max(8,bw*fr),11,5.5);const hg=g.createLinearGradient(0,by,0,by+11);hg.addColorStop(0,th.cr[0]);hg.addColorStop(1,shadeC(th.cr[0],.6));g.fillStyle=hg;g.fill()}}}
function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function drawMine(){drawCave();if(mine.obs)drawObs();else{drawOre();drawQz()}
 const sz=Math.min(86,W*.2);const arr=[...mine.pets].sort((a,b)=>a.y-b.y);
 for(const p of arr){const sp=SP(p.id),ow=S.owned[p.id];if(!ow)continue;drawPet(g,sp,ow.stage,p.x,p.y,sz,{t:time+p.i,hop:p.hop,sq:p.sq,flip:p.dir<0,walk:p.mode==="go",mood:p.mode==="strike"?"happy":"normal"})}
 if(mine.combo>=3){const s=24+Math.min(mine.combo,30);g.font="900 "+s+"px 'Trebuchet MS',sans-serif";g.textAlign="center";g.lineWidth=6;g.strokeStyle="#2a1850";g.lineJoin="round";g.strokeText("x"+mine.combo,W*.5,H*.2);g.fillStyle="#ffb347";g.fillText("x"+mine.combo,W*.5,H*.2)}}

// ================= CẢNH ẤP TRỨNG =================
const ht={sel:-1,wob:0,wobv:0,sq:0,clouds:Array.from({length:5},()=>({x:Math.random(),y:.08+Math.random()*.25,s:.7+Math.random()*.7,v:.01+Math.random()*.01}))};
let ph=null; // đang nở
const eggGeom=()=>({x:W/2,y:H*.3,size:Math.min(W*.44,H*.22)});
function rollRarity(tier){const od=EGGS[tier].odds;let r=Math.random()*100,k=0,res="C";const ks=RARKEYS;
 for(let i=0;i<5;i++){k+=od[i];if(r<k){res=ks[i];break}}
 if(res==="C"&&S.pity>=PITY-1)res="R";S.pity=res==="C"?S.pity+1:0;return res}
function pickEgg(i){ht.sel=i;renderHatchUI();updateHint()}
function placeEgg(tier){const i=freeSlot();if(i<0||S.eggs[tier]<=0){SFX.no();toast(i<0?"Hết ô ấp! Hãy mở thêm ô hoặc ấp xong trứng.":"Không còn trứng này");return}
 S.eggs[tier]--;S.slots[i]={tier,warm:0};ht.sel=i;SFX.buy();FX.sparks(W/2,H*.5,14,"#ffe58a",240);ht.sq=1;save();updateHUD();renderHatchUI();updateHint();updateDots()}
function buyEgg(tier){const c=EGGS[tier].cost;if(S.coins<c){SFX.no();toast("Chưa đủ xu!");return}S.coins-=c;S.eggs[tier]++;SFX.buy();pulse("#coinChip");save();updateHUD();renderHatchUI();updateDots()}
function buySlot(){const n=S.nslots+1,c=slotPrice[n];if(n>4)return;if(S.coins<c){SFX.no();toast("Cần "+fmt(c)+" xu để mở ô ấp");return}S.coins-=c;S.nslots=n;SFX.rare();FX.stars(W/2,H*.5,16,["#ffe58a","#fff","#8fe8ff"],360);save();updateHUD();renderHatchUI()}
function warmEgg(){if(ph||ht.sel<0||quiz.open)return;const s=S.slots[ht.sel];if(!s)return;const E=EGGS[s.tier],G=eggGeom();
 const before=s.warm/E.need;s.warm++;const fr=s.warm/E.need;
 ht.wobv+=(Math.random()<.5?-1:1)*5;ht.sq=1;
 FX.hearts(G.x,G.y-G.size*.2,1);FX.sparks(G.x+(Math.random()-.5)*G.size*.5,G.y+(Math.random()-.5)*G.size*.5,4,"#ffe58a",160);SFX.warm(fr);FX.shake(.06);
 if(before<.55&&fr>=.55&&fr<1&&!s.qz){s.qz=1;const idx=ht.sel;setTimeout(()=>eggQuiz(idx,s),500)}
 for(const th of[.3,.55,.8])if(before<th&&fr>=th&&fr<1){SFX.crack();FX.shake(.3);FX.white(.25,"#fff5c0");FX.sparks(G.x,G.y,16,"#fff2a0",320);FX.text(G.x,G.y-G.size*.7,"Rắc!","#fff2a0",34)}
 if(fr>=1)startHatch();else updateSlotBar()}
// ấp trứng thông minh: nửa chừng có câu đố, đúng thì trứng ấm nhanh hơn (sai/bỏ qua không bị phạt)
function eggQuiz(idx,s){if(quiz.open||ph||S.slots[idx]!==s||tab!=="hatch")return;const E=EGGS[s.tier];
 openQuiz({subj:"mix",prog:"🥚 Câu đố ấp trứng",skipText:"Ấp tiếp",onSkip:()=>{},onCancel:()=>{},
  onSolved:res=>{if(S.slots[idx]!==s)return;const add=Math.ceil(E.need*(res.revealed?.04:res.first?.18:.1));s.warm=Math.min(E.need-1,s.warm+add);const G=eggGeom();FX.hearts(G.x,G.y,8);FX.text(G.x,G.y-G.size*.7,"Trứng ấm hơn rồi! +"+add,"#ffe58a",28);SFX.warm(s.warm/E.need);updateSlotBar();save()}})}
function startHatch(){$("#p-hatch").classList.remove("on");const s=S.slots[ht.sel],tier=s.tier;const rar=rollRarity(tier);const sp=choice(SPECIES.filter(x=>x.r===rar));
 ph={t:0,phase:"shake",tier,sp,rar,slot:ht.sel,isNew:!S.owned[sp.id],shells:[],petT:0,shown:false};SFX.crack();updateHint()}
function updateHatchSeq(dt){const P=ph,G=eggGeom();P.t+=dt;
 if(P.phase==="shake"){const k=P.t/1.4;ht.wob=Math.sin(P.t*38)*(.04+.22*k);ht.sq=.3+.5*Math.abs(Math.sin(P.t*20));
  if(Math.random()<.5)FX.sparks(G.x+(Math.random()-.5)*G.size,G.y+(Math.random()-.5)*G.size,1,"#fff2a0",120);if(Math.random()<.18)SFX.crack();FX.shake(.12+.3*k);
  if(P.t>=1.4){P.phase="burst";P.t=0;burstEgg()}}
 else if(P.phase==="burst"){if(P.t>.5){P.phase="reveal";P.t=0}}
 else if(P.phase==="reveal"){P.petT+=dt;if(P.petT>1.2&&!P.shown){P.shown=true;showResult()}}
 for(const sh of P.shells){sh.x+=sh.vx*dt;sh.y+=sh.vy*dt;sh.vy+=1100*dt;sh.rot+=sh.vr*dt}}
function burstEgg(){const P=ph,G=eggGeom(),cols=["#ff7a9c","#ffd23f","#7dffb0","#5be3ff","#c76bff","#fff"];
 FX.hit(.14);FX.shake(.9);FX.white(1,"#fffbe0");
 const n={C:14,R:30,E:55,L:90,M:140}[P.rar];FX.confetti(G.x,G.y,n,cols);FX.stars(G.x,G.y,n/2,[RAR[P.rar].c,"#fff","#ffe58a"],520);
 if(P.rar==="L"||P.rar==="E"||P.rar==="M")for(let i=0;i<3;i++)setTimeout(()=>{FX.confetti(rnd(W*.2,W*.8),H*.3,28,cols);FX.stars(W/2,H*.4,10,[RAR[P.rar].c,"#fff"],420)},250+i*300);
 P.shells=[{half:0,x:G.x,y:G.y,vx:-170,vy:-420,rot:0,vr:-3},{half:1,x:G.x,y:G.y,vx:170,vy:-260,rot:0,vr:3}];
 const wasNew=!S.owned[P.sp.id];if(wasNew){S.owned[P.sp.id]={stage:1,stars:0,bond:0};S.newPets.push(P.sp.id);if(S.team.length<3)S.team.push(P.sp.id)}else S.owned[P.sp.id].stars++;
 S.opened++;dqAdd("hatch");S.slots[P.slot].done=true;ht.wob=0;ht.sq=0;
 if(P.rar==="L"||P.rar==="E"||P.rar==="M")SFX.rare();else SFX.hatch();save();updateHUD()}
function showResult(){const P=ph,sp=P.sp,rar=RAR[P.rar],el=EL[sp.el],ow=S.owned[sp.id];
 const r=$("#result");r.style.setProperty("--rc",rar.c);
 r.innerHTML='<div class="sheet">'+(P.isNew?'<div class="newtag">MỚI!</div>':'<div class="newtag" style="background:linear-gradient(#ffd23f,#f0a020);color:#4a2a00">Trùng! +1 ⭐</div>')+
 '<h2>'+sp.n[0]+'</h2><div class="chips" style="justify-content:center"><span class="tag" style="color:'+rar.c+';border-color:'+rar.c+'">'+rar.n+'</span><span class="tag" style="color:'+el.c+';border-color:'+el.c+'">'+el.ico+' Hệ '+el.n+'</span></div>'+
 '<p class="small" style="margin:6px 0 8px">'+sp.desc+(P.isNew?"":" (Bạn có "+ow.stars+" ⭐)")+'</p><button class="btn g" id="btnOk" style="width:100%">Tuyệt vời!</button></div>';
 r.classList.add("on");$("#btnOk").onclick=endHatch;SFX.ui()}
function closeResultIfAny(){}
function endHatch(){$("#result").classList.remove("on");if(tab==="hatch")$("#p-hatch").classList.add("on");S.slots[ph.slot]=null;ph=null;ht.sel=-1;for(let i=0;i<S.nslots;i++)if(S.slots[i]){ht.sel=i;break}
 save();renderHatchUI();updateHint();updateDots();SFX.ui()}
function drawHatch(dt){
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,"#6a4ac0");gr.addColorStop(.5,"#b480e0");gr.addColorStop(1,"#ffc0e0");g.fillStyle=gr;g.fillRect(-20,-20,W+40,H+40);
 for(const c of ht.clouds){c.x+=c.v*dt;if(c.x>1.2)c.x=-.2;g.fillStyle="rgba(255,255,255,.2)";const x=c.x*W,y=c.y*H,r=30*c.s;g.beginPath();g.arc(x,y,r,0,TAU);g.arc(x+r,y+5,r*.8,0,TAU);g.arc(x-r,y+7,r*.7,0,TAU);g.fill()}
 for(let i=0;i<22;i++){const x=((i*73)%100)/100*W,y=((i*41)%60)/100*H;g.globalAlpha=.4+.4*Math.sin(time*2+i);star(g,x,y,2+(i%3),time*.3+i,"#fff")}g.globalAlpha=1;
 // đồi và tổ
 g.fillStyle="#8a5ac0";g.beginPath();g.moveTo(0,H*.62);g.quadraticCurveTo(W*.3,H*.5,W*.6,H*.62);g.quadraticCurveTo(W*.85,H*.7,W,H*.58);g.lineTo(W,H);g.lineTo(0,H);g.fill();
 g.fillStyle="#6a3aa0";g.beginPath();g.moveTo(0,H*.74);g.quadraticCurveTo(W*.5,H*.62,W,H*.76);g.lineTo(W,H);g.lineTo(0,H);g.fill();
 const G=eggGeom(),ny=G.y+G.size*.62;
 g.fillStyle="#5a3a1a";g.beginPath();g.ellipse(G.x,ny+10,G.size*.62,G.size*.2,0,0,TAU);g.fill();
 for(let i=0;i<26;i++){g.strokeStyle=i%2?"#c9a066":"#a8804a";g.lineWidth=4;const a=i/26*TAU;g.beginPath();g.moveTo(G.x+Math.cos(a)*G.size*.3,ny+8+Math.sin(a)*G.size*.07);g.lineTo(G.x+Math.cos(a+.25)*G.size*.64,ny+8+Math.sin(a+.25)*G.size*.2);g.stroke()}
 // trứng
 const s=ht.sel>=0?S.slots[ht.sel]:null;
 if(!ph){ht.wobv+=(-ht.wob*140-ht.wobv*7)*dt;ht.wob+=ht.wobv*dt}ht.sq=Math.max(0,ht.sq-dt*5);
 if(s&&(!ph||ph.phase==="shake")){const fr=s.warm/EGGS[s.tier].need;const idle=Math.sin(time*2)*.02*(1+fr*2);
  const crack=ph?1:Math.max(0,(fr-.25)/.75);
  g.save();drawEgg(g,s.tier,G.x,G.y,G.size,{t:time,wob:ht.wob+idle,crack,glow:ph?1:fr*.7,sq:ht.sq*.6});g.restore()}
 else if(!s&&!ph){g.fillStyle="rgba(255,255,255,.55)";g.font="900 20px 'Trebuchet MS',sans-serif";g.textAlign="center";g.fillText("Ổ trống",G.x,G.y);}
 // sau khi nở
 if(ph){const P=ph;
  if(P.phase!=="shake"){const col=RAR[P.rar].c;g.save();g.translate(G.x,G.y);g.rotate(time*.5);const a=Math.min(1,(P.phase==="burst"?P.t*2:1))*.5;
   for(let i=0;i<12;i++){g.rotate(TAU/12);const rg=g.createLinearGradient(0,0,G.size*2.2,0);rg.addColorStop(0,col+"cc");rg.addColorStop(1,col+"00");g.globalAlpha=a*(i%2?.5:1);g.fillStyle=rg;g.beginPath();g.moveTo(0,0);g.lineTo(G.size*2.2,-G.size*.16);g.lineTo(G.size*2.2,G.size*.16);g.closePath();g.fill()}g.globalAlpha=1;g.restore()}
  for(const sh of P.shells)drawEggHalf(g,P.tier,sh.x,sh.y,G.size,sh.half,sh.rot,time);
  if(P.phase==="reveal"){const k=clamp(P.petT/.6,0,1),sc=easeBack(k);const bounce=P.petT<2.4?Math.abs(Math.sin(P.petT*5))*(1-P.petT/2.4)*G.size*.4:0;
   drawPet(g,P.sp,1,G.x,G.y+G.size*.5,G.size*1.15*Math.max(.01,sc),{t:time,hop:bounce,sq:bounce>G.size*.02?-.1:.3*(1-k),mood:"happy",glow:true})}}}

// ================= CẢNH CHUỒNG THÚ =================
const pen={pets:[],sel:null,clouds:Array.from({length:4},()=>({x:Math.random(),y:.06+Math.random()*.16,s:.8+Math.random()*.8,v:.012+Math.random()*.01})),
 flowers:Array.from({length:40},(_,i)=>({x:Math.random(),y:Math.random(),c:["#ff9ac0","#fff0a0","#ffffff","#b0e0ff"][i%4]}))};
const penBounds=()=>({x0:W*.1,x1:W*.9,y0:H*.5,y1:H*.74});
function syncPen(){const ids=Object.keys(S.owned);const b=penBounds();
 for(const id of ids)if(!pen.pets.find(p=>p.id===id)){pen.pets.push({id,x:rnd(b.x0,b.x1),y:rnd(b.y0,b.y1),tx:0,ty:0,t:Math.random()*2,dir:1,hop:0,hv:0,sq:0,mood:"normal",mt:0,walk:false})}}
function updatePen(dt){syncPen();const b=penBounds();
 for(const p of pen.pets){p.sq=Math.max(0,p.sq-dt*4);if(p.sq<0)p.sq=Math.min(0,p.sq+dt*4);p.mt=Math.max(0,p.mt-dt);if(p.mt<=0&&p.mood==="happy")p.mood="normal";
  if(p.hop>0||p.hv>0){p.hv-=1500*dt;p.hop+=p.hv*dt;if(p.hop<=0){p.hop=0;p.hv=0;p.sq=-.4}}
  p.t-=dt;
  if(p.walk){const dx=p.tx-p.x,dy=p.ty-p.y,d=Math.hypot(dx,dy);if(d<5||p.t<-6){p.walk=false;p.t=1+Math.random()*3}else{const st=Math.min(d,48*dt);p.x+=dx/d*st;p.y+=dy/d*st;p.dir=dx<0?-1:1}}
  else if(p.t<=0){if(Math.random()<.65){p.walk=true;p.tx=rnd(b.x0,b.x1);p.ty=rnd(b.y0,b.y1);p.t=0}else{p.t=1+Math.random()*2;if(p.hop===0&&Math.random()<.6){p.hv=420}}}}}
function penScale(y){const b=penBounds();return .78+.42*clamp((y-b.y0)/(b.y1-b.y0),0,1)}
function drawPen(dt){
 const gr=g.createLinearGradient(0,0,0,H*.5);gr.addColorStop(0,"#79c8ff");gr.addColorStop(1,"#d6f1ff");g.fillStyle=gr;g.fillRect(-20,-20,W+40,H*.5+20);
 g.fillStyle="#ffe58a";g.beginPath();g.arc(W*.8,H*.14,28,0,TAU);g.fill();const sg=g.createRadialGradient(W*.8,H*.14,10,W*.8,H*.14,90);sg.addColorStop(0,"rgba(255,240,160,.6)");sg.addColorStop(1,"rgba(255,240,160,0)");g.fillStyle=sg;g.fillRect(W*.8-90,H*.14-90,180,180);
 for(const c of pen.clouds){c.x+=c.v*dt*.5;if(c.x>1.2)c.x=-.2;g.fillStyle="rgba(255,255,255,.85)";const x=c.x*W,y=c.y*H,r=26*c.s;g.beginPath();g.arc(x,y,r,0,TAU);g.arc(x+r,y+4,r*.8,0,TAU);g.arc(x-r,y+6,r*.7,0,TAU);g.arc(x+r*.2,y-r*.5,r*.8,0,TAU);g.fill()}
 g.fillStyle="#8fd88a";g.beginPath();g.moveTo(0,H*.46);g.quadraticCurveTo(W*.25,H*.38,W*.5,H*.45);g.quadraticCurveTo(W*.8,H*.52,W,H*.4);g.lineTo(W,H);g.lineTo(0,H);g.fill();
 const gg=g.createLinearGradient(0,H*.46,0,H);gg.addColorStop(0,"#6ac86a");gg.addColorStop(1,"#3a9a52");g.fillStyle=gg;g.fillRect(-20,H*.49,W+40,H);
 for(const f of pen.flowers){const x=f.x*W,y=H*.5+f.y*H*.45;ell(g,x,y,3,3,f.c,null);ell(g,x,y,1.2,1.2,"#ffb020",null)}
 // hàng rào
 g.fillStyle="#c08a52";const fy=H*.49;for(let x=-5;x<W+20;x+=34){g.fillRect(x,fy-22,10,34);g.beginPath();g.arc(x+5,fy-22,5,Math.PI,0);g.fill()}g.fillRect(0,fy-14,W,6);g.fillRect(0,fy-2,W,6);
 g.fillStyle="rgba(0,0,0,.12)";g.fillRect(0,fy+10,W,4);
 const arr=[...pen.pets].sort((a,b)=>a.y-b.y),base=Math.min(92,W*.21);
 for(const p of arr){const o=S.owned[p.id];if(!o)continue;const sc=penScale(p.y),sz=base*sc;
  if(pen.sel===p.id){g.fillStyle="rgba(255,255,255,.4)";g.beginPath();g.ellipse(p.x,p.y+2,sz*.6,sz*.15,0,0,TAU);g.fill();g.strokeStyle="#fff";g.lineWidth=3;g.setLineDash([6,5]);g.lineDashOffset=-time*14;g.beginPath();g.ellipse(p.x,p.y+2,sz*.62,sz*.17,0,0,TAU);g.stroke();g.setLineDash([])}
  drawPet(g,SP(p.id),o.stage,p.x,p.y,sz,{t:time+SP(p.id).i,hop:p.hop,sq:p.sq,flip:p.dir<0,walk:p.walk,mood:p.mood,glow:SP(p.id).r==="L"||SP(p.id).r==="M"});
  if(pen.sel===p.id){const sp=SP(p.id);g.font="900 14px 'Trebuchet MS',sans-serif";const nm=sp.n[o.stage-1],tw=g.measureText(nm).width+18;rr(p.x-tw/2,p.y-sz*1.55-4,tw,22,11);g.fillStyle="rgba(30,15,70,.88)";g.fill();g.strokeStyle=RAR[sp.r].c;g.lineWidth=2;g.stroke();g.fillStyle="#fff";g.textAlign="center";g.fillText(nm,p.x,p.y-sz*1.55+12)}}
if(pen.feed&&S.owned[pen.feed.id]){const F=pen.feed,o=S.owned[F.id],sp=SP(F.id),big=Math.min(W*.46,H*.22);g.fillStyle="rgba(30,16,80,.42)";g.fillRect(-20,-20,W+40,H+40);F.t=Math.max(0,F.t-dt);F.hop=F.mood==="happy"&&F.t>0?Math.abs(Math.sin(F.t*9))*22:0;g.fillStyle="rgba(0,0,0,.25)";g.beginPath();g.ellipse(W/2,H*.3+big*.5,big*.5,big*.12,0,0,TAU);g.fill();drawPet(g,sp,o.stage,W/2,H*.3+big*.5,big,{t:time,hop:F.hop,mood:F.mood,glow:sp.r==="L"||sp.r==="M"})}
 if(!pen.pets.length){g.font="900 20px 'Trebuchet MS',sans-serif";g.textAlign="center";g.fillStyle="rgba(40,20,90,.8)";g.fillText("Chuồng còn trống 🌱",W/2,H*.62)}}
function tapPen(x,y){const base=Math.min(92,W*.21);let best=null,bd=1e9;
 for(const p of pen.pets){const sz=base*penScale(p.y),dx=x-p.x,dy=y-(p.y-sz*.55),d=Math.hypot(dx,dy);if(d<sz*.68&&d<bd){best=p;bd=d}}
 if(best){pen.sel=best.id;best.hv=480;best.sq=.8;best.mood="happy";best.mt=1.6;best.walk=false;best.t=1.5;FX.hearts(best.x,best.y-base*.9,4);FX.sparks(best.x,best.y-base*.5,6,"#fff",160);SFX.pet();renderPetInfo()}
 else if(pen.sel){pen.sel=null;renderPetInfo()}}

// ================= GIAO DIỆN DOM =================
function updateHUD(){$("#eggCount").textContent=totalEggs();$("#coins").textContent=fmt(shown)}
let shown=S.coins;
function renderZoneRow(){const z=ZONES[S.zone],nx=ZONES[S.zone+1];$("#zName").textContent=(S.zone+1)+". "+z.n;$("#zInfo").textContent="Xu ×"+z.mul+" · Chướng ngại: "+z.ob.n;$("#zL").disabled=S.zone===0;
 const r=$("#zR");if(!nx){r.textContent="▶";r.disabled=true}else if(S.zu[S.zone+1]){r.innerHTML="▶";r.disabled=false}else{r.innerHTML='🔒 <span class="price"><i class="coin"></i>'+fmt(nx.cost)+"</span>";r.disabled=S.coins<nx.cost}}
function setZone(n){S.zone=n;mine.obs=null;mine.since=0;newOre();mine.ore.pop=0;FX.white(.3,"#fff");FX.text(W/2,H*.3,ZONES[n].n,"#fff2a0",32);SFX.swoosh();save();renderMineUI();renderSkills(true)}
$("#zL").onclick=()=>{if(S.zone>0&&!quiz.open)setZone(S.zone-1)};
$("#zR").onclick=()=>{if(quiz.open)return;const nx=ZONES[S.zone+1];if(!nx)return;if(S.zu[S.zone+1])return setZone(S.zone+1);if(S.coins<nx.cost){SFX.no();toast("Cần "+fmt(nx.cost)+" xu để mở khu này");return}S.coins-=nx.cost;S.zu[S.zone+1]=1;SFX.rare();FX.stars(W/2,H*.5,20,["#ffe58a","#fff"],380);updateHUD();setZone(S.zone+1)};
function renderMineUI(){renderZoneRow();$("#pickName").textContent="Cuốc cấp "+(S.pick+1);$("#pickDesc").textContent="Xu mỗi lần chạm: "+fmt(cpt())+(teamBonus()>0?"  (đội thú +"+Math.round(teamBonus()*100)+"%)":"");$("#pickCost").textContent=fmt(pickCost());$("#btnPick").disabled=S.coins<pickCost()}
$("#btnPick").onclick=()=>{if(S.coins<pickCost()){SFX.no();return}S.coins-=pickCost();S.pick++;SFX.buy();pulse("#coinChip");FX.white(.2,"#ffe58a");FX.stars(W/2,H*.7,10,["#ffe58a","#fff"],300);FX.text(W/2,H*.62,"Cuốc cấp "+(S.pick+1)+"!","#ffe58a",34);save();renderMineUI();updateHUD()};
function eggCanvas(tier,w,h){const c=document.createElement("canvas");c.width=w*2;c.height=h*2;const x=c.getContext("2d");x.scale(2,2);drawEgg(x,tier,w/2,h*.46,h*.78,{t:1});return c}
function renderHatchUI(){const sl=$("#slots");sl.innerHTML="";
 for(let i=0;i<4;i++){const b=document.createElement("button");b.className="slot";const s=S.slots[i];
  if(i>=S.nslots){const n=S.nslots+1;b.innerHTML=i===S.nslots?'🔒<br><span class="price"><i class="coin"></i>'+fmt(slotPrice[n])+'</span>':'🔒';b.style.opacity=i===S.nslots?1:.45;if(i===S.nslots)b.onclick=buySlot}
  else if(s){b.classList.add("has");if(ht.sel===i)b.classList.add("sel");b.appendChild(eggCanvas(s.tier,52,60));const bar=document.createElement("div");bar.className="bar";bar.innerHTML='<i style="width:'+Math.min(100,s.warm/EGGS[s.tier].need*100)+'%"></i>';b.appendChild(bar);b.onclick=()=>{if(!ph)pickEgg(i)}}
  else{b.innerHTML='<span style="opacity:.7">Ổ trống</span>';if(freeSlot()===i){b.style.borderColor="#7dffb0"}}
  b.dataset.i=i;sl.appendChild(b)}
 const inv=$("#inv");inv.innerHTML="";
 EGGS.forEach((E,t)=>{const row=document.createElement("div");row.className="inv";row.appendChild(eggCanvas(t,40,48));
  const nm=document.createElement("div");nm.className="nm";nm.innerHTML=E.n+' <span class="cnt">x'+S.eggs[t]+'</span><div class="small">Chạm '+E.need+' lần</div>';row.appendChild(nm);
  const pb=document.createElement("button");pb.className="btn g";pb.textContent="Đặt";pb.disabled=S.eggs[t]<=0||freeSlot()<0;pb.onclick=()=>placeEgg(t);row.appendChild(pb);
  const bb=document.createElement("button");bb.className="btn y";bb.innerHTML='<span class="price"><i class="coin"></i>'+fmt(E.cost)+'</span>';bb.disabled=S.coins<E.cost;bb.onclick=()=>buyEgg(t);row.appendChild(bb);inv.appendChild(row)})}
function updateSlotBar(){const s=S.slots[ht.sel];if(!s)return;const e=document.querySelector('.slot[data-i="'+ht.sel+'"] .bar i');if(e)e.style.width=Math.min(100,s.warm/EGGS[s.tier].need*100)+"%"}
function renderPetInfo(){const box=$("#petinfo"),id=pen.sel;
 if(!id||!S.owned[id]){const n=Object.keys(S.owned).length;box.innerHTML='<div class="row"><div style="flex:1"><b>Chuồng thú</b><div class="small">Linh thú đã có: '+n+'/'+SPECIES.length+(n?' · Chạm vào thú để xem, cho ăn và tiến hóa':' · Hãy ấp trứng đầu tiên!')+'</div></div><span style="font-size:30px">🏡</span></div>'+(S.team.length?'<div class="small" style="margin-top:6px">Đội đi đào: '+S.team.map(i=>SP(i).n[S.owned[i].stage-1]).join(", ")+'</div>':"");return}
 const sp=SP(id),o=S.owned[id],rar=RAR[sp.r],el=EL[sp.el],inTeam=S.team.includes(id),need=evoNeed(o),ready=o.stage<MAXST&&o.bond>=need;
 const nxt=o.stage<MAXST?(1+S.pick)*ZONES[S.zone].mul*(.5+2*RAR[sp.r].base*(1+.5*o.stage)*(1+.1*o.stars)):0,pw='<div class="small" style="margin-bottom:2px">⛏️ Sức đào: <b>'+fm1(petStrike(id))+' xu/lần</b>, nhanh ×'+petRate(id).toFixed(2)+(nxt?' · tiến hóa lên: <b style="color:#7dffb0">'+fm1(nxt)+' xu/lần</b>':' · mạnh nhất rồi!')+'</div>';
 const bar=pw+(o.stage>=MAXST?'<div class="small">🌟 Đã tiến hóa tối đa!</div>':'<div class="small">💗 Tình bạn '+Math.min(o.bond,need)+'/'+need+(ready?" · Sẵn sàng tiến hóa!":" · cho ăn bằng bài học để tăng")+'</div><div class="bondbar'+(ready?" full":"")+'"><i style="width:'+Math.min(100,o.bond/need*100)+'%"></i></div>');
 box.innerHTML='<div class="petcard"><div class="row"><div style="flex:1"><div style="font-size:20px;font-weight:900">'+sp.n[o.stage-1]+'</div><div class="chips"><span class="tag" style="color:'+rar.c+';border-color:'+rar.c+'">'+rar.n+'</span><span class="tag" style="color:'+el.c+';border-color:'+el.c+'">'+el.ico+' '+el.n+'</span></div></div>'+
 '<div style="text-align:right"><div class="dots">'+[1,2,3,4,5].map(i=>'<i class="'+(i<=o.stage?"on":"")+'"></i>').join("")+'</div><div class="small">Bậc '+o.stage+'/'+MAXST+'</div><div class="stars">'+(o.stars?"⭐".repeat(Math.min(o.stars,6)):'<span class="small">Chưa có sao</span>')+'</div></div></div>'+bar+
 '<div class="row">'+(o.stage<MAXST?'<button class="btn '+(ready?"y":"g")+' sm" id="btnFeed" style="flex:1.3">'+(ready?(o.stage>=3?"🧠 Thử thách tiến hóa!":"✨ Tiến hóa!"):"🍎 Cho ăn (giải đố)")+'</button>':'')+'<button class="btn '+(inTeam?"p":"")+' sm" id="btnTeam" style="flex:1">'+(inTeam?"Rút khỏi đội":"⭐ Vào đội")+'</button><button class="btn sm" id="btnView">👁</button></div></div>';
 if($("#btnFeed"))$("#btnFeed").onclick=()=>ready?startEvo(id):feedPet(id);
 $("#btnTeam").onclick=()=>{if(inTeam)S.team=S.team.filter(x=>x!==id);else{if(S.team.length>=3){toast("Đội tối đa 3 linh thú!");SFX.no();return}S.team.push(id)}SFX.buy();save();renderPetInfo();renderMineUI();renderSkills(true)};
 $("#btnView").onclick=()=>openSpecies(id)}
// ---- cho ăn bằng bài học ----
function feedPet(id){if(quiz.open||evo||!S.owned[id])return;const o=S.owned[id],sp=SP(id);pen.feed={id,mood:"normal",t:0};
 openQuiz({subj:"mix",prog:"Cho "+sp.n[o.stage-1]+" ăn",skipText:"Để sau",
  onSkip:()=>{pen.feed=null},onCancel:()=>{pen.feed=null},
  onSolved:res=>{const gotBond=!res.revealed;if(gotBond)o.bond++;const c=Math.round(lessonUnit()*(res.revealed?.1:res.first?.8:.4));gain(c);dqAdd("feed");
   pen.feed.mood="happy";pen.feed.t=1.2;const gx=W/2,gy=H*.3;FX.hearts(gx,gy,gotBond?8:3);FX.text(gx,gy-60,gotBond?"💗 +1 tình bạn":"Cùng cố gắng nhé!",gotBond?"#ff9ac0":"#d9c6ff",30);if(c>0)FX.text(gx,gy-20,"+"+fmt(c),"#ffe58a",24);SFX.pet();addCharge(res.first?.34:.15);
   const need=evoNeed(o);if(o.stage<MAXST&&o.bond>=need&&o.bond-1<need){FX.stars(gx,gy,18,["#ffe58a","#fff"],380);setTimeout(()=>toast("✨ "+sp.n[o.stage-1]+" sẵn sàng tiến hóa!"),500)}
   updateHUD();save();setTimeout(()=>{pen.feed=null;renderPetInfo()},1300)}})}
// ---- tiến hóa ----
let evo=null,evoC=null;
// tiến hóa lên bậc 4 và 5: phải qua thử thách 3 câu (đáp án gợi ý hiện ra nếu sai, nên bé nào cũng qua được)
function startEvo(id){const o=S.owned[id];if(!o||o.stage>=MAXST||o.bond<evoNeed(o)||evo||quiz.open)return;if(o.stage<3)return startEvoNow(id);
 let n=0;const step=()=>{if(!S.owned[id]||S.owned[id]!==o)return;if(n>=3)return startEvoNow(id);
  openQuiz({subj:"mix",minLvl:o.stage>=4?3:2,prog:"🧠 Thử thách tiến hóa "+(n+1)+"/3",skipText:"Để sau",onSkip:()=>{},onCancel:()=>{},onSolved:()=>{n++;setTimeout(step,250)}})};step()}
function startEvoNow(id){const o=S.owned[id];if(!o||evo||quiz.open)return;evo={id,t:0,sw:false,from:o.stage};document.body.classList.add("inevo");pen.sel=id;SFX.swoosh();renderSkills(true)}
function updateEvo(dt){const E=evo;E.t+=dt;
 if(E.t<1.9){FX.shake(.05+E.t*.12);if(Math.random()<.4)FX.sparks(W/2+(Math.random()-.5)*160,H*.4+(Math.random()-.5)*160,1,"#fff2a0",140);if(Math.random()<.12)SFX.warm(E.t/1.9)}
 else if(!E.sw){E.sw=true;const o=S.owned[E.id],sp=SP(E.id);o.stage++;FX.hit(.12);FX.shake(.9);FX.white(1,"#fffbe0");FX.confetti(W/2,H*.4,80,["#ff7a9c","#ffd23f","#7dffb0","#5be3ff","#c76bff","#fff"]);FX.stars(W/2,H*.4,30,[EL[sp.el].c,"#fff","#ffe58a"],520);SFX.rare();save()}
 else if(E.t>4.4){const o=S.owned[E.id],sp=SP(E.id);toast(sp.n[E.from-1]+" → "+sp.n[o.stage-1]+"! Sức đào: "+fm1(petStrike(E.id))+" xu/lần");evo=null;document.body.classList.remove("inevo");renderPetInfo();renderMineUI();renderSkills(true)}}
function drawEvo(){const E=evo,sz=Math.min(W*.5,H*.24),cx=W/2,cy=H*.4,sp=SP(E.id),o=S.owned[E.id];
 g.fillStyle="rgba(15,6,40,"+Math.min(.72,E.t*1.2)+")";g.fillRect(-20,-20,W+40,H+40);
 const col=EL[sp.el].c;g.save();g.translate(cx,cy);g.rotate(time*.6);const a=Math.min(1,E.t/1.2)*.55;
 for(let i=0;i<14;i++){g.rotate(TAU/14);const rg=g.createLinearGradient(0,0,sz*2.6,0);rg.addColorStop(0,col+"cc");rg.addColorStop(1,col+"00");g.globalAlpha=a*(i%2?.5:1);g.fillStyle=rg;g.beginPath();g.moveTo(0,0);g.lineTo(sz*2.6,-sz*.18);g.lineTo(sz*2.6,sz*.18);g.closePath();g.fill()}g.globalAlpha=1;g.restore();
 if(E.t<1.9){const k=E.t/1.9,cw=Math.ceil(sz*2.2);evoC=evoC||document.createElement("canvas");evoC.width=evoC.height=cw;const x=evoC.getContext("2d");x.clearRect(0,0,cw,cw);drawPet(x,sp,E.from,cw/2,cw*.82,sz,{t:time,mood:"happy"});x.globalCompositeOperation="source-atop";x.fillStyle="#fff";x.fillRect(0,0,cw,cw);x.globalCompositeOperation="source-over";
  const bob=Math.abs(Math.sin(E.t*11))*14*k;drawPet(g,sp,E.from,cx,cy+sz*.5-bob,sz*(1+k*.12),{t:time,mood:"happy",glow:true});g.globalAlpha=Math.min(1,k*k*1.1);g.drawImage(evoC,cx-cw/2,cy+sz*.5-bob-cw*.82+ (cw*.82-cw*.82),cw,cw);g.globalAlpha=1;
  g.fillStyle="#fff";g.font="900 22px 'Trebuchet MS',sans-serif";g.textAlign="center";g.fillText("Đang tiến hóa...",cx,cy+sz*.95)}
 else{const k=Math.min(1,(E.t-1.9)/.7);drawPet(g,sp,o.stage,cx,cy+sz*.5,sz*1.2*Math.max(.01,easeBack(k)),{t:time,mood:"happy",glow:true,hop:E.t<3.4?Math.abs(Math.sin((E.t-1.9)*6))*12:0});
  g.textAlign="center";g.lineJoin="round";g.font="900 30px 'Trebuchet MS',sans-serif";g.lineWidth=7;g.strokeStyle="#2a1850";g.strokeText(sp.n[o.stage-1],cx,cy+sz*1.05);g.fillStyle="#ffe58a";g.fillText(sp.n[o.stage-1],cx,cy+sz*1.05)}}
// ---- sách thú ----
let bookCards=[];
function buildBook(){const el=$("#p-book");const have=Object.keys(S.owned).length;
 el.innerHTML='<h2>📖 Sách linh thú</h2><div class="small">Đã gặp '+have+'/'+SPECIES.length+' loài · chạm vào thẻ để xem chi tiết</div><div class="grid" id="bgrid"></div>';
 const grid=$("#bgrid");bookCards=[];
 SPECIES.forEach(sp=>{const own=!!S.owned[sp.id],c=document.createElement("div");c.className="card"+(own?" have":"");c.style.setProperty("--rc",RAR[sp.r].c);
  const cvs=document.createElement("canvas");cvs.width=240;cvs.height=220;c.appendChild(cvs);
  const lab=document.createElement("div");lab.innerHTML=(own?sp.n[S.owned[sp.id].stage-1]:"???")+'<span class="rr" style="color:'+RAR[sp.r].c+'">'+EL[sp.el].ico+' '+RAR[sp.r].n+'</span>';c.appendChild(lab);
  if(S.newPets.includes(sp.id)){const n=document.createElement("span");n.className="nw";n.textContent="MỚI";c.appendChild(n)}
  c.onclick=()=>openSpecies(sp.id);grid.appendChild(c);bookCards.push({sp,cvs,own})})}
function drawBookCards(){for(const b of bookCards){const x=b.cvs.getContext("2d");x.clearRect(0,0,240,220);
 const st=b.own?S.owned[b.sp.id].stage:1;drawPet(x,b.sp,st,120,190,100,{t:time,mood:"normal"});
 if(!b.own){x.globalCompositeOperation="source-atop";x.fillStyle="#12082a";x.fillRect(0,0,240,220);x.globalCompositeOperation="source-over"}}}
let viewer=null;
function openSpecies(id){const sp=SP(id),own=!!S.owned[id],rar=RAR[sp.r],el=EL[sp.el];
 $("#box").innerHTML='<button class="x" onclick="closeModal()">✕</button><h2>'+(own?sp.n[0]:"???")+'</h2><div class="chips" style="justify-content:center"><span class="tag" style="color:'+rar.c+';border-color:'+rar.c+'">'+rar.n+'</span><span class="tag" style="color:'+el.c+';border-color:'+el.c+'">'+el.ico+' Hệ '+el.n+'</span></div>'+
 '<div class="three">'+[0,1,2,3,4].map(i=>'<div><canvas width="200" height="210" data-s="'+i+'"></canvas>'+(own?sp.n[i]:"???")+'<br><span class="small">Bậc '+(i+1)+'</span></div>').join("")+'</div>'+
 '<p class="small">'+(own?sp.desc:"Hãy ấp trứng để gặp loài linh thú này!")+'</p>';
 $("#modal").classList.add("on");viewer={sp,own,cs:[...document.querySelectorAll("#box canvas")]};SFX.ui()}
function closeModal(){$("#modal").classList.remove("on");viewer=null}
$("#modal").addEventListener("pointerdown",e=>{if(e.target.id==="modal")closeModal()});
window.closeModal=closeModal;
function drawViewer(){if(!viewer)return;viewer.cs.forEach((c,i)=>{const x=c.getContext("2d");x.clearRect(0,0,200,210);drawPet(x,viewer.sp,i+1,100,180,i>=2?92:100,{t:time,mood:i===1?"happy":"normal"});
 if(!viewer.own){x.globalCompositeOperation="source-atop";x.fillStyle="#12082a";x.fillRect(0,0,200,210);x.globalCompositeOperation="source-over"}})}
// ---- cài đặt ----
const pctS=k=>S.stat[k]&&S.stat[k][1]?Math.round(S.stat[k][0]/S.stat[k][1]*100)+"%":"–";
$("#btnDaily").onclick=()=>{if(!quiz.open&&!evo)openDaily()};
$("#btnTrek").onclick=()=>{if(tab!=="mine")setTab("mine");trekOpen()};
$("#btnSet").onclick=()=>{SFX.ui();const sw=(k,t)=>'<div class="tg"><span>'+t+'</span><div class="sw '+(S.set[k]?"on":"")+'" data-k="'+k+'"></div></div>';
 $("#box").innerHTML='<button class="x" onclick="closeModal()">✕</button><h2>⚙️ Cài đặt</h2>'+sw("mute","🔇 Tắt âm thanh")+sw("reduce","🌿 Giảm chuyển động (bớt rung, bớt chớp)")+
 '<div class="tg"><span style="white-space:nowrap">🎓 Học</span><span class="row" style="gap:5px">'+gradeBtns("chip2","padding:5px 9px;font-size:13px;white-space:nowrap")+'</span></div>'+
 '<div class="small" style="margin:8px 0;text-align:left;line-height:1.5"><b>👪 Góc phụ huynh</b><br>Đúng ngay lần đầu: Toán '+pctS("toan")+' · Tiếng Việt '+pctS("tv")+'<br>Tiếng Anh: Từ vựng '+pctS("tuvung")+' · Mẫu câu '+pctS("maucau")+'<br>Số câu đã làm: '+S.lessons+' · Báo lỗi bài: '+S.rep.length+'<br>Đã ấp: '+S.opened+' trứng · Đã đào vỡ: '+S.breaks+' quặng<br><span style="opacity:.8">Game không thu thập dữ liệu cá nhân và không có quảng cáo; tiến trình chỉ lưu trên máy này.<br>Bài Tiếng Việt và Tiếng Anh do người soạn, cần thầy cô/phụ huynh duyệt. Nếu thấy sai, bấm “🚩 Báo lỗi” ngay trong câu hỏi.</span></div><button class="btn" id="btnTimer" style="width:100%;margin-bottom:8px">⏳ Hẹn giờ chơi (ba mẹ)</button><button class="btn p" id="btnReset" style="width:100%">Chơi lại từ đầu</button>';
 document.querySelectorAll("#box .chip2").forEach(b=>b.onclick=()=>{setGrade(b.dataset.g);SFX.ui();if(tab==="school")renderSchool();document.querySelectorAll("#box .chip2").forEach(x=>x.classList.toggle("on",x===b))});
 $("#modal").classList.add("on");
 document.querySelectorAll(".sw").forEach(s=>s.onclick=()=>{const k=s.dataset.k;S.set[k]=!S.set[k];s.classList.toggle("on",S.set[k]);FX.muted=S.set.mute;FX.reduce=S.set.reduce;save();SFX.ui()});
 $("#btnTimer").onclick=()=>{closeModal();HG.openAdmin()};
 $("#btnReset").onclick=()=>HG.guard(()=>{if(confirm("Xoá toàn bộ tiến trình và chơi lại từ đầu?")){localStorage.removeItem(KEY);location.reload()}})};

// ================= VÒNG LẶP CHÍNH =================
let time=0,last=performance.now(),bookT=0,rt=0;
function frame(now){requestAnimationFrame(frame);try{if(typeof HG!=="undefined"&&HG.locked){last=now;return}frame0(now)}catch(e){document.title="ERR "+e.message;if(typeof evo!=="undefined"&&evo){evo=null;document.body.classList.remove("inevo")}}}
function frame0(now){const raw=Math.min((now-last)/1000,.1);last=now;time+=raw;const dt=FX.freeze>0?0:raw;
 rt+=raw;if(rt>.25){rt=0;if(tab==="mine")renderMineUI();updateSkills()}
 FX.update(raw);shown+=(S.coins-shown)*Math.min(1,raw*9);if(Math.abs(S.coins-shown)<1)shown=S.coins;updateHUD();
 g.setTransform(dpr,0,0,dpr,0,0);
 const[ox,oy]=FX.offset();g.save();g.translate(ox,oy);
 if(tab==="mine"){if(trek.on){updateTrek(dt);drawTrek(dt)}else{updateMine(dt);drawMine()}}
 else if(tab==="hatch"){if(ph)updateHatchSeq(dt);drawHatch(dt)}
 else if(tab==="school"){updateSchool(dt);drawSchool(dt)}
 else if(tab==="pen"){updatePen(dt);drawPen(dt);if(evo){updateEvo(dt);if(evo)drawEvo()}}
 else{g.fillStyle="#1b1238";g.fillRect(-20,-20,W+40,H+40)}
 FX.draw(g);g.restore();FX.drawFlash(g,W,H);
 if(tab==="book"){bookT+=raw;if(bookT>.04){bookT=0;drawBookCards()}}
 drawViewer();
}
// nhập liệu
cv.addEventListener("pointerdown",e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 if(tab==="mine"){if(quiz.open||ph||trek.on)return;const G=oreGeom();if(mine.obs){if(mine.obs.pop>=.8)startObsQuiz();return}if(Math.hypot(x-G.cx,y-G.cy)<G.s*1.25||y<groundY())hitOre(clamp(x,G.cx-G.s,G.cx+G.s),clamp(y,G.cy-G.s*.8,G.cy+G.s*.8),false);if(!S.tut.mine)updateHint()}
 else if(tab==="hatch"){const G=eggGeom();if(S.slots[ht.sel]&&Math.hypot(x-G.x,y-G.y)<G.size*.75)warmEgg()}
 else if(tab==="pen")tapPen(x,y)});
// khởi động
function init(){
 const h=new URLSearchParams(location.hash.slice(1));
 S.slots=S.slots.map(x=>x&&x.done?null:x);
 if(h.get("give")==="all"){SPECIES.forEach((s,i)=>{S.owned[s.id]={stage:1+(i%5),stars:i%4,bond:0}});S.team=["rong","meo","tho"]}
 if(h.get("coins"))S.coins=+h.get("coins");
 if(h.get("eggs"))S.eggs=h.get("eggs").split(",").map(Number);
 if(h.get("grade"))setGrade(h.get("grade"));
 if(h.get("zone")){S.zu=ZONES.map(()=>1);S.zone=+h.get("zone");newOre();mine.ore.pop=1}
 if(h.get("charge"))for(const k in charge)charge[k]=+h.get("charge");
 syncMinePets();shown=S.coins;updateHUD();renderMineUI();updateDots();updateHint();
 setTab(h.get("t")||"mine",true);
 if(h.get("place")){placeEgg(+h.get("place"));if(h.get("warm")){const s=S.slots[ht.sel];s.warm=Math.floor(EGGS[s.tier].need*+h.get("warm"));}}
 if(h.get("hatch")){S.eggs[+h.get("hatch")]++;placeEgg(+h.get("hatch"));if(ht.sel<0)return requestAnimationFrame(frame);S.slots[ht.sel].warm=EGGS[S.slots[ht.sel].tier].need-1;setTab("hatch",true);if(h.get("ff"))warmEgg();else setTimeout(warmEgg,300)}
 if(h.get("hits")){mine.ore.pop=1;const G=oreGeom();for(let i=0;i<+h.get("hits");i++){mine.ore.pop=1;hitOre(G.cx,G.cy,i%3===0)}for(let i=0;i<30;i++)FX.update(.016)}
 if(h.get("tap")){setTab("pen",true);for(let k=0;k<3;k++){updatePen(.1)}const p=pen.pets[0];if(p)tapPen(p.x,p.y-30)}
 if(h.get("ff")){const n=Math.round(+h.get("ff")*60);for(let i=0;i<n;i++){time+=.016;FX.update(.016);if(ph)updateHatchSeq(.016);if(evo)updateEvo(.016)}}
 if(h.get("obs")){S.breaks=Math.max(S.breaks,5);mine.obs={pop:1,t:0,man:true};mine.ore.pop=1;if(h.get("obs")==="open")startObsQuiz()}
 if(h.get("quiz")){setTab("school",true);openQuiz({subj:h.get("quiz"),prog:"Thử"})}
 if(h.get("set")){setTab("school",true);startSet(h.get("set"))}
 if(h.get("feed")){setTab("pen",true);for(let k=0;k<3;k++)updatePen(.1);const id=Object.keys(S.owned)[0];pen.sel=id;renderPetInfo();feedPet(id)}
 if(h.get("evo")){setTab("pen",true);for(let k=0;k<3;k++)updatePen(.1);const id=Object.keys(S.owned)[+h.get("evo")-1||0];S.owned[id].stage=1;S.owned[id].bond=99;pen.sel=id;renderPetInfo();startEvo(id)}
 dqEnsure();dqDot();
 if(h.get("trek")){setTab("mine",true);trekOpen();trekStart(+h.get("trek"));if(h.get("go")){trek.i=+h.get("go")-1;trek.pos=trek.i+1;for(let k=0;k<trek.i+1;k++)trek.nodes[k].done=true}}
 if(h.get("daily"))openDaily();
 renderSkills(true);
 if(h.get("selftest")){const sc=document.createElement("script");sc.src="js/selftest.js";document.body.appendChild(sc)}
 else if(!S.gset)showGradePick();
 requestAnimationFrame(frame)}
function showGradePick(){$("#box").innerHTML='<h2>Chào bạn nhỏ! 👋</h2><p style="font-weight:800">Bạn muốn học gì?</p><div class="row" style="justify-content:center;gap:10px;margin:10px 0">'+gradeBtns("btn g","flex:1;padding:12px 4px;font-size:18px")+'</div><div class="small">Bài học và câu đố sẽ khớp với lựa chọn này. Có thể đổi trong ⚙️ Cài đặt.</div>';$("#modal").classList.add("on");document.querySelectorAll("#box [data-g]").forEach(b=>b.onclick=()=>{setGrade(b.dataset.g);closeModal();SFX.hatch();toast(gradeName()+": cùng học mà chơi nào!")})}
init();

addEventListener("error",e=>{document.title="ERR "+e.message+" @"+(e.lineno||"")});
