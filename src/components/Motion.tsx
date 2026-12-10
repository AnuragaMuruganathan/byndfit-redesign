"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Header height in px, read from the CSS variable so JS and CSS never disagree. */
export function headerOffset() {
  const v = getComputedStyle(document.documentElement).getPropertyValue("--header-h");
  return parseFloat(v) || 72;
}

/** Scroll so the target section's top sits exactly under the sticky header. */
export function scrollToHash(hash: string) {
  const el = hash === "#top" ? document.body : document.querySelector<HTMLElement>(hash);
  if (!el) return;
  const top = hash === "#top" ? 0 : el.getBoundingClientRect().top + window.scrollY - headerOffset();
  if (window.__lenis) window.__lenis.scrollTo(top, { duration: 1.1 });
  else window.scrollTo({ top, behavior: "smooth" });
  history.replaceState(history.state, "", location.pathname + location.search + (hash === "#top" ? "" : hash));
}

/**
 * Site-wide motion: Lenis smooth scroll, anchor handling and one-time reveals.
 * Everything stays inside its own section: no pins, no parallax outside the section box.
 */
export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    let lenis: Lenis | undefined;
    let ctx: gsap.Context | undefined;
    let refresh: (() => void) | undefined;

    // In-page anchors land exactly under the header (bound at once so early clicks work).
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute("href")!;
      if (hash.length < 2) return;
      e.preventDefault();
      scrollToHash(hash);
    };
    document.addEventListener("click", onClick);

    // Smooth scroll and scroll triggers start when the browser is idle, off the first paint.
    const start = () => {
      if (!reduce) {
        lenis = new Lenis({ duration: 1.05, smoothWheel: true });
        window.__lenis = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        const raf = (time: number) => lenis?.raf(time * 1000);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);
      }

      ctx = gsap.context(() => {
        if (reduce) return;
        root.classList.add("js-motion");

        // Tiles and blocks rise once when they enter.
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 92%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { opacity: 0, y: 26 },
              { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.07, overwrite: true }
            ),
        });

        // Kinetic headings: each line slides up out of its own clip box.
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((h) => {
          gsap.from(h.querySelectorAll(".split-line > span"), {
            yPercent: 110,
            duration: 0.8,
            ease: "power4.out",
            stagger: 0.08,
            scrollTrigger: { trigger: h, start: "top 88%", once: true },
          });
        });

        // Photos settle from a slight zoom inside their own tile.
        gsap.utils.toArray<HTMLElement>("[data-zoom] img").forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.12 },
            { scale: 1, ease: "none", scrollTrigger: { trigger: img.parentElement!, start: "top bottom", end: "bottom top", scrub: 0.6 } }
          );
        });
      });

      // Elements already in view at load must not stay hidden.
      refresh = () => ScrollTrigger.refresh();
      if (document.readyState === "complete") refresh();
      else window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);

      // Honour a hash in the URL on first load.
      if (location.hash.length > 1) setTimeout(() => scrollToHash(location.hash), 60);
    };

    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300));
    const cic = window.cancelIdleCallback ?? window.clearTimeout;
    const idle = ric(start, { timeout: 1500 });

    return () => {
      cic(idle);
      document.removeEventListener("click", onClick);
      if (refresh) window.removeEventListener("load", refresh);
      ctx?.revert();
      root.classList.remove("js-motion");
      lenis?.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return null;
}
