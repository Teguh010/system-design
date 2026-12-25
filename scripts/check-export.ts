import { readFileSync } from 'node:fs';
import { allLessons } from '../src/course.ts';
import { enrichGlossary } from '../src/glossary/enrich.ts';
import { routing } from '../src/i18n/routing.ts';
import { localize } from '../src/lessons/localize.ts';

let count = 0;
for (const locale of routing.locales) {
  for (const { id, lesson: source } of allLessons) {
    if (!source) continue;
    const lesson = await localize(source, locale);
    for (const [index, step] of lesson.steps.entries()) {
      const file = new URL(`../out/${locale}/lessons/${id}/${index + 1}/index.html`, import.meta.url);
      const html = readFileSync(file, 'utf8');
      const heading = `<h2><span>${enrichGlossary(step.title)}</span></h2>`;
      if (!html.includes(`<html lang="${locale}"`) || !html.includes(heading)) {
        throw new Error(`Missing localized lesson content in ${file.pathname}`);
      }
      count++;
    }
  }
}
console.log(`OK — ${count} localized lesson pages`);
