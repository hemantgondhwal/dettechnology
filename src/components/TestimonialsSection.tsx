"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { TESTIMONIALS, type TestimonialItem } from "@/lib/content";
import { trackConversionEvent } from "@/lib/analytics";
import { useLeadModal } from "./LeadModalProvider";

function GoogleGMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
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
      className="flex w-[268px] shrink-0 flex-col rounded-2xl border border-[#CBD5E1]/90 bg-[#F8FAFC] p-4 shadow-card transition-all duration-300 hover:border-[#2563EB]/45 hover:bg-white hover:shadow-card-hover sm:w-[300px] sm:p-5"
    >
      {/* Top Row: Portrait Avatar + Name/Timestamp + Google Mark */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-white bg-slate-200 shadow-sm ring-1 ring-[#CBD5E1]/80">
            <Image
              src={item.avatarSrc}
              alt={`${item.name} profile portrait`}
              fill
              sizes="48px"
              className="object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <h3 className="truncate font-heading text-[15px] font-bold leading-tight text-[#2563EB]">
              {item.name}
            </h3>
            <p className="mt-1 text-xs text-slate-500">{item.timeLabel}</p>
          </div>
        </div>
        <GoogleGMark className="mt-0.5 h-4.5 w-4.5 shrink-0" />
      </div>

      {/* Rating Stars */}
      <div className="mt-3 flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars visual rating`}>
        {Array.from({ length: item.rating }).map((_, idx) => (
          <Star
            key={idx}
            className="h-[18px] w-[18px] fill-[#F97316] text-[#F97316]"
            aria-hidden="true"
          />
        ))}
      </div>

      {/* Scrollable Review Quote with Slim Scrollbar */}
      <div className="review-scroll mt-3 h-[108px] overflow-y-auto pr-2.5">
        <p className="text-[14px] leading-[1.58] text-[#1E293B]">
          {item.quote}
        </p>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  const { openLeadModal } = useLeadModal();

  return (
    <section
      id="testimonials"
      className="border-t border-[#CBD5E1]/80 bg-white py-9 sm:py-16 lg:py-20"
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
        </div>

        {/* Full-Width Continuous Right-to-Left Slider */}
        <div
          className="marquee-wrapper relative mt-6 w-full overflow-hidden py-2 sm:mt-10 sm:py-3"
          aria-label="Auto-scrolling client reviews carousel"
        >
          {/* Soft Left/Right Edge Fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-4 bg-gradient-to-r from-white to-transparent sm:w-14"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-4 bg-gradient-to-l from-white to-transparent sm:w-14"
          />

          <div className="animate-marquee-rtl flex gap-4 pr-4 sm:gap-5 sm:pr-5">
            {TESTIMONIALS.map((item) => (
              <ReviewCard key={item.id} item={item} />
            ))}
            {TESTIMONIALS.map((item) => (
              <ReviewCard key={`${item.id}-dup`} item={item} isDuplicate />
            ))}
          </div>
        </div>

        {/* Centered Bottom CTA Button (Opens Consultation Popup) */}
        <div className="mt-6 flex justify-center sm:mt-10">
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
