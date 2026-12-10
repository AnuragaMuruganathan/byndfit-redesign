"use client";

import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import Pic from "./Pic";
import SplitHeading from "./SplitHeading";
import { CLASS_ENTRY_PRICE, PLANS, formatIDR, wa, type PlanKey } from "@/lib/content";
import { useUrlTab } from "@/lib/useUrlTab";

const KEYS = PLANS.map((p) => p.key);

export default function Passes() {
  const [key, setKey] = useUrlTab<PlanKey>("plan", "all", KEYS);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const plan = PLANS.find((p) => p.key === key)!;

  const onKey = (e: React.KeyboardEvent, idx: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    const next = (idx + dir + PLANS.length) % PLANS.length;
    setKey(PLANS[next].key);
    tabs.current[next]?.focus();
  };

  return (
    <section id="passes" aria-labelledby="passes-title" className="frame">
      <div className="seam-grid lg:grid-cols-12">
        <div className="seam-grid min-h-0 lg:col-span-5 lg:grid-rows-[auto_1fr_auto]">
          <div className="tile tile-pad flex flex-col gap-5" data-reveal>
            <SplitHeading id="passes-title" lines={["Memberships"]} />
            <div role="tablist" aria-label="Membership type" className="flex flex-wrap gap-[var(--seam)]">
              {PLANS.map((p, idx) => {
                const on = p.key === key;
                return (
                  <button
                    key={p.key}
                    ref={(el) => {
                      tabs.current[idx] = el;
                    }}
                    role="tab"
                    id={`plan-${p.key}`}
                    aria-selected={on}
                    aria-controls="plan-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setKey(p.key)}
                    onKeyDown={(e) => onKey(e, idx)}
                    className={`btn !min-h-[46px] ${on ? "btn-on" : "bg-tile-2 text-ink hover:text-lime"}`}
                  >
                    {p.tab}
                  </button>
                );
              })}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={key}
                className="lead !text-ink"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                {plan.text}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="tile hidden min-h-[160px] lg:block" data-reveal data-zoom>
            <Pic name="member-bell" alt="Kettlebells on the gym floor" sizes="(min-width:1024px) 60vw, 100vw" style={{ objectPosition: "50% 55%" }} />
          </div>

          {/* Single class entry */}
          <div className="tile tile-pad flex flex-wrap items-center justify-between gap-4 !bg-tile-2" data-reveal>
            <div>
              <p className="font-semibold">1 Class Entry</p>
              <p className="text-[14px] leading-snug text-muted">One class only, no other facilities.</p>
            </div>
            <a
              href={wa(`Hi BYND, I'd like to order a 1 Class Entry (IDR ${formatIDR(CLASS_ENTRY_PRICE)}).`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-lime nums shrink-0"
            >
              IDR {formatIDR(CLASS_ENTRY_PRICE)}
              <span className="sr-only">, order 1 Class Entry on WhatsApp</span> <span className="arrow" aria-hidden>→</span>
            </a>
          </div>
        </div>

        {/* Price board */}
        <div className="seam-grid min-h-0 lg:col-span-7" style={{ gridTemplateRows: "1fr auto" }}>
          <div id="plan-panel" role="tabpanel" aria-labelledby={`plan-${key}`} className="min-h-0">
            <ul className="seam-grid h-full min-h-0" style={{ gridAutoRows: "minmax(0, 1fr)" }}>
              {plan.prices.map((p, k) => (
                <motion.li
                  key={`${key}-${p.pass}`}
                  className="min-h-[60px]"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: k * 0.035, ease: "easeOut" }}
                >
                  <a
                    href={wa(`Hi BYND, I'd like to order the ${plan.name} ${p.pass} (IDR ${formatIDR(p.price)}).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tile group flex h-full items-center justify-between gap-3 transition-colors duration-300 hover:!bg-lime hover:text-black"
                    style={{ paddingInline: "var(--pad)" }}
                  >
                    <span className="flex min-w-0 items-center gap-2 sm:gap-3">
                      <span className="display text-[clamp(15px,min(1.7vw,3vh),28px)] sm:whitespace-nowrap">{p.pass}</span>
                      {p.was && (
                        <span className="nums rounded-[4px] bg-lime px-2 py-0.5 text-[13px] font-bold text-black group-hover:bg-black group-hover:text-lime">-20%</span>
                      )}
                    </span>
                    <span className="flex shrink-0 items-center gap-3 sm:gap-4">
                      {p.was && (
                        <span className="nums hidden text-[15px] text-muted line-through group-hover:text-black/60 sm:inline">
                          <span className="sr-only">was </span>
                          {formatIDR(p.was)}
                        </span>
                      )}
                      <span className="display nums whitespace-nowrap text-[clamp(17px,min(2vw,3.6vh),34px)]">
                        <span className="mr-1.5 text-[max(12px,0.55em)] text-muted group-hover:text-black/70">IDR</span>
                        {formatIDR(p.price)}
                      </span>
                      <span className="sr-only">, order on WhatsApp</span>
                      <span aria-hidden className="hidden text-xl text-lime transition-transform duration-300 group-hover:translate-x-1 group-hover:text-black sm:inline">
                        →
                      </span>
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
          <p className="tile flex flex-wrap gap-x-6 gap-y-1 text-[14px] text-muted" style={{ padding: "14px var(--pad)" }} data-reveal>
            <span>Prices in IDR, excluding 11% government tax.</span>
            <span>3 Days Pass: 3 consecutive days.</span>
            <span>10x Pass: days need not be consecutive.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
