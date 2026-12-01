/**
 * Content access layer. Every page reads content through these functions only.
 * These functions are synchronous on purpose: the web build pre-renders every page to HTML,
 * so the content must be available at build time. To use a real CMS (e.g. WordPress), write a
 * build step that downloads stories into a JSON snapshot, and have all() read that snapshot.
 * Keep the signatures and no screen needs to change.
 */
import { SAMPLE_STORIES } from './sample-data';
import type { Page, Story } from './types';
import type { PlaceSlug, SectionSlug } from './sections';

const PER_PAGE = 10;

function all(): Story[] {
  return [...SAMPLE_STORIES].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
}

function paginate<T>(items: T[], page: number, perPage = PER_PAGE): Page<T> {
  const pages = Math.max(1, Math.ceil(items.length / perPage));
  const p = Math.min(Math.max(1, page), pages);
  return { items: items.slice((p - 1) * perPage, p * perPage), page: p, pages, total: items.length };
}

export function getAllStories() {
  return all();
}

export function getStory(section: string, slug: string) {
  return all().find((s) => s.section === section && s.slug === slug);
}

export function getSectionStories(section: SectionSlug, page = 1) {
  return paginate(all().filter((s) => s.section === section), page);
}

export function getPlaceStories(place: PlaceSlug, page = 1) {
  return paginate(all().filter((s) => s.places.includes(place)), page);
}

export function getRelated(story: Story, n = 3) {
  const list = all().filter((s) => s.id !== story.id);
  const samePlace = list.filter((s) => s.places.some((p) => story.places.includes(p)));
  const sameSection = list.filter((s) => s.section === story.section);
  const seen = new Set<string>();
  return [...samePlace, ...sameSection, ...list].filter((s) => (seen.has(s.id) ? false : (seen.add(s.id), true))).slice(0, n);
}

export function getAdjacent(story: Story) {
  const list = all().filter((s) => s.section === story.section);
  const i = list.findIndex((s) => s.id === story.id);
  return { newer: i > 0 ? list[i - 1] : undefined, older: i >= 0 && i < list.length - 1 ? list[i + 1] : undefined };
}

export function searchStories(q: string, page = 1) {
  const needle = q.trim().toLowerCase();
  if (!needle) return paginate<Story>([], 1);
  const hits = all().filter((s) => {
    const hay = [s.title, s.standfirst, s.tags.join(' '), s.body.map((b) => ('text' in b ? b.text : '')).join(' ')].join(' ').toLowerCase();
    return hay.includes(needle);
  });
  return paginate(hits, page);
}

export function getHome() {
  const list = all();
  const lead = list.find((s) => s.featured === 'lead') ?? list[0];
  const picks = list.filter((s) => s.featured === 'secondary').slice(0, 3);
  const used = new Set([lead.id, ...picks.map((s) => s.id)]);
  const bySection = (sec: SectionSlug, n: number) => list.filter((s) => s.section === sec).slice(0, n);
  const byPlace = (['kakdwip', 'namkhana', 'sagar', 'bakkhali'] as PlaceSlug[]).map((place) => ({
    place,
    stories: list.filter((s) => s.places.includes(place) && s.id !== lead.id).slice(0, 3),
  }));
  return {
    breaking: list.find((s) => s.breaking),
    lead,
    picks,
    latest: list.filter((s) => s.id !== lead.id).slice(0, 8),
    byPlace,
    people: bySection('people', 4),
    culture: [...bySection('culture-life', 3), ...bySection('explore', 1)],
    business: bySection('business', 3),
    education: bySection('education', 3),
    sports: bySection('sports', 3),
    videos: bySection('video', 4),
    ticker: list.filter((s) => !used.has(s.id)).slice(0, 5),
  };
}

export function getBreaking() {
  return all().find((s) => s.breaking);
}

/* ---------- Tags, authors and archive ---------- */

/**
 * URL slug for a tag or author name. Latin names become "durga-puja"; Bengali names get a short stable code
 * ("t-3k9x2a"), because file names and URLs are safest in plain ASCII. A real CMS should supply its own slugs.
 */
export function slugOf(name: string, prefix: string): string {
  const latin = name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  if (latin && !/[^\x00-\x7F]/.test(name)) return latin;
  let h = 5381;
  for (const ch of name) h = ((h << 5) + h + ch.codePointAt(0)!) >>> 0;
  return `${prefix}-${h.toString(36)}`;
}
export const tagSlug = (tag: string) => slugOf(tag, 't');
export const authorSlug = (author: string) => slugOf(author, 'a');

export interface Facet {
  slug: string;
  name: string;
  count: number;
}

function facets(names: (s: Story) => string[], toSlug: (n: string) => string): Facet[] {
  const map = new Map<string, Facet>();
  for (const s of all()) {
    for (const name of names(s)) {
      const slug = toSlug(name);
      const f = map.get(slug);
      if (f) f.count += 1;
      else map.set(slug, { slug, name, count: 1 });
    }
  }
  return [...map.values()].sort((a, b) => b.count - a.count);
}

export const getTags = () => facets((s) => s.tags, tagSlug);
export const getAuthors = () => facets((s) => [s.author], authorSlug);
export const getTag = (slug: string) => getTags().find((t) => t.slug === slug);
export const getAuthor = (slug: string) => getAuthors().find((a) => a.slug === slug);

export function getTagStories(slug: string, page = 1) {
  return paginate(all().filter((s) => s.tags.some((t) => tagSlug(t) === slug)), page);
}
export function getAuthorStories(slug: string, page = 1) {
  return paginate(all().filter((s) => authorSlug(s.author) === slug), page);
}

/** Month of publication in India time, e.g. { year: 2026, month: 11 }. */
const monthOf = (iso: string) => {
  const d = new Date(new Date(iso).getTime() + 330 * 60_000);
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1 };
};

export interface ArchiveMonth {
  year: number;
  month: number;
  count: number;
}

export function getArchive(): ArchiveMonth[] {
  const map = new Map<string, ArchiveMonth>();
  for (const s of all()) {
    const { year, month } = monthOf(s.publishedAt);
    const k = `${year}-${month}`;
    const m = map.get(k);
    if (m) m.count += 1;
    else map.set(k, { year, month, count: 1 });
  }
  return [...map.values()].sort((a, b) => b.year - a.year || b.month - a.month);
}

export function getMonthStories(year: number, month: number, page = 1) {
  return paginate(all().filter((s) => {
    const m = monthOf(s.publishedAt);
    return m.year === year && m.month === month;
  }), page);
}
