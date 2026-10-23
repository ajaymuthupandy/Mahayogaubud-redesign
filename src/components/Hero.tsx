"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { contact, heroSlides } from "@/data/site";
import { Arrow, buttonClass } from "./ui/Button";

const HOLD = 5600;

export default function Hero() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    if (reduce) return;
    let t: ReturnType<typeof setInterval> | undefined;
    const start = () => (t = setInterval(() => setI((n) => (n + 1) % heroSlides.length), HOLD));
    const stop = () => t && clearInterval(t);
    const vis = () => (document.hidden ? stop() : start());
    start();
    document.addEventListener("visibilitychange", vis);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", vis);
    };
  }, [reduce]);

  const slide = heroSlides[i];

  return (
    <section
      id="top"
      data-theme="photo"
      ref={ref}
      className="relative h-[100svh] min-h-[560px] overflow-hidden rounded-b-[clamp(28px,4vw,56px)] bg-espresso text-cream"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.12 }}
              animate={{ scale: 1.02 }}
              transition={{ duration: HOLD / 1000 + 1.6, ease: "linear" }}
            >
              <Image
                src={slide.src}
                alt={slide.caption}
                fill
                priority={i === 0}
                quality={80}
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* neutral scrims behind the type only */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-48 bg-[linear-gradient(to_bottom,rgba(20,15,10,0.62),rgba(20,15,10,0.28)_55%,transparent)]" /> {/* taste-skill-ignore: neutral scrim */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(to_top,rgba(20,15,10,0.72),rgba(20,15,10,0.25)_55%,transparent)]" /> {/* taste-skill-ignore: neutral scrim */}

      <motion.div
        style={{ opacity: fade }}
        className="wrap absolute inset-x-0 bottom-0 grid gap-6 pb-[clamp(28px,5vw,56px)] lg:grid-cols-12 lg:items-end"
      >
        <div className="lg:col-span-8">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="text-[clamp(3.25rem,10vw,10rem)] leading-[0.92]"
          >
            Mahayoga
            <br />
            Ubud
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
            className="mt-5 max-w-[34ch] text-lead leading-snug text-cream"
          >
            Private-pool villas, a Balinese spa and an eatery on Jalan Sri Wedari.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
          className="flex flex-col gap-5 lg:col-span-4 lg:items-end"
        >
          <div className="flex items-center gap-3 text-small text-cream" aria-live="polite">
            <span className="flex gap-1.5">
              {heroSlides.map((s, n) => (
                <button
                  key={s.src}
                  type="button"
                  aria-label={`Show photo ${n + 1}: ${s.caption}`}
                  aria-current={n === i ? "true" : undefined}
                  onClick={() => setI(n)}
                  className="group -my-3 py-3"
                >
                  <span
                    className={`block h-[3px] rounded-full bg-cream transition-[width,opacity] duration-700 ease-soft ${n === i ? "w-8 opacity-100" : "w-3 opacity-50 group-hover:opacity-80"}`}
                  />
                </button>
              ))}
            </span>
            <span>{slide.caption}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={contact.booking} target="_blank" rel="noopener" className={buttonClass("cream", "group")}>
              Book your villa <Arrow />
            </a>
            <a href="#villas" className={buttonClass("ghost-light")}>
              Discover
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
