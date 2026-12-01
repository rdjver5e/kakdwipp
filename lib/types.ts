import type { PlaceSlug, SectionSlug } from './sections';

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'image'; src?: string; alt: string; caption?: string; credit?: string }
  | { type: 'video'; youtubeId?: string; caption?: string };

export interface Cover {
  src?: string;
  alt: string;
  caption?: string;
  credit?: string;
}

export interface Story {
  id: string;
  slug: string;
  section: SectionSlug;
  places: PlaceSlug[];
  title: string;
  standfirst: string;
  tags: string[];
  /** author name or desk credit */
  author: string;
  publishedAt: string; // ISO 8601
  updatedAt?: string;
  cover?: Cover;
  body: Block[];
  featured?: 'lead' | 'secondary';
  breaking?: boolean;
  /** placeholder content for the design; remove when real content arrives */
  sample?: boolean;
  /** set for video stories */
  youtubeId?: string;
  sourceCredit?: string;
  correction?: string;
}

export interface Page<T> {
  items: T[];
  page: number;
  pages: number;
  total: number;
}
