# ADV Estudio Integral

Sitio web del estudio contable ADV Estudio Integral, construido con [Astro](https://astro.build) como sitio estático.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera el sitio en dist/
npm run preview  # sirve el build localmente
```

## Estructura

- `src/data/sitio.ts`: nombre, teléfono, WhatsApp, email, dirección y horario del estudio.
- `src/data/servicios.ts`: servicios que aparecen en el menú lateral, la portada y las páginas de detalle.
- `src/pages/servicios/[slug].astro`: página de detalle generada para cada servicio.
- `src/components/`: encabezado fijo, menú lateral, pie y componentes reutilizables.
- `src/assets/`: logo y la imagen del encabezado.

Para agregar un servicio basta con sumar una entrada en `src/data/servicios.ts`; el menú, la portada y su página se generan solos.
