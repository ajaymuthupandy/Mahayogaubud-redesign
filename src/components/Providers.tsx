"use client";

import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { useEffect } from "react";

// Same query as the `fit` variant in globals.css: every section is exactly one screen.
const FIT = "(min-width: 1024px) and (min-height: 640px)";
// A pause this long between wheel events starts a new gesture (trackpad momentum never pauses).
const GESTURE_GAP = 180;
// A continuous stream this long after a move counts as intent, not momentum.
const HOLD = 1400;

export default function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fit = window.matchMedia(FIT);

    let moving = false;
    let lastWheel = 0;
    let lastMove = 0;

    const tops = () =>
      Array.from(document.querySelectorAll<HTMLElement>("[data-theme]"))
        .map((s) => Math.min(Math.round(s.getBoundingClientRect().top + window.scrollY), lenis.limit))
        .sort((a, b) => a - b);

    const nearest = (list: number[], y: number) =>
      list.reduce((best, v, i) => (Math.abs(v - y) < Math.abs(list[best] - y) ? i : best), 0);

    const goTo = (index: number) => {
      const list = tops();
      const i = Math.max(0, Math.min(index, list.length - 1));
      if (Math.abs(list[i] - lenis.scroll) < 2) return;
      moving = true;
      lenis.scrollTo(list[i], {
        duration: 1.1,
        lock: true,
        force: true,
        onComplete: () => {
          moving = false;
          lastMove = performance.now();
        },
      });
    };
    const step = (dir: number) => {
      const list = tops();
      goTo(nearest(list, lenis.scroll) + dir);
    };

    const lenis = new Lenis({
      lerp: 0.1,
      anchors: { offset: 0, duration: 1.2 },
      // On desktop one wheel gesture moves exactly one section; nested scrollers keep their own wheel.
      virtualScroll: ({ deltaY, event }) => {
        if (!fit.matches || event.type !== "wheel" || event.ctrlKey) return true;
        if (event.composedPath().some((n) => n instanceof HTMLElement && n.hasAttribute("data-lenis-prevent"))) return true;
        if (event.cancelable) event.preventDefault();
        const now = performance.now();
        const fresh = now - lastWheel > GESTURE_GAP;
        lastWheel = now;
        if (moving || Math.abs(deltaY) < 4) return false;
        if (fresh || now - lastMove > HOLD) step(Math.sign(deltaY));
        return false;
      },
    });

    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);

    const onKey = (e: KeyboardEvent) => {
      if (!fit.matches || e.altKey || e.ctrlKey || e.metaKey) return;
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, select, [contenteditable], [role=dialog]")) return;
      if (document.documentElement.style.overflow === "hidden") return;
      const down = e.key === "PageDown" || e.key === "ArrowDown" || (e.key === " " && !e.shiftKey);
      const up = e.key === "PageUp" || e.key === "ArrowUp" || (e.key === " " && e.shiftKey);
      if (down || up) {
        e.preventDefault();
        if (!moving) step(down ? 1 : -1);
      } else if (e.key === "Home" || e.key === "End") {
        e.preventDefault();
        goTo(e.key === "Home" ? 0 : Number.MAX_SAFE_INTEGER);
      }
    };

    // Scrollbar drags and find-in-page scroll freely; settle on the nearest section afterwards.
    let settle: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      clearTimeout(settle);
      settle = setTimeout(() => {
        if (!fit.matches || moving || lenis.isScrolling === "smooth") return;
        if (document.documentElement.style.overflow === "hidden") return;
        const list = tops();
        const i = nearest(list, window.scrollY);
        if (Math.abs(list[i] - window.scrollY) > 2) goTo(i);
      }, 200);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      clearTimeout(settle);
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
