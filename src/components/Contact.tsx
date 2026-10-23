"use client";

import Image from "next/image";
import { useState } from "react";
import { contact, waLink } from "@/data/site";
import { Arrow, buttonClass } from "./ui/Button";
import { Reveal, RevealItem } from "./ui/Reveal";

const field =
  "w-full rounded-2xl bg-sand px-4 py-3 text-ink placeholder:text-muted transition-colors focus:bg-clay focus:outline-none";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const text = `Hello Mahayoga Ubud, this is ${name || "a guest"}${email ? ` (${email})` : ""}. ${msg || "I have a question about staying with you."}`;

  return (
    <section id="contact" data-theme="cream" className="screen wrap">
      <div className="relative overflow-hidden rounded-[clamp(28px,4vw,56px)] max-md:flex max-md:flex-col fit:min-h-0 fit:flex-1">
        <div className="relative h-[62svh] overflow-hidden md:absolute md:inset-0 md:h-auto">
          <div className="absolute inset-0">
            <Image
              src="/images/hero/01_Lobby.jpg"
              alt="A receptionist in Balinese dress greets guests with Om Swastiastu at the Mahayoga lobby"
              fill
              sizes="(min-width:768px) 100vw, 210vw"
              className="object-cover object-[35%_50%] md:max-lg:object-[88%_50%]"
            />
          </div>
        </div>

        <div className="relative flex min-h-[calc(100svh-var(--header)-48px)] items-center justify-end p-[clamp(12px,3vw,48px)] max-md:-mt-20 max-md:min-h-0 fit:h-full fit:min-h-0">
          <Reveal className="flex max-h-full w-full flex-col gap-4 overflow-y-auto rounded-[var(--radius)] bg-cream p-6 sm:p-8 md:w-[460px] short:gap-3 short:py-6">
            <RevealItem as="h2" className="text-[clamp(2.25rem,3.4vw,3rem)] short:text-lead">
              Come and stay
            </RevealItem>
            <RevealItem>
              <a href={contact.maps} target="_blank" rel="noopener" className="group block leading-snug hover:text-brown">
                {contact.address[0]}
                <br />
                {contact.address[1]}
                <span className="mt-1 flex items-center gap-2 text-small text-brown">
                  Get directions <Arrow />
                </span>
              </a>
            </RevealItem>
            <RevealItem>
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
                <dt className="text-muted">Phone</dt>
                <dd className="tnum text-right">
                  <a className="hover:text-brown" href={contact.phoneHref}>{contact.phone}</a>
                </dd>
                <dt className="text-muted">WhatsApp</dt>
                <dd className="tnum text-right">
                  <a className="hover:text-brown" href={waLink("Hello Mahayoga Ubud")} target="_blank" rel="noopener">{contact.whatsapp}</a>
                </dd>
                <dt className="text-muted">Email</dt>
                <dd className="text-right">
                  <a className="hover:text-brown" href={`mailto:${contact.email}`}>{contact.email}</a>
                </dd>
              </dl>
            </RevealItem>
            <RevealItem>
              <form
                className="flex flex-col gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  window.open(waLink(text), "_blank", "noopener");
                }}
              >
                <div className="grid gap-2 sm:grid-cols-2">
                  <label>
                    <span className="sr-only">Name</span>
                    <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" autoComplete="name" required />
                  </label>
                  <label>
                    <span className="sr-only">Email</span>
                    <input className={field} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" autoComplete="email" />
                  </label>
                </div>
                <label>
                  <span className="sr-only">Message</span>
                  <textarea className={`${field} min-h-24 resize-none short:min-h-14`} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Message (optional)" rows={3} />
                </label>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                  <button type="submit" className={buttonClass("brown", "group min-h-[52px] flex-1")}>
                    Send on WhatsApp <Arrow />
                  </button>
                  <a
                    className="-my-3 inline-block py-3 text-small text-brown underline underline-offset-4 hover:text-brown-deep"
                    href={`mailto:${contact.email}?subject=${encodeURIComponent("Stay enquiry")}&body=${encodeURIComponent(text)}`}
                  >
                    or by email
                  </a>
                </div>
              </form>
            </RevealItem>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
