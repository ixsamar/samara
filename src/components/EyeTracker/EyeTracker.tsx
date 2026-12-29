import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { playPop } from '../../utils/sounds';

export function EyeTracker() {
  const squircleRef = useRef<HTMLButtonElement | null>(null);
  const eyesRef = useRef<HTMLSpanElement | null>(null);
  const leftEyeRef = useRef<HTMLSpanElement | null>(null);
  const rightEyeRef = useRef<HTMLSpanElement | null>(null);

  const [blinking, setBlinking] = useState(false);
  const [showBubble, setShowBubble] = useState(false);

  const blinkingRef = useRef(false);
  const pressedRef = useRef(false);
  const bounceVelRef = useRef(0);
  const bounceRef = useRef(0);
  const hideTimerRef = useRef<number | null>(null);
  const blinkTimersRef = useRef<number[]>([]);

  useEffect(() => {
    blinkingRef.current = blinking;
  }, [blinking]);

  const clearBlinkTimers = () => {
    blinkTimersRef.current.forEach((id) => window.clearTimeout(id));
    blinkTimersRef.current = [];
  };

  const triggerBlink = () => {
    clearBlinkTimers();
    setBlinking(true);
    blinkTimersRef.current.push(
      window.setTimeout(() => setBlinking(false), 125),
      window.setTimeout(() => setBlinking(true), 285),
      window.setTimeout(() => setBlinking(false), 415)
    );
  };

  useEffect(() => {
    let lastInteraction = Date.now();
    // Smooth normalized gaze target & current values in [-1, 1]
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let curBlink = 1;
    let curPress = 0;
    let rafId = 0;

    const updateTargetFromPoint = (clientX: number, clientY: number) => {
      const el = squircleRef.current;
      if (!el) return;
      lastInteraction = Date.now();
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const angle = Math.atan2(dy, dx);
      const strength = Math.min(1, Math.hypot(dx, dy) / 160);
      targetX = Math.cos(angle) * strength;
      targetY = Math.sin(angle) * strength;
    };

    const handlePointerMove = (e: PointerEvent) => {
      updateTargetFromPoint(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) updateTargetFromPoint(touch.clientX, touch.clientY);
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      lastInteraction = Date.now();
      targetX = Math.max(-1, Math.min(1, e.gamma / 30));
      targetY = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    };

    // Silky 60/120fps lerp loop driving BOTH the whole squircle body AND eyes in 3D depth
    const animate = () => {
      curX += (targetX - curX) * 0.11;
      curY += (targetY - curY) * 0.11;

      const body = squircleRef.current;
      const eyes = eyesRef.current;
      const leftEye = leftEyeRef.current;
      const rightEye = rightEyeRef.current;

      if (body) {
        const targetPress = pressedRef.current ? 1 : 0;
        curPress += (targetPress - curPress) * 0.28;

        // Subtle springy overshoot bounce when released
        const springForce = -bounceRef.current * 0.22;
        bounceVelRef.current = (bounceVelRef.current + springForce) * 0.72;
        bounceRef.current += bounceVelRef.current;

        const scaleX = 1 - curPress * 0.1 + bounceRef.current * 0.12;
        const scaleY = 1 - curPress * 0.18 - bounceRef.current * 0.12;

        const shiftX = curX * 2.4;
        const shiftY = curY * 2.1 + curPress * 1.4;
        const rotY = curX * 28;
        const rotX = -curY * 28;
        const rotZ = curX * 6 + curY * curX * 4;
        // Subtle organic squircle corner squish matching adenekan.me close-ups
        const tl = 36 - curX * 4 - curY * 4 + curPress * 4;
        const tr = 36 + curX * 4 - curY * 4 + curPress * 4;
        const br = 36 + curX * 4 + curY * 4 + curPress * 4;
        const bl = 36 - curX * 4 + curY * 4 + curPress * 4;

        body.style.transform = `perspective(110px) translate3d(${shiftX.toFixed(
          2
        )}px, ${shiftY.toFixed(2)}px, 0) rotateX(${rotX.toFixed(
          2
        )}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(
          2
        )}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
        body.style.borderRadius = `${tl.toFixed(1)}% ${tr.toFixed(1)}% ${br.toFixed(
          1
        )}% ${bl.toFixed(1)}%`;
      }

      if (eyes) {
        const ex = curX * 4.8;
        const ey = curY * 4.2 + curPress * 0.8;
        const tilt = curX * 9;
        // Squint slightly while held down, blink smoothly otherwise
        const targetBlink = pressedRef.current ? 0.22 : blinkingRef.current ? 0.12 : 1;
        curBlink += (targetBlink - curBlink) * 0.36;
        eyes.style.transform = `translate3d(${ex.toFixed(2)}px, ${ey.toFixed(
          2
        )}px, 8px) rotate(${tilt.toFixed(2)}deg) scaleY(${curBlink.toFixed(3)})`;
      }

      // Subtle perspective foreshortening so the closer eye looks slightly taller/wider
      if (leftEye && rightEye) {
        const leftScale = 1 - curX * 0.12 + Math.abs(curY) * 0.02;
        const rightScale = 1 + curX * 0.12 + Math.abs(curY) * 0.02;
        leftEye.style.transform = `scale(${leftScale.toFixed(3)})`;
        rightEye.style.transform = `scale(${rightScale.toFixed(3)})`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('deviceorientation', handleOrientation, { passive: true });

    // Gentle idle glances when no cursor is moving
    const idleInterval = window.setInterval(() => {
      if (Date.now() - lastInteraction > 2800) {
        const angle = Math.random() * Math.PI * 2;
        const r = 0.45 + Math.random() * 0.5;
        targetX = Math.cos(angle) * r;
        targetY = Math.sin(angle) * r;
      }
    }, 2400);

    // Natural blink every 3.5-6s
    let blinkTimeout: number;
    const scheduleBlink = () => {
      const delay = 3200 + Math.random() * 2800;
      blinkTimeout = window.setTimeout(() => {
        setBlinking(true);
        window.setTimeout(() => {
          setBlinking(false);
          scheduleBlink();
        }, 135);
      }, delay);
    };
    scheduleBlink();

    // Show "I'm watching you." briefly (1.5s) on load with a playful double blink, then hide
    const autoShowTimer = window.setTimeout(() => {
      setShowBubble(true);
      triggerBlink();
      hideTimerRef.current = window.setTimeout(() => setShowBubble(false), 1500);
    }, 900);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('deviceorientation', handleOrientation);
      window.clearInterval(idleInterval);
      window.clearTimeout(blinkTimeout);
      window.clearTimeout(autoShowTimer);
      clearBlinkTimers();
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, []);

  const handlePressStart = () => {
    pressedRef.current = true;
    playPop();
    setShowBubble(true);
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
  };

  const handlePressEnd = () => {
    if (!pressedRef.current) return;
    pressedRef.current = false;
    // Playful squash-and-stretch rebound pop on release!
    bounceVelRef.current = 0.65;
    triggerBlink();
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => setShowBubble(false), 1800);
  };

  return (
    <span className="relative inline-flex items-center align-middle mx-[0.22em] -translate-y-[0.07em]">
      {/* Entire squircle body tilts, shifts & squishes smoothly in 3D like adenekan.me */}
      <button
        ref={squircleRef}
        type="button"
        onPointerDown={handlePressStart}
        onPointerUp={handlePressEnd}
        onPointerCancel={handlePressEnd}
        onMouseEnter={() => {
          setShowBubble(true);
          triggerBlink();
        }}
        onMouseLeave={() => {
          if (pressedRef.current) handlePressEnd();
          setShowBubble(false);
        }}
        onFocus={() => {
          setShowBubble(true);
          triggerBlink();
        }}
        onBlur={() => setShowBubble(false)}
        aria-label="Interactive watching eyes — I'm watching you"
        style={{
          width: '1.08em',
          height: '1.02em',
          borderRadius: '36%',
          transformStyle: 'preserve-3d',
        }}
        className="relative inline-flex items-center justify-center bg-[#9a9a9d] dark:bg-[#6a6a73] cursor-pointer will-change-transform"
      >
        {/* Two tiny vertical white pill eyes moving together with subtle perspective depth */}
        <span
          ref={eyesRef}
          className="inline-flex items-center justify-center will-change-transform"
          style={{ gap: '0.095em' }}
        >
          <span
            ref={leftEyeRef}
            className="block rounded-full bg-white will-change-transform"
            style={{ width: '0.135em', height: '0.26em' }}
          />
          <span
            ref={rightEyeRef}
            className="block rounded-full bg-white will-change-transform"
            style={{ width: '0.135em', height: '0.26em' }}
          />
        </span>
      </button>

      <AnimatePresence>
        {showBubble && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 460, damping: 24 }}
            role="tooltip"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-full mt-2 z-50 whitespace-nowrap rounded-xl bg-[#2563eb] px-3 py-1.5 text-[0.75rem] font-semibold text-white shadow-lg shadow-blue-600/25"
          >
            <span
              className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#2563eb]"
              aria-hidden="true"
            />
            I&apos;m watching you.
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
