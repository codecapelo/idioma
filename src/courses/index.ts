import { spanish } from "./es.ts";
import type { Course, Lesson, Unit } from "./types.ts";

/** Para adicionar um idioma: crie o arquivo do curso e inclua-o aqui. */
export const courses: Course[] = [spanish];

export const activeCourse = courses[0];

export type LessonRef = { lesson: Lesson; unit: Unit; indexInUnit: number };

export function listLessons(course: Course): LessonRef[] {
  return course.units.flatMap((unit) =>
    unit.lessons.map((lesson, indexInUnit) => ({ lesson, unit, indexInUnit })),
  );
}

export function findLesson(course: Course, id: string): LessonRef | undefined {
  return listLessons(course).find((ref) => ref.lesson.id === id);
}
