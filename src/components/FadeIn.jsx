import { motion } from 'framer-motion';

/**
 * Wraps children in a Framer Motion div that fades+slides in when scrolled into view.
 * Props:
 *   delay  – stagger delay in seconds (default 0)
 *   dir    – 'up' | 'left' | 'right' (default 'up')
 *   amount – viewport threshold 0–1 (default 0.15)
 */
const FadeIn = ({ children, delay = 0, dir = 'up', amount = 0.15, style, className }) => {
  const offset = 30;
  const initial = {
    opacity: 0,
    y: dir === 'up' ? offset : 0,
    x: dir === 'left' ? -offset : dir === 'right' ? offset : 0,
  };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default FadeIn;
