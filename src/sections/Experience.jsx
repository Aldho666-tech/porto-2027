import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import SplitText from '../components/SplitText/SplitText';
import SpotlightCard from '../components/SpotlightCard/SpotlightCard';
import Reveal from '../components/Reveal/Reveal';
import Media from '../components/Media/Media';
import { Close } from '../components/Icons';
import { experience, education, certification, tools } from '../data/site';

// Semua posisi kerja jadi satu daftar (satu item = satu jabatan)
const entries = experience.flatMap((exp) =>
  exp.roles.map((r) => ({ ...r, company: exp.company, type: exp.type, skills: exp.skills }))
);

// Geometri "roda": item disusun di busur lingkaran yang pusatnya di kanan,
// jadi item di atas/bawah bergeser ke kiri, miring, dan memudar.
const STEP = 0.34; // radian per item
const RADIUS = 560; // px

function ExperienceWheel() {
  const outerRef = useRef(null);
  const itemRefs = useRef([]);
  const [active, setActive] = useState(0);
  const n = entries.length;

  const { scrollYProgress } = useScroll({ target: outerRef, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.4 });

  const update = useCallback(
    (v) => {
      const p = v * (n - 1);
      const R = window.innerWidth < 860 ? 380 : RADIUS;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = i - p;
        const ad = Math.abs(d);
        const a = d * STEP;
        const x = -(R - R * Math.cos(a));
        const y = R * Math.sin(a);
        const scale = 1 - Math.min(ad, 3) * 0.09;
        el.style.transform = `translate3d(${x}px, calc(-50% + ${y}px), 0) rotate(${a}rad) scale(${scale})`;
        el.style.opacity = String(Math.max(0, 1 - ad * 0.3));
        el.style.filter = ad > 0.7 ? `blur(${Math.min(ad - 0.7, 2) * 0.9}px)` : 'none';
        // isi warna oranye dari kiri saat item masuk ke tengah
        const fill = ad < 0.5 ? Math.min(1, Math.max(0, (p - i + 0.5) * 2)) : 0;
        el.style.setProperty('--fill', `${(fill * 100).toFixed(1)}%`);
        el.style.setProperty('--sub', String(Math.max(0, 1 - ad * 2)));
        el.style.pointerEvents = ad > 2.5 ? 'none' : 'auto';
      });
      const idx = Math.min(n - 1, Math.max(0, Math.round(p)));
      setActive((prev) => (prev === idx ? prev : idx));
    },
    [n]
  );

  useMotionValueEvent(smooth, 'change', update);
  useEffect(() => {
    update(smooth.get());
    const onResize = () => update(smooth.get());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [update, smooth]);

  const goTo = (i) => {
    const el = outerRef.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (i / (n - 1)) * range, behavior: 'smooth' });
  };

  const cur = entries[active];

  return (
    <div className="exp-scroll" ref={outerRef} style={{ '--n': n }}>
      <div className="exp-sticky">
        <div className="exp-card">
          <div className="exp-wheel">
            {entries.map((e, i) => (
              <div
                key={`${e.company}-${e.title}`}
                className={`exp-item ${i === active ? 'is-active' : ''}`}
                ref={(el) => (itemRefs.current[i] = el)}
                onClick={() => goTo(i)}
              >
                <span className="exp-chevron">›</span>
                <div className="exp-item-title">{e.title}</div>
                <div className="exp-item-sub">
                  {e.company} · {e.period}
                </div>
              </div>
            ))}
            <span className="exp-hint">Scroll ↓</span>
          </div>

          <div className="exp-detail">
            <div className="exp-counter">
              <b>{String(active + 1).padStart(2, '0')}</b>
              <span>/ {String(n).padStart(2, '0')}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="exp-detail-body"
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="tl-period">{cur.period}</span>
                <h3>{cur.company}</h3>
                <p className="exp-role">{cur.title}</p>
                <small className="exp-type">{cur.type}</small>
                <p className="exp-desc">{cur.desc}</p>
                <div className="tags">
                  {cur.skills.map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="exp-dots">
              {entries.map((_, i) => (
                <button
                  key={i}
                  className={i === active ? 'is-on' : ''}
                  onClick={() => goTo(i)}
                  aria-label={`Experience ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const [zoom, setZoom] = useState(false);

  return (
    <section className="experience" id="experience">
      <div className="wrap page-top">
        <div className="page-head">
          <p className="label">Experience — {entries.length} roles since 2022</p>
          <SplitText tag="h1" text="Work experience" className="h-xl" delay={30} threshold={0} rootMargin="0px" />
        </div>
      </div>

      <ExperienceWheel />

      <div className="wrap section edu-section">
        <div className="edu-grid">
          <Reveal className="edu-col">
            <h3 className="h-md">Education</h3>
            {education.map((e) => (
              <SpotlightCard key={e.school} className="edu-card">
                <div>
                  <b>{e.school}</b>
                  <small>{e.detail}</small>
                </div>
                <span className="tl-period">{e.period}</span>
              </SpotlightCard>
            ))}
            <div className="tool-cloud">
              {tools.map((t, i) => (
                <motion.span
                  key={t}
                  className="tag"
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, type: 'spring', stiffness: 300, damping: 18 }}
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </Reveal>

          <Reveal className="edu-col" delay={0.15}>
            <h3 className="h-md">Certification</h3>
            <SpotlightCard className="cert-card" onClick={() => setZoom(true)} role="button" tabIndex={0}>
              <div className="cert-media">
                <Media src={certification.image} label={certification.title} accent="#ff9a3c" />
              </div>
              <div className="cert-info">
                <b>{certification.title}</b>
                <small>{certification.detail} · click to zoom</small>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {zoom && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoom(false)}
          >
            <motion.img
              src={certification.image}
              alt={certification.title}
              className="cert-zoom"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            />
            <button className="modal-close" aria-label="Close">
              <Close />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
