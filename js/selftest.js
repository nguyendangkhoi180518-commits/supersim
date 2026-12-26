// Tự kiểm tra (chỉ chạy khi mở với #selftest=1): mô phỏng chơi từ đầu đến cuối, kết quả ghi vào tiêu đề trang.
(async()=>{
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),log=[],fail=[];
const ck=(n,c)=>{(c?log:fail).push(n)};
const waitQ=async()=>{for(let i=0;i<40&&!quiz.open;i++)await sleep(100);return quiz.open};
try{
 S.grade=3;S.coins=1e6;S.gset=1;
 // 1. bài học 5 câu
 const c0=S.coins;startSet("mix");
 for(let i=0;i<5;i++){ck("mở câu "+(i+1),await waitQ());answerQuiz(quiz.cur.ans);await sleep(1300)}
 await sleep(500);
 ck("hoàn thành bài, hiện kết quả",$("#result").classList.contains("on"));ck("nhận xu",S.coins>c0);ck("có trứng quà đầu ngày",S.eggs[1]>=1);
 ck("thống kê ghi nhận",S.stat.toan[1]+S.stat.tv[1]===5);
 $("#btnOk").click();
 // 2. trả lời sai 2 lần -> hiện đáp án
 openQuiz({subj:"toan",prog:"test"});let got=null;quiz.o.onSolved=r=>{got=r};
 const wrong=[0,1,2,3].filter(i=>i!==quiz.cur.ans);answerQuiz(wrong[0]);answerQuiz(wrong[1]);
 ck("sau 2 lần sai: đáp án sáng",!!document.querySelector("#quiz .show"));answerQuiz(quiz.cur.ans);await sleep(1800);
 ck("đáp án gợi ý: revealed",got&&got.revealed&&!got.first);
 // 3. cho ăn + tiến hóa
 const id="soi";S.owned[id]={stage:1,stars:0,bond:0};
 for(let i=0;i<5;i++){feedPet(id);ck("feed mở",await waitQ());answerQuiz(quiz.cur.ans);await sleep(1800)}
 ck("bond đủ 5",S.owned[id].bond>=5);
 startEvo(id);ck("bắt đầu tiến hóa",!!evo);setTab("pen",true);
 for(let i=0;i<80&&evo;i++){updateEvo(.1);await sleep(5)}
 ck("tiến hóa xong lên bậc 2"+(evo?" [t="+evo.t.toFixed(2)+" tab="+tab+" sw="+evo.sw+" stage="+S.owned[id].stage+"]":""),S.owned[id].stage===2&&!evo);
 // 4. mở khu
 setTab("mine",true);S.coins=1e7;$("#zR").click();await sleep(300);ck("mở khu 2",S.zone===1&&S.zu[1]===1);
 $("#zR").click();ck("khu 3",S.zone===2);$("#zL").click();ck("lùi khu 2",S.zone===1);
 // 5. chướng ngại
 mine.ore.pop=1;mine.obs={pop:0,t:0,man:false};const cb=S.coins;
 for(let i=0;i<40&&!quiz.open;i++){updateMine(.1);await sleep(20)}ck("chướng ngại tự mở đố",quiz.open);
 answerQuiz(quiz.cur.ans);await sleep(1500);ck("mở đường",mine.obs===null&&S.coins>cb);
 // 6. đi đường vòng
 mine.obs={pop:1,t:5,man:false};for(let i=0;i<20&&!quiz.open;i++){updateMine(.1);await sleep(20)}$("#qSkip").click();await sleep(200);ck("đi đường vòng không phạt",mine.obs===null);
 // 7. kỹ năng
 S.team=["rong","meo","tho"];S.owned.rong=S.owned.rong||{stage:1,stars:0,bond:0};S.owned.meo=S.owned.meo||{stage:1,stars:0,bond:0};S.owned.tho=S.owned.tho||{stage:1,stars:0,bond:0};
 renderSkills(true);ck("có nút kỹ năng",document.querySelectorAll("#skills .sk").length>=2);
 for(const k in charge)charge[k]=1;mine.ore.pop=1;mine.obs=null;
 const hp=mine.ore.hp;useSkill("da");ck("Rung đất trừ máu quặng",mine.ore.hp<hp||charge.da===0);
 const cc=S.coins;useSkill("kim");ck("Mưa xu cộng xu",S.coins>cc&&charge.kim===0);
 useSkill("pl");ck("Soi sáng bạo kích",mine.crit===8);
 mine.obs={pop:1,t:5,man:true};useSkill("lua");ck("Phun lửa đốt chướng ngại",mine.obs===null);
 openQuiz({subj:"toan"});const n0=quiz.cur.q;charge.pl=1;useSkill("pl");ck("Soi sáng làm mờ đáp án",document.querySelectorAll("#quiz .qo .hid").length>=1);
 charge.hk=1;useSkill("hk");ck("Dịch chuyển đổi câu",quiz.open&&charge.hk===0);closeQuiz();
 // 9. thám hiểm
 closeQuiz();S.team=["rong","meo","tho"];S.zu=[1,1,1,1,1];setTab("mine",true);trekOpen();ck("mở chọn tuyến",trek.on&&trek.phase==="pick");
 trekStart(1);ck("bắt đầu thám hiểm",trek.nodes.length===7);const cT=S.coins,eT=S.eggs.reduce((a,b)=>a+b,0);let quizzes=0;
 for(let step=0;step<7;step++){trekNext();for(let i=0;i<800&&trek.busy;i++){updateTrek(.1);if(quiz.open){quizzes++;answerQuiz(quiz.cur.ans);await sleep(1000)}await sleep(5)}}
 await sleep(1500);ck("đi hết 7 điểm [i="+trek.i+" busy="+trek.busy+" walking="+trek.walking+" pos="+trek.pos+" q="+quiz.open+"]",trek.i===6);ck("có cổng đố",quizzes>=2);ck("nhận xu thám hiểm",S.coins>cT);ck("nhận trứng thám hiểm",S.eggs.reduce((a,b)=>a+b,0)>eT);
 ck("hiện bảng kết quả",$("#result").classList.contains("on")&&S.trek[1]===1);$("#btnOk").click();ck("thoát thám hiểm",!trek.on);
 // 10. nhiệm vụ hằng ngày
 dqEnsure();ck("có 3 nhiệm vụ",S.dq.q.length===3&&new Set(S.dq.q.map(x=>x.id)).size===3);
 S.dq.q.forEach(x=>x.have=x.need);dqDot();ck("chấm đỏ nhiệm vụ",$("#dqDot").classList.contains("on"));
 openDaily();const e1=S.eggs[1],c1=S.coins;for(let i=0;i<3;i++){document.querySelector("#box [data-q]:not([disabled])").click();await sleep(50)}
 ck("nhận thưởng nhiệm vụ",S.dq.q.every(x=>x.claimed)&&S.coins>c1);ck("đủ 3 nhiệm vụ tặng trứng bạc + chuỗi",S.eggs[1]===e1+1&&S.stk.n>=1);
 dqAdd("ore");closeModal();

 // 7b. thú tiến hóa đào mạnh hơn
 const o_=S.owned.rong.stage;S.owned.rong.stage=1;const p1=petStrike("rong"),r1=petRate("rong");S.owned.rong.stage=3;const p3=petStrike("rong"),r3=petRate("rong");S.owned.rong.stage=o_;ck("thú bậc 3 đào mạnh hơn bậc 1 (×2)",Math.abs(p3/p1-(.5+2*2*RAR[SP("rong").r].base*(1+.1*S.owned.rong.stars))/(.5+2*RAR[SP("rong").r].base*(1+.1*S.owned.rong.stars)))<1e-6&&p3>p1&&r3>r1);
 // 7c. 5 bậc + thú mới + hình thật
 S.owned.rong.stage=5;ck("bậc 5 đào mạnh hơn bậc 3",petStrike("rong")>p3&&evoNeed({stage:4,stars:0})>0&&evoNeed({stage:5,stars:0})===0);
 ck("mọi loài có đủ 5 tên",SPECIES.every(x=>x.n.length===5));ck("có loài Huyền thoại",SPECIES.some(x=>x.r==="M"));
 for(const sp of SPECIES)for(let st=1;st<=5;st++){const cc=document.createElement("canvas").getContext("2d");drawPet(cc,sp,st,50,90,80,{t:1})}
 ck("vẽ được mọi loài ở cả 5 bậc",true);S.owned.rong.stage=o_;
 // 8. học lồng trong chơi: quặng đố, ấp trứng, thử thách tiến hóa
 setTab("mine",true);closeQuiz();mine.obs=null;mine.ore.pop=1;mine.ore.qz=true;mine.ore.qdone=false;mine.ore.hp=Math.floor(mine.ore.max*.55)+1;{const G=oreGeom();hitOre(G.cx,G.cy,false)}
 ck("quặng đố mở câu hỏi",quiz.open);answerQuiz(quiz.cur.ans);await sleep(1500);ck("quặng đố nhân thưởng",mine.ore.mult>=2);
 mine.ore.hp=1;{const G=oreGeom();hitOre(G.cx,G.cy,false)}await sleep(50);
 setTab("hatch",true);S.eggs[0]++;placeEgg(0);{const sl=S.slots[ht.sel];sl.warm=Math.floor(EGGS[0].need*.54);warmEgg();ck("ấp trứng nửa chừng hiện câu đố",await(async()=>{for(let i=0;i<30&&!quiz.open;i++)await sleep(100);return quiz.open})());const w0=sl.warm;answerQuiz(quiz.cur.ans);await sleep(1500);ck("đúng câu đố thì trứng ấm thêm",sl.warm>w0)}
 setTab("pen",true);S.owned.soi={stage:3,stars:0,bond:99};startEvo("soi");let qn=0;for(let i=0;i<3;i++){ck("thử thách tiến hóa câu "+(i+1),await waitQ());qn++;answerQuiz(quiz.cur.ans);await sleep(1800)}
 for(let i=0;i<40&&!evo;i++)await sleep(100);ck("qua thử thách thì tiến hóa lên bậc 4",!!evo);if(evo){for(let i=0;i<80&&evo;i++){updateEvo(.1);await sleep(5)}}ck("đã lên bậc 4",S.owned.soi.stage===4);

 // 11. Tiếng Anh lớp 3 thay cho Lớp 2
 closeQuiz();ck("còn 3 lựa chọn, không còn Lớp 2",GRADES.length===3&&!gradeOf(2)&&!LS.BANK[2]);
 setGrade("ta3");setTab("school",true);ck("có nút Từ vựng, Mẫu câu",["tuvung","maucau","mix"].every(k=>document.querySelector('#p-school [data-s="'+k+'"]')));
 startSet("mix");for(let i=0;i<5;i++){ck("câu Tiếng Anh "+(i+1),await waitQ()&&["tuvung","maucau"].includes(quiz.cur.subj));answerQuiz(quiz.cur.ans);await sleep(1300)}
 await sleep(500);ck("xong bài Tiếng Anh, có thống kê",$("#result").classList.contains("on")&&["tuvung","maucau"].reduce((n,k)=>n+(S.stat[k]?S.stat[k][1]:0),0)===5);$("#btnOk").click();setGrade(3);

 // 9. hẹn giờ + khóa mật khẩu
 {const TK="linhthu-hengio-test";localStorage.setItem(TK,JSON.stringify({pw:HG._hash("1234"),min:1,on:true,used:59.2,cap:0,locked:false,day:new Date().getFullYear()+"-"+(new Date().getMonth()+1)+"-"+new Date().getDate(),bad:0,until:0}));
  for(let i=0;i<40&&!HG.locked;i++)await sleep(100);ck("hết giờ thì khóa",HG.locked&&document.body.classList.contains("pinon"));
  ck("khóa được lưu để F5 vẫn khóa",JSON.parse(localStorage.getItem(TK)).locked===true);
  const press=k=>document.querySelector("#lock .pin-pad [data-k=\""+k+"\"]").click();
  for(const k of["9","9","9","9","ok"])press(k);ck("sai mật khẩu vẫn khóa",HG.locked&&document.querySelector("#pinMsg").textContent.length>0);
  for(const k of["1","2","3","4","ok"])press(k);ck("đúng mật khẩu hiện lựa chọn chơi thêm",!!document.querySelector("#lock [data-m]"));
  document.querySelector("#lock [data-m=\"10\"]").click();await sleep(100);ck("mở khóa, được chơi thêm 10 phút",!HG.locked&&!document.body.classList.contains("pinon")&&Math.abs(HG.state().cap-600)<1&&JSON.parse(localStorage.getItem(TK)).locked===false);
  localStorage.removeItem(TK)}

 save();const sv=JSON.parse(localStorage.getItem(KEY));ck("lưu có grade/zone/lv",sv.grade===3&&sv.zone===1&&typeof sv.lv==="object");
}catch(e){fail.push("EXC "+e.message+" @"+(e.stack||"").split("\n")[1])}
document.title=(fail.length?"TEST FAIL: "+fail.join(" | "):"TEST OK "+log.length)+(fail.length?" (ok "+log.length+")":"");
})();
