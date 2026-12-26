// Bài học Tiếng Anh lớp 3, soạn theo chủ đề 20 unit sách Tiếng Anh 3 Global Success (chương trình GDPT 2018).
// Tải TRƯỚC js/lessons.js. Mỗi dạng bài có f(l) trả về {kind,q,a,w,h}: câu hỏi, đáp án, các đáp án sai, gợi ý.
// Thêm từ mới: thêm một dòng vào TU. Thêm câu hỏi đáp: thêm một dòng vào HOI_DAP hoặc DIEN.
const TA3=(()=>{
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[R(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const an=w=>(/^[aeiou]/.test(w)?"an ":"a ")+w;
const mk=(kind,q,a,w,h)=>({kind,q,a:String(a),w:[...new Set(w.map(String))].filter(x=>x!==String(a)).slice(0,3),h:h||""});

const UNIT=["","Hello","Our names","Our friends","Our bodies","My hobbies","Our school","Classroom instructions","My school things","Colours","Break time activities",
 "My family","Jobs","My house","My bedroom","At the dining table","My pets","Our toys","Playing and doing","Outdoor activities","At the zoo"];

// ===================== TỪ VỰNG =====================
// [unit, nhóm, tiếng Anh, tiếng Việt, hình (nếu có hình rõ nghĩa)]. Đáp án sai luôn lấy trong cùng nhóm.
const TU=[
[1,"chao","hello","xin chào"],[1,"chao","goodbye","tạm biệt"],[1,"chao","thank you","cảm ơn"],
[2,"so","one","một","1️⃣"],[2,"so","two","hai","2️⃣"],[2,"so","three","ba","3️⃣"],[2,"so","four","bốn","4️⃣"],[2,"so","five","năm","5️⃣"],[2,"so","six","sáu","6️⃣"],[2,"so","seven","bảy","7️⃣"],[2,"so","eight","tám","8️⃣"],[2,"so","nine","chín","9️⃣"],[2,"so","ten","mười","🔟"],
[3,"nguoi","friend","bạn bè"],[3,"nguoi","teacher","giáo viên"],[3,"nguoi","pupil","học sinh"],
[4,"cothe","eye","mắt","👁️"],[4,"cothe","ear","tai","👂"],[4,"cothe","nose","mũi","👃"],[4,"cothe","mouth","miệng","👄"],[4,"cothe","hand","bàn tay","✋"],[4,"cothe","hair","tóc"],[4,"cothe","face","khuôn mặt"],
[5,"sothich","swimming","bơi","🏊"],[5,"sothich","dancing","nhảy múa","💃"],[5,"sothich","singing","hát","🎤"],[5,"sothich","drawing","vẽ","🖍️"],[5,"sothich","running","chạy bộ","🏃"],[5,"sothich","cooking","nấu ăn","🍳"],
[6,"truong","school","trường học","🏫"],[6,"truong","classroom","lớp học"],[6,"truong","library","thư viện"],[6,"truong","playground","sân chơi"],[6,"truong","art room","phòng mĩ thuật"],[6,"truong","music room","phòng âm nhạc"],[6,"truong","computer room","phòng máy tính"],[6,"truong","gym","phòng thể dục"],
[7,"lenh","stand up","đứng lên"],[7,"lenh","sit down","ngồi xuống"],[7,"lenh","open your book","mở sách ra"],[7,"lenh","close your book","gấp sách lại"],[7,"lenh","come in","đi vào"],[7,"lenh","go out","đi ra ngoài"],
[8,"dodung","book","quyển sách","📖"],[8,"dodung","pen","bút mực","🖊️"],[8,"dodung","pencil","bút chì","✏️"],[8,"dodung","ruler","thước kẻ","📏"],[8,"dodung","eraser","cục tẩy"],[8,"dodung","notebook","quyển vở","📓"],[8,"dodung","school bag","cặp sách","🎒"],[8,"dodung","pencil case","hộp bút"],
[9,"mau","red","màu đỏ","🟥"],[9,"mau","blue","màu xanh dương","🟦"],[9,"mau","green","màu xanh lá","🟩"],[9,"mau","yellow","màu vàng","🟨"],[9,"mau","orange","màu cam","🟧"],[9,"mau","brown","màu nâu","🟫"],[9,"mau","black","màu đen","⬛"],[9,"mau","white","màu trắng","⬜"],
[10,"rachoi","football","bóng đá","⚽"],[10,"rachoi","basketball","bóng rổ","🏀"],[10,"rachoi","volleyball","bóng chuyền","🏐"],[10,"rachoi","badminton","cầu lông","🏸"],[10,"rachoi","table tennis","bóng bàn","🏓"],[10,"rachoi","chess","cờ vua","♟️"],
[11,"giadinh","father","bố"],[11,"giadinh","mother","mẹ"],[11,"giadinh","brother","anh trai, em trai"],[11,"giadinh","sister","chị gái, em gái"],[11,"giadinh","grandfather","ông","👴"],[11,"giadinh","grandmother","bà","👵"],
[12,"nghe","teacher","giáo viên"],[12,"nghe","doctor","bác sĩ"],[12,"nghe","nurse","y tá"],[12,"nghe","farmer","nông dân"],[12,"nghe","cook","đầu bếp"],[12,"nghe","driver","tài xế"],[12,"nghe","singer","ca sĩ"],[12,"nghe","worker","công nhân"],
[13,"nha","living room","phòng khách"],[13,"nha","bedroom","phòng ngủ"],[13,"nha","kitchen","nhà bếp"],[13,"nha","bathroom","phòng tắm"],[13,"nha","garden","khu vườn"],
[14,"phongngu","bed","cái giường","🛏️"],[14,"phongngu","door","cửa ra vào","🚪"],[14,"phongngu","window","cửa sổ","🪟"],[14,"phongngu","chair","cái ghế","🪑"],[14,"phongngu","desk","bàn học"],[14,"phongngu","lamp","cái đèn"],
[14,"tinh","big","to"],[14,"tinh","small","nhỏ"],[14,"tinh","new","mới"],[14,"tinh","old","cũ"],
[15,"anuong","rice","cơm","🍚"],[15,"anuong","bread","bánh mì","🍞"],[15,"anuong","egg","quả trứng","🥚"],[15,"anuong","fish","cá","🐟"],[15,"anuong","meat","thịt","🥩"],[15,"anuong","chicken","thịt gà","🍗"],[15,"anuong","milk","sữa","🥛"],[15,"anuong","juice","nước ép","🧃"],[15,"anuong","water","nước"],[15,"anuong","bean","hạt đậu"],
[16,"thucung","dog","con chó","🐶"],[16,"thucung","cat","con mèo","🐱"],[16,"thucung","bird","con chim","🐦"],[16,"thucung","rabbit","con thỏ","🐰"],[16,"thucung","goldfish","cá vàng"],
[17,"dochoi","car","ô tô","🚗"],[17,"dochoi","bus","xe buýt","🚌"],[17,"dochoi","truck","xe tải","🚚"],[17,"dochoi","train","tàu hỏa","🚂"],[17,"dochoi","ship","tàu thủy","🚢"],[17,"dochoi","plane","máy bay","✈️"],[17,"dochoi","kite","con diều","🪁"],[17,"dochoi","teddy bear","gấu bông","🧸"],[17,"dochoi","doll","búp bê"],
[18,"danglam","reading","đọc sách"],[18,"danglam","writing","viết"],[18,"danglam","singing","hát"],[18,"danglam","watching TV","xem ti vi"],[18,"danglam","listening to music","nghe nhạc"],[18,"danglam","drawing a picture","vẽ tranh"],
[19,"ngoaitroi","running","chạy"],[19,"ngoaitroi","walking","đi bộ"],[19,"ngoaitroi","cycling","đạp xe"],[19,"ngoaitroi","skating","trượt pa-tanh"],[19,"ngoaitroi","skipping","nhảy dây"],[19,"ngoaitroi","flying a kite","thả diều"],[19,"ngoaitroi","playing badminton","chơi cầu lông"],
[20,"sothu","tiger","con hổ","🐯"],[20,"sothu","elephant","con voi","🐘"],[20,"sothu","monkey","con khỉ","🐵"],[20,"sothu","horse","con ngựa","🐴"],[20,"sothu","peacock","con công","🦚"],[20,"sothu","parrot","con vẹt","🦜"]
].map(([u,g,en,vi,em])=>({u,g,en,vi,em}));
// mức 1 học kì 1 (unit 1–10), từ mức 2 trở lên đủ 20 unit
const vung=l=>l===1?TU.filter(t=>t.u<=10):TU;
// hai từ quá gần nghĩa thì không làm đáp án sai của nhau
const GAN=["book|notebook","notebook|book","chicken|meat","meat|chicken"],XAU=["shit","cock"];
const khac=(t,k)=>shuf(TU.filter(x=>x.g===t.g&&x.en!==t.en&&!GAN.includes(t.en+"|"+x.en))).map(x=>x[k]);
const nho=t=>`Unit ${t.u} (${UNIT[t.u]}). Hãy nhớ lại các từ của bài này.`;

// Từ khác loại: chỉ ghép các nhóm không có từ nào dùng chung được.
const LOAI={so:"số đếm",cothe:"bộ phận cơ thể",dodung:"đồ dùng học tập",mau:"màu sắc",giadinh:"người trong gia đình",nghe:"nghề nghiệp",anuong:"đồ ăn, thức uống",sothu:"con vật"};

// fish, chicken cũng là con vật; orange cũng là quả cam
const TRANH=["anuong|sothu","anuong|mau"];

const TUVUNG=[
{k:"Nhìn hình chọn từ",f(l){const t=pick(vung(l).filter(x=>x.em));return mk("Nhìn hình chọn từ",`${t.em}\nTừ tiếng Anh nào đúng với hình?`,t.en,khac(t,"en"),nho(t))}},
{k:"Nghĩa của từ",f(l){const t=pick(vung(l));return mk("Nghĩa của từ",`“${t.en}” nghĩa là gì?`,t.vi,khac(t,"vi"),nho(t))}},
{k:"Chọn từ tiếng Anh",f(l){const t=pick(vung(l));return mk("Chọn từ tiếng Anh",`“${t.vi}” tiếng Anh là gì?`,t.en,khac(t,"en"),nho(t))}},
{k:"Chữ cái còn thiếu",f(l){const t=pick(vung(l).filter(x=>/^[a-z]{3,}$/.test(x.en)));
 // mức 1 thiếu chữ đầu, mức cao hơn thiếu chữ bất kì; XAU: từ không hay lỡ ghép ra khi thay chữ
 const i=l===1?0:R(0,t.en.length-1),c=t.en[i],nguyen="aeiou".includes(c);
 const them=shuf([...(nguyen?"aeiou":"bcdfghklmnprstvw")].filter(x=>x!==c&&!XAU.includes(t.en.slice(0,i)+x+t.en.slice(i+1))));
 return mk("Chữ cái còn thiếu",`${t.em?t.em+"  ":""}${t.vi}\nĐiền chữ cái còn thiếu:  ${t.en.slice(0,i)}_${t.en.slice(i+1)}`,c,them,`Từ này có ${t.en.length} chữ cái. ${nho(t)}`)}},
{k:"Từ khác loại",f(){let g1,g2;do{[g1,g2]=shuf(Object.keys(LOAI))}while(TRANH.includes([g1,g2].sort().join("|")));const ba=shuf(TU.filter(t=>t.g===g1)).slice(0,3),le=pick(TU.filter(t=>t.g===g2));
 return mk("Từ khác loại","Từ nào khác loại với các từ còn lại?\n"+shuf([le,...ba]).map(t=>t.en).join(" / "),le.en,ba.map(t=>t.en),`Ba từ kia đều là ${LOAI[g1]}.`)}},
{k:"Đếm bằng tiếng Anh",f(l){const so=TU.filter(t=>t.g==="so"),n=R(2,l===1?5:10),e=pick([["🐱","cats"],["🐶","dogs"],["🐦","birds"],["🚗","cars"],["📖","books"],["🥚","eggs"]]);
 return mk("Đếm bằng tiếng Anh",`${(e[0]+" ").repeat(n).trim()}\nHow many ${e[1]}?`,so[n-1].en,shuf(so.filter((_,i)=>i!==n-1&&Math.abs(i-n+1)<=3)).map(x=>x.en),`“How many ${e[1]}?” là hỏi có bao nhiêu. Đếm từng hình: one, two, three...`)}}];
// ===================== MẪU CÂU =====================
// [unit, câu hỏi, câu trả lời đúng, các câu trả lời không hợp, nghĩa để gợi ý]
const HOI_DAP=[
[1,"How are you?","Fine, thank you.",["I'm eight years old.","It's a pen.","My name's Lan."],"Bạn có khỏe không?"],
[1,"Goodbye, Nam.","Bye, Lan.",["Yes, it is.","It's red.","I'm nine years old."],"Tạm biệt Nam."],
[2,"What's your name?","My name's Mai.",["I'm eight years old.","It's a book.","Fine, thank you."],"Tên bạn là gì?"],
[2,"How old are you?","I'm eight years old.",["My name's Mai.","I'm fine, thank you.","It's blue."],"Bạn bao nhiêu tuổi?"],
[3,"Is this Tony?","No, it isn't. It's Ben.",["He's eight years old.","I'm fine, thank you.","It's a ruler."],"Đây có phải Tony không?"],
[3,"Who's this?","It's Mr Long.",["It's a pencil.","It's green.","I'm fine, thank you."],"Đây là ai?"],
[4,"What's this? 👃","It's a nose.",["It's a hand.","It's Ben.","Yes, it is."],"Đây là cái gì?"],
[4,"What's this? ✋","It's a hand.",["It's a nose.","It's Mary.","No, it isn't."],"Đây là cái gì?"],
[5,"What's your hobby?","It's swimming.",["It's a school bag.","It's Minh.","I'm eight."],"Sở thích của bạn là gì?"],
[5,"What's your hobby?","I like drawing.",["I have a ruler.","I'm fine, thank you.","It's yellow."],"Sở thích của bạn là gì?"],
[6,"Is this our library?","Yes, it is.",["Yes, I do.","It's red.","I'm nine."],"Đây có phải thư viện của chúng mình không?"],
[6,"Let's go to the music room.","OK, let's go.",["It's a pen.","I'm eight years old.","She's a nurse."],"Chúng mình đến phòng âm nhạc đi."],
[7,"May I come in?","Yes, you can.",["Yes, it is.","It's a door.","I'm fine, thank you."],"Em xin phép vào lớp ạ?"],
[7,"May I go out?","No, you can't.",["No, it isn't.","It's Linh.","They're blue."],"Em xin phép ra ngoài ạ?"],
[8,"Do you have a pen?","Yes, I do.",["Yes, it is.","It's black.","I'm Nam."],"Bạn có bút mực không?"],
[8,"Do you have an eraser?","No, I don't.",["No, it isn't.","It's swimming.","He's a cook."],"Bạn có cục tẩy không?"],
[9,"What colour is it?","It's green.",["They're green.","It's a book.","I'm seven."],"Nó màu gì? (một vật)"],
[9,"What colour are they?","They're brown.",["It's brown.","They're pens.","I'm Lucy."],"Chúng màu gì? (nhiều vật)"],
[10,"What do you do at break time?","I play football.",["I'm eight years old.","It's a football.","He's a driver."],"Bạn làm gì vào giờ ra chơi?"],
[10,"What do you do at break time?","I play chess with my friends.",["It's my classroom.","They're red.","She's my mother."],"Bạn làm gì vào giờ ra chơi?"],
[11,"Who's this?","It's my brother.",["It's my pen.","It's in the kitchen.","He's ten years old."],"Đây là ai?"],
[11,"How old is your sister?","She's six years old.",["He's six years old.","I'm six years old.","She's a teacher."],"Chị/em gái bạn bao nhiêu tuổi?"],
[12,"What's his job?","He's a driver.",["She's a driver.","He's my father.","He's ten years old."],"Anh ấy/chú ấy làm nghề gì?"],
[12,"Is she a nurse?","Yes, she is.",["Yes, he is.","Yes, I do.","She's six years old."],"Cô ấy có phải y tá không?"],
[13,"Where's the table?","It's in the kitchen.",["It's brown.","They're in the kitchen.","It's a table."],"Cái bàn ở đâu?"],
[13,"Where are the chairs?","They're in the living room.",["It's in the living room.","They're blue.","There are four chairs."],"Những cái ghế ở đâu?"],
[14,"Is the bed big?","Yes, it is.",["Yes, I do.","No, they aren't.","It's in the bedroom."],"Cái giường có to không?"],
[15,"Would you like some milk?","Yes, please.",["Yes, it is.","No, it isn't.","I'm fine, thank you."],"Bạn có muốn uống sữa không?"],
[15,"Would you like some fish?","No, thanks.",["No, it isn't.","No, they aren't.","It's a fish."],"Bạn có muốn ăn cá không?"],
[15,"What would you like to drink?","I'd like some juice, please.",["I'd like some bread, please.","I have a dog.","Yes, please."],"Bạn muốn uống gì?"],
[15,"What would you like to eat?","I'd like some rice, please.",["I'd like some milk, please.","I can see a tiger.","No, thanks."],"Bạn muốn ăn gì?"],
[16,"Do you have any cats?","No, I don't.",["No, it isn't.","No, she isn't.","It's a cat."],"Bạn có nuôi mèo không?"],
[16,"How many rabbits do you have?","I have two rabbits.",["I'm two years old.","They're rabbits.","Yes, I do."],"Bạn có bao nhiêu con thỏ?"],
[18,"What are you doing?","I'm reading.",["I'm eight years old.","I like reading books.","He's reading."],"Bạn đang làm gì?"],
[19,"What's he doing?","He's cycling.",["She's cycling.","He's a driver.","I'm cycling."],"Bạn ấy (nam) đang làm gì?"],
[19,"What's she doing?","She's skipping.",["He's skipping.","She's my sister.","I'm skipping."],"Bạn ấy (nữ) đang làm gì?"],
[20,"What can you see?","I can see a tiger.",["I have a tiger.","It's climbing.","Yes, I can."],"Bạn nhìn thấy gì?"],
[20,"What's the monkey doing?","It's climbing.",["It's a monkey.","I'm climbing.","It's brown."],"Con khỉ đang làm gì?"]
];
// [unit, câu có chỗ trống, đáp án, đáp án sai, gợi ý]
const DIEN=[
[1,"Hello. ___ Ben.","I'm",["It","You","Is"],"Tự giới thiệu: I'm + tên."],
[2,"What's ___ name? – My name's Linh.","your",["you","I","is"],"“Tên của bạn” là your name."],
[2,"How ___ are you? – I'm nine years old.","old",["name","fine","is"],"Câu trả lời nói về tuổi."],
[3,"This is ___ friend, Mary.","my",["I","me","you"],"“Bạn của tôi” là my friend."],
[4,"___ your mouth!","Open",["Pen","Colour","Face"],"Câu này nghĩa là “Hãy mở miệng ra!”."],
[5,"What's your hobby? – I like ___.","singing",["a pen","ruler","eight"],"Sau “I like” ở đây là tên một hoạt động."],
[6,"Let's ___ to the library.","go",["going","goes","is"],"Sau “Let's” dùng động từ không thêm gì."],
[7,"___ down, please.","Sit",["Stand","Open","Close"],"Câu này mời bạn ngồi xuống."],
[7,"___ up, please.","Stand",["Sit","Open","Close"],"Câu này mời bạn đứng lên."],
[8,"I ___ a ruler.","have",["has","am","is"],"Với “I” dùng have."],
[8,"___ you have a notebook?","Do",["Is","Are","Does"],"Hỏi “Bạn có ... không?” bắt đầu bằng Do."],
[8,"I have ___ eraser.","an",["a","two","are"],"“eraser” bắt đầu bằng nguyên âm e."],
[9,"What colour ___ it? – It's red.","is",["are","am","do"],"Với “it” dùng is."],
[9,"What colour ___ they? – They're blue.","are",["is","am","do"],"Với “they” dùng are."],
[10,"I ___ badminton at break time.","play",["plays","playing","am"],"Với “I” dùng play."],
[11,"This is my mother. ___ is a teacher.","She",["He","It","They"],"Mẹ là nữ nên dùng She."],
[11,"This is my brother. ___ is ten years old.","He",["She","It","They"],"Anh/em trai là nam nên dùng He."],
[12,"My father is ___ farmer.","a",["an","two","are"],"“farmer” bắt đầu bằng phụ âm f."],
[12,"She sings songs. She's a ___.","singer",["driver","farmer","nurse"],"sing nghĩa là hát."],
[13,"The bed is ___ the bedroom.","in",["at","is","and"],"“Ở trong phòng ngủ” là in the bedroom."],
[14,"There ___ a desk in the room.","is",["are","am","have"],"Một vật thì dùng There is."],
[14,"There ___ two windows in the room.","are",["is","am","has"],"Hai vật trở lên thì dùng There are."],
[15,"Would you ___ some rice?","like",["have to","is","likes"],"Mời ai đó: Would you like ...?"],
[16,"How ___ dogs do you have?","many",["old","much","are"],"Hỏi số lượng con vật đếm được: How many."],
[16,"I have three ___.","cats",["cat","a cat","any cat"],"Từ hai con trở lên thì thêm s."],
[17,"He ___ a car.","has",["have","are","am"],"Với He dùng has."],
[17,"She ___ two dolls.","has",["have","are","am"],"Với She dùng has."],
[17,"They ___ some kites.","have",["has","is","am"],"Với They dùng have."],
[18,"I'm ___ to music.","listening",["listen","listens","watching"],"Đang làm: I'm + động từ thêm -ing."],
[18,"I'm ___ TV.","watching",["watch","watches","listening"],"Đang làm: I'm + động từ thêm -ing."],
[19,"He's ___ a kite.","flying",["fly","flies","cycling"],"Đang làm: He's + động từ thêm -ing."],
[20,"I can ___ an elephant.","see",["sees","seeing","saw"],"Sau “can” dùng động từ không thêm gì."]
];
// câu để sắp xếp: mỗi câu phải có ít nhất một từ trong CUOI. Đáp án sai luôn kết thúc bằng từ đó nên chắc chắn sai.
const CUOI=["a","the","my","our","some","two","in","at"];
const XEP=[[2,"My name is Nam."],[3,"This is my teacher."],[5,"My hobby is singing."],[6,"This is our classroom."],[8,"I have a pencil."],[10,"I play football at break time."],[11,"He is my father."],[12,"She is a doctor."],[13,"The lamp is in the living room."],
 [14,"There are two chairs in the bedroom."],[15,"I'd like some bread."],[16,"I have two goldfish."],[17,"They have a train."],[18,"I'm drawing a picture."],[19,"She's flying a kite."],[20,"I can see a peacock."]];
const muc=(a,l)=>l===1?a.filter(x=>x[0]<=10):a;
const MAUCAU=[
{k:"Chọn câu trả lời",f(l){const[u,q,a,w,vi]=pick(muc(HOI_DAP,l));return mk("Chọn câu trả lời",`${q}\nChọn câu trả lời đúng.`,a,shuf(w),`Câu này nghĩa là: “${vi}”`)}},
{k:"Điền vào câu",f(l){const[u,q,a,w,h]=pick(muc(DIEN,l));return mk("Điền vào câu",`Chọn từ đúng cho chỗ trống:\n${q}`,a,shuf(w),h)}},
{k:"Sắp xếp câu",f(l){const s=pick(muc(XEP,l))[1],ts=s.replace(/[.,]/g,"").split(" ").map(x=>/^(I|I'm|I'd|Nam|TV)$/.test(x)?x:x.toLowerCase());
 const goc=ts.join(" "),sai=new Set();for(let i=0;i<400&&sai.size<3;i++){const x=shuf(ts);if(CUOI.includes(x[x.length-1]))sai.add(x.join(" "))}
 let de=goc;while(de===goc)de=shuf(ts).join(" ");
 const viet=x=>cap(x)+".";return mk("Sắp xếp câu",`Sắp xếp thành câu đúng:\n${de.split(" ").join(" / ")}`,viet(goc),[...sai].map(viet),"Câu kể thường bắt đầu bằng người hoặc vật, rồi đến từ chỉ hoạt động.")}},
{k:"Nhìn hình đọc câu",f(l){const t=pick(vung(l).filter(x=>x.em&&["dodung","mau","rachoi","thucung","dochoi","sothu"].includes(x.g)));
 const cau={dodung:x=>`This is ${an(x)}.`,mau:x=>`It's ${x}.`,rachoi:x=>`I play ${x}.`,thucung:x=>`I have ${an(x)}.`,dochoi:x=>`He has ${an(x)}.`,sothu:x=>`I can see ${an(x)}.`}[t.g];
 return mk("Nhìn hình đọc câu",`${t.em}\nCâu nào đúng với hình?`,cau(t.en),khac(t,"en").map(cau),nho(t))}}];
return{tuvung:TUVUNG,maucau:MAUCAU,TU,HOI_DAP,DIEN,XEP,UNIT};
})();
if(typeof module!=="undefined")module.exports=TA3;
