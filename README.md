# Portafolio de Albani Barragán

Sitio estático en Astro con una portada profesional y un tema claro u oscuro.

## Empezar en Windows

Abre PowerShell en la carpeta que contiene `package.json`. Necesitas Node.js 22.23.4 o posterior. En una copia nueva del repositorio instala las dependencias y arranca el servidor en segundo plano.

```powershell
npm.cmd ci
npm.cmd run dev -- --background
npm.cmd run astro -- dev status
```

Abre la dirección que indica el último comando. Si ya hay un servidor activo, basta con consultar su estado. Para detenerlo, ejecuta `npm.cmd run astro -- dev stop`.

## Cómo recorrer el código

1. Empieza por [la portada](src/pages/index.astro). Cada archivo de [páginas](src/pages) define una ruta. El orden de los componentes dentro de `<Layout>` determina el orden en pantalla.
2. Abre [Layout.astro](src/layouts/Layout.astro). Es la plantilla común. Recibe el título y coloca el contenido de cada página en `<slot />`.
3. Revisa [Education.astro](src/components/home/Education.astro). Usa [TimelineEntry.astro](src/components/home/TimelineEntry.astro). Las *props* son los datos que recibe el componente, como `titulo` y `organizacion`. El *slot* llamado `fechas` permite insertar las fechas con su propio HTML. El resto del contenido ocupa la segunda columna.
4. Compara [los estilos globales](src/styles/global.css) con el bloque `<style>` de [Intro.astro](src/components/home/Intro.astro). Los primeros definen la paleta y la tipografía compartidas. El segundo se aplica a la presentación.

## Dónde hacer cada cambio

| Quiero cambiar | Archivo |
| --- | --- |
| Nombre, correo o enlaces sociales | [profile.js](src/data/profile.js) y [portfolio.json](src/data/portfolio.json) |
| Texto de presentación y botones | [Intro.astro](src/components/home/Intro.astro) |
| Navegación | [SiteHeader.astro](src/components/SiteHeader.astro) |
| Selector de tema | [ThemeToggle.astro](src/components/ThemeToggle.astro) |
## Comprobar cambios

Desde la raíz del proyecto, revisa los tipos y genera el sitio en `dist/`.

```powershell
npm.cmd run check
npm.cmd run build
```

En el navegador, cambia el tema, entra en Experimentos y recarga. El tema debe conservarse si el navegador permite guardar preferencias. Al mover el último pedido de 14 a 60 minutos, la media pasa de 11,6 a 20,8 minutos y la mediana se mantiene en 12.

Para profundizar, consulta las guías de Astro sobre [estructura](https://docs.astro.build/en/basics/project-structure/), [componentes](https://docs.astro.build/en/basics/astro-components/), [estilos](https://docs.astro.build/en/guides/styling/) y [scripts](https://docs.astro.build/en/guides/client-side-scripts/).
