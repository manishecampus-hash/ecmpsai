export interface LpFavicon {
  icon: string;
  shortcut: string;
  apple: string;
}

/** Brand favicons for university landing pages, keyed by their /lp URL slug. */
const LP_FAVICONS: Record<string, LpFavicon> = {
  "cu-online": {
    icon: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/cu%20favicon.png",
    shortcut: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/cu%20favicon.png",
    apple: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/cu%20favicon.png",
  },
  "vgu-online": {
    icon: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/vgu-favicon.png",
    shortcut: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/vgu-favicon.png",
    apple: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/vgu-favicon.png",
  },
  "gla-online": {
    icon: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/gla-favicon.png",
    shortcut: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/gla-favicon.png",
    apple: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/gla-favicon.png",
  },
  "smu-online": {
    icon: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/muj-favicon.png",
    shortcut: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/muj-favicon.png",
    apple: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/muj-favicon.png",
  },
  "muj-online": {
    icon: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/muj-favicon.png",
    shortcut: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/muj-favicon.png",
    apple: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/muj-favicon.png",
  },
  "dypatil-online": {
    icon: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/dypatil-favicon.png",
    shortcut: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/dypatil-favicon.png",
    apple: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/dypatil-favicon.png",
  },
  "shoolini-online": {
    icon: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/shoolni-favicon.png",
    shortcut: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/shoolni-favicon.png",
    apple: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/shoolni-favicon.png",
  },
};

/** Return the university favicon for an LP path or slug, if one is configured. */
export function lpFaviconForPath(pathOrSlug?: string | null): LpFavicon | null {
  const value = (pathOrSlug ?? "").toLowerCase();
  const slug = value.match(/(?:^|\/)lp\/([^/?#]+)/)?.[1] ?? value.replace(/^\/+|\/+$/g, "");
  const exactMatch = LP_FAVICONS[slug];
  if (exactMatch) return exactMatch;

  return /gla/i.test(slug) && !/mba|dba/i.test(slug) ? LP_FAVICONS["gla-online"] : null;
}
