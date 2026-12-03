/* Pure virtual workspace: no host I/O. Also usable by Node tests. */
function createWorkspace() {
  const root='/projects/ntrun';
  const initial = () => new Map([
    ['/',{kind:'dir'}],['/projects',{kind:'dir'}],[root,{kind:'dir'}],
    [root+'/src',{kind:'dir'}],[root+'/src/main.rs',{kind:'file',text:'// Archivo virtual de ejemplo\nfn main() { println!("Hello, NTRUN!"); }\n'}],[root+'/src/commands.rs',{kind:'file',text:'// Módulo ficticio para el Playground.\n'}],
    [root+'/docs',{kind:'dir'}],[root+'/docs/guide.md',{kind:'file',text:'# Guía virtual\nProbá pwd, ls y cd.\n'}],
    [root+'/logs',{kind:'dir'}],[root+'/logs/system.log',{kind:'file',text:'INFO demo initialized\nWARN example warning\nERROR example error\n'}],
    [root+'/Cargo.toml',{kind:'file',text:'[package]\nname = "ntrun-example"\nversion = "0.1.0"\nedition = "2024"\n'}],
    [root+'/README.md',{kind:'file',text:'# NTRUN — Proyecto de ejemplo\nProyecto ficticio del Terminal Playground.\nIncluye archivos, documentación y logs virtuales.\n'}]
  ]);
  let entries=initial(),cwd=root;
  const resolve=(path='')=>{
    if(path==='~'||path.startsWith('~/'))path=root+path.slice(1);
    const parts=(path.startsWith('/')?path:cwd+'/'+path).split('/'), stack=[];
    for(const p of parts){if(!p||p==='.')continue;if(p==='..')stack.pop();else stack.push(p);}
    return '/'+stack.join('/');
  };
  const children=(p)=>[...entries].filter(([path])=>path!==p&&(path.slice(0,path.lastIndexOf('/'))||'/')===p).map(([path,node])=>({path,name:path.split('/').pop(),kind:node.kind})).sort((a,b)=>a.kind===b.kind?a.name.localeCompare(b.name):a.kind==='dir'?-1:1);
  const ok=(text='',extra={})=>({code:0,text,...extra}),bad=text=>({code:1,text});
  const commands=[
    ['help','Muestra los comandos disponibles.','help'],['pwd','Muestra el directorio actual.','pwd'],['ls','Lista archivos y directorios.','ls -la'],['cd','Cambia el directorio actual.','cd src'],['cat','Muestra el contenido de un archivo.','cat README.md'],['echo','Imprime texto en la consola.','echo Hola, NTRUN'],['mkdir','Crea un directorio virtual.','mkdir demo'],['touch','Crea un archivo virtual vacío.','touch demo.txt'],['rm','Elimina un archivo virtual (sin recursión).','rm demo.txt'],['clear','Limpia la consola.','clear'],['status','Muestra el estado de la simulación.','status']
  ];
  function run(raw){
    const input=String(raw).trim();
    if(!input)return ok();
    // A deliberately small grammar: whitespace-separated arguments, no shell expansion or pipes.
    if(/[|;&<>`"'\\\u0000-\u001f]/.test(input))return bad('Sintaxis no disponible en esta simulación básica.');
    const [command,...args]=input.split(/\s+/),arg=args[0],p=arg?resolve(arg):cwd;
    if(command==='echo')return ok(input.slice(4).trimStart());
    if(command==='help'&&!args.length)return ok(commands.map(([c,d])=>c.padEnd(8)+' '+d).join('\n'));
    if(command==='pwd'&&!args.length)return ok(cwd);
    if(command==='clear'&&!args.length)return ok('',{clear:true});
    if(command==='status'&&!args.length)return ok('[ DESIGN ] Simulación local. Acceso al host deshabilitado.');
    if(command==='ls'&&args.every(a=>a==='-la'||a==='-l'||a==='-a')){const list=children(cwd);return ok(list.map(n=>n.name+(n.kind==='dir'?'/':'')).join(args.length?'\n':'  '));}
    if(command==='cd'&&args.length<=1){const target=arg?p:root;if(entries.get(target)?.kind!=='dir')return bad('cd: directorio no encontrado');cwd=target;return ok();}
    if(command==='cat'&&args.length===1){const node=entries.get(p);return node?.kind==='file'?ok(node.text):bad('cat: archivo no encontrado o no es un archivo');}
    if(['mkdir','touch'].includes(command)&&args.length===1){
      if(entries.has(p))return command==='touch'&&entries.get(p).kind==='file'?ok():bad(command+': la ruta ya existe');
      if(entries.size>=256||p.length>240)return bad('Límite del entorno virtual alcanzado.');
      const parent=p.slice(0,p.lastIndexOf('/'))||'/';
      if(entries.get(parent)?.kind!=='dir')return bad(command+': directorio padre no encontrado');
      entries.set(p,command==='mkdir'?{kind:'dir'}:{kind:'file',text:''});return ok();
    }
    if(command==='rm'&&args.length===1){if(entries.get(p)?.kind!=='file')return bad('rm: archivo no encontrado o no es un archivo');entries.delete(p);return ok();}
    return bad('Comando o argumentos no disponibles. Escribí help.');
  }
  return {root,commands,run,resolve,children,get cwd(){return cwd},get(path){const n=entries.get(path);return n?{...n}:undefined},reset(){entries=initial();cwd=root;},complete(prefix){return commands.map(c=>c[0]).filter(c=>c.startsWith(prefix));}};
}
if(typeof module!=='undefined'&&module.exports)module.exports={createWorkspace};
