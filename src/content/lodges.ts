import { env } from '../config/env';

export type LodgeId = 'vientos' | 'yareta';

export interface Lodge {
  id: LodgeId;
  bucket: string;
  domain: string | null;
  name: string;
  full: string;
  tagline: string;
  place: string;
  address: string;
  distance: string;
  badge: string;
  cafeteria: boolean;
}

export const LODGES: Record<LodgeId, Lodge> = {
  vientos: {
    id: 'vientos',
    bucket: env.supabaseBucketVientos,
    domain: env.domainVientos,
    name: 'Vientos',
    full: 'Hospedaje Vientos',
    tagline: 'Cuartos con baño privado',
    place: 'Ayllu de Quitor · Atacama',
    address: 'Ayllu de Quitor, San Pedro de Atacama',
    distance: 'A 3 km del centro histórico',
    badge: 'Ayllu de Quitor · 3 km del centro',
    cafeteria: false,
  },
  yareta: {
    id: 'yareta',
    bucket: env.supabaseBucketYareta,
    domain: env.domainYareta,
    name: 'La Yareta',
    full: 'Hospedaje La Yareta',
    tagline: 'Cuartos privados con baño compartido, de 2 a 4 personas',
    place: 'Centro histórico · Atacama',
    address: 'Centro histórico, San Pedro de Atacama',
    distance: 'A 90 m de calle Caracoles y 180 m de la plaza',
    badge: 'Centro histórico · 0 km',
    cafeteria: true,
  },
};

export const LODGE_IDS: readonly LodgeId[] = ['vientos', 'yareta'];
