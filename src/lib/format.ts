const int = new Intl.NumberFormat("en-GB");
const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: 2 });

export const n = (v: number) => int.format(v);
export const money = (v: number) => gbp.format(v);
export const compact = (v: number) => (v >= 1000 ? `${int.format(Math.round(v / 1000))}k` : int.format(v));
export const mask = (key: string) => `${key.slice(0, 9)}${"•".repeat(12)}${key.slice(-4)}`;
