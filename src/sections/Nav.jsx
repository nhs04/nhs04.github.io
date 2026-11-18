import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, site, contact } from "../content.js";
import { ease } from "../components/ui.jsx";
import { Monogram, Bow, Sparkle, Floaty } from "../components/decor.jsx";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[60] transition-all duration-700 ${scrolled ? "py-3" : "py-5"}`}>
        <div className="container-x flex items-center justify-between">
          <a href="#top" onClick={() => setOpen(false)} aria-label="Home" className="group relative block">
            <Monogram className={`h-12 w-12 transition-all duration-700 group-hover:rotate-[-8deg] md:h-14 md:w-14 ${open ? "text-ivory" : "text-burgundy"}`} sColor={open ? "#f8d7da" : "var(--color-cherry)"} />
          </a>

          <nav
            className={`hidden items-center gap-1 rounded-full border px-2 py-2 transition-all duration-700 lg:flex ${
              scrolled ? "border-cherry/15 bg-ivory/75 shadow-[0_10px_40px_-20px_rgba(193,18,31,0.4)] backdrop-blur-xl" : "border-transparent"
            }`}
          >
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="eyebrow rounded-full px-4 py-2 text-ink/80 transition-colors duration-500 hover:bg-blush hover:text-cherry">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href="#contact" className="eyebrow hidden whitespace-nowrap rounded-full bg-cherry px-6 py-3.5 text-ivory shadow-[0_10px_30px_-10px_rgba(193,18,31,0.7)] transition-all duration-500 hover:-rotate-3 hover:bg-burgundy md:inline-block lg:hidden xl:inline-block">
              Let’s talk ♡
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-500 lg:hidden ${open ? "bg-ivory text-cherry" : "bg-cherry text-ivory"}`}
              aria-expanded={open}
              aria-label="Toggle menu"
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-px w-5 bg-current transition-all duration-500 ${open ? "top-1.5 rotate-45" : "top-0.5"}`} />
                <span className={`absolute left-0 h-px w-5 bg-current transition-all duration-500 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 overflow-hidden bg-cherry px-6 pb-10 pt-28 text-ivory lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="dots-light absolute inset-0" />
            <Floaty className="right-8 top-40 w-20 text-pink" duration={7}><Bow className="w-full" /></Floaty>
            <Floaty className="bottom-40 right-16 w-6 text-champagne" duration={5}><Sparkle className="w-full" /></Floaty>
            <ul className="relative space-y-1">
              {nav.map((item, i) => (
                <li key={item.href} className="overflow-hidden">
                  <motion.a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-1 font-display text-[3.2rem] leading-[1.05]"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.3 + i * 0.06, duration: 0.9, ease }}
                  >
                    <span className="font-script text-2xl text-pink">0{i + 1}</span>
                    {item.label}
                  </motion.a>
                </li>
              ))}
              <li className="overflow-hidden">
                <motion.a href="#contact" onClick={() => setOpen(false)} className="block py-1 font-script text-6xl text-pink" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ delay: 0.7, duration: 0.9, ease }}>
                  say hello
                </motion.a>
              </li>
            </ul>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="absolute inset-x-6 bottom-10">
              <p className="font-serif text-xl italic">{site.tagline}</p>
              <a href={`mailto:${contact.email}`} className="eyebrow mt-2 block text-pink">{contact.email}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
