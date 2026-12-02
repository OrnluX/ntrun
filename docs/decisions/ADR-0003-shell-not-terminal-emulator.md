# ADR-0003 — Shell independiente del emulador de terminal

- Estado: Aceptado.
- Fecha de registro y ratificación: 2026-12-02.
- Área: Arquitectura.
- Decisiones relacionadas: [ADR-0002](ADR-0002-windows-first.md), [ADR-0009](ADR-0009-native-user-mode-execution.md).
- Evidencia de aprobación: el mantenedor ratificó el conjunto ADR-0001 a ADR-0009 en F00.6 y autorizó su documentación y publicación. Base documental: `674c76fab247a92e22478ce3411f8097a6ef133b`.

## Contexto

La meta inicial es interpretar comandos, ejecutar procesos y scripts y gestionar el entorno, con una interfaz interactiva de estética propia.

## Restricciones

Separar la interpretación y ejecución del renderizado de la terminal. La apariencia no debe imponer una GUI ni contaminar salidas redirigidas.

## Alternativas consideradas

- Construir shell y emulador gráfico conjuntamente: permitiría controlar el renderizado, pero ampliaría el alcance y el mantenimiento.
- Delegar la interpretación a otra shell: reduciría el esfuerzo inicial, pero no cumpliría el objetivo de construir y comprender el intérprete propio.

Estas alternativas se registran como contraste razonado de la decisión, no como evaluaciones empíricas ejecutadas.

## Decisión

Construir una shell capaz de alojarse en un emulador existente, como Windows Terminal. El prompt y la salida podrán utilizar ANSI/VT según capacidades y configuración del anfitrión. Un emulador propio queda fuera del alcance inicial.

## Consecuencias y riesgos

Menor alcance inicial y separación de responsabilidades. El fondo, las fuentes y otros aspectos del renderizado pueden depender del anfitrión. Se deberán considerar Unicode, detección de terminal y salidas no interactivas.

## Validación

Probar la shell en un emulador existente y verificar salida interactiva y redirigida, sin decoración indebida. No hay todavía REPL ni renderizado implementado.

## Referencias

- [Visión](../project/VISION.md)
- [Alcance](../project/SCOPE.md)
- [Principios](../project/PRINCIPLES.md)
- [Roadmap de shell](../roadmap/SHELL.md)
