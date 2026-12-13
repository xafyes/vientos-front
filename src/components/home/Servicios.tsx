import { useLodgeSite } from '../../context/LodgeContext';
import { LODGE_COPY, type ServiceAction, type ServiceCard } from '../../content/lodgeCopy';
import { LODGE_PHOTO, SERVICE_PHOTO } from '../../content/media';
import { roomsOf } from '../../content/rooms';
import { areaPhotoUrl } from '../../hooks/usePhotos';
import { useSiteNav } from '../../hooks/useSiteNav';
import { minPrice, money } from '../../lib/format';
import { Icon } from '../Icon';

const chip: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: '#4C5C58' };

function Card({ card, photo, onAction }: { card: ServiceCard; photo: string; onAction: () => void }) {
  const { lodge } = useLodgeSite();
  const rooms = roomsOf(lodge.id);
  const from = Math.min(...rooms.map((r) => minPrice(r.tiers)));

  return (
    <article style={{ display: 'flex', flexDirection: 'column' }}>
      <span style={{ display: 'block', textAlign: 'center', marginBottom: 'clamp(18px, 2.4vw, 30px)', fontSize: '12px', letterSpacing: '.34em', textTransform: 'uppercase', color: '#233735', whiteSpace: 'nowrap' }}>{card.label}</span>
      <div style={{ position: 'relative', height: 'clamp(340px, 40vw, 520px)', overflow: 'hidden', borderRadius: '999px 999px 0 0 / 30% 30% 0 0', background: '#EDE7DB' }}>
        <div className="hc1" role="img" aria-label={card.title} style={{ position: 'absolute', inset: '0', backgroundImage: `url("${photo}")`, backgroundSize: 'cover', backgroundPosition: 'center', transition: 'transform 1.8s cubic-bezier(.2,.7,.2,1)' }}></div>
        <div style={{ position: 'absolute', inset: '0', background: 'linear-gradient(180deg, rgba(20,38,36,.3) 0%, rgba(20,38,36,0) 42%)' }}></div>
      </div>
      <div style={{ padding: '26px 4px 0', display: 'flex', flexDirection: 'column', gap: '13px', flex: '1' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
          <h3 style={{ fontFamily: "'Gloock', serif", fontWeight: '400', fontSize: 'clamp(28px, 3.2vw, 44px)', margin: '0', color: '#21403E', lineHeight: '1.04' }}>{card.title}</h3>
          <span style={{ fontFamily: "'Italianno', cursive", fontSize: '32px', color: '#9C7C3C', lineHeight: '.8' }}>{card.script}</span>
        </div>
        <p style={{ margin: '0', fontSize: '15.5px', lineHeight: '1.78', fontWeight: '300', color: '#4C5C58', maxWidth: '46ch' }}>{card.desc}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 20px', marginTop: '2px' }}>
          {card.showUnits && <span style={chip}><Icon name="bed-double" size={14} color="#9C7C3C" />{rooms.length} unidades</span>}
          {card.chips.map(([icon, text]) => <span key={text} style={chip}><Icon name={icon} size={14} color="#9C7C3C" />{text}</span>)}
        </div>
        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px', borderTop: '1px solid rgba(33,64,62,.16)', paddingTop: '18px' }}>
          {card.showPrice ? (
            <div>
              <span style={{ display: 'block', fontSize: '9px', letterSpacing: '.22em', textTransform: 'uppercase', color: '#7D8B86' }}>Desde</span>
              <span style={{ display: 'block', fontFamily: "'Gloock', serif", fontSize: '30px', color: '#21403E', lineHeight: '1.16' }}>{money(from)}</span>
            </div>
          ) : <span style={{ fontSize: '12.5px', color: '#7D8B86' }}>{lodge.full}</span>}
          <button className="hc2" onClick={onAction} style={{ display: 'flex', alignItems: 'center', gap: '11px', background: 'none', border: '1px solid #21403E', borderRadius: '12px', color: '#21403E', padding: '14px 24px', fontSize: '10.5px', letterSpacing: '.22em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background .4s ease, color .4s ease, gap .4s ease' }}>{card.cta}<Icon name="arrow-right" size={14} /></button>
        </div>
      </div>
    </article>
  );
}

export function Intro() {
  const { lodge } = useLodgeSite();
  const { intro } = LODGE_COPY[lodge.id];

  return (
    <section data-reveal="1" style={{ maxWidth: '940px', margin: '0 auto', padding: 'clamp(70px, 10vw, 128px) clamp(20px, 5vw, 48px)', textAlign: 'center' }}>
      <img src="/img/logo-verde.png" alt="" style={{ width: 'min(190px, 40vw)', height: 'auto', display: 'block', margin: '0 auto 28px', opacity: '.85' }} />
      <span style={{ fontFamily: "'Italianno', cursive", fontSize: '46px', color: '#9C7C3C', lineHeight: '.8', display: 'block' }}>{intro.script}</span>
      <h2 style={{ fontFamily: "'Gloock', serif", fontWeight: '400', fontSize: 'clamp(26px, 3.2vw, 46px)', lineHeight: '1.08', margin: '12px 0 0', color: '#21403E' }}>{intro.title}</h2>
      <p style={{ margin: '14px auto 0', maxWidth: '50ch', fontSize: '15.5px', lineHeight: '1.78', fontWeight: '300', color: '#5A6864' }}>{intro.text}</p>
    </section>
  );
}

export function Servicios() {
  const { lodge } = useLodgeSite();
  const { goSection, openGallery, openCafeteria } = useSiteNav();
  const actions: Record<ServiceAction, () => void> = { rooms: () => goSection('cuartos'), gallery: openGallery, cafeteria: openCafeteria };
  const photos = [LODGE_PHOTO[lodge.id], SERVICE_PHOTO[lodge.id]].map(areaPhotoUrl);

  return (
    <section id="servicios" style={{ scrollMarginTop: '84px', maxWidth: '1280px', margin: '0 auto', padding: 'clamp(30px, 5vw, 60px) clamp(20px, 5vw, 48px) clamp(20px, 3vw, 40px)', position: 'relative' }}>
      <div data-r="two" data-reveal="1" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(26px, 4vw, 52px)' }}>
        {LODGE_COPY[lodge.id].services.map((card, k) => <Card key={card.title} card={card} photo={photos[k]} onAction={actions[card.action]} />)}
      </div>
    </section>
  );
}
