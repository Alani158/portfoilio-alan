import Link from "next/link";
import { projects } from "@/lib/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import { ArrowUpRight } from "./Icons";

export default function SelectedWork() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="text-sm font-medium text-muted">/SELECTED WORK</p>
            </Reveal>
            <Reveal delay={0.07}>
              <h2 className="mt-2 text-4xl font-extrabold tracking-tight md:text-6xl">
                Featured Projects
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Link
              href="/projects"
              className="group hidden items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-brand md:inline-flex"
            >
              <span>View All Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.09} className={i === 2 ? "md:col-span-2" : ""}>
              <div className={i === 2 ? "mx-auto w-full max-w-xl" : ""}>
                <ProjectCard project={p} />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 md:hidden">
          <Link
            href="/projects"
            className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand/60 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
          >
            <span>View All Work</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

