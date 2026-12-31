import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PracticeScreen, type Mode } from "@/components/practice-screen";
import { WordsScreen } from "@/components/words-screen";
import { accountsEnabled } from "@/lib/server/auth";
import { speechEnabled } from "@/lib/server/speech";

const MODES: Record<string, { title: string; mode: Mode | null }> = {
  revisao: { title: "Revisão", mode: "review" },
  fala: { title: "Treino de fala", mode: "speak" },
  escuta: { title: "Treino de escuta", mode: "listen" },
  escrita: { title: "Treino de escrita", mode: "write" },
  palavras: { title: "Suas palavras", mode: null },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(MODES).map((modo) => ({ modo }));
}

export async function generateMetadata({
  params,
}: PageProps<"/praticar/[modo]">): Promise<Metadata> {
  return { title: `${MODES[(await params).modo]?.title ?? "Praticar"} | Dale` };
}

export default async function Page({ params }: PageProps<"/praticar/[modo]">) {
  const { modo } = await params;
  const found = MODES[modo];
  if (!found || (found.mode === "speak" && !speechEnabled)) notFound();
  if (!found.mode) return <WordsScreen accounts={accountsEnabled} />;
  return <PracticeScreen mode={found.mode} />;
}
