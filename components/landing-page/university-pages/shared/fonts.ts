import { Google_Sans, Merriweather, PT_Sans, Raleway } from "next/font/google";
import localFont from "next/font/local";

// Typefaces of lpuonline.com, amityonline.com and atlasonline.edu.in for their landing pages.
// Self-hosted by next/font. `preload: false`: the module is shared by every /lp page, and a browser only downloads
// a font file once text on the page uses it. The theme classes in app/globals.css point --font-inter at these.

const ptSans = PT_Sans({ weight: ["400", "700"], subsets: ["latin"], display: "swap", preload: false, variable: "--font-lpu" });

// PT Sans draws the rupee sign like a rouble sign, so "₹" alone comes from Noto Sans (3 KB, one character)
const rupee = localFont({
  src: "./font-files/rupee.woff2",
  weight: "400 700",
  display: "swap",
  preload: false,
  variable: "--font-rupee",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

const raleway = Raleway({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-amity" });

// Next.js has no fallback metrics for Google Sans yet, so its automatic fallback is off (same as dyp-fonts.ts)
const googleSans = Google_Sans({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-atlas",
  adjustFontFallback: false,
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"],
});

const merriweather = Merriweather({ weight: "700", subsets: ["latin"], display: "swap", preload: false, variable: "--font-atlas-serif" });

export const UNIVERSITY_FONT_CLASS = {
  lpu: `${ptSans.variable} ${rupee.variable}`,
  amity: raleway.variable,
  atlas: `${googleSans.variable} ${merriweather.variable}`,
} as const;
