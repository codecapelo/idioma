import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PersonScreen } from "@/components/profile-screen";
import { accountsEnabled } from "@/lib/server/auth";

export const metadata: Metadata = { title: "Perfil | Dale" };

export default async function Page({ params }: PageProps<"/perfil/[id]">) {
  if (!accountsEnabled) notFound();
  const { id } = await params;
  return <PersonScreen key={id} id={id} />;
}
