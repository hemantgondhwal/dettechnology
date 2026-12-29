export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.dettechnology.in";

const phoneDisplay = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+91 85860 53883";
const phoneRaw = process.env.NEXT_PUBLIC_PHONE_RAW || "+918586053883";
const whatsappRaw = process.env.NEXT_PUBLIC_WHATSAPP_RAW || "918586053883";
const businessEmail =
  process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "support@dettechnology.com";
const businessAddress =
  process.env.NEXT_PUBLIC_BUSINESS_ADDRESS ||
  "HNo. 99, Rajendra Park, Sector 105, Near Uphaar Restaurant and Sweets, Khasra No. 11080 5579 28 5581 31, Gurugram, Haryana - 122006";

const isPlaceholderEmail = businessEmail.includes("[YOUR");
const isPlaceholderPhone = phoneRaw.includes("X");
const isPlaceholderAddress = businessAddress.includes("[YOUR");

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi DET Technology, I am interested in your digital marketing services.";

export const siteConfig = {
  brandName: "DET Technology",
  tagline: "Full-Service Digital Marketing & Technology Agency",
  country: "India",
  year: 2026,
  url: SITE_URL,
  seo: {
    title: "DET Technology | Digital Marketing Agency in India",
    description:
      "Grow your business with DET Technology. Expert Google Ads, Meta Ads, SEO, website development, local SEO, and creative marketing solutions.",
    keywords: [
      "Digital Marketing Agency in India",
      "Digital Marketing Company",
      "Google Ads Agency",
      "Meta Ads Agency",
      "SEO Services",
      "Website Development Services",
      "Performance Marketing Agency",
      "Social Media Marketing Agency",
      "Google Business Profile Optimization",
      "Local SEO Services",
      "PPC Advertising Services",
      "Landing Page Development",
      "Creative Design Services",
      "Video Editing Services",
    ],
  },
  contact: {
    phoneDisplay,
    phoneHref: `tel:${phoneRaw}`,
    whatsappDisplay: phoneDisplay,
    whatsappHref: `https://wa.me/${whatsappRaw}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE)}`,
    emailDisplay: businessEmail,
    emailHref: isPlaceholderEmail ? "#contact" : `mailto:${businessEmail}`,
    addressDisplay: businessAddress,
    isPlaceholderPhone,
    isPlaceholderEmail,
    isPlaceholderAddress,
  },
  socials: {
    facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK?.trim() || "",
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM?.trim() || "",
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN?.trim() || "",
    youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE?.trim() || "",
  },
  analytics: {
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID?.trim() || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() || "",
    googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() || "",
    googleAdsLeadLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL?.trim() || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "",
  },
} as const;
