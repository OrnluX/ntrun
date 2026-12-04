/* Educational fixtures; no native execution. */
const architectureData={
  "modules": [
    {
      "name": "Parser",
      "short": "Análisis del lenguaje",
      "phase": "05",
      "desc": "Reconoce la estructura de las instrucciones a partir de tokens. La gramática y los tipos concretos de NTRUN todavía deben especificarse.",
      "input": "git status",
      "output": "AST conceptual",
      "topics": [
        "Lexer",
        "Tokens",
        "AST",
        "Quoting"
      ],
      "code": "struct Command {\n    program: String,\n    args: Vec<String>,\n}",
      "link": "https://github.com/reubeno/brush"
    },
    {
      "name": "Execution",
      "short": "Motor de ejecución",
      "phase": "03–04",
      "desc": "Resuelve comandos internos o externos, prepara argumentos y entorno, y coordina la ejecución y el resultado.",
      "input": "Instrucción interpretada",
      "output": "Resultado / proceso hijo",
      "topics": [
        "PATH",
        "Argumentos",
        "Entorno",
        "Exit status"
      ],
      "code": "use std::process::Command;\n\nfn main() -> std::io::Result<()> {\n    let status = Command::new(\"git\")\n        .arg(\"status\")\n        .status()?;\n    println!(\"{status}\");\n    Ok(())\n}",
      "link": "https://doc.rust-lang.org/stable/std/process/struct.Command.html"
    },
    {
      "name": "Pipelines",
      "short": "Flujos de información",
      "phase": "06",
      "desc": "Coordina los flujos de datos entre operaciones. Los pipelines estructurados son una extensión pendiente de diseño.",
      "input": "Operaciones conectadas",
      "output": "Flujo de datos",
      "topics": [
        "stdin",
        "stdout",
        "stderr",
        "Pipes",
        "Cancelación"
      ],
      "code": "use std::process::{Command, Stdio};\n\nfn main() -> std::io::Result<()> {\n    let output = Command::new(\"git\")\n        .arg(\"status\")\n        .stdout(Stdio::piped())\n        .output()?;\n    println!(\"{}\", output.status);\n    Ok(())\n}\n// Captura de salida, no un pipeline completo.",
      "link": "https://doc.rust-lang.org/stable/std/process/"
    },
    {
      "name": "OS Interface",
      "short": "Integración nativa",
      "phase": "08",
      "desc": "Solicita operaciones mediante interfaces soportadas por Windows. Respeta permisos y límites de privilegios; NTRUN no se ejecutará en modo kernel.",
      "input": "Solicitud al sistema",
      "output": "Resultado / error del SO",
      "topics": [
        "Win32",
        "Handles",
        "I/O",
        "Permisos",
        "FFI"
      ],
      "code": "use std::fs;\n\nfn main() -> std::io::Result<()> {\n    for entry in fs::read_dir(\".\")? {\n        println!(\"{:?}\", entry?.path());\n    }\n    Ok(())\n}",
      "link": "https://doc.rust-lang.org/stable/std/fs/"
    }
  ],
  "systems": [
    {
      "name": "Terminal Host",
      "short": "Emulador existente",
      "desc": "Recibe la entrada y presenta la salida. Windows Terminal es un posible anfitrión; NTRUN es la shell, no el emulador.",
      "status": "Separación aprobada · ADR-0003",
      "topics": [
        "ANSI / VT",
        "Entrada",
        "Renderizado"
      ],
      "link": "https://github.com/OrnluX/ntrun/blob/main/docs/decisions/ADR-0003-shell-not-terminal-emulator.md"
    },
    {
      "name": "NTRUN",
      "short": "Shell nativa en Rust",
      "desc": "Interpreta instrucciones y administra su contexto en modo usuario. Coordina operaciones internas y procesos externos.",
      "status": "Rust / Windows / modo usuario aprobados",
      "topics": [
        "REPL",
        "CWD",
        "Entorno"
      ],
      "link": "https://github.com/OrnluX/ntrun/blob/main/docs/decisions/ADR-0009-native-user-mode-execution.md"
    },
    {
      "name": "Interfaces del sistema",
      "short": "Rust std / APIs soportadas",
      "desc": "Las abstracciones de biblioteca y las APIs de Windows permiten solicitar operaciones. No todas requieren cruzar la frontera del kernel.",
      "status": "Integración prevista",
      "topics": [
        "std",
        "Win32",
        "Handles",
        "FFI"
      ],
      "link": "https://doc.rust-lang.org/stable/std/"
    },
    {
      "name": "Windows Kernel",
      "short": "Procesos · Memoria · I/O",
      "desc": "Administra recursos, protección y planificación. NTRUN no ejecutará código propio en el kernel.",
      "status": "Frontera de privilegios · ADR-0009",
      "topics": [
        "Scheduling",
        "Memoria virtual",
        "Permisos"
      ],
      "link": "https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode"
    },
    {
      "name": "Hardware",
      "short": "CPU · RAM · SSD",
      "desc": "La CPU ejecuta instrucciones en ambos modos; el acceso a recursos protegidos y dispositivos está mediado por el sistema y sus controladores.",
      "status": "Contexto educativo",
      "topics": [
        "CPU",
        "Memoria",
        "Dispositivos"
      ],
      "link": "https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode"
    }
  ],
  "traces": [
    {
      "name": "Comando interno",
      "cmd": "echo Hola",
      "stages": [
        {
          "name": "Entrada",
          "value": "echo Hola",
          "desc": "Instrucción de ejemplo escrita por el usuario."
        },
        {
          "name": "Lexer",
          "value": "WORD(echo)\nWORD(Hola)",
          "desc": "Unidades léxicas ilustrativas; no proceden de un lexer real."
        },
        {
          "name": "Parser",
          "value": "Command(echo, [Hola])",
          "desc": "Representación conceptual; la gramática de NTRUN está pendiente."
        },
        {
          "name": "Execution",
          "value": "Resolver echo interno",
          "desc": "Resolución y preparación de la operación según el escenario."
        },
        {
          "name": "OS Interface",
          "value": "Escribir en la salida configurada",
          "desc": "Relación con recursos del sistema, cuando corresponde. No se realiza ninguna llamada real."
        },
        {
          "name": "Resultado",
          "value": "Hola\nExit code: 0",
          "desc": "Resultado ficticio, no una ejecución ni un benchmark."
        }
      ]
    },
    {
      "name": "Cambiar directorio",
      "cmd": "cd src",
      "stages": [
        {
          "name": "Entrada",
          "value": "cd src",
          "desc": "Instrucción de ejemplo escrita por el usuario."
        },
        {
          "name": "Lexer",
          "value": "WORD(cd)\nWORD(src)",
          "desc": "Unidades léxicas ilustrativas; no proceden de un lexer real."
        },
        {
          "name": "Parser",
          "value": "Command(cd, [src])",
          "desc": "Representación conceptual; la gramática de NTRUN está pendiente."
        },
        {
          "name": "Execution",
          "value": "Actualizar contexto de la shell",
          "desc": "Resolución y preparación de la operación según el escenario."
        },
        {
          "name": "OS Interface",
          "value": "Validar directorio y actualizar CWD",
          "desc": "Relación con recursos del sistema, cuando corresponde. No se realiza ninguna llamada real."
        },
        {
          "name": "Resultado",
          "value": "CWD: src/\nExit code: 0",
          "desc": "Resultado ficticio, no una ejecución ni un benchmark."
        }
      ]
    },
    {
      "name": "Proceso externo",
      "cmd": "git status",
      "stages": [
        {
          "name": "Entrada",
          "value": "git status",
          "desc": "Instrucción de ejemplo escrita por el usuario."
        },
        {
          "name": "Lexer",
          "value": "WORD(git)\nWORD(status)",
          "desc": "Unidades léxicas ilustrativas; no proceden de un lexer real."
        },
        {
          "name": "Parser",
          "value": "Command(git, [status])",
          "desc": "Representación conceptual; la gramática de NTRUN está pendiente."
        },
        {
          "name": "Execution",
          "value": "Resolver ejecutable, argumentos y entorno",
          "desc": "Resolución y preparación de la operación según el escenario."
        },
        {
          "name": "OS Interface",
          "value": "Crear proceso hijo, gestionar I/O y esperar",
          "desc": "Relación con recursos del sistema, cuando corresponde. No se realiza ninguna llamada real."
        },
        {
          "name": "Resultado",
          "value": "On branch main\nnothing to commit, working tree clean\nExit code: 0",
          "desc": "Resultado ficticio, no una ejecución ni un benchmark."
        }
      ]
    },
    {
      "name": "Pipeline",
      "cmd": "cat logs.txt | grep ERROR",
      "stages": [
        {
          "name": "Entrada",
          "value": "cat logs.txt | grep ERROR",
          "desc": "Instrucción de ejemplo escrita por el usuario."
        },
        {
          "name": "Lexer",
          "value": "WORD(cat)\nWORD(logs.txt)\nPIPE\nWORD(grep)\nWORD(ERROR)",
          "desc": "Unidades léxicas ilustrativas; no proceden de un lexer real."
        },
        {
          "name": "Parser",
          "value": "Pipeline\n├─ Command(cat, logs.txt)\n└─ Command(grep, ERROR)",
          "desc": "Representación conceptual; la gramática de NTRUN está pendiente."
        },
        {
          "name": "Execution",
          "value": "Conectar salida con entrada y coordinar operaciones",
          "desc": "Resolución y preparación de la operación según el escenario."
        },
        {
          "name": "OS Interface",
          "value": "Canal de comunicación según implementación",
          "desc": "Relación con recursos del sistema, cuando corresponde. No se realiza ninguna llamada real."
        },
        {
          "name": "Resultado",
          "value": "ERROR connection failed\nERROR timeout",
          "desc": "Resultado ficticio, no una ejecución ni un benchmark."
        }
      ]
    },
    {
      "name": "Expansión de variable",
      "cmd": "echo \"$HOME\"",
      "stages": [
        {
          "name": "Entrada",
          "value": "echo \"$HOME\"",
          "desc": "Instrucción de ejemplo escrita por el usuario."
        },
        {
          "name": "Lexer",
          "value": "WORD(echo)\nQUOTED($HOME)",
          "desc": "Unidades léxicas ilustrativas; no proceden de un lexer real."
        },
        {
          "name": "Parser",
          "value": "Command(echo, expansion(HOME))",
          "desc": "Representación conceptual; la gramática de NTRUN está pendiente."
        },
        {
          "name": "Execution",
          "value": "Expandir variable según semántica prevista",
          "desc": "Resolución y preparación de la operación según el escenario."
        },
        {
          "name": "OS Interface",
          "value": "No requiere crear proceso externo",
          "desc": "Relación con recursos del sistema, cuando corresponde. No se realiza ninguna llamada real."
        },
        {
          "name": "Resultado",
          "value": "/home/example\nRuta ficticia ilustrativa",
          "desc": "Resultado ficticio, no una ejecución ni un benchmark."
        }
      ]
    },
    {
      "name": "Redirección",
      "cmd": "echo Hola > output.txt",
      "stages": [
        {
          "name": "Entrada",
          "value": "echo Hola > output.txt",
          "desc": "Instrucción de ejemplo escrita por el usuario."
        },
        {
          "name": "Lexer",
          "value": "WORD(echo)\nWORD(Hola)\nREDIRECT(>)\nWORD(output.txt)",
          "desc": "Unidades léxicas ilustrativas; no proceden de un lexer real."
        },
        {
          "name": "Parser",
          "value": "Redirect\n├─ Command(echo, Hola)\n└─ stdout → output.txt",
          "desc": "Representación conceptual; la gramática de NTRUN está pendiente."
        },
        {
          "name": "Execution",
          "value": "Configurar destino de salida",
          "desc": "Resolución y preparación de la operación según el escenario."
        },
        {
          "name": "OS Interface",
          "value": "Abrir archivo con permisos apropiados",
          "desc": "Relación con recursos del sistema, cuando corresponde. No se realiza ninguna llamada real."
        },
        {
          "name": "Resultado",
          "value": "output.txt: Hola\nArchivo ficticio; sin salida en consola",
          "desc": "Resultado ficticio, no una ejecución ni un benchmark."
        }
      ]
    },
    {
      "name": "Comando inexistente",
      "cmd": "ntrun-example-missing",
      "stages": [
        {
          "name": "Entrada",
          "value": "ntrun-example-missing",
          "desc": "Instrucción de ejemplo escrita por el usuario."
        },
        {
          "name": "Lexer",
          "value": "WORD(ntrun-example-missing)",
          "desc": "Unidades léxicas ilustrativas; no proceden de un lexer real."
        },
        {
          "name": "Parser",
          "value": "Command(ntrun-example-missing)",
          "desc": "Representación conceptual; la gramática de NTRUN está pendiente."
        },
        {
          "name": "Execution",
          "value": "No se encuentra ejecutable ni comando interno",
          "desc": "Resolución y preparación de la operación según el escenario."
        },
        {
          "name": "OS Interface",
          "value": "No se inicia ningún proceso",
          "desc": "Relación con recursos del sistema, cuando corresponde. No se realiza ninguna llamada real."
        },
        {
          "name": "Resultado",
          "value": "Error: comando no encontrado\nCódigo de error por definir",
          "desc": "Resultado ficticio, no una ejecución ni un benchmark."
        }
      ]
    },
    {
      "name": "Error sintáctico",
      "cmd": "echo |",
      "stages": [
        {
          "name": "Entrada",
          "value": "echo |",
          "desc": "Instrucción de ejemplo escrita por el usuario."
        },
        {
          "name": "Lexer",
          "value": "WORD(echo)\nPIPE",
          "desc": "Los tokens pueden ser válidos por separado."
        },
        {
          "name": "Parser",
          "value": "Error: falta una operación después de |",
          "desc": "La gramática conceptual rechaza el pipeline incompleto."
        },
        {
          "name": "Resultado",
          "value": "Instrucción rechazada. Sin ejecución.",
          "desc": "No se llega a Execution ni a OS Interface."
        }
      ]
    }
  ]
};
function createArchitecture(data){
 const modes=["components","execution","system"],tabs=["summary","code","concepts","state"];
 const s={mode:"components",module:0,system:1,scenario:0,step:0,separation:65,zoom:100,labels:true,blueprint:false,tab:"summary",expanded:false};
 const valid=(v,n)=>Number.isInteger(v)&&v>=0&&v<n,clamp=(v,min,max)=>Math.max(min,Math.min(max,Math.round(v)));
 function set(k,v){
  if(k==="mode"&&modes.includes(v)){s.mode=v;s.tab="summary";}
  else if(k==="module"&&valid(v,data.modules.length))s.module=v;
  else if(k==="system"&&valid(v,data.systems.length))s.system=v;
  else if(k==="scenario"&&valid(v,data.traces.length)){s.scenario=v;s.step=0;}
  else if(k==="step"&&Number.isFinite(v))s.step=clamp(v,0,data.traces[s.scenario].stages.length-1);
  else if(k==="separation"&&Number.isFinite(v))s.separation=clamp(v,0,100);
  else if(k==="zoom"&&Number.isFinite(v))s.zoom=clamp(v,80,125);
  else if(k==="tab"&&tabs.includes(v))s.tab=v;
  else if(["labels","blueprint","expanded"].includes(k)&&typeof v==="boolean")s[k]=v;
  return {...s};
 }
 return {set,next(){return set("step",s.step+1)},prev(){return set("step",s.step-1)},resetView(){Object.assign(s,{separation:65,zoom:100,labels:true,blueprint:false});},get state(){return {...s}},get trace(){return data.traces[s.scenario]},get item(){return s.mode==="components"?data.modules[s.module]:s.mode==="system"?data.systems[s.system]:data.traces[s.scenario].stages[s.step]}};
}
if(typeof module!=='undefined'&&module.exports)module.exports={architectureData,createArchitecture};
