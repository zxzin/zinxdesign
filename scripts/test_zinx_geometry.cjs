const {test}=require('node:test');
const assert=require('node:assert/strict');
const {layoutFor,lensRoute}=require('../assets/zinx-geometry.js');
const palettes=require('../assets/zinx-palettes.js');
function inside([x,y],polygon){let result=false;for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){const [xi,yi]=polygon[i],[xj,yj]=polygon[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)result=!result;}return result;}
const corners=([x,y,w,h])=>[[x,y],[x+w,y],[x,y+h],[x+w,y+h]];
test('reading content and the whole moving lens stay on a continuous receiving surface',()=>{
 for(const [w,h] of [[288,650],[342,650],[472,650],[639,650],[640,430],[704,430],[936,430],[1172,430],[1252,430]]){
  const p=layoutFor(w,h);assert.ok(p.contentBox[2]>=230&&p.contentBox[3]>=230);
  for(const point of corners(p.contentBox))assert.ok(inside(point,p.detail),`content at ${w}: ${point}`);
  for(const from of p.slots)for(const to of p.slots){assert.ok(to.w>=44&&to.h>=44);const route=lensRoute(from,to);for(let i=1;i<route.length;i++)for(let t=0;t<=1;t+=.025){const x=route[i-1].x*(1-t)+route[i].x*t,y=route[i-1].y*(1-t)+route[i].y*t,sx=route[i-1].sx*(1-t)+route[i].sx*t,sy=route[i-1].sy*(1-t)+route[i].sy*t;const rect=[x-to.w*(sx-1)/2,y-to.h*(sy-1)/2,to.w*sx,to.h*sy];for(const point of corners(rect)){assert.ok(inside(point,p.detail),`lens at ${w}: ${point}`);assert.ok(point[0]>=p.slots[0].x-6&&point[0]<=p.slots[2].x+to.w+6,'stretch stays within the colored rail');}}}
 }
});
function lum(h){const v=h.slice(1).match(/../g).map(n=>parseInt(n,16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return v[0]*.2126+v[1]*.7152+v[2]*.0722;}
function ratio(a,b){const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
test('every palette keeps normal text legible on each designated surface',()=>{
 for(const p of palettes){for(const [back,ink] of [['main','onMain'],['detail','ink'],['accent','onAccent']])assert.ok(ratio(p[back],p[ink])>=4.5,`${p.id} ${ink}: ${ratio(p[back],p[ink])}`);assert.ok(ratio(p.ink,'#FFFFFF')>=4.5,`${p.id} action text`);}
});
