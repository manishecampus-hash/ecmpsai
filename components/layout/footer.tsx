"use client";

import { useState, useEffect, useRef, type ComponentType } from "react";
import Link from "next/link";
import Image from "next/image";
import { SocialIcons as DIcons } from "./social-icons";
import {
  Phone,
  MessageCircle,
  Send,
  Pin,
  Globe,
  Mail,
  ShieldCheck,
  BadgeCheck,
  ChevronRight,
  ArrowUpRight,
  Plus,
  Minus,
} from "lucide-react";
import ChildFooter from "./child-footer";

/* ── Config ─────────────────────────────────────────────────────────────── */

/** Links shown per course column before the "View All" toggle appears. */
const VISIBLE_LINKS = 3;

/*
 * NOTE: app/globals.css force-locks `#footer .text-slate-400`, `#footer span.text-white`
 * (with !important) and `#footer p` colours. Elements here that change colour on
 * hover therefore use arbitrary hex classes (text-[#94a3b8] / text-[#fff]) and
 * avoid <p>, so the hover colours actually apply.
 */

const SUPPORT_EMAIL = "Support@ecampusapp.com";

/**
 * Trust badge QR. Put the real QR / registration badge image at this path
 * (public/image/footer/trust-qr.png). If it is missing, the QR tile is hidden.
 */
const TRUST_QR_SRC = "/image/footer/trust-qr.png";
const TRUST_QR_LINK = "https://www.ecampusapp.com/";

const CERTIFICATIONS = [
  { code: "ISO 27001:2013", label: "Information Security" },
  { code: "ISO 9001:2015", label: "Quality Management" },
];

/** Matched in order against the admin-panel platform name. */
const SOCIAL_ICONS: [string, ComponentType<{ className?: string }>][] = [
  ["instagram", DIcons.Instagram],
  ["linkedin", DIcons.LinkedIn],
  ["facebook", DIcons.Facebook],
  ["youtube", DIcons.YouTube],
  ["whatsapp", MessageCircle],
  ["telegram", Send],
  ["pinterest", Pin],
  ["twitter", DIcons.X],
  ["x", DIcons.X],
  ["website", Globe],
  ["globe", Globe],
  ["other", Globe],
];

const labelClass =
  "flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#cbd5e1]";

const iconChipClass =
  "flex shrink-0 items-center justify-center bg-red-500/10 text-red-500 ring-1 ring-inset ring-red-500/25 transition-colors duration-300 group-hover:bg-red-600 group-hover:text-[#fff]";

const contactPillClass =
  "group flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] py-2 pl-2 pr-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500/40 hover:bg-red-500/[0.06]";

const DEFAULT_FOOTER_SECTIONS = [
  {
    id: "ug",
    name: "Online UG Courses",
    items: [
      { name: "Online BA", href: "/online-ba" },
      { name: "Online BCOM", href: "/online-bcom" },
      { name: "Online BBA", href: "/online-bba" },
      { name: "Online BCA", href: "/online-bca" },
      { name: "Online B.Sc", href: "/online-bsc" },
    ],
  },
  {
    id: "pg",
    name: "Online PG Courses",
    items: [
      { name: "Online MBA", href: "/online-mba" },
      { name: "Online MCA", href: "/online-mca" },
      { name: "Online MCOM", href: "/online-mcom" },
      { name: "Online MA", href: "/online-ma" },
      { name: "Online MA JMC", href: "/online-majmc" },
      { name: "Online M.Sc", href: "/online-msc" },
    ],
  },
  {
    id: "mba",
    name: "Online MBA",
    items: [
      { name: "1 Year Executive MBA", href: "/one-year-online-mba" },
      { name: "Finance Management", href: "/online-mba-in-finance-management" },
      { name: "HR Management", href: "/online-mba-in-hr-management" },
      { name: "Marketing Management", href: "/online-mba-in-marketing-management" },
      { name: "SCM", href: "/online-mba-in-supply-chain-management" },
    ],
  },
  {
    id: "dba",
    name: "DBA Specialisations",
    items: [
      { name: "DBA - General Management", href: "/doctor-of-business-administration-in-general-managment" },
      { name: "DBA - Data Science", href: "/doctor-of-business-administration-in-data-science" },
      { name: "DBA - Finance", href: "/doctor-of-business-administration-in-finance" },
      { name: "DBA - Business Analytics", href: "/doctor-of-business-administration-in-business-analytics" },
      { name: "DBA - Healthcare Management", href: "/doctor-of-business-administration-in-healthcare-management" },
      { name: "DBA - International Business", href: "/doctor-of-business-administration-in-international-business" },
    ],
  },
  {
    id: "general",
    name: "General",
    items: [
      { name: "About Us", href: "/about-us" },
      { name: "Careers", href: "/careers" },
      { name: "Blog", href: "/blog" },
      { name: "Universities", href: "/universities" },
      { name: "Contact Us", href: "/contact-us" },
      { name: "Invite & Earn", href: "/invite-and-earn" },
      { name: "Latest News", href: "/news" },
    ],
  },
];

type FooterItem = { name: string; href: string };
type FooterSectionData = { id: string; name: string; items: FooterItem[] };

const normalizeUrl = (url: string) => {
  if (!url) return "/";
  if (/^(https?:\/\/|#|\/)/.test(url)) return url;
  return `/${url}`;
};

const getSocialIcon = (item: any) => {
  if (item?.customIconUrl) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img src={item.customIconUrl} alt={item.platform || "social"} className="h-4 w-4 object-contain" />
    );
  }
  const platform = String((typeof item === "string" ? item : item?.platform) || "").toLowerCase();
  const match = SOCIAL_ICONS.find(([key]) => platform.includes(key));
  if (!match) return null;
  const Icon = match[1];
  return <Icon className="h-4 w-4" />;
};

/** "General" (by name, else the last section) is shown on its own at the end. */
const splitSections = (sections: FooterSectionData[]) => {
  if (sections.length < 2) return { courses: sections, general: null };
  const byName = sections.findIndex((s) => /general/i.test(s.name));
  const gIdx = byName >= 0 ? byName : sections.length - 1;
  return { courses: sections.filter((_, i) => i !== gIdx), general: sections[gIdx] };
};

/* ── Sub-components ─────────────────────────────────────────────────────── */

function FooterLink({ item, tabbable = true }: { item: FooterItem; tabbable?: boolean }) {
  return (
    <li>
      <Link
        href={item.href}
        tabIndex={tabbable ? undefined : -1}
        className="group/link inline-flex items-start text-[14px] leading-snug text-[#94a3b8] transition-colors duration-200 hover:text-red-500"
      >
        <ChevronRight className="mt-[3px] h-3.5 w-0 shrink-0 text-red-500 opacity-0 transition-all duration-200 group-hover/link:mr-1 group-hover/link:w-3.5 group-hover/link:opacity-100" />
        <span>{item.name}</span>
      </Link>
    </li>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <>
      <h4 className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-white">{title}</h4>
      <span className="mb-5 mt-3 flex items-center gap-1" aria-hidden="true">
        <span className="h-[2px] w-6 rounded-full bg-red-500 transition-all duration-500 group-hover/col:w-10" />
        <span className="h-[2px] w-1.5 rounded-full bg-red-500/50" />
      </span>
    </>
  );
}

function FooterSection({
  section,
  isOpen = false,
  onToggle,
  collapsible = true,
  className = "",
}: {
  section: FooterSectionData;
  isOpen?: boolean;
  onToggle?: () => void;
  collapsible?: boolean;
  className?: string;
}) {
  const limit = collapsible ? VISIBLE_LINKS : section.items.length;
  const visible = section.items.slice(0, limit);
  const hidden = section.items.slice(limit);

  return (
    <div className={`group/col min-w-0 ${className}`}>
      <SectionHeading title={section.name} />

      <ul className="flex flex-col gap-3">
        {visible.map((item, i) => (
          <FooterLink key={`${item.name}-${i}`} item={item} />
        ))}
      </ul>

      {hidden.length > 0 && (
        <>
          <div
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
              isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
            aria-hidden={!isOpen}
          >
            <div className="min-h-0 overflow-hidden">
              <ul className="flex flex-col gap-3 pt-3">
                {hidden.map((item, i) => (
                  <FooterLink key={`${item.name}-${i}`} item={item} tabbable={isOpen} />
                ))}
              </ul>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            className="group/btn mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-red-400 transition-colors duration-200 hover:text-red-600"
          >
            {isOpen ? "Show Less" : "View All"}
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-red-500/15 transition-colors duration-200 group-hover/btn:bg-red-600 group-hover/btn:text-[#fff]">
              {isOpen ? <Minus className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
            </span>
          </button>
        </>
      )}
    </div>
  );
}

/* ── Footer ─────────────────────────────────────────────────────────────── */

/**
 * `flush` drops the footer's top margin, for pages whose last section has its own background
 * and should meet the footer with no white gap (e.g. About Us).
 */
export function Footer({ flush = false }: { flush?: boolean } = {}) {
  const [footerSections, setFooterSections] = useState<FooterSectionData[]>(DEFAULT_FOOTER_SECTIONS);
  const [socialMediaItems, setSocialMediaItems] = useState<any[]>([]);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  // null = not checked yet, so logged-in users never see the button flash.
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [qrFailed, setQrFailed] = useState(false);
  const qrImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const readStudent = () => {
      try {
        setIsLoggedIn(Boolean(localStorage.getItem("ecampus_student")));
      } catch {
        setIsLoggedIn(false);
      }
    };
    readStudent();
    window.addEventListener("ecampus-auth-change", readStudent);
    window.addEventListener("storage", readStudent);

    // The QR image may have failed before hydration attached onError.
    const img = qrImgRef.current;
    if (img?.complete && img.naturalWidth === 0) setQrFailed(true);

    return () => {
      window.removeEventListener("ecampus-auth-change", readStudent);
      window.removeEventListener("storage", readStudent);
    };
  }, []);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";

    fetch(`${apiUrl}/menus/footer`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.items?.length > 0) {
          setFooterSections(
            data.items.map((sec: any) => ({
              id: sec.id || sec.label.toLowerCase().replace(/\s+/g, "-"),
              name: sec.label,
              items: (sec.children || []).map((item: any) => ({
                name: item.label,
                href: normalizeUrl(item.url || "#"),
              })),
            })),
          );
        } else {
          setFooterSections([]);
        }
      })
      .catch(() => setFooterSections([]));

    fetch(`${apiUrl}/social-media`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setSocialMediaItems(data);
      })
      .catch(() => {});
  }, []);

  const { courses, general } = splitSections(footerSections);

  return (
    <footer
      id="footer"
      className={`relative w-full overflow-hidden bg-gradient-to-b from-[#0F131E] to-[#080B11] font-nunito ${
        flush ? "" : "mt-6 sm:mt-8 lg:mt-10"
      }`}
    >
      {/* Subtle neutral texture + brand hairline */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(148,163,184,0.07)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/60 to-transparent" />
        <div className="absolute left-1/2 top-0 h-px w-1/3 -translate-x-1/2 bg-red-500/80 blur-[2px]" />
      </div>

      <div className="relative mx-auto flex max-w-[1440px] flex-col gap-10 px-4 pt-12 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="grid w-full grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-12">
          {/* ── Brand column ── */}
          <div className="flex flex-col gap-6 md:col-span-12 md:grid md:grid-cols-2 md:gap-x-10 xl:col-span-4 xl:flex">
            <div className="flex flex-col gap-5">
              {/* logo-white.png = original logo with white "CAMPUS" text, made for dark backgrounds */}
              <div className="relative h-11 w-44 drop-shadow-[0_2px_10px_rgba(239,68,68,0.18)]">
                <Image
                  src="https://ecampus-admin-ui.b-cdn.net/ecampus-images/logo-white.png"
                  alt="eCampus Logo"
                  fill
                  sizes="176px"
                  unoptimized
                  className="object-contain object-left"
                />
              </div>
              <p className="text-justify text-sm leading-relaxed text-slate-400 hyphens-auto">
                eCampus is India&apos;s trusted higher education platform helping students and working professionals discover the right degree, certification, executive, and doctorate programs. Compare universities, explore career-focused courses, and get expert guidance to make informed education decisions that support your professional growth.
              </p>

              {socialMediaItems.length > 0 && (
                <div className="flex flex-col gap-3">
                  <span className={labelClass}>Follow us at</span>
                  <div className="flex flex-wrap gap-2.5">
                    {socialMediaItems.map((item, idx) => {
                      const icon = getSocialIcon(item);
                      if (!icon) return null;
                      return (
                        <a
                          key={item.id || idx}
                          href={item.url || "#"}
                          target={item.target || "_blank"}
                          rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
                          aria-label={item.platform || "social link"}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-[#94a3b8] transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500/60 hover:bg-red-500/10 hover:text-[#fff]"
                        >
                          {icon}
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-5">
              {/* Email card */}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="group relative flex items-center gap-3.5 overflow-hidden rounded-xl border border-white/[0.09] bg-white/[0.03] p-3 pr-3.5 transition-all duration-300 hover:border-red-500/50 hover:bg-red-500/[0.04]"
              >
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[3px] bg-red-600" />
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-600 text-[#fff] shadow-md shadow-red-950/50">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#94a3b8]">
                    Email Support
                  </span>
                  <span className="truncate text-[15px] font-bold text-[#fff] transition-colors duration-300 group-hover:text-red-500">
                    {SUPPORT_EMAIL}
                  </span>
                </span>
                <span className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#94a3b8] transition-all duration-300 group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-[#fff]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>

              {/* Certifications */}
              <div className="flex flex-col gap-3">
                <span className={labelClass}>
                  <ShieldCheck className="h-3.5 w-3.5 text-red-500" />
                  Certified &amp; Trusted
                </span>
                <div className="flex items-stretch gap-2.5">
                  {!qrFailed && (
                    <a
                      href={TRUST_QR_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative flex shrink-0 flex-col items-center justify-center gap-1 overflow-hidden rounded-xl bg-white px-2 pb-1.5 pt-2.5 shadow-[0_8px_24px_-10px_rgba(0,0,0,0.7)] transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-red-600" />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        ref={qrImgRef}
                        src={TRUST_QR_SRC}
                        alt="Scan to visit eCampus"
                        width={100}
                        height={100}
                        className="h-[100px] w-[100px] object-contain"
                        onError={() => setQrFailed(true)}
                      />
                      <span className="text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-[#0f172a]">
                        Scan to visit
                      </span>
                    </a>
                  )}
                  <div
                    className={`grid flex-1 gap-2.5 ${
                      qrFailed ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {CERTIFICATIONS.map((cert) => (
                      <div
                        key={cert.code}
                        className="relative flex items-center gap-2.5 overflow-hidden rounded-xl bg-white px-3 pb-2.5 pt-3 shadow-[0_8px_24px_-10px_rgba(0,0,0,0.7)] transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-red-600" />
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50 ring-1 ring-red-100">
                          <BadgeCheck className="h-5 w-5 text-red-600" />
                        </span>
                        <span className="flex min-w-0 flex-col leading-tight">
                          <span className="text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-red-600">
                            Certified
                          </span>
                          <span className="whitespace-nowrap text-[12.5px] font-extrabold text-[#0f172a]">
                            {cert.code}
                          </span>
                          <span className="text-[10.5px] font-semibold text-[#64748b]">{cert.label}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Course columns (admin panel): two per row ── */}
          {courses.length > 0 && (
            <div className="grid grid-cols-2 content-start gap-x-6 gap-y-10 sm:gap-x-10 md:col-span-8 xl:col-span-6">
              {courses.map((section) => (
                <FooterSection
                  key={section.id}
                  section={section}
                  isOpen={Boolean(openSections[section.id])}
                  onToggle={() => setOpenSections((prev) => ({ ...prev, [section.id]: !prev[section.id] }))}
                />
              ))}
            </div>
          )}

          {/* ── General: full list, last column ── */}
          {general && (
            <FooterSection
              section={general}
              collapsible={false}
              className="md:col-span-4 xl:col-span-2 md:border-l md:border-white/[0.06] md:pl-10"
            />
          )}
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-5 px-4 py-5 sm:px-6 sm:py-6 md:flex-row lg:px-8">
        {/* Sign Up — only for visitors who are not logged in */}
        {isLoggedIn === false && (
          <Link
            href="/signup"
            onClick={(e) => {
              e.preventDefault();
              window.dispatchEvent(new CustomEvent("open-signup"));
            }}
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full p-[1px] transition-transform duration-300 hover:scale-[1.03]"
          >
            <span className="absolute -inset-[100%] animate-[spin_3.5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_60%,#f87171_80%,#ef4444_90%,transparent_100%)]" />
            <span className="relative flex items-center justify-center gap-2 rounded-full bg-[#0F131E] px-7 py-2.5 text-[13px] font-bold uppercase tracking-wider text-slate-200 transition-colors duration-300 group-hover:bg-[#161B29] group-hover:text-white">
              SIGN UP / LOGIN
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </Link>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 md:ml-auto md:justify-end">
          <a href="tel:18001231570" className={contactPillClass}>
            <span className={`${iconChipClass} h-8 w-8 rounded-full`}>
              <Phone className="h-3.5 w-3.5" />
            </span>
            <span className="whitespace-nowrap text-[12.5px] font-semibold uppercase tracking-wider text-slate-400">
              Toll Free:
            </span>
            <span className="whitespace-nowrap text-[14px] font-extrabold text-white">1800-123-1570</span>
          </a>

          <a
            href="https://wa.me/919355907564"
            target="_blank"
            rel="noopener noreferrer"
            className={contactPillClass}
          >
            <span className={`${iconChipClass} h-8 w-8 rounded-full`}>
              <MessageCircle className="h-3.5 w-3.5" />
            </span>
            <span className="whitespace-nowrap text-[12.5px] font-semibold uppercase tracking-wider text-slate-400">
              WhatsApp:
            </span>
            <span className="whitespace-nowrap text-[14px] font-extrabold text-white">93559 07564</span>
          </a>
        </div>
      </div>

      <div className="relative">
        <ChildFooter />
      </div>
    </footer>
  );
}
