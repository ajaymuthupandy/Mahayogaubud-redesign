"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { contact, nav } from "@/data/site";
import { buttonClass } from "./ui/Button";

type Theme = "photo" | "cream" | "dark" | "brown";

// Each section declares data-theme; the header takes that section's own ground,
// so nothing ever shows through it and it never sits on top of content.
const themes: Record<Theme, { bar: string; text: string; logo: "white" | "gold"; cta: "cream" | "brown" }> = {
  photo: { bar: "bg-transparent", text: "text-cream", logo: "white", cta: "cream" },
  cream: { bar: "bg-cream", text: "text-ink", logo: "gold", cta: "brown" },
  dark: { bar: "bg-espresso", text: "text-cream", logo: "gold", cta: "cream" },
  brown: { bar: "bg-brown", text: "text-blush", logo: "white", cta: "cream" },
};

export default function Header() {
  const [theme, setTheme] = useState<Theme>("photo");
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-theme]"));
      const under = (y: number) =>
        sections.find((s) => {
          const r = s.getBoundingClientRect();
          return r.top <= y && r.bottom > y;
        });
      const top = under(36);
      if (top) setTheme(top.dataset.theme as Theme);
      const mid = under(window.innerHeight * 0.5);
      setActive(mid?.id ? `#${mid.id}` : "");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const t = open ? themes.cream : themes[theme];

  return (
    <header className={`fixed inset-x-0 top-0 z-50 h-[var(--header)] transition-colors duration-500 ease-soft ${open ? "bg-transparent" : t.bar}`}>
      <div className="wrap flex h-full items-center justify-between gap-6">
        <a href="#top" aria-label="Mahayoga Ubud, back to top" className="relative z-10 block h-11 w-[150px] shrink-0">
          <Image
            src="/images/brand/logo-white.png"
            alt=""
            fill
            sizes="150px"
            priority
            className={`object-contain object-left transition-opacity duration-500 ${t.logo === "white" ? "opacity-100" : "opacity-0"}`}
          />
          <Image
            src="/images/brand/logo-gold.png"
            alt=""
            fill
            sizes="150px"
            className={`object-contain object-left transition-opacity duration-500 ${t.logo === "gold" ? "opacity-100" : "opacity-0"}`}
          />
        </a>

        <nav aria-label="Main" className={`hidden items-center gap-8 transition-colors duration-500 lg:flex ${t.text}`}>
          {nav.map((n) => {
            const on = active === n.href;
            return (
              <a key={n.href} href={n.href} aria-current={on ? "true" : undefined} className="group relative py-2 text-body tracking-[0.05em]">
                {n.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-current transition-transform duration-500 ease-soft ${
                    on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
          <a href="#book" className={buttonClass(t.cta, "min-h-11 px-6")}>
            Book now
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={`relative z-10 flex min-h-11 items-center gap-3 rounded-full px-4 text-body transition-colors lg:hidden ${t.text}`}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden className="relative block h-3 w-6">
            <span className={`absolute left-0 top-0 h-[2px] w-full rounded-full bg-current transition-transform duration-500 ease-soft ${open ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-current transition-transform duration-500 ease-soft ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at 92% 36px)" }}
            animate={{ clipPath: "circle(150% at 92% 36px)" }}
            exit={{ clipPath: "circle(0% at 92% 36px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 flex flex-col justify-between bg-sand px-[var(--gutter)] pb-10 pt-28 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {[...nav, { href: "#book", label: "Book" }].map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={`py-1 text-[clamp(2.75rem,12vw,4.5rem)] leading-tight ${active === n.href ? "text-brown" : "text-ink"}`}
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <div className="flex flex-col gap-4">
              <a href={contact.booking} target="_blank" rel="noopener" className={buttonClass("brown", "w-full")}>
                Open booking engine
              </a>
              <p className="text-small text-muted">{contact.address.join(", ")}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
