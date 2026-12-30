import { getCollection, getEntry } from 'astro:content';

// Los borradores (publish: false) solo se ven en desarrollo o con SHOW_DRAFTS=1.
export const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';
export const pending = (v?: unknown) => !v || String(v).startsWith('TODO');

export async function getProjects() {
  const all = await getCollection('projects', ({ data }) =>
    !pending(data.title) && !pending(data.summary) && (data.publish || showDrafts));
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getHome() {
  return (await getEntry('pages', 'home'))!.data as Record<string, string>;
}
