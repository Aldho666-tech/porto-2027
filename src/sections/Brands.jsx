import { motion } from 'motion/react';
import CountUp from '../components/CountUp/CountUp';
import ScrollVelocity from '../components/ScrollVelocity/ScrollVelocity';
import Reveal from '../components/Reveal/Reveal';
import { brands } from '../data/site';

export default function Brands() {
  return (
    <section className="section brands">
      <div className="brands-head">
        <Reveal>
          <div className="big-num dark">
            <CountUp to={100} duration={2} />+
          </div>
          <h3 className="h-md">Happy Clients & Brands</h3>
        </Reveal>
        <div className="brand-grid">
          {brands.map((b, i) => (
            <motion.span
              key={b}
              className="brand-logo"
              initial={{ opacity: 0, y: 20, rotateX: -60 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.6 }}
              whileHover={{ y: -4 }}
            >
              {b}
            </motion.span>
          ))}
        </div>
      </div>

      <ScrollVelocity
        texts={['Video Editing ✦ Digital Ads ✦ Graphic Design ✦ Web Development ✦', 'Premiere ✦ After Effects ✦ DaVinci ✦ Photoshop ✦ Figma ✦ React ✦']}
        velocity={50}
        className="sv-text"
      />
    </section>
  );
}
