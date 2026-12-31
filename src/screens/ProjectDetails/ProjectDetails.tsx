import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bell,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  FolderKanban,
  Globe,
  Home as HomeIcon,
  Layers,
  Lock,
  Moon,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingUp,
  User,
  Zap,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import {
  APP_PROJECT_ORDER,
  PROJECTS,
  WEBSITE_PROJECT_ORDER,
  type ProjectFilter,
  type ProjectItem,
  type ProjectScreenPoster,
} from '../../data/projects';

interface ProjectDetailsProps {
  project: ProjectItem;
  viewMode?: ProjectFilter;
  onBack: () => void;
  onSelectProject: (project: ProjectItem, mode?: ProjectFilter) => void;
}

const GRID_ICONS = [Zap, Layers, TrendingUp, Sparkles];

function PhoneBottomTabBar({ accentColor }: { accentColor: string }) {
  return (
    <div className="mt-auto pt-2 shrink-0">
      <div className="flex items-center justify-around border-t border-zinc-100 pt-1.5 pb-1 text-zinc-400">
        <HomeIcon className="w-3 h-3" style={{ color: accentColor }} />
        <Search className="w-3 h-3" />
        <Activity className="w-3 h-3" />
        <User className="w-3 h-3" />
      </div>
      <div className="pt-1 flex justify-center">
        <span className="w-12 h-[3px] rounded-full bg-zinc-300" />
      </div>
    </div>
  );
}

export function RichPhoneScreen({ poster }: { poster: ProjectScreenPoster }) {
  if (poster.uiKind === 'grid') {
    return (
      <div className="flex-1 flex flex-col gap-2 mt-1.5 text-left">
        {/* Mini Search Bar */}
        <div className="flex items-center gap-1.5 rounded-lg bg-zinc-100 px-2 py-1 text-[8px] text-zinc-400">
          <Search className="w-2.5 h-2.5" />
          <span>Search services...</span>
        </div>

        {/* Highlight Banner */}
        <div
          className="rounded-xl p-2 text-white shadow-sm flex items-center justify-between"
          style={{ background: `linear-gradient(135deg, ${poster.accentColor}, #0f172a)` }}
        >
          <div>
            <p className="text-[7px] font-mono uppercase opacity-80">Featured</p>
            <p className="text-[9.5px] font-bold leading-tight">{poster.screenTitle}</p>
          </div>
          <Sparkles className="w-4 h-4 opacity-90" />
        </div>

        {/* Icon Tiles */}
        <div className="grid grid-cols-2 gap-1.5">
          {poster.items.map((item, idx) => {
            const Icon = GRID_ICONS[idx % GRID_ICONS.length];
            return (
              <div
                key={item.label}
                className="rounded-xl border border-zinc-200/80 bg-zinc-50/90 p-2"
              >
                <div
                  className="w-5 h-5 rounded-md mb-1.5 flex items-center justify-center text-white shadow-sm"
                  style={{ backgroundColor: poster.accentColor }}
                >
                  <Icon className="w-2.5 h-2.5" />
                </div>
                <p className="text-[8.5px] sm:text-[9px] font-semibold text-zinc-900 leading-tight truncate">{item.label}</p>
                <p className="text-[7px] sm:text-[7.5px] text-zinc-500 mt-0.5 truncate">{item.value}</p>
              </div>
            );
          })}
        </div>

        {/* Quick Status Row */}
        <div className="flex items-center justify-between rounded-lg bg-emerald-50 border border-emerald-200/70 px-2 py-1.5 text-[7.5px]">
          <span className="font-medium text-emerald-800">All systems online</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        </div>

        <PhoneBottomTabBar accentColor={poster.accentColor} />
      </div>
    );
  }

  if (poster.uiKind === 'chart') {
    return (
      <div className="flex-1 flex flex-col gap-2 mt-1.5 text-left">
        {/* Live KPI Card */}
        <div className="rounded-xl border border-zinc-200/80 bg-zinc-50 p-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[7.5px] font-mono uppercase text-zinc-500">Live Telemetry</span>
            <span
              className="rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold text-white"
              style={{ backgroundColor: poster.accentColor }}
            >
              LIVE
            </span>
          </div>
          <svg viewBox="0 0 180 66" className="w-full h-14">
            <defs>
              <linearGradient id={`grad-${poster.screenTitle}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={poster.accentColor} stopOpacity="0.28" />
                <stop offset="100%" stopColor={poster.accentColor} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path
              d="M4 52 C32 46, 48 20, 78 27 C108 34, 124 10, 154 16 C164 18, 170 10, 176 7 L176 64 L4 64 Z"
              fill={`url(#grad-${poster.screenTitle})`}
            />
            <path
              d="M4 52 C32 46, 48 20, 78 27 C108 34, 124 10, 154 16 C164 18, 170 10, 176 7"
              fill="none"
              stroke={poster.accentColor}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="78" cy="27" r="3.5" fill="#fff" stroke={poster.accentColor} strokeWidth="2.5" />
            <circle cx="154" cy="16" r="3.5" fill="#fff" stroke={poster.accentColor} strokeWidth="2.5" />
          </svg>
        </div>

        {/* Mini Bar Chart */}
        <div className="rounded-xl border border-zinc-200/80 bg-white px-2.5 py-2 flex items-end justify-between gap-1 h-12">
          {[42, 68, 52, 86, 64, 92, 76].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-sm"
              style={{
                height: `${h}%`,
                backgroundColor: poster.accentColor,
                opacity: i === 5 ? 1 : 0.35 + i * 0.08,
              }}
            />
          ))}
        </div>

        <div className="space-y-1.5">
          {poster.items.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-lg bg-zinc-50 border border-zinc-200/70 px-2.5 py-1.5 text-[8.5px]"
            >
              <span className="text-zinc-600 font-medium">{item.label}</span>
              <span className="font-mono font-bold" style={{ color: poster.accentColor }}>
                {item.value}
              </span>
            </div>
          ))}
        </div>

        <PhoneBottomTabBar accentColor={poster.accentColor} />
      </div>
    );
  }

  if (poster.uiKind === 'auth') {
    return (
      <div className="flex-1 flex flex-col gap-2 mt-1.5 text-center">
        <div
          className="rounded-2xl p-3 text-white flex flex-col items-center shadow-sm"
          style={{ background: `linear-gradient(135deg, ${poster.accentColor}, #0f172a)` }}
        >
          <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center mb-1.5">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <p className="text-[10px] font-bold">Verified &amp; Secured</p>
          <p className="text-[7.5px] opacity-80">End-to-end encrypted checks</p>
        </div>

        <div className="space-y-1.5 text-left">
          {poster.items.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-2 text-[8.5px]"
            >
              <span className="inline-flex items-center gap-1.5 text-zinc-700 font-medium">
                <Lock className="w-2.5 h-2.5 text-zinc-400" />
                {item.label}
              </span>
              <span className="inline-flex items-center gap-1 font-mono font-semibold text-emerald-600">
                <CheckCircle2 className="w-2.5 h-2.5" />
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Mini action button */}
        <div
          className="rounded-lg py-1.5 text-[8.5px] font-semibold text-white shadow-sm"
          style={{ backgroundColor: poster.accentColor }}
        >
          Approve &amp; Continue
        </div>

        <PhoneBottomTabBar accentColor={poster.accentColor} />
      </div>
    );
  }

  if (poster.uiKind === 'folders') {
    return (
      <div className="flex-1 flex flex-col gap-2 mt-1.5">
        <div className="grid grid-cols-2 gap-2">
          {poster.items.map((item, idx) => (
            <div
              key={item.label}
              className="rounded-xl border border-zinc-200 bg-gradient-to-b from-zinc-50 to-zinc-100 p-2 text-left shadow-sm"
            >
              <div
                className="h-9 rounded-lg mb-2 opacity-90 flex items-end p-1.5 text-[6.5px] font-mono font-bold text-white"
                style={{
                  background:
                    idx % 2 === 0
                      ? `linear-gradient(135deg, ${poster.accentColor}, #ec4899)`
                      : 'linear-gradient(135deg, #38bdf8, #6366f1)',
                }}
              >
                0{idx + 1}
              </div>
              <p className="text-[9px] font-semibold text-zinc-800">{item.label}</p>
              <p className="text-[7.5px] text-zinc-500">{item.value}</p>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-2 text-left">
          <div className="flex items-center justify-between text-[8px]">
            <span className="font-semibold text-zinc-800">Recently added</span>
            <span className="font-mono text-zinc-400">4 folders</span>
          </div>
          <div className="mt-1.5 h-1.5 rounded-full bg-zinc-200 overflow-hidden">
            <div
              className="h-full w-3/4 rounded-full"
              style={{ backgroundColor: poster.accentColor }}
            />
          </div>
        </div>
        <PhoneBottomTabBar accentColor={poster.accentColor} />
      </div>
    );
  }

  if (poster.uiKind === 'pills') {
    const colors = ['#38bdf8', '#facc15', '#f472b6', '#4ade80', '#fb923c', '#a78bfa'];
    return (
      <div className="flex-1 flex flex-col gap-2 mt-1.5">
        <div className="space-y-1.5 text-left">
          {poster.items.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between text-[8.5px] px-2.5 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200"
            >
              <span className="font-semibold text-zinc-700">{item.label}</span>
              <span className="font-mono text-zinc-500">{item.value}</span>
            </div>
          ))}
        </div>
        <div className="mt-1 rounded-xl border border-dashed border-zinc-300 bg-zinc-50/70 p-2.5 flex-1 flex flex-wrap gap-1.5 content-end justify-center">
          {['RN', 'TS', 'EXPO', 'JS', 'REDUX', 'CI/CD', 'GQL', 'REST'].map((lbl, i) => (
            <span
              key={lbl}
              className="rounded-full px-2 py-0.5 text-[7.5px] font-extrabold text-zinc-900 shadow-sm"
              style={{
                backgroundColor: colors[i % colors.length],
                transform: `rotate(${(i % 2 === 0 ? -1 : 1) * (3 + (i % 5))}deg)`,
              }}
            >
              {lbl}
            </span>
          ))}
        </div>
        <PhoneBottomTabBar accentColor={poster.accentColor} />
      </div>
    );
  }

  if (poster.uiKind === 'code') {
    return (
      <div className="flex-1 flex flex-col gap-2 mt-1.5">
        <div className="rounded-xl bg-zinc-100 py-3 flex flex-col items-center gap-1.5">
          <div className="w-10 h-10 rounded-[34%] bg-[#9a9a9d] flex items-center justify-center gap-1 shadow-inner">
            <span className="w-1.5 h-3 rounded-full bg-white" />
            <span className="w-1.5 h-3 rounded-full bg-white" />
          </div>
          <span className="rounded-full bg-[#2563eb] px-2 py-0.5 text-[7px] font-semibold text-white">
            I&apos;m watching you.
          </span>
        </div>
        <div className="w-full rounded-xl bg-zinc-900 text-left p-2.5 font-mono text-[8px] leading-[1.65] text-zinc-200 flex-1">
          <p className="text-zinc-500">// config</p>
          {poster.items.map((item) => (
            <p key={item.label}>
              <span className="text-sky-400">{item.label}</span>:{' '}
              <span className="text-emerald-300">&quot;{item.value}&quot;</span>,
            </p>
          ))}
          <p className="mt-1 text-pink-400">return <span className="text-white">true</span>;</p>
        </div>
        <PhoneBottomTabBar accentColor={poster.accentColor} />
      </div>
    );
  }

  if (poster.uiKind === 'cards') {
    return (
      <div className="flex-1 flex flex-col gap-2 mt-1.5 text-left">
        <div
          className="rounded-xl p-3 text-white shadow-sm relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${poster.accentColor}, #0f172a)`,
          }}
        >
          <Rocket className="absolute right-2 bottom-2 w-8 h-8 opacity-15" />
          <p className="text-[7px] font-mono uppercase opacity-80">Pipeline / Live</p>
          <p className="text-[12px] font-bold mt-0.5">{poster.screenTitle}</p>
          <div className="mt-2 h-1.5 rounded-full bg-white/25 overflow-hidden">
            <div className="h-full w-4/5 rounded-full bg-white" />
          </div>
        </div>

        <div className="space-y-1.5">
          {poster.items.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-2 py-2 text-[8px] sm:text-[8.5px] min-w-0"
            >
              <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 min-w-0">
                <span
                  className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full shrink-0"
                  style={{ backgroundColor: poster.accentColor }}
                />
                <span className="truncate">{item.label}</span>
              </span>
              <span className="font-mono font-semibold shrink-0" style={{ color: poster.accentColor }}>
                {item.value}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-lg bg-zinc-100 px-2.5 py-1.5 text-[7.5px] text-zinc-600">
          <span>Updated just now</span>
          <span className="font-mono font-semibold text-zinc-900">v2.6</span>
        </div>

        <PhoneBottomTabBar accentColor={poster.accentColor} />
      </div>
    );
  }

  // Default: rich list screen
  return (
    <div className="flex-1 flex flex-col gap-2 mt-1.5 text-left">
      <div className="flex items-center justify-between text-[7.5px] text-zinc-500 px-0.5">
        <span className="font-semibold text-zinc-800">Active Items</span>
        <Bell className="w-3 h-3" style={{ color: poster.accentColor }} />
      </div>

      <div className="space-y-1.5">
        {poster.items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-1.5 rounded-xl border border-zinc-200/90 bg-zinc-50 px-2 py-2 text-[8px] sm:text-[8.5px] min-w-0"
          >
            <span className="inline-flex items-center gap-1 font-medium text-zinc-800 min-w-0">
              <FileCheck2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" style={{ color: poster.accentColor }} />
              <span className="truncate">{item.label}</span>
            </span>
            <span
              className="rounded-full px-1.5 sm:px-2 py-0.5 text-[6.5px] sm:text-[7px] font-mono font-semibold text-white shrink-0"
              style={{ backgroundColor: poster.accentColor }}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Progress summary card filling phone cleanly */}
      <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-2.5">
        <div className="flex items-center justify-between text-[7.5px] mb-1">
          <span className="text-zinc-600 font-medium">Completion</span>
          <span className="font-mono font-bold text-zinc-900">94%</span>
        </div>
        <div className="h-1.5 rounded-full bg-zinc-200 overflow-hidden">
          <div
            className="h-full w-[94%] rounded-full"
            style={{ backgroundColor: poster.accentColor }}
          />
        </div>
      </div>

      <PhoneBottomTabBar accentColor={poster.accentColor} />
    </div>
  );
}

/**
 * Wide landscape website mockup inside a crisp macOS browser window,
 * used on More Info pages for website-only projects.
 */
function WebBrowserScreen({
  poster,
  hostname,
}: {
  poster: ProjectScreenPoster;
  hostname: string;
}) {
  return (
    <div className="mt-2 sm:mt-3 w-full flex-1 min-h-0 rounded-[12px] sm:rounded-[16px] border border-black/10 bg-white shadow-[0_12px_28px_rgba(15,23,42,0.12)] overflow-hidden flex flex-col">
      {/* macOS Browser Chrome Bar */}
      <div className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-zinc-100/95 border-b border-zinc-200/90 shrink-0">
        <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex-1 min-w-0 mx-auto max-w-[72%] rounded-md bg-white border border-zinc-200/80 px-2 py-0.5 flex items-center justify-center gap-1 text-[6.5px] sm:text-[8.5px] font-mono text-zinc-500">
          <Lock className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-emerald-500 shrink-0" />
          <span className="truncate">{hostname}</span>
        </div>
        <span className="w-6 shrink-0" aria-hidden="true" />
      </div>

      {/* Website Viewport */}
      <div className="flex-1 min-h-0 p-2.5 sm:p-4 flex flex-col gap-2 sm:gap-3 text-left bg-white overflow-hidden">
        {/* Mini Website Top Navbar */}
        <div className="flex items-center justify-between gap-2 pb-1.5 sm:pb-2 border-b border-zinc-100 shrink-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <span
              className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[4px] shrink-0"
              style={{ backgroundColor: poster.accentColor }}
            />
            <span className="text-[8px] sm:text-[10.5px] font-bold text-zinc-900 truncate">
              {poster.screenTitle}
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 text-[6.5px] sm:text-[8.5px] text-zinc-500 shrink-0">
            <span>Home</span>
            <span>Features</span>
            <span
              className="rounded-full px-1.5 sm:px-2 py-0.5 text-white font-semibold"
              style={{ backgroundColor: poster.accentColor }}
            >
              Live
            </span>
          </div>
        </div>

        {/* Website Content Split */}
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-2 sm:gap-3">
          {/* Left Hero Column */}
          <div
            className="col-span-5 rounded-lg sm:rounded-xl p-2 sm:p-3 text-white flex flex-col justify-between relative overflow-hidden"
            style={{ background: `linear-gradient(145deg, ${poster.accentColor}, #0f172a)` }}
          >
            <Globe className="w-7 h-7 sm:w-11 sm:h-11 opacity-15 absolute -right-1 -bottom-1" />
            <div>
              <p className="text-[6px] sm:text-[7.5px] font-mono uppercase opacity-80">Web View</p>
              <p className="text-[8.5px] sm:text-[12px] font-bold leading-tight mt-0.5">
                {poster.headlineTop} {poster.headlineBottom}
              </p>
            </div>
            <div className="mt-2 space-y-1">
              <div className="h-1 w-4/5 rounded-full bg-white/35" />
              <div className="h-1 w-3/5 rounded-full bg-white/25" />
            </div>
          </div>

          {/* Right Cards / Chart Column */}
          <div className="col-span-7 flex flex-col justify-between gap-1.5 sm:gap-2 min-w-0">
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2 flex-1">
              {poster.items.slice(0, 4).map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-zinc-200/80 bg-zinc-50/90 px-2 py-1.5 sm:p-2 flex flex-col justify-between min-w-0"
                >
                  <p className="text-[6.5px] sm:text-[8px] font-medium text-zinc-500 truncate">
                    {item.label}
                  </p>
                  <p
                    className="text-[8px] sm:text-[10.5px] font-mono font-bold truncate mt-0.5"
                    style={{ color: poster.accentColor }}
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-lg bg-zinc-50 border border-zinc-200/70 px-2 py-1 sm:py-1.5 flex items-center justify-between text-[6px] sm:text-[7.5px] text-zinc-500 shrink-0">
              <span className="inline-flex items-center gap-1 truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                Responsive web layout
              </span>
              <span className="font-mono font-semibold text-zinc-700 shrink-0">100%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectDetails({
  project,
  viewMode,
  onBack,
  onSelectProject,
}: ProjectDetailsProps) {
  const { theme, toggleTheme } = useTheme();
  const pageScrollRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const orderedIds = viewMode === 'Websites' ? WEBSITE_PROJECT_ORDER : APP_PROJECT_ORDER;
  const orderedList = orderedIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is ProjectItem => Boolean(p));
  const navList = orderedList.length > 0 ? orderedList : PROJECTS;
  const currentIdx = navList.findIndex((p) => p.id === project.id);
  const prevProject = currentIdx > 0 ? navList[currentIdx - 1] : null;
  const nextProject = currentIdx >= 0 && currentIdx < navList.length - 1 ? navList[currentIdx + 1] : null;

  const isWebsiteMode = viewMode === 'Websites' || !project.types.includes('Apps');
  const displayScreenCount =
    isWebsiteMode && project.webImages?.length
      ? project.webImages.length
      : project.posters.length;

  const syncArrows = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 240;
    const idx = Math.round(el.scrollLeft / (cardWidth + 16));
    setActiveSlide(Math.max(0, Math.min(displayScreenCount - 1, idx)));
  };

  useEffect(() => {
    // Scroll ONLY the ProjectDetails overlay — never touch Home's window scroll!
    if (pageScrollRef.current) pageScrollRef.current.scrollTop = 0;
    if (scrollRef.current) scrollRef.current.scrollLeft = 0;
    setActiveSlide(0);
    window.setTimeout(syncArrows, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
      if (e.key === 'ArrowLeft') scrollRow(-1);
      if (e.key === 'ArrowRight') scrollRow(1);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', syncArrows);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', syncArrows);
    };
  }, [project.id, onBack]);

  const scrollRow = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(240, el.clientWidth * 0.48);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const jumpToSlide = (idx: number) => {
    const el = scrollRef.current;
    const child = el?.children[idx] as HTMLElement | undefined;
    if (el && child) {
      el.scrollTo({ left: child.offsetLeft - 4, behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      ref={pageScrollRef}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[var(--bg)] text-[var(--ink)]"
    >
      {/* Compact Sticky Top Bar */}
      <header
        className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/92 backdrop-blur-md"
        style={{ paddingTop: 'var(--safe-top)' }}
      >
        <div className="mx-auto flex h-12 sm:h-14 w-full max-w-[1440px] items-center justify-between gap-3 px-3.5 sm:px-8 lg:px-12 xl:px-14">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 sm:px-3.5 py-1 sm:py-1.5 text-[0.76rem] sm:text-[0.82rem] font-medium text-[var(--ink)] hover:border-[var(--ink-muted)] transition-colors cursor-pointer min-h-[32px] sm:min-h-[36px] shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>

            <div className="hidden sm:flex items-center gap-2 min-w-0">
              <img
                src={project.icon || project.image}
                alt=""
                className="w-7 h-7 rounded-lg object-cover border border-[var(--border)] shrink-0"
              />
              <span className="font-medium text-[0.88rem] text-[var(--ink)] truncate">
                {project.title}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink-muted)] transition-colors cursor-pointer shrink-0"
          >
            {theme === 'light' ? <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          </button>
        </div>
      </header>

      <main
        className="mx-auto w-full max-w-[1440px] px-3.5 sm:px-8 lg:px-12 xl:px-14 py-3.5 sm:py-6 space-y-3.5 sm:space-y-5"
        style={{ paddingBottom: 'calc(2.5rem + var(--safe-bottom))' }}
      >
        {/* Polished Hero Header Card */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0">
            <img
              src={project.icon || project.image}
              alt={project.title}
              className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl object-cover border border-[var(--border)] shadow-sm shrink-0 mt-0.5 sm:mt-0 bg-white"
            />
            <div className="min-w-0">
              <p className="font-mono text-[0.58rem] sm:text-[0.68rem] uppercase tracking-[0.06em] sm:tracking-[0.12em] leading-snug text-sky-600 dark:text-sky-400">
                <span>{project.category} · {project.organization}</span>
                <span className="hidden sm:inline"> · {project.period}</span>
              </p>
              <h1 className="font-[family-name:var(--font-serif-brand)] italic font-medium text-[1.02rem] sm:text-[clamp(1.42rem,2.3vw,1.9rem)] leading-[1.25] tracking-[-0.01em] text-[var(--ink)] mt-0.5 sm:truncate">
                {project.title}
              </h1>
              <p className="sm:hidden font-mono text-[0.58rem] text-[var(--ink-muted)] mt-0.5">
                {project.period}
              </p>
              {(project.url || project.appStoreUrl || project.playStoreUrl) && (
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  {project.appStoreUrl && (
                    <a
                      href={project.appStoreUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[var(--ink)] text-[var(--bg)] px-2.5 py-1 text-[0.66rem] sm:text-[0.72rem] font-semibold hover:opacity-88 transition-opacity"
                    >
                      <span>App Store</span>
                      <ArrowRight className="w-3 h-3 -rotate-45" />
                    </a>
                  )}
                  {project.playStoreUrl && (
                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[var(--ink)] text-[var(--bg)] px-2.5 py-1 text-[0.66rem] sm:text-[0.72rem] font-semibold hover:opacity-88 transition-opacity"
                    >
                      <span>Google Play</span>
                      <ArrowRight className="w-3 h-3 -rotate-45" />
                    </a>
                  )}
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.66rem] sm:text-[0.72rem] font-semibold transition-colors ${
                        project.appStoreUrl || project.playStoreUrl
                          ? 'border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink-muted)]'
                          : 'bg-[var(--ink)] text-[var(--bg)] hover:opacity-88'
                      }`}
                    >
                      <span>Visit Live Site</span>
                      <ArrowRight className="w-3 h-3 -rotate-45" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Clean single-line summary for both mobile & desktop */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.68rem] sm:text-[0.74rem] font-mono text-[var(--ink-muted)] pb-2.5 border-b border-dashed border-[var(--border)]">
          <span className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {project.status}
          </span>
          <span aria-hidden="true" className="opacity-45">·</span>
          <span>{project.platform}</span>
          <span aria-hidden="true" className="opacity-45">·</span>
          <span>{displayScreenCount} screens</span>
        </div>

        {/* Rich 5-Card Vertical App Store Gallery (Mobile: clean swipe, no obstructing arrows) */}
        <section className="space-y-2.5 sm:space-y-3">
          <div className="relative px-0 sm:px-9">
            <button
              type="button"
              onClick={() => scrollRow(-1)}
              disabled={!canPrev}
              aria-label="Previous screenshots"
              className={`hidden sm:inline-flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-sm text-[var(--ink)] shadow-lg transition-all cursor-pointer ${
                canPrev
                  ? 'opacity-100 hover:scale-105 hover:border-[var(--ink-muted)]'
                  : 'opacity-25 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => scrollRow(1)}
              disabled={!canNext}
              aria-label="Next screenshots"
              className={`hidden sm:inline-flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-sm text-[var(--ink)] shadow-lg transition-all cursor-pointer ${
                canNext
                  ? 'opacity-100 hover:scale-105 hover:border-[var(--ink-muted)]'
                  : 'opacity-25 cursor-not-allowed'
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div
              ref={scrollRef}
              onScroll={syncArrows}
              className="flex gap-2.5 sm:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory py-1 px-0.5 sm:py-1.5 sm:px-1"
            >
              {(() => {
                const isWebsiteOnly = isWebsiteMode;
                const hostname = project.url
                  ? project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')
                  : `${project.shortTitle.toLowerCase().replace(/\s+/g, '')}.com`;

                if (isWebsiteOnly && project.webImages?.length) {
                  return project.webImages.map((realWebShot, idx) => {
                    const poster = project.posters[idx] ?? project.posters[0];
                    return (
                      <motion.div
                        key={realWebShot}
                        whileHover={{ y: -3 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="snap-start shrink-0 w-[290px] sm:w-[430px] md:w-[480px] aspect-[16/10.5] rounded-[16px] sm:rounded-[20px] border border-black/[0.08] dark:border-white/15 bg-white dark:bg-zinc-900 overflow-hidden flex flex-col shadow-[0_10px_24px_rgba(0,0,0,0.09)] sm:shadow-[0_14px_34px_rgba(0,0,0,0.12)]"
                      >
                        {/* macOS Browser Chrome Bar */}
                        <div className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-zinc-100/95 border-b border-zinc-200/90 shrink-0">
                          <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#ff5f57]" />
                            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#febc2e]" />
                            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#28c840]" />
                          </div>
                          <div className="flex-1 min-w-0 mx-auto max-w-[74%] rounded-md bg-white border border-zinc-200/80 px-2 py-0.5 flex items-center justify-center gap-1 text-[6.5px] sm:text-[8.5px] font-mono text-zinc-500">
                            <Lock className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-emerald-500 shrink-0" />
                            <span className="truncate">{hostname}</span>
                          </div>
                          <span className="w-6 shrink-0" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-h-0 overflow-hidden bg-zinc-50">
                          <img
                            src={realWebShot}
                            alt={`${project.shortTitle} — ${poster?.headlineTop ?? ''} ${poster?.headlineBottom ?? ''}`.trim()}
                            loading="lazy"
                            className="h-full w-full object-cover object-top block"
                          />
                        </div>
                      </motion.div>
                    );
                  });
                }

                return project.posters.map((poster, idx) => {
                  const realShot = project.posterImages?.[idx];
                  if (isWebsiteOnly) {
                    return (
                      <motion.div
                        key={poster.headlineTop + poster.headlineBottom}
                        whileHover={{ y: -3 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        style={{ background: poster.gradientBottom }}
                        className="snap-start shrink-0 w-[268px] sm:w-[392px] md:w-[430px] aspect-[16/11] rounded-[18px] sm:rounded-[24px] border border-black/[0.07] dark:border-white/15 px-3 sm:px-4 pt-3 sm:pt-4 pb-3 sm:pb-4 flex flex-col text-zinc-900 shadow-[0_8px_22px_rgba(0,0,0,0.06)] sm:shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
                      >
                        <h2 className="text-center text-[0.76rem] sm:text-[0.98rem] font-semibold leading-[1.18] tracking-tight text-zinc-900 px-1 shrink-0 truncate">
                          {poster.headlineTop} {poster.headlineBottom}
                        </h2>
                        <WebBrowserScreen poster={poster} hostname={hostname} />
                      </motion.div>
                    );
                  }

                  if (realShot) {
                    return (
                      <motion.div
                        key={realShot}
                        whileHover={{ y: -3 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        style={{ backgroundColor: project.posterBg || project.accentFrom }}
                        className="snap-start shrink-0 h-[296px] sm:h-[405px] md:h-[422px] lg:h-[438px] rounded-[18px] sm:rounded-[24px] border border-black/[0.08] dark:border-white/15 overflow-hidden shadow-[0_10px_24px_rgba(0,0,0,0.09)] sm:shadow-[0_14px_34px_rgba(0,0,0,0.12)]"
                      >
                        <img
                          src={realShot}
                          alt={`${project.shortTitle} — ${poster.headlineTop} ${poster.headlineBottom}`}
                          loading="lazy"
                          className="h-full w-auto object-cover object-center block"
                        />
                      </motion.div>
                    );
                  }

                  return (
                    <motion.div
                      key={poster.headlineTop + poster.headlineBottom}
                      whileHover={{ y: -3 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      style={{ background: poster.gradientBottom }}
                      className="snap-start shrink-0 w-[152px] sm:w-[228px] md:w-[238px] lg:w-[242px] aspect-[9/17.6] rounded-[18px] sm:rounded-[26px] border border-black/[0.07] dark:border-white/15 px-2 sm:px-3.5 pt-2.5 sm:pt-4.5 pb-2 sm:pb-3.5 flex flex-col text-zinc-900 shadow-[0_8px_22px_rgba(0,0,0,0.06)] sm:shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
                    >
                      <h2 className="text-center text-[0.7rem] sm:text-[1.04rem] font-semibold leading-[1.16] tracking-tight text-zinc-900 px-0.5 sm:px-1 shrink-0">
                        <span className="block truncate">{poster.headlineTop}</span>
                        <span className="block truncate">{poster.headlineBottom}</span>
                      </h2>

                      {/* Sleek Titanium Portrait iPhone Frame */}
                      <div className="mt-2 sm:mt-3 mx-auto w-[90%] sm:w-[86%] flex-1 min-h-0 rounded-[18px] sm:rounded-[26px] bg-gradient-to-b from-zinc-700 via-zinc-900 to-zinc-800 p-[3px] sm:p-[4px] shadow-[0_10px_20px_rgba(0,0,0,0.16)] sm:shadow-[0_14px_26px_rgba(0,0,0,0.18)] ring-1 ring-black/15 flex flex-col">
                        <div className="rounded-[15px] sm:rounded-[22px] bg-white px-1.5 sm:px-2.5 pt-1.5 sm:pt-2 pb-1 sm:pb-1.5 flex flex-col flex-1 min-h-0 overflow-hidden">
                          {/* Dynamic Island Status Bar */}
                          <div className="flex items-center justify-between text-[6px] sm:text-[7.5px] font-mono text-zinc-500 mb-1 sm:mb-1.5 shrink-0">
                            <span className="font-semibold text-zinc-700">9:41</span>
                            <span className="w-7 sm:w-10 h-1.5 sm:h-2.5 rounded-full bg-zinc-950 flex items-center justify-end pr-0.5 sm:pr-1">
                              <span className="w-0.5 h-0.5 sm:w-1 sm:h-1 rounded-full bg-zinc-700" />
                            </span>
                            <span>5G</span>
                          </div>

                          <p className="text-[8px] sm:text-[10.5px] font-bold text-zinc-900 text-left shrink-0 tracking-tight truncate">
                            {poster.screenTitle}
                          </p>

                          <RichPhoneScreen poster={poster} />
                        </div>
                      </div>
                    </motion.div>
                  );
                });
              })()}
            </div>
          </div>

          {/* Centered pagination dots */}
          <div className="flex items-center justify-center gap-1.5 pt-0.5 sm:pt-1">
            {Array.from({ length: displayScreenCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => jumpToSlide(idx)}
                aria-label={`View screen ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  activeSlide === idx
                    ? 'w-4 sm:w-5 bg-[var(--ink)]'
                    : 'w-1.5 bg-[var(--border)] hover:bg-[var(--ink-muted)]'
                }`}
              />
            ))}
          </div>
        </section>

        {/* Clean full-width About Project, Key Contributions & Technologies card */}
        <section className="rounded-xl sm:rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6 shadow-xs space-y-3 sm:space-y-4">
          <div className="space-y-3 sm:space-y-4">
            <div>
              <h3 className="font-mono text-[0.6rem] sm:text-[0.68rem] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[var(--ink-muted)] mb-1 sm:mb-1.5 inline-flex items-center gap-1.5">
                <FolderKanban className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                About Project
              </h3>
              <p className="text-[0.8rem] sm:text-[0.92rem] leading-[1.58] sm:leading-[1.65] text-[var(--ink-secondary)]">
                {project.summary}
              </p>
            </div>

            <div className="pt-2.5 sm:pt-3.5 border-t border-dashed border-[var(--border)]">
              <h3 className="font-mono text-[0.6rem] sm:text-[0.68rem] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[var(--ink-muted)] mb-2 sm:mb-2.5">
                Key Contributions
              </h3>
              <ul className="space-y-1.5 sm:space-y-2">
                {project.bullets.map((bullet, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 sm:gap-2.5 text-[0.78rem] sm:text-[0.9rem] text-[var(--ink)] leading-[1.52] sm:leading-[1.58]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 mt-0.5 text-emerald-500" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2.5 sm:pt-3.5 border-t border-dashed border-[var(--border)]">
              <h3 className="font-mono text-[0.6rem] sm:text-[0.68rem] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[var(--ink-muted)] mb-1.5 sm:mb-2">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2 sm:px-2.5 py-0.5 sm:py-1 text-[0.62rem] sm:text-[0.7rem] font-mono text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Smooth Previous / Next Project Switcher */}
        <nav
          aria-label="Project navigation"
          className="flex items-center justify-between gap-2.5 sm:gap-4 pt-1 sm:pt-2"
        >
          {prevProject ? (
            <button
              type="button"
              onClick={() => onSelectProject(prevProject, viewMode)}
              className="group flex items-center gap-2 sm:gap-3 rounded-lg sm:rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 sm:px-4 py-2 sm:py-3 text-left hover:border-[var(--ink-muted)] transition-colors cursor-pointer max-w-[49%] sm:max-w-[48%]"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[var(--ink-muted)] group-hover:-translate-x-0.5 transition-transform" />
              <div className="min-w-0">
                <p className="text-[0.58rem] sm:text-[0.64rem] font-mono uppercase text-[var(--ink-muted)]">Previous</p>
                <p className="text-[0.76rem] sm:text-[0.86rem] font-semibold text-[var(--ink)] truncate">
                  {prevProject.shortTitle}
                </p>
              </div>
            </button>
          ) : (
            <span />
          )}

          {nextProject ? (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject, viewMode)}
              className="group flex items-center gap-2 sm:gap-3 rounded-lg sm:rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 sm:px-4 py-2 sm:py-3 text-right hover:border-[var(--ink-muted)] transition-colors cursor-pointer max-w-[49%] sm:max-w-[48%]"
            >
              <div className="min-w-0">
                <p className="text-[0.58rem] sm:text-[0.64rem] font-mono uppercase text-[var(--ink-muted)]">Next</p>
                <p className="text-[0.76rem] sm:text-[0.86rem] font-semibold text-[var(--ink)] truncate">
                  {nextProject.shortTitle}
                </p>
              </div>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[var(--ink-muted)] group-hover:translate-x-0.5 transition-transform" />
            </button>
          ) : (
            <span />
          )}
        </nav>
      </main>
    </motion.div>
  );
}
