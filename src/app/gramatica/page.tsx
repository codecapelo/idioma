import type { Metadata } from "next";
import { GrammarScreen } from "@/components/grammar-screen";
import { accountsEnabled } from "@/lib/server/auth";

export const metadata: Metadata = { title: "Gramática e escrita | Dale" };

export default function Page() {
  return <GrammarScreen accounts={accountsEnabled} />;
}
