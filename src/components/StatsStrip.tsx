import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Award, Code2, GraduationCap, Terminal } from 'lucide-react';
import { STATS_DATA, type StatItem } from '../data/portfolio';

function AnimatedCounter({
  target,
  decimals = 0,
  suffix = '',
}: {
  target: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(
    prefersReducedMotion ? target.toFixed(decimals) : (0).toFixed(decimals)
  );

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setDisplay(target.toFixed(decimals));
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay((target * eased).toFixed(decimals));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(target.toFixed(decimals));
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, decimals, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

const iconMap: Record<StatItem['icon'], typeof GraduationCap> = {
  graduation: GraduationCap,
  code: Code2,
  terminal: Terminal,
  award: Award,
};

export function StatsStrip() {
  return (
    <section aria-label="Key academic and technical highlights" className="relative z-10 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-2 sm:p-3">
          <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {STATS_DATA.map((stat, idx) => {
              const Icon = iconMap[stat.icon];
              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="group relative flex flex-col justify-between rounded-2xl p-6 transition-colors duration-300 hover:bg-white/[0.03]"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300 transition-transform duration-300 group-hover:scale-110 group-hover:border-green-400/40 group-hover:text-green-200">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <div className="font-serif text-3xl tracking-tight text-white sm:text-4xl">
                      {typeof stat.value === 'number' ? (
                        <AnimatedCounter
                          target={stat.value}
                          decimals={stat.decimals}
                          suffix={stat.suffix}
                        />
                      ) : (
                        <span className="bg-gradient-to-r from-emerald-200 via-white to-green-200 bg-clip-text text-2xl sm:text-[1.75rem] text-transparent">
                          {stat.displayText}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-slate-200">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">{stat.sublabel}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
