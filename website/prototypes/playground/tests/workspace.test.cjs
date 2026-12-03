'use strict';
const {createWorkspace}=require('../workspace.js');
const assert=require('node:assert/strict');
function testWorkspace(make,assert){
  const w=make(),run=x=>w.run(x);
  assert(run('pwd').text==='/projects/ntrun','initial pwd');
  assert(run('ls -la').text.includes('src/'),'ls');
  assert(run('cd src').code===0&&w.cwd.endsWith('/src'),'cd');
  assert(run('cat main.rs').text.includes('fn main'),'cat');
  assert(run('cd ..').code===0&&w.cwd===w.root,'parent');
  assert(run('mkdir demo').code===0&&w.children(w.root).some(n=>n.name==='demo'),'mkdir and explorer');
  assert(run('touch demo/a.txt').code===0&&w.get(w.root+'/demo/a.txt').kind==='file','touch');
  assert(run('rm demo/a.txt').code===0&&!w.get(w.root+'/demo/a.txt'),'rm');
  assert(run('rm demo').code!==0,'no recursive removal');
  assert(run('cd missing').code!==0&&w.cwd===w.root,'invalid cwd');
  assert(run('cat src').code!==0,'not a file');
  assert(run('echo <script>').code!==0,'unsupported syntax');
  assert(run('echo hello world').text==='hello world','echo');
  assert(run('ls | grep x').code!==0,'no pipelines');
  assert(run('clear').clear===true,'clear');
  assert(run('cd /').code===0&&run('cd ..').code===0&&w.cwd==='/','root clamp');
  assert(run('touch /missing/x').code!==0,'missing parent');
  assert(w.complete('c').includes('cat')&&w.complete('c').includes('cd'),'completion');
  w.reset();assert(w.cwd===w.root&&!w.get(w.root+'/demo'),'reset');
}
testWorkspace(createWorkspace,(ok,name)=>assert.ok(ok,name));
console.log('PASS: virtual workspace behavior');
