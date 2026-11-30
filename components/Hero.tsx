"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "./Icons";
import PortraitPlaceholder from "./PortraitPlaceholder";
import SocialLinks from "./SocialLinks";
import { profile } from "@/lib/data";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function AnimatedWord({
  word,
  className,
}: {
  word: string;
  className: string;
}) {
  return (
    <span className={`inline-block whitespace-nowrap ${className}`}>
      {word.split("").map((char, index) => (
        <motion.span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="inline-block"
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.45, ease: EASE_OUT },
            },
          }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [firstName, ...restName] = profile.name.split(" ");
  const secondName = restName.join(" ");

  return (
    <section className="relative overflow-hidden pb-10 pt-6 md:pb-14 md:pt-8">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 select-none whitespace-nowrap text-[18vw] font-black leading-none tracking-[-0.08em] text-brand/10"
      >
        BUILD
      </div>

      <div className="relative mx-auto max-w-site px-5 md:px-8">
        {/* Name reveal: staggered character-by-character */}
        {prefersReducedMotion ? (
          <h1 className="text-center text-[clamp(2.4rem,9.2vw,6.75rem)] font-black uppercase leading-[0.9] tracking-[-0.06em]">
            <span className="text-outline">{firstName}</span>{" "}
            <span className="text-brand">{secondName}</span>
          </h1>
        ) : (
          <motion.h1
            aria-label={profile.name}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.025 },
              },
            }}
            className="text-center text-[clamp(2.4rem,9.2vw,6.75rem)] font-black uppercase leading-[0.9] tracking-[-0.06em]"
          >
            <AnimatedWord word={firstName} className="text-outline" />{" "}
            <AnimatedWord word={secondName} className="text-brand" />
          </motion.h1>
        )}

        <div className="relative z-10 mt-6 grid items-center gap-8 md:mt-8 md:grid-cols-[1fr_minmax(240px,300px)_1fr] md:gap-6">
          {/* Left: role, supporting introduction, CTAs */}
          <div className="order-2 text-center md:order-1 md:text-left">
            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.35, ease: EASE_OUT }}
              className="text-xl font-bold tracking-tight text-ink md:text-2xl"
            >
              {profile.role}
            </motion.h2>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.44, ease: EASE_OUT }}
              className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted md:mx-0 md:text-base"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.54, ease: EASE_OUT }}
              className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-paper transition-transform hover:translate-y-[-1px]"
              >
                Let&apos;s collaborate <ArrowUpRight />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand"
              >
                View Work
              </Link>
            </motion.div>
          </div>

          {/* Center: portrait entrance + subtle continuous float */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: EASE_OUT }}
            className="order-1 mx-auto w-full max-w-[230px] sm:max-w-[260px] md:order-2 md:max-w-[300px]"
          >
            <div className="animate-hero-float">
              <PortraitPlaceholder />
            </div>
          </motion.div>

          {/* Right: availability, Focus card, staggered social links */}
          <div className="order-3 flex flex-col items-center gap-4 md:items-end">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.42, ease: EASE_OUT }}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-panel px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-muted"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  profile.available ? "bg-brand" : "bg-neutral-400"
                }`}
              />
              {profile.available
                ? "Available for select projects"
                : "Currently booked"}
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.5, ease: EASE_OUT }}
              className="w-full max-w-[19rem] rounded-2xl border border-line bg-panel p-4 text-center shadow-[0_18px_45px_-30px_rgba(17,17,17,0.3)] md:text-left"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-muted">
                Focus
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                Product thinking, polished interfaces, and practical systems
                that help ideas become experiences people trust.
              </p>
            </motion.div>

            <SocialLinks direction="col" stagger delay={0.56} />
          </div>
        </div>
      </div>
    </section>
  );
}
