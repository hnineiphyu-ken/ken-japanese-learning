const contentModules = import.meta.glob([
  '../data/content/n5/lesson-*.js',
  '../data/content/n4/lesson-*.js',
]);

const exerciseModules = import.meta.glob([
  '../data/exercises/n5/lesson-*.js',
  '../data/exercises/n4/lesson-*.js',
]);

function resolveLevelAndLesson(isN4, lessonNum) {
  const num = Number(lessonNum);
  const level = isN4 || num >= 26 ? 'n4' : 'n5';
  return { level, num };
}

/**
 * Dynamically load coursework content (bunkei, reibun, grammar, kaiwa) for a single lesson.
 */
export async function loadLessonContent(isN4, lessonNum) {
  const { level, num } = resolveLevelAndLesson(isN4, lessonNum);
  const loader = contentModules[`../data/content/${level}/lesson-${num}.js`];
  if (!loader) return null;
  const mod = await loader();
  return mod?.default || null;
}

/**
 * Dynamically load practice exercises (renshuu A/B/C, mondai) for a single lesson.
 */
export async function loadLessonExercises(lessonNum) {
  const { level, num } = resolveLevelAndLesson(false, lessonNum);
  const loader = exerciseModules[`../data/exercises/${level}/lesson-${num}.js`];
  if (!loader) return null;
  const mod = await loader();
  return mod?.default || null;
}
