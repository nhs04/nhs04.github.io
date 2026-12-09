import { about, site } from "../content.js";
import { Reveal, SectionHead, Tag } from "../components/ui.jsx";

const skills = [...site.marqueeA, ...site.marqueeB];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHead n="01" label="About" title={<>Hi, I’m {about.name}. <span className="italic text-accent">{about.nameArabic}</span></>} />

        <div className="mt-12 grid gap-12 md:grid-cols-12">
          <div className="space-y-5 text-[1.08rem] leading-[1.75] text-ink-soft md:col-span-7 md:col-start-4">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} as="p" delay={i * 0.05}>
                {p}
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-gold/40 bg-gold/40 md:grid-cols-3">
          {about.obsessions.map((o) => (
            <Reveal key={o.title} className="bg-accent-soft/60 p-7">
              <h3 className="font-display text-2xl text-accent-deep">{o.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{o.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <p className="label text-muted">Focus areas</p>
          </Reveal>
          <Reveal className="flex flex-wrap gap-2 md:col-span-9">
            {skills.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </Reveal>
          <Reveal className="md:col-span-3">
            <p className="label text-muted">Outside work</p>
          </Reveal>
          <Reveal className="md:col-span-9">
            <p className="leading-relaxed text-ink-soft">
              {about.loves.map((l) => l.label).join(" · ")}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
