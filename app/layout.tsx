import "./globals.css";
import type { Metadata } from "next";
import { Inter, Quicksand, Nunito } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AppShell } from "@/components/layout/app-shell";
import { AnalyticsInjector } from "@/components/analytics/AnalyticsInjector";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import ScrollSignupPopup from "@/components/home/scroll-signup-popup";
import { AuthProvider } from "@/components/auth/auth-context";

import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  fallback: ["system-ui", "sans-serif"],
});

const quicksand = Quicksand({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-quicksand",
  fallback: ["system-ui", "sans-serif"],
});

const nunito = Nunito({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-nunito",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  applicationName: "eCampus",
  referrer: "strict-origin-when-cross-origin",
  title: "eCampus — Your Career Starts Here",
  description:
    "AI-powered education discovery for Indian Gen Z. Find your perfect degree, compare universities, and get personalised career guidance in seconds.",

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  openGraph: {
    siteName: "eCampus",
    images: [{ url: "" }],
  },

  twitter: {
    card: "summary_large_image",
    images: [{ url: "" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${quicksand.variable} ${nunito.variable} font-sans`}
      suppressHydrationWarning
    >
      <head>
        {/* og:site_name and application-name come from `metadata` above (one tag each) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              // Site name Google shows in search results (keep in sync with applicationName / openGraph.siteName)
              "name": "eCampus",
              "alternateName": ["eCampus Edu", "ecampusapp.com"],
              "url": "https://www.ecampusapp.com/",
            }),
          }}
        />
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-18451315310"
          strategy="afterInteractive"
        />
        <Script id="google-tag-aw-18451315310" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'AW-18451315310');
          `}
        </Script>
      </head>
      <body
        className={`${inter.className} antialiased min-h-screen flex flex-col bg-white text-slate-900`}
      >
        <AnalyticsInjector />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <AuthProvider>
            <AppShell>{children}</AppShell>
            <FloatingWhatsApp phoneNumber="919873794789" />
            {/* Sign-up nudge: after 5s or 50% scroll, once per session, everywhere except /dashboard */}
            <ScrollSignupPopup />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
