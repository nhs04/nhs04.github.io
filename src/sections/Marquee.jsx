import { site } from "../content.js";
import { Sparkle, Heart } from "../components/decor.jsx";

function Track({ words, reverse, className, itemClass, Icon }) {
  return (
    <div className={`absolute left-[-10%] w-[120%] overflow-hidden py-4 md:py-5 ${className}`}>
      <div className={`flex w-max ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
            {[...words, ...words].map((w, i) => (
              <span key={w + i + k} className="flex items-center">
                <span className={`whitespace-nowrap px-6 md:px-9 ${itemClass}`}>{w}</span>
                <Icon className="h-4 w-4 shrink-0" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Two crossing “tapes” of expertise */
export default function Marquee() {
  return (
    <section aria-label="Areas of expertise" className="relative z-20 -my-6 md:-my-8">
      <div className="relative h-56 md:h-72">
      <Track
        words={site.marqueeB}
        reverse
        Icon={Heart}
        className="top-[6%] -rotate-[2deg] bg-blush text-burgundy shadow-[0_20px_40px_-25px_rgba(90,15,30,0.5)]"
        itemClass="font-script text-4xl md:text-5xl"
      />
      <Track
        words={site.marqueeA}
        Icon={Sparkle}
        className="top-[54%] -rotate-[2deg] bg-cherry text-ivory shadow-[0_25px_50px_-25px_rgba(193,18,31,0.9)]"
        itemClass="font-display text-2xl uppercase tracking-[0.06em] md:text-4xl"
      />
      </div>
    </section>
  );
}
