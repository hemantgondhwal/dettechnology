import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How DET Technology collects, uses, and protects enquiry information submitted through our website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <header className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex h-[76px] max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="DET Technology Home">
            <Logo />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <article className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-card sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
            Legal
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-[#0A192F] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Last updated: December 2026
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
            <section>
              <h2 className="font-heading text-lg font-bold text-[#0A192F]">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When you submit the consultation form on the DET Technology
                website, we collect the information you voluntarily provide:
                your full name, phone/WhatsApp number, email address, business
                name, requested service, optional monthly marketing budget, and
                your message regarding business requirements.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#0A192F]">
                2. How We Use Your Information
              </h2>
              <p className="mt-2">
                We use submitted information strictly to respond to your
                consultation request, understand your digital marketing needs,
                share relevant proposals, and communicate with you via your
                preferred channel (phone, WhatsApp, or email). We do not sell or
                rent personal contact data to third-party brokers.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#0A192F]">
                3. Analytics &amp; Advertising Tags
              </h2>
              <p className="mt-2">
                This website is prepared to integrate with standard analytics
                and conversion measurement tools such as Google Analytics 4,
                Google Tag Manager, Google Ads conversion tracking, and Meta
                Pixel when enabled by DET Technology. These tools help measure
                site performance and enquiry actions without exposing form
                credentials or API keys in client-side code.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#0A192F]">
                4. Data Protection &amp; Retention
              </h2>
              <p className="mt-2">
                Submitted enquiries are validated server-side, protected with
                basic anti-spam and rate-limiting safeguards, and stored only as
                long as necessary to follow up on business enquiries or meet
                legal obligations.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#0A192F]">
                5. Your Choices &amp; Contact
              </h2>
              <p className="mt-2">
                You may request access to, correction of, or deletion of your
                submitted enquiry details by contacting DET Technology at{" "}
                <strong className="text-[#0A192F]">
                  {siteConfig.contact.emailDisplay}
                </strong>{" "}
                or calling{" "}
                <strong className="text-[#0A192F]">
                  {siteConfig.contact.phoneDisplay}
                </strong>
                .
              </p>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
