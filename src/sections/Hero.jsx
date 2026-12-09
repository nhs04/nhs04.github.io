import { motion, useReducedMotion } from "framer-motion";
import { site, experience } from "../content.js";
import { Arrow, ease } from "../components/ui.jsx";

const companies = [...new Set(experience.map((e) => e.company))].slice(0, 5);

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay) =>
    reduce ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease } };

  return (
    <section id="top" className="relative overflow-hidden bg-accent-deep pt-28 text-paper md:pt-36">
      <div className="container-x grid items-center gap-12 pb-16 md:grid-cols-12 md:pb-24">
        <div className="md:col-span-7">
          <motion.p {...fade(0)} className="label inline-flex items-center gap-3 text-gold-light">
            <span className="h-px w-8 bg-gold" /> {site.affiliation}
          </motion.p>
          <motion.h1 {...fade(0.05)} className="mt-6 font-display text-[clamp(3.6rem,10vw,7.5rem)] leading-[0.92] tracking-[-0.02em]">
            {site.firstName} {site.lastName}
          </motion.h1>
          <motion.p {...fade(0.1)} className="mt-6 font-display text-[clamp(1.6rem,3vw,2.3rem)] italic leading-snug text-gold-light">
            {site.role}
          </motion.p>
          <motion.div {...fade(0.15)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-[0.95rem] text-accent-deep transition-colors hover:bg-gold-light">
              View my work <Arrow className="h-4 w-4" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-6 py-3 text-[0.95rem] text-paper transition-colors hover:border-gold-light hover:text-gold-light">
              Get in touch
            </a>
          </motion.div>
        </div>

        <motion.div {...fade(0.1)} className="mx-auto w-full max-w-[340px] md:col-span-5 md:max-w-none">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[400px] overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-gradient-to-b from-accent-soft via-[#ecc9c6] to-[#d9a9a8] ring-1 ring-gold/70 ring-offset-8 ring-offset-accent-deep">
            <img
              src={site.heroPortrait}
              alt={`Portrait of ${site.firstName} ${site.lastName}`}
              draggable={false}
              className="absolute left-1/2 top-[7%] h-[160%] w-auto max-w-none -translate-x-1/2 select-none"
            />
          </div>
        </motion.div>
      </div>

      <div className="border-t border-gold/30 bg-wine">
        <div className="container-x flex flex-col gap-3 py-5 md:flex-row md:items-center md:gap-10">
          <p className="label shrink-0 text-gold">Experience at</p>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2 font-display text-[1.3rem] text-paper/85">
            {companies.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
