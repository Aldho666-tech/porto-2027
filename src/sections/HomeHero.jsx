import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import SplitText from '../components/SplitText/SplitText';
import Magnet from '../components/Magnet/Magnet';
import HorizonBloom from '../components/HorizonBloom/HorizonBloom';
import { ArrowUpRight } from '../components/Icons';
import { profile, heroHome } from '../data/site';
import { portfolio } from '../data/portfolio';

const ease = [0.22, 1, 0.36, 1];
const thumbIds = [18, 21, 20, 2];

export default function HomeHero({ go }) {
  const ref = useRef(null);
  const [useCutout, setUseCutout] = useState(Boolean(profile.cutout));
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yName = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const yPhoto = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  const thumbs = thumbIds
    .map((id) => portfolio.find((p) => p.id === id)?.thumbnail)
    .filter(Boolean);

  return (
    <section className="hero" ref={ref}>
      <div className="hero-bg" aria-hidden="true">
        <HorizonBloom />
      </div>

      {/* nama besar di belakang foto */}
      <motion.div className="hero-name-wrap" style={{ y: yName, opacity: fade }}>
        <div className="hero-name-inner">
          <motion.p
            className="hero-hi"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease }}
          >
            {heroHome.hi}
          </motion.p>
          <SplitText
            tag="h1"
            text={profile.name}
            className="hero-name"
            textAlign="center"
            delay={45}
            duration={1.1}
            ease="power4.out"
            from={{ opacity: 0, y: 140 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0}
            rootMargin="0px"
          />
          <div className="hero-role" aria-label={heroHome.role}>
            {heroHome.role.split(' ').map((word, i) => (
              <motion.span
                key={i}
                className={`hero-role-word ${word === '·' ? 'hero-role-dot' : ''}`}
                initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  delay: 0.7 + i * 0.09,
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* foto */}
      <motion.div className={`hero-photo-pos ${useCutout ? 'has-cutout' : ''}`} style={{ y: yPhoto }}>
        <motion.div
          className={`hero-photo ${useCutout ? 'is-cutout' : 'is-photo'}`}
          initial={{ opacity: 0, y: 80, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.35, duration: 1.2, ease }}
        >
          {useCutout ? (
            <img src={profile.cutout} alt={profile.fullName} onError={() => setUseCutout(false)} />
          ) : (
            <img src={profile.avatar} alt={profile.fullName} />
          )}
        </motion.div>
      </motion.div>

      {/* bawah: tagline kiri + kartu kanan */}
      <div className="hero-bottom">
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease }}
        >
          <p className="hero-trust">
            <span>✦</span> {heroHome.trust}
          </p>
          <h2 className="hero-tag">
            {heroHome.tagline[0]}
            <br />
            {heroHome.tagline[1]}
          </h2>
          <div className="hero-actions">
            <Magnet padding={30} magnetStrength={5}>
              <button className="hero-btn" onClick={() => go('work')}>
                View my work
                <span>
                  <ArrowUpRight width={15} height={15} />
                </span>
              </button>
            </Magnet>
            <button className="hero-link" onClick={() => go('services')}>
              Services <span aria-hidden="true">↘</span>
            </button>
          </div>
        </motion.div>

        <motion.div
          className="hero-card"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1, duration: 0.8, ease }}
        >
          <div className="hero-thumbs">
            {thumbs.map((src) => (
              <img key={src} src={src} alt="" loading="lazy" />
            ))}
            <button className="hero-thumb-go" onClick={() => go('work')} aria-label="View work">
              <ArrowUpRight width={14} height={14} />
            </button>
          </div>
          <p>{heroHome.cardText}</p>
          <div className="hero-chips">
            <span>
              <i className="status-dot" /> Available for work
            </span>
            <span>{profile.location.split(',')[0]}, ID</span>
          </div>
        </motion.div>
      </div>

      {/* pudar ke putih supaya menyatu dengan section di bawah */}
      <div className="hero-fade" aria-hidden="true" />
    </section>
  );
}
