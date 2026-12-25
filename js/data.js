// Dữ liệu game: hệ, độ hiếm, trứng, linh thú (5 bậc tiến hóa)
const MAXST=5; // số bậc tiến hóa tối đa
const EL={
 da:{n:"Đá",c:"#c9a06a",ico:"⛰️"},
 kim:{n:"Kim",c:"#ffcf3f",ico:"⚙️"},
 pl:{n:"Pha lê",c:"#5be3ff",ico:"💎"},
 lua:{n:"Lửa",c:"#ff7a3a",ico:"🔥"},
 hk:{n:"Hư không",c:"#b07bff",ico:"🔮"}};
const RAR={
 C:{n:"Thường",c:"#b9c2d6",base:.25},
 R:{n:"Hiếm",c:"#5aa4ff",base:.5},
 E:{n:"Sử thi",c:"#c76bff",base:1},
 L:{n:"Thần thoại",c:"#ffb43a",base:2},
 M:{n:"Huyền thoại",c:"#ff6ad5",base:4}};
const RARKEYS=["C","R","E","L","M"];
// trứng: giá, số lần chạm để ấp, tỉ lệ ra thú [C,R,E,L]
const EGGS=[
 {n:"Trứng Thường",cost:60,need:20,odds:[70,25,4.5,.5,0]},
 {n:"Trứng Bạc",cost:600,need:32,odds:[40,42,15,3,0]},
 {n:"Trứng Vàng",cost:6000,need:46,odds:[15,40,33,11.5,.5]},
 {n:"Trứng Cầu Vồng",cost:60000,need:60,odds:[0,30,44,24,2]}];
const PITY=10; // sau 10 trứng không ra Hiếm trở lên thì quả tiếp theo chắc chắn Hiếm

// pal: m=màu thân, l=sáng, d=tối, o=viền, b=bụng, in=trong tai/má
const SPECIES=[
 {id:"soi",n:["Sỏi Sỏi","Cuội Lớn","Thạch Vương"],el:"da",r:"C",
  pal:{m:"#b8a58a",l:"#dccfb4",d:"#8a7758",o:"#5a4a33",b:"#ece0c8",in:"#ffb6c6"},look:{bw:1,bh:.9,ears:"none",tail:"none",speckle:1},
  desc:"Một hòn sỏi biết đi, thích tắm nắng trên đỉnh núi."},
 {id:"gau",n:["Gấu Đất","Gấu Núi","Gấu Thần Sơn"],el:"da",r:"R",
  pal:{m:"#c99362",l:"#e8b98a",d:"#9a6a3e",o:"#5e3d22",b:"#f1d9b8",in:"#ffb6c6"},look:{bw:1.02,bh:.95,ears:"bear",tail:"none"},
  desc:"Gấu con khỏe mạnh, ôm cả tảng đá mà không thấy nặng."},
 {id:"rua",n:["Rùa Đá","Rùa Cổ","Quy Thần"],el:"da",r:"E",
  pal:{m:"#8fcf7a",l:"#bff0a8",d:"#5a9c4a",o:"#2f5f2a",b:"#e6f7c8",in:"#ffb6c6"},look:{bw:.9,bh:.78,ears:"none",tail:"none"},
  desc:"Mai rùa làm bằng đá quý, sống đã ngàn năm."},
 {id:"meo",n:["Mèo Vàng","Mèo Phú","Miêu Hoàng Kim"],el:"kim",r:"R",
  pal:{m:"#ffd966",l:"#fff0a8",d:"#e0a92a",o:"#9a6a10",b:"#fff6d6",in:"#ffb6c6"},look:{bw:1,bh:.88,ears:"cat",tail:"fluffy"},
  desc:"Trên trán có đồng xu may mắn. Đi đến đâu xu rơi đến đó."},
 {id:"chuot",n:["Chuột Xu","Chuột Tiền","Chuột Phát Tài"],el:"kim",r:"C",
  pal:{m:"#f0d9a0",l:"#fff0cc",d:"#c9a860",o:"#8a6a30",b:"#fff8e6",in:"#ffb6c6"},look:{bw:1.05,bh:.9,ears:"round",tail:"none"},
  desc:"Má phồng đầy xu vàng, lúc nào cũng cười tít mắt."},
 {id:"ga",n:["Gà Vàng","Gà Hoàng","Phượng Kim"],el:"kim",r:"L",
  pal:{m:"#ffe45e",l:"#fff6a0",d:"#f0b820",o:"#a8720a",b:"#fffbd0",in:"#ffb6c6"},look:{bw:.96,bh:.95,ears:"none",tail:"none"},
  desc:"Chú gà con mang lông của phượng hoàng, cánh lấp lánh ánh vàng."},
 {id:"tho",n:["Thỏ Pha Lê","Thỏ Lấp Lánh","Thỏ Thiên Tinh"],el:"pl",r:"C",
  pal:{m:"#c8e8ff",l:"#eaf6ff",d:"#8cbfe8",o:"#4a78a8",b:"#ffffff",in:"#ffc2e0"},look:{bw:.92,bh:1,ears:"bunny",tail:"none"},
  desc:"Đôi tai dài trong như thủy tinh, nghe được tiếng quặng thì thầm."},
 {id:"cao",n:["Cáo Tuyết","Cáo Băng Ngọc","Cửu Vĩ Pha Lê"],el:"pl",r:"E",
  pal:{m:"#dff3ff",l:"#ffffff",d:"#9cc8e8",o:"#4f7fa8",b:"#ffffff",in:"#8fd8ff"},look:{bw:.98,bh:.85,ears:"fox",tail:"fox"},
  desc:"Chiếc đuôi xù đính đầy tinh thể, lung linh như sao."},
 {id:"sua",n:["Sứa Ngọc","Sứa Sao","Sứa Hoàng Hậu"],el:"pl",r:"R",
  pal:{m:"#ffc2e8",l:"#ffe6f6",d:"#d88ac8",o:"#a05a98",b:"#fff0fa",in:"#ff9ad0"},look:{bw:1,bh:.82,ears:"none",tail:"none",kind:"jelly"},
  desc:"Sứa bay lơ lửng trong hang, phát sáng khi vui."},
 {id:"rong",n:["Rồng Con","Rồng Lửa","Hỏa Long"],el:"lua",r:"L",
  pal:{m:"#ff7a5a",l:"#ffb08a",d:"#d04a3a",o:"#7a2418",b:"#ffe2b0",in:"#ffb6c6"},look:{bw:.98,bh:.9,ears:"none",tail:"dragon"},
  desc:"Rồng nhỏ hay hắt xì ra tia lửa, nhưng rất tốt bụng."},
 {id:"soc",n:["Sóc Lửa","Sóc Than Hồng","Sóc Hỏa Tinh"],el:"lua",r:"C",
  pal:{m:"#ffa45a",l:"#ffd0a0",d:"#d4742a",o:"#7a4012",b:"#ffeacc",in:"#ffb6c6"},look:{bw:.95,bh:.9,ears:"round",tail:"squirrel"},
  desc:"Chiếc đuôi bùng cháy ấm áp, sưởi ấm cả hang tối."},
 {id:"chim",n:["Chim Lửa","Phượng Con","Phượng Hoàng"],el:"lua",r:"R",
  pal:{m:"#ff8f5a",l:"#ffc090",d:"#e0583a",o:"#8a2a18",b:"#ffe6b8",in:"#ffb6c6"},look:{bw:1,bh:.95,ears:"none",tail:"none"},
  desc:"Mỗi lần vỗ cánh là tung ra những tia lửa lấp lánh."},
 {id:"ma",n:["Ma Nhỏ","Ma Sao","Ma Tinh Tú"],el:"hk",r:"C",
  pal:{m:"#efe6ff",l:"#ffffff",d:"#c0aaf0",o:"#7a60b8",b:"#ffffff",in:"#ffb6e0"},look:{bw:.95,bh:.95,ears:"none",tail:"none",kind:"ghost"},
  desc:"Chú ma tí hon, không dọa ai bao giờ, chỉ thích chơi trốn tìm."},
 {id:"cu",n:["Cú Con","Cú Đêm","Cú Thiên Hà"],el:"hk",r:"R",
  pal:{m:"#9a7ae0",l:"#c4aaff",d:"#6a4ab8",o:"#3a2878",b:"#e8dcff",in:"#ffb6c6"},look:{bw:1,bh:.98,ears:"tuft",tail:"none"},
  desc:"Đôi mắt tròn to thấy được cả những vì sao ban ngày."},
 {id:"ngua",n:["Ngựa Sao","Kỳ Lân","Thiên Kỳ Lân"],el:"hk",r:"L",
  pal:{m:"#f4eaff",l:"#ffffff",d:"#c8b0f0",o:"#7a58b8",b:"#ffffff",in:"#ffb6e0"},look:{bw:.95,bh:.92,ears:"cat",tail:"mane"},
  desc:"Chiếc sừng hình ngôi sao chiếu sáng cả vùng mỏ tối."}];
SPECIES.forEach((s,i)=>{s.i=i});
const SP=id=>SPECIES.find(s=>s.id===id);

// khu mỏ: mul = hệ số xu, cost = giá mở khoá, minLvl = độ khó tối thiểu của câu đố chắn đường
const ZONES=[
 {n:"Hang Tinh Thể",mul:1,cost:0,minLvl:1,ob:{n:"Cổng đá",ico:"🪨",c:"#8d8aa8"},bg:["#2d2160","#1b1240","#110a28"],gr:["#5a4290","#3a2a6c","#1d1340"],line:"#7a62b8",far:"#20154a",mote:"#d8c8ff",bgc:["#8fe8ff","#ffb0e8","#ffe066","#b8a0ff"],ores:null},
 {n:"Rừng Ngọc Lục Bảo",mul:2.5,cost:1500,minLvl:1,ob:{n:"Dây leo",ico:"🌿",c:"#4caf6a"},bg:["#0f3a3a","#0b2a2e","#071a1e"],gr:["#3a8a6a","#24604c","#103028"],line:"#6fd6a0",far:"#0e3a38",mote:"#b8ffd8",bgc:["#8affc0","#c8ff9a","#5be3ff","#ffe066"],ores:[{c:"#7a9a8a",cr:["#8affc0","#c8ff9a"]},{c:"#6a8a7a",cr:["#5be3c0","#b8ff8a"]}]},
 {n:"Núi Băng Giá",mul:6,cost:25000,minLvl:2,ob:{n:"Tường băng",ico:"🧊",c:"#8fd8ff"},bg:["#1d3a68","#12264a","#0a1630"],gr:["#6a9ad0","#4a74a8","#233a68"],line:"#bfe4ff",far:"#17335c",mote:"#e0f4ff",bgc:["#bfe4ff","#9ad0ff","#ffffff","#d0a8ff"],ores:[{c:"#9ab4d0",cr:["#bfe8ff","#ffffff"]},{c:"#8aa4c8",cr:["#9ad0ff","#d0e8ff"]}]},
 {n:"Hồ Dung Nham",mul:15,cost:300000,minLvl:2,ob:{n:"Dòng nham thạch",ico:"🌋",c:"#ff6a3a"},bg:["#4a1414","#2e0c10","#1a0608"],gr:["#8a3a2a","#5a2018","#2a0e0c"],line:"#ff9a4a",far:"#3a1010",mote:"#ffc88a",bgc:["#ff9a4a","#ffcf3f","#ff6a6a","#ffe066"],ores:[{c:"#8a5a4a",cr:["#ff9a7a","#ffcf8a"]},{c:"#7a4a3a",cr:["#ffb347","#ff7a5a"]}]},
 {n:"Thiên Hà Hư Không",mul:40,cost:4000000,minLvl:3,ob:{n:"Cổng hư không",ico:"🔮",c:"#9a6aff"},bg:["#1a0f4a","#0e0830","#060318"],gr:["#4a3a9a","#2a2070","#120c38"],line:"#b08aff",far:"#150c3e",mote:"#ffffff",bgc:["#b08aff","#ff8ad0","#8ad0ff","#ffffff"],ores:[{c:"#6a5a9a",cr:["#d0a8ff","#ff9ae0"]},{c:"#5a4a8a",cr:["#8ad0ff","#ffe58a"]}]}];

// ---- Bậc 4 và 5 của 15 loài gốc: tên ----
const NAME45={soi:["Thạch Tướng","Sơn Hà Thạch Thần"],gau:["Gấu Chiến Sơn","Gấu Chúa Cửu Sơn"],rua:["Quy Vương Ngọc","Huyền Quy Thiên Địa"],
 meo:["Thần Tài Miêu","Kim Miêu Thiên Tử"],chuot:["Chuột Triệu Phú","Thử Vương Vạn Bảo"],ga:["Kim Phượng Vương","Thái Dương Phượng"],
 tho:["Thỏ Nguyệt Tinh","Nguyệt Thố Tiên Tử"],cao:["Cửu Vĩ Băng Hà","Thiên Hồ Tuyết Quang"],sua:["Sứa Dải Ngân Hà","Hải Hậu Tinh Vân"],
 rong:["Viêm Long","Chúa Tể Hỏa Long"],soc:["Sóc Núi Lửa","Hỏa Sơn Thần Sóc"],chim:["Phượng Hoàng Lửa","Bất Tử Hỏa Phượng"],
 ma:["Ma Tinh Vân","Dạ Quang Linh Tôn"],cu:["Cú Tinh Tú","Thần Cú Vũ Trụ"],ngua:["Kỳ Lân Tinh Hà","Thái Cực Kỳ Lân"]};
SPECIES.forEach(s=>{if(NAME45[s.id])s.n=s.n.concat(NAME45[s.id])});

// ---- Linh thú mới (hiếm): đang dùng hình tạm bằng canvas, sẽ thay bằng hình thật trong assets/pets/ (xem js/art.js) ----
const NEWSP=[
 {id:"cauvong",n:["Điểu Sắc","Điểu Vân","Điểu Hà","Cửu Sắc Điểu","Thần Điểu Cầu Vồng"],el:"pl",r:"M",
  pal:{m:"#ffd0ec",l:"#fff0fa",d:"#b8a0f0",o:"#7a58b8",b:"#ffffff",in:"#9ae0ff"},look:{bw:.96,bh:.96,ears:"none",tail:"none"},
  desc:"Chim thần của cầu vồng. Mỗi sải cánh để lại một dải màu lấp lánh."},
 {id:"longngoc",n:["Long Ngọc Con","Ngọc Long","Thanh Long Ngọc","Long Vương Ngọc","Thiên Long Ngọc Hoàng"],el:"hk",r:"M",
  pal:{m:"#7ae8d0",l:"#c8fff0",d:"#38a890",o:"#1a5a50",b:"#e8fff8",in:"#b8f0ff"},look:{bw:.97,bh:.92,ears:"none",tail:"dragon"},
  desc:"Rồng nhỏ làm từ ngọc bích. Tiếng gầm của nó nghe như tiếng chuông gió."},
 {id:"baoho",n:["Hổ Bạc Con","Bạch Hổ","Hổ Nguyệt","Nguyệt Hổ Vương","Thần Hổ Ánh Trăng"],el:"kim",r:"L",
  pal:{m:"#f4f0e8",l:"#ffffff",d:"#c8c0b0",o:"#6a6050",b:"#ffffff",in:"#ffb6c6"},look:{bw:1.02,bh:.9,ears:"cat",tail:"fluffy"},
  desc:"Hổ trắng có sọc ánh bạc, đi dưới trăng không để lại tiếng động."},
 {id:"hoalan",n:["Lân Than","Hỏa Lân","Viêm Lân","Hỏa Lân Vương","Thần Lân Dung Nham"],el:"lua",r:"L",
  pal:{m:"#ff9a6a",l:"#ffd0a0",d:"#d0502a",o:"#7a2a14",b:"#ffe6c0",in:"#ffb6c6"},look:{bw:1,bh:.92,ears:"cat",tail:"mane"},
  desc:"Lân con có bờm lửa ấm áp, bước chân nở ra những đóa hoa lửa."},
 {id:"loc",n:["Hươu Nụ","Hươu Hoa","Lộc Thần","Lộc Vương Rừng Xanh","Sơn Lộc Thiên Thần"],el:"da",r:"E",
  pal:{m:"#e8c890",l:"#fff0cc",d:"#b88a52",o:"#6a4a22",b:"#fff6e0",in:"#ffb6c6"},look:{bw:.94,bh:.96,ears:"round",tail:"none"},
  desc:"Hươu con có cặp sừng nở hoa theo mỗi mùa."},
 {id:"cachep",n:["Cá Chép Vàng","Cá Chép Ngọc","Lý Ngư","Ngư Long","Thần Ngư Vượt Long Môn"],el:"kim",r:"E",
  pal:{m:"#ffb347",l:"#ffe0a0",d:"#e0702a",o:"#8a3a10",b:"#fff2d0",in:"#ffb6c6"},look:{bw:1,bh:.88,ears:"none",tail:"none",kind:"jelly"},
  desc:"Chú cá chép vượt được cả thác cao, rồi hóa thành rồng."}];
NEWSP.forEach(s=>SPECIES.push(s));
SPECIES.forEach((s,i)=>{s.i=i});
ZONES.push(
 {n:"Rừng Nấm Phát Quang",mul:100,cost:60000000,minLvl:3,fall:false,ob:{n:"Nấm khổng lồ",ico:"🍄",c:"#d9508a"},bg:["#2a0f4a","#1a0a36","#0e0522"],gr:["#8a3a9a","#5a2070","#2a0e3c"],line:"#ff7ad9",far:"#240c44",mote:"#ffb8f0",bgc:["#ff7ad9","#7affd9","#ffe066","#9a7aff"],ores:[{c:"#d8a0e0",cr:["#ff9ae8","#9affd9"]},{c:"#c890d0",cr:["#ffe58a","#ff7ad9"]}]},
 {n:"Sa Mạc Vàng Kim",mul:250,cost:800000000,minLvl:3,fall:true,ob:{n:"Bão cát",ico:"🌪️",c:"#d9a85a"},bg:["#4a2a60","#a84a58","#f08a4a"],gr:["#d9a85a","#b8843a","#7a5224"],line:"#ffe29a",far:"#8a4a50",mote:"#fff0b0",bgc:["#ffd23f","#ffb347","#ff7a5a","#fff2a0"],ores:[{c:"#b89a5a",cr:["#ffe066","#fff2a0"]},{c:"#a8884a",cr:["#ffd23f","#ff9a3a"]}]},
 {n:"Đáy Biển San Hô",mul:650,cost:12000000000,minLvl:3,fall:false,ob:{n:"San hô gai",ico:"🪸",c:"#ff7a9a"},bg:["#0a4a7a","#0a3560","#061f3c"],gr:["#c8a878","#8a7050","#4a3a28"],line:"#8af0ff",far:"#0a3a66",mote:"#d0f4ff",bgc:["#5be3ff","#ff9ac8","#ffe066","#8affc0"],ores:[{c:"#f0b0c0",cr:["#ffc8e0","#ffffff"]},{c:"#a8e0ec",cr:["#5be3ff","#c8fff0"]}]},
 {n:"Thành Phố Mây Kẹo",mul:1600,cost:200000000000,minLvl:3,fall:true,ob:{n:"Cổng kẹo mút",ico:"🍭",c:"#ff6ab0"},bg:["#c870d8","#a458c8","#7a3ca8"],gr:["#ffd0e8","#f0a0d0","#c070b0"],line:"#ffffff",far:"#b868c8",mote:"#ffffff",bgc:["#ff7ac8","#7ae8ff","#fff07a","#a0ff9a"],ores:[{c:"#ffc0dc",cr:["#fff07a","#ffffff"]},{c:"#c8b0ff",cr:["#7ae8ff","#ff9ad8"]}]},
 {n:"Tinh Cầu Cầu Vồng",mul:4000,cost:3000000000000,minLvl:3,fall:false,ob:{n:"Cổng cầu vồng",ico:"🌈",c:"#c76bff"},bg:["#3a1a8a","#5a2aa0","#2a1070"],gr:["#6a4ac8","#4a2a98","#2a1468"],line:"#fff0a0",far:"#4a2a98",mote:"#ffffff",bgc:["#ff7a9c","#ffd23f","#7dffb0","#5be3ff"],ores:[{c:"#8a7ac8",cr:["#ff7a9c","#ffd23f"]},{c:"#7a8ac8",cr:["#7dffb0","#5be3ff"]}]});
