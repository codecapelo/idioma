import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AccountScreen } from "@/components/account-screen";
import { accountsEnabled } from "@/lib/server/auth";

export const metadata: Metadata = { title: "Sua conta | Dale" };

export default function Page() {
  if (!accountsEnabled) notFound();
  return <AccountScreen />;
}
