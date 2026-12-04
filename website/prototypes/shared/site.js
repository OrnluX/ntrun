
'use strict';
const $=(q,r=document)=>r.querySelector(q), $$=(q,r=document)=>Array.from(r.querySelectorAll(q));
const fixture={path:'/proyectos/ntrun',files:['docs/','website/','shell/','README.md','LICENSE'],readme:'NTRUN — Shell nativa en Rust. Fundación F00 cerrada. El núcleo todavía no está implementado.'};
function execute(raw){const input=raw.trim();if(!input)return {text:''};if(input==='help')return {text:'Demo local: help, ls, ls -la, pwd, echo <texto>, cat README.md, status, clear.\nNo se ejecutan comandos del sistema.'};if(input==='clear')return {clear:true};if(input==='pwd')return {text:fixture.path};if(input==='ls'||input==='ls -la')return {text:fixture.files.join(input==='ls'?'  ':'\n')};if(input==='cat README.md')return {text:fixture.readme};if(input==='status')return {text:'[ DESIGN ] F00 cerrada. Shell pendiente. Benchmarks pendientes.'};if(input==='echo')return {text:''};if(input.startsWith('echo '))return {text:input.slice(5)};return {text:'Comando no disponible en esta simulación. Escribe help.',error:true};}
function append(out,text,cls='',parts=null){const el=document.createElement('div');el.className=cls;if(parts){for(const [value,style] of parts){const span=document.createElement('span');span.className=style;span.textContent=value;el.append(span);}}else el.textContent=text;out.append(el);while(out.children.length>150)out.firstElementChild.remove();out.scrollTop=out.scrollHeight;}
function initTerminal(root){const out=$('.term-output',root),form=$('form',root),input=$('input',form);let history=[],cursor=0;const isHero=root.matches('.hero > .terminal');const showPrompt=(prefix='')=>{const text=prefix+'0rn1ux@win11 ~/proyectos/ntrun';append(out,text,'ok',isHero?[[prefix+'0rn1ux@win11',''],[' ~/proyectos/ntrun','term-path']]:null);};const showFiles=(separator)=>{append(out,fixture.files.join(separator),'',isHero?fixture.files.map((file,i)=>[file+(i<fixture.files.length-1?separator:''),file.endsWith('/')?'term-dir':'']):null);};append(out,'[ SISTEMA EN LÍNEA ]','ok');append(out,'NTRUN — vista conceptual / Windows');showPrompt('\n');append(out,'$ ls -la','cmd');showFiles('\n');showPrompt('\n');out.scrollTop=0;form.addEventListener('submit',e=>{e.preventDefault();const raw=input.value;input.value='';if(!raw.trim())return;history.push(raw);if(history.length>100)history.shift();cursor=history.length;const result=execute(raw);if(result.clear){out.replaceChildren();return;}append(out,'$ '+raw,'cmd');if(isHero&&(raw.trim()==='ls'||raw.trim()==='ls -la'))showFiles(raw.trim()==='ls'?'  ':'\n');else if(result.text)append(out,result.text,result.error?'error':'');showPrompt();});input.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();cursor=Math.max(0,Math.min(history.length,cursor+(e.key==='ArrowUp'?-1:1)));input.value=history[cursor]||'';}});return input;}
if ($('.hero [data-terminal]')) initTerminal($('.hero [data-terminal]'));
const layers=[['Parser','Transformará comandos en tokens y estructuras interpretables. La gramática se diseñará y comprobará progresivamente.'],['Execution','Resolverá comandos y coordinará procesos, argumentos, entorno y códigos de salida.'],['Pipelines','Conectarán flujos de datos entre comandos. Texto, bytes y datos estructurados son objetivos de diseño.'],['OS Interface','Aislará la integración con APIs de Windows y una futura portabilidad a Linux.']];
function initArchitecture(root){
 const buttons=[...root.querySelectorAll('[data-layer]')],plates=[...root.querySelectorAll('.plate')],connectors=[...root.querySelectorAll('.arch-connector')],description=$('#layer-description');
 let selected=0,intersecting=false;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 function paint(index){
  buttons.forEach(b=>b.classList.toggle('is-highlighted',Number(b.dataset.layer)===index));
  [...plates,...connectors].forEach(el=>el.classList.toggle('on',Number(el.dataset.index)===index));
 }
 function finishAssembly(){root.classList.remove('assembly-pending','assembly-running');}
 function armAssembly(){finishAssembly();if(!motion.matches&&!root.contains(document.activeElement))root.classList.add('assembly-pending');}
 function startAssembly(){
  if(!root.classList.contains('assembly-pending'))return;
  root.classList.remove('assembly-pending');
  if(!motion.matches&&!root.contains(document.activeElement))root.classList.add('assembly-running');
 }
 function select(index){
  if(!layers[index])return;
  selected=index;buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.layer)===index)));
  paint(index);description.textContent=layers[index][1];
 }
 function bind(el,index){
  el.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')paint(index);});
  el.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')paint(selected);});
  el.addEventListener('click',()=>{if(root.classList.contains('assembly-pending'))finishAssembly();select(index);});
 }
 buttons.forEach(b=>{const index=Number(b.dataset.layer);bind(b,index);b.addEventListener('focus',()=>{if(root.classList.contains('assembly-pending'))finishAssembly();paint(index);});b.addEventListener('blur',()=>paint(selected));});
 plates.forEach(el=>bind(el,Number(el.dataset.index)));
 root.addEventListener('animationend',e=>{if(e.animationName==='arch-connect'&&e.target.matches('.arch-connector[data-index="3"]'))finishAssembly();});
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){
   intersecting=entry.isIntersecting;
   if(!intersecting)armAssembly();
   else if(entry.intersectionRatio>=.25)startAssembly();
  }},{threshold:[0,.25]});
  armAssembly();observer.observe(root);
  motion.addEventListener('change',e=>{if(e.matches)finishAssembly();else if(!intersecting)armAssembly();});
 }
}
if ($('#arquitectura')) initArchitecture($('#arquitectura'));
function initPerformanceDemo(root){
 if(!root||!('IntersectionObserver' in window))return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let intersecting=false;
 function finish(){root.classList.remove('perf-pending','perf-running');}
 function arm(){finish();if(!motion.matches)root.classList.add('perf-pending');}
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){
  intersecting=entry.isIntersecting;
  if(!intersecting)arm();
  else if(entry.intersectionRatio>=.25&&root.classList.contains('perf-pending')){
   root.classList.remove('perf-pending');if(!motion.matches)root.classList.add('perf-running');
  }
 }},{threshold:[0,.25]});
 root.addEventListener('animationend',e=>{if(e.animationName==='perf-fill-in'&&e.target.closest('.perf-row')===root.querySelector('.perf-row:last-of-type'))finish();});
 motion.addEventListener('change',e=>{if(e.matches)finish();else if(!intersecting)arm();});
 arm();observer.observe(root);
}
if ($('#rendimiento')) initPerformanceDemo($('#rendimiento'));

const modal=$('#modal'), body=$('#modal-body'), title=$('#modal-title');let opener=null,toastTimer;
function toast(message){const el=$('#toast');el.replaceChildren();const b=document.createElement('b');b.textContent='>_ DESIGN // ';el.append(b,document.createTextNode(message));el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,3500);}
const termMarkup=`<div class="terminal" data-terminal><div class="term-head"><span class="lights" aria-hidden="true"><i></i><i></i><i></i></span><span>ntrun.exe</span></div><div class="term-body"><div class="term-output" role="log" aria-live="polite" aria-label="Salida de terminal"></div><form class="term-form"><span class="prompt">$</span><input aria-label="Comando de demostración" autocomplete="off" spellcheck="false" placeholder="help"><button type="submit" aria-label="Ejecutar comando simulado">↵</button></form></div></div>`;
const themes={Matrix:['#00f58a','#020b07'],Amber:['#ffbf43','#160f03'],Cyber:['#ff79be','#180817'],Ghost:['#b5a1ff','#110d21'],Cyan:['#53e7ef','#061316']};
let activeTheme={name:'Matrix',color:themes.Matrix[0],size:13};
function accentHsl(hex){
 const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255),max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2;
 let h=0;if(d){if(max===r)h=(g-b)/d;else if(max===g)h=(b-r)/d+2;else h=(r-g)/d+4;h=(h*60+360)%360;}
 return {h,s:d?d/(1-Math.abs(2*l-1)):0,l,r,g,b};
}
function readableAccent(hex){
 const c=accentHsl(hex),linear=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4;
 if(.2126*linear(c.r)+.7152*linear(c.g)+.0722*linear(c.b)>=.36)return hex;
 let rgb=[c.r,c.g,c.b];for(let step=1;step<=20;step++){const t=step/20;rgb=[c.r,c.g,c.b].map(v=>v+(1-v)*t);if(.2126*linear(rgb[0])+.7152*linear(rgb[1])+.0722*linear(rgb[2])>=.36)break;}
 return '#'+rgb.map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('');
}
function paintThemePalette(target,name,color){
 const accent=readableAccent(color),c=accentHsl(accent),base=accentHsl(themes.Matrix[0]);
 target.style.setProperty('--site-shift',String(c.h-base.h));target.style.setProperty('--site-saturation',String(c.s<.04?0:Math.min(1,c.s/.75)));target.style.setProperty('--site-accent',accent);target.style.setProperty('--site-terminal-bg',themes[name][1]);
 return {accent,c,base};
}
function clearThemePreview(){
 modal.removeAttribute('data-theme-preview');
 for(const key of ['--site-shift','--site-saturation','--site-accent','--site-terminal-bg'])modal.style.removeProperty(key);
}
function applySiteTheme(name,color,size){
 if(!Object.hasOwn(themes,name)||!/^#[0-9a-f]{6}$/i.test(color)||!Number.isFinite(size)||size<11||size>19)return false;
 activeTheme={name,color,size};const root=document.documentElement,{accent,c,base}=paintThemePalette(root,name,color),isMatrix=name==='Matrix'&&color.toLowerCase()===themes.Matrix[0];
 root.toggleAttribute('data-site-themed',!isMatrix);
 const max=Math.max(c.r,c.g,c.b)||1,dr=c.r/max,dg=c.g/max-1,db=c.b/max-base.b/base.g;
 $('#site-art-matrix').setAttribute('values',[1-dr,dr,0,0,0,-dg,1+dg,0,0,0,-db,db,1,0,0,0,0,0,1,0].join(' '));
 const hero=$('.hero .terminal');if(hero){hero.style.setProperty('--term',accent);hero.style.setProperty('--termbg',themes[name][1]);$('.term-output',hero).style.fontSize=size+'px';$('input',hero).style.fontSize=size+'px';}
 root.style.setProperty('--pg-font-size',size+'px');
 document.querySelectorAll('[data-site-link]').forEach(link=>{
   const url=new URL(link.getAttribute('href'),location.href);
   url.searchParams.set('theme',name);url.searchParams.set('color',color);url.searchParams.set('size',String(size));link.href=url.href;
 });
 document.dispatchEvent(new CustomEvent('ntrun:theme',{detail:{...activeTheme}}));
 return true;
}

const repo='https://github.com/OrnluX/ntrun/blob/main/';
const pages={playground:['Terminal Playground',()=>`<p>Simulación de comandos sobre un conjunto de archivos ficticio. Sin acceso al sistema operativo, red o archivos reales.</p><div class="chips">${['help','ls -la','pwd','cat README.md','status','clear'].map(c=>`<button class="chip" data-command="${c}">${c}</button>`).join('')}</div>${termMarkup}<small class="muted">Enter para ejecutar · ↑/↓ para navegar por el historial.</small>`],themes:['Theme Playground',()=>`<p>Explora variantes de color y tamaño de letra. Previsualiza el tema y aplícalo a toda la web.</p><div class="chips" id="theme-choices">${Object.keys(themes).map((t,i)=>`<button class="chip" data-theme="${t}" aria-pressed="${i===0}">${t}</button>`).join('')}</div><div class="fields"><label>01 // Tamaño de letra <input id="font-size" type="range" min="11" max="19" value="13"></label><label>02 // Color del prompt <input id="term-color" type="color" value="#00f58a"></label></div>${termMarkup}<button class="btn compact" id="apply-theme">Aplicar tema a toda la web</button><button class="btn compact" id="reset-theme">Restablecer tema</button>`],architecture:['Arquitectura conceptual',()=>`<p>Propuesta de capas, no implementación actual. La shell se ejecutará en modo usuario y usará las APIs soportadas del sistema operativo.</p>${layers.map((l,i)=>`<details ${i===0?'open':''}><summary>[ 0${i+1} ] ${l[0]}</summary><p>${l[1]}</p></details>`).join('')}`],performance:['Performance Lab',()=>`<p>No existen benchmarks de NTRUN. Selecciona una métrica para inspeccionar cómo se presentará su metodología; no se generan resultados ficticios.</p><div class="fields"><label>01 // Métrica<select id="metric"><option value="startup">Arranque</option><option value="memory">Memoria privada</option><option value="idle">CPU en reposo</option><option value="pipeline">Pipelines</option></select></label><label>02 // Escenario<select id="scenario"><option>Caliente / repetido</option><option>Frío / primera ejecución</option></select></label></div><p id="method" class="muted"></p><table class="metrics"><thead><tr><th>Shell</th><th>Resultado</th><th>Estado</th></tr></thead><tbody>${['NTRUN','PowerShell 7','CMD','Bash (WSL)','Nushell'].map(s=>`<tr><td>${s}</td><td>—</td><td>Pendiente</td></tr>`).join('')}</tbody></table><small>Registrar hardware, SO, versiones, escenarios, repeticiones, distribución y limitaciones antes de comparar.</small>`],devlog:['Diario de desarrollo',()=>`<p>Hitos documentados en el repositorio. Esta maqueta no modifica el estado del proyecto.</p><details open><summary>[ 2026-12-03 ] F00 cerrada</summary><p>Fundación, gobernanza, documentación y estándares de ingeniería definidos. Cargo y frontend de producción todavía no inicializados.</p></details><details><summary>[ 2026-12-02 ] Identidad visual</summary><p>Selección de Home V001 Industrial Green; referencia original preservada.</p></details><details><summary>[ SIGUIENTE ] Etapa educativa 00</summary><p>Verificación del entorno nativo y aprendizaje de Rust. El diseño web puede avanzar en paralelo.</p></details><a class="btn compact" href="${repo}docs/project/STATUS.md" target="_blank" rel="noopener noreferrer">Consultar estado oficial ↗</a>`],docs:['Documentación',()=>`<p>Consulta las fuentes oficiales del proyecto. Los enlaces al repositorio requieren conexión.</p>${[['Visión','docs/project/VISION.md'],['Estado','docs/project/STATUS.md'],['Dirección artística','docs/design/ART_DIRECTION.md'],['Roadmap web','docs/roadmap/WEBSITE.md'],['Pruebas y gates','docs/engineering/TESTING.md']].map(([a,b])=>`<a class="btn" href="${repo+b}" target="_blank" rel="noopener noreferrer">${a} ↗</a>`).join('')}`],roadmap:['Hoja de ruta',()=>`<p>Etapas orientativas. La fundación está cerrada; los próximos entregables no implican fechas ni funcionalidades disponibles.</p>${[['F00','Fundación · cerrada'],['00','Entorno y fundamentos Rust · prevista'],['W01/W02','Identidad, home y prototipos · exploración DESIGN'],['W03','Selección del stack · pendiente'],['W04/W05','Playgrounds y laboratorio · previstos'],['W06–W08','Documentación pública, distribución y validación · previstas']].map(([a,b])=>`<details ${a==='F00'?'open':''}><summary>[ ${a} ] ${b}</summary><p>${a==='F00'?'Gobernanza, decisiones, referencias y estándares registrados.':'Consultar el roadmap canónico antes de aprobar una implementación.'}</p></details>`).join('')}<a class="btn compact" href="${repo}docs/roadmap/WEBSITE.md" target="_blank" rel="noopener noreferrer">Roadmap oficial ↗</a>`],download:['Distribución',()=>`<p><strong>Descargas no disponibles.</strong> NTRUN todavía no cuenta con un ejecutable ni un release verificado. El proyecto está en fase de aprendizaje y diseño.</p><a class="btn" href="https://github.com/OrnluX/ntrun" target="_blank" rel="noopener noreferrer">Ver repositorio ↗</a>`]};
function openPage(key,trigger){if(!pages[key]||modal.open)return;clearThemePreview();opener=trigger;title.textContent=pages[key][0];body.innerHTML=pages[key][1]();modal.showModal();modal.scrollTop=0;const term=$('[data-terminal]',body);if(term)initTerminal(term);if(key==='playground')$$('[data-command]',body).forEach(b=>b.onclick=()=>{const input=$('input',term);input.value=b.dataset.command;$('form',term).requestSubmit();input.focus();});if(key==='themes'){let {name,color,size}=activeTheme;const colorInput=$('#term-color'),sizeInput=$('#font-size');function update(){modal.setAttribute('data-theme-preview','');const {accent}=paintThemePalette(modal,name,color);term.style.setProperty('--term',accent);term.style.setProperty('--termbg',themes[name][1]);$('.term-output',term).style.fontSize=size+'px';$('input',term).style.fontSize=size+'px';colorInput.value=color;sizeInput.value=size;$$('[data-theme]',body).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===name)));}$$('[data-theme]',body).forEach(b=>b.onclick=()=>{name=b.dataset.theme;color=themes[name][0];update();});colorInput.oninput=()=>{color=colorInput.value;update();};sizeInput.oninput=()=>{size=Number(sizeInput.value);update();};$('#reset-theme').onclick=()=>{name='Matrix';color=themes.Matrix[0];size=13;update();};$('#apply-theme').onclick=()=>{if(applySiteTheme(name,color,size)){modal.close();toast('Tema aplicado a toda la web.');}};update();}if(key==='performance'){const methods={startup:'Medir tiempo de inicio en ms, separando shell, emulador y WSL.',memory:'Medir memoria privada del proceso en MiB, con condiciones de reposo definidas.',idle:'Medir CPU en reposo durante un intervalo documentado.',pipeline:'Medir tiempo y throughput con entradas y operaciones equivalentes.'};function method(){$('#method').textContent=methods[$('#metric').value]+' Escenario seleccionado: '+$('#scenario').value+'.';}$('#metric').onchange=method;$('#scenario').onchange=method;method();}}
$$('[data-open]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openPage(b.dataset.open,b);}));$('.close',modal).onclick=()=>modal.close();modal.addEventListener('close',()=>{if(modal.open)return;clearThemePreview();body.replaceChildren();if(opener && opener.getClientRects().length)opener.focus({preventScroll:true});else $('.menu-toggle').focus({preventScroll:true});opener=null;});modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();}});
const nav=$('#navigation'),toggle=$('.menu-toggle');toggle.onclick=()=>{const state=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(state));};$$('a,button',nav).forEach(b=>b.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
const canvas=$('.rain'),ctx=canvas.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)'),rainToggle=$('#rain-toggle');let enabled=!reduced.matches,visible=true,timer=null,w=0,h=0,drops=[];const glyphs='01NTRUNアイウエカキクケサシスセ';function resize(){const r=canvas.getBoundingClientRect();w=Math.floor(r.width);h=Math.floor(r.height);canvas.width=w;canvas.height=h;drops=Array.from({length:Math.ceil(w/20)},()=>Math.random()*h/15);}function draw(){ctx.clearRect(0,0,w,h);ctx.font='12px monospace';const accent=document.documentElement.hasAttribute('data-site-themed')?document.documentElement.style.getPropertyValue('--site-accent'):'#00f569';for(let i=0;i<drops.length;i++){const x=i*20,y=drops[i]*15;for(let j=0;j<11;j++){ctx.fillStyle=accent+Math.round((1-j/11)*.38*255).toString(16).padStart(2,'0');ctx.fillText(glyphs[(i+j+Math.floor(drops[i]))%glyphs.length],x,y-j*15);}drops[i]+=0.75;if(y-165>h)drops[i]=-Math.random()*22;}}function sync(){clearInterval(timer);timer=null;const on=enabled&&!reduced.matches;rainToggle.setAttribute('aria-pressed',String(on));rainToggle.textContent='Matrix: '+(on?'ON':'OFF');if(on&&visible&&!document.hidden&&!document.querySelector('dialog[open]')){draw();timer=setInterval(draw,90);}else if(!on)ctx.clearRect(0,0,w,h);}new ResizeObserver(()=>{resize();sync();}).observe(canvas);new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(canvas);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);rainToggle.onclick=()=>{if(reduced.matches){toast('Movimiento reducido activado por el sistema.');return;}enabled=!enabled;sync();};const dialogObserver=new MutationObserver(sync);$$('dialog').forEach(d=>dialogObserver.observe(d,{attributes:true,attributeFilter:['open']}));resize();sync();

/* Only explicit navigation carries the theme; no file-origin storage required. */
const initialThemeParams=new URLSearchParams(location.search);
if(initialThemeParams.has('theme')) applySiteTheme(initialThemeParams.get('theme'),initialThemeParams.get('color')||'',Number(initialThemeParams.get('size')));
