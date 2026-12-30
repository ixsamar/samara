import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  FileText,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { EyeTracker } from '../../components/EyeTracker';
import { PROFILE } from '../../data/profile';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="pt-2.5 sm:pt-7 lg:pt-10 pb-2 sm:pb-8"
    >
      {/* Wide Asymmetric Layout: Concise Left + Centered White-Border Portrait Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 xl:col-span-8 min-w-0"
        >
          {/* Mobile-only fresh editorial header: text-left / tall portrait-right */}
          <div className="flex sm:hidden items-center justify-between gap-3.5 pb-3 border-b border-dashed border-[var(--border)]">
            <div className="min-w-0 flex-1 space-y-1">
              <h1 className="font-[family-name:var(--font-serif-brand)] italic font-medium text-[1.48rem] leading-[1.12] tracking-[-0.015em] text-[var(--ink)]">
                Hey, I am {PROFILE.name}
              </h1>
              <p className="font-[family-name:var(--font-serif-brand)] italic font-medium text-[0.86rem] leading-[1.28] text-sky-600 dark:text-sky-400">
                Senior Software Developer
              </p>
              <div className="inline-flex items-center gap-1.5 font-mono text-[0.61rem] uppercase tracking-[0.06em] text-emerald-600 dark:text-emerald-400 pt-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Open to Senior Roles
              </div>
              <div className="flex flex-wrap items-center gap-x-1.5 pt-0.5 font-mono text-[0.64rem] text-[var(--ink-muted)]">
                <span>React Native &amp; Gen AI</span>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="inline-flex items-center gap-0.5">
                  <MapPin className="w-2.5 h-2.5 shrink-0" />
                  {PROFILE.location.replace(/,\s*India$/i, '')}
                </span>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="text-[var(--ink-secondary)]">4+ yrs</span>
              </div>
            </div>

            <div className="relative shrink-0">
              <div className="h-[90px] w-[74px] rounded-[14px] overflow-hidden border border-black/10 dark:border-white/15 bg-zinc-200 dark:bg-zinc-800 shadow-[0_6px_18px_rgba(0,0,0,0.22)]">
                <img
                  src="./samara.jpg"
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[14px] ring-1 ring-inset ring-black/10 dark:bg-gradient-to-t dark:from-black/15 dark:via-transparent dark:to-transparent"
                />
              </div>
            </div>
          </div>

          {/* Desktop/Tablet Editorial Italic Greeting — unchanged */}
          <h1
            data-perch
            className="hidden sm:inline-block font-[family-name:var(--font-serif-brand)] italic font-medium text-[clamp(1.9rem,3vw,2.5rem)] leading-[1.18] tracking-[-0.01em] text-[var(--ink)]"
          >
            Hey, I am {PROFILE.name}
          </h1>

          {/* Desktop/Tablet Signature Italic Accent Tagline — unchanged */}
          <p className="hidden sm:block mt-2.5 w-fit font-[family-name:var(--font-serif-brand)] italic font-medium text-[clamp(1rem,1.6vw,1.28rem)] leading-[1.4] text-sky-600 dark:text-sky-400">
            Senior Software Developer —{' '}
            <span data-bird-mother-home>React Native &amp; Gen AI</span>
          </p>

          {/* Status metadata row (Desktop/Tablet only — integrated into mobile header above) */}
          <div className="hidden sm:flex mt-4 flex-wrap items-center justify-start gap-x-3 gap-y-2 text-[0.88rem] text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-2.5 py-0.5 text-[0.72rem] font-medium text-[var(--ink-secondary)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
              Open to Senior Roles
            </span>
          </div>

          {/* Eye-Tracking Headline Line — calm weight matching Lora + Source Sans 3 */}
          <p className="mt-3.5 sm:mt-6 text-[0.94rem] sm:text-[clamp(1.1rem,2vw,1.5rem)] font-semibold leading-[1.45] sm:leading-[1.38] tracking-[-0.015em] text-[var(--ink-muted)]">
            Turning complex mobile &amp; AI ideas into clean{' '}
            <span className="inline-block whitespace-nowrap">
              <EyeTracker />
              <span data-bird-baby-home className="inline-block text-[var(--ink)]">
                products.
              </span>
            </span>
          </p>

          {/* Single tight, resume-backed summary — highlights Dubai Government platforms */}
          <p className="mt-3.5 sm:mt-5 max-w-[68ch] font-[family-name:var(--font-sans)] font-normal tracking-[0.002em] text-[0.83rem] leading-[1.6] sm:text-[clamp(0.95rem,1.05vw,1.02rem)] sm:leading-[1.7] text-[var(--ink-secondary)]">
            Senior Software Developer with 4+ years of experience turning enterprise requirements into
            fast React Native &amp; React.js apps for{' '}
            <span className="font-semibold text-[var(--ink)]">Dubai Government projects</span>{' '}
            including{' '}
            <button
              type="button"
              onClick={() => scrollTo('work')}
              className="arpit-link cursor-pointer"
            >
              MOEI
            </button>
            ,{' '}
            <button
              type="button"
              onClick={() => scrollTo('work')}
              className="arpit-link cursor-pointer"
            >
              DoE
            </button>
            , and{' '}
            <button
              type="button"
              onClick={() => scrollTo('work')}
              className="arpit-link cursor-pointer"
            >
              FuelPrice
            </button>
            . Experienced in secure authentication, offline sync, Gen AI, CI/CD deployments, and
            team leadership.
          </p>

          {/* Mobile-only compact single-row 4-action bar: LinkedIn · Gmail · Resume · WhatsApp */}
          <div className="mt-4 grid sm:hidden grid-cols-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] divide-x divide-[var(--border)] overflow-hidden shadow-2xs">
            <a
              href="https://www.linkedin.com/in/samarareddy437/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1 py-2 px-1 text-[0.65rem] font-medium text-[var(--ink-secondary)] active:bg-[var(--surface-muted)] transition-colors whitespace-nowrap"
            >
              <Linkedin className="w-3 h-3 shrink-0 text-[#0a66c2] dark:text-[#60a5fa] stroke-[1.9]" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center justify-center gap-1 py-2 px-1 text-[0.65rem] font-medium text-[var(--ink-secondary)] active:bg-[var(--surface-muted)] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3 h-3 shrink-0 text-rose-500 dark:text-rose-400 stroke-[1.9]" />
              <span>Gmail</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="flex items-center justify-center gap-1 py-2 px-1 text-[0.65rem] font-medium text-[var(--ink-secondary)] active:bg-[var(--surface-muted)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3 h-3 shrink-0 text-amber-600 dark:text-amber-400 stroke-[1.9]" />
              <span>Resume</span>
            </button>

            <a
              href={`https://wa.me/${PROFILE.phone.replace(/\D/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1 py-2 px-1 text-[0.65rem] font-medium text-[var(--ink-secondary)] active:bg-[var(--surface-muted)] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3 h-3 shrink-0 text-emerald-600 dark:text-emerald-400 stroke-[1.9]" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Desktop/Tablet Editorial Unified Action Buttons */}
          <div className="hidden sm:flex mt-7 flex-wrap items-center gap-2.5">
            <a
              href="https://www.linkedin.com/in/samarareddy437/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-[9px] bg-[var(--ink)] text-[var(--bg)] px-4.5 py-2 text-[0.86rem] font-semibold min-h-[40px] shadow-xs hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-[9px] border border-black/12 dark:border-white/15 bg-[var(--surface)] text-[var(--ink)] px-4 py-2 text-[0.86rem] font-medium min-h-[40px] shadow-2xs hover:border-black/28 dark:hover:border-white/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" />
              <span>Gmail</span>
            </a>

            <a
              href={`https://wa.me/${PROFILE.phone.replace(/\D/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[9px] border border-black/12 dark:border-white/15 bg-[var(--surface)] text-[var(--ink)] px-4 py-2 text-[0.86rem] font-medium min-h-[40px] shadow-2xs hover:border-black/28 dark:hover:border-white/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center justify-center gap-2 rounded-[9px] border border-black/12 dark:border-white/15 bg-[var(--surface)] text-[var(--ink)] px-4 py-2 text-[0.86rem] font-medium min-h-[40px] shadow-2xs hover:border-black/28 dark:hover:border-white/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Contact me</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center justify-center gap-2 rounded-[9px] border border-dotted border-zinc-400/80 dark:border-zinc-500/80 bg-transparent text-[var(--ink-secondary)] px-4 py-2 text-[0.86rem] font-medium min-h-[40px] hover:text-[var(--ink)] hover:border-[var(--ink)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View Resume</span>
            </button>
          </div>
        </motion.div>

        {/* Right Centered Die-Cut White-Border Portrait (desktop/tablet only; mobile uses compact top avatar) */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="hidden sm:flex lg:col-span-5 xl:col-span-4 justify-center items-center py-4 lg:py-0"
        >
          <div
            data-no-bird
            className="group relative w-full max-w-[280px] sm:max-w-[310px] lg:max-w-[330px] flex items-center justify-center select-none"
          >
            {/* Soft neutral ambient halo glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-zinc-300/45 via-zinc-200/20 to-transparent dark:from-zinc-700/35 dark:via-zinc-800/20 blur-2xl"
            />

            {/* Slowly rotating dotted outer ring echoing the Experience dotted style */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -inset-3 rounded-full border border-dotted border-zinc-400/55 dark:border-zinc-500/55"
            />

            {/* Subtle inner dashed arc */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-zinc-300/60 dark:border-zinc-700/60"
            />

            {/* Minimal floating hairline badge — top left */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-1.5 absolute -left-6 top-10 z-20 rounded-full border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md px-3 py-1 text-[0.7rem] font-mono font-medium text-[var(--ink-secondary)] shadow-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/80" />
              4+ yrs exp
            </motion.div>

            {/* Minimal floating hairline badge — bottom right */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
              className="hidden sm:flex items-center gap-1.5 absolute -right-4 bottom-6 z-20 rounded-full border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md px-3 py-1 text-[0.7rem] font-mono font-medium text-[var(--ink-secondary)] shadow-sm"
            >
              RN · React · AI
            </motion.div>

            {/* White-bordered real portrait */}
            <img
              src="./samara-sticker.png"
              alt={`${PROFILE.name} — ${PROFILE.role}`}
              className="relative z-10 w-full h-auto block object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.14)] dark:drop-shadow-[0_16px_38px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-out group-hover:scale-[1.03] group-hover:-translate-y-1"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
