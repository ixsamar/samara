import { useEffect, useRef, useState } from 'react';
import { playClick } from '../../utils/sounds';

interface SparkBurst {
  id: number;
  x: number;
  y: number;
}

const LINE_ANGLES = [-205, -165, -125, -85, -45];
const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], [contenteditable="true"], .cursor-pointer';

export function AmbientInteractions() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [bursts, setBursts] = useState<SparkBurst[]>([]);
  const burstIdRef = useRef(0);

  const spawnLines = (x: number, y: number) => {
    const id = ++burstIdRef.current;
    setBursts((prev) => [...prev.slice(-4), { id, x, y }]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 340);
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointerMQ = window.matchMedia('(hover: hover) and (pointer: fine)');
    const isFine = finePointerMQ.matches && !prefersReduced;
    setHasFinePointer(isFine);

    if (isFine) {
      document.documentElement.classList.add('custom-cursor-active');
    }

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let curScale = 1;
    let isPressed = false;
    let isOverInput = false;
    let isOverPointer = false;
    let visible = false;
    let rafId = 0;

    const animateCursor = () => {
      if (isFine && cursorRef.current) {
        curX += (targetX - curX) * 0.5;
        curY += (targetY - curY) * 0.5;
        const targetScale = isPressed ? 0.86 : isOverPointer ? 1.08 : 1;
        curScale += (targetScale - curScale) * 0.3;

        cursorRef.current.style.opacity = visible && !isOverInput ? '1' : '0';
        cursorRef.current.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(
          1
        )}px, 0) scale(${curScale.toFixed(3)})`;
      }
      rafId = window.requestAnimationFrame(animateCursor);
    };

    if (isFine) {
      rafId = window.requestAnimationFrame(animateCursor);
    }

    const handlePointerMove = (e: PointerEvent) => {
      visible = true;
      targetX = e.clientX;
      targetY = e.clientY;

      const el = e.target as HTMLElement | null;
      isOverInput = !!el?.closest('input, textarea, select, [contenteditable="true"]');
      isOverPointer = !!el?.closest('a, button, [role="button"], .cursor-pointer');
    };

    const handlePointerLeaveDoc = () => {
      visible = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      isPressed = true;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isInput = !!target.closest('input, textarea, select');
      if (isInput) return;

      playClick();

      // Subtle 5 small monochrome click lines right near the arrow tip (non-interactive space only)
      if (!prefersReduced && !target.closest(INTERACTIVE_SELECTOR)) {
        spawnLines(e.clientX, e.clientY);
      }
    };

    const handlePointerUp = () => {
      isPressed = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeaveDoc);

    return () => {
      if (isFine) {
        document.documentElement.classList.remove('custom-cursor-active');
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      document.removeEventListener('mouseleave', handlePointerLeaveDoc);
    };
  }, []);

  return (
    <>
      {/* 5 tiny minimal black/white lines popping near the arrow tip on press */}
      {bursts.map((b) => (
        <div
          key={b.id}
          aria-hidden="true"
          className="pointer-events-none fixed z-[90]"
          style={{ left: b.x, top: b.y }}
        >
          {LINE_ANGLES.map((angle) => (
            <span
              key={angle}
              className="ambient-click-line"
              style={{ '--line-angle': `${angle}deg` } as React.CSSProperties}
            />
          ))}
        </div>
      ))}

      {/* Minimal angled arrow cursor (desktop fine-pointer only) */}
      {hasFinePointer && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-[100] will-change-transform opacity-0 transition-opacity duration-150"
          style={{ marginLeft: -3, marginTop: -2 }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="drop-shadow-[0_1px_3px_rgba(0,0,0,0.2)] dark:drop-shadow-[0_1px_4px_rgba(255,255,255,0.2)]"
          >
            <path
              d="M4.2 3.2L18.4 10.6L11.4 12.6L8.2 19.2L4.2 3.2Z"
              className="fill-[#141416] stroke-white dark:fill-white dark:stroke-[#141416]"
              strokeWidth="1.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}
    </>
  );
}
