// ReactBits — CountUp (JS + CSS variant)
import { useEffect, useRef } from 'react';
import { useInView, useMotionValue, useSpring } from 'motion/react';

export default function CountUp({ to, from = 0, duration = 2, separator = '', className = '' }) {
  const ref = useRef(null);
  const motionValue = useMotionValue(from);
  const damping = 20 + 40 * (1 / duration);
  const stiffness = 100 * (1 / duration);
  const springValue = useSpring(motionValue, { damping, stiffness });
  const isInView = useInView(ref, { once: true, margin: '0px' });

  const format = (v) => {
    const n = Math.round(v).toLocaleString('en-US');
    return separator ? n.replace(/,/g, separator) : n.replace(/,/g, '');
  };

  useEffect(() => {
    if (ref.current) ref.current.textContent = format(from);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from]);

  useEffect(() => {
    if (isInView) motionValue.set(to);
  }, [isInView, to, motionValue]);

  useEffect(() => {
    const unsub = springValue.on('change', (latest) => {
      if (ref.current) ref.current.textContent = format(latest);
    });
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [springValue]);

  return <span className={className} ref={ref} />;
}
