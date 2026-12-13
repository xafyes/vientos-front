import { useLodgeSite } from '../../context/LodgeContext';
import { LODGE_IDS, LODGES } from '../../content/lodges';
import { useLodgeMenu } from '../../hooks/useLodgeMenu';
import { LodgeLink } from '../LodgeLink';

const link: React.CSSProperties = { color: '#9DAAA4', fontSize: '10.5px', letterSpacing: '.2em', textTransform: 'uppercase' };

export function Footer() {
  const { lodge } = useLodgeSite();
  const menu = useLodgeMenu();
  const other = LODGES[LODGE_IDS.find((id) => id !== lodge.id)!];

  return (
    <footer style={{ background: '#21403E', padding: '48px clamp(20px, 5vw, 48px) 40px', textAlign: 'center' }}>
      <img src="/img/logo-crema.png" alt={lodge.full} style={{ height: '34px', width: 'auto', opacity: '.9' }} />
      <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap', marginTop: '24px' }}>
        {menu.map((m) => <a key={m.id} className="hf2" href={m.href} onClick={m.go} style={link}>{m.label}</a>)}
      </div>
      <LodgeLink lodge={other.id} className="hf2" style={{ ...link, display: 'inline-block', marginTop: '22px', color: '#E4D3A8' }}>Conoce también {other.full}</LodgeLink>
      <p style={{ margin: '22px 0 0', fontSize: '11.5px', color: '#6F7D78' }}>© {new Date().getFullYear()} {lodge.full} · {lodge.address} · Check-in 14:00 / Check-out 11:00</p>
    </footer>
  );
}
