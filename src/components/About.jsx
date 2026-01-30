import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { User, Code, Rocket, Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { icon: Code, label: 'Projects', value: '20+' },
    { icon: Rocket, label: 'Technologies', value: '25+' },
    { icon: Heart, label: 'Open Source', value: '500+' },
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-4"
            >
              <User size={16} className="text-primary-400" />
              <span className="text-sm text-gray-300">Get to know me</span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
              About Me
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Section */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden glass p-1 group">
                <img
                  src={portfolioData.personal.image}
                  alt={portfolioData.personal.name}
                  className="w-full h-auto rounded-xl object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-60" />
                
                {/* Decorative Border */}
                <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-primary-500/50 transition-all duration-300" />
              </div>

              {/* Floating Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl"
              >
                <div className="text-3xl font-bold gradient-text mb-1">4+</div>
                <div className="text-sm text-gray-400">Years Coding</div>
              </motion.div>
            </motion.div>

            {/* Content Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                {portfolioData.personal.role}
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                {portfolioData.personal.bio}
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    className="glass p-4 rounded-xl text-center group hover:bg-white/10 transition-all"
                  >
                    <stat.icon className="w-6 h-6 mx-auto mb-2 text-primary-400 group-hover:scale-110 transition-transform" />
                    <div className="text-xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Interests */}
              <div className="flex flex-wrap gap-2">
                {['Web Dev', 'AI/ML', 'Cloud', 'Networking', 'Research'].map((interest, index) => (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                    className="px-4 py-2 glass rounded-full text-sm text-gray-300 hover:text-primary-400 hover:border-primary-400/50 transition-all cursor-default"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
