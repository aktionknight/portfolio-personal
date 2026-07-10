import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import IntroManager from "@/components/IntroManager";

export default function Home() {
  return (
    <IntroManager>
      <main>
        <Hero />
        <Projects />
      </main>
    </IntroManager>
  );
}
