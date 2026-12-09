const {test}=require('node:test'),assert=require('node:assert/strict');
const {combinations,resolve}=require('../assets/zinx-color-mixes.js');
const rgb=h=>h.slice(1).match(/../g).map(n=>parseInt(n,16));
function lum(h){const v=rgb(h).map(n=>n/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return v[0]*.2126+v[1]*.7152+v[2]*.0722;}
function ratio(a,b){return(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);}
test('3/4/5 counts describe actual simultaneous semantic color regions',()=>{
 for(const combination of combinations){
  const three=resolve(combination.id,3),four=resolve(combination.id,4),five=resolve(combination.id,5);
  for(const mix of [three,four,five])assert.equal(new Set(Object.values(mix.regions)).size,mix.count);
  for(const key of ['main','reading','action'])assert.equal(three.regions[key],five.regions[key]);
  assert.equal(three.regions.entry,three.regions.reading);
  assert.notEqual(four.regions.entry,four.regions.reading);
  assert.equal(four.regions.output,four.regions.reading);
  assert.notEqual(five.regions.output,five.regions.reading);
 }
});
test('all region labels remain readable, including selected glass and opaque fallback',()=>{
 for(const combination of combinations)for(const count of [3,4,5]){
  const {tokens:t}=resolve(combination.id,count);
  for(const [surface,foreground] of [['main','on-main'],['detail','ink-color'],['rail-color','rail-ink'],['action-color','action-ink'],['entry-color','entry-ink'],['outcome-color','outcome-ink']])assert.ok(ratio(t[surface],t[foreground])>=4.5,`${combination.id}/${count}/${surface}`);
  assert.equal(t['rail-selected'],t['rail-ink'],'moving lens preserves label ink');
  assert.ok(ratio(t.detail,t['ink-color'])>=7,'reading copy has comfortable contrast');
  for(const alpha of [.32,.50,.70,1]){
   const glass='#'+rgb(t['rail-color']).map(v=>Math.round(v*(1-alpha)+255*alpha).toString(16).padStart(2,'0')).join('');
   assert.ok(ratio(glass,t['rail-selected'])>=4.5,`${combination.id} glass alpha ${alpha}`);
  }
  assert.ok(ratio('#FFFFFF',t['rail-selected'])>=4.5,`${combination.id} solid lens`);
 }
});
