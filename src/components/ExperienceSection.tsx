import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Industry"
          accentWord="Practice."
          subtitle="Hands-on engineering experience shipping full-stack features across the MERN ecosystem."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical glowing timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-emerald-400 via-lime-400/50 to-transparent sm:left-3"
          />

          {EXPERIENCE_DATA.map((exp, idx) => (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute top-7 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border border-emerald-300 bg-[#07110B] shadow-[0_0_16px_rgba(139,92,246,0.9)] sm:-left-[34px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-green-300" />
              </span>

              <div className="glass-panel glass-panel-hover rounded-[2rem] p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
                  <div>
                    <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-200">
                      <Briefcase className="h-3 w-3" />
                      <span>{exp.type}</span>
                    </div>
                    <h3 className="font-serif text-3xl text-white">
                      {exp.role}{' '}
                      <span className="text-emerald-300">— {exp.company}</span>
                    </h3>
                  </div>

                  <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs text-slate-300 sm:self-auto">
                    <Calendar className="h-3.5 w-3.5 text-green-300" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {exp.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:border-emerald-400/25"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                      <p className="text-sm leading-relaxed text-slate-300">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
