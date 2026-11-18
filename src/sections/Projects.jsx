import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "../content.js";
import { Arrow, Frame, Line, Reveal, Script, Tilt, ease } from "../components/ui.jsx";
import { Bow, Floaty, Heart, Kicker, Ribbon, Sparkle, Star } from "../components/decor.jsx";

/* each card gets its own personality */
const looks = [
  { card: "bg-cream text-ink border border-blush", sub: "text-cherry", tone: "blush", tilt: -3, layout: "lg:col-span-7 lg:row-span-2", ratio: "aspect-[4/3]" },
  { card: "bg-blush-soft text-ink border border-pink/50", sub: "text-cherry", tone: "blush", tilt: 3, layout: "lg:col-span-5 lg:mt-24", ratio: "aspect-[4/3]" },
  { card: "bg-blush-soft text-ink border border-pink/50", sub: "text-cherry", tone: "blush", tilt: 2, layout: "lg:col-span-5 lg:col-start-2 lg:-mt-10", ratio: "aspect-[4/3]" },
  { card: "bg-cream text-ink border border-blush", sub: "text-cherry", tone: "blush", tilt: -3, layout: "lg:col-span-6 lg:mt-20", ratio: "aspect-[4/3]" },
];

function Card({ p, i, onOpen }) {
  const look = looks[i % looks.length];
  return (
    <motion.div
      initial={{ opacity: 0, y: 100, rotate: look.tilt * 3 }}
      whileInView={{ opacity: 1, y: 0, rotate: look.tilt }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, delay: (i % 2) * 0.12, ease }}
      className={`mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none ${look.layout}`}
    >
      <Tilt max={7} scale={1.03}>
        <motion.button
          layoutId={`card-${i}`}
          onClick={() => onOpen(i)}
          data-cursor="explore"
          style={{ borderRadius: 40 }}
          className={`group relative block w-full overflow-hidden p-3 text-left shadow-[0_40px_70px_-45px_rgba(90,15,30,0.55)] md:p-5 ${look.card}`}
        >
          <motion.div layoutId={`img-${i}`} className="overflow-hidden" style={{ borderRadius: 28 }}>
            <Frame src={p.art} alt={`Illustration of ${p.title}`} label={p.title} tone={look.tone} reveal={false} className={`${look.ratio} w-full`} />
          </motion.div>
          <span className="absolute right-8 top-8 flex h-12 w-12 rotate-12 items-center justify-center rounded-full bg-cherry font-script text-2xl text-ivory shadow-lg transition-transform duration-700 group-hover:rotate-[-12deg] group-hover:scale-110">
            0{i + 1}
          </span>
          <div className="flex items-end justify-between gap-4 px-2 pb-2 pt-6">
            <div>
              <p className={`eyebrow ${look.sub}`}>{p.category}{p.year ? ` · ${p.year}` : ""}</p>
              <motion.h3 layoutId={`title-${i}`} className="mt-2 font-display text-3xl leading-none tracking-tight md:text-[2.1rem]">{p.title}</motion.h3>
              <p className="mt-2 font-serif text-lg italic opacity-80">{p.subtitle}</p>
              {p.badges && <p className="eyebrow mt-3 flex items-center gap-2 text-[10px] opacity-90"><Sparkle className="h-3 w-3" /> award winning</p>}
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-current transition-all duration-500 text-cherry group-hover:rotate-45 group-hover:bg-cherry group-hover:text-ivory">
              <Arrow className="h-5 w-5" />
            </span>
          </div>
        </motion.button>
      </Tilt>
    </motion.div>
  );
}

function Showcase({ i, onClose }) {
  const p = projects[i];
  const look = looks[i % looks.length];
  const [shot, setShot] = useState(0);

  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 md:p-8">
      <motion.div className="absolute inset-0 bg-wine/60 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        layoutId={`card-${i}`}
        style={{ borderRadius: 40 }}
        className="no-scrollbar relative max-h-[92vh] w-full max-w-6xl overflow-y-auto border border-blush bg-ivory text-ink"
        role="dialog"
        aria-modal="true"
        aria-label={p.title}
      >
        <button onClick={onClose} aria-label="Close" className="absolute right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-cherry font-serif text-2xl text-ivory shadow-lg transition-transform duration-500 hover:rotate-90">
          ×
        </button>

        <div className="grid gap-8 p-4 md:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div layoutId={`img-${i}`} className="relative overflow-hidden" style={{ borderRadius: 28 }}>
              <AnimatePresence mode="wait">
                <motion.div key={shot} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                  <Frame src={p.gallery[shot]} label={`screenshot ${shot + 1} of ${p.title}`} tone={look.tone} reveal={false} hover={false} contain className="aspect-[16/11] w-full" />
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <div className="mt-4 flex gap-3">
              {p.gallery.map((g, k) => (
                <button
                  key={g + k}
                  onClick={() => setShot(k)}
                  aria-label={`Show screenshot ${k + 1}`}
                  className={`w-20 overflow-hidden rounded-2xl border-2 transition-all duration-500 md:w-24 ${shot === k ? "border-cherry opacity-100" : "border-transparent opacity-50 hover:opacity-90"}`}
                >
                  <Frame src={g} label="" tone={look.tone} reveal={false} hover={false} contain={p.fit === "contain"} className="aspect-[4/3] w-full" />
                </button>
              ))}
            </div>
          </div>

          <motion.div className="lg:col-span-5 lg:pt-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.8, ease } }} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
            <p className={`eyebrow ${look.sub}`}>{p.category}{p.year ? ` · ${p.year}` : ""}</p>
            <motion.h3 layoutId={`title-${i}`} className="mt-2 font-display text-6xl leading-none tracking-tight md:text-7xl">{p.title}</motion.h3>
            <p className="mt-3 font-serif text-2xl italic opacity-85">{p.subtitle}</p>
            {p.badges && (
              <div className="mt-5 flex flex-wrap gap-2">
                {p.badges.map((b) => (
                  <span key={b} className="eyebrow inline-flex items-center gap-2 rounded-full bg-blush-soft px-4 py-2 text-[10px] text-cherry">
                    <Sparkle className="h-3 w-3" /> {b}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-8 space-y-6">
              {p.sections.map(([k, v]) => (
                <div key={k}>
                  <p className={`font-script text-3xl ${look.sub}`}>{k}</p>
                  <p className="mt-1 font-serif text-lg leading-relaxed opacity-90">{v}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="eyebrow rounded-full border border-current/30 px-3.5 py-2 text-[10px]">{s}</span>
              ))}
            </div>
            {(p.github || p.demo) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.github && <a href={p.github} className="eyebrow inline-flex items-center gap-2 rounded-full bg-cherry px-6 py-3.5 text-ivory transition-transform duration-500 hover:-rotate-2">
                View code <Arrow className="h-4 w-4" />
              </a>}
              {p.demo && <a href={p.demo} className="eyebrow inline-flex items-center gap-2 rounded-full border border-current px-6 py-3.5 transition-transform duration-500 hover:rotate-2">
                Live demo <Arrow className="h-4 w-4" />
              </a>}
            </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(null);

  return (
    <section id="projects" className="relative overflow-hidden bg-cream pb-32 pt-16 md:pb-44">
      <Floaty className="right-[5%] top-[4%] w-24 text-pink" duration={10}><Bow className="w-full" /></Floaty>
      <Floaty className="left-[3%] top-[40%] w-6 text-cherry" duration={6}><Star className="w-full" /></Floaty>
      <Floaty className="bottom-[6%] right-[40%] w-5 text-cherry/60" duration={7}><Heart className="w-full" /></Floaty>

      <div className="container-x">
        <header className="flex flex-col items-center text-center">
          <Reveal>
            <Kicker n="05" text="things I’ve built" />
          </Reveal>
          <Reveal delay={0.1} className="mt-6">
            <Ribbon className="-rotate-2 bg-cherry text-ivory">
              <span className="font-display text-2xl uppercase tracking-[0.08em] md:text-4xl">Selected Projects</span>
            </Ribbon>
          </Reveal>
          <h2 className="sr-only">Selected projects</h2>
          <Reveal delay={0.2}>
            <p className="mt-6 flex items-center gap-2 font-script text-3xl text-burgundy">
              <Sparkle className="h-4 w-4 text-cherry" /> tap a card to explore <Sparkle className="h-4 w-4 text-cherry" />
            </p>
          </Reveal>
        </header>

        <div className="mx-auto mt-16 grid max-w-3xl gap-10 md:mt-20 lg:grid-cols-12 lg:gap-7">
          {projects.map((p, i) => (
            <Card key={p.title} p={p} i={i} onOpen={setOpen} />
          ))}
        </div>

        <div className="mt-20 text-center">
          <Line className="font-display text-[clamp(2rem,5vw,4rem)] italic text-ink/80">…and many more in the making.</Line>
        </div>
      </div>

      <AnimatePresence>{open !== null && <Showcase key={open} i={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
