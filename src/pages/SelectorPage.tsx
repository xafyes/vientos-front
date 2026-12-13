import { useEffect } from 'react';
import { ArchWindow } from '../components/ArchWindow';
import { LodgeLink } from '../components/LodgeLink';
import { LODGE_IDS, LODGES } from '../content/lodges';
import { lodgePhotoUrl } from '../hooks/usePhotos';
import { SITE_TITLE } from '../lib/lodgeSite';

export function SelectorPage() {
  useEffect(() => {
    document.title = SITE_TITLE;
  }, []);

  return (
    <main style={{ minHeight: '100vh', background: '#F6F1E8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'clamp(40px, 5vw, 64px) clamp(20px, 5vw, 48px)' }}>
      <div style={{ textAlign: 'center', marginBottom: 'clamp(30px, 4vw, 48px)', animation: 'vsp-up 1.1s cubic-bezier(.2,.8,.2,1) both' }}>
        <img src="/img/logo-verde.png" alt="Vientos & La Yareta" style={{ width: 'min(160px, 38vw)', height: 'auto', display: 'block', margin: '0 auto 22px', opacity: '.85' }} />
        <span style={{ fontFamily: "'Italianno', cursive", fontSize: '46px', color: '#9C7C3C', lineHeight: '.8', display: 'block' }}>elige tu casa</span>
        <h1 style={{ fontFamily: "'Gloock', serif", fontWeight: '400', fontSize: 'clamp(26px, 3.2vw, 44px)', lineHeight: '1.08', margin: '12px 0 0', color: '#21403E' }}>Dos hospedajes en San Pedro de Atacama</h1>
      </div>
      <div data-r="two" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(30px, 5vw, 70px)', width: '100%', maxWidth: '980px' }}>
        {LODGE_IDS.map((id, k) => (
          <LodgeLink key={id} lodge={id} className="hs1" style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'center', animation: `vsp-up 1.1s cubic-bezier(.2,.8,.2,1) ${0.2 + k * 0.15}s both` }}>
            <ArchWindow height="clamp(280px, 30vw, 420px)">
              <div className="hs2" role="img" aria-label={LODGES[id].full} style={{ position: 'absolute', inset: '0', backgroundImage: `url("${lodgePhotoUrl(id)}")`, backgroundSize: 'cover', backgroundPosition: 'center', transition: 'transform 1.8s cubic-bezier(.2,.7,.2,1)' }}></div>
              <div style={{ position: 'absolute', inset: '0', background: 'linear-gradient(180deg, rgba(20,38,36,.24) 0%, rgba(20,38,36,0) 40%)', pointerEvents: 'none' }}></div>
            </ArchWindow>
            <span style={{ display: 'block' }}>
              <span style={{ display: 'block', fontFamily: "'Gloock', serif", fontSize: 'clamp(30px, 3.4vw, 46px)', lineHeight: '1.05' }}>{LODGES[id].name}</span>
              <span style={{ display: 'block', marginTop: '8px', fontSize: '10.5px', letterSpacing: '.24em', textTransform: 'uppercase', color: '#7D8B86' }}>{LODGES[id].badge}</span>
              <span style={{ display: 'block', marginTop: '6px', fontSize: '14px', fontWeight: '300', color: '#4C5C58' }}>{LODGES[id].tagline}</span>
            </span>
          </LodgeLink>
        ))}
      </div>
    </main>
  );
}
