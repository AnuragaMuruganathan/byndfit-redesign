import type { Metadata, Viewport } from "next";
import { Saira } from "next/font/google";
import "./globals.css";

// Saira is the closest Google font to the BYND wordmark: heavy, expanded,
// italic geometric sans. One family (with its width axis) for the whole site.
const saira = Saira({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-saira",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3100";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "BYND Fitness Club Bali | Functional fitness gym in Canggu",
  description:
    "Functional fitness gym in Canggu, Bali: daily group classes, all-day open gym, 25m lap pool, recovery area and personal training.",
  openGraph: {
    title: "BYND Fitness Club Bali",
    description: "Raise your standards. Go beyond. Functional fitness gym in Canggu, Bali.",
    images: ["/img/hero-gym-1280.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${saira.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
