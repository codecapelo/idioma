import type { Scene } from "./mascot";

const LOOKS: { tint: string; scene: Scene }[] = [
  { tint: "cobalt", scene: "wave" },
  { tint: "tomato", scene: "coffee" },
  { tint: "copper", scene: "family" },
  { tint: "bougainvillea", scene: "map" },
];

/** Cor e cena de cada unidade, iguais na trilha e no guia. */
export const unitLook = (index: number) => LOOKS[index % LOOKS.length];

/** Endereço da unidade dentro da trilha. */
export const unitAnchor = (unitId: string) => `unidade-${unitId}`;
