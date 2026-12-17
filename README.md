# ElectroBodegón

Tienda web de electrodomésticos, TV y línea blanca con catálogo, filtros por categoría y marca, ficha de producto,
sucursales, pedido por WhatsApp y panel de administración para gestionar el inventario.

**Demo:** https://electro-bodegon.vercel.app · **Stack:** Angular 21 (SSR + hidratación) · TypeScript · Supabase · Vercel

## Qué resuelve
El negocio necesitaba mostrar su catálogo en internet, que cada producto compartiera bien su vista previa en
WhatsApp/Facebook (por eso SSR) y poder editar precios y productos sin tocar código.

## Funcionalidades
| Área | Detalle |
|---|---|
| Catálogo | Búsqueda, filtros por categoría y marca, ofertas, productos destacados |
| Producto | Galería, precio y oferta, relacionados, datos estructurados (schema.org) y Open Graph |
| Sucursales | Horarios y mapa; botón de pedido por WhatsApp |
| SEO | `robots.txt` y `sitemap.xml` dinámicos, canonical, SSR en cada petición |
| Administración | `/admin`: productos, portada, datos de la tienda (requiere Supabase) |
| Resiliencia | Si Supabase no responde, la tienda sigue mostrando el catálogo estático `public/assets/data/productos.json` |

## Arquitectura
```
src/app/core        modelos, configuración, servicios (Supabase, analítica, SEO, WhatsApp)
src/app/data        repositorios: Supabase (principal), JSON (respaldo) y FallbackProductRepository que los une
src/app/pages       home, catálogo, producto, sucursales
src/app/admin       panel de administración (carga diferida, sin SSR)
src/server*         servidor Express: cabeceras de seguridad, robots y sitemap
supabase/migrations esquema de la base de datos (reproducible)
docs/               producción, primer usuario administrador, guía del cliente
```
La interfaz solo conoce `ProductRepository`: cambiar de fuente de datos no toca las páginas.

## Ejecutar
```bash
npm install
cp .env.example .env     # SUPABASE_URL y SUPABASE_PUBLISHABLE_KEY (opcionales: sin ellas se usa el JSON)
npm start                # http://localhost:4200
npm run build && node dist/ElectroBodegon/server/server.mjs   # SSR de producción
```
Despliegue en Vercel y variables de entorno: [`docs/produccion.md`](docs/produccion.md).

## Estado y siguientes pasos
- Catálogo público y SSR: completos y desplegados.
- El panel `/admin` necesita un proyecto Supabase vivo: crear uno, aplicar `supabase/migrations/` y definir las variables.
- Productos sin fotografía real: [`docs/productos-sin-foto-real.md`](docs/productos-sin-foto-real.md).
