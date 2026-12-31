import { activeCourse, isArea, listUnits, type UnitRef } from "@/courses";
import type { Section } from "@/courses/types";
import type { Scene } from "./mascot";

const LOOKS: { tint: string; scene: Scene }[] = [
  { tint: "cobalt", scene: "wave" },
  { tint: "tomato", scene: "coffee" },
  { tint: "copper", scene: "family" },
  { tint: "bougainvillea", scene: "map" },
];

const look = (index: number) => LOOKS[index % LOOKS.length];

/** Cor, cena e azulejo de cada unidade, iguais na trilha e no guia. */
export const unitLook = ({ index, section }: UnitRef) => ({
  tint: look(index).tint,
  scene: section.scene ?? look(index).scene,
  motif: index % LOOKS.length,
});

export function sectionLook(section: Section) {
  const list = isArea(activeCourse, section) ? activeCourse.areas : activeCourse.sections;
  const { tint, scene } = look(list.indexOf(section));
  return { tint, scene: section.scene ?? scene };
}

export const unitRefs = listUnits(activeCourse);

/** Endereço da unidade dentro da trilha. */
export const unitAnchor = (unitId: string) => `unidade-${unitId}`;

export const unitHref = ({ unit, section }: UnitRef) =>
  `/secao/${section.id}#${unitAnchor(unit.id)}`;
