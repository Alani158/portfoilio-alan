import Link from "next/link";
import Reveal from "./Reveal";
import SocialLinks from "./SocialLinks";
import { ArrowUpRight } from "./Icons";
import { profile } from "@/lib/data";

export default function CTASection() {
  return (
    <section className="px-3 pb-20 md:px-6 md:pb-28">
      <div className="mx-auto max-w-site rounded-[2rem] border border-line bg-gradient-to-br from-brand/10 via-paper to-panel px-6 py-20 text-center shadow-[0_25px_70px_-45px_rgba(17,17,17,0.35)] md:py-28">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
            <span
              className={`h-2 w-2 rounded-full ${
                profile.available ? "bg-brand" : "bg-neutral-400"
              }`}
            />
            Available for new project
          </span>
        </Reveal>

        <Reveal delay={0.07}>
          <h2 className="mt-6 text-5xl font-black tracking-[-0.06em] md:text-7xl">
            Have a project
            <span className="mt-2 block text-brand">in mind?</span>
          </h2>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted">
            I build thoughtful digital products with clear structure, modern
            interfaces, and systems that are easy to trust and grow with.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <Link
            href="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand"
          >
            <span>Contact Me</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <div className="mt-10 flex justify-center">
          <SocialLinks stagger delay={0.25} />
        </div>
      </div>
    </section>
  );
}
