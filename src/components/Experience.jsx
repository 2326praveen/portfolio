import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const allItems = [
    ...portfolioData.experience.map(item => ({ ...item, type: 'experience' })),
    ...portfolioData.education.map(item => ({ ...item, type: 'education' }))
  ].sort((a, b) => {
    // Simple sort by period (most recent first)
    return b.id - a.id;
  });

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
              <Briefcase size={16} className="text-primary-400" />
              <span className="text-sm text-gray-300">My journey</span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
              Experience & Education
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              My professional experience and academic background
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-purple to-accent-cyan" />

            {/* Timeline Items */}
            <div className="space-y-12">
              {allItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-row`}
                >
                  {/* Icon */}
                  <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 z-10">
                    <div className="w-16 h-16 rounded-full glass flex items-center justify-center border-4 border-gray-950">
                      {item.type === 'experience' ? (
                        <Briefcase className="text-primary-400" size={24} />
                      ) : (
                        <GraduationCap className="text-accent-purple" size={24} />
                      )}
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-[calc(50%-4rem)] ${
                    index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'
                  } pl-24`}>
                    <div className="glass p-6 rounded-2xl hover:bg-white/10 transition-all group">
                      {/* Period Badge */}
                      <div className="inline-block px-4 py-1 bg-primary-500/20 rounded-full mb-3">
                        <span className="text-sm text-primary-400 font-medium">
                          {item.period}
                        </span>
                      </div>

                      {/* Title & Company */}
                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-accent-purple font-semibold mb-2">
                        {item.company || item.institution}
                      </p>
                      <p className="text-gray-400 text-sm mb-4">
                        {item.location}
                      </p>

                      {/* GPA/Degree for education */}
                      {item.type === 'education' && item.gpa && (
                        <p className="text-primary-400 font-semibold mb-3">
                          {item.degree} • GPA: {item.gpa}
                        </p>
                      )}

                      {/* Description */}
                      <ul className="space-y-2">
                        {item.description.map((desc, i) => (
                          <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                            <span className="text-primary-400 mt-1.5 flex-shrink-0">•</span>
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
