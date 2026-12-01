export type SectionSlug =
  | 'kakdwip' | 'around' | 'state-nation' | 'people' | 'culture-life'
  | 'explore' | 'video' | 'business' | 'education' | 'sports' | 'opinion';

export interface Section {
  slug: SectionSlug;
  label: string;
  en: string;
  description: string;
  /** shown in the main header navigation (the rest sit under "More") */
  primary: boolean;
}

export const SECTIONS: Section[] = [
  { slug: 'kakdwip', label: 'Kakdwip', en: 'Kakdwip', description: 'News from the town and block: civic bodies, panchayats and local events. [Editor to write the final description]', primary: true },
  { slug: 'around', label: 'Around', en: 'Around', description: 'News from Sagar, Namkhana, Patharpratima and nearby areas. [Editor to write the final description]', primary: true },
  { slug: 'state-nation', label: 'State & Nation', en: 'State & Nation', description: 'Short state and national news, always with the source named.', primary: true },
  { slug: 'people', label: 'People', en: 'People', description: 'Interviews, local achievers and human stories.', primary: true },
  { slug: 'culture-life', label: 'Culture & Life', en: 'Culture & Life', description: 'Festivals, food, heritage and everyday life.', primary: true },
  { slug: 'explore', label: 'Explore', en: 'Explore', description: 'Places, guides and practical information for visiting the area.', primary: true },
  { slug: 'video', label: 'Video', en: 'Video', description: 'Video reports and selected videos from YouTube.', primary: true },
  { slug: 'business', label: 'Business', en: 'Business', description: 'Local economy, markets and entrepreneurs.', primary: false },
  { slug: 'education', label: 'Education', en: 'Education', description: 'Schools, colleges, exams and education news.', primary: false },
  { slug: 'sports', label: 'Sports', en: 'Sports', description: 'Local and state-level sports news.', primary: false },
  { slug: 'opinion', label: 'Opinion', en: 'Opinion', description: 'Opinion pieces and editorials.', primary: false },
];

export const sectionBySlug = (slug: string) => SECTIONS.find((s) => s.slug === slug);

export type PlaceSlug =
  | 'kakdwip' | 'namkhana' | 'sagar' | 'patharpratima' | 'bakkhali'
  | 'fraserganj' | 'henry-island' | 'gangasagar' | 'mousuni' | 'sundarban' | 'lot-8';

export interface Place {
  slug: PlaceSlug;
  label: string;
  en: string;
  description: string;
  /** shown in the place bar under the masthead */
  strip: boolean;
}

const TODO = '[Editor to write a short description of this place]';

export const PLACES: Place[] = [
  { slug: 'kakdwip', label: 'Kakdwip', en: 'Kakdwip', description: 'The headquarters town of Kakdwip subdivision in South 24 Parganas district.', strip: true },
  { slug: 'namkhana', label: 'Namkhana', en: 'Namkhana', description: TODO, strip: true },
  { slug: 'sagar', label: 'Sagar', en: 'Sagar', description: TODO, strip: true },
  { slug: 'patharpratima', label: 'Patharpratima', en: 'Patharpratima', description: TODO, strip: true },
  { slug: 'bakkhali', label: 'Bakkhali', en: 'Bakkhali', description: TODO, strip: true },
  { slug: 'fraserganj', label: 'Fraserganj', en: 'Fraserganj', description: TODO, strip: true },
  { slug: 'henry-island', label: 'Henry Island', en: 'Henry Island', description: TODO, strip: true },
  { slug: 'gangasagar', label: 'Gangasagar', en: 'Gangasagar', description: TODO, strip: true },
  { slug: 'mousuni', label: 'Mousuni', en: 'Mousuni', description: TODO, strip: false },
  { slug: 'sundarban', label: 'Sundarban', en: 'Sundarban', description: TODO, strip: false },
  { slug: 'lot-8', label: 'Lot 8', en: 'Lot 8', description: TODO, strip: false },
];

export const placeBySlug = (slug: string) => PLACES.find((p) => p.slug === slug);
