import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import IntroManager from "@/components/IntroManager";

export default function Home() {
  return (
    <IntroManager>
      <main>
        <Hero />
        <About />
        <Skills />
      </main>
    </IntroManager>
  );
}
