import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideScreen } from "@/components/guide-screen";
import { activeCourse, isArea, isFree, listUnits } from "@/courses";
import { accountsEnabled } from "@/lib/server/auth";
import { Gate } from "@/components/gate";

export const dynamicParams = false;

export function generateStaticParams() {
  return listUnits(activeCourse).map(({ unit }) => ({ id: unit.id }));
}

const findUnit = (id: string) => listUnits(activeCourse).find(({ unit }) => unit.id === id);

export async function generateMetadata({ params }: PageProps<"/guia/[id]">): Promise<Metadata> {
  const unit = findUnit((await params).id)?.unit;
  return { title: unit ? `Guia: ${unit.title} | Dale` : "Dale" };
}

export default async function Page({ params }: PageProps<"/guia/[id]">) {
  const { id } = await params;
  const found = findUnit(id);
  if (!found) notFound();
  const { unit, section } = found;
  const screen = <GuideScreen unitId={id} accounts={accountsEnabled} />;
  if (isFree(activeCourse, section)) return screen;
  return (
    <Gate
      accounts={accountsEnabled}
      place={isArea(activeCourse, section) ? "areas" : "learn"}
      what={`o guia “${unit.title}”`}
    >
      {screen}
    </Gate>
  );
}
