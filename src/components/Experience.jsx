import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';

const Experience = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  const items = [
    ...portfolioData.experience.map((e) => ({ ...e, type: 'experience' })),
    ...portfolioData.education.map((e) => ({ ...e, type: 'education' })),
  ];

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      {/* Ambient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-mint/[0.03] blur-[130px] animate-breathe" />
      </div>

      <div className="section-container relative z-10" ref={ref}>
        <SectionHeading title="Experience & Education" subtitle="My professional and academic journey" />

        <div className="relative max-w-4xl">
          {/* ── Glowing mint timeline beam ── */}
          <div className="absolute left-7 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-mint via-sage to-transparent opacity-25" />

          <div className="space-y-10">
            {items.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={`${item.type}-${item.id}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-start ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Pulsing timeline node */}
                  <div className="absolute left-7 md:left-1/2 -translate-x-1/2 z-10">
                    <motion.div
                      animate={{ boxShadow: ['0 0 0 0 rgba(0,255,136,0.35)', '0 0 16px 6px rgba(0,255,136,0.12)', '0 0 0 0 rgba(0,255,136,0.35)'] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="w-12 h-12 rounded-full bg-void-200 border border-mint/25 flex items-center justify-center"
                    >
                      {item.type === 'experience' ? (
                        <Briefcase size={18} className="text-mint" />
                      ) : (
                        <GraduationCap size={18} className="text-sage" />
                      )}
                    </motion.div>
                  </div>

                  {/* Card */}
                  <div className={`w-full md:w-[calc(50%-3rem)] ${isLeft ? 'md:pr-12' : 'md:pl-12'} pl-20`}>
                    <div className={`glass-card rounded-2xl ${item.type === 'education' ? 'p-7' : 'p-6'}`}>
                      <span className={`inline-block text-mint bg-mint/10 rounded-full mb-3 ${item.type === 'education' ? 'text-sm px-4 py-1.5' : 'text-xs px-3 py-1'}`}>
                        {item.period}
                      </span>
                      <h3 className={`font-semibold text-white leading-snug ${item.type === 'education' ? 'text-xl mb-1' : 'text-lg'}`}>{item.title}</h3>
                      <p className={`text-sage font-medium ${item.type === 'education' ? 'text-base' : 'text-sm'}`}>{item.company || item.institution}</p>
                      <p className={`text-steel-muted mb-3 ${item.type === 'education' ? 'text-sm' : 'text-xs'}`}>{item.location}</p>

                      {item.type === 'education' && item.gpa && (
                        <p className="text-mint text-base font-medium mb-3">{item.degree} &middot; {item.gpa}</p>
                      )}

                      <ul className={`${item.type === 'education' ? 'space-y-2' : 'space-y-1.5'}`}>
                        {item.description.map((d, di) => (
                          <li key={di} className={`text-steel flex items-start gap-2 ${item.type === 'education' ? 'text-base' : 'text-sm'}`}>
                            <span className="text-mint mt-1.5 shrink-0">&#8226;</span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
