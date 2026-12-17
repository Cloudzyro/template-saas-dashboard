# Unslop notes

Pass made with the unslop skill by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.

## Audit (first build)

Level: light. The template was built to the skill's rules from the start (graphite surfaces, one accent, numbers-only stat cards, one main chart, sentence case, weights 400 to 500), so the first screenshots showed polish issues rather than slop.

- Overview, chart: the dashed pace line ended exactly on the quota line, so the one story the chart tells (will we pass the plan?) was ambiguous; the quota label sat on top of the pace dot
- Overview, mobile: four stat cards stacked one per row at 28px, a full screen of scrolling before the chart; compare text wrapping on two lines
- Overview, chart header: the total right-aligned on desktop but floating mid-width once it wrapped on phones
- Billing, usage card: the "expected" segment was invisible once the pace passed the plan (bar capped at 100%), and a dead empty band under the meter
- Billing, next invoice: empty space at the bottom of the label-shaped card
- Billing and Team at 360px: horizontal scroll from screen-reader-only table headers escaping their scroll container
- Negative letter spacing on 28px figures and page titles (only display text from 40px gets it)
- Sidebar: organization initials read "NO", and the Status link reused the book icon of API reference
- API keys: the last-used time stood alone at the row end with no label
- Native selects with the system chevron, heavier than every other field
- Light theme: the yellow logo label disappeared on the pale sidebar

## Direction

- Product: a UK shipping-label API's dashboard where a developer team watches label usage against the plan, manages keys, members and billing
- Character: exact, unhurried, a little industrial
- World: a Cumbrian packing bench at night, thermal labels, tear lines and tracking numbers
- Moments: the running total of labels against the plan's included line, with the pace dashed to the end of the month
- Signature: the perforated tear line of a shipping label, with a notch cut into each card edge, used only where a card works like a label (plan cards and the next invoice)

## Fixes

- Spacing: stat cards two to a row on phones with 16px padding and a 22px figure; usage card now ends with a row of three small figures (daily pace, days left, expected over plan) instead of an empty band; next invoice card ends with the card it'll be charged to
- Color: accent kept to the usage line, the used part of the meter, the current-plan tag and focus; light theme logo gets a hairline edge
- Icons: Status gets its own line icon; one set (lucide), 16px, 1.5 stroke throughout
- Copy: "vs 1 to 25 Oct" for period comparisons; keys say "Used just now" or "Never used"; the usage card says what overage costs and that nothing stops
- Type: no negative tracking under 40px; figures in Geist Mono with tabular numbers, one money format
- Layout: the meter now scales to the larger of plan and pace, with a hairline marker at the plan's included labels, so going over is visible
- Details: selects drawn without the system chrome, with the same chevron as the icons; table scrollers contain their hidden headers (no horizontal scroll at 360px)
- Visuals: sample data now has a Black Friday rush in the last three days, so the pace crosses the plan and the chart and invoice show a real overage
- Motion: one short fade and rise per page and for menus and dialogs, one easing curve, color and transform transitions only

## Screenshots

- screenshot-2: Billing (usage against the plan, next invoice, plan cards)
- screenshot-3: API keys (masked live and test keys with reveal, copy and revoke)
