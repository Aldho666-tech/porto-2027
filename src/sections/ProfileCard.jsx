import { useState } from 'react';
import { motion } from 'motion/react';
import CountUp from '../components/CountUp/CountUp';
import SpotlightCard from '../components/SpotlightCard/SpotlightCard';
import Reveal from '../components/Reveal/Reveal';
import { Icon, ArrowUpRight } from '../components/Icons';
import { profile, stats, skills } from '../data/site';

function Avatar() {
  const [ok, setOk] = useState(true);
  return ok ? (
    <img src={profile.avatar} alt={profile.name} onError={() => setOk(false)} />
  ) : (
    <div className="avatar-fallback">{profile.name.charAt(0)}</div>
  );
}

export default function ProfileCard() {
  return (
    <section className="profile" id="about">
      <motion.div
        className="avatar-orbit"
        initial={{ opacity: 0, scale: 0.6, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 120, damping: 16 }}
      >
        <svg className="orbit-ring" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffb347" />
              <stop offset="1" stopColor="#ff4d1a" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="96" fill="none" stroke="url(#ringGrad)" strokeWidth="5" strokeLinecap="round" strokeDasharray="300 400" />
        </svg>
        <div className="avatar">
          <Avatar />
        </div>
        <motion.span className="float-chip chip-a" animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}>
          ▶ Editing
        </motion.span>
        <motion.span className="float-chip chip-b" animate={{ y: [0, 10, 0] }} transition={{ duration: 3.6, repeat: Infinity }}>
          📈 Ads
        </motion.span>
        <motion.span className="float-chip chip-c" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}>
          {'</>'} Web
        </motion.span>
      </motion.div>

      <Reveal className="profile-card">
        <div className="pc-top">
          <div className="pc-left">
            <div className="pc-stat">
              <div className="big-num">
                <CountUp to={stats.projects} duration={2.2} />+
              </div>
              <p>{stats.text}</p>
            </div>
            <span className="chip">{stats.years}</span>
          </div>

          <div className="pc-right">
            <div className="platforms">
              {stats.platforms.map((p, i) => (
                <motion.span
                  key={p}
                  className={`platform p-${p}`}
                  initial={{ scale: 0, rotate: -30 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 260, damping: 14 }}
                  whileHover={{ y: -6, rotate: -8 }}
                >
                  <Icon name={p} width={20} height={20} />
                </motion.span>
              ))}
            </div>
            <span className="chip">Multi-Platform Reach</span>
          </div>
        </div>

        <div className="pc-skills">
          {skills.map((s, i) => (
            <Reveal key={s.title} delay={0.15 * i}>
              <SpotlightCard className={`skill ${i === 0 ? 'is-active' : ''}`}>
                <span className="skill-ico">
                  <Icon name={s.icon} />
                </span>
                <div>
                  <b>{s.title}</b>
                  <small>{s.sub}</small>
                </div>
                <span className="skill-arrow">
                  <ArrowUpRight width={16} height={16} />
                </span>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
