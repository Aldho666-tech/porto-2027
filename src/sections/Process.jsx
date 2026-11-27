import SplitText from '../components/SplitText/SplitText';
import Reveal from '../components/Reveal/Reveal';
import { process } from '../data/site';

export default function Process() {
  return (
    <section className="process">
      <div className="process-head">
        <Reveal as="span" className="chip chip-dark">
          Workflow
        </Reveal>
        <SplitText tag="h2" text="How I Turn Ideas Into Results" className="h-lg light" delay={25} />
        <Reveal as="p" className="lead light" delay={0.2}>
          A simple 4-step process that keeps every project on time, on brand and focused on numbers.
        </Reveal>
      </div>

      <div className="process-stack">
        {process.map((p, i) => (
          <div className="process-card" key={p.title} style={{ top: `${110 + i * 26}px` }}>
            <span className="process-num">0{i + 1}</span>
            <div className="process-text">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
            <div className="process-tools">
              {p.tools.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
