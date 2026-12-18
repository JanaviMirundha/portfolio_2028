import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { StatsStrip } from './components/StatsStrip';
import { AmbientBackground } from './components/ui/AmbientBackground';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [notice, setNotice] = useState<{ title: string; message: string } | null>(null);

  const showPlaceholderNotice = (title: string, message: string) => {
    setNotice({ title, message });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#07110B] text-[#EAEAF2]">
        <AmbientBackground />
        <Navbar />

        <main className="relative z-10">
          <Hero
            onOpenResume={() => setResumeOpen(true)}
            onSocialPlaceholder={(platform, note) =>
              showPlaceholderNotice(`${platform} Profile Link`, note)
            }
          />
          <StatsStrip />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection
            onGithubPlaceholder={(projectTitle) =>
              showPlaceholderNotice(
                `${projectTitle} — Repository`,
                'No GitHub URL was provided yet. Add the verified repository link in src/data/portfolio.ts.'
              )
            }
          />
          <ExperienceSection />
          <CertificationsSection />
          <AchievementsSection
            onProfilePlaceholder={(platform) =>
              showPlaceholderNotice(
                `${platform} Profile URL`,
                `No verified ${platform} URL was provided yet. Add the profile URL in src/data/portfolio.ts.`
              )
            }
          />
          <ContactSection
            onSocialPlaceholder={(platform, note) =>
              showPlaceholderNotice(`${platform} Profile Link`, note)
            }
          />
        </main>

        <Footer />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

        {/* Transparent Configuration Notice Toast for Placeholder Links */}
        <AnimatePresence>
          {notice && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              role="status"
              className="glass-panel fixed right-4 bottom-4 z-50 max-w-sm rounded-2xl border-emerald-400/35 bg-[#0B1710]/95 p-4 shadow-2xl sm:right-6 sm:bottom-6"
            >
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <div className="flex-1">
                  <p className="text-xs font-semibold text-white">{notice.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {notice.message}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setNotice(null)}
                  aria-label="Dismiss notification"
                  className="text-slate-400 transition hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
