import { siteConfig } from "./site-config";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export type ConversionEventName =
  | "generate_lead"
  | "whatsapp_click"
  | "phone_call_click"
  | "email_click"
  | "cta_click";

// Session deduplication guard to prevent accidental double-firing
const firedEventKeys = new Set<string>();

interface TrackEventOptions {
  event: ConversionEventName;
  label?: string;
  service?: string;
  budget?: string;
  dedupeKey?: string;
  dedupeWindowMs?: number;
}

export function trackConversionEvent({
  event,
  label,
  service,
  budget,
  dedupeKey,
  dedupeWindowMs = 2000,
}: TrackEventOptions): void {
  if (typeof window === "undefined") return;

  if (dedupeKey) {
    if (firedEventKeys.has(dedupeKey)) return;
    firedEventKeys.add(dedupeKey);
    if (dedupeWindowMs > 0) {
      window.setTimeout(() => {
        firedEventKeys.delete(dedupeKey);
      }, dedupeWindowMs);
    }
  }

  const payload = {
    event,
    event_category: "conversion",
    event_label: label || event,
    ...(service ? { service_requested: service } : {}),
    ...(budget ? { budget_range: budget } : {}),
    page_path: window.location.pathname,
  };

  // Google Tag Manager dataLayer
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  // Google Analytics 4
  if (typeof window.gtag === "function") {
    window.gtag("event", event, {
      event_category: "conversion",
      event_label: label || event,
      ...(service ? { service_requested: service } : {}),
      ...(budget ? { budget_range: budget } : {}),
    });

    // Optional Google Ads Lead Conversion
    if (
      event === "generate_lead" &&
      siteConfig.analytics.googleAdsId &&
      siteConfig.analytics.googleAdsLeadLabel
    ) {
      window.gtag("event", "conversion", {
        send_to: `${siteConfig.analytics.googleAdsId}/${siteConfig.analytics.googleAdsLeadLabel}`,
      });
    }
  }

  // Meta Pixel
  if (typeof window.fbq === "function") {
    if (event === "generate_lead") {
      window.fbq("track", "Lead", {
        content_name: service || "Consultation Request",
        content_category: "Digital Marketing Enquiry",
      });
    } else if (event === "whatsapp_click" || event === "phone_call_click") {
      window.fbq("track", "Contact", {
        content_name: label || event,
      });
    }
  }
}
