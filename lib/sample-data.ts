/**
 * SAMPLE CONTENT ONLY.
 * Every story here is a placeholder to show the design. None of it is real news.
 * Replace this file's output with your CMS (see lib/content.ts) and set EXPO_PUBLIC_SHOW_SAMPLE=false.
 */
import type { Block, Story } from './types';
import type { PlaceSlug, SectionSlug } from './sections';

const body = (): Block[] => [
  { type: 'p', text: 'এটি নমুনা অনুচ্ছেদ। বাংলা পাঠ্যের জন্য আরামদায়ক আকার, লাইনের উচ্চতা ও প্রায় ৬৮০ পিক্সেল চওড়া কলাম রাখা হয়েছে। প্রকৃত প্রতিবেদনের লেখা এখানে বসবে।' },
  { type: 'p', text: 'দ্বিতীয় নমুনা অনুচ্ছেদ। যুক্তাক্ষর, মিশ্র ভাষার শব্দ, যেমন Bakkhali বা Henry Island, এবং লম্বা বাক্য কেমন দেখায় তা যাচাই করতে এই অনুচ্ছেদ রাখা হয়েছে।' },
  { type: 'h2', text: 'নমুনা উপশিরোনাম' },
  { type: 'p', text: 'উপশিরোনামের পরের অনুচ্ছেদ। অনুচ্ছেদের মাঝখানে কোনো বিজ্ঞাপন বা পপ-আপ থাকবে না।' },
  { type: 'quote', text: 'নমুনা উদ্ধৃতি — প্রতিবেদনের একটি উল্লেখযোগ্য বক্তব্য।', cite: '[বক্তার নাম]' },
  { type: 'image', alt: 'নমুনা ইনলাইন ছবি', caption: 'ইনলাইন ছবির ক্যাপশন।', credit: '[ফটোগ্রাফার]' },
  { type: 'list', items: ['তালিকার প্রথম নমুনা বিন্দু', 'তালিকার দ্বিতীয় নমুনা বিন্দু'] },
  { type: 'p', text: 'শেষ নমুনা অনুচ্ছেদ। সূত্র ও সংশোধনীর তথ্য প্রতিবেদনের শেষে আলাদাভাবে দেখানো হয়।' },
];

let n = 0;
const base = new Date('2026-11-23T10:42:00+05:30').getTime();

function s(
  slugBase: string,
  section: SectionSlug,
  places: PlaceSlug[],
  title: string,
  opts: Partial<Story> & { minutesAgo?: number } = {},
): Story {
  n += 1;
  const { minutesAgo, ...rest } = opts;
  const t = new Date(base - (minutesAgo ?? n * 38) * 60_000).toISOString();
  return {
    id: String(n),
    slug: `${slugBase}-sample`,
    section,
    places,
    title,
    standfirst: 'এটি নমুনা সারসংক্ষেপ। প্রকৃত প্রতিবেদনের দুই লাইনের সারকথা এখানে দেখানো হবে।',
    tags: ['নমুনা'],
    author: 'কাকদ্বীপ ডেস্ক',
    publishedAt: t,
    cover: { alt: 'নমুনা প্রচ্ছদ ছবি', caption: 'ছবির ক্যাপশন এখানে বসবে।', credit: '[ফটোগ্রাফার]' },
    body: body(),
    sample: true,
    ...rest,
  };
}

export const SAMPLE_STORIES: Story[] = [
  s('lead-kakdwip', 'kakdwip', ['kakdwip'], 'নমুনা শিরোনাম: কাকদ্বীপের প্রধান খবরের জন্য এখানে বড় ও স্পষ্ট শিরোনাম বসবে', { featured: 'lead', minutesAgo: 12, breaking: true, tags: ['নমুনা', 'জরুরি'] }),
  s('around-lead', 'around', ['namkhana'], 'নমুনা শিরোনাম ২ — আশপাশের এলাকার একটি খবর', { featured: 'secondary', minutesAgo: 27 }),
  s('people-lead', 'people', ['sagar'], 'নমুনা শিরোনাম ৩ — এক স্থানীয় মানুষের গল্প', { featured: 'secondary', minutesAgo: 58 }),
  s('state-lead', 'state-nation', [], 'নমুনা শিরোনাম ৪ — রাজ্যের খবর, সূত্র উল্লেখসহ', { featured: 'secondary', minutesAgo: 95, sourceCredit: 'সূত্র: [সংবাদ সংস্থা]', author: 'সংবাদ সংস্থা সূত্রে' }),
  s('civic', 'kakdwip', ['kakdwip'], 'নমুনা শিরোনাম — পুরসভা ও পঞ্চায়েত সংক্রান্ত খবর', { minutesAgo: 40 }),
  s('ferry', 'around', ['sagar'], 'নমুনা শিরোনাম — ফেরি ও যাতায়াতের হালহকিকত', { minutesAgo: 62, tags: ['নমুনা', 'ফেরি'] }),
  s('school', 'education', ['kakdwip'], 'নমুনা শিরোনাম — স্কুল ও শিক্ষা', { minutesAgo: 88 }),
  s('market', 'business', ['kakdwip', 'namkhana'], 'নমুনা শিরোনাম — বাজার ও মৎস্যজীবীদের খবর', { minutesAgo: 110 }),
  s('bakkhali-guide', 'explore', ['bakkhali'], 'নমুনা: Bakkhali ঘুরতে যাওয়ার সহজ গাইড', { minutesAgo: 140, tags: ['নমুনা', 'ভ্রমণ'] }),
  s('sports', 'sports', [], 'নমুনা শিরোনাম — স্থানীয় খেলার ফলাফল', { minutesAgo: 170 }),
  s('short-1', 'around', ['patharpratima'], 'নমুনা শিরোনাম — সংক্ষিপ্ত স্থানীয় খবর', { minutesAgo: 200 }),
  s('short-2', 'around', ['namkhana'], 'নমুনা শিরোনাম — আরেকটি সংক্ষিপ্ত খবর', { minutesAgo: 230 }),
  s('person-1', 'people', ['kakdwip'], 'নমুনা শিরোনাম — স্থানীয় কৃতী ব্যক্তির কথা', { minutesAgo: 1500 }),
  s('person-2', 'people', ['namkhana'], 'নমুনা শিরোনাম — পরিশ্রমী উদ্যোক্তার গল্প', { minutesAgo: 1700 }),
  s('festival', 'culture-life', ['kakdwip'], 'নমুনা শিরোনাম — উৎসব ও ঐতিহ্যের ছবির গল্প', { minutesAgo: 1900 }),
  s('food', 'culture-life', ['sagar'], 'নমুনা শিরোনাম — স্থানীয় খাবারের খোঁজে', { minutesAgo: 2100 }),
  s('life', 'culture-life', ['fraserganj'], 'নমুনা শিরোনাম — দৈনন্দিন জীবনের পরামর্শ', { minutesAgo: 2300 }),
  s('henry-guide', 'explore', ['henry-island'], 'নমুনা শিরোনাম — হেনরি দ্বীপের গাইড', { minutesAgo: 2600 }),
  s('gangasagar', 'around', ['gangasagar'], 'নমুনা শিরোনাম — গঙ্গাসাগর এলাকার খবর', { minutesAgo: 2900 }),
  s('video-1', 'video', ['kakdwip'], 'নমুনা ভিডিও শিরোনাম', { minutesAgo: 3100, body: [{ type: 'p', text: 'ভিডিওর সংক্ষিপ্ত বিবরণ।' }] }),
  s('video-2', 'video', ['bakkhali'], 'নমুনা ভিডিও ২', { minutesAgo: 3300 }),
  s('video-3', 'video', ['sagar'], 'নমুনা ভিডিও ৩', { minutesAgo: 3500 }),
  s('opinion-1', 'opinion', [], 'নমুনা মতামত — একটি স্থানীয় প্রসঙ্গে', { minutesAgo: 3700, author: '[লেখকের নাম]' }),
];
