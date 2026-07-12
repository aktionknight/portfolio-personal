"use client";
import { KeyboardEvent, useEffect, useRef } from 'react';

export default function TerminalInput() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.focus();
    }
  }, []);

  const executeAction = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      executeAction();
    }
  };

  return (
    <div 
      ref={containerRef}
      className="flex items-center justify-center gap-2 mt-12 text-red-500 hover:text-red-400 focus:text-red-400 w-fit mx-auto relative z-10 text-2xl cursor-pointer outline-none transition-colors group" 
      style={{ fontFamily: 'var(--font-vt323)' }}
      onClick={executeAction}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
    >
      <span className="shrink-0 group-focus:animate-pulse">{'>'}</span>
      <span className="bg-transparent border-none outline-none group-focus:bg-red-900/30 group-hover:bg-red-900/30 px-2 rounded-sm transition-colors">
        press enter to continue...
      </span>
    </div>
  );
}
