import { motion } from 'framer-motion';
import { fadeUp } from '../../utils/animations';

/**
 * Premium glass card with animated border glow on hover.
 * Pixion-style depth panel with subtle green rim light.
 */
const GlassCard = ({
  children,
  className = '',
  hover = true,
  custom = 0,
  ...props
}) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-60px' }}
    custom={custom}
    whileHover={hover ? { y: -3, transition: { type: 'spring', stiffness: 200, damping: 20 } } : undefined}
    className={`glass-card rounded-2xl p-6 ${className}`}
    {...props}
  >
    {children}
  </motion.div>
);

export default GlassCard;
