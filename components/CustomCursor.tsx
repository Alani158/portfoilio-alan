"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]';

/**
 * Lightweight custom cursor follower using the theme's accent color.
 * Disabled on touch/coarse-pointer devices and when prefers-reduced-motion is enabled.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    setEnabled(true);

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let visible = false;
    let hovering = false;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        current.x = e.clientX;
        current.y = e.clientY;
        visible = true;
      }

      const el = e.target as Element | null;
      hovering = Boolean(el?.closest(INTERACTIVE_SELECTOR));
    };

    const onMouseLeave = () => {
      visible = false;
    };

    const tick = () => {
      const el = cursorRef.current;
      if (el) {
        current.x += (target.x - current.x) * 0.16;
        current.y += (target.y - current.y) * 0.16;

        const scale = hovering ? 1.65 : 1;
        el.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) scale(${scale})`;
        el.style.opacity = visible ? "1" : "0";
        el.dataset.hover = hovering ? "true" : "false";
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      data-hover="false"
      className="pointer-events-none fixed left-0 top-0 z-[9999] flex h-6 w-6 items-center justify-center rounded-full border border-brand/75 bg-brand/10 opacity-0 transition-[background-color,border-color,opacity] duration-200 will-change-transform data-[hover=true]:border-brand data-[hover=true]:bg-brand/20"
    >
      <span className="h-1 w-1 rounded-full bg-brand/80" />
    </div>
  );
}
