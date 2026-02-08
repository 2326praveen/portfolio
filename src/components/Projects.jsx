import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';
import { fadeUp, stagger } from '../utils/animations';

const Projects = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeProject, setActiveProject] = useState(null);
  const featured = portfolioData.projects.filter((p) => p.featured);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-mint/[0.025] blur-[130px] animate-breathe" />
      </div>

      <div className="section-container relative z-10" ref={ref}>
        <SectionHeading
          title="Work"
          subtitle="Selected projects demonstrating technical depth and problem-solving"
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-24"
        >
          {featured.map((project, i) => (
            <motion.article key={project.id} variants={fadeUp} custom={i}>
              <div className={`grid md:grid-cols-2 gap-10 items-start ${i % 2 === 1 ? 'md:[direction:rtl] md:[&>*]:![direction:ltr]' : ''}`}>
                {/* Image card with premium 3D tilt */}
                <motion.div
                  whileHover={{ scale: 1.02, rotateY: 2, rotateX: -1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className="rounded-2xl overflow-hidden glass-card cursor-pointer group"
                  style={{ perspective: '800px' }}
                  onClick={() => setActiveProject(project)}
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  {/* Bottom mint glow edge */}
                  <div className="h-px bg-gradient-to-r from-transparent via-mint/40 to-transparent" />
                </motion.div>

                {/* Details */}
                <div className="space-y-5">
                  <h3 className="text-2xl md:text-3xl font-semibold text-white">{project.title}</h3>
                  <p className="text-steel leading-relaxed">{project.description}</p>

                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="text-steel-muted uppercase tracking-wider text-xs">Challenge</span>
                      <p className="text-steel mt-1">{project.problem}</p>
                    </div>
                    <div>
                      <span className="text-steel-muted uppercase tracking-wider text-xs">Approach</span>
                      <p className="text-steel mt-1">{project.solution}</p>
                    </div>
                    {project.impact && (
                      <div>
                        <span className="text-steel-muted uppercase tracking-wider text-xs">Result</span>
                        <p className="text-mint mt-1 font-medium">{project.impact}</p>
                      </div>
                    )}
                  </div>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full text-xs glass text-steel hover:text-white hover:border-mint/20 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4 pt-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-steel-dark hover:text-mint transition-colors"
                      >
                        <Github size={15} /> Code
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-steel-dark hover:text-sage transition-colors"
                      >
                        <ExternalLink size={15} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>


      </div>

      {/* ── Fullscreen project modal ── */}
      {activeProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-void/85 backdrop-blur-lg"
          onClick={() => setActiveProject(null)}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, filter: 'blur(8px)' }}
            animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="glass-strong rounded-3xl max-w-3xl w-full overflow-hidden border-mint/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full aspect-video object-cover"
              />
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full glass text-white hover:bg-mint/10 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-8 space-y-4">
              <h3 className="text-2xl font-bold text-white">{activeProject.title}</h3>
              <p className="text-steel">{activeProject.solution}</p>
              {activeProject.impact && (
                <p className="text-mint font-medium">{activeProject.impact}</p>
              )}
              <div className="flex flex-wrap gap-2 pt-2">
                {activeProject.tech.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full text-xs glass text-steel">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Projects;
