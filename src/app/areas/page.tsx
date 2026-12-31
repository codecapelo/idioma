import type { Metadata } from "next";
import { SectionsScreen } from "@/components/sections-screen";
import { accountsEnabled } from "@/lib/server/auth";

export const metadata: Metadata = { title: "Áreas | Dale" };

export default function Page() {
  return <SectionsScreen kind="areas" accounts={accountsEnabled} />;
}
