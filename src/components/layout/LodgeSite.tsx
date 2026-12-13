import { useEffect, useMemo } from 'react';
import { Route, Routes } from 'react-router-dom';
import { LodgeContext } from '../../context/LodgeContext';
import { LODGES, type LodgeId } from '../../content/lodges';
import { lodgeBase, SITE_TITLE } from '../../lib/lodgeSite';
import { BookingPage } from '../../pages/BookingPage';
import { CafeteriaPage } from '../../pages/CafeteriaPage';
import { GalleryPage } from '../../pages/GalleryPage';
import { HomePage } from '../../pages/HomePage';
import { NotFoundPage } from '../../pages/NotFoundPage';
import { RoomPage } from '../../pages/RoomPage';
import { Footer } from './Footer';
import { Header } from './Header';

/** One lodge's own site: header, pages and footer, mounted under its path prefix (or at the root of its domain). */
export function LodgeSite({ lodge }: { lodge: LodgeId }) {
  const value = useMemo(() => ({ lodge: LODGES[lodge], base: lodgeBase(lodge) }), [lodge]);

  useEffect(() => {
    document.title = `${LODGES[lodge].full} · San Pedro de Atacama`;
    return () => {
      document.title = SITE_TITLE;
    };
  }, [lodge]);

  return (
    <LodgeContext.Provider value={value}>
      <Header />
      <main>
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="galeria" element={<GalleryPage />} />
          <Route path="cuartos/:roomId" element={<RoomPage />} />
          <Route path="reservar" element={<BookingPage />} />
          {value.lodge.cafeteria && <Route path="cafeteria" element={<CafeteriaPage />} />}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </LodgeContext.Provider>
  );
}
