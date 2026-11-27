// ReactBits — BlurText (JS + CSS variant)
import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

const BlurText = ({
  text = '',
  delay = 120,
  className = '',
  animateBy = 'words',
  direction = 'top',
  stepDuration = 0.35,
  tag = 'p',
}) => {
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const fromY = direction === 'top' ? -30 : 30;
  const Tag = tag;

  return (
    <Tag ref={ref} className={`blur-text ${className}`}>
      {elements.map((segment, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', willChange: 'transform, filter, opacity' }}
          initial={{ filter: 'blur(10px)', opacity: 0, y: fromY }}
          animate={
            inView
              ? {
                  filter: ['blur(10px)', 'blur(5px)', 'blur(0px)'],
                  opacity: [0, 0.5, 1],
                  y: [fromY, fromY * -0.15, 0],
                }
              : { filter: 'blur(10px)', opacity: 0, y: fromY }
          }
          transition={{
            duration: stepDuration * 2,
            times: [0, 0.5, 1],
            delay: (i * delay) / 1000,
            ease: 'easeOut',
          }}
        >
          {segment === ' ' ? ' ' : segment}
          {animateBy === 'words' && i < elements.length - 1 && ' '}
        </motion.span>
      ))}
    </Tag>
  );
};

export default BlurText;
