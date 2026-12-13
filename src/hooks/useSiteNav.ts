import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLodgeSiteOptional } from '../context/LodgeContext';

export interface BookingParams {
  room?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
}

/** Navigation inside the current lodge's site: home sections, gallery, cafeteria, rooms and booking. */
export function useSiteNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const base = useLodgeSiteOptional()?.base ?? '';
  const home = base || '/';
  const isHome = pathname === home || pathname === `${base}/`;

  const go = useCallback(
    (path: string) => {
      navigate(`${base}${path}`);
      window.scrollTo(0, 0);
    },
    [base, navigate],
  );

  const goSection = useCallback(
    (id: string) => {
      if (isHome) {
        scrollToId(id);
      } else {
        navigate(home);
        window.setTimeout(() => scrollToId(id), 120);
      }
    },
    [isHome, home, navigate],
  );

  /** onClick for section links, so they also work from other pages. */
  const sectionLink = useCallback(
    (id: string) => (event: React.MouseEvent) => {
      event.preventDefault();
      goSection(id);
    },
    [goSection],
  );

  const openBooking = useCallback(
    (params: BookingParams = {}) => {
      const query = new URLSearchParams();
      Object.entries(params).forEach(([k, v]) => {
        if (v) query.set(k, String(v));
      });
      go(`/reservar${query.size ? `?${query}` : ''}`);
    },
    [go],
  );

  return {
    home,
    isHome,
    pageHref: (path: string) => `${base}${path}`,
    sectionHref: (id: string) => `${base}/#${id}`,
    goSection,
    sectionLink,
    openBooking,
    openRoom: (id: string) => go(`/cuartos/${id}`),
    openGallery: () => go('/galeria'),
    openCafeteria: () => go('/cafeteria'),
  };
}
