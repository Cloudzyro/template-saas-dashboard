import { dailyLabels, period } from "@/data/app";

export const labelsSoFar = dailyLabels.reduce((a, b) => a + b, 0);

// Pace from the last seven days, carried to the end of the period
const lastWeek = dailyLabels.slice(-7);
export const dailyPace = Math.round(lastWeek.reduce((a, b) => a + b, 0) / lastWeek.length);
export const daysLeft = period.daysInPeriod - dailyLabels.length;
export const projected = labelsSoFar + dailyPace * daysLeft;
export const projectedOverage = Math.max(0, projected - period.includedLabels);

export const cumulative = dailyLabels.reduce<number[]>((acc, n) => {
  acc.push((acc.at(-1) ?? 0) + n);
  return acc;
}, []);
