import { motion } from 'motion/react';
import SplitText from '../components/SplitText/SplitText';
import Magnet from '../components/Magnet/Magnet';
import { ArrowUpRight } from '../components/Icons';
import { profile } from '../data/site';

export default function CtaBanner() {
  return (
    <section className="section">
      <motion.div
        className="cta-banner"
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="cta-shapes" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, i % 2 ? 16 : -16, 0], rotate: [0, i % 2 ? 6 : -6, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>
        <span className="cta-logo">{profile.brand}.</span>
        <SplitText tag="h2" text="Ready To Grow With Better Content?" className="h-lg light" textAlign="center" delay={25} />
        <Magnet padding={50} magnetStrength={3}>
          <a className="btn btn-light" href={profile.whatsapp} target="_blank" rel="noreferrer">
            Book a Free Call
            <span className="btn-ico">
              <ArrowUpRight width={16} height={16} />
            </span>
          </a>
        </Magnet>
      </motion.div>
    </section>
  );
}
