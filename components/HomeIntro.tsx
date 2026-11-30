"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/lib/data";

const STORAGE_KEY = "portfolio-intro-played";
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function HomeIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [closing, setClosing] = useState(false);
  const finishRef = useRef<() => void>(() => {});

  useEffect(() => {
    const replayEveryLoad = process.env.NODE_ENV === "development";
    if (!replayEveryLoad) {
      try {
        if (window.sessionStorage.getItem(STORAGE_KEY) === "true") {
          document.documentElement.classList.add("intro-seen");
          setVisible(false);
          return;
        }
        window.sessionStorage.setItem(STORAGE_KEY, "true");
      } catch {
        // The intro still runs if browser storage is unavailable.
      }
    }

    const root = document.documentElement;
    const previousOverflow = document.body.style.overflow;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let finished = false;
    let exitTimer = 0;
    let failSafeTimer = 0;
    let escapeTimer = 0;

    root.classList.remove("intro-seen");
    root.classList.add("intro-playing");
    document.body.style.overflow = "hidden";

    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(exitTimer);
      window.clearTimeout(failSafeTimer);
      window.clearTimeout(escapeTimer);
      root.classList.remove("intro-playing");
      root.classList.add("intro-seen");
      document.body.style.overflow = previousOverflow;
      setVisible(false);
    };
    finishRef.current = finish;

    const beginExit = () => setClosing(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        beginExit();
        escapeTimer = window.setTimeout(finish, reduced ? 0 : 650);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    exitTimer = window.setTimeout(beginExit, reduced ? 250 : 1250);
    // If animation or hydration stalls, the page is revealed within 2.4 seconds.
    failSafeTimer = window.setTimeout(finish, reduced ? 900 : 2400);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(exitTimer);
      window.clearTimeout(failSafeTimer);
      window.clearTimeout(escapeTimer);
      root.classList.remove("intro-playing");
      document.body.style.overflow = previousOverflow;
      finishRef.current = () => {};
    };
  }, []);

  if (!visible) return null;

  const [firstName = "ALANI", secondName = "MUJEEB"] = profile.name.toUpperCase().split(" ");
  const reduced = Boolean(prefersReducedMotion);
  const chars = (word: string, offset: number, key: string) =>
    word.split("").map((char, index) => (
      <motion.span
        key={`${key}-${index}`}
        className="inline-block"
        initial={reduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduced ? 0 : 0.42,
          delay: reduced ? 0 : 0.12 + (offset + index) * 0.045,
          ease: EASE_OUT,
        }}
      >
        {char}
      </motion.span>
    ));

  return (
    <motion.div
      id="home-intro"
      data-exiting={closing}
      initial={false}
      animate={closing ? { y: "-100%" } : { y: "0%" }}
      transition={{ duration: reduced ? 0.18 : 0.62, ease: EASE_OUT }}
      onAnimationComplete={() => {
        if (closing) finishRef.current();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-paper text-ink"
    >
      <div className="relative flex w-full flex-col items-center px-5">
        <h1
          aria-hidden="true"
          className="whitespace-nowrap text-[clamp(2rem,9.2vw,6.75rem)] font-black uppercase leading-[0.9] tracking-[-0.06em]"
        >
          <span className="text-outline">{chars(firstName, 0, "first")}</span>
          <span aria-hidden="true" className="inline-block w-[0.28em]" />
          <span className="text-brand">{chars(secondName, firstName.length + 1, "second")}</span>
        </h1>

        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: reduced ? 0 : 0.48,
            delay: reduced ? 0 : 0.76,
            ease: EASE_OUT,
          }}
          className="mt-7 h-px w-[min(72vw,38rem)] origin-center bg-brand/70"
        />
      </div>

      <button
        type="button"
        onClick={() => {
          setClosing(true);
          window.setTimeout(finishRef.current, reduced ? 180 : 650);
        }}
        className="absolute bottom-7 right-6 rounded-full px-3 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-muted transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 md:bottom-9 md:right-10"
      >
        Skip intro
      </button>
    </motion.div>
  );
}

