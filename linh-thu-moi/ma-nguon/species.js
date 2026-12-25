// 21 loài linh thú: nét riêng và trang phục từng bậc
const K=require("./parts.js"),C=require("./core.js");
const{lit,drk,mix,lg,lh,rg,P,E,L,G,both,rep,GOLD,GS,crystal,gem,star,spark,coin,flame,petal,wing,batwing,shardwing,horn,crown,halo,ringF,leaf,flower,cloud,cape,collar,bell,pad,ribbon}=K;
const{S,body,feet,arm,arms,head,face,headD}=C;
const H=(c,s)=>G(0,c.hy,0,1,s);
const at5=(c,...v)=>v[c.st-1];
const catEar=(c,h=1,inn,tip)=>both(G(c.hr*.68,-c.hr*.6,24,c.u,P(`M-72 40C-60 ${-60*h} -20 ${-125*h} 4 ${-140*h}C36 ${-110*h} 72 -30 74 46Z`,lg(tip||c.p.l,c.p.m,c.p.m),S(c))+P(`M-38 32C-32 ${-36*h} -10 ${-82*h} 4 ${-94*h}C22 ${-70*h} 40 -20 42 34Z`,inn||c.p.in)));
const roundEar=(c,r=62,x=.8,y=-.68)=>both(E(c.hr*x,c.hr*y,r*c.u,r*c.u,lg(c.p.l,c.p.m),S(c))+E(c.hr*x,c.hr*y+4,r*.58*c.u,r*.58*c.u,c.p.in));
// bờm: vòng cánh lông quanh đầu
const ruff=(c,k,len,w,cols,o,r0=.72)=>rep(k,i=>{const a=i*360/k+180/k;return G(Math.sin(a*Math.PI/180)*c.hr*r0,-Math.cos(a*Math.PI/180)*c.hr*r0*.9,a,1,P(petal(len*(i%2?1:.84),w),cols[i%cols.length],{s:drk(cols[i%cols.length].startsWith("#")?cols[i%cols.length]:c.p.d,.4),w:6,p:1}))});
// mái tóc trước trán
const lock=(c,a,b,k=1)=>G(0,-c.hr*.93,0,c.u*k,P("M-78 34C-110 -30 -40 -84 30 -96C10 -76 14 -66 26 -58C60 -70 92 -40 96 2C84 -10 70 -14 58 -10C66 10 60 34 44 50C40 24 28 10 10 6C10 30 -4 56 -28 66C-22 40 -30 22 -42 14C-50 20 -64 26 -78 34Z",lg(b,a),{s:drk(a,.45),w:7,p:1}));
const night=["#ff9ae0","#7a4af0","#1c1668"];
const dots=(pts,c="#fff6c0")=>pts.map(([x,y,r])=>spark(x,y,r,c)).join("");
const armor=(c,col,g)=>both(pad(c.bw*.86,-c.bh*.84,.84,col,g,12));
const pend=(c,g,r=26)=>collar(c.ny,c.bw*.72,GOLD,gem(0,c.ny+58,r,g));
const SP={};

// ===== ĐÁ =====
SP.soi=c=>{const{st,p,o}=c,k=at5(c,1.12,1.1,1.08,1.05,1.03),s=S(c,3);
 const rock="M-120 -14C-235 -30 -262 -150 -236 -262C-214 -372 -128 -446 -6 -448C120 -452 222 -370 240 -256C258 -140 230 -24 118 -12Z";
 const mt=(x,h,w,cc)=>P(`M${x-w} -120L${x-w*.35} ${-h*.72}L${x} ${-h}L${x+w*.42} ${-h*.68}L${x+w} -120Z`,lg(lit(cc,.2),cc),{s:o,w:9,p:2})+P(`M${x-w*.24} ${-h*.8}L${x} ${-h}L${x+w*.29} ${-h*.78}L${x+w*.12} ${-h*.72}L${x} ${-h*.79}L${x-w*.1} ${-h*.72}Z`,"#fff",{s:"#a9c8e8",w:5});
 return G(0,0,0,k,(st>=5?mt(-215,560,130,"#8a7fb0")+mt(215,560,130,"#8a7fb0")+mt(0,720,190,"#9d8fc4"):"")+(st>=3?both(crystal(170,-300,40,190,38,"#5be3ff")+crystal(112,-370,44,st>=4?220:170,18,"#ff8ad8")):"")+
 both(E(88,-24,70,36,lg(p.m,p.d),S(c,1)))+P(rock,st>=4?lg("#ffe9b8","#d8a868","#9a6a48"):lg("#f0dcb4","#cfae80","#9a7850"),s)+
 P("M-232 -262C-214 -372 -128 -446 -6 -448C120 -452 222 -370 238 -262C214 -300 196 -268 176 -296C156 -330 128 -286 100 -318C70 -350 40 -300 6 -326C-30 -350 -60 -300 -96 -322C-126 -338 -150 -290 -178 -300C-200 -306 -214 -290 -232 -262Z",st>=2?lg("#b6ec7e","#5fb552"):"none",st>=2?{s:"#3a6e34",w:7,p:2}:{})+
 both(P("M150 -70l34 -18l22 24l-20 26l-34 -6Z",p.d,{a:.55}))+E(-120,-60,26,14,p.d,{a:.45})+
 (st>=4?L("M-214 -120L-176 -138L-160 -108L-122 -116M214 -120L176 -138L160 -108L122 -116M-50 -44L-24 -66L0 -40L24 -66L50 -44","#a8650a",20)+L("M-214 -120L-176 -138L-160 -108L-122 -116M214 -120L176 -138L160 -108L122 -116M-50 -44L-24 -66L0 -40L24 -66L50 -44","#ffe27a",10):(st===1?L("M70 -416L52 -380L82 -356","#7a684a",9):""))+
 (st>=2?both(P(st>=3?"M250 -170C300 -200 350 -170 344 -112C340 -66 276 -58 250 -92Z":"M240 -160C276 -180 306 -156 300 -118C296 -88 254 -84 238 -106Z",lg(p.l,p.d),S(c,1))):"")+
 G(0,-190,0,1.12,face(c,{ir:"#3aa86a",ey:-6,my:58,mouth:st%2?"open":0}))+
 (st<=2?leaf(-6,-440,120,-38,"#6fd05a")+leaf(6,-440,120,38,"#8be06a")+(st===2?flower(110,-392,42,"#ff8ac0"):""):st===3?crystal(0,-420,46,170,0,"#ffd45e")+flower(-130,-380,38,"#ff8ac0")+flower(136,-376,34,"#fff"):crown(0,-428,100,"#4ff0a0",1.2)+both(flower(166,-350,38,"#ff8ac0")))+
 (st>=5?both(crystal(330,-300,24,90,14,"#ffd45e")+crystal(370,-440,20,70,-10,"#5be3ff")):""))};

SP.gau=c=>{const{st,p,hr,u,bh,bw}=c,st1="#9aa4c0";
 const fist=both(G(bw*1.12,-bh*.3,-20,at5(c,0,.62,.82,1,1.1),P("M-62 -30C-60 -74 50 -82 66 -34C80 14 52 58 0 58C-50 58 -70 20 -62 -30Z",lg("#d4dcf0",st1,"#6a7298"),{s:"#3a3f60",w:9,p:2})+L("M-28 24L-24 52M4 26L4 56M36 22L34 50","#3a3f60",7)+(st>=4?gem(0,-18,20,"#ff9a3a"):crystal(0,-52,18,56,0,"#ffc24a"))));
 return (st>=5?rep(9,j=>{const i=[0,8,1,7,2,6,3,5,4][j],a=(i-4)*21,h=[500,540,590,650,740,650,590,540,500][i];return G(0,-180,a,1,P(`M-40 0L-74 ${-h*.42}L-30 ${-h*.62}L0 ${-h*.78}L36 ${-h*.6}L74 ${-h*.4}L40 0Z`,lg("#c9d2f0","#6f78a8"),{s:"#3a3f60",w:8,p:2})+P(`M-30 ${-h*.62}L0 ${-h*.78}L36 ${-h*.6}L16 ${-h*.62}L4 ${-h*.57}L-10 ${-h*.63}Z`,"#fff",{s:"#a9c8e8",w:4}))}):"")+
 (st>=4?cape(bw*.7,bw*1.75,-bh*.9,-30,"#4f8a5a","#24503c"):"")+body(c)+feet(c)+
 (st===1?arms(c,{r:28})+G(0,-84,0,1.3,P("M-70 40C-92 -10 -50 -56 6 -56C62 -54 90 -8 68 42Z",lg("#c4cce0",st1),{s:"#4a5070",w:8,p:2})+leaf(4,-54,48,24)):arms(c,{r:-34})+fist)+
 (st>=2?P(`M${-bw*.86} ${c.ny-6}Q0 ${c.ny+94} ${bw*.86} ${c.ny-6}L${bw*.5} ${c.ny+58}L${bw*.3} ${c.ny+50}L0 ${c.ny+104}L${-bw*.3} ${c.ny+50}L${-bw*.5} ${c.ny+58}Z`,lg("#a4e08a","#4c9a58"),{s:"#24503c",w:7,p:1}):"")+(st>=3?gem(0,c.ny+58,st*6,"#ff9a3a"):"")+(st>=4?armor(c,"#8f9ac0","#ff9a3a"):"")+
 H(c,roundEar(c,72)+head(c,{ch:.12})+P(`M0 ${-hr*.9}C${-40*u} ${-hr*.7} ${-26*u} ${-hr*.4} 0 ${-hr*.26}C${26*u} ${-hr*.4} ${40*u} ${-hr*.7} 0 ${-hr*.9}Z`,p.b,{a:.9})+face(c,{ir:"#4a9a4a",muz:p.b,mw:70,mh:50,nose:"#4a2a20",mouth:st===1?0:"open",fang:st>=3})+
 (st===2?leaf(hr*.42,-hr*.72,80,30):"")+(st===3?both(crystal(hr*.26,-hr*.8,24,86,16,"#ffc24a"))+crystal(0,-hr*.84,30,120,0,"#ff9a3a"):"")+(st>=4?P(`M${-hr*.86} ${-hr*.42}Q0 ${-hr*.92} ${hr*.86} ${-hr*.42}L${hr*.8} ${-hr*.24}Q0 ${-hr*.72} ${-hr*.8} ${-hr*.24}Z`,lg("#fff0a0",GOLD,"#e8981e"),{s:GS,w:7,p:1})+gem(0,-hr*.66,24,"#ff5a3a")+(st>=5?rep(5,i=>crystal((i-2)*52,-hr*.84+Math.abs(i-2)*17,22,[86,112,150,112,86][i],(i-2)*10,["#ffc24a","#5be3ff","#ff8a3a","#5be3ff","#ffc24a"][i])):both(horn(hr*.5,-hr*.68,24,110,28,"#e8ecff","#8f9ac0"))):""))};

SP.rua=c=>{const{st,p,hr,u,bh,bw,hy}=c;const sc=[["#e8b878","#a06a38"],["#ffc46a","#b8622c"],["#c49aff","#6a42c0"],["#6af0c0","#1f8a78"],["#5a6af0","#241a78"]][st-1],so=drk(sc[1],.45),w=at5(c,285,296,315,330,335),h=at5(c,262,276,295,310,320),cy=-h*.98;
 const plate=(x,y,r)=>P(rep(6,i=>(i?"L":"M")+(x+Math.sin(i*Math.PI/3)*r)+" "+(y-Math.cos(i*Math.PI/3)*r))+"Z",lg(lit(sc[0],.35),sc[0]),{s:so,w:7,p:1});
 return (st>=5?halo(0,cy-125,345,GOLD,{rays:8,in:rep(8,i=>G(0,0,i*45,1,rep(3,j=>(i>>j)&1?L(`M-34 ${-319+j*17}H34`,"#fff0a0",10):L(`M-34 ${-319+j*17}H-9M9 ${-319+j*17}H34`,"#fff0a0",10))))}):"")+
 (st>=3?rep(st===3?3:5,i=>{const m=st===3?1:2,a=(i-m)*30;return G(0,cy,a,1,crystal(0,-h*.86,34,at5(c,0,0,130,150,160)-Math.abs(i-m)*12,0,["#5be3ff","#ff9ae0","#ffe066","#8affc0","#5be3ff"][i]))}):st===2?rep(5,i=>G(0,cy,(i-2)*32,1,horn(0,-h*.92,26,58,0,"#fff0c8","#c98a4a",0))):"")+
 E(0,cy,w,h,lg(sc[0],sc[1]),{s:so,w:10,p:3})+both(plate(w*.7,cy-h*.36,56)+plate(w*.83,cy+h*.15,44)+plate(w*.34,cy-h*.78,46))+
 (st>=5?dots([[-190,cy-60,14],[200,cy+50,12],[-236,cy+30,10],[150,cy-190,12]]):"")+
 both(E(bw*1.05,-60,56,34,lg(p.l,p.m),{...S(c,1),r:-24}))+body(c,{belly:"#fff0b8"})+L(`M${-bw*.5} ${-bh*.5}H${bw*.5}M${-bw*.55} ${-bh*.28}H${bw*.55}M0 ${-bh*.8}V-20`,"#d8b86a",6,.7)+feet(c,{toe:"#fff6c8"})+
 (st>=4?armor(c,sc[0],"#ffe066"):"")+(st>=2?(st===2?ribbon(`M${-bw*.75} ${c.ny+4}Q0 ${c.ny+66} ${bw*.75} ${c.ny+4}`,"#ff7a5a",26):pend(c,at5(c,0,0,"#b06aff","#2ae0a0","#ffd45e"),24+st)):"")+
 H(c,head(c,{w:1.02,h:.92,ch:.08})+both(E(hr*.62,-hr*.55,26*u,16*u,p.d,{a:.4,r:40})+E(hr*.4,-hr*.74,15*u,10*u,p.d,{a:.4}))+face(c,{ir:"#c07a1e",blush:"#ff9ab0",mouth:"open",my:62})+
 (st===1?leaf(0,-hr*.88,70,18,"#ffb04a"):st===2?lock(c,"#3f9a5a","#9ae07a",.7):lock(c,"#e8f0ff","#ffffff",.75)+(st>=4?both(horn(hr*.5,-hr*.72,20,at5(c,0,0,0,96,130),26,"#fff6d0",GOLD)):"")+gem(0,-hr*.5,at5(c,0,0,14,18,22),"#ffe066")))};

SP.loc=c=>{const{st,p,hr,u,bh,bw}=c;const fl=["#ff8ac0","#ffd45e","#ffffff","#a88aff","#ff8ac0"];
 const ant=(k)=>{const a="#a8703a",d="#5e3a1a";const b=st===1?"M0 10Q14 -30 6 -56":st===2?"M0 10Q30 -60 14 -130M18 -60Q50 -76 62 -112":st===3?"M0 10Q60 -80 30 -190M34 -70Q90 -90 108 -150M44 -130Q10 -150 -12 -190":"M0 10Q100 -80 70 -250M56 -66Q140 -80 184 -160M84 -140Q150 -170 160 -246M76 -190Q30 -210 10 -262";return L(b,d,30)+L(b,st>=5?GOLD:a,18)+L(b,lit(st>=5?GOLD:a,.5),5)};
 const pts=[[[6,-62]],[[14,-134],[64,-116]],[[30,-196],[110,-156],[-14,-194],[56,-90]],[[70,-256],[188,-166],[162,-250],[8,-266],[110,-104],[82,-170]],[[70,-256],[188,-166],[162,-250],[8,-266],[110,-104],[82,-170],[130,-200],[40,-60]]][st-1];
 const A=both(G(hr*.42,-hr*.74,8,u,ant()+pts.map((q,i)=>(i%3===1&&st>1?leaf(q[0],q[1]+10,54,i*50-30):"")+flower(q[0],q[1],st===1?30:36+st*2,fl[i%5],i*20)).join("")));
 return (st>=5?halo(0,c.hy-20,hr*1.6,"#8ae87a",{rays:14}):"")+(st>=4?both(rep(5,i=>leaf(bw*.6,-bh*.8,210-i*14,42+i*20,i%2?"#5fc46a":"#a8e86a"))):"")+(st===3?both(rep(3,i=>leaf(bw*.6,-bh*.8,140,56+i*24,"#7fd06a"))):"")+
 E(bw*1.05,-90,30,44,"#fff",{...S(c,1),r:40})+body(c)+both(rep(3,i=>E(bw*.8-i*9,-bh*.5+i*40,11,9,"#fff",{a:.95})))+feet(c,{fill:st>=3?"#8a5a38":"#a8764a",pad:0})+both(L("M76 -60V-26","#4a2c18",7))+arms(c)+
 (st>=2?rep(7,i=>{const t=(i-3)/3;return (i%2?leaf(t*bw*.78,c.ny+46-t*t*44,44,180+t*-30):"")+flower(t*bw*.78,c.ny+44-t*t*44,st>=4?34:28,fl[i%5],i*17)}):"")+(st>=4?gem(0,c.ny+84,26,"#4ae08a"):"")+
 H(c,A+both(G(hr*.98,-hr*.32,66,u,P("M-34 24C-50 -40 -16 -96 0 -108C24 -90 50 -36 34 24Z",lg(p.l,p.m),S(c,1))+P("M-16 16C-24 -30 -6 -66 2 -76C14 -60 24 -24 16 16Z",p.in)))+head(c,{w:1.02})+both(E(hr*.5,-hr*.6,13*u,10*u,"#fff",{a:.95})+E(hr*.7,-hr*.42,10*u,8*u,"#fff",{a:.95})+E(hr*.3,-hr*.72,9*u,7*u,"#fff",{a:.95}))+
 face(c,{ir:st>=4?"#3fb86a":"#a8622a",lash:1,muz:p.b,mw:58,mh:42,nose:"#6a3a2a"})+(st>=2?lock(c,"#b8783a","#f0b870",.62):"")+(st>=3?P(`M0 ${-hr*.62}l14 22l-14 24l-14 -24Z`,"#8affa0",{s:"#2a8a4a",w:5}):""))};

// ===== KIM =====
const catFace=(c,o)=>face(c,{muz:c.p.b,mw:64,mh:40,nose:"#ff7a9a",...o})+both(L(`M${c.hr*.74} ${62*c.u}L${c.hr*1.14} ${50*c.u}M${c.hr*.74} ${80*c.u}L${c.hr*1.12} ${88*c.u}`,"#fff",6,.95));
SP.meo=c=>{const{st,p,hr,u,bh,bw}=c;
 const tail=P(`M${bw*.5} -50C${bw*1.9} -10 ${bw*2.2} -170 ${bw*1.7} -250C${bw*1.5} -290 ${bw*1.15} -260 ${bw*1.3} -210C${bw*1.5} -140 ${bw*1.2} -110 ${bw*.5} -130Z`,lg("#fff6d0",p.m,p.d),S(c));
 const paw=G(bw*.9,-bh*.72,-152,1.12,P("M-32 -10C-32 -40 32 -40 34 -8C40 40 46 100 2 108C-42 104 -38 40 -32 -10Z",lg(p.l,p.m),S(c,1))+E(2,80,17,13,p.in));
 return (st>=5?halo(0,c.hy,hr*1.5,"#ffcb3d",{rays:8,in:rep(8,i=>{const a=(i*45+22.5)*Math.PI/180;return coin(Math.sin(a)*hr*1.5,-Math.cos(a)*hr*1.5,44)})}):"")+(st>=4?cape(bw*.7,bw*1.8,-bh*.9,-24,"#ff5a4a","#a81c34"):"")+tail+(st>=3?L(`M${bw*1.84} -140L${bw*1.5} -120M${bw*1.86} -190L${bw*1.48} -186`,"#c9821a",11):"")+
 body(c)+(st>=4?P(`M${-bw*.92} ${-bh*.7}L0 ${-bh*.28}L${bw*.92} ${-bh*.7}L${bw} -40Q0 6 ${-bw} -40Z`,lg("#ff5a4a","#c02438"),{s:GOLD,w:10,p:2,c:"#7a1024"}):"")+feet(c)+
 (st===1?arm(c):paw)+`<g transform="scale(-1 1)">${arm(c,{r:st>=2?24:-28})}</g>`+
 (st>=2?ribbon(`M${-bw*.78} ${c.ny}Q0 ${c.ny+64} ${bw*.78} ${c.ny}`,"#f0384a",26)+bell(0,c.ny+58,30):"")+(st>=3?G(-22,-bh*.3,-8,1,coin(0,0,at5(c,0,0,58,64,68))):"")+
 H(c,catEar(c,1)+head(c,{ch:.1})+L(`M${-34*u} ${-hr*.88}L${-26*u} ${-hr*.66}M${34*u} ${-hr*.88}L${26*u} ${-hr*.66}`,"#d8941e",14*u)+both(L(`M${hr*1.02} ${-6*u}l${-34*u} ${4*u}`,"#d8941e",12*u))+catFace(c,{ir:"#2ab87a",mouth:"open",fang:1})+
 (st<=3?coin(0,-hr*.5,at5(c,30,34,36)*u):"")+(st===3?crown(hr*.34,-hr*.88,56,"#ff3a5a",1.1,18):"")+
 // mũ Thần Tài
 (st>=4?both(P(`M${hr*.5} ${-hr*.86}C${hr*.9} ${-hr*1.2} ${hr*1.5} ${-hr*1.14} ${hr*1.6} ${-hr*.9}C${hr*1.4} ${-hr*.76} ${hr*.9} ${-hr*.72} ${hr*.5} ${-hr*.86}Z`,lg("#ff6a4a","#b01c38"),{s:GOLD,w:9,p:1,c:"#7a1024"}))+P(`M${-hr*.66} ${-hr*.6}C${-hr*.74} ${-hr*1.2} ${-hr*.42} ${-hr*1.12} ${-hr*.4} ${-hr*1.3}C${-hr*.2} ${-hr*1.62} ${hr*.2} ${-hr*1.62} ${hr*.4} ${-hr*1.3}C${hr*.42} ${-hr*1.12} ${hr*.74} ${-hr*1.2} ${hr*.66} ${-hr*.6}Q0 ${-hr*.98} ${-hr*.66} ${-hr*.6}Z`,lg("#ff5a4a","#b01c38"),{s:"#6a0e24",w:8,p:2})+L(`M${-hr*.68} ${-hr*.64}Q0 ${-hr*1.02} ${hr*.68} ${-hr*.64}`,GS,34)+L(`M${-hr*.68} ${-hr*.64}Q0 ${-hr*1.02} ${hr*.68} ${-hr*.64}`,GOLD,22)+gem(0,-hr*1.06,st>=5?34:26,st>=5?"#2ad0a0":"#ffe066"):""))};

SP.chuot=c=>{const{st,p,hr,u,bh,bw}=c;const heap=st>=5?both(coin(330,-36,42)+coin(258,-40,46,20)+coin(300,-96,42,-15)+gem(214,-26,22,"#ff4a7a")+coin(178,-22,34)+gem(352,-104,18,"#4ac8ff")):"";
 return (st>=5?rep(9,i=>G(0,c.hy,(i-4)*24,1,P("M-34 0L-14 -430L14 -430L34 0Z",i%2?"#ffe58a":"#ffb52e",{s:GS,w:5})+star(0,-400,26,i%2?"#fff":GOLD))):"")+(st>=3?cape(bw*.7,bw*1.75,-bh*.9,-24,st>=4?"#8a4af0":"#ff5a5a",st>=4?"#3a1a98":"#a81c34"):"")+
 L(`M${-bw*.8} -40C${-bw*1.8} 0 ${-bw*1.9} -120 ${-bw*1.5} -130`,c.o,30)+L(`M${-bw*.8} -40C${-bw*1.8} 0 ${-bw*1.9} -120 ${-bw*1.5} -130`,"#ffb6c0",15)+body(c)+(st>=4?both(P(`M0 ${-bh*.2}L${bw*.95} ${-bh*.8}L${bw} -36Q${bw*.5} -4 0 -10Z`,lg("#6a3ad8","#3a1a98"),{s:GOLD,w:7,p:1}))+P(`M0 ${-bh*.62}l-50 -26v52Zl50 -26v52Z`,"#ff4a6a",{s:"#7a1030",w:7}):"")+feet(c,{fill:"#ffc4b8",pad:0})+
 (st===1?arms(c,{r:26})+coin(0,-86,52):arms(c,{r:-30})+(st<4?`<g>${G(-bw*1.1,-30,0,at5(c,0,.9,1.1,1,1),P("M-34 -84C-90 -50 -92 6 0 6C92 6 90 -50 34 -84C54 -104 34 -112 0 -104C-34 -112 -54 -104 -34 -84Z",lg("#e8a04a","#a8602a"),{s:"#5a2e10",w:8,p:2})+L("M-34 -84Q0 -74 34 -84","#ffe066",10)+coin(0,-40,26))}</g>`:"")+coin(bw*1.05,-bh*.3,at5(c,0,44,56,60,64)))+(st===2||st===3?ribbon(`M${-bw*.75} ${c.ny+2}Q0 ${c.ny+62} ${bw*.75} ${c.ny+2}`,"#3a9af0",24):"")+
 heap+H(c,roundEar(c,at5(c,104,106,108,108,108),.88,-.62)+head(c,{ch:.18})+both(E(hr*.72,64*u,58*u,46*u,lit(p.l,.35),{a:.9}))+face(c,{ir:"#c0582a",nose:"#ff6a8a",muz:p.b,mw:50,mh:34,my:66})+P(`M${-15*u} ${76*u}h${30*u}v${24*u}q0 ${7*u} ${-7*u} ${7*u}h${-16*u}q${-7*u} 0 ${-7*u} ${-7*u}ZM0 ${78*u}v${28*u}`,"#fff",{s:"#8a6a50",w:4*u})+
 (st===1?lock(c,"#d8a850","#fff0cc",.5):st===2?coin(0,-hr*.6,26):st===3?crown(0,-hr*.84,70,"#ff3a5a"):
 G(st>=5?0:20,-hr*.84,st>=5?0:9,1.05,P("M-92 0L-104 -150Q0 -186 104 -150L92 0Q0 24 -92 0Z",lg("#6a4ac8","#2a1868"),{s:"#180c40",w:8,p:2})+P("M-95 -34Q0 -8 95 -34L92 2Q0 28 -92 2Z",lg("#fff0a0",GOLD),{s:GS,w:5})+E(0,4,158,30,lg("#7a5ad8","#2a1868"),{s:"#180c40",w:8,p:1})+(st>=5?crown(0,-148,84,"#ff3a5a",1.2):"")+gem(0,-14,22,"#ff4a6a")))+
 (st===4?`<circle cx="${84*u}" cy="${12*u}" r="${64*u}" fill="#fff" fill-opacity=".14" stroke="${GOLD}" stroke-width="10"/>`+L(`M${140*u} ${44*u}Q${190*u} ${90*u} ${150*u} ${150*u}`,GOLD,6):""))};

const bird=(c,x)=>{const{st,p,hr,u,bh,bw}=c;return (x.back||"")+both(st===1?"":wing(bw*.45,-bh*.72,at5(c,0,.72,1.02,1.2,1.3),x.w,{r:at5(c,0,18,4,-6,-10),cols:x.cols,stars:x.stars&&st>=3,n:st>=4?7:6}))+(x.tail||"")+
 body(c)+rep(3,i=>rep(3-i%2,j=>L(`M${(j-(2-i%2)/2)*48-15} ${-bh*.62+i*36}q15 18 30 0`,p.d,6,.55)))+both(L("M70 -34L42 -10M70 -34L72 -4M70 -34L102 -10","#8a4a10",24)+L("M70 -34L42 -10M70 -34L72 -4M70 -34L102 -10",x.foot||"#ffa62e",13))+
 (st<=2?both(G(bw*.92,-bh*.66,st===1?-32:-24,1,P("M-24 -20C10 -56 60 -10 46 60C40 92 22 104 14 84C6 100 -10 98 -12 78C-28 84 -36 20 -24 -20Z",lg(p.l,p.d),S(c,1)))):"")+(x.neck||"")+H(c,(x.hb||"")+head(c,{w:1.06,h:.95,ch:.04})+(x.mask||"")+face(c,{beak:"#ffa62e",my:58,brow:x.brow,...x.face})+(x.hat||""))};
const crest=(c,cols,len,k=5)=>rep(k,i=>{const a=(i-(k-1)/2)*24;return G((i-(k-1)/2)*18,-c.hr*.82,a,1,P(petal(len*(1-Math.abs(i-(k-1)/2)*.13),22),cols[i%cols.length],{s:drk(cols[i%cols.length],.42),w:6,p:1})+E(0,-len*(1-Math.abs(i-(k-1)/2)*.13)*.74,9,13,"#fff",{a:.8}))});
const fan=(c,k,len,w,cols,step,eye)=>rep(k,i=>{const j=i%2?(k-1-(i>>1)):(i>>1),a=(j-(k-1)/2)*step,L0=len;len=L0*(1-.42*Math.abs(a)/90);const R=G(0,-c.bh*.5,a,1,P(petal(len,w),cols[j%cols.length],{s:drk(cols[j%cols.length],.42),w:7,p:1})+(eye?E(0,-len*.78,w*.46,w*.56,"#fff6c0",{s:drk(cols[j%cols.length],.3),w:5})+E(0,-len*.77,w*.26,w*.34,eye):""));len=L0;return R});
SP.ga=c=>{const{st,hr,bw,bh,o}=c;return bird(c,{w:st>=4?["#ff5a2a","#ffcf3f","#fff6b0",o]:["#ff9a2e","#ffe066","#fff6b0",o],
 back:(st>=5?halo(0,c.hy,hr*1.55,"#ffb52e",{rays:20}):"")+(st>=3?fan(c,at5(c,0,0,5,7,9),at5(c,0,0,520,610,680),46,["#ff5a2a","#ffb52e","#ffe066"],at5(c,0,0,20,18,15),"#e0384a"):""),
 tail:st===2?both(G(0,-40,118,1,P(petal(200,30),"#ff9a2e",S(c,1)))):"",neck:st===1?"":st===2?ribbon(`M${-bw*.7} ${c.ny+4}Q0 ${c.ny+60} ${bw*.7} ${c.ny+4}`,"#ff5a4a",24):pend(c,"#ff4a3a",20+st*2)+(st>=4?armor(c,GOLD,"#ff4a3a"):""),
 hat:(st===1?G(0,-hr*.72,0,c.u,P("M-150 30C-150 -90 -80 -142 0 -142C80 -142 150 -90 150 30L112 -4L76 34L38 -4L0 36L-38 -4L-76 34L-112 -4Z",lg("#ffffff","#ffeec8"),{s:"#a8885a",w:8,p:2})+E(-60,-66,14,18,"#ffd45e")+E(44,-86,18,14,"#ffd45e")+E(84,-34,10,12,"#ffd45e")):crest(c,["#ff4a3a","#ff9a2e","#ffe066"],at5(c,0,80,120,150,130),st===2?3:5))+(st>=4?crown(0,-hr*.78,70,"#ff3a4a",.8):"")+both(st>=2?E(c.hr*.0+14,92*c.u,14,22,"#ff4a4a",{s:"#8a1a2a",w:5}):""),face:{ir:"#e0581e"}})};
SP.chim=c=>{const{st,hr,bw,bh}=c;const f=["#e8203a","#ff7a2a","#ffe36a"],f2=st>=5?["#5a2af0","#ff3a8a","#ffe36a"]:f;return bird(c,{w:st>=5?["#7a2af0","#ff4a5a","#ffd45e","#5a1238"]:["#d81e3a","#ff9a3a","#ffd08a",c.o],
 back:(st>=2?rep(at5(c,0,3,5,7,9),i=>{const k=at5(c,0,3,5,7,9),a=(i-(k-1)/2)*(st===2?28:st===3?26:st===4?24:19);return G(0,-bh*.4,a,1,flame(0,0,at5(c,0,60,96,110,120),at5(c,0,330,560,660,740)*(1-.44*Math.abs(a)/90),0,i%2?f:f2))}):both(flame(bw*.5,-40,30,130,70))),
 neck:st>=3?pend(c,"#ffd45e",20+st*2)+(st>=4?armor(c,"#e8304a","#ffd45e"):""):"",
 mask:both(P(`M${hr*1.02} ${-hr*.12}C${hr*.8} ${-hr*.5} ${hr*.5} ${-hr*.46} ${hr*.3} ${-hr*.34}C${hr*.6} ${-hr*.3} ${hr*.8} ${-hr*.2} ${hr*1.02} ${-hr*.12}Z`,"#e0304a",{a:.55})),
 hat:both(flame(hr*.22,-hr*.8,26,at5(c,60,86,110,130,140),28,f2))+flame(0,-hr*.82,36,at5(c,110,140,180,200,210),0,f2)+(st>=4?crown(0,-hr*.76,72,st>=5?"#7a3aff":"#ff3a4a",.75):""),face:{ir:st>=5?"#a83af0":"#e8a01e",beak:"#ffc83a"}})};
SP.cu=c=>{const{st,hr,u,bw,bh,p}=c;const gf=lg(...night);return bird(c,{stars:1,w:st>=3?["#ff8ae0","#3a2ab0","#8a6af0","#1c1250"]:["#6a4ac8","#b89aff","#d8c8ff",c.o],foot:"#ffc83a",
 back:(st>=5?G(0,c.hy,0,1,E(0,0,hr*1.62,hr*1.8,lg("#1c1668","#7a4af0","#ff9ae0"),{s:"#1c1250",w:10,p:3})+dots([[-210,-190,20],[190,-220,24],[-120,-262,14],[60,-280,16],[270,-60,14],[-276,-40,16]])):""),
 neck:st===1?"":st===2?ribbon(`M${-bw*.75} ${c.ny+2}Q0 ${c.ny+64} ${bw*.75} ${c.ny+2}`,"#ff8ad0",26)+star(0,c.ny+48,30):pend(c,"#5be3ff",20+st*2)+(st>=4?armor(c,"#4a3ad0","#ff8ae0"):""),
 hb:both(G(hr*.72,-hr*.6,30,u,P("M-60 40C-50 -40 0 -110 50 -130C46 -80 70 -20 56 50Z",lg(p.d,p.m),S(c,1)))),
 mask:both(E(86*u,8*u,88*u,88*u,lg("#fff6ff",p.b),{s:p.d,w:7,p:1})),brow:0,
 hat:both(P(`M${22*u} ${-98*u}C${60*u} ${-136*u} ${130*u} ${-122*u} ${166*u} ${-74*u}C${126*u} ${-98*u} ${70*u} ${-106*u} ${22*u} ${-98*u}Z`,lg("#fff",p.l),{s:p.o,w:6}))+
 (st===1?star(0,-hr*.62,20):st===3?star(0,-hr*.74,44):st===2?star(0,-hr*.66,30):G(0,-hr*.74,st>=5?0:-7,st>=5?1.05:1,P("M-116 0C-60 -70 -50 -150 20 -250C40 -150 70 -60 118 0Z",gf,{s:"#1c1250",w:8,p:2})+E(0,4,172,34,lg("#6a4af0","#241a80"),{s:"#1c1250",w:8,p:1})+L("M-108 -14Q0 22 110 -14",GOLD,15)+star(0,-70,30)+spark(24,-150,16,"#fff")+star(20,-252,28)))+
 "",face:{ir:"#ffb01e",s:1.32,ex:86,ey:6,beak:"#ffb52e",my:70,blush:"#ff8ad0"}})+(st>=5?G(0,-bh*.78,-10,1,`<path d="M-330 20A330 88 0 0 0 330 20" fill="none" stroke="${GS}" stroke-width="22"/><path d="M-330 20A330 88 0 0 0 330 20" fill="none" stroke="#ffe066" stroke-width="13"/>`+E(-262,72,40,40,lg("#ffd0a0","#ff6a8a"),{s:"#7a2050",w:7,p:1})+E(240,82,32,32,lg("#b0fff0","#2aa0e0"),{s:"#1a4a80",w:7,p:1})):"")};
SP.cauvong=c=>{const{st,hr,u,bw,bh}=c;const R=["#ff5a7a","#ff9a3a","#ffe04a","#5ae08a","#4ac8ff","#7a7aff","#d07aff"];const k=at5(c,3,5,7,9,9);
 return bird(c,{w:["#a86af0","#ff9ad8","#ffffff",c.o],cols:R,foot:"#ff9ad0",
 back:(st>=5?rep(7,i=>E(0,c.hy+20,400-i*22,400-i*22,i===6?"#fff":R[i],i===0?{s:"#fff",w:12}:i===6?{a:.25}:{})):"")+fan(c,k,at5(c,230,340,560,640,690),at5(c,36,42,50,52,54),st===1?[R[0],R[2],R[4]]:st===2?[R[0],R[1],R[2],R[3],R[4]]:R,at5(c,40,34,24,18,17),"#5a3ad0"),
 neck:st===1?"":pend(c,at5(c,0,"#ff8ad0","#4ac8ff","#d07aff","#ff5a9a"),18+st*3)+(st>=4?armor(c,"#d08aff","#4ac8ff"):""),
 mask:both(rep(3,i=>L(`M${hr*(.98-i*.02)} ${(-54+i*15)*u}Q${hr*.72} ${(-96+i*13)*u} ${hr*.5} ${(-88+i*13)*u}`,[R[0],R[2],R[4]][i],12*u))),
 hat:crest(c,[R[0],R[2],R[3],R[4],R[6]],at5(c,80,110,140,150,150),st===1?3:5)+(st>=4?crown(0,-hr*.78,70,"#ff4ab0",.8):gem(0,-hr*.66,14+st*3,"#ff8ae0")),face:{ir:"#8a4af0",lash:1,beak:"#ffb03a"}})};

SP.baoho=c=>{const{st,p,hr,u,bh,bw}=c;const s="#4a5078",sh=st>=4?"#3a3f9a":s;
 const tl=`M${bw*.7} -60C${bw*2} -20 ${bw*2.3} -190 ${bw*1.75} -270`;
 return (st>=5?G(0,c.hy,0,1,E(0,-10,hr*1.72,hr*1.72,lg("#fffef0","#bcd0ff"),{s:"#7a90e0",w:12,p:3})+E(-200,-160,44,38,"#a8bcf0",{a:.55})+E(210,-190,30,26,"#a8bcf0",{a:.55})+E(262,20,38,34,"#a8bcf0",{a:.5})):st===4?P(`M-300 ${c.hy-190}A340 340 0 1 0 300 ${c.hy-190}A316 316 0 1 1 -300 ${c.hy-190}Z`,lg("#fffbe0","#ffd45e"),{s:GS,w:9,p:2}):"")+
 L(tl,c.o,72)+L(tl,"#eceaf4",56)+L(`M${bw*1.35} -84l14 -54M${bw*1.76} -120l46 -34M${bw*1.86} -200l56 -6`,sh,17)+E(bw*1.72,-272,29,28,sh)+(st>=3?both(rep(3,i=>G(bw*.7,-bh*.8,52+i*28,1,P(petal(at5(c,0,0,170,270,290)-i*20,34),lg("#5a6af0","#dfe8ff"),{s:"#2a3080",w:7,p:1})))):"")+
 body(c)+both(L(`M${bw*.98} -70l-34 -8M${bw*1.0} -110l-30 -4`,sh,14))+feet(c)+both(arm(c)+G(bw*.86,-bh*.62,-28,1,L("M-30 14Q0 26 34 14M-32 42Q0 54 36 42",sh,12)))+(st>=2?at5(c,0,ribbon(`M${-bw*.75} ${c.ny+2}Q0 ${c.ny+64} ${bw*.75} ${c.ny+2}`,"#4a6af0",26)+bell(0,c.ny+58,26),1,1,1)||"":"").toString().replace(/^1$/,pend(c,"#6a8aff",20+st*2))+(st>=4?armor(c,"#5a6ad8","#ffe066"):"")+
 H(c,both(E(hr*.8,-hr*.66,64*u,62*u,lg("#fff",p.m),S(c))+E(hr*.8,-hr*.64,36*u,34*u,p.in))+(st>=3?ruff(c,16,at5(c,0,0,120,150,165),50,["#ffffff","#a8b8ff"],0,.74):"")+head(c,{ch:.12,fill:lg("#ffffff",p.m)})+
 P(`M0 ${-hr*.88}l${13*u} ${44*u}l${-13*u} ${36*u}l${-13*u} ${-36*u}Z`,sh)+both(L(`M${40*u} ${-hr*.86}Q${34*u} ${-hr*.68} ${56*u} ${-hr*.58}`,sh,16*u)+L(`M${84*u} ${-hr*.76}Q${78*u} ${-hr*.62} ${96*u} ${-hr*.54}`,sh,14*u)+P(`M${hr*1.09} ${14*u}l${-56*u} ${12*u}l${54*u} ${10*u}ZM${hr*1.12} ${56*u}l${-52*u} ${8*u}l${48*u} ${14*u}Z`,sh))+
 face(c,{ir:"#3a9af0",muz:"#fff",mw:76,mh:48,nose:"#ff7a9a",mouth:"open",fang:1})+(st===3?P(starD0(26),"#ffe066",{s:GS,w:5}).replace("<path","<path transform=\"translate(0 "+(-hr*.5)+")\""):"")+(st>=4?crown(0,-hr*.86,st>=5?88:74,"#5a7aff",1.15):""))};
const starD0=r=>K.starD(r,.54);

SP.cachep=c=>{const{st,p,hr,u}=c;const k=at5(c,1.18,1.12,1.05,1,.97),fr=st>=4?["#ffe066","#ff4a3a"]:st>=3?["#ffe9a0","#ff6a3a"]:["#fff0c0","#ff9a3a"],fo="#8a2a14";const cy=-250;
 const fin=(x,y,s,r,m=5)=>G(x,y,r,s,rep(m,i=>G(0,0,(i-(m-1)/2)*24,1,P(petal(230-Math.abs(i-(m-1)/2)*22,46),lg(fr[0],fr[1]),{s:fo,w:7,p:1})))+rep(m,i=>G(0,0,(i-(m-1)/2)*24,1,L("M0 -50V-170",fo,4,.4))));
 const wv=(y,c1,c2,w)=>P(`M${-w} 0C${-w-70} ${y-60} ${-w+10} ${y-130} ${-w+76} ${y-84}C${-w+56} ${y-88} ${-w+44} ${y-62} ${-w+66} ${y-46}C${-w*.4} ${y-10} ${w*.4} ${y-10} ${w-66} ${y-46}C${w-44} ${y-62} ${w-56} ${y-88} ${w-76} ${y-84}C${w-10} ${y-130} ${w+70} ${y-60} ${w} 0Q0 26 ${-w} 0Z`,lg(c1,c2),{s:"#1a5aa8",w:8,p:2});
 return G(0,0,0,k,(st>=5?both(P("M300 0V-560",'none')+P("M262 -10V-600H322V-10Z",lg("#ff6a4a","#a81c34"),{s:GOLD,w:10,p:2,c:"#7a1024"}))+P("M-420 -590Q-330 -620 -290 -690Q0 -640 290 -690Q330 -620 420 -590Q0 -560 -420 -590Z",lg("#5ae0b0","#1a7a78"),{s:GOLD,w:11,p:2,c:"#0a4a50"})+P("M-240 -684Q-190 -710 -170 -760Q0 -730 170 -760Q190 -710 240 -684Q0 -650 -240 -684Z",lg("#5ae0b0","#1a7a78"),{s:GOLD,w:10,p:2,c:"#0a4a50"})+gem(0,-770,30,"#ff4a4a"):"")+
 both(fin(70,cy-150,at5(c,.8,.95,1.1,1.2,1.2),at5(c,30,34,40,44,44),4))+fin(0,cy-150,at5(c,.62,.8,1,1.12,1.1),0)+both(fin(180,cy+50,at5(c,.62,.78,.95,1.1,1.15),92))+
 wv(-40,"#bff4ff","#4ab0f0",at5(c,190,215,240,270,300))+
 P("M0 -470C150 -470 236 -370 232 -232C228 -110 130 -40 0 -40C-130 -40 -228 -110 -232 -232C-236 -370 -150 -470 0 -470Z",lg("#fff0b0",p.m,"#ff6a2e"),S(c,3))+E(0,-118,134,76,p.b,{a:.92})+
 both(rep(3,i=>rep(2,j=>L(`M${150+j*34-i*14} ${-150+i*32-j*8}q18 14 32 -8`,"#d8481e",7,.6))))+P("M-96 -452C-60 -400 -70 -350 0 -340C70 -350 60 -400 96 -452C40 -478 -40 -478 -96 -452Z",st>=2?"#ff4a3a":"#ffffff",{a:.85})+
 G(0,cy-10,0,1.12,face(c,{ir:st>=4?"#e0301e":"#c0521e",brow:st>=4?1:0,my:78}))+
 (st>=2?both(L(`M62 -150C120 -90 ${170+st*8} -70 ${205+st*12} -150S${280+st*14} -250 ${300+st*16} -190`,fo,17)+L(`M62 -150C120 -90 ${170+st*8} -70 ${205+st*12} -150S${280+st*14} -250 ${300+st*16} -190`,"#ffd45e",9)):"")+
 (st>=4?both(horn(104,-436,26,at5(c,0,0,0,150,170),24,"#fff6d0",GOLD)+horn(150,-436,14,70,66,"#fff6d0",GOLD)):"")+(st===3?both(horn(100,-444,20,70,24,"#fff6d0",GOLD)):"")+(st>=3?gem(0,-412,at5(c,0,0,24,30,34),"#ff3a4a"):"")+
 wv(-4,"#e8fcff","#3a9af0",at5(c,170,196,224,250,280))+both(E(at5(c,210,240,280,310,340),-170,14,14,"#dff8ff",{s:"#4ab0f0",w:5})+E(at5(c,240,262,300,340,372),-120,9,9,"#dff8ff",{s:"#4ab0f0",w:4})))};

// ===== PHA LÊ =====
SP.tho=c=>{const{st,p,hr,u,bh,bw}=c;const tip=at5(c,"#9ae0ff","#7ad0ff","#a8a0ff","#c08aff","#ffb0e8");
 return (st>=5?G(0,c.hy-20,0,1,E(0,0,hr*1.7,hr*1.7,lg("#fffef0","#ffe9a8"),{s:"#e8b84a",w:12,p:3})+E(-190,-170,40,34,"#ffd98a",{a:.6})+E(230,-90,46,40,"#ffd98a",{a:.6})):st===4?P(`M-300 ${c.hy-190}A340 340 0 1 0 300 ${c.hy-190}A316 316 0 1 1 -300 ${c.hy-190}Z`,lg("#fffbe0","#ffd45e"),{s:GS,w:9,p:2}):"")+
 (st>=3?both(shardwing(bw*.5,-bh*.72,at5(c,0,0,.8,1,1.08),["#8fe8ff","#d0a8ff","#ffa8e0"],at5(c,0,0,4,0,-4))):"")+E(-bw*.98,-70,46,44,"#fff",S(c,1))+body(c)+
 (st>=4?P(`M${-bw*.9} ${-bh*.66}C${-bw*1.4} -60 ${-bw*1.2} -30 ${-bw*1.24} -24Q${-bw*.6} 8 0 -16Q${bw*.6} 8 ${bw*1.24} -24C${bw*1.2} -30 ${bw*1.4} -60 ${bw*.9} ${-bh*.66}L0 ${-bh*.4}Z`,lg("#e8d8ff","#a88af8"),{s:"#fff",w:9,p:2,c:"#5a3ab0"})+dots([[-90,-60,14],[84,-76,12],[0,-50,16]]):"")+feet(c)+arms(c,{r:st===1?24:-28})+
 (st===1?crystal(0,-44,52,134,0,"#7ad8ff"):st===2?ribbon(`M${-bw*.75} ${c.ny+2}Q0 ${c.ny+62} ${bw*.75} ${c.ny+2}`,"#ff9ad8",26)+crystal(0,c.ny+100,24,64,0,"#7ad8ff"):pend(c,at5(c,0,0,"#5be3ff","#a86aff","#ff7ac8"),20+st*2))+
 
 H(c,both(G(hr*.42,-hr*.66,st===1?20:13,u,P("M-54 30C-76 -110 -46 -260 4 -278C54 -256 76 -110 56 30Z",lg(tip,p.l,p.m),S(c))+P("M-26 20C-40 -90 -22 -200 4 -218C30 -200 42 -90 28 20Z",lg("#fff",p.in))+(st>=2?crystal(4,-236,26,78,0,tip):"")+(st>=3?L("M-58 -62Q0 -40 60 -62",GOLD,17):"")))+
 (st===1?"":"")+head(c,{ch:.12})+face(c,{ir:at5(c,"#3a9af0","#3a9af0","#6a6af0","#a04af0","#f04aa0"),lash:1,nose:"#ff7aa8",muz:"#fff",mw:46,mh:30})+
 (st===1?lock(c,"#9accf4","#fff",.6):st===2?lock(c,"#8ac0f4","#fff",.66)+star(hr*.5,-hr*.62,28,"#ffe066",14):st===3?crystal(0,-hr*.4,22,66,0,"#ff8ad8")+both(crystal(hr*.2,-hr*.5,14,44,24,"#8fe8ff")):crown(0,-hr*.86,72,"#a86aff",1.05)+both(flower(hr*.6,-hr*.62,38,"#ffb0e0"))))};
SP.cao=c=>{const{st,p,hr,u,bh,bw}=c;const k=at5(c,1,3,9,9,9),len0=at5(c,300,420,560,620,670),tc=at5(c,"#7ad0ff","#6ac0ff","#8aa8ff","#a88aff","#ff8ae0");
 return (st>=5?halo(0,c.hy-10,hr*1.5,"#a0e8ff",{rays:16}):"")+rep(k,i=>{const j=k===1?0:(i%2?k-1-(i>>1):i>>1),a=k===1?52:(j-(k-1)/2)*(k===3?62:20),len=len0*(1-.36*Math.abs(a)/90)*(k===1?1.1:1);return G(0,-bh*.45,a,1,P(`M-20 0C-96 ${-len*.3} -84 ${-len*.8} 6 ${-len}C74 ${-len*.8} 92 ${-len*.3} 20 0Z`,lg("#ffffff",p.l,p.d),S(c))+P(`M-62 ${-len*.62}C-56 ${-len*.84} -22 ${-len*.94} 6 ${-len}C48 ${-len*.9} 66 ${-len*.76} 70 ${-len*.6}L38 ${-len*.7}L14 ${-len*.56}L-18 ${-len*.7}Z`,lg(j%2&&st>=4?"#ffb0f0":"#dff8ff",tc),{s:drk(tc,.35),w:6,p:1})+(st>=3?crystal(2,-len*.4,15,50,0,"#7ae8ff"):""))})+
 body(c)+feet(c,{fill:st>=2?tc:p.m})+arms(c)+P(`M${-bw*.72} ${c.ny+6}L${-bw*.4} ${c.ny+76}L${-bw*.16} ${c.ny+58}L0 ${c.ny+112}L${bw*.16} ${c.ny+58}L${bw*.4} ${c.ny+76}L${bw*.72} ${c.ny+6}Z`,"#fff",S(c,1))+(st>=3?pend(c,"#5be3ff",18+st*2):st===2?crystal(0,c.ny+96,20,56,0,"#5be3ff"):"")+(st>=4?armor(c,tc,"#5be3ff"):"")+
 H(c,catEar(c,1.25,"#bfe8ff",st>=2?tc:"#8fc0e8")+head(c,{ch:.16,w:1.08,h:.88})+both(P(`M${hr*1.12} ${10*u}L${hr*1.36} ${50*u}L${hr*1.12} ${62*u}L${hr*1.24} ${104*u}L${hr*.8} ${116*u}C${hr*.9} ${80*u} ${hr*.9} ${40*u} ${hr*1.12} ${10*u}Z`,"#fff",S(c,1)))+
 P(`M0 ${-hr*.66}C${-26*u} ${-hr*.46} ${-18*u} ${-hr*.34} 0 ${-hr*.24}C${18*u} ${-hr*.34} ${26*u} ${-hr*.46} 0 ${-hr*.66}Z`,lg("#aef4ff","#3aa0f0"),{s:"#2a5aa0",w:5})+(st>=3?both(L(`M${30*u} ${-hr*.34}Q${54*u} ${-hr*.5} ${44*u} ${-hr*.64}`,tc,11*u)):"")+
 face(c,{ir:st>=5?"#d04af0":"#2a9af0",lash:1,nose:"#3a3a68",muz:"#fff",mw:56,mh:36})+both(L(`M${128*u} ${-22*u}l${24*u} ${-14*u}`,st>=3?"#ff6a9a":tc,9*u))+(st>=4?both(crystal(hr*.24,-hr*.8,20,at5(c,0,0,0,90,120),20,"#8fe8ff"))+crystal(0,-hr*.82,28,at5(c,0,0,0,130,170),0,tc):""))};
SP.sua=c=>{const{st,p,hr,u}=c;const k=at5(c,1.1,1.06,1,.96,.94),by=-430+at5(c,120,60,10,-20,-30);const cols=["#7ae0ff","#ff8ad0","#b08aff","#ffe08a"],top=st>=4?lg("#ffd8f8","#c06af0","#4a3ad0"):st===3?lg("#ffe6fa","#ff9ae0","#a86af0"):lg("#fff0fb",p.m,"#f08ad0"),o=st>=4?"#2a1a80":c.o;
 const N=at5(c,4,6,7,8,8);const tent=rep(N,i=>{const x=-150+i*300/(N-1),y=by+110,l=-y-14-Math.abs(i-(N-1)/2)*18,q=i%2?26:-26,d=`M${x} ${y}C${x+q*2} ${y+l*.3} ${x-q*2} ${y+l*.6} ${x+x*.25} ${y+l}`,cc=cols[i%(st>=3?4:2)];return L(d,drk(cc,.4),34)+L(d,cc,22)+L(d,lit(cc,.65),6)});
 const frill=both(P(`M30 ${by+90}C80 ${by+160} 20 ${by+220} 80 ${by+280}C110 ${by+240} 90 ${by+180} 130 ${by+90}Z`,lg("#fff","#ffb8ec"),{s:o,w:7,p:1}));
 return G(0,0,0,k,(st>=5?halo(0,by-40,310,"#ffd0fa",{rays:18}):"")+(st>=3?both(G(190,by+20,0,at5(c,0,0,.62,.82,.9),P("M0 0C80 -150 210 -190 270 -130C240 -110 250 -80 276 -54C230 -50 220 -20 236 20C170 10 80 40 0 40Z",lg("#d0f8ff","#a88af8"),{s:o,w:9,p:2})+L("M20 10L250 -118M30 20L240 -46M30 26L210 14","#fff",7,.7))):"")+tent+frill+
 P(`M-236 ${by+100}C-268 ${by-120} -140 ${by-240} 0 ${by-240}C140 ${by-240} 268 ${by-120} 236 ${by+100}Q200 ${by+150} 158 ${by+104}Q118 ${by+156} 78 ${by+106}Q38 ${by+158} 0 ${by+106}Q-38 ${by+158} -78 ${by+106}Q-118 ${by+156} -158 ${by+104}Q-200 ${by+150} -236 ${by+100}Z`,top,{s:o,w:9,p:3})+E(-104,by-150,58,24,"#fff",{a:.7,r:-32})+E(-168,by-80,15,20,"#fff",{a:.55,r:20})+
 (st>=2?both(E(150,by-90,22,18,"#fff",{a:.5})+E(188,by-28,14,12,"#fff",{a:.5})):"")+(st>=4?dots([[-60,by-188,18],[76,by-150,16],[176,by-116,14],[-196,by+20,12],[200,by+34,12]]):"")+
 G(0,by-(st===1?26:8),0,1.12,face(c,{ir:"#d04ac0",s:1.05,lash:1,ey:2,my:60,mouth:st===1?"open":0}))+(st===2?star(0,by-150,34):st===3?ringF(0,by-262,112,26,"#fff0a0",13):st>=4?crown(0,by-216,at5(c,0,0,0,92,110),"#4ac8ff",1.3):E(0,by-250,20,20,"#fff0fa",{s:o,w:7,p:1}))+
 (st>=5?G(0,by+150,-8,1,`<path d="M-360 -30A360 90 0 0 0 360 -30" fill="none" stroke="#7a4ad0" stroke-width="22"/><path d="M-360 -30A360 90 0 0 0 360 -30" fill="none" stroke="#fff0a0" stroke-width="12"/>`+star(-250,34,28)+star(262,30,24,"#7ae0ff")):""))};

// ===== LỬA =====
SP.rong=c=>{const{st,p,hr,u,bh,bw}=c;const wc=st>=4?["#c81e3a","#ffc23a",c.o,"#4a1a3a"]:["#e8503a","#ffb27a",c.o,"#c8402e"];const dk=st>=4?"#5a1f48":"#a82a30";
 return (st>=5?rep(9,i=>G(0,c.hy+30,(i-4)*21,1,flame(0,-hr*.75,96,300+(i%2?0:70),0,i%2?["#c81e3a","#ff7a2a","#ffd45e"]:["#7a1a5a","#e8304a","#ff9a3a"]))):"")+
 both(batwing(bw*.5,-bh*.85,at5(c,.55,.82,1.08,1.26,1.34),wc,{r:at5(c,14,2,-6,-12,-14)}))+
 P(`M${bw*.4} -60C${bw*1.6} 10 ${bw*2.3} -40 ${bw*2.05} -${150+st*14}C${bw*1.95} -110 ${bw*1.5} -100 ${bw*.6} -140Z`,lg(p.l,p.m,p.d),S(c))+flame(bw*2.04,-128-st*14,30+st*5,96+st*22,8)+
 body(c,{fill:lg(p.m,p.d)})+L(`M${-bw*.5} ${-bh*.6}Q0 ${-bh*.48} ${bw*.5} ${-bh*.6}M${-bw*.56} ${-bh*.4}Q0 ${-bh*.27} ${bw*.56} ${-bh*.4}M${-bw*.46} ${-bh*.2}Q0 ${-bh*.08} ${bw*.46} ${-bh*.2}`,"#e8a860",6,.7)+feet(c,{toe:"#fff0c8"})+arms(c)+
 (st>=4?armor(c,"#6a2a5a","#ffb52e"):"")+(st>=3?pend(c,"#ff4a3a",18+st*3):"")+
 H(c,(st>=4?both(horn(hr*.88,-hr*.2,24,100+st*8,74,"#ffe0a0",dk)):"")+both(horn(hr*.5,-hr*.72,at5(c,26,30,34,38,40),at5(c,70,110,150,195,220),24,"#fff0c0",st>=3?dk:"#e8a850"))+
 both(G(hr*1.02,hr*.02,62,u,P("M-34 20C-40 -40 -10 -90 6 -100C30 -70 44 -20 38 20Z",lg("#ffb27a","#d8403a"),S(c,1))))+head(c,{ch:.12})+
 both(P(`M${hr*1.06} ${20*u}l${-40*u} ${-14*u}l${10*u} ${30*u}ZM${hr*1.08} ${66*u}l${-36*u} ${-12*u}l${10*u} ${28*u}Z`,dk,{a:.75}))+
 face(c,{ir:st>=4?"#ffc21e":"#ff8a1e",muz:p.b,mw:76,mh:46,mouth:"open",fang:1,my:70})+both(E(16*u,56*u,5*u,6*u,p.o))+
 (st===1?flame(0,-hr*.82,30,84):flame(0,-hr*.78,at5(c,0,40,50,46,40),at5(c,0,120,160,170,190))+both(flame(hr*.2,-hr*.78,26,at5(c,0,70,100,110,120),30)))+(st>=4?crown(0,-hr*.76,74,"#ff4a3a",.8):""))};
SP.soc=c=>{const{st,p,hr,u,bh,bw}=c;const T=at5(c,.82,.98,1.14,1.28,1.36);const tail=G(bw*.5,-50,0,T,P("M0 20C120 30 260 -30 262 -190C266 -330 180 -430 60 -420C130 -390 150 -330 120 -270C90 -200 0 -190 -20 -90Z",lg("#ffd45e","#ff7a2e","#c8361e"),{s:c.o,w:9,p:3})+flame(150,-330,76,220,12)+flame(222,-210,46,150,38)+P("M40 -30C130 -40 200 -110 196 -200C190 -150 140 -110 90 -100C60 -90 44 -60 40 -30Z","#ffe9a0",{a:.85}));
 return (st>=5?`<g transform="scale(-1 1)">${tail}</g>`:"")+tail+(st>=4?G(0,0,0,1,cape(bw*.7,bw*1.6,-bh*.9,-24,"#5a3048","#2c1830","#ff7a2e")):"")+body(c)+feet(c)+
 arms(c,{r:st<=2?28:-26})+G(0,-26,0,at5(c,.86,1,1,1.1,1.16),P("M-50 -62C-52 -10 -20 10 0 18C20 10 52 -10 50 -62Z",st>=3?lg("#fff0a0","#ff8a2a"):lg("#f0b060","#b86a2a"),{s:"#5a2a10",w:7,p:1})+P("M-62 -58C-60 -106 60 -106 62 -58Q0 -40 -62 -58Z",lg("#a86a3a","#6a3a1c"),{s:"#4a2410",w:7,p:1})+L("M0 -96V-116","#4a2410",12)+(st>=3?spark(0,-22,24,"#fff"):""))+
 (st>=2?(st===2?ribbon(`M${-bw*.75} ${c.ny+2}Q0 ${c.ny+62} ${bw*.75} ${c.ny+2}`,"#e8304a",26):st===3?ribbon(`M${-bw*.75} ${c.ny+2}Q0 ${c.ny+62} ${bw*.75} ${c.ny+2}`,"#5a2a48",28):pend(c,"#ff5a2a",22)):"")+(st>=4?armor(c,"#5a3048","#ff7a2e"):"")+
 H(c,both(G(hr*.66,-hr*.62,18,u,P("M-54 34C-60 -40 -20 -100 14 -130C40 -90 66 -30 54 40Z",lg("#c8461e",p.m),S(c))+P("M-26 26C-28 -24 -4 -62 12 -80C28 -54 36 -14 28 28Z",p.in)))+head(c,{ch:.16})+P(`M${-20*u} ${-hr*.9}L${-12*u} ${-hr*.36}L0 ${-hr*.26}L${12*u} ${-hr*.36}L${20*u} ${-hr*.9}Z`,"#c8461e",{a:.75})+both(E(hr*.6,62*u,60*u,44*u,p.b,{a:.75}))+
 face(c,{ir:"#c8501e",muz:p.b,mw:58,mh:40,nose:"#5a2a20",mouth:"open"})+(st===1?"":st===2?flame(0,-hr*.84,28,84):st===3?both(L(`M${28*u} ${-46*u}h${110*u}`,"none",1))+G(0,-hr*.6,0,u,both(E(66,0,56,42,lg("#ffe066","#ff6a2a"),{s:"#4a2418",w:14,p:1})+E(50,-12,16,8,"#fff",{a:.8,r:-20}))+L("M-190 6L-122 0M190 6L122 0M-12 0H12","#4a2418",15)):
 P(`M${-hr*.5} ${-hr*.74}L${-hr*.28} ${-hr*1.24}Q0 ${-hr*1.14} ${hr*.28} ${-hr*1.24}L${hr*.5} ${-hr*.74}Q0 ${-hr*.98} ${-hr*.5} ${-hr*.74}Z`,lg("#8a4a58","#3a1c34"),{s:"#241024",w:8,p:2})+L(`M${-hr*.24} ${-hr*1.16}L${-hr*.2} ${-hr*.98}L${-hr*.3} ${-hr*.88}M${hr*.1} ${-hr*1.14}L${hr*.05} ${-hr*.98}L${hr*.2} ${-hr*.88}`,"#ff8a2a",10)+flame(0,-hr*1.1,50,at5(c,0,0,0,150,210))+both(flame(hr*.18,-hr*1.12,22,at5(c,0,0,0,70,110),22))+(st>=5?crown(0,-hr*.76,82,"#ff5a2a",.6):"")))};
SP.hoalan=c=>{const{st,p,hr,u,bh,bw}=c;const F=st>=5?["#a81e6a","#ff4a3a","#ffd45e"]:["#d8283a","#ff8a2e","#ffe36a"],k=at5(c,7,9,9,11,11);
 const mane=rep(k,i=>{const a=(i-(k-1)/2)*(300/k);const r=a*Math.PI/180;return flame(Math.sin(r)*hr*.72,c.hy-Math.cos(r)*hr*.62,at5(c,58,66,84,88,96),at5(c,110,160,220,260,290)*(i%2?1:.84),a,i%2?F:[F[1],"#ffb52e","#fff0a0"])});
 return (st>=5?halo(0,c.hy,hr*1.62,"#ff9a2e",{rays:16}):"")+(st>=4?both(flame(bw*.9,-bh*.6,70,300,58,F)+flame(bw*.9,-bh*.5,50,210,86,F)):"")+G(bw*.9,-70,40,1,flame(0,0,at5(c,34,42,52,58,60),at5(c,130,170,220,250,260),0,F))+mane+body(c)+both(rep(3,i=>L(`M${bw*.98-20} ${-70-i*36}q-18 16 -34 0`,"#c8401e",7,.6)))+feet(c,{fill:st>=2?"#5a2a3a":p.d,pad:0})+both(L("M76 -58V-24",st>=2?"#ff9a3a":"#7a2a14",7))+(st>=2?both(flame(134,-22,20,62,40,F)):"")+arms(c)+
 (st>=2?(st===2?ribbon(`M${-bw*.75} ${c.ny+2}Q0 ${c.ny+64} ${bw*.75} ${c.ny+2}`,GOLD,24)+bell(0,c.ny+58,28):pend(c,"#ff5a2a",20+st*2)):"")+(st>=4?armor(c,"#c8283a","#ffd45e"):"")+
 H(c,both(G(hr*.96,-hr*.3,58,u,P("M-34 24C-46 -34 -14 -84 2 -94C26 -76 46 -28 34 24Z",lg(p.l,p.m),S(c,1))+P("M-14 14C-20 -24 -4 -52 2 -60C14 -48 20 -20 14 14Z",p.in)))+both(st>=3?horn(hr*.34,-hr*.78,26,at5(c,0,0,120,160,190),20,"#fff6c0","#ff9a2e"):"")+head(c,{ch:.12})+(st<=2?horn(0,-hr*.84,24,at5(c,56,90),0,"#fff6c0","#ffb02e",0):"")+
 both(rep(3,i=>L(`M${hr*(.86-i*.13)} ${(-86-i*17)*u}q${-14*u} ${-16*u} ${-28*u} 0`,"#d8482a",7*u,.7)))+E(0,46*u,66*u,36*u,p.b,{s:drk(p.b,.2),w:5,p:0})+both(E(26*u,40*u,8*u,6*u,p.o))+face(c,{ir:"#f0a01e",mouth:"open",fang:1,my:78})+
 both(P(`M${50*u} ${-62*u}C${70*u} ${-104*u} ${130*u} ${-104*u} ${160*u} ${-70*u}C${120*u} ${-76*u} ${80*u} ${-70*u} ${50*u} ${-62*u}Z`,F[0]))+flame(0,-hr*.42,20*u,70*u,0,["#d8283a","#ffb52e","#fff6c0"])+(st>=4?crown(0,-hr*.8,64,"#ff3a3a",.8):""))};

// ===== HƯ KHÔNG =====
SP.ma=c=>{const{st,p,hr,u}=c;const k=at5(c,1.12,1.08,1.02,.98,.95);const fl=st>=4?lg("#ffffff","#d8c0ff","#7a4af0"):lg("#ffffff",p.m,"#b89af4"),o=st>=4?"#3a1f90":c.o;const g=lg("#ff9ae8","#7a4af0","#1c1668");
 return G(0,0,0,k,(st>=5?E(0,-330,390,390,lg("#2a1a80","#7a3ae0","#ff8ad8"),{s:"#ffe9a0",w:10,p:3,c:"#140a40"})+dots([[-250,-560,24],[240,-580,28],[-330,-380,18],[340,-330,20],[0,-690,18],[-300,-190,16],[310,-170,18]]):"")+
 (st>=3?P("M-130 -330C-250 -250 -300 -120 -320 -30Q-260 -66 -210 -20Q-160 -60 -100 -14Q-50 -50 0 -10Q50 -50 100 -14Q160 -60 210 -20Q260 -66 320 -30C300 -120 250 -250 130 -330Z",g,{s:GOLD,w:11,p:2,c:"#1a0a50"})+dots([[-230,-110,16],[236,-100,18],[-180,-60,12],[190,-190,14]]):"")+
 P("M0 -520C150 -520 226 -410 222 -270C220 -170 250 -110 268 -60C226 -48 206 -62 182 -86C166 -46 140 -22 104 -20C86 -36 74 -56 62 -74C44 -40 24 -16 -6 -14C-34 -20 -48 -46 -60 -74C-76 -46 -96 -26 -128 -26C-150 -40 -166 -62 -176 -90C-196 -66 -226 -56 -264 -70C-240 -120 -220 -170 -222 -270C-226 -410 -150 -520 0 -520Z",fl,{s:o,w:9,p:3})+
 P("M-10 -512C-30 -580 30 -610 74 -590C50 -580 44 -556 66 -506Z",fl,{s:o,w:9,p:1})+E(-108,-440,48,20,"#fff",{a:.85,r:-32})+both(G(214,-236,st===1?-50:-64,1,P("M-26 -10C-26 -40 30 -40 32 -8C36 34 24 62 2 62C-22 60 -30 30 -26 -10Z",lg("#fff",p.m),{s:o,w:8,p:1})))+
 G(0,-314,0,1.16,face(c,{ir:"#8a4af0",s:1.08,mouth:"open",my:62,blush:"#ff7ad0",brow:0}))+
 (st>=2?ribbon("M-196 -196Q0 -96 196 -196",st>=4?GOLD:"#ffcf3f",34)+(st===2?ribbon("M96 -150Q120 -110 104 -70","#ffcf3f",30):"")+star(st===2?100:0,st===2?-152:-146,st>=4?48:40,st>=4?"#ff8ae0":"#fff2a0"):star(150,-90,34,"#ffe066",14))+
 (st===2?star(-120,-486,38,"#ffe066",-18):st===3?crown(-20,-500,84,"#8a4af0",1.1,-6):st>=4?crown(0,-498,at5(c,0,0,0,104,118),"#ff5ac0",1.3):"")+
 (st>=4?both(E(312,-330,34,34,lg("#ffd0a0","#ff6a8a"),{s:"#6a2060",w:7,p:1}))+G(312,-330,-18,1,ringF(0,0,56,14,"#ffe066",6))+G(-312,-330,18,1,ringF(0,0,56,14,"#7ae0ff",6)):""))};
SP.ngua=c=>{const{st,p,hr,u,bh,bw}=c;const M=st>=5?["#2a1f98","#7a3af0","#ff5ac0","#ffd45e","#5ae0ff"]:st>=3?["#7a5af0","#ff6ac0","#ffd45e","#5ae0c8","#5aa8ff"]:["#a88af8","#ff9ad8","#8ad0ff"];
 const strand=(d,w,i)=>{const cc=M[i%M.length];return L(d,drk(cc,.42),w+11)+L(d,cc,w)+L(d,lit(cc,.55),w*.22)};
 const n=at5(c,3,4,5,5,5),sz=at5(c,.75,.92,1.1,1.25,1.35);
 const tail=G(bw*.8,-90,0,sz,rep(n,i=>strand(`M0 ${i*6}C50 ${-130+i*22} ${200-i*16} ${-130+i*26} ${186-i*18} ${-20+i*6}C${180-i*18} 20 ${200-i*18} 44 ${226-i*20} ${30+i*7}`,30,i)));
 const mane=both(rep(n,i=>{const y=-hr*.8+i*hr*.2;return strand(`M${hr*.35} ${c.hy-hr*.72}C${hr*(1.1+i*.05)} ${c.hy+y} ${hr*(1.25-i*.04)*sz} ${c.hy+y+hr*.6} ${hr*(1.34-i*.1)*sz} ${c.hy+hr*.55+i*20}`,34,i)}));
 return (st>=5?halo(0,c.hy-20,hr*1.62,"#ffd0fa",{rays:12,in:rep(12,i=>{const a=i*Math.PI/6;return spark(Math.sin(a)*hr*1.35,-Math.cos(a)*hr*1.35,16,"#fff")})}):"")+(st>=3?both(wing(bw*.45,-bh*.75,at5(c,0,0,.98,1.2,1.3),st>=5?["#8a5af8","#ffd0fa","#ffffff",c.o]:["#b090f8","#ffffff","#fff",c.o],{r:at5(c,0,0,4,-6,-10),n:st>=4?7:6,stars:st>=4})):"")+tail+mane+body(c)+feet(c,{fill:st>=3?GOLD:"#b89af0",pad:0})+arms(c)+
 (st===2?star(0,c.ny+66,34)+"":st>=3?pend(c,"#a86aff",20+st*2):"")+(st>=4?armor(c,"#a88af8","#ff8ae0"):"")+
 H(c,both(G(hr*.62,-hr*.68,20,u,P("M-40 34C-46 -30 -10 -86 8 -100C32 -76 48 -26 40 38Z",lg(p.l,p.m),S(c,1))+P("M-18 26C-22 -16 0 -50 8 -60C22 -44 26 -12 20 28Z",p.in)))+head(c,{w:1.0,ch:.06})+E(0,72*u,84*u,50*u,lg("#fff0fa","#ffd0ec"),{s:mix(c.o,"#ffffff",.35),w:5,p:0})+both(E(32*u,58*u,7*u,9*u,"#a86aa8"))+
 face(c,{ir:st>=5?"#f04ac0":"#7a4af0",lash:1,my:80,ey:-2,mouth:st>=2?"open":0})+both(star(hr*.8,58*u,13*u,"#ffe066",10))+
 G(0,-hr*.68,0,u,P("M-10 -34C-80 -40 -120 10 -104 70C-84 34 -60 26 -40 30C-50 50 -46 70 -30 84C-24 50 -4 30 24 28C60 26 84 0 78 -34Z",lg(M[1],M[0]),{s:drk(M[0],.42),w:7,p:1}))+horn(0,-hr*.72,at5(c,24,28,32,35,37),at5(c,86,130,180,215,240),0,"#fffbe0",GOLD,0)+(st===1?star(0,-hr*.72-88,28):st>=2?star(0,-hr*.72-at5(c,0,130,180,215,240),at5(c,0,24,28,32,36),"#fff2a0"):"")+(st>=4?crown(0,-hr*.7,78,"#ff5ac0",.62):""))};
SP.longngoc=c=>{const{st,p,hr,u,bh,bw}=c;const mc=st>=4?["#fff6c0","#f0a83a"]:["#e8fff0","#2a9ab0"];const o=c.o;
 // thân rồng uốn lượn phía sau
 const R=at5(c,1,1.1,1.2,1.32,1.4);const d=st===1?`M${bw*.6} -60C${bw*1.9} -10 ${bw*2.1} -150 ${bw*1.6} -200`:`M${bw*.3} -60C${bw*2.5*R*.8} 20 ${bw*2.5*R*.8} -${230*R} ${bw*1.3*R} -${300*R}C${bw*.6} -${380*R} ${bw*1.4*R} -${520*R} ${bw*1.9*R} -${500*R}`,w=at5(c,54,70,80,88,92);
 const tip=st===1?[bw*1.6,-200,-40]:[bw*1.9*R,-500*R,60];
 const coil=L(d,o,w+18)+L(d,p.m,w)+L(d,p.l,w*.4)+`<path d="${d}" fill="none" stroke="${p.d}" stroke-width="${w}" stroke-dasharray="6 30" opacity=".5"/>`;
 const tuft=G(tip[0],tip[1],tip[2],at5(c,.7,.9,1,1.15,1.25),rep(5,i=>G(0,10,(i-2)*30,1,P(petal(130-Math.abs(i-2)*18,28),lg(...mc),{s:drk(mc[1],.4),w:7,p:1}))));
 return (st>=5?halo(0,c.hy,hr*1.5,"#ffe066",{rays:16}):"")+tuft+coil+(st>=5?`<g transform="scale(-1 1)">${tuft+coil}</g>`:"")+body(c,{fill:lg(p.m,p.d)})+L(`M${-bw*.5} ${-bh*.6}Q0 ${-bh*.48} ${bw*.5} ${-bh*.6}M${-bw*.56} ${-bh*.4}Q0 ${-bh*.27} ${bw*.56} ${-bh*.4}`,"#7ac8b0",6,.8)+feet(c,{toe:"#fff6c0"})+arms(c,{r:26})+
 G(0,-bh*.36,0,1,E(0,0,at5(c,38,44,50,56,62),at5(c,38,44,50,56,62),rg("#ffffff",at5(c,"#c8f4ff","#a8e8ff","#ffc8f0","#ffe08a","#ffb0f0"),"#8a7af0"),{s:"#4a3a98",w:7,p:1})+E(-14,-18,14,9,"#fff",{r:-30})+(st>=3?both(flame(at5(c,0,0,46,52,58),10,14,50,40,["#7a5af0","#5ac8ff","#fff"])):""))+(st>=3?ribbon(`M${-bw*.72} ${c.ny}Q0 ${c.ny+58} ${bw*.72} ${c.ny}`,GOLD,20):"")+(st>=4?armor(c,"#2ab8a0","#ffe066"):"")+
 H(c,ruff(c,at5(c,9,11,13,15,17),at5(c,84,112,140,165,185),36,[mc[0],st>=4?"#ffc85a":"#7ae0e0"],0,.72)+both(G(hr*.4,-hr*.74,12,u,(()=>{const b=at5(c,"M0 10Q14 -30 8 -60","M0 10Q30 -60 14 -120M18 -56Q46 -66 56 -96","M0 10Q50 -80 26 -170M30 -66Q76 -80 90 -130","M0 10Q70 -90 40 -220M44 -76Q104 -90 128 -160M52 -146Q90 -170 92 -214","M0 10Q80 -90 50 -240M50 -76Q120 -90 146 -170M60 -146Q104 -170 106 -230M56 -180Q30 -200 14 -232");return L(b,GS,32)+L(b,GOLD,20)+L(b,"#fff6c0",6)})()))+
 both(G(hr*.98,-hr*.1,64,u,P("M-32 20C-38 -40 -8 -86 6 -96C28 -66 42 -20 36 20Z",lg(p.l,p.d),S(c,1))))+head(c,{ch:.12})+both(rep(3,i=>L(`M${hr*(.9-i*.13)} ${(-84-i*17)*u}q${-14*u} ${-16*u} ${-28*u} 0`,p.d,7*u,.6)))+E(0,48*u,74*u,42*u,lg(p.b,mix(p.b,p.m,.4)),{s:p.d,w:5,p:0})+both(E(26*u,40*u,9*u,7*u,p.o))+
 face(c,{blush:"#ffa8c8",ir:st>=4?"#f0a01e":"#1ea8a0",lash:st<3,my:78,mouth:"open",fang:1})+both(P(`M${52*u} ${-62*u}C${74*u} ${-100*u} ${130*u} ${-100*u} ${156*u} ${-66*u}C${120*u} ${-74*u} ${84*u} ${-68*u} ${52*u} ${-62*u}Z`,mc[1])+(st>=2?L(`M${70*u} ${56*u}C${130*u} ${70*u} ${170*u} ${20*u} ${(190+st*18)*u} ${70*u}S${(230+st*18)*u} ${120*u} ${(250+st*16)*u} ${80*u}`,drk(mc[1],.35),17)+L(`M${70*u} ${56*u}C${130*u} ${70*u} ${170*u} ${20*u} ${(190+st*18)*u} ${70*u}S${(230+st*18)*u} ${120*u} ${(250+st*16)*u} ${80*u}`,mc[0],9):""))+gem(0,-hr*.5,at5(c,12,16,20,22,26),"#ff6ad0")+(st>=4?crown(0,-hr*.82,66,"#2ad0a0",.9):""))+(st>=4?both(cloud(bw*1.7,-4,.8,"#d8fff4","#4ab8a8")):"")};
module.exports={SP};
