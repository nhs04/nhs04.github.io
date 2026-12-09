import { experience } from "../content.js";
import { Logo, Reveal, SectionHead, Tag } from "../components/ui.jsx";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line bg-mist/50 py-24 md:py-32">
      <div className="container-x">
        <SectionHead n="04" label="Career" title="Experience" />

        <ol className="mt-14 border-t border-line">
          {experience.map((e, i) => (
            <Reveal as="li" key={e.company + e.role} delay={Math.min(i, 3) * 0.03} className="grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-8">
              <div className="flex items-center gap-4 md:col-span-3 md:flex-col md:items-start md:gap-3">
                <Logo src={e.logo} name={e.company} monogram={e.monogram} fill={e.logoFill} className="h-11 w-11" />
                <div>
                  <p className="font-medium text-ink">{e.company}</p>
                  <p className="mt-0.5 text-sm text-muted">{e.period}</p>
                  <p className="text-sm text-muted">{e.location}</p>
                </div>
              </div>
              <div className="md:col-span-9">
                <h3 className="font-display text-[1.75rem] leading-tight">{e.role}</h3>
                <ul className="mt-3 max-w-3xl space-y-2 text-ink-soft">
                  {e.highlights.map((h) => (
                    <li key={h} className="flex gap-3 leading-relaxed">
                      <span className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {e.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
