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
  kicker: "Revenue Operations & Sales Strategy",
  // To add a professional photo later: drop the image into /public (e.g. /public/alvin.jpg),
  // set enabled to true, and set src to its path. The layout will make room for it automatically.
  photo: {
    enabled: false,
    src: "",
    alt: "Portrait of Alvin Zeneli",
  },
  paragraphs: [
    "I work at the intersection of data and decision-making — helping revenue organizations turn ambiguity into structure, and structure into growth.",
    "Currently, I lead revenue operations and sales strategy work at Spotify. Before that, I spent time inside the revenue engines at xAI (formerly Twitter) and Business Insider, working across financial analysis, growth, and go-to-market strategy.",
    "I'm drawn to the quiet mechanics behind a business that scales well: the systems, the analysis, and the strategy that no one sees but everyone depends on.",
  ],
};

// Each role's "logo" is a fallback colored badge (initials on a brand-ish
// background), used only if `logoSrc` is empty or the image fails to load.
export const experience = {
  current: {
    period: "January 2026 — Present",
    title: "Senior Analyst, Revenue Operations & Sales Strategy",
    company: "Spotify",
    location: "New York, NY",
    // Fill in later with a short description of the role.
    description: "",
    logoSrc: "/logos/spotify.jpg",
    logo: { label: "S", background: "#1DB954", color: "#FFFFFF" },
  },
  previous: [
    {
      period: "March 2024 — January 2026",
      title: "Revenue Financial Analyst II, Revenue Operations",
      company: "xAI (formerly Twitter)",
      location: "New York, NY",
      description: "",
      logoSrc: "/logos/xai.jpg",
      logo: { label: "xAI", background: "#000000", color: "#FFFFFF" },
    },
    {
      period: "April 2021 — February 2024",
      title: "Data Analyst, Revenue Operations",
      company: "Business Insider",
      location: "New York, NY",
      description: "",
      logoSrc: "/logos/business-insider.jpg",
      logo: { label: "BI", background: "#2757C4", color: "#FFFFFF" },
    },
    {
      period: "May 2020 — April 2021",
      title: "Marketing Analyst, Strategic Growth",
      company: "GeistM",
      location: "New York, NY",
      description: "",
      logoSrc: "/logos/geistm.jpg",
      logo: { label: "G", background: "#1F2430", color: "#FFFFFF" },
    },
    {
      period: "June 2019 — May 2020",
      title: "Marketing Analyst",
      company: "EasyKnock",
      location: "New York, NY",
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
