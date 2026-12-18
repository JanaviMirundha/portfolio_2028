import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CloudCog, Code, Cpu, Database, Layout, Server } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';

const categoryIcons: Record<string, typeof Code> = {
  programming: Code,
  'ai-cv': Cpu,
  frontend: Layout,
  backend: Server,
  database: Database,
  'cloud-tools': CloudCog,
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <section id="skills" className="relative z-10 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Technical Stack"
            title="Tools & Technologies"
            accentWord="Across the Stack."
            subtitle="Organized by engineering discipline—from low-level programming and computer vision models to cloud-hosted MERN applications."
          />

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="mb-14 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                activeCategory === 'all'
                  ? 'border border-emerald-400/40 bg-emerald-500/20 text-white shadow-[0_0_20px_-6px_rgba(139,92,246,0.6)]'
                  : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-white'
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                  activeCategory === category.id
                    ? 'border border-emerald-400/40 bg-emerald-500/20 text-white shadow-[0_0_20px_-6px_rgba(139,92,246,0.6)]'
                    : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = categoryIcons[category.id] ?? Code;
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-6"
                >
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {category.title}
                        </h3>
                        <p className="text-xs text-slate-400">{category.subtitle}</p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-400/45 hover:bg-emerald-500/15 hover:text-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
