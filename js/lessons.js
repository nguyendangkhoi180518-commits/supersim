// Bài học Toán + Tiếng Việt lớp 1–3 (theo chương trình GDPT 2018, xem NGAN-HANG-BAI-HOC.md)
// Toán: đáp án luôn do máy tính ra. Tiếng Việt: viết tay, cần giáo viên/phụ huynh duyệt trước khi cho bé chơi thật.
const LS=(()=>{
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const N=n=>{const s=String(Math.abs(n));return (n<0?"-":"")+(s.length>=5?s.replace(/\B(?=(\d{3})+(?!\d))/g,"\u00a0"):s)};
const NAMES=["Lan","Mai","Nam","Bình","An","Hà","Minh","Linh"];
const mk=(kind,q,a,w,h)=>{a=String(a);w=[...new Set(w.map(String))].filter(x=>x!==a);return{kind,q,a,w:w.slice(0,3),h:h||""}};
function near(a,steps,f){const c=[];for(const s of steps){c.push(a+s,a-s)}return shuf([...new Set(c)].filter(x=>x>=0&&x!==a)).slice(0,3).map(f||N)}
const num=(kind,q,a,steps,h,f)=>mk(kind,q,(f||N)(a),near(a,steps,f),h);
const cmpItem=(kind,a,b)=>mk(kind,`So sánh:  ${N(a)}  ...  ${N(b)}`,a>b?">":a<b?"<":"=",[">","<","="],"Số nào có nhiều chữ số hơn thì lớn hơn. Nếu bằng nhau, so từng hàng từ trái sang.");

// ===================== TOÁN LỚP 1 =====================
const T1=[
{k:"Cộng trừ",f(l){let a,b;const plus=Math.random()<.5,K="Cộng trừ";
 if(l===1){if(plus){a=R(1,8);b=R(1,10-a);return num(K,`${a} + ${b} = ?`,a+b,[1,2],`Đếm thêm ${b} bắt đầu từ ${a}.`)}a=R(2,10);b=R(1,a-1);return num(K,`${a} − ${b} = ?`,a-b,[1,2],`Từ ${a} đếm lùi ${b} bước.`)}
 if(l===2){if(plus){a=R(5,9);b=R(11-a,9);return num(K,`${a} + ${b} = ?`,a+b,[1,2,10],`Tách để cộng cho tròn 10 trước.`)}a=R(11,18);b=R(a-9,9);if(b>=a)b=a-1;return num(K,`${a} − ${b} = ?`,a-b,[1,2,10],"Trừ cho tròn 10 trước rồi trừ nốt.")}
 const t=R(1,3);
 if(t===1){if(plus){a=R(1,8)*10;b=R(1,10-a/10)*10;return num(K,`${a} + ${b} = ?`,a+b,[10,20],"Cộng số chục: 3 chục + 4 chục = 7 chục.")}a=R(2,10)*10;b=R(1,a/10-1)*10;return num(K,`${a} − ${b} = ?`,a-b,[10,20],"Trừ số chục: 7 chục − 4 chục = 3 chục.")}
 if(t===2){if(plus){a=R(1,8)*10+R(1,8);b=R(1,9-a%10);return num(K,`${a} + ${b} = ?`,a+b,[1,10],"Chỉ cộng hàng đơn vị, hàng chục giữ nguyên.")}a=R(1,9)*10+R(2,9);b=R(1,a%10);return num(K,`${a} − ${b} = ?`,a-b,[1,10],"Chỉ trừ hàng đơn vị, hàng chục giữ nguyên.")}
 a=R(1,8)*10+R(1,8);b=R(1,9-a%10);return num(K,`${a} + ${b} = ?`,a+b,[1,10],"Chỉ cộng hàng đơn vị, hàng chục giữ nguyên.")}},
{k:"Số còn thiếu",f(l){const mx=l===1?10:l===2?20:100;let a,b,s;if(Math.random()<.5){a=R(1,mx-1);b=R(1,mx-a);s=a+b;if(l===3){a=R(1,8)*10;b=R(1,9-a/10)*10;s=a+b}return num("Số còn thiếu",`${a} + □ = ${s}`,b,[1,2,10],`Lấy ${s} − ${a} để tìm số còn thiếu.`)}
 s=R(2,mx);b=R(1,s-1);if(l===3){s=R(2,10)*10;b=R(1,s/10-1)*10}return num("Số còn thiếu",`${s} − □ = ${s-b}`,b,[1,2,10],`Lấy ${s} − ${s-b} để tìm số bị trừ đi.`)}},
{k:"So sánh số",f(l){const mx=l===1?10:l===2?20:100;let a=R(0,mx),b=R(0,mx);if(Math.random()<.12)b=a;return cmpItem("So sánh số",a,b)}},
{k:"Đếm hình",f(l){const mx=l===1?5:l===2?10:20,n=R(2,mx);const e=pick(["🍎","⭐","🐟","🌸","🎈","🍪"]);return num("Đếm hình",`Có bao nhiêu ${e} ?\n${(e+" ").repeat(n).trim()}`,n,[1,2],"Chạm tay vào từng hình và đếm to lên.")}},
{k:"Dãy số",f(l){let st=1,s;if(l===1)st=1;else if(l===2)st=pick([2,5]);else st=pick([2,5,10]);s=R(0,5)*st;if(l===1)s=R(0,6);const seq=[0,1,2,3].map(i=>s+i*st);const nxt=s+4*st;return num("Dãy số",`Điền số tiếp theo:\n${seq.join(", ")}, ?`,nxt,[st,2*st],`Mỗi số hơn số trước ${st}.`)}},
{k:"Hình học",f(){return pick([
 mk("Hình học","Hình nào có 3 cạnh?","Hình tam giác",["Hình tròn","Hình vuông","Hình chữ nhật"],"Tam giác = 3 cạnh, 3 góc."),
 mk("Hình học","Hình nào không có cạnh nào?","Hình tròn",["Hình tam giác","Hình vuông","Hình chữ nhật"],"Hình tròn có đường cong bao quanh."),
 mk("Hình học","Hình nào có 4 cạnh bằng nhau?","Hình vuông",["Hình tròn","Hình tam giác"],"Hình vuông có 4 cạnh bằng nhau."),
 mk("Hình học","Mặt đồng hồ treo tường thường có dạng hình gì?","Hình tròn",["Hình tam giác","Hình vuông","Hình chữ nhật"],""),
 mk("Hình học","Tờ giấy kiểm tra thường có dạng hình gì?","Hình chữ nhật",["Hình tròn","Hình tam giác"],"")])}},
{k:"Xem giờ",f(l){const h=R(1,12);return mk("Xem giờ",`Kim ngắn chỉ số ${h}, kim dài chỉ số 12.\nĐồng hồ chỉ mấy giờ?`,`${h} giờ`,near(h,[1,2,3],x=>(x<1?x+12:x>12?x-12:x)+" giờ"),"Kim dài chỉ số 12 là giờ đúng; kim ngắn chỉ số nào thì đó là mấy giờ.")}}];

// ===================== TOÁN LỚP 2 =====================
const T2=[
{k:"Cộng trừ trong 100",f(l){let a,b;const plus=Math.random()<.5,K="Cộng trừ trong 100";
 if(l===1){if(plus){a=R(1,7)*10+R(1,4);b=R(1,2)*10+R(1,5);return num(K,`${a} + ${b} = ?`,a+b,[1,10],"Cộng hàng đơn vị, rồi cộng hàng chục.")}a=R(4,9)*10+R(5,9);b=R(1,3)*10+R(1,5);return num(K,`${a} − ${b} = ?`,a-b,[1,10],"Trừ hàng đơn vị, rồi trừ hàng chục.")}
 if(plus){const ao=R(5,9),bo=R(10-ao,9),at=R(1,6),bt=R(0,8-at);a=at*10+ao;b=bt*10+bo;return num(K,`${a} + ${b} = ?`,a+b,[1,10],"Cộng có nhớ: đơn vị đủ 10 thì nhớ 1 sang hàng chục.")}
 const ao=R(0,8),bo=R(ao+1,9),at=R(2,9),bt=R(0,at-1);a=at*10+ao;b=bt*10+bo;return num(K,`${a} − ${b} = ?`,a-b,[1,10],"Trừ có nhớ: đơn vị không đủ trừ thì mượn 1 chục.")}},
{k:"Bảng nhân 2 và 5",f(l){const t=pick([2,5]),b=R(1,l===1?5:10);if(Math.random()<.65)return num("Bảng nhân 2 và 5",`${t} × ${b} = ?`,t*b,[t,2*t,1],`Đếm cách ${t} một: ${[1,2,3].map(i=>t*i).join(", ")}, ...`);return num("Bảng chia 2 và 5",`${t*b} : ${t} = ?`,b,[1,2],`Nhớ ${t} × ${b} = ${t*b}.`)}},
{k:"Số còn thiếu",f(l){const t=R(1,3);if(t===1){const a=R(10,60),b=R(10,99-a);return num("Số còn thiếu",`□ + ${a} = ${a+b}`,b,[1,10],`Lấy ${a+b} − ${a}.`)}if(t===2){const s=R(30,99),b=R(10,s-5);return num("Số còn thiếu",`${s} − □ = ${s-b}`,b,[1,10],`Lấy ${s} − ${s-b}.`)}const m=pick([2,5]),b=R(2,9);return num("Số còn thiếu",`□ × ${m} = ${m*b}`,b,[1,2],`Lấy ${m*b} : ${m}.`)}},
{k:"Bài toán có lời văn",f(l){const n1=pick(NAMES);let n2=pick(NAMES);while(n2===n1)n2=pick(NAMES);const o=pick(["viên bi","cái kẹo","bông hoa","quyển vở"]);const t=R(1,4);
 if(t===1){const a=R(20,60),d=R(5,30);return num("Bài toán có lời văn",`${n1} có ${a} ${o}. ${n2} có nhiều hơn ${n1} ${d} ${o}.\n${n2} có bao nhiêu ${o}?`,a+d,[1,5,d],"“Nhiều hơn” thì làm phép cộng.")}
 if(t===2){const a=R(40,90),d=R(5,30);return num("Bài toán có lời văn",`${n1} có ${a} ${o}. ${n2} có ít hơn ${n1} ${d} ${o}.\n${n2} có bao nhiêu ${o}?`,a-d,[1,5,d],"“Ít hơn” thì làm phép trừ.")}
 if(t===3){const m=pick([2,5]),b=R(2,9);return num("Bài toán có lời văn",`Mỗi hộp có ${m} ${o}. ${b} hộp như vậy có bao nhiêu ${o}?`,m*b,[m,2*m],`Lấy ${m} × ${b}.`)}
 const m=pick([2,5]),b=R(2,9);return num("Bài toán có lời văn",`Có ${m*b} ${o} chia đều cho ${m} bạn.\nMỗi bạn được bao nhiêu ${o}?`,b,[1,2],`Lấy ${m*b} : ${m}.`)}},
{k:"Xem đồng hồ",f(l){const h=R(1,12),m=l===1?pick([0,30]):pick([15,30,45]);const f=(h,m)=>m===0?`${h} giờ`:`${h} giờ ${m} phút`;const nx=h===12?1:h+1;
 const ws=[f(h,m===30?15:30),f(nx,m),f(h,m===45?15:45),f(h,m===0?15:0)];
 return mk("Xem đồng hồ",`Kim giờ ở khoảng số ${h}, kim phút chỉ số ${m/5||12}.\nĐồng hồ chỉ mấy giờ?`,f(h,m),ws,"Kim phút chỉ số 12 là giờ đúng, số 3 là 15 phút, số 6 là 30 phút, số 9 là 45 phút.")}},
{k:"Đơn vị đo",f(){const it=pick([["1 dm = ? cm",10],["2 dm = ? cm",20],["3 dm = ? cm",30],["1 m = ? dm",10],["1 m = ? cm",100],["2 m = ? dm",20],["5 dm = ? cm",50]]);return num("Đơn vị đo",it[0],it[1],[10,20,5],"1 dm = 10 cm; 1 m = 10 dm = 100 cm.")}},
{k:"Đường gấp khúc",f(){const a=R(5,20),b=R(5,20);return num("Đường gấp khúc",`Đường gấp khúc ABC có AB = ${a} cm, BC = ${b} cm.\nĐộ dài đường gấp khúc là bao nhiêu cm?`,a+b,[1,2,5],"Cộng độ dài các đoạn thẳng lại.")}},
{k:"So sánh số",f(){let a=R(10,99),b=R(10,99);if(Math.random()<.1)b=a;return cmpItem("So sánh số",a,b)}},
{k:"Lịch",f(){const days=["thứ Hai","thứ Ba","thứ Tư","thứ Năm","thứ Sáu","thứ Bảy","Chủ nhật"];const i=R(0,5);const t=R(1,3);
 if(t===1)return mk("Lịch",`Sau ${days[i]} là ngày nào?`,days[i+1],shuf(days.filter((_,j)=>j!==i+1)).slice(0,3),"Thứ tự: thứ Hai, thứ Ba, ... thứ Bảy, Chủ nhật.");
 if(t===2)return mk("Lịch","Một tuần lễ có mấy ngày?","7 ngày",["5 ngày","6 ngày","8 ngày"],"");
 return mk("Lịch","Một năm có bao nhiêu tháng?","12 tháng",["10 tháng","11 tháng","13 tháng"],"")}}];

// ===================== TOÁN LỚP 3 =====================
const T3=[
{k:"Cộng trừ số lớn",f(l){const mx=l===1?999:l===2?9999:99999,mn=l===1?100:l===2?1000:10000;let a=R(mn,mx),b=R(mn,mx);
 if(Math.random()<.5){b=R(mn,mx-a>mn?mx-a:mn);if(a+b>mx*1.1){a=R(mn,Math.floor(mx/2));b=R(mn,Math.floor(mx/2))}return num("Cộng trừ số lớn",`${N(a)} + ${N(b)} = ?`,a+b,[1,10,100,1000],"Đặt tính thẳng hàng rồi cộng từ phải sang trái, nhớ khi đủ 10.")}
 if(a<b)[a,b]=[b,a];return num("Cộng trừ số lớn",`${N(a)} − ${N(b)} = ?`,a-b,[1,10,100,1000],"Đặt tính thẳng hàng rồi trừ từ phải sang trái, mượn khi cần.")}},
{k:"Bảng nhân chia",f(l){const a=R(2,9),b=R(2,9);if(Math.random()<.55)return num("Bảng nhân chia",`${a} × ${b} = ?`,a*b,[a,b,1,2],`Nhớ bảng nhân ${a}.`);return num("Bảng nhân chia",`${a*b} : ${a} = ?`,b,[1,2],`Nhớ ${a} × ${b} = ${a*b}.`)}},
{k:"Nhân chia số lớn",f(l){if(Math.random()<.5){const b=R(2,9),a=l===1?R(11,99):l===2?R(101,999):R(1001,9999);return num("Nhân chia số lớn",`${N(a)} × ${b} = ?`,a*b,[b,10,100,1000],"Nhân lần lượt từng chữ số từ phải sang trái, nhớ khi cần.")}
 const d=R(2,9);if(l<3){const q=l===1?R(11,99):R(101,300);return num("Nhân chia số lớn",`${N(q*d)} : ${d} = ?`,q,[1,10,100],`Chia lần lượt từ hàng cao nhất.`)}const q=R(8,60),r=R(1,d-1);const v=q*d+r;return mk("Nhân chia số lớn",`${v} : ${d} = ?`,`${q} dư ${r}`,[`${q} dư ${r+1<d?r+1:r-1||2}`,`${q+1} dư ${r}`,`${q-1} dư ${r}`],"Số dư luôn nhỏ hơn số chia.")}},
{k:"Làm tròn số",f(l){const bases=l===1?[[10,"chục"],[100,"trăm"]]:l===2?[[100,"trăm"],[1000,"nghìn"]]:[[1000,"nghìn"],[10000,"chục nghìn"]];const[p,nm]=pick(bases);const v=l===1?R(101,999):l===2?R(1001,9999):R(10001,99999);const r=Math.round(v/p+1e-9)*p;const fl=Math.floor(v/p)*p,ce=fl+p;
 const ans=(v%p)*2>=p?ce:fl;return num("Làm tròn số",`Làm tròn số ${N(v)} đến hàng ${nm}.`,ans,[p,2*p,10*p],"Nhìn chữ số bên phải: từ 5 trở lên thì làm tròn lên, dưới 5 thì làm tròn xuống.")}},
{k:"Toán đố hai bước",f(l){const t=R(1,3);
 if(t===1){const a=R(3,9),b=R(5,12),c=R(1,a*b-1);return num("Toán đố hai bước",`Một cửa hàng có ${a} hộp bút, mỗi hộp có ${b} cây.\nĐã bán ${c} cây. Hỏi còn lại bao nhiêu cây bút?`,a*b-c,[1,b,c],`Bước 1: ${a} × ${b}. Bước 2: lấy kết quả trừ đi ${c}.`)}
 if(t===2){const a=R(5,40),k=R(2,5);return num("Toán đố hai bước",`Lan có ${a} viên bi. Nam có số bi gấp ${k} lần số bi của Lan.\nHỏi cả hai bạn có bao nhiêu viên bi?`,a+a*k,[a,k,1],`Bước 1: số bi của Nam = ${a} × ${k}. Bước 2: cộng số bi của hai bạn.`)}
 const b=R(2,6),c=R(2,9),d=R(1,b-1);const tot=b*c;return num("Toán đố hai bước",`Có ${tot} quả cam xếp đều vào ${b} giỏ. Mẹ lấy ${d} giỏ đi bán.\nHỏi mẹ đã lấy đi bao nhiêu quả cam?`,c*d,[c,1,2],`Bước 1: mỗi giỏ có ${tot} : ${b} quả. Bước 2: nhân với số giỏ đã lấy.`)}},
{k:"Chu vi",f(l){const t=l===1?R(1,2):R(1,4);
 if(t===1){const a=R(3,15);return num("Chu vi",`Hình vuông có cạnh ${a} cm. Chu vi hình vuông là bao nhiêu cm?`,4*a,[a,4,2],"Chu vi hình vuông = cạnh × 4.")}
 if(t===2){const a=R(6,20),b=R(3,a-1);return num("Chu vi",`Hình chữ nhật có chiều dài ${a} cm, chiều rộng ${b} cm.\nChu vi hình chữ nhật là bao nhiêu cm?`,(a+b)*2,[a,b,2],"Chu vi = (dài + rộng) × 2.")}
 if(t===3){const a=R(3,15);return num("Chu vi",`Hình vuông có chu vi ${4*a} cm. Cạnh hình vuông dài bao nhiêu cm?`,a,[1,2,4],"Cạnh = chu vi : 4.")}
 const a=R(6,20),b=R(3,a-1);return num("Chu vi",`Hình chữ nhật có chu vi ${(a+b)*2} cm, chiều dài ${a} cm.\nChiều rộng là bao nhiêu cm?`,b,[1,2,a],"Nửa chu vi = dài + rộng. Chiều rộng = nửa chu vi − chiều dài.")}},
{k:"Diện tích",f(){const a=R(2,12);if(Math.random()<.5){const b=R(2,12);return num("Diện tích",`Hình chữ nhật có chiều dài ${a} cm, chiều rộng ${b} cm.\nDiện tích hình chữ nhật là bao nhiêu cm²?`,a*b,[a,b,2],"Diện tích = dài × rộng.",x=>x+" cm²")}return num("Diện tích",`Hình vuông có cạnh ${a} cm.\nDiện tích hình vuông là bao nhiêu cm²?`,a*a,[a,2,4],"Diện tích hình vuông = cạnh × cạnh.",x=>x+" cm²")}},
{k:"Tiền Việt Nam",f(){const t=R(1,2);if(t===1){const a=R(2,20)*1000,b=R(2,20)*1000,pay=(Math.floor((a+b)/10000)+1)*10000+(Math.random()<.4?10000:0);const f=x=>N(x)+" đồng";return mk("Tiền Việt Nam",`Mai mua một quyển vở giá ${f(a)} và một cây bút giá ${f(b)}.\nMai đưa cô bán hàng ${f(pay)}. Cô phải thối lại cho Mai bao nhiêu?`,f(pay-a-b),near(pay-a-b,[1000,2000,5000],f),"Tính tổng tiền hàng trước, rồi lấy tiền đưa trừ đi tổng tiền hàng.")}
 const a=pick([1,2,5]),b=pick([1,2,5]);return num("Tiền Việt Nam",`Mai có 1 tờ ${a*1000} đồng và 2 tờ ${b*1000} đồng.\nMai có tất cả bao nhiêu đồng?`,a*1000+2*b*1000,[1000,2000,5000],"Cộng giá trị các tờ tiền lại.",x=>N(x)+" đồng")}},
{k:"Đơn vị đo",f(){const it=pick([["1 km = ? m",1000],["1 kg = ? g",1000],["1 m = ? mm",1000],["1 l = ? ml",1000],["1 giờ = ? phút",60],["1 phút = ? giây",60],["1 m = ? cm",100],["1 cm = ? mm",10],["2 km = ? m",2000],["3 kg = ? g",3000]]);return num("Đơn vị đo",it[0],it[1],[it[1]/10||1,it[1]*10,it[1]/2],"Nhớ các đổi đơn vị: 1 km = 1000 m, 1 kg = 1000 g, 1 giờ = 60 phút.")}},
{k:"Chữ số La Mã",f(){const rm=["","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"];const n=R(1,12);if(Math.random()<.5)return mk("Chữ số La Mã",`Số ${n} viết bằng chữ số La Mã là:`,rm[n],shuf([1,2,3,4,5,6,7,8,9,10,11,12].filter(x=>x!==n)).slice(0,3).map(x=>rm[x]),"I = 1, V = 5, X = 10. IV = 4, IX = 9.");
 return mk("Chữ số La Mã",`Chữ số La Mã ${rm[n]} đọc là số mấy?`,n,shuf([1,2,3,4,5,6,7,8,9,10,11,12].filter(x=>x!==n)).slice(0,3),"I = 1, V = 5, X = 10. IV = 4, IX = 9.")}},
{k:"So sánh số lớn",f(l){const mx=l===1?999:l===2?9999:99999;let a=R(100,mx),b=R(100,mx);if(Math.random()<.4){b=a+R(1,9)*(Math.random()<.5?1:-1);}if(b<0)b=a+1;return cmpItem("So sánh số lớn",a,b)}}];

// ===================== TIẾNG VIỆT =====================
// chính tả lớp 1: [từ, âm đầu, phần còn lại, nhóm lựa chọn, emoji]
const SP1=[["kẹo","k","ẹo",["c","k","qu"],"🍬"],["kéo","k","éo",["c","k","qu"],"✂️"],["kem","k","em",["c","k","qu"],"🍦"],
 ["cá","c","á",["c","k","qu"],"🐟"],["cam","c","am",["c","k","qu"],"🍊"],["cây","c","ây",["c","k","qu"],"🌳"],["cua","c","ua",["c","k","qu"],"🦀"],["cốc","c","ốc",["c","k","qu"],"🥛"],["cửa","c","ửa",["c","k","qu"],"🚪"],
 ["quả","qu","ả",["c","k","qu"],"🍎"],["quà","qu","à",["c","k","qu"],"🎁"],["quần","qu","ần",["c","k","qu"],"👖"],
 ["ghế","gh","ế",["g","gh"],"🪑"],["ghép","gh","ép",["g","gh"],"🧩"],["ghi","gh","i",["g","gh"],"📝"],
 ["gà","g","à",["g","gh"],"🐔"],["gạo","g","ạo",["g","gh"],"🍚"],["gấu","g","ấu",["g","gh"],"🐻"],["gió","g","ió",["g","gh"],"💨"],
 ["nghe","ngh","e",["ng","ngh"],"👂"],["nghé","ngh","é",["ng","ngh"],"🐃"],["nghỉ","ngh","ỉ",["ng","ngh"],"🛌"],
 ["ngô","ng","ô",["ng","ngh"],"🌽"],["ngựa","ng","ựa",["ng","ngh"],"🐴"],["ngủ","ng","ủ",["ng","ngh"],"😴"],["ngan","ng","an",["ng","ngh"],"🦆"]];
const RULE1={"k":"k chỉ đứng trước e, ê, i (kẹo, kéo, kem).","c":"c đứng trước a, o, ô, ơ, u, ư, â, ă (cá, cam, cây).","qu":"qu đi với vần bắt đầu bằng u/o (quả, quà).","gh":"gh chỉ đứng trước e, ê, i (ghế, ghép, ghi).","g":"g đứng trước a, o, ô, ơ, u, ư, â, ă (gà, gạo).","ngh":"ngh chỉ đứng trước e, ê, i (nghe, nghé, nghỉ).","ng":"ng đứng trước a, o, ô, ơ, u, ư, â, ă (ngô, ngủ, ngan)."};
// chính tả lớp 2–3
const SP2=[["sách","s","ách",["s","x"],"📚"],["sao","s","ao",["s","x"],"⭐"],["sông","s","ông",["s","x"],"🏞️"],["sóc","s","óc",["s","x"],"🐿️"],["sư tử","s","ư tử",["s","x"],"🦁"],
 ["xe","x","e",["s","x"],"🚗"],["xô","x","ô",["s","x"],"🪣"],["xoài","x","oài",["s","x"],"🥭"],["xương","x","ương",["s","x"],"🦴"],
 ["trâu","tr","âu",["ch","tr"],"🐃"],["trứng","tr","ứng",["ch","tr"],"🥚"],["trăng","tr","ăng",["ch","tr"],"🌙"],["trống","tr","ống",["ch","tr"],"🥁"],["tranh","tr","anh",["ch","tr"],"🖼️"],
 ["chuối","ch","uối",["ch","tr"],"🍌"],["chó","ch","ó",["ch","tr"],"🐕"],["chim","ch","im",["ch","tr"],"🐦"],["chổi","ch","ổi",["ch","tr"],"🧹"],
 ["rùa","r","ùa",["r","d","gi"],"🐢"],["rổ","r","ổ",["r","d","gi"],"🧺"],["rau","r","au",["r","d","gi"],"🥬"],["răng","r","ăng",["r","d","gi"],"🦷"],
 ["dê","d","ê",["r","d","gi"],"🐐"],["dưa hấu","d","ưa hấu",["r","d","gi"],"🍉"],["dù","d","ù",["r","d","gi"],"☂️"],
 ["giày","gi","ày",["r","d","gi"],"👟"],["giường","gi","ường",["r","d","gi"],"🛏️"],["giấy","gi","ấy",["r","d","gi"],"📄"],
 ["lá","l","á",["l","n"],"🍃"],["lúa","l","úa",["l","n"],"🌾"],["lợn","l","ợn",["l","n"],"🐖"],["lửa","l","ửa",["l","n"],"🔥"],["lê","l","ê",["l","n"],"🍐"],
 ["nến","n","ến",["l","n"],"🕯️"],["nước","n","ước",["l","n"],"💧"],["nồi","n","ồi",["l","n"],"🥘"]];
const WORDS={
 vat:["bàn","ghế","sách","cô giáo","con mèo","cây","hoa","bút","mẹ","trường","bạn Lan","chiếc cặp"],
 dong:["chạy","đọc","viết","nhảy","hát","ăn","ngủ","bơi","vẽ","tưới"],
 dacdiem:["đỏ","cao","đẹp","ngoan","nhanh","xanh","to","thơm","chăm chỉ","hiền"]};
const OPP=[["to","nhỏ",1],["dài","ngắn",1],["cao","thấp",1],["nóng","lạnh",1],["nặng","nhẹ",1],["sáng","tối",1],["ngày","đêm",1],["vui","buồn",1],["nhanh","chậm",1],["mới","cũ",1],["đúng","sai",1],["mở","đóng",1],["lên","xuống",1],["trên","dưới",1],["trong","ngoài",1],["béo","gầy",2],["sạch","bẩn",2],["khỏe","yếu",2],["gần","xa",2],["hiền","dữ",3],["giàu","nghèo",3],["chăm chỉ","lười biếng",3],["thật thà","gian dối",3],["rộng","hẹp",3],["sâu","nông",3],["đắt","rẻ",3],["thẳng","cong",3]];
const SYN=[["chăm chỉ","siêng năng"],["đẹp","xinh"],["nhanh","mau"],["mẹ","má"],["bố","ba"],["heo","lợn"],["học sinh","học trò"],["to","lớn"]];
const AL=[["Bố","đọc báo"],["Bạn Lan","tưới hoa"],["Con mèo","bắt chuột"],["Cô giáo","giảng bài"],["Các bạn","chơi nhảy dây"],["Mẹ","nấu cơm"],["Ông","tưới cây"]];
const AT=[["Hoa hồng","rất thơm"],["Bầu trời","xanh thẳm"],["Bạn Nam","rất chăm chỉ"],["Con voi","to lớn"],["Chú thỏ","nhanh nhẹn"],["Cô giáo","rất hiền"]];
const PUNC=[["Hôm nay trời nắng đẹp","."],["Bạn tên là gì","?"],["Ôi, bông hoa đẹp quá","!"],["Em học bài","."],["Bạn ăn cơm chưa","?"],["Mùa xuân đã về","."],["Chà, món canh này ngon quá","!"],["Cậu đang làm gì đấy","?"],["Trời ơi, lạnh quá","!"]];
const CMP=[["Trăng tròn như cái đĩa.","trăng – cái đĩa"],["Bàn tay mẹ mềm như bông.","bàn tay mẹ – bông"],["Đôi mắt em bé tròn như hạt nhãn.","đôi mắt em bé – hạt nhãn"],["Tiếng suối chảy róc rách như tiếng đàn.","tiếng suối – tiếng đàn"],["Mặt trời đỏ như quả cầu lửa.","mặt trời – quả cầu lửa"]];
const PERS=[["Chị gió đưa những chiếc lá xuống đất.","Chị gió đưa lá"],["Cô mặt trời mỉm cười chào buổi sáng.",""],["Bác ếch ngồi bên bờ ao đọc sách.",""]];
const NOPERS=["Mặt trời mọc ở đằng đông.","Con mèo nằm trên mái nhà.","Hôm nay trời nắng đẹp.","Bé đang chơi ở sân trường.","Mẹ đi chợ mua rau."];
const PLACE=[["Bé chơi","ở sân trường"],["Chim làm tổ","trên cành cây"],["Cá bơi lội","dưới ao"],["Em học bài","ở trong lớp"],["Bố làm việc","ở nhà máy"]];
const MISSPELL=[["nghỉ ngơi","nghĩ ngơi"],["giúp đỡ","dúp đỡ"],["trường học","chường học"],["xinh đẹp","sinh đẹp"],["kể chuyện","cể chuyện"],["ghi chép","gi chép"],["nghe nhạc","nge nhạc"],["quê hương","cuê hương"]];
const FILL1=[["Con ___ kêu “meo meo”.","mèo",["chó","gà","vịt"]],["Con ___ kêu “gâu gâu”.","chó",["mèo","gà","vịt"]],["Con ___ kêu “cạp cạp”.","vịt",["mèo","chó","trâu"]],["Mặt trời mọc ở phương ___.","đông",["tây","nam","bắc"]]];
const SYL=[["con mèo",2],["mẹ",1],["bông hoa hồng",3],["quả cam ngọt",3],["xe đạp",2],["cây",1],["trường tiểu học",3],["con voi to",3],["bạn học sinh",3],["cô giáo",2]];
const C1=[["quả",["cam","chuối","xoài","bưởi","na"]],["con vật",["mèo","chó","gà","vịt","trâu","voi"]],["đồ dùng học tập",["bút","sách","cặp","thước","vở"]]];

const TV1=[
{k:"Chính tả",f(l){const it=pick(SP1);const[w,on,rest,opts,em]=it;return mk("Chính tả",`Điền vào chỗ trống:\n${em}  _${rest}`,on,opts.filter(x=>x!==on),RULE1[on])}},
{k:"Đếm tiếng",f(){const it=pick(SYL);return mk("Đếm tiếng",`Từ “${it[0]}” có mấy tiếng?`,it[1]+" tiếng",near(it[1],[1,2],x=>x+" tiếng").filter(x=>x!=="0 tiếng"),"Mỗi tiếng đọc một lần, tách bằng khoảng trắng.")}},
{k:"Từ ngữ",f(){const[nm,list]=pick(C1);const rest=C1.filter(c=>c[0]!==nm).flatMap(c=>c[1]);return mk("Từ ngữ",`Từ nào là tên của một ${nm==="quả"?"loại quả":nm==="con vật"?"con vật":"đồ dùng học tập"}?`,pick(list),shuf(rest).slice(0,3),"")}},
{k:"Điền từ",f(){const it=pick(FILL1);return mk("Điền từ",it[0],it[1],it[2],"")}},
{k:"Từ trái nghĩa",f(){const ps=OPP.filter(p=>p[2]===1),p=pick(ps),sw=Math.random()<.5;const a=sw?p[1]:p[0],b=sw?p[0]:p[1];return mk("Từ trái nghĩa",`Từ trái nghĩa với “${b}” là:`,a,shuf(ps.filter(x=>x!==p).flatMap(x=>x.slice(0,2))).filter(x=>x!==a&&x!==b).slice(0,3),"Trái nghĩa là nghĩa ngược nhau.")}}];

const TV2=[
{k:"Chính tả",f(){const it=pick(SP2);const[w,on,rest,opts,em]=it;return mk("Chính tả",`Điền vào chỗ trống:\n${em}  _${rest}`,on,opts.filter(x=>x!==on),`Nhớ cách viết của từ “${w}”. Nếu chưa chắc, hãy nghĩ tới từ mình hay gặp.`)}},
{k:"Từ chỉ sự vật, hoạt động, đặc điểm",f(){const ks=["vat","dong","dacdiem"],nm={vat:"sự vật",dong:"hoạt động",dacdiem:"đặc điểm"};const k=pick(ks);const w=ks.filter(x=>x!==k).flatMap(x=>WORDS[x]);return mk("Từ chỉ sự vật, hoạt động, đặc điểm",`Từ nào chỉ ${nm[k]}?`,pick(WORDS[k]),shuf(w).slice(0,3),k==="vat"?"Từ chỉ sự vật là tên người, con vật, đồ vật, cây cối.":k==="dong"?"Từ chỉ hoạt động trả lời câu hỏi “làm gì?”.":"Từ chỉ đặc điểm cho biết màu sắc, hình dáng, tính tình...")}},
{k:"Câu Ai làm gì?",f(){const it=pick(AL),o=AL.filter(x=>x!==it);const sub=Math.random()<.5;const s=`${it[0]} ${it[1]}.`;
 if(sub)return mk("Câu Ai làm gì?",`Trong câu “${s}”\nbộ phận trả lời câu hỏi “Ai?” (hoặc “Con gì?”) là:`,it[0],[it[1],pick(o)[0],pick(o)[1]],"Bộ phận chỉ người, con vật đang hành động.");
 return mk("Câu Ai làm gì?",`Trong câu “${s}”\nbộ phận trả lời câu hỏi “làm gì?” là:`,it[1],[it[0],pick(o)[1],pick(o)[0]],"Bộ phận chỉ hành động của người hay vật.")}},
{k:"Câu Ai thế nào?",f(){const it=pick(AT),o=AT.filter(x=>x!==it);return mk("Câu Ai thế nào?",`Trong câu “${it[0]} ${it[1]}.”\nbộ phận trả lời câu hỏi “thế nào?” là:`,it[1],[it[0],pick(o)[1],pick(o)[0]],"Bộ phận nói về đặc điểm, tính chất của người hay vật.")}},
{k:"Dấu câu",f(){const it=pick(PUNC);return mk("Dấu câu",`Chọn dấu câu thích hợp để điền vào cuối câu:\n${it[0]} ___`,it[1],[".","?","!",","].filter(x=>x!==it[1]),"Câu hỏi dùng dấu chấm hỏi; câu cảm dùng dấu chấm than; câu kể dùng dấu chấm.")}},
{k:"Từ trái nghĩa",f(){const ps=OPP.filter(p=>p[2]<=2),p=pick(ps),sw=Math.random()<.5;const a=sw?p[1]:p[0],b=sw?p[0]:p[1];return mk("Từ trái nghĩa",`Từ trái nghĩa với “${b}” là:`,a,shuf(ps.filter(x=>x!==p).flatMap(x=>x.slice(0,2))).filter(x=>x!==a&&x!==b).slice(0,3),"Trái nghĩa là nghĩa ngược nhau.")}},
{k:"Từ đồng nghĩa",f(){const p=pick(SYN),sw=Math.random()<.5;const a=sw?p[1]:p[0],b=sw?p[0]:p[1];return mk("Từ đồng nghĩa",`Từ nào có nghĩa giống “${b}”?`,a,shuf(SYN.filter(x=>x!==p).flatMap(x=>x)).filter(x=>x!==a&&x!==b).slice(0,3),"Đồng nghĩa là nghĩa giống nhau hoặc gần giống nhau.")}}];

const TV3=[
{k:"So sánh",f(){const it=pick(CMP);const wr=CMP.filter(x=>x!==it).map(x=>x[1]);return mk("So sánh",`Trong câu “${it[0]}”\nhai sự vật nào được so sánh với nhau?`,it[1],shuf(wr).slice(0,3),"Tìm từ “như”: hai sự vật nằm hai bên từ “như”.")}},
{k:"Nhân hóa",f(){const yes=pick(PERS)[0],no=shuf(NOPERS).slice(0,3);return mk("Nhân hóa",`Câu nào dùng biện pháp nhân hóa\n(gọi hoặc tả sự vật như người)?`,yes,no,"Nhân hóa là gọi con vật, đồ vật bằng từ ngữ chỉ người (chị, bác, cô...) hoặc cho chúng hành động như người.")}},
{k:"Câu hỏi “Ở đâu?”",f(){const it=pick(PLACE),o=PLACE.filter(x=>x!==it);return mk("Câu hỏi “Ở đâu?”",`Câu “${it[0]} ${it[1]}.”\nBộ phận nào trả lời cho câu hỏi “Ở đâu?”`,it[1],[it[0],pick(o)[1],pick(o)[0]].filter(x=>x!==it[1]),"Từ “ở”, “trên”, “dưới” thường mở đầu bộ phận chỉ nơi chốn.")}},
{k:"Chính tả",f(){if(Math.random()<.5){const it=pick(SP2);return mk("Chính tả",`Điền vào chỗ trống:\n${it[4]}  _${it[2]}`,it[1],it[3].filter(x=>x!==it[1]),`Nhớ cách viết của từ “${it[0]}”.`)}
 const it=pick(MISSPELL);return mk("Chính tả",`Từ nào viết đúng chính tả?`,it[0],shuf(MISSPELL.filter(x=>x!==it).map(x=>x[1])).slice(0,3),"Đọc thật chậm từng tiếng và nhớ quy tắc k/c, g/gh, ng/ngh.")}},
{k:"Từ trái nghĩa",f(){const p=pick(OPP.filter(p=>p[2]>=2)),sw=Math.random()<.5;const a=sw?p[1]:p[0],b=sw?p[0]:p[1];const pool=OPP.filter(x=>x!==p).flatMap(x=>x.slice(0,2)).filter(x=>x!==a&&x!==b);return mk("Từ trái nghĩa",`Từ trái nghĩa với “${b}” là:`,a,shuf(pool).slice(0,3),"Trái nghĩa là nghĩa ngược nhau.")}},
{k:"Dấu câu",f(){const it=pick(PUNC);return mk("Dấu câu",`Chọn dấu câu thích hợp để điền vào cuối câu:\n${it[0]} ___`,it[1],[".","?","!",","].filter(x=>x!==it[1]),"Câu hỏi dùng dấu chấm hỏi; câu cảm dùng dấu chấm than; câu kể dùng dấu chấm.")}},
{k:"Câu Ai làm gì?",f(){const it=pick(AL),o=AL.filter(x=>x!==it);return mk("Câu Ai làm gì?",`Câu nào là câu kể “Ai làm gì?”`,`${it[0]} ${it[1]}.`,AT.slice().sort(()=>Math.random()-.5).slice(0,3).map(x=>x[0]+" "+x[1]+"."),"Câu “Ai làm gì?” nói về hành động; câu “Ai thế nào?” nói về đặc điểm.")}}];

// ===================== CÂU TƯ DUY (Toán + Tiếng Việt) =====================
const EM_GROUPS=[["🐶","🐱","🐰","🐯","🐼"],["🚗","🚲","✈️","🚌","🚂"],["🍎","🍌","🍇","🍊","🍓"],["⚽","🏀","🎾","🏐"]];
const oddEmoji=()=>{const gi=shuf([0,1,2,3]),A=shuf(EM_GROUPS[gi[0]]).slice(0,3),B=pick(EM_GROUPS[gi[1]]);return mk("Tư duy",`Hình nào khác loại với các hình còn lại?\n${shuf([...A,B]).join("  ")}`,B,A,"Tìm hình không cùng nhóm với ba hình kia.")};
const rank3=(sup,asc)=>{const n=shuf(NAMES).slice(0,3);const [a,b,c]=n;const w=asc?["cao","thấp"]:["nặng","nhẹ"];
 const q=`${a} ${w[0]} hơn ${b}. ${b} ${w[0]} hơn ${c}.\nAi ${sup==="max"?w[0]+" nhất":w[1]+" nhất"}?`;return mk("Tư duy",q,sup==="max"?a:c,[a,b,c],"Xếp thứ tự ba bạn từ "+w[0]+" đến "+w[1]+".")};
const THINK1={k:"Tư duy",f(l){const t=R(1,8);
 if(t===1){const C=shuf(["🔴","🔵","🟡","🟢"]),A=C[0],B=C[1];const ab=Math.random()<.5;const unit=ab?[A,B]:[A,A,B];const seq=[];for(let i=0;i<(ab?5:6);i++)seq.push(unit[i%unit.length]);const ans=unit[seq.length%unit.length];
  return mk("Tư duy",`Hình tiếp theo là gì?\n${seq.join(" ")}  ?`,ans,C.filter(x=>x!==ans).slice(0,3),"Tìm nhóm hình lặp đi lặp lại.")}
 if(t===2||t===3)return oddEmoji();
 if(t===4)return rank3(Math.random()<.5?"max":"min",true);
 if(t===5){const n=R(2,l===3?6:5),per=pick([[2,"gà"],[4,"mèo"],[4,"chó"]]);return num("Tư duy",`Mỗi con ${per[1]} có ${per[0]} chân.\n${n} con ${per[1]} có bao nhiêu chân?`,n*per[0],[2,per[0],1],`Lấy ${per[0]} × ${n}, hoặc cộng ${n} lần số ${per[0]}.`)}
 if(t===6){const k=R(1,l===1?5:9);return num("Tư duy",`Hai số giống nhau cộng lại bằng ${2*k}.\nSố đó là bao nhiêu?`,k,[1,2,k],`Chia đôi ${2*k}.`)}
 if(t===7){const a=R(2,l===1?8:18);const nx=Math.random()<.5;return num("Tư duy",nx?`Số liền sau của ${a} là số nào?`:`Số liền trước của ${a} là số nào?`,nx?a+1:a-1,[1,2],nx?"Số liền sau lớn hơn 1 đơn vị.":"Số liền trước bé hơn 1 đơn vị.")}
 const a=R(2,l===1?8:18);return num("Tư duy",`Số nào lớn hơn ${a} và bé hơn ${a+2}?`,a+1,[1,2,3],"Đó là số nằm ở giữa.")}};
const DAYS7=["thứ Hai","thứ Ba","thứ Tư","thứ Năm","thứ Sáu","thứ Bảy","Chủ nhật"];
const permStrs=(digs,k)=>{const out=new Set(),tryP=()=>shuf(digs).join("");for(let i=0;i<40&&out.size<k;i++)out.add(tryP());return[...out]};
const THINK2={k:"Tư duy",f(l){const t=R(1,8);
 if(t===1){const a=R(1,3),b=R(1,3),s=R(1,9);const seq=[s];for(let i=0;i<4;i++)seq.push(seq[i]+(i%2?b:a));const nx=seq[4]+(4%2?b:a);return num("Tư duy",`Điền số tiếp theo:\n${seq.join(", ")}, ?`,nx,[1,2,3],"Hai bước tăng lần lượt xen kẽ nhau. Tìm quy luật của hai bước đầu.")}
 if(t===2){const x=R(3,9),y=R(1,x-1);return num("Tư duy",`🍎 + 🍎 = ${2*x}\n🍎 + 🍌 = ${x+y}\n🍌 = ?`,y,[1,2,x],`Tìm 🍎 trước: ${2*x} chia 2. Rồi lấy ${x+y} − 🍎.`)}
 if(t===3){const i=R(0,6),d=R(2,6),j=(i+d)%7;return mk("Tư duy",`Hôm nay là ${DAYS7[i]}.\nSau ${d} ngày nữa là ngày nào?`,DAYS7[j],shuf(DAYS7.filter((_,x)=>x!==j)).slice(0,3),"Đếm tiếp từng ngày, hết Chủ nhật thì quay lại thứ Hai.")}
 if(t===4){const ds=shuf([1,2,3,4,5,6,7,8,9]).slice(0,3),big=Math.random()<.5;const sorted=[...ds].sort((a,b)=>big?b-a:a-b).join("");return mk("Tư duy",`Dùng ba chữ số ${ds.join(", ")} (mỗi chữ số dùng một lần)\nlập số có ba chữ số ${big?"lớn":"bé"} nhất.`,sorted,permStrs(ds,6).filter(x=>x!==sorted).slice(0,3),big?"Chữ số lớn nhất đứng đầu.":"Chữ số bé nhất đứng đầu.")}
 if(t===5){const n=shuf(NAMES).slice(0,3);return mk("Tư duy",`${n[0]} cao hơn ${n[1]}. ${n[1]} cao hơn ${n[2]}.\nAi cao thứ hai?`,n[1],[n[0],n[2],"Không biết"],"Xếp ba bạn từ cao đến thấp.")}
 if(t===6){const e=R(5,49)*2,od=shuf([1,3,5,7,9].flatMap(a=>[a+10*R(0,8)])).slice(0,3);return mk("Tư duy","Số nào là số chẵn?",e,od,"Số chẵn có chữ số hàng đơn vị là 0, 2, 4, 6 hoặc 8.")}
 if(t===7){const w=R(1,3),k=R(2,4);return num("Tư duy",`Quả táo nặng ${w} kg.\nQuả dưa nặng bằng ${k} quả táo.\nQuả dưa nặng mấy kg?`,w*k,[1,w,k],`Lấy ${w} × ${k}.`)}
 return oddEmoji()}};
const THINK3={k:"Tư duy",f(l){const t=R(1,10);
 if(t===1){const d=R(20,32),c=R(5,10),y=R(2,6);return num("Tư duy",`Mẹ hơn con ${d} tuổi. Năm nay con ${c} tuổi.\n${y} năm nữa mẹ bao nhiêu tuổi?`,c+d+y,[1,y,d],"Tuổi mẹ năm nay = tuổi con + hiệu số tuổi; rồi cộng thêm số năm.")}
 if(t===2){const m=R(5,40);return num("Tư duy",`Tổng của ba số tự nhiên liên tiếp là ${3*m}.\nSố lớn nhất trong ba số là số nào?`,m+1,[1,2,3],"Số ở giữa = tổng chia 3.")}
 if(t===3){const n=R(3,6);return num("Tư duy",`${n} bạn bắt tay nhau, hai bạn bất kì bắt tay đúng một lần.\nCó tất cả bao nhiêu cái bắt tay?`,n*(n-1)/2,[1,2,n],"Mỗi bạn bắt tay những bạn còn lại; mỗi cái bắt tay được tính hai lần nên chia 2.")}
 if(t===4){const d=pick([2,3,4,5]),k=R(3,9);return num("Tư duy",`Đường dài ${d*k} m. Trồng cây cách đều nhau ${d} m một cây,\ntrồng cả hai đầu đường. Cần bao nhiêu cây?`,k+1,[1,2],"Số cây nhiều hơn số khoảng cách đúng 1.")}
 if(t===5){let seq,nx;if(Math.random()<.5){const a=R(1,4),r=pick([2,3]);seq=[a,a*r,a*r*r,a*r*r*r];nx=a*r*r*r*r}else{const a=R(1,4),b=R(2,5);seq=[a,b,a+b,a+2*b,2*a+3*b];nx=3*a+5*b}return num("Tư duy",`Điền số tiếp theo:\n${seq.join(", ")}, ?`,nx,[1,2,3,10],"Tìm quy luật: nhân lên cùng một số, hoặc cộng hai số đứng trước.")}
 if(t===6){const x=R(3,9),y=R(2,8);return num("Tư duy",`🍎 + 🍎 + 🍌 = ${2*x+y}\n🍎 + 🍌 + 🍌 = ${x+2*y}\n🍎 + 🍌 = ?`,x+y,[1,2,3],"Cộng hai dòng lại rồi chia cho 3.")}
 if(t===7){const ds=shuf([0,1,2,3,4,5,6,7,8,9]).slice(0,4);const big=Math.random()<.5;let a;if(big)a=[...ds].sort((p,q)=>q-p).join("");else{const nz=[...ds].filter(x=>x>0).sort((p,q)=>p-q),f=nz[0];const rest=[...ds];rest.splice(rest.indexOf(f),1);a=f+rest.sort((p,q)=>p-q).join("")}
  const ws=[];for(let i=0;i<60&&ws.length<3;i++){const s=shuf(ds).join("");if(s!==a&&s[0]!=="0"&&!ws.includes(s))ws.push(s)}return mk("Tư duy",`Dùng bốn chữ số ${ds.join(", ")} (mỗi chữ số dùng một lần)\nlập số có bốn chữ số ${big?"lớn":"bé"} nhất.`,a,ws,big?"Xếp chữ số từ lớn đến bé.":"Số đầu không được là 0: chọn chữ số khác 0 bé nhất đứng đầu.")}
 if(t===8){const n=shuf(NAMES).slice(0,4);return mk("Tư duy",`${n[0]} nhiều tuổi hơn ${n[1]}. ${n[1]} nhiều tuổi hơn ${n[2]}.\n${n[2]} nhiều tuổi hơn ${n[3]}. Ai ít tuổi nhất?`,n[3],[n[0],n[1],n[2]],"Xếp bốn bạn từ nhiều tuổi đến ít tuổi.")}
 if(t===9)return mk("Tư duy","Hình vuông 3 × 3 ô (9 ô vuông nhỏ).\nCó tất cả bao nhiêu hình vuông (mọi kích thước)?","14",["9","13","16"],"9 hình 1×1, 4 hình 2×2, 1 hình 3×3.");
 return rank3(Math.random()<.5?"max":"min",false)}};
// ---- Tiếng Việt: tư duy ----
const GRP=[["con vật",["mèo","chó","gà","vịt","trâu","voi"]],["loại quả",["táo","chuối","xoài","bưởi","na"]],["đồ dùng học tập",["bút","sách","cặp","thước","vở"]],["người thân",["bố","mẹ","ông","bà","anh","chị"]],["màu sắc",["đỏ","vàng","xanh","tím","nâu"]],["bộ phận cơ thể",["tay","chân","mắt","tai","mũi"]]];
const GRP2=[["từ chỉ hoạt động",["chạy","nhảy","hát","đọc","viết","bơi"]],["từ chỉ đặc điểm",["đẹp","cao","thấp","vui","hiền","chăm chỉ"]],["từ chỉ sự vật",["bàn","ghế","hoa","sách","mèo","trường"]]];
const oddWord=pools=>{const gi=shuf(pools.map((_,i)=>i)),A=shuf(pools[gi[0]][1]).slice(0,3),B=pick(pools[gi[1]][1]);return mk("Tư duy","Từ nào khác loại với ba từ còn lại?\n"+shuf([...A,B]).join("  –  "),B,A,`Ba từ kia đều là ${pools[gi[0]][0]}.`)};
const RIDDLE=[["Con gì gáy “ò ó o” báo sáng?","con gà trống",["con vịt","con chó","con mèo"]],["Cái gì dùng để viết chữ trên giấy?","cái bút",["cái chổi","cái bát","đôi dép"]],["Quả gì vỏ vàng, cong cong, ăn ngọt?","quả chuối",["quả dưa hấu","quả táo","quả bưởi"]],["Mặt trời mọc vào buổi nào?","buổi sáng",["buổi tối","buổi đêm","buổi chiều"]],["Con gì có vòi dài, tai to?","con voi",["con hổ","con thỏ","con cá"]],["Mùa nào trời nóng nhất?","mùa hè",["mùa đông","mùa xuân","mùa thu"]]];
const SENT=[["Bé","tưới","cây","ở","vườn"],["Mẹ","nấu","cơm","trong","bếp"],["Bố","đọc","báo","buổi","sáng"],["Cô giáo","giảng","bài","ở","lớp"],["Chim","làm","tổ","trên","cành","cây"],["Các bạn","chơi","nhảy dây","ở","sân trường"]];
const sentQ=()=>{const w=pick(SENT),ok=w.join(" ")+".";const ws=new Set();for(let i=0;i<60&&ws.size<3;i++){const s=shuf(w).join(" ")+".";if(s!==ok)ws.add(s)}
 return mk("Tư duy","Câu nào được sắp xếp đúng?\n( từ: "+shuf(w).join(" | ")+" )",ok,[...ws],"Đọc to từng câu: câu đúng nghe tự nhiên và có nghĩa.")};
const IDIOM=[["Có công mài sắt, có ngày nên kim","Kiên trì làm việc thì sẽ thành công"],["Uống nước nhớ nguồn","Phải biết ơn người đã giúp mình"],["Lá lành đùm lá rách","Người có điều kiện giúp đỡ người khó khăn"],["Đi một ngày đàng, học một sàng khôn","Đi nhiều nơi thì học hỏi được nhiều điều"],["Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao","Đoàn kết lại thì làm được việc lớn"]];
const TTV1={k:"Tư duy",f(){return Math.random()<.5?oddWord(GRP):(()=>{const it=pick(RIDDLE);return mk("Tư duy","Câu đố vui:\n"+it[0],it[1],it[2],"Đọc kĩ câu đố rồi đoán.")})()}};
const TTV2={k:"Tư duy",f(){const t=R(1,3);if(t===1)return oddWord(GRP);if(t===2)return oddWord(GRP2);return sentQ()}};
const TTV3={k:"Tư duy",f(){const t=R(1,4);if(t===1)return oddWord(GRP2);if(t===2)return sentQ();if(t===3){const it=pick(IDIOM);return mk("Tư duy",`Câu “${it[0]}” khuyên chúng ta điều gì?`,it[1],IDIOM.filter(x=>x!==it).map(x=>x[1]).filter(x=>x!==it[1]),"Nghĩ về ý nghĩa của câu tục ngữ, thành ngữ.")}return oddWord(GRP)}};
T1.push(THINK1);T2.push(THINK2);T3.push(THINK3);TV1.push(TTV1);TV2.push(TTV2);TV3.push(TTV3);

const BANK={1:{toan:T1,tv:TV1},2:{toan:T2,tv:TV2},3:{toan:T3,tv:TV3}};
// chống trùng: nhớ 80 câu gần nhất (lưu cả khi tắt game), xoay vòng dạng bài, đổi vị trí đáp án đúng
const REC_KEY="linhthu-recent";let recent=[];try{recent=JSON.parse(localStorage.getItem(REC_KEY)||"[]")||[]}catch(e){recent=[]}
const lastKinds=[];let lastAns=-1;
function make(grade,subj,o){o=o||{};
 const sj=subj==="mix"?(Math.random()<.5?"toan":"tv"):subj;const list=BANK[grade][sj];let it=null;
 const pool=gd=>list.filter(d=>!lastKinds.slice(-3).includes(sj+":"+d.k)).flatMap(d=>d.k==="Tư duy"?[d,d]:[d]);
 for(let t=0;t<40&&!it;t++){const P=pool();const gdef=pick(P.length?P:list);const l=Math.max(o.minLvl||1,o.lvl?o.lvl(sj+":"+gdef.k):1);let x;try{x=gdef.f(Math.min(3,l))}catch(e){continue}
  if(!x||!x.w||x.w.length<1||recent.includes(x.q))continue;x.subj=sj;x.lvl=Math.min(3,l);x.key=sj+":"+gdef.k;it=x}
 if(!it){const gdef=pick(list);it=gdef.f(1);it.subj=sj;it.lvl=1;it.key=sj+":"+gdef.k}
 lastKinds.push(it.key);if(lastKinds.length>6)lastKinds.shift();
 recent.push(it.q);if(recent.length>80)recent.splice(0,recent.length-80);try{localStorage.setItem(REC_KEY,JSON.stringify(recent))}catch(e){}
 let opts;for(let k=0;k<5;k++){opts=shuf([it.a,...it.w]);if(opts.indexOf(it.a)!==lastAns)break}
 it.opts=opts;it.ans=opts.indexOf(it.a);lastAns=it.ans;return it}
return{make,BANK,N};
})();
if(typeof module!=="undefined")module.exports=LS;
