import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_PROFILE } from '../data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#04050B]/90 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-serif text-xl text-white">
            {PORTFOLIO_PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            AIML Undergraduate · Computer Vision · Full-Stack Developer
          </p>
          {(PORTFOLIO_PROFILE.socials.github.url ||
            PORTFOLIO_PROFILE.socials.linkedin.url) && (
            <div className="mt-2 flex flex-wrap justify-center gap-4 sm:justify-start">
              {PORTFOLIO_PROFILE.socials.github.url && (
                <a
                  href={PORTFOLIO_PROFILE.socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-emerald-300 transition hover:text-white"
                >
                  GitHub
                </a>
              )}
              {PORTFOLIO_PROFILE.socials.linkedin.url && (
                <a
                  href={PORTFOLIO_PROFILE.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-emerald-300 transition hover:text-white"
                >
                  LinkedIn
                </a>
              )}
            </div>
          )}
          {(PORTFOLIO_PROFILE.socials.github.url ||
            PORTFOLIO_PROFILE.socials.linkedin.url) && (
            <div className="mt-2 flex flex-wrap justify-center gap-4 sm:justify-start">
              {PORTFOLIO_PROFILE.socials.github.url && (
                <a
                  href={PORTFOLIO_PROFILE.socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-emerald-300 transition hover:text-white"
                >
                  GitHub
                </a>
              )}
              {PORTFOLIO_PROFILE.socials.linkedin.url && (
                <a
                  href={PORTFOLIO_PROFILE.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-emerald-300 transition hover:text-white"
                >
                  LinkedIn
                </a>
              )}
            </div>
          )}
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs text-slate-400 transition hover:text-emerald-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-slate-300 transition hover:border-emerald-400/40 hover:text-white"
        >
          <span>Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
