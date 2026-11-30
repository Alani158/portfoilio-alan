"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/lib/projects";
import ScreenshotPlaceholder from "./ScreenshotPlaceholder";
import { ArrowUpRight } from "./Icons";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function ProjectCard({ project }: { project: Project }) {
  const prefersReducedMotion = useReducedMotion();
  const heroImage = project.screenshots[0]?.src;

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 group-hover:-translate-y-1 group-hover:border-brand/50 group-hover:shadow-[0_24px_60px_-24px_rgba(45,106,95,0.22)]">
        <div className="absolute left-4 top-4 z-10 rounded-full border border-line bg-paper px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-ink transition-colors duration-200 group-hover:border-brand/40">
          {project.type}
        </div>
        <div className="absolute right-4 top-4 z-10 flex h-10 w-10 rotate-45 scale-75 items-center justify-center rounded-full bg-brand text-paper opacity-0 transition-all duration-300 group-hover:rotate-0 group-hover:scale-100 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>

        <motion.div
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, clipPath: "inset(8% 0% 0% 0%)", scale: 1.04 }
          }
          whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: EASE_OUT }}
        >
          {heroImage ? (
            <div className="relative aspect-[16/10] overflow-hidden rounded-none border-0 bg-panel">
              <Image
                src={heroImage}
                alt={`${project.title} preview`}
                fill
                className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          ) : (
            <ScreenshotPlaceholder
              label={`${project.title} — hero`}
              ratio="aspect-[16/10]"
              className="rounded-none border-0"
            />
          )}
        </motion.div>
      </div>
      <div className="mt-4">
        <h3 className="text-lg font-semibold tracking-tight text-ink transition-colors duration-200 group-hover:text-brand">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-muted">
          {project.category} &nbsp;·&nbsp; {project.tags.slice(0, 2).join(", ")}
        </p>
      </div>
    </Link>
  );
}
