import DecoderText from "@/helpers/DecoderText";
import TerminalInput from "@/components/TerminalInput";

export default function Hero() {
  return (
    <section id="hero" className="hero container">
      <h1 className="title  font-['Trade_Gothic',_sans-serif] text-5xl sm:text-7xl font-bold tracking-tighter dithered-text">
        <DecoderText text="AAKRIT : PORTFOLIO" delay={200} />
      </h1>
      <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <p className="subtitle">
          Computer Engineering Undergrad. Exploring modern AI architectures, LLM/ML techniques and scalable + secure development. Welcome to the portfolio. Toggle the section info for SDE/ML with mouse/up-down buttons. Enjoy it around here and try not to mind the bad humor.
        </p>
        <TerminalInput />
      </div>
    </section>
  );
}
