import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Images } from 'lucide-react';
import {
  APP_PROJECT_ORDER,
  PROJECTS,
  WEBSITE_PROJECT_ORDER,
  type ProjectFilter,
  type ProjectItem,
} from '../../data/projects';
import { RichPhoneScreen } from '../ProjectDetails/ProjectDetails';

const FILTERS: ProjectFilter[] = ['Apps', 'Websites'];

const STAGE_W = 640;
const STAGE_H = 400;

/**
 * Renders 3 real titanium iPhone mockups rising in a layered studio fan
 * over a theme-aware pastel (light) / deep-glow (dark) backdrop.
 */
function ProjectTrioCover({ project }: { project: ProjectItem }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.45);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const update = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      setScale(Math.min(width / STAGE_W, height / STAGE_H));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const threePosters = project.posters.slice(0, 3);

  return (
    <div
      ref={wrapRef}
      className="relative h-full w-full overflow-hidden flex items-end justify-center select-none pointer-events-none bg-[var(--cover-bg)]"
      aria-hidden="true"
    >
      {/* Theme-aware studio backdrop: soft project pastel in Light, deep charcoal + radial accent in Dark */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          background: `radial-gradient(circle at 50% 18%, #ffffff 0%, ${project.accentFrom} 52%, ${project.accentTo} 100%)`,
        }}
      />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          background: `radial-gradient(ellipse 80% 75% at 50% 28%, ${project.accentTo}32 0%, #17181c 62%, #111214 100%)`,
        }}
      />

      {/* Subtle architectural glow ring behind the center phone */}
      <div
        className="absolute top-[14%] left-1/2 -translate-x-1/2 w-[54%] aspect-square rounded-full opacity-45 dark:opacity-25 blur-2xl"
        style={{ background: project.accentTo }}
      />

      {/* Auto-scaled 3-card floating stage (uses real store screenshots when provided) */}
      <div
        className="relative z-10 shrink-0 flex items-end justify-center"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `scale(${scale})`,
          transformOrigin: 'center bottom',
        }}
      >
        {project.posterImages && project.posterImages.length >= 3 ? (
          <>
            {/* Left Real Store Screenshot */}
            <div
              style={{ backgroundColor: project.posterBg || project.accentFrom }}
              className="absolute left-[34px] bottom-[-28px] w-[198px] h-[352px] rounded-[20px] overflow-hidden border border-black/10 dark:border-white/15 shadow-[0_20px_38px_rgba(15,23,42,0.22)] dark:shadow-[0_22px_42px_rgba(0,0,0,0.58)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-2 group-hover:-translate-y-2 z-10"
            >
              <img
                src={project.posterImages[0]}
                alt={`${project.shortTitle} preview 1`}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* Right Real Store Screenshot */}
            <div
              style={{ backgroundColor: project.posterBg || project.accentFrom }}
              className="absolute right-[34px] bottom-[-28px] w-[198px] h-[352px] rounded-[20px] overflow-hidden border border-black/10 dark:border-white/15 shadow-[0_20px_38px_rgba(15,23,42,0.22)] dark:shadow-[0_22px_42px_rgba(0,0,0,0.58)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-hover:-translate-y-2 z-10"
            >
              <img
                src={project.posterImages[2]}
                alt={`${project.shortTitle} preview 3`}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* Center Hero Real Store Screenshot (Dashboard) */}
            <div
              style={{ backgroundColor: project.posterBg || project.accentFrom }}
              className="relative bottom-[-20px] w-[216px] h-[384px] rounded-[22px] overflow-hidden border border-black/12 dark:border-white/20 shadow-[0_28px_56px_rgba(15,23,42,0.3)] dark:shadow-[0_32px_64px_rgba(0,0,0,0.75)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-3 group-hover:scale-[1.02] z-20"
            >
              <img
                src={project.posterImages[1]}
                alt={`${project.shortTitle} preview 2`}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </>
        ) : (
          <>
            {/* Left Phone — straight & formal, slightly behind center */}
            {threePosters[0] && (
              <div className="absolute left-[38px] bottom-[-40px] w-[196px] h-[386px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-2 group-hover:-translate-y-2 z-10">
                <div className="h-full w-full rounded-[30px] bg-gradient-to-b from-zinc-600 via-zinc-900 to-zinc-800 p-[5.5px] shadow-[0_20px_38px_rgba(15,23,42,0.2)] dark:shadow-[0_22px_42px_rgba(0,0,0,0.58)] ring-1 ring-white/25 flex flex-col">
                  <div className="rounded-[25px] bg-white px-2.5 pt-2.5 pb-1.5 flex flex-col flex-1 min-h-0 overflow-hidden">
                    <div className="flex items-center justify-between text-[7.5px] font-mono text-zinc-500 mb-1.5 shrink-0">
                      <span className="font-semibold text-zinc-700">9:41</span>
                      <span className="w-11 h-2.5 rounded-full bg-zinc-950" />
                      <span>5G</span>
                    </div>
                    <p className="text-[10.5px] font-bold text-zinc-900 text-left shrink-0 tracking-tight truncate">
                      {threePosters[0].screenTitle}
                    </p>
                    <RichPhoneScreen poster={threePosters[0]} />
                  </div>
                </div>
              </div>
            )}

            {/* Right Phone — straight & formal, slightly behind center */}
            {threePosters[2] && (
              <div className="absolute right-[38px] bottom-[-40px] w-[196px] h-[386px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-hover:-translate-y-2 z-10">
                <div className="h-full w-full rounded-[30px] bg-gradient-to-b from-zinc-600 via-zinc-900 to-zinc-800 p-[5.5px] shadow-[0_20px_38px_rgba(15,23,42,0.2)] dark:shadow-[0_22px_42px_rgba(0,0,0,0.58)] ring-1 ring-white/25 flex flex-col">
                  <div className="rounded-[25px] bg-white px-2.5 pt-2.5 pb-1.5 flex flex-col flex-1 min-h-0 overflow-hidden">
                    <div className="flex items-center justify-between text-[7.5px] font-mono text-zinc-500 mb-1.5 shrink-0">
                      <span className="font-semibold text-zinc-700">9:41</span>
                      <span className="w-11 h-2.5 rounded-full bg-zinc-950" />
                      <span>5G</span>
                    </div>
                    <p className="text-[10.5px] font-bold text-zinc-900 text-left shrink-0 tracking-tight truncate">
                      {threePosters[2].screenTitle}
                    </p>
                    <RichPhoneScreen poster={threePosters[2]} />
                  </div>
                </div>
              </div>
            )}

            {/* Center Hero Phone — front & elevated, straight */}
            {threePosters[1] && (
              <div className="relative bottom-[-32px] w-[218px] h-[406px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-3 group-hover:scale-[1.02] z-20">
                <div className="h-full w-full rounded-[34px] bg-gradient-to-b from-zinc-500 via-zinc-900 to-zinc-800 p-[6.5px] shadow-[0_30px_60px_rgba(15,23,42,0.32)] dark:shadow-[0_32px_64px_rgba(0,0,0,0.75)] ring-1 ring-white/35 flex flex-col">
                  <div className="rounded-[27px] bg-white px-2.5 pt-2.5 pb-1.5 flex flex-col flex-1 min-h-0 overflow-hidden">
                    <div className="flex items-center justify-between text-[8px] font-mono text-zinc-500 mb-1.5 shrink-0">
                      <span className="font-semibold text-zinc-800">9:41</span>
                      <span className="w-12 h-3 rounded-full bg-zinc-950 flex items-center justify-end pr-1">
                        <span className="w-1 h-1 rounded-full bg-zinc-700" />
                      </span>
                      <span>5G</span>
                    </div>
                    <p className="text-[11px] font-bold text-zinc-900 text-left shrink-0 tracking-tight truncate">
                      {threePosters[1].screenTitle}
                    </p>
                    <RichPhoneScreen poster={threePosters[1]} />
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Subtle bottom edge grounding shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-black/[0.08] dark:from-black/40 to-transparent z-30"
      />
    </div>
  );
}

interface ProjectsProps {
  onSelectProject: (project: ProjectItem, mode: ProjectFilter) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectFilter>('Apps');
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);
  const desktopScrollRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [activeDot, setActiveDot] = useState(0);
  const [deskCanPrev, setDeskCanPrev] = useState(false);
  const [deskCanNext, setDeskCanNext] = useState(false);
  const [deskActiveDot, setDeskActiveDot] = useState(0);
  const [deskVisibleCols, setDeskVisibleCols] = useState(4);

  const getOrderedProjects = (f: ProjectFilter): ProjectItem[] => {
    const order = f === 'Apps' ? APP_PROJECT_ORDER : WEBSITE_PROJECT_ORDER;
    return order
      .map((id) => PROJECTS.find((p) => p.id === id))
      .filter((p): p is ProjectItem => Boolean(p));
  };

  const visible = getOrderedProjects(filter);
  const totalDots = Math.max(1, Math.ceil(visible.length / 2) - 1);
  const deskTotalCols = visible.length;
  const deskTotalDots = Math.max(1, deskTotalCols - deskVisibleCols + 1);

  const getCount = (f: ProjectFilter) =>
    f === 'Apps' ? APP_PROJECT_ORDER.length : WEBSITE_PROJECT_ORDER.length;

  const syncMobileArrows = () => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
    if (maxScroll > 0 && totalDots > 1) {
      setActiveDot(Math.round((el.scrollLeft / maxScroll) * (totalDots - 1)));
    } else {
      setActiveDot(0);
    }
  };

  const syncDesktopArrows = () => {
    const el = desktopScrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setDeskCanPrev(el.scrollLeft > 4);
    setDeskCanNext(el.scrollLeft < maxScroll - 4);
    const colsNow = window.innerWidth >= 1280 ? 4 : 2;
    const dotsNow = Math.max(1, visible.length - colsNow + 1);
    if (maxScroll > 0 && dotsNow > 1) {
      setDeskActiveDot(Math.round((el.scrollLeft / maxScroll) * (dotsNow - 1)));
    } else {
      setDeskActiveDot(0);
    }
  };

  useEffect(() => {
    const updateCols = () => setDeskVisibleCols(window.innerWidth >= 1280 ? 4 : 2);
    updateCols();
    const mEl = mobileScrollRef.current;
    const dEl = desktopScrollRef.current;
    if (mEl) mEl.scrollLeft = 0;
    if (dEl) dEl.scrollLeft = 0;
    setActiveDot(0);
    setDeskActiveDot(0);
    const raf = window.requestAnimationFrame(() => {
      if (mobileScrollRef.current) mobileScrollRef.current.scrollLeft = 0;
      if (desktopScrollRef.current) desktopScrollRef.current.scrollLeft = 0;
      syncMobileArrows();
      syncDesktopArrows();
    });
    const onResize = () => {
      updateCols();
      syncMobileArrows();
      syncDesktopArrows();
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [filter, visible.length]);

  const jumpToMobileDot = (idx: number) => {
    const el = mobileScrollRef.current;
    if (!el || totalDots <= 1) return;
    const clamped = Math.max(0, Math.min(totalDots - 1, idx));
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    el.scrollTo({
      left: (clamped / (totalDots - 1)) * maxScroll,
      behavior: 'smooth',
    });
  };

  const scrollMobile = (dir: -1 | 1) => {
    jumpToMobileDot(activeDot + dir);
  };

  const jumpToDesktopDot = (idx: number) => {
    const el = desktopScrollRef.current;
    if (!el || deskTotalDots <= 1) return;
    const clamped = Math.max(0, Math.min(deskTotalDots - 1, idx));
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    el.scrollTo({
      left: (clamped / (deskTotalDots - 1)) * maxScroll,
      behavior: 'smooth',
    });
  };

  const scrollDesktop = (dir: -1 | 1) => {
    jumpToDesktopDot(deskActiveDot + dir);
  };

  const showMobilePager = visible.length > 4;
  const showDesktopPager = deskTotalCols > deskVisibleCols;

  const renderCard = (project: ProjectItem) => {
    const showSingleImage = filter === 'Websites' || !project.types.includes('Apps');
    const screenCount = showSingleImage && project.webImages?.length
      ? project.webImages.length
      : project.posters.length;
    return (
      <article
        key={project.id}
        onClick={() => onSelectProject(project, filter)}
        className="snap-start group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-sm hover:border-[var(--ink-muted)] hover:shadow-md transition-all duration-200 cursor-pointer"
      >
        {/* Websites tab / web-only projects: single main cover image; Apps: 3-phone studio showcase */}
        <div
          className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)]"
          style={
            showSingleImage
              ? { background: `linear-gradient(135deg, ${project.accentFrom}, ${project.accentTo})` }
              : undefined
          }
        >
          {showSingleImage ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <ProjectTrioCover project={project} />
          )}
          <span className="inline-flex items-center gap-1 absolute bottom-1.5 right-1.5 sm:bottom-2 sm:right-2 z-40 rounded-full bg-white/85 dark:bg-black/65 backdrop-blur-md border border-black/10 dark:border-white/15 px-1.5 sm:px-2 py-0.5 text-[0.55rem] sm:text-[0.62rem] font-mono font-medium text-zinc-800 dark:text-white shadow-xs">
            <Images className="w-2.5 h-2.5" />
            {screenCount} screens
          </span>
        </div>

        <div className="p-3 sm:p-5 flex-1 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-2 mb-1.5 sm:mb-2">
            <h3 className="text-[0.86rem] sm:text-[1.08rem] font-semibold tracking-tight text-[var(--ink)] leading-snug min-w-0">
              {project.shortTitle}
            </h3>
            <span className="hidden sm:inline shrink-0 font-mono text-[0.7rem] font-semibold text-sky-600 dark:text-sky-400">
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
      </article>
    );
  };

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
                className={`relative px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[0.65rem] sm:text-[0.82rem] font-medium rounded-[7px] sm:rounded-full transition-colors cursor-pointer min-h-[26px] sm:min-h-[34px] whitespace-nowrap ${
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
                    className={`font-mono text-[0.56rem] sm:text-[0.68rem] ${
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

      {/* Mobile (< sm): 2×2 visible (4 cards) horizontal scroll carousel with instant smooth fade-lift */}
      <div className="sm:hidden">
        <div
          key={filter}
          ref={mobileScrollRef}
          onScroll={syncMobileArrows}
          className="projects-tab-enter grid grid-flow-col grid-rows-2 auto-cols-[calc(50%-6px)] gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1"
        >
          {visible.map((project) => renderCard(project))}
        </div>

        {showMobilePager && (
          <div className="mt-3 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollMobile(-1)}
              disabled={!canPrev}
              aria-label="Scroll projects left"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] shadow-2xs disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-all active:scale-95"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Project pages">
              {Array.from({ length: totalDots }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={activeDot === idx}
                  aria-label={`Show projects page ${idx + 1}`}
                  onClick={() => jumpToMobileDot(idx)}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    activeDot === idx
                      ? 'w-5 bg-[var(--ink)]'
                      : 'w-1.5 bg-[var(--ink-muted)]/35 hover:bg-[var(--ink-muted)]/60'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollMobile(1)}
              disabled={!canNext}
              aria-label="Scroll projects right"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] shadow-2xs disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-all active:scale-95"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Desktop / Tablet (sm+): single row of 4 cards on xl (2 on tablet) with instant smooth fade-lift */}
      <div className="hidden sm:block">
        <div className="relative">
          <div
            key={filter}
            ref={desktopScrollRef}
            onScroll={syncDesktopArrows}
            className="projects-tab-enter grid grid-flow-col grid-rows-1 auto-cols-[calc((100%-20px)/2)] xl:auto-cols-[calc((100%-60px)/4)] gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1"
          >
            {visible.map((project) => renderCard(project))}
          </div>
        </div>

        {showDesktopPager && (
          <div className="mt-4 flex items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollDesktop(-1)}
              disabled={!deskCanPrev}
              aria-label="Scroll projects left"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] shadow-2xs hover:border-[var(--ink-muted)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-all active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Desktop project pages">
              {Array.from({ length: deskTotalDots }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={deskActiveDot === idx}
                  aria-label={`Show projects column ${idx + 1}`}
                  onClick={() => jumpToDesktopDot(idx)}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    deskActiveDot === idx
                      ? 'w-6 bg-[var(--ink)]'
                      : 'w-1.5 bg-[var(--ink-muted)]/35 hover:bg-[var(--ink-muted)]/60'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollDesktop(1)}
              disabled={!deskCanNext}
              aria-label="Scroll projects right"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] shadow-2xs hover:border-[var(--ink-muted)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-all active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
