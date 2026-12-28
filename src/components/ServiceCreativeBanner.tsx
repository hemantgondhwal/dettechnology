import React from "react";
import {
  CheckCircle2,
  Heart,
  MapPin,
  MessageCircle,
  MousePointerClick,
  Play,
  Search,
  Share2,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";

interface ServiceCreativeBannerProps {
  serviceId: string;
  accentNote: string;
}

function PillBadge({
  label,
  dark = true,
}: {
  label: string;
  dark?: boolean;
}) {
  return (
    <span
      className={`relative z-10 inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] backdrop-blur-md ${
        dark
          ? "border border-white/25 bg-black/25 text-white shadow-sm"
          : "border border-[#0A192F]/12 bg-white/85 text-[#0A192F] shadow-sm"
      }`}
    >
      {label}
    </span>
  );
}

function FacebookMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3H10v8h3.5z" />
    </svg>
  );
}

function InstagramMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function GoogleGMark({ className = "h-6 w-6" }: { className?: string }) {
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

export function ServiceCreativeBanner({
  serviceId,
  accentNote,
}: ServiceCreativeBannerProps) {
  switch (serviceId) {
    /* 1. Meta Ads — Facebook Blue + Instagram Sunset Glow */
    case "meta-ads":
      return (
        <div className="relative flex h-[138px] w-full flex-col justify-between overflow-hidden border-b border-[#0866FF]/20 bg-gradient-to-br from-[#0645B8] via-[#0866FF] to-[#1D4ED8] p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-10 h-36 w-36 rounded-full bg-gradient-to-tr from-[#E1306C]/70 via-[#F56040]/50 to-transparent blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 -top-8 h-28 w-28 rounded-full bg-white/15 blur-xl"
          />
          <div className="relative flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0866FF] shadow-md transition-transform duration-300 group-hover:scale-105">
                <FacebookMark className="h-6 w-6" />
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-[#F77737] via-[#E1306C] to-[#833AB4] text-white shadow-md ring-1 ring-white/25 transition-transform duration-300 group-hover:scale-105">
                <InstagramMark className="h-5 w-5" />
              </span>
            </div>
            <PillBadge label={accentNote} />
          </div>
          {/* Mini Ad Feed Card Mockup */}
          <div className="relative flex items-center justify-between gap-3 rounded-xl border border-white/25 bg-white/15 px-3 py-2 text-white backdrop-blur-md">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-blue-100">
                Sponsored Feed &amp; Reels
              </p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="h-1.5 w-16 rounded-full bg-white/80" />
                <span className="h-1.5 w-8 rounded-full bg-white/40" />
              </div>
            </div>
            <span className="shrink-0 rounded-lg bg-white px-2 py-1 text-[10px] font-bold text-[#0866FF]">
              Get Offer
            </span>
          </div>
        </div>
      );

    /* 2. Google Ads — Clean Crisp White/Blue with Iconic 4-Color Google Accents */
    case "google-ads":
      return (
        <div className="relative flex h-[138px] w-full flex-col justify-between overflow-hidden border-b border-[#CBD5E1]/90 bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#E0F2FE] p-4">
          {/* 4-color Google brand stripe along top */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 flex h-[4px]"
          >
            <span className="flex-1 bg-[#4285F4]" />
            <span className="flex-1 bg-[#EA4335]" />
            <span className="flex-1 bg-[#FBBC05]" />
            <span className="flex-1 bg-[#34A853]" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -bottom-6 h-28 w-28 rounded-full bg-[#4285F4]/15 blur-2xl"
          />
          <div className="relative mt-0.5 flex items-center justify-between gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#CBD5E1]/80 bg-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <GoogleGMark className="h-6 w-6" />
            </span>
            <PillBadge label={accentNote} dark={false} />
          </div>
          {/* Stylized Search + Sponsored Ad Bar */}
          <div className="relative space-y-1.5">
            <div className="flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 shadow-sm">
              <Search className="h-3.5 w-3.5 shrink-0 text-[#4285F4]" aria-hidden="true" />
              <span className="h-1.5 flex-1 rounded-full bg-slate-200" />
              <span className="h-2 w-2 rounded-full bg-[#34A853]" />
              <span className="h-2 w-2 rounded-full bg-[#FBBC05]" />
              <span className="h-2 w-2 rounded-full bg-[#EA4335]" />
            </div>
            <div className="flex items-center gap-2 px-1">
              <span className="rounded bg-[#0A192F] px-1.5 py-0.5 text-[9px] font-bold text-white">
                Ad
              </span>
              <span className="h-1.5 w-24 rounded-full bg-[#4285F4]/70" />
              <span className="ml-auto inline-flex items-center gap-0.5 text-[9px] font-bold text-[#34A853]">
                <TrendingUp className="h-3 w-3" aria-hidden="true" />
                Top Search
              </span>
            </div>
          </div>
        </div>
      );

    /* 3. SEO — Fresh Emerald & Deep Teal Ranking Creative */
    case "seo":
      return (
        <div className="relative flex h-[138px] w-full flex-col justify-between overflow-hidden border-b border-[#059669]/20 bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#0D9488] p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-emerald-300/20 blur-2xl"
          />
          <div className="relative flex items-center justify-between gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#047857] shadow-md transition-transform duration-300 group-hover:scale-105">
              <TrendingUp className="h-5 w-5" aria-hidden="true" />
            </span>
            <PillBadge label={accentNote} />
          </div>
          {/* Ascending Organic Ranking Bars */}
          <div className="relative flex items-end justify-between gap-3 rounded-xl border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-md">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-100">
                Organic Rankings
              </p>
              <div className="mt-1 flex items-center gap-1.5 text-[11px] font-extrabold text-white">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                <span>Technical + On-Page</span>
              </div>
            </div>
            <div className="flex h-8 items-end gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-t bg-emerald-200/45" />
              <span className="h-4 w-2.5 rounded-t bg-emerald-200/65" />
              <span className="h-6 w-2.5 rounded-t bg-emerald-200/85" />
              <span className="h-8 w-2.5 rounded-t bg-white shadow-sm" />
            </div>
          </div>
        </div>
      );

    /* 4. Google Business Profile — Google Maps Green/Blue/Yellow/Red Pin Creative */
    case "google-business-profile":
      return (
        <div className="relative flex h-[138px] w-full flex-col justify-between overflow-hidden border-b border-[#CBD5E1]/90 bg-gradient-to-br from-[#E6F4EA] via-[#F1F8FF] to-[#FEF7E0] p-4">
          {/* Subtle Map Grid Lines */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
            viewBox="0 0 320 140"
            preserveAspectRatio="none"
          >
            <path d="M0 35 L320 55 M0 95 L320 78 M70 0 L95 140 M210 0 L185 140" stroke="#93C5FD" strokeWidth="1.5" fill="none" />
            <path d="M0 68 L320 68 M140 0 L140 140" stroke="#FFFFFF" strokeWidth="5" fill="none" />
          </svg>
          <div className="relative flex items-center justify-between gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white bg-[#EA4335] text-white shadow-md transition-transform duration-300 group-hover:scale-105">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <PillBadge label={accentNote} dark={false} />
          </div>
          {/* Mini GBP Listing Card */}
          <div className="relative flex items-center justify-between gap-2 rounded-xl border border-[#CBD5E1]/90 bg-white/95 px-3 py-2 shadow-sm backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <GoogleGMark className="h-4.5 w-4.5 shrink-0" />
              <div>
                <p className="text-[10px] font-bold text-[#0A192F]">
                  Local Maps Listing
                </p>
                <div className="mt-0.5 flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-2.5 w-2.5 fill-[#FBBC05] text-[#FBBC05]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            </div>
            <span className="rounded-lg bg-[#34A853]/15 px-2 py-1 text-[9.5px] font-bold text-[#137333]">
              Open Now
            </span>
          </div>
        </div>
      );

    /* 5. Social Media Marketing — Vibrant Creator Purple/Pink/Orange */
    case "social-media-marketing":
      return (
        <div className="relative flex h-[138px] w-full flex-col justify-between overflow-hidden border-b border-[#E1306C]/25 bg-gradient-to-br from-[#833AB4] via-[#C13584] to-[#F56040] p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#FCAF45]/45 blur-2xl"
          />
          <div className="relative flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#C13584] shadow-md transition-transform duration-300 group-hover:scale-105">
                <InstagramMark className="h-5 w-5" />
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-white backdrop-blur-md">
                <Share2 className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
            </div>
            <PillBadge label={accentNote} />
          </div>
          {/* Mini Engagement Bar */}
          <div className="relative flex items-center justify-between gap-2 rounded-xl border border-white/25 bg-white/15 px-3 py-2 text-white backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold">
                <Heart className="h-3.5 w-3.5 fill-white text-white" aria-hidden="true" />
                Reach
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold">
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Engage
              </span>
            </div>
            <span className="rounded-lg bg-white/95 px-2 py-1 text-[9.5px] font-bold text-[#C13584]">
              Reels &amp; Posts
            </span>
          </div>
        </div>
      );

    /* 6. Website Creation — Deep Corporate Navy to Sky Cyan Browser Frame */
    case "website-creation":
      return (
        <div className="relative flex h-[138px] w-full flex-col justify-between overflow-hidden border-b border-[#0A192F]/20 bg-gradient-to-br from-[#0A192F] via-[#0F2547] to-[#0284C7] p-4">
          <div
            aria-hidden="true"
            className="navy-grid-pattern pointer-events-none absolute inset-0 opacity-70"
          />
          <div className="relative flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1.5 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              <span className="h-2 w-2 rounded-full bg-amber-300" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
            <PillBadge label={accentNote} />
          </div>
          {/* Mini Browser + Mobile Frame */}
          <div className="relative flex items-end gap-2">
            <div className="flex-1 rounded-lg border border-white/20 bg-white/10 p-2 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <span className="h-2 w-12 rounded-full bg-sky-300" />
                <span className="ml-auto h-1.5 w-8 rounded-full bg-white/40" />
              </div>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                <span className="h-5 rounded bg-white/20" />
                <span className="h-5 rounded bg-sky-300/35" />
                <span className="h-5 rounded bg-white/20" />
              </div>
            </div>
            <div className="h-12 w-7 shrink-0 rounded-md border border-white/30 bg-white/15 p-1 backdrop-blur-md">
              <span className="block h-1.5 w-full rounded bg-sky-300" />
              <span className="mt-1 block h-5 w-full rounded bg-white/25" />
            </div>
          </div>
        </div>
      );

    /* 7. Landing Page Creation — Deep Indigo to Electric Blue Conversion Card */
    case "landing-page-creation":
      return (
        <div className="relative flex h-[138px] w-full flex-col justify-between overflow-hidden border-b border-[#4F46E5]/25 bg-gradient-to-br from-[#312E81] via-[#4F46E5] to-[#2563EB] p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-sky-300/30 blur-2xl"
          />
          <div className="relative flex items-center justify-between gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#4F46E5] shadow-md transition-transform duration-300 group-hover:scale-105">
              <MousePointerClick className="h-5 w-5" aria-hidden="true" />
            </span>
            <PillBadge label={accentNote} />
          </div>
          {/* Conversion Wireframe Card */}
          <div className="relative flex items-center justify-between gap-3 rounded-xl border border-white/25 bg-white/15 px-3 py-2 backdrop-blur-md">
            <div className="space-y-1.5">
              <span className="block h-2 w-24 rounded-full bg-white/90" />
              <span className="block h-1.5 w-16 rounded-full bg-indigo-200/75" />
            </div>
            <span className="shrink-0 rounded-lg bg-[#22C55E] px-2.5 py-1.5 text-[10px] font-bold text-[#052E16] shadow-sm">
              Book Call →
            </span>
          </div>
        </div>
      );

    /* 8. Video Editing — YouTube/Cinema Crimson to Dark Slate Timeline */
    case "video-editing":
      return (
        <div className="relative flex h-[138px] w-full flex-col justify-between overflow-hidden border-b border-[#DC2626]/25 bg-gradient-to-br from-[#0F172A] via-[#7F1D1D] to-[#DC2626] p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-rose-400/25 blur-2xl"
          />
          <div className="relative flex items-center justify-between gap-2">
            <span className="flex h-10 w-12 items-center justify-center rounded-xl bg-white text-[#DC2626] shadow-md transition-transform duration-300 group-hover:scale-105">
              <Play className="h-5 w-5 fill-[#DC2626]" aria-hidden="true" />
            </span>
            <PillBadge label={accentNote} />
          </div>
          {/* Editing Timeline Tracks */}
          <div className="relative space-y-1.5 rounded-xl border border-white/20 bg-black/25 px-3 py-2 backdrop-blur-md">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-12 rounded bg-rose-400" />
              <span className="h-2.5 flex-1 rounded bg-white/30" />
              <span className="h-2.5 w-9 rounded bg-amber-300/80" />
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {[3, 6, 4, 8, 5, 7, 3, 6, 4, 5].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h * 1.4}px` }}
                    className="w-1 rounded-full bg-white/75"
                  />
                ))}
              </div>
              <span className="font-mono text-[9.5px] font-bold text-rose-100">
                9:16 • HD
              </span>
            </div>
          </div>
        </div>
      );

    /* 9. Image & Graphic Creation — Creative Studio Purple/Magenta/Amber Palette */
    case "image-graphic-creation":
    default:
      return (
        <div className="relative flex h-[138px] w-full flex-col justify-between overflow-hidden border-b border-[#9333EA]/25 bg-gradient-to-br from-[#4C1D95] via-[#9333EA] to-[#EC4899] p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-[#F59E0B]/45 blur-2xl"
          />
          <div className="relative flex items-center justify-between gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#9333EA] shadow-md transition-transform duration-300 group-hover:scale-105">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <PillBadge label={accentNote} />
          </div>
          {/* Color Swatch Artboard Mockup */}
          <div className="relative flex items-center justify-between gap-2 rounded-xl border border-white/25 bg-white/15 px-3 py-2 backdrop-blur-md">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-6 w-6 rounded-lg bg-[#2563EB] ring-2 ring-white/80" />
              <span className="h-6 w-6 rounded-lg bg-[#EC4899] ring-2 ring-white/80" />
              <span className="h-6 w-6 rounded-lg bg-[#F59E0B] ring-2 ring-white/80" />
              <span className="h-6 w-6 rounded-lg bg-[#10B981] ring-2 ring-white/80" />
            </div>
            <span className="rounded-lg bg-white/95 px-2 py-1 text-[9.5px] font-bold text-[#6B21A8]">
              Brand Kit
            </span>
          </div>
        </div>
      );
  }
}
