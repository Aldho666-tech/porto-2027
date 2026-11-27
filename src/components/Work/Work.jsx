import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import SplitText from '../SplitText/SplitText';
import Media from '../Media/Media';
import { ArrowUpRight, Close } from '../Icons';
import { categories } from '../../data/portfolio';
import MetaAdsVisual, { MetaAdsDetail } from '../MetaAds/MetaAds';

// Media karya: kartu statistik untuk Meta Ads, selain itu gambar/video
export function ItemMedia({ item, playing = false, controls = false }) {
  if (item.metaAds) return <MetaAdsVisual data={item.metaAds} client={item.client} />;
  return (
    <Media
      src={item.thumbnail}
      video={item.video}
      alt={item.title}
      label={item.title}
      playing={playing}
      autoplay={false}
      controls={controls}
    />
  );
}

const catLabel = (id) => categories.find((c) => c.id === id)?.label ?? id;

export function WorkCard({ item, onOpen }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      className="work-card"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen(item))}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onClick={() => onOpen(item)}
    >
      <div className="work-media">
        <ItemMedia item={item} playing={hover} />
        {item.video && <span className="work-tag">{hover ? 'Playing' : 'Video'}</span>}
      </div>
      <div className="work-meta">
        <div>
          <SplitText
            tag="h3"
            text={item.title}
            className="work-title"
            splitType="words"
            delay={60}
            duration={0.7}
            from={{ opacity: 0, y: 20 }}
            to={{ opacity: 1, y: 0 }}
            rootMargin="-20px"
          />
          <p className="work-sub">
            {catLabel(item.category)} · {item.client} · {item.year}
          </p>
        </div>
        <span className="work-arrow">
          <ArrowUpRight width={18} height={18} />
        </span>
      </div>
    </div>
  );
}

export function WorkModal({ item, onClose }) {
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
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`modal-media ${item.metaAds ? 'is-meta' : ''}`}>
              <ItemMedia item={item} controls={Boolean(item.video)} />
            </div>
            <div className="modal-body">
              <button className="modal-close" onClick={onClose} aria-label="Close">
                <Close width={18} height={18} />
              </button>
              <p className="label">
                {catLabel(item.category)} — {item.year}
              </p>
              <h3>{item.title}</h3>
              <p className="modal-desc">{item.description}</p>
              {item.metaAds && <MetaAdsDetail data={item.metaAds} />}
              <dl className="modal-facts">
                <div>
                  <dt>Client</dt>
                  <dd>{item.client}</dd>
                </div>
                <div>
                  <dt>Tools</dt>
                  <dd>{item.tags.join(', ')}</dd>
                </div>
                {item.result && (
                  <div>
                    <dt>Format</dt>
                    <dd>{item.result}</dd>
                  </div>
                )}
              </dl>
              {item.link && (
                <a className="btn btn-dark" href={item.link} target="_blank" rel="noreferrer">
                  {item.link.includes('instagram.com') ? 'Watch on Instagram' : 'Visit website'}
                  <ArrowUpRight width={16} height={16} />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
