import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import SplitText from '../components/SplitText/SplitText';
import Reveal from '../components/Reveal/Reveal';
import SkewedCarousel from '../components/SkewedCarousel/SkewedCarousel';
import { WorkModal, ItemMedia } from '../components/Work/Work';
import { ArrowUpRight } from '../components/Icons';
import { categories, portfolio, moreVideosLink, separateCategories } from '../data/portfolio';

function cardSize() {
  if (typeof window === 'undefined') return 300;
  const vw = window.innerWidth;
  if (vw < 600) return 200;
  if (vw < 1024) return 250;
  return 300;
}

const catLabel = (id) => categories.find((c) => c.id === id)?.label ?? id;

export default function Work() {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState(null);
  const [cardW, setCardW] = useState(cardSize);

  useEffect(() => {
    const onResize = () => setCardW(cardSize());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const mainWorks = portfolio.filter((p) => !separateCategories.includes(p.category));
  const items = filter === 'all' ? mainWorks : portfolio.filter((p) => p.category === filter);
  const count = (id) => (id === 'all' ? mainWorks.length : portfolio.filter((p) => p.category === id).length);
  const cur = items[Math.min(index, items.length - 1)];

  const pickFilter = (id) => {
    setFilter(id);
    setIndex(0);
  };

  return (
    <section className="page-top">
      <div className="wrap">
        <div className="page-head">
          <p className="label">Work — {portfolio.length} projects</p>
          <SplitText tag="h1" text="Selected work" className="h-xl" delay={30} threshold={0} rootMargin="0px" />
        </div>

        <div className="filters" role="tablist">
          {categories.map((c) => (
            <button
              key={c.id}
              className={`filter ${filter === c.id ? 'is-on' : ''} ${separateCategories.includes(c.id) ? 'is-separate' : ''}`}
              onClick={() => pickFilter(c.id)}
            >
              {filter === c.id && (
                <motion.span
                  layoutId="filter-pill"
                  className="filter-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span className="filter-label">
                {c.label}
                <sup>{count(c.id)}</sup>
              </span>
            </button>
          ))}
        </div>
      </div>

      <motion.div
        key={filter}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <SkewedCarousel
          items={items}
          index={index}
          onIndexChange={setIndex}
          onActiveClick={setActive}
          cardWidth={cardW}
          renderCard={(it, isActive) => (
            <>
              <ItemMedia item={it} playing={isActive} />
              {it.video && <span className="work-tag">Video</span>}
              <div className="skc-caption">{it.title}</div>
            </>
          )}
        />
      </motion.div>

      <div className="wrap">
        {cur && (
          <div className="skc-info">
            <span className="label skc-count">
              {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <AnimatePresence mode="wait">
              <motion.div
                key={cur.id}
                className="skc-info-body"
                initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="label">
                  {catLabel(cur.category)} · {cur.client} · {cur.year}
                </p>
                <h2>{cur.title}</h2>
                <p className="skc-desc">{cur.description}</p>
                <div className="skc-actions">
                  <button className="btn btn-dark" onClick={() => setActive(cur)}>
                    {cur.video ? 'Play & details' : cur.metaAds ? 'See campaign results' : 'View details'}
                  </button>
                  {cur.link && (
                    <a className="btn btn-ghost" href={cur.link} target="_blank" rel="noreferrer">
                      {cur.link.includes('instagram.com') ? 'Instagram' : 'Visit website'}
                      <ArrowUpRight width={16} height={16} />
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {moreVideosLink && (
          <Reveal className="more-row">
            <p>More edits are archived on Google Drive.</p>
            <a className="btn btn-ghost" href={moreVideosLink} target="_blank" rel="noreferrer">
              Open archive <ArrowUpRight width={16} height={16} />
            </a>
          </Reveal>
        )}
      </div>

      <WorkModal item={active} onClose={() => setActive(null)} />
    </section>
  );
}
