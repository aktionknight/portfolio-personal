"use client";
import { useState, useEffect, useRef } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+";

export default function DecoderText({ text, delay = 0 }: { text: string, delay?: number }) {
  const [displayText, setDisplayText] = useState("");
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const t = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(t);
  }, [delay, isVisible]);

  useEffect(() => {
    if (!started) return;

    let frame = 0;
    const length = text.length;
    let currentText = Array(length).fill("");

    const interval = setInterval(() => {
      let allDone = true;

      const newText = currentText.map((char, index) => {
        const charStartFrame = index * 2;

        if (frame < charStartFrame) return "";

        if (frame >= charStartFrame + 15) {
          return text[index];
        } else {
          allDone = false;
          if (text[index] === " ") return " ";
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      });

      setDisplayText(newText.join(""));
      frame++;

      if (allDone && frame > length * 2 + 15) {
        clearInterval(interval);
        setCompleted(true);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [text, started]);

  return (
    <span ref={containerRef} className="inline-block relative">
      {displayText}
      {(!completed || started) && (
        <span className={`inline-block w-2 md:w-4 h-[0.8em] ml-4 opacity-80 ${completed ? 'animate-pulse animation-duration-10' : ''}`} style={{ paddingLeft: '15px', backgroundColor: 'var(--text-primary, currentColor)' }}></span>
      )}
    </span>
  );
}
