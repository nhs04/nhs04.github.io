import { motion } from "framer-motion";
import { contact, site, nav } from "../content.js";
import { Arrow, Line, Reveal, Script, Signature, ease } from "../components/ui.jsx";
import { Bow, Cherry, Floaty, Heart, Monogram, Parallax, Scallop, Seal, Sparkle } from "../components/decor.jsx";

const stickerLooks = [
  "bg-cherry text-ivory -rotate-6",
  "bg-burgundy text-blush rotate-3",
  "bg-pink text-burgundy -rotate-3",
  "bg-champagne text-burgundy rotate-6",
];

function Envelope() {
  const open = { duration: 0.9, ease: [0.65, 0, 0.35, 1] };
  return (
    <motion.div
      initial="closed"
      whileInView="open"
      viewport={{ once: true, amount: 0.6 }}
      className="relative mx-auto mt-56 h-[260px] w-full max-w-[560px] [perspective:1400px] sm:h-[320px] md:mt-72 md:h-[360px]"
    >
      {/* back */}
      <div className="absolute inset-0 rounded-[18px] bg-pink shadow-[0_50px_80px_-40px_rgba(90,15,30,0.7)]" />

      {/* letter (clipped at the envelope's bottom) */}
      <div className="absolute inset-x-[5%] bottom-[5%] top-[-110%] z-10 overflow-hidden">
        <motion.div
          variants={{ closed: { y: "46%" }, open: { y: "0%", transition: { delay: 0.75, duration: 1.3, ease } } }}
          className="absolute inset-x-0 bottom-0 h-[70%] rounded-[10px] bg-cream p-6 text-ink shadow-[0_-10px_40px_-20px_rgba(90,15,30,0.4)] sm:p-8 md:p-10"
        >
          <div className="pointer-events-none absolute inset-3 rounded-[6px] border border-cherry/20" />
          <p className="font-script text-3xl text-cherry md:text-4xl">{contact.greeting}</p>
          <p className="mt-3 font-display text-[1.7rem] leading-[1.05] tracking-tight sm:text-3xl md:text-[2.4rem]">{contact.heading}</p>
          <p className="mt-3 font-serif text-[17px] leading-relaxed text-ink/75 md:text-lg">{contact.intro}</p>
          <a href={`mailto:${contact.email}`} className="group mt-4 inline-flex items-center gap-2 font-serif text-lg italic text-cherry md:text-2xl">
            <span className="link-line break-all">{contact.email}</span>
            <Arrow className="h-5 w-5 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
          </a>
        </motion.div>
      </div>

      {/* front pocket */}
      <svg className="pointer-events-none absolute inset-0 z-20 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 36 L50 66 L100 36 L100 100 L0 100 Z" fill="#f8d7da" />
        <path d="M0 100 L42 60 M100 100 L58 60" stroke="rgba(193,18,31,.18)" strokeWidth=".4" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* flap with wax seal */}
      <motion.div
        variants={{
          closed: { rotateX: 0, zIndex: 30 },
          open: { rotateX: 180, zIndex: 5, transition: { rotateX: open, zIndex: { delay: 0.45 } } },
        }}
        style={{ transformOrigin: "top", transformStyle: "preserve-3d" }}
        className="absolute inset-x-0 top-0 h-[62%]"
      >
        <div className="h-full w-full bg-[#eea7b0] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
        <Seal className="absolute bottom-0 left-1/2 h-16 w-16 -translate-x-1/2 translate-y-1/2 md:h-20 md:w-20" />
      </motion.div>

      <Floaty className="-left-10 -top-6 z-40 w-16 md:-left-16" duration={8}><Cherry className="w-full" /></Floaty>
      <Floaty className="-right-6 bottom-6 z-40 w-16 text-cherry md:-right-14" duration={9}><Bow className="w-full" /></Floaty>
    </motion.div>
  );
}

export default function Contact() {
  return (
    <>
      <section id="contact" className="relative overflow-hidden bg-ivory pb-20 pt-32 md:pb-24 md:pt-40">
        <Scallop color="var(--color-ivory)" />
        <Floaty className="left-[8%] top-[18%] w-6 text-cherry" duration={6}><Sparkle className="w-full" /></Floaty>
        <Floaty className="right-[12%] top-[10%] w-5 text-pink" duration={7}><Heart className="w-full" /></Floaty>

        <Parallax speed={80} className="pointer-events-none absolute inset-x-0 top-16 text-center">
          <span className="font-script text-[34vw] leading-none text-blush/70 md:text-[22vw]">let’s talk</span>
        </Parallax>

        <div className="container-x relative">
          <header className="text-center">
            <p className="font-script text-3xl text-cherry">08 ✦ contact</p>
            <h2 className="mt-2 font-display text-[clamp(3.2rem,9vw,8rem)] uppercase leading-[0.88] tracking-[-0.03em] text-ink">
              <Line>Say hello</Line>
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-4 font-serif text-xl italic text-burgundy md:text-2xl">A letter, just for you. Scroll to open it.</p>
            </Reveal>
          </header>

          <Envelope />

          {/* social stickers */}
          <div className="mt-20 flex flex-wrap justify-center gap-5 md:mt-28 md:gap-8">
            {contact.socials.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href || undefined}
                target={s.href?.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.3 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.1, rotate: 12 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 220, damping: 12, delay: i * 0.08 }}
                className={`flex h-32 w-32 flex-col items-center justify-center rounded-full text-center shadow-[0_20px_35px_-18px_rgba(90,15,30,0.7)] md:h-40 md:w-40 ${stickerLooks[i % stickerLooks.length]}`}
              >
                <span className="font-display text-xl md:text-2xl">{s.label}</span>
                <span className="mt-1 font-script text-xl opacity-90">{s.handle}</span>
              </motion.a>
            ))}
          </div>

          <div className="mt-20 flex flex-col items-center">
            <Script className="text-3xl text-taupe">until then,</Script>
            <Signature name={site.signature} />
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden bg-burgundy pb-8 pt-14 text-ivory">
        <Scallop color="var(--color-burgundy)" />
        <div className="dots-light pointer-events-none absolute inset-0" />
        <div className="container-x relative">
          <div className="flex flex-col items-center">
            <Monogram className="h-20 w-20 text-ivory" sColor="#f1b4bc" />
            <p className="mt-4 font-script text-4xl text-pink">{site.tagline}</p>
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-ivory/15 pt-6 text-center md:flex-row md:text-left">
            <p className="eyebrow text-ivory/60">© {new Date().getFullYear()} {site.firstName} {site.lastName} · made with love</p>
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="eyebrow link-line text-ivory/70 hover:text-ivory">{n.label}</a>
              ))}
            </nav>
            <a href="#top" className="eyebrow group flex items-center gap-2 text-pink">
              <Heart className="h-3 w-3 transition-transform duration-500 group-hover:-translate-y-1" />
              <span className="link-line">Back to top</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
