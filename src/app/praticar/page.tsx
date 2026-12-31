import type { Metadata } from "next";
import { PracticeScreen } from "@/components/practice-screen";

export const metadata: Metadata = { title: "Praticar | Dale" };

export default function Page() {
  return <PracticeScreen />;
}
