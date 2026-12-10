"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Pic from "./Pic";
import SplitHeading from "./SplitHeading";
import { GALLERY_BOTTOM, GALLERY_TOP, INSTAGRAM_URL } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ALT: Record<string, string> = {
  "g-01": "Coach and member high-five beside the air bikes",
  "g-02": "Group class setting up barbell deadlifts under the bamboo roof",
  "g-03": "Two Rogue medicine balls on the rubber floor",
  "g-04": "Athletes lifting dumbbells and kettlebells in a class",
  "g-05": "Member running past the rice fields",
  "g-06": "Concept2 rowing machines against the woven bamboo roof",
  "g-07": "BYND community group photo in front of the jungle mural",
  "g-08": "Mobility class on the timber deck with rice field views",
  "g-09": "Member setting up a barbell deadlift",
  "g-10": "Close-up of hands gripping a loaded barbell",
  "g-11": "Hand dipping into the chalk bucket",
  "g-12": "Coach leading a mobility class on the deck",
  "g-13": "Athlete pushing through a hard set",
  "g-14": "Partner stretching on mats with yoga blocks",
  "g-15": "Members holding a standing balance stretch",
  "g-16": "Kettlebell class mid-swing",
  "g-17": "Class on the gymnastic rings under the bamboo canopy",
  "g-18": "Member on the bike looking out over the rice fields",
};

function Row({ names, rowRef }: { names: string[]; rowRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div className="min-h-0 overflow-hidden">
      <div ref={rowRef} className="flex h-[min(260px,56vw)] w-max gap-[var(--seam)] will-change-transform lg:h-full">
        {names.map((n) => (
          <div key={n} className="tile group aspect-[3/2] h-full shrink-0">
            <Pic name={n} alt={ALT[n] ?? "Training at BYND"} sizes="(min-width:1024px) 30vw, 85vw" className="cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Gallery() {
  const section = useRef<HTMLElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const bottom = useRef<HTMLDivElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const travel = (el: HTMLDivElement | null) => () => (el ? Math.max(0, el.scrollWidth - el.parentElement!.clientWidth) : 0);
      const st = { trigger: section.current, start: "top bottom", end: "bottom top", scrub: 0.8, invalidateOnRefresh: true };
      // Set up when the browser is idle: measuring the rows forces layout, keep it off hydration.
      const setup = contextSafe!(() => {
        gsap.fromTo(top.current, { x: 0 }, { x: () => -travel(top.current)(), ease: "none", scrollTrigger: st });
        gsap.fromTo(bottom.current, { x: () => -travel(bottom.current)() }, { x: 0, ease: "none", scrollTrigger: { ...st } });
      });
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300));
      const cic = window.cancelIdleCallback ?? window.clearTimeout;
      const id = ric(setup, { timeout: 2000 });
      return () => cic(id);
    },
    { scope: section }
  );

  return (
    <section ref={section} id="gallery" aria-labelledby="gallery-title" className="frame">
      <div className="seam-grid" style={{ gridTemplateRows: "auto 1fr 1fr" }}>
        <div className="tile tile-pad flex flex-wrap items-end justify-between gap-4" data-reveal>
          <SplitHeading id="gallery-title" lines={[<>Life at <span key="b" translate="no">BYND</span></>]} />
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            Follow @bynd.bali <span className="arrow" aria-hidden>→</span>
          </a>
        </div>
        <Row names={GALLERY_TOP} rowRef={top} />
        <Row names={GALLERY_BOTTOM} rowRef={bottom} />
      </div>
    </section>
  );
}
