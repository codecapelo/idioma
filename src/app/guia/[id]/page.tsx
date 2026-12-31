import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideScreen } from "@/components/guide-screen";
import { activeCourse } from "@/courses";
import { accountsEnabled } from "@/lib/server/auth";

export const dynamicParams = false;

export function generateStaticParams() {
  return activeCourse.units.map((unit) => ({ id: unit.id }));
}

const findUnit = (id: string) => activeCourse.units.find((unit) => unit.id === id);

export async function generateMetadata({ params }: PageProps<"/guia/[id]">): Promise<Metadata> {
  const unit = findUnit((await params).id);
  return { title: unit ? `Guia: ${unit.title} | Dale` : "Dale" };
}

export default async function Page({ params }: PageProps<"/guia/[id]">) {
  const { id } = await params;
  if (!findUnit(id)) notFound();
  return <GuideScreen unitId={id} accounts={accountsEnabled} />;
}
