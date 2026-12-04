/* Interactive design prototype. No host I/O or real command execution. */
(() => {
'use strict';
const q=id=>document.getElementById(id), all=(s,r=document)=>Array.from(r.querySelectorAll(s));
const data=architectureData, model=createArchitecture(data), list=q('ax-list'), inspector=q('ax-inspector'), stack=q('ax-stack'), panel=q('ax-columns');
const compact=matchMedia('(max-width:950px)'), motion=matchMedia('(prefers-reduced-motion: reduce)');
let timer=null,mobilePanel=null,mobileAnchor=null,mobileTrigger=null;
const modes=all('[data-mode]'), tabs=all('[data-tab]'), boards=all('[data-board]'), connectors=all('[data-connector]'), systemNodes=all('[data-system]');
const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
const buttons=(els,key,val)=>els.forEach(b=>b.setAttribute('aria-pressed',String(String(b.dataset[key])===String(val))));
const dialog=q('ax-mobile-dialog'),slot=q('ax-mobile-slot');
function visibility(){
 const s=model.state;list.hidden=compact.matches||s.expanded;inspector.hidden=compact.matches||s.expanded;
 panel.classList.toggle('expanded',s.expanded);q('ax-expand').setAttribute('aria-pressed',String(s.expanded));q('ax-expand').textContent=s.expanded?'⛶ Restaurar':'⛶ Expandir';
 if(mobilePanel)mobilePanel.hidden=false;
}
function restore(){
 if(!mobilePanel)return;mobileAnchor.replaceWith(mobilePanel);mobilePanel=null;mobileAnchor=null;visibility();
 if(mobileTrigger){mobileTrigger.setAttribute('aria-expanded','false');mobileTrigger.focus({preventScroll:true});}mobileTrigger=null;
}
function showPanel(el,trigger,title){
 if(dialog.open)return;stop();mobilePanel=el;mobileTrigger=trigger;mobileAnchor=document.createComment('panel position');el.before(mobileAnchor);slot.append(el);el.hidden=false;trigger.setAttribute('aria-expanded','true');q('ax-mobile-title').textContent=title;dialog.showModal();
}
q('ax-list-toggle').onclick=()=>showPanel(list,q('ax-list-toggle'),q('ax-list-title').textContent);
q('ax-inspect-toggle').onclick=()=>showPanel(inspector,q('ax-inspect-toggle'),'Inspector técnico');
q('ax-mobile-close').onclick=()=>dialog.close();dialog.addEventListener('close',restore);
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
compact.addEventListener('change',()=>{if(dialog.open)dialog.close();restore();model.set('expanded',false);visibility();});
function select(key,value){model.set(key,value);render();}
function renderList(){
 const s=model.state,items=s.mode==='components'?data.modules:s.mode==='system'?data.systems:data.traces,key=s.mode==='components'?'module':s.mode==='system'?'system':'scenario';
 q('ax-list-title').textContent=s.mode==='components'?'Módulos del núcleo':s.mode==='execution'?'Escenarios':'Fronteras del sistema';q('ax-list-toggle').textContent=s.mode==='execution'?'Escenarios':s.mode==='system'?'Sistema':'Módulos';
 q('ax-list-foot').textContent=items.length+' '+(s.mode==='components'?'CAPAS CONCEPTUALES':s.mode==='execution'?'TRAZAS EDUCATIVAS':'NIVELES CONCEPTUALES');
 const root=q('ax-list-content');root.replaceChildren();
 items.forEach((item,i)=>{const b=make('button',undefined,'ax-list-item');b.type='button';b.dataset.item=String(i);b.setAttribute('aria-pressed',String(s[key]===i));b.append(make('span',String(i+1).padStart(2,'0')),make('strong',item.name),make('small',item.short||item.cmd));b.onclick=()=>{stop();select(key,i);root.querySelector('[data-item="'+i+'"]')?.focus({preventScroll:true});};root.append(b);});
}
function paintBoards(hover=null){
 const s=model.state,sep=20+s.separation*.82,scale=1.43,height=141+sep*3,top=(540-height)/2,selected=hover===null?s.module:hover;
 stack.classList.toggle('ax-blueprint',s.blueprint);q('ax-board-stack').setAttribute('transform','translate(330 270) scale('+s.zoom/100+') translate(-330 -270)');
 boards.forEach(b=>{const i=Number(b.dataset.board),x=76+(i===s.module?8:0),y=top+i*sep-(i===s.module?5:0);b.style.setProperty('--ax-i',String(i));b.setAttribute('transform','translate('+x+' '+y+') scale('+scale+') translate(-154 -12)');b.setAttribute('aria-pressed',String(i===s.module));b.classList.toggle('highlight',i===selected);});
 connectors.forEach(c=>{const i=Number(c.dataset.connector);c.setAttribute('transform','translate('+(76+218*scale+(i===s.module?8:0))+' '+(top+i*sep+44*scale-(i===s.module?5:0))+')');c.classList.toggle('on',i===selected);c.classList.toggle('off',!s.labels);});
 q('ax-separation').value=s.separation;q('ax-zoom-value').textContent=s.zoom+'%';q('ax-zoom-out').disabled=s.zoom<=80;q('ax-zoom-in').disabled=s.zoom>=125;q('ax-labels').setAttribute('aria-pressed',String(s.labels));q('ax-blueprint').setAttribute('aria-pressed',String(s.blueprint));
}
boards.forEach(b=>{const i=Number(b.dataset.board);const activate=()=>select('module',i);b.addEventListener('click',activate);b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}});b.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')paintBoards(i);});b.addEventListener('pointerleave',()=>paintBoards());b.addEventListener('focus',()=>paintBoards(i));b.addEventListener('blur',()=>paintBoards());});
q('ax-separation').oninput=e=>{model.set('separation',Number(e.target.value));paintBoards();};
q('ax-zoom-out').onclick=()=>{model.set('zoom',model.state.zoom-10);paintBoards();};q('ax-zoom-in').onclick=()=>{model.set('zoom',model.state.zoom+10);paintBoards();};
q('ax-labels').onclick=()=>{model.set('labels',!model.state.labels);paintBoards();};q('ax-blueprint').onclick=()=>{model.set('blueprint',!model.state.blueprint);paintBoards();};q('ax-reset').onclick=()=>{model.resetView();paintBoards();};
function assemble(){if(motion.matches)return;stack.classList.remove('ax-assembling');void stack.getBoundingClientRect();stack.classList.add('ax-assembling');}
stack.addEventListener('animationend',e=>{if(e.animationName==='ax-assemble'&&e.target.closest?.('[data-connector="3"]'))stack.classList.remove('ax-assembling');});
motion.addEventListener('change',()=>{if(motion.matches)stack.classList.remove('ax-assembling');});
function renderTrace(){
 const s=model.state,t=model.trace,st=t.stages[s.step];q('ax-scenario').value=String(s.scenario);q('ax-command').textContent=t.cmd;q('ax-step-heading').textContent=String(s.step+1).padStart(2,'0')+' // '+st.name;q('ax-step-value').textContent=st.value;q('ax-step-desc').textContent=st.desc;q('ax-step-count').textContent='Paso '+(s.step+1)+' de '+t.stages.length;
 const flow=q('ax-trace-flow');flow.replaceChildren();t.stages.forEach((step,i)=>{const li=make('li'),b=make('button');b.type='button';b.dataset.step=String(i);b.append(make('span',String(i+1).padStart(2,'0')),document.createTextNode(step.name));if(i===s.step)b.setAttribute('aria-current','step');b.onclick=()=>{stop();select('step',i);flow.querySelector('[data-step="'+i+'"]')?.focus();};li.append(b);flow.append(li);});
 q('ax-prev').disabled=s.step===0;q('ax-next').disabled=s.step===t.stages.length-1;q('ax-play').textContent=timer!==null?'Ⅱ Pausar':'▶ Reproducir';q('ax-play').setAttribute('aria-pressed',String(timer!==null));
}
data.traces.forEach((t,i)=>{const o=make('option',t.name);o.value=String(i);q('ax-scenario').append(o);});
q('ax-scenario').onchange=e=>{stop();select('scenario',Number(e.target.value));};
q('ax-prev').onclick=()=>{stop();model.prev();render();};q('ax-next').onclick=()=>{stop();model.next();render();};q('ax-trace-reset').onclick=()=>{stop();select('step',0);};
function stop(){if(timer!==null){clearInterval(timer);timer=null;}q('ax-play').setAttribute('aria-pressed','false');q('ax-play').textContent='▶ Reproducir';}
function advance(){if(document.hidden||model.state.mode!=='execution'||document.querySelector('dialog[open]')){stop();return;}model.next();if(model.state.step===model.trace.stages.length-1)stop();render();}
q('ax-play').onclick=()=>{if(timer!==null){stop();return;}if(model.state.step===model.trace.stages.length-1)model.set('step',0);timer=setInterval(advance,1250);render();};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});window.addEventListener('pagehide',stop);
const dialogObserver=new MutationObserver(()=>{if(document.querySelector('dialog[open]'))stop();});all('dialog').forEach(d=>dialogObserver.observe(d,{attributes:true,attributeFilter:['open']}));
systemNodes.forEach(b=>b.onclick=()=>select('system',Number(b.dataset.system)));
function renderInspector(){
 const s=model.state,item=model.item,root=q('ax-inspect-body');root.replaceChildren();root.setAttribute('aria-labelledby','ax-tab-'+s.tab);
 const meta=s.mode==='components'?'// MODULE_0'+(s.module+1)+' · PREVISTO':s.mode==='system'?'// SYSTEM BOUNDARIES':'// TRACE / PASO '+(s.step+1);
 root.append(make('div',meta,'ax-meta'),make('h3',item.name));
 const heading=t=>root.append(make('h4',t)),para=t=>root.append(make('p',t));
 const link=(url,label)=>{const a=make('a',label,'ax-link');a.href=url;a.target='_blank';a.rel='noopener noreferrer';root.append(a);};
 if(s.tab==='summary'){
   para(item.desc);if(s.mode==='components'){heading('ENTRADA / SALIDA');const io=make('div',undefined,'ax-io');io.append(make('div','IN: '+item.input),make('span','OUT: '+item.output));root.append(io);heading('CONCEPTOS RELACIONADOS');para(item.topics.join(' · '));const b=make('button','Explorar ejecución →','btn compact');b.onclick=()=>{if(dialog.open)dialog.close();changeMode('execution');modes[1].focus({preventScroll:true});};root.append(b);}
   else if(s.mode==='execution'){heading('REPRESENTACIÓN ILUSTRATIVA');root.append(make('pre',item.value));}else{heading('ESTADO');para(item.status);link(item.link,'Consultar referencia ↗');}
 }else if(s.tab==='code'){
   para('Ejemplo educativo. No procede del código fuente de NTRUN.');if(s.mode==='components'){root.append(make('pre',item.code));link(item.link,'Referencia técnica ↗');}else if(s.mode==='execution'){root.append(make('pre',item.value));}else{para('No se presenta código del kernel. Consultá la documentación de referencia.');link(item.link,'Consultar referencia ↗');}
 }else if(s.tab==='concepts'){
   heading('CONCEPTOS RELACIONADOS');const topics=make('div',undefined,'ax-topics');(item.topics||['Entrada','Transformación','Resultado']).forEach(t=>topics.append(make('span',t)));root.append(topics);para(item.desc);if(item.link)link(item.link,'Consultar referencia ↗');
 }else{
   heading('ESTADO DEL PROYECTO');para(s.mode==='components'?'Previsto · etapa '+item.phase+' del roadmap.':s.mode==='system'?item.status:'Traza educativa; no ejecutada por NTRUN.');para('Representación conceptual. No implica funcionalidades nativas disponibles.');link('https://github.com/OrnluX/ntrun/blob/main/docs/roadmap/SHELL.md','Roadmap de la shell ↗');
 }
 tabs.forEach(b=>{const active=b.dataset.tab===s.tab;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;});
}
tabs.forEach((b,i)=>{b.onclick=()=>{model.set('tab',b.dataset.tab);renderInspector();};b.addEventListener('keydown',e=>{const idx=e.key==='ArrowRight'?(i+1)%tabs.length:e.key==='ArrowLeft'?(i+tabs.length-1)%tabs.length:e.key==='Home'?0:e.key==='End'?tabs.length-1:-1;if(idx<0)return;e.preventDefault();model.set('tab',tabs[idx].dataset.tab);renderInspector();tabs[idx].focus();});});
function render(){const s=model.state;buttons(modes,'mode',s.mode);['components','execution','system'].forEach(m=>q('ax-'+m).hidden=m!==s.mode);q('ax-view-title').textContent=s.mode==='components'?'Vista expandida':s.mode==='execution'?'Recorrido de un comando':'Mapa del sistema';q('ax-view-label').textContent=s.mode==='components'?'[ ISO ]':s.mode==='execution'?'[ TRACE ]':'[ SYSTEM ]';renderList();paintBoards();renderTrace();buttons(systemNodes,'system',s.system);renderInspector();q('ax-status-item').textContent='● '+(s.mode==='components'?'MÓDULO: ':s.mode==='execution'?'PASO: ':'SISTEMA: ')+model.item.name.toUpperCase();visibility();}
function changeMode(mode){const previous=model.state.mode;stop();model.set('mode',mode);render();if(mode==='components'&&previous!==mode)assemble();}
modes.forEach(b=>b.onclick=()=>changeMode(b.dataset.mode));
q('ax-expand').onclick=()=>{model.set('expanded',!model.state.expanded);visibility();};
function updateTheme(){q('ax-theme').textContent='Tema: '+activeTheme.name;q('ax-status-theme').textContent='TEMA: '+activeTheme.name.toUpperCase();}
document.addEventListener('ntrun:theme',updateTheme);updateTheme();render();assemble();
})();
