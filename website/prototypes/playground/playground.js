/* Terminal Playground interaction layer. User input is rendered as text only. */
(() => {
  'use strict';
  const q=id=>document.getElementById(id);
  const workspace=createWorkspace(), columns=q('pg-columns'), files=q('pg-files'), tools=q('pg-tools'), input=q('pg-input'), output=q('pg-output'), screen=q('pg-screen');
  const openDirs=new Set([workspace.root,workspace.root+'/src',workspace.root+'/docs',workspace.root+'/logs']);
  let selected=workspace.root, history=[], cursor=0, exitCode=0, fileOpener=null, compact=matchMedia('(max-width:950px)'), expanded=false, savedPanels=[true,true];
  const folder='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h7l3 3h8v12H3z"/></svg>', file='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h9l5 5v13H5zM14 3v6h5"/></svg>';
  const line=(value,cls='')=>{const el=document.createElement('div');el.textContent=value;el.className=cls;output.append(el);while(output.children.length>180)output.firstElementChild.remove();};
  function prompt(){q('pg-prompt').replaceChildren(document.createTextNode('usuario@win11  '));const span=document.createElement('span');span.textContent=workspace.cwd;q('pg-prompt').append(span);}
  function scroll(){screen.scrollTop=screen.scrollHeight;}
  function status(){q('pg-exit').textContent='EXIT CODE: '+exitCode;q('pg-exit').classList.toggle('pg-out-error',exitCode!==0);const dl=q('pg-session-data');dl.replaceChildren();for(const [k,v] of [['Modo','Simulación local'],['Directorio',workspace.cwd],['Tema',activeTheme.name],['Acceso al host','Deshabilitado'],['Código de salida',String(exitCode)]]){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;dl.append(dt,dd);}}
  function openFile(path,button){const n=workspace.get(path);if(n?.kind!=='file')return;fileOpener=button;q('pg-file-title').textContent=path.split('/').pop();q('pg-file-content').textContent=n.text;q('pg-file-view').showModal();}
  q('pg-close-file').onclick=()=>q('pg-file-view').close();
  q('pg-file-view').addEventListener('close',()=>{if(fileOpener?.isConnected)fileOpener.focus({preventScroll:true});else input.focus({preventScroll:true});fileOpener=null;});
  function renderTree(){
    const tree=q('pg-tree');tree.replaceChildren();
    function add(path,name,kind,depth){const button=document.createElement('button');button.type='button';button.className='pg-tree-row';button.dataset.kind=kind;button.dataset.path=path;button.style.paddingInlineStart=(5+Math.min(depth,8)*13)+'px';button.innerHTML=kind==='dir'?folder:file;const label=document.createElement('span');label.textContent=name+(kind==='dir'?'/':'');button.append(label);
      if(kind==='dir')button.setAttribute('aria-expanded',String(openDirs.has(path)));
      if(path===selected||path===workspace.cwd)button.setAttribute('aria-current','true');
      button.onclick=()=>{selected=path;if(kind==='dir'){if(openDirs.has(path))openDirs.delete(path);else openDirs.add(path);renderTree();[...tree.querySelectorAll('button')].find(b=>b.dataset.path===path)?.focus({preventScroll:true});}else{tree.querySelectorAll('[aria-current]').forEach(b=>b.removeAttribute('aria-current'));button.setAttribute('aria-current','true');openFile(path,button);}};
      tree.append(button);if(kind==='dir'&&openDirs.has(path))for(const child of workspace.children(path))add(child.path,child.name,child.kind,depth+1);
    }
    const treeRoot=workspace.cwd===workspace.root||workspace.cwd.startsWith(workspace.root+'/')?workspace.root:'/';add(treeRoot,treeRoot==='/'?'': 'ntrun','dir',0);
  }
  function run(raw){raw=raw.trim();if(!raw)return;history.push(raw);if(history.length>100)history.shift();cursor=history.length;const old=workspace.cwd,result=workspace.run(raw);exitCode=result.code;input.value='';
    if(result.clear)output.replaceChildren();else{line('usuario@win11  '+old,'pg-out-ok');line('$ '+raw,'pg-out-cmd');if(result.text)line(result.text,result.code?'pg-out-error':'');line('');}
    if(workspace.cwd!==old){selected=workspace.cwd;let path=workspace.cwd;while(path){openDirs.add(path);if(path==='/')break;path=path.slice(0,path.lastIndexOf('/'))||'/';}}
    prompt();renderTree();status();scroll();
  }
  function start(){output.replaceChildren();line('[ SISTEMA EN LÍNEA ]','pg-out-ok');line('NTRUN — Terminal Playground');line('Entorno virtual. Escribí help para comenzar.','pg-out-muted');line('');run('ls -la');history=[];cursor=0;scroll();}
  q('pg-form').addEventListener('submit',e=>{e.preventDefault();run(input.value);});
  input.addEventListener('keydown',e=>{
    if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();cursor=Math.max(0,Math.min(history.length,cursor+(e.key==='ArrowUp'?-1:1)));input.value=history[cursor]||'';}
    if(e.key==='Tab'&&!e.shiftKey&&input.value&&!/\s/.test(input.value)){const matches=workspace.complete(input.value);if(matches.length===1){e.preventDefault();input.value=matches[0]+' ';}else if(matches.length>1){e.preventDefault();line(matches.join('  '),'pg-out-muted');scroll();}}
    if(e.ctrlKey&&e.key.toLowerCase()==='l'){e.preventDefault();run('clear');}
  });
  q('pg-clear').onclick=()=>{run('clear');input.focus();};
  q('pg-reset').onclick=()=>{if(!confirm('¿Restaurar los archivos virtuales y limpiar la sesión?'))return;workspace.reset();openDirs.clear();[workspace.root,workspace.root+'/src',workspace.root+'/docs',workspace.root+'/logs'].forEach(p=>openDirs.add(p));selected=workspace.root;history=[];cursor=0;input.value='';start();input.focus();};
  function insert(example){input.value=example;if(mobileDialog.open){focusInputOnClose=true;mobileDialog.close();}else{input.focus();scroll();}}
  function commandButton(name,description,example){const b=document.createElement('button');b.type='button';b.className='pg-command';const strong=document.createElement('strong'),small=document.createElement('small'),arrow=document.createElement('span');strong.textContent=name;small.textContent=description;arrow.textContent='↗';arrow.setAttribute('aria-hidden','true');b.append(strong,small,arrow);b.title='Insertar comando';b.onclick=()=>insert(example);return b;}
  function renderCommands(){const search=q('pg-search').value.trim().toLowerCase(),list=q('pg-command-list');list.replaceChildren();for(const [name,desc,example] of workspace.commands){if((name+' '+desc).toLowerCase().includes(search))list.append(commandButton(name,desc,example));}if(!list.children.length){const p=document.createElement('p');p.textContent='No se encontraron comandos.';list.append(p);}}
  q('pg-search').addEventListener('input',renderCommands);renderCommands();
  for(const [name,desc,example] of [['Explorar proyecto','Listar los archivos del directorio actual.','ls -la'],['Leer documentación','Mostrar el README virtual.','cat README.md'],['Crear un directorio','Crear un directorio dentro del espacio virtual.','mkdir demo'],['Inspeccionar logs','Leer el archivo ficticio de logs.','cat logs/system.log']])q('pg-examples').append(commandButton(name,desc,example));
  const tabs=[...document.querySelectorAll('.pg-tabs [role=tab]')];
  function selectTab(tab){for(const t of tabs){const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;q(t.getAttribute('aria-controls')).hidden=!active;}}
  tabs.forEach((tab,i)=>{tab.onclick=()=>selectTab(tab);tab.addEventListener('keydown',e=>{let index=i;if(e.key==='ArrowRight')index=(i+1)%tabs.length;else if(e.key==='ArrowLeft')index=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')index=0;else if(e.key==='End')index=tabs.length-1;else return;e.preventDefault();selectTab(tabs[index]);tabs[index].focus();});});
  function setPanels(showFiles,showTools){files.hidden=!showFiles;tools.hidden=!showTools;columns.classList.toggle('no-files',!showFiles);columns.classList.toggle('no-tools',!showTools);q('pg-files-toggle').setAttribute('aria-expanded',String(showFiles));q('pg-tools-toggle').setAttribute('aria-expanded',String(showTools));}
  function setExpanded(on){if(on&&!expanded)savedPanels=[!files.hidden,!tools.hidden];expanded=on;q('pg-expand').setAttribute('aria-pressed',String(on));q('pg-expand').textContent=on?'⛶ Restaurar':'⛶ Expandir';setPanels(...(on?[false,false]:savedPanels));}
  const mobileDialog=q('pg-mobile-dialog'), mobileSlot=q('pg-mobile-slot');
  let mobilePanel=null,mobileAnchor=null,mobileTrigger=null,focusInputOnClose=false;
  function restoreMobilePanel(){
    if(!mobilePanel)return;
    mobileAnchor.replaceWith(mobilePanel);
    mobilePanel=null;mobileAnchor=null;
    setPanels(!compact.matches,!compact.matches);
    if(focusInputOnClose){focusInputOnClose=false;input.focus({preventScroll:true});scroll();}else if(mobileTrigger?.isConnected)mobileTrigger.focus({preventScroll:true});
    mobileTrigger=null;
  }
  function showMobilePanel(panel,trigger,title){
    if(mobileDialog.open)return;
    mobilePanel=panel;mobileTrigger=trigger;mobileAnchor=document.createComment('panel position');
    panel.before(mobileAnchor);mobileSlot.append(panel);panel.hidden=false;
    trigger.setAttribute('aria-expanded','true');q('pg-mobile-title').textContent=title;
    mobileDialog.showModal();mobileDialog.scrollTop=0;
  }
  q('pg-mobile-close').onclick=()=>mobileDialog.close();
  mobileDialog.addEventListener('close',restoreMobilePanel);
  mobileDialog.addEventListener('click',e=>{
    if(e.target!==mobileDialog)return;
    const r=mobileDialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)mobileDialog.close();
  });
  function togglePanel(panel,trigger,title){
    if(compact.matches){showMobilePanel(panel,trigger,title);return;}
    const next=panel.hidden;expanded=false;q('pg-expand').setAttribute('aria-pressed','false');q('pg-expand').textContent='⛶ Expandir';
    setPanels(panel===files?next:!files.hidden,panel===tools?next:!tools.hidden);
  }
  q('pg-files-toggle').onclick=()=>togglePanel(files,q('pg-files-toggle'),'Explorador de archivos');
  q('pg-tools-toggle').onclick=()=>togglePanel(tools,q('pg-tools-toggle'),'Herramientas');
  q('pg-expand').onclick=()=>setExpanded(!expanded);
  compact.addEventListener('change',()=>{
    if(mobileDialog.open)mobileDialog.close();
    restoreMobilePanel();expanded=false;savedPanels=[!compact.matches,!compact.matches];setExpanded(false);
  });
  setPanels(!compact.matches,!compact.matches);
  function updateTheme(){q('pg-theme').textContent='Tema: '+activeTheme.name;q('pg-theme-status').textContent='TEMA: '+activeTheme.name.toUpperCase();status();}
  document.addEventListener('ntrun:theme',updateTheme);updateTheme();start();
})();
