import React from "react";
import Image from "next/image";

// University logos for the CU / VGU landing pages: the hero's "Accelerate Your Career" pill and the navbar.
// Kept apart from the page data (programmes, fees…) so the navbar can import just these.

export interface CroppableLogo {
  src: string;
  alt: string;
}

export const CU_BADGE_LOGO: CroppableLogo = {
  src: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/cu-lp-logo.png",
  alt: "Chandigarh University Online",
};

export const VGU_BADGE_LOGO: CroppableLogo = {
  src: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/vgu-lp-logo.png",
  alt: "Vivekananda Global University Online",
};

/** The university logo for a landing-page path ("/lp/cu-online", "/lp/vgu-online"), if it is one of these pages */
export function uniLogoForPath(pathname?: string | null): CroppableLogo | null {
  const slug = (pathname ?? "").toLowerCase().match(/^\/lp\/([^/?#]+)/)?.[1] ?? "";
  if (slug === "cu-online") return CU_BADGE_LOGO;
  if (slug === "vgu-online") return VGU_BADGE_LOGO;
  return null;
}

/**
 * A university logo shown at a fixed height while preserving the source image's aspect ratio.
 */
export function CroppedLogo({
  logo,
  className = "",
  priority = false,
}: {
  logo: CroppableLogo;
  /** Height classes for the window, e.g. "h-10 sm:h-12" */
  className?: string;
  priority?: boolean;
}) {
  return (
    <span
      className={`relative block w-[210px] shrink-0 sm:w-[240px] ${className}`}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        fill
        priority={priority}
        sizes="(min-width: 640px) 240px, 210px"
        unoptimized // CDN files served as-is (SVG / pre-sized PNG), same as the hero pill
        className="object-contain"
      />
    </span>
  );
}
