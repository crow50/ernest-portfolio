import { getCollection } from 'astro:content';

// Same files the notes collection loads (see content.config.ts). Literal, since
// import.meta.glob needs one. Used only to know whether any note exists yet.
const noteFiles = import.meta.glob(['/src/content/notes/**/*.md', '!/src/content/notes/**/_*.md']);

/** Notes, newest first. */
export async function getNotes() {
  // getCollection warns on every call while the collection is empty, so skip
  // it until the first note exists.
  if (Object.keys(noteFiles).length === 0) return [];
  const notes = await getCollection('notes');
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
