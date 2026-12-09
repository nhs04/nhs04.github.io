import Nav from "./sections/Nav.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Education from "./sections/Education.jsx";
import Research from "./sections/Research.jsx";
import Experience from "./sections/Experience.jsx";
import Projects from "./sections/Projects.jsx";
import Awards from "./sections/Awards.jsx";
import Moments from "./sections/Moments.jsx";
import Contact from "./sections/Contact.jsx";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Education />
        <Research />
        <Experience />
        <Projects />
        <Awards />
        <Moments />
        <Contact />
      </main>
    </>
  );
}
