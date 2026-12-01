// Datos de prueba (mock). Textos copiados tal cual del prototipo de Figma.

export type Court = {
  slug: string;
  name: string;
  /** Tamaño del título tal como aparece en Figma (11px en los nombres largos). */
  small?: boolean;
  rating: string;
  hours: string;
  price: string;
  image: string;
};

export const courts: Court[] = [
  {
    slug: "las-praderas",
    name: "Las Praderas, La Molina",
    rating: "4.55",
    hours: "08:00 am - 12:00 pm",
    price: "S/ 90 de dia - S/ 100 de noche",
    image: "/figma/home/7f96f.png",
  },
  {
    slug: "complejo-aspovil",
    name: "Complejo Deportivo Aspovil, La Molina",
    small: true,
    rating: "5.0",
    hours: "08:00 am - 12:00 pm",
    price: "S/ 90 de dia - S/ 100 de noche",
    image: "/figma/home/f0e19.png",
  },
  {
    slug: "deportop-javier-prado",
    name: "Deportop Sede Javier Prado, La Molina",
    small: true,
    rating: "4.78",
    hours: "08:00 am - 12:00 pm",
    price: "S/ 90 de dia - S/ 100 de noche",
    image: "/figma/home/49b0a.png",
  },
  {
    slug: "estadio-de-musa",
    name: "Estadio de Musa, La Molina",
    rating: "4.90",
    hours: "08:00 am - 12:00 pm",
    price: "S/ 90 de dia - S/ 100 de noche",
    image: "/figma/home/43815.png",
  },
];

export const featuredCourt = courts[2];

export const user = {
  name: "Anthony",
  avatar: "/figma/home/95e86.png",
};
