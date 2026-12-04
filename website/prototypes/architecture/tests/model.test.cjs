'use strict';
const {architectureData,createArchitecture}=require('../model.js');
const assert=require('node:assert/strict');
function testArchitecture(createArchitecture,data,assert){
 const a=createArchitecture(data);assert(a.state.mode==="components","default");assert(a.item.name==="Parser","initial module");
 data.modules.forEach((m,i)=>{a.set("module",i);assert(a.item===m,"module "+i);});
 a.set("module",99);assert(a.state.module===3,"invalid module");a.set("separation",200);assert(a.state.separation===100,"separation max");a.set("separation",-1);assert(a.state.separation===0,"min");a.set("separation",NaN);assert(a.state.separation===0,"NaN");a.set("zoom",999);assert(a.state.zoom===125,"zoom max");a.set("zoom",1);assert(a.state.zoom===80,"zoom min");a.set("blueprint",true);a.set("labels",false);a.resetView();assert(a.state.zoom===100&&a.state.separation===65&&a.state.labels&&!a.state.blueprint,"reset");
 a.set("mode","execution");data.traces.forEach((t,i)=>{a.set("scenario",i);assert(a.trace===t&&a.state.step===0,"scenario "+i);for(let j=0;j<20;j++)a.next();assert(a.item.name==="Resultado"&&a.state.step===t.stages.length-1,"end "+i);for(let j=0;j<20;j++)a.prev();assert(a.state.step===0,"start "+i);});assert(!a.trace.stages.some(s=>s.name==="Execution"),"error skips exec");a.set("scenario",-1);assert(a.state.scenario===7,"invalid scenario");
 a.set("mode","system");data.systems.forEach((x,i)=>{a.set("system",i);assert(a.item===x,"system "+i);});a.set("tab","state");a.set("mode","components");assert(a.state.tab==="summary"&&a.state.module===3,"mode restore");a.set("mode","invalid");assert(a.state.mode==="components","invalid mode");const s=a.state;s.mode="invalid";assert(a.state.mode==="components","snapshot");a.set("expanded",true);assert(a.state.expanded,"expanded");
}
testArchitecture(createArchitecture,architectureData,(v,n)=>assert.ok(v,n));
console.log('PASS: architecture state and traces');
