import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions governing use of the DET Technology website and consultation enquiries.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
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
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Last updated: December 2026
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
            <section>
              <h2 className="font-heading text-lg font-bold text-[#0A192F]">
                1. Website Purpose
              </h2>
              <p className="mt-2">
                This website provides general information about DET
                Technology&apos;s digital marketing, SEO, advertising, website
                development, and creative services, and enables businesses to
                request a consultation.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#0A192F]">
                2. Illustrative Content &amp; Service Proposals
              </h2>
              <p className="mt-2">
                Strategy diagrams, illustrative case study concepts, and
                placeholder testimonial slots shown prior to final client
                publication are provided strictly for layout and explanatory
                purposes. Specific deliverables, timelines, advertising budgets,
                and fees are governed exclusively by written proposals or
                agreements signed with DET Technology.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#0A192F]">
                3. No Guaranteed Rankings or Returns
              </h2>
              <p className="mt-2">
                Digital marketing outcomes depend on many external factors
                including industry competition, website health, market demand,
                and platform policies. DET Technology focuses on best-practice
                execution and transparent reporting, and does not guarantee
                specific search engine rankings or fixed financial returns.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#0A192F]">
                4. Contact
              </h2>
              <p className="mt-2">
                Questions about these terms may be sent to{" "}
                <strong className="text-[#0A192F]">
                  {siteConfig.contact.emailDisplay}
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
