import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicScreen } from "@/components/grammar-screen";
import { activeCourse, findTopic } from "@/courses";
import { accountsEnabled } from "@/lib/server/auth";

export const dynamicParams = false;

export function generateStaticParams() {
  return activeCourse.topics.map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/gramatica/[id]">): Promise<Metadata> {
  const topic = findTopic(activeCourse, (await params).id);
  return { title: topic ? `${topic.title} | Dale` : "Dale" };
}

export default async function Page({ params }: PageProps<"/gramatica/[id]">) {
  const { id } = await params;
  if (!findTopic(activeCourse, id)) notFound();
  return <TopicScreen topicId={id} accounts={accountsEnabled} />;
}
