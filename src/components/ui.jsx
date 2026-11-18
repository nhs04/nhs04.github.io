import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];
export const inkEase = [0.65, 0, 0.35, 1];

export function useMedia(query) {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

/* Fade + rise on scroll */
export function Reveal({ children, delay = 0, y = 36, className = "", as = "div" }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, delay, ease }}
    >
      {children}
    </M>
  );
}

/* Masked line that slides up (observes the wrapper so clipping doesn't block it) */
export function Line({ children, delay = 0, className = "" }) {
  return (
    <motion.span
      className={`block overflow-hidden pb-[0.08em] ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
    >
      <motion.span
        className="block"
        variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { duration: 1.2, delay, ease } } }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/* Handwritten text that "writes itself" left → right */
export function Script({ children, className = "", delay = 0, duration = 1.8, sign = false }) {
  return (
    <motion.span
      className={`inline-block ${sign ? "font-sign" : "font-script"} ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
    >
      {/* the wrapper is observed; the inner span is what gets "written" */}
      <motion.span
        className="inline-block"
        variants={{
          hidden: { clipPath: "inset(-40% 100% -40% -10%)" },
          show: { clipPath: "inset(-40% -15% -40% -10%)", transition: { duration, delay, ease: inkEase } },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/* Animated signature with a drawn flourish underneath */
export function Signature({ name, className = "", color = "text-cherry" }) {
  return (
    <div className={`relative inline-block ${color} ${className}`}>
      <Script sign duration={2.4} className="text-[4.5rem] leading-none md:text-[6rem]">
        {name}
      </Script>
      <svg viewBox="0 0 300 40" className="-mt-4 block w-[90%]" fill="none" aria-hidden="true">
        <motion.path
          d="M4 28 C 60 8, 120 36, 180 20 S 270 6, 296 18"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 2, ease: inkEase }}
        />
      </svg>
    </div>
  );
}

/* 3D tilt on hover */
export function Tilt({ children, className = "", max = 9, scale = 1.03, ...rest }) {
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 16 });
  const sry = useSpring(ry, { stiffness: 180, damping: 16 });

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  };
  const leave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      whileHover={{ scale }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

const shapes = {
  rect: "",
  round: "rounded-[28px]",
  arch: "rounded-t-[999px]",
  oval: "rounded-[50%]",
  circle: "rounded-full",
};

const tones = {
  blush: "from-blush-soft via-blush to-pink",
  pink: "from-blush via-pink to-[#e89aa5]",
  cherry: "from-[#d8323e] via-cherry to-cherry-deep",
  champagne: "from-[#fbf1e2] via-[#f3e2c6] to-champagne",
  ivory: "from-cream via-ivory to-blush-soft",
  wine: "from-[#701425] via-burgundy to-wine",
};

/*
  Frame — every photo on the site goes through this.
  Missing / broken `src` shows a styled placeholder with its file name,
  so photos can be added one at a time.
*/
export function Frame({
  src,
  alt = "",
  label = "Your photo",
  shape = "rect",
  tone = "blush",
  className = "",
  hover = true,
  reveal = true,
  position = "center",
  contain = false,
  zoom = 1,
  origin = "center",
  tint = false,
}) {
  const [failed, setFailed] = useState(!src);
  const shapeCls = shapes[shape] ?? shape;
  const dark = tone === "wine" || tone === "cherry";

  return (
    <motion.div
      className={`group/frame relative isolate overflow-hidden ${shapeCls} ${className}`}
      initial={reveal ? { clipPath: "inset(15% 15% 15% 15%)", opacity: 0 } : false}
      whileInView={reveal ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 } : undefined}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.3, ease }}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          draggable={false}
          onError={() => setFailed(true)}
          style={{ objectPosition: position, transform: zoom !== 1 ? `scale(${zoom})` : undefined, transformOrigin: origin, filter: tint ? "saturate(0.88) brightness(1.04) contrast(1.02)" : undefined }}
          className={`absolute inset-0 h-full w-full ${contain ? "bg-cream object-contain p-3" : "object-cover"} transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] ${
            hover ? "group-hover/frame:scale-[1.06]" : ""
          }`}
        />
      ) : (
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br ${tones[tone] ?? tones.blush} transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] ${
            hover ? "group-hover/frame:scale-[1.04]" : ""
          }`}
        >
          <span className={`font-script text-5xl leading-none ${dark ? "text-ivory/50" : "text-cherry/35"}`}>NS</span>
          <span className={`mt-2 max-w-[82%] text-center font-serif text-[15px] italic leading-snug ${dark ? "text-ivory/80" : "text-burgundy/70"}`}>
            {label}
          </span>
          {src && (
            <span className={`mt-1.5 max-w-[85%] truncate text-[8.5px] tracking-[0.2em] uppercase ${dark ? "text-ivory/45" : "text-burgundy/40"}`}>
              {src.replace("/images/", "")}
            </span>
          )}
        </div>
      )}
      {tint && !failed && (
        <>
          {/* blush colour grade: pulls warm tones toward rose while keeping skin natural */}
          <span className="pointer-events-none absolute inset-0 bg-[#f29aae] opacity-[0.4] mix-blend-color" />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cherry/30 via-pink/25 to-blush/50 mix-blend-soft-light" />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blush/25 via-transparent to-pink/20" />
        </>
      )}
    </motion.div>
  );
}

/* Polaroid-style frame with handwritten caption */
export function Polaroid({ src, label, caption, shape = "rect", tone = "blush", ratio = "aspect-[4/5]", className = "", children, captionClass = "text-burgundy", contain = false, position = "center", compact = false }) {
  return (
    <div className={`relative bg-cream shadow-[0_30px_50px_-24px_rgba(90,15,30,0.45)] ${compact ? "p-1 pb-7 md:p-2 md:pb-10" : "p-2.5 pb-12 md:p-3.5 md:pb-16"} ${className}`}>
      {children}
      <Frame src={src} label={label} shape={shape} tone={tone} reveal={false} contain={contain} position={position} className={`${ratio} w-full`} />
      {caption && (
        <p className={`absolute inset-x-2 truncate text-center font-script ${compact ? "bottom-1 text-lg md:bottom-2 md:text-2xl" : "bottom-2 text-2xl md:bottom-3 md:text-[1.9rem]"} ${captionClass}`}>{caption}</p>
      )}
    </div>
  );
}

/* Company / university logo with a monogram fallback */
export function Logo({ src, name, monogram, fill = false, className = "" }) {
  const [failed, setFailed] = useState(!src);
  const words = name.split(/\s+/).filter((w) => /^[A-Z]/.test(w));
  const initials =
    words.length === 1
      ? words[0] === words[0].toUpperCase()
        ? words[0].slice(0, 4)
        : words[0][0]
      : words.map((w) => w[0]).slice(0, 3).join("");

  return (
    <div className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-ivory bg-cream shadow-[0_12px_24px_-10px_rgba(90,15,30,0.4)] ${className}`}>
      {!failed ? (
        <img src={src} alt={`${name} logo`} onError={() => setFailed(true)} className={fill ? "h-full w-full object-cover" : "h-[62%] w-[62%] object-contain"} />
      ) : (
        <span className="font-display text-[0.9em] italic text-cherry">{monogram || initials}</span>
      )}
    </div>
  );
}

export function Arrow({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M6 18L18 6M8 6h10v10" />
    </svg>
  );
}
