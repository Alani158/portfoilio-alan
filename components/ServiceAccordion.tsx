"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import { ArrowUpRight } from "./Icons";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

type VisualKind = "frontend" | "fullstack" | "systems" | "strategy";

const services: {
  title: string;
  desc: string;
  points: string[];
  visual: VisualKind;
}[] = [
  {
    title: "Frontend Development",
    desc: "Responsive interfaces that feel sharp, intuitive, and built to convert — from marketing pages to product surfaces.",
    points: [
      "Landing pages & marketing websites",
      "Dashboard and SaaS interfaces",
      "Component-driven UI built with clarity",
    ],
    visual: "frontend",
  },
  {
    title: "Full-Stack Development",
    desc: "End-to-end applications with real functionality behind the interface: auth, data, APIs, and deployment-ready architecture.",
    points: [
      "Next.js application builds",
      "Auth and user flows",
      "Database and API integration",
    ],
    visual: "fullstack",
  },
  {
    title: "Product Design Systems",
    desc: "Design logic turned into scalable front-end systems that stay consistent across screens, states, and content types.",
    points: [
      "Design-to-code execution",
      "Reusable UI patterns",
      "Typography and spacing systems",
    ],
    visual: "systems",
  },
  {
    title: "Web Experience Strategy",
    desc: "A thoughtful approach to structure, hierarchy, and interaction so the final experience feels clean and intentional.",
    points: [
      "Content structure planning",
      "User-flow clarity",
      "Performance and responsiveness",
    ],
    visual: "strategy",
  },
];

function ServiceVisual({
  kind,
  reduced,
}: {
  kind: VisualKind;
  reduced: boolean;
}) {
  const enter = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0 : 0.35, delay: reduced ? 0 : delay, ease: EASE_OUT },
  });

  if (kind === "frontend") {
    return (
      <div aria-hidden="true" className="rounded-lg border border-line bg-paper p-3">
        <div className="mb-3 flex items-center gap-1.5 border-b border-line pb-2">
          <span className="h-1.5 w-1.5 rounded-full bg-brand/40" />
          <span className="h-1.5 w-1.5 rounded-full bg-line" />
          <span className="h-1.5 w-1.5 rounded-full bg-line" />
          <span className="ml-2 h-1.5 w-1/3 rounded-full bg-line" />
        </div>
        <div className="grid grid-cols-[0.7fr_1fr] gap-2">
          <motion.div {...enter(0.04)} className="space-y-1.5 rounded-md bg-brand/10 p-2">
            <div className="h-2 w-3/4 rounded-full bg-brand/50" />
            <div className="h-1.5 w-full rounded-full bg-line" />
            <div className="h-1.5 w-4/5 rounded-full bg-line" />
            <div className="mt-2 h-4 w-1/2 rounded-full bg-brand" />
          </motion.div>
          <motion.div {...enter(0.12)} className="grid grid-cols-2 gap-1.5">
            <div className="h-8 rounded-md border border-line bg-surface" />
            <div className="h-8 rounded-md bg-accent/20" />
            <div className="col-span-2 h-8 rounded-md border border-line bg-surface" />
          </motion.div>
        </div>
      </div>
    );
  }

  if (kind === "fullstack") {
    return (
      <div aria-hidden="true" className="relative flex min-h-[116px] items-center rounded-lg border border-line bg-paper px-4 py-3">
        <motion.div
          initial={reduced ? false : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.38, delay: reduced ? 0 : 0.16, ease: EASE_OUT }}
          className="absolute left-[20%] right-[20%] top-1/2 h-px origin-left bg-brand/35"
        />
        <div className="relative grid w-full grid-cols-3 items-center gap-3">
          {[
            { label: "UI", style: "border-line bg-surface text-ink" },
            { label: "API", style: "border-brand/20 bg-brand/10 text-brand" },
            { label: "DATA", style: "border-line bg-surface text-ink" },
          ].map((node, index) => (
            <motion.div
              key={node.label}
              {...enter(index * 0.12)}
              className={`z-10 flex h-12 w-full items-center justify-center rounded-lg border text-xs font-semibold tracking-[0.12em] shadow-[0_2px_8px_-5px_rgba(17,17,17,0.35)] ${node.style}`}
            >
              {node.label}
            </motion.div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "systems") {
    return (
      <div aria-hidden="true" className="grid min-h-[104px] grid-cols-[auto_1fr] items-center gap-3 rounded-lg border border-line bg-paper p-3">
        <motion.div {...enter(0.04)} className="flex flex-col gap-2">
          <span className="h-3 w-10 rounded-full bg-brand/60" />
          <span className="h-3 w-7 rounded-full bg-accent/70" />
          <span className="h-3 w-9 rounded-full bg-line" />
        </motion.div>
        <div className="grid grid-cols-2 gap-2">
          <motion.div {...enter(0.12)} className="flex h-9 items-center rounded-md border border-line bg-surface px-2">
            <span className="h-2 w-2 rounded-sm bg-brand" />
            <span className="ml-1.5 h-1.5 w-8 rounded-full bg-line" />
          </motion.div>
          <motion.div {...enter(0.2)} className="flex h-9 items-center rounded-md border border-line bg-surface px-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="ml-1.5 h-1.5 w-7 rounded-full bg-line" />
          </motion.div>
          <motion.div {...enter(0.28)} className="col-span-2 flex h-9 items-center rounded-md border border-brand/20 bg-brand/5 px-2">
            <span className="h-2 w-2 rounded-sm bg-brand/70" />
            <span className="ml-1.5 h-1.5 w-12 rounded-full bg-brand/20" />
            <span className="ml-auto h-4 w-8 rounded-full bg-brand/20" />
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="min-h-[104px] rounded-lg border border-line bg-paper px-4 py-5">
      <div className="relative flex items-center justify-between">
        <motion.div
          initial={reduced ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : 0.08, ease: EASE_OUT }}
          className="absolute left-[9%] right-[9%] top-2 h-px origin-left bg-brand/35"
        />
        {[
          { label: "Discover", delay: 0.04 },
          { label: "Shape", delay: 0.18 },
          { label: "Refine", delay: 0.32 },
        ].map((step) => (
          <motion.div key={step.label} {...enter(step.delay)} className="relative flex flex-col items-center gap-2">
            <span className="h-4 w-4 rounded-full border-[3px] border-paper bg-brand ring-1 ring-brand/30" />
            <span className="whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.04em] text-muted">
              {step.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function ServiceAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(1);
  const prefersReducedMotion = useReducedMotion();
  const reduced = Boolean(prefersReducedMotion);

  return (
    <section className="px-3 pb-20 md:px-6 md:pb-28">
      <div className="mx-auto max-w-site rounded-[2rem] border border-line bg-surface px-6 py-14 shadow-[0_25px_70px_-48px_rgba(17,17,17,0.35)] md:px-12 md:py-20">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            /Services
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-[-0.06em] md:text-6xl">
            What I Do
          </h2>
        </Reveal>

        <div className="mt-12">
          {services.map((s, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="border-b border-line last:border-0">
                  <button
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    className="group flex w-full items-center justify-between gap-4 py-6 text-left md:py-8"
                  >
                    <span
                      className={`text-xl font-semibold tracking-tight transition-colors md:text-3xl ${
                        open ? "text-ink" : "text-muted group-hover:text-ink"
                      }`}
                    >
                      {s.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        open
                          ? "rotate-90 border-brand bg-brand text-paper"
                          : "border-line text-ink group-hover:border-brand/50 group-hover:text-brand"
                      }`}
                    >
                      <ArrowUpRight />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <div className={`mb-8 grid gap-8 rounded-[1.5rem] border border-line bg-panel p-6 md:p-8 ${s.visual === "fullstack" || s.visual === "strategy" ? "md:grid-cols-[minmax(0,1fr)_260px]" : "md:grid-cols-[1fr_220px]"}`}>
                          <div>
                            <p className="leading-relaxed text-muted">{s.desc}</p>
                            <ul className="mt-6 space-y-2.5">
                              {s.points.map((pt, ptIndex) => (
                                <motion.li
                                  key={pt}
                                  initial={reduced ? false : { opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{
                                    duration: reduced ? 0 : 0.3,
                                    delay: reduced ? 0 : 0.08 + ptIndex * 0.05,
                                    ease: EASE_OUT,
                                  }}
                                  className="flex items-center gap-3 text-sm text-ink/80"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                                  {pt}
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                          <div className="rounded-[1.25rem] border border-line bg-gradient-to-br from-panel to-paper p-4">
                            <div className="flex h-full min-h-[170px] flex-col justify-between rounded-[1rem] border border-line bg-paper p-4">
                              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                                Approach
                              </span>
                              <ServiceVisual kind={s.visual} reduced={reduced} />
                              <span className="text-xs text-muted">
                                {s.visual === "frontend" && "Clear, responsive interfaces."}
                                {s.visual === "fullstack" && "Connected from screen to data."}
                                {s.visual === "systems" && "Reusable by design."}
                                {s.visual === "strategy" && "A path with purpose."}
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}


