import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonScreen } from "@/components/lesson-screen";
import { activeCourse, findLesson, isArea, isFree, listLessons } from "@/courses";
import { accountsEnabled } from "@/lib/server/auth";
import { speechEnabled } from "@/lib/server/speech";
import { Gate } from "@/components/gate";

export const dynamicParams = false;

export function generateStaticParams() {
  return listLessons(activeCourse).map((ref) => ({ id: ref.lesson.id }));
}

export async function generateMetadata({ params }: PageProps<"/licao/[id]">): Promise<Metadata> {
  const ref = findLesson(activeCourse, (await params).id);
  return { title: ref ? `${ref.lesson.title} | Dale` : "Dale" };
}

export default async function Page({ params }: PageProps<"/licao/[id]">) {
  const { id } = await params;
  const ref = findLesson(activeCourse, id);
  if (!ref) notFound();
  const screen = <LessonScreen lessonId={id} speech={speechEnabled} />;
  if (isFree(activeCourse, ref.section)) return screen;
  return (
    <Gate
      accounts={accountsEnabled}
      place={isArea(activeCourse, ref.section) ? "areas" : "learn"}
      what={`a lição “${ref.lesson.title}”`}
    >
      {screen}
    </Gate>
  );
}
