import { spanish } from "./es/index.ts";
import type { Course, Lesson, Scene, Section, Sentence, Topic, Unit, Word } from "./types.ts";

/** Para adicionar um idioma: crie a pasta do curso e inclua-o aqui. */
export const courses: Course[] = [spanish];

export const activeCourse = courses[0];

export type LessonRef = { lesson: Lesson; unit: Unit; section: Section; indexInUnit: number };

export type UnitRef = {
  unit: Unit;
  section: Section;
  /** Posição entre todas as unidades. */ index: number;
};

export const allSections = (course: Course) => [...course.sections, ...course.areas];

/** Dá para experimentar sem conta: só a primeira seção. */
export const isFree = (course: Course, section: Section) => section === course.sections[0];

export const isArea = (course: Course, section: Section) => course.areas.includes(section);

export function listUnits(course: Course): UnitRef[] {
  return allSections(course)
    .flatMap((section) => section.units.map((unit) => ({ unit, section })))
    .map((ref, index) => ({ ...ref, index }));
}

export const lessonIds = (sections: Section[]) =>
  sections.flatMap((section) => section.units.flatMap((unit) => unit.lessons.map((l) => l.id)));

export function listLessons(course: Course): LessonRef[] {
  return listUnits(course).flatMap(({ unit, section }) =>
    unit.lessons.map((lesson, indexInUnit) => ({ lesson, unit, section, indexInUnit })),
  );
}

export function findLesson(course: Course, id: string): LessonRef | undefined {
  return listLessons(course).find((ref) => ref.lesson.id === id);
}

export const findSection = (course: Course, id: string) =>
  allSections(course).find((section) => section.id === id);

export const findTopic = (course: Course, id: string): Topic | undefined =>
  course.topics.find((topic) => topic.id === id);

/** Tudo o que tem frases para treinar. Os assuntos de gramática não têm lista de palavras. */
export type Source = { id: string; words: Word[]; sentences: Sentence[]; scene?: Scene };

export const listSources = (course: Course): Source[] => [
  ...listLessons(course).map((ref) => ref.lesson),
  ...course.topics.map(({ id, sentences }) => ({ id, words: [], sentences })),
];
