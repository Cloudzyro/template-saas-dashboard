import type { Metadata } from "next";
import Link from "next/link";
import { UsageChart } from "@/components/UsageChart";
import { Card, Dot, PageHeader } from "@/components/ui";
import { carriers, period, requests, stats } from "@/data/app";
import { n } from "@/lib/format";
import { dailyLabels } from "@/data/app";
import { labelsSoFar, projected } from "@/lib/usage";

export const metadata: Metadata = { title: { absolute: "Overview | Parcelry" } };

export default function Overview() {
  const maxCarrier = Math.max(...carriers.map((c) => c.labels));
  const carrierTotal = carriers.reduce((a, c) => a + c.labels, 0);

  return (
    <div className="enter">
      <PageHeader
        title="Overview"
        sub={`${period.label} billing period, day ${dailyLabels.length} of ${period.daysInPeriod}`}
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {stats.map((s) => (
          <section key={s.label} className="rounded-xl border border-line bg-card p-4 sm:p-5">
            <h2 className="text-[13px] text-fg-2">{s.label}</h2>
            <p className="num mt-3 font-mono text-[22px] leading-none sm:text-[28px]">{s.value ?? n(labelsSoFar)}</p>
            <p className="mt-3 text-[12px] leading-4 text-muted sm:text-[13px] sm:leading-5">
              <span className={s.good ? "text-up" : "text-down"}>{s.change}</span> {s.compare}
            </p>
          </section>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card
          className="xl:col-span-2"
          title="Labels created"
          sub={`Running total against the ${n(period.includedLabels)} included in your plan`}
          action={
            <div className="sm:text-right">
              <p className="num font-mono text-[20px] leading-6">{n(labelsSoFar)}</p>
              <p className="text-[12px] text-muted">On pace for {n(projected)}</p>
            </div>
          }
        >
          <UsageChart />
        </Card>

        <Card title="By carrier" sub="Labels this period">
          <ol className="flex flex-col gap-4">
            {carriers.map((c) => (
              <li key={c.name}>
                <div className="flex items-baseline justify-between gap-3 text-[14px]">
                  <span>{c.name}</span>
                  <span className="num font-mono text-[13px] text-fg-2">
                    {n(c.labels)}
                    <span className="ml-2 inline-block w-9 text-right text-muted">{Math.round((c.labels / carrierTotal) * 100)}%</span>
                  </span>
                </div>
                <div className="mt-2 h-1 rounded-full bg-raised">
                  <div className="h-1 rounded-full bg-fg-2" style={{ width: `${(c.labels / maxCarrier) * 100}%` }} />
                </div>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <Card
        className="mt-4"
        title="Recent API requests"
        sub="Last few minutes, all keys"
        flush
        action={
          <Link href="/api-keys/" className="text-[13px] text-fg-2 underline-offset-4 hover:text-fg hover:underline">
            Manage keys
          </Link>
        }
      >
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[640px] text-[14px]">
            <thead>
              <tr className="border-b border-line text-left text-[12px] text-muted">
                <th scope="col" className="h-9 px-5 font-normal">Time</th>
                <th scope="col" className="h-9 px-3 font-normal">Request</th>
                <th scope="col" className="h-9 px-3 font-normal">Status</th>
                <th scope="col" className="h-9 px-3 text-right font-normal">Duration</th>
                <th scope="col" className="h-9 px-5 font-normal">Key</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r, i) => (
                <tr key={i} className="border-b border-line last:border-0 hover:bg-raised/50">
                  <td className="num h-11 px-5 font-mono text-[13px] text-muted">{r.time}</td>
                  <td className="h-11 px-3 font-mono text-[13px]">
                    <span className="mr-2 inline-block w-10 text-fg-2">{r.method}</span>
                    {r.path}
                  </td>
                  <td className="h-11 px-3">
                    <span className="inline-flex items-center gap-2 font-mono text-[13px]">
                      <Dot tone={r.status < 400 ? "up" : "down"} />
                      {r.status}
                    </span>
                  </td>
                  <td className="num h-11 px-3 text-right font-mono text-[13px] text-fg-2">{r.ms} ms</td>
                  <td className="h-11 px-5 text-fg-2">{r.key}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
