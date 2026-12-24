import React from "react";
import { ICONS as ABOUT_ICONS } from "./lp-about";

// Icons taken from the universities' own sites, for the SMU / MUJ / D. Y. Patil / Shoolini landing pages
// (instead of generic sparkle icons). Inline SVG in currentColor: no extra requests, any theme colour.

type IconProps = { className?: string };

/** Solid graduation cap, as in the "About" points (Font Awesome Free, CC BY 4.0) */
export function GradCapIcon({ className }: IconProps) {
  return (
    <svg aria-hidden viewBox={ABOUT_ICONS[0].viewBox} className={className} fill="currentColor">
      <path d={ABOUT_ICONS[0].path} />
    </svg>
  );
}

/** Online Manipal programme cards: duration (calendar) — smu.onlinemanipal.com Duration.svg */
export function ManipalDurationIcon({ className }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 25 25" className={className} fill="currentColor">
      <path
        transform="translate(-42.006 1.136)"
        d="M57.536,2.273h4.545V.379a.379.379,0,0,1,.757,0V2.273h2.273a1.894,1.894,0,0,1,1.894,1.894V20.833a1.894,1.894,0,0,1-1.894,1.894H43.9a1.894,1.894,0,0,1-1.894-1.894V4.167A1.894,1.894,0,0,1,43.9,2.273h2.273V.379a.379.379,0,0,1,.757,0V2.273h4.545V.379a.379.379,0,0,1,.758,0V2.273h4.545V.379a.379.379,0,0,1,.758,0Zm0,.758V4.924a.379.379,0,1,1-.758,0V3.03H52.233V4.924a.379.379,0,1,1-.758,0V3.03H46.93V4.924a.379.379,0,1,1-.757,0V3.03H43.9a1.136,1.136,0,0,0-1.136,1.136V20.833A1.136,1.136,0,0,0,43.9,21.97H65.112a1.136,1.136,0,0,0,1.136-1.136V4.167A1.136,1.136,0,0,0,65.112,3.03H62.839V4.924a.379.379,0,1,1-.757,0V3.03ZM46.173,7.2H58.294A1.136,1.136,0,0,1,59.43,8.333v3.03A1.136,1.136,0,0,1,58.294,12.5H46.173a1.136,1.136,0,0,1-1.136-1.136V8.333A1.136,1.136,0,0,1,46.173,7.2Zm0,.758a.379.379,0,0,0-.379.379v3.03a.379.379,0,0,0,.379.379H58.294a.379.379,0,0,0,.379-.379V8.333a.379.379,0,0,0-.379-.379Z"
      />
    </svg>
  );
}

/** Online Manipal programme cards: weekly study time (clock) — smu.onlinemanipal.com Time.svg */
export function ManipalTimeIcon({ className }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 25 25" className={className} fill="currentColor">
      <path
        transform="translate(-88.681 -18.718)"
        d="M101.182,22.425h.011a8.791,8.791,0,0,1,8.78,8.78v.022a8.791,8.791,0,0,1-8.78,8.78h-.022a8.791,8.791,0,0,1-8.78-8.78V31.2a8.791,8.791,0,0,1,8.78-8.78Zm-.4,3.994a.4.4,0,1,1,.8,0v4.6l2.855,2.1a.4.4,0,0,1-.474.646l-3-2.2a.4.4,0,0,1-.186-.339v-4.8Zm-5.724-4.156a.4.4,0,0,1,0,.8h-2.4a.4.4,0,0,1-.432-.428v-2.4a.4.4,0,1,1,.8,0v1.511a12.526,12.526,0,1,1-2.285,2.6.4.4,0,1,1,.669.442,11.713,11.713,0,1,0,2.247-2.522h1.4Zm14.1,9.355H108.6a.4.4,0,1,1,0-.8h.556a7.989,7.989,0,0,0-7.576-7.576v.556a.4.4,0,1,1-.8,0v-.556A7.989,7.989,0,0,0,93.2,30.814h.556a.4.4,0,0,1,0,.8H93.2a7.989,7.989,0,0,0,7.576,7.576v-.556a.4.4,0,0,1,.8,0v.556a7.989,7.989,0,0,0,7.576-7.576Z"
      />
    </svg>
  );
}

/** SMU "Message from the Vice Chancellor": the faint quote mark behind the text (Quote-Experienced leadership.svg) */
export function SmuQuoteMark({ className }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 137.922 140.206" className={className} fill="currentColor">
      <path
        transform="translate(75.219)"
        d="M2.123,0A2.123,2.123,0,0,0,0,2.122V65.847C0,94.733,10.586,115.5,34.927,137.16l2.817,2.509a2.121,2.121,0,0,0,2.841-.017L62.01,120.129a2.124,2.124,0,0,0,.065-3.076l-3.127-3.1c-11.791-11.391-22.8-24.5-23.242-41.623H57.633A2.123,2.123,0,0,0,59.757,70.2V2.124A2.123,2.123,0,0,0,57.633,0Z"
      />
      <path
        transform="translate(-264.566)"
        d="M266.689,0a2.122,2.122,0,0,0-2.122,2.122V65.847c0,28.886,10.586,49.657,34.927,71.313l2.818,2.509a2.121,2.121,0,0,0,2.841-.017l21.425-19.523a2.124,2.124,0,0,0,.065-3.076l-3.129-3.1c-11.79-11.391-22.8-24.5-23.242-41.623h21.722a2.122,2.122,0,0,0,2.122-2.122V2.124A2.122,2.122,0,0,0,321.993,0Z"
      />
    </svg>
  );
}

/** D. Y. Patil programme cards: bold circled tick, as on its card labels (In-demand, Future-First…) */
export function DypTickIcon({ className }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9.6" strokeWidth="2.6" />
      <path d="m7.6 12.3 3 3 5.9-6.2" strokeWidth="3" />
    </svg>
  );
}

/** D. Y. Patil programme cards: solid calendar, as on its duration label */
export function DypCalendarIcon({ className }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <rect x="6" y="1.5" width="2.6" height="5" rx="1.3" />
      <rect x="15.4" y="1.5" width="2.6" height="5" rx="1.3" />
      <path
        fillRule="evenodd"
        d="M5 4h14a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Zm1.2 6.2a1 1 0 0 0-1 1v1.6a1 1 0 0 0 1 1h1.6a1 1 0 0 0 1-1v-1.6a1 1 0 0 0-1-1Zm5 0a1 1 0 0 0-1 1v1.6a1 1 0 0 0 1 1h1.6a1 1 0 0 0 1-1v-1.6a1 1 0 0 0-1-1Zm5 0a1 1 0 0 0-1 1v1.6a1 1 0 0 0 1 1h1.6a1 1 0 0 0 1-1v-1.6a1 1 0 0 0-1-1Zm-10 5a1 1 0 0 0-1 1v1.6a1 1 0 0 0 1 1h1.6a1 1 0 0 0 1-1v-1.6a1 1 0 0 0-1-1Zm5 0a1 1 0 0 0-1 1v1.6a1 1 0 0 0 1 1h1.6a1 1 0 0 0 1-1v-1.6a1 1 0 0 0-1-1Zm5 0a1 1 0 0 0-1 1v1.6a1 1 0 0 0 1 1h1.6a1 1 0 0 0 1-1v-1.6a1 1 0 0 0-1-1Z"
      />
    </svg>
  );
}

/** MUJ "Learner Experience": opening quote (yellow-quote-icon.svg) — colour via text-* */
export function MujQuoteOpen({ className }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 57 40" className={className} fill="currentColor">
      <path d="M44.1653 39.592C40.0711 39.592 36.9351 38.2418 34.7573 35.5413C32.5796 32.8409 31.4907 29.4436 31.4907 25.3493C31.4907 20.7324 32.4053 16.7689 34.2347 13.4587C36.064 10.0613 38.3289 7.27378 41.0293 5.096C43.7298 2.83111 46.256 1.13245 48.608 0L50.568 2.61333C48.3902 3.57156 46.2996 4.87822 44.296 6.53333C42.2924 8.18844 40.6373 9.97422 39.3307 11.8907C38.1111 13.8071 37.5013 15.5929 37.5013 17.248C37.5013 17.8578 37.632 18.2933 37.8933 18.5547C38.2418 18.816 38.5902 18.9467 38.9387 18.9467C39.4613 18.9467 40.2453 18.6418 41.2907 18.032C42.336 17.3351 43.904 16.9867 45.9947 16.9867C49.0436 16.9867 51.5698 17.9449 53.5733 19.8613C55.664 21.6907 56.7093 24.3476 56.7093 27.832C56.7093 31.0551 55.6204 33.8427 53.4427 36.1947C51.352 38.4596 48.2596 39.592 44.1653 39.592ZM12.6747 39.592C8.58045 39.592 5.44444 38.2418 3.26667 35.5413C1.08889 32.8409 0 29.4436 0 25.3493C0 20.7324 0.914667 16.7689 2.744 13.4587C4.57333 10.0613 6.83822 7.27378 9.53867 5.096C12.2391 2.83111 14.7653 1.13245 17.1173 0L19.0773 2.61333C16.8996 3.57156 14.8089 4.87822 12.8053 6.53333C10.8018 8.18844 9.14667 9.97422 7.84 11.8907C6.62045 13.8071 6.01067 15.5929 6.01067 17.248C6.01067 17.8578 6.14133 18.2933 6.40267 18.5547C6.75111 18.816 7.09956 18.9467 7.448 18.9467C7.97067 18.9467 8.75467 18.6418 9.8 18.032C10.8453 17.3351 12.4133 16.9867 14.504 16.9867C17.5529 16.9867 20.0791 17.9449 22.0827 19.8613C24.1733 21.6907 25.2187 24.3476 25.2187 27.832C25.2187 31.0551 24.1298 33.8427 21.952 36.1947C19.8613 38.4596 16.7689 39.592 12.6747 39.592Z" />
    </svg>
  );
}

/** MUJ "Learner Experience": closing quote (blue-quote-icon.svg) — the opening mark turned upside down */
export function MujQuoteClose({ className }: IconProps) {
  return <MujQuoteOpen className={`rotate-180 ${className ?? ""}`} />;
}

/** Shoolini "Pay-After-Placement": outline of a professional with a tie, as in its suicon8 icon */
export function ShooliniPlacedIcon({ className }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.6c-2.4 0-4.2 1.9-4.2 4.4 0 2.6 1.8 4.9 4.2 4.9s4.2-2.3 4.2-4.9c0-2.5-1.8-4.4-4.2-4.4Z" />
      <path d="M7.9 6.2c1.5.2 3.4-.3 4.8-1.6 1 1 2.2 1.6 3.4 1.7" />
      <path d="M3.6 21.4v-2.6c0-2.7 1.9-4.6 4.6-5.3l2.3-.6 1.5 2 1.5-2 2.3.6c2.7.7 4.6 2.6 4.6 5.3v2.6" />
      <path d="m12 14.9-.9 2.2.9 3.4.9-3.4-.9-2.2Z" />
      <path d="M7.4 21.4v-3M16.6 21.4v-3" />
    </svg>
  );
}
