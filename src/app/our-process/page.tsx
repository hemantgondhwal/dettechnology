import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  FileBarChart2,
  MessageSquare,
  Rocket,
} from "lucide-react";
import { SubpageShell } from "@/components/SubpageShell";
import { ContactSection } from "@/components/ContactSection";
import { SITE_URL, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Explore DET Technology's clear four-step digital marketing workflow: Audit & Discovery, Strategy & Creative Setup, Campaign Launch & Optimization, and Scale & Reporting.",
  alternates: { canonical: "/our-process" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/our-process`,
    siteName: siteConfig.brandName,
    title: "Our Process | DET Technology",
    description:
      "A clear, repeatable four-step growth workflow aligned around measurable business objectives.",
  },
};

const DETAILED_STEPS = [
  {
    number: "01",
    tag: "Phase 01",
    title: "Audit & Discovery",
    summary:
      "We begin by understanding your business model, margins, target geography, competitors, existing digital assets, and conversion gaps before recommending any spend.",
    activities: [
      "Discovery call covering business goals & target customer profile",
      "Audit of existing website, landing pages, SEO & Google Business Profile",
      "Review of past Google Ads or Meta Ads accounts (if available)",
      "Competitor messaging, offer & keyword visibility benchmark",
    ],
    outcome: "Clear opportunity summary and channel priority roadmap.",
  },
  {
    number: "02",
    tag: "Phase 02",
    title: "Strategy & Creative Setup",
    summary:
      "We translate research into campaign architecture, landing page structure, tracking verification, and cohesive ad/social creatives ready for launch.",
    activities: [
      "Channel mix, keyword/audience segmentation & negative keyword planning",
      "Meta Pixel, Conversions API, GA4 & Google Tag conversion setup",
      "Ad copywriting, static banners, carousels & short-form video edits",
      "Client review & approval checkpoint before anything goes live",
    ],
    outcome: "Approved campaign blueprint, verified tracking & launch-ready assets.",
  },
  {
    number: "03",
    tag: "Phase 03",
    title: "Campaign Launch & Optimization",
    summary:
      "Once live, we monitor performance closely—refining search terms, creative variations, audience signals, and landing page conversion flow continuously.",
    activities: [
      "Disciplined budget pacing across active campaigns",
      "Search Terms pruning, placement checks & bid tuning",
      "Creative testing to reduce fatigue and sharpen click-through rates",
      "Ongoing feedback loop with your team on actual lead quality",
    ],
    outcome: "Steadily improving targeting precision and enquiry relevance.",
  },
  {
    number: "04",
    tag: "Phase 04",
    title: "Scale & Reporting",
    summary:
      "Winning channels and creatives are expanded methodically while structured reporting keeps you fully informed on spend, activity, and next steps.",
    activities: [
      "Clear KPI summaries covering spend, clicks, leads & efficiency",
      "Gradual scaling of high-performing keywords, cities & ad sets",
      "Cross-channel insights linking paid ads, SEO & landing page UX",
      "Quarterly roadmap check-ins aligned with seasonal business goals",
    ],
    outcome: "Transparent reporting and disciplined, sustainable growth.",
  },
];

const CADENCE_ITEMS = [
  {
    title: "Structured Onboarding",
    desc: "Simple checklist for account access, brand assets, and goals so kickoff stays organized.",
    Icon: Rocket,
  },
  {
    title: "Responsive Communication",
    desc: "Direct updates over WhatsApp, phone, or email—no chasing slow ticket queues.",
    Icon: MessageSquare,
  },
  {
    title: "Ongoing Monitoring",
    desc: "Regular checks on ad delivery, Search Terms, form health, and lead tracking.",
    Icon: Clock,
  },
  {
    title: "Plain-English Reporting",
    desc: "Clear takeaways explaining what moved, why it moved, and what we're testing next.",
    Icon: FileBarChart2,
  },
];

export default function OurProcessPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Our Process",
        item: `${SITE_URL}/our-process`,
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
                Our Process
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-200">
              How We Work
            </p>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
              A Clear Process. A Smarter{" "}
              <span className="text-blue-400">Growth Strategy.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Every DET Technology engagement follows a transparent four-phase
              workflow built to remove guesswork and keep campaigns aligned with
              real business outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed 4 Steps */}
      <section className="border-b border-[#CBD5E1]/80 bg-[#F8FAFC] py-9 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
          {DETAILED_STEPS.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-[#CBD5E1]/90 bg-white p-6 shadow-panel sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#2563EB] font-heading text-base font-extrabold text-white shadow-[0_8px_22px_-4px_rgba(37,99,235,0.55)] ring-4 ring-[#EFF6FF]">
                  {step.number}
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                    {step.tag}
                  </p>
                  <h2 className="mt-1 font-heading text-2xl font-extrabold text-[#0A192F]">
                    {step.title}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569]">
                    {step.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#CBD5E1]/70 pt-5 sm:grid-cols-2">
                    {step.activities.map((activity) => (
                      <li
                        key={activity}
                        className="flex items-start gap-2 text-sm text-[#0A192F]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 rounded-xl border border-[#2563EB]/20 bg-[#EFF6FF] px-4 py-2.5 text-xs font-semibold text-[#0A192F] sm:text-sm">
                    <span className="text-[#2563EB]">Key Outcome:</span>{" "}
                    {step.outcome}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Communication Cadence */}
      <section className="border-b border-[#CBD5E1]/80 bg-white py-9 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
              Working Together
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#0A192F] sm:text-4xl">
              What You Can Expect After Kickoff
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CADENCE_ITEMS.map(({ title, desc, Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-[#CBD5E1]/90 bg-[#F8FAFC] p-6 shadow-card transition-all hover:border-[#2563EB]/45 hover:bg-white hover:shadow-card-hover"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2563EB]/15 bg-[#EFF6FF] text-[#2563EB]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-base font-bold text-[#0A192F]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </SubpageShell>
  );
}
