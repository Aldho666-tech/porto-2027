import { motion } from 'motion/react';
import SplitText from '../components/SplitText/SplitText';
import BlurText from '../components/BlurText/BlurText';
import RotatingText from '../components/RotatingText/RotatingText';
import { hero, profile } from '../data/site';

const charFrom = { opacity: 0, y: 90, rotateX: -70 };
const charTo = { opacity: 1, y: 0, rotateX: 0 };

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-deco" aria-hidden="true">
        {Array.from({ length: 7 }).map((_, i) => (
          <motion.span
            key={i}
            className={`deco deco-${i}`}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1, y: [0, i % 2 ? -14 : 14, 0] }}
            transition={{
              opacity: { delay: 0.2 + i * 0.08, duration: 0.8 },
              scale: { delay: 0.2 + i * 0.08, duration: 0.8 },
              y: { duration: 6 + i, repeat: Infinity, ease: 'easeInOut' },
            }}
          />
        ))}
      </div>

      <div className="hero-title" role="heading" aria-level={1}>
        <div className="hero-line">
          <motion.span
            className="hero-emoji"
            initial={{ scale: 0, rotate: -40 }}
            animate={{ scale: 1, rotate: [-40, 18, -10, 0] }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            {hero.emoji1}
          </motion.span>
          <SplitText
            tag="div"
            text={hero.line1}
            className="hero-h"
            delay={45}
            duration={1}
            from={charFrom}
            to={charTo}
            threshold={0}
            rootMargin="0px"
          />
        </div>

        <div className="hero-line">
          <SplitText
            tag="div"
            text={hero.line2}
            className="hero-h"
            delay={45}
            duration={1}
            from={charFrom}
            to={charTo}
            threshold={0}
            rootMargin="0px"
          />
          <motion.span
            className="hero-emoji small"
            initial={{ scale: 0, rotate: 40 }}
            animate={{ scale: 1, rotate: [40, -15, 8, 0] }}
            transition={{ delay: 0.9, duration: 1 }}
          >
            {hero.emoji2}
          </motion.span>
          <motion.div
            className="hero-meta"
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            <span>
              <i className="dot" /> Est in {profile.since}
            </span>
            <span>Based in {profile.location}</span>
          </motion.div>
        </div>

        <motion.div
          className="hero-pill-wrap"
          initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
          animate={{ scale: 1, opacity: 1, rotate: -2 }}
          transition={{ type: 'spring', stiffness: 180, damping: 13, delay: 1 }}
        >
          <motion.div layout className="hero-pill">
            <RotatingText texts={hero.rotating} />
          </motion.div>
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 16, rotate: 8 }}
            animate={{ opacity: 1, y: 0, rotate: 4 }}
            transition={{ delay: 1.5, type: 'spring', stiffness: 200, damping: 14 }}
          >
            <span>⭐</span>
            <div>
              <small>Trusted by</small>
              <b>{hero.badge}</b>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <BlurText text={hero.sub} className="hero-sub" delay={35} animateBy="words" direction="bottom" />
    </section>
  );
}
