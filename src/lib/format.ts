const int = new Intl.NumberFormat("en-US");
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });

export const n = (v: number) => int.format(v);
export const money = (v: number) => usd.format(v);
export const compact = (v: number) => (v >= 1000 ? `${int.format(Math.round(v / 1000))}k` : int.format(v));
export const mask = (key: string) => `${key.slice(0, 9)}${"•".repeat(12)}${key.slice(-4)}`;
