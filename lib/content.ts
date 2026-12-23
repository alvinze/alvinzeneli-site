// Centralized site content. Edit copy and links here without touching component code.

export const site = {
  name: "Alvin Zeneli",
  role: "Revenue Operations & Sales Strategy",
  title: "Alvin Zeneli | Revenue Operations & Sales Strategy",
  description:
    "Alvin Zeneli works in Revenue Operations & Sales Strategy at Spotify. Personal site and professional introduction.",
  url: "https://alvinzeneli.com",
};

export const about = {
  // Shown as the big one-line hero headline, in place of the name (the name
  // now lives in the nav bar).
  kicker: "Revenue Operations & GTM Sales Strategy",
  // Small circular headshot shown next to the tagline, above the big name.
  avatar: {
    enabled: true,
    src: "/avatar.jpg",
    alt: "Alvin Zeneli",
  },
  tagline: "Always on growth mindset",
  timeline: "Currently: Spotify · Previously: xAI/X, Business Insider",
  // To add a professional photo later: drop the image into /public (e.g. /public/alvin.jpg),
  // set enabled to true, and set src to its path. The layout will make room for it automatically.
  photo: {
    enabled: false,
    src: "",
    alt: "Portrait of Alvin Zeneli",
  },
  paragraphs: [
    "I take messy revenue problems and build the structure that turns them into growth.",
    "Currently, I lead revenue operations and sales strategy for the North America Enterprise team at Spotify. Before that, I spent time rebuilding the complete SMB infrastructure at xAI (formerly Twitter). Prior to that, I was at Business Insider, working across financial analysis, growth, and GTM strategy.",
    "I'm drawn to the quiet mechanics behind a business that scales well: the systems, the analysis, and the strategy that no one sees but everyone depends on.",
  ],
};

// Each role's "logo" is a fallback badge (initials), used only if `logoSrc`
// is empty or the image fails to load. "team" is the short department/function
// line shown under the company — title heading (e.g. "Revenue Operations").
export const experience = {
  current: {
    period: "January 2026 — Present",
    company: "Spotify",
    title: "Senior Analyst",
    team: "Revenue Operations & Sales Strategy",
    location: "New York, NY",
    description:
      "Drives the North America Enterprise strategy narrative across QBRs and annual planning, and leads a global advertiser segmentation initiative projected to add 5–15% in incremental revenue. Runs cross-functional business reviews and quarterly planning for the Americas Ads business, building forecasting models and account tiers that shape territories and quotas for 100+ sales representatives. Led an AI-powered modernization of Podcast reporting infrastructure and partnered with the Head of Podcast on GTM strategies that onboarded seven new shows and drove a 35% revenue increase in under a year.",
    logoSrc: "/logos/spotify.png",
    logo: { label: "S", background: "#1DB954", color: "#FFFFFF" },
  },
  previous: [
    {
      period: "March 2024 — January 2026",
      company: "xAI (formerly Twitter)",
      title: "Revenue Financial Analyst II",
      team: "Revenue Operations",
      location: "New York, NY",
      description:
        "Helped rebuild the SMB advertising business after the acquisition, onboarding three external partners and renegotiating revenue-share agreements that contributed to 18% YoY U.S. revenue growth, from $275M to $325M. Built account-level advertiser segmentation and seller-facing analytical tools to help reps prioritize high-spend accounts and surface upsell opportunities. Designed seven executive-level SQL-powered Tableau dashboards covering global advertising revenue, pipeline, backlog, and churn for senior Sales leadership.",
      logoSrc: "/logos/xai.jpg",
      logo: { label: "xAI", background: "#000000", color: "#FFFFFF" },
    },
    {
      period: "April 2021 — February 2024",
      company: "Business Insider",
      title: "Data Analyst",
      team: "Business & Revenue Operations",
      location: "New York, NY",
      description:
        "Built Tableau dashboards powered by SQL and BigQuery to track revenue, CAC, and LTV, giving Finance and Marketing leadership a clear view of subscription growth. Redesigned and automated the core ad revenue infrastructure with 11+ cross-functional dashboards, replacing 4.3K+ lines of legacy code with scalable, daily-refreshed pipelines. Diagnosed and resolved more than $20M in revenue data discrepancies, eliminating $18.7M in duplicative revenue and standardizing pricing, FX, and access controls used across teams.",
      logoSrc: "/logos/business-insider.jpg",
      logo: { label: "BI", background: "#2757C4", color: "#FFFFFF" },
    },
    {
      period: "May 2020 — April 2021",
      company: "GeistM",
      title: "Marketing Analyst",
      team: "Strategic Growth",
      location: "New York, NY",
      description:
        "Presented revenue performance from Facebook, Google, and programmatic partners to the CMO and Director of Marketing, across a combined $15M monthly budget. Partnered with four high-profile clients across gaming and CPG on analytics and A/B testing that reduced CAC by 30%, using SQL to surface performance trends and guide campaign strategy.",
      logoSrc: "/logos/geistm.jpg",
      logo: { label: "G", background: "#1F2430", color: "#FFFFFF" },
    },
    {
      period: "June 2019 — May 2020",
      company: "EasyKnock",
      title: "Marketing Analyst",
      team: "",
      location: "New York, NY",
      // No resume detail available for this role yet — add a description here when ready.
      description: "",
      logoSrc: "/logos/easyknock.jpg",
      logo: { label: "EK", background: "#00B37E", color: "#FFFFFF" },
    },
  ],
};

export const skills = [
  "Revenue Operations",
  "Sales Strategy",
  "Business Operations",
  "Financial Analysis",
  "Data & Analytics",
  "Go-to-Market Strategy",
  "Forecasting",
  "Data Visualization",
  "Tableau",
  "Looker",
  "Google BigQuery (SQL)",
  "Salesforce",
  "Process Automation",
  "Claude",
  "Codex",
];

export const contact = {
  heading: "Let's connect.",
  subheading:
    "Open to conversations about revenue operations, sales strategy, and the businesses being built around them.",
  linkedin: "https://www.linkedin.com/in/alvin-zeneli/",
  email: "alvinzeneli@gmail.com",
};
