import { useId, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { inkEase } from "./ui.jsx";

/* ───────────── little illustrations ───────────── */

export function Sparkle({ className = "", style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" fill="currentColor" />
    </svg>
  );
}

export function Star({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 1.5l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.6 5.6 21.1 7 14l-5.3-5 7.2-.9z" fill="currentColor" />
    </svg>
  );
}

export function Heart({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 21s-7.5-4.6-10-9.3C.3 8.3 2.2 4 6.2 4c2.4 0 4 1.4 5.8 3.6C13.8 5.4 15.4 4 17.8 4c4 0 5.9 4.3 4.2 7.7C19.5 16.4 12 21 12 21z" fill="currentColor" />
    </svg>
  );
}

export function Bow({ className = "", stroke = "rgba(90,15,30,.55)" }) {
  return (
    <svg viewBox="0 0 120 90" className={className} aria-hidden="true">
      <g stroke={stroke} strokeWidth="1.2" strokeLinejoin="round">
        <path d="M56 46 L38 84 L47 79 L50 88 L62 50 Z" fill="currentColor" />
        <path d="M64 46 L82 84 L73 79 L70 88 L58 50 Z" fill="currentColor" />
        <path d="M60 42 C42 8, 4 10, 8 38 C 6 64, 40 66, 60 42 Z" fill="currentColor" />
        <path d="M60 42 C78 8, 116 10, 112 38 C 114 64, 80 66, 60 42 Z" fill="currentColor" />
        <path d="M58 40 C44 22, 22 22, 20 36" fill="none" />
        <path d="M62 40 C76 22, 98 22, 100 36" fill="none" />
        <ellipse cx="60" cy="43" rx="8.5" ry="10" fill="currentColor" />
      </g>
      <ellipse cx="57" cy="39" rx="2.5" ry="3.5" fill="#fff" opacity=".45" />
    </svg>
  );
}

export function Cherry({ className = "" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M32 58 C36 34, 46 20, 60 10" stroke="#5a7a3a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M62 62 C60 40, 58 26, 60 10" stroke="#5a7a3a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M60 10 C70 0, 88 4, 92 13 C 82 20, 68 19, 60 10 Z" fill="#7d9b55" />
      <circle cx="30" cy="70" r="15" fill="#c1121f" />
      <circle cx="62" cy="74" r="15" fill="#a50e1a" />
      <ellipse cx="24" cy="64" rx="4" ry="5.5" fill="#fff" opacity=".5" />
      <ellipse cx="56" cy="68" rx="4" ry="5.5" fill="#fff" opacity=".45" />
    </svg>
  );
}

export function Doodle({ className = "" }) {
  return (
    <svg viewBox="0 0 120 70" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <motion.path
        d="M4 10 C 30 60, 70 70, 110 40"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: inkEase }}
      />
      <motion.path
        d="M96 30 L111 40 L98 52"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 1.1 }}
      />
    </svg>
  );
}

/* Rosette ribbon award badge */
export function Rosette({ fill = "#fff8f1", ring = "#c1121f", tail = "#5a0f1e", className = "", children }) {
  const petals = Array.from({ length: 18 }, (_, k) => {
    const a = (k / 18) * Math.PI * 2;
    return [100 + 78 * Math.cos(a), 100 + 78 * Math.sin(a)];
  });
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 200 270" className="h-full w-full overflow-visible" aria-hidden="true">
        <polygon points="72,130 102,140 86,262 72,244 56,258" fill={tail} />
        <polygon points="128,130 98,140 114,262 128,244 144,258" fill={ring} />
        {petals.map(([x, y], k) => (
          <circle key={k} cx={x} cy={y} r="22" fill={fill} stroke={ring} strokeOpacity=".25" />
        ))}
        <circle cx="100" cy="100" r="80" fill={fill} />
        <circle cx="100" cy="100" r="66" fill="none" stroke={ring} strokeWidth="1.2" strokeDasharray="2 4" />
        <circle cx="100" cy="100" r="58" fill="none" stroke={ring} strokeOpacity=".35" />
      </svg>
      <div className="absolute inset-x-0 top-0 flex aspect-square flex-col items-center justify-center text-center">{children}</div>
    </div>
  );
}

/* Wax seal with monogram */
export function Seal({ className = "" }) {
  const petals = Array.from({ length: 14 }, (_, k) => {
    const a = (k / 14) * Math.PI * 2;
    return [50 + 40 * Math.cos(a), 50 + 40 * Math.sin(a)];
  });
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {petals.map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r="11" fill="#b0101c" />
      ))}
      <circle cx="50" cy="50" r="42" fill="#c1121f" />
      <circle cx="50" cy="50" r="33" fill="none" stroke="#7d0a14" strokeWidth="1.5" />
      <text x="40" y="62" textAnchor="middle" fontFamily="Bodoni Moda, serif" fontSize="34" fill="#fde0e2">N</text>
      <text x="58" y="66" textAnchor="middle" fontFamily="Italianno, cursive" fontSize="38" fill="#fff8f1">S</text>
    </svg>
  );
}

/* Custom “NS” monogram */
export function Monogram({ className = "", draw = false, sColor = "var(--color-cherry)" }) {
  const t = draw ? { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 1.6, ease: inkEase } } : {};
  return (
    <svg viewBox="0 0 120 120" className={className} aria-label="NS monogram">
      <motion.circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="1" {...t} />
      <circle cx="60" cy="60" r="50.5" fill="none" stroke="currentColor" strokeWidth=".5" opacity=".45" />
      <motion.text
        x="47" y="79" textAnchor="middle" fontFamily="Bodoni Moda, serif" fontSize="58" fill="currentColor"
        initial={draw ? { opacity: 0, y: 8 } : false}
        animate={draw ? { opacity: 1, y: 0 } : undefined}
        transition={{ delay: 0.5, duration: 1 }}
      >
        N
      </motion.text>
      <motion.text
        x="73" y="88" textAnchor="middle" fontFamily="Italianno, cursive" fontSize="66" fill={sColor}
        initial={draw ? { opacity: 0, clipPath: "inset(0 100% 0 0)" } : false}
        animate={draw ? { opacity: 1, clipPath: "inset(0 0% 0 0)" } : undefined}
        transition={{ delay: 0.9, duration: 1.2, ease: inkEase }}
      >
        S
      </motion.text>
      <path d="M96 16c.3 3.2 2.8 5.7 6 6-3.2.3-5.7 2.8-6 6-.3-3.2-2.8-5.7-6-6 3.2-.3 5.7-2.8 6-6z" fill={sColor} />
    </svg>
  );
}

/* Rotating text ring */
export function TextRing({ text, className = "", textClass = "fill-burgundy", reverse = false, fontSize = 10.5 }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 200 200" className={`${reverse ? "animate-spin-slower" : "animate-spin-slow"} pointer-events-none ${className}`} aria-hidden="true">
      <defs>
        <path id={id} d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
      </defs>
      <text className={textClass} style={{ fontFamily: "Jost", fontSize, letterSpacing: "0.28em", textTransform: "uppercase" }}>
        <textPath href={`#${id}`}>{text}</textPath>
      </text>
    </svg>
  );
}

/* Washi tape strip */
export function Tape({ className = "", color = "bg-pink/70" }) {
  return <span className={`absolute z-20 block h-7 w-24 ${color} shadow-sm backdrop-blur-[1px] [mask-image:linear-gradient(90deg,transparent_0,#000_6%,#000_94%,transparent_100%)] ${className}`} />;
}

/* Ribbon banner */
export function Ribbon({ children, className = "" }) {
  return <span className={`ribbon inline-block px-10 py-3 ${className}`}>{children}</span>;
}

/* Section kicker: number + handwritten label */
export function Kicker({ n, text, dark = false, className = "" }) {
  return (
    <p className={`flex items-center gap-3 ${className}`}>
      <span className={`font-display text-sm italic ${dark ? "text-blush" : "text-burgundy"}`}>{n}</span>
      <Sparkle className={`animate-twinkle h-3 w-3 ${dark ? "text-champagne" : "text-cherry"}`} />
      <span className={`font-script text-3xl ${dark ? "text-blush" : "text-cherry"}`}>{text}</span>
    </p>
  );
}

/* ───────────── motion helpers ───────────── */

/* A decorative element that drifts gently forever */
export function Floaty({ children, className = "", duration = 9, delay = 0, y = 18, x = 8, rotate = 10 }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      animate={{ y: [0, -y, 0, y * 0.5, 0], x: [0, x, 0, -x, 0], rotate: [0, rotate, 0, -rotate, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

/* Scroll parallax wrapper; speed is px of travel across the viewport */
export function Parallax({ children, speed = 60, className = "", axis = "y" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const v = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return (
    <motion.div ref={ref} style={axis === "y" ? { y: v } : { x: v }} className={className}>
      {children}
    </motion.div>
  );
}

/* Scalloped edge sitting on top of a section */
export function Scallop({ color }) {
  return <div aria-hidden="true" className="scallop pointer-events-none absolute inset-x-0 top-0 z-10 -translate-y-[calc(100%-1px)]" style={{ "--scallop": color }} />;
}

/* Section that scales up and un-rounds as it enters — a cinematic “card stack” transition */
export function Cinematic({ children, className = "", id }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 15%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [90, 0]);
  return (
    <motion.section ref={ref} id={id} style={{ scale, borderTopLeftRadius: radius, borderTopRightRadius: radius }} className={`relative origin-top ${className}`}>
      {children}
    </motion.section>
  );
}
