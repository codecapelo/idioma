"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { activeCourse, findLesson, findSection } from "@/courses";
import type { Tint } from "@/lib/people";
import {
  achievements,
  DIVISIONS,
  league,
  LEAGUE_XP,
  liveStreak,
  type AchievementId,
  type Stats,
} from "@/lib/profile";
import { plural } from "./home";
import {
  BoltIcon,
  BookIcon,
  CardsIcon,
  FlameIcon,
  PersonIcon,
  PodiumIcon,
  ShieldIcon,
  TilesIcon,
} from "./icons";
import { LevelWall } from "./levels";

export function Avatar({ tint, size = 48 }: { tint: Tint; size?: number }) {
  return (
    <span className="avatar" data-tint={tint} style={{ width: size, height: size }}>
      <PersonIcon size={Math.round(size * 0.72)} />
    </span>
  );
}

const number = (n: number) => n.toLocaleString("pt-BR");

/** "hoje", "ontem" ou "há 3 dias", pela data local de quem olha. */
export function whenDay(day: string, now: number): string {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const days = Math.round((today.getTime() - new Date(`${day}T00:00:00`).getTime()) / 86_400_000);
  if (days <= 0) return "hoje";
  return days === 1 ? "ontem" : `há ${days} dias`;
}

export const lessonTitle = (id: string) => findLesson(activeCourse, id)?.lesson.title ?? null;

/** Onde a pessoa está na trilha e quanto já fez de cada nível. */
export function LevelCard({ stats, action }: { stats: Stats; action?: ReactNode }) {
  const section = findSection(activeCourse, stats.section) ?? activeCourse.sections[0];
  return (
    <section className="profile-block" aria-labelledby="nivel">
      <h2 id="nivel">Nível {stats.level}</h2>
      <p>
        Estudando a seção {activeCourse.sections.indexOf(section) + 1} de{" "}
        {activeCourse.sections.length}, “{section.title}”.
      </p>
      <LevelWall key={stats.level} done={stats.levels} current={stats.level} />
      {action}
    </section>
  );
}

function Figure({
  icon,
  tint,
  value,
  label,
  flag,
  off = false,
}: {
  icon: ReactNode;
  tint: string;
  value: string;
  label: string;
  flag?: string;
  off?: boolean;
}) {
  return (
    <div data-tint={tint} data-off={off}>
      {icon}
      <dt>{label}</dt>
      <dd>{value}</dd>
      {flag && <span className="figure-flag">{flag}</span>}
    </div>
  );
}

export function Figures({
  stats,
  xp,
  weeks,
  podiums,
  now,
  mine = false,
}: {
  stats: Stats;
  xp: number;
  weeks: Record<string, number>;
  /** null quando não há conta e, por isso, não há com quem comparar. */
  podiums: number | null;
  now: number;
  mine?: boolean;
}) {
  const days = liveStreak(stats, now);
  const { division, weeks: stay, xp: week } = league(weeks, now);
  const next = DIVISIONS[division + 1];
  return (
    <section className="profile-block" aria-labelledby="estatisticas">
      <h2 id="estatisticas">Estatísticas</h2>
      <dl className="figures">
        <Figure
          icon={<FlameIcon size={30} />}
          tint="flame"
          off={days === 0}
          value={number(days)}
          label={days === 1 ? "Dia seguido" : "Dias seguidos"}
        />
        <Figure icon={<BoltIcon size={30} />} tint="bolt" value={number(xp)} label="Total de XP" />
        <Figure
          icon={<ShieldIcon size={32} division={division} />}
          tint="cobalt"
          value={DIVISIONS[division]}
          label="Divisão"
          flag={plural(stay, "semana", "semanas")}
        />
        <Figure
          icon={<PodiumIcon size={32} />}
          tint="copper"
          off={!podiums}
          value={number(podiums ?? 0)}
          label={podiums === 1 ? "Pódio" : "Pódios"}
        />
        <Figure
          icon={<TilesIcon size={30} />}
          tint="cobalt"
          off={stats.lessons === 0}
          value={number(stats.lessons)}
          label={stats.lessons === 1 ? "Lição feita" : "Lições feitas"}
        />
        <Figure
          icon={<CardsIcon size={30} />}
          tint="bougainvillea"
          off={stats.words === 0}
          value={number(stats.words)}
          label={stats.words === 1 ? "Palavra dominada" : "Palavras dominadas"}
        />
      </dl>
      {mine && (
        <p className="profile-note">
          {!next
            ? "Você está na divisão mais alta. Estude toda semana para ficar nela."
            : week >= LEAGUE_XP
              ? `Você fez ${number(week)} XP nesta semana e sobe para ${next} na segunda-feira.`
              : `Faltam ${LEAGUE_XP - week} XP até domingo para subir para ${next}. Uma semana sem estudar desce uma divisão.`}{" "}
          Pódio é ficar entre os três com mais XP numa semana em que pelo menos quatro contas
          estudaram.
        </p>
      )}
    </section>
  );
}

const MEDALS: Record<AchievementId, { tint: string; icon: ReactNode }> = {
  brasa: { tint: "tomato", icon: <FlameIcon size={38} /> },
  cabeca: { tint: "copper", icon: <BoltIcon size={36} /> },
  azulejista: { tint: "cobalt", icon: <TilesIcon size={34} /> },
  memoria: { tint: "bougainvillea", icon: <CardsIcon size={36} /> },
  regras: { tint: "ink", icon: <BookIcon size={36} /> },
  subida: { tint: "orange", icon: <ShieldIcon size={36} /> },
};

export function Medals({
  stats,
  xp,
  weeks,
  now,
}: {
  stats: Stats;
  xp: number;
  weeks: Record<string, number>;
  now: number;
}) {
  const list = achievements(stats, xp, league(weeks, now).division);
  return (
    <section className="profile-block" aria-labelledby="conquistas">
      <h2 id="conquistas">Conquistas</h2>
      <ul className="medals">
        {list.map((item) => (
          <li key={item.id}>
            <span
              className="medal"
              data-tint={MEDALS[item.id].tint}
              data-off={item.level === 0}
              aria-hidden="true"
            >
              {MEDALS[item.id].icon}
              {item.level > 0 && <span>Nível {item.level}</span>}
            </span>
            <div>
              <h3>{item.title}</h3>
              <p className="medal-count">
                {item.complete ? "Completa" : `${number(item.value)}/${number(item.goal)}`}
              </p>
              <progress
                max={item.goal}
                value={Math.min(item.value, item.goal)}
                aria-label={item.title}
              />
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PersonLink({
  person,
  children,
}: {
  person: { id: string; name: string; tint: Tint };
  children: ReactNode;
}) {
  return (
    <Link className="person-link" href={`/perfil/${person.id}`}>
      <Avatar tint={person.tint} />
      <span>
        <b>{person.name}</b>
        <span>{children}</span>
      </span>
    </Link>
  );
}
