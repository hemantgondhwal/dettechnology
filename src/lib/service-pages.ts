export interface ServiceChallenge {
  title: string;
  description: string;
}

export interface ServiceComparisonSide {
  title: string;
  subtitle: string;
  points: string[];
  bestFor: string;
  highlighted?: boolean;
}

export interface ServiceFormatCard {
  title: string;
  tag: string;
  description: string;
}

export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  formOption: string;
  shortTitle: string;
  accentNote: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroEyebrow: string;
  heroHeading: string;
  heroHighlight: string;
  heroDescription: string;
  heroHighlights: string[];
  challengesHeading: string;
  challengesSubheading: string;
  challenges: ServiceChallenge[];
  comparisonHeading: string;
  comparisonSubheading: string;
  comparisonLeft: ServiceComparisonSide;
  comparisonRight: ServiceComparisonSide;
  explainerHeading: string;
  explainerParagraphs: string[];
  explainerKeyFacts: { label: string; detail: string }[];
  formatsHeading: string;
  formatsSubheading: string;
  formats: ServiceFormatCard[];
  benefitsHeading: string;
  benefitsSubheading: string;
  benefits: ServiceBenefit[];
  deliverablesHeading: string;
  deliverablesSubheading: string;
  deliverables: string[];
  processSteps: ServiceProcessStep[];
  faqs: ServiceFaqItem[];
  relatedSlugs: string[];
  ctaHeading: string;
  ctaSubheading: string;
}

export const SERVICE_PAGES_PART1: ServicePageData[] = [
  /* ------------------------------------------------------------------ */
  /* 1. META ADS – FACEBOOK & INSTAGRAM                                  */
  /* ------------------------------------------------------------------ */
  {
    slug: "meta-ads",
    formOption: "Meta Ads",
    shortTitle: "Meta Ads",
    accentNote: "Paid Social",
    metaTitle: "Meta Ads Agency in India | Facebook & Instagram Ads",
    metaDescription:
      "Generate qualified leads, WhatsApp enquiries, and online sales with strategically managed Facebook and Instagram Meta Ads campaigns by DET Technology.",
    keywords: [
      "Meta Ads Agency India",
      "Facebook Ads Management",
      "Instagram Ads Agency",
      "Meta Lead Generation Ads",
      "Click to WhatsApp Ads",
      "Performance Marketing Meta",
    ],
    heroEyebrow: "Paid Social Performance Marketing",
    heroHeading: "Facebook & Instagram Campaigns Built for",
    heroHighlight: "Qualified Leads & Sales",
    heroDescription:
      "Reach high-potential audiences across Facebook, Instagram, Messenger, and WhatsApp with structured full-funnel Meta Ads campaigns, scroll-stopping creatives, accurate Pixel & Conversions API tracking, and continuous optimization.",
    heroHighlights: [
      "Full-funnel prospecting & retargeting structure",
      "Meta Pixel & Conversions API tracking alignment",
      "Creative testing across Reels, Feed & Stories",
    ],
    challengesHeading: "Why Most Facebook & Instagram Ad Accounts Waste Budget",
    challengesSubheading:
      "Boosting posts without proper campaign objectives, tracking, or creative testing leads to expensive clicks and low-intent enquiries.",
    challenges: [
      {
        title: "Boosting Posts Instead of Using Ads Manager",
        description:
          "Boosted posts lack full objective control, structured A/B testing, placement exclusions, and funnel sequencing available inside Meta Ads Manager.",
      },
      {
        title: "Missing or Broken Conversion Tracking",
        description:
          "Without properly configured Meta Pixel events and Conversions API (CAPI), Meta's algorithm cannot optimize accurately for real leads or purchases.",
      },
      {
        title: "Creative Fatigue & Generic Offers",
        description:
          "Running the same visual repeatedly drives up frequency and cost per result while lowering click-through rates across mobile feeds.",
      },
      {
        title: "Unqualified Leads & Slow Follow-Up",
        description:
          "Lead forms without intent-qualifying questions attract accidental submissions, reducing sales team efficiency.",
      },
    ],
    comparisonHeading: "Meta Ads vs. Organic Social Media",
    comparisonSubheading:
      "Paid social accelerates reach and lead generation immediately, while organic content builds long-term brand trust and community.",
    comparisonLeft: {
      title: "Organic Social Media",
      subtitle: "Community, consistency & long-term brand credibility",
      points: [
        "Builds trust among followers and existing prospects",
        "Lower direct media cost, relies on content consistency",
        "Algorithmic reach grows gradually over time",
        "Best for social proof, updates & brand storytelling",
      ],
      bestFor: "Brand authority, audience retention & community engagement",
    },
    comparisonRight: {
      title: "Meta Ads (Paid Social)",
      subtitle: "Targeted reach, fast testing & measurable enquiries",
      points: [
        "Reaches new buyers by location, age, interests & behaviors",
        "Drives direct leads, WhatsApp chats, calls & e-commerce orders",
        "Supports retargeting website visitors and video viewers",
        "Allows rapid creative, copy & audience split testing",
      ],
      bestFor: "Lead generation, product launches, promotions & scaling sales",
      highlighted: true,
    },
    explainerHeading: "What Are Meta Ads & How Does the Auction Work?",
    explainerParagraphs: [
      "Meta Ads is Meta's unified advertising platform spanning Facebook, Instagram, Messenger, and the Audience Network. Advertisers choose a specific business objective—such as Leads, Sales, Traffic, Engagement, or Awareness—and Meta's auction delivers ads to people most likely to complete that action.",
      "Meta ranks competing ads using Total Value, which combines advertiser bid, estimated action rate (how likely a viewer is to convert), and ad quality. That means relevant offers, fast landing pages, and compelling creatives directly help lower costs and improve delivery efficiency.",
    ],
    explainerKeyFacts: [
      {
        label: "Full-Funnel Structure",
        detail:
          "Separate Cold Prospecting, Warm Engagement, and Hot Retargeting stages so ad spend matches buyer intent.",
      },
      {
        label: "Signal Quality",
        detail:
          "Browser Pixel paired with server-side Conversions API improves event match quality and attribution reliability.",
      },
      {
        label: "Creative-First Targeting",
        detail:
          "In modern Meta delivery, ad hooks, visuals, and messaging do much of the audience qualification automatically.",
      },
    ],
    formatsHeading: "Core Meta Ads Campaign Formats We Manage",
    formatsSubheading:
      "Every ad format is selected based on your business model, sales cycle, and preferred enquiry channel.",
    formats: [
      {
        title: "Instant Lead Form Ads",
        tag: "Leads",
        description:
          "Capture enquiries directly inside Facebook and Instagram with pre-filled contact fields and custom qualifying questions to improve lead quality.",
      },
      {
        title: "Click-to-WhatsApp Ads",
        tag: "WhatsApp",
        description:
          "Start direct conversations on WhatsApp Business—ideal for local services, clinics, coaching brands, and high-touch sales in India.",
      },
      {
        title: "Website Conversion & Sales Ads",
        tag: "E-Commerce",
        description:
          "Optimize directly for purchases, add-to-cart, or thank-you page lead events tracked via Meta Pixel and Conversions API.",
      },
      {
        title: "Instagram Reels & Stories Ads",
        tag: "Short Video",
        description:
          "Full-screen vertical 9:16 video creatives designed to capture attention in the first 3 seconds with clean captions and clear CTAs.",
      },
      {
        title: "Carousel & Catalog Ads",
        tag: "Showcase",
        description:
          "Display multiple products, features, or service benefits in a swipeable card format—including dynamic product retargeting.",
      },
      {
        title: "Retargeting Campaigns",
        tag: "Recovery",
        description:
          "Re-engage website visitors, cart abandoners, Instagram engagers, and past video viewers with tailored reminders and proof.",
      },
    ],
    benefitsHeading: "Key Advantages of Managed Meta Ads",
    benefitsSubheading:
      "Disciplined account structure turns Facebook and Instagram into a predictable discovery and lead-generation channel.",
    benefits: [
      {
        title: "Precise Audience & Location Controls",
        description:
          "Target specific Indian cities, pin-radius service areas, languages, demographics, and Custom / Lookalike Audiences.",
      },
      {
        title: "Fast Offer & Creative Testing",
        description:
          "Validate messaging, pricing hooks, and visual formats within days rather than waiting months for organic feedback.",
      },
      {
        title: "Flexible Budget Pacing",
        description:
          "Start with controlled daily testing budgets and reallocate spend toward ad sets producing qualified enquiries or sales.",
      },
      {
        title: "Direct Multi-Channel Enquiries",
        description:
          "Drive prospects to dedicated landing pages, Instant Forms, phone calls, or instant WhatsApp chats.",
      },
      {
        title: "Clear Metric Visibility",
        description:
          "Track CTR, CPC, CPM, Cost Per Lead (CPL), frequency, and downstream lead quality in transparent performance summaries.",
      },
      {
        title: "Seamless Creative Integration",
        description:
          "DET Technology pairs media buying with in-house graphic design and Reels editing so campaigns never stall on creatives.",
      },
    ],
    deliverablesHeading: "What's Included in Our Meta Ads Management",
    deliverablesSubheading:
      "End-to-end campaign execution designed for clarity, accountability, and continuous improvement.",
    deliverables: [
      "Audience, competitor & offer research aligned to your market",
      "Meta Business Suite, Ads Manager & campaign structure setup",
      "Meta Pixel event configuration & Conversions API readiness review",
      "Custom / Lookalike audience creation & exclusion lists",
      "Ad copywriting, primary text & headline variations",
      "Creative direction for static banners, carousels & vertical Reels",
      "Instant Form qualification setup or Click-to-WhatsApp routing",
      "Ongoing budget pacing, bid checks & creative fatigue refreshes",
      "Placement, demographic & age/city performance breakdowns",
      "Structured periodic reporting focused on leads & efficiency",
    ],
    processSteps: [
      {
        number: "01",
        title: "Account Audit & Funnel Mapping",
        description:
          "Review your offer, target geography, historical ad account data (if any), tracking setup, and enquiry flow.",
      },
      {
        number: "02",
        title: "Creative & Campaign Setup",
        description:
          "Build structured prospecting and retargeting campaigns, craft scroll-stopping creatives, and verify conversion events.",
      },
      {
        number: "03",
        title: "Launch & Structured Testing",
        description:
          "Go live with disciplined daily budgets, test hooks and formats, pause underperforming ads, and protect lead quality.",
      },
      {
        number: "04",
        title: "Optimize, Refresh & Report",
        description:
          "Refresh winning creative angles, scale efficient ad sets gradually, and share clear metric-backed updates.",
      },
    ],
    faqs: [
      {
        question: "Are Facebook and Instagram ads managed from one place?",
        answer:
          "Yes. Both Facebook and Instagram campaigns are created, managed, tracked, and optimized together inside Meta Ads Manager, giving unified budget allocation and reporting.",
      },
      {
        question: "Can Meta Ads send leads directly to WhatsApp?",
        answer:
          "Yes. Click-to-WhatsApp campaigns open a chat straight inside your WhatsApp Business app, which is often highly effective for local services, clinics, coaching institutes, and consultation-driven businesses.",
      },
      {
        question: "Is my ad spend separate from management fees?",
        answer:
          "Yes. You pay Meta directly from your own ad account and payment method for media spend, while management fees cover strategy, setup, optimization, and reporting.",
      },
      {
        question: "Do I need a website to run Meta Ads?",
        answer:
          "Not strictly—Instant Lead Forms and Click-to-WhatsApp campaigns work without a website. However, combining Meta Ads with a dedicated conversion-focused landing page typically helps improve trust and lead quality.",
      },
      {
        question: "How long does it take for Meta Ads to stabilize?",
        answer:
          "Initial impressions and enquiries can begin shortly after approval. Meta's delivery algorithm typically needs consistent conversion volume over the initial learning period and several weeks of creative iteration to stabilize efficiency.",
      },
    ],
    relatedSlugs: ["google-ads", "social-media-marketing", "landing-page-creation", "video-editing"],
    ctaHeading: "Ready to Launch High-Performing Meta Ads?",
    ctaSubheading:
      "Book a free consultation to review your audience, creative angles, and campaign roadmap for Facebook & Instagram.",
  },

  /* ------------------------------------------------------------------ */
  /* 2. GOOGLE ADS – PPC & SEARCH MARKETING                              */
  /* ------------------------------------------------------------------ */
  {
    slug: "google-ads",
    formOption: "Google Ads",
    shortTitle: "Google Ads",
    accentNote: "High-Intent PPC",
    metaTitle: "Google Ads & PPC Management Agency in India",
    metaDescription:
      "Capture high-intent buyers on Google Search, Display, YouTube, Shopping, and Performance Max with structured PPC management by DET Technology.",
    keywords: [
      "Google Ads Agency India",
      "PPC Management Company",
      "Google Search Ads",
      "Performance Max Campaigns",
      "YouTube Ads Management",
      "Google Shopping Ads",
    ],
    heroEyebrow: "Pay-Per-Click & Search Marketing",
    heroHeading: "Capture High-Intent Buyers With",
    heroHighlight: "Google Ads & PPC",
    heroDescription:
      "Appear directly in front of customers actively searching for your products or services on Google Search, Maps, Display, Shopping, and YouTube—backed by tight keyword intent control, negative keyword hygiene, and accurate conversion tracking.",
    heroHighlights: [
      "High-intent keyword & negative keyword strategy",
      "Accurate call, form & WhatsApp conversion tracking",
      "Search, Performance Max, Shopping & YouTube ads",
    ],
    challengesHeading: "Common Challenges That Drain Google Ads Budgets",
    challengesSubheading:
      "Without disciplined keyword filtering, Quality Score focus, and conversion tracking, PPC budgets disappear on irrelevant clicks.",
    challenges: [
      {
        title: "Paying for Irrelevant Search Terms",
        description:
          "Unmonitored Broad Match keywords and missing negative keyword lists trigger ads for job seekers, freebies, and unrelated queries.",
      },
      {
        title: "Sending Paid Clicks to Generic Homepages",
        description:
          "High-intent ad clicks drop off when routed to slow or cluttered homepages instead of message-matched landing pages.",
      },
      {
        title: "Missing Call & Form Conversion Tracking",
        description:
          "Without Google Tag / Enhanced Conversions configured properly, Smart Bidding cannot distinguish valuable leads from bounces.",
      },
      {
        title: "Weak Ad Relevance & Quality Score",
        description:
          "Generic ad copy lowers expected click-through rate and Quality Score, forcing higher costs per click for the same ad position.",
      },
    ],
    comparisonHeading: "Google Ads (PPC) vs. SEO: Which Strategy Fits?",
    comparisonSubheading:
      "Top-performing brands often pair immediate Google Ads demand capture with compounding organic SEO authority.",
    comparisonLeft: {
      title: "Search Engine Optimization (SEO)",
      subtitle: "Sustainable organic visibility built over time",
      points: [
        "Earns non-paid organic clicks across informational & commercial terms",
        "Takes consistent technical, content & authority work over months",
        "Compounds long-term brand credibility and lowers average cost/visit",
        "Best for durable search presence and broad topic coverage",
      ],
      bestFor: "Long-term organic growth and compounding search traffic",
    },
    comparisonRight: {
      title: "Google Ads (PPC)",
      subtitle: "Immediate visibility for high-intent searches",
      points: [
        "Places your offer at the top of search results right after launch",
        "Full control over location, schedule, keywords & daily budget",
        "Fast testing of landing pages, pricing hooks & new markets",
        "Ideal for capturing urgent buyers, calls & consultation requests",
      ],
      bestFor: "Immediate lead generation, seasonal offers & competitive keywords",
      highlighted: true,
    },
    explainerHeading: "What Is PPC & How Does Google Ads Work?",
    explainerParagraphs: [
      "Pay-Per-Click (PPC) is an auction-based advertising model where you pay only when a potential customer clicks your ad. Inside Google Ads, campaigns target exact search intent—meaning you reach people at the moment they are searching for a solution, comparing providers, or ready to buy.",
      "Google determines ad position and actual cost per click using Ad Rank, which weighs your bid alongside Quality Score (expected click-through rate, ad relevance, and landing page experience), ad assets/extensions, and search context. Improving ad and landing page relevance helps reduce wasted spend.",
    ],
    explainerKeyFacts: [
      {
        label: "Pay Only for Clicks",
        detail:
          "Impressions on Search are free—your budget goes strictly toward people who click through to engage or call.",
      },
      {
        label: "Search Term Hygiene",
        detail:
          "Regular Search Terms reviews and negative keywords block irrelevant queries and sharpen lead quality.",
      },
      {
        label: "Assets / Extensions",
        detail:
          "Call, Sitelink, Callout, Structured Snippet, and Location assets expand visibility and boost click-through rates.",
      },
    ],
    formatsHeading: "Google Ads Campaign Types We Manage",
    formatsSubheading:
      "Current Google Ads campaign formats mapped accurately to your business goals and buyer journey.",
    formats: [
      {
        title: "Google Search Ads",
        tag: "High Intent",
        description:
          "Responsive Search Ads triggered by active search queries, capturing prospects comparing providers or ready to book now.",
      },
      {
        title: "Performance Max Campaigns",
        tag: "Cross-Channel",
        description:
          "Goal-based campaigns serving across Search, Display, YouTube, Discover, Gmail, and Maps from unified asset groups and audience signals.",
      },
      {
        title: "Google Display Network Ads",
        tag: "Awareness",
        description:
          "Visual banner ads reaching relevant audiences across partner websites, news portals, and mobile apps—ideal for brand recall and remarketing.",
      },
      {
        title: "Google Shopping Ads",
        tag: "E-Commerce",
        description:
          "Product listing ads pulling price, image, and availability directly from Google Merchant Center feeds for retail and D2C stores.",
      },
      {
        title: "YouTube Video Ads",
        tag: "Video",
        description:
          "Skippable in-stream, in-feed, and Shorts video ads reaching audiences based on interests, search intent, and viewing behavior.",
      },
      {
        title: "Demand Gen Campaigns",
        tag: "Discovery",
        description:
          "Visually rich image and video ads reaching prospects across YouTube (including Shorts), Discover, and Gmail promotions feeds.",
      },
      {
        title: "Remarketing Campaigns",
        tag: "Re-Engage",
        description:
          "Stay visible to prior website visitors who didn't convert on their first visit, guiding them back to complete an enquiry or purchase.",
      },
      {
        title: "Local & Map Search Ads",
        tag: "Local Calls",
        description:
          "Location-linked ads connected with your Google Business Profile to capture nearby store visits, directions, and phone calls.",
      },
    ],
    benefitsHeading: "Top Benefits of Google Ads Advertising",
    benefitsSubheading:
      "Precision targeting, transparent measurement, and rapid market feedback make PPC a cornerstone growth channel.",
    benefits: [
      {
        title: "Immediate Search Visibility",
        description:
          "Reach page-one commercial search terms without waiting months for organic SEO rankings to mature.",
      },
      {
        title: "Granular Geo & Schedule Targeting",
        description:
          "Show ads only in cities or pin-radius zones you serve and strictly during hours your team can answer enquiries.",
      },
      {
        title: "Controlled Entry Budget",
        description:
          "Set firm daily and monthly spend caps aligned with your business capacity—adjust or pause anytime.",
      },
      {
        title: "Measurable ROI & Attribution",
        description:
          "Track every search query, keyword, ad variation, phone call click, and form submission directly in Google Ads & GA4.",
      },
      {
        title: "A/B Split Testing Speed",
        description:
          "Test headlines, offers, and landing page layouts quickly to see which messaging produces stronger enquiry rates.",
      },
      {
        title: "Compounds With SEO",
        description:
          "Converting search terms discovered in Google Ads directly inform high-value pages for your organic SEO strategy.",
      },
    ],
    deliverablesHeading: "PPC Management Deliverables",
    deliverablesSubheading:
      "Structured Google Ads execution focused on lead quality, ad relevance, and efficient spend.",
    deliverables: [
      "In-depth keyword intent research, match-type planning & volume mapping",
      "Negative keyword lists built proactively and refined from Search Terms",
      "Campaign & ad group architecture organized by service/product intent",
      "Responsive Search Ad copywriting (headlines, descriptions & pin logic)",
      "Ad asset setup: Call, Sitelink, Callout, Structured Snippet & Location",
      "Google Tag, GA4 & conversion event setup (forms, calls & WhatsApp clicks)",
      "Landing page alignment & mobile speed recommendations",
      "Bid strategy, device, location & ad-schedule optimization",
      "Competitor Auction Insights monitoring & ad testing",
      "Clear periodic reporting covering spend, clicks, conversions & CPL",
    ],
    processSteps: [
      {
        number: "01",
        title: "Keyword & Account Audit",
        description:
          "Analyze search demand, competitor ads, target cities, landing pages, and conversion tracking gaps.",
      },
      {
        number: "02",
        title: "Campaign & Tracking Build",
        description:
          "Structure tightly themed ad groups, negative keyword guardrails, ad assets, and verified conversion actions.",
      },
      {
        number: "03",
        title: "Launch & Query Refinement",
        description:
          "Monitor Search Terms closely, exclude wasted queries, test headlines, and optimize bid allocation.",
      },
      {
        number: "04",
        title: "Scale Efficient Campaigns",
        description:
          "Double down on converting keywords, expand profitable geographies, and report performance transparently.",
      },
    ],
    faqs: [
      {
        question: "How quickly can Google Ads start generating enquiries?",
        answer:
          "Search campaigns can begin receiving impressions and clicks shortly after ad approval and billing activation. Lead efficiency improves steadily over the following weeks as Search Terms are pruned and bidding optimizes toward real conversions.",
      },
      {
        question: "What is the difference between SEO and Google Ads?",
        answer:
          "Google Ads delivers paid visibility immediately at the top of search results for as long as your campaign runs. SEO builds unpaid organic rankings that take longer to establish but compound over time.",
      },
      {
        question: "Do I pay Google directly for ad spend?",
        answer:
          "Yes. You retain full ownership of your Google Ads account and pay Google directly for clicks. DET Technology's management fee is separate and covers strategy, setup, optimization, and reporting.",
      },
      {
        question: "How do you prevent wasted clicks from irrelevant searches?",
        answer:
          "We use disciplined match-type selection, proactive negative keyword lists, geographic presence targeting (people in your area, not merely interested in it), and ongoing Search Terms report reviews.",
      },
      {
        question: "Can Google Ads work with a modest starting budget?",
        answer:
          "Yes—by narrowing focus to your highest-intent services, specific target locations, and peak business hours rather than spreading a small budget thinly across broad keywords.",
      },
    ],
    relatedSlugs: ["landing-page-creation", "seo", "meta-ads", "google-business-profile"],
    ctaHeading: "Turn Search Intent Into Qualified Enquiries",
    ctaSubheading:
      "Request a free Google Ads audit and discover how tighter targeting and tracking can reduce wasted spend.",
  },

  /* ------------------------------------------------------------------ */
  /* 3. SEO – SEARCH ENGINE OPTIMIZATION                                 */
  /* ------------------------------------------------------------------ */
  {
    slug: "seo",
    formOption: "SEO",
    shortTitle: "SEO Services",
    accentNote: "Organic Growth",
    metaTitle: "SEO Services in India | Technical, On-Page & Local SEO",
    metaDescription:
      "Build sustainable organic search visibility with technical SEO audits, keyword strategy, on-page optimization, structured data, and ethical authority building.",
    keywords: [
      "SEO Services India",
      "Technical SEO Agency",
      "On-Page SEO Optimization",
      "Organic Search Growth",
      "SEO Company for Businesses",
      "Core Web Vitals Optimization",
    ],
    heroEyebrow: "Search Engine Optimization",
    heroHeading: "Build Sustainable Rankings With",
    heroHighlight: "Technical & Strategic SEO",
    heroDescription:
      "Attract compounding organic traffic from Google Search with clean crawl architecture, intent-mapped keywords, high-value on-page optimization, structured schema markup, and guidelines-compliant authority building.",
    heroHighlights: [
      "Full technical & Core Web Vitals (LCP, INP, CLS) focus",
      "Search-intent keyword mapping & internal linking",
      "Transparent Google Search Console & GA4 reporting",
    ],
    challengesHeading: "Why Websites Struggle to Rank on Google",
    challengesSubheading:
      "Publishing content alone rarely drives organic enquiries if technical barriers, weak intent matching, or poor internal structure hold pages back.",
    challenges: [
      {
        title: "Crawl, Indexing & Technical Errors",
        description:
          "Broken redirects, duplicate canonical tags, blocked pages, or slow mobile load times prevent search engines from indexing your best pages properly.",
      },
      {
        title: "Targeting Wrong Search Intent",
        description:
          "Optimizing service pages for broad informational keywords brings readers instead of customers ready to book or enquire.",
      },
      {
        title: "Thin or Unstructured Page Content",
        description:
          "Pages missing clear H1–H3 hierarchy, internal links, FAQs, and descriptive metadata struggle to compete against thorough industry resources.",
      },
      {
        title: "Short-Cut Tactics That Risk Penalties",
        description:
          "Low-quality spam backlinks or keyword stuffing violate search engine spam policies and undermine long-term domain trust.",
      },
    ],
    comparisonHeading: "White-Hat Strategic SEO vs. Quick-Fix Shortcuts",
    comparisonSubheading:
      "Sustainable rankings come from building genuinely useful, technically healthy websites aligned with Google Search Essentials.",
    comparisonLeft: {
      title: "Risky Shortcut Tactics",
      subtitle: "Unreliable spikes followed by ranking drops",
      points: [
        "Automated spam backlinks or link farms",
        "Keyword-stuffed, repetitive low-value copy",
        "Ignores Core Web Vitals & mobile usability",
        "Makes unrealistic 'guaranteed #1' promises",
      ],
      bestFor: "Not recommended — risks algorithmic devaluation",
    },
    comparisonRight: {
      title: "Strategic White-Hat SEO",
      subtitle: "Durable rankings built on relevance & quality",
      points: [
        "Clean technical foundation, sitemaps & structured data",
        "Original, helpful content aligned with real buyer queries",
        "Strong internal linking and logical topic architecture",
        "Earned authority & consistent Google Search Console monitoring",
      ],
      bestFor: "Long-term organic traffic, trust & lower customer acquisition cost",
      highlighted: true,
    },
    explainerHeading: "What Is SEO & How Does Search Ranking Work?",
    explainerParagraphs: [
      "Search Engine Optimization (SEO) improves your website's visibility in unpaid (organic) search engine results. Google discovers pages through crawling, understands and stores them through indexing, and serves the most relevant, helpful, and reliable pages through ranking.",
      "Modern SEO combines four connected pillars: Technical SEO (crawlability, mobile speed, Core Web Vitals—LCP, INP, and CLS—HTTPS, and sitemaps), On-Page SEO (headings, titles, content depth, and internal links), Off-Page Authority (reputable mentions and backlinks), and Local SEO (for geographically targeted businesses).",
    ],
    explainerKeyFacts: [
      {
        label: "Core Web Vitals",
        detail:
          "Focuses on real-user performance metrics: Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS).",
      },
      {
        label: "Structured Schema",
        detail:
          "Clean JSON-LD markup (Organization, Service, BreadcrumbList, FAQPage) helps search engines parse page context clearly.",
      },
      {
        label: "Compounding Traffic",
        detail:
          "Unlike paid clicks that stop when budgets pause, well-built organic pages continue generating visits and enquiries month after month.",
      },
    ],
    formatsHeading: "Our Core SEO Pillars & Capabilities",
    formatsSubheading:
      "Every engagement covers the technical, content, and authority layers required for lasting organic visibility.",
    formats: [
      {
        title: "Technical SEO Audits",
        tag: "Foundation",
        description:
          "Resolve indexing errors, robots.txt/sitemap issues, canonical conflicts, redirect chains, broken links, and mobile rendering problems.",
      },
      {
        title: "Keyword & Intent Research",
        tag: "Strategy",
        description:
          "Identify commercial, transactional, local, and informational keywords mapped cleanly to dedicated landing and blog pages.",
      },
      {
        title: "On-Page Optimization",
        tag: "Relevance",
        description:
          "Optimize title tags, meta descriptions, semantic H1–H3 hierarchy, image alt text, URL slugs, and internal linking paths.",
      },
      {
        title: "Content Planning & Optimization",
        tag: "Helpful Content",
        description:
          "Build structured service pages, comparison sections, and FAQ resources designed to answer real buyer questions thoroughly.",
      },
      {
        title: "Local SEO Integration",
        tag: "Local Reach",
        description:
          "Pair website location relevance and consistent NAP (Name, Address, Phone) details with Google Business Profile optimization.",
      },
      {
        title: "Authority & Off-Page SEO",
        tag: "Trust",
        description:
          "Strengthen brand credibility through relevant citations, digital PR opportunities, and quality-focused link building.",
      },
    ],
    benefitsHeading: "Why Invest in Search Engine Optimization?",
    benefitsSubheading:
      "SEO turns your website into a durable digital asset that attracts high-trust organic discovery.",
    benefits: [
      {
        title: "Consistent Unpaid Traffic",
        description:
          "Capture buyers searching naturally without paying a fee for every individual click.",
      },
      {
        title: "Higher Brand Credibility",
        description:
          "Appearing prominently in organic search results reinforces trust with prospects researching your category.",
      },
      {
        title: "Better Website Experience",
        description:
          "Technical speed improvements, clearer headings, and stronger mobile UX lift conversion rates across every traffic channel.",
      },
      {
        title: "Long-Term Cost Efficiency",
        description:
          "As organic rankings compound over time, your blended cost per enquiry improves alongside paid campaigns.",
      },
      {
        title: "Clear Search Console Insights",
        description:
          "Monitor real impressions, clicks, average positions, and indexed page health directly inside Google Search Console.",
      },
      {
        title: "Stronger Local & Pan-India Reach",
        description:
          "Scale from neighborhood discovery to city-level and nationwide service-page rankings systematically.",
      },
    ],
    deliverablesHeading: "What Our SEO Work Includes",
    deliverablesSubheading:
      "Practical, transparent execution aligned with Google Search Essentials.",
    deliverables: [
      "Complete technical SEO crawl audit & prioritized fix list",
      "Keyword research & page-by-page search intent mapping",
      "Title tag, meta description & H1–H3 structure optimization",
      "XML sitemap, robots.txt & canonical URL verification",
      "Core Web Vitals (LCP, INP, CLS) & mobile usability guidance",
      "Internal linking blueprint across core services & resources",
      "JSON-LD schema implementation (Organization, Service, Breadcrumb, FAQ)",
      "Google Search Console & GA4 setup and tracking validation",
      "Citation hygiene & quality-led authority-building roadmap",
      "Periodic progress updates on impressions, clicks, rankings & next actions",
    ],
    processSteps: [
      {
        number: "01",
        title: "Technical & Competitor Audit",
        description:
          "Benchmark indexing health, page speed, existing keywords, content gaps, and competing search results.",
      },
      {
        number: "02",
        title: "Roadmap & On-Page Fixes",
        description:
          "Implement technical fixes, metadata improvements, schema markup, and intent-aligned service pages.",
      },
      {
        number: "03",
        title: "Content & Authority Growth",
        description:
          "Publish helpful topic resources, refine internal linking, and build trustworthy brand citations and links.",
      },
      {
        number: "04",
        title: "Measure & Iterate",
        description:
          "Review Search Console impressions, clicks, and enquiries to expand winning keyword clusters.",
      },
    ],
    faqs: [
      {
        question: "How long does SEO take to show results?",
        answer:
          "SEO is a compounding channel. Technical fixes and indexing improvements can reflect within weeks, while competitive keyword rankings and steady organic traffic growth typically build over several months depending on competition and site history.",
      },
      {
        question: "Can any agency guarantee #1 rankings on Google?",
        answer:
          "No. Google explicitly cautions against guarantees of #1 rankings because search algorithms weigh hundreds of dynamic factors and competitor activity. We focus on transparent, guideline-compliant practices that maximize your long-term ranking potential.",
      },
      {
        question: "What are Core Web Vitals?",
        answer:
          "Core Web Vitals are Google's real-user experience metrics covering loading speed (LCP — Largest Contentful Paint), responsiveness to interactions (INP — Interaction to Next Paint), and visual stability (CLS — Cumulative Layout Shift).",
      },
      {
        question: "Do I still need SEO if I run Google Ads?",
        answer:
          "Yes. Paid ads stop generating clicks the moment spend pauses, whereas strong SEO builds lasting organic visibility, improves landing page quality scores, and increases overall trust when buyers see you in both paid and organic results.",
      },
      {
        question: "Will I get access to Google Search Console and analytics?",
        answer:
          "Yes. You retain full ownership of your Google Search Console and Google Analytics 4 properties at all times.",
      },
    ],
    relatedSlugs: ["google-business-profile", "google-ads", "website-creation", "landing-page-creation"],
    ctaHeading: "Ready to Grow Your Organic Search Traffic?",
    ctaSubheading:
      "Request a free SEO audit to uncover technical gaps, ranking opportunities, and quick-win improvements.",
  },

  /* ------------------------------------------------------------------ */
  /* 4. GOOGLE BUSINESS PROFILE OPTIMIZATION                             */
  /* ------------------------------------------------------------------ */
  {
    slug: "google-business-profile",
    formOption: "Google Business Profile Optimization",
    shortTitle: "Google Business Profile",
    accentNote: "Local SEO",
    metaTitle: "Google Business Profile Optimization & Local SEO Services",
    metaDescription:
      "Strengthen your Google Maps presence, optimize categories, services, photos, and reviews, and generate more local phone calls and enquiries.",
    keywords: [
      "Google Business Profile Optimization",
      "Local SEO Services India",
      "Google Maps Marketing",
      "GBP Optimization Agency",
      "Local Pack Ranking",
      "Local Business Enquiries",
    ],
    heroEyebrow: "Local Search & Google Maps Optimization",
    heroHeading: "Get Discovered First Nearby With",
    heroHighlight: "Google Business Profile",
    heroDescription:
      "Turn local Google Maps and 'near me' searches into real phone calls, direction requests, website visits, and WhatsApp enquiries with a thoroughly optimized, active, and trustworthy Google Business Profile.",
    heroHighlights: [
      "Accurate primary & secondary category tuning",
      "Complete services, attributes, Q&A & photo setup",
      "Ethical review workflow & NAP citation consistency",
    ],
    challengesHeading: "Why Local Businesses Miss Calls on Google Maps",
    challengesSubheading:
      "Incomplete, outdated, or inconsistent business listings quietly lose high-intent local buyers to better-optimized competitors nearby.",
    challenges: [
      {
        title: "Wrong or Incomplete Business Categories",
        description:
          "Choosing vague primary categories or omitting relevant secondary categories prevents your listing from matching specific customer searches.",
      },
      {
        title: "Inconsistent NAP Details Across the Web",
        description:
          "Mismatched business names, phone numbers, or addresses across directories weaken local trust signals and confuse potential visitors.",
      },
      {
        title: "Outdated Hours, Photos & Unanswered Reviews",
        description:
          "Empty profiles with stale hours or zero owner responses discourage prospects who compare ratings before calling.",
      },
      {
        title: "Risky Keyword Stuffing in Profile Names",
        description:
          "Adding extra keywords or city names to your legal business name violates Google Business Profile guidelines and risks suspension.",
      },
    ],
    comparisonHeading: "Optimized Profile vs. Basic Unmanaged Listing",
    comparisonSubheading:
      "Google evaluates local ranking primarily by relevance, distance, and prominence—optimization strengthens relevance and prominence.",
    comparisonLeft: {
      title: "Basic Unmanaged Listing",
      subtitle: "Missing trust details & weak local relevance",
      points: [
        "Single generic category with empty service descriptions",
        "Few or low-resolution photos and no regular updates",
        "Inconsistent hours during holidays or peak seasons",
        "Unanswered customer questions and reviews",
      ],
      bestFor: "Often overlooked by buyers comparing top local choices",
    },
    comparisonRight: {
      title: "Optimized Google Business Profile",
      subtitle: "Complete, accurate & actively maintained",
      points: [
        "Precise primary/secondary categories & structured services list",
        "Authentic high-quality photos, business description & attributes",
        "Consistent NAP data linked with local SEO pages on your website",
        "Regular updates/posts, FAQ answers & ethical review management",
      ],
      bestFor: "Capturing local calls, visits, messages & high-trust enquiries",
      highlighted: true,
    },
    explainerHeading: "How Google Ranks Local Business Profiles",
    explainerParagraphs: [
      "Google Business Profile (formerly Google My Business) powers the information customers see on Google Maps and the Local Pack on Google Search—including your phone button, directions, hours, website link, photos, services, and reviews.",
      "According to Google, local results are determined primarily by three factors: Relevance (how closely your profile matches what a user searches), Distance (proximity to the searcher or searched location), and Prominence (how well-known and trusted your business is online, including reviews, citations, and website SEO).",
    ],
    explainerKeyFacts: [
      {
        label: "Relevance",
        detail:
          "Accurate categories, complete services, clear description, and matching website content clarify exactly what you offer.",
      },
      {
        label: "Prominence",
        detail:
          "Consistent web citations, authentic reviews, owner replies, and organic website authority strengthen local trust.",
      },
      {
        label: "Guideline Compliance",
        detail:
          "Keeping business name, address, and service-area settings strictly compliant protects your profile from suspensions.",
      },
    ],
    formatsHeading: "Key Areas of Our GBP Optimization Service",
    formatsSubheading:
      "Every optimization focuses on genuine local discoverability and converting profile viewers into enquiries.",
    formats: [
      {
        title: "Category & Attribute Optimization",
        tag: "Relevance",
        description:
          "Audit and configure the most accurate primary category, relevant secondary categories, and applicable business attributes.",
      },
      {
        title: "Services & Products Catalog",
        tag: "Discovery",
        description:
          "Populate structured service lists and product entries with clear, customer-friendly descriptions and pricing notes where applicable.",
      },
      {
        title: "Visual Media & Geo-Relevant Photos",
        tag: "Trust",
        description:
          "Guide and organize authentic cover, logo, storefront, interior, team, and work-showcase imagery that reflects your real business.",
      },
      {
        title: "Ethical Review & Reply Workflow",
        tag: "Reputation",
        description:
          "Set up direct review-request links for real customers and craft professional, timely owner responses to feedback.",
      },
      {
        title: "GBP Updates, Offers & Posts",
        tag: "Activity",
        description:
          "Publish helpful announcements, seasonal offers, event highlights, and service spotlights directly on your profile.",
      },
      {
        title: "Local Citation & Website Sync",
        tag: "Consistency",
        description:
          "Align Name, Address, Phone (NAP), UTM-tracked website links, and embedded Maps relevance with your main website.",
      },
    ],
    benefitsHeading: "Why GBP Optimization Drives Real Local Business",
    benefitsSubheading:
      "Local searchers often decide who to call before ever clicking a website link.",
    benefits: [
      {
        title: "More Direct Phone Calls",
        description:
          "One-tap calling on mobile Search and Maps puts ready-to-buy local customers straight in touch with your team.",
      },
      {
        title: "Stronger Google Maps Presence",
        description:
          "A complete, accurate profile competes better when prospects browse nearby service providers.",
      },
      {
        title: "Instant Social Proof",
        description:
          "Genuine customer reviews, clear photos, and attentive owner replies build confidence before a prospect reaches out.",
      },
      {
        title: "Trackable Local Actions",
        description:
          "Monitor profile views, calls, direction clicks, and UTM-tagged website visits in GBP Performance insights.",
      },
      {
        title: "Zero Cost Per Click",
        description:
          "Organic profile visibility brings ongoing local enquiries alongside—or even before—paid local ads.",
      },
      {
        title: "Supports Local Google Ads",
        description:
          "Connecting a healthy Google Business Profile unlocks location assets inside your Google Ads campaigns.",
      },
    ],
    deliverablesHeading: "GBP Optimization Deliverables",
    deliverablesSubheading:
      "Practical improvements built strictly around Google Business Profile guidelines.",
    deliverables: [
      "Complete profile health, category & competitor audit",
      "Primary & secondary category alignment and attribute setup",
      "Guideline-compliant business description & service-area tuning",
      "Detailed services & product catalog population",
      "Accurate hours, holiday schedules & contact link configuration",
      "UTM tracking link setup for website visits in GA4",
      "Photo checklist, cover image & visual presentation guidance",
      "Direct review-link creation & reply framework for genuine feedback",
      "Google Posts / offers publishing schedule",
      "NAP consistency check & basic local directory alignment",
    ],
    processSteps: [
      {
        number: "01",
        title: "Profile & Competitor Audit",
        description:
          "Inspect completeness, category selection, NAP accuracy, photo quality, and nearby Local Pack competitors.",
      },
      {
        number: "02",
        title: "Core Profile Optimization",
        description:
          "Update categories, services, description, contact links, UTM tracking, hours, and visual presentation.",
      },
      {
        number: "03",
        title: "Activity, Reviews & Citations",
        description:
          "Launch consistent GBP updates, ethical customer review requests, and aligned directory listings.",
      },
      {
        number: "04",
        title: "Insights & Local Growth",
        description:
          "Track calls, clicks, directions, and top search queries to refine ongoing local visibility.",
      },
    ],
    faqs: [
      {
        question: "Do I need a physical office to have a Google Business Profile?",
        answer:
          "Businesses that serve customers face-to-face—either at a storefront/office or by visiting customers in a defined service area—are eligible. Service-area businesses can hide their street address and list the cities or regions they serve.",
      },
      {
        question: "Can you buy or add fake reviews to boost my rating?",
        answer:
          "No. Fake reviews violate Google policy and put your profile at serious risk of removal or suspension. We help you request authentic feedback from real customers and reply professionally.",
      },
      {
        question: "Should I put extra keywords in my business name on Google?",
        answer:
          "No. Your Google Business Profile name should reflect your real-world business name consistently. Keyword stuffing can trigger competitor edits or profile suspension.",
      },
      {
        question: "Can Google Business Profile link to my website analytics?",
        answer:
          "Yes. Adding clean UTM parameters to your profile's website link lets you accurately measure Google Business Profile traffic and enquiries inside Google Analytics 4.",
      },
      {
        question: "How long does optimization take to show impact?",
        answer:
          "Profile completeness, click-through clarity, and call convenience improve immediately after updates go live. Local ranking momentum builds over subsequent weeks alongside authentic reviews, posts, and website SEO.",
      },
    ],
    relatedSlugs: ["seo", "google-ads", "website-creation", "social-media-marketing"],
    ctaHeading: "Capture More Local Enquiries From Google Maps",
    ctaSubheading:
      "Get a free Google Business Profile checkup and actionable checklist to stand out in your area.",
  },

  /* ------------------------------------------------------------------ */
  /* 5. SOCIAL MEDIA MARKETING                                           */
  /* ------------------------------------------------------------------ */
  {
    slug: "social-media-marketing",
    formOption: "Social Media Marketing",
    shortTitle: "Social Media Marketing",
    accentNote: "Social Growth",
    metaTitle: "Social Media Marketing Agency in India | Instagram, Facebook & LinkedIn",
    metaDescription:
      "Build brand awareness, engage your target audience, and maintain consistent content across Instagram, Facebook, LinkedIn, and YouTube with DET Technology.",
    keywords: [
      "Social Media Marketing Agency India",
      "Instagram Marketing Services",
      "Facebook Page Management",
      "LinkedIn Content Marketing",
      "Social Media Content Calendar",
      "Brand Growth Social Media",
    ],
    heroEyebrow: "Organic Brand Building & Community",
    heroHeading: "Build Authority & Engagement With",
    heroHighlight: "Social Media Marketing",
    heroDescription:
      "Turn passive scrollers into loyal followers and inbound enquiries with structured content calendars, brand-aligned visuals, engaging Reels & carousels, active community management, and clear platform insights.",
    heroHighlights: [
      "Monthly strategy & content calendars tailored to your brand",
      "Consistent Reels, carousels, graphics & captions",
      "Coverage across Instagram, Facebook, LinkedIn & YouTube",
    ],
    challengesHeading: "Why Inconsistent Social Media Fails to Build Trust",
    challengesSubheading:
      "When prospects visit your Instagram or LinkedIn page before calling, a dormant or mismatched feed quietly undermines credibility.",
    challenges: [
      {
        title: "Irregular Posting & No Content Pillars",
        description:
          "Posting only when time permits leads to weeks of silence, low reach, and an unclear brand story.",
      },
      {
        title: "Generic Template Posts That Look Unbranded",
        description:
          "Off-brand colors, cluttered layouts, and repetitive sales flyers fail to stand out or communicate professionalism.",
      },
      {
        title: "Zero Engagement or Comment Follow-Up",
        description:
          "Ignoring comments, DMs, or questions misses warm prospects actively asking about pricing, location, or availability.",
      },
      {
        title: "No Alignment With Paid Ads or Offers",
        description:
          "Disconnected organic content and paid promotions confuse buyers moving from an ad click to inspect your profile.",
      },
    ],
    comparisonHeading: "Strategic Social Media vs. Random Posting",
    comparisonSubheading:
      "Every post should serve a clear role—educating, building proof, sparking engagement, or driving enquiries.",
    comparisonLeft: {
      title: "Ad-Hoc Random Posting",
      subtitle: "Inconsistent visibility & low conversion intent",
      points: [
        "Occasional festival greetings or hard-sell posters only",
        "No defined visual brand palette or typography consistency",
        "Rarely analyzes which formats actually earn reach or saves",
        "Leaves comments and direct messages sitting unanswered",
      ],
      bestFor: "Struggles to differentiate or retain audience attention",
    },
    comparisonRight: {
      title: "Structured Social Media Marketing",
      subtitle: "Cohesive brand presence designed to support growth",
      points: [
        "Balanced pillars: education, proof, behind-the-scenes & offers",
        "Consistent brand identity across grid posts, Reels & Stories",
        "Hook-driven captions, strategic hashtags & clear calls to action",
        "Monthly insights tracking reach, engagement, saves & profile clicks",
      ],
      bestFor: "Brand authority, warm retargeting pools & inbound trust",
      highlighted: true,
    },
    explainerHeading: "What Is Social Media Marketing?",
    explainerParagraphs: [
      "Social Media Marketing uses platforms such as Instagram, Facebook, LinkedIn, and YouTube to strengthen brand visibility, educate your target audience, foster meaningful conversations, and drive visitors toward your website, WhatsApp, or consultation funnel.",
      "Modern social algorithms reward content that holds attention—measured through watch time, shares, saves, and genuine comments. Combining short-form video, swipeable educational carousels, clear storytelling, and timely interaction builds an authentic digital footprint that reinforces every paid campaign you run.",
    ],
    explainerKeyFacts: [
      {
        label: "Brand Trust Layer",
        detail:
          "Most prospects check a company's social profiles before replying to a proposal or clicking 'Call Now.'",
      },
      {
        label: "Multi-Format Mix",
        detail:
          "Short vertical videos expand discovery while carousels, Stories, and static posts build depth and credibility.",
      },
      {
        label: "Fuels Paid Social",
        detail:
          "Top-performing organic posts become proven creative candidates for boosting conversions inside Meta Ads.",
      },
    ],
    formatsHeading: "Platforms & Content Formats We Manage",
    formatsSubheading:
      "Channel mix is selected based on where your ideal buyers actually spend time and evaluate providers.",
    formats: [
      {
        title: "Instagram Reels & Grid Content",
        tag: "Discovery",
        description:
          "Hook-driven short videos, aesthetic carousels, educational tips, and Story sequences tailored to grow reach and saves.",
      },
      {
        title: "Facebook Page Management",
        tag: "Local Reach",
        description:
          "Consistent updates, service highlights, event shares, and community-friendly messaging supporting local audiences and Meta Ads.",
      },
      {
        title: "LinkedIn Brand Building",
        tag: "B2B Authority",
        description:
          "Insightful thought-leadership posts, company milestones, and clean carousel documents ideal for B2B founders and service brands.",
      },
      {
        title: "YouTube Shorts & Channel Optimization",
        tag: "Video SEO",
        description:
          "Short-form vertical videos, crisp thumbnails, keyword-friendly titles, and structured channel branding.",
      },
      {
        title: "Monthly Content Calendars",
        tag: "Planning",
        description:
          "Pre-planned posting themes, key dates, promotional windows, and clear approval workflows before anything goes live.",
      },
      {
        title: "Community & DM Guidance",
        tag: "Engagement",
        description:
          "Active comment interaction, timely responses, and clear handoff guidelines so warm enquiries reach your sales team fast.",
      },
    ],
    benefitsHeading: "Business Benefits of Consistent Social Media Marketing",
    benefitsSubheading:
      "Turn your social profiles into active credibility and discovery assets.",
    benefits: [
      {
        title: "Stronger Brand Recognition",
        description:
          "Cohesive typography, color palette, and voice make your business immediately recognizable across feeds.",
      },
      {
        title: "Higher Conversion From Ads",
        description:
          "When ad viewers tap your profile to verify legitimacy, an active, polished feed builds instant confidence.",
      },
      {
        title: "Educates Buyers Before the Call",
        description:
          "Answering common objections through Reels and carousels pre-qualifies leads and shortens sales conversations.",
      },
      {
        title: "Direct Customer Feedback Loop",
        description:
          "Comments, polls, and DMs reveal the exact questions and objections your target market cares about most.",
      },
      {
        title: "All-in-One Creative Execution",
        description:
          "DET Technology handles copy, graphics, and short-form video editing together under one coordinated workflow.",
      },
      {
        title: "Clear Monthly Performance Reviews",
        description:
          "Track reach, engagement rate, saves, shares, follower trends, and website/profile clicks transparently.",
      },
    ],
    deliverablesHeading: "What's Included in Social Media Management",
    deliverablesSubheading:
      "End-to-end planning, creative production, scheduling, and insights reporting.",
    deliverables: [
      "Platform audit, bio/profile optimization & highlight covers",
      "Monthly content strategy & pillar-balanced posting calendar",
      "Custom branded static posts, quote cards & swipeable carousels",
      "Short-form video editing support for Reels & YouTube Shorts",
      "Persuasive caption writing, CTA prompts & hashtag research",
      "Scheduled publishing across selected platforms after approval",
      "Active comment monitoring & response workflow alignment",
      "Story concepts covering proof, tips, FAQs & timely offers",
      "Coordination with ongoing Meta Ads & seasonal promotions",
      "Structured monthly insights & next-month optimization notes",
    ],
    processSteps: [
      {
        number: "01",
        title: "Brand Audit & Voice Setup",
        description:
          "Review existing channels, visual style, audience interests, and competitor content patterns.",
      },
      {
        number: "02",
        title: "Calendar & Creative Production",
        description:
          "Plan content pillars, design cohesive graphics, edit Reels, and write engaging captions for approval.",
      },
      {
        number: "03",
        title: "Publishing & Engagement",
        description:
          "Publish consistently at optimal windows and engage actively with audience comments and questions.",
      },
      {
        number: "04",
        title: "Insights & Content Tuning",
        description:
          "Analyze top-performing topics and formats each month to keep reach and relevance moving upward.",
      },
    ],
    faqs: [
      {
        question: "Which social media platforms should my business focus on?",
        answer:
          "It depends on your audience. Consumer, local, e-commerce, and lifestyle brands usually prioritize Instagram and Facebook; B2B firms and consultants benefit strongly from LinkedIn; educational and demo-heavy brands gain great value from YouTube Shorts.",
      },
      {
        question: "Do I get to approve posts before they go live?",
        answer:
          "Yes. We share the monthly content calendar, visuals, and captions for your review and feedback before scheduling.",
      },
      {
        question: "Can you manage both organic social media and paid Meta Ads?",
        answer:
          "Yes. Running both together creates a cohesive brand experience—organic content builds trust when ad viewers inspect your profile, while top organic posts inform stronger paid creatives.",
      },
      {
        question: "Do you create the graphics and edit Reels in-house?",
        answer:
          "Yes. Our team covers graphic design, carousels, thumbnails, and short-form video editing under one roof.",
      },
      {
        question: "How do you measure social media success?",
        answer:
          "We track meaningful indicators aligned to your goals—reach, watch time, saves, shares, engagement rate, follower growth quality, profile link clicks, and inbound DM enquiries.",
      },
    ],
    relatedSlugs: ["meta-ads", "video-editing", "image-graphic-creation", "google-business-profile"],
    ctaHeading: "Ready to Build a Stronger Social Presence?",
    ctaSubheading:
      "Let's design a consistent content calendar and visual system that turns followers into enquiries.",
  },
];
