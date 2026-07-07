export const site = {
  name: "TJ Owner's Reference",
  shortName: "TJ Reference",
  domain: "tjtool.example.com",
  url: "https://tjtool.example.com",
  tagline: "Known Issues & Fair Price Data for 1997–2006 Jeep Wrangler TJ",
  description:
    "Forum-sourced reference data for Jeep Wrangler TJ owners and buyers: known issues by year and mileage, plus used-market price factors and red flags.",
} as const;

export const nav = [
  { label: "Known Issues", href: "/" },
  { label: "Price Factors", href: "/price-factors" },
] as const;
