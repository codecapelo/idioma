import type { Metadata } from "next";
import { PracticeHub } from "@/components/practice-hub";
import { accountsEnabled } from "@/lib/server/auth";
import { speechEnabled } from "@/lib/server/speech";

export const metadata: Metadata = { title: "Praticar | Dale" };

export default function Page() {
  return <PracticeHub accounts={accountsEnabled} speech={speechEnabled} />;
}
