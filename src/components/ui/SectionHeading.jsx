import { motion } from 'framer-motion';
import { fadeUp } from '../../utils/animations';

/**
 * Premium section heading with mint gradient title + subtle divider.
 */
const SectionHeading = ({ title, subtitle, className = '' }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-60px' }}
    className={`mb-16 ${className}`}
  >
    <h2 className="section-title">{title}</h2>
    {subtitle && <p className="section-subtitle mt-3">{subtitle}</p>}
    <div className="neon-line mt-6 max-w-xs" />
  </motion.div>
);

export default SectionHeading;
