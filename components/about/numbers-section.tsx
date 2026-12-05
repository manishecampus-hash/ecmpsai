import {
  Users,
  UserCheck,
  Clock,
  BookOpenCheck,
  Building2,
  ListChecks,
  Star,
  MessageSquareQuote,
} from "lucide-react";
import FlowingLines from "./flowing-lines";

// First four are the headline figures (shown in brand red), the rest in ink — as in the design.
const STATS = [
  { value: "1,25,000+", label: "Students Guided", icon: Users, highlight: true },
  { value: "600+", label: "Career Development Advisors", icon: UserCheck, highlight: true },
  { value: "1.5 Cr+", label: "Minutes of 1:1 Advisory", icon: Clock, highlight: true },
  { value: "1,000+", label: "Programmes Evaluated", icon: BookOpenCheck, highlight: true },
  { value: "100+", label: "Universities Evaluated", icon: Building2, highlight: false },
  { value: "30+", label: "Evaluation Factors", icon: ListChecks, highlight: false },
  { value: "4.7 / 5", label: "Google Rating", icon: Star, highlight: false },
  { value: "3,542", label: "Google Reviews", icon: MessageSquareQuote, highlight: false },
];

/** Renders "4.7 / 5" with a lighter slash and denominator */
function StatValue({ value }: { value: string }) {
  const [main, rest] = value.split(" / ");
  if (rest === undefined) return <>{value}</>;
  return (
    <>
      {main}
      <span className="mx-0.5 font-light text-gray-300">/</span>
      <span className="text-gray-500">{rest}</span>
    </>
  );
}

// (rounded-lg resolves to 0 in this project's Tailwind config, hence the explicit radii.)
export default function NumbersSection({ container }: { container: string }) {
  return (
    <section
      aria-labelledby="numbers-that-matter"
      className="relative isolate overflow-hidden bg-gradient-to-b from-white to-red-50/50 py-10 sm:py-12 lg:py-14"
    >
      {/* Background: the page's flowing red lines */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <FlowingLines tone="light" />
      </div>

      <div className={container}>
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-600">Our impact</p>
          <h2
            id="numbers-that-matter"
            className="mt-2 text-[24px] font-extrabold leading-tight tracking-tight text-gray-900 sm:text-[30px] lg:text-[34px]"
          >
            The Numbers That <span className="text-red-600">Matter</span>
          </h2>
          <span aria-hidden className="mx-auto mt-3 flex w-fit items-center gap-1">
            <span className="h-[3px] w-8 rounded-full bg-red-600" />
            <span className="h-[3px] w-1.5 rounded-full bg-red-300" />
          </span>
        </div>

        <ul className="mx-auto mt-7 grid max-w-[1100px] grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3 lg:grid-cols-4">
          {STATS.map(({ value, label, icon: Icon, highlight }) => (
            <li
              key={label}
              className="flex items-center gap-2.5 rounded-[14px] border border-gray-200 bg-white px-3 py-3 sm:gap-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-200 hover:border-red-200 sm:px-4 sm:py-3.5"
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] sm:h-10 sm:w-10 ${
                  highlight ? "bg-red-50 text-red-600" : "bg-gray-100 text-gray-700"
                }`}
              >
                <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden />
              </span>
              <div className="min-w-0">
                <p
                  className={`whitespace-nowrap text-[16px] font-extrabold leading-tight tracking-tight sm:text-[22px] ${
                    highlight ? "text-red-600" : "text-gray-900"
                  }`}
                >
                  <StatValue value={value} />
                </p>
                <p className="mt-0.5 text-[9.5px] font-semibold uppercase leading-snug tracking-[0.08em] text-gray-500 sm:text-[10.5px]">
                  {label}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
