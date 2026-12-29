"use client";

import React from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { trackConversionEvent } from "@/lib/analytics";
import { LeadForm } from "./LeadForm";

interface ContactSectionProps {
  selectedService?: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  return (
    <section id="contact" className="bg-white py-0 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-0 sm:px-6 lg:px-8">
        <div className="navy-grid-pattern relative overflow-hidden rounded-none bg-[#0A192F] px-4 py-9 shadow-[0_32px_70px_-24px_rgba(10,25,47,0.45)] sm:rounded-3xl sm:p-8 lg:p-12">
          {/* Subtle Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#2563EB]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#1D4ED8]/20 blur-3xl"
          />

          <div className="relative mb-6 max-w-2xl sm:mb-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-200">
              Start Your Growth Journey
            </p>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Let&apos;s Build a Growth Strategy for Your Business
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-300 sm:text-base">
              Tell us about your business and marketing goals. Our team will
              connect with you to understand your requirements and discuss the
              right solutions.
            </p>
          </div>

          <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* LEFT COLUMN: Compact Executive Contact Form */}
            <div className="mx-auto min-w-0 w-full max-w-[490px] rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.35)] sm:p-6 lg:col-span-6 lg:mx-0 lg:max-w-none">
              <div className="mb-4 border-b border-[#E2E8F0] pb-3.5">
                <h3 className="font-heading text-lg font-bold tracking-tight text-[#0A192F]">
                  Request a Free Consultation
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Takes less than 30 seconds — our team will follow up shortly.
                </p>
              </div>
              <LeadForm
                idPrefix="contact-"
                selectedService={selectedService}
                trackingLabel="contact_form_submit"
              />
            </div>

            {/* RIGHT COLUMN: Direct Contact Info */}
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-[#0F2547]/90 p-5 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:p-7">
                <h3 className="font-heading text-xl font-bold text-white">
                  Direct Contact Details
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Prefer a quick call or WhatsApp conversation? Reach out
                  directly and we&apos;ll help map out your next steps.
                </p>

                <dl className="mt-6 space-y-4">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                      <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Phone
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-white">
                        <a
                          href={siteConfig.contact.phoneHref}
                          onClick={() =>
                            trackConversionEvent({
                              event: "phone_call_click",
                              label: "contact_card_phone",
                            })
                          }
                          className="transition-colors hover:text-blue-300"
                        >
                          {siteConfig.contact.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                      <MessageCircle
                        className="h-4.5 w-4.5"
                        aria-hidden="true"
                      />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        WhatsApp
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-white">
                        <a
                          href={siteConfig.contact.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackConversionEvent({
                              event: "whatsapp_click",
                              label: "contact_card_whatsapp",
                            })
                          }
                          className="transition-colors hover:text-[#25D366]"
                        >
                          {siteConfig.contact.whatsappDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                      <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Email
                      </dt>
                      <dd className="mt-0.5 break-words text-sm font-semibold text-white">
                        <a
                          href={siteConfig.contact.emailHref}
                          onClick={() =>
                            trackConversionEvent({
                              event: "email_click",
                              label: "contact_card_email",
                            })
                          }
                          className="transition-colors hover:text-blue-300"
                        >
                          {siteConfig.contact.emailDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                      <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Location
                      </dt>
                      <dd className="mt-0.5 break-words text-sm font-semibold leading-relaxed text-white">
                        {siteConfig.contact.addressDisplay}
                      </dd>
                    </div>
                  </div>
                </dl>

                {/* Quick Action Buttons */}
                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
                  <a
                    href={siteConfig.contact.phoneHref}
                    onClick={() =>
                      trackConversionEvent({
                        event: "phone_call_click",
                        label: "contact_btn_call_now",
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-[#1D4ED8]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent({
                        event: "whatsapp_click",
                        label: "contact_btn_whatsapp_chat",
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-[#0A192F] transition-all hover:brightness-95"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Chat</span>
                  </a>

                  <a
                    href={siteConfig.contact.emailHref}
                    onClick={() =>
                      trackConversionEvent({
                        event: "email_click",
                        label: "contact_btn_email_us",
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Us</span>
                  </a>
                </div>
              </div>

              {(siteConfig.contact.isPlaceholderPhone ||
                siteConfig.contact.isPlaceholderEmail ||
                siteConfig.contact.isPlaceholderAddress) && (
                <p className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs leading-relaxed text-slate-300">
                  Note: Replace placeholder phone, WhatsApp, email, and address
                  values via environment variables (
                  <code className="text-blue-200">.env.local</code>) or in{" "}
                  <code className="text-blue-200">src/lib/site-config.ts</code>{" "}
                  before launching live campaigns.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
