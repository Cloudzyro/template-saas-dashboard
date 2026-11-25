"use client";

import { useEffect, useRef, useState } from "react";
import { dailyLabels, period } from "@/data/app";
import { compact, n } from "@/lib/format";
import { cumulative, projected } from "@/lib/usage";

const H = 300;
const PAD = { top: 20, right: 16, bottom: 28, left: 44 };

export function UsageChart() {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(760);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const quota = period.includedLabels;
  const yMax = Math.ceil((Math.max(quota, projected) * 1.1) / 15000) * 15000;
  const days = period.daysInPeriod;
  const x = (day: number) => PAD.left + ((day - 1) / (days - 1)) * (w - PAD.left - PAD.right);
  const y = (v: number) => PAD.top + (1 - v / yMax) * (H - PAD.top - PAD.bottom);

  const pts = cumulative.map((v, i) => [x(i + 1), y(v)] as const);
  const line = pts.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`).join("");
  const area = `${line}L${x(cumulative.length).toFixed(1)},${y(0)}L${x(1)},${y(0)}Z`;
  const last = pts[pts.length - 1];
  const ticks = Array.from({ length: yMax / 15000 + 1 }, (_, i) => i * 15000);
  const xTicks = [1, 8, 15, 22, 29];

  function onMove(e: React.PointerEvent<SVGRectElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - r.left + PAD.left;
    const day = Math.round(((px - PAD.left) / (w - PAD.left - PAD.right)) * (days - 1)) + 1;
    setHover(Math.min(Math.max(day, 1), cumulative.length));
  }

  return (
    <div ref={box} className="relative">
      <svg width={w} height={H} role="img" aria-label={`Labels created so far: ${n(cumulative.at(-1)!)} of ${n(quota)} included`} className="block">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.left} x2={w - PAD.right} y1={y(t)} y2={y(t)} stroke="var(--grid)" />
            <text x={PAD.left - 10} y={y(t)} dy="0.32em" textAnchor="end" className="fill-muted font-mono text-[11px]">
              {compact(t)}
            </text>
          </g>
        ))}
        {xTicks.map((d) => (
          <text key={d} x={x(d)} y={H - 8} textAnchor="middle" className="fill-muted font-mono text-[11px]">
            Nov {d}
          </text>
        ))}

        {/* Included in the plan */}
        <line x1={PAD.left} x2={w - PAD.right} y1={y(quota)} y2={y(quota)} stroke="var(--fg-2)" strokeDasharray="4 4" />
        <text x={PAD.left + 4} y={y(quota) - 8} className="fill-fg-2 text-[12px]">
          Included {n(quota)}
        </text>

        <path d={area} fill="var(--accent-ink)" opacity="0.08" />
        <path d={line} fill="none" stroke="var(--accent-ink)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />

        {/* Pace to the end of the period */}
        <path
          d={`M${last[0]},${last[1]}L${x(days)},${y(projected)}`}
          fill="none"
          stroke="var(--muted)"
          strokeWidth="1.5"
          strokeDasharray="2 4"
          strokeLinecap="round"
        />
        <circle cx={x(days)} cy={y(projected)} r="3" fill="var(--muted)" />
        <circle cx={last[0]} cy={last[1]} r="4.5" fill="var(--card)" stroke="var(--accent-ink)" strokeWidth="2" />

        {hover && (
          <g pointerEvents="none">
            <line x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={y(0)} stroke="var(--line-strong)" />
            <circle cx={x(hover)} cy={y(cumulative[hover - 1])} r="3.5" fill="var(--accent-ink)" />
          </g>
        )}
        <rect
          x={PAD.left}
          y={PAD.top}
          width={Math.max(0, w - PAD.left - PAD.right)}
          height={H - PAD.top - PAD.bottom}
          fill="transparent"
          onPointerMove={onMove}
          onPointerLeave={() => setHover(null)}
        />
      </svg>

      {hover && (
        <div
          className="pointer-events-none absolute top-2 w-[168px] rounded-lg border border-line-strong bg-card px-3 py-2 text-[12px] shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
          style={{ left: Math.min(Math.max(x(hover) - 84, 0), w - 168) }}
        >
          <p className="text-fg-2">November {hover}</p>
          <p className="mt-1 flex justify-between gap-2">
            <span className="text-muted">That day</span>
            <span className="num font-mono">{n(dailyLabels[hover - 1])}</span>
          </p>
          <p className="flex justify-between gap-2">
            <span className="text-muted">Period total</span>
            <span className="num font-mono">{n(cumulative[hover - 1])}</span>
          </p>
        </div>
      )}

      <table className="sr-only">
        <caption>Labels created per day in November 2026</caption>
        <thead>
          <tr>
            <th>Day</th>
            <th>Labels</th>
            <th>Period total</th>
          </tr>
        </thead>
        <tbody>
          {dailyLabels.map((v, i) => (
            <tr key={i}>
              <td>November {i + 1}</td>
              <td>{v}</td>
              <td>{cumulative[i]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
