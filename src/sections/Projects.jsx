import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "../content.js";
import { Arrow, Img, Reveal, SectionHead, Tag } from "../components/ui.jsx";

function Card({ p, onOpen }) {
  return (
    <button onClick={onOpen} className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface text-left transition-shadow duration-300 hover:shadow-[0_20px_40px_-24px_rgba(29,19,21,0.35)]">
      <Img src={p.art} alt={`Illustration of ${p.title}`} className="aspect-[16/10] border-b border-line" />
      <div className="flex flex-1 items-start justify-between gap-4 p-6">
        <div>
          <p className="label text-accent">{p.category}</p>
          <h3 className="mt-2 font-display text-3xl leading-none">{p.title}</h3>
          <p className="mt-2 leading-relaxed text-ink-soft">{p.subtitle}</p>
          {p.badges && <p className="mt-3 text-sm text-muted">Award winning</p>}
        </div>
        <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-paper">
          <Arrow className="h-4 w-4" />
        </span>
      </div>
    </button>
  );
}

function Showcase({ p, onClose }) {
  const [shot, setShot] = useState(0);

  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[80] flex items-center justify-center p-3 md:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} />
      <div className="no-scrollbar relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-paper" role="dialog" aria-modal="true" aria-label={p.title}>
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-xl text-ink hover:text-accent">
          ×
        </button>
        <div className="grid gap-8 p-5 md:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Img src={p.gallery[shot]} alt={`${p.title} screenshot ${shot + 1}`} contain className="aspect-[16/11] rounded-xl border border-line" />
            {p.gallery.length > 1 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {p.gallery.map((g, k) => (
                  <button
                    key={g + k}
                    onClick={() => setShot(k)}
                    aria-label={`Show screenshot ${k + 1}`}
                    className={`w-20 overflow-hidden rounded-lg border-2 transition-opacity ${shot === k ? "border-accent" : "border-transparent opacity-60 hover:opacity-100"}`}
                  >
                    <Img src={g} contain={p.fit === "contain"} className="aspect-[4/3]" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="lg:col-span-5 lg:pt-2">
            <p className="label text-accent">{p.category}{p.year ? ` · ${p.year}` : ""}</p>
            <h3 className="mt-2 font-display text-5xl leading-none">{p.title}</h3>
            <p className="mt-3 text-lg text-ink-soft">{p.subtitle}</p>
            {p.badges && (
              <ul className="mt-4 space-y-1 text-sm text-accent">
                {p.badges.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            <div className="mt-6 space-y-5">
              {p.sections.map(([k, v]) => (
                <div key={k}>
                  <p className="label text-muted">{k}</p>
                  <p className="mt-1 leading-relaxed text-ink-soft">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
            {(p.github || p.demo) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {p.github && <a href={p.github} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-paper hover:bg-accent">View code <Arrow className="h-4 w-4" /></a>}
                {p.demo && <a href={p.demo} className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm hover:border-accent hover:text-accent">Live demo <Arrow className="h-4 w-4" /></a>}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(null);
  return (
    <section id="projects" className="border-t border-line py-24 md:py-32">
      <div className="container-x">
        <SectionHead n="05" label="Projects" title="Selected projects" intro="A few things I’ve designed and built. Open a project for the full story and screenshots." />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.05}>
              <Card p={p} onOpen={() => setOpen(i)} />
            </Reveal>
          ))}
        </div>
      </div>
      <AnimatePresence>{open !== null && <Showcase key={open} p={projects[open]} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
