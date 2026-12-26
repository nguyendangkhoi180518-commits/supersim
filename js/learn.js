// Học mà chơi: câu đố, lớp học, kỹ năng theo hệ. Tải TRƯỚC game.js; chỉ gọi các hàm của game.js khi chạy.
// các lựa chọn học: lớp (hoặc môn riêng), các môn trong đó và nút hiển thị. Thêm lựa chọn mới: thêm một dòng ở đây và một mục trong BANK (js/lessons.js).
const GRADES=[{id:1,n:"Lớp 1",s:["toan","tv"]},{id:3,n:"Lớp 3",s:["toan","tv"]},{id:"ta3",n:"Tiếng Anh 3",s:["tuvung","maucau"]}];
const gradeOf=id=>GRADES.find(x=>String(x.id)===String(id));
const gradeName=()=>(gradeOf(S.grade)||GRADES[0]).n;
function setGrade(id){const x=gradeOf(id);if(!x)return false;S.grade=x.id;S.gset=1;school.sub="mix";save();return true}
const gradeBtns=(cls,style)=>GRADES.map(x=>'<button class="'+cls+(S.grade===x.id&&cls==="chip2"?" on":"")+'" data-g="'+x.id+'"'+(style?' style="'+style+'"':"")+'>'+x.n+'</button>').join("");
const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const lvOf=key=>{const r=S.lv[key];return r?r[0]:1};
function lvUpdate(key,first){const r=S.lv[key]||(S.lv[key]=[1,0,0]);
 if(first){r[1]++;r[2]=0;if(r[1]>=3&&r[0]<3){r[0]++;r[1]=0}}else{r[2]++;r[1]=0;if(r[2]>=2&&r[0]>1){r[0]--;r[2]=0}}}
// tiền thưởng theo bài: 1 câu đúng ngay ≈ 10 lần chạm quặng (luôn theo kịp cuốc, khu mỏ, đội thú)
const lessonUnit=()=>Math.max(15,Math.round(cpt()*10));

// ---------- câu đố ----------
const quiz={open:false,cur:null,o:null,tries:0,done:false,revealed:false};
function openQuiz(o){
 const it=LS.make(S.grade,o.subj||"mix",{lvl:lvOf,minLvl:o.minLvl||1});
 quiz.cur=it;quiz.o=o;quiz.tries=0;quiz.done=false;quiz.revealed=false;quiz.open=true;
 document.body.classList.add("inquiz");renderQuiz();$("#quiz").classList.add("on");SFX.swoosh();hint("");renderSkills()}
function renderQuiz(){const it=quiz.cur,o=quiz.o,sj=SUBJ[it.subj].ico+" "+SUBJ[it.subj].n;
 $("#quiz").innerHTML='<div class="sheet"><div class="qh"><span>'+sj+' · '+esc(it.kind)+' · '+gradeName()+'</span><span>'+esc(o.prog||"")+'</span></div>'+
  '<div class="qq">'+esc(it.q)+'</div><div class="qo">'+it.opts.map((t,i)=>'<button data-i="'+i+'">'+esc(t)+'</button>').join("")+'</div>'+
  '<div id="qhint"></div><div class="qf"><button id="qSkip">'+esc(o.skipText||"Bỏ qua")+'</button><button id="qRep">🚩 Báo lỗi bài này</button></div></div>';
 document.querySelectorAll("#quiz .qo button").forEach(b=>b.onclick=()=>answerQuiz(+b.dataset.i));
 $("#qSkip").onclick=()=>{const f=quiz.o.onSkip;closeQuiz();SFX.ui();if(f)f()};
 $("#qRep").onclick=()=>{S.rep.push({g:S.grade,q:it.q,a:it.a,t:Date.now()});if(S.rep.length>60)S.rep.shift();save();toast("Đã ghi lại bài này, cảm ơn bạn!");SFX.ui()}}
function recordAnswer(first){if(first)dqAdd("right");const it=quiz.cur,st=S.stat[it.subj]||(S.stat[it.subj]=[0,0]);st[1]++;if(first)st[0]++;S.lessons++;lvUpdate(it.key,first)}
function answerQuiz(i){if(quiz.done)return;const it=quiz.cur,btns=[...document.querySelectorAll("#quiz .qo button")],b=btns[i];if(!b||b.classList.contains("bad")||b.classList.contains("hid"))return;
 const r=b.getBoundingClientRect(),a=$("#app").getBoundingClientRect(),bx=r.left-a.left+r.width/2,by=r.top-a.top+r.height/2;
 if(i===it.ans){quiz.done=true;const first=quiz.tries===0,revealed=quiz.revealed;recordAnswer(first);
  b.classList.remove("show");b.classList.add("ok");btns.forEach(x=>{if(x!==b)x.classList.add("bad")});$("#qhint").textContent=revealed?"Cùng nhớ nhé: đáp án là “"+it.a+"”.":(first?["Giỏi quá! 🌟","Chính xác! 🎉","Tuyệt vời! ✨"][rnd(0,2)]:"Đúng rồi, cố gắng tốt lắm! 👍");
  FX.stars(bx,by,12,["#7dffb0","#fff","#ffe58a"],300);FX.sparks(bx,by,10,"#fff",240);SFX.hatch();
  const res={first,tries:quiz.tries,revealed,it};const o=quiz.o;
  setTimeout(()=>{closeQuiz();if(o.onSolved)o.onSolved(res)},revealed?1500:850)}
 else{quiz.tries++;b.classList.add("bad");SFX.no();$("#qhint").textContent=quiz.tries===1?"Chưa đúng, thử lại nhé! Gợi ý: "+(it.h||"đọc kỹ lại đề bài."):"Gần được rồi! Đáp án đang sáng lên cho bạn đó 👇";
  if(quiz.tries>=2&&!quiz.revealed){quiz.revealed=true;btns[it.ans].classList.add("show")}}}
function closeQuiz(){quiz.open=false;$("#quiz").classList.remove("on");document.body.classList.remove("inquiz");updateHint();renderSkills()}
function quizCancel(){if(!quiz.open)return;const o=quiz.o;closeQuiz();if(o&&o.onCancel)o.onCancel()}
function quizHint(){const it=quiz.cur,btns=[...document.querySelectorAll("#quiz .qo button")];
 const w=btns.map((b,i)=>i).filter(i=>i!==it.ans&&!btns[i].classList.contains("bad")&&!btns[i].classList.contains("hid"));
const n=Math.min(2,w.length-1);if(n<=0)return false;shuffleArr(w).slice(0,n).forEach(i=>btns[i].classList.add("hid"));$("#qhint").textContent="💎 Đã làm mờ bớt đáp án sai!";return true}
const shuffleArr=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

// ---------- kỹ năng theo hệ ----------
const SKILLS={da:{n:"Rung đất",ico:"⛰️"},kim:{n:"Mưa xu",ico:"💰"},pl:{n:"Soi sáng",ico:"💎"},lua:{n:"Phun lửa",ico:"🔥"},hk:{n:"Dịch chuyển",ico:"🔮"}};
const charge={da:0,kim:0,pl:0,lua:0,hk:0};
function addCharge(v){for(const k in charge)charge[k]=Math.min(1,charge[k]+v)}
function teamEls(){const s=[];for(const id of S.team){if(!S.owned[id])continue;const e=SP(id).el;if(!s.includes(e))s.push(e)}return s}
let skKey="";
function skillsVisible(){return teamEls().length>0&&((tab==="mine"&&!trek.on)||tab==="school"||quiz.open)&&!ph&&!evo}
function renderSkills(force){const els=skillsVisible()?teamEls():[],key=els.join(",");if(key===skKey&&!force)return;skKey=key;const box=$("#skills");box.innerHTML="";
 for(const e of els){const b=document.createElement("button");b.className="sk";b.dataset.e=e;b.style.setProperty("--c",EL[e].c);b.style.setProperty("--p",charge[e]);b.setAttribute("aria-label",SKILLS[e].n);b.innerHTML="<span>"+SKILLS[e].ico+"</span><i>"+SKILLS[e].n+"</i>";b.onclick=()=>useSkill(e);box.appendChild(b)}}
function updateSkills(){document.querySelectorAll("#skills .sk").forEach(b=>{const e=b.dataset.e;b.style.setProperty("--p",charge[e]);b.classList.toggle("rdy",charge[e]>=1)});if(skillsVisible()?teamEls().join(",")!==skKey:skKey!=="")renderSkills()}
function useSkill(e){if(charge[e]<1){SFX.no();toast("Kỹ năng đang nạp năng lượng ("+Math.round(charge[e]*100)+"%). Đào quặng hoặc giải bài để nạp nhanh hơn!");return}
 const G=oreGeom(),inMine=tab==="mine"&&!trek.on&&!quiz.open&&!mine.obs&&mine.ore.pop>.8;let ok=false;
 if(e==="da"){if(inMine){ok=true;FX.shake(.7);FX.white(.3,"#ffe9b0");FX.text(G.cx,G.cy-G.s*1.4,"Rung đất!","#ffd9a0",34);for(let i=0;i<6;i++){mine.ore.pop=1;hitOre(G.cx+(Math.random()-.5)*G.s,G.cy+(Math.random()-.5)*G.s*.6,true)}}else toast("Dùng khi đang đào quặng ⛏️")}
 else if(e==="kim"){ok=true;const c=cpt()*20;gain(c);const[tx,ty]=chipPos("#coinChip");FX.coinFly(W/2,H*.4,tx-34,ty,18);FX.text(W/2,H*.38,"+"+fmt(c),"#ffe58a",42);FX.white(.25,"#fff2a0");SFX.coin();pulse("#coinChip");updateHUD()}
 else if(e==="pl"){if(quiz.open){ok=quizHint();if(!ok)toast("Không còn đáp án sai để làm mờ")}else if(tab==="mine"){ok=true;mine.crit=8;FX.text(G.cx,G.cy-G.s*1.4,"8 lần chạm bạo kích!","#8fe8ff",28);FX.stars(G.cx,G.cy,16,["#8fe8ff","#fff"],360);SFX.crit()}else toast("Dùng khi đang giải đố hoặc đào quặng 💎")}
 else if(e==="lua"){if(trek.on&&quiz.open&&trek.nodes[trek.i]&&trek.nodes[trek.i].t==="quiz"){ok=true;const f=quiz.o.onSkip;closeQuiz();FX.white(.4,"#ffb060");FX.text(W/2,H*.3,"Phun lửa!","#ff9a4a",34);const nd=trek.nodes[trek.i];nd.done=true;const c=trekCoins(trekUnit(trek.z)*1.2);trek.busy=false;trekDone()}else if(mine.obs&&tab==="mine"&&!trek.on){ok=true;burnObstacle()}else if(inMine){ok=true;const n=Math.ceil(mine.ore.hp*.4);FX.text(G.cx,G.cy-G.s*1.4,"Phun lửa!","#ff9a4a",34);FX.white(.3,"#ffb060");for(let i=0;i<n;i++){if(mine.ore.pop>.8)hitOre(G.cx+(Math.random()-.5)*G.s,G.cy+(Math.random()-.5)*G.s*.6,true)}}else toast("Dùng khi gặp chướng ngại hoặc đang đào 🔥")}
 else if(e==="hk"){if(quiz.open&&quiz.o&&!quiz.done){ok=true;const o=quiz.o;openQuiz(o);$("#qhint").textContent="🔮 Đã đổi sang câu hỏi khác!"}else if(inMine){ok=true;FX.text(G.cx,G.cy-G.s*1.4,"Dịch chuyển!","#d0a8ff",34);mine.ore.hp=1;hitOre(G.cx,G.cy,true)}else toast("Dùng khi đang giải đố hoặc đào quặng 🔮")}
 if(ok){charge[e]=0;SFX.rare();FX.stars(W-40,150,10,[EL[e].c,"#fff"],240);updateSkills()}else SFX.no()}

// ---------- lớp học ----------
const school={run:null,cheer:0,pets:[]};
const todayStr=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const SUBJ={toan:{n:"Toán",ico:"🔢",c:"#5be3ff"},tv:{n:"Tiếng Việt",ico:"📖",c:"#ff9ac0"},tuvung:{n:"Từ vựng",ico:"🔤",c:"#5be3ff"},maucau:{n:"Mẫu câu",ico:"💬",c:"#ff9ac0"},mix:{n:"Tổng hợp",ico:"🎲",c:"#ffd23f"}};
function renderSchool(){const subs=(gradeOf(S.grade)||GRADES[0]).s;const d=S.day.d===todayStr()?S.day.n:0,st=S.stat,pct=k=>st[k]&&st[k][1]?Math.round(st[k][0]/st[k][1]*100)+"%":"–";
 $("#p-school").innerHTML='<div class="sheet"><div class="row" style="justify-content:center;gap:6px;margin-bottom:8px">'+gradeBtns("chip2","padding:5px 12px")+'</div>'+
  '<div class="row" style="gap:6px">'+[...subs,"mix"].map((k,i)=>'<button class="btn subj" data-s="'+k+'" style="flex:1;padding:8px 4px;font-size:14px;'+(i===0?"":(i===1?"background:linear-gradient(#ffb0d0,#d04a9a);box-shadow:0 5px 0 #8a2a68":"background:linear-gradient(#ffe27a,#f0a020);box-shadow:0 5px 0 #a8620a;color:#4a2a00;text-shadow:none"))+'">'+SUBJ[k].ico+'<br>'+SUBJ[k].n+'</button>').join("")+'</div>'+
  '<div class="small" style="margin-top:8px;text-align:center">Mỗi bài học 5 câu · đúng ngay được thưởng xu, hoàn thành được ⭐ và trứng<br>Hôm nay đã học '+d+' bài'+(d===0?' · <b style="color:#ffe58a">bài đầu tiên tặng 1 Trứng Bạc!</b>':'')+' · Đúng ngay: '+subs.map(k=>SUBJ[k].n+' '+pct(k)).join(' · ')+'</div></div>';
 document.querySelectorAll("#p-school .chip2").forEach(b=>b.onclick=()=>{setGrade(b.dataset.g);SFX.ui();renderSchool();toast("Đã chọn bài học "+gradeName())});
 document.querySelectorAll("#p-school .subj").forEach(b=>b.onclick=()=>startSet(b.dataset.s))}
function startSet(subj){if(quiz.open)return;school.run={subj,n:0,total:5,first:0,pay:0};school.sub=subj;nextQ()}
function nextQ(){const r=school.run;if(!r)return;if(r.n>=r.total){finishSet();return}
 openQuiz({subj:r.subj,prog:"Câu "+(r.n+1)+"/"+r.total,skipText:"Dừng bài học",
  onSkip:()=>{if(r.pay>0)toast("Bài học dừng lại. Bạn đã nhận "+fmt(r.pay)+" xu!");school.run=null;renderSchool()},
  onCancel:()=>{school.run=null},
  onSolved:res=>{r.n++;if(res.first)r.first++;
   const c=Math.round(lessonUnit()*(1+(res.it.lvl-1)*.5)*(res.revealed?0:res.first?1:.5));
   if(c>0){gain(c);r.pay+=c;const[tx,ty]=chipPos("#coinChip");FX.coinFly(W/2,H*.2,tx-34,ty,Math.min(14,4+res.it.lvl*3));FX.text(W/2,H*.16,"+"+fmt(c),"#ffe58a",36);SFX.coin();pulse("#coinChip")}
   addCharge(res.first?.34:.15);school.cheer=1;updateHUD();save();setTimeout(nextQ,420)}})}
function finishSet(){const r=school.run;school.run=null;const stars=1+(r.first>=3?1:0)+(r.first>=5?1:0);dqAdd("set");
 const bonus=lessonUnit()*2*stars;gain(bonus);
 let msg="";if(stars===3){S.eggs[0]++;msg+="🥚 Nhận 1 Trứng Thường!<br>"}
 const t=todayStr();if(S.day.d!==t)S.day={d:t,n:0};if(S.day.n===0){S.eggs[1]++;msg+="🎁 Quà bài học đầu ngày: 1 Trứng Bạc!<br>"}S.day.n++;
 const[tx,ty]=chipPos("#coinChip");FX.coinFly(W/2,H*.3,tx-34,ty,16);FX.confetti(W/2,H*.2,40,["#ff7a9c","#ffd23f","#7dffb0","#5be3ff","#c76bff"]);SFX.rare();FX.white(.4,"#fff8d0");
 save();updateHUD();updateDots();
 const rs=$("#result");rs.style.setProperty("--rc","#ffd23f");
 rs.innerHTML='<div class="sheet"><div class="newtag">HOÀN THÀNH!</div><h2>'+"⭐".repeat(stars)+'<span style="opacity:.3">'+"⭐".repeat(3-stars)+'</span></h2><p class="small" style="margin:4px 0 6px;font-size:14px">Đúng ngay '+r.first+'/'+r.total+' câu<br>Xu nhận được: <b>'+fmt(r.pay+bonus)+'</b> (thưởng hoàn thành '+fmt(bonus)+')<br>'+msg+'</p><button class="btn g" id="btnOk" style="width:100%">Học tiếp nào!</button></div>';
 rs.classList.add("on");$("#btnOk").onclick=()=>{rs.classList.remove("on");SFX.ui();renderSchool()}}
function updateSchool(dt){school.cheer=Math.max(0,school.cheer-dt*1.6)}
function drawSchool(dt){
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,"#ffeccb");gr.addColorStop(.6,"#ffd9a6");gr.addColorStop(1,"#e8b078");g.fillStyle=gr;g.fillRect(-20,-20,W+40,H+40);
 // cửa sổ
 g.fillStyle="#9ad8ff";rr(W*.06,H*.42,W*.2,H*.13,8);g.fill();g.strokeStyle="#b8774a";g.lineWidth=5;g.stroke();g.beginPath();g.moveTo(W*.16,H*.42);g.lineTo(W*.16,H*.55);g.stroke();
 g.fillStyle="#ffe58a";g.beginPath();g.arc(W*.22,H*.46,7,0,TAU);g.fill();
 // bảng
 const bx=W*.1,by=H*.09,bw=W*.8,bh=H*.26;g.fillStyle="#b8774a";rr(bx-8,by-8,bw+16,bh+16,16);g.fill();g.fillStyle="#2e6a52";rr(bx,by,bw,bh,10);g.fill();
 g.fillStyle="rgba(255,255,255,.07)";g.beginPath();g.ellipse(bx+bw*.3,by+bh*.3,bw*.3,bh*.12,-.2,0,TAU);g.fill();
 g.fillStyle="#fff";g.textAlign="center";g.font="900 "+Math.round(Math.min(W*(gradeName().length>8?.085:.12),H*.07))+"px 'Trebuchet MS',sans-serif";g.fillText(gradeName(),W/2,by+bh*.46);
 const sb=SUBJ[school.run?school.run.subj:school.sub||"mix"];g.font="800 "+Math.round(Math.min(W*.055,H*.032))+"px 'Trebuchet MS',sans-serif";g.fillStyle=sb.c;g.fillText(sb.ico+" "+sb.n,W/2,by+bh*.72);
 g.fillStyle="#fff";g.fillRect(bx+10,by+bh+2,bw*.2,6);g.fillStyle="#ff9ac0";g.fillRect(bx+bw*.7,by+bh+2,bw*.12,6);
 // sàn
 const fy=H*.6;g.fillStyle="#c88a56";g.fillRect(-20,fy,W+40,H);g.fillStyle="#a8693a";for(let i=0;i<10;i++)g.fillRect(-20,fy+i*H*.05,W+40,2);g.fillStyle="#e0a870";g.fillRect(-20,fy,W+40,5);
 // thú trong đội cổ vũ
 const ids=S.team.filter(id=>S.owned[id]),sz=Math.min(92,W*.22);
 ids.forEach((id,i)=>{const o=S.owned[id],x=W*(.5+(i-(ids.length-1)/2)*.3),hop=school.cheer>0?Math.abs(Math.sin((1-school.cheer)*9+i))*28*school.cheer:0;
  drawPet(g,SP(id),o.stage,x,H*.52+sz*.3,sz,{t:time+i,hop,sq:0,mood:school.cheer>0?"happy":"normal"})});
 if(!ids.length){g.fillStyle="rgba(80,40,10,.65)";g.font="800 15px 'Trebuchet MS',sans-serif";g.fillText("Cho linh thú vào đội để chúng đến lớp cùng bạn!",W/2,H*.52)}}
// ---------- nhà chướng ngại (câu đố chắn đường) ----------
function startObsQuiz(){const ob=mine.obs;if(!ob||quiz.open||ph)return;const z=ZONES[S.zone];
 openQuiz({subj:"mix",minLvl:z.minLvl,prog:z.ob.n+" chắn đường!",skipText:"Đi đường vòng",
  onSkip:()=>{ob.man=true;clearObstacle(false)},
  onCancel:()=>{ob.man=true},
  onSolved:res=>{const c=Math.round(lessonUnit()*(1.5+(res.it.lvl-1)*.5)*(res.revealed?.2:res.first?1:.6));clearObstacle(true,c,res)}})}
function clearObstacle(solved,c,res){const ob=mine.obs;if(!ob)return;const G=oreGeom(),z=ZONES[S.zone];mine.obs=null;mine.ore.pop=0;
 FX.chunks(G.cx,G.cy,26,[z.ob.c,"#fff",shadeC(z.ob.c,.6)],480);FX.shake(.6);FX.hit(.07);SFX.rock();
 if(solved){dqAdd("obs");gain(c);const[tx,ty]=chipPos("#coinChip");FX.coinFly(G.cx,G.cy,tx-34,ty,10);FX.text(G.cx,G.cy-G.s,"Mở đường! +"+fmt(c),"#7dffb0",32);FX.stars(G.cx,G.cy,14,[z.ob.c,"#fff","#ffe58a"],400);addCharge(res.first?.34:.15);
  if(res.first&&Math.random()<.3){S.eggs[0]++;const[ex,ey]=chipPos("#eggChip");FX.eggFly(G.cx,G.cy,ex,ey,0);setTimeout(()=>{SFX.egg();pulse("#eggChip");updateHUD();updateDots()},700)}}
 else FX.text(G.cx,G.cy-G.s,"Đi đường vòng","#d9c6ff",26);
 updateHUD();save()}
function burnObstacle(){const ob=mine.obs;if(!ob)return;const c=Math.round(lessonUnit()*.8);if(quiz.open){quizCancel()}FX.white(.45,"#ffb060");FX.text(W/2,H*.3,"Phun lửa! Đường đã mở","#ff9a4a",30);clearObstacle(true,c,{first:false})}
