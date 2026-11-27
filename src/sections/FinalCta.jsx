import { motion } from 'motion/react';
import SplitText from '../components/SplitText/SplitText';
import Magnet from '../components/Magnet/Magnet';
import Media from '../components/Media/Media';
import Reveal from '../components/Reveal/Reveal';
import { ArrowUpRight, Download } from '../components/Icons';
import { profile, OLD } from '../data/site';

export default function FinalCta() {
  return (
    <section className="section" id="contact">
      <div className="final-cta">
        <Reveal className="final-left">
          <span className="chip chip-dark">Have a project in mind?</span>
          <SplitText tag="h2" text="Let's Work Together" className="h-lg light" delay={25} />
          <p className="lead light">
            Whether you need a video edit, ad creatives, a brand identity or a new website — I'm here to bring your vision to life.
          </p>
          <div className="contact-list">
            <a href={`mailto:${profile.email}`}>
              <small>Email</small>
              {profile.email}
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer">
              <small>WhatsApp</small>
              {profile.phone}
            </a>
            <div>
              <small>Location</small>
              {profile.location}
            </div>
          </div>
          <div className="final-btns">
            <Magnet padding={40} magnetStrength={3}>
              <a className="btn btn-orange" href={profile.whatsapp} target="_blank" rel="noreferrer">
                Chat on WhatsApp
                <span className="btn-ico">
                  <ArrowUpRight width={14} height={14} />
                </span>
              </a>
            </Magnet>
            <a className="btn btn-outline-light" href={profile.cv} target="_blank" rel="noreferrer">
              <Download width={16} height={16} /> Download CV
            </a>
          </div>
        </Reveal>
        <motion.div
          className="final-right"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Media video={`${OLD}/videos/aldo.MP4`} src="" label="Let's create something great" accent="#ff6a1a" />
        </motion.div>
      </div>
    </section>
  );
}
