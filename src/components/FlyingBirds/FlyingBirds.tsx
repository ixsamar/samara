import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { playChirp } from '../../utils/sounds';

type BirdAction = 'idle' | 'sleep' | 'chirp' | 'peck' | 'hop' | 'fly';

interface BirdSpec {
  id: number;
  name: string;
  isSmall: boolean;
  width: number;
  height: number;
  tooltip: string;
}

const BIRD_SPECS: BirdSpec[] = [
  {
    id: 0,
    name: 'big',
    isSmall: false,
    width: 38,
    height: 30,
    tooltip: 'Pick up the bird',
  },
  {
    id: 1,
    name: 'small',
    isSmall: true,
    width: 28,
    height: 22,
    tooltip: 'Pick up the small one',
  },
];

interface BirdRuntime {
  x: number;
  y: number;
  facing: 1 | -1;
  action: BirdAction;
  nextActionAt: number;
  blinking: boolean;
  nextBlinkAt: number;
  pinned: boolean;
  dragging: boolean;
  // Bezier flight state
  startX: number;
  startY: number;
  ctrlX: number;
  ctrlY: number;
  targetX: number;
  targetY: number;
  flightStart: number;
  flightDuration: number;
  // Hop offset
  hopY: number;
  hopVel: number;
  waddleDir: number;
  waddleStepsLeft: number;
}

interface BirdUIState {
  action: BirdAction;
  facing: 1 | -1;
  blinking: boolean;
  dragging: boolean;
  hovered: boolean;
}

function HandDrawnBird({
  isSmall,
  action,
  blinking,
  isDark,
}: {
  isSmall: boolean;
  action: BirdAction;
  blinking: boolean;
  isDark: boolean;
}) {
  const isFlying = action === 'fly';
  const isSleeping = action === 'sleep';
  const isPecking = action === 'peck';

  const bodyDark = isDark
    ? isSmall
      ? '#f5f5f4'
      : '#f4f4f5'
    : isSmall
    ? '#374151'
    : '#18181b';
  const bodyMid = isDark
    ? isSmall
      ? '#e7e5e4'
      : '#e4e4e7'
    : isSmall
    ? '#4b5563'
    : '#27272a';
  const chestTop = isDark
    ? isSmall
      ? '#fdba74'
      : '#7dd3fc'
    : isSmall
    ? '#fb923c'
    : '#38bdf8';
  const chestBottom = isDark
    ? isSmall
      ? '#f97316'
      : '#3b82f6'
    : isSmall
    ? '#ea580c'
    : '#2563eb';
  const wingFill = isDark
    ? isSmall
      ? '#d6d3d1'
      : '#cbd5e1'
    : isSmall
    ? '#6b7280'
    : '#3f3f46';
  const legStroke = isDark ? '#d4d4d8' : bodyDark;
  const eyeSleepStroke = isDark ? '#18181b' : '#ffffff';
  const wingHighlight = isDark ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.22)';
  const crownHighlight = isDark ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.2)';
  const gradId = `${isSmall ? 'bird-chest-small' : 'bird-chest-big'}-${isDark ? 'dark' : 'light'}`;

  return (
    <svg
      viewBox="0 0 40 32"
      fill="none"
      className={`w-full h-full overflow-visible drop-shadow-[0_2px_4px_rgba(0,0,0,0.22)] dark:drop-shadow-[0_2px_6px_rgba(255,255,255,0.16)] transition-transform duration-200 ${
        isPecking ? 'rotate-[22deg] origin-[20px_24px]' : ''
      }`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={chestTop} />
          <stop offset="100%" stopColor={chestBottom} />
        </linearGradient>
      </defs>

      {/* Feet / slender legs */}
      {!isFlying && (
        <g stroke={legStroke} strokeWidth="1.5" strokeLinecap="round">
          <path d="M17.5 23.5L16.5 28.5M15 28.5H18" />
          <path d="M22 23.5L23 28.5M21.5 28.5H24.5" />
        </g>
      )}

      {/* Layered tail feathers */}
      <path d="M10.5 17.5L1.8 13.8L4.5 18.8L11 20Z" fill={bodyDark} />
      <path d="M9.8 19.2L3.5 20.6L5.8 22.6L11.5 21.2Z" fill={wingFill} />

      {/* Plump body */}
      <ellipse cx="19.5" cy="18.2" rx="10.2" ry="7.4" fill={bodyDark} />

      {/* Realistic colored breast/chest */}
      <ellipse cx="22.8" cy="20.4" rx="6.2" ry="4.4" fill={`url(#${gradId})`} />

      {/* Head */}
      <circle cx="27.2" cy="12.6" r={isSmall ? 5.6 : 5.4} fill={bodyMid} />

      {/* Soft crown sheen */}
      <path
        d="M23.2 9.4C25.2 7.2 28.6 7.2 30.8 9.2"
        stroke={crownHighlight}
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Pointed golden beak */}
      <path d="M32.1 11.4L38.2 12.9L32.2 14.8Z" fill={isDark ? '#fbbf24' : '#f59e0b'} />
      <path d="M32.1 13L36.8 13.2" stroke={isDark ? '#f59e0b' : '#d97706'} strokeWidth="0.8" />

      {/* Eye — curved shut when sleeping/blinking, glossy dark eye with white glint otherwise */}
      {isSleeping || blinking ? (
        <path
          d="M27.6 12.2C28.4 13.3 29.8 13.3 30.5 12.2"
          stroke={eyeSleepStroke}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      ) : (
        <g>
          <circle cx="29.1" cy="11.9" r="1.45" fill="#ffffff" />
          <circle cx="29.4" cy="11.9" r="0.85" fill="#09090b" />
          <circle cx="29.7" cy="11.55" r="0.32" fill="#ffffff" />
        </g>
      )}

      {/* Articulated layered wing */}
      <g
        style={{ transformOrigin: '20px 15px' }}
        className={isFlying ? 'bird-wing-flapping' : ''}
      >
        <path
          d="M22.2 15.4C19.8 8.2 12.2 7.2 8.8 12.2C12 14.8 16.5 17 22.2 15.4Z"
          fill={wingFill}
          stroke={isDark ? '#94a3b8' : bodyDark}
          strokeWidth="0.7"
          strokeLinejoin="round"
        />
        <path
          d="M11.6 12.4C14.2 13.6 17.5 14.6 20.4 14.8"
          stroke={wingHighlight}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function BirdOverlays({ action, isSmall }: { action: BirdAction; isSmall: boolean }) {
  if (action === 'sleep') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute ${
          isSmall ? '-top-5 left-3' : '-top-6 left-5'
        } font-mono font-bold text-[var(--ink)] select-none`}
      >
        <span className="bird-zzz-1 absolute text-[9px] left-0 top-1">z</span>
        <span className="bird-zzz-2 absolute text-[11px] left-1.5 -top-1">z</span>
        <span className="bird-zzz-3 absolute text-[13px] left-3 -top-2.5">Z</span>
      </div>
    );
  }

  if (action === 'chirp') {
    return (
      <span
        aria-hidden="true"
        className={`bird-note pointer-events-none absolute ${
          isSmall ? '-top-5 right-0 text-[12px]' : '-top-6 right-0 text-[14px]'
        } font-bold text-[var(--ink)] select-none`}
      >
        ♪
      </span>
    );
  }

  return null;
}

export function FlyingBirds() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const birdRefs = useRef<Array<HTMLDivElement | null>>([]);
  const hoveredRef = useRef<Array<boolean>>([false, false]);
  const [uiStates, setUiStates] = useState<BirdUIState[]>([
    { action: 'fly', facing: 1, blinking: false, dragging: false, hovered: false },
    { action: 'fly', facing: -1, blinking: false, dragging: false, hovered: false },
  ]);

  const runtimeRef = useRef<BirdRuntime[] | null>(null);
  const dragStateRef = useRef<{
    id: number;
    offsetX: number;
    offsetY: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const getHeroAnchor = () => {
      const motherEl = document.querySelector<HTMLElement>('[data-bird-mother-home]');
      const babyEl = document.querySelector<HTMLElement>('[data-bird-baby-home]');
      const heroH1 = document.querySelector<HTMLElement>('#hero h1');

      const docW = document.documentElement.clientWidth || window.innerWidth;
      const fallbackTop = heroH1
        ? heroH1.getBoundingClientRect().top + window.scrollY
        : 130;

      const motherTarget = motherEl
        ? {
            x: motherEl.getBoundingClientRect().left + window.scrollX + motherEl.getBoundingClientRect().width * 0.62 - BIRD_SPECS[0].width / 2,
            y: motherEl.getBoundingClientRect().top + window.scrollY - BIRD_SPECS[0].height - 8,
          }
        : { x: 260, y: Math.max(76, fallbackTop + 20) };

      const babyTarget = babyEl
        ? {
            x: babyEl.getBoundingClientRect().left + window.scrollX + babyEl.getBoundingClientRect().width * 0.52 - BIRD_SPECS[1].width / 2,
            y: babyEl.getBoundingClientRect().top + window.scrollY - BIRD_SPECS[1].height - 6,
          }
        : { x: Math.min(docW - 80, 460), y: Math.max(88, fallbackTop + 92) };

      return { motherTarget, babyTarget };
    };

    const { motherTarget, babyTarget } = getHeroAnchor();
    const initialDocW = document.documentElement.clientWidth || window.innerWidth;
    const now = performance.now();

    // Enter from opposite sides: Mother from LEFT → top of "always building.", Baby from RIGHT → top of "care."
    runtimeRef.current = [
      {
        x: -72,
        y: Math.max(78, motherTarget.y - 36),
        facing: 1,
        action: 'fly',
        nextActionAt: now + (prefersReduced ? 999999 : 6500),
        blinking: false,
        nextBlinkAt: now + 2200,
        pinned: false,
        dragging: false,
        startX: -72,
        startY: Math.max(78, motherTarget.y - 36),
        ctrlX: Math.max(80, motherTarget.x * 0.45),
        ctrlY: Math.max(66, motherTarget.y - 88),
        targetX: motherTarget.x,
        targetY: motherTarget.y,
        flightStart: now + 120,
        flightDuration: 1550,
        hopY: 0,
        hopVel: 0,
        waddleDir: 1,
        waddleStepsLeft: 0,
      },
      {
        x: initialDocW + 68,
        y: Math.max(92, babyTarget.y - 30),
        facing: -1,
        action: 'fly',
        nextActionAt: now + (prefersReduced ? 999999 : 7200),
        blinking: false,
        nextBlinkAt: now + 3800,
        pinned: false,
        dragging: false,
        startX: initialDocW + 68,
        startY: Math.max(92, babyTarget.y - 30),
        ctrlX: (initialDocW + babyTarget.x) / 2,
        ctrlY: Math.max(66, babyTarget.y - 95),
        targetX: babyTarget.x,
        targetY: babyTarget.y,
        flightStart: now + 360,
        flightDuration: 1750,
        hopY: 0,
        hopVel: 0,
        waddleDir: -1,
        waddleStepsLeft: 0,
      },
    ];

    const entryTimers: number[] = [];
    if (prefersReduced) {
      runtimeRef.current[0].x = runtimeRef.current[0].targetX;
      runtimeRef.current[0].y = runtimeRef.current[0].targetY;
      runtimeRef.current[0].action = 'idle';
      runtimeRef.current[1].x = runtimeRef.current[1].targetX;
      runtimeRef.current[1].y = runtimeRef.current[1].targetY;
      runtimeRef.current[1].action = 'idle';
    }

    const syncUI = (id: number) => {
      const r = runtimeRef.current?.[id];
      if (!r) return;
      setUiStates((prev) => {
        const cur = prev[id];
        if (
          cur.action === r.action &&
          cur.facing === r.facing &&
          cur.blinking === r.blinking &&
          cur.dragging === r.dragging &&
          cur.hovered === hoveredRef.current[id]
        ) {
          return prev;
        }
        const next = [...prev];
        next[id] = {
          action: r.action,
          facing: r.facing,
          blinking: r.blinking,
          dragging: r.dragging,
          hovered: hoveredRef.current[id],
        };
        return next;
      });
    };

    const SECTION_IDS = [
      'hero',
      'work',
      'experience',
      'education',
      'skills',
      'off-the-clock',
      'contact',
    ];
    let lastSectionId = 'hero';

    // Check whether a bird bounding box overlaps real text, headings, buttons, or images inside the section
    const isSpotClearOfText = (
      x: number,
      y: number,
      width: number,
      height: number,
      section: HTMLElement | null
    ): boolean => {
      if (!section) return true;
      const pad = 6;
      const left = x - pad;
      const right = x + width + pad;
      const top = y - pad;
      const bottom = y + height + pad;

      const blockers = section.querySelectorAll<HTMLElement>(
        'h1, h2, h3, h4, p, button, a, li, img, input, textarea, [data-no-bird]'
      );
      for (const el of blockers) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        const elLeft = r.left + window.scrollX;
        const elRight = r.right + window.scrollX;
        const elTop = r.top + window.scrollY;
        const elBottom = r.bottom + window.scrollY;

        const overlaps = !(
          right < elLeft ||
          left > elRight ||
          bottom < elTop ||
          top > elBottom
        );
        if (overlaps) return false;
      }
      return true;
    };

    // Only pick spots strictly ABOVE text/headings or in verified empty WHITE SPACE inside the active section
    const getSectionRoamingSpot = (
      sectionId: string,
      isSmall = false,
      excludeX?: number,
      excludeY?: number
    ) => {
      const docW = document.documentElement.clientWidth || window.innerWidth;
      const spec = BIRD_SPECS[isSmall ? 1 : 0];
      const section = document.getElementById(sectionId);
      const safeSlots: Array<{ x: number; y: number }> = [];

      if (section) {
        const sr = section.getBoundingClientRect();
        const heading = section.querySelector<HTMLElement>('[data-perch]');
        const minTop = window.scrollY + 76;

        // 1) Clean perches directly ABOVE the section heading (never covering letters!)
        if (heading) {
          const hr = heading.getBoundingClientRect();
          const hLeft = hr.left + window.scrollX;
          const hRight = hr.right + window.scrollX;
          const hTop = hr.top + window.scrollY;
          const aboveY = hTop - spec.height - 2;
          if (aboveY >= minTop) {
            safeSlots.push({ x: Math.max(20, hLeft + 6), y: aboveY });
            if (hr.width > 120) {
              safeSlots.push({ x: hLeft + hr.width * 0.45, y: aboveY });
            }
            safeSlots.push({ x: Math.min(docW - spec.width - 20, hRight - spec.width), y: aboveY });
          }

          // 2) Wide open WHITE SPACE along the heading row to the right (between heading & right controls)
          const rowStartX = hRight + 24;
          const rowEndX = Math.min(docW - spec.width - 24, sr.right + window.scrollX - spec.width - 20);
          if (rowEndX > rowStartX + 30) {
            const steps = Math.min(5, Math.max(2, Math.floor((rowEndX - rowStartX) / 110)));
            for (let s = 0; s <= steps; s++) {
              const cx = rowStartX + ((rowEndX - rowStartX) * s) / steps;
              const cy = Math.max(minTop, hTop + (hr.height - spec.height) * 0.5);
              if (isSpotClearOfText(cx, cy, spec.width, spec.height, section)) {
                safeSlots.push({ x: cx, y: cy });
              }
            }
          }
        }

        // 3) Sample empty WHITE SPACE pockets across the entire section width (left / middle / right / margins)
        const secTop = Math.max(minTop, sr.top + window.scrollY + 8);
        const secBottom = Math.min(
          window.scrollY + window.innerHeight - spec.height - 24,
          sr.bottom + window.scrollY - spec.height - 8
        );
        if (secBottom > secTop + 20) {
          for (let attempt = 0; attempt < 26; attempt++) {
            const cx = 24 + Math.random() * Math.max(120, docW - spec.width - 48);
            const cy = secTop + Math.random() * (secBottom - secTop);
            if (isSpotClearOfText(cx, cy, spec.width, spec.height, section)) {
              safeSlots.push({ x: cx, y: cy });
              if (safeSlots.length >= 14) break;
            }
          }
        }

        // Filter out spots too close to the bird's current spot so it actually travels visibly
        const farSlots = excludeX
          ? safeSlots.filter((pt) => Math.hypot(pt.x - excludeX, pt.y - (excludeY ?? 0)) > 90)
          : safeSlots;
        const pool = farSlots.length > 0 ? farSlots : safeSlots;
        if (pool.length > 0) {
          return pool[Math.floor(Math.random() * pool.length)];
        }

        // Fallback: guaranteed clean top-right corner of the section above the header baseline
        return {
          x: Math.max(24, Math.min(docW - spec.width - 24, sr.left + window.scrollX + 20)),
          y: Math.max(minTop, sr.top + window.scrollY - spec.height + 24),
        };
      }

      return {
        x: Math.max(32, Math.min(docW - spec.width - 32, docW * 0.6)),
        y: window.scrollY + 100,
      };
    };

    const startFlight = (b: BirdRuntime, tNow: number, tx: number, ty: number) => {
      b.action = 'fly';
      b.startX = b.x;
      b.startY = b.y;
      b.targetX = tx;
      b.targetY = ty;
      const dist = Math.hypot(tx - b.x, ty - b.y);
      b.flightDuration = Math.max(850, Math.min(2000, 620 + dist * 2.2));
      b.flightStart = tNow;
      const arc = 55 + Math.random() * 85;
      b.ctrlX = (b.startX + tx) / 2 + (Math.random() - 0.5) * 70;
      b.ctrlY = Math.min(b.startY, ty) - arc;
      b.facing = tx >= b.x ? 1 : -1;
      b.hopY = 0;
      b.hopVel = 0;
    };

    const pickNextAction = (id: number, b: BirdRuntime, tNow: number) => {
      const other = runtimeRef.current?.[id === 0 ? 1 : 0];
      const roll = Math.random();

      // If bird was manually placed by user, stay right on that spot doing lively actions!
      if (b.pinned) {
        if (roll < 0.3) {
          b.action = 'sleep';
          b.nextActionAt = tNow + 4800 + Math.random() * 4000;
        } else if (roll < 0.5) {
          b.action = 'chirp';
          b.hopVel = -2.2;
          b.nextActionAt = tNow + 1800 + Math.random() * 1100;
        } else if (roll < 0.68) {
          b.action = 'peck';
          b.nextActionAt = tNow + 950;
        } else if (roll < 0.86) {
          b.action = 'idle';
          b.facing = Math.random() < 0.5 ? 1 : -1;
          b.nextActionAt = tNow + 2000 + Math.random() * 1800;
        } else {
          b.action = 'hop';
          b.hopVel = -2.6;
          b.nextActionAt = tNow + 1400;
        }
        syncUI(id);
        return;
      }

      // Lively free-roaming inside the active section — strictly above text or open white space!
      if (roll < 0.56) {
        const pt = getSectionRoamingSpot(lastSectionId, id === 1, b.x, b.y);
        startFlight(b, tNow, pt.x, pt.y);
      } else if (id === 1 && other && !other.dragging && roll < 0.66) {
        // Small bird occasionally flies over beside mother bird (if clear of text)
        const offsetX = other.facing === 1 ? -38 : 42;
        const sec = document.getElementById(lastSectionId);
        const candidateX = Math.max(24, other.x + offsetX);
        const candidateY = other.y + 4;
        const pt = isSpotClearOfText(candidateX, candidateY, BIRD_SPECS[1].width, BIRD_SPECS[1].height, sec)
          ? { x: candidateX, y: candidateY }
          : getSectionRoamingSpot(lastSectionId, true, b.x, b.y);
        startFlight(b, tNow, pt.x, pt.y);
      } else if (roll < 0.76) {
        b.action = 'hop';
        b.waddleDir = Math.random() < 0.5 ? 1 : -1;
        b.facing = b.waddleDir as 1 | -1;
        b.waddleStepsLeft = 2 + Math.floor(Math.random() * 2);
        b.hopVel = -2.8;
        b.nextActionAt = tNow + 1500;
      } else if (roll < 0.86) {
        b.action = 'chirp';
        b.hopVel = -2.4;
        b.nextActionAt = tNow + 1450;
      } else if (roll < 0.93) {
        b.action = 'peck';
        b.nextActionAt = tNow + 900;
      } else {
        b.action = 'sleep';
        b.nextActionAt = tNow + 3000 + Math.random() * 2000;
      }
      syncUI(id);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag || !runtimeRef.current) return;
      const b = runtimeRef.current[drag.id];
      const spec = BIRD_SPECS[drag.id];
      const docW = document.documentElement.clientWidth || window.innerWidth;
      const docH = document.documentElement.scrollHeight;
      const nx = Math.max(8, Math.min(docW - spec.width - 8, e.pageX - drag.offsetX));
      const ny = Math.max(70, Math.min(docH - spec.height - 8, e.pageY - drag.offsetY));

      if (Math.hypot(nx - b.x, ny - b.y) > 2) {
        drag.moved = true;
        b.facing = nx >= b.x ? 1 : -1;
      }
      b.x = nx;
      b.y = ny;
      syncUI(drag.id);
    };

    const handlePointerUp = () => {
      const drag = dragStateRef.current;
      if (!drag || !runtimeRef.current) return;
      const b = runtimeRef.current[drag.id];
      b.dragging = false;
      b.pinned = true; // Stay right where the user dropped it!
      b.action = drag.moved ? 'chirp' : 'idle';
      b.hopVel = drag.moved ? -2.4 : -1.6;
      b.nextActionAt = performance.now() + 2600;
      dragStateRef.current = null;
      syncUI(drag.id);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    // Follow the user into whichever section they visit: 1st baby bird, then mother bird!
    let scrollDebounce: number | null = null;
    let motherFollowTimer: number | null = null;

    const getSectionPerchSpot = (sectionId: string, isSmall: boolean) =>
      getSectionRoamingSpot(sectionId, isSmall);

    const detectCurrentSection = (): string => {
      const marker = window.scrollY + Math.max(180, window.innerHeight * 0.34);
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom) return 'contact';

      let current = 'hero';
      let bestTop = -Infinity;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= marker && el.offsetTop >= bestTop) {
          bestTop = el.offsetTop;
          current = id;
        }
      }
      return current;
    };

    const summonBirdsToSection = (sectionId: string) => {
      if (!runtimeRef.current) return;
      if (motherFollowTimer) {
        window.clearTimeout(motherFollowTimer);
        motherFollowTimer = null;
      }

      const baby = runtimeRef.current[1];

      // 1st: Baby bird (id: 1) flies over right away
      if (baby && !baby.dragging) {
        const ptBaby = getSectionPerchSpot(sectionId, true);
        baby.pinned = false;
        startFlight(baby, performance.now(), ptBaby.x, ptBaby.y);
        syncUI(1);
      }

      // 2nd: Mother bird (id: 0) follows gently right behind
      motherFollowTimer = window.setTimeout(() => {
        if (!runtimeRef.current) return;
        const m = runtimeRef.current[0];
        if (m && !m.dragging) {
          const ptMother = getSectionPerchSpot(sectionId, false);
          m.pinned = false;
          startFlight(m, performance.now(), ptMother.x, ptMother.y);
          syncUI(0);
        }
      }, 650);
    };

    const handleScroll = () => {
      if (scrollDebounce) window.clearTimeout(scrollDebounce);
      scrollDebounce = window.setTimeout(() => {
        const nextSection = detectCurrentSection();
        if (nextSection !== lastSectionId) {
          lastSectionId = nextSection;
          summonBirdsToSection(nextSection);
        }
      }, 240);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    let initialTrackDone = [false, false];
    let rafId = 0;
    const tick = (tNow: number) => {
      const birds = runtimeRef.current;
      if (!birds) return;

      for (let i = 0; i < birds.length; i++) {
        const b = birds[i];
        const dom = birdRefs.current[i];
        if (!dom) continue;

        if (!b.dragging) {
          // Occasional natural eye blink when awake
          if (b.action !== 'sleep' && tNow >= b.nextBlinkAt) {
            if (!b.blinking) {
              b.blinking = true;
              b.nextBlinkAt = tNow + 140;
            } else {
              b.blinking = false;
              b.nextBlinkAt = tNow + 2600 + Math.random() * 3400;
            }
            syncUI(i);
          }

          if (b.action === 'fly') {
            if (tNow < b.flightStart) {
              dom.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0)`;
              continue;
            }
            const p = Math.min(1, (tNow - b.flightStart) / b.flightDuration);
            // Re-lock initial Hero perch after Hero fade-up animation finishes (y: +16px -> 0)
            if (!initialTrackDone[i] && p > 0.35 && lastSectionId === 'hero') {
              const settled = getHeroAnchor();
              const pt = i === 0 ? settled.motherTarget : settled.babyTarget;
              b.targetX = pt.x;
              b.targetY = pt.y;
              initialTrackDone[i] = true;
            }
            const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
            const inv = 1 - ease;
            b.x = inv * inv * b.startX + 2 * inv * ease * b.ctrlX + ease * ease * b.targetX;
            b.y = inv * inv * b.startY + 2 * inv * ease * b.ctrlY + ease * ease * b.targetY;
            if (p >= 1) {
              b.action = 'idle';
              b.nextActionAt = tNow + 1800 + Math.random() * 1900;
              syncUI(i);
            }
          } else {
            // Simple snappy hop gravity
            if (b.hopY < 0 || b.hopVel < 0) {
              b.hopY += b.hopVel;
              b.hopVel += 0.24;
              if (b.action === 'hop' && !b.pinned) {
                const docW = document.documentElement.clientWidth || window.innerWidth;
                b.x = Math.max(16, Math.min(docW - 54, b.x + b.waddleDir * 1.1));
              }
              if (b.hopY >= 0) {
                b.hopY = 0;
                if (b.action === 'hop' && b.waddleStepsLeft > 0) {
                  b.waddleStepsLeft -= 1;
                  b.hopVel = -2.4;
                } else {
                  b.hopVel = 0;
                }
              }
            }

            if (!prefersReduced && tNow >= b.nextActionAt) {
              pickNextAction(i, b, tNow);
            }
          }
        }

        const scaleLift = b.dragging ? 1.12 : 1;
        dom.style.transform = `translate3d(${b.x.toFixed(1)}px, ${(
          b.y + b.hopY
        ).toFixed(1)}px, 0) scale(${scaleLift})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      entryTimers.forEach((id) => window.clearTimeout(id));
      window.cancelAnimationFrame(rafId);
      if (scrollDebounce) window.clearTimeout(scrollDebounce);
      if (motherFollowTimer) window.clearTimeout(motherFollowTimer);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, []);

  const handleBirdPointerDown = (id: number, e: React.PointerEvent<HTMLDivElement>) => {
    const b = runtimeRef.current?.[id];
    if (!b) return;
    e.stopPropagation();
    e.preventDefault();
    playChirp();
    b.dragging = true;
    b.action = 'fly';
    b.hopY = 0;
    b.hopVel = 0;
    dragStateRef.current = {
      id,
      offsetX: e.pageX - b.x,
      offsetY: e.pageY - b.y,
      moved: false,
    };
    setUiStates((prev) => {
      const next = [...prev];
      next[id] = { ...next[id], dragging: true, action: 'fly' };
      return next;
    });
  };

  return (
    <div
      className="hidden sm:block pointer-events-none absolute top-0 left-0 right-0 z-[35]"
      style={{ height: 0, overflow: 'visible' }}
    >
      {BIRD_SPECS.map((spec, idx) => {
        const ui = uiStates[idx];
        return (
          <div
            key={spec.id}
            ref={(el) => {
              birdRefs.current[idx] = el;
            }}
            onPointerDown={(e) => handleBirdPointerDown(spec.id, e)}
            onPointerEnter={() => {
              hoveredRef.current[idx] = true;
              setUiStates((prev) => {
                const next = [...prev];
                next[idx] = { ...next[idx], hovered: true };
                return next;
              });
            }}
            onPointerLeave={() => {
              hoveredRef.current[idx] = false;
              setUiStates((prev) => {
                const next = [...prev];
                next[idx] = { ...next[idx], hovered: false };
                return next;
              });
            }}
            style={{
              width: spec.width,
              height: spec.height,
              touchAction: 'none',
            }}
            className={`pointer-events-auto absolute top-0 left-0 select-none will-change-transform ${
              ui.dragging
                ? 'cursor-grabbing drop-shadow-[0_6px_12px_rgba(0,0,0,0.2)]'
                : 'cursor-grab hover:drop-shadow-[0_3px_6px_rgba(0,0,0,0.14)]'
            }`}
            aria-label={spec.tooltip}
            role="button"
            tabIndex={-1}
          >
            {/* Unflipped status effects (zzz / chirp note) */}
            <BirdOverlays action={ui.action} isSmall={spec.isSmall} />

            {/* Flippable hand-drawn line-art bird SVG */}
            <div
              className="w-full h-full transition-transform duration-150"
              style={{ transform: `scaleX(${ui.facing})` }}
            >
              <HandDrawnBird
                isSmall={spec.isSmall}
                action={ui.action}
                blinking={ui.blinking}
                isDark={isDark}
              />
            </div>

            {/* Glass pill tooltip matching reference ("Pick up the bird" / "Pick up the small one") */}
            {ui.hovered && !ui.dragging && (
              <div className="pointer-events-none absolute top-[calc(100%+6px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-zinc-700/85 dark:bg-zinc-200/90 px-2.5 py-1 text-[11px] font-medium text-white dark:text-zinc-900 shadow-lg backdrop-blur-md">
                {spec.tooltip}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
