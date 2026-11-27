// ReactBits — RotatingText (simplified JS + CSS variant)
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export default function RotatingText({ texts, interval = 2200, className = '' }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((p) => (p + 1) % texts.length), interval);
    return () => clearInterval(id);
  }, [texts.length, interval]);

  return (
    <span className={`rotating-text ${className}`} aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={index}
          className="rotating-text-word"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ y: '-110%', opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeIn' }}
        >
          {texts[index].split('').map((char, j) => (
            <motion.span
              key={j}
              style={{ display: 'inline-block' }}
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', damping: 26, stiffness: 380, delay: j * 0.03 }}
            >
              {char === ' ' ? ' ' : char}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
