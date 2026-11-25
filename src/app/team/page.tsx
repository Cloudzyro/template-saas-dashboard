import type { Metadata } from "next";
import { TeamView } from "@/views/TeamView";

export const metadata: Metadata = { title: "Team", description: "Members, roles and invitations for your Parcelry organization." };

export default function Page() {
  return <TeamView />;
}
