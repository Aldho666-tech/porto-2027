import { useState } from 'react';
import SplitText from '../components/SplitText/SplitText';
import Reveal from '../components/Reveal/Reveal';
import { WorkCard, WorkModal } from '../components/Work/Work';
import { ArrowRight } from '../components/Icons';
import Showcase from '../sections/Showcase';
import HomeHero from '../sections/HomeHero';
import { services } from '../data/site';
import { portfolio } from '../data/portfolio';

const featuredIds = [16, 1, 2];

export default function Home({ go }) {
  const [active, setActive] = useState(null);
  const featured = featuredIds.map((id) => portfolio.find((p) => p.id === id)).filter(Boolean);

  return (
    <>
      <HomeHero go={go} />

      <Showcase />

      <section className="wrap section">
        <div className="sec-head">
          <div>
            <p className="label">Selected work</p>
            <SplitText tag="h2" text="Recent projects" className="h-lg" delay={30} />
          </div>
          <button className="link-arrow" onClick={() => go('work')}>
            All work <ArrowRight width={16} height={16} />
          </button>
        </div>
        <div className="work-grid">
          {featured.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08}>
              <WorkCard item={item} onOpen={setActive} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap section section-tight">
        <div className="sec-head">
          <div>
            <p className="label">What I do</p>
            <SplitText tag="h2" text="Services" className="h-lg" delay={30} />
          </div>
          <button className="link-arrow" onClick={() => go('services')}>
            Details <ArrowRight width={16} height={16} />
          </button>
        </div>
        <div className="svc-mini">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.06} className="svc-mini-item">
              <span className="label">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.tags.join(' · ')}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <WorkModal item={active} onClose={() => setActive(null)} />
    </>
  );
}
