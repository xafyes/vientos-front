import type { LodgeId } from './lodges';

export interface AreaPhoto {
  lodge: LodgeId;
  file: string;
  caption: string;
}

const photo = (lodge: LodgeId, file: string, caption: string): AreaPhoto => ({ lodge, file, caption });

const Y_PATIO_CENTRAL = photo('yareta', 'patio central.jpeg', 'Patio central, La Yareta');
const Y_PATIO = photo('yareta', 'patio.jpeg', 'Patio, La Yareta');
const Y_CAFE = photo('yareta', 'cafeteria salon.jpeg', 'Cafetería y salón, La Yareta');
const Y_CAFE_2 = photo('yareta', 'cafeteria salon 2.jpeg', 'Cafetería y salón, La Yareta');
const V_CASA = photo('vientos', 'Casa Sorbac1.JPG', 'La casa, Vientos');
const V_COMEDOR = photo('vientos', 'comedor principal.jpeg', 'Comedor principal, Vientos');
const V_COMEDOR_3 = photo('vientos', 'comedor principal 3.jpeg', 'Comedor principal, Vientos');
const V_COCINA = photo('vientos', 'cocina new.jpeg', 'Cocina, Vientos');

/**
 * Files known to exist in each bucket's "Areas comunes" folder. They are
 * addressed by public URL, which needs no listing permission, so the hero,
 * cards and gallery always have images; the gallery adds any other file it
 * can list on top of these.
 */
export const AREA_PHOTOS: readonly AreaPhoto[] = [
  Y_PATIO_CENTRAL, V_COMEDOR, Y_PATIO, V_CASA, Y_CAFE,
  V_COMEDOR_3, photo('yareta', 'patio central 2.jpeg', 'Patio central, La Yareta'),
  photo('vientos', 'deco.jpeg', 'Detalles, Vientos'), Y_CAFE_2, V_COCINA,
];

export function areaPhotosOf(lodge: LodgeId): AreaPhoto[] {
  return AREA_PHOTOS.filter((p) => p.lodge === lodge);
}

/** Signature photo per lodge (selector, room cards, fallback for rooms without photos). */
export const LODGE_PHOTO: Record<LodgeId, AreaPhoto> = { vientos: V_CASA, yareta: Y_PATIO_CENTRAL };

/** Photo of each lodge's services card. */
export const SERVICE_PHOTO: Record<LodgeId, AreaPhoto> = { vientos: V_COCINA, yareta: Y_CAFE };

export const CONTACT_PHOTO: Record<LodgeId, AreaPhoto> = { vientos: V_COMEDOR_3, yareta: Y_PATIO };

export const CAFETERIA_PHOTOS: readonly AreaPhoto[] = [Y_CAFE, Y_CAFE_2];
