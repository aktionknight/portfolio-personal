"use client";
import { useState, KeyboardEvent } from 'react';

export default function TerminalInput() {
  const [value, setValue] = useState('');

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const aboutSection = document.getElementById('about');
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-12 text-red-500 w-fit mx-auto relative z-10 text-2xl" style={{ fontFamily: 'var(--font-vt323)' }}>
      <span className="shrink-0 animate-pulse">{'>'}</span>
      <input 
        type="text" 
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="press enter to continue..."
        className="bg-transparent border-none outline-none text-red-500 placeholder-red-800/70 focus:ring-0 w-[28ch]"
        style={{ fontFamily: 'var(--font-vt323)' }}
        autoFocus
      />
    </div>
  );
}
