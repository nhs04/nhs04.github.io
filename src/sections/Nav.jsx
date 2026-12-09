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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? "border-line bg-paper/90 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" onClick={() => setOpen(false)} className="font-display text-2xl tracking-tight text-ink">
          {site.firstName} {site.lastName}
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-[0.92rem] text-ink-soft transition-colors hover:text-accent">
              {item.label}
            </a>
          ))}
          <a href="#contact" className="rounded-full bg-ink px-4 py-2 text-[0.88rem] text-paper transition-colors hover:bg-accent">
            Contact
          </a>
        </nav>

        <button
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line lg:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <span className="relative block h-3 w-4">
            <span className={`absolute left-0 h-px w-4 bg-ink transition-transform ${open ? "top-1.5 rotate-45" : "top-0.5"}`} />
            <span className={`absolute left-0 h-px w-4 bg-ink transition-transform ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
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
