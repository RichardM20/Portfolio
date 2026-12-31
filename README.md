# Portafolio de Richard Morales

React, TypeScript y Vite, publicado en Netlify.

## Comandos

- `npm run dev`: servidor local con las funciones de Netlify montadas
- `npm run build`: comprobación de tipos y compilación
- `npm run lint`: ESLint
- `npm run format`: da formato a todo el proyecto con Prettier
- `npm test`: pruebas de las funciones

## Estructura

- `src/components/sections/<sección>`: portada, proyectos y perfil, cada una con sus componentes
- `src/components/layout`: encabezado y pie
- `src/components/admin`: panel privado, cargado aparte
- `src/hooks` y `src/services`: estado y acceso a datos
- `src/lib`: textos, tipos y configuración
- `src/styles`: un archivo por sección, importados desde `src/index.css`
- `netlify`: funciones y ruta del panel

El contexto y las decisiones están en `docs/project_context.md`.
