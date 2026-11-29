/**
 * Facts the legal pages (/privacy, /terms, /cookies) rely on. Edit here, not in each page.
 * If the site starts using analytics, advertising, or a new service that handles visitors' data, update the pages too.
 */
export const LEGAL = {
  /** Who runs the service. Change to the registered company name once there is one. */
  operator: "ShopPlug",
  contactEmail: process.env.CONTACT_EMAIL ?? "hello@shopplug.uk",
  /** Shown at the top of each page. Change it whenever the text changes. */
  updated: "29 November 2026",
  country: "England and Wales",
} as const;

export const SITE_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://www.shopplug.uk").replace(/\/+$/, "");

/** Every public page, for the sitemap. Admin, API and sign-in routes are left out on purpose. */
export const PUBLIC_PATHS = ["/", "/templates", "/domains", "/how-it-works", "/about", "/support", "/contact", "/get-started", "/privacy", "/terms", "/cookies"] as const;
