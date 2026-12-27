import React from "react";
import { Info, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/content";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-t border-[#CBD5E1]/80 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            Client Feedback
          </p>
          <h2 className="mt-2.5 font-heading text-3xl font-extrabold tracking-tight text-[#0A192F] sm:text-4xl">
            What Our Clients Say About Working With Us
          </h2>
          <p className="mt-3.5 text-sm text-[#475569] sm:text-base">
            Structured review slots ready for verified customer feedback.
          </p>
        </div>

        {/* Editable Placeholder Disclosure */}
        <div className="mx-auto mt-6 flex max-w-3xl items-start gap-2.5 rounded-xl border border-dashed border-[#2563EB]/40 bg-[#EFF6FF]/70 px-4 py-3 text-xs leading-relaxed text-[#0A192F] shadow-[0_2px_8px_-4px_rgba(37,99,235,0.16)]">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
            aria-hidden="true"
          />
          <span>
            <strong className="font-semibold">Placeholder Testimonials:</strong>{" "}
            The cards below are editable layout templates and do not represent
            published reviews from real individuals. Replace them in{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#0A192F] border border-[#E2E8F0]">
              src/lib/content.ts
            </code>{" "}
            once verified client feedback is collected.
          </span>
        </div>

        {/* 3 Testimonial Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#CBD5E1]/90 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:shadow-card-hover"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${item.rating} out of 5 stars visual rating`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  {item.isPlaceholder ? (
                    <span className="rounded-full border border-[#E2E8F0] bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      Placeholder
                    </span>
                  ) : null}
                </div>

                <Quote
                  className="mt-4 h-6 w-6 text-[#2563EB]/25"
                  aria-hidden="true"
                />

                <blockquote className="mt-2 text-sm leading-relaxed text-[#475569]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-[#CBD5E1]/65 pt-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] font-heading text-xs font-extrabold text-[#2563EB]"
                >
                  CL
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-sm font-bold text-[#0A192F]">
                    {item.name}
                  </p>
                  <p className="text-xs leading-snug text-slate-500 break-words">
                    {item.designation} &bull; {item.company}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
