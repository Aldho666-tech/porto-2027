// Horizon Bloom (versi sendiri, hitam-putih):
// langit berbintang + lengkungan planet dengan cahaya putih di tepinya.
import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import './HorizonBloom.css';

function Stars({ count = 170 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars = [];
    let raf = 0;
    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.85,
        r: Math.random() < 0.08 ? 1.3 : Math.random() * 0.8 + 0.3,
        base: Math.random() * 0.5 + 0.2,
        speed: Math.random() * 1.2 + 0.4,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const a = reduce ? s.base : s.base + Math.sin(t * 0.001 * s.speed + s.phase) * 0.25;
        ctx.globalAlpha = Math.max(0.05, Math.min(1, a));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [count]);

  return <canvas ref={ref} className="hb-stars" />;
}

export default function HorizonBloom() {
  return (
    <div className="hb" aria-hidden="true">
      <Stars />
      <motion.div
        className="hb-horizon"
        initial={{ y: 160, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      >
        <div className="hb-glow" />
        <div className="hb-planet" />
        <div className="hb-rim" />
        <div className="hb-flare" />
      </motion.div>
    </div>
  );
}
