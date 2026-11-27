# TicketExpress+ · Tercera entrega (PWA)

PWA de venta y gestión de boletos. React 19, Vite 8, React Router (modo datos), Context + `useReducer`, API falsa local, QR en el cliente y `vite-plugin-pwa`.
**La autenticación, los pagos y las mutaciones son simulados** (se persisten en `localStorage`). No hay backend ni pasarela real.

## Instalación y ejecución
```
npm install
npm run dev            # desarrollo (el service worker no se activa aquí)
npm run build && npm run preview   # para probar la PWA e instalarla
```

## Credenciales de prueba (contraseña `demo123`)
| Rol | Correo |
|---|---|
| Administrador | admin@ticketexpress.com |
| Organizador | luis@organiza.com |
| Cliente | ana@correo.com |

## Mapa de rutas
| Ruta | Acceso |
|---|---|
| `/`, `/eventos`, `/eventos/:id`, `/carrito`, `/checkout`, `/login` | Público (checkout pide sesión) |
| `/boletos`, `/perfil` | Autenticado |
| `/admin`, `/admin/eventos`, `/admin/inventario` | Administrador u organizador |
| `/admin/reportes` | Administrador |
| `*` | 404 |

## Arquitectura
`src/api` (API falsa) · `src/context` (estado global) · `src/components` (Design System y layout) · `src/pages` (rutas; las de admin con carga diferida) · `src/hooks` (`useAsync` con `AbortController`).

## API falsa
`src/api/index.js` lee `public/api/{events,users,orders}.json` con `fetch` y simula latencia. Las escrituras (crear/editar/eliminar eventos, precios, órdenes) se guardan en `localStorage` (`te-api-*`) y a partir de ahí reemplazan al JSON. Para reiniciar los datos, borra el almacenamiento del sitio.

## Estado global
`AppContext` + `useReducer`: carrito, sesión y preferencias; acciones `ADD`, `REMOVE`, `CLEAR`, `LOGIN`, `LOGOUT`, `PREF`; persisten en `localStorage`.

## Boletos y QR
Cada línea de compra genera una orden/boleto. El QR (librería `qrcode`) codifica `TICKETEXPRESS:<id de la orden>`.

## PWA
Manifest con iconos 192, 512 y maskable. Service worker (Workbox): precache del app shell, `NetworkFirst` para `/api/`, `CacheFirst` para imágenes, `navigateFallback` y avisos de actualización y de disponibilidad offline. Los banners de los eventos son emojis, así que no generan peticiones de imagen.

## Despliegue en GitHub Pages
1. Sube el código a un repositorio público (rama `main`).
2. En Settings → Pages, elige "GitHub Actions" como fuente.
3. El workflow `.github/workflows/deploy.yml` compila con `VITE_BASE=/<repo>/` y publica `dist/`. `postbuild.mjs` copia `index.html` a `404.html` y `public/.nojekyll` evita Jekyll.

## Limitaciones
Sin backend real; los datos viven en el navegador; el pago, el correo y el login son simulados.
