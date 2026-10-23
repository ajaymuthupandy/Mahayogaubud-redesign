"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { idr, spaMenu, waLink, type Treatment } from "@/data/site";
import { Reveal, RevealItem } from "./ui/Reveal";
import { Arrow, buttonClass } from "./ui/Button";
import { scrollHint } from "./ui/scrollHint";

export default function Spa() {
  const [tab, setTab] = useState(spaMenu[0].id);
  const [picked, setPicked] = useState<Treatment | null>(null);
  const group = spaMenu.find((g) => g.id === tab)!;
  const listRef = useRef<HTMLUListElement | null>(null);
  const [hidden, setHidden] = useState(0);

  // How many treatments sit below the visible part of the list (only on short screens).
  const measure = useCallback(() => {
    const ul = listRef.current;
    if (!ul) return setHidden(0);
    const bottom = ul.getBoundingClientRect().bottom;
    setHidden([...ul.children].filter((li) => li.getBoundingClientRect().bottom > bottom + 4).length);
  }, []);
  useEffect(() => {
    const t = setTimeout(measure, 450);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [tab, measure]);

  const message = picked
    ? `Hello Mahayoga Spa, I'd like to reserve the ${picked.name} (${picked.minutes} min, ${idr(picked.price)}). Which times are free?`
    : "Hello Mahayoga Spa, I'd like to reserve a treatment. Which times are free?";

  return (
    <section id="spa" data-theme="dark" className="screen wrap bg-espresso text-cream">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10 fit:min-h-0 fit:flex-1">
        <div className="arch relative aspect-[4/5] overflow-hidden sm:aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:min-h-[600px] fit:min-h-0">
          <AnimatePresence initial={false}>
            <motion.div
              key={group.image}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image src={group.image} alt={`${group.title} at Mahayoga Spa`} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex min-h-0 min-w-0 flex-col gap-5 lg:col-span-7">
          <Reveal className="flex shrink-0 flex-col gap-3">
            <RevealItem as="h2" className="text-title">
              Mahayoga Spa
            </RevealItem>
            <RevealItem as="p" className="max-w-[44ch] text-lead leading-snug short:hidden">
              Balinese rituals with natural ingredients, steps from your villa.
            </RevealItem>
          </Reveal>

          <div role="tablist" aria-label="Treatments" className={`-mx-[var(--gutter)] flex shrink-0 gap-2 overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] ${scrollHint} lg:mx-0 lg:px-0`}>
            {spaMenu.map((g) => {
              const on = g.id === tab;
              return (
                <button
                  key={g.id}
                  role="tab"
                  aria-selected={on}
                  aria-controls="spa-list"
                  onClick={() => setTab(g.id)}
                  className={`relative min-h-11 shrink-0 rounded-full px-5 text-body transition-colors duration-300 ${on ? "bg-gold text-ink" : "bg-cream/10 text-cream hover:bg-cream/20"}`}
                >
                  {on && <motion.span layoutId="spa-tab" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                  <span className="relative">{g.title}</span>
                </button>
              );
            })}
          </div>

          <div id="spa-list" role="tabpanel" className="relative min-h-0 flex-1" data-lenis-prevent>
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={group.id}
                ref={listRef}
                onScroll={measure}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col overflow-y-auto overscroll-contain [scrollbar-width:thin]"
              >
                {group.items.map((t) => {
                  const active = picked?.name === t.name && picked.minutes === t.minutes;
                  return (
                    <li key={`${t.name}-${t.minutes}`}>
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPicked(t)}
                        className={`grid w-full grid-cols-[1fr_auto] items-baseline gap-x-4 rounded-2xl px-4 py-2.5 text-left transition-colors duration-300 sm:grid-cols-[1fr_5.5rem_8.5rem] ${
                          active ? "bg-cream text-ink" : "text-cream hover:bg-cream/10"
                        }`}
                      >
                        <span className="col-start-1 row-start-1 leading-snug">{t.name}</span>
                        <span className={`tnum col-start-1 row-start-2 text-small sm:col-start-2 sm:row-start-1 sm:text-right ${active ? "text-ink" : "text-cream/80"}`}>
                          {t.minutes} min
                        </span>
                        <span className={`tnum col-start-2 row-start-1 text-right sm:col-start-3 ${active ? "text-ink" : "text-blush"}`}>{idr(t.price)}</span>
                        {t.note && <span className={`col-span-full max-w-[60ch] text-small ${active ? "text-ink" : "text-cream/80"}`}>{t.note}</span>}
                      </button>
                    </li>
                  );
                })}
              </motion.ul>
            </AnimatePresence>
            {hidden > 0 && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-20 items-end justify-center bg-[linear-gradient(to_top,var(--espresso)_35%,transparent)]"> {/* taste-skill-ignore: fade over the list's own ground */}
                <button
                  type="button"
                  onClick={() => listRef.current?.scrollBy({ top: listRef.current.clientHeight * 0.8, behavior: "smooth" })}
                  className="pointer-events-auto mb-1 min-h-9 rounded-full bg-cream/10 px-4 text-small text-cream transition-colors hover:bg-cream/20"
                >
                  {hidden} more treatment{hidden === 1 ? "" : "s"} ↓
                </button>
              </div>
            )}
          </div>

          <div className="flex shrink-0 items-center justify-between gap-3 rounded-3xl bg-brown p-2 pl-5 text-blush sm:p-3 sm:pl-6">
            <AnimatePresence mode="wait">
              <motion.p
                key={picked ? picked.name + picked.minutes : "none"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="max-w-[48ch] text-small leading-snug sm:text-body"
              >
                {picked ? (
                  <>
                    {picked.name} <span className="tnum">· {picked.minutes} min · {idr(picked.price)}</span>
                  </>
                ) : (
                  "Tap a treatment to choose it"
                )}
              </motion.p>
            </AnimatePresence>
            <a href={waLink(message)} target="_blank" rel="noopener" className={buttonClass("cream", "group shrink-0")}>
              Reserve <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
