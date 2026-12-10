"use client";
/* eslint-disable @next/next/no-img-element -- small pre-sized logo PNG */

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { NAV } from "@/lib/content";
import { scrollToHash } from "./Motion";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const toggle = useRef<HTMLButtonElement>(null);

  // Highlight the section in view.
  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    if (!open) return;
    // Escape closes the menu and returns focus to the toggle.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    e.stopPropagation();
    setOpen(false);
    // Close first, then scroll, so no invisible layer is left over the page.
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToHash(href)));
  };

  return (
    <header
      className="sticky top-0 z-50 bg-bg"
      style={{ height: "var(--header-h)" }}
    >
      <div className="flex h-full items-center justify-between" style={{ paddingInline: "var(--edge)" }}>
        <a href="#top" onClick={(e) => go(e, "#top")} className="block shrink-0">
          <img src="/img/logo.png" alt="BYND, back to top" width={102} height={42} className="h-[42px] w-auto" />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-[clamp(18px,2.2vw,34px)]">
            {NAV.map((n) => {
              const on = active === n.href.slice(1);
              return (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={(e) => go(e, n.href)}
                    aria-current={on ? "true" : undefined}
                    className={`py-2 font-semibold transition-colors duration-200 hover:text-lime ${on ? "text-lime" : "text-ink"}`}
                    style={{ fontSize: "var(--nav-size)", fontStretch: "105%" }}
                  >
                    {n.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href="#passes" onClick={(e) => go(e, "#passes")} className="btn btn-lime hidden sm:inline-flex !min-h-[44px]">
            Join now <span className="arrow" aria-hidden>→</span>
          </a>
          <button
            ref={toggle}
            type="button"
            className="relative grid h-11 w-11 place-items-center rounded-[4px] bg-tile lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute h-[2px] w-5 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[5px]"}`} />
            <span className={`absolute h-[2px] w-5 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[5px]"}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed inset-x-0 bottom-0 overscroll-contain bg-bg lg:hidden"
            style={{ top: "var(--header-h)", padding: "var(--seam)" }}
          >
            <ul className="seam-grid h-full" style={{ gridAutoRows: "1fr" }}>
              {NAV.map((n) => (
                <li key={n.href} className="tile">
                  <a
                    href={n.href}
                    onClick={(e) => go(e, n.href)}
                    className="display flex h-full items-center text-[clamp(28px,8vw,44px)] text-ink active:text-lime"
                    style={{ paddingInline: "var(--pad)" }}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
              <li className="tile !bg-lime">
                <a
                  href="#passes"
                  onClick={(e) => go(e, "#passes")}
                  className="flex h-full items-center justify-between font-bold text-black"
                  style={{ paddingInline: "var(--pad)", fontSize: 20 }}
                >
                  Join now <span aria-hidden>→</span>
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
