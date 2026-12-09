import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];

/* Subtle fade-in on scroll. The only scroll animation on the site. */
export function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  if (reduce) return <M className={className}>{children}</M>;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay, ease }}
    >
      {children}
    </M>
  );
}

/* Section heading: index label + serif title + optional intro */
export function SectionHead({ n, label, title, intro, dark = false, className = "" }) {
  return (
    <Reveal className={`grid gap-6 md:grid-cols-12 ${className}`}>
      <p className={`label flex items-center gap-3 self-start md:col-span-3 md:pt-3 ${dark ? "text-gold-light" : "text-accent"}`}>
        <span className="h-px w-6 bg-gold" />{n} / {label}
      </p>
      <div className="md:col-span-9">
        <h2 className="font-display text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.02] tracking-[-0.01em]">{title}</h2>
        {intro && <p className={`mt-4 max-w-2xl text-lg leading-relaxed ${dark ? "text-white/70" : "text-ink-soft"}`}>{intro}</p>}
      </div>
    </Reveal>
  );
}

export function Img({ src, alt = "", className = "", contain = false, position = "center" }) {
  const [failed, setFailed] = useState(!src);
  return (
    <div className={`relative overflow-hidden bg-mist ${className}`}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          draggable={false}
          onError={() => setFailed(true)}
          style={{ objectPosition: position }}
          className={`absolute inset-0 h-full w-full ${contain ? "object-contain p-3" : "object-cover"}`}
        />
      )}
    </div>
  );
}

/* Company / university logo with an initials fallback */
export function Logo({ src, name, monogram, fill = false, className = "" }) {
  const [failed, setFailed] = useState(!src);
  const initials = monogram || name.split(/\s+/).map((w) => w[0]).slice(0, 3).join("");
  return (
    <div className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-surface ${className}`}>
      {!failed ? (
        <img src={src} alt={`${name} logo`} onError={() => setFailed(true)} className={fill ? "h-full w-full object-cover" : "h-[60%] w-[60%] object-contain"} />
      ) : (
        <span className="text-xs font-medium text-accent">{initials}</span>
      )}
    </div>
  );
}

export function Tag({ children, dark = false }) {
  return (
    <span className={`inline-block rounded-full border px-3 py-1 text-[0.78rem] ${dark ? "border-white/20 text-white/80" : "border-line bg-surface text-ink-soft"}`}>
      {children}
    </span>
  );
}

export function Arrow({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}
