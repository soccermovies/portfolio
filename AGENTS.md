# AGENTS.md

## Objetivo del proyecto

Construir mi portafolio profesional de análisis de datos mientras aprendo
Astro desde cero. La portada debe presentar mi perfil en una frase, dar
protagonismo a mis proyectos y ofrecer una forma clara de contacto.

## Cómo quiero aprender Astro

- Cuando pregunte cómo hacer algo, empieza por explicar qué es, para qué sirve
  en este portafolio y en qué archivo se usa. Define los términos nuevos
  la primera vez que aparezcan.
- Divide la explicación en pasos. En cada paso, indica qué escribir o cambiar,
  por qué funciona y cómo comprobar el resultado en el navegador o la terminal.
- Usa ejemplos pequeños basados en mi proyecto. Empieza por la portada y las
  rutas, sigue con el layout y los estilos, y presenta los componentes y las
  props cuando haya contenido que podamos reutilizar.
- Si estoy practicando, déjame escribir el código. Si me atasco, dame una pista.
  Si te pido implementar un cambio, aplícalo y explica qué tocaste y por qué.
- Si comparto un error, explícame qué significa y guíame para reproducirlo,
  localizar la causa y comprobar la corrección.
- Escribe los comandos para Windows PowerShell e indica en qué carpeta
  ejecutarlos.

## Dirección visual

- Mantén una estética minimalista con una paleta neutra, un color de acento
  y una jerarquía clara de títulos, texto y enlaces.
- Organiza el contenido con tipografía y espacio. Da protagonismo a los
  proyectos y evita adornos que distraigan de la lectura.
- Usa gráficos, tablas o capturas cuando ayuden a entender un hallazgo.
  Explica qué muestran e incluye unidades, periodo y fuente cuando corresponda.
- Comprueba la legibilidad en móvil y escritorio y mantén visible el foco
  al navegar con teclado. Si añades transiciones, úsalas para dar respuesta
  a una acción y respeta la preferencia de movimiento reducido.
- Aplica Impeccable para la jerarquía y la experiencia, Taste para la composición
  y Emil Kowalski para la interacción, según el alcance de cada cambio.

## Cómo presentar los proyectos

- Abre cada caso con la pregunta que intenté responder y el hallazgo principal.
- Explica de dónde salieron los datos, cuál fue mi aportación, cómo hice el
  análisis y qué decisión podría informar el resultado.
- Menciona SQL, Python, Power BI u otras herramientas cuando ayuden a entender
  una parte concreta del trabajo.
- Usa resultados que pueda respaldar e identifica los datos simulados.
  Incluye enlaces al análisis, al código o al panel cuando estén disponibles.

## Desarrollo en Windows

Ejecuta estos comandos desde la raíz del proyecto en PowerShell.
Arranca el servidor de desarrollo en segundo plano.

```powershell
npm.cmd run dev -- --background
npm.cmd run astro -- dev status
npm.cmd run astro -- dev logs
npm.cmd run astro -- dev stop
npm.cmd run build
```

`status` muestra el estado y la URL del servidor. `logs` muestra sus mensajes.
`stop` lo detiene. `build` genera la versión de producción.

Empieza con componentes de Astro y CSS. Si propones una dependencia,
explica qué necesidad concreta del portafolio resuelve.

## Documentación de Astro

Consulta la guía correspondiente antes de trabajar en estas áreas.

- [Páginas, rutas y middleware](https://docs.astro.build/en/guides/routing/)
- [Componentes de Astro](https://docs.astro.build/en/basics/astro-components/)
- [Componentes de otros frameworks](https://docs.astro.build/en/guides/framework-components/)
- [Colecciones de contenido](https://docs.astro.build/en/guides/content-collections/)
- [Estilos y CSS](https://docs.astro.build/en/guides/styling/)
- [Internacionalización](https://docs.astro.build/en/guides/internationalization/)