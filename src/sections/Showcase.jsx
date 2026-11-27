import { useEffect, useRef, useState } from 'react';
import { motion, useAnimationFrame } from 'motion/react';
import SplitText from '../components/SplitText/SplitText';
import Media from '../components/Media/Media';
import { showcase } from '../data/site';

// Curved 3D card carousel (gaya referensi):
// card disusun di sepanjang busur lingkaran yang melengkung ke arah penonton,
// jadi card di tengah kecil & lurus, card di pinggir membesar & menghadap ke tengah,
// dan jarak antar card tetap rapi (tidak saling tumpuk).
const SPEED = 0.045; // px per ms
const EDGE_ANGLE = 0.78; // sudut (radian) card yang menyentuh pinggir layar ≈ 45°
const HIDE_ANGLE = 1.15; // card di luar sudut ini disembunyikan

function getSize() {
  // card portrait 9:16 seperti video reels
  if (typeof window === 'undefined') return { w: 210, gap: 20 };
  const vw = window.innerWidth;
  if (vw < 600) return { w: 140, gap: 12 };
  if (vw < 1024) return { w: 170, gap: 16 };
  if (vw >= 1600) return { w: 240, gap: 24 };
  return { w: 210, gap: 20 };
}

function useCardSize() {
  const [size, setSize] = useState(getSize);
  useEffect(() => {
    const onResize = () => setSize(getSize());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return size;
}

export default function Showcase() {
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const offset = useRef(0);
  const speedRef = useRef(1);
  const { w: cardW, gap } = useCardSize();

  // 2x item supaya loop tidak pernah kosong
  const loop = [...showcase.items, ...showcase.items];
  const step = cardW + gap;
  const total = loop.length * step;

  useAnimationFrame((_t, delta) => {
    const stage = stageRef.current;
    if (!stage) return;
    const W = stage.clientWidth;
    const half = W / 2;

    // Jarak pandang = jari-jari busur, dihitung supaya card di sudut EDGE_ANGLE
    // jatuh tepat di pinggir layar (screen x = P * tan(angle)).
    const P = half / Math.tan(EDGE_ANGLE);
    const R = P;
    stage.style.perspective = `${P}px`;

    // melambat saat di-hover
    const target = stage.matches(':hover') ? 0.15 : 1;
    speedRef.current += (target - speedRef.current) * 0.06;
    offset.current = (offset.current + Math.min(delta, 50) * SPEED * speedRef.current) % total;

    for (let i = 0; i < loop.length; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;
      // posisi di sepanjang busur, dibungkus ke rentang [-total/2, total/2]
      let u = i * step - offset.current;
      u = ((((u + total / 2) % total) + total) % total) - total / 2;
      const theta = u / R;

      const vid = el.querySelector('video');
      if (Math.abs(theta) > HIDE_ANGLE) {
        if (el.dataset.vis !== '0') {
          el.dataset.vis = '0';
          el.style.visibility = 'hidden';
          if (vid) vid.pause(); // hemat: video di luar layar dijeda
        }
        continue;
      }
      if (el.dataset.vis !== '1') {
        el.dataset.vis = '1';
        el.style.visibility = 'visible';
        if (vid) vid.play().catch(() => {});
      }

      const x = half - cardW / 2 + R * Math.sin(theta);
      const z = R * (1 - Math.cos(theta));
      el.style.transform = `translate3d(${x}px, -50%, ${z}px) rotateY(${-theta}rad)`;
      el.style.zIndex = String(Math.round(Math.abs(theta) * 100));
    }
  });

  return (
    <section className="showcase">
      <div className="showcase-inner">
        <div className="showcase-title">
          {showcase.title.map((line, i) => (
            <SplitText
              key={line}
              tag="h2"
              text={line}
              className="h-xl"
              textAlign="center"
              delay={35}
              duration={0.9}
              from={{ opacity: 0, y: 60, scale: 0.8 }}
              to={{ opacity: 1, y: 0, scale: 1 }}
              rootMargin={i === 0 ? '-80px' : '-60px'}
            />
          ))}
        </div>

        <motion.div
          className="curve-stage"
          ref={stageRef}
          style={{ '--card-w': `${cardW}px` }}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {loop.map((it, i) => (
            <div key={i} className="curve-card" ref={(el) => (cardRefs.current[i] = el)}>
              <Media src={it.src} video={it.video} label="" accent="#e6e6e6" autoplay={false} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
