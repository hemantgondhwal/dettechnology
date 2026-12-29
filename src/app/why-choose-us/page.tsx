import type { Metadata } from "next";
import Link from "next/link";
import {
  BarChart3,
  Briefcase,
  Building2,
  Check,
  ChevronRight,
  Compass,
  GraduationCap,
  Layers,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Target,
  Users,
  X,
} from "lucide-react";
import { SubpageShell } from "@/components/SubpageShell";
import { ContactSection } from "@/components/ContactSection";
import { SITE_URL, siteConfig } from "@/lib/site-config";
import { WHY_CHOOSE_ITEMS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description:
    "Discover why startups, local businesses, e-commerce brands, and growing companies across India choose DET Technology for performance marketing, SEO, web, and creative.",
  alternates: { canonical: "/why-choose-us" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/why-choose-us`,
    siteName: siteConfig.brandName,
    title: "Why Choose Us | DET Technology",
    description:
      "Strategy, transparent reporting, in-house creative, and customized digital marketing built around real business goals.",
  },
};

const INDUSTRIES = [
  {
    title: "Startups & SaaS Brands",
    desc: "Fast validation funnels, dedicated landing pages, and measurable lead acquisition.",
    Icon: Compass,
  },
  {
    title: "Local Service Providers",
    desc: "Google Business Profile optimization, local SEO, call ads, and WhatsApp enquiry flows.",
    Icon: MapPin,
  },
  {
    title: "E-Commerce & D2C Stores",
    desc: "Meta Ads creative testing, Shopping feeds, retargeting funnels, and crisp product creatives.",
    Icon: ShoppingBag,
  },
  {
    title: "Education & Coaching",
    desc: "Course-intent SEO, batch-intake search campaigns, and mobile-first student enquiry forms.",
    Icon: GraduationCap,
  },
  {
    title: "Small & Medium Businesses",
    desc: "Practical budgets, clear prioritization, and transparent reporting without agency jargon.",
    Icon: Briefcase,
  },
  {
    title: "Established Enterprises",
    desc: "Multi-channel coordination across paid media, technical SEO, web engineering, and brand creative.",
    Icon: Building2,
  },
];

const COMPARISON_ROWS = [
  {
    aspect: "Strategy Approach",
    typical: "Fixed one-size-fits-all monthly templates",
    det: "Customized roadmap aligned to your industry, goals & budget",
  },
  {
    aspect: "Creative & Web Execution",
    typical: "Separate vendors causing slow handoffs & mismatch",
    det: "Paid ads, SEO, design, video & web built under one roof",
  },
  {
    aspect: "Ad Spend Transparency",
    typical: "Opaque bundled fees with unclear media allocation",
    det: "Media spend paid directly by you, separate from management fee",
  },
  {
    aspect: "Account Ownership",
    typical: "Agency locks ad accounts, pixels & analytics",
    det: "Full client ownership of ad accounts, GA4 & Search Console",
  },
  {
    aspect: "Performance Promises",
    typical: "Unrealistic 'guaranteed #1 rankings' claims",
    det: "Honest expectations, KPI-focused execution & clear reporting",
  },
];

function PillarIcon({ icon }: { icon: "target" | "bar-chart" | "layers" | "compass" }) {
  switch (icon) {
    case "target":
      return <Target className="h-5 w-5" aria-hidden="true" />;
    case "bar-chart":
      return <BarChart3 className="h-5 w-5" aria-hidden="true" />;
    case "layers":
      return <Layers className="h-5 w-5" aria-hidden="true" />;
    case "compass":
      return <Compass className="h-5 w-5" aria-hidden="true" />;
  }
}

export default function WhyChooseUsPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Why Choose Us",
        item: `${SITE_URL}/why-choose-us`,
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
                Why Choose Us
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-200">
              Your Growth Partner
            </p>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
              Your Growth Partner, Not Just Another{" "}
              <span className="text-blue-400">Marketing Agency</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              DET Technology combines performance marketing, technical SEO,
              modern web engineering, and creative production into one unified
              team built around measurable business opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Four Core Value Pillars */}
      <section className="border-b border-[#CBD5E1]/80 bg-[#F8FAFC] py-9 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
              Our Core Principles
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#0A192F] sm:text-4xl">
              What Sets DET Technology Apart
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.number}
                className="flex flex-col rounded-2xl border border-[#CBD5E1]/90 bg-white p-7 shadow-card transition-all hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:shadow-card-hover"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2563EB]/15 bg-[#EFF6FF] text-[#2563EB]">
                    <PillarIcon icon={item.icon} />
                  </span>
                  <span className="font-heading text-sm font-extrabold tracking-widest text-slate-300">
                    {item.number}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-xl font-bold text-[#0A192F]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="border-b border-[#CBD5E1]/80 bg-white py-9 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
              Clear Comparison
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#0A192F] sm:text-4xl">
              How We Work Differently
            </h2>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#CBD5E1]/90 shadow-panel">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="bg-[#0A192F] text-white">
                    <th className="px-5 py-4 font-heading font-bold">Area</th>
                    <th className="px-5 py-4 font-heading font-bold text-slate-300">
                      Typical Agency Approach
                    </th>
                    <th className="bg-[#2563EB] px-5 py-4 font-heading font-bold text-white">
                      DET Technology
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CBD5E1]/70 bg-white">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.aspect} className="align-top">
                      <td className="px-5 py-4 font-heading font-bold text-[#0A192F]">
                        {row.aspect}
                      </td>
                      <td className="px-5 py-4 text-[#475569]">
                        <span className="inline-flex items-start gap-2">
                          <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                          <span>{row.typical}</span>
                        </span>
                      </td>
                      <td className="bg-[#EFF6FF]/50 px-5 py-4 font-medium text-[#0A192F]">
                        <span className="inline-flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                          <span>{row.det}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="border-b border-[#CBD5E1]/80 bg-[#F8FAFC] py-9 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
              Who We Help
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#0A192F] sm:text-4xl">
              Businesses We Partner With Across India
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map(({ title, desc, Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-[#CBD5E1]/90 bg-white p-6 shadow-card transition-all hover:border-[#2563EB]/45 hover:shadow-card-hover"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2563EB]/15 bg-[#EFF6FF] text-[#2563EB]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#0A192F]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 rounded-2xl border border-[#CBD5E1]/90 bg-white px-6 py-5 text-sm font-semibold text-[#0A192F] shadow-card">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
              Full Client Account Ownership
            </span>
            <span className="inline-flex items-center gap-2">
              <Users className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
              In-House Marketing &amp; Creative
            </span>
            <span className="inline-flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
              Clear KPI-Focused Reporting
            </span>
          </div>
        </div>
      </section>

      <ContactSection />
    </SubpageShell>
  );
}
