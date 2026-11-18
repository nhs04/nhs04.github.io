import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { awards } from "../content.js";
import { Line, Polaroid, Reveal, Script, Tilt, ease } from "../components/ui.jsx";
import { Cinematic, Floaty, Kicker, Rosette, Sparkle, Star, Tape } from "../components/decor.jsx";

const fills = ["#fff8f1", "#f8d7da", "#ecd5b2"];
const offsets = ["md:mt-0", "md:mt-16", "md:mt-4", "md:mt-20", "md:mt-2"];

export default function Awards() {
  const [active, setActive] = useState(0);
  const a = awards[active];

  return (
    <Cinematic id="awards" className="overflow-hidden bg-cherry py-32 text-ivory md:py-44">
      <div className="dots-light pointer-events-none absolute inset-0" />
      <Floaty className="left-[6%] top-[10%] w-8 text-champagne" duration={6}><Star className="w-full" /></Floaty>
      <Floaty className="right-[10%] top-[30%] w-6 text-pink" duration={7}><Sparkle className="w-full" /></Floaty>
      <Floaty className="bottom-[8%] left-[40%] w-5 text-ivory/70" duration={5}><Sparkle className="w-full" /></Floaty>

      <div className="container-x relative">
        <header className="text-center">
          <Reveal className="flex justify-center">
            <Kicker n="06" text="awards" dark />
          </Reveal>
          <h2 className="mt-4 font-display text-[clamp(3.4rem,10vw,9rem)] uppercase leading-[0.85] tracking-[-0.03em]">
            <Line>Distinctions</Line>
          </h2>
          <Script delay={0.3} className="-mt-2 text-[clamp(2.6rem,6vw,5rem)] leading-none text-pink md:-mt-6">&amp; little victories</Script>
        </header>

        {/* hint */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-10 flex items-center justify-center gap-3 font-script text-3xl text-blush md:text-4xl"
        >
          <Sparkle className="animate-twinkle h-4 w-4 text-champagne" />
          hover over each one for more
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} aria-hidden="true">
            <svg viewBox="0 0 24 32" className="h-8 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M12 2 C 4 10, 18 16, 12 28" /><path d="M6 22 L12 29 L17 21" /></svg>
          </motion.span>
        </motion.p>

        {/* rosettes */}
        <div className="mt-8 flex flex-wrap items-start justify-center gap-x-4 gap-y-8 md:mt-10 md:gap-x-8">
          {awards.map((aw, i) => {
            const on = active === i;
            return (
              <motion.button
                key={aw.title}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                initial={{ opacity: 0, y: -80, rotate: -20 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 120, damping: 11, delay: i * 0.1 }}
                aria-pressed={on}
                aria-label={aw.title}
                className={`${offsets[i % offsets.length]} w-[29%] max-w-[170px] sm:w-[150px] md:w-[170px]`}
              >
                <motion.div animate={{ scale: on ? 1.12 : 1, rotate: on ? -6 : 0, y: on ? -8 : 0 }} whileHover={{ rotate: [0, -8, 6, -3, 0] }} transition={{ type: "spring", stiffness: 250, damping: 14 }}>
                  <Rosette fill={fills[i % fills.length]} ring={on ? "#5a0f1e" : "#c1121f"} tail={on ? "#3a0912" : "#5a0f1e"} className={`w-full transition-[filter] duration-500 ${on ? "drop-shadow-[0_20px_25px_rgba(58,9,18,0.55)]" : "drop-shadow-[0_10px_12px_rgba(58,9,18,0.3)]"}`}>
                    <span className="font-display text-xl text-burgundy md:text-2xl">{aw.year}</span>
                    <span className="mt-0.5 max-w-[70%] font-script text-xl leading-none text-cherry md:text-2xl">{aw.short}</span>
                  </Rosette>
                </motion.div>
              </motion.button>
            );
          })}
        </div>

        {/* selected award */}
        <div className="mx-auto mt-16 grid max-w-5xl items-center gap-10 md:mt-24 md:grid-cols-12">
          <div className="mx-auto w-[70%] md:col-span-5 md:w-full">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, rotate: 12, y: 40 }} animate={{ opacity: 1, rotate: -4, y: 0 }} exit={{ opacity: 0, rotate: -14, y: -30 }} transition={{ duration: 0.6, ease }}>
                <Tilt max={10}>
                  <Polaroid src={a.image} label={a.imageCaption} caption={a.imageCaption} shape={a.fit === "contain" ? "rect" : "arch"} tone="champagne" ratio={a.ratio || "aspect-[4/5]"} contain={a.fit === "contain"} position={a.position}>
                    <Tape color="bg-pink/80" className="-top-3 left-1/2 -translate-x-1/2 rotate-3" />
                  </Polaroid>
                </Tilt>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="text-center md:col-span-7 md:text-left">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.5, ease }}>
                <span className="eyebrow inline-block rounded-full bg-ivory px-4 py-2 text-cherry">{a.category} · {a.year}</span>
                <h3 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] tracking-tight">{a.title}</h3>
                <p className="mt-4 font-serif text-2xl italic text-pink">{a.issuer}</p>
                {a.description && <p className="mt-5 max-w-xl font-serif text-xl leading-relaxed text-ivory/85 md:mx-0">{a.description}</p>}
              </motion.div>
            </AnimatePresence>
            <p className="eyebrow mt-10 text-ivory/60">{active + 1} / {awards.length}</p>
          </div>
        </div>
      </div>
    </Cinematic>
  );
}
