import SplitText from '../components/SplitText/SplitText';
import Reveal from '../components/Reveal/Reveal';
import Media from '../components/Media/Media';
import { ArrowUpRight } from '../components/Icons';
import { services, process, pricing, pricingOffer, profile } from '../data/site';

export default function Services() {
  return (
    <>
      <section className="wrap page-top">
        <div className="page-head">
          <p className="label">Services — {services.length} disciplines</p>
          <SplitText tag="h1" text="What I do" className="h-xl" delay={30} threshold={0} rootMargin="0px" />
        </div>

        <div className="svc-list">
          {services.map((s, i) => (
            <Reveal key={s.id} className="svc-row" delay={i * 0.05}>
              <span className="label">0{i + 1}</span>
              <h3 className="svc-title">{s.title}</h3>
              <div>
                <p className="svc-desc">{s.desc}</p>
                <p className="svc-tools">{s.tags.join(' · ')}</p>
              </div>
              <div className="svc-thumb">
                <Media src={s.media} video={s.video} label={s.title} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="sec-head">
          <div>
            <p className="label">Process</p>
            <SplitText tag="h2" text="How a project runs" className="h-lg" delay={30} />
          </div>
        </div>
        <div className="steps">
          {process.map((p, i) => (
            <Reveal key={p.title} className="step" delay={i * 0.08}>
              <span className="label">Step 0{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap section section-tight">
        <div className="sec-head">
          <div>
            <p className="label">Rates</p>
            <SplitText tag="h2" text="Starting points" className="h-lg" delay={30} />
          </div>
        </div>
        <Reveal className="rates">
          {pricing.map((p) => (
            <div key={p.name} className={`rate ${p.featured ? 'is-featured' : ''}`}>
              <p className="label">{p.name}</p>
              <div className="rate-price">
                {p.price}
                <small>{p.period}</small>
              </div>
              <p className="rate-desc">{p.desc}</p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a
                className={`btn ${p.featured ? 'btn-light' : 'btn-dark'}`}
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                Ask on WhatsApp <ArrowUpRight width={16} height={16} />
              </a>
            </div>
          ))}
        </Reveal>
        <Reveal className="rate-offer">
          <div className="rate-offer-head">
            <p className="label">{pricingOffer.label}</p>
            <h3>{pricingOffer.title}</h3>
          </div>
          <ul className="rate-offer-list">
            {pricingOffer.items.map((o) => (
              <li key={o.term}>
                <span>{o.term}</span>
                <strong>{o.perk}</strong>
              </li>
            ))}
          </ul>
          <p className="rate-offer-note">{pricingOffer.note}</p>
        </Reveal>
      </section>
    </>
  );
}
