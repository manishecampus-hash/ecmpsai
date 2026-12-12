import Image from "next/image";
import { Newspaper } from "lucide-react";

// Media coverage from the homepage API, shown as a scrolling strip of publication logos.
// Each logo opens the article it links to (same redirectUrl as before).

export type MediaArticle = {
  name?: string;
  logo?: string;
  redirectUrl?: string;
  href?: string;
  displayOrder?: number;
  isActive?: boolean;
};

// Trimmed logo files for the outlets that have covered eCampus, used when the CMS entry has no logo.
// Keys are the outlet name in lowercase with spaces and punctuation removed.
const LOCAL_LOGOS: Record<string, { src: string; width: number }> = {
  lokmattimes: { src: "/press/logos/lokmat-times.webp", width: 326 },
  hindustantimes: { src: "/press/logos/hindustan-times.webp", width: 560 },
  theprint: { src: "/press/logos/theprint.webp", width: 353 },
  ani: { src: "/press/logos/ani.webp", width: 156 },
  digpu: { src: "/press/logos/digpu.webp", width: 189 },
  latestly: { src: "/press/logos/latestly.webp", width: 297 },
  dailyhunt: { src: "/press/logos/dailyhunt.webp", width: 260 },
};
const LOGO_HEIGHT = 72;

const keyOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

export function MediaMarquee({
  articles,
  className = "-mt-11 sm:-mt-14",
}: {
  articles?: MediaArticle[];
  /** Outer spacing — the home page pulls the strip up under Student Stories; other pages pass their own */
  className?: string;
}) {
  const items = (articles ?? [])
    .filter((a) => a?.name && a.isActive !== false)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
    .map((a) => {
      const name = a.name as string;
      const local = LOCAL_LOGOS[keyOf(name)];
      const href = a.redirectUrl || a.href || "";
      return {
        name,
        href: href && href !== "#" ? href : "",
        logo: a.logo ? { src: a.logo, width: 180 } : local,
      };
    });

  if (items.length === 0) return null;

  // The list is rendered twice so the -50% scroll loops without a gap; the copy is hidden from assistive tech.
  const loop = [...items, ...items];

  return (
    // A div with the region role (not <section>) so the home page's section-spacing rule doesn't reset its pull-up margin
    <div role="region" aria-labelledby="in-the-news" className={`relative w-full ${className}`}>
      {/* Heading sits above the grey logo strip, sized like the other homepage section titles */}
      {/* Very thin divider between Student Stories and this section */}
      <span
        aria-hidden
        className="mx-auto block h-px w-[86%] max-w-[1100px] bg-gradient-to-r from-transparent via-gray-300 to-transparent"
      />
      <div className="mt-7 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/60 bg-slate-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-900">
          <Newspaper className="h-3.5 w-3.5 text-red-500" />
          Media &amp; Press
        </span>
        <h2
          id="in-the-news"
          className="mt-2 px-5 text-center text-[23px] font-bold tracking-tight text-gray-900 sm:text-3xl md:text-4xl lp:truncate lp:pb-0.5"
        >
          Our Journey, Their <span className="text-red-500">Headlines</span>
        </h2>
      </div>

      <div className="mt-8 border-y border-gray-200 bg-[#f5f5f5] py-7 sm:mt-10 sm:py-9">
        <div className="group relative mx-auto max-w-[1400px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          {/* Pauses on mouse hover (not on touch screens, where a tap leaves :hover stuck) and for keyboard focus
            only — a clicked logo keeps focus after its article opens in a new tab, so pausing on any focus left the
            strip stopped when the visitor came back */}
          <ul className="flex w-max animate-marquee items-center [@media(hover:hover)]:group-hover:[animation-play-state:paused] [.group:has(a:focus-visible)_&]:[animation-play-state:paused]">
            {loop.map((item, i) => {
              const isCopy = i >= items.length;
              const visual = item.logo ? (
                <Image
                  src={item.logo.src}
                  alt={`${item.name} logo`}
                  width={item.logo.width}
                  height={LOGO_HEIGHT}
                  // Already small, pre-sized WebP files — served as-is so the repeated copy comes straight from cache
                  unoptimized
                  // Lazy-loading doesn't notice images that slide in via a CSS animation, so the repeated copy
                  // loads up front — at the lowest priority so it never competes with the page's main content
                  loading={isCopy ? "eager" : "lazy"}
                  fetchPriority={isCopy ? "low" : undefined}
                  className="h-7 w-auto opacity-60 grayscale transition duration-300 group-hover/logo:opacity-100 group-hover/logo:grayscale-0 sm:h-9"
                />
              ) : (
                <span className="whitespace-nowrap text-xl font-extrabold tracking-tight text-gray-500 transition-colors group-hover/logo:text-gray-900 sm:text-2xl">
                  {item.name}
                </span>
              );

              return (
                <li
                  key={`${item.name}-${i}`}
                  aria-hidden={isCopy || undefined}
                  className="flex-shrink-0 px-7 sm:px-12"
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isCopy ? -1 : undefined}
                      aria-label={`Read eCampus coverage in ${item.name} (opens in a new tab)`}
                      title={`Read on ${item.name}`}
                      className="group/logo flex items-center focus-visible:underline"
                    >
                      {visual}
                    </a>
                  ) : (
                    <span className="group/logo flex items-center">
                      {visual}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
