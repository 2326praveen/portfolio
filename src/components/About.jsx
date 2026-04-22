import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { portfolioData } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { fadeUp, stagger } from '../utils/animations';

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full bg-mint/[0.03] blur-[130px] animate-breathe" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-sage/[0.03] blur-[120px] animate-breathe" style={{ animationDelay: '3s' }} />
      </div>

      <div className="section-container relative z-10" ref={ref}>
        <SectionHeading title="About" subtitle="A brief introduction" />

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-[320px_1fr] gap-14 items-start"
        >
          {/* Profile image with mint gradient ring */}
          <motion.div variants={fadeUp} className="mx-auto md:mx-0">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* Animated gradient border */}
              <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-br from-mint via-sage to-mint/60 shadow-glow-mint">
                <div className="w-full h-full rounded-full bg-void-100 p-1.5">
                  <img
                    src="/profile1.jpg"
                    alt={portfolioData.personal.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
              {/* Breathing glow */}
              <div className="absolute -inset-5 rounded-full bg-mint/[0.05] blur-2xl animate-breathe" />
            </div>
          </motion.div>

          {/* Bio card */}
          <GlassCard custom={1} className="p-8">
            <p className="text-xl md:text-2xl leading-relaxed text-steel-light/80">
              {portfolioData.personal.bio}
            </p>

            {/* Quick stats */}
            <div className="mt-8 flex flex-wrap gap-8 text-base text-steel-dark">
              <span>
                <span className="text-mint font-semibold">Location:</span> {portfolioData.personal.location}
              </span>
              <span>
                <span className="text-mint font-semibold">Pursuing:</span> CSE (AI & ML)
              </span>
              <span>
                <span className="text-mint font-semibold">Focus:</span> Web Dev, AI & Cloud
              </span>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
