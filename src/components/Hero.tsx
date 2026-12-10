"use client";
/* eslint-disable @next/next/no-img-element -- tiny crown mark */

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Pic from "./Pic";
import { TICKER, wa } from "@/lib/content";

const SLIDES = [
  { name: "hero-gym", alt: "BYND training floor under the bamboo roof with Rogue rigs", pos: "50% 55%" },
  { name: "hero-team", alt: "Members lifting together during a group class", pos: "50% 60%" },
  { name: "hero-run", alt: "Running group outside the gym in Canggu", pos: "50% 40%" },
  { name: "hero-pool", alt: "25m lap pool beside the rice fields", pos: "50% 50%" },
];

const LINES = ["Raise your", "standards.", "Go beyond."];

export default function Hero() {
  const [i, setI] = useState(0);
  const [ready, setReady] = useState(false); // other slides load only after the page is idle
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // Defer slides 2-4 so the first screen only downloads one photo.
  useEffect(() => {
    if (reduce) return;
    const start = () => {
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
      ric(() => setReady(true));
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [reduce]);

  // Pause when the hero is off-screen or the tab is hidden (no visible control, per the brief).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && !document.hidden), { threshold: 0.2 });
    io.observe(el);
    const onVis = () => setVisible(!document.hidden && el.getBoundingClientRect().bottom > 0);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    if (reduce || !ready || !visible) return;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, [reduce, ready, visible]);

  return (
    <section ref={ref} id="home" aria-label="BYND Fitness Club Bali" className="frame">
      <div className="seam-grid min-h-[calc(100svh-var(--header-h)-var(--seam))] lg:min-h-0" style={{ gridTemplateRows: "1fr auto" }}>
        <div className="tile">
          {/* Slideshow: crossfade with a slow settle, no indicators or controls */}
          {SLIDES.map((s, k) => {
            if (k > 0 && !ready) return null;
            const on = k === i;
            return (
              <motion.div
                key={s.name}
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: on ? 1 : 0 }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
                aria-hidden={!on}
              >
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: reduce || k === 0 ? 1 : 1.08 }}
                  animate={{ scale: on || reduce ? 1 : 1.08 }}
                  transition={on ? { duration: 7, ease: "easeOut" } : { duration: 0, delay: 1.4 }}
                >
                  <Pic
                    name={s.name}
                    mobile={`${s.name}-m`}
                    alt={on ? s.alt : ""}
                    sizes="100vw"
                    priority={k === 0}
                    style={{ objectPosition: s.pos }}
                  />
                </motion.div>
              </motion.div>
            );
          })}

          {/* Readability shade only behind the text corner */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: "linear-gradient(15deg, rgba(0,0,0,.78) 0%, rgba(0,0,0,.45) 38%, rgba(0,0,0,0) 65%)" }}
          />

          <div className="relative flex h-full flex-col justify-end" style={{ padding: "var(--pad)" }}>
            {/* CSS-driven reveal: shows even before JavaScript has loaded */}
            <h1 className="display text-[clamp(52px,8.4vw,150px)] text-ink">
              {LINES.map((l, k) => (
                <span className="split-line" key={l}>
                  <span className={`hero-rise ${k === 2 ? "text-lime" : ""}`} style={{ animationDelay: `${0.12 + k * 0.1}s` }}>
                    {l}
                  </span>
                </span>
              ))}
            </h1>
            <div className="hero-fade mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
              <p className="text-[clamp(16px,1.25vw,20px)] text-ink/90 lg:whitespace-nowrap">
                Functional fitness gym in the heart of Canggu,&nbsp;Bali.
              </p>
              <div className="flex flex-wrap gap-[var(--seam)]">
                <a href="#passes" className="btn btn-lime">
                  Join us now <span className="arrow" aria-hidden>→</span>
                </a>
                <a href={wa("Hi BYND, I'd like to book a visit.")} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  Book on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Crown ticker: everything BYND offers, separated by the logo crown */}
        <div className="tile !bg-lime">
          <div className="flex w-max ticker-track py-3.5">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 items-center" aria-label={copy === 0 ? "Facilities" : undefined} aria-hidden={copy === 1 || undefined}>
                {TICKER.map((t) => (
                  <li key={t} className="flex items-center">
                    <span className="display whitespace-nowrap px-6 text-[clamp(20px,1.9vw,30px)] text-black">{t}</span>
                    <img src="/img/crown.png" alt="" width={48} height={16} className="h-4 w-auto brightness-0" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
