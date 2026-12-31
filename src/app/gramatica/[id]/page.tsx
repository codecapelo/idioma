import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicScreen } from "@/components/grammar-screen";
import { activeCourse, findTopic } from "@/courses";
import { accountsEnabled } from "@/lib/server/auth";
import { Gate } from "@/components/gate";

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
  const topic = findTopic(activeCourse, id);
  if (!topic) notFound();
  return (
    <Gate accounts={accountsEnabled} place="grammar" what={`“${topic.title}”`}>
      <TopicScreen topicId={id} accounts={accountsEnabled} />
    </Gate>
  );
}
