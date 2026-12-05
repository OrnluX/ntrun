'use strict';
const assert=require('node:assert/strict');
const M=require('../model.js');
let count=0;
function check(value){assert.ok(value);count++;}
function eq(a,b){assert.deepEqual(a,b);count++;}
function bad(fn){assert.throws(fn);count++;}
let s=M.initial();check(M.valid(s));eq(s.scenario,'warm');eq(s.stat,'p50');eq(s.shells,Object.keys(M.shells));
for(const [metric,m] of Object.entries(M.metrics)){
  s=M.reduce(s,{type:'metric',value:metric});eq(s.scenario,Object.keys(m.scenarios)[0]);check(m.stats.length?m.stats.includes(s.stat):s.stat===null);
  for(const scenario of Object.keys(m.scenarios)){s=M.reduce(s,{type:'scenario',value:scenario});eq(s.scenario,scenario);}
  for(const stat of m.stats){s=M.reduce(s,{type:'stat',value:stat});eq(s.stat,stat);}
  bad(()=>M.reduce(s,{type:'scenario',value:'invalid'}));bad(()=>M.reduce(s,{type:'stat',value:'invalid'}));
  for(const shell of Object.keys(M.shells)){const r=M.result(s,shell);eq(r.value,null);eq(r.available,false);eq(r.raw,null);check(Object.values(r.fields).every(v=>v===null));}
}
eq(s.stat,null);bad(()=>M.reduce(s,{type:'stat',value:'p50'}));s=M.reduce(s,{type:'metric',value:'startup'});eq(s.stat,'p50');
s=M.reduce(s,{type:'inspect',value:'ntrun'});eq(s.inspector,'ntrun');s=M.reduce(s,{type:'shell',value:'ntrun'});eq(s.inspector,null);check(!s.shells.includes('ntrun'));bad(()=>M.reduce(s,{type:'inspect',value:'ntrun'}));
s=M.reduce(s,{type:'shell',value:'ntrun'});eq(s.shells,Object.keys(M.shells));
for(const shell of Object.keys(M.shells))s=M.reduce(s,{type:'shell',value:shell});eq(s.shells,[]);
for(const view of Object.keys(M.views)){s=M.reduce(s,{type:'view',value:view});eq(s.view,view);}
s=M.reduce(s,{type:'prev'});eq(s.phase,0);for(let i=0;i<7;i++)s=M.reduce(s,{type:'next'});eq(s.phase,5);
s=M.reduce(s,{type:'phase',value:2});eq(s.phase,2);s=M.reduce(s,{type:'prev'});eq(s.phase,1);
s=M.reduce(s,{type:'expand'});eq(s.expanded,true);s=M.reduce(s,{type:'expand'});eq(s.expanded,false);
for(const action of [{type:'metric',value:'toString'},{type:'shell',value:'bad'},{type:'phase',value:6},{type:'phase',value:-1},{type:'view',value:'bad'},{type:'bad'}])bad(()=>M.reduce(s,action));
bad(()=>M.reduce({...s,shells:['ntrun','ntrun']},{type:'expand'}));bad(()=>M.result(s,'bad'));
const original=M.initial();M.reduce(original,{type:'shell',value:'cmd'});check(original.shells.includes('cmd'));
console.log('Performance Lab: '+count+' assertions PASS');
