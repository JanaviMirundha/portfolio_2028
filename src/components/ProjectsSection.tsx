import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Eye, Github, Layers, X } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';

function ScamDefenderArtwork() {
  return (
    <svg viewBox="0 0 800 500" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="scam-glow" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.42" />
          <stop offset="48%" stopColor="#EC4899" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#060813" stopOpacity="1" />
        </radialGradient>
        <linearGradient id="shield-fill" x1="25%" y1="15%" x2="75%" y2="85%">
          <stop offset="0%" stopColor="#1E1B4B" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#0F1024" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#311042" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="prism-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C4B5FD" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="#060813" />
      <rect width="800" height="500" fill="url(#scam-glow)" />

      {/* Subtle architectural radar rings */}
      <g fill="none" stroke="#A78BFA" opacity="0.18">
        <circle cx="400" cy="250" r="210" strokeWidth="1" strokeDasharray="3 9" />
        <circle cx="400" cy="250" r="160" strokeWidth="1" />
        <circle cx="400" cy="250" r="115" strokeWidth="0.8" strokeDasharray="8 6" />
      </g>

      {/* Intercepted incoming threat shards (left) */}
      <g stroke="#F472B6" strokeWidth="1.2" opacity="0.55">
        <line x1="90" y1="150" x2="292" y2="215" strokeDasharray="5 5" />
        <line x1="70" y1="250" x2="275" y2="250" strokeDasharray="4 4" />
        <line x1="105" y1="350" x2="298" y2="295" strokeDasharray="5 5" />
      </g>
      <g fill="#EC4899" opacity="0.7">
        <polygon points="118,144 134,152 122,162" />
        <polygon points="94,244 112,250 94,256" />
        <polygon points="128,342 142,350 124,358" />
      </g>

      {/* Clean verified neural output threads (right) */}
      <g stroke="#C4B5FD" strokeWidth="1.2" opacity="0.45">
        <path d="M 505 220 C 575 205, 625 180, 710 175" fill="none" />
        <path d="M 520 250 L 720 250" fill="none" />
        <path d="M 505 280 C 575 295, 625 320, 710 325" fill="none" />
      </g>

      {/* Central Obsidian Prism Shield */}
      <path
        d="M400 104 L518 152 L504 276 C496 334 452 376 400 400 C348 376 304 334 296 276 L282 152 Z"
        fill="url(#shield-fill)"
        stroke="url(#prism-stroke)"
        strokeWidth="2"
      />
      <path
        d="M400 132 L490 169 L479 268 C472 314 439 348 400 368 C361 348 328 314 321 268 L310 169 Z"
        fill="none"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1"
      />

      {/* Inner neural lattice inside shield */}
      <g stroke="url(#prism-stroke)" strokeWidth="1.2" opacity="0.75">
        <line x1="400" y1="168" x2="352" y2="238" />
        <line x1="400" y1="168" x2="448" y2="238" />
        <line x1="352" y1="238" x2="448" y2="238" />
        <line x1="352" y1="238" x2="400" y2="316" />
        <line x1="448" y1="238" x2="400" y2="316" />
        <line x1="400" y1="168" x2="400" y2="316" />
      </g>
      <g fill="#EDE9FE">
        <circle cx="400" cy="168" r="4.5" />
        <circle cx="352" cy="238" r="4.5" />
        <circle cx="448" cy="238" r="4.5" />
        <circle cx="400" cy="316" r="4.5" />
        <circle cx="400" cy="238" r="6" fill="#F472B6" />
      </g>
    </svg>
  );
}

function InvoiceLedgerArtwork() {
  return (
    <svg viewBox="0 0 800 500" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="inv-glow" cx="52%" cy="48%" r="58%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.38" />
          <stop offset="55%" stopColor="#EC4899" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#060813" stopOpacity="1" />
        </radialGradient>
        <linearGradient id="slab-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2E1065" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="slab-edge" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C4B5FD" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="#060813" />
      <rect width="800" height="500" fill="url(#inv-glow)" />

      {/* Subtle isometric architectural grid */}
      <g stroke="rgba(196,181,253,0.08)" strokeWidth="1">
        <line x1="120" y1="360" x2="680" y2="140" />
        <line x1="120" y1="140" x2="680" y2="360" />
        <ellipse cx="400" cy="260" rx="230" ry="120" fill="none" strokeDasharray="4 8" />
      </g>

      {/* Bottom obsidian ledger slab */}
      <polygon
        points="400,220 600,305 400,390 200,305"
        fill="rgba(15, 18, 38, 0.9)"
        stroke="rgba(110, 231, 183, 0.35)"
        strokeWidth="1.5"
      />

      {/* Middle translucent slab */}
      <polygon
        points="400,165 580,242 400,319 220,242"
        fill="rgba(26, 22, 58, 0.78)"
        stroke="rgba(244, 114, 182, 0.45)"
        strokeWidth="1.5"
      />

      {/* Top frosted glass slab */}
      <polygon
        points="400,108 560,178 400,248 240,178"
        fill="url(#slab-top)"
        stroke="url(#slab-edge)"
        strokeWidth="2"
      />

      {/* Precision geometric ledger bars on top slab */}
      <g stroke="rgba(237,233,254,0.45)" strokeWidth="2" strokeLinecap="round">
        <line x1="345" y1="168" x2="418" y2="137" />
        <line x1="365" y1="184" x2="452" y2="147" opacity="0.65" />
        <line x1="386" y1="199" x2="444" y2="174" opacity="0.45" />
      </g>

      {/* Floating orbital JWT / Cloud authentication ring */}
      <circle
        cx="545"
        cy="146"
        r="34"
        fill="rgba(15, 16, 36, 0.85)"
        stroke="url(#slab-edge)"
        strokeWidth="1.5"
      />
      <circle cx="545" cy="146" r="18" fill="none" stroke="#F472B6" strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="545" cy="146" r="5" fill="#C4B5FD" />
    </svg>
  );
}

function ProjectArtwork({ project }: { project: ProjectItem }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#060813]">
      {project.image ? (
        <img
          src={project.image}
          alt={project.imageAlt}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      ) : project.id === 'ai-scam-defender' ? (
        <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
          <ScamDefenderArtwork />
        </div>
      ) : (
        <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
          <InvoiceLedgerArtwork />
        </div>
      )}

      {/* Subtle vignette & editorial index badge */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060813]/90 via-[#060813]/15 to-transparent" />
      <div className="absolute top-3.5 left-3.5 flex items-center gap-2 rounded-full border border-white/15 bg-[#0A1410]/75 px-3 py-1 backdrop-blur-md">
        <span className="font-mono text-[11px] text-emerald-300">{project.index}</span>
        <span className="h-2.5 w-px bg-white/20" />
        <span className="text-[11px] font-medium text-slate-200">{project.category}</span>
      </div>
    </div>
  );
}

interface ProjectsSectionProps {
  onGithubPlaceholder: (projectTitle: string) => void;
}

export function ProjectsSection({ onGithubPlaceholder }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Featured Projects"
          title="Selected"
          accentWord="Engineering Works."
          subtitle="Intelligent computer vision systems, NLP cybersecurity defenses, and cloud-deployed full-stack software."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-[2rem] p-5 sm:p-6"
            >
              <div>
                <ProjectArtwork project={project} />

                <div className="mt-6">
                  <h3 className="font-serif text-2xl tracking-tight text-white transition-colors group-hover:text-emerald-200 sm:text-[1.85rem]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90 sm:text-[0.95rem]">
                    {project.description}
                  </p>

                  {/* Technology Stack Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Actions */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-emerald-500/30 hover:shadow-[0_0_24px_-6px_rgba(139,92,246,0.7)]"
                >
                  <Eye className="h-3.5 w-3.5 text-emerald-300" />
                  <span>View Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-emerald-400/50 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Source Code</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onGithubPlaceholder(project.title)}
                    className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 px-4 py-2 text-xs font-medium text-slate-400 transition hover:border-emerald-400/40 hover:text-emerald-200"
                    title="Repository URL placeholder — add verified GitHub link in src/data/portfolio.ts"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub Pending</span>
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 18 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] bg-[#0B1710]/95 p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:border-emerald-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-emerald-300">
                <span>{selectedProject.index}</span>
                <span>·</span>
                <span>{selectedProject.category}</span>
              </div>

              <h3
                id="project-modal-title"
                className="font-serif text-3xl text-white sm:text-4xl"
              >
                {selectedProject.title}
              </h3>

              <div className="mt-5">
                <ProjectArtwork project={selectedProject} />
              </div>

              <p className="mt-6 text-base leading-relaxed text-slate-300">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-emerald-300">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Key Implementation Details</span>
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-emerald-400 to-green-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs text-emerald-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                ) : (
                  <p className="text-xs text-slate-400">
                    GitHub URL placeholder — add verified repository link in{' '}
                    <code className="font-mono text-emerald-300">src/data/portfolio.ts</code>.
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-white/15 px-5 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
