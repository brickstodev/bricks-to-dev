# Constitución de bricks-to-dev

1. **Stack mínimo.** Solo Angular, Express (SSR), TypeScript, SCSS y Vitest, más ESLint y Prettier como herramientas de desarrollo; añadir cualquier otra dependencia exige aprobación escrita en la spec. Se comprueba en el diff de `package.json`.
2. **La spec manda.** No se escribe código sin una spec en `specs/NNN-*/` con `Status: approved`; un cambio de requisitos se hace primero en la spec y cada tarea sale de un requisito de la spec.
3. **Lógica separada de la interfaz.** Las reglas y transformaciones de datos viven en funciones o servicios TypeScript que no tocan el DOM; las plantillas solo leen signals y llaman a métodos, sin cálculos.
4. **Todo comportamiento tiene test.** Cada requisito funcional tiene al menos un test con Vitest + TestBed, sin librerías extra; una tarea no se cierra sin `pnpm test` en verde.
5. **Datos protegidos.** Nada de secretos, `.env`, emails ni teléfonos en el repo sin confirmación del dueño; no se guarda ni se envía a terceros ningún dato de visitantes sin su consentimiento explícito. Excepción: las preferencias que el visitante elige expresamente (como el tema) pueden guardarse solo en su navegador.
6. **Idioma.** Código, identificadores, tests y commits en inglés; textos visibles de la web, comentarios y documentos `.md` en español.
