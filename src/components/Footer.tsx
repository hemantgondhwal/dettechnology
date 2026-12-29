"use client";

import React from "react";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { trackConversionEvent } from "@/lib/analytics";
import { Logo } from "./Logo";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Our Process", href: "/our-process" },
  { label: "Contact", href: "/contact" },
];

const FOOTER_SERVICES = [
  { label: "Meta Ads", href: "/services/meta-ads" },
  { label: "Google Ads", href: "/services/google-ads" },
  { label: "SEO Services", href: "/services/seo" },
  { label: "Google Business Profile", href: "/services/google-business-profile" },
  { label: "Social Media Marketing", href: "/services/social-media-marketing" },
  { label: "Website Development", href: "/services/website-creation" },
  { label: "Landing Page Design", href: "/services/landing-page-creation" },
  { label: "Video Editing", href: "/services/video-editing" },
  { label: "Graphic Design", href: "/services/image-graphic-creation" },
];

const SOCIAL_ITEMS = [
  { key: "facebook" as const, label: "Facebook", Icon: Facebook },
  { key: "instagram" as const, label: "Instagram", Icon: Instagram },
  { key: "linkedin" as const, label: "LinkedIn", Icon: Linkedin },
  { key: "youtube" as const, label: "YouTube", Icon: Youtube },
];

export function Footer() {
  const verifiedSocials = SOCIAL_ITEMS.filter(
    (item) => Boolean(siteConfig.socials[item.key]),
  );

  return (
    <footer className="bg-[#0A192F] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-9 sm:px-6 sm:pb-10 sm:pt-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/#home" aria-label="DET Technology Home">
              <Logo variant="light" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              DET Technology helps businesses build a stronger digital presence
              through performance marketing, search optimization, creative
              solutions, and modern web experiences.
            </p>

            {/* Only link social icons once verified URLs are configured */}
            <div className="mt-5">
              {verifiedSocials.length > 0 ? (
                <ul className="flex items-center gap-2.5">
                  {verifiedSocials.map(({ key, label, Icon }) => (
                    <li key={key}>
                      <a
                        href={siteConfig.socials[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`DET Technology on ${label}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    {SOCIAL_ITEMS.map(({ key, label, Icon }) => (
                      <span
                        key={key}
                        title={`${label} URL pending verification`}
                        aria-label={`${label} (profile URL not yet configured)`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-500"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Social links activate automatically once verified profile
                    URLs are added.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get In Touch */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-white">
              Get In Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  onClick={() =>
                    trackConversionEvent({
                      event: "phone_call_click",
                      label: "footer_phone",
                    })
                  }
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent({
                      event: "whatsapp_click",
                      label: "footer_whatsapp",
                    })
                  }
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-[#25D366]"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-[#25D366]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  onClick={() =>
                    trackConversionEvent({
                      event: "email_click",
                      label: "footer_email",
                    })
                  }
                  className="inline-flex items-start gap-2.5 break-all text-slate-300 transition-colors hover:text-white"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.emailDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                  aria-hidden="true"
                />
                <span className="break-words leading-relaxed">{siteConfig.contact.addressDisplay}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 pb-20 text-xs text-slate-400 sm:flex-row sm:pb-4 sm:pr-20 lg:pr-24">
          <p>© {siteConfig.year} DET Technology. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
