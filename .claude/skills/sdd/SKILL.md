---
name: sdd
description: Úsala siempre que trabajes con Spec-Driven Development en este proyecto (docs/constitution.md o cualquier archivo dentro de specs/) - redactar, revisar o cambiar specs, planes y tareas, o implementar y validar tareas de una spec.
---

# Spec-Driven Development (SDD)

## Flujo

Constitución → Spec → Clarificación → Plan → Tareas → Implementación → Validación → Cambio.

- Lee `docs/constitution.md` antes de cualquier fase; nada puede contradecirla.
- Nunca pases a la siguiente fase sin la aprobación explícita del usuario.
- Cada fase la ejecuta su agente (ver "Agentes y comandos"): nunca hagas el trabajo de una fase directamente en la conversación principal. Pasa al agente las respuestas y decisiones del usuario.
- La spec manda: si algo no está en la spec, no se implementa. Si falta una decisión, para y pregunta.
- Un cambio de requisitos se hace primero en la spec, después en el plan y las tareas, y por último en el código.
- Cada spec vive en su propia carpeta: `specs/NNN-nombre/` con `spec.md`, `plan.md` y `tasks.md`.
- Si la funcionalidad ya existe en `src/app/`, la spec recoge cómo se comporta hoy. Los huecos van en "Preguntas abiertas" como cambios sugeridos. Cuando la spec esté aprobada, pregunta al usuario qué preguntas abiertas resolver (cada una se convierte en un cambio de requisito) y si quiere cubrir los requisitos sin tests; con esa respuesta el flujo sigue por Plan, Tareas, Implementación y Validación. Si el usuario no elige ninguna, el flujo para tras la Clarificación.
- Al terminar cada fase, actualiza `MEMORY.md`.

## Agentes y comandos

Cada fase pertenece a un agente de `.claude/agents/`; el comando `/sdd-*` ejecuta esa fase a mano. `coordinator` lleva el flujo completo, delega en los otros tres y para a pedir aprobación entre fases.

| Fase           | Agente        | Comando             | Límites                                                        |
| -------------- | ------------- | ------------------- | -------------------------------------------------------------- |
| Constitución   | —             | `/sdd-constitution` | Solo propone; escribe tras la aprobación.                      |
| Spec           | `planner`     | `/sdd-spec`         | Solo escribe en `specs/` y `MEMORY.md`.                        |
| Clarificación  | `reviewer`    | `/sdd-clarify`      | Solo detecta; nunca edita archivos.                            |
| Plan           | `planner`     | `/sdd-plan`         | Necesita `Status: approved`.                                   |
| Tareas         | `planner`     | `/sdd-tasks`        | Necesita un plan aprobado.                                     |
| Implementación | `implementer` | `/sdd-implement`    | UNA tarea por llamada, primero los tests.                      |
| Validación     | `reviewer`    | `/sdd-validate`     | Empieza con `VERDICT: APPROVED` o `VERDICT: CHANGES REQUIRED`. |
| Cambio         | `planner`     | `/sdd-change`       | Primero la spec; el plan y las tareas solo cuando se pida.     |

- `/sdd-status` dice en qué fase está una spec y el siguiente comando que hay que ejecutar.
- Un cambio pequeño que no merece una spec va por `/feature`, no por este flujo.
- Los subagentes no ven la conversación: pásales la fase, la petición y las decisiones del usuario, la carpeta de la spec y las reglas que deben leer (`CLAUDE.md`, `MEMORY.md`, `docs/constitution.md`).
- `reviewer` no puede editar `MEMORY.md`: devuelve las líneas que hay que registrar y las escribe `planner`.

## Idioma

Todo archivo que genera el flujo SDD (constitución, `spec.md`, `plan.md`, `tasks.md`, `MEMORY.md`) se escribe entero en español, incluidos sus encabezados, las palabras EARS y el formato de las tareas, tal como aparecen en las plantillas de abajo. El código, los identificadores, los nombres de los tests y los mensajes de commit van en inglés. La línea `Status:` y sus valores (`draft`, `approved`, `implemented`) y la marca `[NEEDS CLARIFICATION]` se mantienen tal cual, porque los agentes los leen.

## Legibilidad (spec, plan y tareas)

- Se escriben para que se lean de corrido: frases cortas y resumidas, sin relleno.
- Sin códigos ni referencias cruzadas: nada de `FR-3`, `NFR-1`, `US-2`, `T5`, "caso límite 2" o "principio 1". Si hace falta remitir a algo, se nombra por lo que es ("el requisito del menú móvil", "la tarea del botón de tema", "la regla de datos de la constitución").
- Nada de historiales de cambios, notas de quién aprobó qué ni comentarios del proceso dentro de los documentos: eso va en `MEMORY.md` o en el commit.

## Plantilla de la spec (spec.md)

```
# Spec NNN — <Nombre>
Status: draft | approved | implemented
## Contexto y objetivo
## Usuarios
## Historias de usuario
- Como <rol>, quiero <acción> para <beneficio>.
## Definiciones (solo si hay términos que se puedan interpretar de varias formas)
## Requisitos funcionales
## Requisitos no funcionales
## Casos límite
## Fuera de alcance
## Criterios de finalización
## Preguntas abiertas
- [NEEDS CLARIFICATION] <pregunta>
```

La spec describe el QUÉ y el PORQUÉ. Sin stack, arquitectura ni nombres de archivos.

Una spec tiene unas 60 líneas: como máximo 5 historias de usuario, 10 requisitos funcionales, 4 no funcionales, 5 casos límite, 5 puntos fuera de alcance y 6 criterios de finalización, cada uno en una línea. Los casos límite y lo que queda fuera de alcance cubren solo lo que toca el cambio o lo que un lector esperaría de él. El comportamiento que el cambio deja como está, y cómo se va a verificar algo, quedan fuera de la spec. Si no cabe, propón dividir la spec.

## Requisitos en EARS

- CUANDO <evento>, EL SISTEMA <respuesta>.
- SI <condición no deseada>, ENTONCES EL SISTEMA <respuesta>.
- MIENTRAS <estado>, EL SISTEMA <respuesta>.
- EL SISTEMA <comportamiento permanente>.

Cada requisito va en una lista sin numerar ni códigos y debe ser verificable: nada de "rápido", "intenso" o "bonito" sin un criterio medible.

## Plan (plan.md)

Secciones: Archivos y responsabilidades · API pública (inputs, outputs, tipos exportados) · Estado y derivados · Efectos secundarios del navegador (seguros con SSR y prerender) · Plantilla y accesibilidad · Decisiones justificadas con su alternativa descartada · Estrategia de tests con Vitest y TestBed, y lo que queda para validar en un navegador. Cada sección, breve; sin códigos de requisitos: si hace falta, se nombra el comportamiento.

## Tareas (tasks.md)

```
- [ ] **<Descripción corta>.** Hecho cuando: <comprobación verificable en una frase>.
```

Como máximo 20-30 min por tarea, en orden de dependencia. Si hay más de 10, propón dividir la spec.

## Implementación

Una tarea cada vez: primero los tests (rojo), después el código, `pnpm test` en verde, marca la tarea y para.

Cuando estén terminadas todas las tareas de la spec, antes de la Validación, elimina todos los comentarios del código que haya tocado la spec (`.ts`, `.html`, `.scss`, `src/index.html`). Única excepción: los bloques de documentación `/* … */` o `/** … */` de varias líneas (con `*` al inicio de cada línea) se conservan. Si algún comentario guardaba información útil (por ejemplo, valores duplicados que hay que mantener a mano), pásala antes a `MEMORY.md` o al plan.

## Validación

`pnpm test` en verde, `pnpm lint` limpio, `pnpm build` sin errores ni avisos de presupuesto nuevos, `pnpm exec prettier --check .` limpio y, para cambios de UI, una revisión en `pnpm start` sin violaciones de AXE (WCAG AA).
