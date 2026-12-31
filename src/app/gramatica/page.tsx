import type { Metadata } from "next";
import { GrammarScreen } from "@/components/grammar-screen";
import { accountsEnabled } from "@/lib/server/auth";
import { Gate } from "@/components/gate";

export const metadata: Metadata = { title: "Gramática e escrita | Dale" };

export default function Page() {
  return (
    <Gate accounts={accountsEnabled} place="grammar" what="a gramática">
      <GrammarScreen accounts={accountsEnabled} />
    </Gate>
  );
}
