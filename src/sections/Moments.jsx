import { moments } from "../content.js";
import { Img, Reveal, SectionHead } from "../components/ui.jsx";

export default function Moments() {
  return (
    <section id="moments" className="bg-cream py-24 md:py-32">
      <div className="container-x">
        <SectionHead n="07" label="Moments" title="In the field" intro="Conferences, talks, internships and campus life." />
        <div className="mt-14 columns-2 gap-4 md:columns-3 md:gap-6">
          {moments.map((m, i) => (
            <Reveal as="figure" key={i} className="mb-4 break-inside-avoid md:mb-6">
              <Img
                src={m.image}
                alt={m.caption}
                contain={m.contain}
                position={m.position}
                className={`rounded-xl ${m.ratio === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"}`}
              />
              <figcaption className="mt-2 flex items-baseline justify-between gap-3 text-sm">
                <span className="text-ink first-letter:uppercase">{m.caption}</span>
                <span className="shrink-0 text-muted">{m.place}, {m.year}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
