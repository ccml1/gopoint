---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app"]
---

## Scope
Toda la web GoPoint (inicio/búsqueda, detalle, checkout, cuenta, panel socio, comunidad). Modo: Operate (marketplace de reservas); inicio es Operate con buscador como protagonista.

## Audience / job
Jugador en Lima, desde el celular, buscando cancha para hoy o esta semana; compara fotos, precio por hora y reseñas; reserva y paga.

## Direction contract
seed: none (pinned) — el usuario fijó el canon: patrones de UX/UI de Airbnb jugados en serio, con marca GoPoint (logo pin + verde).
THESIS: Reservar una cancha se siente como reservar un alojamiento: un buscador segmentado manda, las canchas se comparan por foto, precio por hora y reseñas, y el pago es un paso claro. Rechaza el layout de landing con secciones de iconos y el formulario plano del prototipo.
OWN-WORLD: Fondo blanco, texto casi negro #222, gris #6a6a6a, bordes #dddddd. Un solo acento: verde GoPoint (gradiente #1f9d0f→#127003) solo en acciones primarias, selección y marca. Figtree (600/700 para títulos, 400/500 para UI). Radios 12px tarjetas, 8px botones, píldora para buscador y chips. Sombras suaves de elevación (0 6px 20px rgba(0,0,0,.12)) solo en elementos flotantes. Iconos lucide de trazo 1.75.
STORY: El jugador ve el buscador, elige deporte en la barra de categorías, recorre tarjetas con carrusel y corazón, abre una cancha, elige día y hora en la tarjeta fija, ve el desglose y confirma el pago.
FIRST VIEWPORT: Header blanco fijo (logo izq., pestañas Canchas/Partidos/Torneos centro, "Pon tu cancha" + píldora de cuenta der.), buscador segmentado centrado de 850px, barra de deportes con iconos y botón Filtros, y la primera fila de tarjetas visible sin scroll en 1440×900.
SIGNATURE: el buscador se expande por segmento (ubicación, día, hora) con paneles flotantes y el botón verde pasa de círculo a "Buscar"; al hacer scroll el header se compacta a una píldora.
RISK: con solo 5 fotos reales las tarjetas se repiten; mitigar con carrusel por cancha y datos variados (marcadas como datos de prueba).
