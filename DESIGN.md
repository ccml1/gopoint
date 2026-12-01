# GoPoint · Design system

Canon de marketplace de reservas (vara de calidad y de patrones: Airbnb) con identidad GoPoint. Tokens en `src/app/globals.css` (`@theme`).

## Principios
- Un solo acento: el verde GoPoint aparece en acciones primarias (gradiente `bg-brand-gradient`), estados seleccionados de marca y el logo. Todo lo demás es tinta y blanco.
- La elevación es solo para lo que flota (paneles del buscador, menús, tarjeta de reserva, modales). Las tarjetas de contenido usan borde, no sombra.
- Respuesta inmediata al presionar (`.press` → `scale(0.96)` en 120 ms). Paneles y menús nacen de su disparador (`origin-*` + `animate-pop`); las hojas del celular suben y bajan por el mismo camino (`animate-sheet`). `prefers-reduced-motion` y `prefers-reduced-transparency` respetados.

## Color
| Token | Valor | Uso |
|---|---|---|
| `ink` | #222222 | Texto principal, botones oscuros, selección neutra |
| `ink-2` | #6a6a6a | Texto secundario |
| `ink-3` | #929292 | Bordes de campos, deshabilitado |
| `line` / `line-soft` | #dddddd / #ebebeb | Bordes y divisores |
| `surface-2` / `surface-3` | #f7f7f7 / #f0f0f0 | Fondos de hover, pie de página |
| `brand` | #167403 | Marca, íconos destacados, estados "confirmado" |
| `brand-50` / `brand-100` | #eef7ea / #dcefd4 | Fondos de insignias y gráficos |
| `warning(-50)`, `danger(-50)` | #b26a00, #c1121f | Estados pendiente / cancelado |

## Tipografía
Figtree (400–800) vía `next/font`. Títulos de página 32 px/700 con tracking −0.025em; títulos de sección 22 px/600; cuerpo 15–16 px; metadatos 12–14 px. Números en `tabular`.

## Forma
- Radios: tarjetas y fotos 12 px (`rounded-xl`), paneles 16–32 px, botones 8 px (`rounded-lg`), buscador y chips en píldora.
- Sombras: `shadow-pill` (buscador en reposo), `shadow-float` (paneles/menús), `shadow-card` (tarjeta de reserva, CTA), `shadow-sheet`.

## Componentes clave
- **Header** (`components/site/Header.tsx`): modos `home` (buscador grande que se compacta a píldora al hacer scroll), `compact` (píldora que despliega el buscador con fondo atenuado) y `simple` (checkout). Menú de cuenta en píldora (hamburguesa + avatar).
- **SearchBar / SearchSheet**: segmentos Dónde · Día · Hora; el segmento activo se eleva en blanco sobre gris y el botón verde pasa de círculo a "Buscar". En el celular, hoja a pantalla completa con pasos plegables.
- **ListingCard**: carrusel con scroll-snap nativo, flechas al pasar el mouse, puntos, corazón de favorito, insignia, precio por hora + tarifa de noche.
- **Explore**: barra de deportes con íconos (lucide, trazo 1.6), modal de filtros, vista de mapa con pines de precio.
- **BookingCard**: precio que cambia con la hora (día/noche), caja Día | Hora | Duración, paneles anclados, desglose con comisión y total. En el celular, barra inferior fija.
- **Modal**: centrado en escritorio, hoja desde abajo en el celular; foco atrapado, Esc, bloqueo de scroll.
- **StepPage**: formularios guiados con barra de progreso y pie fijo (Atrás / Siguiente).
- **Panel del socio**: pestañas superiores tipo "modo anfitrión" + barra inferior en el celular.

## Íconos
lucide-react, trazo 1.6–2.4 según tamaño. Sin emoji.
