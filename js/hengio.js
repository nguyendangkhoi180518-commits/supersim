// Hẹn giờ chơi + khóa bằng mật khẩu số của phụ huynh.
// Trạng thái khóa lưu trong localStorage nên tải lại trang (F5) vẫn bị khóa; chỉ nhập đúng mật khẩu mới chơi tiếp.
// Giới hạn: đây là khóa phía trình duyệt. Người biết xóa dữ liệu trình duyệt, dùng trình duyệt khác hoặc chế độ ẩn danh vẫn vượt được;
// muốn chắc hơn thì dùng thêm khóa của hệ điều hành (Family Link, Screen Time, Microsoft Family Safety).
const HG=(()=>{
const TK="linhthu-hengio"+(typeof DEBUGHASH!=="undefined"&&DEBUGHASH?"-test":"");
const def=()=>({pw:"",min:30,on:false,used:0,cap:0,locked:false,day:"",bad:0,until:0});
const today=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const hash=s=>{let x=2166136261;for(const c of "ls|"+s+"|sim"){x^=c.charCodeAt(0);x=Math.imul(x,16777619)}return(x>>>0).toString(36)};
const H={locked:false};let T=def();
const $l=()=>document.getElementById("lock");
function load(){try{T=Object.assign(def(),JSON.parse(localStorage.getItem(TK)||"null")||{})}catch(e){T=def()}}
function save(){try{localStorage.setItem(TK,JSON.stringify(T))}catch(e){}}
const limit=()=>T.cap||T.min*60;
const remain=()=>Math.max(0,limit()-T.used);
const mmss=s=>{s=Math.ceil(s);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));

// ---------- lớp phủ ----------
function overlay(on){document.body.classList.toggle("pinon",on);const a=document.getElementById("app");if(a)a.inert=on;if(on)$l().focus&&$l().focus()}
// bàn phím số. cfg: {icon,title,sub,max,cancel,check(pin)->""|"lỗi",done(pin)}
function pin(cfg){let v="";const max=cfg.max||6;
 const L=$l();L.innerHTML='<div class="pin-card"><div style="font-size:54px">'+(cfg.icon||"🔒")+'</div><h2 style="margin:6px 0">'+esc(cfg.title)+'</h2><div class="small" style="min-height:36px">'+(cfg.sub||"")+'</div>'+
  '<div class="pin-dots" id="pinDots"></div><div class="small" id="pinMsg" style="min-height:22px;color:#ffb0b0;font-weight:900"></div>'+
  '<div class="pin-pad">'+[1,2,3,4,5,6,7,8,9].map(n=>'<button data-k="'+n+'">'+n+'</button>').join("")+'<button data-k="del">⌫</button><button data-k="0">0</button><button data-k="ok" style="background:linear-gradient(#7dffb0,#1faa6c);border-color:#d0ffe6">OK</button></div>'+
  (cfg.cancel?'<button class="btn" id="pinX" style="margin-top:14px">Quay lại</button>':"")+'</div>';
 const dots=()=>{L.querySelector("#pinDots").innerHTML=Array.from({length:Math.max(4,v.length)},(_,i)=>'<i class="'+(i<v.length?"on":"")+'"></i>').join("")};
 const msg=t=>{L.querySelector("#pinMsg").textContent=t||""};
 const shake=()=>{const c=L.querySelector(".pin-card");c.classList.remove("shake");void c.offsetWidth;c.classList.add("shake")};
 const submit=()=>{if(v.length<4){msg("Nhập từ 4 đến 6 chữ số");shake();return}
  if(T.until>Date.now()&&cfg.lock){msg("Nhập sai nhiều lần. Thử lại sau "+Math.ceil((T.until-Date.now())/1000)+" giây");shake();v="";dots();return}
  const err=cfg.check?cfg.check(v):"";if(err){msg(err);shake();v="";dots();return}cfg.done(v)};
 L.querySelectorAll(".pin-pad button").forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k==="del")v=v.slice(0,-1);else if(k==="ok")return submit();else if(v.length<max)v+=k;msg("");dots()});
 const x=L.querySelector("#pinX");if(x)x.onclick=()=>{overlay(false);cfg.cancel&&cfg.cancel()};
 L.onkeydown=e=>{if(/^\d$/.test(e.key)){if(v.length<max){v+=e.key;msg("");dots()}}else if(e.key==="Backspace"){v=v.slice(0,-1);dots()}else if(e.key==="Enter")submit();e.stopPropagation()};
 dots();overlay(true);L.setAttribute("tabindex","-1");L.focus()}

// ---------- màn hình hết giờ ----------
function showLock(){H.locked=true;document.body.classList.add("locked");
 pin({icon:"🌙",title:"Hết giờ chơi rồi!",sub:"Bé nghỉ ngơi nhé. Nhờ ba mẹ nhập mật khẩu để chơi tiếp.",lock:true,
  check(p){if(hash(p)===T.pw){T.bad=0;return""}T.bad++;if(T.bad>=5){T.until=Date.now()+30000;T.bad=0}save();return T.until>Date.now()?"Sai rồi. Thử lại sau 30 giây":"Mật khẩu chưa đúng"},
  done(){unlockChoice()}})}
function unlockChoice(){const L=$l();
 L.innerHTML='<div class="pin-card"><div style="font-size:54px">🔓</div><h2 style="margin:6px 0">Cho bé chơi thêm</h2><div class="small">Chọn thời gian chơi tiếp theo</div><div class="row" style="flex-wrap:wrap;justify-content:center;gap:8px;margin:14px 0">'+
  [10,15,20,30,60].map(m=>'<button class="btn g" data-m="'+m+'">'+m+' phút</button>').join("")+'</div><button class="btn" id="hgOff">Tắt hẹn giờ</button></div>';
 L.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{T.locked=false;T.on=true;T.cap=(+b.dataset.m)*60;T.used=0;T.bad=0;T.until=0;save();H.locked=false;document.body.classList.remove("locked");overlay(false);tickUI();toast("Chơi thêm "+b.dataset.m+" phút nhé!")});
 L.querySelector("#hgOff").onclick=()=>{T.locked=false;T.on=false;T.bad=0;save();H.locked=false;document.body.classList.remove("locked");overlay(false);tickUI()}}

// ---------- phụ huynh cài đặt ----------
function setupPw(next,mandatory){let first="";
 const step1=()=>pin({icon:"🔑",title:"Tạo mật khẩu số",sub:"Từ 4 đến 6 chữ số. Chỉ ba mẹ biết mật khẩu này.",cancel:mandatory?null:()=>{},done(p){first=p;step2()}});
 const step2=()=>pin({icon:"🔑",title:"Nhập lại mật khẩu",sub:"Nhập lại để chắc chắn đúng.",cancel:step1,check:p=>p===first?"":"Hai lần chưa giống nhau",done(p){T.pw=hash(p);save();next()}});
 step1()}
function adminPanel(){const L=$l();const used=Math.round(T.used/60);
 L.innerHTML='<div class="pin-card"><div style="font-size:46px">⏳</div><h2 style="margin:4px 0">Hẹn giờ chơi</h2>'+
  '<div class="tg"><span>Bật hẹn giờ</span><div class="sw '+(T.on?"on":"")+'" id="hgSw"></div></div>'+
  '<div class="small" style="margin:6px 0">Mỗi ngày bé chơi tối đa:</div><div class="row" style="flex-wrap:wrap;justify-content:center;gap:6px">'+[10,15,20,30,45,60,90].map(m=>'<button class="chip2'+(T.min===m?" on":"")+'" data-m="'+m+'">'+m+' phút</button>').join("")+'</div>'+
  '<div class="small" style="margin:10px 0">Hôm nay đã chơi: <b>'+used+' phút</b>'+(T.on?' · còn lại <b>'+Math.ceil(remain()/60)+' phút</b>':"")+'</div>'+
  '<div class="row" style="flex-wrap:wrap;justify-content:center;gap:8px"><button class="btn" id="hgReset">Làm lại giờ hôm nay</button><button class="btn" id="hgPw">Đổi mật khẩu</button><button class="btn p" id="hgNow">Khóa ngay</button></div>'+
  '<div class="small" style="margin:10px 0;opacity:.85;line-height:1.4">Hết giờ, màn hình khóa hiện ra. Tải lại trang (F5) vẫn bị khóa. Chỉ nhập đúng mật khẩu mới chơi tiếp.</div>'+
  '<button class="btn g" id="hgOk" style="width:100%">Xong</button></div>';
 L.querySelector("#hgSw").onclick=e=>{T.on=!T.on;if(T.on&&!T.day){T.day=today()}save();tickUI();adminPanel()};
 L.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{T.min=+b.dataset.m;T.cap=0;save();tickUI();adminPanel()});
 L.querySelector("#hgReset").onclick=()=>{T.used=0;T.cap=0;T.day=today();save();tickUI();adminPanel()};
 L.querySelector("#hgPw").onclick=()=>setupPw(adminPanel);
 L.querySelector("#hgNow").onclick=()=>{if(!T.on){T.on=true}T.locked=true;save();overlay(false);showLock()};
 L.querySelector("#hgOk").onclick=()=>overlay(false);
 overlay(true)}
function openAdmin(){load();
 if(!T.pw)return setupPw(()=>{T.on=true;T.day=today();save();adminPanel()});
 pin({icon:"👪",title:"Dành cho ba mẹ",sub:"Nhập mật khẩu để cài đặt hẹn giờ.",cancel:()=>{},lock:true,
  check(p){if(hash(p)===T.pw){T.bad=0;return""}T.bad++;if(T.bad>=5){T.until=Date.now()+30000;T.bad=0}save();return"Mật khẩu chưa đúng"},done(){adminPanel()}})}
// dùng cho các nút nguy hiểm (xóa tiến trình): nếu đã đặt mật khẩu thì phải nhập
function guard(fn){load();if(!T.pw)return fn();
 pin({icon:"👪",title:"Dành cho ba mẹ",sub:"Nhập mật khẩu để tiếp tục.",cancel:()=>{},lock:true,check:p=>hash(p)===T.pw?"":"Mật khẩu chưa đúng",done(){overlay(false);fn()}})}

// lần đầu mở game (chưa có mật khẩu): ba mẹ đặt mật khẩu và giờ chơi trước khi bé chơi
function firstRun(){setupPw(()=>chooseTime(),true)}
function chooseTime(){const L=$l();
 L.innerHTML='<div class="pin-card"><div style="font-size:54px">⏳</div><h2 style="margin:6px 0">Mỗi ngày bé chơi tối đa</h2><div class="small">Hết giờ, game khóa lại và cần mật khẩu để chơi tiếp. Ba mẹ đổi được sau trong ⚙️ Cài đặt.</div><div class="row" style="flex-wrap:wrap;justify-content:center;gap:8px;margin:14px 0">'+
  [15,20,30,45,60,90].map(m=>'<button class="btn g" data-m="'+m+'">'+m+' phút</button>').join("")+'</div><button class="btn" id="hgNo">Không giới hạn</button></div>';
 L.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{T.min=+b.dataset.m;T.cap=0;T.on=true;T.used=0;T.day=today();T.locked=false;save();overlay(false);tickUI();toast("Đã hẹn giờ "+T.min+" phút mỗi ngày")});
 L.querySelector("#hgNo").onclick=()=>{T.on=false;save();overlay(false);tickUI()};
 overlay(true)}

// ---------- đồng hồ ----------
let lastT=performance.now();
function tickUI(){const c=document.getElementById("timeChip");if(!c)return;
 if(!T.on){c.style.display="none";return}
 c.style.display="flex";document.getElementById("timeLeft").textContent=mmss(remain());c.classList.toggle("low",remain()<=60)}
let warned=0;
function tick(){const now=performance.now(),dt=Math.min(3,Math.max(0,(now-lastT)/1000));lastT=now;
 load();if(!T.on){tickUI();return}
 if(T.day!==today()&&!T.locked){T.day=today();T.used=0;T.cap=0;warned=0}
 if(T.locked){if(!H.locked)apply();return}
 if(document.hidden){return}
 T.used+=dt;const r=remain();
 if(r<=0){T.locked=true;save();tickUI();showLock();return}
 save();tickUI();
 if(r<=60&&warned<2){warned=2;toast("Còn 1 phút nữa là hết giờ chơi!")}else if(r<=300&&warned<1){warned=1;toast("Còn 5 phút nữa là hết giờ chơi")}}
function apply(){load();if(T.on&&T.locked){if(!H.locked||!document.body.classList.contains("pinon"))showLock()}else if(H.locked){H.locked=false;document.body.classList.remove("locked");overlay(false)}tickUI()}
addEventListener("storage",e=>{if(e.key===TK)apply()});
document.addEventListener("visibilitychange",()=>{lastT=performance.now()});
load();if(T.on&&T.locked)showLock();else if(!T.pw&&!(typeof DEBUGHASH!=="undefined"&&DEBUGHASH))firstRun();tickUI();
setInterval(tick,1000);
H._hash=hash;H.openAdmin=openAdmin;H.guard=guard;H.state=()=>T;
return H})();
