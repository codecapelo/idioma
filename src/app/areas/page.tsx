import type { Metadata } from "next";
import { SectionsScreen } from "@/components/sections-screen";
import { accountsEnabled } from "@/lib/server/auth";
import { Gate } from "@/components/gate";

export const metadata: Metadata = { title: "Áreas | Dale" };

export default function Page() {
  return (
    <Gate accounts={accountsEnabled} place="areas" what="as áreas">
      <SectionsScreen kind="areas" accounts={accountsEnabled} />
    </Gate>
  );
}
