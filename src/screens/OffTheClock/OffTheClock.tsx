import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, BookOpen, FlaskConical, Laptop, Sparkles, X } from 'lucide-react';
import { OFF_THE_CLOCK_FOLDERS, type OffTheClockFolder } from '../../data/offTheClock';

function FolderIcon({ type }: { type: OffTheClockFolder['icon'] }) {
  const cls = 'w-4 h-4 sm:w-7 sm:h-7 text-zinc-400 dark:text-zinc-500 stroke-[1.4]';
  if (type === 'laptop') return <Laptop className={cls} />;
  if (type === 'book') return <BookOpen className={cls} />;
  if (type === 'flask') return <FlaskConical className={cls} />;
  if (type === 'award') return <Award className={cls} />;
  return <Sparkles className={cls} />;
}

export function OffTheClock() {
  const [activeFolder, setActiveFolder] = useState<OffTheClockFolder | null>(null);

  return (
    <section id="off-the-clock" className="hidden sm:block py-2.5 sm:py-8">
      <div className="mb-3.5 sm:mb-12">
        <h2
          data-perch
          className="arpit-section-title inline-block text-[var(--ink)]"
        >
          Off the clock
        </h2>
        <p className="hidden sm:block mt-1.5 arpit-body text-[var(--ink-secondary)] max-w-2xl">
          Setup, engineering reads, weekend experiments, AI explorations, and certificates.
        </p>
      </div>

      {/* 5 Frosted Glass macOS-style Folders — evenly spaced full-width with dramatic hover fan-out */}
      <div className="grid grid-cols-3 justify-items-center gap-x-2.5 gap-y-5 sm:gap-8 lg:flex lg:items-start lg:justify-between lg:gap-4">
        {OFF_THE_CLOCK_FOLDERS.map((folder) => (
          <motion.button
            key={folder.id}
            type="button"
            onClick={() => setActiveFolder(folder)}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            className="group flex flex-col items-center text-center focus:outline-none cursor-pointer w-full lg:w-[170px] xl:w-[180px]"
          >
            <div className="relative w-full aspect-[4/3.15] max-w-[92px] sm:max-w-[180px] overflow-visible">
              {/* Folder Back Plate + Top-Left Tab */}
              <div className="absolute inset-x-0 bottom-0 top-[10%] rounded-[10px] sm:rounded-2xl bg-zinc-200 dark:bg-zinc-800 border border-black/5 dark:border-white/10 shadow-sm" />
              <div className="absolute left-0 top-[1%] w-[38%] h-[16%] rounded-t-[6px] sm:rounded-t-xl bg-zinc-200 dark:bg-zinc-800 border-t border-l border-r border-black/5 dark:border-white/10" />

              {/* Peeking Mini Cards — fan out wide & lift tall on hover (pure Tailwind transforms so hover always overrides!) */}
              <div className="absolute inset-x-1.5 sm:inset-x-2 top-[6%] h-[68%] pointer-events-none overflow-visible">
                {folder.previews.map((card, i) => {
                  const posClass =
                    i === 0
                      ? 'z-0 -translate-x-[64%] translate-y-0 -rotate-[8deg] group-hover:-translate-x-[86%] group-hover:-translate-y-5 group-hover:-rotate-[18deg]'
                      : i === 2
                      ? 'z-0 -translate-x-[36%] translate-y-0 rotate-[8deg] group-hover:-translate-x-[14%] group-hover:-translate-y-5 group-hover:rotate-[18deg]'
                      : 'z-10 -translate-x-1/2 translate-y-0 rotate-0 group-hover:-translate-y-11 group-hover:scale-[1.06]';
                  return (
                    <div
                      key={card.label}
                      style={{
                        background: card.gradient,
                        color: card.accent,
                      }}
                      className={`absolute left-1/2 bottom-0 w-[64%] h-[96%] rounded-[6px] sm:rounded-xl shadow-md group-hover:shadow-xl border border-white/50 flex items-start justify-center pt-0.5 sm:pt-2 font-mono text-[6.5px] sm:text-[10px] font-bold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${posClass}`}
                    >
                      {card.label}
                    </div>
                  );
                })}
              </div>

              {/* Frosted Glass Front Flap */}
              <div className="folder-glass backdrop-blur-md absolute z-20 inset-x-0 bottom-0 top-[21%] rounded-[10px] sm:rounded-2xl border border-white/75 dark:border-white/15 shadow-[0_10px_24px_rgba(0,0,0,0.06)] flex items-center justify-center transition-transform duration-300 origin-bottom group-hover:[transform:perspective(600px)_rotateX(-8deg)]">
                <FolderIcon type={folder.icon} />
              </div>
            </div>

            <span className="mt-1.5 sm:mt-3.5 text-[10.5px] leading-tight sm:text-[15px] font-medium text-[var(--ink-secondary)] group-hover:text-[var(--ink)] transition-colors">
              {folder.title}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Folder Content Modal */}
      <AnimatePresence>
        {activeFolder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveFolder(null)}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-xl rounded-t-3xl sm:rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl overflow-hidden max-h-[85dvh] overflow-y-auto"
              style={{ paddingBottom: 'var(--safe-bottom)' }}
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--border)]">
                <div>
                  <h3 className="text-xl font-bold text-[var(--ink)]">{activeFolder.title}</h3>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">{activeFolder.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveFolder(null)}
                  aria-label="Close folder"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-muted)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                {activeFolder.items.map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4"
                  >
                    <div
                      className="h-20 sm:h-auto sm:w-24 shrink-0 rounded-xl flex items-end p-2 text-[10px] font-mono font-bold text-white/95 uppercase tracking-wider shadow-inner"
                      style={{ background: item.gradient }}
                    >
                      {item.meta}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-[var(--ink)] text-sm sm:text-base">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {item.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
