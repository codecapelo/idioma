import type { Tint } from "@/lib/people";
import { PersonIcon } from "./icons";

export function Avatar({ tint, size = 48 }: { tint: Tint; size?: number }) {
  return (
    <span className="avatar" data-tint={tint} style={{ width: size, height: size }}>
      <PersonIcon size={Math.round(size * 0.72)} />
    </span>
  );
}
