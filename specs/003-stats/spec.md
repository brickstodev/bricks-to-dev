# Spec 003 — Cifras

Status: implemented

## Contexto y objetivo

Las Cifras son la tercera pieza de la portada y van justo debajo del Hero. Con tres datos rápidos dan una idea de la experiencia del autor y de lo que ha llevado a producción, para reforzar lo que el Hero acaba de contar. La referencia visual es el diseño de Figma "BricksTo.dev · Portada" (escritorio a 1440 px y móvil a 390 px, en ambos temas), con tres tarjetas como el diseño, aunque la tercera de Figma se sustituye por los años administrando sistemas Linux. La fila se reparte sola según cuántas tarjetas haya, para poder añadir o quitar cifras sin rehacer el diseño.

## Usuarios

- Visitantes (posibles clientes, empresas y colaboradores) desde escritorio o móvil, también con teclado o lector de pantalla.

## Historias de usuario

- Como posible cliente, quiero ver de un vistazo cuántos años lleva el autor construyendo software y administrando sistemas Linux, y cuántas apps tiene en producción, para valorar su experiencia.
- Como usuario de lector de pantalla, quiero que las cifras se lean como frases completas y con sentido, no como números sueltos.

## Definiciones

- Tarjeta de cifra: un recuadro con un valor grande en negrita y, debajo, una etiqueta pequeña.

## Requisitos funcionales

- EL SISTEMA muestra la sección Cifras en la portada, justo debajo del Hero y separada de él por el espacio de Figma, sin título visible y con el mismo ancho y márgenes laterales que el Hero.
- EL SISTEMA muestra tres tarjetas de cifra, en este orden: "5+" con la etiqueta "años construyendo software", "5+" con la etiqueta "años administrando sistemas Linux" y "7" con la etiqueta "apps en producción".
- EL SISTEMA muestra los valores como texto fijo, sin calcularlos ni animarlos; se cambian a mano cuando haga falta.
- MIENTRAS la ventana mide 1024 px o más, EL SISTEMA coloca hasta 4 tarjetas por fila, separadas por un hueco de 16 px; si en total hay de 1 a 4, las reparte en una sola fila a partes iguales y a todo el ancho del contenido: una sola tarjeta en total ocupa todo el ancho, dos van en mitades, tres en tercios y cuatro en cuartos.
- MIENTRAS las tarjetas están en fila, EL SISTEMA les da a todas las de una misma fila el mismo alto, aunque una etiqueta ocupe más líneas.
- MIENTRAS la ventana mide menos de 1024 px, EL SISTEMA muestra las tarjetas una encima de otra, a todo el ancho de la columna de contenido y con 12 px de separación.
- EL SISTEMA muestra cada tarjeta con el fondo, el borde, el radio, los tamaños y los pesos de Figma y de los tokens en cada tema, con un alto mínimo de 100 px y el valor y la etiqueta arriba a la izquierda.
- EL SISTEMA expone la sección al lector de pantalla solo como una lista llamada "Cifras" con un elemento por tarjeta, sin región con nombre ni título oculto.
- EL SISTEMA hace que el lector de pantalla lea cada elemento de una sola vez, con el valor y la etiqueta juntos: "más de 5 años construyendo software", "más de 5 años administrando sistemas Linux" y "7 apps en producción".

## Requisitos no funcionales

- WCAG 2.2 AA: los textos cumplen el contraste AA en ambos temas; el borde es decorativo, lleva el color de Figma y no se le exige 3:1; la sección no añade paradas de foco.
- Coincidencia con Figma ±2 px en ambos temas: a 390 px (tarjetas de 342 px de ancho) y a 1440 px (tres tarjetas en tercios, como las tres columnas de Figma).
- Entre 320 y 1439 px, y con zoom al 200 %, nada se corta ni hay desplazamiento horizontal; el texto se ve completo antes de que cargue el JavaScript, sin saltos de diseño al cargarlo.
- La sección no carga nada de terceros.

## Casos límite

- Por debajo de 360 px y por encima de 1440 px, la sección sigue el ancho y los márgenes laterales del Hero.
- Entre 1024 y 1439 px, las tarjetas de la fila encogen a partes iguales y siguen repartiéndose el ancho completo del contenido.
- SI la etiqueta no cabe en una línea, por ancho, por zoom o por ir en cuartos a 1024 px, ENTONCES pasa a la línea siguiente y la tarjeta crece por encima de los 100 px sin cortar el texto.
- SI un valor cambia a mano por otro más largo, ENTONCES la tarjeta lo muestra entero sin desbordarse y su texto para el lector cambia con él: "10+" se lee "más de 10".
- SI hay 5 tarjetas o más, ENTONCES desde 1024 px la primera fila va en cuartos y las filas siguientes también van en cuartos, alineadas a la izquierda, tengan las tarjetas que tengan, aunque solo haya una.

## Fuera de alcance

- La tarjeta "artículos en el diario de obra": llegará con la spec del blog, contando las entradas reales.
- Calcular los valores a partir de datos (proyectos, años o entradas del blog).
- Cualquier animación o contador de los valores.
- Hacer enlaces de las tarjetas.
- El resto de secciones de la portada: cada una tendrá su spec.

## Criterios de finalización

- La portada muestra, bajo el Hero y con su mismo ancho, las tarjetas "5+ años construyendo software", "5+ años administrando sistemas Linux" y "7 apps en producción", en ese orden y sin título visible.
- En ambos temas, la sección coincide con Figma ±2 px a 390 px y a 1440 px, y las tarjetas de una fila tienen el mismo alto.
- Desde 1024 px, la fila se reparte en partes iguales de 1 a 4 tarjetas (una sola a todo el ancho) y las sobrantes van en cuartos alineadas a la izquierda; por debajo de 1024 px van apiladas.
- Entre 320 y 1439 px, y con zoom al 200 %, nada se corta ni hay desplazamiento horizontal.
- En el árbol de accesibilidad de Chrome hay una lista "Cifras" de tres elementos que se leen de una vez como "más de 5 años construyendo software", "más de 5 años administrando sistemas Linux" y "7 apps en producción"; AXE o Lighthouse no dan violaciones en ningún tema; VoiceOver lo prueba el usuario.
- El texto de las tarjetas se ve sin JavaScript y la sección no carga nada de terceros.

## Preguntas abiertas

Ninguna.
