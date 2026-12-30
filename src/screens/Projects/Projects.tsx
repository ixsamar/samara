import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Images } from 'lucide-react';
import { PROJECTS, type ProjectFilter, type ProjectItem } from '../../data/projects';

const FILTERS: ProjectFilter[] = ['Apps', 'Websites', 'All'];

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectFilter>('Apps');

  const visible =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.types.includes(filter));

  const getCount = (f: ProjectFilter) =>
    f === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.types.includes(f)).length;

  return (
    <section id="work" className="py-2.5 sm:py-8">
      <div className="flex flex-row items-center justify-between gap-2 sm:items-end sm:gap-4 mb-2.5 sm:mb-5">
        <div className="min-w-0">
          <h2 data-perch className="arpit-section-title inline-block whitespace-nowrap text-[var(--ink)]">
            Projects
          </h2>
          <p className="hidden sm:block mt-1.5 arpit-body text-[var(--ink-secondary)] max-w-xl">
            Production government and retail banking apps delivered across iOS, Android, and web.
          </p>
        </div>

        <div className="inline-flex items-center gap-0.5 sm:gap-1 rounded-[9px] sm:rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5 sm:p-1 shrink-0 sm:self-auto">
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`relative px-2 sm:px-3.5 py-1 sm:py-1.5 text-[0.63rem] sm:text-[0.82rem] font-medium rounded-[7px] sm:rounded-full transition-colors cursor-pointer min-h-[26px] sm:min-h-[34px] whitespace-nowrap ${
                  active ? 'text-[var(--bg)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="absolute inset-0 rounded-[7px] sm:rounded-full bg-[var(--ink)]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1 sm:gap-1.5">
                  {item}
                  <span
                    className={`font-mono text-[0.55rem] sm:text-[0.68rem] ${
                      active ? 'opacity-80' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {getCount(item)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards with crisp cover images + multi-screen badge */}
      <motion.div layout className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5">
        <AnimatePresence mode="popLayout">
          {visible.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              onClick={() => onSelectProject(project)}
              className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-sm hover:border-[var(--ink-muted)] hover:shadow-md transition-all cursor-pointer"
            >
              {/* Cover Image with subtle screen-count badge */}
              <div
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)]"
                style={{
                  background: `linear-gradient(135deg, ${project.accentFrom}, ${project.accentTo})`,
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <span className="inline-flex items-center gap-1 absolute bottom-1.5 right-1.5 sm:bottom-2.5 sm:right-2.5 rounded-full bg-black/65 backdrop-blur-sm px-1.5 sm:px-2.5 py-0.5 sm:py-1 text-[0.58rem] sm:text-[0.65rem] font-mono text-white">
                  <Images className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  {project.posters.length} screens
                </span>
              </div>

              <div className="p-3 sm:p-5 flex-1 flex flex-col">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-2 mb-1.5 sm:mb-2">
                  <h3 className="text-[0.86rem] sm:text-[1.08rem] font-semibold tracking-tight text-[var(--ink)] leading-snug min-w-0">
                    {project.shortTitle}
                  </h3>
                  <span className="shrink-0 font-mono text-[0.62rem] sm:text-[0.7rem] font-semibold text-sky-600 dark:text-sky-400">
                    {project.period.split('–')[1]?.trim() || project.period}
                  </span>
                </div>

                <p className="text-[0.74rem] sm:text-[0.89rem] leading-[1.45] sm:leading-[1.58] text-[var(--ink-secondary)] line-clamp-3 sm:line-clamp-none flex-1">
                  {project.summary}
                </p>

                <div className="mt-2.5 sm:mt-4 pt-2 sm:pt-3 border-t border-dashed border-[var(--border)] flex items-center justify-between text-[0.74rem] sm:text-[0.85rem] font-medium text-[var(--ink-secondary)] group-hover:text-[var(--ink)] transition-colors">
                  <span>More info</span>
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
