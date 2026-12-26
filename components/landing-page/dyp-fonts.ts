import { Google_Sans, Poppins } from "next/font/google";

// dypatiledu.com's typefaces for the D. Y. Patil LP sections copied from its site: Poppins headings, Google Sans text.
// Self-hosted by next/font (no request to Google), one weight each, and `preload: false`, so other pages never fetch
// the files: a browser only downloads an @font-face file once text on the page actually uses it.

export const dypPoppins = Poppins({ weight: "600", subsets: ["latin"], display: "swap", preload: false });

export const dypGoogleSans = Google_Sans({ weight: "600", subsets: ["latin"], display: "swap", preload: false });
