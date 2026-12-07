import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion();
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let rafId = 0;
    const handlePointerMove = (e: PointerEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setCursorPos({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-subtle opacity-60 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_40%,transparent_100%)]" />

      {/* Top electric violet aurora glow */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.32, 0.44, 0.32],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-48 left-1/4 h-[560px] w-[680px] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[140px]"
      />

      {/* Right subtle rose-lavender glow */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.12, 1],
                opacity: [0.18, 0.28, 0.18],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-[18%] -right-40 h-[520px] w-[520px] rounded-full bg-fuchsia-500/15 blur-[150px]"
      />

      {/* Deep indigo lower glow */}
      <div className="absolute bottom-[-180px] left-1/3 h-[500px] w-[720px] rounded-full bg-indigo-700/15 blur-[160px]" />

      {/* Subtle desktop cursor aura (never interferes with interaction) */}
      {cursorPos && !prefersReducedMotion && (
        <div
          className="fixed h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 transition-opacity duration-500"
          style={{
            left: cursorPos.x,
            top: cursorPos.y,
            background:
              'radial-gradient(circle, rgba(139, 92, 246, 0.14) 0%, rgba(236, 72, 153, 0.05) 38%, transparent 70%)',
          }}
        />
      )}

      {/* Subtle cinematic film grain */}
      <div className="bg-grain absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  );
}
