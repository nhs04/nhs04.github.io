import { useEffect, useState } from "react";
import { nav, site } from "../content.js";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid ? "border-line bg-paper/90 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" onClick={() => setOpen(false)} className={`font-display text-2xl tracking-tight transition-colors ${solid ? "text-accent-deep" : "text-paper"}`}>
          {site.firstName} {site.lastName}
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className={`text-[0.92rem] transition-colors ${solid ? "text-ink-soft hover:text-accent" : "text-paper/80 hover:text-gold-light"}`}>
              {item.label}
            </a>
          ))}
          <a href="#contact" className={`rounded-full px-4 py-2 text-[0.88rem] transition-colors ${solid ? "bg-accent-deep text-paper hover:bg-accent" : "bg-paper text-accent-deep hover:bg-gold-light"}`}>
            Contact
          </a>
        </nav>

        <button
          onClick={() => setOpen((o) => !o)}
          className={`flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${solid ? "border-line" : "border-white/30"}`}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <span className="relative block h-3 w-4">
            <span className={`absolute left-0 h-px w-4 ${solid ? "bg-ink" : "bg-paper"} transition-transform ${open ? "top-1.5 rotate-45" : "top-0.5"}`} />
            <span className={`absolute left-0 h-px w-4 ${solid ? "bg-ink" : "bg-paper"} transition-transform ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
          </span>
        </button>
      </div>

      {open && (
        <nav className="container-x border-t border-line pb-6 pt-2 lg:hidden">
          {[...nav, { label: "Contact", href: "#contact" }].map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 text-lg text-ink">
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
