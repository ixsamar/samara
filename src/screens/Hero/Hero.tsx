import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  FileText,
  Linkedin,
  Mail,
  MapPin,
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
      className="pt-5 sm:pt-7 lg:pt-10 pb-6 sm:pb-8"
    >
      {/* Wide Asymmetric Layout: Concise Left + Centered White-Border Portrait Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 xl:col-span-8 min-w-0"
        >
          {/* Editorial Italic Greeting (Arpit Bhayani exact scale & calm monochrome) */}
          <h1
            data-perch
            className="font-[family-name:var(--font-serif-brand)] italic font-medium text-[1.5rem] sm:text-[clamp(1.9rem,3vw,2.5rem)] leading-[1.2] sm:leading-[1.18] tracking-[-0.01em] text-[var(--ink)] inline-block"
          >
            Hey, I am {PROFILE.name}
          </h1>

          {/* Signature Italic Accent Tagline — exact Arpit Bhayani coral tone */}
          <p className="mt-1.5 sm:mt-2.5 block w-fit font-[family-name:var(--font-serif-brand)] italic font-medium text-[0.85rem] sm:text-[clamp(1rem,1.6vw,1.28rem)] leading-[1.4] text-[#d14358] dark:text-[#e06c75]">
            Senior Software Developer —{' '}
            <span data-bird-mother-home>React Native &amp; Gen AI</span>
          </p>

          {/* Status metadata row */}
          <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1.5 sm:gap-y-2 text-[0.76rem] sm:text-[0.88rem] text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-2 sm:px-2.5 py-0.5 text-[0.68rem] sm:text-[0.72rem] font-medium text-[var(--ink-secondary)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
              Open to Senior Roles
            </span>
          </div>

          {/* Eye-Tracking Headline Line — calm weight matching Lora + Source Sans 3 */}
          <p className="mt-4 sm:mt-6 text-[0.98rem] sm:text-[clamp(1.1rem,2vw,1.5rem)] font-semibold leading-[1.42] sm:leading-[1.38] tracking-[-0.015em] text-[var(--ink-muted)]">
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

          {/* Editorial Unified Action Buttons (matches footer & Experience dotted style) */}
          <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-1.5 sm:gap-2.5">
            <a
              href="https://www.linkedin.com/in/samarareddy437/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-[9px] bg-[var(--ink)] text-[var(--bg)] px-2.5 sm:px-4.5 py-1.5 sm:py-2 text-[0.74rem] sm:text-[0.86rem] font-semibold min-h-[36px] sm:min-h-[40px] shadow-xs hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-[9px] border border-black/12 dark:border-white/15 bg-[var(--surface)] text-[var(--ink)] px-2.5 sm:px-4.5 py-1.5 sm:py-2 text-[0.74rem] sm:text-[0.86rem] font-medium min-h-[36px] sm:min-h-[40px] shadow-2xs hover:border-black/28 dark:hover:border-white/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <Mail className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[var(--ink-secondary)]" />
              <span>Contact me</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-[9px] border border-dotted border-zinc-400/80 dark:border-zinc-500/80 bg-transparent text-[var(--ink-secondary)] px-2.5 sm:px-4 py-1.5 sm:py-2 text-[0.74rem] sm:text-[0.86rem] font-medium min-h-[36px] sm:min-h-[40px] hover:text-[var(--ink)] hover:border-[var(--ink)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>View Resume</span>
            </button>
          </div>
        </motion.div>

        {/* Right Centered Die-Cut White-Border Portrait with Subtle Editorial Halo & Floating Chips */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 xl:col-span-4 flex justify-center items-center py-4 lg:py-0"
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
