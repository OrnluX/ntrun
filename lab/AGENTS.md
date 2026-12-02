# AGENTS.md — Laboratorio

Aplicar primero `../AGENTS.md`. Este espacio existe para aprender Rust, sistemas operativos, compilación, memoria, hardware y rendimiento mediante experimentos reproducibles, no para entregar funcionalidades del producto de forma encubierta.

## 1. Metodología educativa

El modo predeterminado para actividades educativas es `LEARNING`. Partir de los conocimientos previos del mantenedor en JavaScript y PHP; no equiparar experiencia web con dominio de ownership, FFI, ABI o internals del kernel. Explicar los conceptos necesarios en relación con el experimento concreto, sin imponer cursos completos de prerrequisitos.

Ciclo de cada experimento:

1. Definir objetivo educativo y pregunta concreta.
2. Establecer hipótesis, fundamentos y restricciones relevantes; consultar documentación oficial actualizada.
3. Proponer procedimiento y criterios de éxito, con pistas antes de soluciones completas.
4. Dejar que el mantenedor escriba el código cuando corresponda; revisar errores y explicar su causa. No resolver ejercicios sin solicitud expresa.
5. Ejecutar o guiar la ejecución autorizada; registrar evidencia y resultados reales.
6. Contrastar observaciones con la hipótesis, identificar limitaciones y proponer la siguiente pregunta.

Explicar qué ocurre en cada capa cuando corresponda (código Rust, compilador, biblioteca estándar, API, kernel, hardware). Distinguir modelo pedagógico, contrato documentado y comportamiento observado en una plataforma concreta.

## 2. Organización y aislamiento

Crear experimentos cuando exista una pregunta real, con nombres descriptivos en inglés. Cada experimento puede tener `README.md`, código, manifiesto Cargo propio si lo necesita, fixtures y `OBSERVATIONS.md` cuando las observaciones sean extensas. No crear paquetes vacíos, workspaces globales ni dependencias cruzadas por anticipado.

El código experimental no es automáticamente apto para producción. No agregarlo como dependencia de `shell/` ni incorporar sus conclusiones a contratos del producto sin revisión, evidencia y autorización. Etiquetar código deliberadamente incompleto, inseguro o demostrativo; no presentar pseudocódigo como una solución ejecutable.

## 3. Evidencia y reproducibilidad

Registrar propósito, hipótesis, entorno (SO, arquitectura, versiones y toolchain), commit o identificación del código, procedimiento, comandos, condiciones de ejecución, resultados, interpretación y limitaciones. Conservar unidades y datos originales necesarios para verificar las conclusiones; separar datos observados de estimaciones. No afirmar que un resultado en WSL representa Windows nativo o que una operación llegó al disco o hardware sin evidencia.

Para mediciones, controlar variables relevantes, repetir según necesidad, identificar ruido y reportar distribución cuando proceda. No comparar configuraciones incompatibles. Consultar Rust/Cargo, Win32, Linux man-pages, Bash y fuentes primarias según el tema. Registrar versión, fecha o commit de fuentes cuando afecten la reproducibilidad.

## 4. Seguridad experimental

Utilizar fixtures y directorios temporales aislados. No experimentar con datos reales, procesos críticos, privilegios elevados, registro de producción, drivers, configuración global ni redes ajenas sin autorización específica y medidas de recuperación. No ejecutar código externo sin revisar su procedencia y efectos. Evitar pruebas destructivas; una demostración de `unsafe` debe tener objetivos explícitos, invariantes y aislamiento apropiado. No introducir secretos, volcados sensibles ni grandes artefactos generados en el repositorio público.

No marcar un experimento como realizado si solo se diseñó. Registrar bloqueos, resultados inesperados y aprendizajes, incluso si contradicen la hipótesis inicial.
