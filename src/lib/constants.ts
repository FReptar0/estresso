export const BRAND = {
  name: "Estresso Cafe",
  tagline: "Tu reset espiritual comienza aqui",
  subtitle: "Cafe de especialidad en Guadalajara",
  description:
    "Estresso surge de un juego de palabras: estres + espresso. Convertimos cada taza en un ritual de felicidad.",
  url: "https://www.estressocafe.com",
} as const;

export const CONTACT = {
  address: "Milan 2816, Col. Providencia",
  city: "Guadalajara, Jal",
  country: "MX",
  zip: "CP. 44630",
  phone: "+52 33 3954 3828",
  email: "estressocafe@gmail.com",
  mapsUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3732.356326998033!2d-103.38633343452173!3d20.695750232974916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428af004e1900fb%3A0x2f12a8463bfc0c13!2sEstresso%20caf%C3%A9!5e0!3m2!1ses-419!2smx!4v1773896898976!5m2!1ses-419!2smx",
} as const;

export const SOCIAL = {
  instagram: {
    url: "https://www.instagram.com/estresso_cafe/",
    handle: "@estresso_cafe",
  },
  tiktok: {
    url: "https://www.tiktok.com/@soyerick_elbarista",
    handle: "@soyerick_elbarista",
  },
} as const;

export const FOUNDER = {
  name: "Erick Casttle Carry",
  handle: "@soyerick_elbarista",
  quote: "Amo el cafe y la gente que quiere ser feliz",
  instagram: "https://www.instagram.com/soyerick_elbarista/",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
] as const;
