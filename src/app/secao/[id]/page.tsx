import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Home } from "@/components/home";
import { activeCourse, allSections, findSection } from "@/courses";
import { accountsEnabled } from "@/lib/server/auth";

export const dynamicParams = false;

export function generateStaticParams() {
  return allSections(activeCourse).map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/secao/[id]">): Promise<Metadata> {
  const section = findSection(activeCourse, (await params).id);
  return { title: section ? `${section.title} | Dale` : "Dale" };
}

export default async function Page({ params }: PageProps<"/secao/[id]">) {
  const { id } = await params;
  if (!findSection(activeCourse, id)) notFound();
  // A chave recomeça a tela ao trocar de seção, para ela rolar até a lição certa.
  return <Home key={id} accounts={accountsEnabled} sectionId={id} />;
}
