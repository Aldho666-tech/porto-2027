import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import SplitText from '../components/SplitText/SplitText';
import SpotlightCard from '../components/SpotlightCard/SpotlightCard';
import TiltedCard from '../components/TiltedCard/TiltedCard';
import Reveal from '../components/Reveal/Reveal';
import Media from '../components/Media/Media';
import { ArrowUpRight, Close, Play } from '../components/Icons';
import { categories, portfolio, moreVideosLink } from '../data/portfolio';

function PortfolioCard({ item, onOpen }) {
  const [hover, setHover] = useState(false);
  const catLabel = categories.find((c) => c.id === item.category)?.label ?? item.category;

  return (
    <TiltedCard rotateAmplitude={7} scaleOnHover={1.02}>
      <SpotlightCard
        className={`work-card cat-${item.category}`}
        spotlightColor={`${item.accent}40`}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onClick={() => onOpen(item)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onOpen(item)}
      >
        <div className="work-media">
          <Media
            src={item.thumbnail}
            video={item.video}
            alt={item.title}
            label={item.title}
            accent={item.accent}
            playing={hover}
            autoplay={false}
          />
          <span className="work-cat">{catLabel}</span>
          {item.result && <span className="work-result">{item.result}</span>}
          <motion.span className="work-play" animate={{ scale: hover ? 1 : 0.6, opacity: hover ? 1 : 0 }}>
            {item.video ? <Play width={22} height={22} /> : <ArrowUpRight width={22} height={22} />}
          </motion.span>
        </div>
        <div className="work-body">
          <div className="tags">
            {item.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
          <SplitText
            tag="h3"
            text={item.title}
            className="work-title"
            splitType="words"
            delay={70}
            duration={0.7}
            from={{ opacity: 0, y: 30 }}
            to={{ opacity: 1, y: 0 }}
            rootMargin="-40px"
          />
          <p>
            {item.client} · {item.year}
          </p>
        </div>
      </SpotlightCard>
    </TiltedCard>
  );
}

function WorkModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            className="modal"
            initial={{ y: 60, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={onClose} aria-label="Close">
              <Close />
            </button>
            <div className={`modal-media cat-${item.category}`}>
              <Media src={item.thumbnail} video={item.video} alt={item.title} label={item.title} accent={item.accent} controls={Boolean(item.video)} />
            </div>
            <div className="modal-body">
              <div className="tags">
                {item.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <h3>{item.title}</h3>
              <p className="muted">
                {item.client} · {item.year}
              </p>
              <p>{item.description}</p>
              {item.result && (
                <div className="modal-result">
                  <small>Result</small>
                  <b>{item.result}</b>
                </div>
              )}
              {item.link && (
                <a className="btn btn-dark" href={item.link} target="_blank" rel="noreferrer">
                  {item.link.includes('instagram.com') ? 'Watch on Instagram' : 'Visit Website'}
                  <span className="btn-ico">
                    <ArrowUpRight width={14} height={14} />
                  </span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState('all');
  const [active, setActive] = useState(null);
  const items = filter === 'all' ? portfolio : portfolio.filter((p) => p.category === filter);

  return (
    <section className="section works" id="works">
      <div className="section-head center">
        <Reveal as="span" className="chip chip-dot">
          Selected Works
        </Reveal>
        <SplitText tag="h2" text="Portfolio That Performs" className="h-lg" textAlign="center" delay={30} />
        <Reveal as="p" className="lead" delay={0.2}>
          Reels, ad visuals and websites I've crafted for brands and creators. Hover a card to preview, click for details.
        </Reveal>
      </div>

      <div className="filters">
        {categories.map((c) => (
          <button key={c.id} className={filter === c.id ? 'is-on' : ''} onClick={() => setFilter(c.id)}>
            {filter === c.id && (
              <motion.span layoutId="filterPill" className="filter-pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
            )}
            <span className="filter-label">{c.label}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="work-grid">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <PortfolioCard item={item} onOpen={setActive} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {moreVideosLink && (
        <Reveal className="works-more">
          <a className="btn btn-dark" href={moreVideosLink} target="_blank" rel="noreferrer">
            See More Projects
            <span className="btn-ico">
              <ArrowUpRight width={14} height={14} />
            </span>
          </a>
        </Reveal>
      )}

      <WorkModal item={active} onClose={() => setActive(null)} />
    </section>
  );
}
