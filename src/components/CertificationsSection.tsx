import { motion } from 'framer-motion';
import { Award, BadgeCheck } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative z-10 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Certifications"
          title="Verified"
          accentWord="Credentials."
          subtitle="Continuous learning across Agentforce AI, Generative AI, core algorithms, Java, and human-centered design."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS_DATA.map((cert, idx) => (
            <motion.div
              key={`${cert.title}-${cert.issuer}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.07 }}
              className={`glass-panel glass-panel-hover group flex flex-col justify-between rounded-3xl p-6 ${
                idx === 0 ? 'sm:col-span-2 lg:col-span-1 border-emerald-400/25' : ''
              }`}
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-gradient-to-br from-emerald-500/20 to-green-500/15 text-emerald-200 transition-transform duration-300 group-hover:scale-110">
                    {idx === 0 ? (
                      <Award className="h-5 w-5 text-green-200" />
                    ) : (
                      <BadgeCheck className="h-5 w-5" />
                    )}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300">
                    {cert.year}
                  </span>
                </div>

                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-300/90">
                  {cert.domain}
                </p>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-white">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
                <span>Issued by</span>
                <span className="font-medium text-slate-200">{cert.issuer}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
