// Datos de prueba (mock). No representan canchas, precios ni reseñas reales.

export const PHOTOS = {
  noche: "/figma/home/7f96f.png",
  atardecer: "/figma/home/f0e19.png",
  voley: "/figma/home/49b0a.png",
  cerros: "/figma/home/43815.png",
  estadio: "/figma/buscar/c3750.png",
  hinchas: "/figma/auth/8adb8.png",
  balon: "/figma/quienes/balon.png",
  mapa: "/figma/reserva/c4f0c.png",
} as const;

export type Sport = "Fútbol 5" | "Fútbol 7" | "Fútbol 11" | "Vóley" | "Básquet";

export type Amenity =
  | "canchas"
  | "estacionamiento"
  | "vestuarios"
  | "iluminacion"
  | "torneos"
  | "tienda"
  | "academia"
  | "techada"
  | "bebidas";

export type Court = {
  slug: string;
  name: string;
  district: string;
  address: string;
  sport: Sport;
  surface: string;
  rating: number;
  reviews: number;
  priceDay: number;
  priceNight: number;
  hours: string;
  images: string[];
  badge?: string;
  amenities: Amenity[];
  host: string;
  hostYears: number;
  /** Posición del pin en el mapa de muestra (%) */
  pin: { x: number; y: number };
  description: string;
};

const P = PHOTOS;

export const courts: Court[] = [
  {
    slug: "deportop-javier-prado",
    name: "Deportop Sede Javier Prado",
    district: "La Molina",
    address: "Av. Javier Prado Este 5849, La Molina",
    sport: "Fútbol 7",
    surface: "Grass sintético",
    rating: 4.78,
    reviews: 126,
    priceDay: 90,
    priceNight: 100,
    hours: "08:00 – 24:00",
    images: [P.noche, P.atardecer, P.cerros, P.voley, P.estadio],
    badge: "Favorito de jugadores",
    amenities: ["canchas", "estacionamiento", "vestuarios", "iluminacion", "torneos", "tienda", "academia", "bebidas"],
    host: "Deportop",
    hostYears: 4,
    pin: { x: 46, y: 58 },
    description:
      "Cinco canchas de fútbol 7 con grass sintético de última generación e iluminación LED para jugar de noche. A pocos minutos de la Universidad de Lima, con estacionamiento gratuito, vestuarios con duchas y tienda deportiva. Organizamos ligas y campeonatos todo el año.",
  },
  {
    slug: "las-praderas",
    name: "Las Praderas",
    district: "La Molina",
    address: "Av. La Molina 1520, La Molina",
    sport: "Fútbol 7",
    surface: "Grass sintético",
    rating: 4.55,
    reviews: 88,
    priceDay: 90,
    priceNight: 100,
    hours: "08:00 – 23:00",
    images: [P.cerros, P.noche, P.atardecer, P.estadio],
    amenities: ["canchas", "estacionamiento", "iluminacion", "bebidas"],
    host: "Las Praderas",
    hostYears: 2,
    pin: { x: 30, y: 40 },
    description: "Canchas de fútbol 7 rodeadas de áreas verdes, ideales para pichanguitas entre amigos y partidos de empresa.",
  },
  {
    slug: "complejo-aspovil",
    name: "Complejo Deportivo Aspovil",
    district: "La Molina",
    address: "Calle Los Fresnos 240, La Molina",
    sport: "Fútbol 5",
    surface: "Grass sintético",
    rating: 5.0,
    reviews: 41,
    priceDay: 70,
    priceNight: 85,
    hours: "07:00 – 23:00",
    images: [P.atardecer, P.noche, P.cerros, P.voley],
    badge: "Nuevo",
    amenities: ["canchas", "vestuarios", "iluminacion", "tienda"],
    host: "Aspovil",
    hostYears: 1,
    pin: { x: 62, y: 30 },
    description: "Cancha de fútbol 5 techada parcialmente, perfecta para partidos rápidos después del trabajo.",
  },
  {
    slug: "estadio-de-musa",
    name: "Estadio de Musa",
    district: "La Molina",
    address: "Av. Los Constructores 120, La Molina",
    sport: "Fútbol 11",
    surface: "Grass sintético",
    rating: 4.9,
    reviews: 203,
    priceDay: 180,
    priceNight: 220,
    hours: "08:00 – 22:00",
    images: [P.hinchas, P.cerros, P.estadio, P.noche],
    badge: "Favorito de jugadores",
    amenities: ["canchas", "estacionamiento", "vestuarios", "iluminacion", "torneos", "bebidas"],
    host: "Club de Musa",
    hostYears: 5,
    pin: { x: 72, y: 66 },
    description: "Estadio de fútbol 11 con tribuna y medidas reglamentarias. Ideal para campeonatos y partidos de liga.",
  },
  {
    slug: "voley-miraflores",
    name: "Club Vóley Miraflores",
    district: "Miraflores",
    address: "Calle Berlín 455, Miraflores",
    sport: "Vóley",
    surface: "Losa deportiva",
    rating: 4.71,
    reviews: 57,
    priceDay: 60,
    priceNight: 75,
    hours: "07:00 – 22:00",
    images: [P.voley, P.atardecer, P.noche],
    amenities: ["canchas", "vestuarios", "iluminacion", "techada", "academia"],
    host: "Club Miraflores",
    hostYears: 3,
    pin: { x: 22, y: 72 },
    description: "Canchas de vóley techadas con piso de losa, iluminación y academia para todas las edades.",
  },
  {
    slug: "cancha-jiron-cusco",
    name: "Cancha Jirón Cusco",
    district: "Callao",
    address: "Jirón Cusco 1314, Callao",
    sport: "Fútbol 7",
    surface: "Grass sintético",
    rating: 4.42,
    reviews: 34,
    priceDay: 60,
    priceNight: 70,
    hours: "09:00 – 23:00",
    images: [P.atardecer, P.cerros, P.noche],
    amenities: ["canchas", "iluminacion", "bebidas"],
    host: "Jhon Ramírez",
    hostYears: 2,
    pin: { x: 12, y: 22 },
    description: "Cancha de barrio bien cuidada, con buen precio y luz para jugar hasta tarde.",
  },
  {
    slug: "arena-santa-anita",
    name: "Arena Santa Anita",
    district: "Santa Anita",
    address: "Av. Abraham Valdelomar 111, Santa Anita",
    sport: "Fútbol 5",
    surface: "Grass sintético",
    rating: 4.66,
    reviews: 72,
    priceDay: 100,
    priceNight: 150,
    hours: "08:00 – 24:00",
    images: [P.noche, P.voley, P.estadio, P.atardecer],
    amenities: ["canchas", "estacionamiento", "vestuarios", "iluminacion", "techada", "tienda", "bebidas"],
    host: "Arena SA",
    hostYears: 3,
    pin: { x: 84, y: 44 },
    description: "Complejo con canchas techadas, tribuna, duchas y cafetería. Muy concurrido los fines de semana.",
  },
  {
    slug: "polideportivo-san-isidro",
    name: "Polideportivo San Isidro",
    district: "San Isidro",
    address: "Av. Petit Thouars 3210, San Isidro",
    sport: "Básquet",
    surface: "Parquet",
    rating: 4.83,
    reviews: 65,
    priceDay: 80,
    priceNight: 95,
    hours: "07:00 – 22:00",
    images: [P.estadio, P.hinchas, P.voley],
    badge: "Nuevo",
    amenities: ["canchas", "vestuarios", "iluminacion", "techada", "academia"],
    host: "Polideportivo SI",
    hostYears: 1,
    pin: { x: 38, y: 80 },
    description: "Coliseo de básquet techado con piso de parquet y graderías. Ideal para ligas y entrenamientos.",
  },
];

export const featuredCourt = courts[0];

export function getCourt(slug: string | undefined) {
  return courts.find((c) => c.slug === slug) ?? courts[0];
}

export const districts = ["La Molina", "Santiago de Surco", "Miraflores", "San Isidro", "Ate Vitarte", "Callao", "Santa Anita"];

export const amenityLabels: Record<Amenity, string> = {
  canchas: "5 canchas sintéticas",
  estacionamiento: "Estacionamiento gratuito",
  vestuarios: "Vestuarios con duchas",
  iluminacion: "Iluminación LED nocturna",
  torneos: "Torneos y campeonatos",
  tienda: "Tienda deportiva",
  academia: "Academia deportiva",
  techada: "Cancha techada",
  bebidas: "Venta de bebidas",
};

export const SERVICE_FEE = 1;

export function priceFor(court: Court, hour: string | null) {
  const h = hour ? parseInt(hour, 10) : 12;
  return h >= 18 || h < 6 ? court.priceNight : court.priceDay;
}

export const user = {
  name: "Anthony",
  fullName: "Anthony Rodríguez",
  email: "anthony12@gmail.com",
  code: "JG-0000152",
  avatar: "/figma/home/95e86.png",
};

export const reviews = [
  {
    name: "David Rodríguez",
    place: "La Molina, Lima",
    when: "Hace 2 semanas",
    stars: 5,
    avatar: "/figma/home/95e86.png",
    text: "Cancha impecable, servicios bien limpios y personal muy atento. Me encantó el lugar y volvemos la próxima semana.",
  },
  {
    name: "Felipe Salas",
    place: "Surco, Lima",
    when: "Hace un mes",
    stars: 4,
    avatar: "/figma/reserva/0b08a.png",
    text: "El grass está en muy buen estado y la iluminación de noche es excelente. El estacionamiento se llena rápido los viernes.",
  },
  {
    name: "Matías Olivera",
    place: "San Borja, Lima",
    when: "Hace un mes",
    stars: 5,
    avatar: "/figma/home/95e86.png",
    text: "Reservé en dos minutos desde el celular y pagué con Yape. Llegamos y la cancha ya estaba lista.",
  },
  {
    name: "Bryan Angulo",
    place: "Ate, Lima",
    when: "Hace 2 meses",
    stars: 5,
    avatar: "/figma/reserva/0b08a.png",
    text: "Buen precio para la zona y los vestuarios tienen duchas con agua caliente. Recomendado para partidos de empresa.",
  },
];

export const ratingBreakdown = [
  { label: "Limpieza", value: 4.9 },
  { label: "Estado del grass", value: 4.8 },
  { label: "Iluminación", value: 4.9 },
  { label: "Atención", value: 4.7 },
  { label: "Ubicación", value: 4.8 },
  { label: "Precio", value: 4.6 },
];

export const formatSoles = (n: number) =>
  `S/ ${n.toLocaleString("es-PE", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
