// Bộ phận vẽ dùng chung cho hình linh thú (SVG). Gốc toạ độ: giữa hai chân, y âm là hướng lên.
let _id=0,defs={};
const reset=()=>{_id=0;defs={}};
const hex=h=>{h=h.replace("#","");if(h.length===3)h=[...h].map(x=>x+x).join("");return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const mix=(a,b,k)=>{a=hex(a);b=hex(b);return"#"+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,"0")).join("")};
const lit=(c,k)=>mix(c,"#ffffff",k),drk=(c,k)=>mix(c,"#2a1440",k);
const n=x=>Math.round(x*10)/10;
function def(key,make){if(!defs[key]){const id="d"+(_id++);defs[key]={id,s:make(id)}}return`url(#${defs[key].id})`}
// phồng mềm: sáng mép trên, tối mép dưới
function puff(size,col){const[sd,of]=[[4,5],[9,11],[18,22],[28,36]][size];return def("f"+size+col,id=>`<filter id="${id}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation="${sd}" result="b"/><feOffset in="b" dy="${-of}" result="u"/><feOffset in="b" dy="${of}" result="w"/>
<feFlood flood-color="${col}" flood-opacity=".5"/><feComposite in2="SourceAlpha" operator="in"/><feComposite in2="u" operator="out" result="s"/>
<feFlood flood-color="#fff" flood-opacity=".62"/><feComposite in2="SourceAlpha" operator="in"/><feComposite in2="w" operator="out" result="h"/>
<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="s"/><feMergeNode in="h"/></feMerge></filter>`)}
const lg=(...c)=>def("l"+c.join(),id=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${c.map((k,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${k}"/>`).join("")}</linearGradient>`);
const lh=(...c)=>def("h"+c.join(),id=>`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0">${c.map((k,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${k}"/>`).join("")}</linearGradient>`);
const rg=(...c)=>def("r"+c.join(),id=>`<radialGradient id="${id}" cx=".5" cy=".38" r=".68">${c.map((k,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${k}"/>`).join("")}</radialGradient>`);
// o: s viền, w độ dày, p cỡ phồng, c màu bóng, a độ mờ, r góc xoay
function at(fill,o={}){return`fill="${fill}"`+(o.s?` stroke="${o.s}" stroke-width="${o.w||7}" stroke-linejoin="round" stroke-linecap="round"`:"")+(o.p!=null?` filter="${puff(o.p,o.c||o.s||"#5a3060")}"`:"")+(o.a?` opacity="${o.a}"`:"")}
const two=(el,fill,o={})=>o.p!=null&&o.s?`<g${o.a?` opacity="${o.a}"`:""}>${el(at(fill,{p:o.p,c:o.c||o.s}))}${el(at("none",{s:o.s,w:o.w}))}</g>`:el(at(fill,o));
const P=(d,fill,o)=>two(a=>`<path d="${d}" ${a}/>`,fill,o);
const E=(x,y,rx,ry,fill,o={})=>two(a=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" ${a}${o.r?` transform="rotate(${o.r} ${n(x)} ${n(y)})"`:""}/>`,fill,o);
const L=(d,col,w,a)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${a?` opacity="${a}"`:""}/>`;
const G=(x,y,r,s,body,sx)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${r||0}) scale(${(sx||1)*(s||1)} ${s||1})">${body}</g>`;
const both=f=>f+`<g transform="scale(-1 1)">${f}</g>`;
const rep=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join("");

const GOLD="#ffcb3d",GS="#a8650a";
function crystal(x,y,w,h,r,c){const o=drk(c,.38);return G(x,y,r,1,
 P(`M0 ${-h}L${w} ${-h*.68}L${w*.72} 0L${-w*.72} 0L${-w} ${-h*.68}Z`,c,{s:o,w:6})+
 P(`M0 ${-h}L${-w} ${-h*.68}L${-w*.72} 0L${-w*.2} 0L${-w*.25} ${-h*.6}Z`,lit(c,.62))+P(`M0 ${-h}L${w} ${-h*.68}L${w*.3} ${-h*.6}Z`,lit(c,.35))+
 P(`M${w} ${-h*.68}L${w*.72} 0L${w*.25} 0L${w*.3} ${-h*.6}Z`,drk(c,.16))+L(`M${-w*.62} ${-h*.62}L${-w*.5} ${-h*.25}`,"#fff",w*.13,.9))}
function gem(x,y,r,c){return G(x,y,0,1,E(0,0,r*1.32,r*1.32,lg("#fff0a8",GOLD,"#e0951c"),{s:GS,w:Math.max(4,r*.16)})+E(0,0,r,r,rg(lit(c,.55),c,drk(c,.3)))+E(-r*.3,-r*.4,r*.32,r*.2,"#fff",{a:.95,r:-25})+E(r*.35,r*.45,r*.14,r*.1,"#fff",{a:.6}))}
function starD(r,k=.5,m=5){let d="";for(let i=0;i<m*2;i++){const a=i*Math.PI/m-Math.PI/2,q=i%2?r*k:r;d+=(i?"L":"M")+n(Math.cos(a)*q)+" "+n(Math.sin(a)*q)}return d+"Z"}
const star=(x,y,r,c=GOLD,rot=0,o)=>G(x,y,rot,1,P(starD(r,.54),c,o&&o.s?o:{s:/^#ff[a-f]/.test(c)?GS:drk(c,.42),w:r*.24,p:r>28?1:0}));
const spark=(x,y,r,c="#fff")=>G(x,y,0,1,P(`M0 ${-r}Q${r*.14} ${-r*.14} ${r} 0Q${r*.14} ${r*.14} 0 ${r}Q${-r*.14} ${r*.14} ${-r} 0Q${-r*.14} ${-r*.14} 0 ${-r}Z`,c));
function coin(x,y,r,rot=0){return G(x,y,rot,1,E(0,0,r,r,lg("#fff0a0",GOLD,"#f0a020"),{s:GS,w:r*.14,p:r>40?1:0})+E(0,0,r*.7,r*.7,"none",{s:"#d08a14",w:r*.09})+P(starD(r*.42,.55),"#fff6c8",{s:"#d08a14",w:r*.07}))}
function flame(x,y,w,h,r=0,c=["#ff4b2b","#ff9a2e","#ffe36a"]){const f=(w,h)=>`M0 0C${-w*1.25} 0 ${-w*1.2} ${-h*.42} ${-w*.55} ${-h*.62}C${-w*.5} ${-h*.5} ${-w*.35} ${-h*.45} ${-w*.25} ${-h*.5}C${-w*.35} ${-h*.75} ${w*.05} ${-h*.85} ${w*.12} ${-h}C${w*.4} ${-h*.8} ${w*.35} ${-h*.62} ${w*.5} ${-h*.5}C${w*.62} ${-h*.55} ${w*.65} ${-h*.62} ${w*.62} ${-h*.7}C${w*1.25} ${-h*.42} ${w*1.2} 0 0 0Z`;
 return G(x,y,r,1,P(f(w,h),c[0],{s:drk(c[0],.3),w:6})+G(0,-h*.03,0,1,P(f(w*.72,h*.72),c[1]))+G(0,-h*.05,0,1,P(f(w*.42,h*.42),c[2])))}
const petal=(len,w)=>`M0 0C${w*.9} ${-len*.15} ${w*1.15} ${-len*.75} 0 ${-len}C${-w*1.15} ${-len*.75} ${-w*.9} ${-len*.15} 0 0Z`;
// cánh phải (dùng both để có hai bên); c: [gốc, ngọn, lông nhỏ, viền]
function wing(x,y,s,c,o={}){const k=o.n||6,cols=o.cols;return G(x,y,o.r||0,s,
 rep(k,i=>{const a=28+i*(100/(k-1)),len=330-i*26-(i===0?25:0);return G(20,0,a,1,P(petal(len,44),cols?cols[i%cols.length]:lg(c[1],c[0]),{s:c[3],w:7,p:1})+L(`M0 -60L0 ${-len*.72}`,c[3],4,.3))})+
 rep(k-1,i=>G(12,0,36+i*(88/(k-2)),1,P(petal(195-i*13,36),c[2],{s:c[3],w:6,p:1})))+
 (o.stars?rep(5,i=>{const a=(38+i*20)*Math.PI/180;return star(20+Math.sin(a)*(225-i*12),-Math.cos(a)*(225-i*12),13,"#fff2a0",i*20,{})}):"")+E(28,-4,46,40,c[2],{s:c[3],w:6,p:1}))}
function batwing(x,y,s,c,o={}){return G(x,y,o.r||0,s,
 P("M0 20C60 -120 130 -215 290 -250C270 -200 285 -160 330 -120C275 -125 245 -95 262 -38C205 -62 165 -30 165 30C120 0 60 0 0 20Z",lg(c[1],c[0]),{s:c[2],w:8,p:2})+
 L("M10 10C80 -110 150 -200 285 -245M60 -70C150 -120 230 -130 318 -121M45 -40C120 -70 200 -65 256 -42",c[2],9,.75)+L("M10 10C70 -110 150 -205 285 -247",c[3]||c[0],13)+E(288,-250,13,13,"#fff0c8",{s:c[2],w:5}))}
const shardwing=(x,y,s,cs,r=0)=>G(x,y,r,s,[[35,300,44],[62,270,42],[90,220,38],[116,165,32]].map(([a,h,w],i)=>crystal(0,0,w,h,a,cs[i%cs.length])).reverse().join(""));
function horn(x,y,w,h,r,c1="#fff3cf",c2="#e8b860",bend=.35){return G(x,y,r,1,P(`M${-w} 0C${-w*.8} ${-h*.5} ${-w*.2+w*bend} ${-h*.8} ${w*bend*2} ${-h}C${w*.8} ${-h*.7} ${w} ${-h*.4} ${w} 0Q0 ${w*.45} ${-w} 0Z`,lg(c1,c2),{s:drk(c2,.45),w:6,p:1})+L(`M${-w*.78} ${-h*.22}Q0 ${-h*.12} ${w*.9} ${-h*.24}M${-w*.5} ${-h*.45}Q${w*.1} ${-h*.36} ${w*.85} ${-h*.47}`,drk(c2,.2),5,.6))}
function crown(x,y,w,g="#ff5a8a",tall=1,r=0){const h=w*.62*tall,o={s:GS,w:7,p:1};return G(x,y,r,1,
 P(`M${-w} ${-h*.1}L${-w*1.12} ${-h*.85}L${-w*.52} ${-h*.42}L0 ${-h*1.25}L${w*.52} ${-h*.42}L${w*1.12} ${-h*.85}L${w} ${-h*.1}Q0 ${h*.28} ${-w} ${-h*.1}Z`,lg("#fff0a0",GOLD,"#f0a020"),o)+
 [[-w*1.12,-h*.9],[0,-h*1.3],[w*1.12,-h*.9]].map(p=>E(p[0],p[1],w*.12,w*.12,lg("#fff6c0",GOLD),{s:GS,w:5})).join("")+E(0,-h*.32,w*.17,w*.2,rg(lit(g,.5),g),{s:GS,w:5})+both(E(w*.55,-h*.18,w*.1,w*.1,rg("#d8fbff","#4fc8f0"),{s:GS,w:4})))}
function halo(x,y,r,c,o={}){const k=o.rays||12;return G(x,y,0,1,rep(k,i=>G(0,0,i*360/k,1,i%2?E(0,-r*1.14,r*.045,r*.045,lit(c,.4),{s:drk(c,.3),w:4}):P(`M${-r*.09} ${-r*1.04}L0 ${-r*(1.3)}L${r*.09} ${-r*1.04}Z`,lg("#fff6c8",c),{s:drk(c,.35),w:5})))+
 `<circle r="${n(r)}" fill="${c}" fill-opacity=".3" stroke="${drk(c,.35)}" stroke-width="${n(r*.13)}"/><circle r="${n(r)}" fill="none" stroke="${c}" stroke-width="${n(r*.09)}"/><circle r="${n(r*1.015)}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="${n(r*.025)}"/>`+(o.in||""))}
const ringF=(x,y,rx,ry,c,w=16)=>E(x,y,rx,ry,"none",{s:drk(c,.35),w:w+9})+E(x,y,rx,ry,"none",{s:c,w})+E(x,y-w*.2,rx,ry,"none",{s:"#fffbe0",w:w*.3});
function leaf(x,y,l,r,c="#7fd06a"){return G(x,y,r,1,P(petal(l,l*.36),lg(lit(c,.35),c),{s:drk(c,.42),w:6,p:1})+L(`M0 -8L0 ${-l*.7}`,drk(c,.25),4,.6))}
function flower(x,y,r,c="#ff9ac8",r0=0,k=5){return G(x,y,r0,1,rep(k,i=>G(0,0,i*360/k,1,P(petal(r,r*.48),lg(lit(c,.45),c),{s:drk(c,.28),w:Math.max(3,r*.1)})))+E(0,0,r*.28,r*.28,"#ffe066",{s:"#c98a1a",w:3}))}
function cloud(x,y,s,c="#ffffff",o="#a9b8e8"){return G(x,y,0,s,P("M-120 0C-165 0 -165 -58 -118 -58C-112 -105 -50 -112 -32 -78C-10 -120 62 -112 66 -66C110 -78 150 -8 105 0Z",lg("#fff",c),{s:o,w:8,p:2})+L("M-85 -22C-80 -50 -48 -48 -46 -28M20 -22C24 -52 60 -50 60 -26",o,6,.7))}
function cape(w1,w2,y1,y2,c1,c2,trim){return P(`M${-w1} ${y1}C${-w1*1.3} ${y1*.6} ${-w2} ${y2-60} ${-w2*1.05} ${y2}Q${-w2*.72} ${y2-34} ${-w2*.5} ${y2+4}Q${-w2*.25} ${y2-30} 0 ${y2+2}Q${w2*.25} ${y2-30} ${w2*.5} ${y2+4}Q${w2*.72} ${y2-34} ${w2*1.05} ${y2}C${w2} ${y2-60} ${w1*1.3} ${y1*.6} ${w1} ${y1}Z`,lg(c1,c2),{s:trim||GOLD,w:15,p:2,c:drk(c2,.5)})}
// vòng cổ
const collar=(y,w,c,pend)=>P(`M${-w} ${y-14}Q0 ${y+56} ${w} ${y-14}L${w*.97} ${y+16}Q0 ${y+92} ${-w*.97} ${y+16}Z`,lg(lit(c,.25),c),{s:drk(c,.45),w:6,p:1})+(pend||"");
const bell=(x,y,r)=>E(x,y,r,r,lg("#fff0a0",GOLD,"#f0a020"),{s:GS,w:6,p:1})+L(`M${x-r*.8} ${y+r*.05}H${x+r*.8}`,GS,5)+E(x,y+r*.35,r*.2,r*.2,"#7a4408")+L(`M${x} ${y+r*.45}V${y+r*.85}`,"#7a4408",5);
const pad=(x,y,s,c,g,r=0)=>G(x,y,r,s,P("M-70 30C-80 -50 60 -80 84 26C40 52 -30 52 -70 30Z",lg(lit(c,.45),c),{s:drk(c,.5),w:8,p:1})+L("M-56 24C-10 40 40 38 72 20",GOLD,10)+(g?gem(6,-12,17,g):""));
const ribbon=(d,c,w=34)=>L(d,drk(c,.35),w+12)+L(d,c,w)+L(d,lit(c,.5),w*.3);
module.exports={reset,getDefs:()=>Object.values(defs).map(d=>d.s).join(""),mix,lit,drk,lg,lh,rg,P,E,L,G,both,rep,GOLD,GS,crystal,gem,star,spark,coin,flame,petal,wing,batwing,shardwing,horn,crown,halo,ringF,leaf,flower,cloud,cape,collar,bell,pad,ribbon,starD};
