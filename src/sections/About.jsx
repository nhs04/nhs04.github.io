import { motion } from "framer-motion";
import { about, site } from "../content.js";
import { Line, Reveal, Script, Signature, ease } from "../components/ui.jsx";
import { Cherry, Floaty, Heart, Kicker, Scallop, Sparkle } from "../components/decor.jsx";

const chipStyles = [
  "bg-cherry text-ivory",
  "bg-blush text-burgundy",
  "bg-ivory text-cherry border border-cherry/40",
  "bg-burgundy text-blush",
  "bg-champagne text-burgundy",
  "bg-pink text-ink",
];

/* A soft, breathing light under the name — Nour Huda, “the light of guidance” */
function NameLight() {
  const rays = Array.from({ length: 16 }, (_, k) => k * 22.5);
  return (
    <Reveal delay={0.6} className="relative mt-4 flex items-center gap-6 md:gap-8">
      <div className="relative h-36 w-36 shrink-0 md:h-44 md:w-44">
        {/* glow */}
        <motion.div
          className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,244,222,1)_0%,rgba(236,213,178,0.75)_28%,rgba(248,215,218,0.35)_52%,rgba(248,215,218,0)_72%)]"
          animate={{ scale: [1, 1.12, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* rays */}
        <svg viewBox="0 0 100 100" className="animate-spin-slower absolute inset-0 h-full w-full" aria-hidden="true">
          {rays.map((deg, k) => (
            <line
              key={deg}
              x1="50" y1={k % 2 ? 22 : 14} x2="50" y2="34"
              stroke={k % 2 ? "#e9c99a" : "#d9a86a"} strokeWidth={k % 2 ? 0.5 : 0.8} strokeLinecap="round"
              transform={`rotate(${deg} 50 50)`} opacity=".9"
            />
          ))}
        </svg>
        {/* the light itself */}
        <motion.div
          className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream shadow-[0_0_25px_10px_rgba(255,236,200,0.95),0_0_60px_25px_rgba(236,213,178,0.6)]"
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <Sparkle className="animate-twinkle absolute right-[14%] top-[16%] h-3 w-3 text-champagne" />
        <Sparkle className="animate-twinkle absolute bottom-[18%] left-[12%] h-2.5 w-2.5 text-champagne [animation-delay:1.2s]" />
      </div>
      <div>
        <p dir="rtl" lang="ar" className="text-4xl leading-tight text-burgundy md:text-5xl" style={{ fontFamily: "'Aref Ruqaa', serif" }}>
          {about.nameArabic}
        </p>
        <p className="mt-1 font-script text-3xl text-cherry md:text-4xl">{about.nameMeaning}</p>
      </div>
    </Reveal>
  );
}

const ICONS = {
  moon: { d: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z", anim: { rotate: [-12, 10, -12] }, dur: 4 },
  code: { d: "M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5.5l-3 13", anim: { x: [0, 2, 0, -2, 0] }, dur: 2.4 },
  matcha: { d: "M4 10h12v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 11h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c-1 1.4 1 2.4 0 3.8M12 3.5c-1 1.4 1 2.4 0 3.8", anim: { y: [0, -2, 0] }, dur: 2.2 },
  sunset: { d: "M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M12 6v2.5M5.2 10.5l1.6 1.4M18.8 10.5l-1.6 1.4", anim: { y: [2, -1, 2] }, dur: 3.6 },
  wave: { d: "M2 11c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5-1M2 16c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5-1", anim: { x: [-2, 2, -2] }, dur: 2.8 },
  plane: { d: "M22 2L11 13M22 2l-7 20-4-9-9-4z", anim: { x: [0, 3, 0], y: [0, -3, 0], rotate: [0, -6, 0] }, dur: 2.6 },
  compass: { d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z", anim: { rotate: [0, 360] }, dur: 8, linear: true },
  globe: { d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18", anim: { rotate: [0, 360] }, dur: 12, linear: true },
  book: { d: "M4 5a2 2 0 0 1 2-2h5v16H6a2 2 0 0 0-2 2zM20 5a2 2 0 0 0-2-2h-5v16h5a2 2 0 0 1 2 2z", anim: { scaleX: [1, 0.82, 1] }, dur: 3 },
  heart: { d: "M12 20s-7-4.4-9.3-8.8C1.2 8 3 4.5 6.4 4.5c2.1 0 3.6 1.2 5.6 3.4 2-2.2 3.5-3.4 5.6-3.4 3.4 0 5.2 3.5 3.7 6.7C19 15.6 12 20 12 20z", anim: { scale: [1, 1.22, 1, 1.12, 1] }, dur: 1.8, fill: true },
  speech: { d: "M4 5h16v10H9.5L5 19v-4H4zM8 9h8M8 12h5", anim: { y: [0, -2, 0], rotate: [0, -4, 0] }, dur: 2.4 },
  star: { d: "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z", anim: { rotate: [0, 18, 0], scale: [1, 1.15, 1] }, dur: 2.6, fill: true },
};

function LoveIcon({ name }) {
  const ic = ICONS[name];
  if (!ic) return null;
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0 sm:h-5 sm:w-5 md:h-6 md:w-6"
      fill={ic.fill ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={ic.fill ? 0 : 1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      animate={ic.anim}
      transition={{ duration: ic.dur, repeat: Infinity, ease: ic.linear ? "linear" : "easeInOut" }}
      aria-hidden="true"
    >
      <path d={ic.d} />
    </motion.svg>
  );
}

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ivory pb-28 pt-24 md:pb-36 md:pt-28">
      <Floaty className="left-[4%] top-[4%] w-7 text-cherry" duration={6}><Sparkle className="w-full" /></Floaty>
      <Floaty className="left-[30%] top-[46%] hidden w-14 lg:block" duration={11}><Cherry className="w-full" /></Floaty>
      <Floaty className="bottom-[14%] right-[10%] w-5 text-pink" duration={7}><Heart className="w-full" /></Floaty>

      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Greeting */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
            <Reveal>
              <Kicker n="01" text="about me" />
            </Reveal>
            <h2 className="mt-4 font-display text-[clamp(3.4rem,8vw,7.5rem)] leading-[0.92] tracking-[-0.03em] text-ink">
              <Line>Hello, I’m</Line>
            </h2>
            <div className="-mt-2">
              <Script delay={0.3} className="whitespace-nowrap text-[clamp(4.6rem,10.5vw,9.5rem)] leading-[0.95] text-cherry">
                {about.name}
              </Script>
            </div>
            <NameLight />
            </div>
          </div>

          {/* Story */}
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-24">
            <div className="space-y-6 font-serif text-[1.3rem] leading-[1.6] text-ink/85 md:text-[1.45rem]">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <p className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-script first-letter:text-[5.5rem] first-letter:leading-[0.8] first-letter:text-cherry" : ""}>{p}</p>
                </Reveal>
              ))}
            </div>
            <div className="mt-10 flex items-center gap-6">
              <span className="font-script text-2xl text-taupe">with love,</span>
              <Signature name={site.signature} />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

/* Obsessions ribbons + favourite things — shown after Education */
export function AboutMore() {
  return (
    <section aria-label="More about me" className="relative bg-ivory pb-28 pt-24 md:pb-40 md:pt-32">
      <Scallop color="var(--color-ivory)" />
      <div className="container-x overflow-hidden">
        {/* favourite things, each with a tiny animated icon */}
        <div>
          <div className="flex flex-col items-center text-center">
            <Script className="text-4xl text-burgundy md:text-5xl">a few of my favourite things</Script>
            <p className="mt-4 max-w-xl font-serif text-xl italic leading-relaxed text-burgundy md:text-2xl">{about.lovesIntro}</p>
          </div>
          <div className="relative mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-2 rounded-[32px] border border-dashed border-cherry/30 bg-blush-soft/50 p-4 sm:gap-3 md:gap-4 md:p-10">
            {about.loves.map((l, i) => (
              <motion.span
                key={l.label}
                whileHover={{ scale: 1.07, rotate: 0, y: -3 }}
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0, rotate: [-3, 2, -2, 3, -1][i % 5] }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 220, damping: 15, delay: i * 0.05 }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-serif text-[0.9rem] italic sm:gap-2 sm:px-4 sm:py-2 sm:text-[1.05rem] shadow-[0_12px_25px_-15px_rgba(90,15,30,0.6)] md:gap-2.5 md:px-5 md:py-2.5 md:text-xl ${/pink/i.test(l.label) ? "bg-pink text-burgundy ring-2 ring-cherry/30" : chipStyles[i % chipStyles.length]}`}
              >
                <LoveIcon name={l.icon} />
                {l.label}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
