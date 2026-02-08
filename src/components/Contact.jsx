import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Github, Linkedin, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';

const links = [
  { label: 'Email', icon: Mail, href: `mailto:${portfolioData.personal.email}`, value: portfolioData.personal.email },
  { label: 'LinkedIn', icon: Linkedin, href: portfolioData.socials.linkedin, value: 'Connect on LinkedIn' },
  { label: 'GitHub', icon: Github, href: portfolioData.socials.github, value: 'View Repositories' },
];

const Contact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-0 w-[480px] h-[480px] rounded-full bg-mint/[0.03] blur-[140px] animate-breathe" />
        <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] rounded-full bg-sage/[0.025] blur-[110px] animate-breathe" style={{ animationDelay: '3s' }} />
      </div>

      <div className="section-container relative z-10" ref={ref}>
        <SectionHeading title="Get In Touch" subtitle="Open to new opportunities and collaborations" />

        <div className="flex flex-col sm:flex-row gap-6 max-w-2xl">
          {links.map((l, i) => {
            const Icon = l.icon;
            return (
              <motion.a
                key={l.label}
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                href={l.href}
                target={l.label !== 'Email' ? '_blank' : undefined}
                rel={l.label !== 'Email' ? 'noopener noreferrer' : undefined}
                className="group glass-card rounded-2xl px-6 py-5 flex items-center gap-4 flex-1 hover:border-mint/20 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-mint/10 flex items-center justify-center">
                  <Icon size={20} className="text-mint" />
                </div>
                <div>
                  <span className="text-white font-medium block">{l.label}</span>
                  <span className="text-steel-dark text-xs">{l.value}</span>
                </div>
                <ExternalLink size={14} className="ml-auto text-steel-muted group-hover:text-mint transition-colors" />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;
