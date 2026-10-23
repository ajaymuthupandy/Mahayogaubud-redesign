"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { categories, gallery, type Category } from "@/data/site";
import { Reveal, RevealItem } from "./ui/Reveal";
import Lightbox from "./Lightbox";
import { scrollHint } from "./ui/scrollHint";

type Span = "big" | "big-r" | "wide" | "full" | "one";

const spanClass: Record<Span, string> = {
  big: "col-span-2 row-span-2",
  "big-r": "col-span-2 row-span-2 md:col-start-3",
  wide: "col-span-2",
  full: "col-span-2 md:col-span-4",
  one: "",
};

// A page of seven fills three rows of four exactly (six rows of two on phones);
// shorter last pages use a pattern that still closes every row.
// On short laptop screens a page holds five (two rows), so no row is squeezed into a strip.
const PAGE = 7;
const SHORT_PAGE = 5;
const SHORT = "(min-width: 1024px) and (max-height: 820px)";
const block = (mirror: boolean): Span[] => [mirror ? "big-r" : "big", "one", "one", "one", "one", "wide", "wide"];
const tails: Record<number, { spans: Span[]; rows: number }> = {
  1: { spans: ["full"], rows: 1 },
  2: { spans: ["wide", "wide"], rows: 1 },
  3: { spans: ["wide", "one", "one"], rows: 1 },
  4: { spans: ["one", "one", "one", "one"], rows: 1 },
  5: { spans: ["big", "one", "one", "one", "one"], rows: 2 },
  6: { spans: ["wide", "wide", "one", "one", "one", "one"], rows: 2 },
};

function layout(n: number, page: number) {
  if (n === PAGE) return { spans: block(page % 2 === 1), rows: 3 };
  return tails[n];
}

export default function Gallery() {
  const [cat, setCat] = useState<Category | "All">("All");
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const [open, setOpen] = useState<number | null>(null);
  const [per, setPer] = useState(PAGE);

  useEffect(() => {
    const mq = window.matchMedia(SHORT);
    const sync = () => {
      setPer(mq.matches ? SHORT_PAGE : PAGE);
      setPage(0);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const filtered = useMemo(() => (cat === "All" ? gallery : gallery.filter((g) => g.cat === cat)), [cat]);
  const pages = Math.ceil(filtered.length / per);
  const shown = filtered.slice(page * per, page * per + per);
  const { spans, rows } = layout(shown.length, page);

  const go = (d: number) => {
    setDir(d);
    setPage((p) => (p + d + pages) % pages);
  };
  const chips: (Category | "All")[] = ["All", ...categories];

  return (
    <section id="gallery" data-theme="cream" className="screen wrap">
      <Reveal className="flex shrink-0 flex-col gap-4 pb-[clamp(16px,2vw,28px)] lg:flex-row lg:items-end lg:justify-between">
        <RevealItem as="h2" className="text-title">
          Inside the villas
        </RevealItem>
        <RevealItem className="flex flex-col gap-3 lg:items-end">
          <div role="tablist" aria-label="Filter photographs" className={`-mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] ${scrollHint} lg:mx-0 lg:flex-wrap lg:px-0`}>
            {chips.map((c) => {
              const active = c === cat;
              const count = c === "All" ? gallery.length : gallery.filter((g) => g.cat === c).length;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCat(c);
                    setPage(0);
                  }}
                  className={`relative min-h-11 shrink-0 rounded-full px-5 text-body transition-colors duration-300 ${
                    active ? "bg-brown text-blush" : "bg-sand text-ink hover:bg-clay"
                  }`}
                >
                  {active && (
                    <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-brown" transition={{ type: "spring", stiffness: 380, damping: 34 }} />
                  )}
                  <span className="relative">
                    {c} <span className="tnum opacity-80">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </RevealItem>
      </Reveal>

      <div className="relative overflow-hidden fit:min-h-0 fit:flex-1">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.ul
            key={`${cat}-${page}`}
            initial={{ opacity: 0, x: dir * 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -48 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ ["--rows" as string]: rows }}
            className="grid size-full grid-flow-dense auto-rows-[44vw] grid-cols-2 gap-1.5 md:auto-rows-[clamp(150px,23svh,260px)] md:grid-cols-4 fit:grid-rows-[repeat(var(--rows),minmax(0,1fr))]"
          >
            {shown.map((g, n) => (
              <li key={g.src} className={`relative overflow-hidden rounded-[18px] ${spanClass[spans[n]]}`}>
                <button
                  type="button"
                  onClick={() => setOpen(page * per + n)}
                  className="group absolute inset-0 block size-full cursor-zoom-in"
                  aria-label={`Open photo: ${g.alt}`}
                >
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes={spans[n] === "one" ? "(min-width:1024px) 25vw, (min-width:768px) 38vw, 70vw" : "(min-width:1024px) 50vw, (min-width:768px) 75vw, 140vw"}
                    className="object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.06]"
                  />
                </button>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>

      {pages > 1 && (
        <div className="flex shrink-0 items-center justify-between gap-4 pt-3">
          <span className="tnum text-small text-muted" aria-live="polite">
            {page * per + 1}–{page * per + shown.length} of {filtered.length}
          </span>
          <div className="flex gap-2">
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => go(d)}
                aria-label={d < 0 ? "Previous photographs" : "Next photographs"}
                className="flex size-11 items-center justify-center rounded-full bg-sand text-ink transition-[background-color,color,transform] hover:bg-brown hover:text-blush active:scale-90"
              >
                <svg aria-hidden viewBox="0 0 20 20" className={`size-4 ${d < 0 ? "rotate-180" : ""}`}>
                  <path d="M3 10h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      )}

      <Lightbox items={filtered} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}
