(function(){
  'use strict';
  const M=globalThis.PerformanceLab,q=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s));
  const mobile=matchMedia('(max-width:950px)'),dialog=q('pl-panel-dialog'),slot=q('pl-panel-slot');
  const config=q('pl-config'),inspector=q('pl-inspector'),columns=q('pl-columns');
  let state=M.initial(),moved=null,anchor=null,opener=null;
  const requestedView=new URLSearchParams(location.search).get('view');
  if(Object.hasOwn(M.views,requestedView))state=M.reduce(state,{type:'view',value:requestedView});
  function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
  function options(select,items,value){select.replaceChildren();for(const [key,label] of Object.entries(items)){const o=el('option',label);o.value=key;select.append(o);}select.value=value;}
  function visibility(){columns.classList.toggle('expanded',state.expanded);config.hidden=moved!==config&&(mobile.matches||state.expanded);inspector.hidden=moved!==inspector;
    q('pl-expand').setAttribute('aria-pressed',String(state.expanded));q('pl-expand').textContent=state.expanded?'⛶ Restaurar':'⛶ Expandir';}
  function closePanel(){if(dialog.open)dialog.close();}
  function restore(){if(!moved)return;anchor.replaceWith(moved);moved=null;anchor=null;visibility();if(opener){opener.setAttribute('aria-expanded','false');if(opener.isConnected&&opener.getClientRects().length)opener.focus({preventScroll:true});else q('pl-expand').focus({preventScroll:true});}opener=null;}
  function showPanel(panel,trigger,title){if(dialog.open)return;moved=panel;opener=trigger;anchor=document.createComment('panel position');panel.before(anchor);slot.append(panel);panel.hidden=false;trigger.setAttribute('aria-expanded','true');q('pl-panel-title').textContent=title;dialog.showModal();q('pl-panel-close').focus();}
  function dispatch(type,value){state=M.reduce(state,{type,value});render();}
  options(q('pl-metric'),Object.fromEntries(Object.entries(M.metrics).map(([k,v])=>[k,v.name])),state.metric);
  for(const [key,name] of Object.entries(M.shells)){const label=el('label'),input=el('input');input.type='checkbox';input.value=key;input.checked=true;input.addEventListener('change',()=>dispatch('shell',key));label.append(input,document.createTextNode(name));q('pl-shells').append(label);}
  const phaseButtons=M.phases.map((phase,i)=>{const b=el('button',String(i+1).padStart(2,'0')+' / '+phase.name);b.type='button';b.addEventListener('click',()=>dispatch('phase',i));q('pl-phases').append(b);return b;});
  const modes=all('[data-view]');
  function inspect(key,trigger){state=M.reduce(state,{type:'inspect',value:key});renderInspector();showPanel(inspector,trigger,'Inspector de resultados');}
  function rows(){
    const root=q('pl-rows');root.replaceChildren();
    for(const key of state.shells){const result=M.result(state,key),b=el('button',undefined,'pl-row');b.type='button';b.dataset.shell=key;b.setAttribute('aria-label','Inspeccionar '+M.shells[key]+': sin medición');b.setAttribute('aria-controls','pl-inspector');b.setAttribute('aria-expanded','false');b.append(el('span',M.shells[key],'pl-row-name'),el('span',result.available?String(result.value):'—  SIN MEDICIÓN','pl-track'));b.addEventListener('click',()=>inspect(key,b));root.append(b);}
    root.parentElement.querySelector('.pl-empty-message').hidden=state.shells.length===0;
    if(!state.shells.length)root.append(el('p','Seleccioná al menos una shell en Configuración.','pl-note'));
  }
  function renderInspector(){
    q('pl-inspect-toggle').disabled=state.shells.length===0;
    if(!state.inspector)return;
    const r=M.result(state,state.inspector),metric=M.metrics[state.metric];q('pl-inspector-shell').textContent=M.shells[state.inspector];q('pl-inspector-context').textContent=metric.name+' · '+metric.scenarios[state.scenario]+' · '+metric.unit;
    q('pl-inspector-note').textContent=state.inspector==='wsl'?'Bash bajo WSL: documentar si se incluye inicialización de WSL; no comparar directamente con ejecución nativa.':'Aislar el coste del intérprete y registrar el terminal anfitrión por separado.';
    const dl=q('pl-inspector-fields');dl.replaceChildren();
    for(const [key,value] of Object.entries(r.fields)){const d=el('div');d.append(el('dt',key),el('dd',value===null?'No disponible':String(value)));dl.append(d);}
  }
  function render(){
    const m=M.metrics[state.metric];q('pl-metric').value=state.metric;
    if(q('pl-scenario').dataset.metric!==state.metric){options(q('pl-scenario'),m.scenarios,state.scenario);options(q('pl-stat'),m.stats.length?Object.fromEntries(m.stats.map(k=>[k,M.stats[k]])):{none:'No aplica · valor de archivo'},state.stat??'none');q('pl-scenario').dataset.metric=state.metric;}
    q('pl-scenario').value=state.scenario;q('pl-stat').value=state.stat??'none';q('pl-stat').disabled=!m.stats.length;
    all('#pl-shells input').forEach(c=>c.checked=state.shells.includes(c.value));
    modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===state.view)));
    for(const key of Object.keys(M.views))q('pl-'+key).hidden=key!==state.view;
    q('pl-view-title').textContent=state.view==='method'?'Protocolo / metodología':M.views[state.view]+' / '+m.name;
    q('pl-view-meta').textContent=state.view==='method'?'Seis fases · procedimiento previsto':(state.stat?M.stats[state.stat]+' · ':'Valor de archivo · ')+m.scenarios[state.scenario]+' · '+m.unit+' · '+(m.direction==='higher'?'Mayor es mejor':'Menor es mejor')+' · Sin mediciones';
    q('pl-view-marker').textContent='[ '+String(Object.keys(M.views).indexOf(state.view)+1).padStart(2,'0')+' / '+({comparison:'COMP',distribution:'DIST',history:'HIST',method:'METHOD'})[state.view]+' ]';
    rows();renderInspector();
    q('pl-distribution-plots').hidden=!m.stats.length;q('pl-distribution-readouts').hidden=!m.stats.length;
    q('pl-distribution-note').textContent=m.stats.length?'Sin datos: no se presupone una distribución normal. Intervalos y escalas pendientes.':'El tamaño de un ejecutable concreto es un valor de archivo; distribución no aplicable a un solo artefacto.';
    const phase=M.phases[state.phase];phaseButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===state.phase)));q('pl-phase-number').textContent='FASE '+String(state.phase+1).padStart(2,'0')+' / 06';q('pl-phase-name').textContent=phase.name;q('pl-phase-text').textContent=phase.text;q('pl-phase-detail').textContent=phase.detail;q('pl-prev').disabled=state.phase===0;q('pl-next').disabled=state.phase===M.phases.length-1;
    q('pl-status-selection').textContent=state.shells.length+' SHELLS · '+M.views[state.view].toUpperCase();
    visibility();
  }
  q('pl-metric').addEventListener('change',e=>dispatch('metric',e.target.value));q('pl-scenario').addEventListener('change',e=>dispatch('scenario',e.target.value));q('pl-stat').addEventListener('change',e=>dispatch('stat',e.target.value));
  modes.forEach(b=>b.addEventListener('click',()=>dispatch('view',b.dataset.view)));
  q('pl-config-toggle').addEventListener('click',e=>showPanel(config,e.currentTarget,'Configuración'));
  q('pl-inspect-toggle').addEventListener('click',e=>inspect(state.inspector??state.shells[0],e.currentTarget));
  q('pl-expand').addEventListener('click',()=>dispatch('expand'));
  q('pl-prev').addEventListener('click',()=>{dispatch('prev');if(q('pl-prev').disabled)q('pl-next').focus();});
  q('pl-next').addEventListener('click',()=>{dispatch('next');if(q('pl-next').disabled)q('pl-prev').focus();});
  q('pl-protocol').addEventListener('click',()=>{dispatch('view','method');modes[3].focus();});
  q('pl-panel-close').addEventListener('click',closePanel);dialog.addEventListener('close',()=>{if(!dialog.open)restore();});
  dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel();});
  mobile.addEventListener('change',()=>{closePanel();restore();visibility();});
  function theme(){q('pl-theme').textContent='Tema: '+activeTheme.name;q('pl-status-theme').textContent='TEMA: '+activeTheme.name.toUpperCase();}
  document.addEventListener('ntrun:theme',theme);theme();render();
})();
