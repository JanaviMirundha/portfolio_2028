import { motion } from 'framer-motion';
import { Brain, Cloud, Cpu, Eye, Layers, ScanSearch } from 'lucide-react';
import { ABOUT_FOCUS_AREAS, PORTFOLIO_PROFILE } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';

const areaIcons = [Brain, Eye, ScanSearch, Layers, Cpu, Cloud];

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left Asymmetric Narrative */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              index="01"
              eyebrow="About Me"
              title="Engineering Intelligence"
              accentWord="with Craft."
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5 text-base leading-relaxed text-slate-300"
            >
              <p>
                Janavi is a Computer Science and Engineering student specializing in{' '}
                <span className="font-medium text-white">
                  Artificial Intelligence and Machine Learning
                </span>{' '}
                at{' '}
                <span className="bg-gradient-to-r from-emerald-300 to-green-200 bg-clip-text font-medium text-transparent">
                  {PORTFOLIO_PROFILE.college}
                </span>
                .
              </p>
              <p className="text-slate-400">
                Her work bridges research-driven machine learning and real-time computer vision
                with resilient full-stack architecture—turning intelligent models into accessible,
                production-ready web applications.
              </p>
            </motion.div>

            {/* Editorial Education Highlight Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="glass-panel mt-8 rounded-2xl p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300">
                    Academic Foundation
                  </p>
                  <p className="mt-1.5 text-base font-semibold text-white">
                    {PORTFOLIO_PROFILE.degree}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-400">
                    {PORTFOLIO_PROFILE.college}
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 font-mono text-xs text-emerald-200">
                  8.0 CGPA
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Staggered Floating Focus Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_FOCUS_AREAS.map((area, idx) => {
              const Icon = areaIcons[idx % areaIcons.length];
              const offsetClass = idx % 2 === 1 ? 'sm:translate-y-6' : '';
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`glass-panel glass-panel-hover group rounded-3xl p-6 ${offsetClass}`}
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-emerald-500/20 to-green-500/10 text-emerald-200 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{area.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {area.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
