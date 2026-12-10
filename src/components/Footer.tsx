/* eslint-disable @next/next/no-img-element -- small pre-sized logo PNG */
import { INSTAGRAM_URL, NAV, WHATSAPP_DISPLAY, wa } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-bg" style={{ padding: "var(--seam)" }}>
      <div
        className="tile flex flex-wrap items-center justify-between gap-x-8 gap-y-3 lg:flex-nowrap"
        style={{ minHeight: "calc(var(--footer-h) - 2 * var(--seam))", paddingInline: "var(--pad)", paddingBlock: 18 }}
      >
        <a href="#top" className="shrink-0">
          <img src="/img/logo.png" alt="BYND, back to top" width={88} height={36} className="h-9 w-auto" loading="lazy" />
        </a>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="font-semibold text-ink transition-colors hover:text-lime inline-flex items-center pointer-coarse:min-h-11" style={{ fontSize: "var(--nav-size)", fontStretch: "105%" }}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1" style={{ fontSize: "var(--nav-size)" }}>
          <a href={wa("Hi BYND!")} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink hover:text-lime inline-flex items-center pointer-coarse:min-h-11">
            {WHATSAPP_DISPLAY}
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink hover:text-lime inline-flex items-center pointer-coarse:min-h-11">
            @bynd.bali
          </a>
          <span className="text-[14px] text-muted">© 2026 BYND Fitness Club Bali</span>
        </div>
      </div>
    </footer>
  );
}
