import Hero from "../sections/Hero/Hero";
import About from "../sections/About/About";     
import Skills from "../sections/Skills/Skills";
import Projects from "../sections/Projects/Projects";
import Contact from "../sections/Contact/Contact";
import Process from "../sections/Process/Process";
import Footer from "../sections/Footer/Footer";

export default function Home() {
  return (
    <div className="h-full w-full bg-black">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Process />
      <Contact />
      <Footer />
    </div>
  )
}       