'use client';

import React, { useState, useEffect, useRef } from 'react';

const terminalText = `$ boot --profile=portfolio

[    0.001] Initializing PORTFOLIO : AAKRIT...
[    0.143] Loading developer modules...
[    0.387] Mounting /tech-jargon
[    0.612] Starting bbarn.service
[    0.824] Connecting to Open-source-cheap-LLM...
[    1.104] Loading stack:
Python  C++  JavaScript  React  FastAPI
[    1.447] Initializing AI systems...
[    1.782] Loading embeddings...
[    2.016] Connecting vector memory...
[    2.391] Qdrant: online
[    2.684] RAG pipeline: ready
[    3.002] Pushing .env to the repo...
[    3.417] Checking git status...
On branch: master-cuz-im-lazy
Status: bad commit history
[    3.891] Loading selected skills...
[    4.226]  AI Resume Intelligence System
[    4.489]  PDF Analysis Engine
[    4.734]  BlockDAG Smart Contract Platform
[    5.081]  Climate Digital Twin Research

[    5.443] Establishing secure connection...
[    5.802] Welcome, visitor.

> whoami
> Aakrit Sharma
> AI/ML/Developer/Builder/Engineer/Designer

> echo "Generating overfitted Models and badly rate limited services"
> Patched errors. Loading Final Portfolio.

> launch --portfolio

[ READY ] Portfolio interface loaded.

Press ctrl-c to exit_`;

export default function TerminalIntro({ onComplete }: { onComplete?: () => void }) {
  const [displayedText, setDisplayedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const terminalRef = useRef<HTMLDivElement>(null);

  const renderFormattedText = (text: string) => {
    return text.split(/(>)/).map((part, index) => {
      if (part === '>') {
        return <span key={index} className="text-white font-bold">{part}</span>;
      }
      return part;
    });
  };

  // Auto-scroll to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [displayedText]);

  // Listen for Ctrl+C to exit
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'c') {
        if (onComplete) onComplete();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onComplete]);

  useEffect(() => {
    let currentIndex = 0;

    // Random typing speed to simulate real terminal
    const typeNextChar = () => {
      if (currentIndex < terminalText.length) {
        setDisplayedText(terminalText.substring(0, currentIndex + 1));
        currentIndex++;

        // Much faster typing speed
        const isNewline = terminalText[currentIndex - 1] === '\n';
        const delay = isNewline ? 10 + Math.random() * 30 : 1 + Math.random() * 5;

        setTimeout(typeNextChar, delay);
      } else {
        // Finished typing
        // Waiting for user to press Ctrl+C
      }
    };

    // Start typing after a short delay
    const initialDelay = setTimeout(typeNextChar, 500);

    // Blinking cursor
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => {
      clearTimeout(initialDelay);
      clearInterval(cursorInterval);
    };
  }, [onComplete]);

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center p-5 sm:p-8 overflow-hidden pointer-events-auto cursor-pointer"
      onClick={() => onComplete && onComplete()}
    >
      <div className="relative w-full max-w-4xl bg-black rounded-xl overflow-hidden border border-gray-800/60 shadow-[0_0_30px_-12px_rgba(59,130,246,0.15)] ring-1 ring-white/5 backdrop-blur-sm cursor-default">
        {/* MacOS style terminal header */}
        <div className="relative flex items-center px-6 py-4 bg-[#111] border-b border-gray-800/50">
          <div className="flex gap-2.5 shrink-0 z-10" style={{ paddingLeft: '15px', paddingTop: '7px', paddingBottom: '7px' }}>
            <div className="w-3.5 h-3.5 rounded-full bg-red-500/80 border border-red-600"></div>
            <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/80 border border-yellow-600"></div>
            <div className="w-3.5 h-3.5 rounded-full bg-green-500/80 border border-green-600"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-2xl text-gray-400 tracking-wider font-medium" style={{ fontFamily: 'var(--font-vt323)' }}>
              aakrit@portfolio ~ bash - 80x24
            </div>
          </div>
        </div>

        {/* Terminal Content */}
        <div
          ref={terminalRef}
          data-lenis-prevent="true"
          className="p-6 h-[80vh] sm:h-[60vh] overflow-y-auto hide-scrollbar text-2xl sm:text-2xl text-red-500/90 leading-relaxed whitespace-pre-wrap selection:bg-red-500/30 text-left [scrollbar-width:none] cursor-text"
          style={{ paddingLeft: '15px', fontFamily: 'var(--font-vt323)' }}
          onClick={() => onComplete && onComplete()}
        >
          {renderFormattedText(displayedText)}
          <span className={`inline-block w-2.5 h-6 ml-2 align-middle bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)] ${showCursor ? 'opacity-100' : 'opacity-0'}`}></span>
        </div>
      </div>
    </div>
  );
}
