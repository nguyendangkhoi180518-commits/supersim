// Vẽ linh thú và trứng bằng canvas: tròn mềm, dễ thương, 5 bậc tiến hóa
const TAU=Math.PI*2;
function ell(g,x,y,rx,ry,fill,stroke,lw,rot){g.beginPath();g.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),rot||0,0,TAU);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke()}}
function poly(g,pts,fill,stroke,lw){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.lineJoin="round";g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke()}}
function star(g,x,y,r,rot,fill){g.save();g.translate(x,y);g.rotate(rot||0);g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fillStyle=fill;g.fill();g.restore()}
function crystal(g,x,y,w,h,rot,col,glow){g.save();g.translate(x,y);g.rotate(rot||0);
 if(glow){g.shadowColor=col;g.shadowBlur=glow}
 const gr=g.createLinearGradient(-w,0,w,0);gr.addColorStop(0,"#ffffff");gr.addColorStop(.45,col);gr.addColorStop(1,shadeC(col,.65));
 poly(g,[[0,-h],[w,-h*.25],[w*.55,h*.55],[-w*.55,h*.55],[-w,-h*.25]],gr,"rgba(255,255,255,.7)",1.2);
 g.shadowBlur=0;g.strokeStyle="rgba(255,255,255,.55)";g.lineWidth=1;g.beginPath();g.moveTo(0,-h);g.lineTo(-w*.2,h*.55);g.moveTo(0,-h);g.lineTo(w*.25,h*.55);g.stroke();g.restore()}
function shadeC(h,k){if(h[0]!=="#")return h;const n=parseInt(h.slice(1),16),f=x=>Math.max(0,Math.min(255,Math.round(x*k)));return "rgb("+f(n>>16)+","+f((n>>8)&255)+","+f(n&255)+")"}
function flame(g,x,y,w,h,t,ph){const f=Math.sin(t*9+(ph||0))*.14;g.save();g.translate(x,y);
 const gr=g.createLinearGradient(0,0,0,-h);gr.addColorStop(0,"#ff5a2a");gr.addColorStop(.6,"#ffa63a");gr.addColorStop(1,"#fff2a0");
 g.fillStyle=gr;g.beginPath();g.moveTo(-w,0);g.bezierCurveTo(-w*1.15,-h*.5,-w*.3,-h*.62,f*w,-h*(1+f*.3));g.bezierCurveTo(w*.3,-h*.62,w*1.15,-h*.5,w,0);g.closePath();g.fill();
 g.fillStyle="rgba(255,248,180,.92)";g.beginPath();g.moveTo(-w*.5,0);g.bezierCurveTo(-w*.55,-h*.3,-w*.1,-h*.42,0,-h*.62);g.bezierCurveTo(w*.1,-h*.42,w*.55,-h*.3,w*.5,0);g.closePath();g.fill();g.restore()}
function featherWing(g,side,x,y,len,wid,rot,c1,c2,o){g.save();g.translate(x,y);g.scale(side,1);g.rotate(rot);
 const gr=g.createLinearGradient(0,0,len,0);gr.addColorStop(0,c1);gr.addColorStop(1,c2);
 for(let i=0;i<4;i++){g.save();g.rotate(-.5+i*.34);ell(g,len*.5,0,len*.5,wid*(.55+.1*(i%2)),gr,o,2);g.restore()}
 g.restore()}
function batWing(g,side,x,y,len,rot,c1,c2,o,t){g.save();g.translate(x,y);g.scale(side,1);g.rotate(rot+Math.sin(t*3)*.12);
 const gr=g.createLinearGradient(0,0,len,-len*.3);gr.addColorStop(0,c1);gr.addColorStop(1,c2);
 g.fillStyle=gr;g.strokeStyle=o;g.lineWidth=2;g.lineJoin="round";g.beginPath();g.moveTo(0,0);
 g.quadraticCurveTo(len*.3,-len*.75,len*1.05,-len*.55);g.quadraticCurveTo(len*.8,-len*.3,len*.9,-len*.1);g.quadraticCurveTo(len*.6,-len*.1,len*.62,len*.1);g.quadraticCurveTo(len*.35,0,len*.3,len*.22);g.quadraticCurveTo(len*.15,.05*len,0,0);g.closePath();g.fill();g.stroke();g.restore()}
function sparkleRing(g,R,t,col,n,rad){for(let i=0;i<n;i++){const a=t*.9+i*TAU/n,r=R*rad*(1+.08*Math.sin(t*2+i)),x=Math.cos(a)*r,y=Math.sin(a)*r*.7;
 star(g,x,y,R*.08*(1+.4*Math.sin(t*4+i*2)),t+i,col)}}

// ---- phần riêng từng loài. c={g,R,bw,bh,P,st,t} (gốc toạ độ ở tâm thân) ----
const SPX={
soi:{
 back(c){const{g,R,bh,P,st}=c;if(st>=2){for(const s of[-1,1])poly(g,[[s*R*.5,-R*bh*.55],[s*R*.78,-R*bh*1.02],[s*R*.95,-R*bh*.4]],"#a8a0b0","#5a5268",R*.05)}},
 mid(c){const{g,R,bw,bh,P,st}=c;
  for(const[x,y,r]of[[-.4,.35,.12],[.45,.15,.09],[.1,.5,.1]])ell(g,R*x,R*bh*y,R*r,R*r*.7,P.d,null);
  if(st>=2){g.strokeStyle=P.o;g.lineWidth=R*.04;g.beginPath();g.moveTo(R*.2,-R*bh*.9);g.lineTo(R*.1,-R*bh*.6);g.lineTo(R*.22,-R*bh*.45);g.stroke()}},
 top(c){const{g,R,bh,st,t}=c;
  for(const s of[-1,1]){g.save();g.translate(0,-R*bh*.97);g.rotate(s*.55);ell(g,0,-R*.17,R*.09,R*.2,"#7fd06a","#3f8a35",R*.04);g.restore()}
  if(st>=3){crystal(g,-R*.28,-R*bh-R*.2,R*.13,R*.3,-.3,"#8fe8ff",8);crystal(g,0,-R*bh-R*.32,R*.16,R*.38,0,"#ffb0e8",10);crystal(g,R*.28,-R*bh-R*.2,R*.13,R*.3,.3,"#8fe8ff",8);
   for(let i=0;i<3;i++){const a=t*1.2+i*2.1;ell(g,Math.cos(a)*R*1.15,Math.sin(a)*R*.4-R*.2,R*.07,R*.07,"#b8a58a","#5a4a33",1.5)}}}},
gau:{
 back(c){const{g,R,bh,P,st}=c;if(st>=2){const k=st>=3?1.25:1;
   poly(g,[[-R*.7,-R*bh*.4],[-R*.35*k,-R*bh*(1+.32*k)],[-R*.05,-R*bh*.8],[R*.25*k,-R*bh*(1.15+.28*k)],[R*.72,-R*bh*.4]],"#9aa0b0","#585e70",R*.05);
   if(st>=3){poly(g,[[-R*.4,-R*bh*1.22],[-R*.35,-R*bh*1.34],[-R*.2,-R*bh*1.2]],"#fff","#dfe8f8",1);poly(g,[[R*.12,-R*bh*1.4],[R*.25,-R*bh*1.5],[R*.4,-R*bh*1.36]],"#fff","#dfe8f8",1)}}},
 mid(c){const{g,R,bh,P,st}=c;ell(g,0,R*bh*.2,R*.36,R*.26,P.b,null);ell(g,0,R*bh*.08,R*.1,R*.07,"#3a2418",null);
  if(st>=2)for(const s of[-1,1])ell(g,s*R*.9,-R*.1,R*.24,R*.2,"#a8aebe","#585e70",R*.05)},
 top(c){}},
rua:{
 back(c){const{g,R,bh,st,t}=c;const gr=g.createLinearGradient(0,-R*1.2,0,R*.6);gr.addColorStop(0,st>=3?"#c9a8ff":"#c9a06a");gr.addColorStop(1,st>=3?"#7a58b8":"#8a6538");
  ell(g,0,-R*.22,R*1.22,R*1.0,gr,st>=3?"#4a3278":"#5e4020",R*.07);
  g.strokeStyle="rgba(60,35,10,.35)";g.lineWidth=R*.05;g.beginPath();g.arc(0,-R*.22,R*.62,Math.PI*1.1,Math.PI*1.9);g.stroke();g.beginPath();g.moveTo(0,-R*1.2);g.lineTo(0,-R*.8);g.moveTo(-R*.9,-R*.5);g.lineTo(-R*.62,-R*.5);g.moveTo(R*.9,-R*.5);g.lineTo(R*.62,-R*.5);g.stroke();
  if(st>=2)for(const[x,y,a]of[[-.55,-1.0,-.4],[.55,-1.0,.4],[0,-1.2,0]])poly(g,[[R*x-R*.12,R*y+R*.1],[R*x+R*.12,R*y+R*.1],[R*x+Math.sin(a)*R*.05,R*y-R*.26]],"#b8bcc8","#585e70",R*.04);
  if(st>=3){crystal(g,-R*.5,-R*1.12,R*.13,R*.3,-.3,"#8fe8ff",10);crystal(g,R*.5,-R*1.12,R*.13,R*.3,.3,"#ffb0e8",10);crystal(g,0,-R*1.35,R*.15,R*.36,0,"#fff2a0",12)}},
 mid(c){const{g,R,bh,P}=c;ell(g,0,R*bh*.3,R*.42,R*.28,P.b,null)},
 top(c){}},
meo:{
 back(c){const{g,R,bw,bh,P,st,t}=c;g.save();g.translate(R*bw*.85,R*.25);g.rotate(-.5+Math.sin(t*2.4)*.15);
  ell(g,R*.28,-R*.3,R*.2,R*.5,P.m,P.o,R*.06,-.35);ell(g,R*.42,-R*.62,R*.15,R*.18,P.l,null);g.restore();
  if(st>=3)batWing(g,-1,-R*.6,-R*.1,R*1.1,-.2,"#fff3b0","#ffc94a",P.o,t)},
 mid(c){const{g,R,bh,P}=c;ell(g,0,R*bh*.25,R*.3,R*.2,P.b,null);
  g.strokeStyle="rgba(255,255,255,.8)";g.lineWidth=R*.03;for(const s of[-1,1])for(const dy of[-.04,.06]){g.beginPath();g.moveTo(s*R*.45,R*bh*(.15+dy));g.lineTo(s*R*.78,R*bh*(.1+dy*2.2));g.stroke()}},
 top(c){const{g,R,bh,st,t}=c;ell(g,0,-R*bh*.55,R*.13,R*.13,"#ffe066","#b8860b",R*.04);ell(g,0,-R*bh*.55,R*.075,R*.075,null,"#b8860b",R*.025);
  if(st>=2){g.strokeStyle="#e0463a";g.lineWidth=R*.09;g.beginPath();g.arc(0,R*bh*.55,R*.55,.2,Math.PI-.2);g.stroke();ell(g,0,R*bh*.9,R*.09,R*.09,"#ffd23f","#a8720a",R*.03)}
  if(st>=3){poly(g,[[-R*.3,-R*bh*.95],[-R*.3,-R*bh*1.28],[-R*.15,-R*bh*1.1],[0,-R*bh*1.35],[R*.15,-R*bh*1.1],[R*.3,-R*bh*1.28],[R*.3,-R*bh*.95]],"#ffd23f","#a8720a",R*.04);sparkleRing(g,R,t,"#fff2a0",6,1.35)}}},
chuot:{
 back(c){const{g,R,P,st,t}=c;if(st>=3){poly(g,[[-R*.7,-R*.2],[-R*1.1,R*.9],[R*1.1,R*.9],[R*.7,-R*.2]],"#e0463a","#8a1a14",R*.05)}},
 mid(c){const{g,R,bw,bh,P,st,t}=c;for(const s of[-1,1])ell(g,s*R*bw*.55,R*bh*.22,R*.3,R*.27,P.l,"rgba(0,0,0,.08)",1);
  ell(g,0,R*bh*.3,R*.14,R*.11,P.b,null);
  g.fillStyle="#fff";g.strokeStyle="#a88a50";g.lineWidth=1;for(const x of[-R*.085,R*.005]){g.beginPath();g.rect(x,R*bh*.4,R*.08,R*.1);g.fill();g.stroke()}
  ell(g,R*.3,R*bh*.78,R*.18,R*.18,"#ffd23f","#a8720a",R*.04);ell(g,R*.3,R*bh*.78,R*.1,R*.1,null,"#a8720a",R*.025);
  if(st>=2){ell(g,-R*bw*.95,R*.35,R*.26,R*.3,"#c98a3e","#7a4a18",R*.05);g.strokeStyle="#7a4a18";g.lineWidth=R*.04;g.beginPath();g.arc(-R*bw*.95,R*.12,R*.12,Math.PI,0);g.stroke()}},
 top(c){const{g,R,bh,st,t}=c;if(st>=3){ell(g,0,R*bh*.62,R*.22,R*.1,"#ffd23f","#a8720a",R*.03);star(g,0,R*bh*.62,R*.1,0,"#fff");sparkleRing(g,R,t,"#ffe58a",5,1.3)}}},
ga:{
 back(c){const{g,R,P,st,t}=c;const f=Math.sin(t*3)*.12;
  if(st===1){for(const s of[-1,1])ell(g,s*R*.95,R*.1,R*.28,R*.2,P.l,P.o,R*.05,s*(.5+f))}
  else if(st===2){for(const s of[-1,1])featherWing(g,s,s*R*.7,0,R*.9,R*.2,-.5+f,"#ffe45e","#ffb020",P.o);
   for(let i=-1;i<=1;i++){g.save();g.translate(0,R*.6);g.rotate(i*.35);ell(g,0,R*.45,R*.12,R*.34,"#ffb020",P.o,R*.04);g.restore()}}
  else{for(const s of[-1,1]){featherWing(g,s,s*R*.6,-R*.05,R*1.35,R*.28,-.6+f,"#fff0a0","#ff6a2a",P.o);}
   for(let i=-2;i<=2;i++){g.save();g.translate(0,R*.55);g.rotate(i*.3);ell(g,0,R*.65,R*.12,R*.5,i%2?"#ff7a2a":"#ffc42a",P.o,R*.04);g.restore()}}},
 mid(c){const{g,R,bh}=c;poly(g,[[-R*.12,R*bh*.12],[R*.12,R*bh*.12],[0,R*bh*.34]],"#ff9a2a","#b8560a",R*.035)},
 top(c){const{g,R,bh,st,t}=c;for(let i=-1;i<=1;i++){g.save();g.translate(i*R*.12,-R*bh*.97);g.rotate(i*.35);ell(g,0,-R*.14,R*.06,R*.17,i?"#ffd23f":"#ff9a2a","#a8720a",R*.025);g.restore()}
  if(st>=3){flame(g,0,-R*bh-R*.15,R*.16,R*.45,t,0);sparkleRing(g,R,t,"#fff2a0",7,1.4)}}},
tho:{
 back(c){const{g,R,st,t}=c;if(st>=3)for(const s of[-1,1]){g.save();g.scale(s,1);g.rotate(Math.sin(t*3)*.08);g.globalAlpha=.85;
   poly(g,[[R*.5,-R*.1],[R*1.4,-R*.9],[R*1.2,-R*.1]],"rgba(180,235,255,.85)","#fff",1.5);poly(g,[[R*.5,0],[R*1.3,-R*.1],[R*1.0,R*.5]],"rgba(255,200,240,.8)","#fff",1.5);g.restore()}},
 mid(c){const{g,R,bw,bh,P,st}=c;ell(g,0,R*bh*.22,R*.1,R*.07,"#ff9ac0",null);for(const s of[-1,1])ell(g,s*R*bw*.55,R*bh*.34,R*.2,R*.14,P.l,null);
  if(st>=2)crystal(g,0,-R*bh*.58,R*.11,R*.2,0,"#ff9ad0",8)},
 top(c){const{g,R,bh,st,t}=c;for(const s of[-1,1])crystal(g,s*R*.6,-R*bh*.78-R*.6,R*.08,R*.14,s*.15,"#8fe8ff",6);if(st>=3)sparkleRing(g,R,t,"#cfeeff",6,1.35)}},
cao:{
 back(c){const{g,R,bw,P,st,t}=c;const n=st>=3?2:1;for(let k=0;k<n;k++){const s=n===2?(k?1:-1):1;g.save();g.translate(s*R*.8,R*.3);g.rotate(s*(-.55)+Math.sin(t*2+k)*.1);
   ell(g,s*R*.2,-R*.5,R*.28,R*.62,P.l,P.o,R*.06,s*.25);ell(g,s*R*.38,-R*.98,R*.2,R*.22,"#fff",null);crystal(g,s*R*.5,-R*1.12,R*.1,R*.2,s*.5,"#8fe8ff",8);g.restore()}},
 mid(c){const{g,R,bh,P,st}=c;ell(g,0,R*bh*.3,R*.38,R*.24,"#fff",null);ell(g,0,R*bh*.14,R*.09,R*.065,"#3a3a58",null);
  for(const s of[-1,1])poly(g,[[s*R*.8,R*bh*.1],[s*R*1.02,R*bh*.32],[s*R*.74,R*bh*.34]],"#fff","rgba(0,0,0,.08)",1);
  if(st>=2)crystal(g,0,R*bh*.82,R*.09,R*.15,0,"#8fe8ff",8)},
 top(c){const{g,R,bh,st,t}=c;crystal(g,0,-R*bh*.6,R*.07,R*.12,0,"#8fe8ff",6);if(st>=3)sparkleRing(g,R,t,"#e0f6ff",7,1.45)}},
sua:{
 back(c){const{g,R,P,st,t}=c;const n=st>=2?5:4,len=st>=2?1.0:.7;
  for(let i=0;i<n;i++){const x=-R*.7+i*(R*1.4/(n-1));g.beginPath();g.moveTo(x,R*.3);for(let k=1;k<=10;k++){g.lineTo(x+Math.sin(t*3+i+k*.7)*R*.11*(k/10),R*.3+k*R*len*.1)}
   g.strokeStyle=i%2?"#ff9ad0":"#9ae8ff";g.lineWidth=R*.1;g.lineCap="round";g.stroke()}
  if(st>=3){g.strokeStyle="rgba(255,255,200,.9)";g.lineWidth=R*.06;g.beginPath();g.ellipse(0,-R*.92,R*.55,R*.14,0,0,TAU);g.stroke()}},
 mid(c){const{g,R,bh}=c;for(const[x,y,r]of[[-.4,-.4,.1],[.3,-.55,.07],[.5,-.1,.08]])ell(g,R*x,R*bh*y,R*r,R*r,"rgba(255,255,255,.55)",null)},
 top(c){const{g,R,st,t}=c;if(st>=2)sparkleRing(g,R,t,"#fff",st>=3?8:4,1.3)}},
rong:{
 back(c){const{g,R,bw,P,st,t}=c;const k=[.55,.85,1.3,1.45,1.6][st-1];
  for(const s of[-1,1])batWing(g,s,s*R*.55,-R*.15,R*k,-.5+(st>=3?-.1:0),st>=3?"#ffd070":"#ff9a7a",st>=3?"#ff4a2a":"#d04a3a",P.o,c.t);
  g.save();g.translate(R*bw*.8,R*.45);g.rotate(-.3+Math.sin(t*3)*.12);g.fillStyle=P.m;g.strokeStyle=P.o;g.lineWidth=R*.06;g.beginPath();g.moveTo(0,-R*.2);g.quadraticCurveTo(R*.7,-R*.1,R*.85,-R*.45);g.quadraticCurveTo(R*.55,R*.1,0,R*.22);g.closePath();g.fill();g.stroke();
  flame(g,R*.88,-R*.42,R*.13,R*(.3+st*.12),t,1);g.restore();
  for(let i=-1;i<=1;i++)poly(g,[[i*R*.28-R*.1,-R*.75-Math.abs(i)*-R*.05],[i*R*.28+R*.1,-R*.75-Math.abs(i)*-R*.05],[i*R*.28,-R*(1.02+(i?0:.1))]],"#ffd070","#a8720a",R*.03)},
 mid(c){const{g,R,bh,P,st}=c;ell(g,0,R*bh*.32,R*.3,R*.22,P.b,null);for(const s of[-1,1])ell(g,s*R*.09,R*bh*.22,R*.025,R*.03,P.o,null);
  g.strokeStyle="rgba(200,120,60,.35)";g.lineWidth=R*.03;for(let i=0;i<3;i++){g.beginPath();g.arc(0,R*bh*(.62+i*.1),R*.3,.2,Math.PI-.2);g.stroke()}},
 top(c){const{g,R,bh,st,t}=c;for(const s of[-1,1]){g.save();g.translate(s*R*.4,-R*bh*.78);g.rotate(s*.35);poly(g,[[-R*.08,0],[R*.08,0],[0,-R*(.28+st*.06)]],"#fff0c8","#a8720a",R*.03);g.restore()}
  if(st>=3){flame(g,0,-R*bh-R*.12,R*.12,R*.4,t,2);sparkleRing(g,R,t,"#ffd070",6,1.5)}}},
soc:{
 back(c){const{g,R,bw,P,st,t}=c;g.save();g.translate(R*bw*.7,R*.35);g.rotate(Math.sin(t*2)*.06);
  const sz=[1,1.2,1.4,1.55,1.7][st-1];ell(g,R*.25,-R*.55*sz,R*.45*sz,R*.85*sz,P.m,P.o,R*.06,.3);ell(g,R*.28,-R*.5*sz,R*.25*sz,R*.6*sz,P.l,null,0,.3);
  flame(g,R*.6*sz,-R*1.15*sz,R*.17*sz,R*.5*sz,t,0);g.restore()},
 mid(c){const{g,R,bw,bh,P}=c;ell(g,0,R*bh*.28,R*.28,R*.22,P.b,null);for(const s of[-1,1])ell(g,s*R*bw*.55,R*bh*.3,R*.17,R*.12,"rgba(255,255,255,.35)",null);
  ell(g,0,R*bh*.85,R*.13,R*.16,"#b8783a","#6a4018",R*.03);ell(g,0,R*bh*.75,R*.15,R*.07,"#8a5424","#6a4018",R*.03)},
 top(c){const{g,R,bh,st,t}=c;if(st>=3)sparkleRing(g,R,t,"#ffb060",6,1.45)}},
chim:{
 back(c){const{g,R,P,st,t}=c;const f=Math.sin(t*4)*.16;
  for(let i=-1;i<=1;i++){g.save();g.translate(0,R*.45);g.rotate(i*.38);flame(g,0,R*.15,R*.13,R*(.55+(st-1)*.2),t,i);g.restore()}
  if(st===1){for(const s of[-1,1])ell(g,s*R*.98,R*.08,R*.28,R*.2,P.l,P.o,R*.05,s*(.5+f))}
  else{for(const s of[-1,1])featherWing(g,s,s*R*.7,-R*.05,R*(st===2?1.0:1.5),R*.26,-.5+f,"#ffc090",st===2?"#ff6a3a":"#ff3a2a",P.o)}},
 mid(c){const{g,R,bh}=c;poly(g,[[-R*.12,R*bh*.12],[R*.12,R*bh*.12],[0,R*bh*.34]],"#ffcc3a","#b8860a",R*.035)},
 top(c){const{g,R,bh,st,t}=c;flame(g,0,-R*bh*.96,R*.14,R*(.34+st*.1),t,0);if(st>=3)sparkleRing(g,R,t,"#ffd890",7,1.5)}},
ma:{
 back(c){const{g,R,st,t}=c;if(st>=3){g.globalAlpha=.9;poly(g,[[-R*.75,-R*.5],[-R*1.1,R*.9],[R*1.1,R*.9],[R*.75,-R*.5]],"#4a2a8a","#2a1060",R*.05);
   for(let i=0;i<7;i++)star(g,Math.cos(i*2.4)*R*.7,R*.2+Math.sin(i*1.7)*R*.5,R*.06,i,"#ffe58a");g.globalAlpha=1}},
 mid(c){const{g,R,bh,st}=c;for(const s of[-1,1])ell(g,s*R*.98,R*.12,R*.15,R*.1,c.P.m,c.P.o,R*.05,s*.5);
  if(st>=2){g.strokeStyle="#ffcf3f";g.lineWidth=R*.12;g.lineCap="round";g.beginPath();g.moveTo(-R*.55,R*bh*.45);g.quadraticCurveTo(0,R*bh*.7,R*.55,R*bh*.45);g.stroke();star(g,R*.3,R*bh*.65,R*.11,.2,"#fff2a0")}},
 top(c){const{g,R,bh,st,t}=c;if(st>=3){poly(g,[[-R*.3,-R*bh*.9],[-R*.3,-R*bh*1.2],[-R*.15,-R*bh*1.02],[0,-R*bh*1.28],[R*.15,-R*bh*1.02],[R*.3,-R*bh*1.2],[R*.3,-R*bh*.9]],"#ffd23f","#a8720a",R*.04);sparkleRing(g,R,t,"#ffe58a",7,1.4)}else if(st===2)star(g,R*.45,-R*bh*.85,R*.15,t,"#ffe58a")}},
cu:{
 back(c){const{g,R,P,st,t}=c;if(st>=3){const f=Math.sin(t*3)*.1;for(const s of[-1,1]){featherWing(g,s,s*R*.75,0,R*1.4,R*.3,-.5+f,"#5a3ad8","#1a1060",P.o);for(let i=0;i<5;i++)star(g,s*(R*.9+i*R*.2),-R*.1+Math.sin(i*2)*R*.2,R*.06,i,"#fff2a0")}}},
 mid(c){const{g,R,bw,bh,P,st}=c;for(const s of[-1,1]){ell(g,s*R*.38,-R*bh*.05,R*.36,R*.36,P.b,P.o,R*.04);ell(g,s*R*.98,R*.2,R*.2,R*.5,P.d,P.o,R*.05,s*.18)}
  g.fillStyle="rgba(255,255,255,.4)";for(let i=0;i<3;i++)ell(g,0,R*bh*(.35+i*.17),R*.2,R*.08,"rgba(255,255,255,.35)",null);
  if(st>=2)ell(g,0,-R*bh*.62,R*.1,R*.1,"#ffe58a",null)},
 top(c){const{g,R,bh,st,t}=c;if(st>=3)sparkleRing(g,R,t,"#d8c8ff",7,1.55)}},
ngua:{
 back(c){const{g,R,bw,bh,P,st,t}=c;
  g.save();g.translate(R*bw*.8,R*.35);g.rotate(-.4+Math.sin(t*2.4)*.12);
  const cols=st>=3?["#ff9ac0","#ffd070","#9aff9a","#7ad0ff","#b07bff"]:["#c8a8ff","#ff9ad0","#9ad0ff"];
  cols.forEach((col,i)=>{g.strokeStyle=col;g.lineWidth=R*.15;g.lineCap="round";g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(R*.55,-R*.35+i*R*.06,R*.7,R*.45+i*R*.05);g.stroke()});g.restore();
  if(st>=3){const f=Math.sin(t*3)*.1;for(const s of[-1,1])featherWing(g,s,s*R*.7,-R*.1,R*1.4,R*.28,-.65+f,"#ffffff","#c8b0ff",P.o)}},
 mid(c){const{g,R,bw,bh,P,st}=c;ell(g,0,R*bh*.3,R*.26,R*.2,"#ffd6ee",P.o,R*.03);for(const s of[-1,1])ell(g,s*R*.07,R*bh*.3,R*.02,R*.025,P.o,null);
  g.strokeStyle="#b890ff";g.lineWidth=R*.13;g.lineCap="round";g.beginPath();g.moveTo(-R*.45,-R*bh*.85);g.quadraticCurveTo(-R*.95,-R*bh*.3,-R*.72,R*bh*.3);g.stroke();
  g.strokeStyle="#ff9ad0";g.lineWidth=R*.07;g.beginPath();g.moveTo(-R*.4,-R*bh*.85);g.quadraticCurveTo(-R*.82,-R*bh*.3,-R*.62,R*bh*.25);g.stroke();
  if(st>=2){star(g,-R*.4,R*.1,R*.09,0,"#ffd23f");star(g,R*.45,R*.25,R*.07,.4,"#ffd23f")}},
 top(c){const{g,R,bh,st,t}=c;g.save();g.translate(0,-R*bh*.9);poly(g,[[-R*.1,R*.05],[R*.1,R*.05],[0,-R*.5]],"#fff6c0","#d8a82a",R*.035);g.strokeStyle="#ffd23f";g.lineWidth=R*.03;for(let i=1;i<4;i++){g.beginPath();g.moveTo(-R*.09*(1-i*.2),R*.05-i*R*.12);g.lineTo(R*.09*(1-i*.2),R*.05-i*R*.12+R*.04);g.stroke()}
  star(g,0,-R*.58,R*.14*(1+.15*Math.sin(t*4)),t*.5,"#fff2a0");g.restore();if(st>=3)sparkleRing(g,R,t,"#ffe0ff",8,1.5)}}
};

// ---- vẽ một linh thú. gx,gy = điểm chạm đất, size = đường kính cơ sở ----
function drawPet(g,sp,stage,gx,gy,size,o){
 o=o||{};const t=o.t||0,L=sp.look,P=sp.pal,st=stage;const R=size*[.84,1,1.14,1.24,1.34][st-1]/2,bw=L.bw,bh=L.bh;
 const float=(L.kind==="jelly"||L.kind==="ghost");
 const hop=o.hop||0,sq=o.sq||0,breathe=Math.sin(t*2.2+sp.i)*.022;
 const fl=float?Math.sin(t*2+sp.i)*R*.08+R*.28:0;
 const sx=(1-sq*.2-breathe*.5)*(o.flip?-1:1),sy=1+sq*.22+breathe;
 const footY=gy-hop-fl;
 g.save();
 // bóng
 g.save();g.globalAlpha=.26*Math.max(.35,1-(hop+fl)/(R*2.2));g.fillStyle="#000";g.beginPath();g.ellipse(gx,gy+2,R*bw*(.95-.1*Math.min(1,(hop+fl)/R)),R*.15,0,0,TAU);g.fill();g.restore();
 // hào quang bậc 3 / thần thoại
 if(st>=3||o.glow){const gc=EL[sp.el].c,rr=R*(st>=5?2.7:st>=4?2.4:st>=3?2.1:1.7),cy2=footY-R*bh;const gr=g.createRadialGradient(gx,cy2,R*.3,gx,cy2,rr);gr.addColorStop(0,gc+"88");gr.addColorStop(1,gc+"00");g.fillStyle=gr;g.fillRect(gx-rr,cy2-rr,rr*2,rr*2)}
 g.translate(gx,footY);g.scale(sx,sy);g.translate(0,-R*bh);
 const art=petArt(sp.id,st);
 if(art){const dw=R*2.7;g.drawImage(art,-dw/2,R*bh+R*.06-dw,dw,dw);tierFx(g,R,bh,st,t,sp,true);g.restore();return}
 const c={g,R,bw,bh,P,st,t,sp};const X=SPX[sp.id]||{};
 g.lineJoin="round";g.lineCap="round";
 if(X.back)X.back(c);
 drawEars(g,R,L,P,st);
 // chân
 if(!float){for(const s of[-1,1]){const step=o.walk?Math.sin(t*14+s)*R*.06:0;ell(g,s*R*bw*.4,R*bh*.9+step,R*.22,R*.13,P.d,P.o,R*.05)}}
 drawBody(g,R,bw,bh,P,L,t,sp);
 if(X.mid)X.mid(c);
 drawFace(g,R,bw,bh,P,sp,t,o);
 if(X.top)X.top(c);
 tierFx(g,R,bh,st,t,sp);
 g.restore()}
// hiệu ứng chung cho bậc 4 và 5 (giữ cả khi đã có hình thật)
function tierFx(g,R,bh,st,t,sp,art){if(st<4)return;const gc=EL[sp.el].c;
 sparkleRing(g,R,t,st>=5?"#fff6b0":gc,st>=5?10:7,st>=5?1.7:1.5);
 if(art)return;
 if(st>=5){g.save();g.translate(0,-R*bh*1.12);
  const cols=["#ff7a9c","#ffd23f","#7dffb0","#5be3ff","#c76bff"];
  for(let i=0;i<5;i++){const x=(i-2)*R*.26;star(g,x,-R*.1+Math.abs(i-2)*R*.05,R*.12+(i===2?R*.06:0),Math.sin(t*2+i)*.2,cols[i])}
  g.strokeStyle="rgba(255,246,176,.9)";g.lineWidth=R*.05;g.beginPath();g.ellipse(0,R*.2,R*.6,R*.12,0,0,TAU);g.stroke();g.restore()}
 else{g.save();g.globalAlpha=.9;g.strokeStyle=gc;g.lineWidth=R*.05;g.beginPath();g.ellipse(0,-R*bh*1.1,R*.45,R*.1,0,0,TAU);g.stroke();g.restore()}}
function drawEars(g,R,L,P,st){const ex=R*L.bw*.6,ey=-R*L.bh*.74,lw=R*.06;if(!L.ears||L.ears==="none"||L.ears==="tuft"&&false)return;
 for(const s of[-1,1]){g.save();g.translate(s*ex,ey);
  if(L.ears==="cat"){g.rotate(s*.38);poly(g,[[-R*.22,R*.16],[R*.22,R*.16],[0,-R*.4]],P.m,P.o,lw);poly(g,[[-R*.11,R*.1],[R*.11,R*.1],[0,-R*.22]],P.in,null)}
  else if(L.ears==="fox"){g.rotate(s*.28);poly(g,[[-R*.24,R*.2],[R*.24,R*.2],[0,-R*.62]],P.m,P.o,lw);poly(g,[[-R*.13,R*.14],[R*.13,R*.14],[0,-R*.42]],P.in,null);poly(g,[[-R*.07,-R*.45],[R*.07,-R*.45],[0,-R*.62]],"#3a4a68",null)}
  else if(L.ears==="bear"){ell(g,0,0,R*.21,R*.21,P.m,P.o,lw);ell(g,0,R*.02,R*.11,R*.11,P.in,null)}
  else if(L.ears==="round"){ell(g,s*R*.02,0,R*.19,R*.19,P.m,P.o,lw);ell(g,s*R*.02,R*.01,R*.1,R*.1,P.in,null)}
  else if(L.ears==="bunny"){g.rotate(s*.14);ell(g,0,-R*.4,R*.15,R*.5,P.m,P.o,lw);ell(g,0,-R*.38,R*.07,R*.36,P.in,null)}
  else if(L.ears==="tuft"){g.rotate(s*.5);poly(g,[[-R*.2,R*.18],[R*.2,R*.18],[0,-R*.4]],P.d,P.o,lw)}
  g.restore()}}
function drawBody(g,R,bw,bh,P,L,t,sp){const lw=R*.07;
 const gr=g.createLinearGradient(0,-R*bh,0,R*bh);gr.addColorStop(0,P.l);gr.addColorStop(.55,P.m);gr.addColorStop(1,P.d);
 g.fillStyle=gr;g.strokeStyle=P.o;g.lineWidth=lw;
 if(L.kind==="jelly"){g.globalAlpha=.93;g.beginPath();g.moveTo(-R*bw,R*bh*.35);g.bezierCurveTo(-R*bw*1.05,-R*bh*1.45,R*bw*1.05,-R*bh*1.45,R*bw,R*bh*.35);
  for(let i=0;i<=6;i++){const x=R*bw-i*(R*bw*2/6);g.quadraticCurveTo(x-R*bw*.17,R*bh*(.35+(i%2?.18:-.04)),x-R*bw*2/6,R*bh*.35)}g.closePath();g.fill();g.stroke();g.globalAlpha=1;return}
 if(L.kind==="ghost"){g.globalAlpha=.96;g.beginPath();g.moveTo(-R*bw,R*bh*.55);g.bezierCurveTo(-R*bw*1.05,-R*bh*1.45,R*bw*1.05,-R*bh*1.45,R*bw,R*bh*.55);
  for(let i=0;i<4;i++){const x=R*bw-i*(R*bw*2/4);g.quadraticCurveTo(x-R*bw*.25,R*bh*(1.02+Math.sin(t*3+i)*.05),x-R*bw*2/4,R*bh*.55)}g.closePath();g.fill();g.stroke();g.globalAlpha=1;
  ell(g,0,R*bh*.1,R*bw*.5,R*bh*.45,"rgba(255,255,255,.55)",null);return}
 g.beginPath();g.ellipse(0,0,R*bw,R*bh,0,0,TAU);g.fill();g.stroke();
 g.save();g.beginPath();g.ellipse(0,0,R*bw,R*bh,0,0,TAU);g.clip();
 const bl=P.b;g.fillStyle=bl;g.globalAlpha=.9;g.beginPath();g.ellipse(0,R*bh*.42,R*bw*.62,R*bh*.62,0,0,TAU);g.fill();g.globalAlpha=1;
 if(L.speckle){g.fillStyle="rgba(90,70,40,.18)";for(let i=0;i<9;i++)ell(g,Math.sin(i*5.3)*R*.7,Math.cos(i*3.7)*R*.7,R*.06+((i*7)%4)*R*.012,R*.05,"rgba(90,70,40,.2)",null)}
 g.restore();
 g.fillStyle="rgba(255,255,255,.38)";g.beginPath();g.ellipse(-R*bw*.42,-R*bh*.55,R*.2,R*.11,-.55,0,TAU);g.fill()}
function drawFace(g,R,bw,bh,P,sp,t,o){
 const id=sp.id,mood=o.mood||"normal",owl=id==="cu",big=owl?1.35:(id==="ma"||id==="sua"?1.12:1);
 const ex=R*bw*(owl?.38:.4),ey=-R*bh*(id==="sua"?.12:.02),erx=R*.15*big,ery=R*.2*big;
 const bt=(t*.8+sp.i*1.7)%4,blink=bt<.14||mood==="sleep";
 const cheekY=ey+ery*1.6;
 if(id!=="cu")for(const s of[-1,1])ell(g,s*(ex+R*.2),cheekY,R*.14,R*.085,"rgba(255,120,150,.5)",null);
 for(const s of[-1,1]){const x=s*ex;
  if(mood==="happy"){g.strokeStyle="#2a1a3a";g.lineWidth=R*.07;g.beginPath();g.arc(x,ey+ery*.3,erx*.8,Math.PI*1.1,Math.PI*1.9);g.stroke()}
  else if(blink){g.strokeStyle="#2a1a3a";g.lineWidth=R*.06;g.beginPath();g.moveTo(x-erx*.9,ey);g.quadraticCurveTo(x,ey+ery*.5,x+erx*.9,ey);g.stroke()}
  else{if(owl){ell(g,x,ey,erx*1.15,ery*1.15,"#ffe58a","#a8720a",R*.04)}
   ell(g,x,ey,erx,ery,"#241a3a",null);
   const lx=(o.lx||0)*erx*.3,ly=(o.ly||0)*ery*.25;
   ell(g,x-erx*.32+lx,ey-ery*.35+ly,erx*.42,erx*.42,"#fff",null);ell(g,x+erx*.3+lx,ey+ery*.32+ly,erx*.2,erx*.2,"rgba(255,255,255,.9)",null)}}
 // miệng
 if(id==="ga"||id==="chim"||id==="cu")return;
 const my=ey+ery*1.75;g.strokeStyle="#4a2a3a";g.lineWidth=R*.05;
 if(mood==="happy"){g.beginPath();g.ellipse(0,my,R*.13,R*.1,0,0,Math.PI);g.fillStyle="#7a2a3a";g.fill();ell(g,0,my+R*.06,R*.07,R*.04,"#ff8aa0",null)}
 else if(mood==="sleep"){g.beginPath();g.arc(0,my,R*.05,0,TAU);g.stroke()}
 else{g.beginPath();g.arc(-R*.055,my,R*.06,.1,Math.PI-.1);g.arc(R*.055,my,R*.06,.1,Math.PI-.1);g.stroke()}}

// ---- vẽ trứng ----
const EGGPAL=[
 {a:"#fff4d8",b:"#f1d9a8",o:"#a8844a",spot:"#d4a864"},
 {a:"#f2f6ff",b:"#a8bce4",o:"#5a72a8",spot:"#6a8ad0"},
 {a:"#fff0a8",b:"#f0b830",o:"#a8720a",spot:"#fff6c8"},
 {a:"#ffd6f0",b:"#9ae0ff",o:"#7a5ab8",spot:"#ffffff"}];
function eggPath(g,w,h){g.beginPath();g.moveTo(0,-h);g.bezierCurveTo(w*.9,-h,w*1.08,h*.2,w*.68,h*.8);g.bezierCurveTo(w*.42,h*1.04,-w*.42,h*1.04,-w*.68,h*.8);g.bezierCurveTo(-w*1.08,h*.2,-w*.9,-h,0,-h);g.closePath()}
const CRACK=[[-.04,-.98],[.13,-.74],[-.07,-.55],[.16,-.34],[-.1,-.14],[.12,.06],[-.08,.26],[.1,.46]];
function drawEggBody(g,tier,w,h,t){const p=EGGPAL[tier];eggPath(g,w,h);
 let gr;if(tier===3){gr=g.createLinearGradient(-w,-h,w,h);["#ffb0d8","#ffe29a","#b8ffb0","#9ae0ff","#d0a8ff"].forEach((c,i,a)=>gr.addColorStop(i/(a.length-1),c))}
 else{gr=g.createLinearGradient(0,-h,0,h);gr.addColorStop(0,p.a);gr.addColorStop(1,p.b)}
 g.fillStyle=gr;g.fill();g.save();eggPath(g,w,h);g.clip();
 if(tier===0){for(const[x,y,r]of[[-.35,-.2,.13],[.3,.1,.11],[-.1,.45,.12],[.35,-.45,.08],[-.4,.3,.07]])ell(g,w*x,h*y,w*r,w*r*.8,p.spot,null,0,.3)}
 if(tier===1){g.strokeStyle=p.spot;g.lineWidth=w*.12;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-w*1.1,-h*.5+i*h*.5);g.quadraticCurveTo(0,-h*.7+i*h*.5,w*1.1,-h*.5+i*h*.5);g.stroke()}}
 if(tier===2){for(const[x,y,r]of[[-.3,-.35,.13],[.32,-.05,.11],[-.15,.4,.12],[.3,.5,.07]])star(g,w*x,h*y,w*r*1.6,.2,p.spot)}
 if(tier===3){for(let i=0;i<6;i++)star(g,Math.sin(i*2.3+t*.5)*w*.6,Math.cos(i*1.7)*h*.7,w*.09*(1+.4*Math.sin(t*3+i)),t+i,"rgba(255,255,255,.9)")}
 g.restore();eggPath(g,w,h);g.strokeStyle=p.o;g.lineWidth=w*.07;g.lineJoin="round";g.stroke();
 g.fillStyle="rgba(255,255,255,.5)";g.beginPath();g.ellipse(-w*.38,-h*.45,w*.14,h*.2,.45,0,TAU);g.fill()}
function drawCracks(g,w,h,frac){if(frac<=0)return;const n=Math.max(2,Math.floor(CRACK.length*frac));
 for(const pass of[0,1]){g.strokeStyle=pass?"#5a3a1a":"rgba(255,240,150,.95)";g.lineWidth=w*(pass?.045:.1)*(pass?1:(.6+frac));g.lineJoin="round";g.lineCap="round";
  g.beginPath();for(let i=0;i<n;i++){const p=CRACK[i];i?g.lineTo(p[0]*w,p[1]*h):g.moveTo(p[0]*w,p[1]*h)}g.stroke();
  if(frac>.5){g.beginPath();g.moveTo(CRACK[3][0]*w,CRACK[3][1]*h);g.lineTo(CRACK[3][0]*w+w*.28,CRACK[3][1]*h+h*.05);g.stroke()}
  if(frac>.7){g.beginPath();g.moveTo(CRACK[5][0]*w,CRACK[5][1]*h);g.lineTo(-w*.3,CRACK[5][1]*h-h*.04);g.stroke()}}}
// o: {t, wob(rad), crack(0-1), glow(0-1), sq}
function drawEgg(g,tier,cx,cy,size,o){o=o||{};const t=o.t||0,w=size*.5,h=size*.62;
 g.save();g.globalAlpha=.25;g.fillStyle="#000";g.beginPath();g.ellipse(cx,cy+h*1.02,w*.85,h*.12,0,0,TAU);g.fill();g.restore();
 if(o.glow>0){const gr=g.createRadialGradient(cx,cy,w*.3,cx,cy,w*(1.6+o.glow));const gc=["#ffe9a8","#bcd4ff","#ffd23f","#ff9ad8"][tier];gr.addColorStop(0,gc+Math.floor(60+o.glow*160).toString(16).padStart(2,"0"));gr.addColorStop(1,gc+"00");g.fillStyle=gr;g.fillRect(cx-w*3,cy-w*3,w*6,w*6)}
 g.save();g.translate(cx,cy+h);g.rotate(o.wob||0);g.scale(1+(o.sq||0)*-.1,1+(o.sq||0)*.1);g.translate(0,-h);
 drawEggBody(g,tier,w,h,t);
 if(o.crack>0){g.save();eggPath(g,w,h);g.clip();drawCracks(g,w,h,o.crack);g.restore()}
 g.restore()}
// vẽ nửa vỏ trứng khi nở: half=0 nửa trên, 1 nửa dưới
function drawEggHalf(g,tier,cx,cy,size,half,rot,t){const w=size*.5,h=size*.62;g.save();g.translate(cx,cy);g.rotate(rot);g.beginPath();
 if(half===0){g.moveTo(-w*1.3,-h*1.3);g.lineTo(w*1.3,-h*1.3);g.lineTo(w*1.3,h*.12);}else{g.moveTo(-w*1.3,h*1.3);g.lineTo(w*1.3,h*1.3);g.lineTo(w*1.3,h*.12)}
 for(let i=0;i<=8;i++){const x=w*1.3-i*(w*2.6/8);g.lineTo(x,h*(.12+(i%2?.12:-.1)))}g.closePath();g.clip();
 drawEggBody(g,tier,w,h,t);g.restore()}
