import AsciiRenderer from "@/helpers/AsciiRenderer";
import AboutMenu from "@/components/AboutMenu";
import { promises as fs } from 'fs';
import path from 'path';

export default async function About() {
  const artPath = path.join(process.cwd(), 'public', 'art.txt');
  const artText = await fs.readFile(artPath, 'utf8');

  return (
    <section id="about" className="container min-h-screen flex items-center justify-center py-20 relative z-10">
      <div className="flex flex-col md:flex-row items-center justify-center gap-12 w-full max-w-6xl mx-auto">

        {/* Left: ASCII Image */}
        <div className="flex-1 w-full flex justify-center md:justify-end overflow-hidden">
          <AsciiRenderer text={artText} />
        </div>

        {/* Right: Text Content */}
        <div className="flex-1 w-full text-center md:text-left p-8 terminal-card" >
          <span className="terminal-card-corner-top-right">+</span>
          <span className="terminal-card-corner-bottom-left">+</span>
          <h2 className="text-4xl font-bold text-red-500 mb-10 font-mono tracking-wider">./about</h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Welcome to C:/user-aakrit/portfolio.html <br /> I am a Software Engineering Undergrad, Studying in TIET batch of 2027.
            Currently pursuing Computer Engineering specializing in Conversational AI systems. My primary stack and experience lies in Artifical Intelligence practices, LLM architectures and Deep Learning.
            Exploring and currently learning more in Backend technologies and Scalable Systems and occasionally hittng the full-stack frameworks to build personal demo SaaS projects and Hackathons.
            I also happen to co-found a creative Freelancing Agency @bbarn.in [instagram]//site-live-soon.
          </p>
          <div style={{ marginTop: '4vh' }}>
            <AboutMenu />
          </div>
        </div>

      </div>
    </section>
  );
}
