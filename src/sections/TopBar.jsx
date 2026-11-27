import { topbar } from '../data/site';
import { Sparkle } from '../components/Icons';

export default function TopBar() {
  const items = [...topbar, ...topbar];
  return (
    <div className="topbar" role="note">
      <div className="topbar-track">
        {[0, 1].map((k) => (
          <div className="topbar-group" key={k} aria-hidden={k === 1}>
            {items.map((t, i) => (
              <span key={i} className={i % 2 === 0 ? 'hl' : ''}>
                <Sparkle width={12} height={12} /> {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
