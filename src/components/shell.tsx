"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useAccount } from "@/lib/auth-client";
import { dueCount } from "@/lib/progress";
import { useProgress } from "@/lib/store";
import { useNow } from "@/lib/use-now";
import { AreasIcon, BookIcon, HomeIcon, PersonIcon, PracticeIcon } from "./icons";

export type Place = "learn" | "areas" | "grammar" | "practice" | "account";

/** Navegação ao lado no computador e embaixo no celular. */
export function Shell({
  place,
  accounts,
  children,
}: {
  place: Place;
  accounts: boolean;
  children: ReactNode;
}) {
  const progress = useProgress();
  const now = useNow();
  const due = progress ? dueCount(progress, now) : 0;
  return (
    <div className="shell">
      <nav className="nav" aria-label="Principal">
        <Link className="wordmark" href="/">
          Dale
        </Link>
        <ul>
          <NavItem href="/" current={place === "learn"} icon={<HomeIcon size={28} />}>
            Aprender
          </NavItem>
          <NavItem href="/areas" current={place === "areas"} icon={<AreasIcon size={28} />}>
            Áreas
          </NavItem>
          <NavItem href="/gramatica" current={place === "grammar"} icon={<BookIcon size={28} />}>
            Gramática
          </NavItem>
          <NavItem
            href="/praticar"
            current={place === "practice"}
            icon={
              <>
                <PracticeIcon size={28} />
                {due > 0 && (
                  <span className="badge">
                    {due > 99 ? "99+" : due}
                    <span className="sr-only"> para revisar</span>
                  </span>
                )}
              </>
            }
          >
            Praticar
          </NavItem>
          {accounts && <AccountItem current={place === "account"} />}
        </ul>
      </nav>
      {children}
    </div>
  );
}

function NavItem({
  href,
  current,
  icon,
  children,
}: {
  href: string;
  current: boolean;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <li>
      <Link href={href} className="nav-link" aria-current={current ? "page" : undefined}>
        <span className="nav-icon">{icon}</span>
        {children}
      </Link>
    </li>
  );
}

function AccountItem({ current }: { current: boolean }) {
  const { user, pending } = useAccount();
  return (
    <NavItem href="/conta" current={current} icon={<PersonIcon size={28} />}>
      {user || pending ? "Conta" : "Entrar"}
    </NavItem>
  );
}
