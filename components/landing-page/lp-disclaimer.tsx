import { Info } from "lucide-react";

/**
 * Legal disclaimer shown on every landing page (/lp/...), between the FAQ and the footer.
 * `disclosure` (single-university pages) names the university and eCampus's role, ahead of the general text.
 * Uses red-* utilities so page themes (e.g. GLA green) recolour the accents.
 */
export default function LpDisclaimer({ disclosure }: { disclosure?: string }) {
  return (
    <section aria-labelledby="lp-disclaimer-title" className="w-full border-t border-slate-200 bg-slate-50/80">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_2px_8px_rgba(15,23,42,0.04)] sm:p-5">
          {/* Accent bar on the left edge */}
          <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-red-500" />
          {/* Icon beside the title; the paragraph below uses the card's full width, justified to both edges */}
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
              <Info className="h-[18px] w-[18px]" />
            </span>
            <h2
              id="lp-disclaimer-title"
              className="text-xs font-bold uppercase tracking-wider text-slate-900"
            >
              Disclaimer
            </h2>
          </div>
          <p className="mt-3 text-justify text-xs leading-6 hyphens-auto text-slate-600 sm:text-[13px]">
            {disclosure && <strong className="font-bold text-slate-900">{disclosure} </strong>}
            This information is provided by ecampusapp.com, operated by its registered legal
            entity, Ecampus Technologies Pvt Ltd, a company registered under the Ministry of
            Corporate Affairs, Government of India. The platform is dedicated to providing
            information, guidance, and counselling to students exploring UGC-DEB-approved
            universities, online degree programs, distance education courses, and other higher
            education opportunities. We do not operate as a university or an official admission
            authority. All information is provided for guidance and informational purposes only.
            For official admission updates, university notifications, direct admissions, and fee
            payments, students are advised to visit the respective university&rsquo;s official
            website.
          </p>
        </div>
      </div>
    </section>
  );
}
