// Skewed carousel (buatan sendiri, terinspirasi efek "skewed carousel"):
// card aktif tegak di tengah, card lain berputar (rotateY) menjauh seperti halaman buku,
// bisa di-drag, tombol panah keyboard, tombol prev/next dan strip indikator.
import { useRef } from 'react';
import { motion } from 'motion/react';

const Chevron = ({ dir = 'left' }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d={dir === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function SkewedCarousel({
  items,
  index,
  onIndexChange,
  renderCard,
  onActiveClick,
  cardWidth = 300,
  aspectRatio = 3 / 4,
  rotation = 60, // derajat per langkah dari card aktif
  maxRotation = 66,
  inactiveScale = 0.85,
  perspective = 900,
  spacing = 0.98, // jarak antar card (x lebar card)
  visibleRange = 3,
  loop = false,
  speed = 1,
}) {
  const n = items.length;
  const drag = useRef({ x: 0, active: false, moved: false });

  const go = (i) => {
    if (!n) return;
    const next = loop ? (i + n) % n : Math.max(0, Math.min(n - 1, i));
    if (next !== index) onIndexChange(next);
  };

  const onPointerDown = (e) => {
    drag.current = { x: e.clientX, active: true, moved: false };
  };
  const onPointerMove = (e) => {
    if (drag.current.active && Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true;
  };
  const onPointerUp = (e) => {
    if (!drag.current.active) return;
    const dx = e.clientX - drag.current.x;
    drag.current.active = false;
    if (Math.abs(dx) > 40) {
      const steps = Math.max(1, Math.min(3, Math.round(Math.abs(dx) / (cardWidth * 0.6))));
      go(index - Math.sign(dx) * steps);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(index - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === 'Enter' && onActiveClick) {
      onActiveClick(items[index]);
    }
  };

  const cardHeight = cardWidth / aspectRatio;
  const spring = { type: 'spring', stiffness: 170 * speed, damping: 26, mass: 0.9 };

  return (
    <div className="skc" tabIndex={0} onKeyDown={onKeyDown} aria-roledescription="carousel">
      <div
        className="skc-stage"
        style={{ perspective: `${perspective}px`, height: cardHeight + 40 }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        {items.map((it, i) => {
          let d = i - index;
          if (loop) {
            if (d > n / 2) d -= n;
            if (d < -n / 2) d += n;
          }
          const ad = Math.abs(d);
          const isActive = d === 0;
          // sisi luar card mendekat ke penonton, muka card menghadap ke tengah
          const rot = -Math.max(-maxRotation, Math.min(maxRotation, d * rotation));
          return (
            <motion.div
              key={it.id ?? i}
              className={`skc-card ${isActive ? 'is-active' : ''}`}
              style={{ width: cardWidth, height: cardHeight, marginLeft: -cardWidth / 2, zIndex: n - ad }}
              initial={false}
              animate={{
                x: d * cardWidth * spacing,
                rotateY: rot,
                scale: isActive ? 1 : inactiveScale,
                opacity: ad > visibleRange ? 0 : 1,
              }}
              transition={spring}
              onClick={() => {
                if (drag.current.moved) return;
                if (isActive) onActiveClick?.(it);
                else go(i);
              }}
              aria-hidden={!isActive}
            >
              {renderCard(it, isActive)}
            </motion.div>
          );
        })}
      </div>

      <div className="skc-controls">
        <button className="skc-arrow" onClick={() => go(index - 1)} disabled={!loop && index === 0} aria-label="Previous">
          <Chevron dir="left" />
        </button>
        <div className="skc-dots">
          {items.map((it, i) => (
            <button
              key={it.id ?? i}
              className={i === index ? 'is-on' : ''}
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button className="skc-arrow" onClick={() => go(index + 1)} disabled={!loop && index === n - 1} aria-label="Next">
          <Chevron dir="right" />
        </button>
      </div>
    </div>
  );
}
