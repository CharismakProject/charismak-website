"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";

import { isFestive } from "@/lib/festive";

/** Starts from the server's answer, then checks the visitor's clock so a cached page never shows an expired greeting. */
function useFestive(initial: boolean) {
  const [on, setOn] = useState(initial);
  useEffect(() => { setOn(isFestive()); }, []);
  return on;
}

const BULBS = ["#B3230C", "#1F6FB2", "#E3A72F"];

function Lights() {
  return (
    <svg className="cx-lights" width="100%" height="24" aria-hidden="true">
      <defs>
        <pattern id="cx-lights" width="120" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 1 Q30 14 60 1 Q90 14 120 1" fill="none" stroke="#0D3352" strokeWidth="1.2" />
          {[[12, 6], [30, 8], [48, 6], [72, 6], [90, 8], [108, 6]].map(([x, y], i) => (
            <g key={x} className={`cx-bulb cx-bulb-${i % 3}`}>
              <rect x={x - 1.5} y={y - 1} width="3" height="3" fill="#0D3352" />
              <ellipse cx={x} cy={y + 6} rx="3.2" ry="4.6" fill={BULBS[i % 3]} />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="24" fill="url(#cx-lights)" />
    </svg>
  );
}

/** Lights and a one-line greeting under the menu. It scrolls away with the page. */
export function FestiveStrip({ initial }: { initial: boolean }) {
  if (!useFestive(initial)) return null;
  return (
    <div className="cx-festive-strip" role="note">
      <Lights />
      <p>Compliments of the season <span>and a happy 2027 to you and yours</span></p>
    </div>
  );
}

function Burst({ className, color, second }: { className: string; color: string; second: string }) {
  return (
    <svg viewBox="-60 -60 120 120" className={className} aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 22.5})`} stroke={i % 2 ? second : color} fill={i % 2 ? second : color}>
          <line x1="0" y1={i % 2 ? -18 : -14} x2="0" y2={i % 2 ? -34 : -46} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="0" cy={i % 2 ? -42 : -54} r="2.4" stroke="none" />
        </g>
      ))}
    </svg>
  );
}

/** Confetti over the first screen for a few seconds, once per visit. */
function Confetti() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (window.sessionStorage.getItem("cx-confetti")) return;
      window.sessionStorage.setItem("cx-confetti", "1");
    } catch { /* storage unavailable: show it anyway */ }
    setShow(true);
    const timer = setTimeout(() => setShow(false), 10000);
    return () => clearTimeout(timer);
  }, []);
  if (!show) return null;
  return (
    <div className="cx-confetti" aria-hidden="true">
      {Array.from({ length: 36 }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37 + 5) % 100}%`,
            background: BULBS[i % 3],
            borderRadius: i % 4 === 0 ? "50%" : "1px",
            animationDelay: `${((i * 53) % 40) / 10}s`,
            animationDuration: `${4 + ((i * 29) % 20) / 10}s`,
            "--drift": `${((i * 41) % 120) - 60}px`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}

/** Homepage greeting, above the main headline. */
export function FestiveGreeting({ initial }: { initial: boolean }) {
  if (!useFestive(initial)) return null;
  return (
    <section className="cx-greeting" aria-label="Season's greetings">
      <Confetti />
      <Burst className="cx-burst cx-burst-left" color="#B3230C" second="#E3A72F" />
      <Burst className="cx-burst cx-burst-right" color="#1F6FB2" second="#B3230C" />
      <div>
        <h2>Happy New Year!</h2>
        <p>
          Compliments of the season from all of us at Charismak Project. We wish you, your family and your business good health, peace and a prosperous 2027. Thank you for visiting.
        </p>
        <Link href="/quote">Planning to build this year? Talk to us <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section>
  );
}
