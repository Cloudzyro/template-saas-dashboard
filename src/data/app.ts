// Every piece of text and sample data in the dashboard lives in this file.
// Swap the arrays for calls to your own API when you're ready.

export const product = {
  name: "Parcelry",
  description:
    "Parcelry dashboard: label usage, team, API keys, billing and settings for a shipping-label API.",
};

export const user = {
  name: "Dana Whitcombe",
  email: "dana@northfieldsupply.example",
  initials: "DW",
};

export const organizations = [
  { id: "northfield", name: "Northfield Supply Co.", plan: "Growth" },
  { id: "northfield-sandbox", name: "Northfield Sandbox", plan: "Starter" },
];

export const nav = [
  { href: "/", label: "Overview", icon: "overview" },
  { href: "/team/", label: "Team", icon: "team" },
  { href: "/api-keys/", label: "API keys", icon: "keys" },
  { href: "/billing/", label: "Billing", icon: "billing" },
  { href: "/settings/", label: "Settings", icon: "settings" },
] as const;

export const docsLinks = [
  { href: "#", label: "API reference" },
  { href: "#", label: "Status" },
];

// Billing (prices include VAT at 20%) period and usage
export const period = {
  label: "November 2026",
  start: "1 November 2026",
  end: "30 November 2026",
  daysInPeriod: 30,
  includedLabels: 60000,
  overagePerLabel: 0.004,
};

// Labels created per day so far this period (1 to 25 November). The last days are the Black Friday rush
export const dailyLabels = [
  640, 2310, 2405, 2388, 2460, 2192, 905, 702, 2356, 2471, 2420, 2533, 2264, 948,
  731, 2402, 2518, 2489, 2610, 2335, 1012, 768, 2944, 3108, 3015,
];

export const stats = [
  { label: "Labels this period", value: null as string | null, change: "+8.4%", compare: "vs 1 to 25 Oct", good: true },
  { label: "API requests", value: "1,284,906", change: "+6.1%", compare: "vs 1 to 25 Oct", good: true },
  { label: "Error rate", value: "0.21%", change: "-0.05 pts", compare: "vs October", good: true },
  { label: "Median label time", value: "412 ms", change: "+18 ms", compare: "vs October", good: false },
];

export const carriers = [
  { name: "Pennine Post", labels: 18420 },
  { name: "Ridgeway Freight", labels: 12873 },
  { name: "Swiftline Courier", labels: 9644 },
  { name: "Harbour Express", labels: 5102 },
  { name: "Northbound Parcel", labels: 4083 },
];

export const requests = [
  { time: "14:32:08", method: "POST", path: "/v1/labels", status: 201, ms: 388, key: "Warehouse server" },
  { time: "14:32:05", method: "POST", path: "/v1/labels", status: 201, ms: 402, key: "Warehouse server" },
  { time: "14:31:51", method: "GET", path: "/v1/rates", status: 200, ms: 214, key: "Storefront checkout" },
  { time: "14:31:47", method: "POST", path: "/v1/labels", status: 422, ms: 96, key: "Warehouse server" },
  { time: "14:31:30", method: "GET", path: "/v1/tracking/PRC9KX4M2Q", status: 200, ms: 131, key: "Storefront checkout" },
  { time: "14:31:12", method: "POST", path: "/v1/labels/void", status: 200, ms: 177, key: "Returns desk" },
  { time: "14:30:58", method: "GET", path: "/v1/rates", status: 200, ms: 236, key: "Storefront checkout" },
];

// Team
export const roles = ["Owner", "Admin", "Developer", "Billing", "Viewer"] as const;
export type Role = (typeof roles)[number];

export const roleHelp: Record<Role, string> = {
  Owner: "Everything, including deleting the organisation",
  Admin: "Manage members, keys, webhooks and settings",
  Developer: "Create and revoke API keys, view usage",
  Billing: "View usage, change plan and payment method",
  Viewer: "Read-only access to usage and logs",
};

export const members: { name: string; email: string; role: Role; lastActive: string; initials: string }[] = [
  { name: "Dana Whitcombe", email: "dana@northfieldsupply.example", role: "Owner", lastActive: "Now", initials: "DW" },
  { name: "Marcus Ilesanmi", email: "marcus@northfieldsupply.example", role: "Admin", lastActive: "2 hours ago", initials: "MI" },
  { name: "Priya Raghunathan", email: "priya@northfieldsupply.example", role: "Developer", lastActive: "Yesterday", initials: "PR" },
  { name: "Owain Price", email: "owain@northfieldsupply.example", role: "Developer", lastActive: "3 days ago", initials: "OP" },
  { name: "Helen Kowalczyk", email: "helen@northfieldsupply.example", role: "Billing", lastActive: "18 Nov", initials: "HK" },
  { name: "Jordan Bell", email: "jordan@northfieldsupply.example", role: "Viewer", lastActive: "4 Nov", initials: "JB" },
];

export const invites: { email: string; role: Role; sent: string }[] = [
  { email: "sam.ogden@northfieldsupply.example", role: "Developer", sent: "23 Nov" },
  { email: "accounts@northfieldsupply.example", role: "Billing", sent: "20 Nov" },
];

// API keys (sample values only, never real secrets)
export const apiKeys = [
  { id: "key_1", name: "Warehouse server", env: "Live", scope: "Full access", key: "prc_live_7Hq2Lw9xRt4Vn8Ke3Pz6Ym1D3f9a", created: "14 Mar 2026", lastUsed: "Just now" },
  { id: "key_2", name: "Storefront checkout", env: "Live", scope: "Rates and tracking", key: "prc_live_Bm5Qx8Tz2Wc7Jr4Nd9Hs6Lp0a71c", created: "2 Jun 2026", lastUsed: "1 minute ago" },
  { id: "key_3", name: "Returns desk", env: "Live", scope: "Labels only", key: "prc_live_Ke4Rv9Cw1Yt6Mz3Gq8Pb5Xn2e08b", created: "27 Aug 2026", lastUsed: "4 minutes ago" },
  { id: "key_4", name: "Local development", env: "Test", scope: "Full access", key: "prc_test_Wd3Hn7Fs2Kq9Lv5Tm1Rc8Zx4b6e2", created: "9 Oct 2026", lastUsed: "21 Nov" },
];

export const keyScopes = ["Full access", "Labels only", "Rates and tracking", "Read only"] as const;

// Billing (prices include VAT at 20%)
export const plans = [
  { id: "starter", name: "Starter", price: 49, labels: 10000, features: ["10,000 labels a month", "2 carrier accounts", "Email support"] },
  { id: "growth", name: "Growth", price: 249, labels: 60000, features: ["60,000 labels a month", "Unlimited carrier accounts", "Webhooks and batch labels", "Support within 4 hours"] },
  { id: "scale", name: "Scale", price: 899, labels: 250000, features: ["250,000 labels a month", "Dedicated rate limits", "SSO and audit log", "Named support engineer"] },
];
export const currentPlanId = "growth";

export const paymentMethod = {
  brand: "Visa",
  last4: "4821",
  expires: "08/29",
  holder: "Northfield Supply Co.",
};

export const nextInvoice = {
  date: "1 December 2026",
};

export const invoices = [
  { id: "INV-2026-011", date: "1 Nov 2026", period: "October 2026", amount: 264.6, status: "Paid" },
  { id: "INV-2026-010", date: "1 Oct 2026", period: "September 2026", amount: 249, status: "Paid" },
  { id: "INV-2026-009", date: "1 Sep 2026", period: "August 2026", amount: 249, status: "Paid" },
  { id: "INV-2026-008", date: "1 Aug 2026", period: "July 2026", amount: 281.12, status: "Paid" },
  { id: "INV-2026-007", date: "1 Jul 2026", period: "June 2026", amount: 249, status: "Paid" },
  { id: "INV-2026-006", date: "1 Jun 2026", period: "May 2026", amount: 49, status: "Paid" },
];

// Settings
export const orgProfile = {
  name: "Northfield Supply Co.",
  website: "https://northfieldsupply.example",
  supportEmail: "shipping@northfieldsupply.example",
  shipFrom: "Unit 4, Mintsfeet Road South\nKendal LA9 6ND",
  timezone: "Europe/London",
};

export const timezones = ["Europe/London", "Europe/Dublin", "Europe/Paris", "America/New_York", "UTC"];

export const webhook = {
  url: "https://northfieldsupply.example/hooks/parcelry",
  secret: "whsec_9pLq2Vx7Mk4Rt8Hn3Cz6Bw1Ye5a",
  events: [
    { id: "label.created", label: "label.created", on: true },
    { id: "label.voided", label: "label.voided", on: true },
    { id: "tracking.updated", label: "tracking.updated", on: true },
    { id: "batch.completed", label: "batch.completed", on: false },
    { id: "invoice.paid", label: "invoice.paid", on: false },
  ],
};

export const notifications = [
  { id: "usage80", label: "Usage reaches 80% of the plan", help: "One email to owners and billing", on: true },
  { id: "usage100", label: "Usage passes the plan", help: "Labels keep working and are billed per label", on: true },
  { id: "webhookFail", label: "Webhook deliveries keep failing", help: "After 5 failed attempts in an hour", on: true },
  { id: "invoice", label: "Invoices and receipts", help: "Sent to the billing contact", on: false },
];
