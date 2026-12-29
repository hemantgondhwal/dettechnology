import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronRight,
  Clock,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { SubpageShell } from "@/components/SubpageShell";
import { ContactSection } from "@/components/ContactSection";
import { SITE_URL, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact DET Technology for Google Ads, Meta Ads, SEO, Google Business Profile optimization, social media marketing, websites, landing pages, video editing, and graphic design.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/contact`,
    siteName: siteConfig.brandName,
    title: "Contact Us | DET Technology",
    description:
      "Call +91 85860 53883, chat on WhatsApp, email support@dettechnology.com, or request a free digital marketing consultation.",
  },
};

const NEXT_STEPS = [
  {
    number: "01",
    title: "Enquiry Review",
    description:
      "We read your submitted business name, selected service, and contact preference right away.",
  },
  {
    number: "02",
    title: "Discovery Call / Chat",
    description:
      "Our team connects via phone or WhatsApp to understand your audience, goals, and current digital presence.",
  },
  {
    number: "03",
    title: "Actionable Growth Plan",
    description:
      "You receive practical recommendations and a transparent scope tailored to your business — no obligation.",
  },
];

export default function ContactPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Contact",
        item: `${SITE_URL}/contact`,
      },
    ],
  };

  return (
    <SubpageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Compact Top Hero */}
      <section className="navy-grid-pattern relative overflow-hidden border-b border-[#1E3A5F] bg-[#0A192F] py-9 text-white sm:py-14 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2563EB]/30 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5">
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
                Contact
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-200">
              Get In Touch
            </p>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
              Let&apos;s Talk About Your{" "}
              <span className="text-blue-400">Digital Growth</span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
              Call us directly, start a WhatsApp chat, send an email, or request
              a free consultation callback using the form below.
            </p>

            {/* Quick Contact Pills */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#1D4ED8]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-[#0A192F] transition-all hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Chat</span>
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white/20"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.contact.emailDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Form & Info Section */}
      <ContactSection />

      {/* What Happens Next */}
      <section className="border-t border-[#CBD5E1]/80 bg-[#F8FAFC] py-9 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
              What Happens Next
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0A192F] sm:text-3xl">
              From Enquiry to Action Plan in 3 Simple Steps
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {NEXT_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[#CBD5E1]/90 bg-white p-6 shadow-card"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#2563EB]/20 bg-[#EFF6FF] font-heading text-sm font-extrabold text-[#2563EB]">
                  {step.number}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#0A192F]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-[#0A192F] sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              Your details stay confidential
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              Serving businesses across India
            </span>
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
