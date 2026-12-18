import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS_DATA,
  CERTIFICATIONS_DATA,
  CODING_PROFILES_DATA,
  EXPERIENCE_DATA,
  PORTFOLIO_PROFILE,
  PROJECTS_DATA,
  SKILL_CATEGORIES,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] bg-[#0B1710]/95 p-6 sm:p-8"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300">
                  Verified Resume Summary
                </p>
                <h2 id="resume-modal-title" className="font-serif text-2xl text-white">
                  {PORTFOLIO_PROFILE.fullName}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body */}
            <div
              id="printable-resume"
              className="space-y-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-sm text-slate-200"
            >
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-bold text-white">
                  {PORTFOLIO_PROFILE.fullName}
                </h3>
                <p className="text-emerald-300">
                  {PORTFOLIO_PROFILE.degree} — {PORTFOLIO_PROFILE.college} (8.0 CGPA)
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Email: {PORTFOLIO_PROFILE.email}
                  {PORTFOLIO_PROFILE.socials.github.url && (
                    <> · GitHub: {PORTFOLIO_PROFILE.socials.github.url}</>
                  )}
                  {PORTFOLIO_PROFILE.socials.linkedin.url && (
                    <> · LinkedIn: {PORTFOLIO_PROFILE.socials.linkedin.url}</>
                  )}
                </p>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
                  Experience
                </h4>
                {EXPERIENCE_DATA.map((exp) => (
                  <div key={exp.company}>
                    <p className="font-semibold text-white">
                      {exp.role} — {exp.company} ({exp.period})
                    </p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-slate-300">
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
                  Technical Skills
                </h4>
                <div className="space-y-1.5 text-xs">
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.id}>
                      <span className="font-semibold text-white">{cat.title}:</span>{' '}
                      <span className="text-slate-300">{cat.skills.join(', ')}</span>
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
                  Projects
                </h4>
                <div className="space-y-2.5 text-xs">
                  {PROJECTS_DATA.map((p) => (
                    <div key={p.id}>
                      <p className="font-semibold text-white">
                        {p.title}{' '}
                        <span className="font-normal text-emerald-300">
                          [{p.technologies.join(', ')}]
                        </span>
                      </p>
                      <p className="text-slate-300">{p.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
                    Certifications
                  </h4>
                  <ul className="list-disc space-y-1 pl-5 text-xs text-slate-300">
                    {CERTIFICATIONS_DATA.map((c) => (
                      <li key={c.title}>
                        {c.title} — {c.issuer} ({c.year})
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
                    Achievements & Coding Profiles
                  </h4>
                  <ul className="list-disc space-y-1 pl-5 text-xs text-slate-300">
                    {ACHIEVEMENTS_DATA.map((a) => (
                      <li key={a.event}>
                        {a.title} — {a.event} ({a.period})
                      </li>
                    ))}
                    {CODING_PROFILES_DATA.map((cp) => (
                      <li key={cp.platform}>
                        {cp.platform}: {cp.metric}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
