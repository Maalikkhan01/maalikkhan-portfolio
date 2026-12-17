import Hero from "../../components/sections/Hero/Hero";
import Projects from "../../components/sections/Projects/Projects";
import Skills from "../../components/sections/Skills/Skills";
import About from "../../components/sections/About/About";
import Experience from "../../components/sections/Experience/Experience";
import Education from "../../components/sections/Education/Education";
import Certificates from "../../components/sections/Certificates/Certificates";
import Contact from "../../components/sections/Contact/Contact";

function HomePage() {
  return (
    <>
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Experience />
      <Education />
      <Certificates />
      <Contact />
    </>
  );
}

export default HomePage;
