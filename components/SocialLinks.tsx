"use client";

import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/lib/data";
import { ArrowUpRight, GitHubIcon, LinkedInIcon, TwitterIcon, WhatsAppIcon } from "./Icons";

const items = [
  { label: "GitHub", href: profile.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
  { label: "WhatsApp", href: profile.whatsapp, Icon: WhatsAppIcon },
  { label: "Twitter", href: profile.twitter, Icon: TwitterIcon },
];

export default function SocialLinks({
  direction = "row",
  stagger = false,
  delay = 0,
}: {
  direction?: "row" | "col";
  stagger?: boolean;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  const layoutClass =
    direction === "col"
      ? "flex flex-wrap gap-3 md:flex-col md:items-end"
      : "flex flex-wrap gap-3";

  if (!stagger || prefersReducedMotion) {
    return (
      <div className={layoutClass}>
        {items.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            <Icon className="h-4 w-4" />
            {label}
            <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
          </a>
        ))}
      </div>
    );
  }

  return (
    <motion.div
      className={layoutClass}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: 0.08,
          },
        },
      }}
    >
      {items.map(({ label, href, Icon }) => (
        <motion.a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink"
        >
          <Icon className="h-4 w-4" />
          {label}
          <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
        </motion.a>
      ))}
    </motion.div>
  );
}

