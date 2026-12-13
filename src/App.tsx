import { Route, Routes } from 'react-router-dom';
import { LegacyRedirect, OwnPrefixRedirect } from './components/layout/LegacyRedirect';
import { LodgeSite } from './components/layout/LodgeSite';
import { Loader } from './components/layout/Loader';
import { LODGE_IDS } from './content/lodges';
import { HOST_LODGE } from './lib/lodgeSite';
import { NotFoundPage } from './pages/NotFoundPage';
import { SelectorPage } from './pages/SelectorPage';

export default function App() {
  return (
    <div style={{ position: 'relative', overflowX: 'clip' }}>
      <Loader />
      <Routes>
        {LODGE_IDS.filter((id) => id !== HOST_LODGE).map((id) => (
          <Route key={id} path={`/${id}/*`} element={<LodgeSite key={id} lodge={id} />} />
        ))}
        {HOST_LODGE ? (
          <>
            <Route path={`/${HOST_LODGE}/*`} element={<OwnPrefixRedirect />} />
            <Route path="/*" element={<LodgeSite lodge={HOST_LODGE} />} />
          </>
        ) : (
          <>
            <Route path="/" element={<SelectorPage />} />
            {['/cuartos/:roomId', '/reservar', '/galeria'].map((path) => <Route key={path} path={path} element={<LegacyRedirect />} />)}
            <Route path="*" element={<NotFoundPage />} />
          </>
        )}
      </Routes>
    </div>
  );
}
