import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Home } from "@/components/home";
import { activeCourse, allSections, findSection, isArea, isFree } from "@/courses";
import { accountsEnabled } from "@/lib/server/auth";
import { Gate } from "@/components/gate";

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
  const section = findSection(activeCourse, id);
  if (!section) notFound();
  // A chave recomeça a tela ao trocar de seção, para ela rolar até a lição certa.
  const screen = <Home key={id} accounts={accountsEnabled} sectionId={id} />;
  if (isFree(activeCourse, section)) return screen;
  return (
    <Gate
      accounts={accountsEnabled}
      place={isArea(activeCourse, section) ? "areas" : "learn"}
      what={`“${section.title}”`}
    >
      {screen}
    </Gate>
  );
}
