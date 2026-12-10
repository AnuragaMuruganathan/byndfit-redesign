"use client";
/* eslint-disable @next/next/no-img-element -- tiny crown mark */

import { useState } from "react";
import { motion } from "motion/react";
import Pic from "./Pic";
import SplitHeading from "./SplitHeading";
import { PLANS, RECOVERY, RECOVERY_EXTRAS, formatIDR } from "@/lib/content";

const POOL_FROM = Math.min(...PLANS.find((p) => p.key === "pool")!.prices.map((p) => p.price));
const WIPE = { duration: 0.75, ease: [0.65, 0, 0.35, 1] as const };
/* The outgoing photo holds still until the incoming one has covered it */
const HOLD = { duration: 0, delay: WIPE.duration };

export default function Recovery() {
  const [active, setActive] = useState(0);
  // Other photos download once the visitor reaches for the list, not on page load.
  const [warm, setWarm] = useState(false);

  return (
    <section id="recovery" aria-labelledby="recovery-title" className="frame">
      <div className="seam-grid lg:grid-cols-12" style={{ gridTemplateRows: "1fr auto" }}>
        {/* Heading + extras + facility list */}
        <div className="tile tile-pad flex flex-col gap-5 lg:col-span-5 lg:row-span-2" data-reveal>
          <SplitHeading id="recovery-title" lines={["Pool &", "recovery"]} />
          <p className="lead max-w-[42ch]">Recover body and mind, then take in the rice field views.</p>
          <ul className="flex flex-wrap gap-[var(--seam)]" aria-label="Also in the recovery area">
            {RECOVERY_EXTRAS.map((x) => (
              <li key={x} className="chip">{x}</li>
            ))}
          </ul>
          <ul
            className="flex flex-1 flex-col border-t border-line"
            role="list"
            onPointerEnter={() => setWarm(true)}
            onFocus={() => setWarm(true)}
          >
            {RECOVERY.map((r, k) => {
              const on = k === active;
              return (
                <li key={r.name} className="flex flex-1 border-b border-line">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(k)}
                    onFocus={() => setActive(k)}
                    onClick={() => setActive(k)}
                    aria-pressed={on}
                    className="group flex w-full items-center justify-between gap-4 py-[clamp(8px,2vh,22px)] text-left"
                  >
                    <span
                      className={`display text-[clamp(24px,min(2.9vw,5.2vh),46px)] transition-[color,transform] duration-300 ${on ? "translate-x-2 text-lime" : "text-ink group-hover:text-lime"}`}
                    >
                      {r.name}
                    </span>
                    {on && <img src="/img/crown.png" alt="" width={48} height={16} className="h-4 w-auto" />}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="hide-short text-[15px] text-muted">Open 6 am – 7:30 pm, included with every pass.</p>
        </div>

        {/* Photo that follows the list. Wipe = outer slides in, inner slides the opposite way (transform only) */}
        <div className="tile aspect-[4/3] lg:col-span-7 lg:aspect-auto" data-reveal>
          {RECOVERY.map((r, k) => {
            const on = k === active;
            if (!on && !warm) return null;
            return (
              <motion.div
                key={r.img}
                className="absolute inset-0 overflow-hidden"
                style={{ zIndex: on ? 2 : 1 }}
                initial={false}
                animate={{ x: on ? "0%" : "100%" }}
                transition={on ? WIPE : HOLD}
                aria-hidden={!on}
              >
                <motion.div
                  className="absolute inset-0"
                  initial={false}
                  animate={{ x: on ? "0%" : "-100%" }}
                  transition={on ? WIPE : HOLD}
                >
                  <Pic name={r.img} alt={on ? r.alt : ""} sizes="(min-width:1024px) 58vw, 100vw" />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <a
          href="#passes"
          className="tile tile-pad group flex flex-wrap items-center justify-between gap-x-6 gap-y-2 !bg-lime text-black lg:col-span-7"
          data-reveal
        >
          <span>
            <span className="block text-[15px] font-semibold">Pool &amp; Recovery pass, no gym access</span>
            <span className="display nums mt-1 block text-[clamp(24px,2.2vw,36px)]">From IDR {formatIDR(POOL_FROM)}</span>
          </span>
          <span className="flex items-center gap-3 font-bold">
            See all passes
            <span aria-hidden className="text-2xl transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </a>
      </div>
    </section>
  );
}
