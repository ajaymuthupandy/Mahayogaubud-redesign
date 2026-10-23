import type { AnchorHTMLAttributes } from "react";

type Tone = "brown" | "cream" | "blush" | "ghost-light" | "ghost-dark";

const tones: Record<Tone, string> = {
  brown: "bg-brown text-blush hover:bg-brown-deep",
  cream: "bg-cream text-ink hover:bg-blush",
  blush: "bg-blush text-brown-deep hover:bg-cream",
  "ghost-light": "text-cream ring-1 ring-inset ring-cream/70 hover:bg-cream hover:text-ink",
  "ghost-dark": "text-ink ring-1 ring-inset ring-ink/60 hover:bg-ink hover:text-cream",
};

export const buttonClass = (tone: Tone = "brown", extra = "") =>
  `inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 text-body tracking-[0.04em] transition-[background-color,color,transform] duration-300 ease-soft active:scale-[0.97] ${tones[tone]} ${extra}`;

export function Button({
  tone = "brown",
  className = "",
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { tone?: Tone }) {
  return (
    <a className={buttonClass(tone, className)} {...rest}>
      {children}
    </a>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={`size-4 transition-transform duration-300 ease-soft group-hover:translate-x-1 ${className}`}>
      <path d="M3 10h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
