# Ingeniería de rendimiento

Aplicar [ADR-0008](../decisions/ADR-0008-evidence-based-performance.md). Los objetivos exploratorios se mantienen en el [roadmap de shell](../roadmap/SHELL.md); no se convierten todavía en límites obligatorios ni resultados.

## Metodología inicial

1. Definir pregunta, hipótesis, escenario y operación equivalente entre productos. Separar tiempo de inicialización, ejecución del comando, salida y cierre; distinguir coste del emulador y de WSL.
2. Registrar commit, ejecutable, versión y flags de build, target, CPU, RAM, almacenamiento, SO, configuración energética, herramientas y condiciones de ejecución. Usar build release cuando represente el caso real.
3. Definir arranque frío/caliente de forma operacional; indicar política de caché y calentamiento. Repetir suficientes veces para obtener distribuciones útiles, reportar N, p50/p95 y dispersión cuando proceda. No eliminar outliers sin justificación.
4. Medir memoria privada comprometida y working set por separado; indicar unidad decimal o binaria. Definir tiempo de muestreo para CPU en reposo y ventana de estabilización. Para latencia y throughput especificar tamaño de entrada y salida.
5. Comparar con la línea base bajo condiciones equivalentes. Identificar ruido, limitaciones, incertidumbre y cambios de comportamiento. Perfilar antes de atribuir la mejora a un componente.
6. Conservar datos crudos útiles y procedimiento reproducible, sin secretos ni trazas masivas en Git. Publicar únicamente métricas verificadas y documentar diferencias de plataforma.

## Herramientas candidatas

- [Hyperfine](https://github.com/sharkdp/hyperfine): tiempos de ejecución repetidos; controlar el overhead de la shell anfitriona y el mecanismo de lanzamiento.
- [VMMap](https://learn.microsoft.com/en-us/sysinternals/downloads/vmmap): composición de memoria virtual y física del proceso.
- [Windows Performance Recorder](https://learn.microsoft.com/en-us/windows-hardware/test/wpt/windows-performance-recorder) y WPA: trazas de CPU, memoria e I/O; considerar coste de instrumentación, permisos y privacidad.

No se instalan herramientas en F00.8 ni se fija una suite exclusiva. Las métricas de una shell trivial y otra con funcionalidades distintas no prueban superioridad general. No usar benchmarks sintéticos de la web como mediciones reales.

La primera línea base se obtendrá en la etapa 00 cuando exista un binario. Los presupuestos de regresión y la plataforma de referencia definitiva quedan pendientes de evidencia.
