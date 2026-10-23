"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";

type Item = { src: string; alt: string };

export default function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: Item[];
  index: number | null;
  onClose: () => void;
  onIndex: (n: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;

  const go = useCallback(
    (d: number) => {
      if (index === null) return;
      onIndex((index + d + items.length) % items.length);
    },
    [index, items.length, onIndex],
  );

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      prev?.focus();
    };
  }, [isOpen, go, onClose]);

  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[60] flex flex-col bg-espresso/95 text-cream"
          onClick={onClose}
        >
          <div className="wrap flex h-[72px] items-center justify-between" onClick={(e) => e.stopPropagation()}>
            <span className="tnum text-small">
              {index! + 1} / {items.length}
            </span>
            <button ref={closeRef} type="button" onClick={onClose} className="min-h-11 rounded-full bg-cream/10 px-5 transition-colors hover:bg-cream hover:text-ink">
              Close
            </button>
          </div>

          <div className="relative flex-1">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={item.src}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1);
                  else if (info.offset.x > 80) go(-1);
                }}
                onClick={(e) => e.stopPropagation()}
                className="absolute inset-x-[var(--gutter)] inset-y-0 cursor-grab active:cursor-grabbing"
              >
                <Image src={item.src} alt={item.alt} fill sizes="100vw" quality={80} className="pointer-events-none select-none object-contain" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="wrap flex min-h-[88px] items-center justify-between gap-4" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => go(-1)} className="min-h-11 rounded-full bg-cream/10 px-5 transition-colors hover:bg-cream hover:text-ink">
              Previous
            </button>
            <p className="text-center text-small max-sm:hidden">{item.alt}</p>
            <button type="button" onClick={() => go(1)} className="min-h-11 rounded-full bg-cream/10 px-5 transition-colors hover:bg-cream hover:text-ink">
              Next
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
