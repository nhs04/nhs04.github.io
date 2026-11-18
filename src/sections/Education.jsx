import { useState } from "react";
import { motion } from "framer-motion";
import { education } from "../content.js";
import { Frame, Logo, Reveal, Script, Line, ease } from "../components/ui.jsx";
import { Cinematic, Floaty, Kicker, Parallax, Seal, Sparkle, Star } from "../components/decor.jsx";

const tilts = [-4, 5];

function StampCard({ ed, i, front, onFront }) {
  const isFront = front === i;
  return (
    <motion.div
      initial={{ opacity: 0, y: 120, rotate: tilts[i] * 3 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilts[i] }}
      viewport={{ once: true, margin: "-80px" }}
      whileHover={{ rotate: 0, y: -16, scale: 1.02 }}
      transition={{ duration: 1.1, delay: i * 0.15, ease }}
      onClick={() => onFront(i)}
      onMouseEnter={() => onFront(i)}
      style={{ zIndex: isFront ? 20 : 10 }}
      className={`relative w-full max-w-[480px] ${i === 1 ? "md:ml-8 md:mt-28" : ""}`}
    >
      <div className="stamp">
        <div className="relative border border-cherry/25 bg-ivory p-6 text-ink outline outline-1 outline-offset-[-10px] outline-cherry/20 md:p-9">
          <Seal className="absolute -top-10 left-1/2 h-20 w-20 -translate-x-1/2 rotate-12 drop-shadow-[0_8px_10px_rgba(90,15,30,0.4)] md:h-24 md:w-24" />
          <div className="flex items-center justify-between">
            <span className="eyebrow text-cherry">No. 0{i + 1}</span>
            <span className="font-script text-2xl text-burgundy">{ed.period}</span>
          </div>
          <div className="mt-5 grid grid-cols-5 items-center gap-5">
            <div className="col-span-2">
              <Frame src={ed.image} alt={ed.school} label={ed.imageCaption} shape="oval" tone={i ? "champagne" : "pink"} className="aspect-[3/4] w-full" />
              {ed.imageCredit && <p className="mt-2 text-center text-[8px] leading-tight tracking-wide text-taupe/80">{ed.imageCredit}</p>}
            </div>
            <div className="col-span-3">
              <Logo src={ed.logo} name={ed.school} monogram={ed.monogram} fill={ed.logoFill} className="h-14 w-14 text-lg" />
              <h3 className="mt-4 font-display text-[1.9rem] leading-[1] tracking-tight md:text-[2.3rem]">{ed.school}</h3>
              <p className="mt-2 font-serif text-lg italic text-cherry">{ed.degree}</p>
              <p className="eyebrow mt-3 text-taupe">{ed.location}</p>
            </div>
          </div>
          <p className="mt-6 font-serif text-lg leading-relaxed text-ink/80">{ed.description}</p>
          <dl className="mt-6 space-y-0 border-t border-dashed border-cherry/30">
            {ed.details.map((d) => (
              <div key={d.label} className="flex items-baseline justify-between gap-4 border-b border-dashed border-cherry/30 py-3">
                <dt className="eyebrow shrink-0 text-taupe">{d.label}</dt>
                <dd className="text-right font-serif text-[17px] text-burgundy">{d.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-center font-script text-2xl text-cherry/70">with distinction ✦</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Education() {
  const [front, setFront] = useState(1);

  return (
    <Cinematic id="education" className="overflow-hidden bg-burgundy py-32 text-ivory md:py-44">
      <div className="dots-light pointer-events-none absolute inset-0" />
      <Parallax speed={220} axis="x" className="pointer-events-none absolute left-0 top-[42%] whitespace-nowrap">
        <span className="outline-text font-display text-[22vw] italic leading-none text-blush/15">Alma Mater · Alma Mater</span>
      </Parallax>
      <Floaty className="left-[8%] top-[18%] w-6 text-champagne" duration={6}><Star className="w-full" /></Floaty>
      <Floaty className="bottom-[12%] right-[6%] w-8 text-pink" duration={8}><Sparkle className="w-full" /></Floaty>

      <div className="container-x relative">
        <div className="grid items-end gap-6 md:grid-cols-2">
          <div>
            <Reveal>
              <Kicker n="02" text="education" dark />
            </Reveal>
            <h2 className="mt-4 font-display text-[clamp(3.4rem,9vw,8.5rem)] leading-[0.88] tracking-[-0.03em]">
              <Line>Where it</Line>
              <Line delay={0.08}>all <em className="font-serif font-light italic text-pink">began</em></Line>
            </h2>
          </div>
          <Reveal delay={0.2} className="md:pb-4">
            <p className="max-w-md font-serif text-xl italic leading-relaxed text-blush/80 md:ml-auto md:text-2xl">
              Two remarkable universities, two cities I call home, each stamped onto my story.
            </p>
            <Script delay={0.4} className="mt-2 text-4xl text-champagne md:ml-auto md:block md:text-right">Beirut → Montréal</Script>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-col items-center gap-14 md:mt-24 md:flex-row md:items-start md:justify-center md:gap-0">
          {education.map((ed, i) => (
            <StampCard key={ed.school} ed={ed} i={i} front={front} onFront={setFront} />
          ))}
        </div>
      </div>
    </Cinematic>
  );
}
