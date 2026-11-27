import SplitText from '../components/SplitText/SplitText';
import SpotlightCard from '../components/SpotlightCard/SpotlightCard';
import TiltedCard from '../components/TiltedCard/TiltedCard';
import Reveal from '../components/Reveal/Reveal';
import { Check, ArrowUpRight } from '../components/Icons';
import { pricing, profile } from '../data/site';

export default function Pricing() {
  return (
    <section className="section pricing" id="pricing">
      <div className="section-head center">
        <Reveal as="span" className="chip chip-dot">
          Pricing
        </Reveal>
        <SplitText tag="h2" text="Find The Right Package" className="h-lg" textAlign="center" delay={30} />
      </div>

      <div className="price-grid">
        {pricing.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.12}>
            <TiltedCard rotateAmplitude={5} scaleOnHover={1.02}>
              <SpotlightCard
                className={`price-card ${p.featured ? 'is-featured' : ''}`}
                spotlightColor={p.featured ? 'rgba(255,120,40,0.35)' : 'rgba(255,120,40,0.15)'}
              >
                <div className="price-top">
                  <span className="tag">{p.name}</span>
                  {p.featured && <span className="tag hot">Popular</span>}
                </div>
                <div className="price">
                  {p.price}
                  <small>{p.period}</small>
                </div>
                <p className="price-desc">{p.desc}</p>
                <ul>
                  {p.features.map((f) => (
                    <li key={f}>
                      <span className="check">
                        <Check width={12} height={12} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a className={`btn ${p.featured ? 'btn-orange' : 'btn-dark'} full`} href={profile.whatsapp} target="_blank" rel="noreferrer">
                  {p.cta}
                  <span className="btn-ico">
                    <ArrowUpRight width={14} height={14} />
                  </span>
                </a>
              </SpotlightCard>
            </TiltedCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
