"use client";

import Image from "next/image";
import { useState } from "react";
import { contact, eatery } from "@/data/site";
import { Reveal, RevealItem } from "./ui/Reveal";
import { Arrow, buttonClass } from "./ui/Button";

// Food photos get the wider slots so the plates are not cropped away.
const grow = [4, 3, 3, 2];

export default function Eatery() {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <section id="eatery" data-theme="cream" className="screen">
      <Reveal className="wrap grid shrink-0 gap-4 pb-[clamp(20px,2.6vw,36px)] lg:grid-cols-12 lg:[align-items:last_baseline]">
        <RevealItem as="h2" className="text-title lg:col-span-5">
          Keenandra Eatery &amp; Coffee
        </RevealItem>
        <RevealItem as="p" className="text-lead leading-snug lg:col-span-5">
          Local and international dishes from breakfast to dinner, with a view.
        </RevealItem>
        <RevealItem className="lg:col-span-2 lg:justify-self-end">
          <a href={contact.instagram} target="_blank" rel="noopener" className={buttonClass("brown", "group")}>
            Our menu <Arrow />
          </a>
        </RevealItem>
      </Reveal>

      <Reveal className="wrap flex fit:min-h-0 fit:flex-1">
        <RevealItem className="w-full">
          <div
            className="flex h-[78svh] flex-col gap-1.5 overflow-hidden rounded-[clamp(28px,4vw,56px)] md:h-[70svh] lg:h-[60svh] lg:flex-row fit:h-full"
            onMouseLeave={() => setHover(null)}
          >
            {[eatery.slice(0, 2), eatery.slice(2)].map((row, r) => (
              <div key={r} className="flex flex-1 gap-1.5 lg:contents">
                {row.map((p, k) => {
                  const n = r * 2 + k;
                  return (
                    <div
                      key={p.src}
                      onMouseEnter={() => setHover(n)}
                      style={{ flexGrow: hover === n ? 6 : grow[n] }}
                      className={`relative basis-0 overflow-hidden transition-[flex-grow] duration-500 ease-soft lg:rounded-[18px] ${
                        n === 3 ? "max-lg:order-first" : ""
                      }`}
                    >
                      <Image
                        src={p.src}
                        alt={p.alt}
                        fill
                        sizes="(min-width:1024px) 65vw, 100vw"
                        className={`object-cover transition-transform duration-[1.2s] ease-soft ${hover === n ? "scale-[1.04]" : ""}`}
                      />
                      {n === 0 && (
                        <>
                          <div aria-hidden className="absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(to_bottom,rgba(20,15,10,0.6),transparent)]" /> {/* taste-skill-ignore: neutral scrim */}
                          <p className="absolute left-6 top-6 max-w-[14ch] text-lead leading-[1.05] text-cream">
                            Locally sourced, cooked fresh
                          </p>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </RevealItem>
      </Reveal>
    </section>
  );
}
