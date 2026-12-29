# Goober Theme Lab

Modernización del ejemplo original de [Goober](https://github.com/cristianbote/goober) para **Next.js 16 App Router**. La demo conserva el espíritu del ejemplo —CSS-in-JS pequeño y renderizado en servidor— y añade un laboratorio interactivo de temas y componentes.

## Stack

- Node.js `26.14.0` y npm `12.2.3`
- Next.js `16.5.3`
- React y React DOM `19.3.1`
- TypeScript `7.1.2`
- Goober `2.2.0`, con `goober/prefixer` y `goober/should-forward-prop`
- Vitest, Testing Library, Oxlint, Oxfmt y Playwright

## Funcionalidades

- Tres temas: claro, oscuro y alto contraste.
- Cuatro acentos, dos densidades y tres niveles de radio.
- Movimiento desactivable, respetando siempre `prefers-reduced-motion`.
- Galería de botones, campos, switches y tarjetas compuestas.
- Preferencias validadas y persistentes en `localStorage`.
- Contraste WCAG AA en todas las combinaciones de tema y acento.
- Funcionamiento en memoria cuando el almacenamiento del navegador no está disponible.
- Snippet de Goober con los tokens activos y copia al portapapeles.
- Estados de carga, error y página no encontrada.
- Diseño responsive y navegación por teclado.

## Ejecutar localmente

```bash
nvm use
npm ci
npm run dev
```

Abre `http://localhost:3000`.

Para producción:

```bash
npm run build
npm run start
```

## Integración SSR

Goober mantiene una caché global de estilos durante el render de servidor. El ejemplo oficial extrae CSS en `layout.tsx`, pero en App Router ese punto puede ser anterior al render de los componentes hijos.

Esta demo utiliza un registro cliente en `src/components/goober-registry.tsx`:

1. `setup(createElement, prefix, useTheme, ...)` inicializa Goober una vez por runtime.
2. Los componentes estilizados generan sus clases durante el render.
3. `useServerInsertedHTML` inyecta `extractCss()` en un bloque `<style id="_goober">`.
4. El navegador reutiliza ese bloque al hidratar, sin cargar una segunda hoja de estilos.

La página es estática y el primer render usa siempre el tema claro. Las preferencias guardadas se restauran después del montaje para evitar diferencias de hidratación y renders dinámicos concurrentes sobre la caché global de Goober.

## Scripts

| Script          | Descripción                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Servidor de desarrollo                   |
| `npm run build` | Build de producción                      |
| `npm run start` | Servidor de producción                   |
| `npm run check` | Formato, lint, tipos y pruebas unitarias |
| `npm test`      | Pruebas unitarias y de componentes       |
| `npm run e2e`   | Playwright contra producción             |
| `npm run audit` | Auditoría de dependencias                |

## Pruebas

```bash
npm run check
npx playwright install chromium
npm run e2e
```

Playwright construye y levanta la aplicación en `127.0.0.1:3100`. Las pruebas E2E comprueban interacciones, persistencia, navegación por teclado, la página 404, responsive y la presencia de reglas Goober en el HTML SSR.

## Créditos

- [Goober](https://goober.rocks), de Cristian Bote y contribuyentes.
- [Ejemplo original de Next.js](https://github.com/vercel/next.js/tree/canary/examples/with-goober).
- La demo, la integración App Router y el laboratorio de temas son una modernización propia de este repositorio.
