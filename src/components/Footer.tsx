import Image from "next/image";
import { contact, nav, waLink } from "@/data/site";
import { Arrow, buttonClass } from "./ui/Button";

const ribbon = [
  "/images/gallery/27_Pool.jpg",
  "/images/gallery/14_Service.jpg",
  "/images/gallery/19_Living.jpg",
  "/images/gallery/07_Bathtube.jpg",
  "/images/resto/oriental-breakfast.jpg",
  "/images/gallery/01_Bedroom.jpg",
  "/images/gallery/12_Service.jpg",
  "/images/gallery/29_Pool.jpg",
  "/images/resto/table.jpg",
  "/images/gallery/23_Living.jpg",
];

// Padding gives every footer link a 44px tap area; the negative margin keeps the spacing as designed.
const linkClass = "-my-3 inline-block py-3 transition-colors hover:text-cream";

export default function Footer() {
  return (
    <footer data-theme="brown" className="overflow-hidden rounded-t-[clamp(28px,4vw,56px)] bg-brown text-blush fit:flex fit:h-[100svh] fit:flex-col">
      {/* A slow ribbon of the place, arched like the gateways */}
      <div aria-hidden className="relative pt-[calc(var(--header)+12px)] fit:min-h-[150px] fit:flex-1">
        <div className="drift flex h-full w-max gap-3 hover:[animation-play-state:paused]">
          {[...ribbon, ...ribbon].map((src, i) => (
            <div key={i} className="arch relative aspect-[3/4] h-[clamp(150px,16vw,230px)] shrink-0 overflow-hidden fit:h-full">
              <Image src={src} alt="" fill sizes="(min-width:1024px) 840px, 240px" className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="wrap grid shrink-0 gap-10 pb-6 pt-[clamp(32px,4vw,56px)] lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <p className="max-w-[12ch] text-title leading-none text-cream">Until we meet in Ubud</p>
          <div className="flex flex-wrap gap-3">
            <a href="#book" className={buttonClass("cream", "group")}>
              Book your villa <Arrow />
            </a>
            <a href={waLink("Hello Mahayoga Ubud")} target="_blank" rel="noopener" className={buttonClass("ghost-light")}>
              WhatsApp us
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:col-span-3 lg:grid-cols-1 lg:content-start">
          <div className="flex flex-col gap-1">
            <span className="text-small text-blush/80">Visit</span>
            <a href={contact.maps} target="_blank" rel="noopener" className={`leading-snug text-cream ${linkClass}`}>
              {contact.address[0]}
              <br />
              {contact.address[1]}
            </a>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-small text-blush/80">Call or message</span>
            <a href={contact.phoneHref} className={`tnum text-cream ${linkClass}`}>
              {contact.phone}
            </a>
            <a href={waLink("Hello Mahayoga Ubud")} target="_blank" rel="noopener" className={`tnum text-cream ${linkClass}`}>
              {contact.whatsapp}
            </a>
          </div>
          <div className="col-span-2 flex flex-col gap-1 sm:col-span-1">
            <span className="text-small text-blush/80">Write</span>
            <a href={`mailto:${contact.email}`} className={`break-words text-cream ${linkClass}`}>
              {contact.email}
            </a>
            <a href={contact.instagram} target="_blank" rel="noopener" className={`text-cream ${linkClass}`}>
              @keenandraubud
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius)] bg-brown-deep lg:col-span-4 lg:aspect-auto lg:min-h-[260px] fit:min-h-0">
          <iframe
            title="Map to Mahayoga Ubud Villa"
            src={contact.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full grayscale-[35%] sepia-[25%]"
          />
        </div>
      </div>

      <div className="wrap shrink-0">
        <div className="flex flex-col gap-4 rounded-t-[var(--radius)] bg-brown-deep px-5 py-4 text-small sm:flex-row sm:items-center sm:justify-between">
          <div className="relative h-9 w-[120px] shrink-0">
            <Image src="/images/brand/logo-white.png" alt="Mahayoga Ubud" fill sizes="120px" className="object-contain object-left" />
          </div>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className={linkClass}>
                {n.label}
              </a>
            ))}
            <a href="#top" className={linkClass}>
              Back to top ↑
            </a>
          </nav>
          <span>© {new Date().getFullYear()} Mahayoga Ubud Villa Spa And Resto</span>
        </div>
      </div>
    </footer>
  );
}
