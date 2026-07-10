import DecoderText from "@/helpers/DecoderText";

export default function Hero() {
  return (
    <section id="about" className="hero container">
      <h1 className="title color-red font-['Trade_Gothic',_sans-serif] text-5xl sm:text-7xl font-bold tracking-tighter text-red-500 halftone-text">
        <DecoderText text="AAKRIT : PORTFOLIO" delay={200} />
      </h1>
      <div style={{ marginTop: '3rem' }}>
        <p className="subtitle">
          Computer Engineering Undergrad. Exploring modern AI architectures, LLM/ML techniques and scalable + secure development. Welcome to the portfolio. Enjoy it around here.
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <a href="#projects" className="btn btn-primary">
            View Work
          </a>
          <a href="#contact" className="btn btn-secondary">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
