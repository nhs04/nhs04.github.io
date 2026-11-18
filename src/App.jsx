import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Cursor from "./components/Cursor.jsx";
import Loader from "./sections/Loader.jsx";
import Nav from "./sections/Nav.jsx";
import Hero from "./sections/Hero.jsx";
import Marquee from "./sections/Marquee.jsx";
import About, { AboutMore } from "./sections/About.jsx";
import Experience from "./sections/Experience.jsx";
import Education from "./sections/Education.jsx";
import Research from "./sections/Research.jsx";
import Projects from "./sections/Projects.jsx";
import Moments from "./sections/Moments.jsx";
import Awards from "./sections/Awards.jsx";
import Contact from "./sections/Contact.jsx";

export default function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2700);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = loading ? "hidden" : "";
  }, [loading]);

  return (
    <>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <Cursor />
      <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-pink via-cherry to-burgundy" />
      <Nav />
      <main className="overflow-x-clip">
        <Hero ready={!loading} />
        <Marquee />
        <About />
        <Education />
        <Research />
        <Experience />
        <Projects />
        <Awards />
        <Moments />
        <AboutMore />
        <Contact />
      </main>
      <div className="grain" aria-hidden="true" />
    </>
  );
}
