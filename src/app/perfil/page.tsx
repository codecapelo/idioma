import type { Metadata } from "next";
import { ProfileScreen } from "@/components/profile-screen";
import { accountsEnabled } from "@/lib/server/auth";

export const metadata: Metadata = { title: "Seu perfil | Dale" };

export default function Page() {
  return <ProfileScreen accounts={accountsEnabled} />;
}
