import { Icon } from '../components/Icon';
import { env } from '../config/env';
import { useLodgeSite } from '../context/LodgeContext';
import { CAFETERIA_PHOTOS } from '../content/media';
import { areaPhotoUrl } from '../hooks/usePhotos';
import { useQrCode } from '../hooks/useQrCode';
import { useSiteNav } from '../hooks/useSiteNav';

export function CafeteriaPage() {
  const { lodge } = useLodgeSite();
  const { goSection } = useSiteNav();
  const menuUrl = env.cafeteriaMenuUrl;
  const qr = useQrCode(menuUrl);
  const [cover, second] = CAFETERIA_PHOTOS.map(areaPhotoUrl);

  return (
    <div style={{ minHeight: '100vh', background: '#F6F1E8', paddingTop: '96px' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: 'clamp(28px, 4vw, 48px) clamp(20px, 5vw, 48px) clamp(56px, 8vw, 96px)', animation: 'vsp-page .9s cubic-bezier(.22,.8,.2,1) both' }}>
        <nav aria-label="Ruta" style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', fontSize: '10.5px', letterSpacing: '.18em', textTransform: 'uppercase', color: '#7D8B86', marginBottom: 'clamp(20px, 3vw, 34px)' }}>
          <button className="hd1" onClick={() => goSection('servicios')} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', padding: '0', cursor: 'pointer', color: '#21403E', fontSize: '10.5px', letterSpacing: '.18em', textTransform: 'uppercase' }}><Icon name="arrow-left" size={14} />{lodge.name}</button>
          <span>/</span><span style={{ color: '#21403E' }}>Cafetería</span>
        </nav>
        <span style={{ fontFamily: "'Italianno', cursive", fontSize: '46px', color: '#9C7C3C', lineHeight: '.8', display: 'block' }}>en pleno centro</span>
        <h1 style={{ fontFamily: "'Gloock', serif", fontWeight: '400', fontSize: 'clamp(30px, 4.6vw, 62px)', lineHeight: '1.06', margin: '10px 0 28px', color: '#21403E' }}>Cafetería La Yareta</h1>

        <div data-r="two" style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '14px' }}>
          <div role="img" aria-label="Cafetería y salón" style={{ height: 'clamp(220px, 28vw, 380px)', borderRadius: '18px', backgroundColor: '#EDE7DB', backgroundImage: `url("${cover}")`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
          <div role="img" aria-label="Salón de la cafetería" style={{ height: 'clamp(220px, 28vw, 380px)', borderRadius: '18px', backgroundColor: '#EDE7DB', backgroundImage: `url("${second}")`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
        </div>

        <div data-r="two" style={{ display: 'grid', gridTemplateColumns: '1.25fr .75fr', gap: 'clamp(28px, 4vw, 56px)', marginTop: 'clamp(32px, 5vw, 56px)', alignItems: 'start' }}>
          <div>
            <p style={{ margin: '0 0 26px', fontFamily: "'Newsreader', serif", fontWeight: '300', fontSize: 'clamp(19px, 2.1vw, 27px)', lineHeight: '1.5', color: '#21403E' }}>Nuestra cafetería funciona en La Yareta, en pleno centro de San Pedro. Revisa la carta para conocer todo lo que ofrecemos.</p>
            <span style={{ display: 'flex', alignItems: 'center', gap: '13px', fontSize: '15px', color: '#3A4B47', padding: '14px 0', borderTop: '1px solid rgba(33,64,62,.16)', borderBottom: '1px solid rgba(33,64,62,.16)' }}><Icon name="map-pin" size={16} />{lodge.address} · {lodge.distance}</span>
          </div>
          <aside style={{ background: '#EDE7DB', padding: 'clamp(22px, 2.6vw, 34px)', borderRadius: '18px', textAlign: 'center' }}>
            <span style={{ fontSize: '9.5px', letterSpacing: '.24em', textTransform: 'uppercase', color: '#7D8B86' }}>La carta</span>
            {menuUrl ? (
              <>
                <div style={{ width: 'min(220px, 100%)', aspectRatio: '1', margin: '16px auto 0', borderRadius: '12px', background: '#FFFCF6', padding: '12px' }}>
                  {qr && <img src={qr} alt="Código QR de la carta" style={{ width: '100%', height: '100%', display: 'block' }} />}
                </div>
                <p style={{ margin: '14px 0 0', fontSize: '13px', color: '#4C5C58', lineHeight: '1.6' }}>Escanea el código con tu celular o abre la carta aquí.</p>
                <a className="hd2" href={menuUrl} target="_blank" rel="noopener noreferrer" style={{ marginTop: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', background: '#21403E', color: '#F6F1E8', borderRadius: '14px', padding: '17px 24px', fontSize: '10.5px', letterSpacing: '.22em', textTransform: 'uppercase', transition: 'background .4s ease, gap .4s ease' }}>
                  Ver la carta<Icon name="arrow-right" size={14} />
                </a>
              </>
            ) : (
              <p style={{ margin: '16px 0 0', fontFamily: "'Gloock', serif", fontSize: '22px', color: '#21403E' }}>Muy pronto publicaremos la carta aquí.</p>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
