// Trang trí cảnh mỏ: mỗi khu có phong cảnh riêng (nền xa + cảnh gần), chuyển động nhẹ cho bắt mắt.
// Dùng các biến của game.js (g, W, H, time, groundY) lúc chạy.
const pr=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const hx2=a=>Math.round(Math.max(0,Math.min(1,a))*255).toString(16).padStart(2,"0");
function glowDot(x,y,r,col,a){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col+hx2(a));gr.addColorStop(1,col+"00");g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
function tri(x,y,w,h,fill){g.fillStyle=fill;g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x,y+h);g.lineTo(x+w/2,y);g.closePath();g.fill()}
function cloud(x,y,s,fill){g.fillStyle=fill;g.beginPath();for(const[dx,dy,r]of[[0,0,.5],[.45,.1,.4],[-.45,.1,.38],[.9,.2,.3],[-.9,.2,.28]])g.arc(x+dx*s,y+dy*s,r*s,0,TAU);g.fill()}
function mushroom(x,y,w,h,cap,spot,glow){g.fillStyle="rgba(255,245,230,.92)";g.beginPath();g.moveTo(x-w*.14,y);g.quadraticCurveTo(x-w*.1,y-h*.5,x-w*.12,y-h*.7);g.lineTo(x+w*.12,y-h*.7);g.quadraticCurveTo(x+w*.1,y-h*.5,x+w*.14,y);g.closePath();g.fill();
 if(glow)glowDot(x,y-h*.75,w*1.1,glow,.5);
 g.fillStyle=cap;g.beginPath();g.ellipse(x,y-h*.72,w*.5,h*.3,0,Math.PI,TAU);g.closePath();g.fill();
 g.fillStyle=spot;for(const[a,b,r]of[[-.22,-.82,.07],[.1,-.92,.09],[.26,-.78,.06]]){g.beginPath();g.arc(x+a*w,y+b*h*.9+h*.15,r*w,0,TAU);g.fill()}}
const DECOR_BACK=[
 // 0 Hang Tinh Thể: nhũ đá + cụm pha lê lớn
 (zn,gy)=>{for(let i=0;i<9;i++){const x=(i+.3+pr(i,1)*.5)/9*W;tri(x,-2,W*.05,H*(.05+pr(i,2)*.1),zn.far)}
  for(let i=0;i<4;i++){const x=W*(.1+i*.27+pr(i,3)*.06),s=H*(.03+pr(i,4)*.02),c=zn.bgc[i%4];glowDot(x,gy-s*2,s*5,c,.35);crystal(g,x,gy-s*1.2,s*.8,s*2.2,pr(i,5)*.4-.2,c,10);crystal(g,x+s*1.1,gy-s*.7,s*.5,s*1.3,.3,zn.bgc[(i+1)%4],8)}},
 // 1 Rừng Ngọc Lục Bảo: thân cây, dây leo đung đưa, đom đóm
 (zn,gy)=>{for(let i=0;i<6;i++){const x=(i+.4)/6*W+pr(i,1)*20,w=W*(.04+pr(i,2)*.03);g.fillStyle="rgba(6,40,36,.7)";g.fillRect(x-w/2,H*.05,w,gy-H*.05);g.fillStyle="rgba(20,90,70,.55)";g.beginPath();g.ellipse(x,H*.06,w*2.2,H*.05,0,0,TAU);g.fill()}
  g.strokeStyle="rgba(80,200,130,.55)";g.lineWidth=3;for(let i=0;i<7;i++){const x=(i+.5)/7*W,L=H*(.12+pr(i,3)*.16);g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+Math.sin(time*1.2+i)*12,L*.4,x-Math.sin(time*1.1+i)*12,L*.7,x+Math.sin(time+i)*8,L);g.stroke();glowDot(x+Math.sin(time+i)*8,L,10,"#8affc0",.6)}
  for(let i=0;i<10;i++){const x=(pr(i,6)+Math.sin(time*.3+i)*.04)*W,y=H*(.2+pr(i,7)*.4)+Math.sin(time*.9+i*2)*10;glowDot(x,y,14,"#e8ff8a",.35+.3*Math.sin(time*3+i))}},
 // 2 Núi Băng Giá: cực quang + đỉnh băng
 (zn,gy)=>{for(let b=0;b<3;b++){const cols=["#5bffb0","#5be3ff","#c76bff"],c=cols[b];g.beginPath();g.moveTo(0,H*.05);for(let x=0;x<=W;x+=W/16)g.lineTo(x,H*(.1+b*.05)+Math.sin(x*.012+time*.5+b*2)*H*.04);for(let x=W;x>=0;x-=W/16)g.lineTo(x,H*(.26+b*.05)+Math.sin(x*.01+time*.4+b)*H*.05);g.closePath();const gr=g.createLinearGradient(0,H*.05,0,H*.35);gr.addColorStop(0,c+"00");gr.addColorStop(.4,c+"44");gr.addColorStop(1,c+"00");g.fillStyle=gr;g.fill()}
  for(let i=0;i<6;i++){const x=(i+.5)/6*W;tri(x,gy-H*(.1+pr(i,1)*.1),W*.2,H*(.1+pr(i,1)*.1),"rgba(180,220,255,.2)")}},
 // 3 Hồ Dung Nham: núi lửa + ánh nham thạch
 (zn,gy)=>{const vx=W*.72;glowDot(vx,gy-H*.2,H*.28,"#ff7a3a",.45);g.fillStyle="#2a0c0c";g.beginPath();g.moveTo(vx-W*.28,gy);g.lineTo(vx-W*.05,gy-H*.2);g.lineTo(vx+W*.05,gy-H*.2);g.lineTo(vx+W*.28,gy);g.closePath();g.fill();
  g.fillStyle="#ff7a3a";g.beginPath();g.moveTo(vx-W*.05,gy-H*.2);g.quadraticCurveTo(vx,gy-H*.17+Math.sin(time*3)*3,vx+W*.05,gy-H*.2);g.lineTo(vx+W*.03,gy-H*.17);g.lineTo(vx-W*.03,gy-H*.15);g.closePath();g.fill();
  for(let i=0;i<5;i++){const t=(time*.5+i/5)%1;glowDot(vx+(i-2)*W*.03+Math.sin(i*3)*10,gy-H*.2-t*H*.25,8,"#ffc88a",1-t)}},
 // 4 Thiên Hà Hư Không: tinh vân, hành tinh, sao nhấp nháy
 (zn,gy)=>{glowDot(W*.3,H*.2,H*.3,"#8a5aff",.35);glowDot(W*.75,H*.3,H*.25,"#ff6ac8",.3);
  for(let i=0;i<40;i++){const a=.4+.6*Math.abs(Math.sin(time*(1+pr(i,1)*2)+i));g.fillStyle="rgba(255,255,255,"+a*.8+")";g.beginPath();g.arc(pr(i,2)*W,pr(i,3)*gy*.8,.8+pr(i,4)*1.6,0,TAU);g.fill()}
  const px=W*.78,py=H*.16,pr0=H*.06;const gr=g.createRadialGradient(px-pr0*.3,py-pr0*.3,2,px,py,pr0);gr.addColorStop(0,"#ffd0f0");gr.addColorStop(1,"#7a4ac8");g.fillStyle=gr;g.beginPath();g.arc(px,py,pr0,0,TAU);g.fill();g.strokeStyle="rgba(255,230,255,.7)";g.lineWidth=3;g.beginPath();g.ellipse(px,py,pr0*1.7,pr0*.4,-.4,0,TAU);g.stroke()},
 // 5 Rừng Nấm Phát Quang
 (zn,gy)=>{const cols=["#ff7ad9","#7affd9","#9a7aff","#ffe066"];for(let i=0;i<5;i++){const x=(i+.5)/5*W+(pr(i,1)-.5)*20,h=H*(.22+pr(i,2)*.16),w=W*(.16+pr(i,3)*.08);mushroom(x,gy,w,h,cols[i%4]+"cc","rgba(255,255,255,.7)",cols[i%4])}},
 // 6 Sa Mạc Vàng Kim: mặt trời, cồn cát, kim tự tháp
 (zn,gy)=>{glowDot(W*.7,H*.22,H*.35,"#ffd23f",.5);g.fillStyle="#ffe58a";g.beginPath();g.arc(W*.7,H*.22,H*.07,0,TAU);g.fill();
  tri(W*.25,gy-H*.16,W*.3,H*.16,"#a8584a");tri(W*.42,gy-H*.1,W*.2,H*.1,"#b8684a");
  for(let k=0;k<2;k++){g.fillStyle=k?"#c87a50":"#a85a48";g.beginPath();g.moveTo(0,gy);for(let x=0;x<=W+10;x+=10)g.lineTo(x,gy-H*(.03+k*.03)-Math.sin(x*(.012+k*.006)+k*2)*H*.03);g.lineTo(W,gy);g.closePath();g.fill()}},
 // 7 Đáy Biển San Hô: tia nắng, cá bơi
 (zn,gy)=>{for(let i=0;i<5;i++){const x=(i+.2)/5*W+Math.sin(time*.4+i)*14;g.fillStyle="rgba(180,240,255,"+(.07+.04*Math.sin(time+i))+")";g.beginPath();g.moveTo(x,0);g.lineTo(x+W*.07,0);g.lineTo(x+W*.22,gy);g.lineTo(x+W*.06,gy);g.closePath();g.fill()}
  for(let i=0;i<4;i++){const dir=i%2?1:-1,x=((time*(.03+pr(i,1)*.03)*dir+pr(i,2))%1+1)%1*(W+120)-60,y=H*(.15+pr(i,3)*.35)+Math.sin(time*2+i)*8,s=H*.018*(1+pr(i,4));g.fillStyle=["#ff9a5a","#ffe066","#9ae8ff","#ff9ad0"][i];g.beginPath();g.ellipse(x,y,s*1.6,s,0,0,TAU);g.fill();g.beginPath();g.moveTo(x-dir*s*1.4,y);g.lineTo(x-dir*s*2.4,y-s*.8);g.lineTo(x-dir*s*2.4,y+s*.8);g.closePath();g.fill()}},
 // 8 Thành phố Mây Kẹo: mây, kẹo mút
 (zn,gy)=>{for(let i=0;i<4;i++){const x=((time*.01*(1+i*.3)+pr(i,1))%1)*(W+300)-150;cloud(x,H*(.08+pr(i,2)*.22),H*(.07+pr(i,3)*.04),"rgba(255,255,255,.85)")}
  for(let i=0;i<5;i++){const x=(i+.5)/5*W,h=H*(.16+pr(i,4)*.1),r=H*.045,y=gy-h;g.strokeStyle="#fff";g.lineWidth=5;g.beginPath();g.moveTo(x,gy);g.lineTo(x,y);g.stroke();g.fillStyle=["#ff6ab0","#7ae8ff","#fff07a","#a0ff9a","#ff9a6a"][i];g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.strokeStyle="rgba(255,255,255,.85)";g.lineWidth=3;g.beginPath();for(let a=0;a<12;a+=.3)g.lineTo(x+Math.cos(a+time*.3)*r*a/12,y+Math.sin(a+time*.3)*r*a/12);g.stroke()}},
 // 9 Tinh Cầu Cầu Vồng: cầu vồng lớn + sao
 (zn,gy)=>{const cols=["#ff5a5a","#ff9a3a","#ffe066","#7dffb0","#5be3ff","#7a8aff","#c76bff"],cx=W/2,cy=gy+H*.05;g.lineWidth=H*.016;for(let i=0;i<7;i++){g.strokeStyle=cols[i]+"aa";g.beginPath();g.arc(cx,cy,W*.46-i*H*.016,Math.PI,TAU);g.stroke()}
  for(let i=0;i<24;i++){const a=.4+.6*Math.abs(Math.sin(time*1.4+i));star(g,pr(i,1)*W,pr(i,2)*gy*.75,2+pr(i,3)*4,time*.5+i,"rgba(255,255,255,"+a+")")}
  for(let i=0;i<4;i++)crystal(g,W*(.15+i*.23),H*(.2+pr(i,5)*.2)+Math.sin(time*1.3+i)*8,H*.02,H*.045,Math.sin(time+i)*.3,cols[(i*2)%7],10)}];
const DECOR_FRONT=[
 (zn,gy)=>{for(let i=0;i<7;i++){const x=W*(.05+i*.15)+pr(i,1)*20;crystal(g,x,gy+H*.01,H*.012,H*.03+pr(i,2)*H*.02,pr(i,3)*.5-.25,zn.bgc[i%4],6)}},
 (zn,gy)=>{g.fillStyle="#2f8a5a";for(let i=0;i<18;i++){const x=W*(i/18)+pr(i,1)*14,h=H*(.018+pr(i,2)*.022);g.beginPath();g.moveTo(x-5,gy+3);g.quadraticCurveTo(x+Math.sin(time*2+i)*3,gy-h*.6,x+Math.sin(time*2+i)*5,gy-h);g.quadraticCurveTo(x+4,gy-h*.4,x+5,gy+3);g.fill()}},
 (zn,gy)=>{for(let i=0;i<8;i++){const x=W*(.04+i*.13)+pr(i,1)*20;tri(x,gy+2,W*.035,-H*(.025+pr(i,2)*.03),"rgba(210,240,255,.85)")}},
 (zn,gy)=>{g.strokeStyle="rgba(255,150,60,"+(.55+.25*Math.sin(time*3))+")";g.lineWidth=3;for(let i=0;i<7;i++){const x=W*(i/7)+pr(i,1)*20;g.beginPath();g.moveTo(x,gy+6);g.lineTo(x+W*.03,gy+H*.03);g.lineTo(x-W*.01,gy+H*.06);g.stroke()}
  for(let i=0;i<5;i++){const t=(time*.7+pr(i,2))%1;glowDot(W*(.1+i*.2),gy+H*.02-t*H*.1,6+t*4,"#ffb060",1-t)}},
 (zn,gy)=>{for(let i=0;i<5;i++){const x=W*(.08+i*.21),y=gy+H*.02+Math.sin(time*1.5+i)*5;g.fillStyle="rgba(120,90,200,.85)";g.beginPath();g.ellipse(x,y,W*.05,H*.012,0,0,TAU);g.fill();glowDot(x,y-6,16,"#c8a8ff",.45)}},
 (zn,gy)=>{const cols=["#ff7ad9","#7affd9","#ffe066","#9a7aff"];for(let i=0;i<6;i++)mushroom(W*(.06+i*.17)+pr(i,1)*12,gy+H*.025,W*.07,H*.05,cols[i%4],"rgba(255,255,255,.8)",cols[i%4])},
 (zn,gy)=>{g.fillStyle="#6a9a3a";for(let i=0;i<3;i++){const x=W*(.12+i*.38)+pr(i,1)*20,h=H*(.05+pr(i,2)*.03);g.fillRect(x-4,gy-h+6,8,h);g.fillRect(x-14,gy-h*.75,5,h*.4);g.fillRect(x-14,gy-h*.4,14,4);g.fillRect(x+9,gy-h*.6,5,h*.35);g.fillRect(x,gy-h*.28,14,4)}},
 (zn,gy)=>{const cols=["#ff7a9a","#ff9a5a","#c76bff","#ff6ab0"];for(let i=0;i<7;i++){const x=W*(.05+i*.15)+pr(i,1)*14,h=H*(.03+pr(i,2)*.035);g.strokeStyle=cols[i%4];g.lineWidth=4;g.lineCap="round";g.beginPath();g.moveTo(x,gy+4);g.lineTo(x+Math.sin(time*1.6+i)*3,gy-h);g.moveTo(x+Math.sin(time*1.6+i)*3,gy-h*.6);g.lineTo(x+10,gy-h*.9);g.moveTo(x+Math.sin(time*1.6+i)*3,gy-h*.5);g.lineTo(x-9,gy-h*.8);g.stroke()}},
 (zn,gy)=>{for(let i=0;i<9;i++){const x=W*(.04+i*.11)+pr(i,1)*10;g.fillStyle=["#ff6ab0","#7ae8ff","#fff07a","#a0ff9a"][i%4];g.beginPath();g.arc(x,gy+3,H*.015+pr(i,2)*H*.01,Math.PI,TAU);g.fill()}},
 (zn,gy)=>{for(let i=0;i<8;i++){const x=W*(.05+i*.13)+pr(i,1)*12,y=gy+H*.012+Math.sin(time*2+i)*3;star(g,x,y-6,H*.014+pr(i,2)*H*.01,time*.6+i,["#ff7a9c","#ffd23f","#7dffb0","#5be3ff"][i%4])}}];
function drawDecor(back){const zi=S.zone,zn=ZONES[zi],gy=groundY(),fn=(back?DECOR_BACK:DECOR_FRONT)[zi];if(fn){g.save();fn(zn,gy);g.restore()}}
