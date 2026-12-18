import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  accentWord,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 ${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-3 font-mono text-xs tracking-[0.22em] uppercase text-emerald-300/80 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="inline-flex h-6 items-center rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 text-[11px] text-emerald-200">
          {index}
        </span>
        <span className="h-px w-6 bg-gradient-to-r from-emerald-400/60 to-transparent" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-serif text-4xl leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
        {title}{' '}
        {accentWord && (
          <span className="bg-gradient-to-r from-emerald-300 via-lime-200 to-green-300 bg-clip-text italic text-transparent">
            {accentWord}
          </span>
        )}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
