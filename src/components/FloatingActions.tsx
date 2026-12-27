"use client";

import React from "react";
import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { trackConversionEvent } from "@/lib/analytics";

function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.42 1.31-1.95 1.39-.5.07-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.75 1.23 1.6 1.99 1.1.98 2.02 1.28 2.31 1.43.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export function FloatingActions() {
  return (
    <>
      {/* Mobile (< 640px): Fixed bottom quick-action bar — zero overlap over right-edge CTAs, forms, or FAQ chevrons */}
      <div
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E2E8F0] bg-white/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(10,25,47,0.16)] backdrop-blur-md sm:hidden"
      >
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={siteConfig.contact.phoneHref}
            aria-label="Call DET Technology"
            onClick={() =>
              trackConversionEvent({
                event: "phone_call_click",
                label: "mobile_bar_call_button",
              })
            }
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0A192F] px-3 py-2.5 text-sm font-semibold text-white transition-colors active:bg-[#2563EB]"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Call Us</span>
          </a>

          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp with DET Technology"
            onClick={() =>
              trackConversionEvent({
                event: "whatsapp_click",
                label: "mobile_bar_whatsapp_button",
              })
            }
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 py-2.5 text-sm font-semibold text-[#0A192F] transition-all active:brightness-95"
          >
            <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Tablet & Desktop (>= 640px): Fixed bottom-right circular buttons */}
      <div
        aria-label="Quick contact actions"
        className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 sm:flex"
      >
        <a
          href={siteConfig.contact.phoneHref}
          aria-label="Call DET Technology"
          onClick={() =>
            trackConversionEvent({
              event: "phone_call_click",
              label: "floating_call_button",
            })
          }
          className="group relative flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#0A192F] text-white shadow-[0_10px_28px_-6px_rgba(10,25,47,0.45)] ring-2 ring-white transition-all duration-200 hover:scale-110 hover:bg-[#2563EB]"
        >
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-[#0A192F] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            Call Us
          </span>
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>

        <a
          href={siteConfig.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with DET Technology"
          onClick={() =>
            trackConversionEvent({
              event: "whatsapp_click",
              label: "floating_whatsapp_button",
            })
          }
          className="group relative flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.55)] ring-2 ring-white transition-all duration-200 hover:scale-110 hover:brightness-95"
        >
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-[#0A192F] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            Chat on WhatsApp
          </span>
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      </div>
    </>
  );
}
