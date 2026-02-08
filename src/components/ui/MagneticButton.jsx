import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Premium magnetic hover button with mint glow + sweep shine.
 * Pixion-style: sharp corners on primary, glass on secondary.
 */
const MagneticButton = ({ children, href, className = '', variant = 'primary', ...props }) => {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    if (Math.hypot(dx, dy) < 120) setOffset({ x: dx * 0.22, y: dy * 0.22 });
  };

  const onLeave = () => setOffset({ x: 0, y: 0 });

  const base =
    variant === 'primary'
      ? 'bg-mint text-void-100 font-semibold shadow-glow-mint hover:shadow-glow-mint-lg'
      : 'glass text-steel-light hover:text-white hover:border-mint/20 hover:shadow-glow-mint';

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 180, damping: 14, mass: 0.1 }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className={`group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-medium text-sm overflow-hidden transition-all duration-300 ${base} ${className}`}
      {...props}
    >
      {/* Sweep shine */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.a>
  );
};

export default MagneticButton;
