export default function Projects() {
  return (
    <section id="projects" className="container">
      <h2 className="dithered-text" style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '2rem' }}>Featured Projects</h2>
      <div className="projects-grid">
        
        <div className="glass-card project-card">
          <h3 className="project-title">Project Alpha</h3>
          <p className="project-desc">A revolutionary web application designed with modern principles and cutting-edge technologies.</p>
          <a href="#" style={{ color: 'var(--accent)', marginTop: 'auto', fontWeight: 600 }}>Explore &rarr;</a>
        </div>

        <div className="glass-card project-card">
          <h3 className="project-title">Project Beta</h3>
          <p className="project-desc">An elegant e-commerce platform that elevates the shopping experience through seamless interactions.</p>
          <a href="#" style={{ color: 'var(--accent)', marginTop: 'auto', fontWeight: 600 }}>Explore &rarr;</a>
        </div>

        <div className="glass-card project-card">
          <h3 className="project-title">Project Gamma</h3>
          <p className="project-desc">A complex data visualization dashboard that turns overwhelming numbers into beautiful insights.</p>
          <a href="#" style={{ color: 'var(--accent)', marginTop: 'auto', fontWeight: 600 }}>Explore &rarr;</a>
        </div>

      </div>
    </section>
  );
}
