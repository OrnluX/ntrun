(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.PerformanceLab=api;
})(globalThis,function(){
  'use strict';
  const stats={p50:'Mediana (p50)',p95:'Percentil 95 (p95)',mean:'Media',max:'Máximo'};
  const repeated=Object.keys(stats);
  const metrics={
    startup:{name:'Tiempo de arranque',unit:'ms',direction:'lower',scenarios:{warm:'Arranque caliente',cold:'Arranque frío'},stats:repeated},
    private:{name:'Memoria privada comprometida',unit:'MB',direction:'lower',scenarios:{idle:'Memoria en reposo',after:'Después de ejecutar comandos'},stats:repeated},
    working:{name:'Working set',unit:'MB',direction:'lower',scenarios:{idle:'Working set en reposo',running:'Durante ejecución'},stats:repeated},
    cpu:{name:'CPU en reposo',unit:'%',direction:'lower',scenarios:{stable:'Sesión interactiva estabilizada'},stats:repeated},
    latency:{name:'Latencia de comandos',unit:'ms',direction:'lower',scenarios:{internal:'Comando interno trivial',external:'Proceso externo'},stats:repeated},
    throughput:{name:'Throughput de pipelines',unit:'MB/s',direction:'higher',scenarios:{text:'Pipeline de texto',bytes:'Pipeline de bytes'},stats:repeated},
    size:{name:'Tamaño del ejecutable',unit:'MB',direction:'lower',scenarios:{release:'Build release'},stats:[]}
  };
  const shells={ntrun:'NTRUN',pwsh:'PowerShell 7',cmd:'CMD',nu:'Nushell',wsl:'Bash / WSL'};
  const views={comparison:'Comparativa',distribution:'Distribución',history:'Evolución',method:'Metodología'};
  const phases=[
    {name:'Definición',text:'Definir pregunta, hipótesis y operación equivalente. Separar inicialización, ejecución, salida y cierre; distinguir intérprete, emulador y WSL.',detail:'Salida: escenario y fronteras de medición documentados.'},
    {name:'Preparación',text:'Registrar commit, versiones, target, flags, CPU, RAM, almacenamiento, sistema, energía y herramientas. Usar release cuando represente el caso real.',detail:'Salida: ficha reproducible y condiciones de ejecución.'},
    {name:'Calentamiento',text:'Definir arranque frío y caliente operacionalmente. Declarar política de caché y calentamientos; estabilizar las sesiones interactivas.',detail:'Salida: política de caché, calentamientos y ventana de estabilización.'},
    {name:'Medición',text:'Repetir según el escenario. Separar memoria privada comprometida y working set; definir intervalo de CPU, tamaño de entrada/salida y unidades. Registrar muestras y errores.',detail:'Herramientas candidatas: Hyperfine, Rust Instant, VMMap y WPR/WPA.'},
    {name:'Análisis',text:'Calcular N, p50/p95 y dispersión cuando proceda. No descartar atípicos sin justificar; comparar con una línea base equivalente, evaluar ruido y perfilar antes de atribuir mejoras.',detail:'Salida: distribución, incertidumbre y limitaciones.'},
    {name:'Publicación',text:'Conservar datos crudos útiles y procedimiento reproducible, sin secretos ni trazas masivas. Publicar solo resultados verificados, junto con diferencias de plataforma y entorno.',detail:'Salida: evidencia revisable, no una afirmación de superioridad.'}
  ];
  const fields=['Mediana','Percentil 95','Media','Desviación estándar','Mínimo','Máximo','Cantidad de muestras','Calentamientos','Commit evaluado','Fecha de medición','Versión del ejecutable','Entorno','Metodología'];
  function freeze(obj){Object.values(obj).forEach(v=>{if(v&&typeof v==='object')freeze(v);});return Object.freeze(obj);}
  freeze(metrics);freeze(stats);freeze(shells);freeze(views);freeze(phases);freeze(fields);
  const has=(obj,key)=>typeof key==='string'&&Object.prototype.hasOwnProperty.call(obj,key);
  function initial(){return {metric:'startup',scenario:'warm',stat:'p50',shells:Object.keys(shells),view:'comparison',inspector:null,phase:0,expanded:false};}
  function valid(s){
    return !!s&&has(metrics,s.metric)&&has(metrics[s.metric].scenarios,s.scenario)&&
      (metrics[s.metric].stats.length?metrics[s.metric].stats.includes(s.stat):s.stat===null)&&
      Array.isArray(s.shells)&&s.shells.every(k=>has(shells,k))&&new Set(s.shells).size===s.shells.length&&
      has(views,s.view)&&(s.inspector===null||s.shells.includes(s.inspector))&&
      Number.isInteger(s.phase)&&s.phase>=0&&s.phase<phases.length&&typeof s.expanded==='boolean';
  }
  function reduce(state,action){
    if(!valid(state)||!action||typeof action!=='object')throw new TypeError('Invalid state or action');
    const s={...state,shells:[...state.shells]},v=action.value;
    switch(action.type){
      case 'metric':
        if(!has(metrics,v))throw new RangeError('Invalid metric');
        s.metric=v;s.scenario=Object.keys(metrics[v].scenarios)[0];
        s.stat=metrics[v].stats.includes(s.stat)?s.stat:(metrics[v].stats[0]??null);break;
      case 'scenario':s.scenario=v;break;
      case 'stat':s.stat=v;break;
      case 'shell':
        if(!has(shells,v))throw new RangeError('Invalid shell');
        s.shells=s.shells.includes(v)?s.shells.filter(k=>k!==v):Object.keys(shells).filter(k=>k===v||s.shells.includes(k));
        if(!s.shells.includes(s.inspector))s.inspector=null;break;
      case 'view':s.view=v;break;
      case 'inspect':s.inspector=v;break;
      case 'phase':s.phase=v;break;
      case 'next':s.phase=Math.min(phases.length-1,s.phase+1);break;
      case 'prev':s.phase=Math.max(0,s.phase-1);break;
      case 'expand':s.expanded=!s.expanded;break;
      default:throw new RangeError('Invalid action');
    }
    if(!valid(s))throw new RangeError('Invalid resulting state');
    return s;
  }
  function result(state,shell){
    if(!valid(state)||!has(shells,shell))throw new RangeError('Invalid query');
    return {shell,metric:state.metric,scenario:state.scenario,stat:state.stat,available:false,value:null,fields:Object.fromEntries(fields.map(k=>[k,null])),raw:null};
  }
  return Object.freeze({metrics,stats,shells,views,phases,fields,initial,valid,reduce,result});
});
