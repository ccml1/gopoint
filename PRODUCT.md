# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Jugadores (primario):** personas en Lima que quieren encontrar y reservar una cancha deportiva (fútbol 7/11, vóley, etc.) para hoy o una fecha cercana, casi siempre desde el celular y coordinando con amigos.
- **Socios (secundario):** dueños o administradores de canchas que publican sus canchas y gestionan reservas, pagos y horarios.
- **Comunidad (secundario):** jugadores que buscan completar un partido, armar equipo o entrar a un torneo.

## Product Purpose
Reservar una cancha en Lima tan fácil como reservar un alojamiento: buscar por ubicación, día y hora, comparar canchas con fotos, precio y reseñas, y pagar en línea. Éxito = un jugador pasa de buscar a tener la reserva confirmada en pocos minutos y sin llamar por teléfono.

## Positioning
Marketplace local de canchas deportivas con disponibilidad por hora, pago en línea (tarjeta, Yape, Plin) y una capa de comunidad (jugadores, equipos y torneos) sobre las mismas canchas.

## Capabilities and Constraints
- Prototipo de interfaz con datos de prueba; no hay backend real (pagos, disponibilidad y cuentas son simulados).
- Stack: Next.js 15 (App Router) + Tailwind CSS v4, TypeScript.
- Moneda: soles (S/). Idioma: español de Perú.
- Pantallas existentes (mantener funciones y rutas): inicio y búsqueda, detalle de cancha, pago y resumen, login/registro (jugador o socio), quiénes somos, perfil y mis reservas del jugador, panel del socio (dashboard, reservas, canchas, pagos, perfil, soporte), comunidad (jugadores, equipos, torneos, disponibilidad, crear equipo, crear torneo).

## Brand Commitments
- Nombre **GoPoint**, logo del pin con balón (`public/figma/home/c1a71.png`) y el **verde** como color de marca. Tipografía, componentes y layout son libres.
- Referencia de UX/UI pedida por el usuario: los patrones de **Airbnb** (buscador segmentado, tarjetas con carrusel y favoritos, detalle con galería y tarjeta de reserva fija, checkout "Confirma y paga"). Es la vara de calidad y de patrones, no su marca: nada de su logo, color ni tipografía.
- Textos: se corrigen ortografía y tildes del prototipo y se mejora el microcopy, sin inventar datos comerciales.

## Evidence on Hand
- Fotos reales de canchas: `public/figma/home/{7f96f,f0e19,49b0a,43815}.png`; estadio: `public/figma/buscar/c3750.png`, `public/figma/auth/8adb8.png`; mapa: `public/figma/reserva/c4f0c.png`.
- Nombres de canchas, precios, horarios, reseñas, jugadores, equipos y torneos del prototipo son **datos de prueba**; no existen clientes, métricas ni testimonios reales que citar.

## Product Principles
1. Reservar primero: la búsqueda y la reserva siempre están a un toque.
2. Precio y disponibilidad claros antes de pagar; sin sorpresas en el total.
3. Pensado para el celular en la cancha: objetivos táctiles grandes, una mano.
4. Confianza por evidencia: fotos, reseñas y políticas visibles, no promesas.

## Accessibility & Inclusion
WCAG 2.2 AA como piso: contraste 4.5:1, foco visible, navegación por teclado, `prefers-reduced-motion`.
