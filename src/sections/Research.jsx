import { research } from "../content.js";
import { Logo, Reveal, SectionHead } from "../components/ui.jsx";

const steps = [
  ["Claim", "LLM-generated security claim about a binary"],
  ["Goals", "Translated into concrete verification goals"],
  ["Evidence", "Control-flow and data-flow analysis of the disassembly"],
  ["Refine", "Obstructions isolated and analysis refined around them"],
  ["Verdict", "Supported, contradicted or inconclusive, with a trace"],
];

export default function Research() {
  return (
    <section id="work" className="bg-cream py-24 md:py-32">
      <div className="container-x">
        <SectionHead n="03" label="Research" title="Making AI-driven security analysis verifiable" />

        {research.map((r) => (
          <article key={r.title} className="mt-14 grid gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-4">
              <p className="label text-accent">{r.kind} · {r.year}</p>
              <h3 className="mt-3 font-display text-5xl tracking-tight text-accent-deep">{r.title}</h3>
              <p className="mt-2 text-lg italic text-ink-soft">{r.fullName}</p>
              <div className="mt-6 flex items-center gap-3 border-t border-line pt-6">
                <Logo src={r.logo} name={r.institution} className="h-11 w-11" />
                <div className="text-sm">
                  <p className="font-medium text-ink">{r.institution}</p>
                  <p className="text-muted">{r.supervisor}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.05} className="md:col-span-8">
              <p className="text-[1.08rem] leading-[1.8] text-ink-soft">{r.description}</p>
            </Reveal>
          </article>
        ))}

        <Reveal className="mt-14">
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-gold/40 bg-gold/40 sm:grid-cols-5">
            {steps.map(([t, d], i) => (
              <li key={t} className="bg-surface p-5">
                <p className="label text-accent">0{i + 1}</p>
                <p className="mt-2 font-display text-2xl text-accent-deep">{t}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
