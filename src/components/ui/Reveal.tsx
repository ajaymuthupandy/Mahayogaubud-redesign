"use client";

import { motion, type Variants } from "framer-motion";

const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

type Props = { children: React.ReactNode; className?: string; as?: "div" | "ul" | "header" };

/** Staggers the entrance of every <RevealItem> inside it, once, as it enters view. */
export function Reveal({ children, className, as = "div" }: Props) {
  const M = motion[as];
  return (
    <M
      className={className}
      variants={group}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    >
      {children}
    </M>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "p" | "h2" | "h3";
}) {
  const M = motion[as];
  return (
    <M className={className} variants={item} data-reveal>
      {children}
    </M>
  );
}
