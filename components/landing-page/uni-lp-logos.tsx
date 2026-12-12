import React from "react";
import Image from "next/image";

// University logos for the CU / VGU landing pages: the hero's "Accelerate Your Career" pill and the navbar.
// Kept apart from the page data (programmes, fees…) so the navbar can import just these.

export interface CroppableLogo {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Visible part of the image, in % of its width / height (trims empty margins in the file) */
  crop?: { left: number; top: number; width: number; height: number };
}

export const CU_BADGE_LOGO: CroppableLogo = {
  src: "https://ecampus-admin-ui.b-cdn.net/blogs/cu-online-1794552460204-2l4t7d.png",
  alt: "Chandigarh University Online",
  width: 1920,
  height: 1080,
  crop: { left: 5.26, top: 13.89, width: 93.49, height: 71.39 },
};

export const VGU_BADGE_LOGO: CroppableLogo = {
  src: "https://ecampus-admin-ui.b-cdn.net/blogs/20-1786943010266-im1sdn.svg",
  alt: "Vivekananda Global University Online",
  width: 118,
  height: 43,
  crop: { left: 23.64, top: 12.97, width: 52.21, height: 72.8 },
};

/** The university logo for a landing-page path ("/lp/cu-online", "/lp/vgu-online"), if it is one of these pages */
export function uniLogoForPath(pathname?: string | null): CroppableLogo | null {
  const slug = (pathname ?? "").toLowerCase().match(/^\/lp\/([^/?#]+)/)?.[1] ?? "";
  if (slug === "cu-online") return CU_BADGE_LOGO;
  if (slug === "vgu-online") return VGU_BADGE_LOGO;
  return null;
}

/**
 * A logo shown at a fixed height with its empty margins cut off: a window the size of the visible
 * artwork, with the image scaled up and shifted inside it. Width follows from the crop's aspect ratio.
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
  const c = logo.crop ?? { left: 0, top: 0, width: 100, height: 100 };
  return (
    <span
      className={`relative block shrink-0 overflow-hidden ${className}`}
      style={{ aspectRatio: `${logo.width * c.width} / ${logo.height * c.height}` }}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        priority={priority}
        unoptimized // CDN files served as-is (SVG / pre-sized PNG), same as the hero pill
        className="absolute max-w-none"
        style={{
          width: `${10000 / c.width}%`,
          height: `${10000 / c.height}%`,
          left: `${(-100 * c.left) / c.width}%`,
          top: `${(-100 * c.top) / c.height}%`,
        }}
      />
    </span>
  );
}
