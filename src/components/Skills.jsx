import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { portfolioData } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';

const Skills = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-0 w-[420px] h-[420px] rounded-full bg-mint/[0.03] blur-[130px] animate-breathe" />
        <div className="absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full bg-sage/[0.03] blur-[120px] animate-breathe" style={{ animationDelay: '3s' }} />
      </div>

      <div className="section-container relative z-10" ref={ref}>
        <SectionHeading title="Skills" subtitle="Technologies and tools I work with" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl">
          {portfolioData.skills.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: gi * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-2xl p-6 space-y-5"
            >
              {/* Category label */}
              <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-mint">
                {group.category}
              </h3>

              <div className="space-y-4">
                {group.items.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: gi * 0.15 + si * 0.06 + 0.2 }}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="flex items-center gap-2 text-sm text-white/80 group-hover:text-white transition-colors">
                        <span>{skill.icon}</span>
                        {skill.name}
                      </span>
                      <span className="text-xs text-steel-dark">{skill.level}%</span>
                    </div>

                    {/* Progress bar */}
                    <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: 'linear-gradient(90deg, #00ff88, #2dd4a8, #5eead4)',
                          boxShadow: '0 0 12px rgba(0,255,136,0.3)',
                        }}
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: gi * 0.15 + si * 0.06 + 0.3, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
