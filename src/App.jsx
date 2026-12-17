import PageLayout from "./components/layout/PageLayout/PageLayout";

import Hero from "./components/sections/Hero/Hero";
import Projects from "./components/sections/Projects/Projects";
import Skills from "./components/sections/Skills/Skills";
import About from "./components/sections/About/About";
import Experience from "./components/sections/Experience/Experience";
import Education from "./components/sections/Education/Education";
import Certificates from "./components/sections/Certificates/Certificates";
import Contact from "./components/sections/Contact/Contact";

function App() {
  return (
    <PageLayout>
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Experience />
      <Education />
      <Certificates />
      <Contact />
    </PageLayout>
  );
}

export default App;
