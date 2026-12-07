import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { MagneticButton } from './ui/MagneticButton';

interface HeroProps {
  onOpenResume: () => void;
  onSocialPlaceholder: (platform: string, note: string) => void;
}

function NeuralParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
      hue: string;
    }

    const particles: Particle[] = [];
    const COUNT = 42;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const init = () => {
      particles.length = 0;
      const palette = ['139, 92, 246', '196, 181, 253', '236, 72, 153'];
      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.6,
          alpha: Math.random() * 0.45 + 0.15,
          hue: palette[i % palette.length],
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(167, 139, 250, ${(1 - dist / 115) * 0.12})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    resize();
    init();
    draw();

    const onResize = () => {
      resize();
      init();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', onResize);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
    />
  );
}

const headlineWords = ['Turning', 'Ideas', 'into', 'Intelligent', 'Solutions.'];

export function Hero({ onOpenResume, onSocialPlaceholder }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const floatingTags = [
    { label: 'YOLOv8', pos: 'top-6 -left-3 sm:-left-6', delay: 0 },
    { label: 'Computer Vision', pos: 'top-1/4 -right-2 sm:-right-6', delay: 0.8 },
    { label: 'MERN Stack', pos: 'bottom-1/4 -left-2 sm:-left-6', delay: 1.4 },
    { label: 'NLP & ML', pos: 'bottom-7 right-2 sm:-right-3', delay: 2.1 },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <NeuralParticleCanvas />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-4 py-1.5 text-xs font-medium tracking-wider text-violet-200 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-pink-300" />
            <span>AIML UNDERGRADUATE &amp; FULL-STACK DEVELOPER</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 font-mono text-xs uppercase tracking-[0.26em] text-slate-400 sm:text-sm"
          >
            {PORTFOLIO_PROFILE.fullName}
          </motion.p>

          {/* Staggered Text Reveal Headline */}
          <h1 className="font-serif text-[2.85rem] leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]">
            {headlineWords.map((word, index) => {
              const isAccent = word === 'Intelligent' || word === 'Solutions.';
              return (
                <span key={word} className="mr-[0.22em] inline-block overflow-hidden align-bottom">
                  <motion.span
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.14 + index * 0.075,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${
                      isAccent
                        ? 'bg-gradient-to-r from-violet-300 via-fuchsia-200 to-pink-300 bg-clip-text italic text-transparent'
                        : ''
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
          >
            {PORTFOLIO_PROFILE.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => scrollTo('projects')}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-violet-600 via-violet-500 to-fuchsia-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_-4px_rgba(139,92,246,0.65)] transition-all duration-300 hover:shadow-[0_0_44px_0px_rgba(236,72,153,0.55)]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-violet-400/50 hover:bg-violet-500/15"
            >
              <Mail className="h-4 w-4 text-violet-300" />
              <span>Let&apos;s Connect</span>
            </MagneticButton>

            <MagneticButton
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-transparent px-5 py-3.5 text-sm font-medium text-violet-200 transition-all duration-300 hover:border-pink-400/45 hover:bg-pink-500/10 hover:text-white"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>

          {/* Social Links (verified URLs only, transparent placeholder otherwise) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.76 }}
            className="mt-9 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
              Connect
            </span>

            {PORTFOLIO_PROFILE.socials.github.url ? (
              <a
                href={PORTFOLIO_PROFILE.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-300 transition hover:border-violet-400/40 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onSocialPlaceholder('GitHub', PORTFOLIO_PROFILE.socials.github.placeholderNote)
                }
                className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 bg-white/[0.02] px-3.5 py-1.5 text-xs text-slate-400 transition hover:border-violet-400/40 hover:text-violet-200"
                title={PORTFOLIO_PROFILE.socials.github.placeholderNote}
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
                  Add URL
                </span>
              </button>
            )}

            {PORTFOLIO_PROFILE.socials.linkedin.url ? (
              <a
                href={PORTFOLIO_PROFILE.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-300 transition hover:border-violet-400/40 hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onSocialPlaceholder(
                    'LinkedIn',
                    PORTFOLIO_PROFILE.socials.linkedin.placeholderNote
                  )
                }
                className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 bg-white/[0.02] px-3.5 py-1.5 text-xs text-slate-400 transition hover:border-violet-400/40 hover:text-violet-200"
                title={PORTFOLIO_PROFILE.socials.linkedin.placeholderNote}
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
                  Add URL
                </span>
              </button>
            )}

            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-300 transition hover:border-pink-400/40 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-pink-300" />
              <span className="truncate max-w-[210px] sm:max-w-none">
                {PORTFOLIO_PROFILE.email}
              </span>
            </a>
          </motion.div>
        </div>

        {/* Right Visual Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none"
        >
          {/* Ambient glow halo behind centerpiece */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full bg-gradient-to-tr from-violet-600/30 via-fuchsia-500/20 to-indigo-500/25 blur-3xl"
          />

          <div className="glass-panel relative aspect-square overflow-hidden rounded-[2rem] p-3">
            {/* Inner holographic border frame */}
            <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#05060D]">
              <img
                src="/images/hero-ai-core.jpg"
                alt="Abstract translucent obsidian neural core illuminated by electric violet and rose-pink light"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060D]/80 via-transparent to-transparent" />

              {/* Bottom caption bar */}
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/10 bg-[#070914]/75 px-4 py-2.5 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300">
                    Focus Intersection
                  </p>
                  <p className="text-xs font-medium text-white">
                    AI · Computer Vision · Full-Stack
                  </p>
                </div>
                <span className="flex h-2.5 w-2.5 items-center justify-center">
                  <span className="absolute inline-flex h-2.5 w-2.5 animate-ping rounded-full bg-violet-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-300" />
                </span>
              </div>
            </div>
          </div>

          {/* Floating Technology Labels */}
          {floatingTags.map((tag) => (
            <motion.div
              key={tag.label}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: [0, -7, 0],
                    }
              }
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: tag.delay,
              }}
              className={`glass-panel absolute ${tag.pos} hidden rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wide text-violet-100 shadow-lg sm:block`}
            >
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-400 to-pink-400" />
              {tag.label}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
