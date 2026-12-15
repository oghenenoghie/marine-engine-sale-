"use client";

import { useEffect, useState } from "react";

const snowflakes = Array.from({ length: 22 }, (_, index) => ({
  left: (index * 37 + 11) % 100,
  delay: (index % 8) * -1.7,
  duration: 9 + (index % 6) * 1.8,
  size: 5 + (index % 4) * 2,
}));

export function FestiveWelcome() {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <section
      className="shipcove-festive fixed inset-0 z-[100] flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#f5f4f0] px-6 py-12 text-[#17191b]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shipcove-festive-title"
    >
      <div className="shipcove-festive-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {snowflakes.map((flake, index) => (
          <span
            key={index}
            className="shipcove-snowflake"
            style={{
              left: `${flake.left}%`,
              animationDelay: `${flake.delay}s`,
              animationDuration: `${flake.duration}s`,
              width: flake.size,
              height: flake.size,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
        <div className="shipcove-welcome-rise flex flex-col items-center">
          <div className="flex h-14 w-14 items-center justify-center border border-[#b59a69] text-xl font-semibold tracking-[-0.08em]">
            ST
          </div>
          <p className="mt-4 font-display text-2xl font-bold tracking-tight">SHIPCOVE</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.32em] text-[#73777b]">
            Trading
          </p>
          <span className="mt-6 block h-px w-12 bg-[#b59a69]" />
        </div>

        <div className="relative mt-8 flex flex-col items-center">
          <p className="shipcove-year font-display text-[clamp(7rem,27vw,17rem)] font-light leading-[0.78] tracking-[-0.075em] text-[#17191b]">
            2027
          </p>
          <div className="shipcove-ribbon relative z-10 -mt-2 -rotate-2 bg-[#b59a69] px-8 py-3 sm:px-14">
            <h1
              id="shipcove-festive-title"
              className="font-display text-[clamp(1.05rem,3.4vw,1.9rem)] italic leading-tight text-white"
            >
              Merry Christmas &amp; Happy New Year
            </h1>
          </div>
        </div>

        <p className="shipcove-welcome-rise mt-10 font-mono text-[10px] uppercase tracking-[0.34em] text-[#73777b] [animation-delay:500ms]">
          Season’s Greetings
        </p>
        <p className="shipcove-welcome-rise mt-4 max-w-md text-sm leading-7 text-[#555b60] [animation-delay:650ms] sm:text-base">
          Thank you for being part of our journey. Wishing you a peaceful Christmas
          and a prosperous New Year.
        </p>

        <button
          type="button"
          onClick={() => setOpen(false)}
          className="shipcove-welcome-rise mt-10 inline-flex min-h-12 items-center justify-center border border-[#17191b] bg-[#17191b] px-8 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:border-[#b59a69] hover:bg-[#b59a69] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b59a69] [animation-delay:800ms]"
        >
          Continue to Website <span className="ml-3 text-base" aria-hidden="true">→</span>
        </button>
      </div>

      <p className="absolute bottom-6 z-10 font-mono text-[9px] uppercase tracking-[0.22em] text-[#92969a]">
        Shipcove Trading · 2026 / 2027
      </p>
    </section>
  );
}
