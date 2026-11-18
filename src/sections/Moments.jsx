import { motion } from "framer-motion";
import { moments } from "../content.js";
import { Polaroid, Reveal, Script, ease } from "../components/ui.jsx";
import { Floaty, Heart, Kicker, Scallop, Sparkle, Tape } from "../components/decor.jsx";

/* scattered positions on the board (desktop) */
/* paparazzi: soft camera flashes popping around the section */
const FLASHES = [
  { left: "6%", top: "14%", size: 272, delay: 0.2, dur: 5.5 },
  { left: "88%", top: "10%", size: 204, delay: 2.1, dur: 6.5 },
  { left: "18%", top: "48%", size: 187, delay: 3.4, dur: 7 },
  { left: "82%", top: "42%", size: 306, delay: 1.2, dur: 5 },
  { left: "50%", top: "22%", size: 153, delay: 4.3, dur: 6 },
  { left: "8%", top: "80%", size: 238, delay: 2.8, dur: 6.2 },
  { left: "92%", top: "78%", size: 221, delay: 0.9, dur: 7.4 },
  { left: "60%", top: "88%", size: 170, delay: 3.9, dur: 5.8 },
];

function Flashes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {FLASHES.map((f, k) => (
        <span key={k} className="absolute" style={{ left: f.left, top: f.top }}>
          <span
            className="animate-flash absolute rounded-full bg-[radial-gradient(circle,#fff_0%,#fff_10%,rgba(236,213,178,0.95)_24%,rgba(241,180,188,0.45)_46%,rgba(248,215,218,0)_70%)]"
            style={{ width: f.size, height: f.size, animationDelay: `${f.delay}s`, animationDuration: `${f.dur}s` }}
          />
          <Sparkle
            className="animate-flash absolute h-14 w-14 text-white drop-shadow-[0_0_12px_rgba(236,213,178,1)]"
            style={{ animationDelay: `${f.delay}s`, animationDuration: `${f.dur}s` }}
          />
        </span>
      ))}
    </div>
  );
}

const tilts = [-2, 1.5, -1, 2, -1.5, 1, -2];
const tapes = ["bg-pink/70", "bg-champagne/80", "bg-cherry/40"];

export default function Moments() {

  return (
    <section id="moments" className="relative overflow-x-clip bg-blush-soft pb-28 pt-28 md:pb-40 md:pt-36">
      <Flashes />
      <Scallop color="var(--color-blush-soft)" />
      <div className="dots-bg pointer-events-none absolute inset-0 opacity-60" />
      <Floaty className="right-[4%] top-[6%] w-7 text-cherry" duration={6}><Sparkle className="w-full" /></Floaty>

      <div className="container-x relative">
        <header className="relative grid items-end gap-6 md:grid-cols-2">
          <div>
            <Reveal>
              <Kicker n="07" text="in the field" />
            </Reveal>
            <Script delay={0.2} className="mt-2 text-[clamp(5rem,15vw,13rem)] leading-[0.9] text-cherry">Moments</Script>
          </div>
          <Reveal delay={0.3} className="md:pb-10">
            <p className="max-w-md font-serif text-xl italic leading-relaxed text-burgundy md:ml-auto md:text-2xl">
              Conferences, talks, internships and campus life: the rooms where the work comes alive.
            </p>
          </Reveal>
        </header>

        {/* tidy gallery: neat columns, nothing overlaps */}
        <div className="mx-auto mt-12 max-w-3xl columns-2 gap-4 sm:gap-6 md:mt-16 lg:columns-3 lg:gap-7">
          {moments.map((m, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease }}
              style={{ rotate: tilts[i % tilts.length] }}
              className="relative mb-10 break-inside-avoid md:mb-14"
            >
              <Polaroid src={m.image} label={m.caption} caption={m.caption} tone={["pink", "champagne", "blush"][i % 3]} ratio={m.ratio === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"} position={m.position} contain={m.contain} compact>
                <Tape color={tapes[i % 3]} className={`-top-3 left-1/2 -translate-x-1/2 ${i % 2 ? "rotate-6" : "-rotate-6"}`} />
              </Polaroid>
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#fff_0%,rgba(255,244,222,0.85)_35%,rgba(255,255,255,0)_70%)]"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: [0, 0.95, 0, 0.6, 0] }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, delay: 0.35 + (i % 3) * 0.25, times: [0, 0.12, 0.4, 0.5, 1] }}
              />
              <figcaption className="eyebrow mt-2 text-center text-[8px] text-taupe md:mt-3 md:text-[10px]">{m.place} · {m.year}</figcaption>
            </motion.figure>
          ))}

          {/* handwritten note */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            style={{ rotate: 2 }}
            className="relative mb-10 break-inside-avoid bg-cherry p-4 md:mb-14 md:p-6 text-ivory shadow-[0_25px_40px_-20px_rgba(193,18,31,0.7)]"
          >
            <Tape color="bg-blush/80" className="-top-3 left-8 -rotate-3" />
            <p className="font-script text-2xl leading-[1.05] md:text-4xl">every room taught me something new</p>
            <Heart className="mt-3 h-6 w-6 text-pink" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
