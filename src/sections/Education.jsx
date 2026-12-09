import { education } from "../content.js";
import { Img, Logo, Reveal, SectionHead } from "../components/ui.jsx";

export default function Education() {
  const items = [...education].reverse(); // most recent first
  return (
    <section id="education" className="border-t border-line bg-mist/50 py-24 md:py-32">
      <div className="container-x">
        <SectionHead n="02" label="Education" title="Where I studied" />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {items.map((e, i) => (
            <Reveal key={e.school} delay={i * 0.05} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
              <Img src={e.image} alt={e.imageCaption} className="aspect-[16/8]" />
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-4">
                  <Logo src={e.logo} name={e.school} monogram={e.monogram} fill={e.logoFill} className="h-12 w-12" />
                  <div>
                    <h3 className="font-display text-[1.7rem] leading-tight">{e.school}</h3>
                    <p className="text-sm text-muted">{e.location} · {e.period}</p>
                  </div>
                </div>
                <p className="mt-5 font-medium text-ink">{e.degree}</p>
                <p className="mt-1 leading-relaxed text-ink-soft">{e.description}</p>
                <dl className="mt-6 divide-y divide-line border-t border-line text-[0.95rem]">
                  {e.details.map((d) => (
                    <div key={d.label} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3">
                      <dt className="label pt-0.5 text-muted">{d.label}</dt>
                      <dd className="text-ink-soft">{d.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
