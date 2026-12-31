import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonScreen } from "@/components/lesson-screen";
import { activeCourse, findLesson, listLessons } from "@/courses";
import { speechEnabled } from "@/lib/server/speech";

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
  if (!findLesson(activeCourse, id)) notFound();
  return <LessonScreen lessonId={id} speech={speechEnabled} />;
}
