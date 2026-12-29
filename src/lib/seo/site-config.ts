export const SITE_CONFIG = {
  name: "ToolVault",
  tagline: "67 Free Online Image, PDF & Social Media Tools",
  description:
    "Fast, privacy-first browser tools for editing photos, converting and signing PDFs, and creating viral social media mockups. Free, no signup required.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"
  ).replace(/\/+$/, ""),
  locale: "en_US",
  language: "en",
  twitterHandle: "@toolvault",
  contactEmail: "hello@example.com",
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  bingSiteVerification: process.env.NEXT_PUBLIC_BING_VERIFICATION || "",
  keywords: [
    "free online tools",
    "image tools online",
    "pdf tools online",
    "social media generators",
    "browser photo editor",
    "client-side pdf editor",
    "instagram mockup generator",
  ],
} as const;
