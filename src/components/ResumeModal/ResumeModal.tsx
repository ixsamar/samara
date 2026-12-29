import { AnimatePresence, motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Mail, MapPin, Phone, Printer, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, SKILL_GROUPS } from '../../data/experience';
import { PROJECTS } from '../../data/projects';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88dvh] overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
              <div>
                <h2 className="text-lg font-bold text-[var(--ink)]">{PROFILE.name} — Resume</h2>
                <p className="text-xs text-[var(--ink-muted)]">{PROFILE.role}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-muted)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-8 space-y-7 text-sm text-[var(--ink-secondary)]">
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" /> {PROFILE.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" /> {PROFILE.phone}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> {PROFILE.location}
                </span>
              </div>

              <section>
                <h3 className="text-xs font-mono uppercase tracking-widest text-[var(--ink-muted)] mb-2">
                  Summary
                </h3>
                <p className="leading-relaxed text-[var(--ink)]">{PROFILE.summary}</p>
              </section>

              <section>
                <h3 className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[var(--ink-muted)] mb-3">
                  <Briefcase className="w-3.5 h-3.5" /> Experience
                </h3>
                <div className="space-y-4">
                  {EXPERIENCE.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-[var(--ink)]">
                          {exp.role} · {exp.company}
                        </p>
                        <span className="font-mono text-xs text-[var(--ink-muted)]">{exp.period}</span>
                      </div>
                      <ul className="mt-1.5 list-disc pl-5 space-y-1">
                        {exp.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-xs font-mono uppercase tracking-widest text-[var(--ink-muted)] mb-3">
                  Key Projects
                </h3>
                <div className="space-y-3">
                  {PROJECTS.map((p) => (
                    <div key={p.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-[var(--ink)]">{p.title}</p>
                        <span className="font-mono text-xs text-[var(--ink-muted)]">{p.period}</span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed">{p.summary}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-xs font-mono uppercase tracking-widest text-[var(--ink-muted)] mb-3">
                  Technical Skills
                </h3>
                <div className="space-y-2">
                  {SKILL_GROUPS.map((g) => (
                    <p key={g.title} className="leading-relaxed">
                      <span className="font-semibold text-[var(--ink)]">{g.title}:</span>{' '}
                      {g.items.join(', ')}
                    </p>
                  ))}
                </div>
              </section>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <section>
                  <h3 className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[var(--ink-muted)] mb-2">
                    <GraduationCap className="w-3.5 h-3.5" /> Education
                  </h3>
                  <div className="space-y-2.5">
                    {EDUCATION.map((ed) => (
                      <div key={ed.degree}>
                        <p className="font-semibold text-[var(--ink)]">{ed.degree}</p>
                        <p className="text-xs">{ed.institution}</p>
                        <p className="text-xs text-[var(--ink-muted)]">
                          {ed.period} · {ed.score}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
                <section>
                  <h3 className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[var(--ink-muted)] mb-2">
                    <Award className="w-3.5 h-3.5" /> Certifications
                  </h3>
                  <div className="space-y-2">
                    {CERTIFICATIONS.map((c) => (
                      <div key={c.title}>
                        <p className="font-semibold text-[var(--ink)]">{c.title}</p>
                        <p className="text-xs text-[var(--ink-muted)]">
                          {c.issuer} · {c.date}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
