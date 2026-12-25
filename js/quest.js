// Thám hiểm + nhiệm vụ hằng ngày. Tải trước game.js; chỉ gọi hàm của game.js khi chạy.
// ================= NHIỆM VỤ HẰNG NGÀY =================
const DQ_POOL=[
 {id:"ore",t:"Đào vỡ {n} quặng",n:[8,12,15]},{id:"right",t:"Trả lời đúng ngay {n} câu hỏi",n:[5,8,10]},
 {id:"set",t:"Hoàn thành {n} bài học ở Lớp học",n:[1,2]},{id:"hatch",t:"Ấp nở {n} quả trứng",n:[1,2]},
 {id:"feed",t:"Cho linh thú ăn {n} lần",n:[2,3,4]},{id:"obs",t:"Mở {n} chướng ngại vật",n:[1,2]},{id:"trek",t:"Đi {n} chuyến thám hiểm",n:[1]}];
const dayKey=d=>d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
function seedRnd(str){let h=2166136261;for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return((h>>>0)%100000)/100000}}
function dqEnsure(){const t=dayKey(new Date());if(S.dq&&S.dq.d===t)return;const r=seedRnd("lt"+t),pool=DQ_POOL.slice(),q=[];
 while(q.length<3){const it=pool.splice(Math.floor(r()*pool.length),1)[0];q.push({id:it.id,need:it.n[Math.floor(r()*it.n.length)],have:0,claimed:false})}
 S.dq={d:t,q}}
function dqAdd(id,n){dqEnsure();for(const x of S.dq.q)if(x.id===id&&x.have<x.need){x.have=Math.min(x.need,x.have+(n||1));if(x.have>=x.need){toast("📋 Hoàn thành nhiệm vụ! Mở 📋 để nhận thưởng");SFX.egg()}}dqDot()}
function dqDot(){const e=$("#dqDot");if(e)e.classList.toggle("on",!!(S.dq&&S.dq.q.some(x=>x.have>=x.need&&!x.claimed)))}
const dqReward=x=>Math.round(lessonUnit()*(10+x.need*1.5));
function openDaily(){dqEnsure();SFX.ui();const allDone=S.dq.q.every(x=>x.claimed);
 $("#box").innerHTML='<button class="x" onclick="closeModal()">✕</button><h2>📋 Nhiệm vụ hôm nay</h2><div class="small">🔥 Chuỗi ngày liên tiếp: <b>'+(S.stk.n||0)+'</b> · Làm đủ 3 nhiệm vụ mỗi ngày tặng 1 Trứng Bạc; đủ 7 ngày liền tặng 1 Trứng Vàng</div>'+
 S.dq.q.map((x,i)=>{const d=DQ_POOL.find(p=>p.id===x.id),done=x.have>=x.need;return '<div class="tg" style="display:block"><div style="text-align:left">'+d.t.replace("{n}",x.need)+'</div><div class="bondbar" style="margin:6px 0"><i style="width:'+x.have/x.need*100+'%"></i></div><div class="row"><span class="small" style="flex:1;text-align:left">'+x.have+'/'+x.need+' · Thưởng '+fmt(dqReward(x))+' xu</span><button class="btn sm '+(done&&!x.claimed?"y":"")+'" data-q="'+i+'" '+(!done||x.claimed?"disabled":"")+'>'+(x.claimed?"Đã nhận ✓":"Nhận")+'</button></div></div>'}).join("")+
 (allDone?'<div class="small" style="margin-top:6px;color:#7dffb0">🎉 Hôm nay bạn đã làm xong tất cả! Mai quay lại nhé.</div>':'');
 $("#modal").classList.add("on");
 document.querySelectorAll("#box [data-q]").forEach(b=>b.onclick=()=>{const x=S.dq.q[+b.dataset.q];if(x.claimed||x.have<x.need)return;x.claimed=true;const c=dqReward(x);gain(c);const[tx,ty]=chipPos("#coinChip");FX.coinFly(W/2,H*.5,tx-34,ty,12);SFX.coin();pulse("#coinChip");
  if(S.dq.q.every(y=>y.claimed)){S.eggs[1]++;let msg="🥚 +1 Trứng Bạc!";const y=new Date();y.setDate(y.getDate()-1);S.stk.n=S.stk.last===dayKey(y)?S.stk.n+1:1;S.stk.last=dayKey(new Date());if(S.stk.n%7===0){S.eggs[2]++;msg+=" · 🥚 +1 Trứng Vàng (7 ngày liền)!"}toast(msg);SFX.rare();FX.confetti(W/2,H*.4,50,["#ff7a9c","#ffd23f","#7dffb0","#5be3ff"])}
  save();updateHUD();updateDots();dqDot();openDaily()})}

// ================= THÁM HIỂM =================
const TREK_N={chest:{ico:"🎁",n:"Rương báu"},egg:{ico:"🥚",n:"Ổ trứng"},quiz:{ico:"❓",n:"Cổng đố"},friend:{ico:"🐾",n:"Bạn mới"},rest:{ico:"⛺",n:"Nghỉ chân"},final:{ico:"👑",n:"Kho báu lớn"}};
const trek={on:false,z:0,nodes:[],i:-1,pos:0,busy:false,res:null,tt:0};
const trekUnit=z=>Math.max(15,Math.round(cpt()/ZONES[S.zone].mul*ZONES[z].mul*10));
const hasEl=e=>teamEls().includes(e);
function trekMake(){const a=["chest","chest","quiz","egg","quiz","friend"];const mid=["chest","egg","friend","rest"];
 return a.map((t,i)=>({t:t==="chest"&&i>0?choice(mid):(t==="egg"&&i===3?choice(mid):t),done:false})).concat([{t:"final",done:false}])}
function trekOpen(){if(quiz.open||ph||evo)return;SFX.ui();trek.on=true;trek.phase="pick";document.body.classList.add("intrek");trek.res=null;trekUI();renderSkills(true)}
function trekExit(){trek.on=false;trek.busy=false;trek.phase="";document.body.classList.remove("intrek");$("#p-trek").classList.remove("on");if(tab==="mine")renderMineUI();renderSkills(true);updateHint()}
function trekUI(){const p=$("#p-trek");p.classList.add("on");
 if(trek.phase==="pick"){p.innerHTML='<div class="sheet"><div class="row" style="margin-bottom:6px"><b style="flex:1">🧭 Chọn chuyến thám hiểm</b><button class="btn sm" id="trExit">Về mỏ</button></div>'+ZONES.map((z,i)=>'<button class="btn sm '+(S.zu[i]?"g":"")+'" data-z="'+i+'" '+(S.zu[i]?"":"disabled")+' style="width:100%;margin-bottom:5px;display:flex;justify-content:space-between"><span>'+(S.zu[i]?"":"🔒 ")+z.n+'</span><span>Đã đi '+((S.trek||{})[i]||0)+' lần</span></button>').join("")+'<div class="small">Mỗi chuyến có 7 điểm dừng. Đi càng xa, quà càng lớn. Sai câu đố không bị phạt.</div></div>';
  $("#trExit").onclick=trekExit;p.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>trekStart(+b.dataset.z))}
 else{const n=trek.nodes.length,perks=[hasEl("pl")?"💎 thấy trước điểm dừng":"",hasEl("kim")?"⚙️ +25% xu":"",hasEl("da")?"⛰️ bạn mới cho thêm tình bạn":"",hasEl("lua")?"🔥 đốt cổng đố":"",hasEl("hk")?"🔮 thêm cơ hội nhận trứng":""].filter(Boolean);
  p.innerHTML='<div class="sheet"><div class="row"><b style="flex:1">'+ZONES[trek.z].n+' · điểm '+Math.max(0,trek.i+1)+'/'+n+'</b><button class="btn sm" id="trExit">Bỏ về</button></div><div class="small" style="margin:4px 0 8px">'+(perks.length?"Lợi thế của đội: "+perks.join(" · "):"Cho thú vào đội để có thêm lợi thế khi thám hiểm.")+'</div><button class="btn g" id="trGo" style="width:100%" '+(trek.busy?"disabled":"")+'>'+(trek.i<0?"Xuất phát! ▶":"Tiến lên ▶")+'</button></div>';
  $("#trExit").onclick=()=>{if(trek.busy)return;trekExit();toast("Đã về mỏ. Quà đã nhận vẫn được giữ!")};$("#trGo").onclick=trekNext}}
function trekStart(z){trek.z=z;trek.nodes=trekMake();trek.i=-1;trek.pos=0;trek.busy=false;trek.phase="go";trek.res={coins:0,eggs:0,bond:0};SFX.swoosh();FX.text(W/2,H*.3,ZONES[z].n,"#fff2a0",32);trekUI()}
function trekNext(){if(trek.busy||trek.i>=trek.nodes.length-1)return;trek.i++;trek.busy=true;SFX.ui();trekUI()}
function trekCoins(c){c=Math.round(c*(hasEl("kim")?1.25:1));gain(c);trek.res.coins+=c;const[tx,ty]=chipPos("#coinChip");FX.coinFly(W*.3,H*.5,tx-34,ty,10);SFX.coin();pulse("#coinChip");updateHUD();return c}
function trekEgg(tier){S.eggs[tier]++;trek.res.eggs++;const[ex,ey]=chipPos("#eggChip");FX.eggFly(W*.3,H*.5,ex,ey,tier);setTimeout(()=>{SFX.egg();pulse("#eggChip");updateHUD();updateDots()},700)}
function trekDone(){trek.busy=false;trekUI()}
function trekEvent(){const nd=trek.nodes[trek.i],z=trek.z,u=trekUnit(z),X=W*.3,Y=H*.5;nd.done=true;
 if(nd.t==="chest"){const c=trekCoins(u*3*(hasEl("da")?1.2:1));FX.text(X,Y,"+"+fmt(c),"#ffe58a",36);FX.stars(X,Y,12,["#ffe58a","#fff"],320);setTimeout(trekDone,700)}
 else if(nd.t==="egg"){trekEgg(z>=2&&Math.random()<.4?1:0);FX.text(X,Y,"Nhặt được trứng!","#fff",30);setTimeout(trekDone,900)}
 else if(nd.t==="friend"){const ids=S.team.filter(id=>S.owned[id]&&S.owned[id].stage<MAXST);if(ids.length){const id=choice(ids),k=hasEl("da")?2:1;S.owned[id].bond+=k;trek.res.bond+=k;FX.hearts(X,Y-40,8);FX.text(X,Y-80,"💗 "+SP(id).n[S.owned[id].stage-1]+" +"+k+" tình bạn","#ff9ac0",24)}else{const c=trekCoins(u*1.5);FX.text(X,Y,"+"+fmt(c),"#ffe58a",30)}SFX.pet();setTimeout(trekDone,1000)}
 else if(nd.t==="rest"){addCharge(.5);FX.hearts(X,Y-40,6);FX.text(X,Y-60,"Nghỉ ngơi · nạp kỹ năng","#8fe8ff",26);SFX.pet();setTimeout(trekDone,900)}
 else if(nd.t==="quiz"){nd.done=false;openQuiz({subj:"mix",minLvl:ZONES[z].minLvl,prog:"Cổng đố · thám hiểm",skipText:hasEl("lua")?"🔥 Đốt cổng (nửa thưởng)":"Đi đường vòng",
   onSkip:()=>{nd.done=true;if(hasEl("lua")){const c=trekCoins(u*1);FX.text(X,Y,"Đốt cổng! +"+fmt(c),"#ff9a4a",28)}trekDone()},onCancel:()=>{trek.busy=false},
   onSolved:res=>{nd.done=true;const c=trekCoins(u*(res.revealed?.5:res.first?2.5:1.5));addCharge(res.first?.34:.15);FX.text(X,Y,"Mở cổng! +"+fmt(c),"#7dffb0",30);FX.stars(X,Y,14,["#7dffb0","#fff","#ffe58a"],340);setTimeout(trekDone,700)}})}
 else if(nd.t==="final"){const c=trekCoins(u*10);trekEgg(z>=2?1:0);if(hasEl("hk")&&Math.random()<.5)setTimeout(()=>trekEgg(0),300);
  S.trek=S.trek||{};const first=!S.trek[z];S.trek[z]=(S.trek[z]||0)+1;let star="";if(first){const ids=Object.keys(S.owned);if(ids.length){const id=choice(ids);S.owned[id].stars++;star="⭐ Lần đầu đi hết đường: "+SP(id).n[S.owned[id].stage-1]+" +1 sao!"}}
  dqAdd("trek");FX.confetti(W/2,H*.35,70,["#ff7a9c","#ffd23f","#7dffb0","#5be3ff","#c76bff"]);FX.white(.5,"#fff8d0");SFX.rare();save();
  setTimeout(()=>{const rs=$("#result");rs.style.setProperty("--rc","#ffd23f");rs.innerHTML='<div class="sheet"><div class="newtag">ĐẾN NƠI!</div><h2>👑 Kho báu lớn</h2><p class="small" style="margin:4px 0 8px;font-size:14px">Xu: <b>'+fmt(trek.res.coins)+'</b> · Trứng: <b>'+trek.res.eggs+'</b>'+(trek.res.bond?' · Tình bạn: <b>+'+trek.res.bond+'</b>':'')+'<br>'+star+'</p><button class="btn g" id="btnOk" style="width:100%">Về nhà thôi!</button></div>';rs.classList.add("on");$("#btnOk").onclick=()=>{rs.classList.remove("on");trekExit();SFX.ui()}},1100)}
 save()}
function updateTrek(dt){if(trek.phase==="go"&&trek.busy){const target=trek.i+1,d=target-trek.pos;if(Math.abs(d)>.005){trek.pos+=Math.sign(d)*Math.min(Math.abs(d),dt*1.5);trek.walking=true}else{trek.pos=target;if(trek.walking){trek.walking=false;trekEvent()}}}
 else trek.walking=false}
function drawTrek(dt){const zn=ZONES[S.zone===trek.z||!trek.nodes.length?trek.z:trek.z];const z=ZONES[trek.z],gap=Math.min(W*.42,190),X=W*.3,gy=H*.62;trek.tt+=dt;
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,z.bg[0]);gr.addColorStop(.6,z.bg[1]);gr.addColorStop(1,z.bg[2]);g.fillStyle=gr;g.fillRect(-20,-20,W+40,H+40);
 const cam=trek.pos*gap;
 mine.bgc.forEach((c,i)=>{const col=z.bgc[i%4],x=((c.x*W*1.6-cam*.3)%(W*1.4)+W*1.4)%(W*1.4)-W*.2,y=c.y*H,s=c.s*H*.05;crystal(g,x,y,s*.5,s*1.1,Math.sin(c.x*9)*.4,col,0)});
 g.fillStyle=z.far;g.beginPath();g.moveTo(0,gy);for(let x=0;x<=W+20;x+=20)g.lineTo(x,gy-H*(.05+Math.abs(Math.sin((x+cam*.5)*.014))*.07));g.lineTo(W,gy);g.closePath();g.fill();
 const dg=g.createLinearGradient(0,gy,0,H);dg.addColorStop(0,z.gr[0]);dg.addColorStop(.15,z.gr[1]);dg.addColorStop(1,z.gr[2]);g.fillStyle=dg;g.fillRect(-20,gy,W+40,H);g.fillStyle=z.line;g.fillRect(-20,gy,W+40,5);
 // đường đi
 g.strokeStyle="rgba(255,255,255,.22)";g.lineWidth=10;g.lineCap="round";g.setLineDash([2,22]);g.beginPath();g.moveTo(-20,gy+H*.07);g.lineTo(W+20,gy+H*.07);g.stroke();g.setLineDash([]);
 const reveal=hasEl("pl");
 trek.nodes.forEach((nd,k)=>{const x=X+(k+1)*gap-cam;if(x<-80||x>W+80)return;const y=gy+H*.07,N=TREK_N[nd.t],show=nd.done||reveal||k<=trek.i||k===trek.i+1||nd.t==="final";
  g.fillStyle="rgba(0,0,0,.25)";g.beginPath();g.ellipse(x,y+6,34,10,0,0,TAU);g.fill();ell(g,x,y,30,10,nd.done?"#556":"#ffd96a","#fff",3);
  const bob=nd.done?0:Math.sin(time*3+k)*5;g.globalAlpha=nd.done?.4:1;g.font="38px 'Segoe UI Emoji','Apple Color Emoji',sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(show?N.ico:"✨",x,y-38+bob);g.textBaseline="alphabetic";g.globalAlpha=1;
  if(nd.done){g.font="900 18px sans-serif";g.fillStyle="#7dffb0";g.fillText("✓",x,y+4)}
  if(show&&!nd.done){g.font="900 12px 'Trebuchet MS',sans-serif";g.lineWidth=4;g.strokeStyle="#2a1850";g.strokeText(N.n,x,y-70);g.fillStyle="#fff";g.fillText(N.n,x,y-70)}});
 // thú trong đội đi bộ
 const ids=S.team.filter(id=>S.owned[id]),sz=Math.min(86,W*.2);
 ids.forEach((id,i)=>{const o=S.owned[id];drawPet(g,SP(id),o.stage,X-i*sz*.62,gy+H*.075+(i%2)*H*.02,sz,{t:time+i,walk:!!trek.walking,hop:trek.walking?Math.abs(Math.sin(time*9+i))*10:0,mood:"happy"})});
 if(!ids.length){g.fillStyle="rgba(255,255,255,.8)";g.font="800 15px 'Trebuchet MS',sans-serif";g.textAlign="center";g.fillText("Cho thú vào đội để đi cùng bạn nhé!",W/2,H*.3)}}
