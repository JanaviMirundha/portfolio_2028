import { motion } from 'framer-motion';
import { Code2, ExternalLink, Medal, Sparkles, Terminal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_DATA, CODING_PROFILES_DATA } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';

interface AchievementsSectionProps {
  onProfilePlaceholder: (platform: string) => void;
}

export function AchievementsSection({ onProfilePlaceholder }: AchievementsSectionProps) {
  return (
    <section id="achievements" className="relative z-10 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Achievements & Coding Profiles"
          title="Competitive"
          accentWord="Milestones."
          subtitle="Hackathon honors and algorithmic problem-solving across national and coding platforms."
        />

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Achievements Timeline */}
          <div className="lg:col-span-7">
            <div className="relative space-y-4 pl-6 sm:pl-8">
              <div
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-2 w-px bg-gradient-to-b from-green-400 via-emerald-500/50 to-transparent"
              />

              {ACHIEVEMENTS_DATA.map((item, idx) => (
                <motion.div
                  key={`${item.event}-${item.period}`}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: idx * 0.07 }}
                  className="glass-panel glass-panel-hover relative rounded-2xl p-5"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-[22px] h-3 w-3 rounded-full border border-green-300 bg-[#07110B] shadow-[0_0_12px_rgba(236,72,153,0.85)] sm:-left-[30px]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] text-emerald-200">
                      {item.tier === 'national' ? (
                        <Trophy className="h-3 w-3 text-green-300" />
                      ) : item.tier === 'finalist' ? (
                        <Sparkles className="h-3 w-3 text-emerald-300" />
                      ) : (
                        <Medal className="h-3 w-3 text-lime-300" />
                      )}
                      <span>{item.badge}</span>
                    </span>

                    <span className="font-mono text-xs text-slate-400">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-white">
                    {item.title}{' '}
                    <span className="font-normal text-slate-300">— {item.event}</span>
                  </h3>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Dedicated Coding Profiles Panel */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-[2rem] p-6 sm:p-7">
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300">
                    Coding Profiles
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-white">
                    Algorithmic Practice
                  </h3>
                </div>
                <Terminal className="h-5 w-5 text-green-300" />
              </div>

              <div className="space-y-4">
                {CODING_PROFILES_DATA.map((profile, idx) => (
                  <motion.div
                    key={profile.platform}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-emerald-400/35"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-500/10 text-emerald-200">
                          <Code2 className="h-4 w-4" />
                        </span>
                        <div>
                          <h4 className="text-sm font-semibold text-white">
                            {profile.platform}
                          </h4>
                          <p className="font-mono text-xs text-emerald-300">
                            {profile.metric}
                          </p>
                        </div>
                      </div>

                      {profile.url ? (
                        <a
                          href={profile.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-[11px] text-slate-200 transition hover:border-emerald-400/50 hover:text-white"
                        >
                          <span>Profile</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onProfilePlaceholder(profile.platform)}
                          className="rounded-full border border-dashed border-white/15 px-2.5 py-1 font-mono text-[10px] text-slate-400 transition hover:border-emerald-400/40 hover:text-emerald-200"
                        >
                          URL Pending
                        </button>
                      )}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      {profile.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
