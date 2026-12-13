import type { ReactNode } from 'react';
import { useLodgeSite } from '../../context/LodgeContext';
import { LODGE_COPY } from '../../content/lodgeCopy';
import type { Room } from '../../content/rooms';
import type { BookingForm } from '../../hooks/useBookingFlow';
import { lodgePhotoUrl } from '../../hooks/usePhotos';
import { fmtDate, guestsLabel, money } from '../../lib/format';
import { Icon } from '../Icon';

interface BookingSummaryProps {
  room: Room | undefined;
  form: BookingForm;
  nights: number;
  nightly: number;
  total: number;
  cover: string | undefined;
  nextButton: ReactNode;
}

export function BookingSummary({ room, form, nights, nightly, total, cover, nextButton }: BookingSummaryProps) {
  const { lodge } = useLodgeSite();
  const nightsLabel = nights ? String(nights) : '—';
  const datesNice = form.checkIn && form.checkOut ? `${fmtDate(form.checkIn)} → ${fmtDate(form.checkOut)}` : 'Elige tus fechas';

  return (
    <aside data-r="summary" style={{ position: 'sticky', top: 'calc(96px + 22px)', background: '#FFFCF6', borderRadius: '18px', boxShadow: '0 30px 60px -44px rgba(20,38,36,.55)', overflow: 'hidden' }}>
      <div style={{ position: 'relative', height: '170px', background: '#EDE7DB' }}>
        <div role="img" aria-label={room?.name ?? lodge.full} style={{ position: 'absolute', inset: '0', backgroundImage: `url("${cover ?? lodgePhotoUrl(lodge.id)}")`, backgroundSize: 'cover', backgroundPosition: 'center', transition: 'background-image .6s ease' }}></div>
        <span style={{ position: 'absolute', left: '14px', top: '14px', background: 'rgba(246,241,232,.92)', color: '#21403E', fontSize: '9.5px', letterSpacing: '.2em', textTransform: 'uppercase', padding: '7px 11px', borderRadius: '999px' }}>{lodge.full}</span>
      </div>
      <div style={{ padding: '22px 24px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ fontFamily: "'Gloock', serif", fontSize: '26px', color: '#21403E', lineHeight: '1.15' }}>{room?.name ?? '—'}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', fontSize: '13.5px', color: '#4C5C58' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Icon name="calendar" size={15} color="#9C7C3C" />{datesNice}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Icon name="users" size={15} color="#9C7C3C" />{guestsLabel(form.guests)}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Icon name="coffee" size={15} color="#9C7C3C" />{LODGE_COPY[lodge.id].meals.short}</span>
        </div>
        <div style={{ borderTop: '1px solid rgba(33,64,62,.16)', paddingTop: '14px', display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '13.5px', color: '#4C5C58' }}>
          <span style={{ display: 'flex', justifyContent: 'space-between' }}>{money(nightly)} × {nightsLabel} noches<strong style={{ fontWeight: '500' }}>{money(total)}</strong></span>
          <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: "'Gloock', serif", fontSize: '24px', color: '#21403E', marginTop: '4px' }}>Total<strong style={{ fontWeight: '400' }}>{money(total)}</strong></span>
        </div>
        <div data-r="summary-next">{nextButton}</div>
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center', fontSize: '11.5px', color: '#7D8B86' }}><Icon name="shield-check" size={13} />Cancelación sin costo hasta 48 h antes</span>
      </div>
    </aside>
  );
}
