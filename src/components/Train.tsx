"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Pic from "./Pic";
import SplitHeading from "./SplitHeading";
import { TRAIN, wa, type TrainKey } from "@/lib/content";
import { useUrlTab } from "@/lib/useUrlTab";

const KEYS = TRAIN.map((t) => t.key);

export default function Train() {
  const [key, setKey] = useUrlTab<TrainKey>("train", "classes", KEYS);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  // Tab photos download on first hover, focus or selection, not all at once.
  const [seen, setSeen] = useState<ReadonlySet<TrainKey>>(() => new Set());
  const warm = (k: TrainKey) => setSeen((s) => (s.has(k) ? s : new Set(s).add(k)));
  // Keep the outgoing photo mounted so it can fade out.
  const select = (k: TrainKey) => {
    warm(key);
    warm(k);
    setKey(k);
  };
  const cur = TRAIN.find((t) => t.key === key)!;

  const onKey = (e: React.KeyboardEvent, idx: number) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = (idx + dir + TRAIN.length) % TRAIN.length;
    select(TRAIN[next].key);
    tabs.current[next]?.focus();
  };

  return (
    <section id="train" aria-labelledby="train-title" className="frame">
      <div className="seam-grid lg:grid-cols-12" style={{ gridTemplateRows: "auto" }}>
        {/* Photo for the active way to train */}
        <div className="tile aspect-[4/3] lg:col-span-7 lg:aspect-auto" data-reveal>
          {TRAIN.filter((t) => t.key === key || seen.has(t.key)).map((t) => (
            <motion.div
              key={t.key}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: t.key === key ? 1 : 0, scale: t.key === key ? 1 : 1.05 }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              aria-hidden={t.key !== key}
            >
              <Pic name={t.img} alt={t.key === key ? t.alt : ""} sizes="(min-width:1024px) 92vw, 100vw" />
            </motion.div>
          ))}
        </div>

        <div className="seam-grid min-h-0 lg:col-span-5" style={{ gridTemplateRows: "auto 1fr" }}>
          {/* Heading + tabs */}
          <div className="tile tile-pad" data-reveal>
            <SplitHeading id="train-title" lines={[<>Train at <span translate="no">BYND</span></>]} />
            <div role="tablist" aria-label="Ways to train" className="mt-5 flex flex-wrap gap-[var(--seam)]">
              {TRAIN.map((t, idx) => {
                const on = t.key === key;
                return (
                  <button
                    key={t.key}
                    ref={(el) => {
                      tabs.current[idx] = el;
                    }}
                    role="tab"
                    id={`tab-${t.key}`}
                    aria-selected={on}
                    aria-controls="train-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => select(t.key)}
                    onPointerEnter={() => warm(t.key)}
                    onFocus={() => warm(t.key)}
                    onKeyDown={(e) => onKey(e, idx)}
                    className={`btn !min-h-[46px] ${on ? "btn-on" : "bg-tile-2 text-ink hover:text-lime"}`}
                  >
                    <span translate={t.key === "fit" ? "no" : undefined}>{t.tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Details */}
          <div className="tile tile-pad min-h-[300px] lg:min-h-0" id="train-panel" role="tabpanel" aria-labelledby={`tab-${key}`} data-reveal>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="flex h-full flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <h3 className="display text-[clamp(26px,2.4vw,40px)] text-lime">{cur.title}</h3>
                  <p className="lead !text-ink">{cur.text}</p>
                </div>
                {cur.points.length > 0 && (
                  <ul className={`space-y-2 ${cur.chips ? "hide-short" : ""}`}>
                    {cur.points.map((p) => (
                      <li key={p} className="flex gap-3 text-muted">
                        <span aria-hidden className="mt-[9px] h-[7px] w-[7px] shrink-0 rotate-45 bg-lime" />
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
                {cur.chips && (
                  <ul className="flex flex-wrap gap-[var(--seam)]">
                    {cur.chips.map((c) => (
                      <li key={c} className="chip chip-lg">{c}</li>
                    ))}
                  </ul>
                )}
                <a href={wa(cur.cta)} target="_blank" rel="noopener noreferrer" className="btn btn-lime self-start">
                  Book on WhatsApp <span className="arrow" aria-hidden>→</span>
                </a>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
