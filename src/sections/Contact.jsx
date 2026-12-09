import { contact, site } from "../content.js";
import { Arrow, Reveal } from "../components/ui.jsx";

export default function Contact() {
  return (
    <section id="contact" className="bg-wine text-paper">
      <div className="container-x py-24 md:py-32">
        <Reveal className="grid gap-10 md:grid-cols-12">
          <p className="label flex items-center gap-3 self-start text-gold-light md:col-span-3 md:pt-6"><span className="h-px w-6 bg-gold" />08 / Contact</p>
          <div className="md:col-span-9">
            <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.2rem)] leading-[1] tracking-[-0.01em]">
              Let’s build something <span className="italic text-gold-light">together.</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">{contact.intro}</p>
            <a href={`mailto:${contact.email}`} className="group mt-8 inline-flex items-center gap-3 text-xl text-paper md:text-2xl">
              <span className="link-u">{contact.email}</span>
              <Arrow className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
              {contact.socials
                .filter((s) => !s.href.startsWith("mailto:"))
                .map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between bg-wine p-5 transition-colors hover:bg-white/[0.06]">
                      <span>
                        <span className="block text-paper">{s.label}</span>
                        <span className="block text-sm text-white/55">{s.handle}</span>
                      </span>
                      <Arrow className="h-4 w-4 text-white/55 transition-colors group-hover:text-paper" />
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </Reveal>
      </div>
      <footer className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.firstName} {site.lastName}</p>
          <a href="#top" className="link-u w-fit hover:text-paper">Back to top</a>
        </div>
      </footer>
    </section>
  );
}
