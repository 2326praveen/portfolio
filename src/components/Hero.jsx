import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import MagneticButton from './ui/MagneticButton';
import { useMousePosition } from '../hooks/useMousePosition';
import { fadeUp, stagger, ease } from '../utils/animations';

const Hero = () => {
  const { mousePosition, normalizedPosition } = useMousePosition();
  const ref = useRef(null);

  /* ── Typing effect ── */
  const fullText = portfolioData.personal.role;
  const [typed, setTyped] = useState('');
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      if (i <= fullText.length) { setTyped(fullText.slice(0, i)); i++; }
      else clearInterval(id);
    }, 70);
    return () => clearInterval(id);
  }, [fullText]);

  /* ── Scroll parallax ── */
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 140]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      {/* ── Layered ambient atmosphere ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Primary mint radial glow — upper-left */}
        <div className="absolute -top-32 -left-32 w-[650px] h-[650px] rounded-full bg-mint/[0.05] blur-[160px] animate-breathe" />
        {/* Secondary sage glow — lower-right */}
        <div className="absolute -bottom-40 -right-24 w-[550px] h-[550px] rounded-full bg-sage/[0.04] blur-[140px] animate-breathe" style={{ animationDelay: '3s' }} />
        {/* Deep center fog */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-mint/[0.02] blur-[180px]" />

        {/* Vertical light beams */}
        <motion.div
          className="absolute top-0 left-[22%] w-px h-full bg-gradient-to-b from-transparent via-mint/15 to-transparent"
          animate={{ opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-0 right-[28%] w-px h-full bg-gradient-to-b from-transparent via-sage/10 to-transparent"
          animate={{ opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-0 left-[62%] w-px h-full bg-gradient-to-b from-transparent via-mint/8 to-transparent"
          animate={{ opacity: [0.1, 0.25, 0.1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Diagonal light streak */}
        <motion.div
          className="absolute w-[1px] h-[200vh] bg-gradient-to-b from-transparent via-mint/8 to-transparent origin-top-left"
          style={{ top: '-20%', left: '8%', rotate: '15deg' }}
          animate={{ opacity: [0.08, 0.2, 0.08] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Mouse-following glow */}
        <motion.div
          className="absolute w-[700px] h-[700px] rounded-full bg-mint/[0.04] blur-[180px]"
          animate={{ x: mousePosition.x - 350, y: mousePosition.y - 350 }}
          transition={{ type: 'spring', stiffness: 18, damping: 25 }}
        />
      </div>

      {/* ── Content ── */}
      <motion.div className="section-container relative z-10 py-28" style={{ y, opacity }}>
        <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-4xl space-y-10">
          {/* Status badge */}
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass text-xs text-steel tracking-wide uppercase"
          >
            <motion.span
              className="dot-mint"
              animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            Available for opportunities
          </motion.div>

          {/* Name — 3D perspective on hover */}
          <motion.div variants={fadeUp} className="relative">
            <div className="absolute -inset-10 bg-gradient-to-r from-mint/[0.06] via-sage/[0.04] to-transparent blur-3xl rounded-3xl opacity-60" />
            <h1
              className="relative text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold tracking-tight leading-[0.95] gradient-text-hero"
              style={{
                transform:
                  typeof window !== 'undefined' && window.innerWidth > 768
                    ? `perspective(1200px) rotateX(${normalizedPosition.y * 0.5}deg) rotateY(${normalizedPosition.x * 0.5}deg)`
                    : 'none',
              }}
            >
              {portfolioData.personal.name}
            </h1>
          </motion.div>

          {/* Role — typed with mint cursor */}
          <motion.div variants={fadeUp} className="min-h-[2.2rem]">
            <span className="text-xl sm:text-2xl md:text-3xl font-light tracking-wide gradient-text-accent">
              {typed}
              {typed !== fullText && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.7, repeat: Infinity }}
                  className="inline-block w-[3px] h-[1.1em] bg-mint ml-1 align-middle rounded-full"
                  style={{ boxShadow: '0 0 8px rgba(0,255,136,0.6)' }}
                />
              )}
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={fadeUp}
            className="text-lg sm:text-xl text-steel max-w-xl leading-relaxed"
          >
            {portfolioData.personal.tagline}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-4">
            <MagneticButton href="#projects" variant="primary">
              View Work <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </MagneticButton>
            <MagneticButton href={portfolioData.personal.resume} variant="secondary" download>
              <Download size={16} /> Resume
            </MagneticButton>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div variants={fadeUp} className="pt-16 flex flex-col items-start gap-2">
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
              <span className="text-[10px] uppercase tracking-[0.2em] text-steel-muted">Scroll</span>
              <div className="mt-2 w-px h-10 bg-gradient-to-b from-mint/40 to-transparent" />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
