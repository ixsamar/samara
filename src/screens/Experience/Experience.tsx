import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  Keyboard,
  Landmark,
  MapPin,
  Trophy,
} from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '../../data/experience';

const TOP_SKILLS: Array<{ label: string; border: string }> = [
  { label: 'React Native', border: 'rgba(6, 182, 212, 0.55)' },      // cyan
  { label: 'React.js', border: 'rgba(56, 189, 248, 0.58)' },         // sky
  { label: 'TypeScript', border: 'rgba(37, 99, 235, 0.52)' },        // blue
  { label: 'JavaScript', border: 'rgba(234, 179, 8, 0.6)' },         // amber
  { label: 'Python Gen AI', border: 'rgba(16, 185, 129, 0.52)' },    // emerald
  { label: 'Expo', border: 'rgba(100, 116, 139, 0.5)' },             // slate
  { label: 'React Native CLI', border: 'rgba(99, 102, 241, 0.52)' }, // indigo
  { label: 'Redux Toolkit', border: 'rgba(139, 92, 246, 0.52)' },    // violet
  { label: 'GraphQL', border: 'rgba(236, 72, 153, 0.5)' },           // pink
  { label: 'REST APIs', border: 'rgba(20, 184, 166, 0.52)' },        // teal
  { label: 'Firebase', border: 'rgba(249, 115, 22, 0.55)' },         // orange
  { label: 'UAE PASS', border: 'rgba(34, 197, 94, 0.52)' },          // green
  { label: 'Git', border: 'rgba(239, 68, 68, 0.5)' },                // red
  { label: 'React Navigation', border: 'rgba(168, 85, 247, 0.52)' }, // purple
];

const OTHER_SKILLS = [
  'CI/CD',
  'Deep Linking',
  'Context API',
  'Swift',
  'Kotlin',
  'React Query',
  'MMKV',
  'SQLite',
  'Crashlytics',
  'Analytics',
  'Razorpay',
  'Google Maps',
  'Google SDKs',
  'Keychain',
  'Biometrics',
  'Image Picker',
  'Document Picker',
  'GitHub',
  'Jenkins',
  'Android Studio',
  'Xcode',
  'JIRA',
  'Jest',
  'Detox',
  'Hermes',
  'Chrome DevTools',
  'Flipper',
  'Offline Sync',
  'Code Reviews',
];

function LogoImg({
  src,
  alt,
  fallback,
  className,
}: {
  src: string;
  alt: string;
  fallback: React.ReactNode;
  className: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function SkillsSpotlight() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const renderPill = (
    label: string,
    globalIdx: number,
    isTop = false
  ) => {
    const isHovered = hoveredIdx === globalIdx;
    const delay = `${-((globalIdx * 0.45) % 6).toFixed(2)}s`;
    return (
      <motion.span
        key={label}
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.28,
          delay: Math.min(globalIdx * 0.015, 0.35),
        }}
        onMouseEnter={() => setHoveredIdx(globalIdx)}
        onMouseLeave={() => setHoveredIdx((cur) => (cur === globalIdx ? null : cur))}
        className={`relative inline-flex items-center overflow-hidden whitespace-nowrap cursor-default border transition-all duration-150 ${
          isTop
            ? 'rounded-[7px] sm:rounded-lg px-2.5 sm:px-3 py-1 sm:py-1.5 font-sans text-[0.68rem] sm:text-[0.8rem] font-semibold tracking-[-0.005em]'
            : 'rounded-[5px] sm:rounded-md px-2 sm:px-2.5 py-[3px] sm:py-1 font-mono text-[0.6rem] sm:text-[0.7rem] font-semibold'
        } ${
          isHovered
            ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)] -translate-y-0.5 shadow-sm'
            : isTop
            ? 'bg-gradient-to-b from-[var(--surface)] to-[var(--surface-muted)] text-[var(--ink)] border-[var(--border)] shadow-[0_2px_6px_rgba(0,0,0,0.05)]'
            : 'bg-[var(--surface)] text-[var(--ink-secondary)] border-[var(--border)] shadow-2xs'
        }`}
      >
        <span>{label}</span>
        {isTop && !isHovered && (
          <span
            aria-hidden="true"
            style={{ animationDelay: delay }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] sm:h-[2.5px] skill-flow-bar"
          />
        )}
      </motion.span>
    );
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {TOP_SKILLS.map((skill, idx) => renderPill(skill.label, idx, true))}
      </div>

      <div className="border-t border-dashed border-[var(--border)]" />

      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {OTHER_SKILLS.map((label, idx) => renderPill(label, TOP_SKILLS.length + idx, false))}
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <>
      <section id="experience" className="pt-2.5 sm:pt-8">
      {/* Work Experience Header */}
      <div className="mb-1.5 sm:mb-5">
        <h2 data-perch className="arpit-section-title inline-block text-[var(--ink)]">
          Experience
        </h2>
        <p className="hidden sm:block mt-1.5 arpit-body text-[var(--ink-secondary)] max-w-2xl">
          4+ years of cross-platform mobile &amp; web engineering delivering production apps.
        </p>
      </div>

      {/* Work Experience — Rounded dotted border container with center dotted divider */}
      <div className="relative overflow-hidden sm:rounded-2xl border-0 sm:border sm:border-dotted sm:border-zinc-400/65 dark:sm:border-zinc-500/65 mb-1">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {EXPERIENCE.map((exp, idx) => {
            const accent = idx === 0 ? '#f26b1d' : '#2b6ef2';
            const duration = idx === 0 ? '3.1 yrs' : '1.5 yrs';
            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className={`relative px-0 py-4 sm:p-8 flex flex-col ${
                  idx < EXPERIENCE.length - 1
                    ? 'border-b [border-bottom-style:dotted] border-b-zinc-400/60 dark:border-b-zinc-500/60 lg:border-b-0 lg:border-r lg:[border-right-style:dotted] lg:border-r-zinc-400/60 dark:lg:border-r-zinc-500/60'
                    : ''
                }`}
              >

                {/* Company Logo + Title / Company / Date & Location (Mobile: clean 3-line editorial grid; Desktop unchanged) */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 sm:gap-3 mb-3 sm:mb-5">
                  <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
                    <a
                      href={exp.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      title={`View ${exp.company} on LinkedIn`}
                      className="inline-flex h-11 w-11 sm:h-[52px] sm:w-[52px] shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-white p-1 shadow-xs hover:scale-105 hover:shadow-sm transition-all overflow-hidden mt-0.5 sm:mt-0"
                    >
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        className="h-full w-full object-contain"
                      />
                    </a>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-[0.95rem] sm:text-[1.28rem] font-semibold sm:font-bold tracking-tight leading-snug sm:leading-tight text-[var(--ink)] truncate">
                          {exp.role}
                        </h3>
                        <span
                          className={`sm:hidden shrink-0 font-mono text-[0.6rem] font-semibold px-2 py-0.5 rounded-full bg-[var(--surface-muted)] whitespace-nowrap ${
                            idx === 0
                              ? 'text-orange-600/85 dark:text-orange-400/90'
                              : 'text-blue-600/85 dark:text-blue-400/90'
                          }`}
                        >
                          {duration}
                        </span>
                      </div>
                      <p>
                        <a
                          href={exp.linkedinUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`group inline-flex items-center gap-1 font-[family-name:var(--font-serif-brand)] italic font-medium text-[0.82rem] sm:text-[1.02rem] leading-snug transition-opacity hover:opacity-100 ${
                            idx === 0
                              ? 'text-orange-600/85 dark:text-orange-400/90'
                              : 'text-blue-600/85 dark:text-blue-400/90'
                          }`}
                        >
                          <span className="truncate">{exp.company}</span>
                          <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </a>
                      </p>
                      {/* Mobile-only clean meta line aligned under company name */}
                      <div className="flex sm:hidden flex-wrap items-center gap-x-2 gap-y-0.5 pt-0.5 font-mono text-[0.63rem] text-[var(--ink-muted)]">
                        <span className="inline-flex items-center gap-1 whitespace-nowrap">
                          <Calendar className="w-2.5 h-2.5 shrink-0" />
                          {exp.period}
                        </span>
                        <span aria-hidden="true" className="opacity-45">·</span>
                        <span className="inline-flex items-center gap-1 whitespace-nowrap">
                          <MapPin className="w-2.5 h-2.5 shrink-0" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Desktop/tablet right column — unchanged */}
                  <div className="hidden sm:flex sm:flex-col sm:items-end gap-1.5 shrink-0 self-start">
                    <span
                      className={`font-mono text-[0.68rem] font-semibold bg-[var(--surface-muted)] px-2.5 py-1 rounded-full ${
                        idx === 0
                          ? 'text-orange-600/85 dark:text-orange-400/90'
                          : 'text-blue-600/85 dark:text-blue-400/90'
                      }`}
                    >
                      {exp.period}
                    </span>
                    <p className="inline-flex items-center gap-1 font-mono text-[0.7rem] text-[var(--ink-muted)] pr-1">
                      <MapPin className="w-3 h-3" />
                      <span>{exp.location}</span>
                      <span>·</span>
                      <span>{duration}</span>
                    </p>
                  </div>
                </div>

                {/* Monospace <h3> wrapper with 4 clean task & responsibility points */}
                <div className="font-mono text-[0.71rem] sm:text-[0.79rem] leading-[1.58] sm:leading-[1.68] text-[var(--ink-secondary)] flex-1 flex flex-col">
                  <span className="text-[var(--ink-muted)] text-[0.62rem] sm:text-[0.72rem] select-none">
                    &lt;h3&gt;
                  </span>
                  <ul className="my-1.5 sm:my-2 pl-3 sm:pl-4 border-l border-[var(--ink)]/18 dark:border-white/20 space-y-1.5 sm:space-y-2.5 flex-1">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2 text-[var(--ink)]/90">
                        <span
                          className="mt-[0.6em] sm:mt-[0.55em] h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full shrink-0 opacity-65"
                          style={{ backgroundColor: accent }}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="text-[var(--ink-muted)] text-[0.62rem] sm:text-[0.72rem] select-none">
                    &lt;/h3&gt;
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      </section>

      {/* Education & Certifications Section — Flat, Box-Free, Space-Saving 50/50 Layout */}
      <section id="education" className="pt-2.5 sm:pt-8">
        <div className="mb-2 sm:mb-5">
          <h2 data-perch className="arpit-section-title inline-block text-[var(--ink)]">
            Education &amp; Certifications
          </h2>
          <p className="hidden sm:block mt-1.5 arpit-body text-[var(--ink-secondary)] max-w-2xl">
            Academic foundation in engineering and verified AI &amp; LLM credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8 lg:gap-12 items-start">
          {/* Left Column: Education (50% — zero outer box, zero blue dots, keeps crisp emblems) */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h3 className="text-[1.1rem] font-semibold tracking-tight text-[var(--ink)]">
                Education
              </h3>
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                {EDUCATION.length} Degrees
              </span>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {EDUCATION.map((ed, idx) => {
                const pctMatch = ed.score.match(/(\d+)%/);
                const pct = pctMatch ? pctMatch[1] : '';
                const honor = ed.score.split('·')[0]?.trim() || ed.score;
                return (
                  <div
                    key={ed.degree}
                    className="py-3.5 sm:py-4 first:pt-2 flex flex-row items-center justify-between gap-2 sm:gap-3"
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1">
                      <div className="inline-flex h-[42px] w-[42px] sm:h-[52px] sm:w-[52px] shrink-0 items-center justify-center rounded-full overflow-hidden dark:bg-white/95">
                        <LogoImg
                          src={ed.logo}
                          alt={`${ed.institution} logo`}
                          className={`h-full w-full ${
                            idx === 0 ? 'object-cover scale-[1.03]' : 'object-contain'
                          }`}
                          fallback={
                            <span className="font-bold text-[0.78rem] text-indigo-700">
                              {ed.shortLabel}
                            </span>
                          }
                        />
                      </div>

                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[0.92rem] sm:text-[0.98rem] font-semibold text-[var(--ink)] leading-snug truncate">
                            {ed.degree}
                          </p>
                          <span className="sm:hidden inline-flex items-center gap-1 font-mono text-[0.6rem] text-[var(--ink-muted)] whitespace-nowrap shrink-0">
                            <Calendar className="w-2.5 h-2.5 shrink-0" />
                            {ed.period}
                          </span>
                        </div>
                        <p className="flex items-center gap-1.5 text-[0.78rem] sm:text-[0.83rem] text-[var(--ink-secondary)]">
                          <Landmark className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 text-[var(--ink-muted)]" />
                          <span className="truncate">{ed.institution}</span>
                        </p>
                        <div className="flex items-center justify-between gap-2">
                          <p className="flex items-center gap-1.5 text-[0.74rem] sm:text-[0.79rem] text-[var(--ink-muted)] min-w-0">
                            <Trophy className="w-3 h-3 shrink-0 text-indigo-500" />
                            <span className="truncate">{honor}</span>
                          </p>
                          <span className="sm:hidden font-mono text-[0.72rem] font-bold tabular-nums text-indigo-600 dark:text-indigo-400 shrink-0">
                            {pct}%
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Clean box-free date & percentage (desktop/tablet unchanged) */}
                    <div className="hidden sm:flex sm:flex-col items-center sm:items-end gap-2 sm:gap-1 shrink-0">
                      <span className="inline-flex items-center gap-1 font-mono text-[0.68rem] text-[var(--ink-muted)] whitespace-nowrap">
                        <Calendar className="w-3 h-3" />
                        {ed.period}
                      </span>
                      <span className="font-mono text-[0.78rem] font-bold tabular-nums text-indigo-600 dark:text-indigo-400">
                        {pct}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Certifications (50% — zero nested boxes, hairline separated) */}
          <div className="flex flex-col lg:pl-8 lg:border-l border-[var(--border)]">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h3 className="text-[1.1rem] font-semibold tracking-tight text-[var(--ink)]">
                Certifications
              </h3>
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                {CERTIFICATIONS.length} Verified
              </span>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {CERTIFICATIONS.map((cert) => {
                const isCisco = cert.issuer.toLowerCase().includes('cisco');
                const isTyping = cert.issuer.toLowerCase().includes('typing');
                return (
                  <div key={cert.title} className="py-4 first:pt-2 space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        {cert.logo ? (
                          <span
                            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl overflow-hidden ${
                              isCisco ? 'bg-[#0b2545]' : 'bg-white border border-[var(--border)]/70 p-0.5'
                            }`}
                          >
                            <LogoImg
                              src={cert.logo}
                              alt={`${cert.issuer} logo`}
                              className={
                                isCisco
                                  ? 'h-full w-full object-cover scale-[1.06]'
                                  : 'h-full w-full object-cover rounded-[10px]'
                              }
                              fallback={
                                <span className="font-bold text-[1.15rem] text-white">
                                  {isCisco ? 'C' : cert.issuer.charAt(0)}
                                </span>
                              }
                            />
                          </span>
                        ) : isTyping ? (
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300">
                            <Keyboard className="w-5 h-5" />
                          </span>
                        ) : (
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-white dark:bg-zinc-900">
                            <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                              <path
                                fill="#4285F4"
                                d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                              />
                              <path
                                fill="#34A853"
                                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                              />
                              <path
                                fill="#FBBC05"
                                d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                              />
                              <path
                                fill="#EA4335"
                                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                              />
                            </svg>
                          </span>
                        )}

                        <div className="min-w-0">
                          <p className="text-[0.98rem] font-semibold text-[var(--ink)] leading-snug truncate">
                            {cert.title}
                          </p>
                          <p className="flex items-center gap-1.5 text-[0.82rem] text-[var(--ink-secondary)]">
                            <Landmark className="w-3 h-3 shrink-0 text-[var(--ink-muted)]" />
                            <span>{cert.issuer}</span>
                          </p>
                        </div>
                      </div>

                      {/* Clean box-free date & status */}
                      <div className="text-right shrink-0">
                        <p className="font-mono text-[0.68rem] font-semibold text-[var(--ink)] whitespace-nowrap leading-tight">
                          {cert.date}
                        </p>
                        <p className="text-[0.66rem] font-medium text-emerald-600 dark:text-emerald-400 leading-tight mt-0.5">
                          Verified
                        </p>
                      </div>
                    </div>

                    <p className="text-[0.81rem] leading-[1.5] text-[var(--ink-secondary)] pl-[54px]">
                      {cert.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills Section — Single Unified Pill Showcase (moved from Experience) */}
      <section id="skills" className="pt-2.5 sm:pt-8 pb-2.5 sm:pb-8">
        <div className="mb-2 sm:mb-5">
          <h2 data-perch className="arpit-section-title inline-block text-[var(--ink)]">
            Technical Skills
          </h2>
          <p className="hidden sm:block mt-1.5 arpit-body text-[var(--ink-secondary)] max-w-2xl">
            Core languages, frameworks, APIs, integrations, and release tools I ship with.
          </p>
        </div>

        <SkillsSpotlight />
      </section>
    </>
  );
}
