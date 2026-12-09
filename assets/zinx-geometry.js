/* One continuous outer frame, with a shallow rounded joint between related surfaces. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.ZinxGeometry=api;
})(typeof window==='object'?window:this,function(){
  function contour(points,radius){
    let d='';
    points.forEach((b,i)=>{
      const a=points[(i+points.length-1)%points.length],c=points[(i+1)%points.length];
      const incoming=Math.hypot(a[0]-b[0],a[1]-b[1]),outgoing=Math.hypot(c[0]-b[0],c[1]-b[1]);
      const r=Math.min(Array.isArray(radius)?radius[i]:radius,incoming/2,outgoing/2);
      const enter=[b[0]+(a[0]-b[0])*r/incoming,b[1]+(a[1]-b[1])*r/incoming];
      const leave=[b[0]+(c[0]-b[0])*r/outgoing,b[1]+(c[1]-b[1])*r/outgoing];
      d+=(i?'L':'M')+enter.join(' ')+'Q'+b.join(' ')+' '+leave.join(' ');
    });return d+'Z';
  }
  function layoutFor(w,h){
    const small=w<640,pad=small?24:Math.max(32,Math.min(48,w*.038));
    let main,detail,titleBox,bottomBox,contentBox,slots;
    if(small){
      const edge=244,step=24,shoulder=Math.round(w*.60),tabsY=edge+28,slotW=(w-pad*2)/3;
      main=[[0,0],[w,0],[w,edge-step],[shoulder,edge-step],[shoulder,edge],[0,edge]];
      detail=[[0,edge],[shoulder,edge],[shoulder,edge-step],[w,edge-step],[w,h],[0,h]];
      titleBox=[pad,28,w-pad*2,135];bottomBox=[pad,176,w-pad*2,44];
      slots=[0,1,2].map(i=>({x:pad+i*slotW,y:tabsY,w:slotW,h:48}));
      contentBox=[pad,tabsY+80,w-pad*2,h-tabsY-80-28];
    }else{
      const edge=Math.round(w*.40),step=32,shoulder=h-122,start=edge+pad+16,slotW=(w-start-pad)/3;
      main=[[0,0],[edge,0],[edge,shoulder],[edge+step,shoulder],[edge+step,h],[0,h]];
      detail=[[edge,0],[w,0],[w,h],[edge+step,h],[edge+step,shoulder],[edge,shoulder]];
      titleBox=[pad,42,edge-pad*2,240];bottomBox=[pad,h-115,edge-pad*2,82];
      slots=[0,1,2].map(i=>({x:start+i*slotW,y:36,w:slotW,h:52}));
      contentBox=[start,124,w-start-pad,h-124-36];
    }
    return {small,radius:small?[0,0,0,16,16,0]:[0,0,16,16,0,0],main,detail,titleBox,bottomBox,contentBox,slots};
  }
  // The tab rail has a single uninterrupted receiving surface.
  function lensRoute(from,to){
    const stretch=Math.min(1.035,1+10/to.w);
    return [
      {x:from.x,y:from.y,sx:from.sx||1,sy:from.sy||1,offset:0},
      {x:(from.x+to.x)/2,y:(from.y+to.y)/2,sx:stretch,sy:.98,offset:.5},
      {x:to.x,y:to.y,sx:1,sy:1,offset:1}
    ];
  }
  return {contour,layoutFor,lensRoute};
});
