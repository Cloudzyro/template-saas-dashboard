"use client";

import { Check, Download } from "lucide-react";
import { useState } from "react";
import { Dialog } from "@/components/interactive";
import { btn } from "@/components/styles";
import { Card, Dot, PageHeader } from "@/components/ui";
import { currentPlanId, invoices, nextInvoice, paymentMethod, period, plans } from "@/data/app";
import { money, n } from "@/lib/format";
import { dailyPace, daysLeft, labelsSoFar, projected } from "@/lib/usage";

type Invoice = (typeof invoices)[number];

// Builds a plain HTML receipt in the browser. Replace with your billing provider's PDF link.
function download(inv: Invoice) {
  const html = `<!doctype html><meta charset="utf-8"><title>${inv.id}</title>
<body style="font-family:system-ui;max-width:560px;margin:48px auto;color:#171717">
<h1 style="font-weight:500">Parcelry invoice ${inv.id}</h1>
<p>Northfield Supply Co.<br>Issued ${inv.date}<br>Service period: ${inv.period}</p>
<p style="font-size:20px">Total ${money(inv.amount)} &middot; ${inv.status}</p>
<p style="color:#737373">Sample invoice from the dashboard template.</p></body>`;
  const url = URL.createObjectURL(new Blob([html], { type: "text/html" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: `${inv.id}.html` });
  a.click();
  URL.revokeObjectURL(url);
}

function PaymentCard() {
  return (
    <div
      className="relative aspect-[1.586] w-full max-w-[320px] overflow-hidden rounded-[14px] p-5 text-[#ededed] shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
      style={{ background: "linear-gradient(150deg, #2a2a2d 0%, #1b1b1d 100%)" }}
      role="img"
      aria-label={`${paymentMethod.brand} ending in ${paymentMethod.last4}, expires ${paymentMethod.expires}`}
    >
      <div className="flex items-start justify-between">
        <span className="text-[13px] text-[#a1a1a6]">{paymentMethod.holder}</span>
        <span className="text-[15px] font-medium tracking-[0.04em]">{paymentMethod.brand.toUpperCase()}</span>
      </div>
      <svg width="40" height="30" viewBox="0 0 40 30" className="mt-5" aria-hidden="true">
        <rect width="40" height="30" rx="5" fill="#c9b273" />
        <path d="M0 10h13M0 20h13M27 10h13M27 20h13M13 0v30M27 0v30" stroke="#9c8650" strokeWidth="1" />
      </svg>
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between font-mono">
        <span className="num text-[15px] tracking-[0.12em]">•••• {paymentMethod.last4}</span>
        <span className="num text-[12px] text-[#a1a1a6]">{paymentMethod.expires}</span>
      </div>
    </div>
  );
}

export function BillingView() {
  const [current, setCurrent] = useState(currentPlanId);
  const [switchTo, setSwitchTo] = useState<(typeof plans)[number] | null>(null);
  const plan = plans.find((p) => p.id === current)!;
  const scale = Math.max(plan.labels, projected) * 1.04;
  const overage = Math.max(0, projected - plan.labels);
  const lines = [
    { label: `${plan.name} plan, December`, amount: plan.price },
    { label: `Labels over ${n(plan.labels)} in November, estimate`, amount: overage * period.overagePerLabel },
  ];
  const total = lines.reduce((a, l) => a + l.amount, 0);

  return (
    <div className="enter">
      <PageHeader title="Billing" sub={`${plan.name} plan, billed monthly. Next payment ${nextInvoice.date}`} />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2" title="Labels this period" sub={`${period.start} to ${period.end}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="num font-mono text-[28px] leading-none">
              {n(labelsSoFar)}
              <span className="ml-2 text-[15px] text-muted">of {n(plan.labels)}</span>
            </p>
            <p className="text-[13px] text-fg-2">On pace for {n(projected)}</p>
          </div>
          <div className="relative mt-8">
            <div
              className="relative h-2 rounded-full bg-raised"
              role="meter"
              aria-label="Labels used this period"
              aria-valuemin={0}
              aria-valuemax={plan.labels}
              aria-valuenow={labelsSoFar}
            >
              <div className="absolute inset-y-0 left-0 rounded-full bg-line-strong" style={{ width: `${(projected / scale) * 100}%` }} />
              <div className="absolute inset-y-0 left-0 rounded-full bg-accent" style={{ width: `${(labelsSoFar / scale) * 100}%` }} />
            </div>
            <div className="absolute -top-2 bottom-[-8px] w-px bg-fg-2" style={{ left: `${(plan.labels / scale) * 100}%` }} aria-hidden="true" />
            <span
              className="absolute -top-6 -translate-x-full whitespace-nowrap pr-2 text-[12px] text-fg-2"
              style={{ left: `${(plan.labels / scale) * 100}%` }}
            >
              {n(plan.labels)} included
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[13px] text-fg-2">
            <span className="flex items-center gap-2">
              <Dot tone="accent" /> Used so far
            </span>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-line-strong" /> Expected by {period.end.replace(", 2026", "")}
            </span>
          </div>
          <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5">
            <div>
              <dt className="text-[13px] text-fg-2">Daily pace</dt>
              <dd className="num mt-1 font-mono text-[15px]">{n(dailyPace)}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-fg-2">Days left</dt>
              <dd className="num mt-1 font-mono text-[15px]">{daysLeft}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-fg-2">Expected over plan</dt>
              <dd className="num mt-1 font-mono text-[15px]">{overage > 0 ? n(overage) : "None"}</dd>
            </div>
          </dl>
          <p className="mt-4 text-[13px] text-muted">
            Labels over the plan cost {period.overagePerLabel * 100}p each. Nothing stops working
          </p>
        </Card>

        <section className="flex flex-col rounded-xl border border-line bg-card p-5" style={{ ["--notch" as string]: "var(--canvas)" }}>
          <h2 className="text-[15px] font-medium leading-5">Next invoice</h2>
          <p className="mt-1 text-[13px] text-fg-2">{nextInvoice.date}</p>
          <dl className="mt-4 flex flex-col gap-2 text-[14px]">
            {lines.map((l) => (
              <div key={l.label} className="flex justify-between gap-4">
                <dt className="text-fg-2">{l.label}</dt>
                <dd className="num font-mono">{money(l.amount)}</dd>
              </div>
            ))}
          </dl>
          <div className="perforation my-4" />
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-[14px] text-fg-2">Estimated total</span>
            <span className="num font-mono text-[20px]">{money(total)}</span>
          </div>
          <p className="mt-1 text-[12px] text-muted">Includes VAT at 20%</p>
          <p className="mt-auto pt-6 text-[13px] text-fg-2">
            Charged to {paymentMethod.brand} ending {paymentMethod.last4}
          </p>
        </section>
      </div>

      <h2 className="mb-3 mt-10 text-[15px] font-medium">Plans</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {plans.map((p) => {
          const isCurrent = p.id === current;
          return (
            <section
              key={p.id}
              aria-label={`${p.name} plan${isCurrent ? ", current" : ""}`}
              className={`flex flex-col rounded-xl border bg-card p-5 ${isCurrent ? "border-line-strong" : "border-line"}`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-[15px] font-medium">{p.name}</h3>
                {isCurrent && (
                  <span className="rounded bg-accent px-1.5 text-[12px] font-medium leading-5 text-on-accent">Current plan</span>
                )}
              </div>
              <p className="mt-3">
                <span className="num font-mono text-[28px] leading-none">${p.price}</span>
                <span className="ml-1 text-[13px] text-muted">a month</span>
              </p>
              <div className="perforation my-5" />
              <ul className="flex flex-1 flex-col gap-2 text-[14px] text-fg-2">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                disabled={isCurrent}
                onClick={() => setSwitchTo(p)}
                className={`${isCurrent ? btn.secondary : p.price > plan.price ? btn.primary : btn.secondary} mt-6 w-full disabled:cursor-default disabled:opacity-60`}
              >
                {isCurrent ? "Your plan" : p.price > plan.price ? `Upgrade to ${p.name}` : `Switch to ${p.name}`}
              </button>
            </section>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card title="Payment method" sub="Charged on the 1st of each month">
          <PaymentCard />
          <button type="button" className={`${btn.secondary} mt-5`}>
            Update card
          </button>
        </Card>

        <Card className="xl:col-span-2" flush title="Invoices">
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[560px] text-[14px]">
              <thead>
                <tr className="border-b border-line text-left text-[12px] text-muted">
                  <th scope="col" className="h-9 px-5 font-normal">Invoice</th>
                  <th scope="col" className="h-9 px-3 font-normal">Period</th>
                  <th scope="col" className="h-9 px-3 font-normal">Status</th>
                  <th scope="col" className="h-9 px-3 text-right font-normal">Amount</th>
                  <th scope="col" className="h-9 px-5"><span className="sr-only">Download</span></th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id} className="border-b border-line last:border-0">
                    <td className="h-12 px-5">
                      <span className="block font-mono text-[13px]">{inv.id}</span>
                    </td>
                    <td className="h-12 px-3 text-fg-2">{inv.period}</td>
                    <td className="h-12 px-3">
                      <span className="inline-flex items-center gap-2 text-fg-2">
                        <Dot tone="up" />
                        {inv.status}
                      </span>
                    </td>
                    <td className="num h-12 px-3 text-right font-mono text-[13px]">{money(inv.amount)}</td>
                    <td className="h-12 px-5 text-right">
                      <button type="button" className={btn.ghost} onClick={() => download(inv)} aria-label={`Download ${inv.id}`}>
                        <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Dialog open={!!switchTo} onClose={() => setSwitchTo(null)} title={`Switch to ${switchTo?.name}?`}>
        <p className="text-[14px] text-fg-2">
          {switchTo && switchTo.price > plan.price
            ? `You'll have ${n(switchTo.labels)} labels a month straight away, and pay the difference for the rest of November.`
            : `The change applies on ${nextInvoice.date}. Until then you keep ${n(plan.labels)} labels a month.`}
        </p>
        <p className="mt-3 text-[14px]">
          <span className="num font-mono">£{switchTo?.price}</span> <span className="text-muted">a month from then on</span>
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" className={btn.secondary} onClick={() => setSwitchTo(null)}>
            Cancel
          </button>
          <button
            type="button"
            className={btn.primary}
            onClick={() => {
              if (switchTo) setCurrent(switchTo.id);
              setSwitchTo(null);
            }}
          >
            Confirm
          </button>
        </div>
      </Dialog>
    </div>
  );
}
