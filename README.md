# Browser Launcher

Herramienta simple basada en Playwright + TypeScript para abrir múltiples navegadores visibles de forma simultánea, permitiendo configurar:

- Cantidad de navegadores.
- URL única para todos los navegadores.
- URL diferente para cada navegador.
- Tipo de dispositivo: mobile o desktop.
- Ancho y alto personalizados del viewport.
- Contextos de navegador completamente aislados.

Está pensada principalmente para realizar pruebas manuales multiusuario, por ejemplo simular varios cadetes utilizando una aplicación de cadetería al mismo tiempo.


# Browser Launcher

Herramienta simple basada en Playwright + TypeScript para abrir múltiples navegadores visibles simultáneamente. Permite:

- Abrir N navegadores con BrowserContexts aislados.
- Configurar una URL global o una URL por navegador.
- Elegir dispositivo (`mobile` o `desktop`) y dimensiones personalizadas.
- Mantener los navegadores visibles para pruebas manuales multiusuario.

Índice
------

- [Browser Launcher](#browser-launcher)
- [Browser Launcher](#browser-launcher-1)
  - [Índice](#índice)
  - [Características](#características)
  - [Requisitos](#requisitos)
  - [Instalación](#instalación)
  - [Uso rápido](#uso-rápido)
  - [Parámetros](#parámetros)
    - [Valores por defecto de `--device`](#valores-por-defecto-de---device)
  - [Ejemplos](#ejemplos)
  - [Aislamiento entre navegadores](#aislamiento-entre-navegadores)
  - [Caso de uso: pruebas de cadetería](#caso-de-uso-pruebas-de-cadetería)
  - [Comandos rápidos](#comandos-rápidos)
  - [Futuras mejoras](#futuras-mejoras)

## Características

- Cada navegador usa un `BrowserContext` independiente (storage, cookies, IndexedDB y Service Workers aislados).
- Soporte para `mobile` y `desktop`.
- Viewport personalizable con `--width` y `--height`.
- Soporta una misma URL para todos o URLs distintas por navegador.
- Navegadores visibles para interacción manual.
- Cierre controlado con Ctrl+C (captura `SIGINT`).

## Requisitos

- Node.js (versión reciente recomendada)
- npm

## Instalación

Instala dependencias y Chromium:

```bash
npm install
npx playwright install chromium
```

## Uso rápido

Comando principal:

```bash
npx tsx src/index.ts --count 5 --url http://localhost:5173
```

Los argumentos se pasan después de `--`.

## Parámetros

- `--count`  : Número de navegadores a abrir (por defecto `1`).
- `--url`    : URL que usarán todos los navegadores (no usar junto con `--urls`).
- `--urls`   : Lista de URLs, una por navegador (debe coincidir con `--count`).
- `--device` : `mobile` o `desktop` (por defecto `desktop`).
- `--width`  : Ancho del viewport (sobrescribe el valor por `--device`).
- `--height` : Alto del viewport (sobrescribe el valor por `--device`).

### Valores por defecto de `--device`

- `mobile`  → 390 x 844
- `desktop` → 1440 x 900

## Ejemplos

- Abrir 5 navegadores desktop:

```bash
npx tsx src/index.ts --count 5 --url http://localhost:5173 --device desktop
```

- Abrir 5 navegadores mobile:

```bash
npx tsx src/index.ts --count 5 --url http://localhost:5173 --device mobile
```

- Abrir 10 navegadores:

```bash
npx tsx src/index.ts --count 10 --url http://localhost:5173
```

- Abrir 5 navegadores con dimensiones personalizadas:

```bash
npx tsx src/index.ts --count 5 --url http://localhost:5173 --width 412 --height 915
```

- URLs diferentes por navegador:

```bash
npx tsx src/index.ts --count 5 --urls \
  http://localhost:5173/cadete/1 \
  http://localhost:5173/cadete/2 \
  http://localhost:5173/cadete/3 \
  http://localhost:5173/cadete/4 \
  http://localhost:5173/cadete/5
```

> Nota: No mezclar `--url` y `--urls`.

## Aislamiento entre navegadores

Cada navegador se ejecuta en su propio `BrowserContext`, lo que garantiza aislamiento de:

- `localStorage` y `sessionStorage`
- Cookies
- IndexedDB
- Service Workers

Esto permite simular múltiples sesiones de usuario (p. ej., distintos JWT por navegador).

## Caso de uso: pruebas de cadetería

Ideal para pruebas manuales multiusuario: iniciar sesión con varios cadetes, mantener sesiones abiertas, probar WebSockets, notificaciones y flujo de pedidos.

Ejemplo de ejecución para 5 cadetes en mobile:

```bash
npx tsx src/index.ts --count 5 --url http://localhost:5173 --device mobile
```

## Comandos rápidos

- 5 navegadores desktop:

```bash
npx tsx src/index.ts --count 5 --url http://localhost:5173 --device desktop
```

- 5 navegadores mobile:

```bash
npx tsx src/index.ts --count 5 --url http://localhost:5173 --device mobile
```

- 10 navegadores:

```bash
npx tsx src/index.ts --count 10 --url http://localhost:5173
```

## Futuras mejoras

- Posicionamiento automático de ventanas
- Configuración mediante archivo JSON
- Perfiles y login automático
- Persistencia de sesiones
- Emulación de geolocalización y permisos
- Logs identificados por navegador

---

Si quieres, puedo también:

- traducir el README al inglés
- generar un ejemplo mínimo de `package.json` y `src/index.ts` para probar

Dime qué prefieres.
- Logs identificados por navegador/cadete.