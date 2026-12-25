// Khung chibi chung: đầu to, thân tròn, mắt long lanh. Mỗi loài thêm nét riêng trong species.js
const K=require("./parts.js");const{lit,drk,lg,rg,P,E,L,G,both,mix}=K;
function ctx(pal,st){const hr=[212,204,196,190,186][st-1],bh=[168,192,220,238,250][st-1],bw=[132,136,142,146,150][st-1];
 const o=mix(pal.o,"#2a1030",.18);pal={...pal,l:mix(pal.l,pal.m,.25)};return{p:pal,st,hr,bh,bw,o,hy:-(bh+hr*.7),ny:-(bh*.86),top:-(bh+hr*1.62),u:hr/200}}
const S=(c,p=2)=>({s:c.o,w:8,p,c:c.p.o});
function body(c,x={}){const{bw:w,bh:h,p}=c,b=x.belly||p.b;return P(`M0 ${-h-30}C${w*.8} ${-h-30} ${w*1.12} ${-h*.35} ${w} ${-h*.18}C${w*.9} ${-4} ${w*.5} -8 0 -8C${-w*.5} -8 ${-w*.9} -4 ${-w} ${-h*.18}C${-w*1.12} ${-h*.35} ${-w*.8} ${-h-30} 0 ${-h-30}Z`,x.fill||lg(p.l,p.m),S(c,3))+(x.noBelly?"":E(0,-h*.42,w*.62,h*.44,b,{a:.92}))}
function feet(c,x={}){const f=x.fill||c.p.m;return both(E(76,-30,62,36,lg(lit(f,.2),f),S(c,1))+(x.pad===0?"":E(76,-22,26,15,x.toe||c.p.in,{a:.8})+E(48,-41,9,8,x.toe||c.p.in,{a:.8})+E(76,-49,9,8,x.toe||c.p.in,{a:.8})+E(104,-41,9,8,x.toe||c.p.in,{a:.8})))}
function arm(c,o={}){const y=-c.bh*.62,f=o.fill||c.p.m;return G(c.bw*.86,y,o.r==null?-28:o.r,1,P("M-34 -18C-34 -52 34 -52 36 -14C40 30 34 88 2 90C-32 90 -36 30 -34 -18Z",lg(lit(f,.22),f),S(c,1)))}
const arms=(c,o)=>both(arm(c,o));
function headD(rx,ry,ch){return`M0 ${-ry}C${rx*.62} ${-ry} ${rx*.98} ${-ry*.5} ${rx} ${ry*.08}C${rx*(1+ch)} ${ry*.62} ${rx*.62} ${ry} 0 ${ry}C${-rx*.62} ${ry} ${-rx*(1+ch)} ${ry*.62} ${-rx} ${ry*.08}C${-rx*.98} ${-ry*.5} ${-rx*.62} ${-ry} 0 ${-ry}Z`}
function head(c,x={}){return P(headD(c.hr*(x.w||1.1),c.hr*(x.h||.92),x.ch==null?.05:x.ch),x.fill||lg(c.p.l,mix(c.p.l,c.p.m,.6),c.p.m),S(c,3))+E(-c.hr*.42,-c.hr*.66,c.hr*.2,c.hr*.085,"#fff",{a:.55,r:-24})}
// mắt: iris màu riêng từng loài
function eye(c,x,y,s,ir,o={}){const u=c.u*s,rx=43*u,ry=54*u,dk="#2b1838";
 return E(x,y,rx,ry,dk)+E(x,y+7*u,rx*.84,ry*.8,lg(drk(ir,.55),ir,lit(ir,.45)))+E(x,y+3*u,rx*.45,ry*.5,"#20102c")+P(`M${x-rx*.55} ${y+ry*.5}Q${x} ${y+ry*.92} ${x+rx*.55} ${y+ry*.5}Q${x} ${y+ry*.68} ${x-rx*.55} ${y+ry*.5}Z`,"#fff",{a:.55})+
 E(x-rx*.3,y-ry*.38,rx*.38,ry*.32,"#fff")+E(x+rx*.36,y+ry*.24,rx*.17,ry*.14,"#fff",{a:.95})+
 (o.lash?L(`M${x+(x>0?1:-1)*rx*.8} ${y-ry*.6}l${(x>0?1:-1)*20*u} ${-15*u}M${x+(x>0?1:-1)*rx} ${y-ry*.25}l${(x>0?1:-1)*21*u} ${-6*u}`,dk,8*u):"")}
function face(c,o={}){const u=c.u,ex=(o.ex||84)*u,ey=(o.ey==null?12:o.ey)*u,s=o.s||1,ir=o.ir||"#8a5a2a",my=(o.my||74)*u;let r="";
 r+=both(E((ex/u+46)*u,ey+58*u,33*u,20*u,o.blush||"#ff7a9c",{a:.5}));
 r+=eye(c,-ex,ey,s,ir,o)+eye(c,ex,ey,s,ir,o);
 if(o.brow!==0)r+=both(L(`M${ex-24*u} ${ey-70*u*s+(c.st>=4?6:0)}Q${ex+4*u} ${ey-84*u*s} ${ex+28*u} ${ey-(c.st>=4?78:68)*u*s}`,c.o,8*u,.75));
 if(o.muz)r+=E(0,my+4*u,(o.mw||58)*u,(o.mh||42)*u,o.muz,{a:.95});
 if(o.nose)r+=P(`M${-17*u} ${my-24*u}Q0 ${-34*u+my} ${17*u} ${my-24*u}Q${13*u} ${my-6*u} 0 ${my-4*u}Q${-13*u} ${my-6*u} ${-17*u} ${my-24*u}Z`,o.nose)+E(-5*u,my-23*u,5*u,3*u,"#fff",{a:.8});
 if(o.beak){const b=o.beak;r+=P(`M${-30*u} ${my-22*u}Q0 ${my-52*u} ${30*u} ${my-22*u}Q${22*u} ${my+12*u} 0 ${my+24*u}Q${-22*u} ${my+12*u} ${-30*u} ${my-22*u}Z`,lg(lit(b,.4),b),{s:drk(b,.45),w:6*u,p:0})+L(`M${-24*u} ${my-12*u}Q0 ${my+6*u} ${24*u} ${my-12*u}`,drk(b,.4),5*u)}
 else if(o.mouth==="open")r+=P(`M${-27*u} ${my+2*u}Q0 ${my+14*u} ${27*u} ${my+2*u}Q${24*u} ${my+40*u} 0 ${my+40*u}Q${-24*u} ${my+40*u} ${-27*u} ${my+2*u}Z`,"#8a2a44",{s:"#4a1a34",w:6*u})+E(0,my+31*u,14*u,8*u,"#ff8aa4")+(o.fang?both(P(`M${12*u} ${my+7*u}l${6*u} ${13*u}l${6*u} ${-15*u}Z`,"#fff")):"");
 else r+=L(`M${-26*u} ${my+4*u}Q${-14*u} ${my+20*u} 0 ${my+5*u}Q${14*u} ${my+20*u} ${26*u} ${my+4*u}`,"#4a2438",7*u);
 return r}
module.exports={ctx,S,body,feet,arm,arms,head,headD,face,eye};
