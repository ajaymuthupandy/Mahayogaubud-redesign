"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { contact, villas } from "@/data/site";
import { Reveal, RevealItem } from "./ui/Reveal";
import { Arrow } from "./ui/Button";

export default function Villas() {
  return (
    <section id="villas" data-theme="cream" className="screen wrap">
      <Reveal className="grid shrink-0 gap-4 pb-[clamp(20px,2.6vw,36px)] lg:grid-cols-12 lg:[align-items:last_baseline]">
        <RevealItem as="h2" className="text-title lg:col-span-7">
          Three villas, each with its own pool
        </RevealItem>
        <RevealItem as="p" className="max-w-[44ch] text-lead leading-snug lg:col-span-5">
          Teak furniture, open-air living and a private pool behind every door.
        </RevealItem>
      </Reveal>

      <Reveal as="ul" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 fit:min-h-0 fit:flex-1">
        {villas.map((v, n) => (
          <RevealItem as="li" key={v.id} className={`fit:min-h-0 ${n === 2 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
            <a
              href={contact.booking}
              target="_blank"
              rel="noopener"
              className="group flex h-full flex-col rounded-[var(--radius)] bg-sand p-2 transition-colors duration-500 ease-soft hover:bg-clay"
            >
              {/* taste-skill-ignore: radius morph, not a border */}
              <div className={`arch relative aspect-[5/4] overflow-hidden transition-[border-radius] duration-700 ease-soft group-hover:rounded-[var(--radius)] sm:aspect-[3/4] lg:aspect-[4/5] fit:aspect-auto fit:min-h-0 fit:flex-1 ${n === 2 ? "sm:max-lg:aspect-[16/8]" : ""}`}>
                <motion.div className="absolute inset-0" whileHover={{ scale: 1.06 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>
                  <Image
                    src={v.src}
                    alt={v.name}
                    fill
                    sizes="(min-width:1024px) 45vw, (min-width:640px) 80vw, 170vw"
                    className="object-cover"
                  />
                </motion.div>
                <span className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-cream/90 px-4 py-2 text-small text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100 max-lg:hidden">
                  Check availability
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2 px-4 pb-3 pt-4 fit:flex-none">
                <h3 className="text-lead leading-[1.05]">{v.name}</h3>
                <p className="max-w-[40ch] text-ink">{v.line}</p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                  <ul className="flex flex-wrap gap-2">
                    {v.tags.map((t) => (
                      <li key={t} className="rounded-full bg-cream px-3 py-1 text-small text-ink">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brown text-blush transition-transform duration-500 ease-soft group-hover:-rotate-45">
                    <Arrow />
                    <span className="sr-only">Book {v.name}</span>
                  </span>
                </div>
              </div>
            </a>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
