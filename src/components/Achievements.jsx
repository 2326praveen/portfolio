import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-4"
            >
              <Trophy size={16} className="text-primary-400" />
              <span className="text-sm text-gray-300">Milestones</span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
              Achievements & Certifications
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Recognition and certifications earned throughout my journey
            </p>
          </div>

          {/* Achievements Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioData.achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-6 rounded-2xl hover:bg-white/10 transition-all group"
                whileHover={{ y: -5 }}
              >
                {/* Icon */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500/20 to-accent-purple/20 flex items-center justify-center mb-4 text-4xl group-hover:scale-110 transition-transform">
                  {achievement.icon}
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                  {achievement.title}
                </h3>
                <p className="text-accent-purple font-semibold text-sm mb-2">
                  {achievement.issuer}
                </p>
                <p className="text-gray-400 text-sm mb-3">
                  {achievement.description}
                </p>
                <p className="text-xs text-gray-500">
                  {achievement.date}
                </p>

                {/* Decorative Element */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-primary-500/10 to-accent-purple/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
