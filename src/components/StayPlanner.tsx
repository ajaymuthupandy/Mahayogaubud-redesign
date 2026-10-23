"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { contact, villas, waLink } from "@/data/site";
import { Reveal, RevealItem } from "./ui/Reveal";
import { Arrow, buttonClass } from "./ui/Button";

const iso = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (s: string, n: number) => {
  const d = new Date(s + "T00:00:00");
  d.setDate(d.getDate() + n);
  return iso(d);
};
const pretty = (s: string) =>
  new Date(s + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" });

function DateField({
  label,
  value,
  min,
  onChange,
}: {
  label: string;
  value: string;
  min?: string;
  onChange: (v: string) => void;
}) {
  return (
    <label
      className="relative flex min-h-[68px] cursor-pointer flex-col justify-center gap-1 rounded-2xl bg-brown-deep px-4 py-3 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-cream"
      onClick={(e) => {
        const input = e.currentTarget.querySelector("input");
        try {
          input?.showPicker();
        } catch {
          input?.focus();
        }
      }}
    >
      <span className="text-small">{label}</span>
      <span className="flex items-center justify-between gap-2 text-lg text-cream">
        {value ? `${pretty(value)} ${value.slice(0, 4)}` : "Choose a date"}
        <svg aria-hidden viewBox="0 0 20 20" className="size-4 shrink-0 opacity-80">
          <rect x="3" y="4.5" width="14" height="12" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M3 8.5h14M7 3v3M13 3v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </span>
      <input
        type="date"
        min={min}
        value={value}
        onChange={(e) => e.target.value && onChange(e.target.value)}
        aria-label={label}
        className="absolute inset-0 size-full cursor-pointer opacity-0 [color-scheme:dark]"
      />
    </label>
  );
}

export default function StayPlanner() {
  const [villa, setVilla] = useState(villas[0].id);
  const [today, setToday] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [guests, setGuests] = useState(2);

  // Dates depend on the visitor's clock, so they are set after hydration.
  useEffect(() => {
    const t = iso(new Date());
    setToday(t);
    setFrom(addDays(t, 14));
    setTo(addDays(t, 17));
  }, []);

  const ready = Boolean(from && to);
  const nights = ready ? Math.max(0, Math.round((+new Date(to) - +new Date(from)) / 86400000)) : 0;
  const v = villas.find((x) => x.id === villa)!;
  const maxGuests = 8;
  const summary = ready
    ? `${v.name}, ${pretty(from)} – ${pretty(to)}, ${nights} night${nights === 1 ? "" : "s"}, ${guests} guest${guests === 1 ? "" : "s"}`
    : v.name;
  const message = `Hello Mahayoga Ubud, I'd like to book the ${v.name} from ${pretty(from)} to ${pretty(to)} (${nights} nights) for ${guests} guests. Could you confirm availability and your best direct rate?`;

  return (
    <section id="book" data-theme="cream" aria-labelledby="book-title" className="screen wrap">
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-12 fit:min-h-0 fit:flex-1">
      <div className="arch relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:col-span-5 lg:aspect-auto lg:min-h-[560px] fit:min-h-0">
        <Image
          src="/images/gallery/28_Pool.jpg"
          alt="Private pool and terrace of a Mahayoga villa under a blue sky"
          fill
          sizes="(min-width:1024px) 85vw, 100vw"
          className="object-cover object-[30%_62%]"
        />
      </div>
      <div className="flex flex-col gap-6 rounded-[var(--radius)] bg-brown px-[clamp(20px,3.4vw,56px)] py-[clamp(24px,3vw,48px)] text-blush lg:col-span-7 fit:min-h-0">
        <Reveal className="flex shrink-0 flex-col gap-3">
          <RevealItem as="h2" className="text-title text-cream">
            <span id="book-title">Book direct, best rate guaranteed</span>
          </RevealItem>
          <RevealItem as="p" className="max-w-[38ch] text-lead leading-snug short:hidden">
            Plan your stay here and we reply on WhatsApp with the rate.
          </RevealItem>
        </Reveal>

        <form
          className="flex flex-col gap-3 fit:min-h-0 fit:flex-1"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(waLink(message), "_blank", "noopener");
          }}
        >
          <div role="radiogroup" aria-label="Villa" className="flex flex-col gap-2 fit:min-h-0 fit:flex-1">
            <div className="grid grid-cols-3 gap-2 fit:min-h-0 fit:flex-1">
              {villas.map((x) => (
                <label
                  key={x.id}
                  className={`group relative flex h-full cursor-pointer flex-col gap-2 rounded-[22px] p-1.5 leading-tight transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-cream ${
                    villa === x.id ? "bg-cream text-ink" : "bg-brown-deep text-blush hover:bg-[#5c3418]"
                  }`}
                >
                  <input
                    type="radio"
                    name="villa"
                    value={x.id}
                    checked={villa === x.id}
                    onChange={() => setVilla(x.id)}
                    className="sr-only"
                  />
                  <span className="arch relative block h-24 overflow-hidden sm:h-36 fit:h-auto fit:min-h-[64px] fit:flex-1">
                    <Image
                      src={x.src}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 18vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-soft group-hover:scale-105"
                    />
                  </span>
                  <span className="truncate px-2 pb-1.5 text-small sm:text-body">{x.name.split(" ")[0]}<span className="max-sm:hidden"> villa</span></span>
                </label>
              ))}
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            <DateField
              label="Check-in"
              value={from}
              min={today || undefined}
              onChange={(v) => {
                setFrom(v);
                if (v >= to) setTo(addDays(v, 1));
              }}
            />
            <DateField label="Check-out" value={to} min={from ? addDays(from, 1) : undefined} onChange={setTo} />
            <div className="flex min-h-[68px] items-center justify-between gap-2 rounded-2xl bg-brown-deep px-4 py-2">
              <div className="flex flex-col gap-1">
                <span className="text-small" id="guests-label">Guests</span>
                <span className="tnum text-lg text-cream" aria-live="polite" aria-labelledby="guests-label">
                  {guests}
                </span>
              </div>
              <div className="flex gap-1">
                {[-1, 1].map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-label={d < 0 ? "One guest fewer" : "One guest more"}
                    disabled={d < 0 ? guests <= 1 : guests >= maxGuests}
                    onClick={() => setGuests((g) => g + d)}
                    className="flex size-11 items-center justify-center rounded-full bg-brown text-xl text-cream transition-[transform,opacity] active:scale-90 disabled:opacity-40"
                  >
                    {d < 0 ? "−" : "+"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={summary}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="text-lg text-cream"
            >
              {summary}
            </motion.p>
          </AnimatePresence>

          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={nights < 1} className={buttonClass("cream", "group disabled:opacity-50")}>
              Ask the rate on WhatsApp <Arrow />
            </button>
            <a href={contact.booking} target="_blank" rel="noopener" className={buttonClass("ghost-light")}>
              Open booking engine
            </a>
          </div>
        </form>
      </div>
      </div>
    </section>
  );
}
