import { useLodgeSite } from '../context/LodgeContext';
import { useSiteNav } from './useSiteNav';

type MenuId = 'servicios' | 'cuartos' | 'cafeteria' | 'galeria' | 'hola';

export interface MenuLink {
  id: MenuId;
  label: string;
  n: string;
  href: string;
  go: (event: React.MouseEvent) => void;
}

/** The lodge site's menu, shared by header and footer: home sections scroll, the rest are pages. */
export function useLodgeMenu(): MenuLink[] {
  const { lodge } = useLodgeSite();
  const { pageHref, sectionHref, sectionLink, openGallery, openCafeteria } = useSiteNav();
  const pages: Partial<Record<MenuId, () => void>> = { galeria: openGallery, cafeteria: openCafeteria };
  const items: { id: MenuId; label: string }[] = [
    { id: 'servicios', label: 'Hospedaje' },
    { id: 'cuartos', label: 'Cuartos' },
    ...(lodge.cafeteria ? [{ id: 'cafeteria' as const, label: 'Cafetería' }] : []),
    { id: 'galeria', label: 'Galería' },
    { id: 'hola', label: 'Contacto' },
  ];

  return items.map((m, k) => {
    const page = pages[m.id];
    return {
      ...m,
      n: String(k + 1).padStart(2, '0'),
      href: page ? pageHref(`/${m.id}`) : sectionHref(m.id),
      go: page
        ? (event) => {
            event.preventDefault();
            page();
          }
        : sectionLink(m.id),
    };
  });
}
