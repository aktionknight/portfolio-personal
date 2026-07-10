'use client';

import React, { useState, useEffect } from 'react';
import TerminalIntro from './TerminalIntro';

export default function IntroManager({ children }: { children: React.ReactNode }) {
  const [showIntro, setShowIntro] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
    // Optional: check session storage if we only want to show it once per session
    // const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
    // if (hasSeenIntro) {
    //   setShowIntro(false);
    // }
  }, []);

  const handleComplete = () => {
    setShowIntro(false);
    // sessionStorage.setItem('hasSeenIntro', 'true');
  };

  if (!isMounted) return null;

  return (
    <>
      <div
        className={`fixed inset-0 pointer-events-none transition-all duration-1000 ease-in-out ${showIntro ? 'z-[9998] bg-[#050505]' : 'z-0 bg-transparent'
          }`}
      >
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px] transition-all duration-1000 ease-in-out ${showIntro ? 'w-[900px] h-[400px] bg-blue-500/25' : 'w-[600px] h-[600px] bg-blue-500/15'
            }`}
        ></div>
      </div>

      {showIntro && <TerminalIntro onComplete={handleComplete} />}
      <div className={`relative z-10 transition-opacity duration-1000 ${showIntro ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100 min-h-screen'}`}>
        {children}
      </div>
    </>
  );
}
