import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Magnet from '../components/Magnet/Magnet';
import { profile } from '../data/site';

const ease = [0.22, 1, 0.36, 1];

// Teks yang "bergulir" ke atas saat di-hover
function Roll({ children }) {
  return (
    <span className="roll" data-text={children}>
      <span>{children}</span>
    </span>
  );
}

function useLocalTime(timeZone = 'Asia/Jakarta') {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return time;
}

export default function Navbar({ tabs, active, onChange, dark = false }) {
  const [floating, setFloating] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [open, setOpen] = useState(false);
  const time = useLocalTime();

  useEffect(() => {
    const onScroll = () => setFloating(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // menu mobile: kunci scroll, tutup dengan Esc / saat layar jadi lebar
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth > 860 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const pick = (id) => {
    setOpen(false);
    onChange(id);
  };

  const shellState = open ? 'is-dark is-open' : floating ? 'is-floating' : dark ? 'is-dark' : '';

  return (
    <header className="nav">
      <motion.div
        className={`nav-shell ${shellState}`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
      >
        <button className="logo" onClick={() => pick('home')} aria-label="Home">
          <span className="logo-mark">AL</span>
          <span className="logo-name">
            <Roll>{profile.name}</Roll>
          </span>
        </button>

        <nav className="tabs" role="tablist" aria-label="Sections" onMouseLeave={() => setHovered(null)}>
          {tabs.map((t) => {
            const on = active === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={on}
                className={`tab ${on ? 'is-active' : ''}`}
                onClick={() => onChange(t.id)}
                onMouseEnter={() => setHovered(t.id)}
              >
                {hovered === t.id && !on && (
                  <motion.span
                    layoutId="tab-hover"
                    className="tab-hover"
                    transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                  />
                )}
                {on && (
                  <motion.span
                    layoutId="tab-pill"
                    className="tab-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="tab-label">
                  <Roll>{t.label}</Roll>
                </span>
              </button>
            );
          })}
        </nav>

        <div className="nav-right">
          <span className="nav-time" title="Local time in Tangerang">
            TGR {time}
          </span>
          <Magnet padding={24} magnetStrength={5}>
            <button className="nav-cta" onClick={() => pick('contact')}>
              <i className="status-dot" />
              <Roll>Let's talk</Roll>
            </button>
          </Magnet>
          <button
            className={`burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </motion.div>

      {/* menu layar penuh (mobile) */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: 'circle(0% at 90% 6%)' }}
            animate={{ clipPath: 'circle(150% at 90% 6%)' }}
            exit={{ clipPath: 'circle(0% at 90% 6%)' }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.div
              className="menu-top"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.25 }}
            >
              <span className="label">Menu</span>
              <span className="label">Tangerang {time}</span>
            </motion.div>

            <nav className="menu-links">
              {tabs.map((t, i) => (
                <div className="menu-row" key={t.id}>
                  <motion.button
                    className={`menu-link ${active === t.id ? 'is-active' : ''}`}
                    onClick={() => pick(t.id)}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '110%' }}
                    transition={{ delay: 0.18 + i * 0.06, duration: 0.7, ease }}
                  >
                    <sup>0{i + 1}</sup>
                    {t.label}
                    {active === t.id && <i className="menu-dot" />}
                  </motion.button>
                </div>
              ))}
            </nav>

            <motion.div
              className="menu-foot"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5, duration: 0.6, ease }}
            >
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.whatsapp} target="_blank" rel="noreferrer">
                {profile.phone}
              </a>
              <div className="menu-socials">
                {profile.socials.map((s) => (
                  <a key={s.name} href={s.url} target="_blank" rel="noreferrer">
                    {s.name}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
