import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { experience } from "../content.js";
import { Line, Reveal, Script, Tilt, ease } from "../components/ui.jsx";
import { Bow, Floaty, Heart, Kicker, Parallax, Scallop, Sparkle } from "../components/decor.jsx";

function Entry({ e, i }) {
  const left = i % 2 === 0;
  return (
    <div className="relative pl-14 md:pl-28">
      {/* node on the ribbon */}
      <motion.div
        initial={{ scale: 0, rotate: -90 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ type: "spring", stiffness: 200, damping: 12 }}
        className="absolute left-[22px] top-8 z-10 -translate-x-1/2 md:left-10"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cherry font-script text-2xl text-ivory shadow-[0_0_0_7px_rgba(248,215,218,1),0_10px_30px_-5px_rgba(193,18,31,0.6)] md:h-14 md:w-14 md:text-3xl">
          {i + 1}
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 70, rotate: left ? -3 : 3 }}
        whileInView={{ opacity: 1, x: 0, rotate: left ? -0.8 : 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.1, ease }}
        className={`max-w-5xl ${left ? "" : "md:ml-16"}`}
      >
        <Tilt max={3} scale={1.01}>
          <article className="group/card relative grid gap-5 overflow-hidden rounded-[30px] bg-ivory p-4 shadow-[0_40px_60px_-40px_rgba(90,15,30,0.55)] md:grid-cols-[minmax(0,32%)_1fr] md:gap-7 md:p-5">
            {/* faint year */}
            <span className="outline-text pointer-events-none absolute right-5 top-3 hidden font-display text-7xl italic leading-none text-cherry/20 md:block">{e.year}</span>

            {/* logo panel */}
            <div className="relative flex aspect-[16/8] items-center justify-center overflow-hidden rounded-[22px] bg-gradient-to-br from-cream via-blush-soft to-blush md:aspect-auto md:min-h-[190px]">
              <div className="dots-bg absolute inset-0 opacity-40" />
              <div className="absolute inset-2 rounded-[16px] border border-cherry/15" />
              {e.logo ? (
                <img
                  src={e.logo}
                  alt={`${e.company} logo`}
                  draggable={false}
                  className={`relative object-contain drop-shadow-[0_6px_10px_rgba(90,15,30,0.12)] transition-transform duration-700 group-hover/card:scale-105 ${
                    e.logoFill ? "h-[58%] w-auto rounded-full" : e.logoTile ? "h-[64%] w-auto rounded-2xl shadow-[0_10px_25px_-12px_rgba(20,30,40,0.5)]" : "h-auto max-h-[42%] w-[62%] max-w-[62%]"
                  }`}
                />
              ) : (
                <span className="relative px-6 text-center font-display text-2xl italic leading-tight text-burgundy">{e.company}</span>
              )}
            </div>

            <div className="relative px-1 pb-1 md:py-2 md:pr-24">
              <p className="font-script text-2xl text-cherry md:text-[1.7rem]">{e.period}</p>
              <h3 className="mt-0.5 font-display text-3xl leading-[1] tracking-tight text-ink md:text-[2.4rem]">{e.company}</h3>
              <p className="mt-1.5 font-serif text-lg italic text-burgundy">{e.role} · {e.location}</p>
              <ul className="mt-4 space-y-2">
                {e.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[14.5px] leading-relaxed text-ink/80">
                    <Heart className="mt-1 h-3 w-3 shrink-0 text-cherry" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {e.tags.map((t) => (
                  <span key={t} className="eyebrow rounded-full bg-blush px-3 py-1.5 text-[9.5px] text-burgundy">{t}</span>
                ))}
              </div>
            </div>
          </article>
        </Tilt>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  const track = useRef(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 75%", "end 60%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });
  const bowY = useTransform(draw, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative bg-blush pb-32 pt-28 md:pb-44 md:pt-36">
      <Scallop color="var(--color-blush)" />
      <div className="dots-bg pointer-events-none absolute inset-0 opacity-40" />
      <Floaty className="left-[4%] top-[8%] w-8 text-cherry" duration={7}><Sparkle className="w-full" /></Floaty>
      <Floaty className="right-[8%] top-[14%] w-20 text-ivory" duration={10}><Bow className="w-full" /></Floaty>

      <div className="container-x relative">
        <header className="mx-auto max-w-4xl text-center">
          <Reveal className="flex justify-center">
            <Kicker n="04" text="my journey" />
          </Reveal>
          <h2 className="mt-4 font-display text-[clamp(3.4rem,11vw,10rem)] uppercase leading-[0.86] tracking-[-0.03em] text-ink">
            <Line>Career</Line>
          </h2>
          <Script delay={0.3} className="-mt-4 text-[clamp(3rem,8vw,6.5rem)] leading-none text-cherry md:-mt-8">
            chapters
          </Script>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl font-serif text-xl italic text-burgundy md:text-2xl">
              During my undergrad and my master’s, I had the chance to do multiple internships that let me put what I learned in theory into practice.
            </p>
          </Reveal>
        </header>

        <div ref={track} className="relative mx-auto mt-20 max-w-6xl md:mt-24">
          {/* ribbon that draws itself as you scroll */}
          <svg className="pointer-events-none absolute left-[22px] top-0 h-full w-10 -translate-x-1/2 md:left-10 md:w-16" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
            <path d="M50 0 C 95 80, 5 170, 50 250 S 95 420, 50 500 S 5 670, 50 750 S 95 920, 50 1000" fill="none" stroke="rgba(193,18,31,0.15)" strokeWidth="2" strokeDasharray="6 8" vectorEffect="non-scaling-stroke" />
            <motion.path d="M50 0 C 95 80, 5 170, 50 250 S 95 420, 50 500 S 5 670, 50 750 S 95 920, 50 1000" fill="none" stroke="#c1121f" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ pathLength: draw }} />
          </svg>
          {/* little bow that travels with your scroll */}
          <motion.div style={{ top: bowY }} className="pointer-events-none absolute left-[22px] z-20 -translate-x-1/2 -translate-y-1/2 md:left-10">
            <Bow className="w-10 text-cherry md:w-14" />
          </motion.div>

          <div className="mx-auto max-w-6xl space-y-14 md:space-y-16">
            {experience.map((e, i) => (
              <Entry key={e.company + e.period} e={e} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
