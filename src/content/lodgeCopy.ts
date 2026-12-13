import type { LodgeId } from './lodges';

export type ServiceAction = 'rooms' | 'gallery' | 'cafeteria';

export interface ServiceCard {
  label: string;
  title: string;
  script: string;
  desc: string;
  chips: readonly [icon: 'bed-double' | 'droplet' | 'coffee' | 'utensils' | 'map-pin', text: string][];
  action: ServiceAction;
  cta: string;
  showPrice: boolean;
  showUnits: boolean;
}

export interface LodgeCopy {
  hero: { lines: readonly [string, string]; script: string; sub: string };
  intro: { script: string; title: string; text: string };
  services: readonly [ServiceCard, ServiceCard];
  meals: { short: string; summary: string; note: string; rates: string };
}

export const LODGE_COPY: Record<LodgeId, LodgeCopy> = {
  vientos: {
    hero: {
      lines: ['Dormir donde', 'el viento'],
      script: 'se queda',
      sub: 'Hospedaje en el Oasis de San Pedro de Atacama, a 3 km del centro histórico.',
    },
    intro: {
      script: 'a 3 km del centro',
      title: 'Un oasis tranquilo en Quitor',
      text: 'Lejos de la luz del pueblo, con cocina equipada y un jardín para mirar las estrellas.',
    },
    services: [
      {
        label: 'Hospedaje', title: 'Habitaciones', script: 'para descansar',
        desc: 'Cuatro cuartos matrimoniales con baño privado, un cuarto privado con baño compartido y dos casas rodantes en el jardín: Astro Camper y Desert Library.',
        chips: [['droplet', 'Baño privado y compartido']],
        action: 'rooms', cta: 'Ver cuartos', showPrice: true, showUnits: true,
      },
      {
        label: 'Servicios', title: 'Cocina equipada', script: 'como en casa',
        desc: 'Vientos no incluye desayuno, pero tiene cocina equipada y comedor para que prepares tu propia comida. Te ayudamos a programar tus tours con SORBAC.',
        chips: [['utensils', 'Cocina equipada'], ['map-pin', 'Tours con SORBAC']],
        action: 'gallery', cta: 'Ver galería', showPrice: false, showUnits: false,
      },
    ],
    meals: {
      short: 'Cocina equipada',
      summary: 'No incluido · cocina equipada',
      note: 'No incluye desayuno: la casa tiene cocina equipada para preparar tu propia comida.',
      rates: 'Valores por noche en pesos chilenos. Sin desayuno, con cocina equipada.',
    },
  },
  yareta: {
    hero: {
      lines: ['Dormir en', 'pleno centro'],
      script: 'de San Pedro',
      sub: 'Hospedaje en el centro histórico, a 90 m de calle Caracoles y a 180 m de la plaza principal.',
    },
    intro: {
      script: 'en pleno centro',
      title: 'A pasos de todo en San Pedro',
      text: 'A 90 m de calle Caracoles y a 180 m de la iglesia y la plaza principal, con desayuno incluido y cafetería propia.',
    },
    services: [
      {
        label: 'Hospedaje', title: 'Habitaciones', script: 'entre murales',
        desc: 'Cuartos con baño privado, entre ellos el Loft con mezzanina, y cuartos privados con baño compartido para 2 a 4 personas.',
        chips: [['droplet', 'Baño privado o compartido'], ['coffee', 'Desayuno incluido']],
        action: 'rooms', cta: 'Ver cuartos', showPrice: true, showUnits: false,
      },
      {
        label: 'Servicios', title: 'Cafetería', script: 'de La Yareta',
        desc: 'Nuestra cafetería funciona en La Yareta, en pleno centro de San Pedro. Revisa la carta antes de venir.',
        chips: [['coffee', 'Cafetería'], ['map-pin', 'Pleno centro']],
        action: 'cafeteria', cta: 'Ver cafetería', showPrice: false, showUnits: false,
      },
    ],
    meals: {
      short: 'Desayuno incluido',
      summary: 'Incluido',
      note: 'Desayuno incluido.',
      rates: 'Valores por noche en pesos chilenos, desayuno incluido.',
    },
  },
};
