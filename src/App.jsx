import PageLayout from "./components/layout/PageLayout/PageLayout";

import Hero from "./components/sections/Hero/Hero";
import About from "./components/sections/About/About";
import Education from "./components/sections/Education/Education";
import Skills from "./components/sections/Skills/Skills";
import Experience from "./components/sections/Experience/Experience";
import Projects from "./components/sections/Projects/Projects";
import Certificates from "./components/sections/Certificates/Certificates";
import Contact from "./components/sections/Contact/Contact";

function App() {
  return (
    <PageLayout>
      <Hero />
      <About />
      <Education />
      <Skills />
      <Experience />
      <Projects />
      <Certificates />
      <Contact />
    </PageLayout>
  );
}

export default App;
