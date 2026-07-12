import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Activity from "@/sections/Activity";
import Projects from "@/sections/Projects";
import Contact from "@/sections/Contact";
import IntroManager from "@/components/IntroManager";

export default function Home() {
  return (
    <IntroManager>
      <main>
        <Hero />
        <About />
        <Skills />
        <Activity />
        <Projects />
        <Contact />
      </main>
    </IntroManager>
  );
}
