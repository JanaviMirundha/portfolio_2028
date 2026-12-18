import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { MagneticButton } from './ui/MagneticButton';
import { SectionHeading } from './ui/SectionHeading';

interface ContactSectionProps {
  onSocialPlaceholder: (platform: string, note: string) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'sent'; detail: string }
  | { type: 'mailto_opened'; mailtoHref: string; formattedText: string }
  | { type: 'error'; detail: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({ onSocialPlaceholder }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please add a brief subject (at least 3 characters).';
    }
    if (form.message.trim().length < 15) {
      next.message = 'Please share a bit more detail (at least 15 characters).';
    }
    return next;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard blocked; mailto link remains clickable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

    if (endpoint && endpoint.trim().length > 0) {
      setStatus({ type: 'submitting' });
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error(`Submission failed with HTTP ${res.status}`);
        }

        setStatus({
          type: 'sent',
          detail: 'Your message was delivered via the configured contact endpoint.',
        });
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch (err) {
        setStatus({
          type: 'error',
          detail:
            err instanceof Error
              ? `${err.message}. You can email directly at ${PORTFOLIO_PROFILE.email}.`
              : `Unable to reach the contact endpoint. Please email ${PORTFOLIO_PROFILE.email} directly.`,
        });
      }
      return;
    }

    // No external relay endpoint configured: dispatch via genuine mailto: intent
    const cleanSubject = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const bodyText = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`;
    const mailtoHref = `mailto:${PORTFOLIO_PROFILE.email}?subject=${cleanSubject}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoHref;
    setStatus({
      type: 'mailto_opened',
      mailtoHref,
      formattedText: `To: ${PORTFOLIO_PROFILE.email}\nSubject: [Portfolio] ${form.subject.trim()}\n\n${bodyText}`,
    });
  };

  const handleCopyDraft = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <section id="contact" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Contact Panel */}
          <div className="lg:col-span-5">
            <SectionHeading
              index="07"
              eyebrow="Get in Touch"
              title="Have an idea?"
              accentWord="Let's build something meaningful."
              subtitle="Open to AIML collaborations, computer vision research, full-stack engineering internships, and hackathon teams."
            />

            <div className="space-y-4">
              {/* Direct Email Card */}
              <div className="glass-panel rounded-2xl p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300">
                  Direct Email
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="inline-flex items-center gap-2.5 text-sm font-medium text-white transition hover:text-emerald-200 break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-green-300" />
                    <span>{PORTFOLIO_PROFILE.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300 transition hover:border-emerald-400/40 hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-2 gap-4">
                {PORTFOLIO_PROFILE.socials.github.url ? (
                  <a
                    href={PORTFOLIO_PROFILE.socials.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel glass-panel-hover flex items-center gap-3 rounded-2xl p-4 text-sm font-medium text-white"
                  >
                    <Github className="h-4 w-4 text-emerald-300" />
                    <span>GitHub</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onSocialPlaceholder(
                        'GitHub',
                        PORTFOLIO_PROFILE.socials.github.placeholderNote
                      )
                    }
                    className="glass-panel flex items-center justify-between rounded-2xl border-dashed p-4 text-left text-sm text-slate-400 transition hover:border-emerald-400/40 hover:text-emerald-200"
                  >
                    <span className="flex items-center gap-2.5">
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">Pending</span>
                  </button>
                )}

                {PORTFOLIO_PROFILE.socials.linkedin.url ? (
                  <a
                    href={PORTFOLIO_PROFILE.socials.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel glass-panel-hover flex items-center gap-3 rounded-2xl p-4 text-sm font-medium text-white"
                  >
                    <Linkedin className="h-4 w-4 text-emerald-300" />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onSocialPlaceholder(
                        'LinkedIn',
                        PORTFOLIO_PROFILE.socials.linkedin.placeholderNote
                      )
                    }
                    className="glass-panel flex items-center justify-between rounded-2xl border-dashed p-4 text-left text-sm text-slate-400 transition hover:border-emerald-400/40 hover:text-emerald-200"
                  >
                    <span className="flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4" />
                      <span>LinkedIn</span>
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">Pending</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Functional Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel rounded-[2rem] p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Alex Rivera"
                    className="w-full rounded-2xl border border-white/10 bg-[#07110B]/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/20"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-white/10 bg-[#07110B]/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/20"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="Collaboration / Internship / Project Inquiry"
                  className="w-full rounded-2xl border border-white/10 bg-[#07110B]/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/20"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Tell me about your project, idea, or opportunity..."
                  className="w-full resize-none rounded-2xl border border-white/10 bg-[#07110B]/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/20"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-400">
                  {import.meta.env.VITE_CONTACT_ENDPOINT
                    ? 'Submits securely to configured contact endpoint.'
                    : 'Opens your default email client addressed to Janavi.'}
                </p>

                <MagneticButton
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-lime-500 px-7 py-3 text-sm font-semibold text-white shadow-[0_0_28px_-4px_rgba(139,92,246,0.65)] transition hover:shadow-[0_0_38px_0px_rgba(236,72,153,0.5)] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </MagneticButton>
              </div>

              {/* Honest Submission Feedback */}
              {status.type === 'sent' && (
                <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-xs text-emerald-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.detail}</span>
                </div>
              )}

              {status.type === 'mailto_opened' && (
                <div className="space-y-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-xs text-emerald-100">
                  <p className="leading-relaxed">
                    Your email draft has been prepared for{' '}
                    <span className="font-mono text-white">
                      {PORTFOLIO_PROFILE.email}
                    </span>{' '}
                    via your default mail client. If your browser didn&apos;t launch an
                    email app, you can reopen the draft or copy it below.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={status.mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/40 bg-emerald-500/20 px-3.5 py-1.5 font-medium text-white transition hover:bg-emerald-500/30"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyDraft(status.formattedText)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-slate-200 transition hover:bg-white/10"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Copied Message</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Formatted Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {status.type === 'error' && (
                <div className="flex items-start gap-3 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-xs text-rose-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.detail}</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
