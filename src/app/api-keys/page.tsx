import type { Metadata } from "next";
import { KeysView } from "@/views/KeysView";

export const metadata: Metadata = { title: "API keys", description: "Create, copy and revoke Parcelry API keys." };

export default function Page() {
  return <KeysView />;
}
