import type { LodgeId } from './lodges';

export interface Faq {
  q: string;
  a: string;
}

const TOURS: Faq = { q: '¿Hacen tours?', a: 'Trabajamos junto a SORBAC, nuestra agencia hermana. Con ellos puedes programar tus tours, o apoyarte en nuestro equipo si prefieres salir por tu cuenta.' };
const WHOLE_HOUSE: Faq = { q: '¿Puedo arrendar toda la casa?', a: 'No. Arrendamos cuarto por cuarto.' };

export const FAQS: Record<LodgeId, readonly Faq[]> = {
  vientos: [
    { q: '¿A qué distancia está del centro?', a: 'A 3 km del centro histórico de San Pedro de Atacama, en el Ayllu de Quitor: lejos de la contaminación lumínica del pueblo.' },
    TOURS,
    WHOLE_HOUSE,
    { q: '¿Hay baños privados?', a: 'Sí. Los cuartos matrimoniales tienen baño privado; Chacha y las casas rodantes comparten baño.' },
    { q: '¿El desayuno está incluido?', a: 'No, Vientos no incluye desayuno, pero tiene cocina equipada para que prepares tu propia comida.' },
  ],
  yareta: [
    { q: '¿Dónde está?', a: 'En pleno centro histórico de San Pedro de Atacama: a 90 m de calle Caracoles y a 180 m de la iglesia y la plaza principal.' },
    TOURS,
    WHOLE_HOUSE,
    { q: '¿Hay baños privados?', a: 'Sí. La Yareta cuenta con 6 cuartos con baño privado y 8 cuartos privados con baño compartido.' },
    { q: '¿El desayuno está incluido?', a: 'Sí, el desayuno está incluido.' },
  ],
};
