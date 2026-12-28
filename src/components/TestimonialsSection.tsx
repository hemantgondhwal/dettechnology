"use client";

import React, { useState } from "react";
import { ArrowRight, Info, Pause, Play, Star } from "lucide-react";
import { REVIEWS_SUMMARY, TESTIMONIALS, type TestimonialItem } from "@/lib/content";
import { trackConversionEvent } from "@/lib/analytics";
import { useLeadModal } from "./LeadModalProvider";

function GoogleGMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function ReviewCard({
  item,
  isDuplicate = false,
}: {
  item: TestimonialItem;
  isDuplicate?: boolean;
}) {
  return (
    <article
      aria-hidden={isDuplicate || undefined}
      className="flex w-[285px] shrink-0 flex-col rounded-2xl border border-[#CBD5E1]/90 bg-[#F8FAFC] p-5 shadow-card transition-all duration-300 hover:border-[#2563EB]/45 hover:bg-white hover:shadow-card-hover sm:w-[304px]"
    >
      {/* Top Row: Avatar + Name/Timestamp + Google Mark */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white text-sm font-extrabold shadow-sm ring-1 ring-[#CBD5E1]/70 ${item.avatarBg} ${item.avatarText}`}
          >
            {item.initials}
          </span>
          <div className="min-w-0">
            <h3 className="truncate font-heading text-[15px] font-bold leading-tight text-[#2563EB]">
              {item.name}
            </h3>
            <p className="mt-1 text-[11px] font-medium text-slate-500">
              {item.timeLabel}
            </p>
          </div>
        </div>
        <GoogleGMark className="mt-0.5 h-4.5 w-4.5 shrink-0" />
      </div>

      {/* Rating Stars + Placeholder Badge */}
      <div className="mt-3.5 flex items-center justify-between gap-2">
        <div
          className="flex items-center gap-0.5"
          aria-label={`${item.rating} out of 5 stars visual rating`}
        >
          {Array.from({ length: item.rating }).map((_, idx) => (
            <Star
              key={idx}
              className="h-4.5 w-4.5 fill-[#F97316] text-[#F97316]"
              aria-hidden="true"
            />
          ))}
        </div>
        {item.isPlaceholder ? (
          <span className="rounded-full border border-[#CBD5E1]/80 bg-white px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider text-slate-500">
            Placeholder
          </span>
        ) : null}
      </div>

      {/* Scrollable Review Quote */}
      <div className="review-scroll mt-3 max-h-[112px] overflow-y-auto pr-2">
        <p className="text-[13.5px] leading-relaxed text-[#334155]">
          {item.quote}
        </p>
      </div>

      {/* Subtle Role / Category Footer */}
      <p className="mt-3 border-t border-[#CBD5E1]/60 pt-2.5 text-[11px] font-medium text-slate-500">
        {item.designation} &bull; {item.company}
      </p>
    </article>
  );
}

export function TestimonialsSection() {
  const { openLeadModal } = useLeadModal();
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="testimonials"
      className="border-t border-[#CBD5E1]/80 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Bold Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            Client Reviews
          </p>
          <h2 className="mt-2.5 font-heading text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0A192F] sm:text-4xl lg:text-[42px]">
            Trusted Digital Marketing Partner for Growing Brands Across India
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
            10 structured review cards ready for your verified client feedback
            and Google reviews.
          </p>
        </div>

        {/* Editable Disclosure Note */}
        <div className="mx-auto mt-6 flex max-w-3xl items-start gap-2.5 rounded-xl border border-dashed border-[#2563EB]/40 bg-[#EFF6FF]/70 px-4 py-2.5 text-xs leading-relaxed text-[#0A192F] shadow-[0_2px_8px_-4px_rgba(37,99,235,0.16)]">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
            aria-hidden="true"
          />
          <span>
            <strong className="font-semibold">Placeholder Reviews:</strong> The
            10 cards and summary badge below are editable templates — not
            fabricated reviews from real individuals. Paste verified Google
            reviews and your real rating inside{" "}
            <code className="rounded border border-[#CBD5E1] bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#0A192F]">
              src/lib/content.ts
            </code>
            .
          </span>
        </div>

        {/* Main Review Showcase Row: Left Summary Badge + Right RTL Slider */}
        <div className="mt-10 grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-6">
          {/* Left Google-Style Rating Summary Card */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#CBD5E1]/90 bg-[#F8FAFC] px-6 py-7 text-center shadow-card lg:col-span-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#CBD5E1]/80 bg-white shadow-sm">
              <GoogleGMark className="h-7 w-7" />
            </div>

            <div
              className="mt-4 flex items-center justify-center gap-1"
              aria-label="5-star visual rating preview"
            >
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-5 w-5 fill-[#059669] text-[#059669]"
                  aria-hidden="true"
                />
              ))}
            </div>

            <p className="mt-3 font-heading text-base font-extrabold text-[#0A192F]">
              {REVIEWS_SUMMARY.isVerified
                ? REVIEWS_SUMMARY.verifiedHeadline
                : REVIEWS_SUMMARY.headline}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {REVIEWS_SUMMARY.isVerified
                ? `${TESTIMONIALS.length} verified client reviews`
                : REVIEWS_SUMMARY.sublabel}
            </p>

            {/* Pause / Play Slider Toggle */}
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-pressed={paused}
              className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#0A192F] shadow-sm transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
            >
              {paused ? (
                <>
                  <Play className="h-3 w-3" aria-hidden="true" />
                  <span>Resume Slider</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3" aria-hidden="true" />
                  <span>Pause Slider</span>
                </>
              )}
            </button>
          </div>

          {/* Right Continuous Right-to-Left Slider */}
          <div
            className={`marquee-wrapper relative min-w-0 overflow-hidden py-3 lg:col-span-9 ${
              paused ? "marquee-paused" : ""
            }`}
            aria-label="Auto-scrolling client reviews carousel"
          >
            {/* Soft Left/Right Edge Fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-12"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-12"
            />

            <div className="animate-marquee-rtl flex gap-4 pr-4 sm:gap-5 sm:pr-5">
              {TESTIMONIALS.map((item) => (
                <ReviewCard key={item.id} item={item} />
              ))}
              {TESTIMONIALS.map((item) => (
                <ReviewCard
                  key={`${item.id}-dup`}
                  item={item}
                  isDuplicate
                />
              ))}
            </div>
          </div>
        </div>

        {/* Centered Bottom CTA Button (Opens Consultation Popup) */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => {
              trackConversionEvent({
                event: "cta_click",
                label: "reviews_book_consultation",
                dedupeKey: "reviews_book_consultation",
              });
              openLeadModal({
                heading: "Book Free 30-Minute Consultation",
                subheading:
                  "Share your business details and let's discuss your digital growth strategy.",
                source: "reviews_book_consultation",
              });
            }}
            className="shadow-glow-blue group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#1D4ED8] hover:-translate-y-0.5 sm:text-[15px]"
          >
            <span>Book Free 30-Minute Consultation</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
