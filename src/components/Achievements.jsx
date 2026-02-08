import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';

const Achievements = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <section id="achievements" className="section-padding relative overflow-hidden">
      {/* Ambient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-1/4 left-0 w-[420px] h-[420px] rounded-full bg-sage/[0.03] blur-[130px] animate-breathe" />
      </div>

      <div className="section-container relative z-10" ref={ref}>
        <SectionHeading title="Certifications" subtitle="Licenses and professional certifications" />

        <div className="grid gap-5 sm:grid-cols-2 max-w-4xl">
          {portfolioData.achievements.map((a, i) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group glass-card rounded-2xl p-5 flex items-start gap-4"
            >
              <div className="shrink-0 w-10 h-10 rounded-xl bg-mint/10 flex items-center justify-center text-lg">
                {a.icon}
              </div>
              <div>
                <h3 className="text-white font-semibold group-hover:text-mint transition-colors">
                  {a.title}
                </h3>
                <p className="text-steel-dark text-sm mt-0.5">{a.issuer} &middot; {a.date}</p>
                <p className="text-steel text-xs mt-1">{a.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
