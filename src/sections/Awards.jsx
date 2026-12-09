import { awards } from "../content.js";
import { Img, Reveal, SectionHead } from "../components/ui.jsx";

export default function Awards() {
  return (
    <section id="awards" className="bg-accent-deep py-24 text-paper md:py-32">
      <div className="container-x">
        <SectionHead n="06" label="Awards" title="Distinctions" dark />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05} className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
              <Img src={a.image} alt={a.imageCaption} contain={a.fit === "contain"} position={a.position} className="aspect-[4/3] !bg-white/90" />
              <div className="flex-1 p-6">
                <p className="label text-gold-light">{a.category} · {a.year}</p>
                <h3 className="mt-2 font-display text-[1.7rem] leading-tight">{a.title}</h3>
                <p className="mt-2 text-sm text-white/60">{a.issuer}</p>
                <p className="mt-4 leading-relaxed text-white/80">{a.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
