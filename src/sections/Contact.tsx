"use client";

export default function Contact() {
  const email = "aktionknight@gmail.com"; // Replace with your actual email

  return (
    <section id="contact" className="container" style={{ paddingBottom: '10vh' }}>
      <h2 className="dithered-text" style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '2rem', marginTop: '10vh' }}>./Contact</h2>

      <div className="terminal-card" style={{ background: '#000', borderColor: 'rgba(206, 76, 76, 0.3)' }}>
        <span className="terminal-card-corner-top-right">+</span>
        <span className="terminal-card-corner-bottom-left">+</span>

        <div className="flex flex-col md:flex-row items-center justify-between p-4 md:p-8">
          <div className="flex flex-col gap-4 font-mono w-full md:w-auto">
            <p className="text-gray-400">
              <span className="text-red-500 animate-pulse">{'>'}</span> echo $EMAIL
            </p>
            <p className="text-xl md:text-2xl font-bold tracking-wider text-gray-200 break-all">
              {email}<br />+91 8968843721
            </p>
            <p className="text-gray-500 text-sm mt-2">
              // Open to opportunities and collaborations.
            </p>
          </div>

          <div className="mt-8 md:mt-0 w-full md:w-auto">
            <a 
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-4 border border-red-500/30 bg-red-900/20 hover:bg-red-900/40 text-red-400 font-mono transition-colors rounded-sm group w-full md:w-auto"
            >
              <span className="group-hover:translate-x-1 transition-transform">{'>'}</span>
              <span>mail_me()</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
