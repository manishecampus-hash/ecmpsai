import React from "react";
import Image from "next/image";

// University logos for the CU / VGU landing pages: the hero's "Accelerate Your Career" pill and the navbar.
// Kept apart from the page data (programmes, fees…) so the navbar can import just these.

export interface CroppableLogo {
  src: string;
  alt: string;
  /** Serve through the image optimizer (the 170 KB PNG becomes a few KB) instead of the CDN file as-is */
  optimize?: boolean;
}

export const CU_BADGE_LOGO: CroppableLogo = {
  src: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/cu-lp.png",
  alt: "Chandigarh University Online",
};

export const VGU_BADGE_LOGO: CroppableLogo = {
  src: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/vgu-lp.png",
  alt: "Vivekananda Global University Online",
};

export const MUJ_BADGE_LOGO: CroppableLogo = {
  src: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/mju-lp.png",
  alt: "Manipal University Jaipur Online",
};

export const SMU_BADGE_LOGO: CroppableLogo = {
  src: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/smu-lp.png",
  alt: "Sikkim Manipal University Online",
};

export const DYPATIL_BADGE_LOGO: CroppableLogo = {
  src: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/dypatil-lp.png",
  alt: "D. Y. Patil Online",
};

export const SHOOLINI_BADGE_LOGO: CroppableLogo = {
  src: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/shoolini-lp.png",
  alt: "Shoolini University Online",
};

export const LPU_BADGE_LOGO: CroppableLogo = {
  src: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/lpu-lp-logo.png",
  alt: "LPU Online and eCampus: 4 years enrollment partner",
  optimize: true,
};

export const AMITY_BADGE_LOGO: CroppableLogo = {
  src: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/amity-lp-logo.png",
  alt: "Amity University Online and eCampus: 4 years enrollment partner",
  optimize: true,
};

export const ATLAS_BADGE_LOGO: CroppableLogo = {
  src: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/atlas-lp-logo.png",
  alt: "ATLAS SkillTech University and eCampus: 4 years enrollment partner",
  optimize: true,
};

/** The university logo for a single-university LP, if the path is configured here. */
export function uniLogoForPath(pathname?: string | null): CroppableLogo | null {
  const slug = (pathname ?? "").toLowerCase().match(/^\/lp\/([^/?#]+)/)?.[1] ?? "";
  if (slug === "cu-online") return CU_BADGE_LOGO;
  if (slug === "vgu-online") return VGU_BADGE_LOGO;
  if (slug === "smu-online") return SMU_BADGE_LOGO;
  if (slug === "muj-online") return MUJ_BADGE_LOGO;
  if (slug === "dypatil-online") return DYPATIL_BADGE_LOGO;
  if (slug === "shoolini-online") return SHOOLINI_BADGE_LOGO;
  if (slug === "online-lpu" || slug === "lpuonline") return LPU_BADGE_LOGO;
  if (slug === "amity-online" || slug === "amityonline") return AMITY_BADGE_LOGO;
  if (slug === "atlas-online" || slug === "atlasonline") return ATLAS_BADGE_LOGO;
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
        unoptimized={!logo.optimize} // CDN files served as-is (SVG / pre-sized PNG), same as the hero pill
        className="object-contain"
      />
    </span>
  );
}
