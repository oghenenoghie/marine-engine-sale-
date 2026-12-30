import localFont from "next/font/local";

// Kept in the repository: builds failed at random when Google Fonts returned addresses Next.js 15 cannot read.
// Space Grotesk tops out at weight 700 (no 800) — `font-extrabold` (800)
// usage sitewide synthetic-bolds from 700, which reads fine on a geometric
// sans; this is an accepted tradeoff, not an oversight.
export const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-display",
  weight: "300 700",
  display: "swap",
});

export const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
});

export const plexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-mono",
  display: "swap",
});
