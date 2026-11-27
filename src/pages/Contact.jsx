import SplitText from '../components/SplitText/SplitText';
import BlurText from '../components/BlurText/BlurText';
import Magnet from '../components/Magnet/Magnet';
import Reveal from '../components/Reveal/Reveal';
import { ArrowUpRight } from '../components/Icons';
import { profile } from '../data/site';

export default function Contact() {
  const cells = [
    { label: 'WhatsApp', value: profile.phone, href: profile.whatsapp },
    { label: 'Location', value: profile.location },
    ...profile.socials
      .filter((s) => s.name !== 'whatsapp')
      .map((s) => ({ label: s.name, value: s.handle ?? s.url, href: s.url })),
    { label: 'Resume', value: 'Download CV (PDF)', href: profile.cv },
  ];

  return (
    <section className="wrap page-top contact">
      <p className="label">Contact</p>
      <SplitText
        tag="h1"
        text="Have a project in mind?"
        className="contact-title"
        delay={30}
        threshold={0}
        rootMargin="0px"
      />
      <BlurText
        text="Video edit, ad creatives, a brand refresh or a new website — send a short brief and I'll reply within 24 hours."
        className="contact-lead"
        delay={25}
        direction="bottom"
      />

      <div className="contact-main">
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <Magnet padding={40} magnetStrength={4}>
          <a className="btn btn-dark btn-lg" href={profile.whatsapp} target="_blank" rel="noreferrer">
            Chat on WhatsApp <ArrowUpRight width={18} height={18} />
          </a>
        </Magnet>
      </div>

      <div className="contact-grid">
        {cells.map((c, i) => (
          <Reveal key={c.label} className="contact-cell" delay={i * 0.05}>
            <p className="label">{c.label}</p>
            {c.href ? (
              <a href={c.href} target="_blank" rel="noreferrer">
                {c.value}
              </a>
            ) : (
              <span>{c.value}</span>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
