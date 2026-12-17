import type { Metadata } from "next";
import { SettingsView } from "@/views/SettingsView";

export const metadata: Metadata = { title: "Settings", description: "Organisation profile, webhooks and notifications." };

export default function Page() {
  return <SettingsView />;
}
