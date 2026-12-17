# Parcelry: Next.js SaaS dashboard template

A free Next.js SaaS dashboard template with usage against the plan, team members and invites, API keys, billing and settings. Builds to a static site.

![Screenshot](./screenshot.png)

[![Deploy to Cloudzyro](https://cloudzyro.com/deploy-button.svg)](https://console.cloudzyro.com/new?repo=https://github.com/Cloudzyro/template-saas-dashboard)

## What's included

- App shell with a sidebar, organisation switcher, search (press `/`) across pages, members, keys and invoices, and a slide-out menu on phones
- Overview: four stat cards, a usage chart (running total against the plan's included amount, with the pace to the end of the month and hover details), a ranked list by carrier and a recent API requests table
- Team: members table with a role picker per person, invite dialog, pending invitations with resend and revoke, and what each role can do
- API keys: live and test keys, masked with reveal and copy, a create dialog that shows the new key once, and revoke with a confirmation
- Billing: usage meter with the plan limit marked, next invoice estimate, plan cards with upgrade and switch dialogs, the payment card drawn in code, and an invoices table with downloads
- Settings: organisation profile, webhook endpoint with events and a signing secret, and email notification switches
- Dark theme by default with a light theme that's remembered per visitor
- Charts in plain SVG (no chart library) with a hidden data table for screen readers
- Accessible: native dialogs, labeled controls, visible focus, skip link, reduced motion respected
- Static export: every page is plain HTML, so it runs on any static host

## Run it locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static site in out/
pnpm preview    # serve the built site
```

## Make it yours

- **Text and sample data:** everything lives in `src/data/app.ts`: product name, organisations, menu, usage per day, stat cards, carriers, API requests, members, roles, keys, plans, invoices and settings. Replace the arrays with calls to your own API when you're ready.
- **Colours:** the CSS variables at the top of `src/app/globals.css` (`:root` for dark, `.light` for light). The accent is `--color-accent` (fills) and `--accent-ink` (lines and text on each theme).
- **Fonts:** Geist and Geist Mono are self-hosted with Fontsource, imported in `src/app/layout.tsx`.
- **Pages:** add a folder with a `page.tsx` in `src/app/` and a menu item in `nav` in `src/data/app.ts`.
- **Real data and actions:** every change (roles, invites, keys, plan switches, saving settings) happens in the browser only. Connect your API in the handlers in `src/views/`, and add your auth provider before you put real data behind it. New keys in the create dialog are random samples, never real secrets.
- **Social card:** replace `public/og.png` (1200x630).

Optional build-time variables:

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your public address, used for the social card and sitemap |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Set to `true` to let search engines index the site. Off by default, since dashboards are usually private |

## Deploy

Click the **Deploy to Cloudzyro** button above, or push your own copy to GitHub and connect it in the Cloudzyro console. The build command is `pnpm build` and the output folder is `out`. No server is needed.

## Stack

- [Next.js](https://nextjs.org) 16 with static export
- [React](https://react.dev) 19
- [Tailwind CSS](https://tailwindcss.com) 4
- [Lucide](https://lucide.dev) icons, Geist fonts from [Fontsource](https://fontsource.org)
- TypeScript

## License

MIT, see [LICENSE](./LICENSE).
