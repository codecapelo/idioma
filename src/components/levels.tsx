"use client";

import { useState, type CSSProperties } from "react";
import { LEVELS } from "@/courses/levels";
import { levelTotals } from "@/lib/profile";

const totals = levelTotals();

/**
 * Os seis níveis como uma fileira de azulejos, que se enchem de tinta conforme as lições são
 * feitas. Tocar num deles explica o que a pessoa consegue fazer ali.
 */
export function LevelWall({ done, current }: { done?: Record<string, number>; current?: string }) {
  const [chosen, setChosen] = useState<string | null>(null);
  const shown = LEVELS.find((level) => level.id === (chosen ?? current)) ?? LEVELS[0];
  return (
    <div className="levels">
      <div className="level-row" role="group" aria-label="Níveis">
        {LEVELS.map(({ id, name }) => {
          const count = done?.[id] ?? 0;
          const share = done ? count / totals[id] : 1;
          return (
            <button
              key={id}
              type="button"
              className="level-tile"
              data-here={id === current}
              data-dark={share > 0.55}
              aria-pressed={id === shown.id}
              style={{ "--share": `${Math.round(share * 100)}%` } as CSSProperties}
              onClick={() => setChosen(id)}
            >
              {id}
              <span className="sr-only">
                , {name}
                {done && `, ${count} de ${totals[id]} lições`}
              </span>
            </button>
          );
        })}
      </div>
      <div className="level-text" aria-live="polite">
        <h3>
          {shown.id}, {shown.name.toLowerCase()}
        </h3>
        <p>{shown.can}</p>
        {done && (
          <p>
            {done[shown.id] ?? 0} de {totals[shown.id]} lições feitas
          </p>
        )}
      </div>
    </div>
  );
}
