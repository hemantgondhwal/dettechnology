export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Why Choose Us", href: "#why-choose-us", id: "why-choose-us" },
  { label: "Portfolio", href: "#portfolio", id: "portfolio" },
  { label: "Our Process", href: "#process", id: "process" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export type ServiceIconName =
  | "facebook"
  | "search"
  | "trending-up"
  | "map-pin"
  | "monitor"
  | "layout"
  | "video"
  | "palette"
  | "share-2";

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  formOption: string;
  description: string;
  deliverables: string[];
  icon: ServiceIconName;
  accentNote: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "meta-ads",
    title: "Meta Ads – Facebook & Instagram",
    shortTitle: "Meta Ads",
    formOption: "Meta Ads",
    description:
      "Generate quality leads and sales through strategically managed Facebook and Instagram advertising campaigns. Reach the right audience with compelling creatives and continuous optimization.",
    deliverables: [
      "Audience & funnel mapping",
      "Ad creative testing",
      "Lead form & pixel setup",
    ],
    icon: "facebook",
    accentNote: "Paid Social",
  },
  {
    id: "google-ads",
    title: "Google Ads – PPC & Search Marketing",
    shortTitle: "Google Ads",
    formOption: "Google Ads",
    description:
      "Capture high-intent customers through Google Search, Display, YouTube, and Performance Max campaigns designed to improve lead quality and advertising efficiency.",
    deliverables: [
      "Search intent keyword bidding",
      "Conversion tracking setup",
      "Ongoing bid & copy tuning",
    ],
    icon: "search",
    accentNote: "High-Intent PPC",
  },
  {
    id: "seo",
    title: "SEO – Search Engine Optimization",
    shortTitle: "SEO Services",
    formOption: "SEO",
    description:
      "Improve organic search visibility with technical SEO, keyword strategy, on-page optimization, and authority-building activities that drive sustainable traffic.",
    deliverables: [
      "Technical site audits",
      "On-page & schema optimization",
      "Content & authority roadmap",
    ],
    icon: "trending-up",
    accentNote: "Organic Growth",
  },
  {
    id: "google-business-profile",
    title: "Google Business Profile Optimization",
    shortTitle: "Google Business Profile",
    formOption: "Google Business Profile Optimization",
    description:
      "Improve local search visibility, strengthen your Google Maps presence, optimize your business profile, and generate more relevant local enquiries.",
    deliverables: [
      "Category & profile tuning",
      "Local citation consistency",
      "Review & post workflow",
    ],
    icon: "map-pin",
    accentNote: "Local SEO",
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing",
    shortTitle: "Social Media Marketing",
    formOption: "Social Media Marketing",
    description:
      "Build brand awareness, engage your target audience, and grow your online community across Instagram, Facebook, LinkedIn, and YouTube with consistent content strategies.",
    deliverables: [
      "Monthly content & posting calendars",
      "Reels, captions & audience engagement",
      "Page growth & insights reporting",
    ],
    icon: "share-2",
    accentNote: "Social Growth",
  },
  {
    id: "website-creation",
    title: "Website Creation",
    shortTitle: "Website Development",
    formOption: "Website Creation",
    description:
      "Build modern, responsive, fast-loading business websites that communicate credibility, deliver excellent user experiences, and convert visitors into customers.",
    deliverables: [
      "Mobile-first UI architecture",
      "SEO-ready semantic markup",
      "Speed & Core Web Vitals focus",
    ],
    icon: "monitor",
    accentNote: "Web Engineering",
  },
  {
    id: "landing-page-creation",
    title: "Landing Page Creation",
    shortTitle: "Landing Page Design",
    formOption: "Landing Page Creation",
    description:
      "Turn advertising traffic into qualified enquiries with strategically designed landing pages, persuasive messaging, and conversion-focused layouts.",
    deliverables: [
      "Message-match ad alignment",
      "Distraction-free lead forms",
      "Clear conversion hierarchy",
    ],
    icon: "layout",
    accentNote: "CRO Design",
  },
  {
    id: "video-editing",
    title: "Video Editing",
    shortTitle: "Video Editing",
    formOption: "Video Editing",
    description:
      "Create engaging Instagram Reels, YouTube Shorts, promotional videos, and advertising creatives that capture attention and encourage action.",
    deliverables: [
      "Short-form Reels & Shorts",
      "Performance ad hook pacing",
      "Clean captions & motion cues",
    ],
    icon: "video",
    accentNote: "Creative Video",
  },
  {
    id: "image-graphic-creation",
    title: "Image & Graphic Creation",
    shortTitle: "Graphic Design",
    formOption: "Image & Graphic Creation",
    description:
      "Strengthen your brand identity with professional ad banners, social media graphics, promotional creatives, thumbnails, and marketing designs.",
    deliverables: [
      "Ad banner & carousel suites",
      "Brand-aligned visual kits",
      "YouTube & social thumbnails",
    ],
    icon: "palette",
    accentNote: "Visual Identity",
  },
];

export const FORM_SERVICE_OPTIONS = [
  "Meta Ads",
  "Google Ads",
  "SEO",
  "Google Business Profile Optimization",
  "Social Media Marketing",
  "Website Creation",
  "Landing Page Creation",
  "Video Editing",
  "Image & Graphic Creation",
  "Complete Digital Marketing",
  "Other",
] as const;

export const BUDGET_OPTIONS = [
  "Below ₹10,000",
  "₹10,000–₹25,000",
  "₹25,000–₹50,000",
  "₹50,000–₹1,00,000",
  "Above ₹1,00,000",
  "Not Decided",
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    number: "01",
    title: "Performance-First Approach",
    description:
      "Every campaign starts with clear business objectives, audience research, and measurable KPIs.",
    icon: "target" as const,
  },
  {
    number: "02",
    title: "Transparent Reporting",
    description:
      "Understand your campaign performance through structured reporting, meaningful insights, and clear communication.",
    icon: "bar-chart" as const,
  },
  {
    number: "03",
    title: "In-House Creative & Marketing Expertise",
    description:
      "Bring advertising, design, content, and technology together for a consistent marketing experience.",
    icon: "layers" as const,
  },
  {
    number: "04",
    title: "Customized Growth Strategies",
    description:
      "No one-size-fits-all marketing. Every business receives a strategy aligned with its industry, audience, and objectives.",
    icon: "compass" as const,
  },
];

export interface CaseStudyItem {
  id: string;
  category: string;
  title: string;
  services: string[];
  showcase: string;
  focusAreas: string[];
  metricPlaceholderLabel: string;
  screenshotPlaceholderLabel: string;
  theme: "local" | "ecommerce" | "education";
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "local-service-business",
    category: "Local Service Business",
    title: "Local Visibility & Lead Generation",
    services: ["Google Ads", "Google Business Profile", "Local SEO"],
    showcase: "Local lead generation campaign strategy.",
    focusAreas: [
      "Service-area search campaign architecture with call & enquiry extensions",
      "Complete Google Business Profile optimization for Maps discoverability",
      "Location-intent landing pages built for phone calls and WhatsApp leads",
    ],
    metricPlaceholderLabel: "Verified metrics slot — add actual client enquiries & CPL",
    screenshotPlaceholderLabel: "Campaign visual / Maps snapshot slot",
    theme: "local",
  },
  {
    id: "ecommerce-business",
    category: "E-Commerce Business",
    title: "Performance Marketing & Online Sales",
    services: ["Meta Ads", "Creative Development", "Campaign Optimization"],
    showcase: "E-commerce advertising strategy.",
    focusAreas: [
      "Full-funnel Facebook & Instagram creative testing across prospecting & retargeting",
      "High-clarity product creatives and short-form video hooks for mobile feeds",
      "Structured event tracking and continuous audience/budget optimization",
    ],
    metricPlaceholderLabel: "Verified metrics slot — add actual ROAS & order data",
    screenshotPlaceholderLabel: "Ad creative & store funnel slot",
    theme: "ecommerce",
  },
  {
    id: "education-coaching-brand",
    category: "Education & Coaching Brand",
    title: "Organic Growth & Lead Acquisition",
    services: ["SEO", "Landing Pages", "Google Ads"],
    showcase: "Organic visibility and student enquiry strategy.",
    focusAreas: [
      "Course-specific keyword mapping and technical SEO architecture",
      "Dedicated enquiry landing pages designed for student & parent trust",
      "High-intent Search campaigns aligned to batch intake calendars",
    ],
    metricPlaceholderLabel: "Verified metrics slot — add actual organic traffic & enquiries",
    screenshotPlaceholderLabel: "SERP & landing page preview slot",
    theme: "education",
  },
];

export const PROCESS_STEPS = [
  {
    step: "STEP 01",
    number: "01",
    title: "Audit & Discovery",
    description:
      "Understand the business, competitors, target audience, existing digital presence, and growth opportunities.",
  },
  {
    step: "STEP 02",
    number: "02",
    title: "Strategy & Creative Setup",
    description:
      "Develop the marketing roadmap, campaign structure, content direction, and creative assets.",
  },
  {
    step: "STEP 03",
    number: "03",
    title: "Campaign Launch & Optimization",
    description:
      "Launch campaigns, monitor performance, analyze results, and continuously optimize.",
  },
  {
    step: "STEP 04",
    number: "04",
    title: "Scale & Reporting",
    description:
      "Identify growth opportunities, improve campaign efficiency, and provide structured performance reports.",
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  designation: string;
  company: string;
  timeLabel: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  rating: number;
  isPlaceholder: boolean;
}

export const REVIEWS_SUMMARY = {
  /** Replace with verified Google rating (e.g. "Rated 4.8 on Google") and set isVerified: true */
  isVerified: false,
  headline: "Client Review Showcase",
  sublabel: "Replace with verified Google rating",
  verifiedHeadline: "Rated 4.8 on Google",
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "review-1",
    quote:
      "Editable placeholder review: DET Technology structured our digital campaigns clearly and kept communication transparent across strategy, setup, and optimization reviews.",
    name: "[Client Name 1]",
    designation: "Founder",
    company: "Local Service Business",
    timeLabel: "Editable slot • Meta Ads",
    initials: "C1",
    avatarBg: "bg-[#EFF6FF]",
    avatarText: "text-[#2563EB]",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "review-2",
    quote:
      "Editable placeholder review: Having Google Ads, landing pages, and creative production handled under one roof kept our lead generation workflow fast and consistent.",
    name: "[Client Name 2]",
    designation: "Marketing Lead",
    company: "E-Commerce Brand",
    timeLabel: "Editable slot • Google Ads",
    initials: "C2",
    avatarBg: "bg-[#ECFDF5]",
    avatarText: "text-[#059669]",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "review-3",
    quote:
      "Editable placeholder review: Their technical SEO audit highlighted practical gaps in our website architecture, keyword targeting, and enquiry flow before scaling spend.",
    name: "[Client Name 3]",
    designation: "Director",
    company: "Education Institute",
    timeLabel: "Editable slot • SEO",
    initials: "C3",
    avatarBg: "bg-[#F3E8FF]",
    avatarText: "text-[#7C3AED]",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "review-4",
    quote:
      "Editable placeholder review: Optimizing our Google Business Profile made our listing clearer, more complete, and far easier for nearby customers to discover and call.",
    name: "[Client Name 4]",
    designation: "Owner",
    company: "Healthcare Clinic",
    timeLabel: "Editable slot • GBP Local SEO",
    initials: "C4",
    avatarBg: "bg-[#FFF7ED]",
    avatarText: "text-[#EA580C]",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "review-5",
    quote:
      "Editable placeholder review: Consistent monthly social media calendars, sharp captions, and Reels kept our brand active and responsive across Instagram and Facebook.",
    name: "[Client Name 5]",
    designation: "Brand Manager",
    company: "Retail Business",
    timeLabel: "Editable slot • Social Media",
    initials: "C5",
    avatarBg: "bg-[#FDF2F8]",
    avatarText: "text-[#DB2777]",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "review-6",
    quote:
      "Editable placeholder review: DET Technology built a fast, mobile-friendly business website with clear messaging and simple enquiry options that reflect our brand well.",
    name: "[Client Name 6]",
    designation: "Managing Partner",
    company: "B2B Services Firm",
    timeLabel: "Editable slot • Website",
    initials: "C6",
    avatarBg: "bg-[#E0F2FE]",
    avatarText: "text-[#0284C7]",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "review-7",
    quote:
      "Editable placeholder review: Dedicated ad landing pages matched our search keywords cleanly and made it effortless for visitors to request a callback on mobile.",
    name: "[Client Name 7]",
    designation: "Co-Founder",
    company: "SaaS Startup",
    timeLabel: "Editable slot • Landing Page",
    initials: "C7",
    avatarBg: "bg-[#EEF2FF]",
    avatarText: "text-[#4F46E5]",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "review-8",
    quote:
      "Editable placeholder review: Short-form video editing for our Instagram Reels and YouTube Shorts gave our promotional campaigns strong hooks and clean pacing.",
    name: "[Client Name 8]",
    designation: "Creator",
    company: "Coaching Brand",
    timeLabel: "Editable slot • Video Editing",
    initials: "C8",
    avatarBg: "bg-[#FEF2F2]",
    avatarText: "text-[#DC2626]",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "review-9",
    quote:
      "Editable placeholder review: Every banner, carousel, and thumbnail arrived aligned to our brand colors and typography, ready to publish across ad and social channels.",
    name: "[Client Name 9]",
    designation: "Head of Growth",
    company: "D2C Consumer Brand",
    timeLabel: "Editable slot • Graphic Design",
    initials: "C9",
    avatarBg: "bg-[#F0FDFA]",
    avatarText: "text-[#0D9488]",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "review-10",
    quote:
      "Editable placeholder review: Structured performance updates and honest recommendations made working with DET Technology smooth from discovery to ongoing optimization.",
    name: "[Client Name 10]",
    designation: "Operations Director",
    company: "Service Provider",
    timeLabel: "Editable slot • Full-Stack",
    initials: "C10",
    avatarBg: "bg-[#FEFCE8]",
    avatarText: "text-[#CA8A04]",
    rating: 5,
    isPlaceholder: true,
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What digital marketing services does DET Technology offer?",
    answer:
      "DET Technology provides full-stack digital marketing and technology services under one roof: Meta Ads (Facebook and Instagram), Google Ads (Search, Display, YouTube, and Performance Max), Search Engine Optimization (SEO), Google Business Profile optimization, social media marketing, business website creation, conversion-focused landing page design, video editing for Reels and ads, and image and graphic design.",
  },
  {
    question: "How can digital marketing help my business grow?",
    answer:
      "Digital marketing helps your business reach potential customers precisely when they search for your services or browse relevant platforms. By combining targeted paid advertising, organic search visibility, strong landing pages, and clear tracking, you can generate more qualified enquiries, phone calls, WhatsApp messages, and online sales instead of relying solely on word of mouth.",
  },
  {
    question: "Do you provide Google Ads and Meta Ads management?",
    answer:
      "Yes. We plan, build, launch, and continuously optimize both Google Ads and Meta Ads campaigns. This includes audience and keyword research, campaign architecture, ad copy and creative direction, conversion tracking setup, and ongoing optimization to improve lead quality and advertising efficiency.",
  },
  {
    question: "Can you help my business rank on Google?",
    answer:
      "Yes. We improve both organic Google rankings through technical SEO, keyword strategy, on-page optimization, and authority building, and local Google Maps visibility through Google Business Profile optimization and local SEO. Rankings depend on competition, industry, and website health, so we focus on sustainable, search-guideline-compliant practices rather than unrealistic guarantees.",
  },
  {
    question: "Do you provide website and landing page development?",
    answer:
      "Yes. We design and develop fast, mobile-responsive, SEO-ready business websites as well as dedicated campaign landing pages built specifically to convert ad traffic from Google Ads and Meta Ads into qualified enquiries, phone calls, and consultation bookings.",
  },
  {
    question: "How much does digital marketing cost?",
    answer:
      "Pricing depends on the services you need, your business goals, target geography, competition level, and advertising budget. Our consultation form supports budgets ranging from below ₹10,000 per month to above ₹1,00,000 per month. After a short discovery call, we share a transparent proposal tailored to your goals—ad spend is always kept clearly separated from management fees.",
  },
  {
    question: "How soon can I expect results from digital marketing?",
    answer:
      "Timelines vary by channel. Paid campaigns such as Google Ads and Meta Ads can start generating traffic and enquiries shortly after launch, with optimization improving efficiency over the following weeks. Organic channels like SEO and local search typically build momentum steadily over several months as technical fixes, content, and authority compound.",
  },
  {
    question: "Do you provide customized marketing packages?",
    answer:
      "Yes. Every startup, local business, e-commerce brand, and institution has different priorities. Rather than forcing fixed one-size-fits-all plans, we recommend a customized mix of channels—whether you need a single service like landing pages or Google Ads, or a complete performance marketing setup.",
  },
  {
    question: "Do you work with businesses across India?",
    answer:
      "Yes. DET Technology works with startups, small and growing businesses, established companies, e-commerce brands, educational institutes, and local service providers across India. Our discovery calls, campaign collaboration, and reporting workflows run smoothly online regardless of your city.",
  },
  {
    question: "How can I get a free digital marketing consultation?",
    answer:
      "Fill out the consultation form in the contact section with your basic business details and goals, call us directly, or message us on WhatsApp. There is no obligation—our team will review your requirements and connect with you to discuss practical growth opportunities.",
  },
];

export const TRUST_STRIP_ITEMS = [
  { label: "Meta Ads", icon: "facebook" as const },
  { label: "Google Ads", icon: "search" as const },
  { label: "SEO", icon: "trending-up" as const },
  { label: "Google Business Profile", icon: "map-pin" as const },
  { label: "Website Development", icon: "monitor" as const },
  { label: "Creative Solutions", icon: "palette" as const },
];
