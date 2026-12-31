"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { activeCourse } from "@/courses";
import { useAccess } from "@/lib/auth-client";
import { MascotScene } from "./mascot";
import { Shell, type Place } from "./shell";
import { SignIn } from "./sign-in";

/** Pede conta para abrir o que está dentro. Depois de entrar, a mesma página já mostra o conteúdo. */
export function Gate({
  accounts,
  place,
  what,
  children,
}: {
  accounts: boolean;
  place: Place;
  /** O que se quer abrir, para completar "Entre para abrir…". */
  what: string;
  children: ReactNode;
}) {
  const access = useAccess(accounts);
  if (access === "open") return children;
  if (access === "waiting") return <div className="loading" aria-busy="true" />;
  return (
    <Shell place={place} accounts={accounts}>
      <main className="account">
        <MascotScene scene="wave" size={150} />
        <div className="gate-head">
          <h1>Entre para abrir {what}</h1>
          <p>
            A conta é gratuita e guarda seu progresso. Sem ela, a{" "}
            <Link href={`/secao/${activeCourse.sections[0].id}`}>seção 1</Link> continua aberta.
          </p>
        </div>
        <SignIn />
      </main>
    </Shell>
  );
}
