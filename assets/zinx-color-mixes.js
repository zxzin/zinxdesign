/* Color-count comparisons share one composition and five semantic regions. */
(function(root,factory){
  if(typeof module==='object'&&module.exports)module.exports=factory(require('./zinx-palettes.js'));
  else root.ZinxColorMixes=factory(root.ZinxPalettes);
})(typeof window==='object'?window:this,function(palettes){
  // Reading surfaces use deliberate tints of the base palette, with a stronger
  // violet tint so its role remains visible next to a saturated main surface.
  const tints={blue:'#E8EDFF',violet:'#E1D5FC',coral:'#FFE6DF',lemon:'#F6F9CC',cyan:'#D9F5F9',mint:'#D9F8EB',pink:'#FFD5E9',orange:'#FFE8D1',sky:'#D3EDFF'};
  const families=Object.fromEntries(palettes.map(p=>[p.id,{name:p.name,fill:p.main,on:p.onMain,light:tints[p.id]||p.detail,ink:p.id==='violet'?'#492577':p.ink}]));
  const blend=(a,b,t)=>'#'+a.slice(1).match(/../g).map((v,i)=>Math.round(parseInt(v,16)*(1-t)+parseInt(b.slice(1+i*2,3+i*2),16)*t).toString(16).padStart(2,'0')).join('');
  const strongInk=ink=>ink.toUpperCase()==='#FFFFFF'?ink:blend(ink,'#000000',.30);
  // The same dark label is legible on the rail and every passing glass position.
  // Violet needs a lighter receiving tone; cyan and sky retain more of their fill.
  const railTone={violet:.32,cyan:.12,sky:.12};
  const combinations=[
    {id:'blue-coral',name:'蓝紫 × 珊瑚',hues:['blue','violet','coral','lemon','cyan']},
    {id:'mint-pink',name:'薄荷 × 桃粉',hues:['mint','cyan','pink','lemon','violet']},
    {id:'orange-sky',name:'鲜橙 × 晴蓝',hues:['orange','sky','violet','mint','pink']}
  ];
  function resolve(id,count){
    const combination=combinations.find(p=>p.id===id);
    if(!combination||![3,4,5].includes(count))throw new Error('Choose a known combination and 3, 4 or 5 hues.');
    const [main,reading,action,entry,output]=combination.hues;
    const regions={main,reading,action,entry:count>=4?entry:reading,output:count>=5?output:reading};
    const a=families[main],b=families[reading],c=families[action],d=families[regions.entry],e=families[regions.output];
    return {id,count,regions,hues:[...new Set(Object.values(regions))],tokens:{main:a.fill,'on-main':strongInk(a.on),detail:b.light,'ink-color':strongInk(b.ink),'rail-color':blend(b.fill,'#FFFFFF',railTone[reading]||.12),'rail-ink':blend(b.ink,'#000000',.42),'rail-selected':blend(b.ink,'#000000',.42),'action-color':c.fill,'action-ink':strongInk(c.on),'entry-color':d.fill,'entry-ink':strongInk(d.on),'outcome-color':count>=5?e.fill:b.light,'outcome-ink':count>=5?strongInk(e.on):strongInk(b.ink),accent:d.fill,'on-accent':strongInk(d.on)}};
  }
  return {families,combinations,resolve};
});
