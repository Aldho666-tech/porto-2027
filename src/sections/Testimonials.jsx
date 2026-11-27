import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import SplitText from '../components/SplitText/SplitText';
import SpotlightCard from '../components/SpotlightCard/SpotlightCard';
import Reveal from '../components/Reveal/Reveal';
import { testimonials } from '../data/site';

export default function Testimonials() {
  const [showResults, setShowResults] = useState(false);

  return (
    <section className="section testimonials">
      <div className="section-head center">
        <div className="toggle-row">
          <span className={!showResults ? 'on' : ''}>Stories</span>
          <button
            className={`toggle ${showResults ? 'is-on' : ''}`}
            onClick={() => setShowResults((v) => !v)}
            aria-label="Toggle results"
          >
            <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
          </button>
          <span className={showResults ? 'on' : ''}>Results</span>
        </div>
        <SplitText tag="h2" text="Trusted By Brands & Creative Teams" className="h-lg" textAlign="center" delay={20} />
      </div>

      <div className="testi-grid">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={(i % 3) * 0.1}>
            <SpotlightCard className="testi-card">
              <AnimatePresence mode="wait" initial={false}>
                {showResults ? (
                  <motion.div
                    key="r"
                    className="testi-result"
                    initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
                  >
                    <b>{t.result}</b>
                  </motion.div>
                ) : (
                  <motion.p
                    key="s"
                    initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
                  >
                    “{t.text}”
                  </motion.p>
                )}
              </AnimatePresence>
              <div className="testi-user">
                <span className="testi-avatar">{t.name.replace(/^@/, '').charAt(0).toUpperCase()}</span>
                <div>
                  <b>{t.name}</b>
                  <small>{t.role}</small>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
