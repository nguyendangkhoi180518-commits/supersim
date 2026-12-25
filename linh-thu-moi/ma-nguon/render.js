// node render.js [thư mục ra] [lọc id] [cỡ]   -> xuất PNG nền trong suốt + SVG
const fs=require("fs"),path=require("path"),vm=require("vm");
const K=require("./parts.js"),{SP}=require("./species.js"),C=require("./core.js");
const out=process.argv[2],only=(process.argv[3]||"").split(",").filter(Boolean),size=+process.argv[4]||512;
const s=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(__dirname,"../../linh-thu-mo/js/data.js"),"utf8")+";this.S=SPECIES",s);
(async()=>{const{chromium}=require("/opt/node22/lib/node_modules/playwright");const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1024,height:1024},deviceScaleFactor:size/1024});
 fs.mkdirSync(out,{recursive:true});
 for(const sp of s.S){if(only.length&&!only.includes(sp.id))continue;if(!SP[sp.id]){console.log("thieu",sp.id);continue}
  for(let st=1;st<=5;st++){K.reset();const c=C.ctx(sp.pal,st);const art=SP[sp.id](c);
   const mk=(k,tx,ty)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024"><defs>${K.getDefs()}</defs><g transform="translate(${tx} ${ty}) scale(${k})"><g id="a">${art}</g></g></svg>`;
   // đo khung thật bằng điểm ảnh để canh giữa, chân cách đáy 4%
   await pg.setContent(`<body style="margin:0;background:transparent">${mk(.6,512,760)}`);
   const m=await pg.evaluate(async()=>{const v=document.querySelector("svg"),i=new Image();i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(v.outerHTML);await i.decode();const c=document.createElement("canvas");c.width=c.height=512;const g=c.getContext("2d");g.drawImage(i,0,0,512,512);const d=g.getImageData(0,0,512,512).data;let t=512,b=0,l=512,r=0;for(let y=0;y<512;y++)for(let x=0;x<512;x++)if(d[(y*512+x)*4+3]>12){t=Math.min(t,y);b=Math.max(b,y);l=Math.min(l,x);r=Math.max(r,x)}return[t,b,l,r].map(z=>z*2)});
   if(m[0]<=0||m[2]<=0||m[3]>=1022||m[1]>=1022)console.log("CHAM KHUNG",sp.id,st,m);
   const up=(760-m[0])/.6,dn=(m[1]+2-760)/.6,half=Math.max(512-m[2],m[3]+2-512)/.6;
   const k=Math.min([1.36,1.34,1.3,1.3,1.3][st-1],(983-24)/(up+dn),(512-20)/half);
   const svg=mk(k,512,983-dn*k);
   await pg.setContent(`<body style="margin:0;background:transparent">${svg}`);
   await pg.screenshot({path:`${out}/${sp.id}-${st}.png`,omitBackground:true});
   if(process.env.SVG){fs.mkdirSync(process.env.SVG,{recursive:true});fs.writeFileSync(`${process.env.SVG}/${sp.id}-${st}.svg`,svg)}}}
 await b.close()})();
