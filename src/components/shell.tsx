"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { authClient } from "@/lib/auth-client";
import { dueCount } from "@/lib/progress";
import { useProgress } from "@/lib/store";
import { useNow } from "@/lib/use-now";
import { HomeIcon, PersonIcon, PracticeIcon } from "./icons";

type Place = "learn" | "account";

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
          <li>
            <Link
              href="/"
              className="nav-link"
              aria-current={place === "learn" ? "page" : undefined}
            >
              <span className="nav-icon" data-tint="cobalt">
                <HomeIcon size={28} />
              </span>
              Aprender
            </Link>
          </li>
          <li>
            <Link href="/praticar" className="nav-link">
              <span className="nav-icon" data-tint="tomato">
                <PracticeIcon size={28} />
                {due > 0 && (
                  <span className="badge">
                    {due > 99 ? "99+" : due}
                    <span className="sr-only"> para revisar</span>
                  </span>
                )}
              </span>
              Praticar
            </Link>
          </li>
          {accounts && (
            <li>
              <AccountLink current={place === "account"} />
            </li>
          )}
        </ul>
      </nav>
      {children}
    </div>
  );
}

function AccountLink({ current }: { current: boolean }) {
  const { data, isPending } = authClient.useSession();
  return (
    <Link href="/conta" className="nav-link" aria-current={current ? "page" : undefined}>
      <span className="nav-icon" data-tint="copper">
        <PersonIcon size={28} />
      </span>
      {data || isPending ? "Conta" : "Entrar"}
    </Link>
  );
}
