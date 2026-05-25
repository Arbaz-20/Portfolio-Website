import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Resume from "@/sections/Resume";
import Experience from "@/sections/Experience";
import Education from "@/sections/Education";
import Contact from "@/sections/Contact";
import BackgroundBlobs from "@/components/BackgroundBlobs";

export default function HomePage() {
  return (
    <>
      <BackgroundBlobs />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Resume />
      <Contact />
    </>
  );
}
