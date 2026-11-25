// Your public address, for social cards and the sitemap.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(/\/$/, "");

// Dashboards are usually private, so search engines are kept out unless this is "true".
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
