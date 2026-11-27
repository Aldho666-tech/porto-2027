import { useRef } from 'react';
import { motion } from 'motion/react';
import SplitText from '../components/SplitText/SplitText';
import SpotlightCard from '../components/SpotlightCard/SpotlightCard';
import Reveal from '../components/Reveal/Reveal';
import Media from '../components/Media/Media';
import { ArrowLeft, ArrowRight, ArrowUpRight } from '../components/Icons';
import { services, profile } from '../data/site';

export default function Services() {
  const track = useRef(null);
  const slide = (dir) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: 'smooth' });
  };

  return (
    <section className="section services" id="services">
      <div className="section-head">
        <div>
          <Reveal as="span" className="chip chip-dot">
            Our Services
          </Reveal>
          <SplitText tag="h2" text="Creative Solutions" className="h-lg" delay={30} />
        </div>
        <div className="slider-btns">
          <button className="btn btn-ghost" onClick={() => slide(-1)}>
            <ArrowLeft width={16} height={16} /> Prev
          </button>
          <button className="btn btn-ghost" onClick={() => slide(1)}>
            Next <ArrowRight width={16} height={16} />
          </button>
        </div>
      </div>

      <div className="service-track" ref={track}>
        {services.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.12} className="service-slide">
            <SpotlightCard className="service-card" spotlightColor="rgba(255,140,60,0.16)">
              <div className="service-content">
                <div className="tags">
                  {s.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <a className="btn btn-light sm" href={profile.whatsapp} target="_blank" rel="noreferrer">
                  Start a Project
                  <span className="btn-ico">
                    <ArrowUpRight width={14} height={14} />
                  </span>
                </a>
              </div>
              <div className="service-visual" style={{ background: s.accent }}>
                <Media src={s.media} video={s.video} label={s.title} accent={s.accent} />
                <motion.span
                  className="service-chip"
                  animate={{ y: [0, -8, 0], rotate: [-4, 2, -4] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {s.chip}
                </motion.span>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
