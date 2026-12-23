# NEXON CUSTOM v0.1

Starter visual de la tienda NEXON. El catálogo está intencionalmente vacío: no publicar productos, stock ni precios inventados.

## Requisitos
- Node.js 20.9 o superior (recomendado: versión LTS vigente)
- npm

## Instalar y ejecutar en Windows PowerShell
```powershell
npm install
npm run dev
```
Abrir http://localhost:3000

## Logo
El logo proporcionado está en `public/logo/nexon-logo.png`.

## Ofertas de Navidad
Un producto sale en Ofertas cuando `oldPrice` es mayor que `price`. La cuenta regresiva usa `offerEnds` en `src/data/store.ts`. El árbol 3D usa three.js (se instala con `npm install`).

## Información de la tienda
Completá `policies` (envíos, pagos, garantía, cambios), `hours` y `legal` en `src/data/store.ts`. Si están vacíos, la página avisa que la información llegará pronto. Antes de vender, revisá con un profesional los textos legales y los enlaces de Defensa del Consumidor y botón de arrepentimiento.

## Animaciones
Se desactivan solas para quienes tienen activada la opción de reducir movimiento en su dispositivo.

## Cargar la tienda
- Productos: `src/data/products.ts` (fotos en `public/productos/`).
- WhatsApp, email, Instagram y categorías: `src/data/store.ts`.

## Estado
Frontend con catálogo, búsqueda, filtros, carrito local y pedido por WhatsApp. Todavía no tiene base de datos, autenticación, pagos en línea, envíos ni facturación. Esas funciones se incorporarán y probarán por etapas antes de producción.

## Subir a Netlify (resumen)
El sitio se exporta como estático (`output: "export"`). Netlify usa `netlify.toml`: comando `npm run build`, carpeta `out`.
- Con GitHub: subí el contenido de esta carpeta a un repositorio, en Netlify elegí "Import from Git" y desplegá.
- Sin GitHub: en tu PC corré `npm install` y `npm run build`, y arrastrá la carpeta `out` a https://app.netlify.com/drop

## Panel de administración
Está en `/admin` (Decap CMS). Los datos viven en `content/products.json` y `content/settings.json`. Ver `MANUAL-ADMIN.md`.
Antes de usarlo: cambiar `repo` en `public/admin/config.yml` y conectar GitHub en Netlify (Access & security > OAuth).
