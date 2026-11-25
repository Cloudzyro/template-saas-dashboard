import type { Metadata } from "next";
import { BillingView } from "@/views/BillingView";

export const metadata: Metadata = { title: "Billing", description: "Plan, usage, payment method and invoices for your Parcelry organization." };

export default function Page() {
  return <BillingView />;
}
