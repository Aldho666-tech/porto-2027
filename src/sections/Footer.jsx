import { motion } from 'motion/react';
import { profile } from '../data/site';

export default function Footer({ tabs, go }) {
  const word = 'aldho lega'.split('');
  return (
    <footer className="footer">
      <div className="footer-big" aria-hidden="true">
        {word.map((l, i) => (
          <motion.span
            key={i}
            initial={{ y: '100%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.035, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {l === ' ' ? ' ' : l}
          </motion.span>
        ))}
      </div>
      <div className="footer-bar">
        <span>© {new Date().getFullYear()} {profile.fullName}</span>
        <nav>
          {tabs.map((t) => (
            <button key={t.id} onClick={() => go(t.id)}>
              {t.label}
            </button>
          ))}
        </nav>
        <div className="footer-links">
          {profile.socials.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noreferrer">
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
