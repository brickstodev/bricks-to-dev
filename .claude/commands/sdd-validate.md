---
description: SDD · Valida la spec requisito por requisito (tests + Chrome DevTools)
agent: accept edits
---

Recorre specs/$0/spec.md requisito a requisito. Para cada requisito indica qué test lo cubre y el resultado de ejecutarlo con pnpm test.

Los requisitos que los tests no pueden verificar (lo que se ve en un navegador, o lo que solo muestra una build) verifícalos con el MCP de Chrome DevTools en la web arrancada con `pnpm start` (http://localhost:4200, incluida la vista móvil de 375 px) o haciendo la build.

Si algún requisito no está cubierto o falla, dilo con claridad. NO arregles nada todavía. Después revisa los criterios de finalización y dame un veredicto: ¿se cumple la spec?
