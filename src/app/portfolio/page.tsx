import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  MapPin,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { SubpageShell } from "@/components/SubpageShell";
import { ContactSection } from "@/components/ContactSection";
import { CASE_STUDIES, type CaseStudyItem } from "@/lib/content";
import { SITE_URL, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Portfolio & Case Study Concepts",
  description:
    "Explore illustrative digital marketing strategy concepts by DET Technology across local services, e-commerce, and education brands.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/portfolio`,
    siteName: siteConfig.brandName,
    title: "Portfolio & Case Study Concepts | DET Technology",
    description:
      "Illustrative multi-channel marketing blueprints across Google Ads, Meta Ads, SEO, GBP, and landing pages.",
  },
};

const SERVICE_SLUG_MAP: Record<string, string> = {
  "Google Ads": "google-ads",
  "Google Business Profile": "google-business-profile",
  "Local SEO": "seo",
  "Meta Ads": "meta-ads",
  "Creative Development": "image-graphic-creation",
  "Campaign Optimization": "meta-ads",
  SEO: "seo",
  "Landing Pages": "landing-page-creation",
};

function BlueprintCard({ study }: { study: CaseStudyItem }) {
  const Icon =
    study.theme === "local"
      ? MapPin
      : study.theme === "ecommerce"
        ? ShoppingBag
        : GraduationCap;

  return (
    <article className="overflow-hidden rounded-2xl border border-[#CBD5E1]/90 bg-white shadow-panel">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Full-bleed Visual Photo Side */}
        <div className="relative min-h-[260px] overflow-hidden bg-[#0A192F] sm:min-h-[320px] lg:col-span-5 lg:min-h-full">
          <Image
            src={study.imageSrc}
            alt={study.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A192F]/70 via-[#0A192F]/15 to-[#0A192F]/45"
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0A192F]/70 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                Illustrative Concept
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-[#0A192F]/70 text-white backdrop-blur-md">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            <p className="w-fit rounded-lg border border-white/20 bg-[#0A192F]/70 px-3 py-1.5 text-[11px] font-semibold text-blue-100 backdrop-blur-md">
              {study.category}
            </p>
          </div>
        </div>

        {/* Strategy Content Side */}
        <div className="flex flex-col justify-between p-7 sm:p-8 lg:col-span-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
              {study.category}
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A192F] sm:text-3xl">
              {study.title}
            </h2>
            <p className="mt-2 text-base font-medium text-slate-600">
              {study.showcase}
            </p>

            {/* Linked Service Chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {study.services.map((svc) => {
                const slug = SERVICE_SLUG_MAP[svc];
                return slug ? (
                  <Link
                    key={svc}
                    href={`/services/${slug}`}
                    className="rounded-lg border border-[#CBD5E1]/90 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0A192F] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                  >
                    {svc}
                  </Link>
                ) : (
                  <span
                    key={svc}
                    className="rounded-lg border border-[#CBD5E1]/90 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0A192F]"
                  >
                    {svc}
                  </span>
                );
              })}
            </div>

            <ul className="mt-6 space-y-3 border-t border-[#CBD5E1]/70 pt-5">
              {study.focusAreas.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475569]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-[#CBD5E1]/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <span className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2 text-xs font-medium text-slate-600">
              {study.metricPlaceholderLabel}
            </span>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <span>Discuss a Similar Strategy</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function PortfolioPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Portfolio",
        item: `${SITE_URL}/portfolio`,
      },
    ],
  };

  return (
    <SubpageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Section */}
      <section className="navy-grid-pattern relative overflow-hidden border-b border-[#1E3A5F] bg-[#0A192F] py-9 text-white sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#2563EB]/30 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-xs font-medium text-slate-300 sm:text-[13px]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              </li>
              <li aria-current="page" className="font-semibold text-blue-300">
                Portfolio
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-200">
              Our Work &amp; Strategy Concepts
            </p>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
              Strategies That Turn Marketing Into{" "}
              <span className="text-blue-400">Business Growth</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Explore illustrative multi-channel campaign frameworks showing how
              DET Technology connects paid media, SEO, local visibility, web
              pages, and creative execution.
            </p>
          </div>
        </div>
      </section>

      {/* Transparency Note + Expanded Blueprints */}
      <section className="border-b border-[#CBD5E1]/80 bg-[#F8FAFC] py-9 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF] px-5 py-3.5 text-xs leading-relaxed text-[#0A192F] shadow-sm sm:text-sm">
            <strong className="font-semibold text-[#2563EB]">
              Transparency note:
            </strong>{" "}
            These blueprints are illustrative strategy concepts demonstrating
            campaign structure. No client revenue, ROAS, or lead totals are
            fabricated — verified results and project screenshots can be added
            as approved client engagements conclude.
          </div>

          <div className="mt-8 space-y-8">
            {CASE_STUDIES.map((study) => (
              <BlueprintCard key={study.id} study={study} />
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </SubpageShell>
  );
}
